// Rafie v5 - procedural SDF character, fragment shader (GLSL ES 3.00).
// The character is defined as signed-distance volumes (smooth-blended primitives), ray-marched.
// Every view (front / 3/4 / side / back / portrait / expressions) re-renders THIS SAME 3D definition,
// only the camera or head pose changes. It is NOT a polygon mesh and NOT rigged.
const RAFIE_FRAG = `#version 300 es
precision highp float;
precision highp int;
out vec4 outColor;

uniform vec2  uRes;       // full render size in px
uniform float uYaw;       // model yaw (radians) - turntable
uniform float uPitch;     // camera pitch (radians, positive = looking down)
uniform vec3  uTarget;
uniform float uScale;     // visible world height
uniform float uOrtho;     // 1 = orthographic, 0 = perspective
uniform float uFov;       // vertical fov for perspective
uniform int   uMode;      // 0 character, 1 material ball
uniform int   uMat;       // material id for ball
uniform float uCap;       // 1 = cap on, 0 = cap off (hair study)
uniform float uGround;    // 1 = ground shadow catcher
uniform vec3  uHead;      // head yaw, pitch, roll
uniform vec4  uEye[2];    // open, shape(0 oval,1 arc), gazeX, gazeY    (index 0 = screen-left)
uniform vec4  uLid[2];    // topCut, botCut, tilt, -
uniform vec4  uBrow[2];   // yOff, tilt, arch, lenScale
uniform vec4  uMouth;     // halfWidth, open, smile, skew
uniform vec4  uMouth2;    // offX, offY, teeth, tongue
uniform vec4  uMouth3;    // wave, blush, sweat, cheekPuff
uniform vec3  uPoseArm;   // raise amount for screen-right arm (0 relaxed), unused slots
uniform float uPixelW;    // world units per output pixel (after supersampling)
uniform vec3  uKeyDir;
uniform int uDebug;
uniform float uGroundR;
bool gNoCap = false;

// ---------------------------------------------------------------- palette (sRGB hex -> linear in code)
const vec3 C_SKIN   = vec3(0.640, 0.385, 0.262); // #A36243
const vec3 C_HAIR   = vec3(0.145, 0.106, 0.086); // #251B16
const vec3 C_CAP    = vec3(0.051, 0.133, 0.251); // #0D2240
const vec3 C_SHIRT  = vec3(0.902, 0.878, 0.816); // #E6E0D0
const vec3 C_SHORTS = vec3(0.110, 0.114, 0.137); // #1C1D23
const vec3 C_SANDAL = vec3(0.137, 0.149, 0.176); // #23262D
const vec3 C_SOLE   = vec3(0.176, 0.188, 0.216); // #2D3037
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }

// ---------------------------------------------------------------- helpers
mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1,0,0, 0,c,s, 0,-s,c);}
mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s, 0,1,0, s,0,c);}
mat3 rotZ(float a){float c=cos(a),s=sin(a);return mat3(c,s,0, -s,c,0, 0,0,1);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float sdEll(vec3 p, vec3 r){float k0=length(p/r);float k1=length(p/(r*r));float iq=k0*(k0-1.)/max(k1,1e-6);float lb=(k0-1.)*min(r.x,min(r.y,r.z));return min(iq,lb);}
float sdCap(vec3 p, vec3 a, vec3 b, float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float dot2(vec3 v){return dot(v,v);}
float sdRoundCone(vec3 p, vec3 a, vec3 b, float r1, float r2){
  vec3 ba=b-a; float l2=dot(ba,ba); float rr=r1-r2; float a2=l2-rr*rr; float il2=1.0/l2;
  vec3 pa=p-a; float y=dot(pa,ba); float z=y-l2; float x2=dot2(pa*l2-ba*y); float y2=y*y*l2; float z2=z*z*l2;
  float k=sign(rr)*rr*rr*x2;
  if(sign(z)*a2*z2>k) return sqrt(x2+z2)*il2-r2;
  if(sign(y)*a2*y2<k) return sqrt(x2+y2)*il2-r1;
  return (sqrt(x2*a2*il2)+y*rr)*il2-r1;
}
float sdRoundBox(vec3 p, vec3 b, float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float sdBox(vec3 p, vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float sdTorus(vec3 p, vec2 t){vec2 q=vec2(length(p.xz)-t.x,p.y);return length(q)-t.y;}

// materials: 1 skin 2 shirt 3 shorts 4 sandal strap 5 hair 6 cap 7 sole 8 cap button/dark 9 sleeve interior
mat3 gRot;       // model rotation (world -> model)
float gMargin = 0.1;
mat3 gHeadInv;   // world->head rotation inverse
const vec3 PIVOT = vec3(0.0,1.95,0.0);
vec3 toHead(vec3 p){ return gHeadInv*(p-PIVOT) - vec3(0.0,0.64,0.0); }

const float HA[9] = float[9](0.0,0.5,0.9,1.1,1.35,1.55,1.9,2.4,3.1416);
const float HL_CAP[9] = float[9](0.34,0.31,0.22,0.09,0.08,0.11,0.06,-0.02,-0.08);
const float HL_OFF[9] = float[9](0.30,0.28,0.20,-0.07,-0.04,0.10,0.0,-0.18,-0.30);
float hairline(float a, bool cap){
  for(int i=0;i<8;i++){
    if(a<HA[i+1]){
      float t=(a-HA[i])/(HA[i+1]-HA[i]); t=t*t*(3.-2.*t);
      return cap ? mix(HL_CAP[i],HL_CAP[i+1],t) : mix(HL_OFF[i],HL_OFF[i+1],t);
    }
  }
  return cap ? HL_CAP[8] : HL_OFF[8];
}

// ---------------------------------------------------------------- HEAD (head-local space)
vec2 mapHeadLocal(vec3 h){
  float d;
  float dSkull = sdEll(h, vec3(0.50,0.49,0.50));
  float dJaw   = sdEll(h-vec3(0.0,-0.17,0.05), vec3(0.455,0.36,0.43));
  d = smin(dSkull,dJaw,0.18);
  float dChin = sdEll(h-vec3(0.0,-0.405,0.19), vec3(0.17,0.105,0.13));
  d = smin(d,dChin,0.10);
  // cheeks
  vec3 q = vec3(abs(h.x),h.y,h.z);
  float cheek = sdEll(q-vec3(0.27,-0.15,0.31), vec3(0.13,0.105,0.11+0.02*uMouth3.w));
  d = smin(d,cheek,0.22);
  // neck (short, sturdy)
  d = smin(d, sdCap(h, vec3(0.0,-0.64,-0.02), vec3(0.0,-0.34,0.0), 0.150), 0.12);
  // ears
  vec3 eo = rotZ(0.10)*(q-vec3(0.488,-0.035,-0.03));
  float dEar = sdEll(eo, vec3(0.050,0.112,0.082));
  d = smin(d,dEar,0.035);
  d = smax(d, -sdEll(rotZ(0.10)*(q-vec3(0.528,-0.04,-0.01)), vec3(0.030,0.070,0.045)), 0.03);
  // nose: soft bridge + rounded tip
  float dNose = sdEll(h-vec3(0.0,-0.138,0.500), vec3(0.066,0.061,0.078));
  float dBridge = sdCap(h, vec3(0.0,0.0,0.455), vec3(0.0,-0.115,0.51), 0.032);
  d = smin(d, smin(dNose,dBridge,0.06), 0.06);

  vec2 res = vec2(d,1.0);

  // hair shell (modest short dark hair)
  bool capOn = uCap>0.5;
  float th = atan(h.x,h.z); float a = abs(th);
  float hl = hairline(a,capOn);
  vec3 hs = h;
  float inflate = capOn ? 0.034 : 0.036;
  float dH = sdEll(hs, vec3(0.50+inflate,0.49+inflate,0.50+inflate));
  if(!capOn){
    // short side-swept crop: extra volume on top + gentle fringe mass (modest, not a tall quiff)
    float top = sdEll(hs-vec3(0.0,0.16,-0.03), vec3(0.525,0.345,0.545));
    float fringe = sdEll(rotZ(-0.35)*(hs-vec3(0.12,0.36,0.37)), vec3(0.24,0.08,0.13));
    dH = smin(dH, smin(top,fringe,0.12), 0.10);
    // subtle parting groove
    float g = abs((hs.x-0.10)+0.35*(hs.z-0.2)*0.0);
    dH += 0.0;
  }
  dH = smax(dH, -(h.y-hl)*0.8, 0.02);
  dH = max(dH, -(h.z+0.55)); // safety
  if(dH<res.x) res = vec2(dH,5.0);
  return res;
}

// cap in head space
vec2 mapCapLocal(vec3 h){
  float th = atan(h.x,h.z);
  float cz = cos(th);
  float at = abs(th);
  float capBottom = mix(0.258, 0.145, smoothstep(1.05,1.8,at));
  capBottom = mix(capBottom, 0.045, smoothstep(1.9,2.8,at));
  vec3 c = h-vec3(0.0,0.040,-0.012);
  float d = sdEll(c, vec3(0.540,0.498,0.552));
  // slightly structured front: raise front panel
  float front = sdEll(c-vec3(0.0,0.0,0.07), vec3(0.50,0.44,0.50));
  d = smin(d, front, 0.08);
  d = smax(d, capBottom-h.y, 0.014);
  // panel seams (6 panels) as shallow grooves
  float rho = length(h.xz);
  float seam = abs(sin(3.0*th))*rho/3.0;
  float g = (1.0-smoothstep(0.0,0.0075,seam))*smoothstep(0.07,0.16,rho)*step(capBottom+0.01,h.y);
  d += 0.0042*g;
  // button
  float btn = length(h-vec3(0.0,0.532,-0.012))-0.036;
  d = smin(d,btn,0.02);
  // brim
  vec3 b = rotX(-0.13)*(h-vec3(0.0,0.262,0.30));
  b.y += 0.40*b.x*b.x;
  vec2 pe = vec2(b.x/0.47, (b.z-0.13)/0.47);
  float dPlan = (length(pe)-1.0)*0.47;
  dPlan = max(dPlan, -(b.z+0.02)); // only the front half
  float dBrim = smax(dPlan, abs(b.y)-0.0135, 0.010);
  d = smin(d, dBrim, 0.05);
  return vec2(d, 6.0);
}

vec2 mapHead(vec3 p){
  vec3 h = toHead(p);
  vec2 res = mapHeadLocal(h);
  if(uCap>0.5 && !gNoCap){ vec2 c = mapCapLocal(h); if(c.x<res.x) res=c; }
  return res;
}

// ---------------------------------------------------------------- BODY (model space)
mat3 gHandBasis;
vec2 mapTorsoArms(vec3 p){
  vec3 q = vec3(abs(p.x),p.y,p.z);
  // ---- shirt
  vec3 tp = vec3(p.x,p.y,p.z/0.78);
  float trunk = sdRoundCone(tp, vec3(0.0,1.10,0.0), vec3(0.0,1.62,0.0), 0.352, 0.375)*0.78;
  float trap  = sdEll(p-vec3(0.0,1.855,-0.01), vec3(0.235,0.095,0.20));
  float shirt = smin(trunk,trap,0.14);
  shirt = smax(shirt, 1.065+0.010*sin(7.0*p.x+2.0*p.z)-p.y, 0.030);
  // gentle cloth folds near hem and belly
  float folds = 0.0100*sin(13.0*p.x+4.0*p.y)*smoothstep(1.62,1.15,p.y)+0.0080*sin(9.0*p.x-8.0*p.z+2.0)*smoothstep(1.45,1.1,p.y) + 0.006*sin(16.0*p.y+3.0*p.z)*smoothstep(0.30,0.40,abs(p.x))*smoothstep(1.45,1.7,p.y)*0.0;
  shirt += folds;
  // collar ring
  float collar = sdTorus(rotX(-0.14)*(p-vec3(0.0,1.905,0.012)), vec2(0.168,0.030));
  shirt = smin(shirt, collar, 0.035);

  // ---- arms (symmetric, mirrored by abs x; optional raise on screen-right arm)
  vec3 sh = vec3(0.372,1.745,0.0);
  vec3 el = vec3(0.465,1.385,0.012);
  vec3 wr = vec3(0.515,1.075,0.060);
  vec3 qa = q;
  if(uPoseArm.x>0.001 && p.x>0.0){
    // rotate whole arm about shoulder: lift forward/up (wave-ish)
    qa = rotX(uPoseArm.x*1.0)*(rotZ(-uPoseArm.y)*(vec3(p.x,p.y,p.z)-sh))+sh;
  }
  float up = sdRoundCone(qa, sh, el, 0.104, 0.088);
  float fo = sdRoundCone(qa, el, wr, 0.090, 0.070);
  float bulge = sdEll(qa-mix(el,wr,0.28)-vec3(0.0,0.0,-0.004), vec3(0.098,0.125,0.100));
  float arm = smin(smin(up,fo,0.06),bulge,0.07);
  // hand
  vec3 dvec = normalize(wr-el);
  vec3 X = normalize(cross(vec3(0.0,0.0,1.0),dvec)); X = X.x<0.0?-X:X;
  vec3 Z = cross(dvec,X);
  vec3 hp3 = qa-wr;
  vec3 hl = vec3(dot(hp3,X), dot(hp3,dvec), dot(hp3,Z));  // x outward, y along arm (down +), z forward
  float palm = sdEll(hl-vec3(0.002,0.092,-0.002), vec3(0.044,0.092,0.074));
  float fing = sdEll(hl-vec3(0.0,0.168,0.010), vec3(0.038,0.074,0.062));
  float thumb = sdCap(hl, vec3(-0.026,0.060,0.050), vec3(-0.020,0.140,0.090), 0.0255);
  float hand = smin(smin(palm,fing,0.05),thumb,0.03);
  float slits = 1.0;
  for(int i=0;i<3;i++){ float zi=-0.030+0.030*float(i); float sl = 0.0030-abs(hl.z-zi); sl=min(sl,(hl.y-0.150)*0.6); hand = smax(hand, sl, 0.003);}
  arm = smin(arm, hand, 0.03);

  // ---- sleeve (hollow so cuff opening reads)
  vec3 sA = sh+vec3(-0.02,0.025,0.0);
  vec3 sB = sh+0.60*(el-sh);
  float sleeve = sdRoundCone(qa, sA, sB, 0.158, 0.140);
  float hole = sdCap(qa, sh+0.34*(el-sh), sB+(el-sh)*0.35, 0.117);
  sleeve = smax(sleeve, -hole, 0.012);
  // rolled-hem hint
  float cuff = abs(dot(qa-sB, normalize(el-sh)));
  sleeve += 0.0;
  // neck handled in head group
  vec2 res = vec2(arm,1.0);
  if(shirt<res.x) res=vec2(shirt,2.0);
  if(sleeve<res.x) res=vec2(sleeve,2.0);
  // interior of cuff darker: check inside hole proximity
  return res;
}

vec2 mapLegs(vec3 p){
  vec3 q = vec3(abs(p.x),p.y,p.z);
  vec3 hip = vec3(0.168,1.12,0.0);
  vec3 kn  = vec3(0.174,0.665,0.022);
  vec3 an  = vec3(0.172,0.150,-0.004);
  float thigh = sdRoundCone(q, hip, kn, 0.185, 0.130);
  float shin  = sdRoundCone(q, kn, an, 0.118, 0.076);
  float calf  = sdEll(q-vec3(0.172,0.405,-0.040), vec3(0.100,0.150,0.112));
  float knee  = sdEll(q-vec3(0.174,0.670,0.075), vec3(0.085,0.085,0.065));
  float leg = smin(smin(thigh,shin,0.08),smin(calf,knee,0.06),0.08);
  // foot, toe-out in mirrored space
  vec3 fq = rotY(0.17)*(q-vec3(0.172,0.0,0.0)) / 1.18;
  float foot = sdEll(fq-vec3(0.0,0.085,0.075), vec3(0.082,0.056,0.185));
  float heel = sdEll(fq-vec3(0.0,0.092,-0.070), vec3(0.074,0.066,0.078));
  float toes=1e5;
  for(int i=0;i<5;i++){
    float fi = float(i)-2.0;
    float tr = (i==0)?0.034:0.024+0.002*float(i<2?1:0);
    toes = min(toes, sdEll(fq-vec3(-fi*0.030+0.006,0.056,0.250-0.006*abs(fi)-0.008*float(i==0)), vec3(tr*0.95,tr*0.8,tr*1.0)));
  }
  float skinFoot = smin(smin(foot,heel,0.06),toes,0.028);
  skinFoot = smin(skinFoot, sdCap(fq, vec3(0.0,0.17,-0.01), vec3(0.0,0.10,0.02), 0.070), 0.06);
  skinFoot *= 1.18;
  float skin = smin(leg, skinFoot, 0.06);

  // shorts (black, knee-length), hollow hem
  vec3 sp = vec3(p.x,p.y,p.z/0.78);
  float pelvis = sdEll(p-vec3(0.0,1.10,0.0), vec3(0.325,0.16,0.248));
  float legS = sdRoundCone(q, vec3(0.152,1.00,0.0), vec3(0.176,0.745,0.014), 0.188, 0.198);
  float shorts = smin(pelvis, legS, 0.10);
  shorts = smax(shorts, 0.700 - p.y, 0.020);
  float hole = sdCap(q, vec3(0.175,0.82,0.012), vec3(0.176,0.55,0.014), 0.172);
  shorts = smax(shorts, -hole, 0.014);
  // waistband seam hint hidden under shirt

  // sandals
  float plan = (length(vec2(fq.x/0.108,(fq.z-0.062)/0.238))-1.0)*0.108;
  float sole = smax(plan, abs(fq.y-0.0215)-0.0215, 0.012);
  float s1 = max(sdEll(fq-vec3(0.0,0.085,0.075), vec3(0.082+0.017,0.056+0.016,0.185+0.01)), abs(fq.z-0.122)-0.040);
  float s2 = max(sdEll(fq-vec3(0.0,0.085,0.075), vec3(0.082+0.015,0.056+0.014,0.185+0.01)), abs(fq.z-0.015)-0.017);
  s1 = max(s1, -(fq.y-0.075)*0.0-0.0);
  float strap = smin(s1,s2,0.01);
  // heel cup
  float heelCup = max(sdEll(fq-vec3(0.0,0.092,-0.070), vec3(0.074+0.014,0.066+0.012,0.078+0.016)), -(fq.y-0.075)) ;
  strap = smin(strap, heelCup, 0.02);

  sole *= 1.18; strap *= 1.18;
  vec2 res = vec2(skin,1.0);
  if(shorts<res.x) res = vec2(shorts,3.0);
  if(strap<res.x)  res = vec2(strap,4.0);
  if(sole<res.x)   res = vec2(sole,7.0);
  return res;
}

vec2 mapModel(vec3 p){
  vec2 res = vec2(1e5,0.0);
  float bh = length(p-vec3(0.0,2.62,0.15))-1.12;
  if(bh<gMargin) res = mapHead(p); else res = vec2(bh,1.0);
  float bt = sdBox(p-vec3(0.0,1.48,0.0), vec3(0.82,0.62,0.42));
  if(bt<gMargin){ vec2 r = mapTorsoArms(p); if(r.x<res.x) res=r; } else if(bt<res.x) res=vec2(bt,1.0);
  float bl = sdBox(p-vec3(0.0,0.62,0.06), vec3(0.50,0.68,0.42));
  if(bl<gMargin){ vec2 r = mapLegs(p); if(r.x<res.x) res=r; } else if(bl<res.x) res=vec2(bl,1.0);
  return res;
}

vec2 mapBall(vec3 p){
  return vec2(length(p)-0.5, float(uMat));
}

vec2 map(vec3 pw){
  if(uMode==1) return mapBall(pw);
  return mapModel(gRot*pw);
}
float mapD(vec3 p){ return map(p).x; }

vec3 calcNormal(vec3 p){
  const vec2 k = vec2(1.0,-1.0); float e = 0.0012;
  return normalize(k.xyy*mapD(p+k.xyy*e)+k.yyx*mapD(p+k.yyx*e)+k.yxy*mapD(p+k.yxy*e)+k.xxx*mapD(p+k.xxx*e));
}
float softShadow(vec3 ro, vec3 rd, float k){
  float res=1.0; float t=0.06; float ph=1e10;
  for(int i=0;i<72;i++){
    float h = mapD(ro+rd*t);
    float y = h*h/(2.0*ph);
    float d = sqrt(max(h*h-y*y,0.0));
    res = min(res, k*d/max(0.0001,t-y));
    ph = h;
    t += clamp(h,0.012,0.18);
    if(res<0.002||t>5.0) break;
  }
  res = clamp(res,0.0,1.0);
  return res*res*(3.0-2.0*res);
}
float calcAO(vec3 p, vec3 n){
  float occ=0.0; float sca=1.0;
  for(int i=0;i<5;i++){
    float hh = 0.012+0.075*float(i);
    float d = mapD(p+n*hh);
    occ += (hh-d)*sca; sca*=0.82;
  }
  return clamp(1.0-2.2*occ,0.0,1.0);
}

// ---------------------------------------------------------------- face decals (head-local space)
float aaw;
float cov(float d){ return 1.0-smoothstep(-aaw,aaw,d); }
float segDist(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h); }

vec3 faceDecals(vec3 h, vec3 base){
  float fr = smoothstep(0.02,0.14,h.z);
  if(fr<=0.0 || abs(h.x)>0.52 || h.y>0.45 || h.y<-0.5) return base;
  vec2 f = h.xy;
  vec3 col = base;
  // blush
  float bl = uMouth3.y;
  if(bl>0.0){
    for(int i=0;i<2;i++){
      float s = i==0?-1.0:1.0;
      vec2 e = (f-vec2(s*0.300,-0.140))/vec2(0.115,0.068);
      float m = (1.0-smoothstep(0.35,1.0,length(e)))*bl*0.55;
      col = mix(col, vec3(0.86,0.30,0.24), m*fr);
    }
  }
  // nostril hints
  for(int i=0;i<2;i++){
    float s = i==0?-1.0:1.0;
    vec2 e = (f-vec2(s*0.030,-0.188))/vec2(0.013,0.008);
    col = mix(col, vec3(0.30,0.12,0.08), (1.0-smoothstep(0.6,1.0,length(e)))*0.55*fr);
  }
  // eyes + brows
  for(int i=0;i<2;i++){
    float s = i==0?-1.0:1.0;
    vec4 E = uEye[i]; vec4 Ld = uLid[i]; vec4 B = uBrow[i];
    vec2 c = vec2(s*0.205,-0.028)+vec2(E.z,E.w)*0.012;
    vec2 e = f-c;
    float rx=0.063, ry=0.097*max(E.x,0.05);
    float eyeCov=0.0; vec3 ecol=vec3(0.0); float hlA=0.0;
    if(E.y<0.5){
      float de=(length(e/vec2(rx,ry))-1.0)*min(rx,ry);
      float lidTop = ry*(1.0-2.0*Ld.x)+Ld.z*(e.x*s);
      float lidBot = -ry*(1.0-2.0*Ld.y);
      de = smax(de, e.y-lidTop, 0.010);
      de = smax(de, lidBot-e.y, 0.010);
      eyeCov = cov(de);
      float g = smoothstep(-0.2*ry,-ry,e.y);
      ecol = mix(vec3(0.020,0.012,0.010), vec3(0.075,0.034,0.020), g*0.7);
      // highlights
      float h1 = length(e-vec2(0.30*rx, min(0.34*ry,0.045)))-0.0165;
      float h2 = length(e-vec2(-0.34*rx,-0.40*ry))-0.0075;
      hlA = max(cov(h1), cov(h2)*0.55)*eyeCov;
    } else {
      float u = e.x/(rx*1.32);
      float ya = 0.030*(1.0-u*u)-0.012;
      float de = abs(e.y-ya)*0.92-0.0105;
      de = max(de, abs(e.x)-rx*1.32);
      eyeCov = cov(de); ecol = vec3(0.020,0.012,0.010);
    }
    col = mix(col, ecol, eyeCov*fr);
    col = mix(col, vec3(1.0,0.98,0.95), hlA*fr);
    // brow
    vec2 bc = vec2(s*0.207, 0.100+B.x);
    vec2 b = f-bc;
    float u = b.x*s;       // +ve = outer
    float L = 0.095*max(B.w,0.1);
    float yc = -B.y*u + B.z*0.020*(1.0-(u*u)/(L*L));
    float th = 0.0105*(1.0-0.45*(u*u)/(L*L));
    float db = max(abs(b.y-yc)*0.96-th, abs(u)-L);
    col = mix(col, vec3(0.085,0.052,0.040), cov(db)*0.92*fr);
  }
  // mouth
  {
    float w = uMouth.x; vec2 mc = vec2(uMouth2.x, -0.262+uMouth2.y);
    vec2 m = f-mc;
    float u = m.x/w;
    float smile=uMouth.z, op=uMouth.y, skew=uMouth.w;
    float wav = uMouth3.x*0.012*sin(u*7.0);
    float ytop = smile*0.30*w*(u*u) + skew*0.16*w*u + wav - smile*0.10*w;
    if(abs(u)<1.35){
      if(op>0.03){
        float hgt = op*0.62*w;
        float ybot = ytop - hgt*pow(max(1.0-u*u,0.0),0.75);
        float inside = max(m.y-ytop, ybot-m.y);
        inside = max(inside, (abs(u)-1.0)*w*0.5);
        float mcov = cov(inside);
        vec3 inner = vec3(0.230,0.045,0.055);
        float tl = uMouth2.w*smoothstep(-hgt*0.9,-hgt*0.1,m.y-ybot-hgt*0.35)*0.0;
        // tongue
        vec2 te = (m-vec2(0.0,ybot+hgt*0.28))/vec2(w*0.52,hgt*0.30+0.001);
        float tong = (1.0-smoothstep(0.85,1.0,length(te)))*uMouth2.w;
        inner = mix(inner, vec3(0.80,0.24,0.24), tong);
        // teeth band at top
        float teethBand = smoothstep(ytop-hgt*0.34-aaw, ytop-hgt*0.34+aaw*1.5, m.y);
        float tz = 1.0-smoothstep(0.75,1.0,abs(u));
        inner = mix(inner, vec3(0.93,0.90,0.85), teethBand*uMouth2.z*tz);
        col = mix(col, inner, mcov*fr);
        float lipd = abs(inside)-0.0075;
        col = mix(col, vec3(0.16,0.045,0.04), cov(lipd)*0.95*fr);
      } else {
        float dm = abs(m.y-ytop)*0.95-0.0115;
        dm = max(dm, abs(m.x)-w);
        col = mix(col, vec3(0.16,0.045,0.04), cov(dm)*0.97*fr);
      }
      // dimple ticks at corners (smile only)
      float dm = 0.0;
      if(dm>0.0){
        for(int i=0;i<2;i++){
          float s = i==0?-1.0:1.0;
          vec2 cp = m-vec2(s*(w*1.12), ytop+smile*0.30*w*1.0-smile*0.10*w+0.008);
          float dd = (abs(length(cp-vec2(-s*0.014,0.0))-0.016)-0.0045);
          dd = max(dd, (s*cp.x)*(-1.0)-0.002);
          col = mix(col, vec3(0.50,0.26,0.17), cov(dd)*0.5*fr*clamp(smile,0.0,1.0));
        }
      }
    }
  }
  // sweat drop
  if(uMouth3.z>0.0){
    vec2 sc = vec2(0.385,-0.005);
    float dd = smin(length(f-sc)-0.030, length(f-sc-vec2(0.0,0.058))-0.010, 0.05);
    float k = cov(dd);
    vec3 dc = mix(vec3(0.55,0.86,0.96), vec3(0.78,0.95,1.0), smoothstep(-0.03,0.03,f.y-sc.y+f.x-sc.x));
    col = mix(col, dc, k*fr);
    col = mix(col, vec3(1.0), cov(length(f-sc-vec2(-0.010,0.010))-0.007)*k*fr);
  }
  return col;
}

// ---------------------------------------------------------------- shading
vec3 albedoFor(float mat, vec3 pm, vec3 nm, out float rough, out float sss){
  rough=0.9; sss=0.0;
  vec3 col;
  if(mat<1.5){ col=lin(C_SKIN); sss=1.0;
    vec3 h = toHead(pm);
    if(length(pm-vec3(0.0,2.55,0.0))<0.75){ col = faceDecals(h, col); }
    // slightly redder ears/nose/knuckles done via position
    float ear = smoothstep(0.43,0.47,abs(h.x))*smoothstep(-0.2,0.0,h.y)*(1.0-smoothstep(0.1,0.2,h.y))*step(h.z,0.15);
    col = mix(col, col*vec3(1.08,0.82,0.78), ear*0.6);
    float nose = (1.0-smoothstep(0.03,0.09,length(h-vec3(0.0,-0.135,0.56))));
    col = mix(col, col*vec3(1.06,0.86,0.82), nose*0.5);
  }
  else if(mat<2.5){ col=lin(C_SHIRT); rough=0.95; }
  else if(mat<3.5){ col=lin(C_SHORTS); rough=0.9; }
  else if(mat<4.5){ col=lin(C_SANDAL); rough=0.7; }
  else if(mat<5.5){ col=lin(C_HAIR); rough=0.82; }
  else if(mat<6.5){ col=lin(C_CAP); rough=0.85;
    vec3 h = toHead(pm); float rho=length(h.xz);
    float th = atan(h.x,h.z);
    float seam = abs(sin(3.0*th))*rho/3.0;
    float gseam = (1.0-smoothstep(0.0,0.011,seam))*smoothstep(0.07,0.16,rho)*step(0.0,h.y-0.2);
    col *= 1.0-0.35*gseam;
    // brim stitch rows
    vec3 b = rotX(-0.13)*(h-vec3(0.0,0.262,0.30));
    b.y += 0.40*b.x*b.x;
    vec2 pe = vec2(b.x/0.47,(b.z-0.13)/0.47);
    float er = (length(pe)-1.0)*0.47;
    if(b.z>0.0){
      float st = 0.0;
      st += 1.0-smoothstep(0.0,0.004,abs(er+0.030));
      col = mix(col, col*1.55+vec3(0.01,0.02,0.03), st*0.55);
    }
    if(h.y>0.52) col = col*1.0;
  }
  else if(mat<7.5){ col=lin(C_SOLE); rough=0.85; }
  else { col=lin(C_CAP)*0.6; }
  return col;
}

vec3 lighting(vec3 p, vec3 n, vec3 rd, vec3 alb, float rough, float sss, float mat, float ao){
  vec3 L1 = normalize(uKeyDir);
  vec3 L2 = normalize(vec3(0.80,0.12,0.50));
  vec3 L3 = normalize(vec3(0.35,0.55,-0.80));
  vec3 L4 = normalize(vec3(-0.75,0.40,-0.55));
  float wrap = 0.38;
  float d1 = clamp((dot(n,L1)+wrap)/(1.0+wrap),0.0,1.0);
  float sh1 = 1.0;
  if(uMode==0){
    sh1 = softShadow(p+n*0.03, L1, 6.0);
    if(mat<1.5 || (mat>4.5 && mat<5.5)){   // stylised: cap shadow is only partly applied to face/hair so the face stays readable
      gNoCap = true; float shA = softShadow(p+n*0.03, L1, 6.0); gNoCap = false;
      sh1 = mix(shA, sh1, 0.30);
    }
  }
  float d2 = clamp((dot(n,L2)+0.3)/1.3,0.0,1.0);
  float d3 = clamp(dot(n,L3),0.0,1.0);
  float d4 = clamp(dot(n,L4),0.0,1.0);
  vec3 key  = vec3(1.0,0.93,0.82)*1.40;
  vec3 fill = vec3(0.30,0.62,0.74)*0.70;
  vec3 rimW = vec3(1.0,0.72,0.40)*1.25;
  vec3 rimC = vec3(0.40,0.80,0.95)*0.95;
  float sh = mix(0.40,1.0,sh1);
  vec3 diff = key*d1*sh + fill*d2*mix(0.5,1.0,sh1);
  // hemisphere ambient
  float hemi = 0.5+0.5*n.y;
  vec3 amb = mix(vec3(0.20,0.13,0.10), vec3(0.30,0.42,0.52), hemi)*0.80;
  vec3 col = alb*(diff + amb*ao);
  // skin warm scatter in the terminator
  if(sss>0.5){
    float term = smoothstep(0.0,0.55,d1)*(1.0-smoothstep(0.55,0.95,d1));
    col += alb*vec3(0.95,0.28,0.10)*term*0.30*mix(0.4,1.0,sh1)*ao;
  }
  // rim lights
  float fres = pow(1.0-clamp(dot(n,-rd),0.0,1.0),2.4);
  float rimWm = (mat>5.5&&mat<6.5)?0.25:1.0;
  col += (rimW*rimWm*d3*0.55+rimC*d4*0.50)*(0.25+0.9*fres)*mix(alb,vec3(1.0),0.25)*ao;
  // soft spec
  vec3 hv = normalize(L1-rd);
  float sp = pow(clamp(dot(n,hv),0.0,1.0), mix(80.0,14.0,rough));
  col += key*sp*(1.0-rough)*0.30*sh1;
  return col;
}

vec3 tonemap(vec3 c){
  c = (c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14);
  return pow(clamp(c,0.0,1.0), vec3(1.0/2.2));
}

void main(){
  gRot = rotY(-uYaw);
  mat3 headR = rotY(uHead.x)*rotX(uHead.y)*rotZ(uHead.z);
  gHeadInv = transpose(headR);
  vec2 frag = gl_FragCoord.xy; // y up
  vec2 uv = (frag - 0.5*uRes)/uRes.y; // -0.5..0.5 in y
  float asp = uRes.x/uRes.y;
  mat3 camR = rotX(-uPitch);
  vec3 ro, rd;
  float dist = uScale*0.5/tan(uFov*0.5);
  if(uOrtho>0.5){
    ro = uTarget + camR*vec3(uv.x*uScale, uv.y*uScale, 30.0);
    rd = camR*vec3(0.0,0.0,-1.0);
  } else {
    ro = uTarget + camR*vec3(0.0,0.0,dist);
    vec3 dir = normalize(vec3(uv.x*uScale, uv.y*uScale, -dist));
    rd = camR*dir;
  }
  float pix = uPixelW;
  vec3 col = vec3(0.0); float alpha = 0.0;
  // march
  float t = 0.0; float tmax = 60.0; float mat = 0.0; bool hit=false;
  if(uOrtho>0.5) t = 22.0;
  else t = max(dist-3.0,0.0);
  for(int i=0;i<300;i++){
    vec3 p = ro+rd*t;
    vec2 r = map(p);
    if(r.x<0.0006*(uOrtho>0.5?1.0:1.0)+0.0002*t*0.0){ hit=true; mat=r.y; break; }
    t += r.x*0.75;
    if(t>tmax) break;
  }
  if(hit){
    for(int k=0;k<5;k++){ t += map(ro+rd*t).x*0.9; }
    gMargin = 0.9; // accurate distances for normals / AO / shadows
    vec3 p = ro+rd*t;
    vec3 n = calcNormal(p);
    vec3 pm = (uMode==1)?p:gRot*p;
    vec3 nm = (uMode==1)?n:gRot*n;
    mat = map(p).y;
    aaw = max(pix*1.0,0.0005)*(uOrtho>0.5?1.0:t/dist);
    float rough,sss;
    vec3 alb = albedoFor(mat,pm,nm,rough,sss);
    float ao = calcAO(p,n);
    // cuff interior darkening for hollow sleeve / shorts hem
    if(mat>1.5 && mat<3.5 && uMode==0){ ao *= mix(0.55,1.0,ao); }
    col = lighting(p,n,rd,alb,rough,sss,mat,ao);
    if(uDebug==1){ col = vec3(softShadow(p+n*0.03, normalize(uKeyDir), 6.0)); }
    if(uDebug==2){ col = vec3(ao); }
    if(uDebug==3){ col = n*0.5+0.5; }
    col = (uDebug>0)?col:tonemap(col);
    alpha = 1.0;
  } else if(uGround>0.5 && uMode==0 && rd.y<-0.001){
    float tg = -ro.y/rd.y;
    vec3 gp = ro+rd*tg;
    float r = length(gp.xz);
    vec3 L1 = normalize(uKeyDir);
    gMargin = 0.9;
    // smooth analytic-ish ground shadow: occlusion sampled along the key-light ray + contact AO
    float occ = 0.0;
    for(int k=1;k<=7;k++){
      float lk = float(k)*0.32;
      float d = mapD(gp + L1*lk + vec3(0.0,0.02,0.0));
      occ = max(occ, 1.0 - smoothstep(0.0, 0.10+0.16*lk, d));
    }
    float contact = 1.0 - smoothstep(0.0, 0.26, mapD(gp+vec3(0.0,0.06,0.0)));
    float rr = length(gp.xz);
    float s = clamp(occ*0.42 + contact*0.55, 0.0, 0.85);
    alpha = s*(1.0-smoothstep(uGroundR*0.62,uGroundR,rr));
    col = vec3(0.01,0.04,0.09)*alpha; // premultiplied
  }
  outColor = vec4(hit?col:col, alpha);
}
`;
