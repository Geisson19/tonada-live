import{A as T,D as N,E as I,F,I as i,N as a,S as o,T as s,_ as c,a as l,d as u,f as d,h as f,i as p,k as m,l as h,o as g,p as _,w as v,y}from"./index-BZO4QZAP.js";import{t as b}from"./type-mesh-CwXamOXc.js";var x=[[0,.17],[.18,.33],[.34,.47],[.48,.6],[.61,.72],[.73,.83],[.84,1]],S=9,C=({w:e,h:t,wide:n})=>n?{x:e*.25,y:t*.09,r:t*.42}:{x:e*.5,y:t*.245,r:e*.385};function w(e){let t=[];for(let n=0;n<e;n++){let r=n/e*Math.PI*2,i=(n+1)/e*Math.PI*2;for(let[e,n]of[[r,0],[r,1],[i,1],[r,0],[i,1],[i,0]])t.push(e,n,0,0,0,1)}return new Float32Array(t)}var e=`
float ringOf(float kind){ return floor(kind + .001); }
float leafOf(float kind){ return fract(kind + .001) * 16.; }
vec2 edges(float n){
  return ${x.slice(0,-1).map(([e,t],n)=>`n < ${n}.5 ? vec2(${e.toFixed(3)}, ${t.toFixed(3)}) : `).join(``)}vec2(.84, 1.);
}`,E=`${e}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  float n = ringOf(kin.w), R = home.w;
  vec2 e = edges(n), d = mouse.xy - (home.xy - view.xy / layer);
  float far = length(d) / R, mid = (e.x + e.y) * .5;
  float near = exp(-sq((far - mid) / (.09 + .5 * (e.y - e.x)))) * touch.x;
  /* A finger on a ring drags it round. */
  float drag = (d.x * mouse.w - d.y * mouse.z) / (R * R * max(sq(far), .03));
  v.w += (clamp(drag, -7., 7.) - v.w) * near * min(1., touch.z * 3.) * (1. - exp(-dt * 16.));
  v.w += touch.y * near * 26. * (mod(n, 2.) * 2. - 1.) * dt;
  v.w += kick * (mod(n, 2.) * 2. - 1.) * (3. + n) * exp(-max(0., length(epicentre - home.xy) / R - 1.));
  v.w -= p.w * 52. * dt;
  v.w *= exp(-10. * dt);
  p.w += v.w * dt;
  p.w -= TAU * floor(p.w / TAU + .5);
  float over = touch.x * smoothstep(1.25, .4, far);
  vec2 lean = vec2(-d.y, d.x) / R * over * (10. + 3. * n);
  spring(p, v, home.xyz + vec3(lean, 0.), 46., 8.);
}`,D=`${e}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float ring_ = ringOf(kin.w), leaf_ = leafOf(kin.w), R = home.w;
  vec2 e = edges(ring_);
  float way = mod(ring_, 2.) * 2. - 1.;
  /* They come in like the hoops of the great machine, each about its own axle, and fall into line. */
  float s = 1. - smoothstep(.0, 1., (age - .1 - .05 * (6. - ring_)) / 1.15);
  s = s * s + leave * leave * 1.2;
  float turn = way * s * (2.2 + .5 * ring_) + p.w;
  /* Once in a while a single ring goes all the way round, and the others wait for it. */
  float cue = floor(t / 7.), late = t - cue * 7.;
  float go = step(abs(mod(cue * 5., 6.) - ring_), .5) * step(4., age - late);
  turn += way * TAU * go * smoothstep(0., 1., late / 2.4);
  turn += way * .012 * sin(t * 1.7 + ring_ * 2.) * (1. + 2. * music.y) * playing;
  float r = mix(e.x, e.y, a.y) * R, thick = R * .085;
  float swell = ring_ < 2. ? music.z : ring_ < 4. ? music.y : music.x;
  vec3 q = vec3(cos(a.x + turn) * r, sin(a.x + turn) * r, -leaf_ / 8. * thick);
  q.z += (swell * .055 + go * .1 * sin(3.14159 * clamp(late / 2.4, 0., 1.))) * R;
  vec3 up = vec3(0., 0., 1.);
  float axle = ring_ * 1.1 + .4;
  mat3 tip = turnZ(axle) * turnX(s * 1.5 * way) * turnZ(-axle);
  vec2 lean = (p.xy - home.xy) * .01;
  mat3 all = turnY(-.3 + sin(t * .31) * .05 + lean.y + view.x / size.x * 1.6)
    * turnX(.13 + sin(t * .23 + 1.) * .04 + lean.x - view.y / size.y * 1.2) * tip;
  q = all * q; n = all * up;
  float eye = 3. * R / (3. * R - q.z);
  a = vec3(q.xy * eye * (1. - s * .25) - (p.xy - home.xy), q.z);
  tint = vec3(leaf_ / 8., s, go);
  glow = 0.;
}`,O=`${e}
float bar(vec2 q, vec2 a, vec2 b, float w){
  vec2 d = b - a, o = q - a;
  float k = clamp(dot(o, d) / dot(d, d), 0., 1.);
  return length(o - d * k) - w;
}
/* A stroke with square ends. */
float slab(vec2 q, vec2 a, vec2 b, float w){
  vec2 d = b - a; float l = length(d); d /= l;
  vec2 o = q - (a + b) * .5;
  o = vec2(abs(dot(o, d)) - l * .5, abs(o.x * d.y - o.y * d.x) - w);
  return max(o.x, o.y);
}
float foot(vec2 q, float x, float y, float w){
  vec2 o = abs(q - vec2(x, y)) - vec2(w, .013);
  return max(o.x, o.y);
}
float letterA(vec2 q){
  float d = slab(q, vec2(.0, -.325), vec2(.17, .3), .047);
  d = min(d, slab(q, vec2(-.012, -.28), vec2(-.17, .3), .021));
  d = min(d, slab(q, vec2(-.1, .09), vec2(.1, .09), .017));
  d = min(d, foot(q, -.172, .298, .062));
  d = min(d, foot(q, .18, .298, .083));
  return max(d, q.y - .311);
}
float letterR(vec2 q){
  float d = slab(q, vec2(-.13, -.311), vec2(-.13, .311), .046);
  d = min(d, foot(q, -.13, -.298, .09));
  d = min(d, foot(q, -.13, .298, .09));
  vec2 o = q - vec2(-.03, -.15);
  /* The bowl swells on its far side, as if a broad pen had turned there. */
  float out_ = length(o * vec2(.93, 1.)) - .16, in_ = length((o + vec2(.024, 0.)) * vec2(1.05, 1.)) - .127;
  float bowl = max(max(out_, -in_), -o.x - .06);
  d = min(d, bowl);
  d = min(d, max(max(abs(q.y + .298) - .013, q.x + .02), -q.x - .13));
  d = min(d, max(max(abs(q.y - .0) - .012, q.x + .0), -q.x - .13));
  d = min(d, max(slab(q, vec2(-.035, -.02), vec2(.165, .33), .046), -q.y));
  d = min(d, foot(q, .165, .298, .06));
  return max(d, q.y - .311);
}
float letterI(vec2 q){
  float d = slab(q, vec2(0., -.311), vec2(0., .311), .047);
  return min(d, min(foot(q, 0., -.298, .095), foot(q, 0., .298, .095)));
}
float word(vec2 q){
  /* On a wide screen the crown of the face is out of sight, so the word sits lower on it. */
  if (size.x > size.y) q = (q - vec2(0., .262)) / .87;
  else q.y += .1;
  float d = letterA(q - vec2(-.53, 0.));
  d = min(d, letterR(q - vec2(-.09, 0.)));
  d = min(d, letterI(q - vec2(.24, 0.)));
  return min(d, letterA(q - vec2(.565, 0.)));
}
float line_(float x, float w, float fine){ return smoothstep(w + fine, w - fine, abs(x)); }
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float ring_ = ringOf(who.w), leaf_ = tint.x, a = on.x;
  vec2 e = edges(ring_);
  float r = mix(e.x, e.y, on.y);
  vec2 q = vec2(cos(a), sin(a)) * r;
  float d = ring_ < 5.5 ? word(q) : 1.;
  if (d < 0.) discard;
  if (n.z < 0.) n = -n;
  vec3 hot = vec3(1., .66, .24);
  float edge = min(r - e.x + step(ring_, .5), e.y - r);
  if (leaf_ > .01) {
    /* The thickness of the plate: light from behind runs up its walls. */
    float wall = smoothstep(.05, 0., d);
    shine_ = 1.;
    return (vec3(.16, .055, .012) + hot * wall * (.25 + leaf_ * 1.3) * (1.1 + music.x * .6)) / exposure();
  }
  /* Old bronze and lapis enamel by turns, like the clocks that show the moon. */
  float blue = ring_ < 5.5 ? mod(ring_, 2.) : 0.;
  vec3 gold = vec3(1., .66, .22);
  vec3 c = mix(ring_ > 5.5 ? vec3(.52, .27, .075) : vec3(.27, .1, .03), vec3(.012, .035, .2), blue);
  /* Turned on a lathe: the highlight is two opposite fans that stand still while the ring moves. */
  vec2 at2 = normalize(q + 1e-4);
  vec3 h = normalize(key.xyz + vec3(0., 0., 1.));
  float groove = cloud(vec2(r * 90., ring_ * 9.));
  vec2 seen = normalize(at - (size.x > size.y ? size * vec2(.25, .09) : size * vec2(.5, .245)));
  float fan = pow(abs(dot(seen, normalize(vec2(.62, .78)))), 14.) + .55 * pow(abs(dot(seen, normalize(vec2(-.86, .5)))), 22.);
  float lit = max(dot(n, key.xyz), 0.);
  /* Engraving, cut by hand and rubbed with black wax: a different pattern on every ring. */
  float ink = 0., fine = .0016;
  float turn = a / TAU;
  if (ring_ > 5.5) {
    float big = abs(fract(turn * 72.) - .5) / 72. * TAU * r, small = abs(fract(turn * 360.) - .5) / 360. * TAU * r;
    ink = max(line_(small, .0022, fine) * step(.955, r) * step(r, .985), line_(big, .0032, fine) * step(.93, r) * step(r, .985));
    ink = max(ink, max(line_(r - .926, .002, fine), line_(r - .988, .002, fine)));
    /* Twelve houses with a moon that waxes from one to the next. */
    float cell = floor(turn * 12.); vec2 m = vec2((fract(turn * 12.) - .5) / 12. * TAU * .885, r - .885);
    float disc = length(m) - .026, phase = length(m - vec2((cell - 6.) * .009, 0.)) - .026;
    ink = max(ink, line_(disc, .002, fine));
    ink = max(ink, step(disc, 0.) * step(0., phase) * .85);
    float leafy = abs(m.y - .016 * sin(turn * TAU * 48.)) ;
    ink = max(ink, line_(leafy, .0022, fine) * step(.05, abs(m.x)));
  } else {
    float wave = sin(turn * TAU * (12. + ring_ * 6.)) * .3 * (e.y - e.x);
    float m = r - (e.x + e.y) * .5;
    float vine = min(abs(m - wave), abs(m + wave));
    ink = line_(vine, .0024, fine) * .8;
    ink = max(ink, line_(edge - .014, .0018, fine));
    ink = max(ink, line_(fract(turn * (40. + ring_ * 24.)) - .5, .12, .1) * step(edge, .012) * .7);
    ink *= smoothstep(.02, .035, d);
    ink = max(ink, line_(d - .018, .002, fine));
  }
  c *= .82 + .3 * groove;
  vec3 air_ = haze(at, 4.);
  vec3 col = c * (keyColor.rgb * (.35 + lit * .75) + air_ * .55) + mix(vec3(1., .74, .36), vec3(.3, .5, 1.), blue) * fan * (.3 + .4 * lit) * mix(.6, .45, blue);
  /* On enamel the drawing is inlaid gold; on bronze it is a cut filled with wax. */
  vec3 inlay = gold * (.45 + lit * .7 + fan * 1.4);
  col = mix(col, mix(vec3(.05, .014, .005), inlay, ring_ > 5.5 ? 0. : 1.), ink * .9);
  if (blue > .5) {
    float grain_ = soft(q * 210. + who.xy * 50.).g;
    col += vec3(1., .85, .5) * smoothstep(.84, .93, grain_) * (.25 + .6 * soft(q * 40. + t * .5).r);
  }
  /* Bright bevels: outside from the hall, around the letters from the light behind. */
  float rim = smoothstep(.007, .002, edge);
  col += vec3(1., .8, .46) * rim * (.25 + .75 * max(0., dot(normalize(vec3(seen, .5)), key.xyz)));
  col += hot * smoothstep(.012, .0, d) * 2.2 + hot * exp(-d * 26.) * (.32 + .4 * music.x);
  /* The top hangs in the shade of the vault, where the way back to the galaxy is written. */
  if (size.x > size.y) col *= mix(vec3(.13, .1, .2), vec3(1.), smoothstep(.055, .105, at.y / size.y));
  return col / max(1., exposure() * .9);
}`,ee=`
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){ p.xyz = home.xyz; v = vec4(0.); }`,k=`
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float R = home.w, open = smoothstep(.75, 1.35, age) * (1. - smoothstep(0., .4, leave));
  float r = a.y * .8 * R * open;
  vec3 q = vec3(cos(a.x) * r, sin(a.x) * r, -.13 * R);
  mat3 all = turnY(-.3 + sin(t * .31) * .05 + view.x / size.x * 1.6) * turnX(.13 + sin(t * .23 + 1.) * .04 - view.y / size.y * 1.2);
  q = all * q; n = all * vec3(0., 0., 1.);
  a = vec3(q.xy * 3. * R / (3. * R - q.z), q.z);
  tint = vec3(1.); glow = 1.;
}`,A=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  vec2 q = vec2(cos(on.x), sin(on.x)) * on.y;
  float smoke = cloud(q * 3.2 + vec2(t * .16, -t * .1)), far = on.y;
  shine_ = 1.;
  vec3 c = mix(vec3(1.5, 1.28, .86), vec3(1.35, .78, .26), smoothstep(.1, 1., far * .8 + smoke * .45));
  return c * (1.05 + .5 * music.x + .25 * beat) / exposure();
}`,j=`
void born(inout vec4 p, inout vec4 v){ p.xyz = home.xyz; v.xyz = vec3(0.); p.w = seed.w; }
void live(inout vec4 p, inout vec4 v){
  float before = p.w;
  p.w = fract(p.w + dt * (.1 + .12 * seed.x) * (.4 + playing));
  if (p.w < before) { p.xyz = home.xyz; v.xyz = vec3(0.); }
  vec2 away = (home.xy - vec2(kin.x, kin.y)) * .22;
  v.xy += (away + airAt(p.xyz) * 1.4 + vec2(-10., 6.) * unit - v.xy) * (1. - exp(-dt * 1.8));
  v.z += (60. * unit - v.z) * (1. - exp(-dt * 1.2));
  handle(p, v, .8, 40. * unit);
}`,M=`
void spark(out float radius, out float stretch, out vec3 color){
  float on_ = smoothstep(1.2, 2., age) * (1. - smoothstep(0., .3, leave));
  float life = smoothstep(0., .12, p.w) * smoothstep(1., .55, p.w);
  float flash = pow(.5 + .5 * sin(t * (2. + 5. * seed.y) + seed.z * 40.), 6.);
  radius = (.4 + .8 * seed.y * seed.y) * unit;
  stretch = 0.;
  color = vec3(1., .72, .3) * life * on_ * (.5 + 3.2 * flash) * (.6 + music.z);
}`,t={grain:2,key:{from:[.55,-.45,.72],color:[1.05,.88,.62]},swarms(e){let{x:t,y:n,r}=C(e),i=x.flatMap((e,i)=>Array.from({length:S},(e,a)=>({x:t,y:n,s:r,kind:i+a/16}))),a=[[-.7,.29,-.54,-.28],[-.52,-.28,-.36,.29],[-.22,-.28,-.22,.29],[-.12,0,.07,.29],[-.12,-.29,.04,-.14],[.24,-.29,.24,.29],[.4,.29,.555,-.28],[.575,-.28,.735,.29]],o=Array.from({length:420},(e,i)=>{let[o,s,c,l]=a[i%a.length],u=i*.618%1*.96+.02;return{x:t+(o+(c-o)*u)*r*.96,y:n+(s+(l-s)*u)*r,angle:t,order:n}});return[{as:`solid`,seats:[{x:t,y:n,s:r}],mesh:w(96),live:ee,form:k,finish:A},{as:`solid`,seats:i,mesh:w(160),live:E,form:D,finish:O},{as:`light`,seats:o,live:j,form:M}]},spill:`
vec4 spill(vec2 at){
  vec2 heart = size.x > size.y ? size * vec2(.25, .09) : size * vec2(.5, .245);
  vec2 way = (heart - at) * .075;
  vec3 sum = vec3(0.); vec2 q = at + way * soft(at * .7).r;
  float k = 1.;
  for (int i = 0; i < 9; i++) { vec4 s = printed(q, 1.); sum += max(s.rgb - .55, 0.) * k; k *= .86; q += way; }
  return vec4(sum * vec3(1., .74, .4) * (.1 + .07 * music.x), 0.);
}`},te={V:[70,`M2 0 C8 38 20 76 36 101`,`M70 0 C64 38 52 76 34 101`],A:[70,`M36 -2 C20 24 8 62 2 101`,`M34 -2 C50 24 62 62 70 101`,`M10 64 C26 73 46 73 61 64`],R:[62,`M6 101 C1 68 1 32 6 -1`,`M4 2 C38 -8 62 4 60 28 C58 50 34 56 5 53`,`M24 53 C38 66 52 84 64 101`],I:[10,`M7 -1 C2 32 2 68 7 101`],T:[68,`M-1 7 C22 -2 46 -2 69 7`,`M34 2 C29 34 29 68 34 101`],O:[80,`M40 0 C94 0 94 100 40 100 C-14 100 -14 0 40 0`],N:[66,`M4 101 C-1 68 -1 32 4 -1`,`M4 0 C22 30 44 70 62 100`,`M62 101 C67 68 67 32 62 -1`],1:[30,`M0 26 C12 19 22 10 28 -1`,`M28 -1 C23 32 23 68 28 101`]};function P({wide:e}){return e?[{text:`VARIATION 1`,x:.06,y:.362,width:.88,arch:.032,from:0}]:[{text:`VARIATION`,x:.06,y:.178,width:.88,arch:.022,from:0},{text:`1`,x:.445,y:.345,width:.105,arch:0,from:9}]}function R(e){let t=[],n=[];for(let{text:r,x:i,y:a,width:o,arch:s,from:c}of P(e)){let u=[...r].reduce((e,t)=>e+(t===` `?26:te[t][0]+22),0)-22,d=o*e.w/u,f=0,p=c;for(let o of r){if(o===` `){f+=26;continue}let[r,...c]=te[o],m=(t,n)=>{let o=(f+t)/u,c=(o-.5)*s*1.5,l=s*e.h*(1-(o*2-1)**2),p=t-r/2,m=n-50;return{x:i*e.w+(f+r/2+p*Math.cos(c)-m*Math.sin(c))*d,y:a*e.h-l+(m*Math.cos(c)+p*Math.sin(c)-50)*d,angle:0}},h=m(r/2,50);n.push({...h,k:d,wide:r,letter:p});let _=c.map(e=>l(g(e,1).map(e=>m(e.x,e.y)),0,p)),v=_.reduce((e,t)=>e+t.length,0),y=0;for(let e of _)t.push({stroke:e,letter:p,from:y/v,to:(y+=e.length)/v,middle:h.x});f+=r+22,p++}}return{written:t,hearts:n}}var ne=new Float32Array([[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].flatMap(([e,t])=>[e,t,0,0,0,1])),n=`
/* Walking in would push the word up through the top row, so it steps back nearly as fast. */
float retreat(){ return 1.5 * size.y * (1. - layer / max(.12, layer - view.z * .56)); }
float sway(float n){ return .3 * sin(t * (.42 + .05 * mod(n * 3., 4.)) + n * 1.7) + .1 * music.x * sin(t * 1.9 + n); }
/* How much of a letter its planet has drawn. */
float drawn(float n){
  float h = clamp((age - .12 - n * .055) / .95, 0., 1.);
  return h * h * (3. - 2. * h) * 1.04;
}
float gone(float n){ return smoothstep(0., .6, leave * 1.5 - n * .05); }
/* The orbit of the planet that belongs to letter n, about its middle: x, y and depth. */
vec3 orbit(float n, float tall, float broad){
  float a = -t * (.55 + .09 * mod(n * 5., 4.)) * (1. + .25 * step(.5, mod(n, 2.))) + n * 2.3;
  vec3 q = vec3(cos(a) * (broad * .5 + tall * .24), sin(a) * tall * .3, sin(a) * tall * .8);
  q.xy = spin(-.35 - .25 * sin(n * 4.)) * q.xy;
  return q;
}`,re=`${n}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xy, 0., 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  float n = kin.w, a = sway(n), off = home.x - home.z;
  vec3 to = vec3(home.z + off * cos(a), home.y, off * sin(a) + retreat());
  /* A wave runs round the grains, as a moon that passes close would raise it. */
  float wave = sin(kin.z * 14. - t * 2.2 + n) * (.4 + 2.2 * music.y) * unit;
  to.xy += vec2(-sin(kin.x), cos(kin.x)) * wave * .55;
  to.z += wave * 3.;
  /* Leaving, the ring loses its planet and spreads along its orbit. */
  float g = gone(n);
  v.xy += g * (vec2(cos(kin.x), sin(kin.x)) * (seed.x - .2) * 900. + (seed.yz - .5) * 500.) * unit * dt;
  spring(p, v, to, mix(78., 0., g), mix(11., .6, g));
  handle(p, v, 1.5 * (1. - g), 30. * unit);
}`,ie=`${n}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float m = kin.w, turn = sway(m), h = drawn(m), g = gone(m);
  float here = step(kin.z, h) * (1. - smoothstep(.75, 1., g));
  float along_ = a.x, across = a.y;
  vec2 dir = vec2(cos(kin.x), sin(kin.x));
  float rock = .5 * sin(kin.z * 5. + t * .6 + m);
  vec3 q = vec3(dir * along_ * home.w * .2 + vec2(-dir.y, dir.x) * across * home.w * cos(rock), across * home.w * sin(rock));
  q *= here * mix(1., .35, g);
  mat3 y = turnY(-turn);
  a = y * q;
  n = y * vec3(-dir.y * -sin(rock), dir.x * -sin(rock), cos(rock));
  tint = vec3(kin.z, h, kin.y);
  glow = 0.;
}`,ae=`${n}
uniform vec4 hearts[10];
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float m = who.w, r = on.y, s = tint.x;
  int i = int(m + .5);
  vec4 heart = hearts[i];
  float fray = smoothstep(.05, 0., min(s, 1. - s)) * (i == 7 ? 0. : 1.);
  float grit = soft(vec2(s * heart.w * 5. + m * 31., r * 14.)).r;
  /* Seven fine trails lie side by side, as if one planet had passed here seven times. The hall
     shows between them, and towards the ends of a stroke they thin out one after another. */
  float x = (r + 1.) * 3.5, i_ = min(floor(x), 6.), across = abs(fract(x) - .5) * 2.;
  float order = fract(i_ * .618 + m * .37), middle = 1. - abs(i_ - 3.) / 3.;
  float broad = mix(.42, .86, middle) * (1. - fray * (.35 + order));
  if (across > broad || (i_ > 5.5 && fract(s * 23. + m * .3) > .72)) discard;
  float round_ = sqrt(max(1. - sq(across / broad), 0.));
  vec3 gold = vec3(1., .67, .24), pearl = vec3(1., .95, .84), rose = vec3(.98, .4, .3);
  vec3 c = mix(gold, pearl, smoothstep(.2, .8, middle));
  c = mix(c, rose, i_ < .5 ? .85 : i_ > 4.5 && i_ < 5.5 ? .45 : 0.);
  float side = i_ < 2. ? music.z : i_ < 5. ? music.y : music.x;
  float lit = abs(dot(n, key.xyz));
  vec3 col = c * (keyColor.rgb * (.36 + .4 * lit) * (.45 + .75 * round_) + haze(at, 4.) * .2);
  col += c * (.14 + .5 * side) * round_ * (.7 + .3 * grit);
  /* The planet's shadow slides over its own rings. */
  vec3 ball = orbit(m, heart.z, heart.w);
  vec2 d = at - project(vec3(heart.xy, retreat())).xy - ball.xy - vec2(5., 7.) * unit;
  float dark = smoothstep(1.25, .6, length(d) / (heart.z * .125)) * step(-ball.z, heart.z * .25);
  col *= mix(vec3(1.), vec3(.24, .2, .46), dark * .85);
  /* The trail: a streak of light that keeps running where the planet once drew. */
  float run = fract(t * (.16 + .02 * mod(m, 3.)) - s + m * .37 + order * .22);
  col += vec3(1., .86, .5) * exp(-run * 7.) * (.7 + 1.1 * side) * round_;
  col += vec3(1.6, 1.3, .8) * smoothstep(.09, 0., tint.y - s) * step(tint.y, 1.02);
  return col / max(1., exposure() * .85);
}`,oe=`${n}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xy, 0., 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  float n = floor(kin.w), g = gone(n);
  vec3 to = vec3(home.xy, retreat()) + orbit(n, home.z, home.w);
  to.y -= g * g * 260. * unit;
  spring(p, v, to, 90., 12.);
  handle(p, v, 1.8, 34. * unit);
}`,se=`${n}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float m = floor(kin.w), R = home.z * kin.y;
  R *= smoothstep(0., .35, age - .05 - m * .055) * (1. - smoothstep(.6, 1., gone(m))) * (1. + .07 * music.x);
  mat3 tip = turnZ(.35 + .3 * sin(m * 3.)) * turnX(.35);
  if (fract(kin.w) > .3) tip = turnZ(-.32 + .25 * sin(m * 2.)) * turnX(1.22 + .1 * sin(t * .5 + m));
  a = tip * (a * R); n = tip * n;
  tint = vec3(m, 0., 0.); glow = 0.;
}`,ce=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float m = tint.x;
  vec3 p_ = normalize(on);
  float turn = atan(p_.z, p_.x) / TAU + t * (.05 + .02 * mod(m, 3.));
  float flow_ = cloud(vec2(turn * 14., p_.y * 5. + m * 9.)) - .5;
  float belt = cloud(vec2(p_.y * 6. + flow_ * 1.1, m * 17.));
  float k = mod(m, 5.);
  vec3 a = k < .5 ? vec3(.8, .13, .1) : k < 1.5 ? vec3(.05, .42, .5) : k < 2.5 ? vec3(.92, .52, .12) : k < 3.5 ? vec3(.3, .1, .42) : vec3(.86, .3, .16);
  vec3 b = k < .5 ? vec3(1., .62, .4) : k < 1.5 ? vec3(.72, .95, .88) : k < 2.5 ? vec3(1., .9, .66) : k < 3.5 ? vec3(.93, .6, .72) : vec3(1., .8, .52);
  vec3 c = mix(a, b, smoothstep(.36, .64, belt));
  vec2 eye = vec2(fract(turn + m * .3) - .5, p_.y - .25);
  c = mix(c, b * 1.15, smoothstep(.13, .06, length(eye * vec2(2.4, 1.))));
  float lit = max(dot(n, key.xyz), 0.), rim = pow(1. - abs(n.z), 3.);
  vec3 col = c * (keyColor.rgb * (.1 + 1.15 * smoothstep(-.1, 1., lit)) + haze(at, 4.) * .32);
  col += vec3(1., .96, .85) * pow(max(dot(n, normalize(key.xyz + vec3(0., 0., 1.))), 0.), 50.) * .8;
  col += b * rim * (.35 + lit) * .7;
  return col / max(1., exposure() * .85);
}`,le=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float r = (length(on.xy) - 1.35) / .75;
  if (abs(r - .55) < .07) discard;
  float lane = soft(vec2(r * 9. + tint.x * 11., 2.)).r;
  vec3 c = mix(vec3(.75, .42, .2), vec3(1., .92, .74), lane);
  return c * (keyColor.rgb * (.45 + .5 * abs(dot(n, key.xyz))) + haze(at, 4.) * .3) / max(1., exposure() * .85);
}`,ue=`${n}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xy, 0., 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  float a = t * (.25 + .5 * seed.x) * (seed.y < .5 ? -1. : 1.) + seed.z * TAU, far = .55 + .3 * seed.w;
  vec3 to = vec3(home.xy + spin(-.4) * (vec2(cos(a) * (home.w * .55 + home.z * .3), sin(a) * home.z * .55) * far * 1.4), retreat());
  spring(p, v, to, 60., 9.);
  handle(p, v, 1.6, 34. * unit);
}`,L=`${n}
void spark(out float radius, out float stretch, out vec3 color){
  float g = gone(kin.w);
  radius = (.45 + .8 * seed.x * seed.x) * unit; stretch = 0.;
  float flash = pow(.5 + .5 * sin(t * (1. + 4. * seed.y) + seed.z * 30.), 4.);
  color = vec3(1., .74, .34) * (.3 + 2.2 * flash) * smoothstep(.5, 1.4, age) * (1. - g);
}`,r={grain:2,key:{from:[-.5,-.62,.6],color:[1.08,.98,.8]},swarms(e){let{written:t,hearts:n}=R(e),r=t.flatMap(({stroke:e,letter:t,from:r,to:i,middle:a})=>{let o=n[t].k;return p([e],Math.ceil(e.length/(o*2.4)),e=>{e.z=a,e.s=o*9.4,e.own=r+(i-r)*e.own,e.order=t/10,e.kind=t})}),i=n.map(({x:e,y:t,k:n,wide:r,letter:i})=>({x:e,y:t,z:n*100,s:n*r,order:[.085,.05,.095,.055,.07,.05,.06,.1,.055,.09][i],kind:i})),a=i.filter((e,t)=>t===2||t===7).map(e=>({...e,kind:(e.kind??0)+.5})),o=Array.from({length:260},(e,t)=>i[t%i.length]);return[{as:`solid`,seats:r,mesh:ne,live:re,form:ie,finish:ae},{as:`solid`,seats:i,mesh:function(e,t){let n=[],r=(r,i)=>{let a=r/e*Math.PI*2,o=i/t*Math.PI,s=[Math.sin(o)*Math.cos(a),-Math.cos(o),Math.sin(o)*Math.sin(a)];n.push(...s,...s)};for(let n=0;n<t;n++)for(let t=0;t<e;t++)for(let[e,i]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])r(t+e,n+i);return new Float32Array(n)}(18,12),live:oe,form:se,finish:ce},{as:`solid`,seats:a,mesh:function(e){let t=[];for(let n=0;n<e;n++)for(let[r,i]of[[n,1.35],[n,2.1],[n+1,2.1],[n,1.35],[n+1,2.1],[n+1,1.35]]){let n=r/e*Math.PI*2;t.push(Math.cos(n)*i,Math.sin(n)*i,0,0,0,1)}return new Float32Array(t)}(40),live:oe,form:se,finish:le},{as:`light`,seats:o,live:ue,form:L}]},tune({stage:e}){return{hearts:(z?.stage!==e&&(z={stage:e,hearts:Float32Array.from(R(e).hearts.flatMap(({x:e,y:t,k:n,wide:r})=>[e,t,n*100,n*r]))}),z.hearts)}},spill:`vec4 spill(vec2 at){
    float shade = printed(at - vec2(7., 10.) * unit, 1.5).a, near = printed(at, .5).a;
    float a = clamp(shade * .5 + near * .3, 0., .62);
    return vec4(vec3(.012, .035, .13) * a, a);
  }`},z=null,B=(e,t,n)=>{let r=!1;return e.forEach(([i,a],o)=>{let[s,c]=e[(o+1)%e.length];a>n!=c>n&&t<i+(n-a)/(c-a)*(s-i)&&(r=!r)}),r},V=(e,t,n,r,i,a)=>((e-n)/i)**2+((t-r)/a)**2<1,H=[[31,0],[57,0],[88,100],[64,100],[58,80],[30,80],[24,100],[0,100]],U=[[36,61],[52,61],[44,31]],de=[[0,0],[24,0],[44,68],[64,0],[88,0],[57,100],[31,100]],et=[[24,52],[48,52],[77,100],[51,100]],tt=[[0,0],[22,0],[58,62],[58,0],[80,0],[80,100],[58,100],[22,38],[22,100],[0,100]],nt={V:[88,(e,t)=>B(de,e,t)],A:[88,(e,t)=>B(H,e,t)&&!B(U,e,t)],R:[77,(e,t)=>e<22||B(et,e,t)||t<62&&(e<42||V(e,t,42,31,31,31))&&!(t>18&&t<44&&(e<40||V(e,t,40,31,13,13)))],I:[22,()=>!0],T:[76,(e,t)=>t<20||e>27&&e<49],O:[92,(e,t)=>V(e,t,46,50,46,52)&&!V(e,t,46,50,22,31)],N:[80,(e,t)=>B(tt,e,t)],3:[70,(e,t)=>(V(e,t,33,28,33,29)||V(e,t,33,70,37,31))&&!V(e,t,31,28,13,11)&&!V(e,t,31,71,15,13)&&!(e<31&&(t>21&&t<39||t>58&&t<78))&&!(e<17&&t>36&&t<62)]},rt=({w:e,h:t,wide:n})=>n?{x:e*.072,long:e*.42,tall:t*.21,far:.5,voices:[{near:t*.25,end:t*.235},{near:t*.41,end:t*.335}]}:{x:e*.045,long:e*.92,tall:t*.125,far:.62,voices:[{near:t*.142,end:t*.132},{near:t*.268,end:t*.225}]};function it(e,t){let{x:n,long:r,tall:i,far:a,voices:o}=rt(e),{near:s,end:c}=o[t],l=`VARIATION 3`,u=[...l].reduce((e,t)=>e+(t===` `?24:nt[t][0]+13),-13),d=1/a-1,f=e=>{let t=1/(1+d*e);return{x:n+r*e*t/a,scale:t}},p=[],m=0;for(let e of l){if(e===` `){m+=24;continue}let[n,r]=nt[e],o=Math.max(3,Math.round(n/7.4)),l=e=>{let t=[],n=-1;for(let i=.25;i<=100.5;i+=.5){let a=i<100&&r(e,i);a&&n<0&&(n=i-.25),!a&&n>=0&&(t.push([n,i-.25]),n=-1)}return t.filter(([e,t])=>t-e>2)};for(let e=0;e<o;e++){let r=e/o*n,d=(e+1)/o*n,h=l((r+d)/2),g=[l(r+.3),l(d-.3)],_=(m+(r+d)/2)/u,[v,y,b]=[f((m+r)/u),f((m+d)/u),f(_)],x=s+(c-s)*((1-b.scale)/(1-a)),S=i/100*b.scale;h.forEach(([e,n],r)=>{let i=g.every(e=>e.length===h.length),a=e=>i?Math.max(-26,Math.min(26,(g[1][r][e]-g[0][r][e])/2)):0;p.push({x:b.x,y:x+((e+n)/2-50)*S,z:(n-e)/2*S,s:(y.x-v.x)/2*.86,angle:a(0)*S,own:a(1)*S,order:_,kind:t})})}m+=n+13}return p}var W=`
