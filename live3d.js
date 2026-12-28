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
/* mouth moves without audio (for the Hebrew help, said by the device voice); only pages that have it */
export function flap(on){try{ts&&ts.flap&&ts.flap(on)}catch(e){}}
export function speak(){}export function boundary(){}export function end(){}export function word(){}export function state(){}export function setOffset(){}
export function destroy(){try{ts&&ts.stop()}catch(e){}ts=null;if(fr){fr.remove();fr=null}if(url){URL.revokeObjectURL(url);url=null}}
/* a still of the face for the teacher's card: read the frame right after the page draws it */
export function snapshot(o){o=o||{};return new Promise(res=>{let w,cv;try{w=fr&&fr.contentWindow;cv=w&&(w.document.querySelector('#gl canvas')||w.document.querySelector('canvas'))}catch(e){}
  if(!w||!cv)return res(null);const orig=w.requestAnimationFrame;let done=false;
  const finish=b=>{if(done)return;done=true;try{w.requestAnimationFrame=orig}catch(e){}res(b)};
  w.requestAnimationFrame=function(cb){return orig.call(w,function(t){cb(t);if(done)return;try{
    const S=256,c=document.createElement('canvas');c.width=S;c.height=S;const g=c.getContext('2d');
    const side=Math.min(cv.width,cv.height*0.82)*(o.zoom||1),sx=(cv.width-side)/2,sy=Math.max(0,(cv.height-side)*(o.y==null?0.18:o.y));
    g.drawImage(cv,sx,sy,side,side,0,0,S,S);const px=g.getImageData(0,0,S,S).data;let seen=0;for(let i=3;i<px.length;i+=64)if(px[i]>20)seen++;
    if(seen<px.length/64*0.15)return finish(null);
    g.globalCompositeOperation='destination-over';const gr=g.createRadialGradient(S*.3,S*.06,0,S*.5,S*.5,S*.9);gr.addColorStop(0,'#6a5049');gr.addColorStop(.5,'#4a383e');gr.addColorStop(1,'#2c2129');g.fillStyle=gr;g.fillRect(0,0,S,S);c.toBlob(b=>finish(b),'image/jpeg',0.86)}catch(e){finish(null)}})};
  setTimeout(()=>finish(null),3000)})}
