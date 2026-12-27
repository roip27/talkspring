/* Maya pilot avatar for TalkSpring.
   Avatar engine adapted from Muse's "maya-talkspring" demo (materials, expressions,
   lip-sync, blink, gaze, breathing, hair spring). Model: Avaturn GLB, compressed.
   API: mount(el,{url}) -> Promise; speak(text,rate); boundary(charIndex); end();
        word(w,ms); state(s); destroy(). The app speaks; this only moves the face. */
import * as THREE0 from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
const THREE=Object.assign({},THREE0,{GLTFLoader});
let api=null;
function createMaya(box,opts){return new Promise(function(resolve,reject){
  "use strict";
  var dead=false,rafId=0,ro=null;
  var stage=box, glBox=box;
  var dummy={hidden:false,textContent:"",style:{},querySelector:function(){return {style:{}}}};
  var loading=dummy, loadingText=dummy, statusEl=dummy;
  var subtitle=document.createElement("div");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function fail(msg){ reject(new Error(msg)); }
  var ready = false;
  /* ---------- renderer / scene: soft studio portrait ---------- */
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true, powerPreference:"high-performance" });
  } catch(err){
    fail("הדפדפן לא תומך ב־WebGL, ולכן אי אפשר להציג את הדמות.");
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  var softwareGL = false;
  try {
    var dbg = renderer.getContext().getExtension("WEBGL_debug_renderer_info");
    var rname = dbg ? renderer.getContext().getParameter(dbg.UNMASKED_RENDERER_WEBGL) : "";
    softwareGL = /swiftshader|llvmpipe|software/i.test(rname || "");
    if (softwareGL) renderer.setPixelRatio(0.75);
  } catch(e) {}
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  if (!softwareGL){
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }
  renderer.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";
  glBox.appendChild(renderer.domElement);

  var scene = new THREE.Scene();
  /* long portrait lens: less facial distortion, more photographic */
  var camera = new THREE.PerspectiveCamera(23, 4/4.6, 0.05, 50);
  var camTarget = new THREE.Vector3(0, 1.695, 0);

  /* studio softboxes baked into an environment map: skin sheen,
     hair highlights and the catchlights in her eyes come from here */
  try {
    var envScene = new THREE.Scene();
    function softbox(w,h,r,g,b,x,y,z,ry,rx){
      var m = new THREE.Mesh(new THREE.PlaneGeometry(w,h),
        new THREE.MeshBasicMaterial({ side:THREE.DoubleSide }));
      m.material.color.setRGB(r,g,b);
      m.position.set(x,y,z); m.rotation.set(rx||0,ry||0,0);
      envScene.add(m);
    }
    var room = new THREE.Mesh(new THREE.BoxGeometry(24,14,24),
      new THREE.MeshBasicMaterial({ side:THREE.BackSide }));
    room.material.color.setRGB(0.165,0.135,0.12);
    envScene.add(room);
    /* warm daylight softboxes: golden-hour key, but kept this side of
       orange so the skin reads healthy rather than spray-tanned */
    softbox(4.5,8, 8.6,7.3,5.8, -6,3.4,7, 0.65);    /* key softbox, camera-left */
    softbox(1.1,3.2, 15,13.2,11, -3.2,4.6,8, 0.4);  /* small bright strip: the
                                                        crisp catchlight sparkle */
    softbox(8,6, 1.7,1.72,1.9,  8,2.2,5, -0.8);     /* gentle neutral fill, right */
    softbox(12,5, 3.4,3.0,2.55, 0,7,2, 0, Math.PI/2);/* overhead strip */
    softbox(9,4, 4.2,3.0,1.9, -4,4.0,-8, 0.4);      /* warm rim behind, hair edge */
    softbox(14,8, 0.5,0.45,0.4, 0,-4,3, 0,-Math.PI/2);
    var pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(envScene, 0.05).texture;
    if ("environmentIntensity" in scene) scene.environmentIntensity = 0.46;
  } catch(e) {}

  scene.add(new THREE.HemisphereLight(0xfff0dd, 0x4d3b31, 0.3));
  var key = new THREE.DirectionalLight(0xffe6c4, 1.92);
  key.position.set(-0.85, 2.35, 1.25);
  key.target.position.copy(camTarget);
  scene.add(key.target);
  if (!softwareGL){
    key.castShadow = true;
    key.shadow.mapSize.set(1024,1024);
    key.shadow.camera.left = -0.42; key.shadow.camera.right = 0.42;
    key.shadow.camera.top = 0.45;   key.shadow.camera.bottom = -0.45;
    key.shadow.camera.near = 0.4;   key.shadow.camera.far = 5;
    key.shadow.bias = -0.0002;
    key.shadow.normalBias = 0.008;
    key.shadow.radius = 5;   /* soft jaw shadow on the neck, no hard edge */
  }
  scene.add(key);
  var fill = new THREE.DirectionalLight(0xf4eadd, 0.35);
  fill.position.set(1.1, 1.9, 1.4); scene.add(fill);
  var rim = new THREE.PointLight(0xffd2a0, 2.1, 6);
  rim.position.set(-0.85, 2.1, -0.75); scene.add(rim);
  /* narrow spot aimed at the eyes: a living catchlight and wet sheen
     on the eyeballs, with almost no spill on the skin */
  var catchLight = new THREE.SpotLight(0xfff6ea, 1.7, 6, 0.19, 1, 1.6);
  catchLight.position.set(-0.5, 2.06, 1.25);
  catchLight.target.position.set(0, 1.742, 0.05);
  scene.add(catchLight); scene.add(catchLight.target);
  /* faint warm bounce from below-front, like light off a table */
  var bounce = new THREE.PointLight(0xffdfba, 0.38, 4);
  bounce.position.set(0.15, 1.25, 0.9); scene.add(bounce);

  var camBase = new THREE.Vector3(0.012, camTarget.y + 0.018, 1.03);
  function resize(){
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    var tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    /* tight face close-up: hair top to just below the chin, shoulders
       only hinted at the bottom; widen the shot on narrow screens so
       the hair is never cropped at the sides */
    var dist = Math.max(0.208 / tanHalf, 0.168 / (tanHalf * camera.aspect));
    camBase.set(0.012, camTarget.y + 0.018, dist);
    camera.position.copy(camBase);
    camera.lookAt(camTarget);
    camera.updateProjectionMatrix();
  }
  ro = new ResizeObserver(resize); ro.observe(stage);

  /* =====================================================================
     Maya — photorealistic Avaturn model (GLB): ARKit blendshapes +
     Oculus visemes + Mixamo-style bone rig. Natural colours, no tinting.
     Materials are re-tuned for a studio portrait: skin with a soft
     sheen, wet glossy eyes, hair with anisotropic-looking highlights.
     ===================================================================== */
  var morphMeshes = [];       /* meshes carrying blendshapes */
  var bones = {};             /* name -> bone */
  var boneBase = {};          /* name -> {local, parentWorld} quaternions */
  var model = null;
  /* hair has no bones in this rig, so its secondary motion is a vertex
     shader: a spring (uHairSway, driven by head velocity in the animate
     loop) plus a gentle idle wave, growing toward the hair tips */
  var hairUniforms = {
    uHairTime:{ value:0 },
    uHairSway:{ value:new THREE.Vector2(0,0) },
    uHairSwayTip:{ value:new THREE.Vector2(0,0) },
    uHairAmp:{ value: reduced ? 0.3 : 1 }
  };
  /* Hair finish, painted in the shader. The strand atlas itself is fine,
     but a low alpha cutoff fattens every strand into a painted ribbon,
     so the alpha is re-sharpened around a higher cut with a screen-space
     soft edge (alpha-to-coverage style): strands stay thin, edges stay
     anti-aliased. On top of the atlas, procedural micro-strands across
     each card (u direction, drifting along v) restore the fine grain
     the 1024px atlas loses at close-up, roots sit deeper in shadow
     than the tips, and a warm fresnel sheen rims the silhouette so
     clumps melt into the background instead of ending in a hard cut.
     alphaCut differs per layer: the MASK layer cuts higher (crisp core
     strands), the BLEND layer lower (soft flyaways over the top). */
  function addHairMotion(mat, alphaCut){
    mat.onBeforeCompile = function(shader){
      shader.uniforms.uHairTime = hairUniforms.uHairTime;
      shader.uniforms.uHairSway = hairUniforms.uHairSway;
      shader.uniforms.uHairSwayTip = hairUniforms.uHairSwayTip;
      shader.uniforms.uHairAmp = hairUniforms.uHairAmp;
      shader.vertexShader =
        "uniform float uHairTime;\nuniform vec2 uHairSway;\n" +
        "uniform vec2 uHairSwayTip;\nuniform float uHairAmp;\n" +
        "varying vec3 vHairPos;\n" +
        shader.vertexShader.replace("#include <begin_vertex>",
        "#include <begin_vertex>\n" +
        "vHairPos = position;\n" +
        "float hairFall = clamp((1.80 - position.y) / 0.45, 0.0, 1.0);\n" +
        "hairFall *= hairFall;\n" +
        "float hairSide = clamp(abs(position.x) / 0.16, 0.25, 1.0);\n" +
        /* per-column phase so neighbouring clumps never sway in lockstep */
        "float colPhase = fract(sin(floor(position.x*90.0)*12.9898)*43758.5453)*6.2831;\n" +
        "float waveEnv = 0.65 + 0.35*sin(uHairTime*0.43 + colPhase);\n" +
        "float hairWave = sin(uHairTime*1.25 + position.y*6.0 + position.x*8.0 + colPhase);\n" +
        "float hairWave2 = cos(uHairTime*0.87 + position.y*4.5 - position.x*5.0 + colPhase*0.7);\n" +
        /* two springs: roots answer the head quickly, tips lag behind on
           a slower spring and overshoot — the blend grows down the hair */
        "vec2 sway = mix(uHairSway, uHairSwayTip, hairFall);\n" +
        /* a whisper of inflation for volume, plus a fine ripple that
           breaks the straight ribbon silhouette of each card */
        "transformed += objectNormal * (0.0018*(0.35 + 0.65*hairFall)" +
        " + sin(position.y*95.0 + position.x*75.0 + colPhase)*0.00055*hairFall);\n" +
        "transformed.x += (hairWave*0.0014*waveEnv + sway.x*0.016) * hairFall * hairSide * uHairAmp;\n" +
        "transformed.z += (hairWave2*0.0011*waveEnv + sway.y*0.012) * hairFall * uHairAmp;\n" +
        "transformed.y += sin(uHairTime*1.05 + position.x*9.0 + colPhase) * 0.0008 * hairFall * uHairAmp;\n");
      shader.fragmentShader =
        "varying vec3 vHairPos;\n" +
        shader.fragmentShader
        .replace("#include <map_fragment>",
        "#include <map_fragment>\n" +
        "{\n" +
        "vec2 huv = vMapUv;\n" +
        "float px = max(fwidth(huv.x), 1e-5);\n" +
        "float detail = clamp(0.0016 / px, 0.0, 1.0);\n" +
        /* the warp makes strand lines waver and fade in and out along
           their length — dead-straight parallel lines read as wood grain */
        "float warp = sin(huv.y*90.0 + sin(huv.x*30.0)*2.0) * 0.0022" +
        " + sin(huv.y*23.0 + huv.x*9.0) * 0.0015;\n" +
        "float col = huv.x + warp;\n" +
        "float hashCol = fract(sin(floor(col*850.0)*12.9898)*43758.5453);\n" +
        "float alongFade = 0.55 + 0.45*sin(huv.y*130.0 + hashCol*25.0);\n" +
        "float strandA = sin(col*2600.0) * alongFade;\n" +
        "float strandB = sin(col*940.0 + 1.7) * (0.7 + 0.3*alongFade);\n" +
        "diffuseColor.rgb *= 0.96 + 0.028*strandA*detail + 0.03*strandB" +
        " + (hashCol - 0.5)*0.05*detail;\n" +
        /* some strands run more copper, some deeper brown */
        "diffuseColor.rgb *= mix(vec3(1.0), vec3(1.06, 0.93, 0.89)," +
        " hashCol*0.55*detail);\n" +
        /* roots deeper, tips catch the light; back hair falls to shadow */
        "float rootF = smoothstep(1.66, 1.88, vHairPos.y);\n" +
        "diffuseColor.rgb *= mix(1.07, 0.85, rootF*0.88);\n" +
        "diffuseColor.rgb *= 1.0 - smoothstep(0.02, -0.10, vHairPos.z)*0.16;\n" +
        /* thin the strands back out, with a soft screen-space edge and
           a gentle fade where the long hair ends over the shoulders */
        "float ha = diffuseColor.a * (0.93 + 0.07*strandB*detail);\n" +
        "ha *= mix(0.82, 1.0, smoothstep(1.36, 1.52, vHairPos.y));\n" +
        "float haa = max(fwidth(ha), 0.001);\n" +
        "diffuseColor.a = clamp((ha - " + alphaCut + ") / haa + 0.5, 0.0, 1.0);\n" +
        "}\n")
        .replace("#include <emissivemap_fragment>",
        "#include <emissivemap_fragment>\n" +
        "{\n" +
        "vec3 hv = normalize(vViewPosition);\n" +
        "vec3 hn = normalize(vNormal);\n" +
        "float fres = pow(1.0 - abs(dot(hn, hv)), 2.6);\n" +
        "totalEmissiveRadiance += vec3(0.36, 0.20, 0.12) * fres * 0.13" +
        " * diffuseColor.a;\n" +
        "}\n");
    };
    mat.customProgramCacheKey = function(){ return "hair-finish-" + alphaCut; };
  }

  /* skin finish, painted in the shader by bind-pose position so it stays
     glued to the face: warm cheek glow, deeper natural lips, softer
     brows, a whisper of texture variation, and a gentle warm lift on
     the neck so the jaw shadow never goes grey */
  function addSkinFinish(mat){
    mat.onBeforeCompile = function(shader){
      shader.vertexShader = "varying vec3 vSkinPos;\n" +
        shader.vertexShader.replace("#include <begin_vertex>",
          "#include <begin_vertex>\nvSkinPos = position;");
      shader.fragmentShader = "varying vec3 vSkinPos;\n" +
        "float skinHash(vec3 p){ return fract(sin(dot(p," +
        " vec3(12.9898, 78.233, 37.719)))*43758.5453); }\n" +
        "float skinNoise(vec3 p){ vec3 i = floor(p); vec3 f = fract(p);\n" +
        " f = f*f*(3.0 - 2.0*f);\n" +
        " return mix(mix(mix(skinHash(i), skinHash(i+vec3(1,0,0)), f.x),\n" +
        "                mix(skinHash(i+vec3(0,1,0)), skinHash(i+vec3(1,1,0)), f.x), f.y),\n" +
        "            mix(mix(skinHash(i+vec3(0,0,1)), skinHash(i+vec3(1,0,1)), f.x),\n" +
        "                mix(skinHash(i+vec3(0,1,1)), skinHash(i+vec3(1,1,1)), f.x), f.y), f.z); }\n" +
        shader.fragmentShader
        .replace("#include <roughnessmap_fragment>",
        "#include <roughnessmap_fragment>\n" +
        /* pore-level roughness variation breaks the uniform specular
           sheet that makes skin read as wax */
        "roughnessFactor = clamp(roughnessFactor" +
        " + (skinNoise(vSkinPos*620.0) - 0.5)*0.09, 0.05, 1.0);\n")
        .replace("#include <map_fragment>",
        "#include <map_fragment>\n" +
        "{\n" +
        "vec3 sp = vSkinPos;\n" +
        "float front = smoothstep(0.012, 0.045, sp.z);\n" +
        "float cdx = (abs(sp.x) - 0.052) / 0.036;\n" +
        "float cdy = (sp.y - 1.700) / 0.031;\n" +
        "float cheek = exp(-cdx*cdx - cdy*cdy) * front;\n" +
        "diffuseColor.rgb *= mix(vec3(1.0), vec3(1.08, 0.962, 0.91), cheek * 0.8);\n" +
        "float ldx = sp.x / 0.035;\n" +
        "float ldy = (sp.y - 1.678) / 0.0135;\n" +
        "float lip = (1.0 - smoothstep(0.5, 1.05, ldx*ldx + ldy*ldy))" +
        " * smoothstep(0.028, 0.055, sp.z);\n" +
        "float lipPink = smoothstep(0.015, 0.09, diffuseColor.r - diffuseColor.g);\n" +
        "diffuseColor.rgb *= mix(vec3(1.0), vec3(1.09, 0.85, 0.89), lip * lipPink * 0.9);\n" +
        "float browBand = smoothstep(1.757, 1.768, sp.y)" +
        " * (1.0 - smoothstep(1.781, 1.796, sp.y));\n" +
        "float browX = smoothstep(0.010, 0.026, abs(sp.x))" +
        " * (1.0 - smoothstep(0.060, 0.078, abs(sp.x)));\n" +
        "float lum = dot(diffuseColor.rgb, vec3(0.3333));\n" +
        "float brow = browBand * browX * front * (1.0 - smoothstep(0.05, 0.22, lum));\n" +
        "diffuseColor.rgb = mix(diffuseColor.rgb," +
        " diffuseColor.rgb * 1.5 + vec3(0.032, 0.019, 0.010), brow * 0.55);\n" +
        /* pore-level variation, strongest across nose and cheeks, plus
           a slow warm blotch so no two patches of skin match exactly */
        "float poreZone = front * (0.45 + 0.55*" +
        " exp(-pow((sp.y - 1.715)/0.05, 2.0)));\n" +
        "float pore = skinNoise(sp*620.0)*0.6 + skinNoise(sp*1500.0)*0.4;\n" +
        "diffuseColor.rgb *= 1.0 + (pore - 0.5) * 0.028 * poreZone;\n" +
        "float blotch = skinNoise(sp*46.0) - 0.5;\n" +
        "diffuseColor.rgb *= vec3(1.0 + blotch*0.03*front," +
        " 1.0 + blotch*0.014*front, 1.0 - blotch*0.012*front);\n" +
        /* soft shadow where the hair meets the forehead and temples,
           so the hairline sits on the skin instead of floating over it */
        "float foreAO = smoothstep(1.792, 1.85, sp.y)" +
        " * (1.0 - smoothstep(0.055, 0.085, abs(sp.x))) * front;\n" +
        "diffuseColor.rgb *= 1.0 - foreAO * 0.10;\n" +
        "float temple = smoothstep(0.052, 0.075, abs(sp.x))" +
        " * (1.0 - smoothstep(0.082, 0.098, abs(sp.x)))" +
        " * smoothstep(1.70, 1.76, sp.y)" +
        " * (1.0 - smoothstep(1.79, 1.84, sp.y)) * front;\n" +
        "diffuseColor.rgb *= 1.0 - temple * 0.05;\n" +
        /* ears run warmer and more translucent than the face */
        "float ear = smoothstep(0.070, 0.082, abs(sp.x))" +
        " * smoothstep(1.675, 1.70, sp.y)" +
        " * (1.0 - smoothstep(1.745, 1.775, sp.y));\n" +
        "diffuseColor.rgb *= mix(vec3(1.0), vec3(1.07, 0.93, 0.90), ear*0.7);\n" +
        /* a breath of shadow under the jaw grounds the chin */
        "float jawAO = smoothstep(1.60, 1.635, sp.y)" +
        " * (1.0 - smoothstep(1.65, 1.675, sp.y)) * front" +
        " * (1.0 - smoothstep(0.03, 0.06, abs(sp.x)));\n" +
        "diffuseColor.rgb *= 1.0 - jawAO * 0.045;\n" +
        "float neck = (1.0 - smoothstep(1.585, 1.645, sp.y))" +
        " * smoothstep(1.465, 1.54, sp.y);\n" +
        "diffuseColor.rgb *= mix(vec3(1.0), vec3(1.075, 1.02, 0.97), neck * 0.65);\n" +
        "}\n");
    };
    mat.customProgramCacheKey = function(){ return "skin-finish"; };
  }

  function tuneMaterials(root){
    var maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    root.traverse(function(o){
      if (!o.isMesh) return;
      o.frustumCulled = false;
      if (o.morphTargetDictionary) morphMeshes.push(o);
      var mats = Array.isArray(o.material) ? o.material : [o.material];
      o.material = mats.map(function(m){
        if (!m) return m;
        ["map","normalMap","roughnessMap"].forEach(function(k){
          if (m[k]) m[k].anisotropy = maxAniso;
        });
        var name = (m.name || "").toLowerCase();
        var phys = null;
        function toPhysical(){
          if (phys) return phys;
          /* MeshPhysicalMaterial.copy() cannot read a standard material,
             so carry the shared parameters over by hand */
          phys = new THREE.MeshPhysicalMaterial({
            name:m.name, map:m.map || null, normalMap:m.normalMap || null,
            roughnessMap:m.roughnessMap || null,
            metalnessMap:m.metalnessMap || null, aoMap:m.aoMap || null,
            emissiveMap:m.emissiveMap || null, alphaMap:m.alphaMap || null,
            color:m.color ? m.color.clone() : 0xffffff,
            roughness:m.roughness, metalness:m.metalness || 0,
            emissive:m.emissive ? m.emissive.clone() : 0x000000,
            emissiveIntensity:m.emissiveIntensity || 1,
            transparent:!!m.transparent, opacity:m.opacity,
            alphaTest:m.alphaTest || 0, side:m.side,
            depthWrite:m.depthWrite !== false,
            vertexColors:!!m.vertexColors,
            envMapIntensity:m.envMapIntensity || 1
          });
          if (m.normalScale) phys.normalScale.copy(m.normalScale);
          if (m.aoMapIntensity !== undefined)
            phys.aoMapIntensity = m.aoMapIntensity;
          return phys;
        }
        if (name === "head" || name === "body"){
          var skin = toPhysical();
          /* healthy warm skin, a shade less pale: red up a touch, blue
             down for a golden undertone, matte finish instead of plastic
             shine, and a warm sheen for the subsurface look. The cheek
             glow / lips / brows are painted by addSkinFinish. */
          skin.color.multiply(new THREE.Color(1.035, 0.945, 0.85));
          skin.roughness = 0.64;
          skin.metalness = 0;
          skin.sheen = 0.3;
          skin.sheenColor = new THREE.Color(0.98, 0.68, 0.52);
          skin.sheenRoughness = 0.62;
          skin.clearcoat = 0.015;
          skin.clearcoatRoughness = 0.85;
          skin.specularIntensity = 0.3;
          skin.envMapIntensity = 0.24;
          if (skin.normalScale) skin.normalScale.set(0.85, 0.85);
          addSkinFinish(skin);
          return skin;
        }
        if (name === "eyes"){
          /* wet, glossy eyeballs: the catchlight strip in the env map
             and the eye spot do the sparkling */
          var eye = toPhysical();
          /* sclera a touch off pure white, warm like a real eye */
          eye.color.multiply(new THREE.Color(0.93, 0.912, 0.878));
          eye.roughness = 0.03;
          eye.clearcoat = 1;
          eye.clearcoatRoughness = 0.02;
          eye.specularIntensity = 1.25;
          eye.envMapIntensity = 2.3;
          return eye;
        }
        if (name.indexOf("hair") !== -1){
          var hair = toPhysical();
          /* copper with contrast, but a narrower highlight: the broad
             glossy band was washing the strand detail out into ribbons.
             Anisotropy stretches what shine remains along the strands,
             like the highlight band on real hair. */
          hair.color.multiply(new THREE.Color(0.79, 0.60, 0.51));
          hair.roughness = 0.5;
          hair.sheen = 0.38;
          hair.sheenColor = new THREE.Color(0.72, 0.44, 0.3);
          hair.sheenRoughness = 0.4;
          hair.clearcoat = 0.07;
          hair.clearcoatRoughness = 0.55;
          hair.specularIntensity = 0.6;
          hair.envMapIntensity = 0.42;
          if ("anisotropy" in hair) hair.anisotropy = 0.75;
          /* the shader re-sharpens alpha around its cut and hands back
             a soft 0..1 edge; the MASK layer then discards below 0.5,
             the BLEND layer keeps its soft flyaways */
          var isBlend = !!hair.transparent;
          if (hair.alphaTest > 0) hair.alphaTest = 0.5;
          if (isBlend) hair.depthWrite = false;
          addHairMotion(hair, isBlend ? "0.17" : "0.40");
          return hair;
        }
        if (o.name === "Tongue_Mesh"){
          /* tongue sits in shadow inside the mouth: darker, less glossy,
             so it stops reading as a pink prop when she speaks */
          var tg = toPhysical();
          tg.color.multiply(new THREE.Color(0.62, 0.5, 0.52));
          tg.roughness = 0.48; tg.clearcoat = 0.3;
          tg.clearcoatRoughness = 0.45; tg.envMapIntensity = 0.28;
          return tg;
        }
        if (name === "teeth" || o.name === "Teeth_Mesh"){
          /* natural teeth are warm ivory, dimmer than the key light,
             never the blue-white of a dental ad */
          m.color.multiply(new THREE.Color(0.76, 0.71, 0.64));
          m.roughness = 0.42; m.envMapIntensity = 0.28; return m;
        }
        if (name === "eyelash"){
          /* softer lashes: a touch lighter and warmer than painted
             black, alpha eased so the fringe melts into the lid line
             instead of stamping a hard crescent over the eye */
          m.depthWrite = false;
          m.color.multiply(new THREE.Color(1.3, 1.2, 1.12));
          m.opacity = 0.94;
          m.roughness = 0.7; m.envMapIntensity = 0.3;
          m.onBeforeCompile = function(shader){
            shader.fragmentShader = shader.fragmentShader.replace(
              "#include <map_fragment>",
              "#include <map_fragment>\n" +
              "diffuseColor.a *= 0.9;\n" +
              "diffuseColor.rgb *= vec3(1.12, 1.0, 0.9);\n");
          };
          m.customProgramCacheKey = function(){ return "lash-soft"; };
          return m;
        }
        if (name === "eyeao"){
          m.depthWrite = false;
          m.opacity = 0.9;
          m.roughness = 0.6; m.envMapIntensity = 0.35;
          return m;
        }
        m.roughness = Math.min(m.roughness, 0.82);
        m.envMapIntensity = 0.45;
        return m;
      });
      if (o.material.length === 1) o.material = o.material[0];
      if (/hair_1/.test(o.name)) o.renderOrder = 3;
      if (!softwareGL){
        o.castShadow = /Hair|Head_Mesh/.test(o.name);
        o.receiveShadow = /Head_Mesh|Body_Mesh|look/.test(o.name);
      }
    });
  }

  /* rotate a bone so the limb pointing at `child` aims along `desired`
     (world space) — axis-agnostic posing for the T-pose rig */
  function swingBone(bone, child, desired, blend){
    model.updateMatrixWorld(true);
    var bp = new THREE.Vector3(), cp = new THREE.Vector3();
    bone.getWorldPosition(bp); child.getWorldPosition(cp);
    var dir = cp.sub(bp).normalize();
    var qDelta = new THREE.Quaternion().setFromUnitVectors(
      dir, desired.clone().normalize());
    qDelta.slerp(new THREE.Quaternion(), 1 - blend);
    var parentWorld = new THREE.Quaternion();
    bone.parent.getWorldQuaternion(parentWorld);
    var local = parentWorld.clone().invert()
      .multiply(qDelta).multiply(parentWorld);
    bone.quaternion.premultiply(local);
    model.updateMatrixWorld(true);
  }
  function captureBoneBase(name){
    var b = bones[name];
    if (!b) return;
    var pw = new THREE.Quaternion();
    b.parent.getWorldQuaternion(pw);
    boneBase[name] = { local:b.quaternion.clone(), parentWorld:pw };
  }
  /* apply a world-space euler offset on top of the captured base pose */
  var tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler();
  function poseBone(name, pitch, yaw, roll){
    var b = bones[name], base = boneBase[name];
    if (!b || !base) return;
    tmpE.set(pitch, yaw, roll, "YXZ");
    tmpQ.setFromEuler(tmpE);
    var local = base.parentWorld.clone().invert()
      .multiply(tmpQ).multiply(base.parentWorld);
    b.quaternion.copy(local).multiply(base.local);
  }

  function onModelLoaded(gltf){
    model = gltf.scene;
    scene.add(model);
    tuneMaterials(model);
    model.traverse(function(o){ if (o.isBone) bones[o.name] = o; });

    /* arms down and slightly back, elbows soft — out of the close-up */
    if (bones.LeftArm && bones.LeftForeArm){
      swingBone(bones.LeftArm, bones.LeftForeArm,
                new THREE.Vector3(0.30, -1, -0.06), 0.96);
      swingBone(bones.LeftForeArm, bones.LeftHand,
                new THREE.Vector3(0.22, -1, 0.16), 0.85);
    }
    if (bones.RightArm && bones.RightForeArm){
      swingBone(bones.RightArm, bones.RightForeArm,
                new THREE.Vector3(-0.30, -1, -0.06), 0.96);
      swingBone(bones.RightForeArm, bones.RightHand,
                new THREE.Vector3(-0.22, -1, 0.16), 0.85);
    }
    ["Head","Neck","Spine","Spine1","Spine2","LeftEye","RightEye",
     "LeftShoulder","RightShoulder"].forEach(captureBoneBase);
    if (bones.Neck) neckBaseY = bones.Neck.position.y;
    if (bones.Spine2) spine2BaseY = bones.Spine2.position.y;

    /* dark mouth cavity behind the teeth: without it the inside of the
       mouth is lit like the face and the teeth/tongue read as props.
       It follows the head bone and grows a little as the jaw opens. */
    if (bones.Head){
      model.updateMatrixWorld(true);
      cavityBase = bones.Head.worldToLocal(new THREE.Vector3(0, 1.668, 0.016));
      cavity = new THREE.Mesh(
        new THREE.SphereGeometry(1, 24, 16),
        new THREE.MeshBasicMaterial({ color:0x33120f }));
      cavity.scale.set(0.026, 0.014, 0.032);
      cavity.frustumCulled = false;
      scene.add(cavity);
    }

    ready = true;
    resolve(ext);
    statusEl.textContent = "מוכנה — בחר משפט או כתוב אחד משלך";
    resize();
  }

  var mood = "happy";
  var nextBlink = performance.now() + 1600, blinkT = -1, doubleBlink = false;
  var neckBaseY = null, spine2BaseY = null;
  var cavity = null, cavityBase = null;

  /* =====================================================================
     Lip-sync engine
     The sentence is split into short phrases; each phrase is spoken as
     its own utterance, so every phrase start is a real timing anchor
     from the voice itself (onstart). Inside a phrase, phonemes are
     scheduled by relative duration weights. The global rate factor
     (calib) is learned from how long phrases actually took, and word
     boundary events, when the device provides them, re-anchor the
     track mid-phrase. Between phrases the mouth fully closes.
     ===================================================================== */
  var LEAD_MS = 30;          /* lips perceptually lead the sound a touch */
  var calib = 1.14;          /* learned ms-per-weight-unit scale */
  var syncOffset = 0;        /* user slider, ms; + = lips later */
  var session = null;        /* active speech session */
  var simTimers = [];
  var syncLog = [];
  function slog(msg){
    syncLog.push(msg);
    if (syncLog.length > 60) syncLog.shift();
    if (window.console) console.log("[lipsync] " + msg);
  }

  /* relative phoneme durations (weight units ~ ms at reference rate) */
  var PH_W = { sil:42, PP:56, FF:78, TH:68, DD:52, kk:62, CH:92, SS:84,
               nn:62, RR:66, aa:100, E:90, I:78, O:98, U:88 };
  var DIGRAPHS = { th:"TH", ch:"CH", sh:"CH", ph:"FF", wh:"U", ck:"kk",
                   ng:"nn", qu:"kk", oo:"U", ee:"I", ea:"I", ai:"E", ay:"E",
                   ow:"O", ou:"O", oa:"O", au:"O", aw:"O", oi:"O", oy:"O",
                   ie:"I", ei:"E", ey:"E", ue:"U", ui:"U", er:"RR", ur:"RR",
                   ir:"RR", or:"O" };
  var LETTERS = { a:"aa", e:"E", i:"I", o:"O", u:"U", y:"I",
                  p:"PP", b:"PP", m:"PP", f:"FF", v:"FF", t:"DD", d:"DD",
                  k:"kk", g:"kk", c:"kk", s:"SS", z:"SS", n:"nn", l:"nn",
                  r:"RR", j:"CH", w:"U", h:"aa" };
  var LONG_VOWEL = { a:"E", e:"I", i:"aa", o:"O", u:"U" };
  var FUNCTION_WORDS = { the:1, a:1, an:1, to:1, of:1, and:1, is:1, it:1,
    in:1, on:1, for:1, with:1, you:1, i:1, my:1, me:1, we:1, are:1,
    be:1, do:1, so:1, at:1, by:1, or:1, if:1, am:1 };

  function wordToPhonemes(rawWord){
    var word = rawWord.toLowerCase().replace(/[^a-z']/g, "");
    if (!word) return [];
    word = word.replace(/tion/g, "shun").replace(/sion/g, "shun")
               .replace(/ough/g, "uff").replace(/'/g, "");
    /* silent final e lengthens the vowel before it: make, like, home */
    var longAt = -1;
    var m = word.match(/[aeiou][bcdfghjklmnpqrstvwxz]e$/);
    if (m && word.length > 2){
      longAt = word.length - 3;
      word = word.slice(0, -1);
    }
    var out = [], firstVowelSeen = false;
    for (var i=0;i<word.length;i++){
      var ch = word[i], two = word.substr(i,2), v = null, adv = 1;
      if (DIGRAPHS[two]){ v = DIGRAPHS[two]; adv = 2; }
      else if (ch === "x"){ out.push({v:"kk",w:PH_W.kk}); v = "SS"; }
      else if (ch === "c" && /[eiy]/.test(word[i+1] || "")) v = "SS";
      else if (ch === "g" && /[ei]/.test(word[i+1] || "")) v = "CH";
      else v = LETTERS[ch];
      if (!v){ continue; }
      if (i === longAt && LONG_VOWEL[ch]) v = LONG_VOWEL[ch];
      /* doubled consonants sound once */
      if (adv === 1 && word[i+1] === ch && !"aeiou".includes(ch)) i++;
      var w = PH_W[v] || 70;
      var isVowel = "aa E I O U".split(" ").indexOf(v) !== -1;
      var amp = isVowel ? 1 : 0.85;
      if (isVowel && !firstVowelSeen){
        w *= 1.18; amp = 1.2; firstVowelSeen = true;  /* stressed syllable */
      }
      if (ch === "y" && i === 0) w *= 0.55;
      out.push({ v:v, w:w, amp:amp });
      i += adv - 1;
    }
    return out;
  }

  /* split into phrases at punctuation; long runs split before conjunctions */
  function buildPhrases(text){
    var tokens = text.trim().split(/\s+/).filter(Boolean);
    var phrases = [], cur = [];
    function flush(punct){
      if (!cur.length) return;
      phrases.push({ words:cur, punct:punct || "" });
      cur = [];
    }
    tokens.forEach(function(tok, ti){
      cur.push(tok);
      var punct = (tok.match(/[.!?;:,…]+$/) || [""])[0];
      var next = (tokens[ti+1] || "").toLowerCase().replace(/[^a-z]/g, "");
      if (/[.!?;:,…]/.test(punct)) flush(punct);
      else if (cur.length >= 8 && /^(and|but|so|because|which|who|when|then)$/.test(next))
        flush("");
      else if (cur.length >= 11) flush("");
    });
    flush("");
    /* attach timing structure */
    var globalIdx = 0;
    phrases.forEach(function(ph){
      ph.text = ph.words.join(" ");
      ph.segs = []; ph.wordSpans = [];
      var wPos = 0, charPos = 0;
      ph.words.forEach(function(tok, wi){
        var clean = tok.toLowerCase().replace(/[^a-z']/g, "");
        var scale = FUNCTION_WORDS[clean] ? 0.74 : 1;
        var phons = wordToPhonemes(tok);
        var wStart = wPos;
        phons.forEach(function(p){
          var w = p.w * scale;
          ph.segs.push({ v:p.v, w0:wPos, w1:wPos + w,
                         amp:(p.amp || 0.85) * (scale < 1 ? 0.78 : 1) });
          wPos += w;
        });
        if (!phons.length){ /* numbers/symbols: give the mouth a beat */
          ph.segs.push({ v:"aa", w0:wPos, w1:wPos + 90, amp:0.9 });
          wPos += 90;
        }
        ph.wordSpans.push({ text:tok, charStart:charPos,
                            w0:wStart, w1:wPos, globalIdx:globalIdx++ });
        charPos += tok.length + 1;
        if (wi < ph.words.length - 1){
          ph.segs.push({ v:"sil", w0:wPos, w1:wPos + PH_W.sil, amp:0 });
          wPos += PH_W.sil;
        }
      });
      /* phrase-final lengthening, like real speech */
      var last = ph.segs[ph.segs.length - 1];
      if (last){ var extra = (last.w1 - last.w0) * 0.4; last.w1 += extra; wPos += extra; }
      ph.totalW = wPos;
      ph.pauseAfter = /[.!?…]/.test(ph.punct) ? 340 :
                      /[;:]/.test(ph.punct) ? 240 :
                      /[,،]/.test(ph.punct) ? 170 : 90;
    });
    return phrases;
  }

  /* ---------- voice: the most natural English voice on the device --- */
  var voice = null;
  function voiceScore(v){
    if (!/^en([-_]|$)/i.test(v.lang || "")) return -1;
    var n = (v.name || "").toLowerCase(), s = 0;
    if (/natural|neural/.test(n)) s += 70;         /* Edge/Windows neural */
    if (/online/.test(n)) s += 25;
    if (/\baria\b/.test(n)) s += 45;
    if (/\bjenny\b/.test(n)) s += 42;
    if (/\b(michelle|ana|emma|ava|sonia|libby)\b/.test(n)) s += 34;
    if (/google us english/.test(n)) s += 38;
    if (/google uk english female/.test(n)) s += 30;
    if (/\bsamantha\b/.test(n)) s += 34;           /* Apple */
    if (/\b(karen|moira|tessa|fiona)\b/.test(n)) s += 20;
    if (/\bzira\b/.test(n)) s += 16;
    if (/female/.test(n)) s += 14;
    if (/^en[-_]us/i.test(v.lang)) s += 20;
    else if (/^en[-_]gb/i.test(v.lang)) s += 6;
    if (/\b(david|daniel|christopher|eric|guy|brian|alex|fred|ralph)\b/.test(n))
      s -= 60;
    if (/espeak|festival|pico/.test(n)) s -= 80;   /* robotic fallbacks */
    return s;
  }
  function pickVoice(){
    if (!("speechSynthesis" in window)) return;
    var vs = speechSynthesis.getVoices();
    var best = null, bestScore = -1;
    vs.forEach(function(v){
      var s = voiceScore(v);
      if (s > bestScore){ bestScore = s; best = v; }
    });
    voice = bestScore >= 0 ? best : null;
    var label = document.getElementById("voiceName");
    if (label) label.textContent = voice
      ? "הקול שנבחר מהמכשיר: " + voice.name
      : "לא נמצא קול אנגלי במכשיר — השפתיים יזוזו בלי קול.";
  }
  if ("speechSynthesis" in window){
    pickVoice();
    speechSynthesis.addEventListener("voiceschanged", pickVoice);
  }
  function setSubtitleWords(phrases){
    subtitle.textContent = "";
    phrases.forEach(function(ph, pi){
      ph.wordSpans.forEach(function(ws){
        var s = document.createElement("span");
        s.className = "w"; s.textContent = ws.text;
        ws.el = s;
        subtitle.appendChild(s);
        subtitle.appendChild(document.createTextNode(" "));
      });
    });
  }
  var highlighted = null;
  function highlightWord(ws){
    if (highlighted === ws) return;
    if (highlighted && highlighted.el) highlighted.el.classList.remove("on");
    highlighted = ws;
    if (ws && ws.el) ws.el.classList.add("on");
  }

  function endSession(reason){
    if (!session) return;
    var done = session.onEnd; session = null;
    if (done) try { done(reason); } catch(e) {}
    simTimers.forEach(clearTimeout); simTimers = [];
    highlightWord(null);
    statusEl.textContent = "מוכנה — בחר משפט או כתוב אחד משלך";
    slog("session end (" + reason + "), calib=" + calib.toFixed(3));
  }
  function stopSpeaking(){ endSession("stop"); }

  function phraseStarted(ph, source){
    if (!session) return;
    var now = performance.now();
    session.active = ph;
    session.phraseStart = now;
    session.msPerUnit = calib;
    session.lastEvent = now;
    slog("phrase start [" + source + "] \"" + ph.text + "\" expected " +
         Math.round(ph.totalW * calib) + "ms");
  }
  function phraseEnded(ph, source){
    if (!session) return;
    var now = performance.now();
    session.lastEvent = now;
    if (session.active === ph && session.phraseStart){
      var measured = now - session.phraseStart;
      var implied = measured / ph.totalW;
      if (measured > 120 && implied > 0.45 && implied < 2.4){
        calib = Math.min(1.9, Math.max(0.6, calib * 0.62 + implied * 0.38));
        slog("phrase end [" + source + "] measured " + Math.round(measured) +
             "ms, implied " + implied.toFixed(3) + ", calib now " + calib.toFixed(3));
      }
    }
    if (session.active === ph) session.active = null;
    highlightWord(null);
    /* people blink at phrase boundaries */
    nextBlink = Math.min(nextBlink, now + 320 + Math.random()*300);
    if (ph === session.phrases[session.phrases.length - 1])
      endSession("done");
  }

  /* no usable voice: run the same timing track silently */
  function simulatePhrases(phrases, fromIdx){
    var delay = 60;
    for (var i=fromIdx;i<phrases.length;i++){
      (function(ph, at){
        simTimers.push(setTimeout(function(){
          if (!session) return;
          phraseStarted(ph, "sim");
          simTimers.push(setTimeout(function(){
            phraseEnded(ph, "sim");
          }, ph.totalW * calib));
        }, at));
      })(phrases[i], delay);
      delay += phrases[i].totalW * calib + phrases[i].pauseAfter;
    }
  }

  var pendingRes = null;
  function selfSay(text, o){
    o = o || {};
    text = (text || "").trim();
    if (!text) return Promise.resolve("empty");
    if (!ready) return Promise.resolve("notready");
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    stopSpeaking();
    var phrases = buildPhrases(text);
    if (!phrases.length) return Promise.resolve("empty");
    var P = new Promise(function(res){ pendingRes = res; });
    setSubtitleWords(phrases);
    session = { phrases:phrases, active:null, phraseStart:0,
                msPerUnit:calib, lastEvent:performance.now(),
                startedAny:false, spokeAt:performance.now(), onEnd:pendingRes };
    statusEl.textContent = "מדברת…";
    slog("speak: " + phrases.length + " phrase(s), calib=" + calib.toFixed(3));

    var canSpeak = "speechSynthesis" in window;
    if (!canSpeak){ simulatePhrases(phrases, 0); return P; }

    phrases.forEach(function(ph){
      var u = new SpeechSynthesisUtterance(ph.text);
      /* near-natural rate and untouched pitch: pitch-shifting a neural
         voice is what makes it sound synthetic */
      u.lang = o.lang || "en-US"; u.rate = o.rate || 0.97; u.pitch = 1.0; u.volume = 1;
      if (o.voice || voice) u.voice = o.voice || voice;
      u.onstart = function(){
        if (session) session.startedAny = true;
        phraseStarted(ph, "voice");
      };
      u.onboundary = function(e){
        /* word timing from the voice itself: re-anchor mid-phrase */
        if (!session || session.active !== ph ||
            typeof e.charIndex !== "number") return;
        var ws = null;
        for (var i=0;i<ph.wordSpans.length;i++)
          if (ph.wordSpans[i].charStart <= e.charIndex) ws = ph.wordSpans[i];
        if (!ws || ws.w0 < 60) return;
        var now = performance.now();
        var scheduled = session.phraseStart + ws.w0 * session.msPerUnit;
        var err = now - scheduled;
        session.phraseStart += err * 0.85;
        var implied = (now - session.phraseStart) / ws.w0;
        if (implied > 0.5 && implied < 2.2)
          session.msPerUnit = session.msPerUnit * 0.55 + implied * 0.45;
        session.lastEvent = now;
        slog("boundary \"" + ws.text + "\" err " + Math.round(err) + "ms, corrected");
      };
      u.onend = function(){ phraseEnded(ph, "voice"); };
      u.onerror = function(ev){
        slog("utterance error: " + (ev && ev.error));
        if (!session) return;
        if (!session.startedAny){
          /* voice unusable on this device: silent timing track instead */
          speechSynthesis.cancel();
          simulatePhrases(phrases, 0);
        } else {
          phraseEnded(ph, "error");
        }
      };
      speechSynthesis.speak(u);
    });

    /* some Android voices never fire onstart: anchor by estimate */
    simTimers.push(setTimeout(function(){
      if (session && !session.startedAny && speechSynthesis.speaking){
        session.startedAny = true;
        phraseStarted(phrases[0], "estimated-anchor");
        session.phraseStart = session.spokeAt + 280;
      }
    }, 750));
      return P;
  }

  var extTimer = 0, bMode = false, extRate = 1;
  function phraseOfChar(ci){
    var acc = 0;
    for (var i=0;i<session.phrases.length;i++){
      var ph = session.phrases[i];
      ph.charOff = acc;
      var len = ph.text.length + 1;
      if (ci < acc + len) return ph;
      acc += len;
    }
    return session.phrases[session.phrases.length-1];
  }
  function extSpeak(text, rate){
    text = (text || "").trim();
    stopSpeaking(); clearTimeout(extTimer); bMode = false;
    if (!text || !ready) return;
    var phrases = buildPhrases(text);
    if (!phrases.length) return;
    setSubtitleWords(phrases);
    extRate = rate || 1;
    session = { phrases:phrases, active:null, phraseStart:0, ext:true,
                msPerUnit:calib/extRate, lastEvent:performance.now(),
                startedAny:true, spokeAt:performance.now() };
    phraseOfChar(1e9);
    /* timing estimate until the voice reports word boundaries */
    var saved = calib; calib = calib/extRate;
    simulatePhrases(phrases, 0);
    calib = saved;
  }
  function extBoundary(ci){
    if (!session || typeof ci !== "number") return;
    if (!bMode){ bMode = true; simTimers.forEach(clearTimeout); simTimers = []; }
    var ph = phraseOfChar(ci), local = ci - ph.charOff, ws = null;
    for (var i=0;i<ph.wordSpans.length;i++)
      if (ph.wordSpans[i].charStart <= local) ws = ph.wordSpans[i];
    if (!ws) return;
    var now = performance.now();
    if (session.active !== ph){
      if (session.active) { session.active = null; highlightWord(null); }
      session.active = ph;
      session.phraseStart = now - ws.w0 * session.msPerUnit;
    } else {
      var scheduled = session.phraseStart + ws.w0 * session.msPerUnit;
      session.phraseStart += (now - scheduled) * 0.85;
      if (ws.w0 >= 60){
        var implied = (now - session.phraseStart) / ws.w0;
        if (implied > 0.5/extRate && implied < 2.2/extRate)
          session.msPerUnit = session.msPerUnit * 0.55 + implied * 0.45;
      }
    }
    session.lastEvent = now;
    clearTimeout(extTimer);
    var left = (ph.totalW - ws.w0) * session.msPerUnit + 60;
    extTimer = setTimeout(function(){
      if (session && session.active === ph){ session.active = null; highlightWord(null);
        nextBlink = Math.min(nextBlink, performance.now() + 320 + Math.random()*300); }
    }, left);
  }
  function extEnd(){ clearTimeout(extTimer); if (session) endSession("done"); }
  /* real AI voice: the audio itself drives timing and mouth opening */
  function sayAudio(text, buf, actx){
    text = (text || "").trim();
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (session && session.src) try { session.src.onended = null; session.src.stop(); } catch(e) {}
    stopSpeaking(); clearTimeout(extTimer);
    if (!ready || !buf) return Promise.resolve("notready");
    var phrases = buildPhrases(text);
    if (!phrases.length) return Promise.resolve("empty");
    /* one continuous track: all phrases end to end */
    var all = { text:text, segs:[], wordSpans:[], punct:"", pauseAfter:0 }, off = 0, ci = 0;
    phrases.forEach(function(ph, pi){
      ph.segs.forEach(function(g){ all.segs.push({ v:g.v, w0:g.w0+off, w1:g.w1+off, amp:g.amp }); });
      ph.wordSpans.forEach(function(ws){ all.wordSpans.push({ text:ws.text, charStart:ws.charStart+ci,
        w0:ws.w0+off, w1:ws.w1+off, globalIdx:ws.globalIdx }); });
      off += ph.totalW; ci += ph.text.length + 1;
      if (pi < phrases.length-1){ all.segs.push({ v:"sil", w0:off, w1:off+PH_W.sil, amp:0 }); off += PH_W.sil; }
    });
    all.totalW = off;
    setSubtitleWords([all]);
    /* loudness envelope at 100 frames/s, normalised */
    var data = buf.getChannelData(0), sr = buf.sampleRate, hop = Math.max(1, Math.round(sr/100));
    var n = Math.ceil(data.length / hop), env = new Float32Array(n);
    for (var f=0; f<n; f++){ var sum=0, c=0; for (var j=f*hop; j<Math.min(data.length,(f+1)*hop); j++){ sum += data[j]*data[j]; c++; } env[f] = Math.sqrt(sum/Math.max(1,c)); }
    var sorted = Array.from(env).sort(function(a,b){return a-b;}), ref = sorted[Math.floor(n*0.95)] || 1;
    for (f=0; f<n; f++) env[f] = Math.min(1.3, env[f] / (ref || 1));
    /* smooth the loudness like a real jaw: quick to open, a little slower to close */
    var sm = new Float32Array(n), cur = 0;
    for (f=0; f<n; f++){ cur += (env[f] - cur) * (env[f] > cur ? 0.7 : 0.35); sm[f] = cur; }
    /* text advances with the voice: full speed on vowels, slower on quiet
       consonants (s, f, sh, t), and it holds during real pauses */
    var V = new Float32Array(n+1);
    for (f=0; f<n; f++){ var e = env[f];
      V[f+1] = V[f] + (e < 0.035 ? 0 : Math.max(0.35, Math.min(1, e / 0.12))); }
    env = sm;
    var Vt = V[n] || 1;
    var src = actx.createBufferSource(); src.buffer = buf; src.connect(actx.destination);
    var t0 = actx.currentTime + 0.06;
    var outLat = (actx.outputLatency || actx.baseLatency || 0);
    function frame(){ var t = actx.currentTime - t0 - outLat + (LEAD_MS - syncOffset)/1000; return Math.floor(t*100); }
    var P = new Promise(function(res){ pendingRes = res; });
    session = { phrases:[all], active:all, phraseStart:performance.now(), msPerUnit:1, ext:true,
      lastEvent:performance.now(), startedAny:true, spokeAt:performance.now(), onEnd:pendingRes, src:src,
      wposFn:function(){ var i = frame(); if (session) session.lastEvent = performance.now();
        if (i < 0) return -100; if (i >= n) return all.totalW + 100; return V[i] / Vt * all.totalW; },
      envFn:function(){ var i = frame(); return (i >= 0 && i < n) ? env[i] : 0; } };
    src.onended = function(){ if (session && session.src === src) endSession("done"); };
    src.start(t0);
    /* safety: never leave the app waiting if the audio clock stalls */
    setTimeout(function(){ if (session && session.src === src){ try { src.onended = null; src.stop(); } catch(e) {} endSession("timeout"); } },
               (buf.duration + 2) * 1000);
    return P;
  }
  var ext = {
    sayAudio: sayAudio,
    speak: extSpeak, boundary: extBoundary, end: extEnd, say: selfSay,
    stopSay: function(){ if ("speechSynthesis" in window) speechSynthesis.cancel();
      if (session && session.src) try { session.src.onended = null; session.src.stop(); } catch(e) {}
      stopSpeaking(); },
    setOffset: function(ms){ syncOffset = +ms || 0; },
    get voiceName(){ return voice ? voice.name : null; },
    get audioEnv(){ return session && session.envFn ? session.envFn() : null; },
    get calib(){ return calib; }, get log(){ return syncLog.slice(); },
    word: function(w, ms){ /* single-word fallback */
      if (!session || !session.ext) extSpeak(w, 1);
    },
    state: function(s){
      if (s === "listening") setExpr("listening", 2400, { brow:0.32, tilt:-0.085, pitch:0.012 });
      else if (s === "thinking") setExpr("listening", 1800, { brow:0.4, tilt:0.06, pitch:-0.01 });
    },
    get speaking(){ return !!(session && session.active); },
    get jaw(){ return morphCur.jawOpen || 0; },
    get expression(){ return exprName; },
    destroy: function(){
      dead = true; cancelAnimationFrame(rafId); clearTimeout(extTimer);
      simTimers.forEach(clearTimeout); session = null;
      if (ro) ro.disconnect();
      try {
        scene.traverse(function(o){
          if (o.geometry) o.geometry.dispose();
          if (o.material) [].concat(o.material).forEach(function(m){
            for (var k in m) if (m[k] && m[k].isTexture) m[k].dispose();
            m.dispose();
          });
        });
        if (scene.environment) scene.environment.dispose();
        renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss();
      } catch(e) {}
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  };

  var lastFrame = performance.now(), lastRender = 0;
  var headCur = { yaw:0, pitch:0, roll:0 };
  var headPrev = { yaw:0, pitch:0 };
  var hairSpring = { x:0, y:0, vx:0, vy:0 };
  var hairSpringTip = { x:0, y:0, vx:0, vy:0 };
  var speechEnv = 0;
  var shrugCur = 0;
  var eyePos = { x:0, y:0 };
  var glance = { x:0, y:0, tx:0, ty:0, next:0 };
  var micro = { x:0, y:0, tx:0, ty:0, next:0 };
  var browRaise = 0.15, smileCur = 0.62;

  /* Natural conversational speech opens the mouth only a little.
     The viseme blendshapes already carry most of the jaw drop, so the
     extra jawOpen on top stays small — stacking both at full strength
     was what made the mouth gape out of proportion to the words. */
  var V_AMP = { sil:0, PP:.78, FF:.62, TH:.52, DD:.48, kk:.48, CH:.54, SS:.52,
                nn:.46, RR:.52, aa:.54, E:.52, I:.48, O:.56, U:.54 };
  var V_JAW = { sil:0, PP:0, FF:.02, TH:.05, DD:.04, kk:.06, CH:.055, SS:.025,
                nn:.035, RR:.09, aa:.20, E:.115, I:.07, O:.175, U:.115 };
  /* extra shaping per sound, on top of its viseme blendshape */
  var V_EXTRA = {
    PP:{ mouthPressLeft:.4, mouthPressRight:.4 },
    FF:{ mouthUpperUpLeft:.18, mouthUpperUpRight:.18 },
    TH:{ tongueOut:.16 },
    SS:{ mouthStretchLeft:.2, mouthStretchRight:.2 },
    E: { mouthStretchLeft:.26, mouthStretchRight:.26 },
    I: { mouthStretchLeft:.34, mouthStretchRight:.34 },
    O: { mouthFunnel:.3, jawForward:.28 },
    U: { mouthPucker:.38, mouthFunnel:.2, jawForward:.34 },
    CH:{ mouthFunnel:.18, jawForward:.12 },
    RR:{ mouthFunnel:.15, jawForward:.18 },
    aa:{ jawForward:.07 }
  };
  var MOOD_FACE = {
    happy:     { smile:0.66, cheek:0.42, squint:0.12, brow:0.16, wide:0,    jaw:0.01 },
    neutral:   { smile:0.16, cheek:0.08, squint:0.02, brow:0.04, wide:0,    jaw:0 },
    surprised: { smile:0.05, cheek:0.02, squint:0,    brow:0.74, wide:0.58, jaw:0.13 }
  };
  var MORPH_KEYS = ["viseme_sil","viseme_PP","viseme_FF","viseme_TH","viseme_DD",
    "viseme_kk","viseme_CH","viseme_SS","viseme_nn","viseme_RR","viseme_aa",
    "viseme_E","viseme_I","viseme_O","viseme_U","jawOpen","mouthSmileLeft",
    "mouthSmileRight","mouthDimpleLeft","mouthDimpleRight","cheekSquintLeft",
    "cheekSquintRight","eyeSquintLeft","eyeSquintRight","eyeWideLeft",
    "eyeWideRight","browInnerUp","browOuterUpLeft","browOuterUpRight",
    "mouthPressLeft","mouthPressRight","mouthFunnel","mouthPucker",
    "mouthStretchLeft","mouthStretchRight","tongueOut","mouthUpperUpLeft",
    "mouthUpperUpRight","noseSneerLeft","noseSneerRight","browDownLeft",
    "browDownRight","mouthFrownLeft","mouthFrownRight","mouthClose",
    "jawForward","mouthLeft","mouthRight","cheekPuff"];
  var morphCur = {}, morphTgt = {};
  MORPH_KEYS.forEach(function(k){ morphCur[k] = 0; morphTgt[k] = 0; });
  morphCur.mouthSmileLeft = morphCur.mouthSmileRight = 0.62;
  morphCur.cheekSquintLeft = morphCur.cheekSquintRight = 0.40;

  /* =====================================================================
     Expression engine — she never sits in one frozen expression.
     Idle: a weighted repertoire (soft smile, bright, curious, thinking,
     listening, playful, relaxed, pleased) cycles every few seconds.
     Speaking: the expression follows the sentence — questions raise the
     brows and tilt the head the other way, exclamations and praise
     bloom into a bigger smile with a nod, "hmm / let me think" looks
     away thoughtfully, and every plain phrase gets its own small random
     tilt/brow/smile level, with micro-shifts inside long phrases.
     Emphasis words (great, perfect, really…) pulse the brows.
     All values are offsets around the chosen mood, smoothed per frame.
     ===================================================================== */
  var exprName = "soft";
  var exprCur = { smile:.6, cheek:.38, squint:.1, brow:.16, browAsym:0,
                  browDown:0, wide:0, press:0, frown:0,
                  tilt:-.045, pitch:0, yaw:0, gazeX:0, gazeY:0 };
  var exprTgt = {};
  for (var ek0 in exprCur) exprTgt[ek0] = exprCur[ek0];
  var exprUntil = 0, exprMicroNext = 0;
  var lastPhraseSeen = null, lastWordSeen = null, wasSpeaking = false;
  var browPulse = 0, nodPulse = 0, nodStart = -1;
  function exprBase(mf){
    return { smile:mf.smile, cheek:mf.cheek, squint:mf.squint, brow:mf.brow,
             browAsym:0, browDown:0, wide:mf.wide, press:0, frown:0,
             tilt:-0.04, pitch:0, yaw:0, gazeX:0, gazeY:0 };
  }
  function setExpr(name, durMs, over){
    exprName = name;
    exprUntil = performance.now() + durMs;
    var base = exprBase(MOOD_FACE[mood]);
    for (var k in exprTgt)
      exprTgt[k] = (over && over[k] !== undefined) ? over[k] : base[k];
  }
  function triggerNod(){ if (nodStart < 0) nodStart = performance.now(); }
  function pickIdleExpr(){
    var mf = MOOD_FACE[mood];
    var opts = [
      ["soft",      3.0, { smile:mf.smile*0.8, tilt:-0.045 }],
      ["bright",    2.2, { smile:Math.min(0.9, mf.smile+0.2),
                           cheek:mf.cheek+0.18, squint:mf.squint+0.14,
                           brow:mf.brow+0.14, tilt:-0.07 }],
      ["curious",   1.6, { smile:mf.smile*0.55, brow:mf.brow+0.38,
                           browAsym:0.55, wide:mf.wide+0.26,
                           tilt:0.055, yaw:0.03, gazeX:0.14 }],
      ["thinking",  1.4, { smile:mf.smile*0.3, brow:mf.brow+0.1,
                           browDown:0.3, press:0.3, frown:0.08,
                           tilt:-0.085, pitch:-0.025,
                           gazeX:-0.38, gazeY:0.32 }],
      ["listening", 1.8, { smile:mf.smile*0.92, brow:mf.brow+0.2,
                           tilt:-0.09, pitch:0.015 }],
      ["playful",   1.3, { smile:Math.min(0.94, mf.smile+0.26),
                           cheek:mf.cheek+0.22, squint:mf.squint+0.2,
                           brow:mf.brow+0.08, browAsym:-0.45, tilt:0.04 }],
      ["relaxed",   1.8, { smile:mf.smile*0.45,
                           brow:Math.max(0, mf.brow-0.06),
                           squint:mf.squint+0.05, tilt:-0.018, pitch:0.01 }],
      ["pleased",   1.6, { smile:mf.smile+0.13, cheek:mf.cheek+0.12,
                           brow:mf.brow+0.1, tilt:-0.06 }]
    ];
    var total = 0, i;
    for (i=0;i<opts.length;i++) total += opts[i][1];
    var r = Math.random()*total, pick = opts[0];
    for (i=0;i<opts.length;i++){ r -= opts[i][1]; if (r <= 0){ pick = opts[i]; break; } }
    if (pick[0] === exprName)  /* never repeat the same face twice */
      pick = opts[(opts.indexOf(pick) + 1 + Math.floor(Math.random()*3)) % opts.length];
    setExpr(pick[0], 2400 + Math.random()*2300, pick[2]);
    if (pick[0] === "listening" || pick[0] === "pleased") triggerNod();
    if ((pick[0] === "bright" || pick[0] === "playful") && Math.random() < 0.5)
      nextBlink = Math.min(nextBlink, performance.now() + 380);
  }
  function phraseExpr(ph){
    var mf = MOOD_FACE[mood];
    var txt = ph.text.toLowerCase();
    var dur = ph.totalW * calib + 600;
    var isQ = /\?/.test(ph.punct) ||
      /^(how|what|why|when|where|who|would|could|do|did|are|is|can)\b/.test(txt);
    var isEx = /!/.test(ph.punct);
    var positive = /\b(great|wonderful|perfect|excellent|love|happy|glad|beautiful|amazing|good job)\b/.test(txt);
    var greeting = /\b(hi|hello|hey|welcome)\b/.test(txt);
    var thinking = /\b(hmm|well|maybe|think|perhaps|actually)\b/.test(txt);
    if (thinking && !isQ){
      setExpr("thinking", dur, { smile:mf.smile*0.35, brow:mf.brow+0.12,
        browDown:0.26, press:0.14, tilt:-0.08, pitch:-0.02,
        gazeX:-0.3, gazeY:0.26 });
    } else if (isQ){
      setExpr("question", dur, { smile:mf.smile*0.72, brow:mf.brow+0.48,
        browAsym:0.35, wide:mf.wide+0.28, tilt:0.065, pitch:-0.02, yaw:0.02 });
    } else if (isEx || positive || greeting){
      setExpr("bright", dur, { smile:Math.min(0.92, mf.smile+0.24),
        cheek:mf.cheek+0.2, squint:mf.squint+0.15, brow:mf.brow+0.26,
        tilt:-0.07 });
      triggerNod();
    } else {
      /* every plain phrase gets its own face, so consecutive sentences
         never look identical */
      setExpr("engaged", dur, {
        smile:mf.smile*(0.7 + Math.random()*0.4),
        brow:mf.brow + 0.08 + Math.random()*0.2,
        browAsym:(Math.random()-0.5)*0.55,
        tilt:-0.085 + Math.random()*0.14,
        yaw:(Math.random()-0.5)*0.055 });
    }
    exprMicroNext = performance.now() + 1400 + Math.random()*800;
  }

  function applyMorphs(blink){
    for (var i=0;i<morphMeshes.length;i++){
      var mesh = morphMeshes[i], dict = mesh.morphTargetDictionary,
          inf = mesh.morphTargetInfluences;
      /* teeth and tongue follow the jaw only part-way, so the mouth
         interior stays shadowed instead of presenting them to camera */
      var inner = mesh.name === "Teeth_Mesh" ? 0.55 :
                  mesh.name === "Tongue_Mesh" ? 0.5 : 1;
      for (var j=0;j<MORPH_KEYS.length;j++){
        var k = MORPH_KEYS[j];
        if (dict[k] !== undefined)
          inf[dict[k]] = morphCur[k] *
            (inner < 1 && (k === "jawOpen" || k.indexOf("viseme_") === 0)
              ? inner : 1);
      }
      if (dict.eyeBlinkLeft !== undefined)  inf[dict.eyeBlinkLeft] = blink;
      if (dict.eyeBlinkRight !== undefined) inf[dict.eyeBlinkRight] = blink;
      /* gaze: look morphs, gentle — the eye bones do most of it */
      var gx = eyePos.x, gy = eyePos.y;
      function setG(name, v){ if (dict[name] !== undefined) inf[dict[name]] = v; }
      setG("eyeLookOutLeft",  Math.max(0,  gx)*0.5);
      setG("eyeLookInLeft",   Math.max(0, -gx)*0.5);
      setG("eyeLookInRight",  Math.max(0,  gx)*0.5);
      setG("eyeLookOutRight", Math.max(0, -gx)*0.5);
      setG("eyeLookUpLeft",   Math.max(0,  gy)*0.45);
      setG("eyeLookUpRight",  Math.max(0,  gy)*0.45);
      setG("eyeLookDownLeft", Math.max(0, -gy)*0.45);
      setG("eyeLookDownRight",Math.max(0, -gy)*0.45);
    }
  }

  function animate(){
    if (dead) return;
    rafId = requestAnimationFrame(animate);
    var now = performance.now(), t = now / 1000;
    var dt = Math.min((now - lastFrame) / 1000, 0.05); lastFrame = now;

    if (session && now - session.lastEvent > 9000 &&
        !("speechSynthesis" in window && speechSynthesis.speaking))
      endSession("watchdog");
    var speaking = !!(session && session.active);
    var mf = MOOD_FACE[mood];

    /* --- expression state machine --- */
    if (speaking && session.active !== lastPhraseSeen){
      lastPhraseSeen = session.active;
      phraseExpr(session.active);
    }
    if (!speaking && wasSpeaking){
      lastPhraseSeen = null;
      if (session){
        /* gap between phrases: attentive listening face */
        setExpr("listening", 950, { smile:mf.smile*0.9, brow:mf.brow+0.22,
                                    tilt:-0.085, pitch:0.012 });
      } else {
        /* finished: warm smile bloom + nod, then the idle cycle resumes */
        setExpr("bright", 2600, { smile:Math.min(0.92, mf.smile+0.22),
          cheek:mf.cheek+0.18, squint:mf.squint+0.14, brow:mf.brow+0.16,
          tilt:-0.065 });
        triggerNod();
      }
    }
    wasSpeaking = speaking;
    if (!speaking && !session && now >= exprUntil) pickIdleExpr();
    if (speaking && now >= exprMicroNext){
      /* micro-shifts inside a long phrase so the face keeps living */
      exprMicroNext = now + 1200 + Math.random()*900;
      exprTgt.brow = Math.max(0, Math.min(0.95,
        exprTgt.brow + (Math.random()-0.5)*0.18));
      exprTgt.smile = Math.max(0.05, Math.min(0.95,
        exprTgt.smile + (Math.random()-0.5)*0.16));
      exprTgt.tilt = Math.max(-0.1, Math.min(0.09,
        exprTgt.tilt + (Math.random()-0.5)*0.05));
      exprTgt.browAsym = Math.max(-0.7, Math.min(0.7,
        exprTgt.browAsym + (Math.random()-0.5)*0.4));
    }
    if (highlighted && highlighted !== lastWordSeen){
      lastWordSeen = highlighted;
      if (/\b(great|perfect|really|very|wonderful|love|beautiful|amazing|important|excellent)\b/i
          .test(highlighted.text))
        browPulse = 1;
    }
    browPulse *= Math.exp(-dt*3.2);
    if (nodStart >= 0){
      var np = (now - nodStart) / 720;
      if (np >= 1){ nodStart = -1; nodPulse = 0; }
      else nodPulse = Math.sin(np * Math.PI);
    }
    var kExpr = 1 - Math.exp(-dt*3.8);
    for (var ek in exprCur) exprCur[ek] += (exprTgt[ek] - exprCur[ek]) * kExpr;

    /* --- mouth targets from the scheduled visemes --- */
    MORPH_KEYS.forEach(function(k){ morphTgt[k] = 0; });
    var jaw = mf.jaw;
    /* amplitude envelope: stressed vowels swell, closures and pauses
       collapse it — the mouth breathes with the sentence instead of
       moving at one mechanical level */
    var envTarget = 0;
    if (speaking){
      var ph = session.active;
      var elapsed = now - session.phraseStart + LEAD_MS - syncOffset;
      var wPos = session.wposFn ? session.wposFn() : elapsed / session.msPerUnit;
      var wSum = 0, jawAcc = 0, envAcc = 0, envW = 0;
      var ampScale = 0.74 + 0.36 * speechEnv;
      if (wPos >= -40 && wPos <= ph.totalW + 70){
        for (var i=0;i<ph.segs.length;i++){
          var seg = ph.segs[i];
          var center = (seg.w0 + seg.w1) / 2;
          /* coarticulation width by sound type: vowels bleed into their
             neighbours, stop closures (p/b/m) snap shut crisply */
          var spread = seg.v === "PP" ? 0.6 :
                       seg.v === "sil" ? 0.68 :
                       "aa E I O U".split(" ").indexOf(seg.v) !== -1 ? 0.95 : 0.8;
          var half = (seg.w1 - seg.w0) * spread + 22;
          var d = Math.abs(wPos - center) / half;
          if (d >= 1) continue;
          var w = (Math.cos(d * Math.PI) + 1) / 2;
          w = w * w * (3 - 2 * w);
          var typeAmp = seg.v === "sil" ? 0 : seg.v === "PP" ? 0.12 :
                        seg.v === "FF" || seg.v === "SS" || seg.v === "CH" ? 0.55 : 1;
          envAcc += (seg.amp || 0.85) * typeAmp * w;
          envW += w;
          w *= (V_AMP[seg.v] || 0.7) * (seg.v === "sil" ? 1 : ampScale);
          if (seg.v === "sil"){
            morphTgt.mouthPressLeft += 0.2*w;
            morphTgt.mouthPressRight += 0.2*w;
          } else {
            morphTgt["viseme_" + seg.v] += w;
          }
          var extra = V_EXTRA[seg.v];
          if (extra) for (var ek in extra) morphTgt[ek] += extra[ek]*w;
          jawAcc += (V_JAW[seg.v] || 0) * w;
          wSum += w;
        }
        if (envW > 0.001) envTarget = Math.min(1.25, envAcc / envW);
        var curWord = null;
        for (var wi=0;wi<ph.wordSpans.length;wi++)
          if (wPos >= ph.wordSpans[wi].w0 - 20) curWord = ph.wordSpans[wi];
        highlightWord(curWord);
      }
      if (wSum > 0.001){
        jaw = jawAcc / Math.max(wSum, 0.7);
      } else {
        /* between sounds / at pauses: lips meet, mouth closes */
        morphTgt.mouthPressLeft = 0.24;
        morphTgt.mouthPressRight = 0.24;
        jaw = 0;
      }
      if (session && session.envFn){
        /* loudness of the real audio opens and closes the mouth */
        var ae = session.envFn(), kk = Math.min(1.15, ae * 1.55);
        MORPH_KEYS.forEach(function(mk){ if (mk.indexOf("viseme_") === 0) morphTgt[mk] *= kk; });
        jaw *= kk;
        if (ae < 0.07){ jaw = 0; morphTgt.mouthPressLeft = morphTgt.mouthPressRight = 0.22; }
      }
    }
    speechEnv += (envTarget - speechEnv) *
      (1 - Math.exp(-dt * (envTarget > speechEnv ? 26 : 13)));
    /* face from the expression engine; the smile softens while speaking
       so the visemes stay readable, then blooms back between phrases.
       Slight left/right asymmetry keeps it from looking stamped on. */
    var smileT = exprCur.smile * (speaking ? 0.52 : 1);
    smileCur += (smileT - smileCur) * (1 - Math.exp(-dt*5));
    var asym = exprCur.browAsym;
    morphTgt.mouthSmileLeft  = smileCur * (1 + asym*0.1);
    morphTgt.mouthSmileRight = smileCur * (1 - asym*0.1);
    /* micro-asymmetry drifting slowly across cheeks, dimples and lids —
       a perfectly mirrored face is the fastest tell */
    var driftAsym = 0.055*Math.sin(t*0.23+0.7) + asym*0.07;
    morphTgt.mouthDimpleLeft  = smileCur*(0.35 + driftAsym);
    morphTgt.mouthDimpleRight = smileCur*(0.35 - driftAsym);
    var cheekAmt = exprCur.cheek * (speaking ? 0.7 : 1);
    morphTgt.cheekSquintLeft  = cheekAmt * (1 + driftAsym);
    morphTgt.cheekSquintRight = cheekAmt * (1 - driftAsym);
    morphTgt.eyeSquintLeft  = exprCur.squint * (1 + driftAsym*0.8);
    morphTgt.eyeSquintRight = exprCur.squint * (1 - driftAsym*0.8);
    morphTgt.eyeWideLeft = morphTgt.eyeWideRight = exprCur.wide;
    morphTgt.jawOpen = Math.min(0.32, jaw);
    /* a whisper of mouth asymmetry, drifting slowly — perfectly mirrored
       lips are a giveaway */
    morphTgt.mouthLeft = 0.03 + 0.025*Math.sin(t*0.9+1.3) +
                         (speaking ? 0.03*speechEnv : 0);
    morphTgt.mouthRight = 0.015 + 0.02*Math.sin(t*0.7);
    if (!speaking){
      morphTgt.mouthClose = 0.14 * (1 - smileCur) + exprCur.press*0.4;
      morphTgt.mouthPressLeft =
        Math.max(morphTgt.mouthPressLeft, exprCur.press);
      morphTgt.mouthPressRight =
        Math.max(morphTgt.mouthPressRight, exprCur.press);
      morphTgt.mouthFrownLeft = morphTgt.mouthFrownRight = exprCur.frown;
    }

    var browT = exprCur.brow + browPulse*0.35 +
                (speaking ? 0.04*Math.sin(t*2.1+1) : 0);
    browRaise += (browT - browRaise) * (1 - Math.exp(-dt*7));
    morphTgt.browInnerUp = browRaise;
    morphTgt.browOuterUpLeft  = browRaise*0.6 + Math.max(0,  asym)*0.42;
    morphTgt.browOuterUpRight = browRaise*0.6 + Math.max(0, -asym)*0.42;
    morphTgt.browDownLeft  = exprCur.browDown * (1 - asym*0.3);
    morphTgt.browDownRight = exprCur.browDown * (1 + asym*0.3);

    var kMorph = 1 - Math.exp(-dt*(speaking ? 30 : 10));
    MORPH_KEYS.forEach(function(k){
      var tgt = Math.max(0, Math.min(1, morphTgt[k]));
      morphCur[k] += (tgt - morphCur[k]) * kMorph;
    });

    /* --- blinking: fast close, slower open; eyes fully open at rest --- */
    if (blinkT < 0 && now >= nextBlink) blinkT = now;
    var blinkCurve = 0;
    if (blinkT >= 0){
      var bp = (now - blinkT) / 240;
      if (bp >= 1){
        blinkT = -1;
        if (doubleBlink){ doubleBlink = false; nextBlink = now + 300; }
        else {
          doubleBlink = Math.random() < 0.15;
          nextBlink = now + (speaking ? 1900 : 2600) + Math.random() * 2400;
        }
      } else {
        blinkCurve = bp < 0.35 ? Math.sin(bp/0.35*Math.PI/2)
                                : Math.cos((bp-0.35)/0.65*Math.PI/2);
      }
    }

    /* --- gaze: saccades + fixation, mostly warm eye contact --- */
    if (now > glance.next){
      /* half the time she re-centres on you; the rest she glances off
         like someone actually listening and thinking */
      var centre = Math.random() < 0.5;
      var spread = centre ? 0.1 : (speaking ? 0.3 : 0.44);
      glance.tx = (Math.random()+Math.random()-1)*spread;
      glance.ty = (Math.random()+Math.random()-1)*spread*0.4 + 0.03;
      glance.next = now + 1100 + Math.random()*(Math.random() < 0.25 ? 2800 : 1700);
      if (!centre && Math.random() < 0.35)
        nextBlink = Math.min(nextBlink, now + 140);  /* blink rides the glance */
    }
    /* micro-saccades: tiny fixational jumps every few hundred ms, the
       thing that separates a living eye from a glass one */
    if (now > micro.next){
      micro.tx = (Math.random()-0.5)*0.09;
      micro.ty = (Math.random()-0.5)*0.055;
      micro.next = now + 260 + Math.random()*520;
    }
    var kMicro = 1 - Math.exp(-dt*34);
    micro.x += (micro.tx - micro.x)*kMicro;
    micro.y += (micro.ty - micro.y)*kMicro;
    var kEye = 1 - Math.exp(-dt*16);
    /* expression gaze bias: thinking looks up and away, curious leans in;
       plus a slow fixation drift so the eyes never freeze dead-centre */
    var gazeTx = Math.max(-0.72, Math.min(0.72,
      glance.tx + exprCur.gazeX + micro.x + Math.sin(t*0.83)*0.014));
    var gazeTy = Math.max(-0.5, Math.min(0.62,
      glance.ty + exprCur.gazeY + micro.y + Math.cos(t*0.67+1)*0.01));
    eyePos.x += (gazeTx - eyePos.x)*kEye;
    eyePos.y += (gazeTy - eyePos.y)*kEye;
    var kFollow = 1 - Math.exp(-dt*2.2);
    glance.x += (glance.tx - glance.x)*kFollow;
    glance.y += (glance.ty - glance.y)*kFollow;
    poseBone("LeftEye",  -eyePos.y*0.16, eyePos.x*0.22, 0);
    poseBone("RightEye", -eyePos.y*0.16, eyePos.x*0.22, 0);

    /* --- head: friendly slight tilt, idle sway, talk nods --- */
    var amp = reduced ? 0.35 : 1;
    var talk = speaking ? 1 : 0;
    var yawT = 0.03 + exprCur.yaw
             + (Math.sin(t*0.45)*0.040 + Math.sin(t*0.19+1.7)*0.024
                + glance.x*0.06)*amp
             + talk*Math.sin(t*1.9)*0.013*amp;
    var pitchT = 0.015 + exprCur.pitch + nodPulse*0.05*amp
             + (Math.sin(t*0.38+0.6)*0.022 + glance.y*0.03
                - Math.sin(t*Math.PI*2/4.4)*0.004)*amp
             + talk*(Math.sin(t*3.1)*0.015 + Math.sin(t*1.4)*0.009
                     + speechEnv*0.009)*amp
             + blinkCurve*0.012*amp
             + morphCur.jawOpen*0.02;
    if (mood === "surprised") pitchT -= 0.045;
    var rollT = exprCur.tilt   /* tilt follows the expression, side to side */
             + Math.sin(t*0.3+2.1)*0.018*amp
             + talk*Math.sin(t*1.6+0.8)*0.014*amp;
    var kHead = 1 - Math.exp(-dt*6.5);
    headCur.yaw   += (yawT   - headCur.yaw)*kHead;
    headCur.pitch += (pitchT - headCur.pitch)*kHead;
    headCur.roll  += (rollT  - headCur.roll)*kHead;
    poseBone("Head", headCur.pitch*0.68, headCur.yaw*0.68, headCur.roll*0.72);
    poseBone("Neck", headCur.pitch*0.32, headCur.yaw*0.32, headCur.roll*0.28);

    /* --- breathing + upper-body life: chest rises on a ~4.4s cycle,
       shoulders follow, the whole torso sways almost imperceptibly,
       and a question lifts the shoulders into a small shrug --- */
    var breath = Math.sin(t * Math.PI * 2 / 4.4);
    var shrugT = exprName === "question" ? 0.055 : 0;
    shrugCur += (shrugT - shrugCur) * (1 - Math.exp(-dt*4));
    var shoulderLift = (breath*0.02 + shrugCur + browPulse*0.014) * amp;
    poseBone("Spine2", breath*0.009*amp + talk*speechEnv*0.004,
             Math.sin(t*0.21)*0.011*amp, Math.sin(t*0.17+1)*0.008*amp);
    poseBone("Spine1", breath*0.006*amp,
             Math.sin(t*0.16+2)*0.008*amp, Math.sin(t*0.13)*0.006*amp);
    poseBone("Spine", breath*0.003*amp, 0, Math.sin(t*0.11+0.5)*0.004*amp);
    poseBone("LeftShoulder",  breath*0.012*amp, 0,  shoulderLift);
    poseBone("RightShoulder", breath*0.012*amp, 0, -shoulderLift);
    if (bones.Neck && neckBaseY !== null)
      bones.Neck.position.y = neckBaseY + breath*0.0011*amp;
    if (bones.Spine2 && spine2BaseY !== null)
      bones.Spine2.position.y = spine2BaseY + breath*0.0008*amp;
    if (model){
      model.position.x = Math.sin(t*0.13)*0.0035*amp;
      model.position.y = breath*0.0012*amp;
    }

    /* --- hair spring: lags behind head turns, overshoots, settles --- */
    var headVelYaw = dt > 0 ? (headCur.yaw - headPrev.yaw)/dt : 0;
    var headVelPitch = dt > 0 ? (headCur.pitch - headPrev.pitch)/dt : 0;
    headPrev.yaw = headCur.yaw; headPrev.pitch = headCur.pitch;
    var swayTx = Math.max(-0.9, Math.min(0.9, -headVelYaw*0.11)) +
                 Math.sin(t*0.5)*0.03*amp;
    var swayTy = Math.max(-0.9, Math.min(0.9, headVelPitch*0.09)) +
                 breath*0.02*amp;
    var springK = 30, springC = 5.2;
    hairSpring.vx += ((swayTx - hairSpring.x)*springK - hairSpring.vx*springC)*dt;
    hairSpring.vy += ((swayTy - hairSpring.y)*springK - hairSpring.vy*springC)*dt;
    hairSpring.x += hairSpring.vx*dt;
    hairSpring.y += hairSpring.vy*dt;
    /* tips ride a slower, looser spring with a bigger throw: they arrive
       late, swing a little past, and settle after the roots have */
    var tipK = 13, tipC = 3.6;
    hairSpringTip.vx += ((swayTx*1.3 - hairSpringTip.x)*tipK - hairSpringTip.vx*tipC)*dt;
    hairSpringTip.vy += ((swayTy*1.3 - hairSpringTip.y)*tipK - hairSpringTip.vy*tipC)*dt;
    hairSpringTip.x += hairSpringTip.vx*dt;
    hairSpringTip.y += hairSpringTip.vy*dt;
    hairUniforms.uHairTime.value = t;
    hairUniforms.uHairSway.value.set(hairSpring.x, hairSpring.y);
    hairUniforms.uHairSwayTip.value.set(hairSpringTip.x, hairSpringTip.y);

    /* mouth cavity follows the head, opening with the jaw */
    if (cavity && bones.Head){
      var jawAmt = morphCur.jawOpen || 0;
      cavity.position.copy(bones.Head.localToWorld(cavityBase.clone()));
      cavity.position.y -= jawAmt*0.018;
      bones.Head.getWorldQuaternion(cavity.quaternion);
      cavity.scale.set(0.026 + smileCur*0.004,
                       0.0135 + jawAmt*0.05, 0.032);
    }

    /* handheld-portrait camera: a barely-there drift for parallax */
    camera.position.set(
      camBase.x + Math.sin(t*0.11)*0.004*amp,
      camBase.y + Math.cos(t*0.09+2)*0.003*amp,
      camBase.z);
    camera.lookAt(camTarget);

    /* eyelids follow the gaze: looking down lowers the lids, a smile
       narrows them a touch — lids glued open read as staring */
    var lidFollow = Math.max(0, -eyePos.y)*0.42 + exprCur.squint*0.3
                  - exprCur.wide*0.25;
    lidFollow = Math.max(0, Math.min(0.34, lidFollow));
    var blinkTotal = Math.min(1, blinkCurve + lidFollow*(1 - blinkCurve));
    if (model) applyMorphs(blinkTotal);
    if (!softwareGL || now - lastRender >= 80){
      renderer.render(scene, camera);
      lastRender = now;
    }
  }
  resize();
  animate();
  var loader = new THREE.GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  loader.load(opts.url, onModelLoaded, null, function(err){
    if (window.console) console.error("avatar load failed", err);
    if (!ready) { ext.destroy(); fail("model load failed"); }
  });
});}
export async function mount(el, look){
  destroy();
  if (getComputedStyle(el).position === "static") el.style.position = "relative";
  api = await createMaya(el, look || {});
  return api;
}
export function speak(t, r){ if (api) api.speak(t, r); }
export function boundary(ci){ if (api) api.boundary(ci); }
export function end(){ if (api) api.end(); }
export function say(t, o){ return api ? api.say(t, o) : Promise.resolve("noapi"); }
export function sayAudio(t, buf, ctx){ return api ? api.sayAudio(t, buf, ctx) : Promise.resolve("noapi"); }
export function stopSay(){ if (api) api.stopSay(); }
export function setOffset(ms){ if (api) api.setOffset(ms); }
export function word(w, ms){ if (api) api.word(w, ms); }
export function state(s){ if (api) api.state(s); }
export function destroy(){ if (api){ api.destroy(); api = null; } }
export function _dbg(){ return api; }
