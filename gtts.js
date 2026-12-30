/* Gemini text-to-speech for TalkSpring. Returns an AudioBuffer.
   Tries the Interactions API (gemini-3.8-flash-tts), then generateContent (older TTS models). */
const B='https://generativelanguage.googleapis.com/v1beta/';
function b64(s){const bin=atob(s);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u}
function findAudio(o,depth=0){if(!o||typeof o!=='object'||depth>8)return null;
  const mime=o.mime_type||o.mimeType||o.media_type||'';const d=typeof o.data==='string'?o.data:(typeof o.audio==='string'?o.audio:null);
  if(d&&d.length>200&&(/audio/i.test(mime)||!mime))return {data:d,mime};
  for(const k of Object.keys(o)){const r=findAudio(o[k],depth+1);if(r)return r}return null}
async function toBuffer(ctx,a){const u=b64(a.data);
  if(u[0]===0x52&&u[1]===0x49&&u[2]===0x46&&u[3]===0x46)return await ctx.decodeAudioData(u.buffer.slice(0));
  const m=/rate=(\d+)/.exec(a.mime||'');const sr=m?+m[1]:24000;const n=u.length>>1;const buf=ctx.createBuffer(1,n,sr);const ch=buf.getChannelData(0);const dv=new DataView(u.buffer);
  for(let i=0;i<n;i++)ch[i]=dv.getInt16(i*2,true)/32768;return buf}
async function post(url,key,body,ms){const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),ms||25000);
  try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify(body),signal:ctl.signal});
    const txt=await r.text();let j=null;try{j=JSON.parse(txt)}catch(e){}
    if(!r.ok)throw {code:r.status,detail:(j&&j.error&&j.error.message||txt).slice(0,160)};return j}finally{clearTimeout(t)}}
export async function speakBuffer(ctx,text,o){o=o||{};const key=(o.key||'').replace(/\s+/g,'');if(!key)throw {code:'nokey'};
  const voice=o.voice||'Kore',style=o.style||'a warm, friendly English teacher speaking clearly at a natural pace';let lastErr=null;
  const models=o.models||['gemini-3.8-flash-tts','gemini-3.8-flash-lite-tts'];const ms=o.ms||25000,late=()=>o.until&&Date.now()>o.until;
  for(const model of models){if(late())break;try{
    const j=await post(B+'interactions',key,{model,input:[{type:'user_input',content:[{type:'text',text,annotations:[{type:'speech_metadata',style}]}]}],
      response_format:{type:'audio'},generation_config:{speech_config:[{voice}]}},ms);
    const a=findAudio(j);if(a)return {buf:await toBuffer(ctx,a),model};lastErr={code:'noaudio',detail:JSON.stringify(j).slice(0,160)}}catch(e){lastErr=e}}
  for(const model of ['gemini-2.5-flash-preview-tts']){if(late())break;try{
    const j=await post(B+'models/'+model+':generateContent',key,{contents:[{parts:[{text:'Say in '+style+': '+text}]}],
      generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:voice}}}}},ms);
    const a=findAudio(j);if(a)return {buf:await toBuffer(ctx,a),model};lastErr={code:'noaudio',detail:JSON.stringify(j).slice(0,160)}}catch(e){lastErr=e}}
  throw lastErr||{code:late()?'timeout':'fail'}}
