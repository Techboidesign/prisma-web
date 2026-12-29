/* Prism: the glass pyramid from techboi.design (Interactive Components, "Prism"), in the Prisma accent.
   The shaders are the original ones. The scene around them is small enough to write without three.js,
   which saves 600 KB. Drag it to turn it and tip it; it leans towards the pointer.
   CSS can't refract light through a solid. It rests when off screen or paused, and draws one still
   frame with reduced motion. Without WebGL the canvas stays empty and the page reads the same.
   data-prism="beam" adds a ray of white light that comes from the left and leaves in colour on the right.
   It is part of the scene behind the glass, so the glass really bends it.
   data-glass="0.4" dims the pyramid and keeps the ray, for a prism behind text.
   mountPrism(canvas, signal) draws it on the canvas until the signal aborts. */
import { isStill, onMotionChange } from "../motion";

type GL = WebGL2RenderingContext;
type Vec2 = [number, number];
type Vec3 = [number, number, number];
type Vec4 = [number, number, number, number];
type Mat4 = number[];
type Plane = [normal: Vec3, point: Vec3];
type Program = { p: WebGLProgram; at: (name: string) => WebGLUniformLocation | null };
type Drag = { x: number; y: number; t: number };

const QUAD = `attribute vec2 position;
varying vec2 vUv;
void main(){ vUv = position * 0.5 + 0.5; gl_Position = vec4(position, 0.0, 1.0); }`;

