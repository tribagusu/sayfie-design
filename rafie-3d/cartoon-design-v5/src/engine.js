// Rafie v5 render engine: WebGL2 wrapper around shader.js + expression table.
// render(opts) -> HTMLCanvasElement (2D, supersample-downsampled, premultiplied-alpha PNG-ready)
const EXPRESSIONS = {
  // eye:[open,shape,gazeX,gazeY]  lid:[topCut,botCut,tilt]  brow:[yOff,tilt,arch,lenScale]
  // mouth:[halfW,open,smile,skew] mouth2:[offX,offY,teeth,tongue] mouth3:[wave,blush,sweat,cheekPuff]
  neutral:  { eyeL:[1,0,0,0], eyeR:[1,0,0,0], lidL:[0,0,0], lidR:[0,0,0],
              browL:[0,0.00,0.6,1], browR:[0,0.00,0.6,1],
              mouth:[0.100,0,0.60,0], mouth2:[0,0,0,0], mouth3:[0,0,0,0] },
  happy:    { eyeL:[1,0,0,0], eyeR:[1,0,0,0], lidL:[0,0.16,0], lidR:[0,0.16,0],
              browL:[0.016,-0.05,0.9,1], browR:[0.016,-0.05,0.9,1],
              mouth:[0.165,0.80,0.95,0], mouth2:[0,0.006,1,1], mouth3:[0,0,0,1] },
  thinking: { eyeL:[1,0,0.8,0.9], eyeR:[1,0,0.8,0.9], lidL:[0.04,0,0], lidR:[0.04,0,0],
              browL:[0.032,-0.12,0.8,1], browR:[-0.002,0.22,0.3,1],
              mouth:[0.075,0,-0.15,0.2], mouth2:[0.070,0.004,0,0], mouth3:[0,0,0,0] },
  shy:      { eyeL:[0.92,0,-0.75,-0.7], eyeR:[0.92,0,-0.75,-0.7], lidL:[0.06,0,0], lidR:[0.06,0,0],
              browL:[0.006,0.30,0.7,0.95], browR:[0.006,0.30,0.7,0.95],
              mouth:[0.090,0,0.95,-0.15], mouth2:[-0.025,0.004,0,0], mouth3:[0,1,0,0.4] },
  confused: { eyeL:[1,0,0.25,0.15], eyeR:[0.82,0,0.25,0.15], lidL:[0,0,0], lidR:[0.06,0,-0.01],
              browL:[0.030,0.34,0.5,1], browR:[-0.006,-0.26,0.4,1],
              mouth:[0.095,0,-0.3,0.45], mouth2:[0.03,0.002,0,0], mouth3:[1,0,0,0] },
  worried:  { eyeL:[1.04,0,0,-0.2], eyeR:[1.04,0,0,-0.2], lidL:[0,0,0], lidR:[0,0,0],
              browL:[0.030,0.40,0.5,1], browR:[0.030,0.40,0.5,1],
              mouth:[0.105,0,-0.85,0], mouth2:[0,-0.004,0,0], mouth3:[0.6,0,1,0] },
  amused:   { eyeL:[1,1,0,0], eyeR:[1,1,0,0], lidL:[0,0,0], lidR:[0,0,0],
              browL:[0.026,-0.08,0.9,1], browR:[0.004,0.0,0.6,1],
              mouth:[0.125,0.0,1.2,0.55], mouth2:[0.012,0.004,0,0], mouth3:[0,0,0,1] },
  focused:  { eyeL:[0.92,0,0.1,0], eyeR:[0.92,0,0.1,0], lidL:[0.20,0,0.05], lidR:[0.20,0,0.05],
              browL:[-0.014,-0.20,0.2,1.05], browR:[-0.014,-0.20,0.2,1.05],
              mouth:[0.078,0,0.05,0.12], mouth2:[0.0,0.0,0,0], mouth3:[0,0,0,0] },
};

class RafieRenderer {
  constructor(){
    this.canvas = document.createElement('canvas');
    const gl = this.canvas.getContext('webgl2', {alpha:true, premultipliedAlpha:true, preserveDrawingBuffer:true, antialias:false});
    if(!gl) throw new Error('WebGL2 unavailable');
    this.gl = gl;
    const vs = `#version 300 es
in vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }`;
    const mk = (type, src) => { const s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){ throw new Error(gl.getShaderInfoLog(s)); } return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, mk(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, RAFIE_FRAG));
    gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    this.prog = prog; gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog,'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    this.u = n => gl.getUniformLocation(prog, n);
  }
  render(o){
    const gl=this.gl, u=this.u;
    const ss = o.ss||2, W=o.w, H=o.h, RW=W*ss, RH=H*ss;
    this.canvas.width=RW; this.canvas.height=RH;
    gl.viewport(0,0,RW,RH);
    gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
    const ex = EXPRESSIONS[o.expr||'neutral'];
    const scale = o.scale, target=o.target||[0,1.6,0];
    gl.uniform2f(u('uRes'),RW,RH);
    gl.uniform1f(u('uYaw'),(o.yaw||0)*Math.PI/180);
    gl.uniform1f(u('uPitch'),(o.pitch||0)*Math.PI/180);
    gl.uniform3f(u('uTarget'),...target);
    gl.uniform1f(u('uScale'),scale);
    gl.uniform1f(u('uOrtho'),o.ortho?1:0);
    gl.uniform1f(u('uFov'),(o.fov||20)*Math.PI/180);
    gl.uniform1i(u('uMode'),o.mode||0);
    gl.uniform1i(u('uDebug'),o.debug||0);
    gl.uniform1f(u('uGroundR'),o.groundR||3.0);
    gl.uniform1i(u('uMat'),o.mat||1);
    gl.uniform1f(u('uCap'),o.cap===false?0:1);
    gl.uniform1f(u('uGround'),o.ground===false?0:1);
    const hd=o.head||[0,0,0];
    gl.uniform3f(u('uHead'),hd[0]*Math.PI/180,hd[1]*Math.PI/180,hd[2]*Math.PI/180);
    gl.uniform4fv(u('uEye'),[...ex.eyeL,0,0,0,0].slice(0,4).concat(ex.eyeR));
    gl.uniform4fv(u('uLid'),[...ex.lidL,0].concat([...ex.lidR,0]));
    gl.uniform4fv(u('uBrow'),ex.browL.concat(ex.browR));
    gl.uniform4f(u('uMouth'),...ex.mouth);
    gl.uniform4f(u('uMouth2'),...ex.mouth2);
    gl.uniform4f(u('uMouth3'),...ex.mouth3);
    const pa=o.armRaise||[0,0,0]; gl.uniform3f(u('uPoseArm'),...pa);
    gl.uniform1f(u('uPixelW'),scale/RH);
    const k=o.key||[-0.50,0.36,0.85]; gl.uniform3f(u('uKeyDir'),...k);
    // tiled draw (keeps each GPU submission short)
    const tile=96;
    gl.enable(gl.SCISSOR_TEST);
    for(let y=0;y<RH;y+=tile){
      gl.scissor(0,y,RW,Math.min(tile,RH-y));
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      gl.finish();
    }
    gl.disable(gl.SCISSOR_TEST);
    const out=document.createElement('canvas'); out.width=W; out.height=H;
    const c=out.getContext('2d'); c.imageSmoothingEnabled=true; c.imageSmoothingQuality='high';
    c.drawImage(this.canvas,0,0,RW,RH,0,0,W,H);
    return out;
  }
}
