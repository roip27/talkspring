/* A live teacher page (from Muse's template, locked per teacher) shown in a frame.
   The app makes the voice; the page reads the audio and moves the face (window.TS).
   Same API as maya.js, so the call screen needs no other change. */
let fr=null,ts=null,url=null;
export function mount(el,{blob}){return new Promise((res,rej)=>{
  destroy();url=URL.createObjectURL(blob);fr=document.createElement('iframe');
  fr.title='המורה';fr.setAttribute('aria-hidden','true');fr.setAttribute('allow','autoplay');
  fr.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;display:block';
  el.style.position=el.style.position||'relative';el.appendChild(fr);
  const t0=Date.now();let done=false;
  const tick=()=>{if(done||!fr)return;let api=null;try{api=fr.contentWindow&&fr.contentWindow.TS}catch(e){}
    if(api&&api.isReady()){done=true;ts=api;try{api.prepare()}catch(e){}res(api);return}
    if(Date.now()-t0>60000){done=true;rej(new Error('teacher page did not start'));return}
    setTimeout(tick,150)};
  fr.onload=tick;fr.src=url})}
export function sayAudio(t,buf,ctx){return ts?ts.sayBuffer(t,buf,ctx):Promise.resolve('noapi')}
export function prep(t,buf){try{ts&&ts.analyze(t,buf)}catch(e){}}
export function say(t){return ts?ts.sayText(t):Promise.resolve('noapi')}
export function stopSay(){try{ts&&ts.stop()}catch(e){}}
export function speak(){}export function boundary(){}export function end(){}export function word(){}export function state(){}export function setOffset(){}
export function destroy(){try{ts&&ts.stop()}catch(e){}ts=null;if(fr){fr.remove();fr=null}if(url){URL.revokeObjectURL(url);url=null}}
