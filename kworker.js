/* Kokoro runs here, off the page's main thread, so the face and the buttons never freeze. */
import {KokoroTTS} from 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';
const MODEL='onnx-community/Kokoro-82M-v1.0-ONNX';
let tts=null;
/* keep the model files on the device ourselves: the library's own cache stayed empty in a worker, so the model downloaded on every start */
const CN='ts-kokoro-v1',_fetch=self.fetch.bind(self);
self.fetch=async(input,init)=>{const url=typeof input==='string'?input:(input&&input.url)||String(input);
  if(/huggingface\.co\/.+\/resolve\//.test(url)){try{const c=await caches.open(CN);const hit=await c.match(url);if(hit){self.postMessage({type:'note',msg:'from phone '+url.split('/').pop()});return hit}
      const r=await _fetch(input,init);if(r.ok){c.put(url,r.clone()).then(()=>self.postMessage({type:'note',msg:'saved '+url.split('/').pop()})).catch(e=>self.postMessage({type:'note',msg:'save failed '+String(e&&e.message||e)}))}return r}catch(e){}}
  return _fetch(input,init)};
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
    if(m.type==='gen'){const ph=/^\/([^\/]+)\/$/.exec(m.text||'');let a;
      /* "/phonemes/" is said exactly as written: for letter sounds, which plain text can't spell */
      if(ph){const {input_ids}=tts.tokenizer(ph[1],{truncation:true});a=await tts.generate_from_ids(input_ids,{voice:m.voice||'af_heart',speed:m.speed||0.92})}
      else a=await tts.generate(m.text,{voice:m.voice||'af_heart',speed:m.speed||0.92});
      const pcm=a.audio instanceof Float32Array?a.audio:new Float32Array(a.audio);
      self.postMessage({type:'audio',id:m.id,pcm,rate:a.sampling_rate},[pcm.buffer]);return}
  }catch(err){self.postMessage({type:'error',id:m.id,msg:String(err&&err.message||err)})}
};