uniform vec4 song[48]; uniform float since;
vec4 heard(float ago){
  float x = clamp((ago + since) / ${.1.toFixed(2)}, 0., 47.);
  int i = int(x); return mix(song[i], song[min(i + 1, 47)], fract(x));
}
/* The phrase as this key plays it, now or a bar ago. */
float played(){
  vec4 h = heard(kin.y * ${.9.toFixed(2)} + kin.w * ${3.6.toFixed(1)});
  float part = .5 + .5 * sin(kin.y * 31.);
  return mix(h.x * 1.15, h.y, part) * .75 + h.z * .35 * (.5 + .5 * sin(kin.y * 97.)) - .3;
}
/* Walking in would push the word up through the top row, so it steps back nearly as fast. */
float retreat(){ return 1.5 * size.y * (1. - layer / max(.12, layer - view.z * .56)); }
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xy, 0., 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  float size_ = mix(1., .5, kin.y);
  float due = age - .1 - kin.y * .75 - kin.w * ${3.6.toFixed(1)};
  float gone = smoothstep(0., .1, leave * 1.5 - kin.y * .5 - kin.w * .25);
  if (due < 0.) { p.xyz = vec3(home.xy - vec2(0., (230. + 40. * seed.x) * unit), retreat()); v.xyz = vec3(0.); return; }
  float play_ = played();
  vec3 to = vec3(home.x, home.y - play_ * 21. * size_ * unit, max(play_, 0.) * 16. * size_ * unit + retreat());
  spring(p, v, to, mix(150., 0., gone), mix(13., .3, gone));
  v.y += gone * (700. + 300. * seed.x) * unit * dt;
  handle(p, v, 1.9 * (1. - gone), 30. * unit);
  p.w += (abs(v.y) / (90. * unit) - p.w) * (1. - exp(-9. * dt));
}`,G=`
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float size_ = mix(1., .5, kin.y);
  float deep = (kin.w > .5 ? 6. : 8.) * size_ * unit;
  float lean = a.y < 0. ? kin.x : kin.z;
  vec3 q = vec3(a.x * home.w, a.y * home.z + lean * a.x, (1. - kin.y) * 40. - kin.w * 60. + a.z * deep * .5);
  /* The row stands along the wall: its thickness runs off to the side, into the stone. */
  q.x -= (1. - a.z) * .5 * deep;
  if (abs(n.z) > .5) n = normalize(vec3(.42, 0., .9));
  else if (abs(n.x) > .5) n = vec3(sign(n.x) * .92, 0., .38);
  else n = normalize(vec3(-lean / max(home.w, .1) * sign(n.y), n.y, .25));
  a = q;
  tint = vec3(kin.y, home.z, 0.); glow = p.w;
}`,at=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float lit = max(dot(n, key.xyz), 0.);
  float down = on.y * .5 + .5;
  vec3 c = mix(vec3(1., .66, .2), vec3(.9, .46, .09), down);
  vec3 col = c * (keyColor.rgb * (.35 + .8 * lit) + haze(at, 4.) * .28);
  if (n.z < .8) {
    col = mix(vec3(.008, .03, .15), vec3(.03, .12, .42), lit) * (.7 + .5 * keyColor.rgb);
    if (n.y < -.5) col = vec3(1., .86, .56);
  } else {
    /* Lacquer: a hard window reflected near the head of every key, and a rubbed edge. */
    float px_ = tint.y * (1. - abs(on.y));
    col += vec3(1., .9, .66) * smoothstep(1.7 * unit, .5 * unit, px_) * (on.y < 0. ? .85 : -.12);
    col += vec3(1., .86, .55) * smoothstep(-.62, -.9, on.x) * .35;
    float sheen = fract(tint.x * 2.2 - t * .16 + on.y * .05);
    col += vec3(1., .93, .74) * exp(-sq((sheen - .5) * 13.)) * .55;
    col += vec3(1., .72, .25) * min(glow, 1.6) * .42;
  }
  return max(col, 0.) / max(1., exposure() * .85);
}`,ot=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float front_ = step(.8, n.z);
  vec2 edge = vec2(1. - abs(on.x), tint.y * (1. - abs(on.y)));
  /* Thick cast glass: every key is a lens that turns the hall over sideways. */
  vec2 bend_ = vec2(on.x * 13. + 5., on.y * 5.) * unit;
  vec3 c = vec3(scenery(at - bend_).r, scenery(at - bend_ * 1.12).g, scenery(at - bend_ * 1.26).b);
  c = mix(c, haze(at - bend_ * 2., 2.), .3);
  c = c * vec3(.5, .8, 1.04) + vec3(.0, .035, .1);
  float rim = smoothstep(.34, .0, edge.x) * front_;
  c = mix(c, vec3(.02, .13, .42), rim * .58 * step(0., on.x));
  c += vec3(.85, .96, 1.) * smoothstep(.3, .05, edge.x) * step(on.x, 0.) * front_ * .8;
  c += vec3(1.) * smoothstep(1.6 * unit, .5 * unit, edge.y) * (on.y < 0. ? 1. : .4) * front_;
  if (front_ < .5) c = mix(vec3(.03, .16, .5), vec3(.8, .95, 1.), step(n.y, -.5) + .25 * max(dot(n, key.xyz), 0.));
  /* It keeps a little of the gold it answers. */
  c += vec3(1., .62, .16) * (exp(-sq((on.y - .45 - .3 * sin(t * .7 + tint.x * 9.)) * 3.2)) * .16 + min(glow, 1.6) * .34) * front_;
  return max(c, 0.) / max(1., exposure() * .7);
}`,st={song:new Float32Array(192),since:0,age:-1},ct={grain:2,key:{from:[.5,-.6,.62],color:[1.06,1,.9]},leaveSeconds:1.2,swarms:e=>[{as:`solid`,seats:it(e,1),mesh:b(),live:W,form:G,finish:ot},{as:`solid`,seats:it(e,0),mesh:b(),live:W,form:G,finish:at}],tune:function({f:e,age:t}){let{song:n}=st;for((t<st.age||st.age<0)&&n.fill(.3),st.age=t,st.since+=e.dt;st.since>=.1;)st.since-=.1,n.copyWithin(4,0,188);return n.set([e.bass,e.mid,e.treble,e.level],0),{song:n,since:st.since}},spill:`vec4 spill(vec2 at){
    float a = clamp(printed(at - vec2(-5., 8.) * unit, 1.5).a * .42 + printed(at, .5).a * .2, 0., .5);
    return vec4(vec3(.01, .05, .22) * a, a);
  }`},K=(e,t)=>Array.from({length:t-e},(t,n)=>[e+n,e+n+1]),lt={V:{wide:74,stars:[[0,2],[16,47],[37,100],[56,53],[75,-3]],links:K(0,4)},A:{wide:74,stars:[[0,101],[14,63],[38,-2],[58,56],[74,99]],links:[...K(0,4),[1,3]]},R:{wide:62,stars:[[2,101],[0,54],[3,0],[44,3],[59,26],[42,50],[64,100]],links:[...K(0,6),[5,1]]},I:{wide:8,stars:[[5,-2],[2,58],[6,101]],links:K(0,2)},T:{wide:74,stars:[[0,5],[38,-1],[75,4],[36,62],[39,101]],links:[[0,1],[1,2],[1,3],[3,4]]},O:{wide:78,stars:[[36,-2],[71,18],[79,58],[54,98],[17,95],[-1,55],[9,14]],links:[...K(0,6),[6,0]]},N:{wide:68,stars:[[0,101],[3,48],[0,-1],[36,54],[68,101],[66,44],[69,-2]],links:K(0,6)},2:{wide:66,stars:[[1,24],[14,5],[38,-2],[60,12],[63,34],[46,57],[20,79],[0,98],[34,101],[70,96]],links:K(0,9)}},ut=({wide:e})=>e?[{text:`VARIATION`,x:.042,y:.268,width:.43,tilt:-.05,girth:7,big:0},{text:`2`,x:.165,y:.525,width:.094,tilt:0,girth:11.5,big:1}]:[{text:`VARIATION`,x:.06,y:.152,width:.88,tilt:-.03,girth:7.4,big:0},{text:`2`,x:.07,y:.325,width:.2,tilt:0,girth:12,big:1}],dt=`
