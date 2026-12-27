/* Kokoro-82M (Apache-2.0) in the browser through kokoro-js (Apache-2.0): Maya's voice, af_heart.
   The model (~90MB, q8) downloads once from Hugging Face and the browser keeps it cached. */
const MODEL='onnx-community/Kokoro-82M-v1.0-ONNX';
let ttsP=null,pct=0,listeners=new Set();
export const progress=()=>pct;
export function onProgress(fn){listeners.add(fn);return()=>listeners.delete(fn)}
const files={};
function prog(e){if(!e||!e.file)return;if(e.status==='progress'&&e.total){files[e.file]=[e.loaded,e.total]}else if(e.status==='done'&&files[e.file]){files[e.file][0]=files[e.file][1]}
  let l=0,t=0;for(const k in files){l+=files[k][0];t+=files[k][1]}if(t){pct=Math.min(99,Math.round(l/t*100));listeners.forEach(f=>{try{f(pct)}catch{}})}}
let cfg={dtype:'q8',device:'wasm'};export const config=()=>cfg;
async function pick(){try{if(navigator.gpu){const a=await navigator.gpu.requestAdapter();if(a)return {dtype:'fp32',device:'webgpu'}}}catch{}return {dtype:'q8',device:'wasm'}}
let W=null,seq=0,restarts=0,lastError='';const waits=new Map();
export const stats=()=>({device:cfg.device,restarts,lastError});
let WSRC=null;async function wsrc(){if(!WSRC){const t=await (await fetch(new URL('./kworker.js?v=4',import.meta.url),{cache:'no-cache'})).text();WSRC=URL.createObjectURL(new Blob([t],{type:'text/javascript'}))}return WSRC}
function worker(){if(W)return W;W=new Worker(WSRC,{type:'module'});
  W.onmessage=e=>{const m=e.data;if(m.type==='progress')prog(m.p);else if(m.type==='note'){(self.__kNotes=self.__kNotes||[]).push(m.msg)}else if(m.type==='audio'||m.type==='error'){const w=waits.get(m.id);if(w){waits.delete(m.id);m.type==='audio'?w.res(m):w.rej(new Error(m.msg))}}else if(m.type==='loaded'){const w=waits.get('load');if(w){waits.delete('load');cfg=m.cfg;w.res(m)}}};
  W.onerror=e=>{for(const [k,w] of waits)w.rej(new Error('worker: '+(e.message||'error')));waits.clear()};return W}
function ask(msg){return new Promise((res,rej)=>{const id=msg.type==='load'?'load':++seq;waits.set(id,{res,rej});worker().postMessage(Object.assign({},msg,{id}))})}
/* is the voice model already saved on this device? then loading is only from the phone, not a download */
let cachedP=null;
export function cached(){return cachedP||(cachedP=(async()=>{try{for(const n of ['ts-kokoro-v1','transformers-cache']){const c=await caches.open(n);const ks=await c.keys();if(ks.some(r=>/Kokoro-82M[^/]*\/resolve\/[^/]+\/onnx\/model/.test(r.url)))return true}return false}catch{return false}})())}
export function load(force){if(!ttsP)ttsP=(async()=>{try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch{}cfg=force||await pick();await wsrc();await ask({type:'load',cfg});pct=100;listeners.forEach(f=>{try{f(100)}catch{}});return true})().catch(e=>{ttsP=null;try{W&&W.terminate()}catch{}W=null;throw e});return ttsP}
export const ready=()=>pct===100;
/* one sentence -> AudioBuffer */
const memo=new Map();
async function raw(text,o){const k=(o.voice||'af_heart')+'|'+(o.speed||0.92)+'|'+text;if(memo.has(k))return memo.get(k);
  await load();let a;try{a=await ask({type:'gen',text,voice:o.voice||'af_heart',speed:o.speed||0.92})}
  catch(e){restarts++;lastError=String(e&&e.message||e);const keep=cfg;try{W&&W.terminate()}catch{}W=null;ttsP=null;await load(keep);a=await ask({type:'gen',text,voice:o.voice||'af_heart',speed:o.speed||0.92})}
  let bad=false;for(let i=0;i<a.pcm.length;i+=97)if(!Number.isFinite(a.pcm[i])){bad=true;break}if(bad)throw new Error('bad audio');
  const r={pcm:a.pcm,rate:a.rate};if(o.keep||text.length<40){memo.set(k,r);if(memo.size>80)memo.delete(memo.keys().next().value)}return r}
export async function speakBuffer(ctx,text,o){o=o||{};const r=await raw(text,o);const buf=ctx.createBuffer(1,r.pcm.length,r.rate);buf.copyToChannel(r.pcm,0);return buf}
/* first run compiles the model on the device: do it before anyone waits */
export async function warm(voice){await raw('Hi there.',{voice});}
/* fixed phrases the tutor says often: ready before they are needed */
export async function prime(list,o){for(const t of list){try{await raw(t,Object.assign({keep:true},o||{}))}catch{return}}}
export function chunks(text){const raw=[];String(text).replace(/[^.!?…]+[.!?…]+["')\]]*\s*|[^.!?…]+$/g,m=>{m=m.trim();if(m)raw.push(m)});if(!raw.length)return [String(text)];
  /* speak a short opening piece first, so the voice starts almost at once; the rest goes by sentences */
  let first=raw[0],rest=raw.slice(1).join(' ');const w=first.split(/\s+/);
  if(w.length>7){const cut=first.search(/[,;:—–]\s/);let a,b;if(cut>8&&first.slice(0,cut).split(/\s+/).length<=9){a=first.slice(0,cut+1);b=first.slice(cut+2)}else{const k=Math.min(5,Math.ceil(w.length/2));a=w.slice(0,k).join(' ');b=w.slice(k).join(' ')}first=a.trim();rest=(b+' '+rest).trim()}
  return [first,...(rest?sentences(rest):[])]}
export function sentences(text){const out=[];String(text).replace(/[^.!?…]+[.!?…]+["')\]]*\s*|[^.!?…]+$/g,m=>{m=m.trim();if(m)out.push(m)});
  /* join very short pieces so the voice keeps its flow */
  const res=[];for(const s of out){if(res.length&&(res[res.length-1].length<18||s.length<8))res[res.length-1]+=' '+s;else res.push(s)}return res.length?res:[String(text)]}
