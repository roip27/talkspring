/* TalkSpring family lock: AES-GCM 256 with a key derived from the family code (PBKDF2-SHA256).
   File format: "TSLK1" | 16-byte salt | 12-byte iv | ciphertext. The code never leaves the device. */
const MAGIC=[84,83,76,75,49],ITER=250000;
async function keyFrom(code,salt){const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(code.normalize('NFC')),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITER,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
export async function lock(bytes,code){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await keyFrom(code,salt),bytes));
  const out=new Uint8Array(5+16+12+ct.length);out.set(MAGIC,0);out.set(salt,5);out.set(iv,21);out.set(ct,33);return out}
export async function unlock(bytes,code){bytes=new Uint8Array(bytes);
  if(MAGIC.some((b,i)=>bytes[i]!==b))throw {code:'format'};
  const salt=bytes.slice(5,21),iv=bytes.slice(21,33);
  try{return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv},await keyFrom(code,salt),bytes.slice(33)))}catch(e){throw {code:'badcode'}}}
