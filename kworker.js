/* Kokoro runs here, off the page's main thread, so the face and the buttons never freeze. */
import {KokoroTTS} from 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';
const MODEL='onnx-community/Kokoro-82M-v1.0-ONNX';
let tts=null;
const prog=p=>self.postMessage({type:'progress',p:{status:p.status,file:p.file,loaded:p.loaded,total:p.total}});
self.onmessage=async e=>{const m=e.data;
  try{
    if(m.type==='load'){let cfg=m.cfg;
      try{tts=await KokoroTTS.from_pretrained(MODEL,{...cfg,progress_callback:prog})}
      catch(err){if(cfg.device==='wasm')throw err;
        /* the graphics card can be busy for a moment (the teacher's face uses it too): try it once more before the slow way */
        await new Promise(r=>setTimeout(r,1500));
        try{tts=await KokoroTTS.from_pretrained(MODEL,{...cfg,progress_callback:prog})}
        catch(err2){self.postMessage({type:'note',msg:'webgpu failed: '+String(err2&&err2.message||err2)});cfg={dtype:'q8',device:'wasm'};tts=await KokoroTTS.from_pretrained(MODEL,{...cfg,progress_callback:prog})}}
      self.postMessage({type:'loaded',cfg});return}
    if(m.type==='gen'){const a=await tts.generate(m.text,{voice:m.voice||'af_heart',speed:m.speed||0.92});
      const pcm=a.audio instanceof Float32Array?a.audio:new Float32Array(a.audio);
      self.postMessage({type:'audio',id:m.id,pcm,rate:a.sampling_rate},[pcm.buffer]);return}
  }catch(err){self.postMessage({type:'error',id:m.id,msg:String(err&&err.message||err)})}
};
