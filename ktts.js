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
export function load(){if(!ttsP)ttsP=(async()=>{const {KokoroTTS}=await import(LIB);const t=await KokoroTTS.from_pretrained(MODEL,{dtype:'q8',device:'wasm',progress_callback:prog});pct=100;listeners.forEach(f=>{try{f(100)}catch{}});return t})().catch(e=>{ttsP=null;throw e});return ttsP}
export const ready=()=>pct===100;
/* one sentence -> AudioBuffer */
export async function speakBuffer(ctx,text,o){o=o||{};const tts=await load();const a=await tts.generate(text,{voice:o.voice||'af_heart',speed:o.speed||0.92});
  const buf=ctx.createBuffer(1,a.audio.length,a.sampling_rate);buf.copyToChannel(a.audio,0);return buf}
export function sentences(text){const out=[];String(text).replace(/[^.!?…]+[.!?…]+["')\]]*\s*|[^.!?…]+$/g,m=>{m=m.trim();if(m)out.push(m)});
  /* join very short pieces so the voice keeps its flow */
  const res=[];for(const s of out){if(res.length&&(res[res.length-1].length<18||s.length<8))res[res.length-1]+=' '+s;else res.push(s)}return res.length?res:[String(text)]}