const GLOW = `precision highp float;
varying vec2 vUv;
uniform vec3 uBase, uC0, uC1, uC2, uC3;
uniform vec2 uS0, uS1, uS2, uS3, uMouse, uPull, uMid;
uniform float uAspect, uTime, uGlow, uHover, uPx, uBeam, uDim;
float soft(float x, float w){ return exp(-x * x / (w * w)); }
// light as it looks in haze: a thin bright core, a halo, and a wide faint spill. No hard edge anywhere
vec3 beam(vec2 p, float t){
float haze = 0.86 + 0.09 * sin(p.x * 7.0 - t * 0.6) + 0.05 * sin(p.x * 17.0 + p.y * 40.0 - t * 0.9);
float near = smoothstep(-1.25, -0.3, p.x), into = 1.0 - smoothstep(-0.12, 0.12, p.x);
float w = 1.0 + 1.6 * (1.0 - near);                            // wider and weaker far from the glass
float white = (0.75 * soft(p.y, 0.0035 * w) + 0.3 * soft(p.y, 0.014 * w) + 0.11 * soft(p.y, 0.055 * w)) * near * into;
float x = max(p.x + 0.1, 0.001), a = p.y / x;                  // the way out: a fan, by angle
float open = smoothstep(-0.12, 0.25, p.x) * exp(-max(p.x, 0.0) * 0.8);
float fan = 0.5 * soft(a, 0.11) + 0.5 * soft(a, 0.29);
float bands = 0.74 + 0.16 * sin(a * 21.0 + 0.8 + 0.25 * sin(t * 0.21)) + 0.1 * sin(a * 47.0 - 0.3 * sin(t * 0.17));
vec3 hue = mix(uC2, uC1, smoothstep(-0.28, 0.02, a));
hue = mix(hue, uC3, smoothstep(0.0, 0.3, a));
return (vec3(0.93, 0.97, 1.0) * white + hue * fan * bands * open * 1.15) * haze;
}
float sdPoly(vec2 p){
vec2 v[4]; v[0] = uS0; v[1] = uS1; v[2] = uS2; v[3] = uS3;
float d = dot(p - v[0], p - v[0]), sg = 1.0;
for (int i = 0, j = 3; i < 4; j = i, i++) {
  vec2 e = v[j] - v[i], w = p - v[i];
  vec2 b = w - e * clamp(dot(w, e) / max(dot(e, e), 1e-8), 0.0, 1.0);
  d = min(d, dot(b, b));
  bvec3 c = bvec3(p.y >= v[i].y, p.y < v[j].y, e.x * w.y > e.y * w.x);
  if (all(c) || all(not(c))) sg = -sg;
}
return sg * sqrt(d);
}
void main(){
vec2 q = vUv * vec2(uAspect, 1.0);
vec2 c = uMid;                                                  // stable centre (hull corners swap as it turns)
float d = sdPoly(q);
// hue by side, slowly turning: pink left, violet top, blue right, teal below
vec2 v = q - c; float ang = atan(v.y, v.x) + 0.25 * sin(uTime * 0.3);
vec2 dir = vec2(cos(ang), sin(ang));
float wl = pow(max(-dir.x, 0.0), 2.0), wt = pow(max(dir.y, 0.0), 2.0), wr = pow(max(dir.x, 0.0), 2.0), wb = pow(max(-dir.y, 0.0), 2.0);
vec3 hue = (wl * uC0 + wt * uC1 + wr * uC2 + wb * uC3) / (wl + wt + wr + wb + 1e-4);
// organic light: slow lobes travel around the outline and bands flow up and down,
// so some stretches glow brighter than others and it never sits still
float t = uTime, a0 = atan(v.y, v.x);
float lobes = 0.55
  + 0.25 * sin(a0 * 2.0 + t * 0.23)
  + 0.15 * sin(a0 * 3.0 - t * 0.17 + 1.7)
  + 0.10 * sin(a0 * 5.0 + t * 0.31);
float flow = 0.7 + 0.3 * sin(q.y * 9.0 - t * 0.9) * sin(q.y * 3.7 + t * 0.5 + 1.3);
// the side facing the cursor catches more light
float toward = dot(dir, normalize(uPull + 1e-4)) * min(1.0, length(uPull) * 3.0);
float g = max(lobes * flow * (1.0 + 0.8 * toward * uHover), 0.05);
float ad = abs(d), dout = max(d, 0.0);
float core = exp(-ad / (uPx * 1.2));                          // ~1px silver line
float rim = exp(-dout / (uPx * 8.0)) * step(0.0, d);           // tight colour right at the edge
float wide = exp(-dout / 0.045) * step(0.0, d);               // soft falloff into the page
float far = exp(-dout / 0.16) * step(0.0, d);
vec3 col = uBase;
col += vec3(0.82, 0.85, 0.92) * core * (0.5 + 0.5 * g);
col += hue * (rim * 0.8 + wide * 0.42 + far * 0.16) * g * uGlow;
col = mix(col, col + vec3(0.25) * rim * g * uGlow, 0.25);      // a whisper of white right at the edge
col *= uDim;
if (uBeam > 0.5) col += beam(q - vec2(uAspect * 0.5, 0.5), uTime);
gl_FragColor = vec4(col, 1.0);
}`;

const GRAIN = `precision highp float;
varying vec2 vUv; uniform sampler2D uTex;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main(){ gl_FragColor = vec4(texture2D(uTex, vUv).rgb + (hash(gl_FragCoord.xy) - 0.5) * 0.03, 1.0); }`;

