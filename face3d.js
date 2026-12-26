// TalkSpring 3D face: TalkingHead (MIT) + CC0 MPFB avatar. Loaded only when a 3D character is shown.
import { TalkingHead } from 'talkinghead';
let head=null,host=null,obs=null;
const BASE_SKIN=[233,185,154];
function hex(h){h=String(h||'').replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h||'0',16);return [n>>16&255,n>>8&255,n&255]}
function tint(mat,rgb,base){if(!mat||!mat.color)return;const f=base?rgb.map((v,i)=>Math.min(1.25,v/base[i])):rgb.map(v=>v/255);mat.color.setRGB(f[0],f[1],f[2]);mat.needsUpdate=true}
function applyLook(look){
  head.armature.traverse(o=>{if(!o.isMesh)return;const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{const n=(m.name||'')+' '+(o.name||'');
    if(/Human\.body|^base\b/i.test(n)&&look.skin)tint(m,hex(look.skin),BASE_SKIN);
    else if(/ponytail|hair/i.test(n)&&look.hair){const c=hex(look.hair);tint(m,c.map(v=>Math.max(28,v)))}
    else if(/casualsuit|suit|shirt/i.test(n)&&look.shirt)tint(m,hex(look.shirt).map(v=>Math.min(255,v*1.15+25)));
    else if(/eyebrow/i.test(n)&&look.hair)tint(m,hex(look.hair).map(v=>Math.max(20,v*.8)));
  })});
}
export async function mount(el,look){
  destroy();host=el;
  const dpr=window.devicePixelRatio||1;
  head=new TalkingHead(el,{ttsEndpoint:'',lipsyncModules:['en'],lipsyncLang:'en',cameraView:'head',cameraRotateEnable:false,cameraPanEnable:false,cameraZoomEnable:false,
    modelFPS:30,modelPixelRatio:Math.min(1.6,dpr)/dpr,avatarIdleEyeContact:.55,avatarSpeakingEyeContact:.85,avatarIdleHeadMove:.6,avatarSpeakingHeadMove:.7,
    lightAmbientIntensity:.9,lightDirectIntensity:8,lightDirectColor:0xffe8d6,lightSpotIntensity:0});
  await head.showAvatar({url:look.url,body:'F',avatarMood:'happy',lipsyncLang:'en'});
  applyLook(look);
  try{head.renderer.toneMapping=4;head.renderer.toneMappingExposure=1.05}catch(e){}
  if(head.setView)head.setView('head',{cameraDistance:.15,cameraY:.01});
  obs=()=>{if(!head)return;document.hidden?head.stop():head.start()};document.addEventListener('visibilitychange',obs);
  return true;
}
export function word(w,ms){
  if(!head||!head.lipsyncWordsToVisemes)return;window.__f3words=(window.__f3words||0)+1;
  try{const val=head.lipsyncWordsToVisemes(head.lipsyncPreProcessText(w,'en'),'en');if(!val||!val.visemes||!val.visemes.length)return;
    const n=val.visemes.length,dTotal=val.times[n-1]+val.durations[n-1];if(!(dTotal>0))return;
    const duration=Math.min(ms,n*190),t0=head.animClock+30;
    for(let j=0;j<n;j++){const v=val.visemes[j],t=(val.times[j]/dTotal)*duration,d=(val.durations[j]/dTotal)*duration;
      head.animQueue.push({template:{name:'viseme'},ts:[t0+t-Math.min(60,2*d/3),t0+t+Math.min(25,d/2),t0+t+d+Math.min(60,d/2)],vs:{['viseme_'+v]:[null,(v==='PP'||v==='FF')?.9:.7,0]}})}
  }catch(e){}
}
export function state(s){if(!head)return;try{if(s==='speaking'){head.lookAtCamera(800);head.setMood('happy')}else if(s==='listening'){head.lookAtCamera(2500);head.setMood('neutral')}else if(s==='thinking'){head.setMood('neutral')}else head.setMood('happy')}catch(e){}}
export function destroy(){if(obs){document.removeEventListener('visibilitychange',obs);obs=null}if(head){try{head.stop();head.dispose&&head.dispose()}catch(e){}head=null}if(host){host.replaceChildren();host=null}}
