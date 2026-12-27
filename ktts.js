/* Kokoro-82M (Apache-2.0) in the browser through kokoro-js (Apache-2.0): Maya's voice, af_heart.
   The model (~90MB, q8) downloads once from Hugging Face and the browser keeps it cached. */
const LIB='https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';
const MODEL='onnx-community/Kokoro-82M-v1.0-ONNX';
let ttsP=null,pct=0,listeners=new Set();
export const progress=()=>pct;
export function onProgress(fn){listeners.add(fn);return()=>listeners.delete(fn)}
const files={};
function prog(e){if(!e||!e.file)return;if(e.status==='progress'&&e.total){files[e.file]=[e.loaded,e.total]}else if(e.status==='done'&&files[e.file]){files[e.file][0]=files[e.file][1]}
  let l=0,t=0;for(const k in files){l+=files[k][0];t+=files[k][1]}if(t){pct=Math.min(99,Math.round(l/t*100));listeners.forEach(f=>{try{f(pct)}catch{}})}}
let cfg={dtype:'q8',device:'wasm'};export const config=()=>cfg;
async function pick(){try{if(navigator.gpu){const a=await navigator.gpu.requestAdapter();if(a)return {dtype:'fp32',device:'webgpu'}}}catch{}return {dtype:'q8',device:'wasm'}}
export function load(force){if(!ttsP)ttsP=(async()=>{const {KokoroTTS}=await import(LIB);cfg=force||await pick();let t;
  try{t=await KokoroTTS.from_pretrained(MODEL,{...cfg,progress_callback:prog})}catch(e){if(cfg.device==='wasm')throw e;cfg={dtype:'q8',device:'wasm'};t=await KokoroTTS.from_pretrained(MODEL,{...cfg,progress_callback:prog})}pct=100;listeners.forEach(f=>{try{f(100)}catch{}});return t})().catch(e=>{ttsP=null;throw e});return ttsP}
export const ready=()=>pct===100;
/* one sentence -> AudioBuffer */
const memo=new Map();
async function raw(text,o){const k=(o.voice||'af_heart')+'|'+(o.speed||0.92)+'|'+text;if(memo.has(k))return memo.get(k);
  const tts=await load();const a=await tts.generate(text,{voice:o.voice||'af_heart',speed:o.speed||0.92});
  let bad=false;for(let i=0;i<a.audio.length;i+=97)if(!Number.isFinite(a.audio[i])){bad=true;break}if(bad)throw new Error('bad audio');
  const r={pcm:a.audio,rate:a.sampling_rate};if(o.keep||text.length<40){memo.set(k,r);if(memo.size>80)memo.delete(memo.keys().next().value)}return r}
export async function speakBuffer(ctx,text,o){o=o||{};const r=await raw(text,o);const buf=ctx.createBuffer(1,r.pcm.length,r.rate);buf.copyToChannel(r.pcm,0);return buf}
/* first run compiles the model on the device: do it before anyone waits */
export async function warm(){await raw('Hi there.',{});}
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