const SOLID = `attribute vec3 position, normal, bary;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
varying vec3 vN, vWP, vB;
void main(){
vN = normalize(mat3(modelMatrix) * normal);
vec4 wp = modelMatrix * vec4(position, 1.0);
vWP = wp.xyz; vB = bary;
gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const GLASS = `precision highp float;
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
varying vec3 vN, vWP, vB;
uniform sampler2D uScene; uniform vec2 uRes;
uniform float uRefr, uBlur, uDepth, uSee, uDim;
uniform vec3 uPN[4]; uniform float uPD[4]; uniform mat4 uVP;
const vec3 GLOW = vec3(0.9, 0.93, 1.0);
// nearest face the ray leaves through (4 analytic planes)
float exitFace(vec3 P, vec3 d, out vec3 nE){
float tMin = 1e3; nE = -d;
for (int i = 0; i < 4; i++) {
  float dn = dot(uPN[i], d);
  if (dn > 1e-4) { float t = (uPD[i] - dot(uPN[i], P)) / dn; if (t > 1e-3 && t < tMin) { tMin = t; nE = uPN[i]; } }
}
return min(tMin, 10.0);
}
vec2 toUv(vec3 W){ vec4 c = uVP * vec4(W, 1.0); return c.xy / c.w * 0.5 + 0.5; }
// one wavelength through the solid: refract in, cross the glass, refract out through the back face.
// uv2 is the second image: light bounced once off the back face, crossing again and leaving elsewhere.
vec2 through(vec3 P, vec3 Iw, vec3 N, float ior, out float len, out vec3 dirOut, out vec2 uv2){
vec3 d = refract(Iw, N, 1.0 / ior), nE, nF;
float t = exitFace(P, d, nE);
len = t;
vec3 X = P + d * t;
vec3 o = refract(d, -nE, ior);
vec3 d2 = reflect(d, -nE);
float t2 = exitFace(X, d2, nF);
vec3 X2 = X + d2 * t2;
vec3 o2 = refract(d2, -nF, ior);
if (dot(o2, o2) < 1e-6) o2 = reflect(d2, -nF);
uv2 = toUv(X2 + o2 * uDepth * 0.8);
if (dot(o, o) < 1e-6) { o = o2; X = X2; len += t2; }        // total internal reflection: follow the bounce
dirOut = o;
return toUv(X + o * uDepth);
}
// soft disc of taps, a little heavier on the rim, so bright lines open into bokeh
vec3 bokeh(vec2 uv, float r){
vec2 k = vec2(r * uRes.y / uRes.x, r);
vec3 c = texture2D(uScene, uv).rgb * 0.6;
for (int i = 0; i < 8; i++) {
  float a = float(i) * 0.7854;
  c += texture2D(uScene, uv + vec2(cos(a), sin(a)) * k).rgb;
  c += texture2D(uScene, uv + vec2(cos(a + 0.39), sin(a + 0.39)) * k * 0.5).rgb * 0.5;
}
return c / 12.6;
}
vec3 studio(vec3 R){
vec3 c = vec3(0.012, 0.016, 0.03) * smoothstep(-0.5, 0.8, R.y);
c += GLOW * 0.9 * smoothstep(0.82, 0.96, dot(R, normalize(vec3(-0.55, 0.55, 0.62))));
c += GLOW * 0.4 * smoothstep(0.86, 0.97, dot(R, normalize(vec3(0.78, 0.25, -0.58))));
return c;
}
void main(){
vec3 N = normalize(vN);
vec3 V = normalize(cameraPosition - vWP);
float cosv = abs(dot(N, V));
float e = min(min(vB.x, vB.y), vB.z);
float fw = fwidth(e);
float line = 1.0 - smoothstep(fw * 0.3, fw * 2.0, e);
vec2 uv = gl_FragCoord.xy / uRes;
vec3 Nv = normalize((viewMatrix * vec4(N, 0.0)).xyz);
vec3 I = normalize((viewMatrix * vec4(vWP - cameraPosition, 0.0)).xyz);
// a solid chunk of glass: every pixel is traced through the whole pyramid, per colour channel
vec3 Iw = normalize(vWP - cameraPosition);
float ior = 1.0 + 0.55 * uRefr, sp = 0.07 * uRefr, len; vec3 oR, oG, oB; vec2 bR, bG, bB;
vec2 uvR = through(vWP, Iw, N, ior - sp, len, oR, bR), uvB = through(vWP, Iw, N, ior + sp, len, oB, bB), uvG = through(vWP, Iw, N, ior, len, oG, bG);
// deeper paths blur more: the lines inside go soft and open into bokeh
float r1 = uBlur * (0.003 + 0.006 * len), r2 = r1 * 1.8 + 0.004 * uBlur;
vec3 seen = vec3(bokeh(uvR, r1).r, bokeh(uvG, r1).g, bokeh(uvB, r1).b);
seen += vec3(bokeh(bR, r2).r, bokeh(bG, r2).g, bokeh(bB, r2).b) * 0.45;   // the back face's reflection, refracted again
// clear glass: the light right behind it stays visible, moved a little by the tilt of each face and softened
if (uSee > 0.0) seen += bokeh(uv + Nv.xy * vec2(uRes.y / uRes.x, 1.0) * 0.07, 0.012) * uSee;
// the studio light seen through the block, split per channel, gives the body its inner streaks
seen += vec3(studio(oR).r, studio(oG).g, studio(oB).b) * 0.35;
seen *= exp(-len * 0.12);                                   // thicker path, a little darker
float fres = 0.06 + 0.94 * pow(1.0 - cosv, 4.0);
vec3 R = reflect(-V, N);
vec3 col = seen * 0.9 + vec3(0.008, 0.01, 0.02) + studio(R) * 0.18;   // dark smoked glass, faces catch the light
col += vec3(0.035, 0.04, 0.06) * max(dot(N, normalize(vec3(-0.5, 0.7, 0.5))), 0.0);   // faces read as separate planes
col = mix(col, studio(R), fres * 0.4);                     // keep grazing faces dark, not grey
col += GLOW * pow(max(dot(reflect(-V, N), normalize(vec3(-0.45, 0.8, 0.4))), 0.0), 90.0) * 0.45;
col += GLOW * (line * 0.45 + exp(-e / 0.02) * 0.05);                // silver ridge lines
float l = dot(col, vec3(0.3, 0.5, 0.2));
gl_FragColor = vec4(mix(vec3(l), l * vec3(0.3, 1.2, 1.05), 0.85) * uDim, 1.0); // one hue: the original splits light into a rainbow
}`;

const SPIN = (8 * Math.PI) / 180,
  TIP = (60 * Math.PI) / 180,
  FOV = (30 * Math.PI) / 180,
  LIFT = (16 * Math.PI) / 180;
const WIDE = 1.2; // a wider pyramid at the same height
const sub = (a: Vec3, b: Vec3) => a.map((n, i) => n - b[i]) as Vec3;
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const unit = (a: Vec3) => {
  const l = Math.hypot(...a) || 1;
  return a.map((n) => n / l) as Vec3;
};
const times = (a: Mat4, b: Mat4): Mat4 =>
  Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].reduce((s, k) => s + a[k * 4 + (i % 4)] * b[(i >> 2) * 4 + k], 0)); // column major
const apply = (m: Mat4, [x, y, z]: Vec3 | Vec4, w = 1) =>
  [0, 1, 2, 3].map((r) => m[r] * x + m[4 + r] * y + m[8 + r] * z + m[12 + r] * w) as Vec4;
const linear = (c: number[]) => c.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));

// Four faces, corners in order so every normal points outwards
const solid = () => {
  const height = 1.5,
    floor = -height * 0.42;
  const base = [0, 1, 2].map((i): Vec3 => {
    const a = Math.PI / 2 + i * ((2 * Math.PI) / 3);
    return [Math.cos(a), floor, Math.sin(a)];
  });
  const top: Vec3 = [0, floor + height, 0],
    middle: Vec3 = [0, floor + height / 4, 0];
  const data: number[] = [],
    planes: Plane[] = [];
  for (let [a, b, c] of [
    [base[0], base[1], top],
    [base[1], base[2], top],
    [base[2], base[0], top],
    [base[0], base[2], base[1]],
  ] as [Vec3, Vec3, Vec3][]) {
    let n = unit(cross(sub(b, a), sub(c, a)));
    if (dot(n, sub(a, middle)) < 0) {
      [b, c] = [c, b];
      n = n.map((v) => -v) as Vec3;
    }
    [a, b, c].forEach((v, i) => data.push(...v, ...n, +(i === 0), +(i === 1), +(i === 2)));
    planes.push([n, a]);
  }
  return { data: new Float32Array(data), planes, corners: [...base, top] };
};

// Outline of the pyramid on screen: the convex hull of its four corners
const hull = (points: Vec2[]) => {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const turn = (a: Vec2, b: Vec2, c: Vec2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const half = (list: Vec2[]) => {
    const out: Vec2[] = [];
    for (const q of list) {
      while (out.length >= 2 && turn(out[out.length - 2], out[out.length - 1], q) <= 0) out.pop();
      out.push(q);
    }
    return out.slice(0, -1);
  };
  const out = [...half(p), ...half([...p].reverse())];
  while (out.length < 4) out.push(out[out.length - 1]);
  return out;
};

const program = (gl: GL, vertex: string, fragment: string): Program => {
  const p: WebGLProgram = gl.createProgram();
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const s: WebGLShader = gl.createShader(type)!;
    const isVertex = type === gl.VERTEX_SHADER; // the originals are GLSL 1, WebGL 2 wants GLSL 3
    gl.shaderSource(
      s,
      "#version 300 es\n" +
        (isVertex ? "" : "precision highp float;\nout vec4 paint;\n") +
        code
          .replace(/\battribute\b/g, "in")
          .replace(/\bvarying\b/g, isVertex ? "out" : "in")
          .replace(/texture2D/g, "texture")
          .replace(/gl_FragColor/g, "paint"),
    );
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(p) || "Prism: shaders did not link");
  const at: Record<string, WebGLUniformLocation | null> = {};
  return { p, at: (name: string) => (at[name] ??= gl.getUniformLocation(p, name)) };
};

export function mountPrism(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "low-power" });
  if (!gl) return;
  const host = canvas.closest<HTMLElement>(".hero") ?? canvas.parentElement!;
  const glow = program(gl, QUAD, GLOW),
    grain = program(gl, QUAD, GRAIN),
    glass = program(gl, SOLID, GLASS);
  const { data, planes, corners } = solid();
  const buffer = (list: Float32Array<ArrayBuffer>) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, list, gl.STATIC_DRAW);
    return b;
  };
  const quad = buffer(new Float32Array([-1, -1, 3, -1, -1, 3])),
    mesh = buffer(data);
  const scene = gl.createTexture(),
    target = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, scene);
  for (const [k, v] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ])
    gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.enable(gl.CULL_FACE);

  const dim = Number(canvas.dataset.glass ?? 1);
  let w = 1,
    h = 1,
    ratio = 1,
    eye: Vec3 = [0, 0, 1],
    view: Mat4 = [],
    lens: Mat4 = [],
    colors: number[][] = [];
  let turn = -0.35,
    tip = 0,
    vTurn = 0,
    vTip = 0,
    lean: Vec2 = [0, 0],
    hover = 0,
    time = 0;
  let drag: Drag | null = null,
    over = false,
    seen = false,
    frame = 0,
    last = 0;
  const mouse = [0.5, 0.5],
    aim = [0.5, 0.5];

  const bind = (p: Program, name: string, b: WebGLBuffer, size: number, stride = 0, offset = 0) => {
    const a = gl.getAttribLocation(p.p, name);
    if (a < 0) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, size, gl.FLOAT, false, stride, offset);
  };

  const paint = () => {
    const x = tip + lean[0],
      y = turn + lean[1],
      cx = Math.cos(x),
      sx = Math.sin(x),
      cy = Math.cos(y),
      sy = Math.sin(y);
    const model = [cy, sx * sy, -cx * sy, 0, 0, cx, sx, 0, sy, -sx * cy, cx * cy, 0, 0, 0, 0, 1]; // turn, then tip
    const both = times(lens, view),
      aspect = w / h;
    const flat = corners.map((c) => {
      const q = apply(both, apply(model, c));
      return [((q[0] / q[3]) * 0.5 + 0.5) * aspect, (q[1] / q[3]) * 0.5 + 0.5] as Vec2;
    });
    const middle = [0, 1].map((i) => flat.reduce((s, q) => s + q[i], 0) / 4) as Vec2;

    // 1. the light around the outline, into a texture
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(glow.p);
    bind(glow, "position", quad, 2);
    hull(flat).forEach((q, i) => gl.uniform2f(glow.at(`uS${i}`), ...q));
    colors.forEach((c, i) => gl.uniform3f(glow.at(`uC${i}`), ...(c as Vec3)));
    gl.uniform3f(glow.at("uBase"), 0, 0, 0); // black: the canvas is blended onto the page with "screen"
    gl.uniform2f(glow.at("uMid"), ...middle);
    gl.uniform2f(glow.at("uPull"), mouse[0] * aspect - middle[0], mouse[1] - middle[1]);
    gl.uniform1f(glow.at("uAspect"), aspect);
    gl.uniform1f(glow.at("uTime"), time);
    gl.uniform1f(glow.at("uBeam"), canvas.dataset.prism === "beam" ? 1 : 0);
    gl.uniform1f(glow.at("uDim"), dim);
    gl.uniform1f(glow.at("uGlow"), 1);
    gl.uniform1f(glow.at("uHover"), hover);
    gl.uniform1f(glow.at("uPx"), 1 / (h * ratio));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // 2. that texture on screen, with a little grain against banding
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.useProgram(grain.p);
    bind(grain, "position", quad, 2);
    gl.uniform1i(grain.at("uTex"), 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // 3. the glass, which bends the texture
    gl.useProgram(glass.p);
    bind(glass, "position", mesh, 3, 36, 0);
    bind(glass, "normal", mesh, 3, 36, 12);
    bind(glass, "bary", mesh, 3, 36, 24);
    const normals = planes.map(([n]) => apply(model, n, 0).slice(0, 3) as Vec3);
    gl.uniformMatrix4fv(glass.at("modelMatrix"), false, model);
    gl.uniformMatrix4fv(glass.at("viewMatrix"), false, view);
    gl.uniformMatrix4fv(glass.at("projectionMatrix"), false, lens);
    gl.uniformMatrix4fv(glass.at("uVP"), false, both);
    gl.uniform3f(glass.at("cameraPosition"), ...eye);
    gl.uniform3fv(glass.at("uPN[0]"), normals.flat());
    gl.uniform1fv(
      glass.at("uPD[0]"),
      planes.map(([, a], i) => dot(normals[i], apply(model, a).slice(0, 3) as Vec3)),
    );
    gl.uniform2f(glass.at("uRes"), canvas.width, canvas.height);
    gl.uniform1f(glass.at("uRefr"), 1);
    gl.uniform1f(glass.at("uSee"), canvas.dataset.prism === "beam" ? 0.6 : 0);
    gl.uniform1f(glass.at("uDim"), dim);
    gl.uniform1f(glass.at("uBlur"), 1);
    gl.uniform1f(glass.at("uDepth"), 1.4);
    gl.uniform1i(glass.at("uScene"), 0);
    gl.drawArrays(gl.TRIANGLES, 0, 12);
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const busy = drag || over || Math.abs(vTurn) > 0.01 || Math.abs(vTip) > 0.01;
    if (now - last < 1000 / (busy ? 60 : 30) - 1.5) return;
    const dt = Math.min(0.1, (now - last) / 1000),
      ease = 1 - Math.exp(-dt * 3),
      slow = 1 - Math.exp(-dt * 4);
    last = now;
    time += dt;
    if (!drag) {
      turn += (vTurn + SPIN) * dt;
      tip = Math.max(-TIP, Math.min(TIP, tip + vTip * dt));
      vTurn *= 0.94 ** (dt * 60);
      vTip *= 0.93 ** (dt * 60);
      if (Math.abs(vTip) < 0.3) tip *= 0.985 ** (dt * 60); // settles upright again
    }
    hover += (Number(over) - hover) * ease;
    mouse.forEach((v, i) => {
      mouse[i] += (aim[i] - v) * slow;
    });
    lean[0] += ((over ? -(aim[1] - 0.5) * 0.25 : 0) - lean[0]) * ease;
    lean[1] += ((over ? (aim[0] - 0.5) * 0.35 : 0) - lean[1]) * ease;
    paint();
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (!seen) return;
    if (isStill()) paint();
    else {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const tint = () => {
    const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    colors = ["--color-teal-400", "--color-teal-300", "--color-teal-500", "--color-teal-200"].map((name) => {
      probe.fillStyle = getComputedStyle(canvas).getPropertyValue(name);
      probe.fillRect(0, 0, 1, 1);
      return linear([...probe.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((v) => v / 255));
    });
  };
  const resize = () => {
    w = canvas.clientWidth || 1;
    h = canvas.clientHeight || 1;
    ratio = Math.min(1.5, devicePixelRatio, Math.sqrt(4.5e6 / (w * h))); // a very large canvas gets fewer pixels, so it stays smooth
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    gl.bindTexture(gl.TEXTURE_2D, scene);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, scene, 0);
    const aspect = w / h,
      far = 4.7 * (aspect < 1.1 ? (1.1 / aspect) ** 0.72 : 1); // closer than the original: it fills the hero
    eye = [0, Math.sin(LIFT) * far, Math.cos(LIFT) * far];
    const c = Math.cos(LIFT),
      s = Math.sin(LIFT),
      f = 1 / Math.tan(FOV / 2);
    view = [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, -far, 1];
    lens = [(f / aspect) * WIDE, 0, 0, 0, 0, f, 0, 0, 0, 0, -100.1 / 99.9, -1, 0, 0, -20 / 99.9, 0];
    update();
  };

  const place = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    aim[0] = (e.clientX - r.left) / r.width;
    aim[1] = 1 - (e.clientY - r.top) / r.height;
  };
  host.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button || (e.target as Element).closest("a, button")) return;
      drag = { x: e.clientX, y: e.clientY, t: performance.now() };
      vTurn = vTip = 0;
    },
    { signal },
  );
  host.addEventListener(
    "pointerleave",
    () => {
      over = false;
    },
    { signal },
  );
  addEventListener(
    "pointermove",
    (e) => {
      if (host.contains(e.target as Node) && e.pointerType === "mouse") {
        over = true;
        place(e);
      }
      if (!drag) return;
      const k = 5 / Math.max(400, Math.min(w, 1400)),
        dx = (e.clientX - drag.x) * k,
        dy = (e.clientY - drag.y) * k;
      const now = performance.now(),
        dt = Math.max(8, now - drag.t) / 1000;
      drag = { x: e.clientX, y: e.clientY, t: now };
      turn += dx;
      tip = Math.max(-TIP, Math.min(TIP, tip + dy));
      vTurn = vTurn * 0.4 + (dx / dt) * 0.6;
      vTip = vTip * 0.4 + (dy / dt) * 0.6;
      if (isStill()) paint();
    },
    { passive: true, signal },
  );
  const drop = () => {
    if (!drag) return;
    if (performance.now() - drag.t > 80) vTurn = vTip = 0;
    vTurn = Math.max(-6, Math.min(6, vTurn));
    vTip = Math.max(-4, Math.min(4, vTip));
    drag = null;
  };
  for (const end of ["pointerup", "pointercancel"]) addEventListener(end, drop, { signal });

  const unsubscribe = onMotionChange(update);
  canvas.addEventListener(
    "webglcontextlost",
    (e) => {
      e.preventDefault();
      seen = false;
      cancelAnimationFrame(frame);
    },
    { signal },
  );
  tint();
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const visibility = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    update();
  });
  visibility.observe(canvas);
  signal.addEventListener("abort", () => {
    size.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(frame);
    unsubscribe();
  });
}