vec2 bend(vec2 at){
  vec2 d = at - mouse.xy + view.xy / layer; float r2 = dot(d, d);
  float near = exp(-r2 / sq(31. * unit)) * touch.x;
  vec2 o = d / sqrt(r2 + 1.) * near * (11. + 9. * min(1., touch.z)) * unit;
  o += vec2(-d.y, d.x) * .55 * exp(-r2 / sq(38. * unit)) * touch.y;
  o += vec2(sin(at.y * .021 + t * .7), cos(at.x * .017 + t * .6)) * 1.5 * unit;
  o.y += sin(at.x * .013 - t * 1.4) * 2.4 * music.x * unit;
  return o;
}
/* One figure after another is found and joined, star by star. */
float found(float order, float own){ return smoothstep(0., .2, age - .15 - order * .75 - own * .38); }
float lost(float order){ return smoothstep(0., .5, leave * 1.45 - (1. - order) * .5); }`,en=`
float retreat(){ return 1.5 * size.y * (1. - layer / max(.12, layer - view.z * .56)); }`,tn=`${en}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){ p.xyz = vec3(home.xy, home.z + retreat()); v = vec4(0.); }`,nn=`${dt}${en}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){ p.xyz = vec3(home.xy + bend(home.xy), retreat()); v = vec4(0.); }`,rn=`${dt}
void drop(out vec2 radii, out float angle, out float weight, out float extra){
  float g = lost(kin.y), wet = found(kin.y, kin.z);
  /* A brush loaded with ink: never the same width twice. */
  float r = home.w * (.86 + .3 * soft(home.xy * .06 / unit).r + .1 * music.x);
  radii = vec2(r) * mix(.2, 1., wet) * (1. - g);
  angle = 0.; weight = wet > .02 && g < .98 ? 1. : 0.; extra = r;
}`,q=`${dt}
vec4 ink(vec2 at){
  vec2 q0 = at - bend(at);
  float torn = (cloud(at * .11 / unit) - .5) * 4.6 + (soft(at * .5 / unit).r - .5) * 1.8;
  float b = body(at).r;
  b += torn * .5 * unit * step(.001, b);
  float edge = smoothstep(.9 * unit, 1.5 * unit, b);
  if (edge <= .001) return vec4(0.);
  float wash = cloud(at * .035 / unit + 3.), deep = smoothstep(1., 7., b / unit);
  vec3 c = mix(vec3(.018, .06, .23), vec3(.05, .018, .15), smoothstep(.35, .65, wash));
  c = mix(c, vec3(.012, .16, .27), smoothstep(.55, .8, cloud(at * .05 / unit + 40.)) * .7);
  /* Pigment gathers where a wash dries: the rim is the darkest line of all. */
  c *= mix(.35, 1., smoothstep(1.2 * unit, 3.2 * unit, b));
  /* The engraver's net of hours and degrees, in thin gold. */
  vec2 net = vec2(length(q0 - size * vec2(.3, -.9)), atan(q0.x - size.x * .3, q0.y + size.y * .9) * size.y * 1.25);
  vec2 cell = abs(fract(net / (9. * unit)) - .5) * 9. * unit;
  float line_ = smoothstep(.42, .12, .5 * 9. * unit - max(cell.x, cell.y));
  c += vec3(.62, .4, .14) * line_ * .2 * deep;
  vec2 f = q0 / (2.6 * unit), i = floor(f); vec4 s = soft(i * 7.31 + 11.);
  float dot_ = smoothstep(.32, .05, length(fract(f) - .25 - s.xy * .5)) * step(.72, s.b);
  c += vec3(.85, .92, 1.) * dot_ * (.25 + .75 * pow(.5 + .5 * sin(t * (1. + 3. * s.r) + s.g * 60.), 3.)) * (.5 + music.z) * deep;
  return vec4(c, 1.) * edge * .965;
}`,J=`${dt}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  vec2 dir = vec2(cos(kin.x), sin(kin.x));
  float go = found(kin.y, kin.z), g = lost(kin.y);
  float s = mix(-1., a.x, go) * (1. - g);
  vec2 end = home.xy + dir * s * home.w;
  float thick = (kin.w > .5 ? 1.05 : .72) * unit * step(.01, go) * step(g, .98);
  /* It hums like a string when its letter is played. */
  float hum = sin(t * 26. + kin.y * 40.) * (1. - s * s) * (.3 + 1.8 * music.y * music.y) * unit * .5;
  vec2 q = end + bend(end) + vec2(-dir.y, dir.x) * (a.y * thick + hum);
  a = vec3(q - p.xy, 3. + a.z * thick);
  n = normalize(vec3(-dir.y * n.y, dir.x * n.y, n.z));
  tint = vec3(s, kin.y, go);
  glow = 0.;
}`,an=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float run = fract(t * .23 - tint.y * .8 - tint.x * .04);
  vec3 c = vec3(1., .72, .3) * (.62 + .5 * max(dot(n, key.xyz), 0.));
  c += vec3(1., .86, .55) * (exp(-run * 16.) * 1.6 + smoothstep(.98, .3, tint.z) * 1.4);
  return c / max(1., exposure() * .8);
}`,Y=(()=>{let e=[],t=e=>{let t=e/16*Math.PI*2,n=e%4==0?1.55:e%2==0?.86:.36;return[Math.sin(t)*n,-Math.cos(t)*n,0]};for(let n=0;n<16;n++){let r=n%2?[-.55,-.35,.76]:[.5,.42,.76];for(let i of[[0,0,.5],t(n),t(n+1)])e.push(...i,...r)}return new Float32Array(e)})(),on=`${dt}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float go = found(kin.y, kin.z - .06), g = lost(kin.y);
  float pop = go * (1. + 1.1 * (1. - go));
  float twinkle = .5 + .5 * sin(t * (1.2 + 2.2 * seed.x) + seed.y * 40.);
  float r = home.w * pop * (1. - g) * (.88 + .16 * twinkle + .26 * music.z + .16 * beat * step(.6, seed.z));
  a = turnZ((seed.z - .5) * .5 + sin(t * .5 + seed.w * 9.) * .12) * a * r;
  a.xy += bend(home.xy); a.z += 6.;
  tint = vec3(twinkle, seed.w, 0.); glow = 1.;
}`,sn=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float heart = smoothstep(.6, .0, length(on.xy));
  float lit = smoothstep(-.4, .8, dot(n, key.xyz));
  vec3 cool = tint.y < .3 ? vec3(1., .66, .7) : tint.y < .6 ? vec3(1., .84, .5) : vec3(.86, .96, 1.);
  return (cool * (.55 + .75 * lit) + vec3(1., .97, .9) * heart * (.7 + .5 * tint.x)) / max(1., exposure() * .72);
}`,cn={grain:2,key:{from:[-.52,-.55,.65],color:[1,.96,.86]},swarms(e){let{stars:t,threads:n,night:r}=function(e){let{w:t,h:n}=e,r=e.wide?n/405:t/420,i=F(1742),a=[],o=[],s=[],c=0;for(let{text:u,x:d,y:f,width:m,tilt:h,girth:g,big:_}of ut(e)){let e=[...u].reduce((e,t)=>e+lt[t].wide+21,-21),v=m*t/e,y=0;for(let e of u){let{wide:u,stars:m,links:b}=lt[e],x=c++/10,S=m.map(([e,i])=>({x:d*t+(y+e)*v,y:f*n+(i-100)*v+(y+e)*v*h+(_?0:Math.sin(y*.021)*5*r),angle:0}));S.forEach((e,t)=>a.push({...e,order:x,own:t/S.length,s:(_?5.6:3.1)*r*(.72+.62*i()),kind:_})),b.forEach(([e,t],n)=>{let[i,a]=[S[e],S[t]];o.push({x:(i.x+a.x)/2,y:(i.y+a.y)/2,s:Math.hypot(a.x-i.x,a.y-i.y)/2,angle:Math.atan2(a.y-i.y,a.x-i.x),order:x,own:n/b.length,kind:_});let c=l([i,a]);s.push(...p([c],Math.ceil(c.length/(2.1*r)),e=>{e.s=g*r*(.88+.14*(2*e.own-1)**2),e.order=x,e.own=(n+e.own)/b.length,e.kind=_}))}),y+=u+21}}return{stars:a,threads:o,night:s,unit:r}}(e);return[{as:`fluid`,blend:`max`,seats:r,live:nn,form:rn,ink:q},{as:`solid`,seats:n,mesh:b(),live:tn,form:J,finish:an},{as:`solid`,seats:t,mesh:Y,live:tn,form:on,finish:sn}]}},ln=class{w;h;canvas=document.createElement(`canvas`);lamps=[];ambient=.3;sky={x:.52,y:-.72,z:.46,power:.3};#e;#t;#n;#r;#i=null;#a=null;constructor(e,t){this.w=e,this.h=t,this.canvas.width=e,this.canvas.height=t,this.#e=this.canvas.getContext(`2d`),this.#t=new ImageData(e,t),this.#n=new Uint32Array(this.#t.data.buffer),this.#r=new Float32Array(e*t)}clear(){this.#n.fill(0),this.#r.fill(1e9)}keep(){this.#i??=new Uint32Array(this.#n.length),this.#a??=new Float32Array(this.#r.length),this.#i.set(this.#n),this.#a.set(this.#r)}restore(){return!this.#i||!this.#a?!1:(this.#n.set(this.#i),this.#r.set(this.#a),!0)}#o(e,t,n,r,i,a,o,s){let c=0;for(let s of this.lamps){let l=s.x-i,u=s.y-a,d=s.z-o,f=l*l+u*u+d*d,p=s.power/(1+f/(s.reach*s.reach));if(p<.02)continue;let m=Math.sqrt(f)||1,h=(t*l+n*u+r*d)/m;if(h>0){c+=h*p*e.matt;let i=d/m-1,a=Math.sqrt((l/m)**2+(u/m)**2+i*i)||1,o=Math.max(0,(t*l+n*u)/m/a+r*i/a);for(let t=0;t<e.tight;t++)o*=o;c+=o*p*e.gloss}if(d>0){let t=1+r;c+=t*t*p*e.rim*Math.max(0,.4+h)}}let{sky:l}=this,u=t*l.x+n*l.y+r*l.z,d=1+r,p=u>0?u*l.power*(e.matt*.7+d*d*(e.rim+e.gloss*.4)):0,m=c>p?e.warm:e.cold,h=m.length-1,g=(c*.7+p+this.ambient*(.85-n*.35))*h+f[(s/this.w&3)*4+(s%this.w&3)]|0;this.#n[s]=m[g>h?h:g]}capsule(e,t,n,r,i){let{w:a,h:o}=this,s=Math.max(t,r,.6),c=Math.max(0,Math.floor(Math.min(e[0],n[0])-s)),l=Math.min(a-1,Math.ceil(Math.max(e[0],n[0])+s)),u=Math.max(0,Math.floor(Math.min(e[1],n[1])-s)),d=Math.min(o-1,Math.ceil(Math.max(e[1],n[1])+s)),f=n[0]-e[0],p=n[1]-e[1],m=f*f+p*p||1e-6;for(let o=u;o<=d;o++)for(let s=c;s<=l;s++){let c=y(((s-e[0])*f+(o-e[1])*p)/m),l=Math.max(.62,t+(r-t)*c),u=s-e[0]-f*c,d=o-e[1]-p*c,h=(u*u+d*d)/(l*l);if(h>1)continue;let g=-Math.sqrt(1-h),_=e[2]+(n[2]-e[2])*c+g*l,v=o*a+s;_>=this.#r[v]||(this.#r[v]=_,this.#o(i,u/l,d/l,g,s,o,_,v))}}triangle(e,t,n,r,i,a,o){let{w:s,h:c}=this,l=(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);if(Math.abs(l)<.01)return;let u=Math.max(0,Math.floor(Math.min(e[0],t[0],n[0]))),d=Math.min(s-1,Math.ceil(Math.max(e[0],t[0],n[0]))),f=Math.max(0,Math.floor(Math.min(e[1],t[1],n[1]))),p=Math.min(c-1,Math.ceil(Math.max(e[1],t[1],n[1])));for(let c=f;c<=p;c++)for(let f=u;f<=d;f++){let u=((t[0]-f)*(n[1]-c)-(t[1]-c)*(n[0]-f))/l,d=((n[0]-f)*(e[1]-c)-(n[1]-c)*(e[0]-f))/l,p=1-u-d;if(u<-.02||d<-.02||p<-.02)continue;let m=e[2]*u+t[2]*d+n[2]*p,h=c*s+f;if(m>=this.#r[h])continue;this.#r[h]=m;let g=r[0]*u+i[0]*d+a[0]*p,_=r[1]*u+i[1]*d+a[1]*p,v=r[2]*u+i[2]*d+a[2]*p,y=(v>0?-1:1)/(Math.hypot(g,_,v)||1);g*=y,_*=y,v*=y,this.#o(o,g,_,v,f,c,m,h)}}cloth(e,t,n,r,i){let{cols:a,rows:o}=e,s=e.knots.map((e,i)=>[(e.x-t.x)*n.scale+n.x,(e.y-t.y)*n.scale+n.y,r(i%a,Math.floor(i/a))]),c=s.map((e,t)=>{let n=t%a,r=Math.floor(t/a),i=s[r*a+Math.max(0,n-1)],c=s[r*a+Math.min(a-1,n+1)],l=s[Math.max(0,r-1)*a+n],u=s[Math.min(o-1,r+1)*a+n],d=c[0]-i[0],f=c[1]-i[1],p=c[2]-i[2],m=u[0]-l[0],h=u[1]-l[1],g=u[2]-l[2],_=[f*g-p*h,p*m-d*g,d*h-f*m],v=(_[2]>0?-1:1)/(Math.hypot(_[0],_[1],_[2])||1);return[_[0]*v,_[1]*v,_[2]*v]});for(let e=0;e+1<o;e++)for(let t=0;t+1<a;t++){let n=e*a+t,[r,o,l,u]=[n,n+1,n+a,n+a+1];this.triangle(s[r],s[o],s[l],c[r],c[o],c[l],i),this.triangle(s[o],s[u],s[l],c[o],c[u],c[l],i)}}face(e,t,n,r,i,a=-1,o=1){let s=1e9,c=-1e9;for(let n of t){let t=e[n*2+1];t<s&&(s=t),t>c&&(c=t)}let l=i.length-1,u=.35/Math.max(1,c-s),d=Math.max(0,Math.floor(s)),p=Math.min(this.h-1,Math.floor(c));for(let m=d;m<=p;m++){let h=Math.min(c-.001,Math.max(s+.001,m+.5)),g=1e9,_=-1e9;for(let n=0;n<4;n++){let r=t[n]*2,i=t[n+1&3]*2,a=e[r+1],o=e[i+1];if(a<=h==o<=h)continue;let s=e[r]+(h-a)/(o-a)*(e[i]-e[r]);s<g&&(g=s),s>_&&(_=s)}let v=Math.max(0,Math.round(g)),b=Math.min(this.w-1,Math.max(Math.round(g),Math.round(_)-1)),x=b-v>3,S=b-v>5;for(let e=v;e<=b;e++){let t=m*this.w+e;if(n>=this.#r[t])continue;let s=f[(m&3)*4+(e&3)];if(o<1&&s>=o)continue;this.#r[t]=n;let c=x?m===d||e===v?1.35:m===p||e===b?.55:1:1,h=a<0?0:(e-v)/(b-v+1)-a+(m-d)*u,g=S&&a>=0?.62+.72/(1+h*h*22):1,_=y(r*c*g)*l;this.#n[t]=i[Math.min(l,_+s|0)]}}}occlude(e,t={x0:0,y0:0,x1:this.w,y1:this.h},n=!1){let{near:r,far:i,tint:a,depth:o=1}=e;if(o<=.02)return;let{w:s,h:c}=this,l=this.#r,u=this.#n,d=n?this.#a:null,p=Math.max(1,Math.round(e.reach)),m=Math.max(1,Math.round(e.reach*.4)),h=Math.max(p,Math.floor(t.x0)),g=Math.min(s-p,Math.ceil(t.x1)),_=Math.max(p,Math.floor(t.y0)),v=Math.min(c-p,Math.ceil(t.y1)),[y,b,x]=a.map(e=>Int32Array.from({length:5},(t,n)=>256-(1-e)*n*64)),S=1/(i-r),C=(e,t)=>{let n=e>t?e:t;if(n<=r)return 0;let a=e>t?t:e;return a<0&&a>-i&&(n+=a),n>r&&n<i?1-(n-r)*S:0},w=+(p>2);for(let e=_;e<v;e++){let t=(e&3)*4,n=e*s,i=0,a=1e9;for(let e=h;e<g;e++){let c=n+e,h=l[c];if(h>1e8||d&&d[c]===h)continue;let g=h-a;if(w&&e&1&&g<r&&g>-r||(i=C(h-l[c-m],h-l[c+m])+C(h-l[c-m*s],h-l[c+m*s])+.5*(C(h-l[c-p],h-l[c+p])+C(h-l[c-p*s],h-l[c+p*s])),a=h),i<.12)continue;let _=u[c],v=_>>8&255,S=v>150?1-(v-150)*.0055:1,T=i*.8>1?1:i*.8,E=Math.min(4,T*o*1.15*S*4+f[t+(e&3)]|0);E<=0||(u[c]=0xff000000|(_>>16&255)*x[E]>>8<<16|v*b[E]>>8<<8|(_&255)*y[E]>>8)}}}dot(e,t,n,r){if(e<0||t<0||e>=this.w||t>=this.h)return;let i=(t|0)*this.w+(e|0);n<this.#r[i]&&(this.#n[i]=r)}commit(){this.#e?.putImageData(this.#t,0,0)}show(e,t,n){this.commit(),e.drawImage(this.canvas,t,n)}},un=class{plan;matters;#e;#t=1;#n={x:0,y:0};#r={x:0,y:0,r:0,foot:0};constructor(e,t){this.plan=e,this.matters=t,this.#e=new ln(e.w,e.low),this.#e.ambient=.24}draw(e,t,n,r){let{r:i,foot:a}=this.#r,o=Math.abs(t.r-i)+Math.abs(t.foot-t.y-(a-this.#r.y));this.#t+=r,(o>.6||this.#t>.1)&&(this.#r=t,this.#t=0,this.#i(t,n)),this.#n={x:Math.round(t.x-this.#r.x),y:Math.round(t.y-this.#r.y)},this.stamp(e)}stamp(e){e.drawImage(this.#e.canvas,this.#n.x,this.#n.y)}#i({x:e,y:t,r:n,foot:r},i){let{brass:a}=this.matters,o=this.#e,s=n*1.2,c=n/110,l={...a,matt:.4,gloss:.6,tight:2};o.clear(),o.lamps=i.map(e=>({...e,z:e.z-30}));let u=Math.PI-.1*2.8,d=(n,r)=>{let i=.1+n*u,a=s+r*c;return[e+Math.cos(i)*a,t+Math.sin(i)*a,46-r]},f=e=>2+Math.sin(e*Math.PI)**.7*11;for(let e=0;e<44;e++){let t=e/44,n=(e+1)/44;if(o.capsule(d(t,0),1.5*c,d(n,0),1.5*c,l),o.capsule(d(t,f(t)),2.1*c,d(n,f(n)),2.1*c,l),e%11!=7&&(o.capsule(d(t,e%2?f(t):0),.7*c,d(n,e%2?0:f(n)),.7*c,l),e%4==0)){let e=d(t,f(t));o.capsule([e[0],e[1],30],1.3*c,[e[0],e[1],30],1.3*c,a)}}for(let t of[0,1]){let n=d(t,0);o.capsule(n,3*c,[n[0]+(e-n[0])*.13,n[1],40],1.4*c,a)}let p=t+s;for(let t of[-1,1])o.capsule([e+t*16*c,p+9*c,46],3*c,[e+t*30*c,r,44],2*c,l),o.capsule([e+t*30*c,r,44],2.6*c,[e+t*42*c,r+1,42],1.6*c,l);o.commit()}},X={x:-1.3,y:2.2,z:0},Z={x:2.2,y:5.5,z:13},dn=4.4,er=5.74;function tr(e){let t=e*23,n=i(y(t/12.5)),r=i(y((t-13.5)/6));return{x:X.x+n*3.2-r*3.7,y:X.y+i(y((t-3)/9))*2.6-r*2.4,z:t}}var nr={x:-9999,y:-9999,scale:0},rr=class{plan;eye={...X};constructor(e){this.plan=e}look(e,t,n){let r=tr(e.dolly<0?Math.max(-.016,e.dolly*.1):Math.min(1,e.dolly)),i=er/this.plan.lens;r.x+=e.x*i,r.y-=(e.y-Math.sin(n*47)*t*3)*i*.7,this.eye=r}see(e,t,n){let{vanish:r,lens:i}=this.plan,a=n-this.eye.z;if(a<.3)return nr;let o=i/a;return{x:r.x+(e-this.eye.x)*o,y:r.y-(t-this.eye.y)*o,scale:o}}place(e,t,n){let{vanish:r,lens:i}=this.plan,a=this.see(X.x+(e-r.x)/i*n,X.y+(r.y-t)/i*n,n);return a.scale?{...a,scale:a.scale*n/i}:a}},ir=({lens:e,vanish:t},n)=>e*X.y/Math.max(1,n-t.y),ar=[`#5a3340`,`#7d4a3c`,`#a1663a`,`#c4863c`,`#dfa648`,`#efc25d`,`#f9d97d`,`#fee9a4`,`#fff5cf`,`#fffdf2`],or={"goldberg-aria":{song:`aria`,cold:[`#54476e`,`#6b587c`,`#876c82`,`#a58484`,`#c19f88`,`#d8b892`,`#e9cfa3`,`#f5e1b9`,`#fcefd2`,`#fffaea`],warm:[`#6e4750`,`#87564a`,`#a56c48`,`#c1874a`,`#d9a353`,`#eabd66`,`#f5d07e`,`#fbdf99`,`#feebb6`,`#fff4d3`,`#fffbea`],brass:ar,smoke:[`#cdb3a4`,`#e3cbb0`,`#f6e4c6`],glass:[`#d93a50`,`#f0a12c`,`#3273d9`,`#2ba37c`,`#8f58cc`],sky:null,garden:null,gown:`#2c62c4`,stole:`#e9d9f2`,lacquer:`#6b3a2c`},"goldberg-variation-1":{song:`hands`,cold:[`#365884`,`#476d9b`,`#5f86b0`,`#7ca0c2`,`#9db9d2`,`#c2d5e2`,`#d9e5ec`,`#eaf1f2`,`#f7f9f5`,`#ffffff`],warm:[`#7c5a62`,`#976a58`,`#b57f50`,`#d0994f`,`#e5b35a`,`#f2c96f`,`#f9da8b`,`#fde7a8`,`#fff1c5`,`#fff8df`,`#fffdf3`],brass:ar,smoke:[`#b9cfdf`,`#d5e3ea`,`#f0f5f3`],glass:[`#23b3c4`,`#5fb4ee`,`#f6b637`,`#f0705a`,`#fff0c4`],sky:null,garden:null,gown:`#cf2f4a`,stole:`#ffe7cf`,lacquer:`#27406e`},"goldberg-variation-2":{song:`flood`,cold:[`#276a5e`,`#36806c`,`#4f997e`,`#70b193`,`#94c8a8`,`#b5dabd`,`#d1e9d0`,`#e5f3e0`,`#f3faee`,`#ffffff`],warm:[`#8c4a63`,`#a95a70`,`#c57080`,`#db8b92`,`#eba8a6`,`#f5c1b9`,`#fbd6cb`,`#fee6dc`,`#fff2ea`,`#fff9f4`,`#ffffff`],brass:ar,smoke:[`#bfe0cf`,`#d9eede`,`#f4faf0`],glass:[`#f0648c`,`#ffb3c0`,`#36b58e`,`#fbe08a`,`#f58d6e`],sky:[`#3596ae`,`#48a8ba`,`#62bac4`,`#7fcacd`,`#9bd8d6`,`#b9e5de`,`#d6f1e8`,`#eefaf4`,`#ffffff`],garden:{leaf:[`#1c5a46`,`#26714a`,`#368a4e`,`#52a354`,`#77ba5d`,`#9fcf70`,`#c5e18d`,`#e4f0b4`,`#f7fadb`],bloom:[`#a52c5c`,`#c83f6c`,`#e55b80`,`#f57f97`,`#fca4b0`,`#ffc6ca`,`#ffe2e1`]},gown:`#e24c7c`,stole:`#fff1dc`,lacquer:`#f0e6d2`},"goldberg-variation-3":{song:`canon`,cold:[`#345aa6`,`#436dba`,`#5885cb`,`#749edb`,`#95b8e8`,`#b9d1f2`,`#deebfb`,`#eef5fd`,`#f9fcff`,`#ffffff`],warm:[`#3f62ae`,`#5678c0`,`#7792d0`,`#a0afd8`,`#cbcbd8`,`#e8dcc4`,`#f8e6b4`,`#ffefc6`,`#fff6de`,`#fffbf0`,`#ffffff`],brass:[`#46599a`,`#5f78b4`,`#8099ca`,`#a3b8dc`,`#c3d2ea`,`#dce6f4`,`#edf3fa`,`#f8fbfe`,`#ffffff`],smoke:[`#cfe0f5`,`#e6effa`,`#ffffff`],glass:[`#2f86e6`,`#7cc0fa`,`#ffd27a`,`#4f9cf0`,`#d5ecff`],sky:[`#1f5cc4`,`#2b6fd4`,`#3f85e0`,`#5a9ceb`,`#7cb4f3`,`#a3cdf8`,`#cde4fc`,`#eef6ff`,`#ffffff`],garden:null,gown:`#f0ac2c`,stole:`#fff3e4`,lacquer:`#eef3fb`}};function Q({w:e,h:t,ground:n,wide:r}){let i={x:Math.round(e*(r?.455:.33)),y:Math.round(r?n*.64:t*.427)},a=r?n*.9:t*.33,o=Math.round(r?n*.985:i.y+X.y/er*a);return{w:e,h:t,wide:r,low:t,deck:Math.min(t,Math.round(o*1.16)),floor:o,machine:{x:i.x+(Z.x-X.x)/Z.z*a,y:i.y-(Z.y-X.y)/Z.z*a,r:dn/Z.z*a},vanish:i,lens:a,stool:Math.round(e*(r?.738:.58)),size:r?n/205:a/185}}var sr=e=>Uint32Array.from(e,T),cr=e=>sr(e.flatMap((t,n)=>n===e.length-1?[t]:Array.from({length:5},(r,i)=>N(t,e[n+1],i/5)))),lr=(e,t=`#33305c`,n=`#fff6e2`)=>sr(ur(e,t,n)),ur=(e,t=`#33305c`,n=`#fff6e2`)=>[N(e,t,.62),N(e,t,.42),N(e,t,.2),e,N(e,n,.24),N(e,n,.46),N(e,n,.68),N(e,n,.9)];function dr(e){let t=(e,t,n,r,i)=>({warm:e,cold:e,matt:t,gloss:n,tight:r,rim:i}),n=sr(e.brass);return{gown:t(lr(e.gown),.62,.3,2,.4),stole:t(lr(e.stole,`#8a7bb0`,`#ffffff`),.5,.2,1,.4),skin:t(lr(`#c98a63`,`#7c3f58`,`#ffe6c4`),.6,.12,2,.35),hair:t(lr(`#5c3226`,`#3a2450`,`#f2b878`),.5,.5,2,.35),lip:t(lr(`#c4434f`),.5,.2,2,.2),ivory:t(lr(`#ecdfc6`,`#7d6f96`,`#ffffff`),.4,.2,2,.2),lacquer:t(lr(e.lacquer,`#3a3566`,`#ffffff`),.34,.9,3,.4),brass:t(n,.55,.9,3,.3),bloom:t(lr(e.glass[0],`#7a2a64`,`#ffffff`),.6,.1,1,.4),leaf:t(lr(`#4c9a52`,`#1f5560`,`#f4ffc8`),.6,.1,1,.4)}}function ei(e,t){let n=Math.max(1,Math.round(e*60));for(let r=0;r<n;r++)t(e/n,e/n*60)}var ti=(e,t)=>1-Math.exp(-e*t),ni=(e,t,n)=>(e&0xff00ff)*(256-n)+(t&0xff00ff)*n>>>8&0xff00ff|(e>>>8&255)*(256-n)+(t>>>8&255)*n&65280|0xff000000,ri=[],ii=new Map,ai=[],oi=[],si=[],ci=0;function li(){for(;si.length&&oi.length;)si.pop()?.postMessage(oi.shift())}var ui=({w:e,low:t})=>({x:Math.ceil(e*.05)*2,y:Math.ceil(t*.03)*2}),di=class{plan;canvas=document.createElement(`canvas`);#e;#t;#n;#r;#i;#a;#o;#s;#c;#l;#u;#d;#f;#p;#m={depth:null,x:0,y:0,z:0};#h;#g;#_;#v=0;#y=1;#b=0;#x=1;constructor(e,t,n,r=.6){this.plan=e;let{w:i,low:a}=e;this.#_=r,this.#e=function(e,t){let{lens:n}=e,r=ui(e),i=e.w+r.x*2,a=e.low+r.y*2,o={x:e.vanish.x+r.x,y:e.vanish.y+r.y},s=`${i}x${a}`,c=ri.find(e=>e.key===s);ai.length||(ai=Array.from({length:3},()=>{let e=new Worker(new URL(new URL(`orrery-march.worker-CPlmt78w.js`,import.meta.url).href,``+import.meta.url),{type:`module`});return e.addEventListener(`message`,({data:t})=>{let n=ii.get(t.id);n&&(n.hall.stops[n.stop].view=t.view,n.hall.stops[n.stop].fine=t.fine),t.fine&&(ii.delete(t.id),si.push(e),li())}),e}),si=[...ai]);let l=c??{key:s,sight:{w:i,h:a,...o,lens:n},stops:Array.from({length:9},(e,t)=>({eye:tr(t/8),view:null,fine:!1}))},u=e=>e.stops.filter(e=>e.fine).length,[d]=ri.filter(e=>e!==l&&u(e)>0).sort((e,t)=>u(t)-u(e));return ri=d?[d,l]:[l],oi=l.stops.flatMap(({eye:e,fine:r},s)=>r?[]:(ii.set(++ci,{hall:l,stop:s}),[{id:ci,w:i,low:a,vanish:o,lens:n,eye:e,fires:t}])),li(),l}(e,n),this.#h=this.#e.sight,this.canvas.width=i,this.canvas.height=a,this.#t=this.canvas.getContext(`2d`),this.#n=new ImageData(i,a),this.#r=new Uint32Array(this.#n.data.buffer),this.#i=cr(t.cold),this.#r.fill(this.#i[5]),this.#t?.putImageData(this.#n,0,0),this.#a=cr(t.warm),this.#o=new Uint32Array(Math.ceil(i/2)*Math.ceil(a/2)),this.#s=new Float32Array(this.#o.length),this.#c=new Float32Array(this.#o.length),this.#l=new Float32Array(Math.ceil(i/2)).fill(1),this.#u=new Float32Array(Math.ceil(i/2)),this.#d=new Float32Array(Math.ceil(i/2)),this.#f=Array.from({length:16},()=>null),t.glass.forEach((e,n)=>{this.#f[1+n]=cr(ur(e,t.cold[0],`#ffffff`)),this.#f[11+n]=cr([N(t.cold[0],e,.45),N(t.cold[2],e,.6),N(t.cold[3],e,.72),e,N(e,`#ffffff`,.2),N(e,`#ffffff`,.38),N(e,`#ffffff`,.55),N(e,`#ffffff`,.7)])}),this.#f[6]=cr(t.brass),this.#f[7]=t.garden&&cr(t.garden.leaf),this.#f[8]=t.garden&&cr(t.garden.bloom),this.#f[9]=t.sky&&cr(t.sky),this.#p=t.song===`canon`?.62:.24,this.#g=new Uint16Array(i*a);for(let e=0;e<a;e++)for(let t=0;t<i;t++)this.#g[e*i+t]=Math.floor((Math.atan2(e-a/2,t-i/2)/(Math.PI*2)+1)*512)%512}get shown(){return this.#_}#S(e){let t=t=>t.stops.some(t=>t.fine&&Math.abs(t.eye.z-e)<3.5),n=t(this.#e)?this.#e:ri.find(t)??this.#e,r=null,i=1e9;this.#h=n.sight;for(let t of n.stops){if(!t.view)continue;let n=e-t.eye.z,a=(n<0?-n*3:n)+(t.fine?0:.8);a<i&&(i=a,r=t)}return r}light(e,t,n,r,i,a,o,s){let{w:c,low:l,vanish:u}=this.plan,{eye:d}=e,p=this.#S(d.z),m=this.#h.lens;if(!p?.view)return;this.#_=Math.min(this.#f[9]?.81:.87,this.#_+s/2.6);let{lights:h,kinds:g,normals:_,depth:v}=p.view,b=d.x-p.eye.x,x=d.y-p.eye.y,S=d.z-p.eye.z,C=this.#m,w=!0,T=Math.abs(C.x-b)+Math.abs(C.y-x)+Math.abs(C.z-S);if(C.depth!==v||T>.003){C.depth!==v&&(this.#x=C.depth||this.#_<.7?0:1);let e=C.depth===v;e||this.#c.fill(0),w=e&&T<.007,this.#C(v,b,x,S,e),this.#m={depth:v,x:b,y:x,z:S}}let E=.07+.3*Math.exp(-this.#x/.09),D=Math.round(Math.exp(-s/E)*256*y(1.6-this.#x/.4));this.#x+=s;let O=this.#o,ee=this.#c,k=Math.exp(-s/.12),A=D>0;for(let e=0;e<ee.length;e++)ee[e]>0&&(ee[e]*=ee[e]<.02?0:k,A=!0);let j=Math.ceil(c/2),M=(this.#i.length-1)/5,N=(this.#a.length-1)/5,te=n.base*M/255,P=n.core*N/255,R=n.sun*M/255,ne=n.candle*N/255,I=e.see(Z.x,Z.y,Z.z),re=Z.z-d.z,ie=re>.8?I.scale*4.4/256:0,ae=Math.round(I.x),oe=Math.round(I.y),se=y((re-.8)/2.6),ce=.42*n.core*N*se,le=Math.max(20,ie*256*.95),ue=l*.34*(1+r.charge*.6),L=i>.01?this.#w(p,d,r,s):null;L||(this.#v=0);let F=this.#r,z=this.#f,B=z[7]!==null,V=u.y,H=this.#h,U=H.w,de=this.#p,et=de+(.7-de)*y(a/.03),tt=this.#_,nt=this.#i,rt=this.#a,it=nt.length-1,W=rt.length-1,G=1/M,at=this.#g,ot=this.#d,st=L?i*L.glow*(.5+r.charge*.4)*N/127:0,ct=this.#l,K=this.#u;ie||(ct.fill(1),K.fill(0)),this.#b^=1;let lt=w&&!D&&!L?this.#b:-1;for(let e=0;e<l;e++){if((e>>1&1)===lt)continue;let i=(e&3)*4,s=(e>>1)*j,u=L!==null&&Math.abs((e&-2)-r.y)<ue,d=e>V?Math.sin(e*.9-o*2.2)*2+Math.sin(e*.37+o*1.3)*2:0,b=Math.abs(2*V-e+(a>0?Math.round(d*.6):0));if(u&&!(e&1)){let t=e-r.y,n=Math.sqrt(ue*ue-t*t),i=Math.min(j-1,r.x+n>>1);ot.fill(0);for(let e=Math.max(0,r.x-n>>1);e<=i;e++){let n=e*2-r.x,i=1-(n*n+t*t)/(ue*ue),a=O[s+e],o=v[a],c=a/U|0,l=L.x-(a-c*U-H.x)/m*o,u=L.y-(H.y-c)/m*o,d=L.z-o,f=_[a*3]*l+_[a*3+1]*u+_[a*3+2]*d;if(f<=0||i<=0)continue;let p=l*l+u*u+d*d,h=f*i*st/(Math.sqrt(p)*(.7+p/L.spread));ot[e]=h/(1+h/(N*.55))}}if(ie&&!(e&1)){let n=e-oe,r=y((n>>1)+(l>>1),0,l-1)*c;for(let e=0;e<j;e++){let i=e*2-ae,a=i*i+n*n,o=t[at[r+y((i>>1)+(c>>1),0,c-1)]]/ie,s=1-y((a*o*o-.55)*.424,0,.7)*se;ct[e]=s,K[e]=ce*le/(le+a/le)*s}}for(let t=0;t<c;t++){let r=e*c+t,o=O[s+(t>>1)]+(t&1)+(e&1)*U,l=t>>1,_=h[o],x=g[o],S=(_>>>24)*ne+(_>>>8&255)*P*ct[l]+K[l]+(u?ot[l]:0),C=-1,w=0,T=(_&255)*te+(_>>>16&255)*R;if(e>V&&x&128){let n=(x&64)>0,r=(n?0:p.eye.y+(H.y-(o/U|0))/m*v[o])<a;if(n||r){let n=r?y(t+Math.round(d),0,c-1):t;b<e&&(C=b*c+n,w=r?et:de)}}let E=x&15;B&&x&16&&(S*=.5,T*=.5);let k=E?z[E]:null,j=f[i+(t&3)],M;if(k){let e=k.length-1,t=(x>>>8)*.00392,r=(E<=5?t*(.55+n.sun*.5)+S*.12*G:E===9?t+S*.1*G:(S*.8+T)*G*(E===7?.5+t*.7:E===8?.4+t*.8:1)+(E===8?t*.42:E===7?t*.16:0))*tt*e+j|0;M=k[r>e?e:r]}else{let e=(S*.8+T)*tt*5+j|0,t=nt[e>it?it:e],n=rt[e>W?W:e];M=S<=T*.4?t:S>=T*1.06?n:ni(t,n,Math.min(256,((S/T-.4)*18+j|0)*22))}if(C>=0&&(M=ni(M,F[C],w*256|0)),A){let e=ee[s+l],t=e>.02?Math.max(D,e*256|0):D;t&&(M=ni(M,F[r],t))}F[r]=M}}this.#t?.putImageData(this.#n,0,0)}#C(e,t,n,r,i){let{w:a,low:o,vanish:s,lens:c}=this.plan,l=this.#o,u=this.#s,d=this.#c,f=this.#h,p=Math.ceil(a/2),m=Math.ceil(o/2);for(let a=0;a<m;a++){let o=(a*2-s.y)/c,m=y(Math.round(f.y+o*f.lens),0,f.h-1),h=y(Math.round(f.x-s.x/c*f.lens),0,f.w-1),g=Math.max(.3,e[m*f.w+h]-r),_=0;for(let m=0;m<=p;m++){if(m===p){_>5&&d.fill(1,a*p+m-_,a*p+m);break}let h=(m*2-s.x)/c,v=0;for(let i=0;i<4;i++){let a=f.lens/Math.max(.3,g+r),s=f.x+(h*g+t)*a|0,c=f.y+(o*g-n)*a|0;s<0?s=0:s>f.w-2&&(s=f.w-2),c<0?c=0:c>f.h-2&&(c=f.h-2),v=c*f.w+s;let l=Math.max(.3,e[v]-r),u=Math.abs(l-g)<.06*g;if(g=i===0||u?l:Math.max(l,g),u)break}let y=a*p+m,b=u[y],x=e[v];u[y]=x,i&&Math.abs(x-b)>.2*b?_++:(_>5&&d.fill(1,y-_,y),_=0),l[y]=v}}}#w(e,t,n,r){let{w:i,low:a}=this.plan,o=this.#h,{lens:s}=o;if(!e.view)return null;let c=y(Math.round(n.x),0,i-1)>>1,l=y(Math.round(n.y),0,a-1)>>1,u=this.#o[l*Math.ceil(i/2)+c],d=Math.max(.6,Math.min(40,e.view.depth[u])-1.5)+e.eye.z,f=this.#v>0&&Math.abs(d-this.#v)>1.5;this.#y+=(+!f-this.#y)*ti(r,10),f?this.#y<.12&&(this.#v=d):this.#v=this.#v?this.#v+(d-this.#v)*ti(r,9):d;let p=Math.max(.6,this.#v-e.eye.z),m=.9+Math.max(0,p+e.eye.z-t.z)*.16;return{x:(u%o.w-o.x)/s*p,y:(o.y-Math.floor(u/o.w))/s*p,z:p,spread:m*m*2.4,glow:this.#y}}};function ea(e,t=.6){let n=parseInt(e.slice(1),16),r=[n>>16&255,n>>8&255,n&255],i=Math.max(...r,1),a=r.map(e=>.3+e/i*.7),o=.2126*a[0]+.7152*a[1]+.0722*a[2],[s,c,l]=a.map(e=>y(e/o*(1-t),0,1));return[s,c,l]}var ta=4,na=Float64Array.from({length:64},(e,t)=>{let n=(t%ta+1-f[Math.floor(t/ta)])/ta;return(n>.8?.3:1-.7*(n/.8)**(1/1.15))**2}),ra=class{#e=new Map;#t;constructor(e){let t=new Uint8Array(16).fill(255);for(let n=0;n<ta;n++)e.forEach((e,r)=>t[n*4+r]=Math.round(255*(1-(1-e)*(n+1)/ta)));this.#t=new Uint32Array(t.buffer)}#n(e,t){let n=e*1e3+t,r=this.#e.get(n);if(r)return r;this.#e.size>160&&this.#e.clear();let i=document.createElement(`canvas`);i.width=e*2+1,i.height=t*2+1;let a=i.getContext(`2d`),o=new ImageData(i.width,i.height),s=new Uint32Array(o.data.buffer);for(let n=0,r=0;n<i.height;n++){let a=((n-t)/(t+.5))**2,o=(n&3)*4;for(let t=0;t<i.width;t++,r++){let n=(t-e)/(e+.5),i=n*n+a,c=(o+(t&3))*ta,l=0;for(;l<ta&&i<=na[c+l];)l++;l&&(s[r]=this.#t[l-1])}}return a?.putImageData(o,0,0),this.#e.set(n,i),i}lay(e,t,n,r,i,a=1){if(a<=.02)return;let o=e=>e>24?Math.round(e/6)*6:Math.max(1,Math.round(e)),s=this.#n(o(r),o(i)),{globalAlpha:c,globalCompositeOperation:l}=e;e.globalCompositeOperation=`multiply`,e.globalAlpha=Math.min(1,a),e.drawImage(s,Math.round(t)-(s.width>>1),Math.round(n)-(s.height>>1)),e.globalAlpha=c,e.globalCompositeOperation=l}},ia=12,aa=(e,t,n,r,i,a,o,s)=>{let c=t*ia;e[c]=n[0],e[c+1]=n[1],e[c+2]=n[2],e[c+3]=r[0],e[c+4]=r[1],e[c+5]=r[2],e[c+6]=i[0],e[c+7]=i[1],e[c+8]=i[2],e[c+9]=a,e[c+10]=o,e[c+11]=s},oa=[{n:96,r:1,tilt:1.25,spin:.09,roll:.05,width:.065},{n:88,r:.86,tilt:.7,spin:-.13,roll:-.09,width:.055},{n:80,r:.72,tilt:-.5,spin:.17,roll:.13,width:.05},{n:64,r:.57,tilt:1,spin:-.23,roll:-.2,width:.045},{n:56,r:.43,tilt:-1.1,spin:.31,roll:.26,width:.04},{n:48,r:.3,tilt:.3,spin:-.4,roll:-.33,width:.035}],sa=e=>(t,n,r)=>{let i=e(r),a=0;oa.forEach((e,r)=>{let o=e.tilt+n*e.spin,s=r*.9+n*e.spin*.7,l=Math.cos(o),u=Math.sin(o),d=Math.cos(s),f=Math.sin(s),p=[d,f*.35,-f],m=Math.hypot(...p);p[0]/=m,p[1]/=m,p[2]/=m;let h=[f*l,u,d*l],g=h[0]*p[0]+h[1]*p[1]+h[2]*p[2],_=[h[0]-g*p[0],h[1]-g*p[1],h[2]-g*p[2]],v=Math.hypot(..._)||1;_[0]/=v,_[1]/=v,_[2]/=v;let y=[p[1]*_[2]-p[2]*_[1],p[2]*_[0]-p[0]*_[2],p[0]*_[1]-p[1]*_[0]],b=e.r*(1+(i-1)*e.r);for(let r=0;r<e.n;r++,a++){let i=r/e.n*c+n*e.roll*2,o=Math.cos(i),s=Math.sin(i),l=r%2,u=b+l*.022;aa(t,a,[(p[0]*o+_[0]*s)*u,(p[1]*o+_[1]*s)*u,(p[2]*o+_[2]*s)*u],[_[0]*o-p[0]*s,_[1]*o-p[1]*s,_[2]*o-p[2]*s],y,Math.PI*b/e.n-.004,e.width*(l?.8:1),.016+l*.012)}})},ca=(e,t)=>{for(let n=0;n<432;n++){let r=1-(n+.5)/432*2,i=Math.sqrt(1-r*r),a=n*2.39996+t*.06,o=Math.cos(a)*i,s=Math.sin(a)*i,c=.4+.006*Math.sin(t*.8+r*3);aa(e,n,[o*c,r*c,s*c],[-Math.sin(a),0,Math.cos(a)],[-o*r,i*i,-s*r],.036,.036,.02)}},la=[.37,.28,.19,.13],ua=[{spread:-.95,root:-.12,long:.78},{spread:-.3,root:-.075,long:1},{spread:-.07,root:-.02,long:1.07},{spread:.14,root:.035,long:1},{spread:.38,root:.09,long:.82}],da=[[[0,1,3,2],0,-1],[[4,5,7,6],0,1],[[0,1,5,4],1,-1],[[2,3,7,6],1,1],[[0,2,6,4],2,-1],[[1,3,7,5],2,1]],eo=[{orbit:.51,r:.024,speed:.62,tilt:-.5},{orbit:.79,r:.04,speed:.33,tilt:.7}],to=class{plan;raster;veil=new Float32Array(512);#e=new Float32Array(512);grips=[{x:-.5,y:-.4,z:0,size:1,angle:.9,curl:new Float32Array(5).fill(.5)},{x:.3,y:-.5,z:0,size:1,angle:1.7,curl:new Float32Array(5).fill(.5)}];ember={x:0,y:0,z:0,power:0};built=-1;#t;#n;#r=new Float32Array(432*ia);#i=new Float32Array(432*ia);#a=new Float32Array(432);#o=new Float32Array(1296);#s=new Float32Array(1296);#c=new Float32Array(1296);#l=new Float32Array(16);#u;#d;#f;#p=new Uint16Array(432);#m;#h;#g=0;#_=!0;constructor(e,t,n,r){this.plan=e,this.raster=new ln(e.w,e.low),this.#u=sr(t.brass),this.#d=dr(t).brass,this.#f=ea(t.song===`canon`?t.cold[0]:t.brass[2],.52);let a=F(77),o=0,s=[];for(let e=0;e<432;o++){let n=a(),r=Math.min(432-e,n<.17?11+Math.floor(a()*8):n<.42?3:1),i=a()*.14+(t.song===`aria`?1-e/432:e/432)*.86,c=.5+Math.floor(a()*3)*1.35+(a()-.5)*.8,l=(a()*2-1)*.8,u=Math.sqrt(1-l*l)*(r>3?.6:1);for(let t=0;t<r;t++,e++)this.#a[e]=i,this.#p[e]=o,this.#o.set([Math.cos(c)*u,Math.sin(c)*u,l*.6],e*3);s.push(r)}this.#m=Float32Array.from(s),this.#h=new Float32Array(o*6);let l={aria:[ca,sa(e=>1+i(y((e.progress-.6)/.35))*.75)],hands:[sa(()=>1),(e=>t=>{let n=0;e.forEach((e,r)=>{let i=r?1:-1,a=Math.cos(e.angle),o=Math.sin(e.angle),s=e.z+(r?-.12:.12),c=e.size,l=(e,r,i,a,o)=>{let s=[-r[1],r[0],0],c=Math.hypot(s[0],s[1])||1;s[0]/=c,s[1]/=c;for(let c=0;c<o;c++){let l=(c+.5)/o,u=a*(o>12?1.25-l*.35+.2*Math.sin(l*5):1)*(.86+.22*Math.sin(l*Math.PI));aa(t,n++,[e[0]+r[0]*i*l,e[1]+r[1]*i*l,e[2]+r[2]*i*l],r,s,i/o*.53,u,u*.8)}};ua.forEach((t,n)=>{let r=e.angle+t.spread*i,u=[Math.cos(r),Math.sin(r),0],d=[o*i*.25,.35,-.9],f=t.root*i*c,p=[e.x-o*f,e.y+a*f,s],m=.1;la.forEach((r,i)=>{let a=r*t.long*c,o=Math.cos(m),s=Math.sin(m),f=[u[0]*o+d[0]*s,u[1]*o+d[1]*s,u[2]*o+d[2]*s],h=Math.hypot(...f);f[0]/=h,f[1]/=h,f[2]/=h,l(p,f,a*.94,(.066-i*.0095)*c,8),p[0]+=f[0]*a,p[1]+=f[1]*a,p[2]+=f[2]*a,m+=e.curl[n]*(i?.75:.5)})});for(let r=0;r<16;r++){let i=(.02-Math.floor(r/4)*.058)*c,l=(r%4-1.5)*.058*c;aa(t,n++,[e.x+a*i-o*l,e.y+o*i+a*l,s+r*7%5*.012],[a,o,.2],[-o,a,(r%3-1)*.3],.033*c,.031*c,.034*c)}for(let t of[-.055,.055])l([e.x-(a*.2+o*t)*c,e.y-(o*.2-a*t)*c,s],[-a,-o,0],1.5,.07*c,20)})})(this.grips)],flood:[sa(()=>1),(e=>(t,n,r)=>{let i=Math.cos(.62),a=Math.sin(.62),o=e(r),s=0,l=(e,n,r,c,l,u,d,f)=>{let p=Math.cos(c),m=Math.sin(c),h=[-m*i,p,m*a],g=[p*i,m,-p*a],_=[a,0,i];aa(t,s++,[e*i+r*a,n+o,-e*a+r*i],l?g:h,_,u,d,f)};for(let e of[-.17,.17])for(let t=0;t<96;t++){let r=t/96*c+n*.22,i=.98+t%2*.03;l(Math.cos(r)*i,Math.sin(r)*i,e,r,!1,.031,.03,.03+t%2*.014)}for(let e=0;e<48;e++){let t=e/48*c+n*.22;l(Math.cos(t)*.93,Math.sin(t)*.93,0,t,!0,.07,.16,.012)}for(let e=0;e<128;e++){let t=e%8/8*c+n*.22,r=.2+Math.floor(e/8)*.046;l(Math.cos(t)*r,Math.sin(t)*r,0,t,!0,.022,.03,.02)}for(let e=0;e<64;e++){let t=e/32*c-n*.22*(e<32?1:2.4),r=e<32?.52:.16;l(Math.cos(t)*r,Math.sin(t)*r,e<32?-.24:0,t,!1,e<32?.05:.016,.03,.03)}})(n)],canon:[sa(()=>1),(e=>(t,n)=>{for(let r=0;r<432;r++){let i=r%2,a=Math.floor(r/2)/216,o=a*c*2.1+n*.35+i*Math.PI,s=.42+e(i,a)*.3,l=Math.cos(o),u=Math.sin(o);aa(t,r,[l*s,1.2-a*2.9,u*s],[-u*.8,-.6,l*.8],[-u*.6,.8,l*.6],.028,.075,.018)}})(r)]};[this.#t,this.#n]=l[t.song]}get pose(){return{built:this.built,clock:this.#g,drift:this.#s,rush:this.#c,veil:this.veil,grips:this.grips}}resume({built:e,clock:t,drift:n,rush:r,veil:i,grips:a}){this.built=e,this.#g=t,this.#s.set(n),this.#c.set(r),this.veil.set(i),this.grips.forEach((e,t)=>{let{curl:n,...r}=a[t];Object.assign(e,r),e.curl.set(n)})}update(e,t,n,r){let a=r.r,{dt:o,mouse:s,flow:c}=e;this.#_&&=(this.built<0&&(this.built=Math.max(0,t-.12)),!1),this.built+=y(t-this.built,-o*.22,o*.22),this.#g+=o*n,this.#t(this.#r,this.#g,e),this.built>0&&(this.#n(this.#i,this.#g,e),this.#v());let l=(s.x-r.x)/a,u=(s.y-r.y)/a,d=this.#s,f=this.#c,p=Math.exp(-o*2.1);for(let e=0;e<432;e++){let t=e*ia,n=e*3,m=i(y(this.built*3.6-this.#a[e]*2.6));m>0&&this.#y(e,t,n,m);let h=this.#r[t]+d[n],g=this.#r[t+1]+d[n+1],_=c.at(r.x+h*a,r.y+g*a),v=_.x*.012,b=_.y*.012,x=0;if(s.here&&(s.charge>.05||s.release>0)){let e=l-h,t=u-g,r=1/(.18+e*e+t*t);if(v+=e*r*s.charge*5.5-t*r*s.charge*3,b+=t*r*s.charge*5.5+e*r*s.charge*3,s.release>0){let i=s.release*Math.min(4,r)*1.5;f[n]-=e*i+this.#o[n]*i*.3,f[n+1]-=t*i+this.#o[n+1]*i*.3,f[n+2]+=this.#o[n+2]*i*.9}x=this.#o[n+2]*s.charge*r}let S=13*(1-s.charge*.8);f[n]=(f[n]+(v-d[n]*S)*o)*p,f[n+1]=(f[n+1]+(b-d[n+1]*S)*o)*p,f[n+2]=(f[n+2]+(x-d[n+2]*S)*o)*p,d[n]=y(d[n]+f[n]*o,-1.6,1.6),d[n+1]=y(d[n+1]+f[n+1]*o,-1.6,1.6),d[n+2]=y(d[n+2]+f[n+2]*o,-1.6,1.6)}}#v(){let e=this.#h.fill(0);for(let t=0;t<432;t++){let n=this.#p[t],r=1/this.#m[n];for(let i=0;i<3;i++)e[n*6+i]+=this.#r[t*ia+i]*r,e[n*6+3+i]+=this.#i[t*ia+i]*r}}#y(e,t,n,r){let a=this.#r,o=this.#i,s=this.#p[e],c=this.#m[s],l=Math.sin(r*Math.PI);if(l<.001){for(let e=0;e<ia;e++)a[t+e]+=(o[t+e]-a[t+e])*r;return}let u=i(y(r*4)),d=s*6,f=l*(c>3?.9:1.8)*(s%2?1:-1),p=Math.cos(f),m=Math.sin(f),h=o[t]-this.#h[d+3],g=o[t+1]-this.#h[d+4],_=o[t+2]-this.#h[d+5],v=l*1.1,b=Math.cos(v),x=Math.sin(v),S=this.#h[d]+(this.#h[d+3]-this.#h[d])*r,C=this.#h[d+1]+(this.#h[d+4]-this.#h[d+1])*r,w=this.#h[d+2]+(this.#h[d+5]-this.#h[d+2])*r,T=S*b-w*x+this.#o[n]*l*.42+h*p-_*m,E=C+this.#o[n+1]*l*.36+g,D=S*x+w*b+this.#o[n+2]*l*.5+h*m+_*p;a[t]+=(T-a[t])*u,a[t+1]+=(E-a[t+1])*u,a[t+2]+=(D-a[t+2])*u;for(let e=3;e<ia;e++)a[t+e]+=(o[t+e]-a[t+e])*u;for(let e of[3,6]){let n=a[t+e],r=a[t+e+2];a[t+e]=n*p-r*m,a[t+e+2]=n*m+r*p}let O=1+((c>3?1.25:c>1?.8:.36)-1)*l;for(let e=9;e<ia;e++)a[t+e]*=O;c===1&&this.#b(a,t,this.#o[n],this.#o[n+1],l*(1.2+e%5*.2))}#b(e,t,n,r,i){let a=Math.cos(i),o=Math.sin(i);for(let i of[3,6]){let s=e[t+i],c=e[t+i+1],l=e[t+i+2],u=s*a-l*o,d=s*o+l*a;e[t+i]=u+n*.01,e[t+i+1]=c*a-d*o+r*.01,e[t+i+2]=c*o+d*a}}draw(e,t,n,r,a,o){let{vanish:s,lens:l}=this.plan,{raster:u}=this,d=this.#e,{mouse:f}=t,p={x:(n.eye.x-Z.x)/dn,y:(Z.y-n.eye.y)/dn,z:(n.eye.z-Z.z)/dn},m=n.see(Z.x,Z.y,Z.z),h=m.scale*4.4||l;u.clear(),d.fill(0);let g=(f.x-m.x)/h,_=(f.y-m.y)/h,v=this.#l,b=this.#r,x=[0,0,0,0,0,0,0,0,0],S={x0:1e9,y0:1e9,x1:0,y1:0};for(let e=0;e<432;e++){let t=e*ia,n=e*3,o=b[t]+this.#s[n],C=b[t+1]+this.#s[n+1],w=b[t+2]+this.#s[n+2],T=Math.abs(this.#s[n])+Math.abs(this.#s[n+1])+Math.abs(this.#s[n+2]);T>.03&&this.#b(b,t,this.#o[n],this.#o[n+1],T*3.5);let E=b[t+3],D=b[t+4],O=b[t+5],ee=Math.hypot(E,D,O)||1;E/=ee,D/=ee,O/=ee;let k=b[t+6],A=b[t+7],j=b[t+8],M=E*k+D*A+O*j;k-=E*M,A-=D*M,j-=O*M;let N=Math.hypot(k,A,j)||1;k/=N,A/=N,j/=N,x[0]=E,x[1]=D,x[2]=O,x[3]=k,x[4]=A,x[5]=j,x[6]=D*j-O*A,x[7]=O*k-E*j,x[8]=E*A-D*k;let te=b[t+9],P=b[t+10],R=b[t+11],ne=i(y((w-p.z-.24)/.6));if(ne<=.02)continue;for(let e=0;e<8;e++){let t=e&4?te:-te,n=e&2?P:-P,r=e&1?R:-R,i=w+O*t+j*n+x[8]*r,a=l/Math.max(.05,i-p.z);v[e*2]=s.x+(o+E*t+k*n+x[6]*r-p.x)*a,v[e*2+1]=s.y+(C+D*t+A*n+x[7]*r-p.y)*a,S.x0=Math.min(S.x0,v[e*2]),S.x1=Math.max(S.x1,v[e*2]),S.y0=Math.min(S.y0,v[e*2+1]),S.y1=Math.max(S.y1,v[e*2+1])}let I=Math.hypot(o,C,w)||1,re=y(.6+(w-p.z)*.25),ie=r*1.25/(.42+I*I*1.3),ae=g-o,oe=_-C,se=-.7-w,ce=Math.hypot(ae,oe,se),le=a*(.75+f.charge)/(.45+ce*ce*3),ue=this.ember.x-o,L=this.ember.y-C,F=this.ember.z-w,z=Math.hypot(ue,L,F)||1,B=this.ember.power/(.5+z*z*3)/z;for(let e=0;e<6;e++){let[t,n,r]=da[e],i=x[n*3]*r,a=x[n*3+1]*r,s=x[n*3+2]*r,c=n===0?te:n===1?P:R,l=w+s*c;if(i*(o+i*c-p.x)+a*(C+a*c-p.y)+s*(l-p.z)>=0)continue;let d=-(i*o+a*C+s*w)/I,f=Math.max(0,i*.62-a*.7+s*.2),m=Math.max(0,(i*ae+a*oe+s*se)/ce)*le,h=Math.max(0,d),g=.36-a*.16+h*ie*(.4+h*h*.3)+f*.42+m*.6+Math.max(0,i*ue+a*L+s*F)*B,_=Math.min(h>.94&&I<.7?1.1:.9,g)*(1-y(w)*.22)*re;u.face(v,t,l*100,_,this.#u,.5+d*.45,ne),n===2&&ne>.98&&this.#x(v,t,l*100-.6,_)}let V=l/(w-p.z),H=s.x+(o-p.x)*V-m.x,U=s.y+(C-p.y)*V-m.y,de=Math.hypot(H,U)/h*256;if(de>18){let e=Math.floor((Math.atan2(U,H)/c+1)*512)%512,t=Math.max(te,P)*V*256/h,n=Math.min(12,Math.ceil(t/de/c*512));for(let t=-n;t<=n;t++){let n=(e+t+512)%512;1/de>d[n]&&(d[n]=1/de)}}}let C=1-Math.exp(-t.dt*7);for(let e=0;e<512;e++){let t=t=>d[(e+t+512)%512],n=(t(-6)+t(-3)*2+t(-1)*2+t(0)*2+t(1)*2+t(3)*2+t(6))/12;this.veil[e]+=(n-this.veil[e])*C}this.#S(p,r),u.occlude({reach:y(h*.045,3,10),near:1.6,far:34,tint:this.#f,depth:y((-p.z-1.3)/1.2)},S),o(u),u.show(e,0,0)}#x(e,t,n,r){let[i,a,o,s]=t.map(e=>e*2),c=Math.hypot(e[a]-e[i],e[a+1]-e[i+1]),l=Math.hypot(e[s]-e[i],e[s+1]-e[i+1]);if(Math.min(c,l)<11)return;let u=this.#u,d=u.length-1,f=e=>u[Math.round(y(e)*d)],p=(t,r,c)=>{let l=(e[i]*(1-t)+e[a]*t)*(1-r)+(e[s]*(1-t)+e[o]*t)*r,u=(e[i+1]*(1-t)+e[a+1]*t)*(1-r)+(e[s+1]*(1-t)+e[o+1]*t)*r;return this.raster.dot(l,u,n,f(c)),[l,u]},m=Math.round(Math.max(c,l)),h=l>c;for(let e=0;e<=m;e++){let t=.16+e/m*.68;for(let e of[.24,.76])p(h?e:t,h?t:e,r*.45)}for(let e of[.13,.87])for(let t of[.13,.87]){let[i,a]=p(e,t,r*1.5+.1);this.raster.dot(i+1,a+1,n,f(r*.3))}}#S(e,t){let{vanish:n,lens:r}=this.plan;for(let a of eo){let o=this.#g*a.speed+a.orbit*20,s=Math.cos(o)*a.orbit,c=Math.sin(o)*a.orbit,l=c*Math.sin(a.tilt)+s*.15,u=c*Math.cos(a.tilt),d=u-e.z,f=i(y((d-.25)/.6));if(f<=0)continue;let p=r/d,m=(t,r,i)=>[n.x+(t-e.x)*p,n.y+(r-e.y)*p,i*p],[h,g]=m(0,0,0);this.raster.lamps=[{x:h,y:g,z:0,power:t,reach:p}],this.raster.capsule(m(s,l,u),a.r*f*p,m(s,l,u),a.r*f*p,this.#d)}}},no=3,ro=class{plan;mood;#e;#t;#n;#r;#i;constructor(e,t){this.plan=e,this.mood=t;let n=Math.ceil(e.w/no)+1;this.#e=new Float32Array(n),this.#t=new Float32Array(n),this.#i=Math.max(120,e.h-e.floor),this.#n=v(e.w,this.#i,()=>{}),this.#r=this.#n.getContext(`2d`)}surface(e){return this.#e[y(Math.round(e/no),0,this.#e.length-1)]}splash(e,t){let n=y(Math.round(e/no),1,this.#t.length-2);this.#t[n]+=t,this.#t[n-1]+=t*.6,this.#t[n+1]+=t*.6}update(e,t,n){let{mouse:r,dt:i}=e,a=this.#e,o=this.#t;if(r.here&&Math.abs(r.y-t)<30){let e=1-Math.abs(r.y-t)/30;this.splash(r.x,(r.vy*.5+Math.abs(r.vx)*.22)*e*i*9),r.charge&&this.splash(r.x,-r.charge*260*i*e)}r.release&&this.splash(r.x,r.release*110),n&&this.splash(this.plan.machine.x+Math.sin(e.t*3)*26,Math.sin(e.t*7.1)*n*60*i);for(let e=0;e<2;e++){for(let e=1;e<a.length-1;e++)o[e]+=((a[e-1]+a[e+1]-2*a[e])*240-a[e]*7)*i*.5;for(let e=1;e<a.length-1;e++)o[e]*=1-i*.5,a[e]=y(a[e]+o[e]*i*.5,-13,13)}}draw(e,t,n,r){let{w:i,h:o}=this.plan,{mood:s}=this,c=Math.round(n),l=this.#i;this.#r?.clearRect(0,0,i,l),this.#r?.drawImage(e.canvas,0,c-l,i,l,0,0,i,l);let u=Math.min(l-1,o-c);for(let n=1;n<u;n++){let a=r*(Math.sin(n*.55-t*2.6)*(1+n*.09)+(m(n*.4+t)-.5)*3),o=.5*(1-n/u)**1.5;e.globalAlpha=o+(y(.6-n*.006)-o)*r,e.drawImage(this.#n,0,l-1-n,i,1,Math.round(a),c+n,i,1)}if(e.globalAlpha=1,!(r<=0)){e.globalAlpha=r;for(let n=0;n*no<i;n++){let r=c+this.#e[n]+Math.sin(n*.3+t*1.4)*.7,i=this.#e[n+1]-this.#e[n],o=m(n*.21-t*.8)+Math.abs(i)*.4;a(e,n*no,r,no,1,o>.7?s.cold[9]:s.cold[6])}for(let n=0;n<34;n++){let r=4+n*7.7%40,o=(m(n*9.1)*1.4-.2)*i+Math.sin(t*.7+n)*6,l=3+r*.4*m(n+t*.5);a(e,o,c+r,l,1,n%4?s.cold[7]:s.warm[7])}e.globalAlpha=1}}},io=class{plan;mood;#e=[];#t={half:-1,image:document.createElement(`canvas`)};broken=!1;#n=0;#r=null;x;top;half;constructor(e,t){this.plan=e,this.mood=t,this.x=e.wide?e.machine.x-Math.round(e.w*.06):Math.round(e.w*.25),this.half=e.w*(e.wide?.115:.22),this.top=e.floor-e.floor*.6}#i(e,t,n=this.top){let r=y((n+t*1.25-e)/(t*1.25));return t*Math.sqrt(Math.max(0,1-r**1.8))}draw(e,t,n){let r=t.progress;this.#n=r<.9&&this.broken?this.#n+t.dt:0,this.#n>1.1&&(this.broken=!1,this.#e=[]);let a=i(y((r-.02)/.42)),o=Math.max(1,a*this.half);if(this.broken){n(e,!1),this.#l(e,t);let r=i(y((this.#n-.4)/.7));if(r<=0)return;let{width:a,height:s}=e.canvas;this.#r??=v(a,s,()=>{});let c=this.#r.getContext(`2d`);if(!c)return;c.clearRect(0,0,a,s),this.#a(c,t,o,n),e.globalAlpha=r,e.globalCompositeOperation=`destination-out`,e.fillRect(0,0,a,s),e.globalCompositeOperation=`lighter`,e.drawImage(this.#r,0,0),e.globalCompositeOperation=`source-over`,e.globalAlpha=1}else this.#a(e,t,o,n),r>=.9&&t.playing&&this.#c(e,o)}#a(e,t,n,r){let{mood:i,plan:o}=this;e.save(),e.beginPath();for(let t=this.top;t<o.floor;t++){let r=Math.round(this.#i(t,n));e.rect(this.x-r,t,r*2,1)}e.clip(),r(e,!0);let s=(o.floor-this.top)*.44;for(let r=0;r<s;r++){if(r>s*.45&&r<s*.62)continue;let o=this.x+n*(.35-r/s)+Math.sin(t.t*.2)*6,c=3+5*Math.sin(r/s*Math.PI);e.globalAlpha=.16,a(e,o,this.top+r+6,c,1,i.cold[7]),e.globalAlpha=1}let c=y((t.progress-.74)/.16);c>0&&this.#s(e,c,n),e.restore(),this.#o(e,Math.round(n))}#o(e,t){let{mood:n,plan:r,top:i}=this,o=Math.max(5,Math.round(r.floor/36)),s=Math.round(this.x)-t-o;if(this.#t.half!==t){let e=n.brass,s=v((t+o)*2+1,r.floor-i+o+3,n=>{for(let s=0;s<r.floor-i+o+2;s++){let c=s+i-o,l=c<i?0:this.#i(c,t),u=c>r.floor-5?3:0,d=this.#i(c,t+o,i-o)+u;for(let c=Math.floor(l);c<d;c++){let u=(c-l)/Math.max(1,d-l),f=u<.2?.5:u<.45?1:u<.6?.68:u<.85?.9:.5;for(let l of[-1,1]){let d=.6+.6*m(s*.42+l*9)*(.5+.5*Math.sin(s*.8+u*5)),p=l>0?.8+.3*m(s*.05):.5+.2*(1-s/(r.floor-i)),h=Math.floor(f*d*p*8.5+(c+s&1)*.5);a(n,t+o+l*c,s,1,1,e[y(h,1,8)])}}}});this.#t={half:t,image:s}}e.drawImage(this.#t.image,s,i-o)}#s(e,t,n){let r=F(5),i=this.x-n*.2,a=(this.top+this.plan.floor)/2-8;for(let n=0;n<11;n++){let o=n/11*Math.PI*2+r(),s=i,c=a,l=Math.floor(t*8);for(let t=0;t<8;t++){o+=(r()-.5)*.9;let n=4+r()**2*22,i=s+Math.cos(o)*n,a=c+Math.sin(o)*n;t<l&&I(e,s,c,i,a,this.mood.cold[Math.max(3,8-t)]),s=i,c=a}}}#c(e,t){let n=F(9),r=this.plan.wide?24:20,i=Math.ceil(t*2/r),a=Math.ceil((this.plan.floor-this.top)/r),o=Array.from({length:(i+1)*(a+1)},()=>[(n()-.5)*r*.8,(n()-.5)*r*.8]),s=Math.round(this.x-t);for(let c=0;c<a;c++)for(let a=0;a<i;a++)for(let l of[0,1]){let u=(e,t)=>{let[n,s]=o[(c+t)*(i+1)+a+e];return[e*r+n+r/2,t*r+s+r/2]},d=l?[u(1,0),u(1,1),u(0,1)]:[u(0,0),u(1,0),u(0,1)],f=s+a*r-r/2,p=this.top+c*r-r/2;if(Math.abs(f+r-this.x)>this.#i(p+r,t)+3)continue;let m=v(r*2,r*2,t=>{t.beginPath(),d.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.clip(),t.drawImage(e.canvas,f,p,r*2,r*2,0,0,r*2,r*2);let[n,i]=d;I(t,n[0],n[1],i[0],i[1],this.mood.cold[8])}),h=Math.atan2(p-(this.top+this.plan.floor)/2,f-this.x);this.#e.push({image:m,x:f,y:p,vx:Math.cos(h)*(16+n()*46),vy:Math.sin(h)*30-18-n()*26,spin:n()*6,age:0,home:{x:f,y:p}})}this.broken=!0}#l(e,t){for(let n of this.#e){let r=n.y>this.plan.floor+12;if(this.#n){let e=ti(t.dt,1+this.#n*9);n.x+=(n.home.x-n.x)*e,n.y+=(n.home.y-n.y)*e,n.vx=n.vy=0,n.spin-=(n.spin+n.age*1.7)*e}else if(r)continue;else this.#u(n,t);let i=Math.cos(n.spin+n.age*1.7),a=Math.max(1,Math.abs(i)*n.image.width);e.drawImage(n.image,Math.round(n.x+(n.image.width-a)/2),Math.round(n.y),Math.round(a),n.image.height)}}#u(e,t){e.age+=t.dt;let n=t.flow.at(e.x,e.y),r=y((e.age-.9)/1.6)*130;e.vx+=(n.x*1.2-e.vx*.5)*t.dt,e.vy+=(r+n.y*1.2-e.vy*(e.age<.9?2.4:.1))*t.dt,e.x+=e.vx*t.dt,e.y+=e.vy*t.dt}},ao=14,oo=13.5,so={x:22,y:-27},co=46,lo=92,uo=.16,es=[[26,-15],[48,-15.5],[60,-14],[70,-9],[79,-2],[88,3],[97,5],[103,9],[104,15],[100,20],[26,21]],ts=[[31,-10],[31,15],[93,11]],ns=[[-7,-6],[7,-6],[-5,6],[6,6]],rs=class{x;y;k;skin;crash=0;#e;#t=new d(.24,4.6,.75);#n=new d(0,3,.5);#r=new d(0,3,.85);#i=new d(0,5,.85);#a=new d(0,7,.55);#o;#s;#c;#l=-1;#u=0;#d=5;#f=0;#p=0;#m={x:0,y:-21};#h={x:6,y:-45};#g={x:9,y:-53};#_=0;#v=!1;#y={raster:null,left:0,top:0};#b=[];#x;#S=null;#C;#w={x:0,y:0,scale:1};#T={x:0,y:0,scale:0,kept:null};constructor(e,t,n,r,i){this.x=e,this.y=t,this.k=n,this.skin=r,this.#x={piano:ea(i.cold[2],.5),gown:ea(i.gown,.52)},this.#C=n,this.#e=new ln(Math.ceil(166*n*1.16)+4,Math.ceil(98*n*1.16)+4),this.#s=new h(8,7,3.4*n,{x:e-14*n,y:t-46*n}),this.#c=new h(11,7,3.5*n,{x:e-8*n,y:t-22*n}),this.#o=[0,1].map(r=>({x:new d(so.x+r*5,14,.74),y:new d(so.y-4,16,.64),cuff:new h(4,5,2.4*n,{x:e+14*n,y:t-30*n}),wrist:{x:0,y:0},elbow:{x:0,y:0},touch:new Float32Array(5)}))}#E(e,t){let{t:n,spectrum:r,charge:a}=e,o=t?12:3,c=0,l=0;for(let e=o;e<o+9;e++)c+=r[e],l+=r[e]*(e-o);let u=c>.05?l/c/8:.5,d=y(c/4),f=e.cross?i(.5+.5*Math.sin(n*.7)):0,p={x:so.x+s(t?4:0,t?0:6,f)+u*3,y:so.y-3-(1-d)*4-(f>.4&&t===0?3:0)};if(!e.playing)return{x:11+t*2,y:-24+Math.sin(n*.9)*.5};if(e.reach&&t===0)return e.reach;if(a>.05){let e=i(a);return{x:s(p.x,17+t*8,e),y:s(p.y,-72-t*5,e)+Math.sin(n*9+t)*a*.8}}if(this.#p>.25&&t===1&&e.pointer)return{x:8+(Math.sign(e.pointer.x-6)||1)*9,y:-61};let m=this.#l;if(m>=0&&t===+!e.cross){if(m<.25)return{x:p.x-2,y:p.y+1.5};if(m<.95){let e=i((m-.25)/.7);return{x:p.x-Math.sin(e*Math.PI)*5+e*5,y:s(p.y,-73,e)}}return m<1.35?{x:p.x+6,y:-74}:{x:p.x,y:p.y+2}}return p}update(e){let t=this.#v?e.dt:.8;this.#v=!0;let{dt:n,t:r}=e,{k:a}=this;if(this.crash=Math.max(0,this.crash-n*1.4),this.#d-=n,this.#l>=0){let e=this.#l;this.#l+=n,e<1.52&&this.#l>=1.52&&(this.crash=.7,this.#a.kick(8)),this.#l>1.8&&(this.#l=-1)}else e.playing&&e.strike&&this.#d<0&&e.charge<.05&&(this.#l=0,this.#d=7+r*7.3%6);if(e.release>.3){this.#f=.5,this.crash=1,this.#a.kick(14);for(let e of this.#o)e.y.kick(380)}this.#f=Math.max(0,this.#f-n),this.#u+=(+!!e.playing-this.#u)*Math.min(1,n*2);let o=0,c=.25;if(e.pointer){let t=e.pointer.x-6,n=e.pointer.y+50;(o=y(1-Math.hypot(t,n)/130))>.1&&(c=t>14?.3:t>-12?1.35:2.2)}let l=y(e.wind/190)*(o>.2?1:.35);this.#p+=(l-this.#p)*Math.min(1,n*(l>this.#p?9:1.4));let u=0;for(let t=0;t<8;t++)u+=e.spectrum[t]/8;let d=this.#l>.25&&this.#l<1.4?.2:0,f=this.#r.to(e.charge>.15?i(e.charge):0,n),p=o>.3&&e.pointer?-Math.sign(e.pointer.x)*o*.14:0,m=this.#t.to(e.playing?.27+u*.18-f*.36+p-d+(this.#f?.42:0):.4+Math.sin(r*.9)*.015,n)+this.#n.to(Math.sin(r*.8)*.05*this.#u,n);this.#i.to(c,n);let h=this.#a.to(e.playing?u*1.4-f*3:3,n),g={x:-1-f*2,y:-22-f*11},v={x:g.x+Math.sin(m)*24,y:g.y-Math.cos(m)*24};this.#m=g,this.#h=v,this.#g={x:v.x+3+Math.sin(m)*4+h*.4,y:v.y-7+h*.6},this.#o.forEach((r,i)=>{let o=this.#E(e,i);r.x.to(o.x,n),r.y.to(o.y,n);let c=_({x:v.x,y:v.y+4},{x:r.x.value,y:r.y.value},ao,oo,-1);r.elbow=c.joint,r.wrist=c.end;let l=(i?5:-5)*uo;for(let e=0;e<4;e++){let t=e*.2;r.cuff.pin(e,0,this.x+s(c.joint.x,c.end.x,t)*a,this.y+(s(c.joint.y,c.end.y,t)-l+1)*a)}ei(t,(t,n)=>r.cuff.step(t,e.flow,{gravity:230,drag:.95**n,wind:5}));for(let t=0;t<5;t++){let a=e.playing?e.spectrum[(i?12:3)+t*2]:0;r.touch[t]+=(a-r.touch[t])*Math.min(1,n*16)}});for(let e=0;e<8;e++){let t=e/7;this.#s.pin(e,0,this.x+(v.x+s(-7.5,1,t)-(1-t)*.5)*a,this.y+(v.y+4-Math.sin(t*Math.PI)*2.4+(1-t)*3)*a)}ei(t,(t,n)=>this.#s.step(t,e.flow,{gravity:170,drag:.97**n,wind:6}));let b=15-f*11;for(let e=0;e<11;e++){let t=e/10;this.#c.pin(e,0,this.x+s(g.x-6,b+3,t)*a,this.y+(s(g.y-1,-23-f*6,t)-2)*a)}let x=this.y-1;ei(t,(t,n)=>{this.#c.step(t,e.flow,{gravity:190,drag:.955**n,wind:4});for(let e of[this.#s,this.#c])for(let t of e.knots)t.y>x&&(t.y=x,t.px+=(t.x-t.px)*.7)})}#D(e,t,n=0){let r=this.#C;return[this.#w.x+e*r,this.#w.y+(t-n*uo)*r,n*r]}#O(e,t){return this.#_+=t,e.reduce((e,t,n)=>{let r=this.#b[n];if(!r)return 1;let i=Math.hypot(t.x-r.x,t.y-r.y)/t.reach;return e+Math.abs(t.power-r.power)+i*Math.max(t.power,r.power)},0)>.05||this.#_>.15}#k(e,t,n){let r=this.#C,i=(i,a,o,s,c)=>n.lay(e,t.x+i*r,t.y+(.4-a*uo)*r,o*r,s*r,c);i(62,3,54,9,.72),i(1,0,20,6,.7);for(let[e,t]of ts)i(e,t,8,2.8,.7),i(e,t,3.2,1.3,1);for(let[e,t]of ns)i(e*1.25,t,2.8,1.1,1);i(43,0,5,1.6,.7),i(15-this.#r.value*11+5.5,-4,5,1.7,1);let{knots:a,cols:o,rows:s}=this.#c,c=1e9,l=-1e9,u=0;for(let e=0;e<o;e++){let t=a[(s-1)*o+e],n=y(1-(this.y-1-t.y)/(5*this.k));u+=n/o,n<.2||(c=Math.min(c,t.x),l=Math.max(l,t.x))}l>c&&i((c+l)/2/this.k-this.x/this.k,-4,(l-c)/2/this.k+3,2.2,u*.9)}draw(e,t,n,r,i,a){if(this.#y.raster=null,t.scale>5||t.scale<=0)return;this.#C=this.k*t.scale;let o=this.#C,s=Math.max(-2,Math.floor(t.x-co*o)),c=Math.max(-2,Math.floor(t.y-lo*o));if(s>=Math.min(e.canvas.width+2,t.x+120*o)||c>=e.canvas.height)return;t.scale>1.15&&!this.#S&&(this.#S=new ln(e.canvas.width+4,e.canvas.height));let l=t.scale>1.15&&this.#S?this.#S:this.#e;this.#w={x:t.x-s,y:t.y-c,scale:t.scale},l.lamps=n.map(e=>({...e,x:e.x+t.x-s,y:e.y+t.y-c})),l.sky.power=r;let{x:u,y:d,scale:f,kept:p}=this.#T;!(p===l&&Math.abs(f-t.scale)<.004&&Math.hypot(u-t.x,d-t.y)<.8)||this.#O(l.lamps,i)?(this.#T={...t,kept:l},this.#b=l.lamps,this.#_=0,l.clear(),this.#j(l),l.occlude(this.#A(3.2,12,this.#x.piano)),l.keep()):(this.#w={x:u-s,y:d-c,scale:f},l.restore()),this.#M(l);let{x:m,y:h}=this.#w;l.occlude(this.#A(2.2,7,this.#x.gown),{x0:m-34*o,x1:m+36*o,y0:h-66*o,y1:h+2*o},!0),a&&this.#k(e,t,a),l.show(e,s,c),this.#y={raster:l,left:s,top:c}}stamp(e){let{raster:t,left:n,top:r}=this.#y;t&&e.drawImage(t.canvas,n,r)}#A(e,t,n){let r=this.#C;return{reach:Math.min(8,e*r),near:.55*r,far:t*r,tint:n,depth:1}}#j(e){let{lacquer:t,brass:n,ivory:r,bloom:i,leaf:a,gown:o}=this.skin,s=(e,t,n)=>this.#D(e,t,n),c=es.length,l=e=>{let[t,n]=es[(e+c-1)%c],[r,i]=es[(e+1)%c],a=Math.hypot(r-t,i-n)||1;return[(i-n)/a,.05,-(r-t)/a]};for(let n=0;n+1<c;n++){let[r,i]=es[n],[a,o]=es[n+1],c=l(n),u=l(n+1),d=[s(r,-34,i),s(a,-34,o),s(a,-23,o),s(r,-23,i)];e.triangle(d[0],d[1],d[2],c,u,u,t),e.triangle(d[0],d[2],d[3],c,u,c,t),e.capsule(d[0],.55*is(this.#C),d[1],.55*is(this.#C),t)}let u=[0,-1,-.16],d={...n,matt:n.matt*.42,gloss:n.gloss*.22},f=s(62,-32.5,4);for(let t=0;t<c;t++){let[n,r]=es[t],[i,a]=es[(t+1)%c];e.triangle(f,s(n,-32.5,r),s(i,-32.5,a),u,u,u,d)}for(let[n,r]of[[-8,88],[-2,82],[5,70]])e.capsule(s(32,-33.4,n),.2,s(r,-33.4,n+2),.2,t);let p=Math.cos(.72),m=Math.sin(.72),h=(e,t)=>s(e+1,-34-(21-t)*m*1.05,21-(21-t)*p),g=[.05,.66,-.75],_=h(62,4);for(let n=0;n<c;n++){let[r,i]=es[n],[a,o]=es[(n+1)%c],s=e=>[g[0]+(e-62)*.004,g[1],g[2]];e.triangle(_,h(r,i),h(a,o),s(62),s(r),s(a),t),n+1<c&&e.capsule(h(r,i),.5*is(this.#C),h(a,o),.5*is(this.#C),t)}e.capsule(s(74,-34,-4),.4,s(76,-49,6),.4,n);let v=[-.5,-.8,-.3];e.triangle(s(17,-27,-14),s(27,-27,-14),s(17,-27,20),u,u,u,r),e.triangle(s(27,-27,-14),s(27,-27,20),s(17,-27,20),u,u,u,r),e.triangle(s(26.5,-27,-14),s(26.5,-34,-14),s(26.5,-27,20),v,v,v,t),e.triangle(s(26.5,-34,-14),s(26.5,-34,20),s(26.5,-27,20),v,v,v,t),e.capsule(s(16.5,-25.6,-14.5),1.7*this.#C,s(28,-25.4,-15),2.6*this.#C,t);for(let[r,i]of ts){let a=[2.6,3.1,2.2,2.7,3,2.7,2.2,1.7,1.4,1.25,1.2,1.7,1.1];for(let o=0;o+1<a.length;o++)e.capsule(s(r,-23+o*1.7,i),a[o]*this.#C,s(r,-23+(o+1)*1.7,i),a[o+1]*this.#C,o===10?n:t);e.capsule(s(r,-1.2,i),1.1*this.#C,s(r,-1.2,i),1.1*this.#C,n)}for(let n of[-2,2])e.capsule(s(45,-23,n),.7*this.#C,s(43,-4,n),.7*this.#C,t);e.capsule(s(41,-3.4,0),+this.#C,s(45,-3.4,0),+this.#C,t),e.capsule(s(38,-2,1),.5*this.#C,s(42,-2.6,1),.5*this.#C,n);let y=[-.75,-.5,-.45];for(let t of[0,.6]){let n=[s(30+t,-35,-9+t*9),s(36+t,-47,-9+t*9),s(36+t,-47,6),s(30+t,-35,6)];e.triangle(n[0],n[1],n[2],y,y,y,r),e.triangle(n[0],n[2],n[3],y,y,y,r)}e.capsule(s(87,-35.4,10),1.9*this.#C,s(87,-38.6,10),1.2*this.#C,n);for(let[t,n,r,o]of[[83.6,-42,9,1.7],[87,-44.6,8,2],[90.4,-42.4,8,1.8],[85.6,-40.6,7,1.5],[88.8,-40.4,7,1.4]])e.capsule(s(87,-38.6,10),.35*this.#C,s(t,n,r+1),.3*this.#C,a),e.capsule(s(t+1.6,n+1.4,r+.6),.9*this.#C,s(t-1.6,n+1,r+.6),.7*this.#C,a),e.capsule(s(t,n,r),o*this.#C,s(t+.3,n-.5,r-.4),o*.8*this.#C,i);e.capsule(s(97,-35,12),2*this.#C,s(97,-36,12),+this.#C,n),e.capsule(s(97,-36,12),.6*this.#C,s(97,-42,12),1.1*this.#C,n),e.capsule(s(97,-42,12),.75*this.#C,s(97,-48,12),.7*this.#C,r),e.capsule(s(-7,-19.5,0),2.3*this.#C,s(8,-19.5,0),2.3*this.#C,o);for(let[n,r]of ns)e.capsule(s(n,-18,r),+this.#C,s(n*1.25,-.5,r),.6*this.#C,t)}#M(e){let{gown:t,stole:n,skin:r}=this.skin,i=this.#C,a=(e,t,n=0)=>this.#D(e,t,n),o=this.#m,s=this.#h,c=this.#g,l=this.#r.value,u={x:(o.x+s.x)/2-1.8,y:(o.y+s.y)/2};e.capsule(a(o.x-.4,o.y-1),5.2*i,a(u.x,u.y),3.3*i,t),e.capsule(a(u.x,u.y),3.3*i,a(s.x-1.2,s.y+7),4*i,t),e.capsule(a(s.x-1,s.y+4.2,4.4),2.1*i,a(s.x-1,s.y+4.2,-4.4),2.1*i,r),e.capsule(a(s.x-.9,s.y+3.4),2*i,a(c.x-1.3,c.y+3),1.45*i,r),e.cloth(this.#s,this,this.#w,(e,t)=>(Math.sin(e*2.05+t*.12)*(.6+t*.24)+1+e/7*3)*i,n);let d=15-l*11;for(let n of[4,-4])e.capsule(a(o.x,o.y,n),4.4*i,a(d,-23-l*6,n),3.2*i,t);e.cloth(this.#c,this,this.#w,(e,t)=>(Math.cos(e*1.75+Math.sin(t*.7)*.3)*(.5+t*.4)-8.5)*i,t),e.capsule(a(d+3,-1.4,-4),1.1*i,a(d+8,-1,-4),.8*i,n),this.#P(e,1),this.#N(e,c),this.#P(e,0)}#N(e,t){let{skin:n,hair:r,lip:i,brass:a}=this.skin,o=this.#C,s=this.#i.value,c={x:Math.cos(s),z:-Math.sin(s)},l={x:Math.sin(s),z:Math.cos(s)},u=y(this.#a.value*.05,-.2,.25),d=(e,n,r)=>this.#D(t.x+c.x*e+l.x*n,t.y-r+e*u,c.z*e+l.z*n);e.capsule(d(-.2,0,1.2),3.15*o,d(.7,0,-.4),2.75*o,n),e.capsule(d(.8,0,-1),2.2*o,d(1.9,0,-3),1.15*o,n),e.capsule(d(3.2,0,.5),.5*o,d(3.8,0,-.7),.55*o,n),e.capsule(d(2.95,-.5,-2.05),.5*o,d(2.95,.5,-2.05),.5*o,i);for(let t of[-1,1])e.capsule(d(2.7,t*1.5,.35),.42*o,d(2.2,t*2.1,.55),.3*o,r),e.capsule(d(-.3,t*2.9,-2),.5*o,d(-.3,t*2.9,-2.6),.55*o,a),e.capsule(d(1.9,t*1.5,3.1),1.25*o,d(-.9,t*2.4,.7),1.5*o,r);e.capsule(d(-.2,0,3.1),2.6*o,d(-1.9,0,1.2),3.2*o,r),e.capsule(d(-1.9,0,1.2),3.1*o,d(-3.4,0,-.8),2.1*o,r),e.capsule(d(-4.6,0,-.9),2.1*o,d(-5,0,-1.7),1.9*o,r)}#P(e,t){let{stole:n,skin:r}=this.skin,i=this.#C,a=this.#o[t],{elbow:o,wrist:c,touch:l}=a,u=this.#h,d=t?5:-5,f=(e,t,n=0)=>this.#D(e,t,d+n),p=e=>[s(o.x,c.x,e),s(o.y,c.y,e)];e.capsule(f(u.x-.5,u.y+5),1.9*i,f(o.x,o.y),1.45*i,r),e.capsule(f(o.x,o.y),1.5*i,f(...p(.4)),1.4*i,r),e.capsule(f(...p(.4)),1.4*i,f(c.x,c.y),.9*i,r),e.cloth(a.cuff,this,this.#w,(e,t)=>(d-1.4+Math.sin(e*2.2+t)*(.4+t*.3))*i,n);let m=Math.atan2(c.y-o.y,c.x-o.x),h=y((so.y-9-c.y)/20);for(let t=0;t<5;t++){let n=l[t],a=(t-2)*1.15,o=s(.28,m,.3+h*.65)+(t-2)*h*.2,u=s(.75+n*.45,.28,h),d=c.x,p=c.y-(1-n)*.5,g=f(d,p,a*.35),_=o;[3.1,2,1.4].forEach((t,n)=>{d+=Math.cos(_)*t,p+=Math.sin(_)*t;let o=f(d,p,a*(.7+n*.15));e.capsule(g,.55*i,o,.44*i,r),g=o,_+=u*(n?.8:.9)})}}},is=e=>Math.max(1,e*.9),as=27,os=class{#e;#t=Array.from({length:as},()=>new d(0,34,.028));#n=new Float32Array(as);#r=new Float32Array(as).fill(.5);#i=[];#a=new Float32Array(as);#o=new Float32Array(as);#s;#c=1;#l;#u;constructor(e,t){let{w:n,stool:r,floor:i,size:a}=e;this.#e=Array.from({length:as},(e,t)=>{let o=t/26,s=Math.floor(t/3)+t%3*.16,c=r+(33+s*6.9)*a,l=i-(36+o*2)*a,u=n*.7+s*n*.024+m(t*3.7)*5,d=Math.hypot(u-c,-6-l);return{ax:c,ay:l,bx:u,by:-6,length:d,nx:-(-6-l)/d,ny:(u-c)/d}}),this.#s=this.#e.map(e=>({...e})),this.#l=Array.from({length:12},(e,n)=>{let r=2.5+n/11*3;return T(N(t.brass[r|0],t.brass[(r|0)+1],r%1))}),this.#u=T(t.brass[8])}look(e){this.#s.forEach((t,n)=>{let r=e.place(t.ax,t.ay,er),i=e.place(t.bx,t.by,er),a=Math.hypot(i.x-r.x,i.y-r.y)||1;this.#c=r.scale,this.#e[n]={ax:r.x,ay:r.y,bx:i.x,by:i.y,length:a,nx:-(i.y-r.y)/a,ny:(i.x-r.x)/a}})}strum(e){this.#t.forEach((t,n)=>t.kick((n%2?1:-1)*e*(30+n*3)))}update(e,t){let{mouse:n,dt:r,spectrum:i}=e;this.#e.forEach((a,o)=>{let s=4+Math.floor(o/as*24),c=e.playing?i[s]:0;c>this.#a[o]+.16&&c>.4&&this.#i.length<40&&(this.#t[o].kick((o%2?1:-1)*c*95),this.#i.push({wire:o,at:0,force:c})),this.#a[o]+=(c-this.#a[o])*Math.min(1,r*9);let l=n.x-a.ax,u=n.y-a.ay,d=(l*(a.bx-a.ax)+u*(a.by-a.ay))/(a.length*a.length),f=l*a.nx+u*a.ny,p=n.here&&d>.03&&d<.97;if(p&&this.#o[o]*f<0&&!n.held){let e=Math.hypot(n.vx,n.vy);e>20&&(this.#t[o].kick(Math.sign(f)*y(e/3,30,260)),this.#r[o]=d,this.#i.push({wire:o,at:d,force:1}),t(n.x,n.y))}this.#o[o]=p?f:0;let m=p&&n.held&&Math.abs(f)<26?f*(1-Math.abs(f)/40):0;m&&(this.#r[o]=d),!m&&Math.abs(this.#n[o])>.5&&this.#t[o].kick(this.#n[o]*30),this.#n[o]=m?this.#n[o]+(m-this.#n[o])*Math.min(1,r*14):0,this.#t[o].to(0,r),this.#t[o].value=y(this.#t[o].value,-14,14)}),this.#i=this.#i.filter(e=>(e.at+=r*2.3)<1)}paint(e){if(!(this.#c<=0||this.#c>4)){this.#e.forEach((t,n)=>{let r=Math.ceil(t.length),i=this.#t[n].value*.75*this.#c,a=this.#n[n],o=y(this.#r[n],.08,.92),{value:s,velocity:l,speed:u}=this.#t[n],d=Math.hypot(s,l/u)*.75+Math.abs(a),f=this.#l[Math.round(y(d/4)*11)];for(let n=0;n<=r;n++){let s=n/r,l=Math.sin(s*Math.PI)*i+Math.sin(s*c)*i*.35+a*(s<o?s/o:(1-s)/(1-o));e.dot(t.ax+(t.bx-t.ax)*s+t.nx*l,t.ay+(t.by-t.ay)*s+t.ny*l,-900,f)}});for(let t of this.#i){let n=this.#e[t.wire];for(let r=0;r<9;r++){let i=t.at-r*1.2/n.length;if(i<0)break;let a=(Math.sin(i*Math.PI)+Math.sin(i*c)*.35)*this.#t[t.wire].value*.75*this.#c;e.dot(n.ax+(n.bx-n.ax)*i+n.nx*a,n.ay+(n.by-n.ay)*i+n.ny*a,-901,r<3?this.#u:this.#l[11])}}}}},ss=class{x;mood;beat;scale;#e;#t=!1;#n;#r=new ln(130,130);constructor(e,t,n,r,i=1){this.x=e,this.mood=n,this.beat=r,this.scale=i,this.#n=Math.max(6,Math.round(t/7)),this.#e=new h(1,this.#n,t/(this.#n-1),{x:e,y:-4})}get end(){return this.#e.at(0,this.#n-1)}update(e,t,n,r,i){let{mouse:a,dt:o}=e,s=this.end,c=r.place(s.x,s.y,i),l=16*Math.max(1,c.scale);a.held&&Math.hypot(a.x-c.x,a.y-c.y)<l&&(this.#t=!0),a.held||(this.#t=!1),this.#e.pin(0,0,this.x,-4);let u={x:s.x,y:s.y};if(ei(o,(n,r)=>{let i=Math.sin(e.t*this.beat)*t*4*n*n*60;for(let e=4;e<this.#n;e++)this.#e.at(0,e).px-=i*(e/this.#n);if(this.#t&&c.scale>0){let e=1-Math.exp(-n*30);s.x+=((a.x-c.x)/c.scale+u.x-s.x)*e,s.y+=((a.y-c.y)/c.scale+u.y-s.y)*e}this.#e.step(n,e.flow,{gravity:420,drag:.996**r,wind:1.6})}),c.scale<=0||c.scale>3)return;let d=o>0?Math.hypot(s.x-u.x,s.y-u.y)/o/60:0;n.pour(c.x,c.y-3,(.7+d*.5)*o*3.2,5)}draw(e,t,n,r,i){let{mood:o}=this,s=this.#e.knots.map(e=>t.place(e.x,e.y,n)),c=s[this.#n-1],l=y(3-c.scale);if(c.scale<=0||l<=0)return;e.globalAlpha=l;let u=this.scale*c.scale;for(let t=0;t+1<this.#n;t++){let n=s[t],r=s[t+1];I(e,n.x,n.y,r.x,r.y,o.warm[4]),a(e,(n.x+r.x)/2,(n.y+r.y)/2,1,1,o.warm[7])}let{x:d,y:f}=c,p=s[this.#n-2],m=Math.atan2(d-p.x,f-p.y),h=this.#r,g=h.w/2,_=(e,t)=>[g+(Math.cos(m)*e+Math.sin(m)*t)*u,20+(Math.cos(m)*t-Math.sin(m)*e)*u,0];h.clear(),h.lamps=i.map(e=>({...e,x:e.x-d+g,y:e.y-f+20}));for(let e of[-1,1])h.capsule(_(0,0),.3,_(e*4,9),.3,r);h.capsule(_(0,4),.9*u,_(0,7),2.6*u,r),h.capsule(_(0,7),2.6*u,_(0,9),4*u,r),h.capsule(_(-4,10),.8*u,_(4,10),.8*u,r),h.capsule(_(0,12),4*u,_(0,14),2.8*u,r),h.capsule(_(0,17),.8*u,_(0,18),2.2*u,r),h.show(e,Math.round(d-g),Math.round(f-20));for(let t of[-2,0,2]){let[n,r]=_(t,8.6);a(e,d-g+n,f-20+r,1,1,o.warm[9])}e.globalAlpha=1}},cs=class{mood;all;burning=1;constructor(e,t){this.mood=t,this.all=e.map((e,t)=>({...e,lean:new d(0,9,.3),lit:1,seed:t*7.7,float:0}))}update(e,t,n,r){let i=0;for(let a of this.all){let o=n.place(a.x,a.y+a.float-this.#e(a,e.progress),a.z),s=o.scale>0?e.flow.at(o.x,o.y):{x:0,y:0};a.lean.to(y(s.x*.06,-6,6)+(m(e.t*2.1+a.seed)-.5)*1.2,e.dt),Math.hypot(s.x,s.y)>95&&a.lit===1?(a.lit=-1.6-a.seed%2,t.pour(o.x,o.y-2,.9,5)):a.lit<1&&(a.lit=Math.min(1,a.lit+e.dt)),a.lit<0&&a.lit>-3&&t.pour(o.x,o.y-1,e.dt*1.4,3);let c=r?r(a.x):1e4,l=c<a.y?c-a.y+1:0;a.float+=(l-a.float)*Math.min(1,e.dt*5),i+=y(a.lit)}this.burning+=(i/Math.max(1,this.all.length)-this.burning)*Math.min(1,e.dt*5)}#e(e,t){return Math.max(2,e.tall*(1-t*.6))}draw(e,t,n,r=null,i=1){let{mood:s}=this;for(let c of this.all){let l=n.place(c.x,c.y+c.float,c.z);if(l.scale<=0||l.scale>7)continue;let u=l.scale,d=Math.round(this.#e(c,t.progress)*u),f=Math.round(l.y),p=Math.round(l.x),h=y(c.lit),g=Math.max(1,Math.round((c.tall>14?4:c.tall>8?3:2)*u));c.tall>4&&r?.lay(e,p+(g-1)/2,f,g*2+2,Math.max(1,g*.6),i);for(let t=0;t<d;t++){let n=h*Math.max(0,1-t/(4+g*2)),r=2+Math.round(n*6);a(e,p,f-d+t,g,1,s.warm[r]),a(e,p+g-1,f-d+t,1,1,s.warm[Math.max(1,r-2)])}if(h<=0)continue;let _=p+(g-1)/2,v=h*(.8+m(t.t*5+c.seed)*.35)*(3*Math.min(1,u)+g*1.7);u<2.5&&o(e,_,f-d-3,5+g*2,s.warm[6],.42);for(let t=0;t<v;t++){let n=t/v,r=g*(n<.15?.5:n<.5?.9:n<.78?.55:.25),i=_+c.lean.value*u*n*n-r/2+.5,o=n<.2?s.warm[7]:n<.7?s.warm[10]:s.warm[9];a(e,i,f-d-1-t,Math.max(1,r),1,o)}}}},ls=class{plan;#e;constructor(e,t){this.plan=e,this.#e=Array.from({length:t},(e,t)=>{let n=t%3?.13+t*.045:Math.PI-.16-t*.05;return{...this.#t(n),vx:0,vy:0,perch:n,air:0,seed:t*3.1}})}#t(e){let{x:t,y:n,r}=this.plan.machine;return{x:t+Math.cos(e)*r*1.2,y:n+Math.sin(e)*r*1.2-3}}update(e,t){let{mouse:n,dt:r}=e,{machine:i}=this.plan;for(let a of this.#e){let o=Math.hypot(a.x-n.x,a.y-n.y);if((t||n.here&&o<46&&n.speed>.25||n.charge>.6)&&(a.air<=0&&(a.vx=(a.x<n.x?-1:1)*60,a.vy=-45),a.air=6+a.seed%4),a.air<=0)continue;a.air-=r;let s=this.#t(a.perch),c=e.t*.9+a.seed,l=a.air<2.2?s.x:i.x+Math.cos(c)*i.r*1.7,u=a.air<2.2?s.y:i.y-12+Math.sin(c*1.7)*i.r*.6,d=a.air<2.2?5:1.5,f=n.here&&o<60?(60-o)/60*260:0;a.vx+=((l-a.x)*d+(a.x-n.x)/(o+1)*f)*r,a.vy+=((u-a.y)*d+(a.y-n.y)/(o+1)*f)*r;let p=Math.exp(-r*(a.air<2.2?3.4:.9));a.vx*=p,a.vy*=p,a.x+=a.vx*r,a.y+=a.vy*r,a.air<2.2&&Math.hypot(s.x-a.x,s.y-a.y)<3?(a.air=0,a.x=s.x,a.y=s.y):a.air<=0&&(a.air=.3)}}draw(e,t,n,r,i){for(let o of this.#e){let s=n.place(o.x,o.y,r);if(s.scale<=0)continue;let c={...o,x:s.x,y:s.y},l=`#ffffff`,u=c.vx<0?-1:1;if(c.air<=0){a(e,c.x-1,c.y-3,3,4,l),a(e,c.x-2,c.y,2,2,l),a(e,c.x+1+ +(Math.sin(t*.7+c.seed)>.6),c.y-4,2,2,l),a(e,c.x-1,c.y-3,1,2,i);continue}let d=Math.sin(t*.8+c.seed)>.5&&c.vy>-5?-.15:Math.sin(t*13+c.seed);a(e,c.x-2,c.y,5,1,l),a(e,c.x+u*3,c.y-1,1,1,l);for(let t of[-1,1]){let n=c.x+t*4,r=c.y-d*4;I(e,c.x,c.y,n,r,l,2),I(e,n,r,n+t*4,r+d*2.4+1,l),a(e,n,r-1,2,1,i)}}}},us=3.6,ds=30,ec=7.6,tc=class{#e=Array.from({length:Math.ceil(5.6*ds)},()=>new Float32Array(32));#t=new Float32Array(this.#e.length);#n=0;#r=0;keep(e){for(this.#r+=e.dt;this.#r>1/ds;)this.#r-=1/ds,this.#n=(this.#n+1)%this.#e.length,this.#e[this.#n].set(e.spectrum),this.#t[this.#n]=y((e.mid+e.treble*.6+e.bass*.4)*.8)}#i(e){let t=this.#e.length;return(this.#n-Math.min(t-1,Math.round(e*ds))+t)%t}spectrum(e){return this.#e[this.#i(e)]}swell(e){return this.#t[this.#i(e)]}},$=(e,t,n)=>i(y((e-t)/(n-t))),nc=null,rc=(e,t)=>{let n=or[t]??or[`goldberg-aria`],{song:r}=n,i=Q(e),{w:s,h:l,low:d,deck:p,floor:m,machine:h,stool:g,size:_,wide:b,vanish:x}=i,S=F(t.length*41+3),C=new rr(i),w=nc?.song===t&&performance.now()-nc.at<300?nc:null,T=w?.memory??new tc,E=dr(n),D=new ra(ea(n.cold[2])),O=new un(i,E),ee=e=>r===`flood`?$(e.progress,.08,.94)*.34:0,k=new to(i,n,e=>$(e.progress,.2,.8)*.45,(e,t)=>T.swell(t*1.5+e*us)),A=new os(i,n),j=new u(s,p),M=v(s,p,()=>{}),N=M.getContext(`2d`),te=new ro(i,n),P=r===`canon`?new io(i,n):null,R=v(s,p,()=>{}),ne=R.getContext(`2d`),re=v(s,l,()=>{}),ie=re.getContext(`2d`),ae=new rs(g,m,_,E,n),oe={...n,gown:`#ffc95c`,lacquer:`#dfe6f6`},se=P?new rs(g,m,_,dr(oe),oe):null,ce=P?P.x+P.half*.62:0,le=v(Math.ceil(150*_),Math.ceil(152*_),e=>{for(let t=0;t<152*_;t++)for(let r=0;r<150*_;r++){let i=r/_-(122-t/_*.42),o=Math.exp(-((i/27)**2))*(.88+.12*Math.sin(i*.31)),s=y(t/_/40)*(.55+.45*y((150-t/_)/40));e.globalAlpha=Math.floor(o*s*14+f[(t&3)*4+(r&3)])/14,a(e,r,t,1,1,n.warm[9])}}),ue=new ls(i,b?7:4),L=r===`flood`?[new ss(s*.55,m*.6,n,1.13),new ss(s*.69,m*.42,n,1.31,.8),new ss(s*.9,m*.5,n,.97)]:[new ss(s*(b?.565:.12),m*(b?.66:.6),n,1.05)],z=[],B=[],V=(e,t,n,r)=>{let a=x.y+(m-x.y)*t,o=ir(i,a);for(let o=0;o<n;o++){let o=Math.round(a+(S()-.5)*8*t);z.push({x:Math.round(e+(S()-.5)*n*9*t),y:o,z:ir(i,o),tall:r*t*(.35+S()**2)})}B.push({x:X.x+(e-x.x)/i.lens*o,y:.55,z:o,power:.55*n*t*t+.5})};b?(V(s*.42,.98,6,24),V(s*.7,.52,4,22),V(s*.445,.3,3,22)):(V(s*.1,.98,5,20),V(s*.36,.5,3,20));for(let e of[-1,1]){B.push({x:e*2.9,y:1.5,z:35.6,power:2});for(let t=0;t<4;t++){let n=35.5+S()*.4,r=i.lens/n;z.push({x:x.x+(e*(2.2+t*.42)-X.x)*r,y:x.y-(.5-X.y)*r,z:n,tall:(.3+S()*.4)*r})}}z.sort((e,t)=>t.z-e.z),w&&k.resume(w.pose);let H=new di(i,n,B,w?.shown),U=new cs(z,n),de=new cs([{x:Math.round(g+96*_),y:Math.round(m-49*_),z:er,tall:3}],n),et=Array.from({length:b?260:130},()=>({x:S()*13-6.5,y:S()*11,z:S()*18,vx:0,vy:0})),tt=[],nt=(e,t,n,r,i=!0)=>{for(let a=0;a<n&&tt.length<260;a++){let n=Math.random()*c,a=r*(.3+Math.random()),o=.7+Math.random()*1.3;tt.push({x:e,y:t,vx:Math.cos(n)*a,vy:Math.sin(n)*a-r*.4,life:o,hot:i})}},rt=new Float32Array(32),it=w?.age??0,W=w?.heat??.4,G=0,at=0,ot=0,st=0,ct=1,K=w?.hand??0,lt=w?.reached??-1,ut={x:0,y:0},dt=e=>r===`hands`?$(e.progress,.9,.955):0,en=e=>{let t=dt(e),n=$(e.progress,.945,.992)*(1-e.mouse.charge*.7),r=(X.x+(g+26*_-x.x)/i.lens*7.1-Z.x)/dn,a=(Z.y-.95)/dn;k.ember={x:r,y:a-.2,z:-1.75,power:t*(.8+n*.4)},k.grips.forEach((i,o)=>{let s=o?1:-1,c=o?14:4,l=0;for(let e=c;e<c+10;e++)l+=rt[e]/10;let u=Math.sin(e.t*.45+o*2)*.12,d=o?1.12+u:.1+u,f=(o?-.74:-.3)+l*.22-e.mouse.charge*.35,p=o?1.86+u:.62-u,m=Math.min(1,e.dt*4),h=.6-n*.22;i.x+=(d+(r+s*h-d)*t-i.x)*m,i.y+=(f+(a-.78+n*.16-f)*t-i.y)*m,i.z+=((o?-1.3:-1.36)*t-i.z)*m,i.size+=(1.12-t*.36-i.size)*m,i.angle+=(p+((o?2.12:1.02)+n*(o?.2:-.2)-p)*t-i.angle)*m;for(let r=0;r<5;r++){let a=rt[c+r*2],s=.22+a*.75+.12*Math.sin(e.t*.9+r*.8+o),l=s+(.25+n*.75-s)*t;i.curl[r]+=(l-i.curl[r])*Math.min(1,e.dt*(a>i.curl[r]?13:5))}})},tn=n.garden&&n.garden.bloom.slice(2,6),nn=(e,t)=>{let{mouse:r,flow:i,dt:o}=t,{eye:c}=C;for(let t of et){for(;t.z<c.z+.4;)t.z+=18;for(;t.z>c.z+18.4;)t.z-=18;let l=C.see(t.x,t.y,t.z),u=i.at(l.x,l.y),f=1/Math.max(20,l.scale);if(t.vx+=(u.x*f*.8+.05-t.vx)*Math.min(1,o*3),t.vy+=(-u.y*f*.8+.03-t.vy)*Math.min(1,o*3),t.x+=t.vx*o,t.y+=t.vy*o,t.x<-6.5&&(t.x+=13),t.x>6.5&&(t.x-=13),t.y>11&&(t.y-=11),t.y<0&&(t.y+=11),l.x<0||l.x>s||l.y<0||l.y>m)continue;let p=1.1-Math.hypot(t.x-Z.x,t.y-Z.y,t.z-Z.z)/8,h=K*(1-Math.hypot(l.x-r.x,l.y-r.y)/(d*.26)),g=Math.max(p*W,h*.8,.2);if(g<.12)continue;let _=(t.z-c.z<2.2?2:1)+(tn&&t.z-c.z<5?1:0);a(e,l.x,l.y,_,_,tn?tn[t.z*7&3]:n.warm[g>.5?10:9])}tt=tt.filter(e=>(e.life-=o)>0);for(let t of tt){let r=i.at(t.x,t.y);t.vx+=r.x*2*o,t.vy+=(210+r.y*2)*o,t.x+=t.vx*o,t.y+=t.vy*o,t.y>m&&t.vy>0&&(t.y=m,t.vy*=-.38,t.vx*=.6);let a=n.warm[t.life>.9?10:t.life>.4?8:6];I(e,t.x,t.y,t.x-t.vx*.022,t.y-t.vy*.022,t.hot?a:n.cold[8])}},rn=(e,t)=>{if(!P||!se||!ne)return;let r=C.place(0,0,er+.4);if(r.scale<=0||r.scale>5)return;ne.clearRect(0,0,s,p),P.draw(ne,t,(e,r)=>{r&&(e.drawImage(H.canvas,Math.round(s*.1),0,s*.9,m,0,0,s,m),e.globalAlpha=.3,a(e,0,0,s,m,n.cold[8]),e.globalAlpha=1),e.save(),e.translate(Math.round(ce+g),0),e.scale(-1,1),r||(e.globalAlpha=.95);let i={x:-70*_,y:-90*_,z:40,power:2.5,reach:90*_},o={x:44*_,y:-46*_,z:-20,power:.8,reach:34*_};se.draw(e,{x:g,y:m,scale:1},[i,o],.95,t.dt,r?D:null),e.restore()});let{x:i,y:o,scale:c}=r,l=$(t.progress,.02,.44),u=l*$(5-c,0,2.5),[d,f]=[i+P.x*c,o+m*c],h=P.half*l*c;D.lay(e,d,f,h+16*c,6*c,u*.75);for(let t of[-1,1])D.lay(e,d+t*(h+3*c),f,11*c,3*c,u);e.globalAlpha=$(5-c,0,2.5),e.drawImage(R,Math.round(i),Math.round(o),Math.round(s*c),Math.round(p*c)),e.globalAlpha=1};return{poke(e,t){nt(e,t,14,90),t>m-40&&te.splash(e,80)},draw(e,i){lt=lt<0?i.progress:lt+(i.progress-lt)*ti(i.dt,3);let u={...i,progress:lt},{dt:f,t:v,mouse:S,flow:w,progress:R}=u;it+=f;let ne=K<.02?1:ti(f,20);ut.x+=(S.x-ut.x)*ne,ut.y+=(S.y-ut.y)*ne,K+=(+!!S.here-K)*ti(f,7);let I={...S,...ut},oe=r===`aria`?.62:r===`hands`?1.5:1;T.keep(u);for(let e=0;e<32;e++)rt[e]+=(u.spectrum[e]-rt[e])*Math.min(1,f*14);ot+=f;let F=u.beats!==at&&u.beat>.8&&ot>.5;at=u.beats,F&&(ot=0),G=Math.max(0,G-f*1.6),S.release>.3&&(G=Math.max(G,S.release));let z=(u.playing?.45+u.level*1.1:.22)*oe*(1-S.charge*.85)+G*3,B=dt(u),V=.55+.45*$(it,.1,3.6),et=r===`aria`?0:$(R,.985,1),tt=(r===`aria`?.16+$(R,.05,.75)*.95:r===`flood`?1.12-ee(u)*.12:.82)*(u.playing?.82+u.bass*.4:.6)*(1+S.charge*.5)*(1-B*.15)*(1-et*.3)*V;W+=(tt-W)*Math.min(1,f*4);let tn=V*(r===`aria`?.62+$(R,.3,.98)*.5:r===`hands`?.8:r===`flood`?.7+R*.3:.75);C.look(u.camera,G,v);let q=C.see(Z.x,Z.y,Z.z),J={x:q.x,y:q.y,r:q.scale*dn},an=Z.z-C.eye.z,Y=C.place(g,m,er),on=ee(u),sn=U.burning*(.52+.05*Math.sin(v*7.3)+.04*Math.sin(v*11.9));r===`hands`&&en(u),k.update(u,(e=>r===`aria`?$(e,.03,.66):r===`hands`?$(e,.1,.42):r===`flood`?$(e,.14,.5):$(e,.24,.62))(R),z,an>1?J:{...J,r:1e6}),H.light(C,k.veil,{core:W*.34*(1-u.camera.dolly*.45),sun:tn,base:(r===`canon`?.16:r===`flood`?.15:r===`hands`?.28:.38)+u.camera.dolly*.03+(r===`aria`?$(R,.3,1)*.12:0),candle:sn*(1-B*.5)},I,K,on,v,f),e.fillStyle=n.cold[0],e.fillRect(0,0,s,l),e.drawImage(H.canvas,0,0);let cn=C.see(Z.x,0,Z.z);D.lay(e,cn.x,cn.y,J.r*.95,J.r*.17,.62*$(an,1.6,3.4)*(1-$(on,0,.1)));let ln=H.shown*V,un={x:q.x,y:q.y,z:30,power:W*2.6,reach:J.r*1.7},tr={...ut,z:-46,power:K*(1+S.charge*.8),reach:d*.14},nr={...C.place(s*.42,m-24*_,er),z:-10,power:U.burning*.9*ln,reach:h.r*.7},rr=[un,tr,nr];U.update(u,j,C,on>.02?e=>x.y+(m-x.y)*(1-on/X.y)+te.surface(e)*.5:null),de.update(u,j,C,null),U.draw(e,u,C,D,1-.7*$(on,0,.12)),ie?.clearRect(0,0,s,l),u.title(e,re);let ir=()=>{A.look(C),k.draw(e,{...u,mouse:I},C,W,K,e=>A.paint(e));let t=(r===`aria`?$(R,.05,.3):r===`hands`?1-k.built*.55:1)*V*$(an,.8,4)*(1-$(B,.2,.6));if(t<.05)return;let i=Math.min(6,J.r/h.r);o(e,q.x,q.y,Math.round(J.r*.06)*4,n.warm[8],.6*t);let s=Math.max(1,Math.round((2.2+u.beat*.9)*t*_*i));for(let t=-s;t<=s;t++){let r=Math.round(Math.sqrt(s*s-t*t));a(e,q.x-r,q.y+t,r*2+1,1,n.warm[10])}};if(an>1.6){let t=C.see(Z.x,0,Z.z).y,n=J.r/110;for(let r of[-1,1])D.lay(e,J.x+r*36*n,t+2*n,22*n,4.4*n,$(an,1.6,3.4)*(1-$(on,0,.1)));e.globalAlpha=$(an,1.6,3.4),O.draw(e,{...J,foot:t},[{...un,z:0,power:W*1.5},tr],f),e.globalAlpha=1,ie&&r===`aria`&&an>2.4&&O.stamp(ie)}if(A.update(u,(e,t)=>nt(e,t,1,26)),ir(),r===`aria`){let e=b?s:Math.round(s*.66);ie?.drawImage(k.raster.canvas,0,0,e,d,0,0,e,d)}let ar=k.built>.02&&k.built<.98&&Math.abs(k.built-st)>f*.004;if(st=k.built,an>2&&u.playing&&(ar?Math.random()<f*9:u.treble>.45&&Math.random()<f*2)){let e=Math.random()*c;nt(q.x+Math.cos(e)*J.r*.8,q.y+Math.sin(e)*J.r*.8,3+Math.floor(Math.random()*6),60)}ue.update(u,S.release>.3||ae.crash>.98),ue.draw(e,v,C,Z.z,n.cold[4]);for(let e of L)e.update(u,u.playing?.4+u.bass:.15,j,C,ec);j.step(f,w,{rise:10,fade:.3}),ct+=f,N&&(ct>.024||Math.abs(u.camera.speed)>.05)&&(ct=0,N.clearRect(0,0,s,p),j.draw(N,n.smoke)),e.globalAlpha=.4,e.drawImage(M,0,0),e.globalAlpha=1;for(let t of L)t.draw(e,C,ec,E.brass,rr);let or=w.at(Y.x+6,Y.y-48*_*Y.scale),Q=_*(Y.scale||1),sr={t:v,dt:f,strike:F,flow:w,spectrum:u.spectrum,playing:u.playing,progress:R,pointer:S.here?{x:(S.x-Y.x)/Q,y:(S.y-Y.y)/Q}:null,wind:Math.hypot(or.x,or.y),charge:S.charge,release:S.release,cross:r===`hands`,reach:null},cr=ae.crash;if(ae.update(sr),ae.crash>cr+.3&&(A.strum(ae.crash*4),G=Math.max(G,ae.crash*.55),nt(Y.x+70*Q,Y.y-40*Q,12,80)),se&&P){let t=R>.74&&!P.broken&&S.here,n={x:(ce-S.x)/_,y:(S.y-m)/_},r=$(R,.955,.975);se.update({...sr,strike:!1,pointer:t?n:null,wind:0,charge:0,release:0,reach:t?n:null,spectrum:T.spectrum(us*(1-r))}),t&&Math.abs(S.x-P.x)<P.half&&j.pour(S.x,S.y,f*1.6,7),rn(e,u)}let lr=e=>({...e,x:e.x-Y.x,y:e.y-Y.y}),ur={x:96*Q,y:-53*Q,z:2*Q,power:de.burning*1.3*ln,reach:62*Q},dr={x:40*Q,y:-44*Q,z:-16*Q,power:(1.15*U.burning+.25)*ln,reach:33*Q};if(Y.scale>0&&Y.scale<4){let{x:t,y:n,scale:r}=C.place(g-70*_,m-150*_,er+.7);e.globalAlpha=.34*y(ln)*$(4-Y.scale,0,2),e.drawImage(le,t,n,le.width*r,le.height*r),e.globalAlpha=1}ae.draw(e,Y,[lr(un),lr(tr),lr(nr),ur,dr],(.5+tn*.7)*ln,f,D),ie&&ae.stamp(ie),de.draw(e,u,C),nn(e,u);let ei=C.see(0,on,er-.35).y;te.update(u,ei,on>.4?u.level:0),ei>0&&ei<l-4&&te.draw(e,v,ei,$(on,0,.05)),nc={song:t,at:performance.now(),age:it,heat:W,hand:K,shown:H.shown,reached:lt,memory:T,pose:k.pose}}}},ic={"goldberg-aria":t,"goldberg-variation-1":r,"goldberg-variation-2":cn,"goldberg-variation-3":ct};export{ic as designs,rc as factory};