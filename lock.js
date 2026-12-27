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

/* Family lock and key (asymmetric), so new teachers can be locked without the family code.
   Setup, once, on a device with the code: a P-256 key pair is made; the private key is locked with
   the code (TSLK1 above) and both halves are published as one line "TSFAM1:<pub>:<wrapped>".
   A teacher pack: "TSPK1" | 65-byte ephemeral public key | 12-byte iv | AES-GCM ciphertext,
   key = SHA-256(ECDH shared secret | "talkspring-pack-v1"). Only a device that has the code opens it. */
const PMAGIC=[84,83,80,75,49];
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export async function famSetup(code){
  const kp=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']);
  const pub=new Uint8Array(await crypto.subtle.exportKey('raw',kp.publicKey));
  const priv=new Uint8Array(await crypto.subtle.exportKey('pkcs8',kp.privateKey));
  const wk=await lock(priv,code);return 'TSFAM1:'+b64(pub)+':'+b64(wk)}
export function famParse(line){const m=String(line||'').trim().match(/^TSFAM1:([A-Za-z0-9+/=]+):([A-Za-z0-9+/=]+)$/);if(!m)return null;return {pub:m[1],wk:m[2]}}
export async function famCheck(fam,code){const priv=await unlock(unb64(fam.wk),code);return priv.length>0}
export async function unlockPack(bytes,code,fam){bytes=new Uint8Array(bytes);
  if(PMAGIC.some((b,i)=>bytes[i]!==b))throw {code:'format'};
  if(!fam||!fam.wk)throw {code:'nofam'};
  const pk8=await unlock(unb64(fam.wk),code);
  const priv=await crypto.subtle.importKey('pkcs8',pk8,{name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);
  const eph=await crypto.subtle.importKey('raw',bytes.slice(5,70),{name:'ECDH',namedCurve:'P-256'},false,[]);
  const shared=new Uint8Array(await crypto.subtle.deriveBits({name:'ECDH',public:eph},priv,256));
  const tag=new TextEncoder().encode('talkspring-pack-v1'),mix=new Uint8Array(shared.length+tag.length);mix.set(shared);mix.set(tag,shared.length);
  const key=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',mix),'AES-GCM',false,['decrypt']);
  try{return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(70,82)},key,bytes.slice(82)))}catch(e){throw {code:'badpack'}}}
/* opens either kind of file */
export async function open(bytes,code,fam){const b=new Uint8Array(bytes);return b[2]===80?unlockPack(b,code,fam):unlock(b,code)}
