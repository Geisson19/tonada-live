import{C as p,D,E as J,F as Y,I as i,M as a,N as o,O as s,P as c,S as l,T as u,_ as d,a as f,c as e,d as m,f as h,i as g,k as _,l as v,o as y,s as b,t as x,u as S,v as C,w,y as T}from"./index-BZO4QZAP.js";import{t as E}from"./type-mesh-CwXamOXc.js";import{n as t,r as O,t as k}from"./type-round-B72KMRdz.js";import{i as A,n as j,o as M,r as N,s as P,t as F}from"./barrio-rig-CPZuxNA4.js";import{n as I,r as L,t as R}from"./barrio-crew-CpAlzT9U.js";import{n as z,t as B}from"./opening-CIAnw1Ei.js";var V=({wide:e})=>{let t={alphabet:`caps`,track:46,space:40};return e?[{...t,text:`TÚ NO`,x:.05,y:.187,width:.185,tall:.84},{...t,text:`METES`,x:.045,y:.32,width:.26,tall:.84},{...t,text:`CABRA`,x:.035,y:.476,width:.345,tall:.84}]:[{...t,text:`TÚ NO METES`,x:.05,y:.126,width:.86,tall:1.12,track:40},{...t,text:`CABRA`,x:.14,y:.186,width:.66,tall:.6}]},H=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y),U=1,W=4,G={wide:7.2,tall:5.4},K=16,q=`
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xy, 0., 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  spring(p, v, vec3(home.xy, 0.), 96., 9.5);
  handle(p, v, 2.6, 34. * unit);
  v.xy += airAt(p.xyz) * dt * 2.;
  v.z = 0.; p.z = 0.;
}`,n=`
float smoke(vec2 at){
  vec2 q = at / (40. * unit) + vec2(t * .2, t * .06);
  vec2 bend = vec2(cloud(q * .7 + 3.), cloud(q * .7 + 31.)) - .5;
  return cloud(q + bend * 1.8 + gust(at) * .4);
}`,ee=`uniform vec2 lamp; uniform float full, row;${n}
/* A scanner opens the word from left to right, and shuts it again when the song goes. */
float scan(vec2 at){
  float x = at.x / size.x / reach;
  return smoothstep(0., .16, (age - .2) * .85 - x) * (1. - smoothstep(0., .22, leave * 1.35 - x));
}
/* All the lines leave one lamp, so they fan out towards us. */
float lane(vec2 at){ return (at.y - lamp.y) / (lamp.x - at.x) * (lamp.x - size.x * reach * .5) / row; }
vec4 ink(vec2 at){
  /* As far as it would be in the plane of focus: on a scroll the camera flies past. */
  vec4 whole = body(at); float b = whole.r / project(vec3(at, 0.)).z;
  if (b <= .01) return vec4(0.);
  float near = b / (${K}. * unit), open = scan(at);
  /* Inwards from the sides of the stroke, and from its cut, which is known 2 units ahead. */
  float side = full - ${K}. + b / unit;
  float deep = min(side, whole.g > 0. ? 2. - whole.g : 20.), aa_ = .7 / (px * unit);
  float on_ = smoothstep(-aa_, aa_, deep);
  /* A hard roof: two flat slopes that meet in a ridge. It is always flatter than the lines are
     far apart, so a line bends, breaks at the edge and runs off the end, but never closes. */
  float roof = clamp(side / full, 0., 1.);
  float lift = min(2.7 + .9 * music.x + .3 * beat, 3.5) * (full / 7.4) * unit * open;
  float wave = (cloud(vec2(at.x * .012 / unit - t * .7, at.y * .03 / unit)) - .5) * .7;
  float plain = lane(at) + wave * (.35 + music.y);
  float smooth_ = plain + roof * lift / row;
  /* On a ridge the four pixels of a derivative disagree, so it is held to what a slope can give. */
  float pitch = clamp(length(vec2(dFdx(smooth_), dFdy(smooth_))) * row * px, .4, 1.8) / (row * px);
  float u = smooth_ + on_ * .5;
  float id = floor(u), f = abs(fract(u) - .5) / pitch / px;
  float seed_ = texelFetch(noise, ivec2(int(mod(id, 256.)), 17), 0).r;
  /* Lines keep their weight however far apart the slope pulls them. */
  float weight = mix(.16, .5 + .16 * music.x, on_) * unit * (full / 7.4);
  float line = 1. - smoothstep(weight - .5 / px, weight + .5 / px, f);
  float run = fract(at.x / size.x * 1.6 + t * (.5 + seed_ * .7) + seed_ * 7.);
  float pulse = pow(run, 14.) + .5 * pow(run, 4.);
  float s = smoke(at);
  /* Each slope is one flat facet: it takes the lamp whole or not at all. */
  vec2 g = slope(at, 1.2 * unit);
  float hot = smoothstep(-.15, .15, dot(-g, normalize(vec2(.8, -.6)))), down = clamp((at.y / size.y - .06) / tall_, 0., 1.);
  vec3 lit = mix(vec3(1.1, .3, .44), vec3(1.25, 1.02, 1.), .35 + .65 * down);
  vec3 tone = mix(vec3(.06, .72, 1.), lit, hot);
  tone = mix(tone, vec3(1.3, 1.2, 1.2), smoothstep(.86, 1., roof) * .8);
  tone = mix(vec3(1., .16, .34), tone, on_);
  float flash = exp(-sq(((age - .2) * .85 - at.x / size.x / reach - .05) * 16.));
  float power = mix(.6 * near * near * (.3 + s), 1.15, on_) * (1. + pulse * 1.3 + flash * 3.) * open;
  /* The edge of the cut itself, as thin as a wire. */
  float wire = on_ * (1. - smoothstep(.35, .35 + 1.4 * aa_, deep)) * .75;
  vec3 c = tone * power * max(line, wire) * mix(1., .74, smoothstep(.5, .72, s));
  vec3 face = mix(vec3(.012, .02, .1), vec3(.16, .008, .11), hot) * on_ * open;
  /* Between the lines the letter is ink, a hole in the evening. */
  float a = open * max(on_ * .96, near * near * .4);
  return vec4(c * 1.35 / exposure() + mix(vec3(.045, .004, .1) * a, face, on_) * (1. - line), max(a, min(line * power, 1.)));
}`,r={leaveSeconds:1.1,swarms(e){let{wide:t,w:n,h:r}=e,i=function(e){let t=b(V(e),e),n=new Map,r=new Map;for(let{letter:e,points:i}of t){let t=i.map(e=>e.y);n.set(e,Math.max(n.get(e)??0,...t)),r.has(e)||r.set(e,Math.min(...t))}let i=e.wide?e.h*.019:e.h*.003;return t.map(e=>{let t=r.get(e.letter)??0,a=e.points.every(e=>e.y<t),[o]=e.points;return{...e,points:e.points.map(t=>{let r=a?o.x+(t.x-o.x)*1.3:t.x,s=a?o.y+(t.y-o.y)*1.3-i:t.y;return{...t,x:r+((n.get(e.letter)??0)-s)*.2,y:s}})}})}(e),a=t?r/405:n/420;return[{as:`fluid`,z:e.wide?1.6:3,blend:`max`,seats:function(e,t,n){let r=[],i=(e,t)=>Math.atan2(t.y-e.y,t.x-e.x),a=({x:e,y:t},n,r)=>({x:e+Math.cos(n)*r,y:t+Math.sin(n)*r});for(let o of e){let{points:s,order:c,letter:l}=o,u=s.length-1,d=t(o),f={order:c,own:d},p=(e,t,n=1.25)=>r.push({...e,...f,angle:t,s:n,kind:U}),m=(e,t,i)=>{for(let o=n;o<i;o+=n)r.push({...a(e,t,o),...f});r.push({...a(e,t,i),...f})},h=(e,t,n,r)=>{m(e,t,n),p(a(e,t,n),t,r)},g=(e,t,n)=>{let[r,o]=[i(t,e),i(n,e)],s=Math.abs(Math.atan2(Math.sin(r-o),Math.cos(r-o)));if(s>2)return;if(s<1.1){h(e,r,d*.35,1.7),h(e,o,d*.35,1.7);return}let c=d*(1+Math.abs(Math.cos(s)))/Math.sin(s);for(let[t,n]of[[r,o],[o,r]]){m(e,t,c);let r=Math.sin(t-n)>0?n+Math.PI/2:n-Math.PI/2,i=c*Math.cos(t-r)-d;p(a(a(e,t,c),r,-i),r,1.2+Math.abs(Math.cos(s)))}};for(let{x:e,y:t}of s)r.push({x:e,y:t,...f});let _=e=>Math.abs(Math.PI-Math.abs((i(s[e-W],s[e])-i(s[e],s[e+W])+Math.PI*3)%(Math.PI*2)-Math.PI));for(let e=W;e<=u-W;e++){let t=_(e);t>2||e>W&&_(e-1)<=t||e<u-W&&_(e+1)<t||g(s[e],s[e-W],s[e+W])}if(H(s[0],s[u])<d*.3)continue;let v=Math.min(W,u),y=e.filter(e=>e!==o&&e.letter===l);for(let[t,r]of[[s[0],s[v]],[s[u],s[u-v]]]){let a=e=>H(e,t)<d*.6;if(s.some((e,r)=>a(e)&&Math.abs(r-s.indexOf(t))*n>d*2))continue;if(!y.some(e=>e.points.some(a))){h(t,i(r,t),d*.2);continue}let c=y.flatMap(n=>{let{points:r}=n,i=Math.min(W,r.length-1),a=e.indexOf(o)<e.indexOf(n);return[{other:n,first:a,at:r[0],next:r[i]},{other:n,first:a,at:r[r.length-1],next:r[r.length-1-i]}].filter(({at:e})=>H(e,t)<d*.3)});!y.some(e=>!c.some(t=>t.other===e)&&e.points.some(a))&&c.length===1&&c[0].first&&g(t,r,c[0].next)}}return r}(i,({word:e})=>(t?e<3?5.2:G.wide:e<3?4.3:G.tall)*a,.8*a),live:q,form:`uniform float full; void drop(out vec2 radii, out float angle, out float weight, out float extra){
          float half_ = kin.z / unit;
          radii = vec2((${K}. - full + half_) * unit); angle = 0.; weight = 1.; extra = 0.;
          if (kin.w > .5) {
            /* A cut has no body: it only says how far beyond it every point is. */
            float r = half_ * home.w; radii = vec2(r * unit); angle = kin.x; weight = .0001;
            extra = 2. + (float(gl_VertexID & 1) * 2. - 1.) * r;
          } }`,ink:`uniform float reach, tall_;${ee}`}]},tune({stage:{w:e,h:t,wide:n},f:r}){let i=Math.sin(r.t*.37)*.05;return{lamp:[e*(n?1.05:1.7),t*((n?.36:.13)+i*(n?1:.3))],full:n?G.wide:G.tall,row:(n?3.1:2.5)*(n?t/405:e/420),reach:n?.46:1,tall_:n?.44:.14}},spill:`uniform vec2 lamp;${n}
vec4 spill(vec2 at){
  /* What passes the word goes on through the smoke behind it. */
  vec2 d = lamp - at; float far_ = length(d);
  float grain_ = texelFetch(noise, ivec2(mod(at, 256.)), 0).r;
  vec2 stride = d / far_ * min(far_, 96. * unit) / 12.;
  vec3 sum = vec3(0.); float keep = 1.;
  for (int i = 0; i < 12; i++) { sum += printed(at + stride * (float(i) + grain_), 1.2).rgb * keep; keep *= .86; }
  float s = smoke(at), a = smoothstep(0., .5, printed(at, 5.).a) * .4;
  vec3 c = sum * (.012 + .075 * s * s) * (1. + music.x * .7) * vec3(1., .45, .7);
  return vec4(c + vec3(.05, .004, .09) * a, a);
}`},te=390/844,ne=({w:e,h:t,wide:n})=>n?1:Math.min(1,te*t/e),X=e=>e.wide?e.h/405:e.w*ne(e)/420,re=(e,t)=>.5+(t-.5)*ne(e),ie=(e,t)=>({...t,x:e.wide?t.x:re(e,t.x),width:t.width*ne(e)}),ae=e=>e.wide?1:6,oe=`
uniform float turn_;
float drawn(){ return clamp((age - .15) / 1.7, 0., 1.) * 1.06; }
float shown(float order, float own){ return smoothstep(0., .05, drawn() - order * .82 - own * .16); }
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  float layer_ = floor(seed.x * 3.), r = turn_ * unit * (.42 + .29 * layer_ + .1 * seed.y);
  /* Winding along the stroke and round the clock at once. */
  float a = kin.z * TAU * (9. + layer_) + t * (2.6 + layer_ * .5) + seed.w * .9;
  r *= 1. + .16 * music.x + .1 * sin(t * .9 + home.x * .05);
  vec2 way = vec2(cos(kin.x), sin(kin.x)), side = vec2(-way.y, way.x);
  vec3 to = home.xyz + vec3(way * cos(a) * r * .75 + side * sin(a) * r, 0.);
  spring(p, v, to, 620., 20.);
  handle(p, v, 3.4, 34. * unit);
  v.xy += airAt(p.xyz) * dt * 5.;
  p.w = shown(kin.y, kin.z) * (1. - smoothstep(0., .3, leave * 1.3 - seed.z * .5));
}`,se={leaveSeconds:1.1,tune:({stage:e})=>({unit:X(e),turn_:e.wide?8.4:5}),swarms(e){let t=ae(e),n=X(e),r=b([ie(e,{text:`DIABLA`,alphabet:`caps`,track:34,...e.wide?{x:.07,y:.325,width:.4,tall:1.06}:{x:.09,y:.126,width:.82,tall:.5}})],e),i=b([ie(e,{text:`SOY TU FANÁTICO`,alphabet:`caps`,track:40,space:62,...e.wide?{x:.075,y:.425,width:.392,tall:1}:{x:.1,y:.166,width:.8,tall:.78}})],e),a=g(r,e.wide?9e3:5200),o=g(r,e.wide?2600:1600,(t,r,i)=>{let a=(i*.618034%1-.5)*(e.wide?9:5.4)*n;t.x+=r.x*a,t.y+=r.y*a});return[{as:`light`,z:t,seats:a,live:oe,form:`
          void spark(out float radius, out float stretch, out vec3 c){
            float run_ = fract(kin.y * .8 + kin.z * .16 - t * .21), hot = exp(-run_ * 7.);
            radius = (.36 + .22 * seed.w) * unit; stretch = (3. + 3.8 * seed.z) * unit;
            vec3 gold = mix(vec3(1.5, .42, .05), vec3(1.6, .85, .24), seed.y);
            c = mix(gold, vec3(1.5, .34, .4), step(.8, seed.z)) * (.13 + .2 * seed.w * seed.w + hot * .46 + beat * .08) * p.w; }`},{as:`light`,z:t,seats:o,live:`uniform float turn_;
          float drawn(){ return clamp((age - .15) / 1.7, 0., 1.) * 1.06; }
          void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
          void live(inout vec4 p, inout vec4 v){
            vec2 way = vec2(cos(kin.x), sin(kin.x));
            spring(p, v, home.xyz + vec3(way * sin(t * 7. + seed.x * TAU) * 3. * unit, 0.), 300., 14.);
            handle(p, v, 2.6, 34. * unit);
            p.w = smoothstep(0., .05, drawn() - kin.y * .82 - kin.z * .16) * (1. - smoothstep(0., .3, leave * 1.3 - seed.z * .5));
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
            radius = (.4 + .5 * seed.w * seed.w) * unit; stretch = 1.2 * unit;
            c = vec3(1.6, .95, .38) * (.26 + .26 * music.w + beat * .2) * (.35 + sq(sin(t * (3. + 4. * seed.y) + seed.z * TAU))) * p.w; }`},{as:`light`,z:t,seats:g(i,e.wide?1050:760),live:`void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
          void live(inout vec4 p, inout vec4 v){
            vec2 way = vec2(cos(kin.x), sin(kin.x));
            spring(p, v, home.xyz + vec3(way * sin(t * 5. + seed.x * TAU) * unit + (seed.yz - .5) * .9 * unit, 0.), 260., 14.);
            handle(p, v, 2.6, 34. * unit);
            p.w = smoothstep(0., .1, (age - 1.3) / 1.2 * 1.1 - kin.y) * (1. - smoothstep(0., .3, leave * 1.3 - seed.z * .5));
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
            radius = (.55 + .45 * seed.w) * unit; stretch = .5 * unit;
            c = mix(vec3(1.5, 1.05, .7), vec3(1.5, .5, .62), seed.w) * (.45 + .75 * sq(sin(t * (2. + 3. * seed.y) + seed.z * TAU))) * p.w; }`},{as:`light`,z:t,seats:g(r,e.wide?1500:800),live:`void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, seed.x); v = vec4(0.); }
          void live(inout vec4 p, inout vec4 v){
            p.w += dt * (.45 + .6 * seed.y);
            if (p.w > 1.) {
              float a = (seed.z + floor(t * 5.) * .37) * TAU;
              p = vec4(home.xyz, 0.);
              v = vec4(vec2(cos(a), sin(a) - .35) * (24. + 92. * seed.w * (.5 + music.x)) * unit, 0., 0.);
            }
            v.xy += airAt(p.xyz) * dt * 4.; v.y += 92. * unit * dt; v.xyz *= exp(-dt * .8);
            handle(p, v, 1., 34. * unit);
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
            radius = (.34 + .34 * seed.w) * unit; stretch = min(length(v.xy) * .075, 11. * unit);
            float on_ = smoothstep(0., .1, (age - .4) / 1.7 - kin.y * .82) * (1. - smoothstep(0., .4, leave));
            c = mix(vec3(1.6, .8, .22), vec3(1.4, .36, .3), p.w) * sq(1. - p.w) * 1.5 * on_; }`}]},spill:`vec4 spill(vec2 at){
    vec4 near = printed(at, 3.); vec3 far = printed(at, 5.).rgb;
    /* A long exposure is made in the dark: the dusk dims where the light is written. */
    float shade = 1. - exp(-luma(printed(at, 4.).rgb) * 1.6 * exposure());
    return vec4(near.rgb * vec3(1., .5, .3) * .04 + far * vec3(1.1, .42, .36) * .16, shade * .82);
  }`},ce=[{letter:0,d:`M20 -16 C10 20 14 66 4 112`,girth:9.5,ends:[0,0],belly:.45},{letter:0,d:`M-22 6 C30 -14 86 6 80 50 C75 88 34 100 -14 92`,girth:11,ends:[0,0],belly:.52},{letter:1,d:`M112 14 C102 42 106 70 98 120`,girth:10,ends:[0,0],belly:.36},{letter:1,d:`M104 -12 C110 -8 116 -10 124 -20`,girth:5.4,ends:[0,0],belly:.4},{letter:2,d:`M156 -34 C140 14 146 58 134 90`,girth:10,ends:[0,.5],belly:.62},{letter:2,d:`M134 88 C152 100 176 98 206 78`,girth:9.5,ends:[.5,0],belly:.22},{letter:3,d:`M272 2 C226 -10 206 12 208 50 C210 90 240 106 284 90`,girth:10.5,ends:[0,0],belly:.5},{letter:3,d:`M190 52 C216 42 242 54 268 40`,girth:7,ends:[0,0],belly:.45},{letter:4,d:`M382 -26 C346 -14 296 -4 304 26 C312 52 372 44 370 74 C366 108 300 104 262 128`,girth:11.5,ends:[0,0],belly:.5}],le=404,ue=162;function de({w:e,h:t,wide:n}){let r=n?Math.min(e*.47/le,t*.42/ue):e*.9/le;return n?{k:r,tall:1.12,x:e*.035+22*r,y:t*.13+34*r*1.12}:{k:r,tall:.79,x:e*.05+22*r,y:t*.062+34*r*.79}}var fe=({h:e,wide:t})=>e*(t?.62:.49),pe=`
float poured(){ return smoothstep(0., 1., (age - .2 - kin.y * .75 - kin.z * .5) / .9); }
void born(inout vec4 p, inout vec4 v){
  p.xyz = vec3(home.x + sin(home.y * .06 / unit) * 16. * unit, pool + 6. * unit, 0.);
  p.w = kin.w > .5 ? seed.w * 1.1 : 0.; v = vec4(0.);
}
void live(inout vec4 p, inout vec4 v){
  float k = poured(), gone = smoothstep(0., .35, leave * 1.5 - (1. - kin.y) * .25 - seed.x * .15);
  if (kin.w > .5) {
    /* A drop swells on a thorn, lets go, and falls to the lagoon. */
    float life = fract(t * (.13 + .1 * seed.y) + seed.w);
    float hang = smoothstep(0., .62, life);
    if (life < .62) { p.xyz = vec3(home.xy + vec2(0., hang * hang * 7. * unit), 0.); v.xyz = vec3(0.); }
    else v.y += 520. * unit * dt;
    p.w = hang * smoothstep(pool + 2., pool - 4. * unit, p.y) * step(2.6, age) * (1. - gone);
    return;
  }
  vec3 to = vec3(home.xy, 0.);
  /* The metal is still liquid: slow waves run down the veins, the bass swells them. */
  to.x += sin(home.y * .045 / unit + t * 1.1) * 1.3 * unit;
  to.y += sin(home.x * .02 / unit - t * .8) * 2.2 * unit;
  if (gone > 0.) { v.y += gone * (500. + 500. * seed.x) * unit * dt; v.x *= exp(-dt * 2.); v.y *= step(p.y, pool + 30. * unit); }
  else spring(p, v, to, mix(3., 92., k), mix(3., 11., k));
  handle(p, v, 3.4 * (1. - gone), 30. * unit);
  v.z = 0.; p.z = 0.; p.w = k * (1. - smoothstep(.6, 1., leave));
}`,me=`
void drop(out vec2 radii, out float angle, out float weight, out float extra){
  float r = home.z;
  if (kin.w > .5) {
    r *= p.w; angle = 1.5708; radii = vec2(r * (1. + min(v.y / (150. * unit), 1.6)), r);
  } else {
    r *= p.w * (1. + .11 * sin(home.w * 46. - t * 2.6) + music.x * .2 * sin(home.w * 23. - t * 5.) + beat * .07);
    angle = 0.; radii = vec2(r);
  }
  extra = r; weight = r > .2 ? 1. : 0.;
}`,he=`
float skin(vec2 at){
  vec4 b = body(at);
  float h = clamp(b.r / max(b.g, .01), 0., 1.);
  return b.g * sqrt(max(1. - sq(1. - h), 0.));
}
/* What stands around the metal: ink and violet overhead, the hot line of the dusk, the cyan bay. */
vec3 around(vec2 d){
  /* Upright veins look sideways, so the horizon leans: they get their own share of sky and sea. */
  float y = d.y * .86 + d.x * .62 + (cloud(d * 1.6 + vec2(t * .05, 0.)) - .5) * .22;
  vec3 c = mix(vec3(.62, .5, 1.) * .75, vec3(.03, .008, .09), smoothstep(-1., -.52, y));
  c = mix(c, vec3(.3, .03, .34), smoothstep(-.45, -.16, y));
  c = mix(c, vec3(1.5, .13, .22), smoothstep(-.2, -.05, y));
  c = mix(c, vec3(2.3, 1.35, 1.25), smoothstep(-.05, .015, y));
  c = mix(c, vec3(.012, .01, .07), smoothstep(.02, .05, y));
  c = mix(c, vec3(.02, .34, .52), smoothstep(.12, .5, y));
  c = mix(c, vec3(.35, 1.25, 1.35), smoothstep(.5, .84, y));
  return c;
}
vec4 ink(vec2 at){
  vec4 b = body(at);
  if (b.r <= .001) return vec4(0.);
  float w = max(.6, 1.4 / px), deep = skin(at);
  vec2 g = vec2(skin(at + vec2(w, 0.)) - skin(at - vec2(w, 0.)), skin(at + vec2(0., w)) - skin(at - vec2(0., w))) / (2. * w);
  g += ripple(at).yz * .9;
  vec2 q = at / (30. * unit) + vec2(0., t * .12);
  g += (vec2(cloud(q), cloud(q + 40.)) - .5) * .34;
  vec3 n = normalize(vec3(-g, .8));
  vec3 r = reflect(vec3(0., 0., -1.), n);
  vec3 c = around(vec2(r.x + (at.x / size.x - .25) * .3, r.y + view.y * .002));
  /* The real bay, so that lanterns and clouds slide over it. */
  c += haze(at + r.xy * vec2(150., 110.) * unit, 1.5) * .55;
  float rim = 1. - n.z;
  c = mix(c, vec3(.9, .16, .4), smoothstep(.62, .95, rim) * .45);
  /* Drops that touch hide a part of the sky from each other. */
  c = deepen(c, at, crease(at, 2. * unit));
  /* Two lamps: the low sun, and whoever is looking. */
  vec3 sun = normalize(vec3(-.35, -.55, .75));
  c += vec3(1.6, 1.45, 1.5) * pow(max(dot(n, sun), 0.), 90.) * 2.;
  vec2 m = (mouse.xy - at) / (90. * unit);
  c += vec3(1., .5, .6) * pow(max(dot(n, normalize(vec3(m, .7))), 0.), 40.) * touch.x * 1.2 * exp(-dot(m, m) * .5);
  /* A glint walks through the whole word with the music. */
  float walk = fract(t * .11) * 1.7 - .35, lane = (at.x + at.y * .5) / size.x;
  c += vec3(1.3, 1.2, 1.4) * exp(-sq((lane - walk) * 26.)) * smoothstep(.25, .8, n.z) * (.5 + music.z);
  float edge = smoothstep(0., 1.8 / px, b.r);
  return vec4(c / exposure() * 1.35, 1.) * edge;
}`,ge={leaveSeconds:1.2,swarms(e){let{k:t}=de(e),n=function(e){let{k:t,x:n,y:r,tall:i}=de(e);return ce.map(e=>({...e,...f(y(e.d,.5).map(e=>({x:n+e.x*t,y:r+e.y*t*i,angle:0})),0,e.letter),order:e.letter/4}))}(e),r=n.reduce((e,t)=>e+t.length,0),i=[],a=[],o=0;for(let{points:e,length:s,girth:c,ends:l,belly:u=.5,order:d}of n){let n=Math.ceil(s/t*1.25);for(let a=0;a<n;a++){let f=a/(n-1),p=e[Math.round(f*(e.length-1))],m=f<u?f/u:(1-f)/(1-u),h=f<u?l[0]:l[1],g=h+(1-h)*Math.sin(m*Math.PI/2)**1.25;i.push({x:p.x,y:p.y,z:Math.max(.4,c*1.18*g)*t,s:(o+f*s)/r,own:f,order:d})}o+=s;let f=e[0].y>e[e.length-1].y?e[0]:e[e.length-1];for(let e=0;e<2;e++)a.push({x:f.x,y:f.y-t,z:(2.3+e*.7)*t,order:d,kind:1})}return[{as:`fluid`,z:e.wide?1:3,blend:`max`,seats:[...i,...a],live:`uniform float pool;${pe}`,form:me,ink:he}]},tune:({stage:e})=>({pool:fe(e)}),spill:`uniform float pool;
  vec4 spill(vec2 at){
    /* The lagoon keeps a stretched, broken image of the word; the sky takes a breath of its glow. */
    float down = at.y - pool;
    vec4 near = printed(at, 4.);
    vec3 c = near.rgb * .1 * vec3(1., .5, .9);
    if (down < 0.) return vec4(c, 0.);
    float wave = cloud(vec2(at.x * .03 / unit, down * .22 / unit - t * .9)) - .5;
    vec4 l = printed(vec2(at.x + wave * (10. + down * .5), pool - down * 1.7), 1.6);
    float fade = exp(-down / (80. * unit)) * smoothstep(0., 5., down);
    return vec4(c + l.rgb * fade * .5, l.a * fade * .3);
  }`},_e=(e,t,n,r,i,a)=>Array.from({length:13},(o,s)=>{let c=(i+(a-i)*s/12)*Math.PI/2;return[e+Math.cos(c)*n,t+Math.sin(c)*r]}).flat(),et={S:[46,[..._e(23,26,21,24,-.25,-2.9),..._e(23,74,21,24,-1.1,1.85)]],H:[46,[2,0,2,100],[44,0,44,100],[2,49,44,49]],E:[40,[40,2,2,2,2,98,40,98],[2,49,34,49]],D:[46,[2,2,18,2,..._e(18,28,26,26,-1,0),..._e(18,72,26,26,0,1),2,98,2,2]],O:[46,[..._e(23,26,21,24,-2,0),..._e(23,74,21,24,0,2),2,26]],N:[48,[2,100,2,0,46,100,46,0]],"'":[8,[5,0,3,22]],T:[46,[0,2,46,2],[23,2,23,100]],G:[47,[..._e(23,26,21,24,-.3,-2),..._e(23,74,21,24,2,0),44,60,32,60]],I:[4,[2,0,2,100]],V:[48,[0,0,24,100,48,0]],A:[48,[0,100,24,0,48,100],[9,68,39,68]],F:[40,[2,100,2,2,40,2],[2,49,33,49]]},tt=[`SHE DON'T`,`GIVE A FO`],nt=19,rt=-.13,it=(e,t,n)=>{let r=1/0;for(let i=0;i+3<e.length;i+=2){let[a,o,s,c]=[e[i],e[i+1],e[i+2],e[i+3]],[l,u]=[s-a,c-o],d=((t-a)*l+(n-o)*u)/(l*l+u*u||1),f=Math.max(0,Math.min(1,d));r=Math.min(r,(t-a-l*f)**2+(n-o-u*f)**2)}return Math.sqrt(r)};function at({w:e,h:t,wide:n}){let r=n?7.6:6,i=n?t/405:e/420,a=Y(41),[o,s]=(n?[.045,.45]:[.05,.955]).map(t=>t*e),[c,l]=(n?[.13,.425]:[.077,.188]).map(e=>e*t),u=(l-c)/(tt.length+.2),d=[],f=[],p=[],m=[];return tt.forEach((e,t)=>{let l=[...e].map(e=>e===` `?null:et[e]),h=l.reduce((e,t)=>e+(t?t[0]+nt:22),-19),[g,_]=[(s-o)/(h+r*2),u/(100+r)],v=c+t*u*1.2+r*_/2,y=1.75*i/g,b=_/g*.92,x=r;l.forEach((s,c)=>{if(!s){x+=22;return}let[l,...u]=s,h=u.map(e=>e.map((e,t)=>t%2?e*b:e)),S=(t+(c+a()*.4)/e.length)/tt.length,C=(e,n,r=0)=>({x:o+(x+e)*g+(n-50)*_*rt,y:v+n*_,s:n/100,angle:Math.round((x+e)/y)+t*300,order:S,own:r});for(let e=-r;e<=l+r;e+=y){let t=t=>h.some(n=>it(n,e,t*b)<r),o=-r*2;for(;o<100+r*2;){for(;o<100+r*2&&!t(o);)o+=1.5;let s=o;for(;s<100+r*2&&t(s);)s+=1.5;if(s-o<3)o=s+1.5;else{p.push(C(e,o)),m.push(C(e,s));for(let t=o;t<s;){let r=Math.min(s-t,9+a()**1.6*46),o=Math.max(1,Math.round(r*_/(4.2*i)));for(let n=0;n<o;n++)d.push(C(e,t+(n+.5)/o*r,Math.max(r/o,3)*_*.92));a()<(n?.62:.3)&&f.push(C(e,t+r-1)),t+=r+(a()<.4?n?2.6:1.2:.6)}o=s}}}x+=l+nt})}),{held:d,beads:f,tops:p,lows:m,rest:Array.from({length:n?170:26},()=>({x:a()*(s+.08*e),y:a()*l*1.6,s:a()}))}}var ot=`
uniform float lean, count;
float dice(float n){ return fract(sin(n * 91.7) * 4375.5); }
void born(inout vec4 p, inout vec4 v){
  p = vec4(home.xyz, 0.); p.y = -size.y * (.2 + .3 * seed.x); p.x += (p.y - home.y) * lean; v = vec4(0.);
}
void live(inout vec4 p, inout vec4 v){
  vec3 seen = project(p.xyz); vec2 d = seen.xy - mouse.xy; float r = dot(d, d);
  if (age < .3 + kin.y * .55 + seed.z * .3) { v = vec4(0.); return; }
  if (p.w < .5) {
    /* Time stops for it: it brakes within a finger's breadth and hangs there, shivering. */
    float sway = (sin(t * 1.7 + kin.x * .21) * .7 + sin(t * 31. + seed.y * 40.) * music.x * .55) * unit;
    float left = home.y + sway - p.y, want = clamp(left * 24., -260. * unit, 820. * unit);
    v.y += (want - v.y) * (1. - exp(-dt * 34.));
    v.x = v.y * lean + (home.x + (p.y - home.y) * lean - p.x) * 9.;
    if (abs(left) < 6. * unit) {
      float sweep = exp(-r / sq(19. * unit)) * touch.x * min(length(mouse.zw) / (260. * unit), 1.);
      /* Held down, the pointer runs the rain backwards. */
      float hold = touch.y * exp(-r / sq(40. * unit));
      v.xy += vec2(-d.x * 3., -330. * unit) * hold * (.4 + seed.x);
      vec2 e = seen.xy - epicentre; float burst = kick * exp(-dot(e, e) / sq(52. * unit));
      if (sweep > .22 + .5 * seed.y) { p.w = 1.; v.xy = mouse.zw * (.16 + .2 * seed.x) + vec2(0., 60. * unit); }
      if (burst > .12 + .3 * seed.y) { p.w = 1.; v.xy = e / (length(e) + 1.) * burst * 420. * unit + vec2(0., -120. * unit * seed.x); }
      /* On the beat some columns let go, and the next drops are already on their way. */
      if (playing > .5 && beat > .7 && age > 2.6 && dice(kin.x * 1.7 + count * 5.3) < .05 + .07 * music.x) { p.w = 1.; v.y = 90. * unit; }
    }
    if (leave > .05 + .4 * dice(kin.x)) p.w = 1.;
  } else {
    p.w += dt;
    v.y += 1150. * unit * dt; v.x *= exp(-dt * 1.2);
    if (p.w > 1.34 + .16 * seed.z && leave <= 0.) {
      p.w = 0.; p.y = home.y - (90. + 80. * seed.x) * unit; p.x = home.x + (p.y - home.y) * lean; v = vec4(0., 760. * unit, 0., 0.);
    }
  }
}`,st=`
vec3 tone(){
  vec3 high = vec3(.93, .87, 1.), blue = vec3(.36, .3, 1.), violet = vec3(.62, .2, 1.);
  return mix(high, mix(blue, violet, seed.y), smoothstep(-.05, .85, home.w + (seed.x - .5) * .3));
}`,ct={leaveSeconds:1.1,key:{from:[.3,-.8,.5],color:[.92,.88,1]},swarms(e){let{held:t,beads:n,tops:r,lows:i,rest:a}=at(e);return[{as:`fluid`,seats:t,live:ot,blend:`max`,form:`void drop(out vec2 radii, out float angle, out float weight, out float extra){
          float fast = clamp(v.y / (700. * unit), 0., 1.);
          /* On a phone a thread needs more body to be more than a row of single pixels. */
          float fat = size.x > size.y ? 1. : 1.4;
          radii = vec2(mix(1.25 + .35 * seed.x, .9, fast) * fat * unit, mix(kin.z * 1.12 + .8 * unit, max(kin.z, 9. * unit), fast));
          angle = -atan(v.x * step(60. * unit, v.y), max(v.y, 60. * unit)) + (1. - fast) * ${Math.atan(.13).toFixed(3)};
          weight = .62 + .6 * fract(sin(kin.x * 303.) * 4375.5); extra = clamp(home.w, 0., 1.); }`,ink:`vec4 ink(vec2 at){
          vec4 b = body(at);
          float thick = b.r / unit;
          float a = smoothstep(.06, .3, thick);
          if (a < .01) return vec4(0.);
          vec2 up = slope(at, .5); float steep = length(up); vec2 n = up / max(steep, .001);
          /* Every thread is a lens: the street stands in it sideways, one edge dark, one lit by the moon. */
          vec3 through = scenery(at + n * 13. * unit) * .7 + haze(at - n * 30. * unit, 3.) * .5;
          float h_ = b.g, core = smoothstep(.45, .95, thick);
          vec3 deep = mix(vec3(.3, .24, 1.), vec3(.42, .07, .95), smoothstep(.35, 1., h_));
          vec3 pale = mix(vec3(.86, .82, 1.), vec3(.74, .5, 1.), smoothstep(.3, 1., h_));
          float edge = smoothstep(-.2, .9, -n.x) * smoothstep(.15, .7, steep);
          /* Light runs down the threads, as if the rain still remembered falling. */
          float lane = floor(at.x / (1.75 * unit) + at.y * .13 / 1.75);
          float run = pow(.5 + .5 * sin(at.y / unit * .16 - t * 3.1 + lane * 2.4), 8.);
          vec3 c = through * .45 + deep * (.16 + .5 * edge) + pale * core * (.34 + .75 * run + .3 * music.y) + vec3(1.) * edge * core * .5;
          c *= 1. + beat * .25;
          return vec4(c / max(1., exposure() * .85), 1.) * a;
        }`},{as:`light`,seats:n,live:ot,form:`${st}
        void spark(out float radius, out float stretch, out vec3 c){
          float fast = length(v.xy) / (600. * unit), big = pow(seed.w, 9.);
          radius = (.8 + .4 * seed.x + 1.2 * big) * unit; stretch = min(fast * 13., 15.) * unit;
          float blink_ = .55 + .45 * sin(t * (1. + 3. * seed.z) + seed.y * 40.);
          c = tone() * (.5 + 1.5 * big * blink_ + music.z * blink_ * .8) / (1. + fast * 1.6);
        }`},{as:`light`,seats:e.wide?r:r.filter((e,t)=>t%3==0),live:`void born(inout vec4 p, inout vec4 v){}
          void live(inout vec4 p, inout vec4 v){
            float pace = 1.3 + seed.x, n = t * pace + seed.y * 9., k = fract(n), turn = fract(sin(floor(n) * 12.7 + seed.z * 90.) * 437.5);
            vec2 out_ = vec2((turn - .5) * 46., -34. - 30. * fract(turn * 7.)) * unit;
            float s_ = k / pace;
            p.xyz = home.xyz + vec3(out_ * s_ * 2.2 + vec2(0., 190. * s_ * s_ * unit), 0.);
            v.xy = out_ + vec2(0., 190. * s_ * unit);
            p.w = step(fract(turn * 13.), .55) * (1. - k) * smoothstep(1.6, 2.2, age) * (1. - smoothstep(0., .2, leave));
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = (.35 + .4 * seed.w) * unit; stretch = 1.1 * unit; c = vec3(.8, .75, 1.) * p.w * (.55 + music.z); }`},{as:`light`,seats:i.filter((t,n)=>n%(e.wide?4:9)==0),live:`void born(inout vec4 p, inout vec4 v){}
          void live(inout vec4 p, inout vec4 v){
            float k = fract(t * (.16 + .16 * seed.x) + seed.y), fall = max(k - .62, 0.) / (.16 + .16 * seed.x);
            p.xyz = home.xyz + vec3(0., (3. * smoothstep(0., .6, k) + 420. * fall * fall) * unit, 0.);
            v.xy = vec2(0., 840. * fall * unit);
            p.w = smoothstep(0., .4, k) * (1. - smoothstep(.1, .5, fall)) * smoothstep(1.8, 2.6, age) * (1. - smoothstep(0., .2, leave));
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = (.8 + .7 * seed.w) * unit; stretch = min(length(v.xy) * .016, 9. * unit); c = vec3(.66, .55, 1.) * p.w * 1.1; }`},{as:`light`,seats:a,live:`void born(inout vec4 p, inout vec4 v){}
          void live(inout vec4 p, inout vec4 v){
            float fall = size.y * .72, k = fract(home.w + t * (1. + .5 * seed.x) * 520. * unit / fall);
            p.xyz = vec3(home.x + (k - .5) * fall * ${rt}, k * fall - 10. * unit, -30. * unit);
            v.xy = vec2(${rt}, 1.) * 520. * unit;
            p.w = smoothstep(.3, .9, age) * (1. - leave) * (1. - smoothstep(.8, 1., k));
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = .42 * unit; stretch = (5. + 6. * seed.y) * unit; c = vec3(.45, .4, 1.) * p.w * (.35 + .3 * seed.z); }`}]},tune({f:e,stage:t}){let n=t.wide?.4:.2,{x:r,y:i,dolly:a,speed:o}=e.camera;return{lean:rt,count:e.beats%4096,view:[r*n,i*n,a,o]}},spill:`vec4 spill(vec2 at){
    vec3 far = printed(at, 5.).rgb, near = printed(at, 3.).rgb;
    /* The letters lie in the wet road, stretched towards us. */
    float road = smoothstep(size.y * .62, size.y * .8, at.y);
    vec3 mirror = printed(vec2(at.x + sin(at.y * .5 + t * 2.) * 1.5, size.y * (.44 - (at.y / size.y - .62) * .9)), 2.).rgb;
    return vec4(near * .06 + far * .2 + mirror * road * .16, 0.);
  }`},lt={wide:7.4,tall:4.3};function ut(e){let t={alphabet:`caps`,track:27};return(e.wide?[{...t,text:`ECLIPSE`,x:.055,y:.245,width:.425,tall:.86},{...t,text:`SOLAR`,x:.055,y:.437,width:.366,tall:.86}]:[{...t,text:`ECLIPSE`,x:.085,y:.112,width:.83,tall:.44},{...t,text:`SOLAR`,x:.085,y:.171,width:.83,tall:.36}]).map(t=>ie(e,t))}var dt=new WeakMap;function ft(e){let t=dt.get(e);if(t)return t;let n=b(ut(e),e).filter(e=>e.letter===8)[0],r=n.points.map(e=>e.x),i=n.points.map(e=>e.y),[a,o]=[Math.min(...r),Math.max(...r)],[s,c]=[Math.min(...i),Math.max(...i)],l={x:(a+o)/2,y:(s+c)/2,r:(c-s)/2,letter:8};return dt.set(e,l),l}var pt=`
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  spring(p, v, home.xyz, 190., 13.);
  handle(p, v, 1.5, 30. * unit);
  v.z = 0.; p.z = 0.;
}`,mt=`
uniform float body_;
void drop(out vec2 radii, out float angle, out float weight, out float extra){
  /* Each letter closes over the sun in its turn, and lets it out again when the song goes. */
  float shut = smoothstep(0., .55, age - .1 - kin.y * .7) * (1. - smoothstep(.1, .8, leave * 1.2 - seed.x * .2));
  float r = (kin.w > .5 ? kin.z : body_ * unit) * shut;
  radii = vec2(r + 34. * unit); angle = 0.; extra = 0.;
  weight = shut > .01 ? 1. : 0.;
}`,ht=`
uniform vec4 moon_;
vec4 ink(vec2 at){
  float b = body(at).r;
  if (b <= .01) return vec4(0.);
  float reach = 34. * unit;
  /* e: distance from the edge of the black, negative inside it. */
  float e = reach - b;
  float soft_ = .75 / px * 1.4;
  vec2 g = -slope(at, 1.6 * unit);
  vec2 n = g / max(length(g), .05);
  float lit = max(e, 0.) / unit;

  /* Every ray leaves one point of the edge, so the noise is read there and stays the same along it. */
  vec2 root = at - n * e;
  float strands = cloud(root / (3.1 * unit) + n * t * .05);
  float plumes = cloud(root / (15. * unit) + 40. + t * .035);
  float wind = cloud(vec2(dot(root, vec2(-n.y, n.x)) / (9. * unit), lit * .06 - t * .22));
  float far = mix(3.4, 17., smoothstep(.36, .66, plumes)) * (.65 + strands * .8);
  /* What moves the air also combs the corona. */
  far *= 1. + .5 * music.x + beat * .35 + min(length(gust(at)), 1.5) * .7;

  /* The sun wanders behind the word: the edges close to it burn hardest. */
  float walk = size.x * mix(-.02, .56, .5 - .5 * cos(t * .23));
  float here = exp(-sq((at.x - walk) / (74. * unit)));
  float round_ = exp(-sq(length(at - moon_.xy) / (moon_.z * 2.2)));
  float heat = .5 + here * 1.1 + round_ * .75;

  float hot = exp(-lit * 1.15);
  float inner = exp(-lit / (2.2 + far * .16));
  float outer = exp(-lit / far) * smoothstep(.25, .75, wind * .6 + strands * .5);
  vec3 c = vec3(1.2, 1.25, 1.3) * hot * 2.3
    + vec3(.42, .95, 1.25) * inner * 1.15
    + mix(vec3(.2, .62, 1.2), vec3(.78, .3, 1.25), smoothstep(1.5, 15., lit)) * outer * 1.05;
  /* Prominences: loops of pink fire standing on the edge. */
  float flame = smoothstep(.61, .7, cloud(root / (5.5 * unit) + vec2(t * .07, 9.))) * exp(-sq((lit - 2.2) / 1.9));
  c += vec3(1.5, .3, .85) * flame * 1.3;

  /* First light: one bead, where the black is thinnest. */
  vec2 at_ = moon_.xy + moon_.z * vec2(cos(-.75), sin(-.75));
  float bead = length(at - at_) / unit, blink = .55 + .45 * sin(t * .7) + beat * .5;
  c += vec3(1.3, 1.35, 1.4) * (exp(-bead * .55) * 3. + exp(-abs(at.y - at_.y) / unit * 1.4 - abs(at.x - at_.x) / unit * .11) * .8) * blink;

  float shown_ = smoothstep(.15, 1.3, age) * (1. - smoothstep(.55, 1., leave));
  c *= heat * shown_ * smoothstep(34., 22., lit) / exposure();
  float black = 1. - smoothstep(-soft_, soft_, e);
  /* The sky goes darker round an eclipse; without that the light would drown in a bright one. */
  float dusk = exp(-lit / 9.) * .74 * shown_;
  /* Not quite nothing: the dark side has its own seas and craters. */
  float seas = cloud(at / (6. * unit)) - .42;
  vec3 night = vec3(.005, .006, .02) + vec3(.02, .014, .06) * max(seas, 0.) * 2. + vec3(.05, .16, .3) * exp(e / unit * .9) * .25 * heat;
  return vec4(c * (1. - black) + night * black, max(black, dusk));
}`,gt={leaveSeconds:1.2,tune({stage:e}){let{x:t,y:n,r}=ft(e);return{unit:X(e),body_:e.wide?lt.wide:lt.tall,moon_:[t,n,r,0]}},swarms(e){let t=ae(e),n=ft(e),r=b(ut(e),e).filter(e=>e.letter!==n.letter),i=X(e),a=r.reduce((e,t)=>e+t.length,0)/i,o={x:n.x,y:n.y,order:.72,own:n.r+3*i,kind:1};return[{as:`light`,z:t,seats:g(r,e.wide?900:520),live:`void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, seed.x); v = vec4(0.); }
          void live(inout vec4 p, inout vec4 v){
            p.w += dt * (.22 + .3 * seed.y);
            if (p.w > 1.) { float a = seed.z * TAU + floor(t * 3.) * 2.4; p = vec4(home.xy + vec2(cos(a), sin(a)) * 7. * unit, 0., 0.); v = vec4(cos(a), sin(a), 0., 0.) * (8. + 20. * seed.w) * unit; }
            v.xy += airAt(p.xyz) * dt * 3.5 + vec2(sin(t + seed.x * TAU), cos(t * .8 + seed.y * TAU)) * 9. * unit * dt;
            handle(p, v, .8, 44. * unit);
            v.xyz *= exp(-dt * .9);
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = (.45 + .55 * seed.w * seed.w) * unit; stretch = min(length(v.xy) * .03, 6. * unit);
          float on_ = smoothstep(.8, 2., age) * (1. - smoothstep(0., .5, leave));
          c = mix(vec3(.5, .95, 1.2), vec3(1., .45, 1.2), seed.z) * sin(p.w * 3.14159) * on_ * (.7 + beat); }`},{as:`fluid`,z:t,blend:`max`,seats:[...g(r,a/1.7),o],live:pt,form:mt,ink:ht}]},spill:`vec4 spill(vec2 at){
    vec3 near = printed(at, 3.).rgb, far = printed(at, 5.).rgb;
    /* The light goes round the black and never over it. */
    float open_ = 1. - smoothstep(.8, .97, printed(at, 0.).a);
    return vec4((near * .1 + far * .3) * vec3(.7, .8, 1.15) * open_, 0.);
  }`},_t=`M82 14 C70 -6 50 -6 34 4 C8 20 -4 52 6 80 C16 106 56 108 70 82 C74 74 74 66 72 60`,en=`M72 60 C62 58 54 58 46 60`,tn=`M72 60 C74 82 80 98 92 97 C102 95 100 62 114 53 C98 56 96 101 119 101 C142 100 142 55 122 51 C116 50 112 52 110 55 C126 72 150 70 162 52 C178 30 196 4 184 -3 C170 -6 166 50 170 80 C173 102 188 102 197 84 C212 56 238 6 226 -3 C212 -8 210 56 210 102 C210 140 218 156 226 140 C232 122 222 106 212 99 C230 100 244 76 254 50 C250 68 247 84 250 94 C255 105 267 98 273 86 C281 72 287 58 292 46 C292 62 316 78 308 93 C302 104 284 103 279 93 C292 104 314 98 324 82 C335 62 342 34 344 8 C339 40 334 70 336 90 C340 104 354 101 362 86 C370 66 384 48 403 54 C379 44 364 64 366 82 C369 105 394 101 402 60 C403 56 404 52 404 50 C400 70 398 88 404 96 C413 105 426 94 436 78 C464 30 524 -52 624 -78`,nn=`M323 45 C336 41 352 42 367 38`,rn={x:257,y:22},an={x:40,y:46},on={x:344,y:6};function sn(e,t){let n=y(e,.5),r=[0];for(let e=1;e<n.length;e++){let t=Math.hypot(n[e].x-n[e-1].x,n[e].y-n[e-1].y);r.push(r[e-1]+t/Math.sqrt(.16+Math.max(0,n[e].y)/90))}let i=r[r.length-1],a=Math.max(2,Math.round(n.length*.5/t)),o=0;return Array.from({length:a},(e,t)=>{let s=t/(a-1);for(;o<r.length-1&&r[o]<s*i;)o++;return{...n[o],u:s}})}var cn=`
/* kin.y: when the ball was here, as a share of the whole flight. */
float head(){ return clamp((age - .15) / 2., 0., 1.) * 1.02; }
float near(float u){ return mix(1., .24, smoothstep(.9, 1., u)); }
float gone(float u){ return smoothstep(0., .25, leave * 1.25 - u); }
/* The lamp keeps flashing: the shot is played again and again along the balls it has left. */
float again(float u){
  float at_ = fract(t * .2 - .35) * 1.5, behind = at_ - u;
  return step(0., behind) * exp(-behind * 16.) * smoothstep(2.4, 3., age);
}`,ln=`${cn}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  vec3 to = home.xyz;
  if (kin.w > .5 && kin.w < 1.5) to.y -= abs(sin(t * 2.3)) * 7. * unit * (.3 + music.x);
  spring(p, v, to, 130., 9.);
  handle(p, v, 2.2, 34. * unit);
  float pop = step(kin.y, head()) * (1. - gone(kin.y));
  p.w += (pop - p.w) * (1. - exp(-dt * 20.));
}`,un=`${cn}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float lit_ = again(kin.y);
  a *= kin.z * near(kin.y) * unit * p.w * (1. + lit_ * .16 + beat * .05);
  /* Every exposure caught the ball a little further round. */
  tint = vec3(kin.y * 46. + t * .6 + lit_ * 5., kin.y, seed.x); glow = lit_;
}`,dn=`
vec3 finish(vec3 load, vec3 n, float lit_, vec2 at){
  mat3 roll = mat3(1.); float a = load.x, c0 = cos(a), s0 = sin(a);
  roll = mat3(c0, s0, 0., -s0, c0, 0., 0., 0., 1.) * mat3(1., 0., 0., 0., c0, s0, 0., -s0, c0);
  vec3 b = roll * normalize(on);
  /* Dimples in rows round the ball, each row shifted by half a step. */
  float row = acos(clamp(b.z, -1., 1.)) / 3.14159 * 7., line = floor(row);
  float many = max(3., floor(14. * sin((line + .5) / 7. * 3.14159)));
  float turn_ = (atan(b.y, b.x) / TAU + .5) * many + mod(line, 2.) * .5;
  vec2 cell = vec2(fract(turn_), fract(row)) - .5;
  float pit = smoothstep(.46, .3, length(cell));
  vec3 m = normalize(n + vec3(cell.x, cell.y, 0.) * pit * .9);
  float lamp = max(dot(m, key.xyz), 0.), round_ = max(n.z, 0.);
  vec3 dusk = mix(vec3(.2, .5, .95), vec3(.55, .22, 1.), smoothstep(.1, .9, load.y));
  vec3 c = vec3(.98, .97, 1.) * lamp * 1.25 + dusk * (.2 + .3 * (1. - round_)) * (1. - pit * .35);
  c *= mix(.34, 1., smoothstep(.0, .5, round_));
  c += vec3(1.1) * pow(max(dot(m, normalize(key.xyz + vec3(0., 0., 1.))), 0.), 34.) * .7;
  c += vec3(.75, 1., 1.2) * lit_ * (.35 + lamp * .9);
  shine_ = lit_;
  return c / max(1., exposure() * .72);
}`,fn=`${cn}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  bool flag = kin.w > 3.5;
  if (flag) {
    /* A pennant on the mast of the t, in seven strips that hand the wind on. */
    float i = home.w, up = smoothstep(1.9, 2.3, age) * (1. - gone(.7));
    if (i < 0.) a *= vec3(.55, 10., .55) * unit * up;
    else {
      a *= vec3(2.3, 6.6 * (1. - i * .92), .4) * unit * up;
      a.x += i * 25. * unit * up; a.z += sin(i * 5. - t * 5.) * 3. * i * unit; a.y += sin(i * 4. - t * 4.4) * 1.6 * i * unit;
    }
    tint = vec3(i < 0. ? 2. : 3., i, 0.); glow = 0.;
    return;
  }
  float on_ = step(kin.y * .25, head()) * (1. - gone(kin.y * .3));
  bool iron = kin.w > 2.5;
  mat3 m = turnZ(kin.x);
  a *= (iron ? vec3(2.4, 4.6, 1.8) : vec3(kin.z, .42 + .22 * a.x, .4)) * vec3(iron ? unit : 1., unit, unit) * on_;
  a = m * a; n = m * n;
  tint = vec3(iron ? 1. : 0., kin.y, a.x); glow = again(kin.y * .2);
}`,pn=`
vec3 finish(vec3 load, vec3 n, float lit_, vec2 at){
  float lamp = max(dot(n, key.xyz), 0.);
  shine_ = load.x > 1.5 ? 1. : lit_;
  if (load.x > 2.5) return mix(vec3(1.1, .16, .55), vec3(1.2, .5, .75), .5 + .5 * sin(load.y * 5. - t * 5.)) * (.6 + lamp * .5) / max(1., exposure() * .7);
  if (load.x > 1.5) return vec3(.85, .95, 1.1) * (.5 + lamp * .6) / max(1., exposure() * .7);
  /* The last positions are the clearest: the lamp has had less time to fade them. */
  float clear_ = .16 + .84 * load.y * load.y;
  vec3 c = mix(vec3(.28, .2, .75), vec3(.6, .95, 1.15), clear_) * (load.x > .5 ? .5 + lamp : .35 + lamp * .5);
  return (c * (.3 + clear_ * .8) + vec3(.5, .9, 1.1) * lit_) / max(1., exposure() * .72);
}`,mn={grain:2,key:{from:[-.5,-.62,.6],color:[1,1.02,1.1]},tune:({stage:e})=>({unit:X(e)}),swarms(e){let t=ae(e),n=X(e),{x:r,y:i,k:a,tall:o}=function(e){let{w:t,h:n,wide:r}=e,i=X(e);return r?{x:.062*t,y:.125*n,k:.405*t/436,tall:.238*n/100}:{x:re(e,.07)*t,y:.085*n,k:361.2*i/436,tall:.062*n/100}}(e),s=e=>({x:r+e.x*a,y:i+e.y*o}),c=e.wide?4.7:4,l=e.wide?7.6:7.4,u=(e,t,r,i)=>e.map((e,a)=>({...s(e),z:(8+t*30+a*.09)*n,order:t+e.u*(r-t),own:i,kind:0})),d=sn(_t,e.wide?8:8.4),f=[...u(d,0,.18,c),...u(sn(en,8),.18,.2,c),...u(sn(tn,l),.2,1,c),...u(sn(nn,7.4),.7,.74,c*.9)],p={...s(rn),z:20*n,order:.6,own:c*1.35,kind:1},m=s(an),h=d.flatMap((e,t)=>{if(t%2)return[];let r=s(e),i=Math.atan2(r.y-m.y,r.x-m.x),a=Math.hypot(r.x-m.x,r.y-m.y);return[{x:(r.x+m.x)/2,y:(r.y+m.y)/2,z:-6*n,angle:i,order:e.u,own:a/2,kind:2},{...r,z:-5*n,angle:i,order:e.u,kind:3}]}),g=s(on),_=[-1,0,1,2,3,4,5,6].map(t=>({x:g.x,y:g.y-(t<0?9:13)*n*(e.wide?1:.7),z:4*n,s:t<0?-1:t/6,kind:4}));return[{as:`solid`,z:t,seats:[...h,..._],live:`void born(inout vec4 p, inout vec4 v){ p = home; v = vec4(0.); }
      void live(inout vec4 p, inout vec4 v){ spring(p, v, home.xyz, 120., 9.); handle(p, v, 1.4, 30. * unit); }`,mesh:E(),form:fn,finish:pn},{as:`solid`,z:t,seats:[...f,p],live:ln,mesh:k(10,16),form:un,finish:dn},{as:`light`,z:t,seats:Array.from({length:e.wide?420:260},()=>({...s({x:72,y:66}),kind:0})),live:`${cn}
          void born(inout vec4 p, inout vec4 v){ p = vec4(home.xy, 0., 1.); v = vec4(0.); }
          void live(inout vec4 p, inout vec4 v){
            p.w += dt * (.8 + .8 * seed.y);
            float struck = max(step(abs(age - .55), .04), step(abs(fract(t * .2 - .35) * 1.5 - .2), .03) * step(2.4, age));
            if (p.w > 1. && struck > .5) {
              float a = -.2 - seed.x * 2.4;
              p = vec4(home.xy + (seed.zw - .5) * 7. * unit, 12. * unit, 0.);
              v = vec4(vec2(cos(a), sin(a)) * (30. + 110. * seed.y * seed.w) * unit, 0., 0.);
            }
            v.xy += airAt(p.xyz) * dt * 3.; v.y += 120. * unit * dt; v.xyz *= exp(-dt * 1.1);
            handle(p, v, .8, 34. * unit);
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
            radius = (.45 + .5 * seed.w) * unit; stretch = min(length(v.xy) * .03, 4. * unit);
            c = mix(vec3(.3, 1.1, .9), vec3(.9, 1.1, 1.2), seed.x) * max(1. - p.w, 0.) * 1.5 * (1. - smoothstep(0., .3, leave)); }`}]},spill:`vec4 spill(vec2 at){
    vec4 l = printed(at + vec2(-2., -4.) * unit, 2.); vec3 far = printed(at, 5.).rgb;
    /* The balls shade the evening behind them. */
    return vec4(far * vec3(.5, .6, 1.) * .12, min(l.a * .5, .42));
  }`},hn={H:[[6,100,6,0],[94,0,94,100],[6,52,94,46]],E:[[94,0,6,0,6,100,94,100],[6,50,78,50]],L:[[6,0,6,100,94,100]],O:[[30,0,70,0,97,28,97,72,70,100,30,100,3,72,3,28,30,0]],C:[[96,24,70,0,30,0,3,28,3,72,30,100,70,100,96,76]],T:[[2,0,98,0],[50,0,50,100]]},gn=[`HELLO`,`COTTO`],_n=3;function er(e=7){let t=[],n=(t,n)=>{let r=t/e*Math.PI*2;return[n,Math.cos(r),Math.sin(r),0,Math.cos(r),Math.sin(r)]};for(let r=0;r<e;r++)t.push(...[n(r,-1),n(r,1),n(r+1,1),n(r,-1),n(r+1,1),n(r+1,-1)].flat());return new Float32Array(t)}function tr({w:e,h:t,wide:n}){let[r,i]=(n?[.045,.435]:[.055,.945]).map(t=>t*e),[a,o]=(n?[.135,.42]:[.08,.186]).map(e=>e*t),s=(i-r)/gn[0].length,c=(o-a)/(gn.length+.28);return{left:r,right:i,top:a,low:o,each:s,tall:c,cells:[r,s],row:[a+c*.5,c*1.28,c*.34]}}var nr=`
uniform vec4 rows; uniform vec2 cells; uniform float count;
float dice(float n){ return fract(sin(n * 91.7) * 4375.5); }
/* The ropes come in flat, like in any ring, and are yanked into letters one after the other. */
float pulled(float order){
  float e = age - .85 - order * .75;
  float k = e < 0. ? 0. : 1. - exp(-6.5 * e) * cos(15. * e);
  return k * (1. - smoothstep(0., .3, leave * 1.6 - order * .5));
}`,rr=`${nr}
vec2 flat_(float own, float strand, float order){
  float k = floor(order * 10. + .5), row = step(4.5, k);
  return vec2(cells.x + (k - row * 5. + own) * cells.y, rows.x + row * rows.y + (strand - 1.) * rows.z);
}
vec2 at_own(float own, float swing){
  float strand = mod(kin.w, 4.); vec2 dir = vec2(cos(kin.x), sin(kin.x)), across = vec2(-dir.y, dir.x);
  vec2 q = home.xy + dir * (own - kin.z) * home.z;
  if (strand < 2.5) q = mix(flat_(own, strand, kin.y), q, pulled(kin.y));
  float wave = sin(own * 3.14159) + .22 * sin(own * 9.42478 + t * 3.);
  return q + across * swing * wave;
}`,ir=`${rr}
void born(inout vec4 p, inout vec4 v){ v = vec4(0.); p.w = 0.; }
void live(inout vec4 p, inout vec4 v){
  float strand = mod(kin.w, 4.), span = floor(kin.w * .25);
  vec2 dir = vec2(cos(kin.x), sin(kin.x)), across = vec2(-dir.y, dir.x);
  vec2 middle = home.xy + dir * (.5 - kin.z) * home.z;
  vec2 seen = project(vec3(middle, 0.)).xy, d = mouse.xy - seen;
  float along_ = clamp(dot(d, dir), -home.z * .5, home.z * .5);
  float side = dot(d, across), off = length(d - dir * along_);
  float near = exp(-off * off / sq(15. * unit)) * touch.x;
  /* Short ropes are tight and quick, long ones are slow and wide. */
  float tight = clamp(70. * unit / home.z, .55, 2.2), pace = (strand > 2.5 ? 24. : 46.) * sqrt(tight);
  float limit = min(home.z * .19, 12. * unit);
  v.w += dot(mouse.zw, across) * near * dt * 16.;
  /* Held, it is drawn back like a bow; let go, it snaps. */
  v.w += (clamp(side, -limit, limit) * 1.6 - p.w) * touch.y * near * 2600. * dt;
  vec2 e = seen - epicentre;
  v.w += kick * sign(dot(e, across) + .01) * 420. * unit * exp(-dot(e, e) / sq(60. * unit));
  float hit = playing * step(.82, beat) * step(strand > 2.5 ? .3 : .66, dice(span * 1.3 + count * 3.7));
  v.w += hit * (dice(span + count) > .5 ? 1. : -1.) * (2600. + 3600. * music.x) * unit * dt;
  v.w -= p.w * pace * pace * dt; v.w *= exp(-dt * 4.2);
  p.w += v.w * dt;
  if (abs(p.w) > limit) { p.w = sign(p.w) * limit; v.w *= -.4; }
  p.xyz = vec3(at_own(kin.z, p.w), strand > 2.5 ? -14. * unit : (strand - 1.) * .4 * unit);
}`,ar=`
vec3 skin(vec3 base, vec3 n, float rough, vec2 at){
  float lit = max(dot(n, key.xyz), 0.), up = max(-n.y, 0.);
  float shine = pow(max(dot(n, normalize(key.xyz + vec3(0., 0., 1.))), 0.), mix(60., 10., rough)) * (1.1 - rough * .6);
  float rim = pow(1. - max(n.z, 0.), 2.5);
  return base * (.1 + 1.15 * lit + .25 * up) * keyColor.rgb + keyColor.rgb * shine + (haze(at, 5.) * .5 + vec3(.5, .1, .7) * .25) * rim * (base + .15);
}`,or={grain:2,leaveSeconds:1.2,key:{from:[.45,-.75,.62],color:[1,.86,.94]},swarms(e){let{ropes:t,pegs:n,post:r}=function(e){let{w:t,h:n,wide:r}=e,{left:i,right:a,top:o,low:s,each:c,tall:l}=tr(e),u=r?n/405:t/420,d=(r?3.5:3.1)*u,f=[],p=[],m=0;gn.forEach((e,t)=>[...e].forEach((n,r)=>{let a=i+(r+.11)*c,s=o+t*l*1.28,h=(t*e.length+r)/(gn.length*e.length),g=(e,t)=>({x:a+e*c*.0078,y:s+t*l*.01});for(let e of hn[n]){let n=Array.from({length:e.length/2},(t,n)=>g(e[n*2],e[n*2+1])),r=Math.hypot(n[0].x-n[n.length-1].x,n[0].y-n[n.length-1].y)<1,i=e=>Math.atan2(n[e+1].y-n[e].y,n[e+1].x-n[e].x);for(let e=0;e<n.length-1;e++){m++;let t=i(e),a=e?i(e-1):r?i(n.length-2):t,o=e<n.length-2?i(e+1):r?i(0):t,[s,c]=[Math.tan((t-a)/2),Math.tan((o-t)/2)];for(let r=0;r<_n;r++){let i=(r-1)*d,a=n[e].x+Math.cos(t)*-i*-s-Math.sin(t)*i,o=n[e].y+Math.sin(t)*-i*-s+Math.cos(t)*i,l=n[e+1].x+Math.cos(t)*-i*c-Math.sin(t)*i,p=n[e+1].y+Math.sin(t)*-i*c+Math.cos(t)*i,g=Math.hypot(l-a,p-o),_=Math.max(3,Math.round(g/(3.4*u)));for(let e=0;e<_;e++){let t=(e+.5)/_;f.push({x:a+(l-a)*t,y:o+(p-o)*t,z:g,s:_/100,angle:Math.atan2(p-o,l-a),order:h,own:t,kind:r+m*4})}}}n.forEach((e,i)=>{r&&i===n.length-1||p.push({...e,z:0,order:h,own:t,kind:0})})}}));let h=r?a+.028*t:t*1.02;for(let e=0;e<2;e++)for(let n of[.16,.5,.84]){let r=h+.06*t;m++;for(let i=0;i<26;i++)f.push({x:-.06*t+(i+.5)/26*r,y:o+e*l*1.28+n*l,z:r,s:.26,angle:0,order:0,own:(i+.5)/26,kind:3+m*4})}return{ropes:f,pegs:p,post:r?[{x:h,y:(o+s)/2,z:(s-o)*.64,kind:1},...gn.map((e,t)=>({x:h-2*u,y:o+t*l*1.28+l*.5,z:l*.52,kind:2}))]:[]}}(e);return[{as:`solid`,seats:t,live:ir,mesh:er(),form:`${rr}
        void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
          float strand = mod(kin.w, 4.), links = home.w * 100., half_ = .56 / links;
          vec2 one = at_own(kin.z - half_, p.w), two = at_own(kin.z + half_, p.w), d = two - one;
          vec2 dir = d / max(length(d), .001), across = vec2(-dir.y, dir.x);
          float thick = (strand > 2.5 ? 1.05 : 1.62) * unit * smoothstep(.35, .7, age - kin.y * .2);
          vec2 q = mix(one, two, a.x * .5 + .5) + across * a.y * thick;
          tint = vec3((kin.z + a.x * half_) * home.z / unit, strand, atan(a.z, a.y));
          a = vec3(q, p.z + a.z * thick) - p.xyz;
          n = vec3(across * n.y, n.z);
          glow = abs(v.w) / (500. * unit);
        }`,finish:`${ar}
        vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
          float strand = floor(tint.y + .5);
          /* Laid rope under a coat of paint: three strands that wind around each other. */
          float lay = abs(fract(tint.x * .21 + tint.z / 6.2832 * 1.) - .5) * 2.;
          vec3 base = strand < .5 ? vec3(1., .075, .3) : strand < 1.5 ? vec3(.95, .86, .95) : strand < 2.5 ? vec3(.42, .09, 1.) : vec3(.16, .04, .3);
          float groove = smoothstep(.0, .35, lay);
          n = normalize(n + vec3(.35, .2, 0.) * (lay - .5) * .8);
          vec3 c = skin(base * mix(.35, 1., groove), n, strand > 2.5 ? .9 : .35, at);
          c += base * (.1 + min(glow, 1.) * .55) * step(strand, 2.5);
          return c / max(1., exposure() * .8);
        }`},{as:`solid`,seats:[...n,...r],live:`${nr}
        void born(inout vec4 p, inout vec4 v){ v = vec4(0.); }
        void live(inout vec4 p, inout vec4 v){
          float k = kin.w < .5 ? smoothstep(0., .22, age - .72 - kin.y * .75) * (1. - smoothstep(.1, .4, leave * 1.4 - kin.y * .4)) : smoothstep(.35, .9, age) * (1. - smoothstep(.4, 1., leave));
          p.xyz = vec3(home.xy, 5. * unit); p.w = k;
          if (kin.w > .5) { p.y -= (1. - k) * (1. - k) * size.y * .7; p.z = kin.w > 1.5 ? 2. * unit : -6. * unit; }
          v.w = beat;
        }`,mesh:E(),form:`void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
          glow = kin.w; tint = a;
          if (kin.w < .5) {
            /* A steel pin with a round head. */
            float r = 2.3 * unit * p.w; a = vec3(a.xy * r, a.z * r);
          } else if (kin.w < 1.5) a *= vec3(3.4 * unit, home.z, 3.4 * unit);
          else a *= vec3(6.4 * unit, home.z, 6. * unit);
        }`,finish:`${ar}
        vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
          if (glow < .5) {
            float r = length(on.xy); if (r > 1.) discard;
            vec3 m = normalize(vec3(on.xy * 1.1, sqrt(max(1.1 - r * r, .02))));
            vec3 c = skin(mix(vec3(.75, .6, .85), vec3(.2, .08, .3), smoothstep(.5, .62, r) * step(r, .8)), m, .12, at);
            return c / max(1., exposure() * .8);
          }
          if (glow < 1.5) return skin(vec3(.3, .2, .45), normalize(n + vec3(on.x * .9, 0., .4)), .25, at) / max(1., exposure() * .8);
          /* The corner pad: stuffed leather, stitched in cushions. */
          float rib = abs(fract(on.y * 2.5) - .5) * 2.;
          vec3 m = normalize(n + vec3(on.x * 1.1, (fract(on.y * 2.5) - .5) * .9, .5));
          vec3 c = skin(mix(vec3(.3, .01, .1), vec3(.95, .05, .28), smoothstep(0., .3, rib)), m, .4, at);
          return c / max(1., exposure() * .8);
        }`}]},tune({f:e,stage:t}){let{row:n,cells:r}=tr(t),i=t.wide?.4:.2,{x:a,y:o,dolly:s,speed:c}=e.camera;return{rows:[...n,0],cells:r,count:e.beats%4096,view:[a*i,o*i,s,c]}},spill:`vec4 spill(vec2 at){
    float wall = printed(at - vec2(-7., 9.) * unit, 2.).a * (1. - printed(at, 0.).a);
    vec3 far = printed(at, 5.).rgb;
    return vec4(far * .28 * vec3(1., .7, 1.), 0.) - vec4(scenery(at) * wall * .5, 0.);
  }`},sr=e=>ie(e,{text:`MADARA`,alphabet:`caps`,track:26,...e.wide?{x:.055,y:.418,width:.43,tall:2.05}:{x:.08,y:.169,width:.84,tall:1.12}});function cr(e){let{x:t,y:n,width:r}=sr(e),i=X(e);return e.wide?{x:.462*e.w,y:.575*e.h,r:0}:{x:(t+r*.56)*e.w,y:(n-.055)*e.h,r:36*i}}var lr=`
uniform vec4 moon_; uniform float thick_, foot_;
vec2 moonAt(){
  float up = 1. - pow(1. - clamp((age - .1) / 2.2, 0., 1.), 3.);
  up -= smoothstep(.2, 1., leave);
  /* It climbs a little further as the song goes on. */
  return moon_.xy + vec2(sin(t * .11) * 5. * unit, (1. - up) * moon_.z * 2.1 - progress * (moon_.z > 1. ? moon_.z * .32 : size.y * .06));
}`,ur=`${lr}
void born(inout vec4 p, inout vec4 v){ p = home; p.y += foot_ * 1.5; v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  /* The slabs are driven up out of the ground, one blow each. */
  float in_ = clamp((age - .1 - kin.y * .75) / .5, 0., 1.), out_ = smoothstep(0., .6, leave * 1.3 - kin.y * .5);
  float up = 1. - pow(1. - in_, 3.);
  vec3 to = home.xyz + vec3(0., (1. - up + out_ * out_) * foot_ * 1.3, 0.);
  /* The bass goes through the ground and lifts each in its turn. */
  to.y -= max(sin(kin.y * 9. - t * 3.), 0.) * music.x * 1.6 * unit;
  spring(p, v, to, 240., 17.);
  handle(p, v, 2.2, 34. * unit);
}`,dr=`${lr}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float back = step(a.z, 0.), side = step(n.z, .5);
  a *= vec3(kin.z, thick_, 1.);
  mat3 m = turnZ(kin.x);
  vec3 q = m * vec3(a.xy, 0.);
  n = m * n;
  /* Every slab runs back towards the moon, so all edges meet there: that is what makes it huge. */
  vec2 from = p.xy + q.xy, moon = moonAt();
  float deep = .3 * back;
  a = vec3(mix(from, moon, deep) - p.xy, -back * 90. * unit - side * .8 * unit);
  /* Lit from where they lead to. */
  tint = vec3(back, dot(normalize(moon - from), n.xy) , length(moon - from) / unit); glow = kin.y;
}`,fr=`${lr}
vec3 finish(vec3 load, vec3 n, float s, vec2 at){
  vec2 moon = moonAt();
  float far = length(at - moon) / unit;
  float grain = cloud(at / (5. * unit)) * .6 + cloud(at / (1.3 * unit) + 9.) * .4;
  float wet = pow(cloud(vec2(at.x / (1.7 * unit), at.y / (26. * unit) - t * .35)), 3.) * 3.;
  if (n.z > .5) {
    /* The face towards us is the lightest thing here: pale wet stone, against flanks and a wall in shade. */
    float up = clamp((foot_ + moon_.w - at.y) / foot_, 0., 1.);
    /* Moonlight rakes over it from below: ivory near the moon, cool rose far from it. */
    vec3 rock = mix(vec3(.6, .22, .42), vec3(1.6, 1.02, .58), exp(-far / 120.));
    vec2 e = vec2(3. * unit, 0.), q = at / (19. * unit);
    vec2 slope = vec2(cloud((at + e) / (19. * unit)) - cloud(q), cloud((at + e.yx) / (19. * unit)) - cloud(q));
    rock *= clamp(.78 + dot(slope, normalize(at - moon)) * 2.4 + (grain - .5) * .16, .45, 1.35);
    rock *= 1. - .28 * up * smoothstep(.55, .35, cloud(at / (38. * unit) + 2.));
    vec3 c = rock * (1. - .16 * min(wet, 1.)) + vec3(1.3, .9, .8) * pow(min(wet, 1.), 3.) * .3;
    /* Its edge catches the moon. */
    float rim = smoothstep(.8, .97, abs(on.y));
    c += vec3(1.4, .95, .75) * rim * (.12 + exp(-far / 120.)) * .7;
    return c / max(1., exposure() * .7);
  }
  /* The flanks see the moon and burn the brighter the nearer they are to it. */
  float lit = .22 + .78 * max(load.y, 0.);
  vec3 c = mix(vec3(.24, .008, .11), vec3(1.2, .34, .22), exp(-far / 60.));
  return c * lit * (.12 + 1.1 * exp(-far / 130.)) * (.6 + grain * .7) / max(1., exposure() * .7);
}`,pr={grain:2,key:{from:[0,0,1],color:[1.2,.9,.8]},tune({stage:e}){let{x:t,y:n,r}=cr(e),i=X(e);return{unit:i,moon_:[t,n,r,sr(e).y*e.h],thick_:(e.wide?7.6:5.6)*i,foot_:(e.wide?112:56)*i}},swarms(e){let t=e.wide?10:5,n=X(e),r=b([sr(e)],e),i=r.reduce((e,t)=>e+t.length,0)/n,a=g(r,Math.round(i/2.6),e=>{e.own=3.4*n}),{x:o,y:s}=cr(e);return[{as:`solid`,z:t,seats:e.wide?[]:[{x:o,y:s,z:0}],live:`${lr}
          void born(inout vec4 p, inout vec4 v){ p = vec4(moonAt(), -160. * unit, 0.); v = vec4(0.); }
          void live(inout vec4 p, inout vec4 v){ p = vec4(moonAt(), -160. * unit, 0.); v = vec4(0.); }`,mesh:k(28,56),form:`uniform vec4 moon_;
          void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){ a *= moon_.z * vec3(1.1, 1.1, .1); tint = vec3(0.); glow = 0.; }`,finish:`vec3 finish(vec3 load, vec3 n, float s, vec2 at){
          shine_ = 1.;
  vec2 q = on.xy / max(.35, .55 + .45 * abs(on.z));
          float seas = smoothstep(.42, .62, cloud(q * 1.5 + 4.)), pits = cloud(q * 7. + 2.);
          vec3 c = mix(vec3(1.5, 1.12, .78), vec3(1.3, .5, .5), seas * .75) * (.82 + pits * .3);
          c = mix(vec3(1.3, .34, .5), c, smoothstep(.0, .45, abs(on.z)));
          return c * (1.02 + beat * .1) / max(1., exposure() * .72); }`},{as:`solid`,z:t,seats:a,live:ur,mesh:O([[-1,1],[1,1],[1,-1],[-1,-1]]),form:dr,finish:fr},{as:`light`,z:t,seats:Array.from({length:e.wide?700:480},()=>e.wide?{x:.27*e.w,y:.28*e.h}:{x:o,y:s}),live:`${lr}
          void born(inout vec4 p, inout vec4 v){ p = vec4(home.x + (seed.x - .5) * 270. * unit, home.y + (seed.y - .5) * foot_ * 2.4, (seed.z - .5) * 60. * unit, 0.); v = vec4(0.); }
          void live(inout vec4 p, inout vec4 v){
            vec2 fall = vec2(-26. - 20. * sin(t * .37), 150. + 90. * seed.w) * unit;
            v.xy += (fall + airAt(p.xyz) * 2.5 - v.xy) * min(1., dt * 5.);
            handle(p, v, 1.6, 34. * unit);
            if (p.y > home.y + foot_ * 1.2) p.y -= foot_ * 2.4;
            if (p.x < home.x - 135. * unit) p.x += 270. * unit;
            if (p.x > home.x + 135. * unit) p.x -= 270. * unit;
          }`,form:`${lr}
          void spark(out float radius, out float stretch, out vec3 c){
            radius = .34 * unit; stretch = (3. + 4. * seed.w) * unit;
            float d = length(p.xy - moonAt()) / unit;
            c = vec3(1.4, .85, .85) * (.1 + .8 * exp(-d / 55.)) * smoothstep(.5, 2., age) * (1. - smoothstep(0., .5, leave)); }`}]},spill:`uniform vec4 moon_; uniform float foot_;
  vec4 spill(vec2 at){
    float up = 1. - pow(1. - clamp((age - .1) / 2.2, 0., 1.), 3.);
    vec2 moon = moon_.xy + vec2(sin(t * .11) * 5. * unit, (1. - up) * moon_.z * 2.1 - progress * (moon_.z > 1. ? moon_.z * .32 : size.y * .06));
    vec2 way = (moon - at) * .055;
    float jitter = soft(at * .77).b, light_ = 0., shut = 0., k = 1.;
    for (int i = 0; i < 16; i++) {
      vec2 on_ = at + way * (float(i) + jitter);
      vec4 l = printed(on_, 1.);
      light_ += (max(luma(haze(on_, 2.)) - .22, 0.) * (1. - l.a) + (moon_.z > 1. ? min(luma(l.rgb), 1.) : 0.)) * k;
      shut += l.a * k; k *= .95;
    }
    float far = length(moon - at) / unit;
    float shafts = light_ / 16. * exposure();
    vec3 c = mix(vec3(1.2, .6, .5), vec3(1., .22, .55), smoothstep(20., 130., far)) * shafts * exp(-far / 110.) * .5;
    /* And the wall right behind the word lies in the shade of all of them. */
    float pool = smoothstep(.02, .4, printed(at, 5.).a) * .5 * smoothstep(.75, .3, luma(haze(at, 2.)));
    return vec4(c / exposure() * (1. - pool * .6), min(shut * .075 * smoothstep(.95, .45, luma(haze(at, 2.))) + pool, .72));
  }`},mr=({h:e,w:t,wide:n})=>n?e/405:t/420,hr=({wide:e})=>e?{text:`MENTIRA`,alphabet:`caps`,x:.06,y:.345,width:.415,track:34,tall:1.56}:{text:`MENTIRA`,alphabet:`caps`,x:.08,y:.165,width:.84,track:32,tall:1.1};function gr(e){let{w:t,h:n,wide:r}=e;return r?[.035*t,.07*n,.5*t,.392*n]:[.02*t,.056*n,.98*t,.187*n]}var _r=`
/* Above the video of a phone there is no room to sway: the word gives back most of what the camera moves. */
vec2 steady(){ return size.y > size.x ? view.xy * vec2(.5, .8) : vec2(0.); }
`,ei=`${_r}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 1.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){ p = vec4(home.xyz + vec3(steady(), 0.), 1.); v = vec4(0.); }`,ti=`${_r}
uniform vec4 area;
/* The wall hangs in the scene like the word does: from the screen to the wall, and back. */
float far(){ return 1. / max(.12, 1. - view.z * .62); }
vec2 onWall(vec2 at){ vec2 c = size * vec2(.5, .55); return c + (at - c) / far() + view.xy - steady(); }
vec2 onScreen(vec2 q){ return project(vec3(q + steady(), 0.)).xy; }
vec4 dice(vec2 c){ return fract(sin(vec4(dot(c, vec2(127.1, 311.7)), dot(c, vec2(269.5, 183.3)), dot(c, vec2(419.2, 371.9)), dot(c, vec2(91.7, 57.3)))) * 43758.5453); }
vec4 ink(vec2 seen){
  vec2 at = onWall(seen);
  vec2 slab = vec2(27., 33.) * unit;
  if (any(lessThan(at, area.xy - slab)) || any(greaterThan(at, area.zw + slab))) return vec4(0.);
  /* Which pane this is: long shards, leaning the way the blow went. */
  vec2 g = at; g.x += (g.y - area.y) * .34;
  g /= slab;
  vec2 cell = floor(g), own = vec2(0.), site = vec2(0.); float first = 9.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) {
    vec2 c = cell + vec2(x, y), s = c + .1 + .8 * dice(c).xy; float d = dot(s - g, s - g);
    if (d < first) { first = d; own = c; site = s; }
  }
  float edge = 9.;
  for (int y = -2; y < 3; y++) for (int x = -2; x < 3; x++) {
    vec2 c = own + vec2(x, y), s = c + .1 + .8 * dice(c).xy, m = s - site;
    if (dot(m, m) > .0001) edge = min(edge, dot(.5 * (site + s) - g, normalize(m)));
  }
  edge *= slab.x;
  vec4 r = dice(own + 40.);
  vec2 mid = site * slab; mid.x -= (mid.y - area.y) * .34;
  vec2 here = onScreen(mid);
  /* The outline is ragged: panes near the rim are missing. */
  vec2 rim = min(mid - area.xy, area.zw - mid) / slab;
  if (min(rim.x, rim.y) < r.w * .5) return vec4(0.);
  float order = (mid.x - area.x) / (area.z - area.x);
  float come = smoothstep(0., .34, age - .1 - order * .55 - r.x * .16);
  float gone = smoothstep(0., .3, leave * 1.4 - order * .4 - r.y * .3);
  float lap = (1. - come * (1. - gone)) * 19. * unit;
  edge -= lap + .55 * unit;
  if (edge < 0.) return vec4(0.);

  /* How crooked it hangs. It is worst on a beat, near a hand and where it was struck, never enough to lose the word. */
  float hand = exp(-dot(here - mouse.xy, here - mouse.xy) / sq(44. * unit)) * touch.x;
  float struck = exp(-dot(here - epicentre, here - epicentre) / sq(60. * unit)) * force * exp(-ring * .012 / unit);
  float turnBeat = step(.72, fract(r.z + floor(t * .8) * .618)) * beat;
  float off = .1 + .08 * sin(t * .7 + r.x * TAU) + .55 * turnBeat + .7 * hand + min(struck, 1.) + 2.4 * (1. - come) + 2. * gone;
  vec2 q = mid + spin((r.x - .5) * .62 * off) * (at - mid) * (1. + (r.y - .5) * .22 * off) + (r.zw - .5) * vec2(17., 14.) * off * unit;
  float depth = body(onScreen(q)).r;
  float word = smoothstep(.2 * unit, .55 * unit + .9 / px, depth);

  /* Silver: the scene the other way round, at the tilt of this pane. */
  vec2 look = vec2(2. * here.x - seen.x, seen.y) + (r.xy - .5) * vec2(220., 120.) * unit + mouse.zw * .02;
  look = clamp(look, vec2(2.), size - 2.);
  vec3 room = scenery(look) * .8 + haze(look, 2.) * .35;
  float tilt = r.z * .8 + .35 + .25 * sin(t * .5 + r.y * TAU);
  vec3 pane = room * vec3(.62, 1., .74) * tilt + vec3(.005, .06, .035);
  /* A bar of moonlight slides across the wall, broken from pane to pane. */
  float bar = dot(at - mid, normalize(vec2(1., -.55))) / unit + (r.x - .5) * 60. + mid.x / unit;
  float glare = exp(-sq((fract(bar / 330. - t * .09) - .5) * 9.));
  pane += vec3(.5, 1., .55) * glare * .42;
  /* One pane in five shows it the other way about: dark on light. */
  bool negative = r.w > .86;
  vec3 light = mix(vec3(.78, 1., .5), vec3(.96, 1., .9), r.y) * (.8 + .32 * r.z + .5 * glare + .4 * turnBeat + .15 * music.w);
  if (r.z > .78) light *= vec3(.62, 1., .16);
  vec3 c = negative ? mix(light * .72, vec3(.004, .05, .03), word) : mix(pane, light, word);
  /* The cut edge of the silver, inside each letter. */
  float lip = smoothstep(.3 * unit, .8 * unit, depth) * (1. - smoothstep(.9 * unit, 1.8 * unit, depth));
  c = negative ? c : mix(c, c * vec3(.35, .75, .45), lip * .8);
  /* Bevel: bright towards the moon, dark away from it. */
  float bevel = 1. - smoothstep(.0, 1.6 * unit, edge);
  float side = dot(normalize(at - mid), key.xy);
  c += bevel * max(side, 0.) * vec3(.75, 1., .7) * .9;
  c *= 1. - bevel * max(-side, 0.) * .55;
  float solid = smoothstep(0., .7 / px, edge);
  return vec4(c, 1.) * solid;
}`,ni={key:{from:[.62,.5,.6],color:[1,1,.8]},leaveSeconds:1.1,swarms(e){let t=mr(e),n=b([hr(e)],e),r=n.reduce((e,t)=>e+t.length,0),[i,a,o,s]=gr(e),c=14*t,l=Array.from({length:Math.ceil((o-i)/c+3)},(e,t)=>Array.from({length:Math.ceil((s-a)/c+3)},(e,n)=>({x:i+(t-1)*c,y:a+(n-1)*c,kind:1}))).flat();return[{as:`fluid`,blend:`max`,seats:[...g(n,r/(1.1*t)),...l],live:ei,form:`void drop(out vec2 radii, out float angle, out float weight, out float extra){
          radii = vec2(kin.w > .5 ? 14. * unit : 5.2 * unit); angle = 0.; weight = kin.w > .5 ? .006 : 1.; extra = 0.; }`,ink:ti}]},tune:({stage:e})=>({area:gr(e)}),spill:`vec4 spill(vec2 at){
    /* The wet ground repeats it once more, upside down. */
    float down = at.y / size.y - .74;
    vec2 from = vec2(at.x + (cloud(at * vec2(.05, .3) + vec2(0., t)) - .5) * 14., size.y * (.74 - down * 2.6));
    vec4 l = printed(from, 2.);
    return vec4(printed(at, 5.).rgb * .16 + l.rgb * smoothstep(0., .03, down) * exp(-down * 5.) * .34, 0.);
  }`},ri=`M-2 101 C8 72 14 34 19 3 C25 34 31 62 39 86 C47 60 55 32 64 3 C66 36 67 66 71 88 C74 102 84 100 91 90 C98 76 104 50 118 50 C94 48 92 101 116 101 C141 101 141 52 118 50 C124 62 140 62 152 47 C154 57 165 57 175 53 C168 68 165 84 169 94 C173 103 183 99 190 89 C205 82 222 70 218 57 C213 43 194 50 194 76 C194 105 219 105 232 86 C238 76 240 62 242 49 C244 66 244 84 244 101 C247 72 259 47 271 50 C283 53 277 78 279 92 C281 103 290 100 297 89 C304 70 318 48 340 54 C322 42 302 54 302 78 C302 106 332 104 340 54 C339 74 339 88 344 96 C350 104 360 98 368 86`,ii=370,ai=[[19,3],[64,3],[118,50],[152,47],[212,48],[271,50],[340,54]];function oi({w:e,h:t,wide:n}){let[r,i]=n?[.085*t,.075*t]:[.062*t,.054*t],a=n?.525*e:1.06*e,o=n?.05*t:.016*t;return t=>{let n=Math.min(1,Math.max(0,(t+.05*e)/(a+.05*e)));return{y:r+(i-r)*n+4*o*n*(1-n),end:a}}}var si=`
uniform float hinge;
/* Above the video of a phone there is no room to sway: the word gives back most of what the camera moves. */
vec2 steady(){ return size.y > size.x ? view.xy * vec2(.5, .8) : vec2(0.); }
vec3 hang(vec3 q, float loose){
  float low = max(q.y - hinge, 0.) / (100. * unit) * loose;
  float x = q.x / unit;
  q.y += sin(t * .8 + x * .009) * 2.4 * unit - beat * 2.2 * unit * sin(x * .021 - t * 1.4);
  q.x += low * (sin(t * 1.25 + x * .008 - low * .9) * 6.4 + sin(t * 2.1 + x * .021) * 1.5 * (1. + 2. * music.x)) * unit;
  q.z += low * sin(t * .95 + x * .012) * 34. * unit;
  return q;
}
/* A hand sets the lamps swinging on their cable; it cannot push them aside for long. */
void nudge(vec4 p, inout vec4 v, float grip){
  vec2 d = project(p.xyz).xy - mouse.xy;
  float near = exp(-dot(d, d) / sq(36. * unit)) * touch.x * grip * dt;
  vec2 drag = mouse.zw / max(1., length(mouse.zw) / (420. * unit));
  v.xy += drag * near * 5. + normalize(d + .01) * near * 330. * unit;
  v.xy += vec2(-d.y, d.x) * near * touch.y * 26.;
  vec2 e = project(p.xyz).xy - epicentre;
  v.xyz += vec3(normalize(e + .01), seed.y - .5) * kick * 230. * unit * grip * exp(-dot(e, e) / sq(48. * unit));
}
void rest(inout vec4 p, inout vec4 v, float loose, float grip){
  /* It is let down on its ropes, and at the end the ropes are let go. */
  float off = smoothstep(0., .12, leave - home.x / size.x * .25);
  vec3 to = hang(home.xyz, loose);
  to.xy += steady();
  to.y -= 190. * unit * exp(-age * 5.);
  spring(p, v, to, 96. * (1. - off), mix(7.5, .6, off));
  v.y += off * 900. * unit * dt;
  nudge(p, v, grip * (1. - off));
  v.xy += airAt(p.xyz) * dt * 5. * loose;
}
void born(inout vec4 p, inout vec4 v){ p.xyz = home.xyz - vec3(0., 190. * unit, 0.); p.w = 0.; v.w = 0.; }
`,ci=`${si}
void live(inout vec4 p, inout vec4 v){
  rest(p, v, 1., 1.);
  v.w += kick * exp(-sq(length(project(p.xyz).xy - epicentre) / (40. * unit))) * 2.;
  v.w = min(v.w, 1.6) * exp(-dt * 2.6);
  float on_ = step(.28 + home.w * .85 + seed.w * .06, age) * (1. - step(.02 + seed.x * .3, leave));
  /* A bad contact: it blinks while it shakes. */
  float blink = step(v.w * .9, fract(sin(floor(t * 22.) * 7.1 + seed.x * 90.) * 43.7) + .12);
  /* A run of light goes round the word on every bar, and a glance of it on every beat. */
  float run = exp(-sq(fract(home.w * 2. - t * .22) - .5) * 60.);
  float want = on_ * blink * (.72 + .5 * run + .34 * beat + .3 * music.w + .1 * sin(t * 3. + seed.y * TAU));
  p.w += (want - p.w) * (1. - exp(-dt * (want > p.w ? 26. : 12.)));
}`,li=`${si}
void live(inout vec4 p, inout vec4 v){ rest(p, v, kin.w > 1.5 ? 0. : 1., kin.w > 1.5 ? .4 : 1.); p.w = 1.; }`,ui=`
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float big = (2.75 + .35 * seed.y + .5 * p.w) * unit;
  mat3 m = turnZ(clamp(-v.x / (200. * unit), -.9, .9) + sin(t * 2. + seed.x * TAU) * .16) * turnX(clamp(v.z / (200. * unit), -.7, .7));
  bool cap = a.y < -.7;
  a = m * ((a + vec3(0., 1.5, 0.)) * big); n = m * n;
  tint = cap ? vec3(.02, .07, .04) : seed.z > .84 ? vec3(.5, 1., .1) : seed.z > .7 ? vec3(1., 1., .86) : vec3(1., .86, .26);
  glow = cap ? 0. : p.w;
}`,di=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float face = max(n.z, 0.);
  vec3 sky = haze(at, 3.);
  float shine = pow(max(dot(n, normalize(vec3(-.4, -.7, .8))), 0.), 24.);
  vec3 c = tint * (sky * .5 + keyColor.rgb * max(dot(n, key.xyz), 0.) * .35) + shine * .5;
  /* The wire burns white in the middle and colours the glass around it. */
  float wire = smoothstep(.72, .98, face);
  shine_ = glow * (.4 + .6 * wire);
  c += glow * (tint * (.75 + .8 * face) + vec3(1., .96, .8) * wire * 1.5) / exposure();
  return c;
}`,fi=`
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float thick = kin.w > 1.5 ? 1. : kin.w > .5 ? .5 : .7;
  mat3 m = turnZ(kin.x);
  a = m * (a * vec3(kin.w > 1.5 ? 2.4 : 2.3, thick, thick) * unit); n = m * n;
  tint = kin.w > 1.5 ? vec3(.12, .34, .2) : vec3(.05, .17, .1); glow = 0.;
}`,pi={grain:2,key:{from:[.45,.35,.5],color:[.8,1,.55]},leaveSeconds:1.1,swarms(e){let{word:t,ties:n,carrier:r,unit:i}=function(e){let{x:t,y:n,k:r,tall:i,unit:a}=function(e){let{w:t,h:n,wide:r}=e;return r?{x:.05*t,y:.345*n,k:.425*t/ii,tall:1.02,unit:n/405}:{x:.09*t,y:.157*n,k:.8*t/ii,tall:.76,unit:t/420}}(e),o=oi(e),s=(e,a)=>{let s=t+e*r;return{x:s,y:n+(a-100)*r*i+(o(s).y-o(t).y)*.6,angle:0}},c=f(y(ri,1/r).map(e=>s(e.x,e.y))),l=ai.map(([e,t])=>{let n=s(e,t);return((e,t,n)=>f(Array.from({length:25},(r,i)=>({x:e.x+(t.x-e.x)*i/n,y:e.y+(t.y-e.y)*i/n,angle:0}))))({x:n.x,y:o(n.x).y},n,24)}),{end:u}=o(0),d=-.05*e.w;return{word:c,ties:l,carrier:f(Array.from({length:200},(e,t)=>{let n=d+(u-d)*t/199;return{x:n,y:o(n).y,angle:0}})),unit:a}}(e),a=g([t],t.length/(6.1*i)),o=(e,t)=>{let n=e.reduce((e,t)=>e+t.length,0);return g(e,n/(3.4*i),e=>{e.kind=t,e.z=-2*i})};return[{as:`solid`,seats:[...o([t],0),...o(n,1),...o([r],2)],live:li,mesh:E(),form:fi},{as:`solid`,seats:a,live:ci,mesh:function(){let e=[[0,-1.5],[.42,-1.5],[.46,-.78],[.6,-.6],[.98,0],[.86,.56],[.46,.92],[0,1.02]],t=[];for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=Math.hypot(a-r,o-i),[c,l]=[(o-i)/s,-(a-r)/s],u=(e,n,r)=>t.push(Math.cos(r)*e,n,Math.sin(r)*e,Math.cos(r)*c,l,Math.sin(r)*c);for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=(e+1)/10*Math.PI*2;u(r,i,t),u(a,o,t),u(a,o,n),u(r,i,t),u(a,o,n),u(r,i,n)}}return new Float32Array(t)}(),form:ui,finish:di},{as:`light`,seats:a,live:ci,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = 13. * unit; stretch = 0.;
          c = (seed.z > .84 ? vec3(.3, .8, .06) : vec3(.85, .8, .16)) * p.w * p.w * .15;
        }`}]},tune:({stage:e})=>({hinge:oi(e)(e.w*(e.wide?.26:.5)).y}),spill:`vec4 spill(vec2 at){
    /* Light on the leaves and the hills, and long streaks on the glazed tiles. */
    vec3 near = printed(at, 3.).rgb * .1 + printed(at, 5.).rgb * .3;
    float sheet = smoothstep(.775, .8, at.y / size.y);
    vec2 down = vec2(at.x + (cloud(at * vec2(.07, .3)) - .5) * 9., size.y * (.775 - (at.y / size.y - .775) * 4.));
    vec3 wet = printed(down, 2.5).rgb * sheet * .24;
    return vec4((near + wet) * vec3(.85, 1., .6), 0.);
  }`},mi=[`M-90 100 L-14 100 C30 100 60 68 60 32 C60 -12 0 -11 0 29 C0 66 54 66 60 32`,`M-90 104 L84 104 C112 104 118 96 118 74 L118 0 L91 24`,`M-90 108 L152 108 C180 108 186 100 186 74 L186 0 L159 24`,`M-90 112 L340 112`],hi=7,gi=({h:e,w:t,wide:n})=>n?e/405:t/420,_i=`
/* Above the video of a phone there is no room to sway: the word gives back most of what the camera moves. */
vec2 steady(){ return size.y > size.x ? view.xy * vec2(.5, .8) : vec2(0.); }
/* How far the first car has come, in shares of its lane. */
float driven(){ return (age - .1 - kin.y * .22) / .85; }
/* Cars: a bright head with a long tail behind it. */
float traffic(float sharp){
  float lane = fract(kin.w * .37 + kin.y * .71);
  float d = fract(lane - kin.z * 1.6 + t * (.34 + .1 * lane));
  return exp(-(1. - d) * sharp);
}
void born(inout vec4 p, inout vec4 v){ p.xyz = home.xyz; p.w = 0.; v.w = 0.; }
void live(inout vec4 p, inout vec4 v){
  vec3 to = home.xyz;
  to.xy += steady();
  /* The exposure is long, so the lanes tremble a little with the road. */
  float wire = kin.w - 3.;
  to.xy += vec2(-sin(kin.x), cos(kin.x)) * (sin(kin.z * 15. - t * 1.6 + wire) * .8 + music.x * wire * .5 + beat * wire * .35) * unit;
  spring(p, v, to, 120., 9.);
  vec2 d = project(p.xyz).xy - mouse.xy;
  float near = exp(-dot(d, d) / sq(30. * unit)) * touch.x * dt;
  /* Under a hand the bundle fans out into its single lights. */
  v.xy += vec2(-sin(kin.x), cos(kin.x)) * wire * near * 420. * unit + mouse.zw * near * 1.6;
  vec2 e = project(p.xyz).xy - epicentre;
  float hit = kick * exp(-dot(e, e) / sq(48. * unit));
  v.xyz += vec3(normalize(e + .01) * 190. + (seed.xy - .5) * 260., 0.) * hit * unit;
  v.w = max(v.w * exp(-dt * 3.2), hit * 1.4);
  float here = smoothstep(0., .02, driven() - kin.z) * (1. - smoothstep(0., .06, leave * 1.35 - kin.z));
  p.w = here;
}`,ea=`${_i.slice(0,_i.indexOf(`void born`))}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float lamp = abs(kin.w - 3.);
  float head = traffic(7.) + v.w;
  /* While it is being written, the first car lights its own way. */
  head += exp(-abs(driven() - kin.z) * 26.) * 1.4;
  float thick = (lamp < .5 ? .62 : lamp < 1.5 ? .5 : .36) * (1. + .5 * min(head, 1.)) * unit * step(.01, p.w);
  mat3 m = turnZ(kin.x);
  a = m * (a * vec3(1.55 * unit * step(.01, p.w), thick, thick)); n = m * n;
  tint = lamp < .5 ? vec3(1., 1., .84) : lamp < 1.5 ? vec3(.72, 1., .12) : lamp < 2.5 ? vec3(.12, 1., .3) : vec3(.02, .75, .4);
  tint = mix(tint, vec3(1., 1., .88), min(head, 1.) * .7);
  glow = p.w * (.42 + 1.9 * head + .3 * beat + .25 * music.w);
}`,ta=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){ return tint * glow * 1.25 / exposure(); }`,na={grain:2,crease:0,leaveSeconds:1.1,swarms(e){let t=gi(e),n=function(e){let{w:t,h:n,wide:r}=e,[i,a,o,s]=r?[.088*t,.362*n,.00148*t,.00265*n]:[.17*t,.166*n,.0036*t,92e-5*n];return mi.map((t,n)=>{let r=y(t,.8).map(t=>({x:i+t.x*o,y:a+(t.y-100)*(t.y>100?Math.max(s,.8*gi(e)):s),angle:0})),c=f(r,0,n);return c.order=n/(mi.length-1),c})}(e),r=n.reduce((e,t)=>e+t.length,0),i=Array.from({length:hi},(e,t)=>t).flatMap(e=>g(n,r/(2.6*t),(n,r)=>{let i=Math.sin(n.own*17+e*2.1)*.55+Math.sin(n.own*7-e)*.5,a=Math.min(1,Math.max(.35,n.own*2.4-.4)),o=((e-3)*1.5+i)*a*t;n.x+=r.x*o,n.y+=r.y*o,n.z=(e-3)*2.5*t,n.kind=e})),a=g(n,r/(2.2*t),(e,t,n)=>{e.kind=2+n%3});return[{as:`solid`,seats:i,live:_i,mesh:E(),form:ea,finish:ta},{as:`light`,seats:a,live:_i,form:`${_i.slice(0,_i.indexOf(`void born`))}
        void spark(out float radius, out float stretch, out vec3 c){
          float head = traffic(60.) + exp(-abs(driven() - kin.z) * 90.) * 1.6;
          radius = (3.5 + 6. * min(head, 1.)) * unit; stretch = 0.;
          c = mix(vec3(.05, .5, .16), vec3(1., 1., .72), min(head, 1.)) * (head * .9 + .035) * p.w;
        }`}]},spill:`vec4 spill(vec2 at){
    /* The road and the hills catch the light as it passes. */
    vec3 near = printed(at, 3.).rgb * .12 + printed(at, 5.).rgb * .34;
    float road = smoothstep(.77, .79, at.y / size.y);
    vec2 down = vec2(at.x + (cloud(at * vec2(.05, .4)) - .5) * 12., size.y * (.77 - (at.y / size.y - .77) * 3.2));
    return vec4(near * vec3(.7, 1., .65) + printed(down, 3.).rgb * road * .2, 0.);
  }`},ra=(e,t,n,r,i,a,o=6)=>Array.from({length:o+1},(s,c)=>{let l=(i+(a-i)*c/o)*Math.PI/2;return[e+Math.cos(l)*n,t+Math.sin(l)*r]}),ia=(...e)=>Array.from({length:e.length/2},(t,n)=>[e[n*2],e[n*2+1]]),aa={N:[ia(7,21,19,10,19,92),ia(19,12,80,90,80,8,91,15)],O:[ra(50,50,33,41,-1.2,2.9,13)],V:[ia(5,20,16,10,48,91,82,9,95,16)],E:[ia(88,20,80,10,22,10,22,90,80,90,91,79),ia(22,50,70,46)],D:[[...ia(8,11,42,10),...ra(42,50,41,40,-.7,1),...ia(22,90,22,12)]],T:[ia(6,27,14,11,87,11,95,24),ia(51,11,51,84,60,93)],R:[[...ia(21,92,21,11),...ra(54,31,27,21,-1,1),...ia(24,52)],ia(52,53,80,90,92,88)],A:[ia(9,92,47,9,86,91),ia(27,64,74,62)],P:[[...ia(21,92,21,11),...ra(55,33,28,23,-1,1),...ia(24,57)]]},oa=`NOVENDOTRAP`,sa=16,ca=2048,la=15;function ua({w:e,h:t,wide:n}){let r=(n?1.55:5)*e,i=(n?.6:.13)*t,a=(n?.475:1.02)*e;return{vx:r,vy:i,end:a,shrink:r/(r-a)-1,top:(n?.045:.058)*t,low:(n?.475:.183)*t,from:n?.05:.025,to:.965,rows:n?[`NO*`,`VENDO`,`TRAP`]:[`NO VENDO`,`TRAP`]}}var da=`
uniform vec4 wall; uniform float shrink, count, paint;
/* A point of the front: along it from 0 to 1, height in art pixels, and how far it stands out. */
vec3 onWall(vec2 q, float out_){
  float s = 1. / (1. + shrink * q.x);
  float gone = 1. - smoothstep(.3, .95, age) + smoothstep(.45, 1., leave);
  return vec3(wall.x + ((0. - wall.x) + out_ * .75) * s - gone * wall.z, wall.y + (q.y - wall.y + out_ * .16) * s, out_ * s);
}
float dice(float n){ return fract(sin(n * 91.7) * 4375.5); }`,fa=`${da}
void born(inout vec4 p, inout vec4 v){ p.w = 1.; v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  float letter = home.w * 32.;
  vec3 middle = onWall(vec2(home.x + kin.x * .5, home.y + home.z * .5), 0.);
  p.xyz = middle;
  v.x *= exp(-dt * 7.); v.yz = vec2(0.);
  if (letter > 30.5) return;
  /* On every count a few shops open; the rest let their shutter fall. */
  float shut = smoothstep(0., .1, age - .75 - letter * .075);
  float pick = dice(letter * 3.1 + count * 7.7);
  float open_ = playing * step(.74, pick) * (.62 + .3 * dice(letter + count)) * shut * step(2.6, age);
  open_ = max(open_, 1. - shut);
  open_ = max(open_, smoothstep(0., .12, leave * 2.2 - kin.y * .6));
  vec2 seen = project(middle).xy, d = (mouse.xy - seen) / (vec2(kin.x * size.x * .5, home.z * .55));
  float over = exp(-dot(d, d) * .9) * touch.x;
  /* A hand on the shutter: swept up it flies open, swept down it slams. */
  v.w -= mouse.w / (home.z + 1.) * over * dt * 34.;
  open_ = max(open_, touch.y * over * .5);
  vec2 e = seen - epicentre;
  v.w += kick * 9. * exp(-length(e) / (110. * unit));
  if (open_ > p.w) { v.w += (open_ - p.w) * 210. * dt; v.w *= exp(-dt * 15.); }
  else { v.w -= 15. * dt; v.w *= exp(-dt * 1.4); if (p.w + v.w * dt < open_ && open_ > .01) v.w *= .5; }
  v.w = clamp(v.w, -7., 9.);
  p.w += v.w * dt;
  if (p.w < 0.) { v.x += min(-v.w * .35, 1.); v.w = v.w < -.7 ? -v.w * .3 : 0.; p.w = 0.; }
  if (p.w > 1.) { p.w = 1.; v.w *= -.2; }
}`,pa=`${da}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float kind = kin.w, letter = home.w * 32.;
  vec2 side = a.xy * .5 + .5;
  vec2 q = vec2(home.x + side.x * kin.x, home.y + side.y * home.z);
  float out_ = 0.;
  tint = vec3(side, letter); glow = 0.;
  if (kind < .5) {
    /* A slat: rounded, hanging from the one above, and wound up once it reaches the drum. */
    float tall = home.z / ${la}.;
    float at = kin.z * ${la}. * tall - p.w * home.z;
    float shown = step(-tall * .6, at);
    q.y = home.y + max(at, 0.) + side.y * tall * 1.02;
    float shiver = sin(kin.z * 60. + t * 70.) * v.x * 1.6 + sin(kin.z * 9. - t * 2.) * music.x * .5;
    out_ = (1.6 + a.z * 1.1 + shiver) * unit;
    vec3 flat_ = onWall(q, out_);
    vec2 d = (project(flat_).xy - mouse.xy) / (17. * unit);
    out_ -= exp(-dot(d, d)) * touch.x * (3. + 5. * touch.y) * unit;
    out_ += ripple(flat_.xy).x * 3. * unit;
    tint.y = (kin.z * ${la}. + side.y) / ${la}.;
    glow = side.y;
    if (shown < .5) { a = vec3(0.); q = vec2(home.x); }
  } else if (kind < 1.5) out_ = -5. * unit;                            /* the shop inside */
  else if (kind < 2.5) out_ = (a.z * .5 + .5) * 5.4 * unit;           /* the drum above it */
  else if (kind < 3.5) out_ = (a.z * .5 + .5) * 3.2 * unit;           /* posts and sills */
  else if (kind < 4.5) out_ = (a.z * .5 + .5) * 11. * unit;           /* the cornice */
  else out_ = -9. * unit;                                             /* the wall itself */
  vec3 to = onWall(q, out_);
  n = normalize(vec3(n.z * .42 + n.x * .8, n.y, n.z * .85 - n.x * .3));
  a = to - p.xyz;
  if (kind < .5 && kin.z * home.z - p.w * home.z < -.6 * home.z / ${la}.) a = vec3(-999.) - p.xyz;
}`,ma=`${da}
vec3 cut(float letter, vec2 q, float drip){
  const float c = .77, s = .64;
  mat2 nib = mat2(c, -s, s, c);
  vec2 thick = vec2(.128, .062);
  float best = 9., run = 0.; int from = int(letter + .5) * ${sa};
  float lane = floor(q.x * 19.), mid = (lane + .5) / 19., long_ = dice(lane + letter * 31.);
  vec2 here = (nib * q) / thick;
  vec4 a = texelFetch(path, ivec2(from, 0), 0);
  for (int i = 1; i < ${sa}; i++) {
    vec4 b = texelFetch(path, ivec2(from + i, 0), 0);
    if (a.z > 0.) {
      vec2 p0 = (nib * a.xy) / thick, p1 = (nib * b.xy) / thick, l = p1 - p0;
      float k = clamp(dot(here - p0, l) / max(dot(l, l), 1e-5), 0., 1.);
      best = min(best, length(here - p0 - l * k));
      /* Paint that ran before it dried. */
      if (drip > 0. && long_ > .66 && (a.x - mid) * (b.x - mid) < 0.) {
        float y = mix(a.y, b.y, (mid - a.x) / (b.x - a.x));
        float down = (q.y - y) / (.12 + .3 * (long_ - .66) * 2.9);
        if (down > 0. && down < 1.) run = max(run, smoothstep(.5, .3, abs(fract(q.x * 19.) - .5) + .16 * down));
      }
    }
    a = b;
  }
  return vec3(best, run, 0.);
}
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float kind = who.w;
  vec3 violet = vec3(.3, .06, .95), pink = vec3(1., .13, .33), ink = vec3(.012, .004, .035), white = vec3(1., .93, 1.);
  float lit = max(dot(n, key.xyz), 0.);
  vec3 sky = haze(at, 5.);
  float dim = max(1., exposure() * .8);
  if (kind > .5 && kind < 1.5) {
    vec2 q = tint.xy;
    float r = cut(tint.z, q, 0.).x, buzz = .93 + .07 * sin(t * 47. + tint.z * 9.);
    /* A tiled shop with its shelves, lit by nothing but the tube. */
    vec3 room = mix(vec3(.16, .03, .3), vec3(.05, .012, .16), q.y);
    room *= .55 + .45 * step(.07, fract(q.y * 7.)) * step(.05, fract(q.x * 9. + .5 * floor(q.y * 7.)));
    float near = exp(-max(r - .5, 0.) * 1.15);
    room += pink * near * .75 * (.7 + .3 * step(.07, fract(q.y * 7.))) + violet * exp(-r * .42) * .5;
    vec3 tube = mix(vec3(1.7, .3, .75), vec3(2., 1.5, 1.85), smoothstep(.42, .16, r));
    vec3 c = mix(room, tube, smoothstep(.56, .46, r)) * buzz * (.92 + beat * .4 + music.y * .3);
    return c * mix(.45, 1., smoothstep(0., .12, q.y)) * (1. - smoothstep(.5, .9, leave)) / dim;
  }
  if (kind < .5) {
    vec2 q = tint.xy;
    float round_ = sin(glow * 3.1416), dirt_ = cloud(vec2(q.x * 5., q.y * 9.) + tint.z * 7.);
    float speck = soft(q * vec2(41., 33.) + tint.z * 13.).g;
    vec3 metal = mix(vec3(.022, .009, .075), vec3(.105, .045, .29), round_) * (.55 + dirt_);
    vec3 letter = cut(tint.z, q, 1.), below = cut(tint.z, q - vec2(.05, .06), 0.), above = cut(tint.z, q + vec2(.03, .035), 0.);
    float r = letter.x, body_ = max(smoothstep(1.03, .95, r), letter.y);
    /* A cloud from the can, the block of shadow, the dark line, and a thin line around it all. */
    vec3 c = mix(metal, vec3(.2, .05, .62), smoothstep(2.5, 1., r + speck * 1.1) * .75);
    float block = min(r, below.x + .12);
    c = mix(c, vec3(.55, .28, 1.), smoothstep(1.46, 1.4, block));
    c = mix(c, ink, smoothstep(1.34, 1.28, block));
    c = mix(c, vec3(.27, .05, .85), smoothstep(1.02, .94, below.x) * step(1.2, r));
    vec3 face = mix(vec3(1., .66, .8), vec3(1., .09, .32), smoothstep(.12, .8, q.y + (speck - .5) * .3));
    face = mix(face, vec3(.62, .07, .95), smoothstep(.72, 1.02, q.y + (speck - .5) * .3));
    face = mix(face, white, smoothstep(.78, .9, above.x) * smoothstep(1., .85, r));
    c = mix(c, face * (.8 + .3 * dirt_) * paint, body_);
    /* Worn where the ribs rub, and each rib throws its own shadow on the next. */
    c = mix(c, metal * 1.6, .7 * smoothstep(.62, .72, speck) * smoothstep(.7, 1., round_) * body_);
    c *= (.5 + .62 * round_) * (.7 + .45 * lit) * (1. - .7 * smoothstep(.82, 1., glow));
    /* The lamp under the drum lights the top of the shutter first. */
    c *= mix(1.25, .75, smoothstep(0., .85, q.y)) * (1. + music.x * .25);
    return (c * 1.25 + sky * .05 * round_) / dim;
  }
  if (kind < 2.5) return (mix(vec3(.03, .01, .1), vec3(.2, .09, .5), lit) * mix(1.4, .4, tint.y) + sky * .06) / dim;
  if (kind < 3.5) return (mix(vec3(.02, .007, .07), vec3(.13, .055, .34), lit) + sky * .06) / dim;
  if (kind < 4.5) return (mix(vec3(.05, .015, .16), vec3(.34, .14, .72), lit) * mix(1.3, .5, tint.y) + sky * .08) / dim;
  vec2 b = vec2(tint.x * 34., tint.y * 30.); b.x += .5 * mod(floor(b.y), 2.);
  float joint = step(.1, fract(b.x)) * step(.16, fract(b.y));
  float old = smoothstep(.44, .56, cloud(tint.xy * vec2(7., 5.)));
  vec3 plaster = vec3(.05, .016, .15), brick = mix(vec3(.015, .005, .05), vec3(.1, .022, .18) * (.7 + .5 * dice(floor(b.x) + floor(b.y) * 57.)), joint);
  return (mix(brick, plaster, old) * (1.3 - .6 * tint.y) + sky * .06) / dim;
}`,ha={grain:2,leaveSeconds:1.2,key:{from:[.35,-.72,.6],color:[1,.9,1]},path(){let e=Array.from({length:ca},()=>({x:0,y:0,angle:Math.PI}));return[...oa].forEach((t,n)=>{let r=n*sa;for(let n of aa[t])n.forEach(([t,i],a)=>{e[r++]={x:t/100,y:i/100,angle:a<n.length-1?0:Math.PI}})}),{points:e,length:1,word:0,letter:0,order:0}},swarms(e){let t=e.wide?e.h/405:e.w/420,{top:n,low:r,from:i,to:a,rows:o}=ua(e),s=[],c=9*t,l=e.wide?[1.16,.96,.88]:[1,1],u=(e,t,n,r,i,a=31)=>s.push({x:t,y:n,z:i,angle:r,s:a/32,order:t,kind:e});u(5,-.1,n+c*.5,1.1,r-n),u(4,-.1,n,1.12,c);let d=0,f=n+c;return o.forEach((e,t)=>{let p=(r-n-c)*l[t]/o.length,m=p*.12,h=f+p*.03;f+=p;let g=e.split(` `).length-1,_=(a-i)/(e.length-g*.6),v=i;for(let t of e){if(t===` `){v+=_*.4;continue}let[e,n,r]=[v+_*.045,_*.91,p*.94-m],i=t===`*`?30:d++;u(2,v+_*.02,h,_*.96,m,i),u(1,e,h+m,n,r,i);for(let t=0;t<la;t++)u(0,e,h+m,n,r,i),s[s.length-1].own=t/la;u(3,v,h,_*.045,p*.97),u(3,v+_*.955,h,_*.045,p*.97),u(3,v,h+m+r,_,p*.035),v+=_}}),[{as:`solid`,seats:s,live:fa,mesh:E(),form:pa,finish:ma}]},tune({f:e,stage:t}){let{vx:n,vy:r,shrink:i,end:a}=ua(t),{x:o,y:s,dolly:c,speed:l}=e.camera,u=t.wide?.5:.2;return{wall:[n,r,a+.12*t.w,0],shrink:i,count:e.beats%4096,paint:t.wide?.95:.72,view:[o*u,s*u,c,l]}},spill:`vec4 spill(vec2 at){
    vec3 near = printed(at, 3.).rgb, far = printed(at, 5.).rgb;
    float ground = smoothstep(size.y * .5, size.y * .8, at.y);
    return vec4((near * .1 + far * .2) * vec3(1., .75, 1.1) * (1. + ground), 0.);
  }`},ga=({h:e,w:t,wide:n})=>n?e/405:t/420,_a=({wide:e})=>e?{text:`PARADIXE`,alphabet:`caps`,x:.06,y:.35,width:.425,track:34,tall:1.5}:{text:`PARADIXE`,alphabet:`caps`,x:.07,y:.168,width:.86,track:34,tall:1.2},eo=`
/* Above the video of a phone there is no room to sway: the word gives back most of what the camera moves. */
vec2 steady(){ return size.y > size.x ? view.xy * vec2(.5, .8) : vec2(0.); }
vec3 breeze(vec3 q){
  float gust_ = sin(t * .9 + q.x / (70. * unit)) * 1.8 + sin(t * 2.1 + q.x / (31. * unit) + q.y / (40. * unit)) * .7;
  return q + vec3(gust_ * (1. + music.x), sin(t * .7 + q.x / (50. * unit)) * 1.3, 0.) * unit;
}
void born(inout vec4 p, inout vec4 v){ p.xyz = home.xyz; p.w = 0.; v.w = 0.; }
void live(inout vec4 p, inout vec4 v){
  float off = smoothstep(0., .16, leave * 1.3 - kin.y * .4 - seed.x * .3);
  spring(p, v, breeze(home.xyz) + vec3(steady(), 0.), 105. * (1. - off), mix(8.5, 1.6, off));
  vec2 d = project(p.xyz).xy - mouse.xy;
  float near = exp(-dot(d, d) / sq(32. * unit)) * touch.x * (1. - off);
  v.xy += (mouse.zw / max(1., length(mouse.zw) / (380. * unit)) * 5. + normalize(d + .01) * 260. * unit) * near * dt;
  vec2 e = project(p.xyz).xy - epicentre;
  float hit = kick * exp(-dot(e, e) / sq(46. * unit));
  v.xyz += vec3(normalize(e + .01) * 200., 120.) * hit * unit;
  /* v.w: ruffled. The blade lifts and shows its pale side. */
  v.w += (min(near * (.5 + length(mouse.zw) / 500.) , 1.) - v.w) * (1. - exp(-dt * 6.)) + hit * .9;
  v.xy += airAt(p.xyz) * dt * 7.;
  v.xyz += off * vec3(170. + 260. * seed.y, -120. + 420. * seed.z + 130. * sin(t * 6. + seed.x * 30.), 160. * (seed.w - .5)) * unit * dt;
  float a = age - .08 - kin.y * .45 - kin.z * .4 - seed.x * .1;
  p.w = a <= 0. ? 0. : 1. - exp(-a * 6.) * cos(a * 7.5);
}`,to=`
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float side = kin.w > 8.5 ? 0. : kin.w < .5 ? -1. : 1.;
  if (side == 0.) {
    /* The stem they grow from. */
    a = vec3((a.x - .5) * 4.6, a.y * .85, (1. - a.y * a.y) * 1.2) * unit * min(p.w, 1.);
    n = vec3(0., corner.y * .8, .6);
    mat3 s = turnZ(kin.x); a = s * a; n = normalize(s * n); tint = vec3(.1, .42, .08); glow = -1.; return;
  }
  float x = a.x, y = a.y;
  /* Broad near the foot, drawn out to a drip tip. */
  float wide = pow(sin(3.14159 * pow(x, .62)), .8) * .4 * (1. - .25 * x);
  float reach = (10.8 + 4. * seed.y) * unit * p.w;
  float bend = .34 + .3 * seed.z + .16 * sin(t * 1.3 + seed.x * TAU) + .06 * music.x + v.w * .8;
  vec3 b = vec3(x, y * wide, (abs(y) * .55 * wide - x * x * bend * .5 + x * bend * .55) * 1.);
  float slope_ = bend * .55 - x * bend;
  n = normalize(vec3(-slope_, -sign(y) * .5, 1.));
  float open = (.66 + .3 * (seed.w - .5)) * side + sin(t * 1.1 + seed.y * TAU) * .05;
  mat3 m = turnZ(kin.x + open) * turnX((seed.x - .5) * .7 + side * .25 + v.w * side * 1.1);
  a = m * (b * reach); a.z += seed.z * 4. * unit; n = m * n;
  tint = mix(vec3(.012, .2, .06), vec3(.09, .5, .03), seed.y * .9);
  if (seed.w > .84) tint = vec3(.3, .7, .05);
  glow = home.w;
}`,no=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float lit = max(dot(n, key.xyz), 0.);
  if (glow < -.5) return tint * (.4 + lit);
  float x = on.x, y = on.y, side = abs(y);
  /* Deep cuts between the ribs, as on the big leaves by the path. */
  float rib = x * 7.5 - side * 2.1;
  float cut = abs(fract(rib) - .5);
  if (side > .5 + .32 * who.x && cut > .5 - .2 * (side - .4) && x > .16 && x < .88) discard;
  float mid = exp(-sq(y * 8.)) , vein = exp(-sq((fract(rib + .5) - .5) * 6.5)) * (1. - side * .55);
  float net = max(mid, vein * .8);
  vec3 c = tint * (keyColor.rgb * lit * .9 + haze(at, 4.) * .7 + .05);
  /* The moon is behind them: flesh glows, veins stay brighter still. */
  float through = pow(max(dot(-n.xy, key.xy) * .5 + .55, 0.), 1.5);
  c += tint * vec3(.9, 1., .4) * through * .5 * (1. - .35 * side);
  /* Sap: light that climbs through every letter, faster on the beat. */
  float climb = fract(glow * 3. - t * .24 + x * .05);
  float sap = exp(-climb * 5.) + .25 + .4 * beat;
  c += mix(vec3(.45, 1., .15), vec3(1., 1., .7), mid) * net * sap * 1.15;
  shine_ = net * sap;
  float wax = pow(max(dot(n, normalize(vec3(-.3, -.7, .8))), 0.), 20.);
  c += vec3(.6, 1., .7) * wax * .28;
  /* A dark rim tells one blade from the next. */
  return c * (1. - .45 * smoothstep(.72, 1., side));
}`,ro={grain:2,key:{from:[.55,.45,.6],color:[.95,1.05,.65]},leaveSeconds:1.2,swarms(e){let t=ga(e),n=b([_a(e)],e),r=n.reduce((e,t)=>e+t.length,0),i=g(n,r/(3.6*t),e=>{e.kind=9,e.z=-2*t}),a=g(n,r/(2.6*t),(e,n,r)=>{e.kind=r%2;let i=r%2?1:-1;e.x+=n.x*i*.6*t,e.y+=n.y*i*.6*t,e.z=r%5*t}),o=Array.from({length:46},(e,n)=>({...a[Math.floor(n/46*a.length)],z:14*t}));return[{as:`solid`,seats:[...i,...a],live:eo,mesh:function(){let[e,t]=[9,4],n=[],r=(r,i)=>n.push(r/e,i/t*2-1,0,0,0,1);for(let n=0;n<e;n++)for(let e=0;e<t;e++)r(n,e),r(n+1,e),r(n+1,e+1),r(n,e),r(n+1,e+1),r(n,e+1);return new Float32Array(n)}(),form:to,finish:no},{as:`light`,seats:o,live:`
        void born(inout vec4 p, inout vec4 v){ p.xyz = home.xyz; v = vec4(0.); }
        void live(inout vec4 p, inout vec4 v){
          float a = t * (.3 + .3 * seed.x) + seed.y * TAU;
          vec3 to = home.xyz + vec3(cos(a * 1.3) * 22., sin(a * 1.7 + seed.z * 9.) * 15., sin(a) * 20.) * unit;
          spring(p, v, to, 8., 3.); handle(p, v, .6, 40. * unit);
          p.w = pow(.5 + .5 * sin(t * (1. + seed.w * 2.) + seed.x * 40.), 3.) * smoothstep(1., 2., age) * (1. - smoothstep(0., .3, leave));
        }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = (2.2 + 1.6 * seed.y) * unit; stretch = 0.; c = vec3(.8, 1., .3) * p.w * (.8 + beat); }`}]},spill:`vec4 spill(vec2 at){
    vec4 shade = printed(at - vec2(-7., 9.) * unit, 3.);
    return vec4(printed(at, 4.).rgb * .2, shade.a * .25);
  }`},io=({h:e,w:t,wide:n})=>n?e/405:t/420;function ao({wide:e}){let t={alphabet:`caps`,track:30,space:52};return e?[{...t,text:`50 MIL`,x:.085,y:.216,width:.375,tall:.68},{...t,text:`PIEX`,x:.085,y:.355,width:.245,tall:.68}]:[{...t,text:`50 MIL PIEX`,x:.09,y:.15,width:.82,tall:.98}]}var oo=`
/* Above the video of a phone there is no room to sway: the word gives back most of what the camera moves. */
vec2 steady(){ return size.y > size.x ? view.xy * vec2(.5, .8) : vec2(0.); }
void born(inout vec4 p, inout vec4 v){ p.xyz = home.xyz; p.w = 0.; }
void live(inout vec4 p, inout vec4 v){
  float a = age - .1 - kin.y * .6 - kin.z * .2;
  float up = a <= 0. ? 0. : 1. - exp(-a * 6.) * cos(a * 7.);
  up *= 1. - smoothstep(0., .3, leave * 1.4 - kin.y * .4);
  /* Islands of land: they ride on the air, letter by letter. */
  vec3 to = home.xyz + vec3(0., (sin(t * .7 + kin.y * 21.) * 1.6 + (1. - min(up, 1.)) * 26. + leave * leave * 150.) * unit, 0.);
  to.xy += steady();
  spring(p, v, to, 130., 14.);
  p.w = up;
}`,so=`
uniform float skirt;
const float STEPS = 7.;
/* 0 at the rim of the land to 1 on the ridge, wobbling like a hand-dug bank. */
float land(vec2 q){
  float d = body(q).r / skirt;
  if (d <= 0.) return -1.;
  /* The lower the bank, the further it wanders from the letter it was dug around. */
  d += (cloud(q / (13. * unit)) - .5) * .62 * (1. - smoothstep(.45, .74, d));
  return d < .04 ? -1. : clamp(d * 1.12, 0., .999);
}
float level(float d){ return d < 0. ? -1. : (floor(d * STEPS) + 1.) / STEPS; }
vec4 ink(vec2 at){
  float tall = 15. * unit;
  /* A hand presses the land down softly; a click sends a wave through it. */
  float hand = exp(-dot(at - mouse.xy, at - mouse.xy) / sq(30. * unit)) * touch.x;
  float wave = force * exp(-sq((length(at - epicentre) - ring) / (14. * unit)));
  tall *= 1. - .45 * hand + wave * .8 + beat * .1;
  float hit = -1., z = 0., step_ = tall / 20.; vec2 q = at;
  for (int i = 0; i <= 20; i++) {
    z = tall - float(i) * step_;
    q = at + vec2(0., z);
    if (level(land(q)) * tall >= z - .01) { hit = level(land(q)); break; }
  }
  if (hit < 0.) {
    /* The underside: roots and rock that hang below. */
    for (int i = 1; i <= 8; i++) {
      float down = float(i) * 1.5 * unit; vec2 u = at - vec2(0., down);
      float deep = body(u).r * (1.1 + 1.3 * cloud(vec2(u.x / (2.2 * unit), 3.)));
      if (deep > down * 1.1) {
        float lit = cloud(at / (2. * unit)) * .5 + .4;
        return vec4(mix(vec3(.03, .2, .1), vec3(.01, .07, .045), down / (12. * unit)) * lit * 1.6, 1.);
      }
    }
    return vec4(0.);
  }
  bool wall = hit * tall > z + step_ * 1.01;
  float d = land(q), in_ = fract(d * STEPS), tier = floor(d * STEPS);
  vec2 g = slope(q, 1.2 * unit);
  float facing = dot(normalize(g + 1e-4), -key.xy);
  vec3 c;
  if (wall) {
    c = mix(vec3(.02, .13, .06), vec3(.05, .3, .1), cloud(at / vec2(1.5, 4.) / unit)) * (1. + .9 * max(facing, 0.));
  } else {
    bool top = tier > STEPS - 1.5;
    /* Rows of the crop follow the bank, as the plough did. */
    float row = smoothstep(.3, .7, abs(fract(body(q).r / (1.55 * unit)) - .5) * 2.);
    float leaf = cloud(q / (.9 * unit));
    vec3 crop = mix(vec3(.015, .15, .05), vec3(.05, .42, .07), row * .6 + leaf * .4);
    if (top) c = mix(vec3(.32, .64, .04), vec3(.74, .9, .38), row * .5 + leaf * .4);
    else if (mod(tier, 3.) < .5) {
      /* Flooded: the sky lies in it, and the moon where the bank lets it. */
      vec2 r = ripple(at).yz * 6.;
      vec3 sky = haze(vec2(at.x + r.x * 20., size.y * .16 + (at.y - size.y * .2) * .4), 2.);
      float moon = pow(.5 + .5 * sin(q.x / (7. * unit) + t * .6 + cloud(q / (4. * unit)) * 7. + r.x * 9.), 9.);
      c = sky * 1.1 + vec3(.01, .16, .12) + vec3(.6, 1., .55) * moon * .45;
    } else c = crop;
    c *= (top ? 1. : .55 + .5 * hit) * (.72 + .5 * max(facing, 0.) + .2 * (1. - max(-facing, 0.)));
    /* The kerb of every step catches the light. */
    c += vec3(.6, 1., .35) * (1. - smoothstep(.0, .22, in_)) * (.07 + .3 * max(facing, 0.)) * (top ? 1.6 : 1.);
    c *= 1. - .3 * smoothstep(.75, 1., in_) * float(!top);
    /* On the beat, light climbs the terraces from the water to the ridge. */
    c += vec3(.55, 1., .2) * exp(-sq((d - (1. - beat) * 1.3) * 5.)) * .5 * beat;
    /* Lamps of the people who work there. */
    vec2 k = floor(q / (6. * unit)); vec4 r4 = soft(k * 3.7 + .5);
    float lamp = step(.67, r4.r) * exp(-dot(q - (k + .5) * 6. * unit, q - (k + .5) * 6. * unit) / sq(1.05 * unit));
    c += vec3(1., 1., .6) * lamp * (.9 + .5 * sin(t * 2. + r4.g * 50.)) * (top ? .5 : 1.4);
  }
  return vec4(c, 1.);
}`,co={key:{from:[.75,.35,.55],color:[1,1,.75]},leaveSeconds:1.2,swarms(e){let t=io(e),n=b(ao(e),e),r=n.reduce((e,t)=>e+t.length,0);return[{as:`fluid`,blend:`max`,seats:g(n,r/(1.2*t)),live:oo,form:`uniform float skirt;
        void drop(out vec2 radii, out float angle, out float weight, out float extra){
          radii = vec2(skirt * p.w); angle = 0.; weight = p.w > .02 ? 1. : 0.; extra = 0.; }`,ink:so}]},tune:({stage:e})=>({skirt:(e.wide?22:15)*io(e)}),spill:`vec4 spill(vec2 at){
    vec4 above = printed(at - vec2(-8., 26.) * unit, 3.);
    return vec4(printed(at, 4.).rgb * .14, above.a * .2);
  }`};function lo({wide:e}){let t={alphabet:`caps`,track:40};return e?[{...t,text:`QUE`,x:.06,y:.216,width:.215,tall:.88},{...t,text:`RARO`,x:.045,y:.376,width:.262,tall:.9}]:[{...t,text:`QUE RARO`,x:.065,y:.158,width:.87,space:44,tall:1.1}]}var uo=({h:e,w:t,wide:n})=>n?e/405:t/420,fo=e=>(e.wide?8.8:7.2)*uo(e),po=`
uniform float fat;
float filled(){
  float a = age - .12 - kin.y * .45 - kin.z * .2;
  return a <= 0. ? 0. : 1. - exp(-a * 5.2) * cos(a * 8.5);
}
/* Above the video of a phone there is no room to sway: the word gives back most of what the camera moves. */
vec2 steady(){ return size.y > size.x ? view.xy * vec2(.5, .8) : vec2(0.); }
vec3 afloat(vec3 q){
  float o = kin.y * 23.;
  /* Every letter rides on its own breath of air. */
  q.x += (sin(t * .62 + o) * 2.6 + (q.y / unit - 90.) * .035 * sin(t * .8 + o * 1.7)) * unit;
  q.y += (sin(t * .83 + o * 2.1) * 3.2 - beat * 1.6 * sin(o * 5. + 1.)) * unit;
  q.z += sin(t * .5 + o) * 12. * unit;
  return q;
}
void born(inout vec4 p, inout vec4 v){ p.xyz = home.xyz + vec3(0., 46. * unit, 0.); p.w = 0.; v.w = 0.; }
void live(inout vec4 p, inout vec4 v){
  float air_ = filled(), off = smoothstep(0., .1, leave - kin.y * .3);
  vec3 to = afloat(home.xyz);
  to.xy += steady();
  /* Without air the silk hangs from nothing: it lies low and creased. */
  to.y += (1. - min(air_, 1.)) * (44. + 9. * sin(seed.x * TAU)) * unit;
  spring(p, v, to, 92. * (1. - off), mix(8., 1.2, off));
  vec2 d = project(p.xyz).xy - mouse.xy;
  float near = exp(-dot(d, d) / sq(30. * unit)) * touch.x * (1. - off) * dt;
  v.xy += mouse.zw / max(1., length(mouse.zw) / (380. * unit)) * near * 6. + normalize(d + .01) * near * 420. * unit;
  vec2 e = project(p.xyz).xy - epicentre;
  v.w = max(v.w * exp(-dt * 3.4), kick * exp(-dot(e, e) / sq(34. * unit)) * .75);
  v.xyz += vec3(normalize(e + .01), 0.) * kick * 170. * unit * exp(-dot(e, e) / sq(46. * unit));
  v.xy += airAt(p.xyz) * dt * 6.;
  /* Let go, they race off on the air that leaves them. */
  v.xyz += off * vec3(260. * sin(age * 9. + kin.y * 40.), -1500. + 500. * sin(kin.y * 31.), 300.) * unit * dt;
  float full = air_ * (1. - .55 * smoothstep(0., .5, leave)) - v.w * .62 - near * 8.;
  p.w += (full - p.w) * (1. - exp(-dt * 16.));
}`,mo=`
uniform float fat;
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  mat3 m = turnZ(kin.x);
  glow = 0.;
  if (kin.w > 8.) {
    a = m * (a * vec3(2.4, .5, .5) * unit); n = m * n; tint = vec3(.05, .16, .08); return;
  }
  float air_ = clamp(p.w, 0., 1.35);
  /* Each stroke swells in the middle and is gathered at its ends. */
  float wide = fat * (.28 + .72 * air_) * (.74 + .36 * pow(sin(3.14159 * clamp(kin.z, .03, .97)), .6)) * (1. + .035 * music.x);
  float crease = (1. - min(air_, 1.)) * .5 * sin(atan(a.z, a.y) * 5. + seed.x * 9.);
  a = m * (a * vec3(wide * .9, wide * (1. + crease), wide * (1. - crease * .5)));
  /* Along the tube the balls must not show, only at its round ends. */
  n.x *= smoothstep(.09, .0, min(kin.z, 1. - kin.z));
  n = m * normalize(n + vec3(0., 0., crease));
  tint = vec3(1.);
  glow = air_;
}`,ho=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  if (who.w > 8.) return tint * (.6 + haze(at, 3.));
  float lit = max(dot(n, key.xyz), 0.);
  /* Gores run the length of the tube, like those of the balloon we fly in. */
  float around = atan(on.z, on.y) / TAU * 8. + .72, gore = fract(around), lot = mod(floor(around), 8.);
  tint = mod(lot, 2.) < .5 ? vec3(.5, .74, .46) : vec3(.02, .3, .1);
  float seam = min(gore, 1. - gore);
  /* The cloth puckers along the thread that holds two gores together. */
  float pull = (cloud(at / (1.7 * unit)) - .5) * smoothstep(.3, .0, seam);
  lit = clamp(lit + pull * .5, 0., 1.);
  float edge = 1. - max(n.z, 0.);
  /* Satin: a soft fall into emerald shade, never into black. */
  float turn = smoothstep(0., .95, lit);
  vec3 c = tint * mix(vec3(.03, .2, .1), keyColor.rgb * 1.05, turn) + tint * haze(at, 4.) * (.5 - .4 * n.y);
  /* Moonlight comes through the silk, and the burner breathes inside it on the beat. */
  float flame = .05 + beat * .22 + music.x * .1;
  c += tint * vec3(.75, 1., .25) * flame * (.35 + .65 * max(n.y, 0.)) * glow;
  c += tint * pow(edge, 2.5) * max(dot(n.xy, key.xy), 0.) * 1.5;
  float sheen = pow(max(dot(n, normalize(vec3(-.35, -.75, .75))), 0.), 14.) * (1. + pull);
  c += vec3(.8, 1., .8) * (sheen * .5 + pow(max(dot(n, normalize(vec3(.5, .1, .8))), 0.), 60.) * .7);
  c *= 1. - .5 * smoothstep(.07, .0, seam);
  return c;
}`,go={grain:2,key:{from:[.62,.35,.62],color:[1,1.05,.72]},leaveSeconds:1.2,swarms(e){let t=uo(e),n=b(lo(e),e),r=n.reduce((e,t)=>e+t.length,0),i=g(n,r/(fo(e)*.26)),a=e.wide?n.filter(e=>e.word===0):n,o=e.wide?e.h*.31:e.h*.2;return[{as:`solid`,seats:[...function(e,t,n){let r=new Map;for(let t of e)r.set(t.letter,[...r.get(t.letter)??[],t]);return[...r.values()].flatMap(e=>{let r=e.flatMap(e=>e.points),i=r.map(e=>e.x),[a,o]=[Math.min(...i),Math.max(...i)];return[a,o].flatMap(i=>{let a=r.filter(e=>Math.abs(e.x-i)<4*t),o=Math.max(...a.map(e=>e.y)),s=n(i),c=Math.max(1,Math.ceil((s-o)/(3*t)));return Array.from({length:c},(n,r)=>({x:i,y:o+(s-o)*(r+.5)/c,z:-3*t,angle:Math.PI/2,order:e[0].order,own:r/c,kind:9}))})})}(a,t,()=>o),...i],live:po,mesh:function(){let e=[],[t,n]=[8,20],r=e=>{let n=Math.cos(e/t*Math.PI);return{x:n,r:Math.sqrt(1-n*n)}};for(let i=0;i<t;i++){let[t,a]=[r(i),r(i+1)],o=(t,n)=>{let[r,i]=[Math.cos(n),Math.sin(n)];e.push(t.x,t.r*r,t.r*i,t.x,t.r*r,t.r*i)};for(let e=0;e<n;e++){let[r,i]=[e,e+1].map(e=>e/n*Math.PI*2);o(t,r),o(a,r),o(a,i),o(t,r),o(a,i),o(t,i)}}return new Float32Array(e)}(),form:mo,finish:ho}]},tune:({stage:e})=>({fat:fo(e)}),spill:`vec4 spill(vec2 at){
    /* Their shade on the clouds, and a little of their colour. */
    vec4 near = printed(at - vec2(-10., 12.) * unit, 3.);
    return vec4(printed(at, 4.).rgb * .22, near.a * .22);
  }`},_o=({wide:e})=>{let t={alphabet:`caps`,track:30};return e?[{...t,text:`SOY`,x:.05,y:.272,width:.245,tall:.92},{...t,text:`PEOR`,x:.07,y:.474,width:.336,tall:.9}]:[{...t,text:`SOY PEOR`,x:.06,y:.158,width:.88,tall:1.12,track:24,space:34}]};function es(e=26,t=3){let n=[];for(let r=0;r<e;r++)for(let i=0;i<t;i++){let[a,o]=[r,r+1].map(t=>t/e*2-1),[s,c]=[i,i+1].map(e=>e/t*2-1);for(let[e,t]of[[a,s],[o,s],[o,c],[a,s],[o,c],[a,c]])n.push(e,t,0,0,0,1)}return new Float32Array(n)}var ts=`
float here(){ return smoothstep(0., 1., (age - .15 - kin.y * .7 - seed.w * .55) / .7); }
float gone(){ return smoothstep(0., .4, leave * 1.5 - kin.y * .3 - seed.w * .5); }
void born(inout vec4 p, inout vec4 v){
  p.xyz = home.xyz + vec3(size.x * (.7 + .5 * seed.x), (seed.y - .7) * 260. * unit, (seed.z - .3) * 320. * unit);
  v = vec4(-420. * unit, 0., 0., seed.z * 9.); p.w = 1.;
}
void live(inout vec4 p, inout vec4 v){
  float k = here(), off = gone();
  vec3 to = vec3(home.xy, home.z * 1.4 * unit + 4. * unit);
  /* The gust that lifts one piece lifts its neighbours a moment later. */
  float gale = smoothstep(.56, .78, cloud(vec2(to.x * .008 / unit + t * .55, to.y * .006 / unit)));
  to.xy += vec2(-1., .3) * gale * 2.2 * unit;
  if (k < 1. && off <= 0.) v.y += sin(t * 5. + seed.x * TAU) * 260. * unit * dt * (1. - k);
  spring(p, v, to, 84. * k * (1. - off), mix(.5, 10.5, k * (1. - off)));
  handle(p, v, 2.7 * (1. - off), 34. * unit);
  v.xyz += off * vec3(-1500. - 900. * seed.x, -520. + 900. * (seed.y - .3), 500. * (seed.z - .3)) * unit * dt;
  float loose = clamp(length(p.xyz - to) / (20. * unit), 0., 1.);
  float aim = max(loose, gale * (.34 + .4 * music.x) + beat * .12 * step(.6, seed.y));
  p.w += (aim - p.w) * (1. - exp(-dt * (aim > p.w ? 9. : 3.2)));
  v.w += dt * loose * (4. + 5. * seed.y);
}`,ns=`
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float hl = kin.z, hw = home.w;
  /* It is held by one end: the other one curls up and shivers. */
  float end = seed.x < .5 ? -1. : 1., d = (a.x * end + 1.) * .5;
  float shiver = sin(t * (7. + 4. * seed.y) - d * 5. + seed.z * TAU) * .5 * p.w;
  float curl = (.16 + seed.y * .3 + p.w * 1.25 + shiver) * d * d;
  float cup = (.1 + .16 * seed.w) * a.y;
  vec3 q = vec3((d * 2. - d * curl * curl * .33 - 1.) * end * hl, a.y * hw, d * curl * hl * .8 + a.y * a.y * hw * .1);
  n = normalize(vec3(-sin(curl) * end, -cup, cos(curl)));
  /* Where this point was on the photograph before somebody tore it. */
  vec2 on_ = home.xy + spin(kin.x) * vec2(a.x * hl, a.y * hw);
  tint = vec3((on_ - frame.xy) / frame.zw, hl); glow = hw;
  float tumble = smoothstep(.3, 1., clamp(length(p.xyz - home.xyz) / (46. * unit), 0., 1.));
  mat3 m = turnZ(kin.x + v.w * (seed.x - .5) * tumble) * turnX(sin(v.w) * tumble * 1.6) * turnY(cos(v.w * .8) * tumble * 1.1);
  a = m * q; n = m * n;
}`,rs=`
/* The photograph: this same bay on the evening it was taken. */
vec3 photo(vec2 u){
  float sea = .64;
  float veil_ = cloud(vec2(u.x * 5., u.y * 19.) + 3.);
  vec3 c = mix(vec3(.05, .006, .16), vec3(.5, .01, .2), smoothstep(-.05, .22, u.y));
  c = mix(c, vec3(1., .07, .13), smoothstep(.14, .42, u.y));
  c = mix(c, vec3(1., .27, .38), smoothstep(.36, .64, u.y));
  c = mix(c, c * .28 + vec3(.03, 0., .08), smoothstep(.47, .62, veil_) * .85);
  c += vec3(1., .32, .36) * smoothstep(.6, .72, veil_) * .35;
  vec2 s = (u - vec2(.56, .5)) * vec2(frame.z / frame.w, 1.);
  c = mix(c, vec3(1., .95, .86), smoothstep(.215, .2, length(s)));
  c += vec3(.7, .2, .2) * exp(-dot(s, s) * 9.) * .35;
  if (u.y > sea) {
    float q = (u.y - sea) / (1. - sea);
    c = mix(vec3(.01, .3, .52), vec3(.02, .62, .74), q);
    float line = cloud(vec2(u.x * 7., u.y * 62. + u.x * 3.));
    c = mix(c, vec3(.75, 1., .98), smoothstep(.6, .68, line) * .7);
    c = mix(c, vec3(1., .5, .5), exp(-sq((u.x - .56) * 9.)) * smoothstep(.42, .6, line));
  }
  return c;
}
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  vec2 inPx = vec2(on.x * tint.z, on.y * glow) / unit;
  /* Nobody tears a rectangle: the ends run off at a slant and the sides close to a wedge. */
  vec2 to = vec2(tint.z, glow) / unit - abs(inPx);
  to.x -= (.5 + .5 * on.y * sign(who.y - .5)) * glow / unit * (.5 + 1.1 * who.z);
  to.y -= (.5 + .5 * on.x * sign(who.z - .5)) * glow / unit * .34 * who.x;
  float rag = cloud(inPx * .22 + who.xy * 90.) - .5, fine = cloud(inPx * .9 + who.yz * 70.) - .5;
  float e = min(to.x, to.y) + rag * 3.6 + fine * 2.2 - .5;
  if (e < 0.) discard;
  /* A tear bares the white core of the paper, wide on one side and thin on the other. */
  float side = on.y * (who.x < .5 ? 1. : -1.) > 0. ? 1. : .25;
  float core = 1. - smoothstep(0., .5, e - (.35 + 1.5 * side) * (.7 + fine * 2.4 + rag));
  bool back = n.z < 0.;
  /* Creases: flat facets, each with its own lean. */
  vec2 cell = floor((inPx + rag * 7.) / vec2(12., 9.) + who.xy * 9.);
  vec4 lean = texelFetch(noise, ivec2(mod(cell * 7. + who.z * 200., 256.)), 0);
  vec3 m = normalize((back ? -n : n) + vec3(lean.xy - .5, 0.) * .5 + vec3(fine, rag, 0.) * .16);
  vec3 white = vec3(.94, .88, .9);
  vec3 c = back ? white * .86 : mix(photo(tint.xy), white, core);
  if (!back) c *= .96 + .1 * fine;
  float lit = max(dot(m, key.xyz), 0.);
  float shine = pow(max(dot(m, normalize(key.xyz + vec3(0., 0., 1.))), 0.), 26.) * (1. - core) * .3;
  /* The low sun comes through the raised end. */
  float through = pow(1. - abs(n.z), 1.5) * .5;
  float dent = mix(.62, 1., smoothstep(0., 7., e + 2.5));
  c = c * (keyColor.rgb * (lit * .98 + through) + haze(at, 4.) * .16 + vec3(.07, .04, .11)) * dent + keyColor.rgb * shine;
  vec2 hand = (at - mouse.xy) / (70. * unit);
  c += c * vec3(1., .75, .7) * exp(-dot(hand, hand)) * touch.x * .4;
  return c / max(1., exposure() * .86);
}`,is={grain:2.5,leaveSeconds:1.4,key:{from:[-.34,-.42,.84],color:[1.1,.98,.98]},swarms(e){let t=b(_o(e),e),n=t.flatMap(e=>e.points.map(e=>e.y)),r=e.wide?2.35:1,i=function(e,t){let n=Y(41),r=[];for(let{points:i,order:a,length:o}of e){let e=o/(i.length-1);for(let o=0;o<i.length-1;){let s=o+1,c=()=>{let e=i[s].angle-i[Math.min(o+1,i.length-1)].angle;return Math.abs(Math.atan2(Math.sin(e),Math.cos(e)))};for(;s<i.length-1&&c()<.8;)s++;(i.length-1-s)*e<t*.1&&(s=i.length-1);let l=i[o],u=i[s],d=t*(.115+n()*.045);r.push({x:(l.x+u.x)/2+(n()-.5)*t*.02,y:(l.y+u.y)/2+(n()-.5)*t*.02,z:r.length%5,angle:Math.atan2(u.y-l.y,u.x-l.x)+(n()-.5)*.16,own:Math.hypot(u.x-l.x,u.y-l.y)/2+d*.85,s:d,order:a}),o=s}}return r}(t,(Math.max(...n)-Math.min(...n))/r);return[{as:`solid`,z:e.wide?1.6:3,seats:i,mesh:es(),live:ts,form:`uniform vec4 frame;${ns}`,finish:`uniform vec4 frame;${rs}`}]},tune({stage:{w:e,h:t,wide:n}}){return{frame:n?[e*.04,t*.08,e*.46,t*.5]:[e*.05,t*.02,e*.9,t*.15]}},spill:`vec4 spill(vec2 at){
    /* A soft shade that sets the paper off from the evening behind it. */
    float a = printed(at + vec2(-4., -6.) * unit, 2.).a;
    return vec4(vec3(.02, .003, .05) * a * .66, a * .66);
  }`},as=`
/* 0 while the halves are apart, 1 when they are one. It happens as the song starts and again every
   twelve seconds: they lean away from one another, hang there, and slam shut. */
float cycle(){ return age < 3. ? -1. : mod(t, 12.); }
float apart(){
  float far = pow(1. - clamp((age - .1) / .95, 0., 1.), 3.) * 1.6;
  float c = cycle();
  float again = c < 0. ? 0. : smoothstep(0., .75, c) * (1. - smoothstep(1., 1.13, c));
  return max(far, again * .085);
}
float flash(){
  float c = cycle(), a = age - .82, b = c - 1.1;
  return max(a > 0. ? exp(-a * 2.6) : 0., b > 0. && c > 0. ? exp(-b * 2.6) : 0.);
}
float gone(){ return smoothstep(0., 1., leave * 1.25 - seed.x * .2); }`,os=`${as}
void born(inout vec4 p, inout vec4 v){ p = home; p.x += (kin.w < .5 ? -1. : 1.) * size.x * .9; v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  float side = kin.w < .5 ? -1. : 1., far = apart();
  /* Each half keeps its own path: one comes low from the left, the other high from the right. */
  vec3 to = home.xyz + vec3(side * far * size.x * .55, -side * far * (22. + 14. * sin(home.x * .03)) * unit, far * 60. * unit);
  to.x += side * music.x * .35 * unit;
  to.xy += vec2(side, -side * .4) * pow(gone(), 2.) * size.x * .6;
  spring(p, v, to, 420., 26.);
  handle(p, v, 3., 32. * unit);
  /* A finger prises the halves apart where it presses. */
  vec2 d = project(p.xyz).xy - mouse.xy;
  v.xy += vec2(-sin(kin.x), cos(kin.x)) * side * (touch.y * 900. + touch.x * 130.) * exp(-dot(d, d) / sq(26. * unit)) * unit * dt * 4.;
}`,ss=`${as}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float side = kin.w < .5 ? -1. : 1.;
  a *= vec3(kin.z, thick_, thick_ * 1.25) ;
  mat3 m = turnZ(kin.x);
  a = m * a; n = m * n;
  float loose = length(p.xy - home.xy) / unit;
  tint = vec3(kin.w, loose, home.x + home.y * .4); glow = flash();
}`,cs=`
uniform float thick_;
vec3 finish(vec3 load, vec3 n, float flash_, vec2 at){
  /* Two chiselled faces meet at a ridge: gold on one side, magenta on the other. */
  float lit = max(dot(n, key.xyz), 0.), face = max(n.z, 0.);
  vec3 gold = vec3(1.25, .43, .03), rose = vec3(.82, .025, .27);
  vec3 dye = load.x < .5 ? gold : rose;
  vec3 h = normalize(key.xyz + vec3(0., 0., 1.));
  /* A bar of light slides over the whole word, as over polished metal. */
  float sweep = exp(-sq((fract(load.z / (260. * unit) - t * .13) - .5) * 11.));
  vec3 c = dye * (vec3(.1, .05, .1) + keyColor.rgb * lit * lit * 1.05);
  c += mix(dye, vec3(1.3, .8, .4), .25) * (pow(max(dot(n, h), 0.), 26.) * .16 + sweep * .42 * face);
  /* The walls are plum and fall away into the shadow of the roof. */
  float wall = smoothstep(.35, .1, n.z);
  c = mix(c, vec3(.045, .005, .055) + dye * (.03 + lit * .1), wall);
  /* The joint is white hot when they meet and still warm long after. */
  float seam = exp(-abs(on.y) * 9.) * step(.2, face);
  float open_ = smoothstep(1.2, 5., load.y);
  c += vec3(1.35, 1.05, .7) * seam * (.16 + flash_ * 2.6 + beat * .3 + open_ * 1.1);
  shine_ = seam * (.3 + flash_ + open_) + flash_ * .4;
  c += dye * flash_ * .4;
  return c / max(1., exposure() * .72);
}`,ls={contact:.7,grain:2,key:{from:[-.62,-.55,.55],color:[1.15,1,.82]},leaveSeconds:.9,tune:({stage:e})=>({unit:X(e),thick_:(e.wide?8.6:5.6)*X(e)}),swarms(e){let t=ae(e),n=X(e),r=b((e=>(e.wide?[{text:`SUPER`,x:.062,y:.222,width:.27,tall:.92},{text:`GOTENKS`,x:.062,y:.44,width:.42,tall:1.06}]:[{text:`SUPER`,x:.15,y:.108,width:.7,tall:.42},{text:`GOTENKS`,x:.08,y:.17,width:.84,tall:.6}]).map(t=>ie(e,{...t,alphabet:`caps`,track:32})))(e),e),i=r.reduce((e,t)=>e+t.length,0)/n,a=Math.round(i/1.9),o=e=>g(r,a,t=>{t.own=2.3*n,t.kind=e}),s=ss.replace(`void form`,`uniform float thick_;
void form`),c=e=>{let t=[[0,.62],[e,.16],[e,-1],[0,-1]];return O(e>0?t:t.reverse())};return[{as:`solid`,z:t,seats:o(0),live:os,mesh:c(-1),form:s,finish:cs},{as:`solid`,z:t,seats:o(1),live:os,mesh:c(1),form:s,finish:cs},{as:`light`,z:t,seats:g(r,e.wide?1300:700),live:`${as}
          void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 1.); v = vec4(0.); }
          void live(inout vec4 p, inout vec4 v){
            p.w += dt * (.55 + .9 * seed.y);
            if (p.w > 1. && (flash() > .82 || seed.x < beat * .04)) {
              float a = kin.x + 1.5708 + step(.5, seed.z) * 3.14159 + (seed.w - .5) * 1.1;
              p = vec4(home.xy, 10. * unit, 0.);
              v = vec4(vec2(cos(a), sin(a)) * (20. + 190. * seed.y * seed.w) * unit, 0., 0.);
            }
            v.xy += airAt(p.xyz) * dt * 3.; v.y += 70. * unit * dt; v.xyz *= exp(-dt * 2.2);
            handle(p, v, .8, 34. * unit);
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
            radius = (.45 + .6 * seed.w * seed.w) * unit; stretch = min(length(v.xy) * .05, 9. * unit);
            c = mix(vec3(1.5, .75, .2), vec3(1.4, .35, .7), seed.x) * sq(max(1. - p.w, 0.)) * 2. * (1. - smoothstep(0., .3, leave)); }`}]},spill:`vec4 spill(vec2 at){
    /* A hard shadow on the bricks, down and to the right, and the glow of the joint around it. */
    vec4 l = printed(at + vec2(-7., -7.) * unit, 1.5); vec3 far = printed(at, 5.).rgb;
    return vec4(far * vec3(1.1, .6, .5) * .16, min(l.a * .7, .6));
  }`};function us(e,t,n,r,i=t){let a=new Map;for(let{points:o,order:s}of e)for(let e of o){let o=Math.ceil(t/n),c=Math.ceil(i/r),[l,u]=[Math.round(e.x/n),Math.round(e.y/r)];for(let d=l-o;d<=l+o;d++)for(let o=u-c;o<=u+c;o++){let[c,l]=[d*n,o*r];if(Math.abs(c-e.x)>t||Math.abs(l-e.y)>i)continue;let u=d*65536+o;a.has(u)||a.set(u,{x:c,y:l,order:s,column:d,row:o})}}return[...a.values()]}var ds=e=>ie(e,e.wide?{text:`5202`,alphabet:`caps`,x:.062,y:.345,width:.4,track:28,tall:.92}:{text:`5202`,alphabet:`caps`,x:.09,y:.136,width:.82,track:28,tall:.4}),fs=`
uniform vec4 frame_; uniform float reach_;
/* How far up a column is driven: the low notes play on the left, the high ones on the right. */
float drive(float x){
  float s = clamp((x - frame_.x) / frame_.y, 0., 1.);
  float band = mix(mix(music.x, music.y, smoothstep(0., .5, s)), music.z, smoothstep(.45, 1., s));
  float jitter = cloud(vec2(x * .21, t * 3.1)) * 1.5 - .25;
  return clamp(.16 + band * .62 * (.55 + jitter) + music.w * .2 + beat * .16, .05, 1.);
}
float grown(){ return smoothstep(0., 1., (age - .1 - kin.y * .55 - seed.x * .2) / .55) * (1. - smoothstep(0., .6, leave * 1.4 - seed.x * .4)); }`,ps=`${fs}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  spring(p, v, home.xyz, 170., 11.);
  handle(p, v, 1.5, 32. * unit);
  float want = drive(home.x);
  p.w += (want - p.w) * (1. - exp(-dt * (want > p.w ? 22. : (kin.w > .5 && kin.w < 1.5 ? 1.1 : 4.5))));
}`,ms=`${fs}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float up = grown(), kind = kin.w;
  vec3 big;
  if (kind < .5) {
    /* A column: it stands on its foot and stretches with what it hears. */
    float long_ = (kin.z + p.w * 3.4 * reach_ * unit) * up;
    big = vec3(frame_.w * .4, max(long_, .01), 4.6 * unit);
    a = a * big; a.y -= long_ - kin.z;
  } else if (kind < 1.5) {
    /* The mark that remembers the last peak. */
    big = vec3(frame_.w * .34, .5 * unit, 4.6 * unit) * step(.5, up);
    a = a * big; a.y -= (2.5 + p.w * p.w * 26. * reach_ * (.35 + seed.x)) * unit;
  } else {
    big = vec3(1.18, 1.18, 1.4) * unit * up;
    a = a * big;
  }
  mat3 m = turnY(.42 + view.x * .012 + sin(t * .3 + home.x * .01) * .05);
  if (kind < 1.5) { a = m * a; n = m * n; }
  tint = vec3(kind, p.w, seed.y); glow = home.w;
}`,hs=`
uniform vec4 frame_; uniform float tall_;
vec3 finish(vec3 load, vec3 n, float s, vec2 at){
  float kind = load.x;
  float high = clamp((frame_.z - at.y) / tall_, 0., 1.2);
  vec3 low = vec3(.05, .72, 1.), mid = vec3(.36, .3, 1.), top = vec3(1., .36, 1.15);
  vec3 hue = mix(mix(low, mid, smoothstep(.15, .6, high)), top, smoothstep(.55, 1., high));
  float side = max(n.x, 0.), face = max(n.z, 0.);
  vec3 air_ = haze(at, 4.);
  shine_ = 1.;
  if (kind > .5 && kind < 1.5) return (vec3(1.1, 1.25, 1.35) * (.5 + face)) * 1.25 / max(1., exposure() * .7);
  if (kind > 1.5) {
    /* The small words are lamps on the tape: the head of the recorder reads them again and again. */
    float read_ = exp(-sq((fract(t * .19) * 1.3 - .15 - s) * 13.));
    vec3 c = mix(vec3(.5, .82, 1.), vec3(1.2, 1.1, 1.3), read_);
    return c * (.62 + read_ * 1.6 + beat * .22) * (.45 + face * .6) / max(1., exposure() * .75);
  }
  /* Lit segments with dark gaps between them, all on one grid across the figures. What is not
     lit still glows a little, so the figure is always whole however low the music is. */
  float cell = fract((frame_.z - at.y) / (3.3 * unit));
  float bar = smoothstep(.0, .12, cell) * smoothstep(.86, .72, cell);
  float on_ = smoothstep(.04, -.04, high - load.y * 1.08);
  float edge = exp(-abs(high - load.y * 1.08) * 26.);
  vec3 rest = mix(hue, vec3(.5, .42, 1.1), .35) * .8;
  vec3 c = mix(rest, hue * 1.4, on_) + vec3(1., .95, 1.1) * edge * .65;
  c = c * mix(.3 + .3 * (1. - on_), 1., bar) * (.42 + face * .72);
  /* The flank is dark glass that catches the avenue. */
  c = mix(c, air_ * .75 + hue * .13 * (1. + on_), side * 1.15);
  c += vec3(.8, .95, 1.1) * max(-n.y, 0.) * .8;
  shine_ = on_ * bar * (1. - side);
  return c * 1.15 / max(1., exposure() * .62);
}`,gs=`
void born(inout vec4 p, inout vec4 v){ p = vec4(along(home.w).xy, home.z, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  vec3 a = along(home.w);
  float wave = sin(home.w * 21. - t * 1.7) * 2.2 + sin(home.w * 9. + t * .9) * 2.4;
  vec3 to = vec3(a.xy + vec2(-sin(a.z), cos(a.z)) * wave * unit * (1. + music.x * 1.4), home.z);
  spring(p, v, to, 90., 9.);
  handle(p, v, 1.7, 34. * unit);
  v.xy += airAt(p.xyz) * dt * 2.;
  p.w = smoothstep(0., .1, (age - .2) / 1.5 - home.w) * (1. - smoothstep(0., .3, leave * 1.4 - home.w * .4));
}`,_s=`
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  vec3 way = along(home.w);
  float roll = .75 + sin(home.w * 26. - t * .8) * .95;
  mat3 m = turnZ(way.z) * turnX(roll);
  a = m * (a * vec3(kin.z, 4.3 * unit, .3 * unit) * p.w); n = m * n;
  tint = vec3(3., 0., 0.); glow = home.w;
}`,ec=`
vec3 finish(vec3 load, vec3 n, float s, vec2 at){
  vec3 h = normalize(vec3(-.3, -.55, .8));
  float gloss = pow(abs(dot(n, h)), 26.), sheen = pow(abs(dot(n, normalize(vec3(.7, .2, .7)))), 7.);
  float tick = step(.86, fract(s * 74. - t * .55)) * step(.1, abs(on.y));
  vec3 c = vec3(.028, .016, .075) + haze(at, 3.) * .16 + vec3(.3, .12, .75) * sheen * .4 + vec3(.6, .95, 1.1) * gloss * 1.1;
  return c + vec3(.35, .8, 1.) * tick * .3 / exposure();
}`,tc={grain:2,key:{from:[-.5,-.5,.7],color:[.8,.95,1.1]},tune({stage:e}){let{x:t,y:n,width:r,tall:i=1}=ds(e),a=r*e.w/316*100*i,o=4.1*X(e);return{unit:X(e),frame_:[t*e.w,r*e.w,n*e.h+7*X(e),o],reach_:e.wide?1:.35,tall_:a+14*X(e)}},path(e){let{w:t,h:n,wide:r}=e,i=r?`M${-.04*t} ${.12*n} C${.12*t} ${.05*n} ${.1*t} ${.34*n} ${.24*t} ${.27*n} C${.36*t} ${.2*n} ${.33*t} ${.07*n} ${.43*t} ${.09*n} C${.53*t} ${.12*n} ${.52*t} ${.36*n} ${.4*t} ${.365*n} C${.25*t} ${.37*n} ${.15*t} ${.355*n} ${-.05*t} ${.385*n}`:`M${-.06*t} ${.068*n} C${.2*t} ${.038*n} ${.2*t} ${.123*n} ${.5*t} ${.088*n} C${.8*t} ${.048*n} ${.9*t} ${.048*n} ${1.06*t} ${.098*n}`;return f(y(i,1).map(({x:e,y:t})=>({x:e,y:t,angle:0})))},swarms(e){let t=ae(e),n=X(e),r=4.1*n,[i,a]=e.wide?[9,9]:[7,3.4],o=(e.wide?2:1)*n,s=function(e,t){let n=[...e].sort((e,t)=>e.column-t.column||e.row-t.row),r=[];for(let{x:e,y:i,order:a,column:o,row:s}of n){let n=r[r.length-1];n?.column===o&&n.row===s-1?(n.foot=i+t/2,n.row=s):r.push({x:e,top:i-t/2,foot:i+t/2,order:a,column:o,row:s})}return r}(us(b([ds(e)],e),i*n,r,o,a*n),o),c=s.map(({x:e,top:t,foot:n,order:r})=>({x:e,y:(t+n)/2,own:(n-t)/2,order:r,kind:0})),l=new Map;for(let e of s)l.has(e.column)||l.set(e.column,e);let u=[...l.values()].map(({x:e,top:t,order:n})=>({x:e,y:t,order:n,kind:1})),d=(e.wide?2.9:2.7)*n,f=us(b([ie(e,{text:`TYPE BEAT`,alphabet:`caps`,track:30,space:40,...e.wide?{x:.058,y:.462,width:.408,tall:.68}:{x:.08,y:.169,width:.84,tall:.36}})],e),(e.wide?3:2.5)*n,d,d).map(({x:e,y:t,order:r})=>({x:e,y:t,z:4*n,order:r,s:r,kind:2})),p=tc.path?.(e),m=Math.round((p?.length??0)/(3.4*n));return[{as:`solid`,z:t,seats:Array.from({length:m},(e,t)=>({x:0,y:0,z:-26*n,s:(t+.5)/m,own:2.1*n,kind:3})),live:gs,mesh:E(),form:_s,finish:ec},{as:`solid`,z:t,seats:[...c,...u,...f],live:ps,mesh:E(),form:ms,finish:hs},{as:`light`,z:t,seats:g(b([ds(e)],e),e.wide?520:300),live:`void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, seed.x); v = vec4(0.); }
          void live(inout vec4 p, inout vec4 v){
            p.w += dt * (.7 + seed.y);
            if (p.w > 1.) { p = vec4(home.xy, 0., 0.); v = vec4((seed.z - .5) * 26., -(18. + 74. * music.x) * (.4 + seed.w), 0., 0.) * unit; v.w = step(seed.x, .15 + beat * .7); }
            v.xy += airAt(p.xyz) * dt * 3.; v.y += 30. * unit * dt; handle(p, v, .8, 34. * unit);
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = (.4 + .4 * seed.w) * unit; stretch = min(length(v.xy) * .03, 5. * unit);
          c = mix(vec3(.4, .9, 1.2), vec3(.9, .5, 1.3), seed.z) * v.w * (1. - p.w) * smoothstep(1., 2., age) * (1. - leave) * 1.2; }`}]},spill:`vec4 spill(vec2 at){
    vec4 near = printed(at, 3.); vec3 far = printed(at, 5.).rgb;
    return vec4((near.rgb * .06 + far * .24) * vec3(.7, .85, 1.1), 0.);
  }`},nc=[[8,.15],[5,.7],[13,.32],[7,1],[10,.1],[5,.62],[9,.4],[6,.86],[8,0]],rc=`
/* One light after another goes out, a dark patch that wanders across the town, and they come
   back behind it. A few people cannot sleep and stay up. */
float awake(vec2 at, float own){
  float sweep = fract(t * .045) * 2.2 - .6, x = at.x / size.x * 2. + (own - .5) * .5;
  float off = smoothstep(.0, .04, sweep - x) * (1. - smoothstep(.16, .2, sweep - x));
  float home_ = clamp((age - .15 - own * 1.35) / .12, 0., 1.);
  float bed = smoothstep(0., .08, leave * 1.15 - own);
  return home_ * (1. - off * step(own, .8)) * (1. - bed);
}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  spring(p, v, home.xyz, 200., 13.);
  if (kin.w > .5) handle(p, v, 1.5, 30. * unit);
  /* Lights come on where the pointer goes: somebody looks out to see who is there. */
  vec2 d = project(p.xyz).xy - mouse.xy;
  float called = exp(-dot(d, d) / sq(20. * unit)) * touch.x;
  float want = max(awake(home.xy, seed.x), called * step(.4, seed.y));
  if (kin.w < 1.5) want = max(called * step(.72, seed.y), step(.965, fract(seed.z * 7. + floor(t * .12 + seed.w * 9.) * .37)) * .5);
  p.w += (want - p.w) * (1. - exp(-dt * (want > p.w ? 26. : 12.)));
}`,ic=`
uniform vec4 pane_;
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float kind = kin.w;
  float up = 1. - pow(1. - clamp((age - seed.x * .3) / .8, 0., 1.), 3.);
  up *= 1. - pow(smoothstep(.45, 1., leave), 2.);
  if (kind < .5 || kind > 4.5) {
    /* A house: kin.x is half its width, kin.z half its height; it stands on its foot. */
    vec3 big = vec3(kin.x, kin.z * up, 9. * unit);
    a *= big; a.y += kin.z * (1. - up);
  } else if (kind < 2.5) {
    a *= vec3(pane_.x, pane_.y, .7 * unit) * (kind > 1.5 ? 1.06 : .8) * step(.92, up);
  } else {
    /* On the roofs: tanks, masts and a bulb on each mast. */
    a *= vec3(kin.x, kin.z, kin.x) * step(.92, up);
  }
  tint = vec3(kind, kind > .5 && kind < 2.5 ? p.w : 0., home.w + (kind > .5 && kind < 2.5 ? floor(kin.z * 99.) : 0.)); glow = seed.y;
}`,ac=`
uniform vec4 pane_;
vec3 finish(vec3 load, vec3 n, float own, vec2 at){
  float kind = load.x, face = max(n.z, 0.);
  vec3 sky = haze(at, 5.);
  float house = fract(load.z), low = kind > .5 && kind < 2.5 ? floor(load.z) / 99. : on.y * .5 + .5;
  /* The town sinks into the evening haze towards the street. */
  float mist = smoothstep(.45, 1., low) * .75;
  if (kind < .5 || (kind > 2.5 && kind < 3.5) || kind > 4.5) {
    float hue_ = fract(house * 7.3);
    vec3 wall = mix(vec3(.028, .006, .055), vec3(.085, .012, .075), hue_);
    vec3 c = wall * (.7 + .5 * cloud(at / (9. * unit))) + sky * vec3(.04, .02, .05);
    c += vec3(1.3, .4, .2) * max(-n.y, 0.) * .9;
    if (kind > 4.5) c = mix(vec3(.5, .06, .16), vec3(1.2, .36, .16), smoothstep(.5, 0., low)) * (.35 + .4 * hue_);
    c = mix(c, sky * vec3(.55, .4, .5), mist);
    return c / max(1., exposure() * .72);
  }
  shine_ = 1.;
  if (kind > 3.5) return vec3(1.5, .3, .22) * (.3 + 1.6 * pow(max(sin(t * 1.5 + own * TAU), 0.), 6.)) / exposure();
  /* A window: frame, curtains drawn by different amounts, and somebody passing now and then. */
  float lit = load.y, r = fract(own * 17.3), pick = fract(own * 5.7);
  vec3 lamp = pick < .62 ? vec3(1.45, .86, .34) : pick < .86 ? vec3(1.5, 1.1, .66) : vec3(1.4, .4, .52);
  float frame = step(.8, max(abs(on.x), abs(on.y))) + (1. - step(.12, abs(on.x))) * step(.45, r);
  float drape = smoothstep(.75 - r * .5, .85 - r * .5, abs(on.x)) * .35 + smoothstep(.2 + r, .3 + r, -on.y) * .3;
  float walk = sin(t * .5 + own * 40.) * 3., who_ = step(length((on.xy - vec2(walk, .35)) * vec2(1., .75)), .42) * step(.8, fract(own * 11.));
  vec3 c = lamp * (1. - drape) * (1. - who_ * .75) * (1.02 + beat * .16) * (.86 + .14 * sin(t * 2. + own * 60.));
  vec3 off = mix(vec3(.05, .015, .09), vec3(.13, .04, .12), step(.6, r)) + sky * .05;
  c = mix(off, c * 1.2, lit);
  c = mix(c, vec3(.03, .006, .05) + lamp * lit * .2, min(frame, 1.) * .8);
  c = mix(c, sky * vec3(.55, .4, .5), mist * (1. - lit * .8));
  shine_ = lit * (1. - min(frame, 1.));
  return c * (.35 + .65 * face) / max(1., exposure() * .66);
}`,oc={grain:2,key:{from:[-.6,-.4,.6],color:[1.2,.7,.6]},tune({stage:e}){let t=X(e),[n,r]=e.wide?[4.3,5.4]:[4.2,4.1];return{unit:t,pane_:[n*t*.4,r*t*.4,0,0]}},swarms(e){let t=e.wide?10:5,n=X(e),r=ie(e,{text:`VISPERA`,alphabet:`caps`,track:24,...e.wide?{x:.068,y:.385,width:.405,tall:1.22}:{x:.09,y:.168,width:.82,tall:.72}}),[i,a]=(e.wide?[4.3,5.4]:[4.2,4.1]).map(e=>e*n),o=b([r],e),s=us(o,i*.98,i,a,a*.75),c=o.filter(({letter:e})=>e===1)[0].points[0],[l,u]=[Math.round(c.x/i),Math.round(c.y/a)];for(let[e,t]of[[l,u-3],[l+1,u-3],[l+1,u-4],[l+2,u-4]])s.push({x:0,y:0,order:0,column:e,row:t});let d=new Set(s.map(({column:e,row:t})=>`${e},${t}`)),f=s.map(({row:e})=>e),p=Math.min(...f),m=Math.min(...s.map(({column:e})=>e))-2,h=Math.max(...s.map(({column:e})=>e))+2,g=[],_=(e,t,r,i)=>g.push({x:e,y:t,z:r*n,...i}),v=nc.reduce((e,[t])=>e+t,0),y=m;return nc.forEach(([t,r],o)=>{let s=o===nc.length-1?h:Math.round(y+t/v*(h-m)),c=p-.6-r*(e.wide?7:2.4),l=(e.wide?.56*e.h:.21*e.h)/a,u=o*5%7*1.4,[f,g]=[(y-.5)*i,(s-.5)*i];_((f+g)/2,(c+l)/2*a,u-16,{angle:(g-f)/2-.25*n,own:(l-c)/2*a,s:r,kind:0});let b=u-16+9.6;for(let e=y;e<s;e++)for(let t=Math.ceil(c+1);t<l-.4;t++)_(e*i,t*a,b,{s:r,own:(t-c)/(l-c),kind:d.has(`${e},${t}`)?2:1});_(f+1.1*n,(c+l)/2*a,u-15.6,{angle:.9*n,own:(l-c)/2*a,s:r,kind:5});let x=(f+g)/2+(o%3-1)*i;o%2?(_(x,c*a-9*n,u-14,{angle:.4*n,own:9*n,kind:3}),_(x,c*a-19*n,u-14,{angle:1.1*n,own:1.1*n,kind:4})):_(x,c*a-3*n,u-14,{angle:4.4*n,own:3.4*n,kind:3}),y=s}),[{as:`solid`,z:t,seats:g,live:rc,mesh:E(),form:ic,finish:ac}]},spill:`vec4 spill(vec2 at){
    vec3 near = printed(at, 3.).rgb, far = printed(at, 5.).rgb;
    return vec4((near * .06 + far * .3) * vec3(1.1, .62, .5), 0.);
  }`},sc=e=>ie(e,{text:`YO YO`,alphabet:`caps`,track:24,space:34,...e.wide?{x:.06,y:.375,width:.415,tall:1.2}:{x:.09,y:.154,width:.82,tall:.68}});function cc({points:e}){let t=e.map(e=>e.x),n=e.map(e=>e.y),[r,i,a,o]=[Math.min(...t),Math.max(...t),Math.min(...n),Math.max(...n)];return{x:(r+i)/2,y:(a+o)/2,r:Math.min(i-r,o-a)/2}}function lc(e){let t=b([sc(e)],e),[n,r,i,a]=[...new Set(t.map(e=>e.letter))].sort((e,t)=>e-t),o=e=>cc(t.filter(t=>t.letter===e)[0]);return{cords:t.filter(e=>e.letter===n||e.letter===i),discs:[o(r),o(a)]}}var uc=[[0,.3],[.2,.3],[.24,.22],[.24,.22],[.62,.16],[.8,.24],[.86,.34],[.93,.36],[1,.27],[1,.12],[.94,.05],[.3,.05]],dc=t([...uc,...uc.map(([e,t])=>[e,-t]).reverse()],52),fc=`
uniform vec4 discA_, discB_;
float shown(float order){ return smoothstep(0., 1., (age - .1 - order * .5) / .7) * (1. - smoothstep(0., .7, leave * 1.3 - seed.x * .3)); }
vec3 hang(float which){
  vec4 d = which < .5 ? discA_ : discB_;
  float drop_ = clamp((age - .25 - which * .35) / .8, 0., 1.);
  /* It falls, overshoots and settles, and later rolls up its string with the last beat. */
  float fall = 1. - pow(1. - drop_, 3.) + sin(drop_ * 9.) * (1. - drop_) * .12;
  float bob = sin(t * 1.35 + which * 2.6) * 4. - beat * 5. * (which < .5 ? 1. : .4) - music.x * 3.;
  float up = smoothstep(.1, .9, leave);
  return vec3(d.x + sin(t * .9 + which * 2.) * 2.2 * unit, mix(-d.z * 1.4, d.y + bob * unit, fall * (1. - up)), 0.);
}`,pc=`${fc}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  vec3 to = home.xyz;
  if (kin.w > .5 && kin.w < 2.5) {
    /* The string of each yo-yo, from beyond the top of the picture down to its axle. */
    vec3 d = hang(kin.w - 1.);
    float s = home.w;
    to = vec3(d.x + sin(s * 7. + t * 3.1) * 2.6 * unit * s * (1. - s) * (1. + music.x * 5.), mix(-6., d.y, s), -2.);
  } else if (kin.w > 2.5) {
    /* The hyphen: a loose loop from the first disc to the second letter. */
    vec3 d = hang(0.); float s = home.w;
    vec2 a = d.xy + vec2(discA_.z * .9, 0.), b = home.xy;
    to = vec3(mix(a, b, s) + vec2(0., (sin(s * 3.14159) * 13. + sin(s * 9. - t * 4.) * 2.) * unit), -3.);
  }
  spring(p, v, to, kin.w > .5 ? 230. : 150., 12.);
  handle(p, v, 1.6, 32. * unit);
  if (kin.w < .5) v.xy += airAt(p.xyz) * dt * 1.2;
}`,mc=`${fc}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  bool thin = kin.w > .5;
  float grow = thin ? smoothstep(0., .4, age) * (1. - smoothstep(.8, 1., leave)) : shown(kin.y);
  float lean = kin.x;
  if (thin) lean = kin.w > 2.5 ? cos(home.w * 3.14159) * .7 : 1.5708;
  /* Three strands laid round one another. */
  float strand = floor(home.z + .5), turn = kin.z * .17 + strand * 2.0944 + t * .25;
  float fat = (thin ? 1.05 : 3.) * unit * grow, off = thin ? .0 : 4.3 * unit * grow;
  mat3 m = turnZ(lean);
  /* Each piece lies along its own strand, which climbs round the cord. */
  vec3 radial = vec3(0., cos(turn), sin(turn));
  vec3 lay = normalize(vec3(1., vec2(-radial.z, radial.y) * (thin ? .2 : .63)));
  mat3 tilt = mat3(lay, radial, cross(lay, radial));
  a = m * (tilt * (a * vec3(thin ? 3.2 * unit : 2.6 * unit * grow, fat * .8, fat)) + radial * off);
  n = m * (tilt * n);
  tint = vec3(strand, thin ? 1. : 0., kin.z); glow = kin.y;
}`,hc=`
vec3 finish(vec3 load, vec3 n, float s, vec2 at){
  float lit = max(dot(n, key.xyz), 0.), rim = pow(1. - max(n.z, 0.), 2.);
  vec3 dye = load.x < .5 ? vec3(.1, .78, 1.) : load.x < 1.5 ? vec3(.62, .26, 1.) : vec3(.72, .9, 1.);
  float hair = .8 + .2 * sin(on.z * 11. + load.z * 2.);
  /* A pulse of light runs through the cord with the bass. */
  float run_ = exp(-sq((fract(load.z * .0045 - t * .42) - .5) * 9.));
  vec3 c = dye * hair * (keyColor.rgb * lit * 1.05 + vec3(.17, .13, .42)) + dye * rim * .45;
  shine_ = run_;
  c += (dye + .25) * run_ * (.35 + music.x * .9);
  if (load.y > .5) c = vec3(.75, .95, 1.1) * (.55 + lit * .6 + run_ * .5);
  return c / max(1., exposure() * .72);
}`,gc=`${fc}
void born(inout vec4 p, inout vec4 v){ p = vec4(hang(home.w), 0.); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  spring(p, v, hang(home.w), 210., 13.);
  handle(p, v, 1.2, 36. * unit);
  /* It always spins; the music and a hand on it make it spin faster. */
  float d = length(p.xy - mouse.xy) / (home.z * unit);
  v.w += (9. + music.w * 16. + touch.x * exp(-d * d * 3.) * 26. - v.w) * (1. - exp(-dt * 2.2));
  p.w = mod(p.w + v.w * dt, TAU);
}`,_c=`${fc}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float side = home.w < .5 ? 1. : -1.;
  float r = home.z * unit * smoothstep(0., .25, age) * (1. - smoothstep(.75, 1., leave));
  mat3 m = turnY(side * (.38 + sin(t * .55 + home.w * 2.) * .2) + v.x * .0016) * turnX(-.22 + sin(t * .7 + home.w * 3.) * .1 - v.y * .0016);
  tint = vec3(atan(a.y, a.x), length(a.xy), p.w * side); glow = home.w;
  a = m * (a * r); n = m * n;
}`,el=`
vec3 finish(vec3 load, vec3 n, float which, vec2 at){
  float r = length(on.xy), a = atan(on.y, on.x) - load.z;
  vec3 near_ = which < .5 ? vec3(.08, .8, 1.) : vec3(.72, .25, 1.), far_ = which < .5 ? vec3(.42, .3, 1.) : vec3(.12, .62, 1.);
  float lit = max(dot(n, key.xyz), 0.), rim = pow(1. - max(n.z, 0.), 2.5);
  /* A turned face shines in two long wedges that stand still while the disc runs under them. */
  float b = atan(on.y, on.x);
  float brushed = pow(.5 + .5 * cos(2. * (b - .9)), 7.) * smoothstep(.22, .34, r) * smoothstep(1., .85, r);
  vec3 body_ = mix(near_, far_, smoothstep(.2, 1., r));
  /* Six bars painted on the face: they smear into rings as the disc runs. */
  float bars = smoothstep(.1, .5, sin(a * 6.)) * smoothstep(.3, .36, r) * smoothstep(.78, .72, r);
  float ring = exp(-sq((r - .9) * 26.)), hub = smoothstep(.25, .21, r);
  vec3 c = body_ * (keyColor.rgb * lit * .8 + vec3(.16, .12, .4));
  c = mix(c, vec3(.02, .015, .08) + body_ * .1, bars * .72);
  c += (vec3(.7, .85, 1.) + body_) * brushed * .55;
  shine_ = ring;
  c += body_ * ring * (1.1 + beat * 1.3) + vec3(.8, .95, 1.1) * hub * (.35 + lit * .5);
  c += haze(at, 3.) * rim * .6 + vec3(1.) * pow(max(dot(n, normalize(key.xyz + vec3(0., 0., 1.))), 0.), 50.) * .9;
  return c / max(1., exposure() * .72);
}`,tl={grain:2,key:{from:[-.5,-.6,.62],color:[.95,1.05,1.2]},tune({stage:e}){let[t,n]=lc(e).discs;return{unit:X(e),discA_:[t.x,t.y,t.r,0],discB_:[n.x,n.y,n.r,0]}},swarms(e){let t=ae(e),n=X(e),{cords:r,discs:i}=lc(e),a=r.reduce((e,t)=>e+t.length,0)/n,o=Math.round(a/2.2*3),s=g(r,o).map((e,t)=>({...e,own:Math.floor(t/3)*3*a/o,z:t%3,kind:0})),c=i.flatMap((e,t)=>Array.from({length:90},(e,n)=>({x:0,y:0,s:n/89,own:n*2,kind:1+t}))),l=cc(r.filter(e=>e.letter===r[r.length-1].letter)[0]),u=Array.from({length:34},(e,t)=>({x:l.x-l.r*.2,y:l.y+l.r,s:t/33,own:t*2,kind:3})),d=e.wide?9:7,f=i.map(({r:e},t)=>({x:0,y:0,z:e/n+d,s:t}));return[{as:`solid`,z:t,seats:[...c,...u,...s],live:pc,mesh:E(),form:mc,finish:hc},{as:`solid`,z:t,seats:f,live:gc,mesh:dc,form:_c,finish:el},{as:`light`,z:t,seats:Array.from({length:e.wide?520:320},(e,t)=>({x:0,y:0,s:t%2,own:0})),live:`${fc}
          void born(inout vec4 p, inout vec4 v){ p = vec4(hang(home.w), seed.x); v = vec4(0.); }
          void live(inout vec4 p, inout vec4 v){
            p.w += dt * (.9 + seed.y);
            if (p.w > 1.) {
              float a = (seed.z + t * (1.3 + seed.w)) * TAU, r = (home.w < .5 ? discA_.z : discB_.z) + 9. * unit;
              vec2 out_ = vec2(cos(a), sin(a)); float side = home.w < .5 ? 1. : -1.;
              p = vec4(hang(home.w).xy + out_ * r, 4., 0.);
              v = vec4((vec2(-out_.y, out_.x) * side * 60. + out_ * 14.) * (.5 + seed.w + music.x) * unit, 0., 0.);
            }
            v.xy += airAt(p.xyz) * dt * 3.; v.xyz *= exp(-dt * 1.6); handle(p, v, .8, 34. * unit);
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = (.4 + .5 * seed.w) * unit; stretch = min(length(v.xy) * .05, 7. * unit);
          c = (home.w < .5 ? vec3(.35, 1., 1.25) : vec3(.95, .45, 1.3)) * (1. - p.w) * smoothstep(.9, 1.8, age) * (1. - smoothstep(0., .4, leave)) * (.5 + music.w + beat); }`}]},spill:`vec4 spill(vec2 at){
    vec4 near = printed(at, 3.); vec3 far = printed(at, 5.).rgb;
    return vec4(near.rgb * .05 + far * vec3(.7, .8, 1.1) * .24, min(near.a * .22, .2));
  }`},nl=`#version 300 es
precision highp float;
precision highp int;
layout(location=0) out vec4 field;
uniform vec2 size;
uniform vec3 lens;            // vanishing point x, horizon y, focal length, in pixels
uniform vec3 eye;
uniform mat3 look;
uniform vec4 hole;
uniform float now, song, sea, open;
uniform vec4 J[FIGS * 19];    // joints: position, unused
uniform vec4 C[FIGS * 4];     // hem of the coat or strand of hair
uniform vec4 F[FIGS * 2];     // facing + outfit, then centre + how far it has come apart
uniform vec4 B[FIGS * 2];     // the box a body fits in: centre, half size
uniform int figs;             // as the end of a loop it also keeps the compiler from unrolling it
uniform int lamps;
uniform vec4 L[LAMPS];        // position, reach
uniform vec4 P[LAMPS];        // power, unused, casts a shadow, haze
uniform vec3 T[LAMPS];        // colour, already times the power
uniform vec3 H[6];            // zenith, middle sky, horizon, sky light, light off the ground, water
uniform vec4 R[10];           // ripples: x, z, age, force
uniform vec4 K[8];            // whatever the song needs
uniform sampler2D grain;
uniform sampler2D ahead;       // empty air in front of every tile of the picture, as scout() left it
uniform float tile;           // side of a tile while scout() is at work, 0 for the picture itself

const float FAR = REACH;
const vec3 DEEP = vec3(.27, .17, .4);  // what is left in the deepest crease, on the violet side
int met = -1;                  // one bit for every figure this ray can meet
bool bare = false;             // leaves a level floor out of map(): rays that solve it exactly
bool soft = false;             // a shadow ray: its half shade is drawn from the distances it is given
float loose = 0.;             // added to every distance that only bounds a thing: occlusion wants real ones
float steep = 1.;             // how fast map() really grows at the last normal: some fields run slow
float id;                     // material of the last map() winner
vec3 ink = vec3(1.), emit = vec3(0.);
float pit = 0.;                // how deep surf() says a point lies in a joint too fine for map()
vec3 fill = vec3(0.);          // light of its own that still counts as ambient: creases dim it

float n2(vec2 p){ return texture(grain, p * .25).r; }
float h1(float n){ return fract(sin(n * 91.17) * 4371.5); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float box(vec3 p, vec3 b){ vec3 q = abs(p) - b; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.); }
float drum(vec3 p, float r, float h){ vec2 d = vec2(length(p.xz) - r, abs(p.y) - h); return min(max(d.x, d.y), 0.) + length(max(d, 0.)); }
float rod(vec3 p, vec3 a, vec3 b, float r){ vec3 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)) - r; }
float cone(vec3 p, vec3 a, vec3 b, float r1, float r2){ vec3 q = p - a, d = b - a; float h = clamp(dot(q, d) / dot(d, d), 0., 1.); return length(q - d * h) - mix(r1, r2, h); }
vec3 film(float x){ return .5 + .5 * cos(6.2832 * (x + vec3(0., .33, .67))); }
vec3 dome(vec3 rd){ return mix(H[2], mix(H[1], H[0], smoothstep(.09, .36, rd.y)), smoothstep(-.01, .15, rd.y)); }
vec3 ambient(vec3 n){ return mix(H[4], H[3], n.y * .5 + .5); }
void near(inout float d, float e, float m){ if (e < d) { d = e; id = m; } }

float body(vec3 p, int n){
  int j = n * 19;
  vec3 hip = J[j].xyz, chest = J[j + 1].xyz, neck = J[j + 2].xyz, head = J[j + 3].xyz, crown = J[j + 4].xyz;
  vec3 sl = J[j + 5].xyz, el = J[j + 6].xyz, hl = J[j + 7].xyz, sr = J[j + 8].xyz, er = J[j + 9].xyz, hr = J[j + 10].xyz;
  vec3 face = F[n * 2].xyz;
  float wear = F[n * 2].w;
  float d = cone(p, hip, chest, .125, .15);
  d = smin(d, rod(p, sl, sr, .075), .1);
  d = smin(d, cone(p, neck, head, .06, .06), .06);
  float legs = 1e3;
  for (int s = 0; s < 2; s++) {
    int k = j + 11 + s * 4;
    float leg = cone(p, J[k].xyz, J[k + 1].xyz, .098, .068);
    leg = smin(leg, cone(p, J[k + 1].xyz, J[k + 2].xyz, .07, .052), .04);
    leg = smin(leg, cone(p, J[k + 2].xyz - vec3(0., .012, 0.), J[k + 3].xyz, .05, .036), .03);
    legs = min(legs, leg);
  }
  d = smin(d, legs, .06);
  float arms = min(smin(cone(p, sl, el, .072, .055), cone(p, el, hl, .056, .038), .03),
                   smin(cone(p, sr, er, .072, .055), cone(p, er, hr, .056, .038), .03));
  d = smin(d, arms, .035);
  float m = 1.;
  float skull = cone(p, head, mix(head, crown, .7), .088, .092);
  if (wear > 2.5) skull = smin(skull, cone(p, mix(head, crown, .75), mix(head, crown, .7) + face * .15, .1, .03), .03);
  d = smin(d, skull, .03);
  if (wear < 2.5) {
    vec3 from = mix(head, crown, .8) - face * .05;
    float hair = 1e3;
    for (int i = 0; i < 4; i++) { hair = smin(hair, cone(p, from, C[n * 4 + i].xyz, .085 - float(i) * .012, .075 - float(i) * .017), .03); from = C[n * 4 + i].xyz; }
    if (hair < d) m = 3.;
    d = min(d, hair);
  }
  float gone = F[n * 2 + 1].w;
  if (gone > .001) {
    vec3 q = p * 5.;
    float eaten = n2(q.xy + q.z) * .65 + n2(q.zy * 1.7 + 3.) * .35;
    d = max(d, (gone * 1.25 - eaten - .1 + (p.y - hip.y) * .16) * .3);
  }
  if (d < .02) d += (n2(vec2(p.x * 7. + p.z * 5. - hip.x * 7., p.y * 4. - hip.y * 4.)) - .5) * .016;
  id = m;
  return d;
}

int around(vec3 ro, vec3 rd, float room){
  int found = 0;
  for (int n = 0; n < FIGS; n++) {
    if (n >= figs) break;
    vec3 q = F[n * 2 + 1].xyz - ro;
    q -= rd * max(dot(q, rd), 0.);
    if (dot(q, q) < room * room) found |= 1 << n;
  }
  return found;
}
/** Who stands close enough to a ray to matter: asked once, instead of at every step along it. */
int along(vec3 ro, vec3 rd, float room){
  int found = 0;
  vec3 per = 1. / (rd + vec3(1e-7));
  for (int n = 0; n < FIGS; n++) {
    if (n >= figs) break;
    vec3 mid = (B[n * 2].xyz - ro) * per, half_ = (B[n * 2 + 1].xyz + room) * abs(per);
    vec3 in_ = mid - half_, out_ = mid + half_;
    if (max(max(in_.x, in_.y), max(in_.z, 0.)) <= min(out_.x, min(out_.y, out_.z))) found |= 1 << n;
  }
  return found;
}

/** Everybody on stage. Away from a body the box around it answers instead,
 * or a ball for shadow rays, since the corners of a box would show in their half shade. */
void crowd(inout float d, vec3 p){
  for (int n = 0; n < figs; n++) {
    if ((met >> n & 1) == 0) continue;
    float away = soft ? length(p - F[n * 2 + 1].xyz) - 1.25 : length(max(abs(p - B[n * 2].xyz) - B[n * 2 + 1].xyz, 0.));
    if (away > (soft ? .4 : .12)) { d = min(d, away + loose); continue; }
    if (away > d) continue;
    float was = id;
    float e = body(p, n);
    if (e < d) d = e; else id = was;
  }
}

const vec3 TOPS[6] = vec3[6](vec3(.97, .95, .92), vec3(.06, .55, .56), vec3(.95, .6, .08), vec3(.85, .84, .78), vec3(.72, .1, .4), vec3(.1, .24, .72));
const vec3 PANTS[4] = vec3[4](vec3(.72, .56, .36), vec3(.12, .2, .42), vec3(.3, .14, .55), vec3(.2, .3, .3));
const vec3 TANS[3] = vec3[3](vec3(.66, .36, .22), vec3(.46, .23, .13), vec3(.78, .48, .32));

/** Clothes, skin and hair of whoever is nearest: bright cotton, never a face. */
vec2 skin(vec3 p, float m){
  int n = 0; float best = 1e6;
  for (int i = 0; i < FIGS; i++) { if (i >= figs) break; float l = length(p - F[i * 2 + 1].xyz); if (l < best) { best = l; n = i; } }
  int j = n * 19;
  vec3 hip = J[j].xyz, chest = J[j + 1].xyz, head = J[j + 3].xyz, crown = J[j + 4].xyz;
  if (m > 2.5) { ink = vec3(.12, .055, .035); return vec2(.5, 0.); }
  ink = p.y > hip.y + .03 ? TOPS[(n * 5) % 6] : PANTS[(n + 2) % 4];
  float sleeve = min(length(p - J[j + 7].xyz), length(p - J[j + 10].xyz));
  float shoe = min(min(length(p - J[j + 13].xyz), length(p - J[j + 14].xyz)), min(length(p - J[j + 17].xyz), length(p - J[j + 18].xyz)));
  bool top = dot(p - head, crown - head) > .72 * dot(crown - head, crown - head);
  if (length(p - head) < .16 || sleeve < .1) ink = TANS[n % 3];
  // Cropped hair round the back and sides leaves an open face and a bare neck.
  vec3 q = p - head;
  if (length(q) < .2 && q.y > -.02 && dot(q, F[n * 2].xyz) < .025 + q.y * .2) ink = vec3(.1, .045, .06);
  if (F[n * 2].w > 2.5 && top && length(p - head) < .3) ink = TOPS[(n + 4) % 6];
  if (shoe < .09) ink = vec3(.9);
  // One pale band across the chest catches the turn of the body.
  if (sleeve > .2 && abs(p.y - chest.y + .1) < .035 && p.y > hip.y + .1) ink = ink.g > .9 ? T[0] * .5 : mix(ink, vec3(.95), .8);
  // Party clothes hold a little light of their own.
  fill = ink * .24;
  return vec2(.12, 0.);
}
`,rl=`
vec3 normal(vec3 p, float t){
#ifdef FLAT
  if (abs(p.y) < 1e-3) { steep = 1.; return normalize(vec3(n2(p.xz * .5 + 3.) - .5, 14., n2(p.xz * .5 + 9.) - .5)); }
#endif
  float e = max(.0015, .0007 * t);
  vec3 up = vec3(0.);
  // A loop, so that map() is built into the program once and not four times.
  for (int i = 0; i < 4; i++) {
    vec3 to = e * (i == 0 ? vec3(1., -1., -1.) : i == 1 ? vec3(-1., -1., 1.) : i == 2 ? vec3(-1., 1., -1.) : vec3(1.));
    up += to * map(p + to);
  }
  steep = clamp(length(up) / (4. * e * e), .4, 1.);
  return normalize(up);
}
float dither(){ vec2 a = floor(gl_FragCoord.xy); a = mod(a, 4.); return fract(a.x * .5 + a.y * .25 + floor(a.x * .5 + a.y) * .1875 + .03); }

float shade(vec3 p, vec3 to, float far){
  float open = 1., t = .03 + .05 * dither();
  bare = true;
  met = around(p, to, 1.5);
  soft = true;
  for (int i = 0; i < SHADOW; i++) {
    float d = map(p + to * t);
    open = min(open, 15. * d / t);
    if (open < .02 || t > far) break;
    t += clamp(d, .03, 2.5);
  }
  bare = soft = false;
  met = -1;
  return clamp(open, 0., 1.);
}

/**
 * What the shoes take from the ground under them: a tight core at the sole and a soft pool around
 * it. Both thin out as the foot lifts and close again as it lands.
 */
float standing(vec3 p){
  float free = 1.;
  for (int n = 0; n < FIGS; n++) {
    if (n >= figs) break;
    vec3 q = F[n * 2 + 1].xyz - p;
    if (dot(q.xz, q.xz) > 2.6) continue;
    // The body over it, whatever the feet do: as wide as the body, fainter the higher it flies.
    free *= 1. - .5 * exp(-dot(q.xz, q.xz) / .42) * exp(-max(q.y - 1., 0.) * 1.6);
    for (int s = 0; s < 2; s++) {
      vec3 heel = J[n * 19 + 13 + s * 4].xyz, toe = J[n * 19 + 14 + s * 4].xyz, d = toe - heel, o = p - heel;
      float along_ = clamp(dot(o.xz, d.xz) / max(dot(d.xz, d.xz), 1e-4), 0., 1.);
      vec3 foot = heel + d * along_;
      float far = length(p.xz - foot.xz), up = max(foot.y - p.y - .05, 0.);
      if (p.y > foot.y - .012) continue;
      float core = smoothstep(.13 + up, .045, far) * exp(-up * 14.);
      float pool_ = exp(-far * far / (.13 + up * .4)) * exp(-up * 3.);
      free *= (1. - .85 * core) * (1. - .7 * pool_);
    }
  }
  return 1. - free;
}
#ifdef FLAT
const int PROBES = 4;
#else
const int PROBES = 5;
#endif
/**
 * How open a point is to the sky, 1 for a plain face: at up to five distances along the normal,
 * how much nearer the scene is than an empty one would be. The first is the contact itself and
 * never thinner than a pixel or two; the wide ones ask the place alone, since a far body only
 * answers with the box around it. The widest is for buildings: over a roof it would find the floor
 * from every low box. A little nearness is forgiven, so cloth and rough walls stay clean.
 */
float openness(vec3 p, vec3 n, float t, float m){
  if (t > 70.) return 1.;
  float thin = max(.035, 1.8 * t / lens.z), hid = 0.;
  loose = 9.;
  bool body_ = m < 9.;
  for (int i = 0; i < (body_ ? 3 : PROBES); i++) {
    float h = i == 0 ? thin : i == 1 ? max(.14, thin * 2.) : i == 2 ? max(.55, thin * 3.) : i == 3 ? max(1.9, thin * 4.) : 6.;
    met = h < .6 ? -1 : 0;
    float gap = clamp(1. - map(p + n * h) / (h * steep), 0., 1.);
    hid += smoothstep(.08, .85, gap) * (body_ ? .36 : i < 3 ? .6 : i < 4 ? .75 : .7);
  }
  met = -1;
  loose = 0.;
  if (n.y > .6) hid = 1. - (1. - min(hid, 1.)) * (1. - standing(p));
  // A body stands in its own light: its far side is the dimmest part of it.
  if (body_) hid += .3 * smoothstep(.1, -.8, dot(n, normalize(L[0].xyz - p)));
  hid += pit * smoothstep(40., 15., t);
  return 1. - min(hid, .95) * smoothstep(70., 45., t);
}
/** Light that finds its way into a crease has bounced off its walls: it comes out in their colour. */
vec3 crease(float open_, vec3 paint){
  vec3 own = paint / max(max(paint.r, max(paint.g, paint.b)), .05);
  return mix(DEEP * (.55 + .45 * own), vec3(1.), open_);
}

/** Colour leaving a surface that surf() has just painted. */
vec3 light(vec3 p, vec3 n, vec3 rd, float gloss, vec3 near, bool hard){
  vec3 paint = ink, sum = emit;
  sum += (ambient(n) * paint * .52 + fill) * near;
  for (int i = 0; i < lamps; i++) {
    float power = P[i].x;
    if (power < .004) continue;
    vec3 to = L[i].xyz - p;
    float d = length(to);
    float fall = 1. / (1. + d * d / (L[i].w * L[i].w));
    if (fall * power < .003) continue;
    to /= d;
    // Light from behind wraps an edge around whatever stands in front of it.
    float edge = pow(clamp(1. + dot(n, rd), 0., 1.), 3.) * clamp(dot(to, rd) * 1.4 + .1, 0., 1.) * .35;
    float shine = gloss * pow(clamp(dot(reflect(rd, n), to), 0., 1.), 22.);
    float open = 1.;
    float facing = max(dot(n, to), 0.);
    if ((facing + shine + edge) * fall * power < .004) continue;
    if (hard && P[i].z > .5) open = shade(p + n * .02, to, min(d - .15, 30.));
    // Fill lamps, which cast no shadow, reach a crease as little as the sky does.
    vec3 sees = mix(vec3(1.), near, P[i].z > .5 ? .85 : 1.);
    sum += T[i] * (paint * facing * sees + shine + edge) * fall * open;
  }
  return sum;
}

/** What the lamps leave in the air along a ray: the exact integral, so it never bands. */
vec3 glow(vec3 ro, vec3 rd, float far){
  vec3 sum = vec3(0.);
  for (int i = 0; i < LAMPS; i++) {
    if (P[i].w * P[i].x < .002) continue;
    vec3 q = L[i].xyz - ro;
    float b = dot(q, rd);
    float c = sqrt(max(dot(q, q) - b * b, .012));
    sum += T[i] * P[i].w * (atan((far - b) / c) + atan(b / c)) / c;
  }
  return sum;
}

float march(vec3 ro, vec3 rd, float t, float far, int steps, out float m){
  m = 0.;
  float end = far;
  met = along(ro, rd, .02);
#ifdef FLAT
  // A level roof is solved, not marched: skimming a plane is the most expensive ray there is.
  float level = rd.y < -1e-4 ? -ro.y / rd.y : 1e5;
  vec3 lands = ro + rd * level;
  if (lands.z > FLAT || abs(lands.x) > 17.) level = 1e5;
  end = min(far, level);
  bare = true;
#endif
  for (int i = 0; i < steps && t <= end; i++) {
    id = 0.;
    vec3 p = ro + rd * t;
#ifdef CEIL
    if (rd.y > 0. && p.y > CEIL) break;
#endif
    float d = map(p);
    if (d < .0011 * t + .0004) { m = id; bare = false; met = -1; return t; }
    t += d * STEP;
  }
  bare = false;
  met = -1;
#ifdef FLAT
  if (level < far) { m = 10.; return level; }
#endif
  return FAR + 1.;
}

/**
 * How far a whole tile of rays can go before any of them could meet something: one cone, marched
 * while the empty ball around its axis is wider than itself. The picture starts from there.
 */
float scout(vec3 rd){
  float t = .25, wide = (tile * .7072 + .1) / lens.z;
#ifdef FLAT
  bare = true;
#endif
  for (int i = 0; i < 80 && t < FAR; i++) {
    float free = map(eye + rd * t) * STEP - t * wide;
    if (free < .004 * t) break;
    t += free / (1. + wide);
  }
  return min(t, FAR);
}
vec3 pack(float t){ vec3 q = fract(t / 256. * vec3(1., 255., 65025.)); return q - q.yzz * vec3(1. / 255., 1. / 255., 0.); }
float unpack(vec3 q){ return dot(q, vec3(1., 1. / 255., 1. / 65025.)) * 256.; }

/** Slope of the water: two trains of wind waves and the rings of whatever touched it. */
vec2 swell(vec2 q, float t){
  float calm = 1. / (1. + t * .05);
  vec2 s = vec2(n2(q * vec2(.9, 2.1) + now * vec2(.05, .11)) - .5, n2(q * vec2(1.3, 3.1) - now * vec2(.07, .13) + 7.) - .5) * WAVES * calm;
  s += (vec2(n2(q * vec2(.21, .5) + now * .03), n2(q.yx * vec2(.4, .19) - now * .021)) - .5) * WAVES * .8;
  for (int i = 0; i < 10; i++) {
    if (R[i].w < .003) continue;
    vec2 o = q - R[i].xy;
    float d = length(o) + .001, w = d - R[i].z * 1.5;
    s += o / d * sin(w * 9.) * exp(-w * w * 5.) * R[i].w / (1. + d);
  }
  return s;
}

/** What a surface sends back along the ray, once near says how much of the air reaches it. */
vec3 solid(vec3 p, vec3 n, vec3 rd, vec2 mat, vec3 near, bool full){
  vec3 c = light(p, n, rd, mat.x, near, full);
  if (mat.y > .01) {
    // Chrome borrows the sky and bends it into the colours of a soap film.
    vec3 to = reflect(rd, n);
    float slope = clamp(1. + dot(n, rd), 0., 1.);
    vec3 seen = to.y > 0. ? sky(to) : mix(H[2], H[5], smoothstep(0., -.35, to.y));
    // Studio chrome: hard bands of deep sky between the bright ones.
    seen = mix(H[0] * .4, seen, .25 + .75 * smoothstep(-.35, .35, sin(to.y * 6. + to.x * 4.)));
    seen *= mix(vec3(1.), film(slope * 1.6 + p.y * .06 + n.x * .25) * 1.35, .42);
    c = mix(c, seen * mix(vec3(1.), near, .7), mat.y * (.55 + .45 * slope));
  }
  return c;
}
float murk(float t, vec3 p){ return 1. - exp(-t * FOG * (1. + THICK * exp(-max(p.y, 0.) * .45))); }

#ifndef SHORE
#define SHORE 1e4             // how far out the water goes
#endif
vec3 shoulder(vec3 c){ return mix(c, .7 + .3 * (1. - exp(-(c - .7) / .3)), step(.7, c)); }

void main(){
  if (tile > 0.) {
    vec2 mid = gl_FragCoord.xy * tile;
    float t = scout(look * normalize(vec3((mid.x - lens.x) / lens.z, (lens.y - size.y + mid.y) / lens.z, 1.)));
    field = vec4(pack(t - .002), 1.);
    gl_FragDepth = 0.;
    return;
  }
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  if (px.x > hole.x + 1. && px.y > hole.y + 1. && px.x < hole.z - 1. && px.y < hole.w - 1.) { field = vec4(0.); gl_FragDepth = 0.; return; }
  vec3 rd = look * normalize(vec3((px.x - lens.x) / lens.z, (lens.y - px.y) / lens.z, 1.));
  float depth = dot(rd, look * vec3(0., 0., 1.));
  float pool = rd.y < -.0005 ? (sea - eye.y) / rd.y : 1e5;
  if (pool < FAR && eye.z + rd.z * pool > SHORE) pool = 1e5;
  // Two turns of one loop: what the pixel sees, then what the water there mirrors. Every costly
  // function stands in the program once, which halves its size and the time drivers take over it.
  vec3 c = vec3(0.), ro = eye, to = rd, from = eye, kept = vec3(0.), taken = vec3(1.);
  float start = unpack(texelFetch(ahead, ivec2(gl_FragCoord.xy) / TILE, 0).rgb);
  float reach = FAR, back = 0., damp = 0.;
  for (int turn = 0; turn < 2; turn++) {
    bool first = turn == 0;
    float m, end = FAR;
#ifdef FLAT
    if (first) end = min(FAR, pool);
#endif
    float t = march(from, to, start, end, first ? STEPS : STEPS / 2, m);
#ifdef FLAT
    if (first && t > FAR && pool < FAR) t = pool + sea / max(-rd.y, .02);
#endif
    bool water = first && pool < t && pool < FAR, hit = t < FAR;
    if (first) reach = water ? pool : min(t, FAR);
    vec3 p = ro + to * (water ? pool : t), n = vec3(0., 1., 0.), below = vec3(0.);
    vec2 mat = vec2(0.);
    steep = 1.;
    if (water) below = deep(p, rd, min(t, FAR) - pool);
    else if (hit) {
      met = m < 9. ? -1 : 0;
      n = normal(p, t);
      met = -1;
      ink = vec3(1.); emit = vec3(0.); fill = vec3(0.); pit = 0.;
      mat = surf(p, n, m, t);
    }
    vec3 near = first && (water || hit) ? crease(openness(p, n, reach, water ? 99. : m), water ? below : ink) : vec3(1.);
    vec3 seen = water ? below : hit ? solid(p, n, to, mat, near, first) : sky(to);
    if (!first) {
      if (hit) seen = mix(seen, haze(to), murk(t, ro));
      c = kept + (seen + glow(ro, to, min(t, 60.)) * damp) * taken;
      break;
    }
    c = seen;
    float wet = water ? 1. : hit ? puddle(p, m) : 0.;
    back = water || hit ? 0. : 1.;
    if (wet <= .02) break;
    vec2 s = swell(p.xz, reach) * (water ? 1. : .5);
    vec3 up = normalize(vec3(-s.x, 1., -s.y));
    to = reflect(rd, up);
    to.y = abs(to.y) + .004;
    if (water) {
      // Whatever stands in the water darkens it around its foot; the mirror image hardly changes.
      float fresnel = .12 + .88 * pow(1. - max(dot(up, -rd), 0.), 4.);
      kept = below * near * (1. - fresnel);
      taken = fresnel * mix(vec3(1.), near, .5);
      damp = .8;
      start = .02;
    } else {
      float share = wet * (.14 + .86 * pow(1. - max(-rd.y, 0.), 4.));
      kept = c * (1. - share);
      taken = vec3(share);
      damp = .7;
      start = .03;
    }
    ro = p;
    from = p + vec3(0., water ? .01 : .02, 0.);
  }
  if (back < .5) c = mix(c, haze(rd), murk(reach, eye + rd * reach));
  c += glow(eye, rd, reach);
  float z = reach * depth;
  // Alpha is one over the distance, and exactly nothing for open sky.
  field = vec4(pow(shoulder(max(c, 0.) * open), vec3(1. / 2.2)), back > .5 ? 0. : clamp(1. / max(z, 1.), .006, 1.));
  gl_FragDepth = z / (z + 8.);
}`,il=`#version 300 es
layout(location=0) in vec4 at;    // world position, size in pixels
layout(location=1) in vec2 ink;
uniform vec2 size; uniform vec3 lens, eye; uniform mat3 look;
out vec2 v; out float near;
void main(){
  vec3 q = (at.xyz - eye) * look;
  float z = max(q.z, .05);
  vec2 px = vec2(lens.x + q.x * lens.z / z, lens.y - q.y * lens.z / z);
  gl_Position = q.z < .1 ? vec4(2., 2., 2., 1.) : vec4(px.x / size.x * 2. - 1., 1. - px.y / size.y * 2., 2. * z / (z + 8.) - 1.0004, 1.);
  gl_PointSize = at.w;
  near = clamp(1. / z, .006, 1.);
  v = ink;
}`,al=`#version 300 es
precision highp float;
in vec2 v; in float near; layout(location=0) out vec4 field; uniform int how; uniform vec3 cool, warm; uniform vec4 hole; uniform vec2 size;
void main(){
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  if (px.x > hole.x && px.y > hole.y && px.x < hole.z && px.y < hole.w) discard;
  vec3 c = v.x * cool + v.y * warm;
  if (how == 1) c = v.xxx;
  if (how == 2) c = v.x < 0. ? v.yyy : (.24 + .76 * (.5 + .5 * cos(6.2832 * (v.x + vec3(0., .33, .67))))) * v.y;
  // Faint light keeps the distance of whatever it falls on; anything solid brings its own.
  field = vec4(c, how > 0 || dot(c, vec3(.33)) > .34 ? near : 0.);
}`,ol=`#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`,sl=`#version 300 es
precision highp float;
out vec4 color;
uniform sampler2D scene, mist;
uniform vec2 size;
uniform vec4 hole;
uniform vec3 sun;             // where the beams come from, in pixels, and their strength
uniform vec3 ray;             // their colour
uniform vec3 S[LAMPS];        // lamps on the picture: position, radius
uniform vec3 V[LAMPS];        // their colour in the smoke
uniform vec3 focus;           // 1 / distance in focus, blur, smoke depth
uniform vec3 smoke;           // colour the smoke has of its own
uniform float base;           // where this layer starts on the canvas
uniform float cut;            // front layer: only what is nearer than this, as 1 / distance; 0 for all
uniform vec3 G[4];            // the album: ink, dominant, accent, shadow
float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
float bayer4(vec2 a){ return bayer2(.5 * a) * .25 + bayer2(a); }
void main(){
  vec2 here = gl_FragCoord.xy - vec2(0., base);
  vec2 px = vec2(here.x, size.y - here.y);
  ivec2 at = ivec2(here);
  if (px.x > hole.x && px.y > hole.y && px.x < hole.z && px.y < hole.w) { color = cut > 0. ? vec4(0.) : vec4(.012, .012, .02, 1.); return; }
  vec4 s = texelFetch(scene, at, 0);
  if (s.w < cut) { color = vec4(0.); return; }
  float blur = min(abs(s.w - focus.x) * focus.y, 2.4);
  if (blur > .6) {
    vec3 sum = s.rgb * 2.; float n = 2.;
    for (int i = 0; i < 6; i++) {
      float a = float(i) * 1.047 + .4;
      vec4 q = texelFetch(scene, clamp(at + ivec2(round(vec2(cos(a), sin(a)) * blur)), ivec2(0), ivec2(size) - 1), 0);
      if (abs(q.w - s.w) < .05 + .3 * s.w) { sum += q.rgb; n += 1.; }
    }
    s.rgb = sum / n;
  }
  // A soft curve and a little more colour, as a print would have.
  vec3 c = mix(s.rgb, s.rgb * s.rgb * (3. - 2. * s.rgb), .45);
  c = clamp(mix(vec3(dot(c, vec3(.3, .6, .1))), c, 1.08), 0., 1.);
  float noise = bayer4(px);
  if (sun.z > .001) {
    vec2 to = (vec2(sun.x, size.y - sun.y) - here) / 22.;
    float sum = 0.;
    for (int i = 1; i < 21; i++) {
      vec4 q = texture(scene, (here + to * (float(i) + noise)) / size);
      sum += step(q.w, .003) * smoothstep(.72, 1., dot(q.rgb, vec3(.3, .6, .1))) * (1. - float(i) / 24.);
    }
    vec2 far = (px - sun.xy) / size.x;
    c += ray * (sum / 20.) * sun.z / (1. + dot(far, far) * 9.) * (1. - c * .6);
  }
  vec2 uv = vec2(px.x, px.y) / 4. / vec2(textureSize(mist, 0)) + .5 / vec2(textureSize(mist, 0));
  float d = texture(mist, uv).r;
  if (d > .01) {
    float up = texture(mist, uv - vec2(.006, .02)).r;
    vec3 lit = smoke * .8;
    for (int i = 0; i < LAMPS; i++) { vec2 q = (px - S[i].xy) / S[i].z; lit += V[i] / (1. + dot(q, q)); }
    lit *= 1. - .3 * up;
    c = mix(c, min(lit, 1.), clamp(d * mix(.75, .1, smoothstep(.65, 1.02, s.w / focus.z)), 0., .8));
  }
  c = clamp(c, 0., 1.);
  float l = dot(c, vec3(.3, .55, .15));
  // Which of the two neons a colour belongs to: the one its own tint leans towards.
  vec3 tint = c - l, a = normalize(G[1] - dot(G[1], vec3(.333))), b = normalize(G[2] - dot(G[2], vec3(.333)));
  vec3 neon = mix(G[1], G[2], smoothstep(-.09, .09, dot(tint, b - a)));
  vec3 print = mix(G[0], mix(G[3], neon, .5) * .46, smoothstep(.04, .36, l));
  print = mix(print, neon, smoothstep(.34, .7, l));
  print = mix(print, vec3(1.), smoothstep(.72, 1., l) * .94);
  c = mix(c, print, .86);
  color = vec4(floor(c * 20. + noise) / 20., 1.);
}`,cl=4,ll=4,ul=256,dl=`spark`,fl=`finish`,pl=(e,t=1,n=1)=>c(e).map(e=>(e/255)**n*t),Z=(e,t,n)=>i(T((n-e)/(t-e)));function ml(e,...t){let n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let[r,a]=t[n],[o,s]=t[n+1];return u(a,s,i(T((e-r)/(o-r))))}function hl(e,...t){let n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let[r,a]=t[n],[o,s]=t[n+1],c=i(T((e-r)/(o-r)));return a.map((e,t)=>D(e,s[t],c))}var gl=null,_l=()=>gl??=function(){let e=new Float32Array(ul*ul),t=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},n=.5;for(let r=0;r<6;r++){let a=64>>r,o=ul/a;for(let s=0;s<ul;s++){let c=Math.floor(s/a),l=i(s/a-c);for(let d=0;d<ul;d++){let f=Math.floor(d/a),p=i(d/a-f),m=u(t(f,c,r),t((f+1)%o,c,r),p),h=u(t(f,(c+1)%o,r),t((f+1)%o,(c+1)%o,r),p);e[s*ul+d]+=n*u(m,h,l)}}n*=.5}return e}(),eu=class{limit;data;count=0;constructor(e){this.limit=e,this.data=new Float32Array(e*6)}put(e,t,n,r,i,a){if(this.count>=this.limit)return;let o=this.count++*6;this.data[o]=e,this.data[o+1]=t,this.data[o+2]=n,this.data[o+3]=r,this.data[o+4]=i,this.data[o+5]=a}line(e,t,n,r,i=1){this.count+2>this.limit||(this.put(e[0],e[1],e[2],1,n*i,r*i),this.put(t[0],t[1],t[2],1,n,r))}};function tu({yaw:e,pitch:t}){let[n,r,i,a]=[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)];return Float32Array.of(n,0,-r,-r*a,i,-n*a,r*i,a,n*i)}function nu(e,[t,n,r]){let i=tu(e),a=t-e.eye[0],o=n-e.eye[1],s=r-e.eye[2],c=Math.max(.1,a*i[6]+o*i[7]+s*i[8]),l=e.f/c;return{x:e.cx+(a*i[0]+o*i[1]+s*i[2])*l,y:e.hz-(a*i[3]+o*i[4]+s*i[5])*l,k:l,depth:c}}function ru(e,t,n,r){let i=tu(e),a=(t-e.cx)/e.f,o=(e.hz-n)/e.f,s=a*i[0]+o*i[3]+i[6],c=a*i[1]+o*i[4]+i[7],l=a*i[2]+o*i[5]+i[8],u=Math.max(.5,(r-e.eye[2])/Math.max(.2,l));return[e.eye[0]+s*u,e.eye[1]+c*u,e.eye[2]+l*u]}var iu=class{cols;rows;now;#e;bytes;constructor(e,t){this.cols=Math.ceil(e/cl)+1,this.rows=Math.ceil(t/cl)+1,this.now=new Float32Array(this.cols*this.rows),this.#e=new Float32Array(this.cols*this.rows),this.bytes=new Uint8Array(this.cols*this.rows)}pour(e,t,n,r){let i=e/cl,a=t/cl,o=r/cl+.6;for(let e=Math.max(0,Math.ceil(a-o));e<=Math.min(this.rows-1,a+o);e++)for(let t=Math.max(0,Math.ceil(i-o));t<=Math.min(this.cols-1,i+o);t++){let r=1-Math.hypot(t-i,e-a)/o,s=e*this.cols+t;r>0&&(this.now[s]=Math.min(1,this.now[s]+n*r))}}step(e,t,n,r){let{cols:i,rows:a}=this,o=Math.exp(-e*r.fade),s=e/cl,c=this.now,l=this.#e,u=_l();for(let e=0,d=0;e<a;e++){let f=Math.min(e,t.rows-1)*t.cols;for(let p=0;p<i;p++,d++){let m=f+Math.min(p,t.cols-1),h=u[((e*3-n*9&255)<<8)+(p*3+n*4&255)]-.5,g=u[((p*4+n*7&255)<<8)+(e*4&255)]-.5,_=p-(t.u[m]+r.wind+h*52)*s,v=e-(t.v[m]-r.rise*(.7+g*2))*s,y=_<0?0:_>i-1.01?i-1.01:_,b=v<0?0:v>a-1.01?a-1.01:v,x=y|0,S=b|0,C=S*i+x,w=c[C]+(c[C+1]-c[C])*(y-x),T=(w+(c[C+i]+(c[C+i+1]-c[C+i])*(y-x)-w)*(b-S))*o;l[d]=T,this.bytes[d]=T*255}}this.now=l,this.#e=c}},au=class{canvas=document.createElement(`canvas`);#e;#t=new Map;#n=new Map;#r;#i;#a;#o;#s;#c;#l;#u;#d;#f;#p;#m=``;#h=new Map;#g=!1;lost=!1;constructor(){let e=this.canvas.getContext(`webgl2`,{antialias:!1,powerPreference:`high-performance`});if(!e)throw Error(`WebGL 2 is not available`);this.#e=e,this.canvas.addEventListener(`webglcontextlost`,()=>this.lost=!0),this.#t.set(dl,this.#v(il,al)),this.#t.set(fl,this.#v(ol,sl.replaceAll(`LAMPS`,`7`))),this.#r=e.createVertexArray(),e.bindVertexArray(this.#r),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.#i=e.createVertexArray(),this.#a=e.createBuffer(),e.bindVertexArray(this.#i),e.bindBuffer(e.ARRAY_BUFFER,this.#a),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,24,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,24,16),this.#o=e.createFramebuffer(),this.#s=e.createTexture(),this.#c=e.createRenderbuffer(),this.#l=e.createTexture(),this.#u=e.createFramebuffer(),this.#d=e.createRenderbuffer(),this.#f=this.#_(e.CLAMP_TO_EDGE),this.#p=this.#_(e.REPEAT),e.pixelStorei(e.UNPACK_ALIGNMENT,1);let t=Uint8Array.from(_l(),e=>T(e)*255);e.texImage2D(e.TEXTURE_2D,0,e.R8,ul,ul,0,e.RED,e.UNSIGNED_BYTE,t)}#_(e){let t=this.#e,n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,e),n}#v(e,t){let n=this.#e,r=n.createProgram();for(let[i,a]of[[n.VERTEX_SHADER,e],[n.FRAGMENT_SHADER,t]]){let e=n.createShader(i);if(!e)throw Error(`Could not create a shader`);n.shaderSource(e,a),n.compileShader(e),n.attachShader(r,e)}return n.linkProgram(r),r}#y(e){let t=this.#e;if(!t.getProgramParameter(e,t.LINK_STATUS)){let n=t.getAttachedShaders(e)?.map(e=>t.getShaderInfoLog(e));throw Error(`${t.getProgramInfoLog(e)} ${n?.join(` `)}`)}let n=new Map;return{handle:e,at:r=>(n.has(r)||n.set(r,t.getUniformLocation(e,r)),n.get(r)??null)}}prepare(e){if(this.#t.has(e.key))return;let t={FIGS:e.figures,LAMPS:7,TILE:ll,REACH:e.far.toFixed(1),STEPS:e.steps??90,STEP:(e.step??.95).toFixed(3),SHADOW:e.shadow??26,FOG:e.fog.toFixed(5),THICK:(e.thick??0).toFixed(3),WAVES:(e.waves??.2).toFixed(3)},n=Object.entries(t).map(([e,t])=>`#define ${e} ${t}
`).join(``),r=(nl+e.glsl+rl).replace(`300 es
`,`300 es
${n}`);this.#t.set(e.key,this.#v(ol,r))}#b(e,t,n){let r=this.lost?null:this.#x(e.key);if(!r)return this.lost;let i=this.#e,a=this.#h.get(e.key);return a===null?!0:a?i.getSyncParameter(a,i.SYNC_STATUS)===i.SIGNALED&&(i.deleteSync(a),this.#h.set(e.key,null),!0):(this.#S(t,n),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.#p),i.bindFramebuffer(i.FRAMEBUFFER,this.#o),i.viewport(0,0,1,1),i.enable(i.DEPTH_TEST),i.depthFunc(i.ALWAYS),i.depthMask(!0),i.disable(i.BLEND),i.useProgram(r.handle),i.bindVertexArray(this.#r),i.drawArrays(i.TRIANGLES,0,3),this.#h.set(e.key,i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0)),i.flush(),!1)}warm(e){this.#e.getExtension(`KHR_parallel_shader_compile`)&&this.prepare(e)}#x(e){let t=this.#n.get(e);if(t)return t;let n=this.#t.get(e);if(!n)return null;let r=this.#e,i=r.getExtension(`KHR_parallel_shader_compile`);if(i&&!r.getProgramParameter(n,i.COMPLETION_STATUS_KHR))return null;let a=this.#y(n);return this.#n.set(e,a),a}#S(e,t){if(this.canvas.width===e&&this.canvas.height===t*2&&this.#m)return;let n=this.#e;this.canvas.width=e,this.canvas.height=t*2,this.#C(this.#l,Math.ceil(e/ll),Math.ceil(t/ll)),n.bindFramebuffer(n.FRAMEBUFFER,this.#u),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.#l,0),n.bindRenderbuffer(n.RENDERBUFFER,this.#d),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,Math.ceil(e/ll),Math.ceil(t/ll)),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,this.#d),this.#C(this.#s,e,t),n.bindRenderbuffer(n.RENDERBUFFER,this.#c),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,e,t),n.bindFramebuffer(n.FRAMEBUFFER,this.#o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.#s,0),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,this.#c)}#C(e,t,n){let r=this.#e;r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,t,n,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}draw(e,t,n,r,i,a){if(this.lost||!this.#b(t,r,i))return!1;let o=this.#x(t.key),s=this.#x(dl),c=this.#x(fl);if(!o||!s||!c)return!1;let l=this.#e;this.#S(r,i);let{view:u}=n,d=tu(u),f=[a.x,a.y,a.x+a.w,a.y+a.h],p=e=>{l.uniform2f(e.at(`size`),r,i),l.uniform3f(e.at(`lens`),u.cx,u.hz,u.f),l.uniform3f(e.at(`eye`),...u.eye),l.uniformMatrix3fv(e.at(`look`),!1,d),l.uniform4f(e.at(`hole`),...f)};l.disable(l.BLEND),l.useProgram(o.handle),p(o),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,this.#p),l.uniform1i(o.at(`grain`),0),l.uniform1f(o.at(`now`),n.t),l.uniform1f(o.at(`song`),n.progress),l.uniform1f(o.at(`sea`),n.sea),l.uniform1f(o.at(`open`),n.open),l.uniform4fv(o.at(`J`),n.joints),l.uniform4fv(o.at(`C`),n.hems),l.uniform4fv(o.at(`F`),n.faces),l.uniform4fv(o.at(`B`),n.boxes),l.uniform1i(o.at(`figs`),n.figures),l.uniform4fv(o.at(`R`),n.ripples),l.uniform4fv(o.at(`K`),n.knobs);let m=new Float32Array(28),h=new Float32Array(28),g=new Float32Array(21),_=new Float32Array(21),v=new Float32Array(21);n.lamps.slice(0,7).forEach((e,t)=>{m.set([...e.at,e.reach],t*4),h.set([e.power,0,+!!e.shadow,e.haze??0],t*4);let r=nu(u,e.at);g.set([r.x,r.y,Math.max(12,e.reach*r.k*.8)],t*3),_.set(pl(e.color,e.power,2.2),t*3),r.depth>.2&&v.set(pl(e.color,Math.min(1,e.power*.2)*n.open**.45),t*3)}),l.uniform1i(o.at(`lamps`),Math.min(7,n.lamps.length)),l.uniform4fv(o.at(`L`),m),l.uniform4fv(o.at(`P`),h),l.uniform3fv(o.at(`T`),_),l.uniform3fv(o.at(`H`),n.tones.flatMap(e=>pl(e,1,2.2))),l.uniform1i(o.at(`ahead`),1),l.bindVertexArray(this.#r),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.enable(l.DEPTH_TEST),l.depthFunc(l.ALWAYS),l.depthMask(!0),l.bindFramebuffer(l.FRAMEBUFFER,this.#u),l.viewport(0,0,Math.ceil(r/ll),Math.ceil(i/ll)),l.uniform1f(o.at(`tile`),ll),l.drawArrays(l.TRIANGLES,0,3),l.bindTexture(l.TEXTURE_2D,this.#l),l.activeTexture(l.TEXTURE0),l.bindFramebuffer(l.FRAMEBUFFER,this.#o),l.viewport(0,0,r,i),l.uniform1f(o.at(`tile`),0),l.drawArrays(l.TRIANGLES,0,3),l.depthFunc(l.LEQUAL),l.depthMask(!1),l.enable(l.BLEND),l.useProgram(s.handle),p(s),l.bindVertexArray(this.#i),l.bindBuffer(l.ARRAY_BUFFER,this.#a),l.uniform3fv(s.at(`cool`),pl(n.sparks[0])),l.uniform3fv(s.at(`warm`),pl(n.sparks[1]));let y=(e,t,n)=>{if(!e.count)return;l.uniform1i(s.at(`how`),n);let[r,i]=[[l.ONE,l.ONE],[l.ZERO,l.SRC_COLOR],[l.ONE,l.ZERO]][n];l.blendEquationSeparate(l.FUNC_ADD,l.MAX),l.blendFuncSeparate(r,i,l.ONE,l.ONE),l.bufferData(l.ARRAY_BUFFER,e.data.subarray(0,e.count*6),l.DYNAMIC_DRAW),l.drawArrays(t,0,e.count)};y(n.threads,l.LINES,1),y(n.strokes,l.LINES,2),y(n.paint,l.POINTS,2),y(n.lines,l.LINES,0),y(n.points,l.POINTS,0),l.disable(l.BLEND),l.disable(l.DEPTH_TEST),l.bindFramebuffer(l.FRAMEBUFFER,null),l.useProgram(c.handle),l.bindTexture(l.TEXTURE_2D,this.#s),l.uniform1i(c.at(`scene`),0),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,this.#f);let{cols:b,rows:x,bytes:S}=n.mist;this.#m===`${b}x${x}`?l.texSubImage2D(l.TEXTURE_2D,0,0,0,b,x,l.RED,l.UNSIGNED_BYTE,S):(this.#m=`${b}x${x}`,l.texImage2D(l.TEXTURE_2D,0,l.R8,b,x,0,l.RED,l.UNSIGNED_BYTE,S)),l.uniform1i(c.at(`mist`),1),l.uniform2f(c.at(`size`),r,i),l.uniform4f(c.at(`hole`),...f);let C=n.beams?nu(u,n.beams.at):{x:0,y:0};l.uniform3f(c.at(`sun`),C.x,C.y,n.beams?.power??0),l.uniform3fv(c.at(`ray`),pl(n.beams?.color??`#000000`)),l.uniform3fv(c.at(`S`),g),l.uniform3fv(c.at(`V`),v),l.uniform3f(c.at(`focus`),1/n.focus.at,n.focus.blur,1/n.focus.smoke),l.uniform3fv(c.at(`G`),n.neon.flatMap(e=>pl(e))),l.uniform3fv(c.at(`smoke`),pl(n.smoke,n.open**.45)),l.bindVertexArray(this.#r),this.#g=n.title>.5;for(let[e,t]of this.#g?[[i,0],[0,1/n.title]]:[[i,0]])l.viewport(0,e,r,i),l.uniform1f(c.at(`base`),e),l.uniform1f(c.at(`cut`),t),l.drawArrays(l.TRIANGLES,0,3);return e.drawImage(this.canvas,0,0,r,i,0,0,r,i),!0}front(e,t,n){this.#g&&!this.lost&&e.drawImage(this.canvas,0,n,t,n,0,0,t,n)}},ou=null,su=()=>ou&&!ou.lost?ou:ou=new au,cu=[`hip`,`chest`,`neck`,`head`,`crown`,`shoulderL`,`elbowL`,`handL`,`shoulderR`,`elbowR`,`handR`,`hipL`,`kneeL`,`footL`,`toeL`,`hipR`,`kneeR`,`footR`,`toeR`],lu=cu.length,uu={hair:2,cap:3},du=.7,fu=.2,pu=class{x;z;wear;seed;height;ground;bones=M();lift=0;gone=0;grip=null;#e={...F};#t={...F};#n={...F};#r={...F};#i;#a=0;#o=0;#s=0;#c=0;#l=0;#u=0;#d=0;#f=0;#p=``;#m=0;#h=0;#g=!1;#_=[0,0];#v=[[0,0,0],[0,0,0]];#y={left:0,right:0};#b={left:null,right:null};#x=null;constructor(e,t,n=`cap`,r=0,i=1.8,a=0){this.x=e,this.z=t,this.wear=n,this.seed=r,this.height=i,this.ground=a,this.#i=Array.from({length:4},()=>({x:e,y:1,z:t,vx:0,vy:0,vz:0,fresh:!0}))}get near(){return this.#d}joint(e){let t=this.bones[e],n=this.height;return[this.x+t.x*n,this.ground+this.lift-(t.y-t.z*.1)*n,this.z-t.z*n]}update(e,t,n,r){let{mouse:a}=e,o=Math.min(e.dt,.05),{move:c,attention:l=.8,turn:d=0,leap:f=1,stands:p=!0}=r,m=this.height,h=[this.x,this.ground+m*.75+this.lift,this.z],g=nu(t,h),_=ru(t,a.x,a.y,this.z),v=(_[0]-h[0])/m,y=(_[1]-h[1])/m;this.#d=a.here?T(1-Math.hypot(v,y)/1.7):0;let b=this.#d*l,x=this.seed%2==1,S=12,C=d,w=`own`,E=r.goal??[this.x,this.z],D=E[0]-this.x,O=E[1]-this.z,k=Math.hypot(D,O);if(this.lift>0||this.#a>0)this.#a-=9.8*o,this.lift=Math.max(0,this.lift+this.#a*o),w=`leap`,A(`leap`,e.t*3+this.seed,this.#n,v<0),S=15,this.lift===0&&(this.#a=0,this.#o=.22);else if(a.release>.3&&f>0)this.#a=(1.7+2.2*a.release)*f*(.85+s(this.seed*.37,.3));else if(this.#o>0)this.#o-=o,w=`reel`,A(`reel`,e.t*3+this.seed,this.#n,v>0),S=15;else if(k>(this.#f>.02?.04:.16)){w=`walk`,this.#f+=(Math.min(1,.2+k*2.2)-this.#f)*Math.min(1,o*5);let e=Math.min(k,m*.72*this.#f*o);this.x+=D/k*e,this.z+=O/k*e,this.#l+=e,A(`walk`,this.#l/(m*.2)+this.seed,this.#n),this.#n.yaw=0;let t=Math.atan2(D,-O);this.#u+=(s(t-this.#u+Math.PI,6.2832)-Math.PI)*Math.min(1,o*6),C=this.#u}else{if(this.#f=0,this.#u+=(s(d-this.#u+Math.PI,6.2832)-Math.PI)*(this.#p?Math.min(1,o*4):1),C=this.#u,typeof c==`string`){let t=e.playing?c:`idle`;w=t;let r=e.playing?n:e.t*1.3+this.seed*1.7;A(t,r,this.#n,x),e.playing&&(A(t,r+.18,this.#r,x),j(this.#n,this.#r,.3))}else Object.assign(this.#n,F),c(this.#n);a.charge>.06&&(A(`crouch`,e.t*1.6+this.seed,this.#r),j(this.#n,this.#r,a.charge*.85*Math.min(1,l*1.4)),this.#n.hipX+=Math.sin(e.t*41+this.seed)*.005*a.charge,S=8)}let M=Math.abs(n-this.#m)>1.5;this.#m=n;let N=this.#p===``;(w!==this.#p||M)&&(this.#h=0),this.#p=w,this.#h=Math.min(1,this.#h+o/du),S=u(w===`leap`||w===`reel`?6:2.6,S,i(this.#h)),b>.45&&a.speed>.6&&this.#o<=0&&this.lift===0&&(this.#o=.45);let I=a.here?l:0;this.#s+=(T(v*.7,-1,1)*I-this.#s)*Math.min(1,o*4);let L=Math.cos(C)<0?-1:1;this.#n.look+=this.#s*1.5*L,this.#n.twist+=this.#s*.3*L,this.#n.nod+=T(-y*.4,-.35,.35)*I,this.#n.yaw+=C;let R=this.grip||a.speed>.4||this.lift>0?0:T(b*1.7-.35);this.#c+=(R-this.#c)*Math.min(1,o*3),j(this.#e,this.#n,N?1:1-Math.exp(-o*S));let z=e.flow.at(g.x,g.y);this.#e.leanX+=T(z.x/700,-.35,.35)*Math.min(1,o*10)*L,Object.assign(this.#t,this.#e),Math.abs(v)>.12&&(this.#g=v*L<0);for(let e of[!0,!1]){let t=this.#_[+!e],n=e===this.#g?this.#c*.8:0,r=t+T(n-t,-o*2.2,o*2.2);if(this.#_[+!e]=r,r>.01){let n=[_[0],_[1],this.z-.45];this.#w(n,e,i(r),this.#v[+!e],t>.01?o:1)}}this.#S(`left`,o),this.#S(`right`,o),this.#C(o,p&&this.lift===0),P(this.#t,this.bones,0,0,1),this.#T(o,z.x,z.y,g.k)}#S(e,t){let n=this.grip?.[e];n&&(this.#b[e]=n);let r=+!!n,a=this.#y[e];this.#y[e]=T(a+Math.sign(r-a)*t*2.4);let o=this.#b[e];o&&this.#y[e]>0&&this.#w(o,e===`left`,i(this.#y[e]))}#C(e,t){let n=this.#t,r=this.height,a=Math.cos(n.yaw),o=Math.sin(n.yaw),s=[[n.footLX,n.footLZ,n.footLY],[n.footRX,n.footRZ,n.footRY]].map(([e,t,n])=>({x:this.x+(e*a+t*o)*r,z:this.z-(t*a-e*o)*r,y:n})),c=this.#x??=s.map(({x:e,z:t,y:n})=>({x:e,z:t,y:n,step:1,fromX:e,fromZ:t,offX:0,offZ:0})),l=!t||this.#p===`walk`,d=c.map((e,t)=>Math.hypot(s[t].x-e.x,s[t].z-e.z)/r);c.forEach((t,n)=>{let a=s[n],o=c[1-n];if(l){let n=Math.exp(-e*9);t.offX=(t.step<2?t.x-a.x:t.offX)*n,t.offZ=(t.step<2?t.z-a.z:t.offZ)*n,t.step=2,t.x=a.x+t.offX,t.z=a.z+t.offZ,t.y+=(a.y-t.y)*(1-n);return}if(t.step>=1&&a.y>.02){let n=1-Math.exp(-e*16);t.x+=(a.x-t.x)*n,t.z+=(a.z-t.z)*n,t.y+=(a.y-t.y)*n;return}let f=d[n]>.17,p=d[n]>=d[1-n]||o.step<1;if(t.step>=1&&d[n]>.035&&p&&(o.step>=.7||f)&&(t.step=0,t.fromX=t.x,t.fromZ=t.z),t.step<1){t.step=Math.min(1,t.step+e/(.2+Math.min(.16,d[n]*.4)));let o=i(t.step);t.x=u(t.fromX,a.x,o),t.z=u(t.fromZ,a.z,o);let s=Math.hypot(a.x-t.fromX,a.z-t.fromZ)/r;t.y=Math.sin(t.step*Math.PI)*(.018+Math.min(.07,s*.22))}else t.y*=Math.exp(-e*24)});let f=c.map(({x:e,z:t})=>{let n=(e-this.x)/r,i=-(t-this.z)/r;return[n*a-i*o,i*a+n*o]});[n.footLX,n.footLZ]=f[0],[n.footRX,n.footRZ]=f[1],n.footLY=c[0].y,n.footRY=c[1].y}#w(e,t,n,r,i=0){let a=this.#t,o=this.height,s=this.joint(t?`shoulderL`:`shoulderR`),c=(e[0]-s[0])/o,l=(e[1]-s[1])/o,u=-(e[2]-s[2])/o,d=a.yaw+a.twist,f=c*Math.cos(d)-u*Math.sin(d),p=u*Math.cos(d)+c*Math.sin(d),m=Math.hypot(f,l,p)||1,h=Math.min(.335,m)/m,g=[f*h,l*h,p*h];if(r){let e=1-Math.exp(-i*7);g.forEach((t,n)=>g[n]=r[n]+=(t-r[n])*e)}t?(a.leftX+=(g[0]-a.leftX)*n,a.leftY+=(g[1]-a.leftY)*n,a.leftZ+=(g[2]-a.leftZ)*n):(a.rightX+=(g[0]-a.rightX)*n,a.rightY+=(g[1]-a.rightY)*n,a.rightZ+=(g[2]-a.rightZ)*n)}get facing(){let[e,t]=[this.#t.yaw,this.#t.look],n=T(this.#t.nod,-.6,.9),r=e+t*.45,i=Math.cos(n*.8);return[Math.sin(r)*i,-Math.sin(n*.8),-Math.cos(r)*i]}#T(e,t,n,r){if(this.wear===`cap`)return;let i=this.height,a=t/r*5,o=this.facing,s=this.joint(`crown`);this.#i.forEach((t,c)=>{let l=c?s:[s[0]-o[0]*.09,s[1]-.04,s[2]-o[2]*.09],u=i*.082;t.fresh&&(t.fresh=!1,[t.x,t.y,t.z]=[l[0],l[1]-u,l[2]]),t.vx+=a*e,t.vy+=(-7.5+n/r*-3)*e;let d=Math.exp(-e*2.6);t.vx*=d,t.vy*=d,t.vz*=d;let[f,p,m]=[t.x,t.y,t.z];t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;let h=t.x-l[0],g=t.y-l[1],_=t.z-l[2],v=Math.hypot(h,g,_)||1;t.x=l[0]+h/v*u,t.y=Math.max(this.ground+.08,l[1]+g/v*u),t.z=l[2]+_/v*u;let y=Math.max(e,.004);t.vx=T((t.x-f)/y,-9,9),t.vy=T((t.y-p)/y,-9,9),t.vz=T((t.z-m)/y,-9,9),s=[t.x,t.y,t.z]})}write(e,{joints:t,hems:n,faces:r,boxes:i}){let a=[1e6,1e6,1e6],o=[-1e6,-1e6,-1e6],s=e=>e.forEach((e,t)=>{a[t]=Math.min(a[t],e),o[t]=Math.max(o[t],e)});cu.forEach((n,r)=>{let i=this.joint(n);t.set(i,(e*lu+r)*4),s(i)}),this.#i.forEach((t,r)=>{let i=[t.x,t.y,t.z];n.set(i,(e*4+r)*4),s(i)}),a.forEach((t,n)=>{i[e*8+n]=(t+o[n])/2,i[e*8+4+n]=(o[n]-t)/2+fu}),r.set([...this.facing,uu[this.wear]],e*8);let c=this.joint(`hip`),l=this.joint(`chest`);r.set([(c[0]+l[0])/2,(c[1]+l[1])/2-.05,(c[2]+l[2])/2,this.gone],e*8+4)}spot(e){let t=[[`hip`,`chest`,.13],[`hip`,`chest`,.13],[`shoulderL`,`shoulderR`,.08],[`neck`,`crown`,.11],[`shoulderL`,`elbowL`,.06],[`elbowL`,`handL`,.045],[`shoulderR`,`elbowR`,.06],[`elbowR`,`handR`,.045],[`hipL`,`kneeL`,.08],[`kneeL`,`footL`,.06],[`hipR`,`kneeR`,.08],[`kneeR`,`footR`,.06]],[n,r,i]=t[e%t.length],a=this.joint(n),o=this.joint(r),c=s(e*.618,1),l=e*2.4,u=s(e*.377,1)*2-1,d=Math.sqrt(1-u*u)*i;return[a[0]+(o[0]-a[0])*c+Math.cos(l)*d,a[1]+(o[1]-a[1])*c+u*i,a[2]+(o[2]-a[2])*c+Math.sin(l)*d]}},mu=class{least;most;lasts;#e;#t=0;constructor(e,t,n){this.least=e,this.most=t,this.lasts=n,this.#e=e*.7}step(e){return this.#t>0?(this.#t+=e/this.lasts,this.#t>=1&&(this.#t=0,this.#e=this.least+Math.random()*(this.most-this.least)),{at:this.#t,now:!1}):(this.#e-=e,this.#e<0&&(this.#t=1e-4),{at:this.#t,now:this.#t>0})}},hu=class{data=new Float32Array(40);#e=0;add(e,t,n){this.data.set([e,t,0,n],this.#e*4),this.#e=(this.#e+1)%10}step(e){for(let t=0;t<40;t+=4)this.data[t+2]+=e,this.data[t+3]*=Math.exp(-e*.8)}},gu=class{seconds;bpm;beat=0;constructor(e,t){this.seconds=e,this.bpm=t}step(e){let t=e.progress*this.seconds*this.bpm/60,n=t-this.beat;return Math.abs(n)>6?this.beat=t:e.playing&&(this.beat+=e.dt*this.bpm/60+n*Math.min(1,e.dt*1.5)),this.beat}};function _u(e,t,n,r=0){let i=t>1?n*Math.floor(t/16)*16/t:0,a=Math.min(e.length,Math.max(2,Math.ceil(e.length*(i*1.4+.4)))),o=Math.floor(t/16)+r,c=e[s(o*3+Math.floor(o/4),a)];return N(c)>16?e[0]:c}var ed=class{at=[0,1,9];floor=null;#e=0;#t=!1;step(e,t,n,r){let{mouse:i,dt:a}=e,o=ru(t,i.x,i.y,n);this.floor=i.here?function(e,t,n,r){let i=tu(e),a=(t-e.cx)/e.f,o=(e.hz-n)/e.f,s=a*i[1]+o*i[4]+i[7];if(s>-.004)return null;let c=(r-e.eye[1])/s;return c>60?null:[e.eye[0]+(a*i[0]+o*i[3]+i[6])*c,r,e.eye[2]+(a*i[2]+o*i[5]+i[8])*c]}(t,i.x,i.y,r):null,this.floor&&this.floor[2]<n&&o.splice(0,3,this.floor[0],r+.25,this.floor[2]),o[1]=Math.max(r+.25,o[1]);let s=this.#t?Math.min(1,a*11):1;this.#t||=i.here;for(let e=0;e<3;e++)this.at[e]+=(o[e]-this.at[e])*s;this.#e+=(+!!i.here-this.#e)*Math.min(1,a*3)}lamp(e,t,n,r=1.4){let{mouse:i}=e;return{at:this.at,reach:r*(1+i.charge*1.2),power:t*this.#e*(.7+i.speed*.5+i.charge*1.6),color:n,shadow:!0,haze:.012+i.charge*.03}}};function td({w:e,h:t,px:n,wide:r}){let i=r?e*.41:Math.min(e*.92,t*.27*16/9),a=Math.max(Math.round(i),Math.ceil(356/n)),o=Math.max(Math.round(a*9/16),Math.ceil(200/n));return{x:r?Math.round(e*.95)-a:Math.round((e-a)/2),y:r?Math.ceil(78/n):Math.round(t*.205),w:a,h:o}}var nd=(e,t)=>T((e/t-.5)/.4),rd=2.25;function id(e,t,n,r){let[i,a,o]=c(r),s=e.createRadialGradient(0,0,0,0,0,1);for(let[e,t]of[[0,.5],[.45,.42],[.75,.18],[1,0]])s.addColorStop(e,`rgba(${i}, ${a}, ${o}, ${t})`);e.save(),e.translate(t*.2,n*.63),e.scale(t*.62,n*.19),e.fillStyle=s,e.fillRect(-1,-1,2,2),e.restore();let l=e.createLinearGradient(0,n*.455,0,n*.55);l.addColorStop(0,`rgba(${i}, ${a}, ${o}, 0)`),l.addColorStop(.4,`rgba(${i}, ${a}, ${o}, 0.4)`),l.addColorStop(.6,`rgba(${i}, ${a}, ${o}, 0.4)`),l.addColorStop(1,`rgba(${i}, ${a}, ${o}, 0)`),e.fillStyle=l,e.fillRect(0,Math.round(n*.455),t,Math.round(n*.095))}var ad=[[`crown`,`neck`,.24],[`neck`,`hip`,.36],[`shoulderL`,`handL`,.12],[`shoulderR`,`handR`,.12],[`hipL`,`kneeL`,.17],[`kneeL`,`footL`,.13],[`hipR`,`kneeR`,.17],[`kneeR`,`footR`,.13]],od=4;function sd(e,t,n,r,i){let{w:a,h:s,wide:c}=e,u=td(e),d=1-.26*nd(a,s),f={...t.phone,from:t.phone.from*d,tall:(t.phone.tall??rd)*d},m=c?11:f.from,h=c?{cx:Math.round(a*.41),hz:Math.round(s*.55),f:a*.9}:{cx:Math.round(a*(.5+.07*nd(a,s))),hz:Math.round(s*.58),f:s*.614},g=function(e,t){let n=w(e,t,()=>{}).getContext(`2d`);if(!n)throw Error(`Canvas 2D is not available`);return n}(a,s),_=function(e){let t={joints:new Float32Array(e*lu*4),hems:new Float32Array(e*16),faces:new Float32Array(e*8),boxes:new Float32Array(e*8)};return{...t,write(n){return n.slice(0,e).forEach((e,n)=>e.write(n,t)),Math.min(e,n.length)}}}(t.world.figures),v=new ed,y=new iu(a,s),b=new hu,[x,C,E]=[new eu(9e3),new eu(5e3),new eu(3e3)],[O,k]=[new eu(4e3),new eu(2400)],A=new Float32Array(32),j=0,M=-1,N=0,P=!0,F=i.indexOf(t.world),I=[...i.slice(F+1),...i.slice(0,F)],L=1.5,R=null,z=null;return{screen:u,poke(e,n){R&&t.poke?.(e,n,R)},draw(e,i){let{camera:d,mouse:F}=i,B=Math.min(i.dt,.05);j+=B,M=M<0?i.progress:M+(i.progress-M)*Math.min(1,B*2.4);let{eye:V,yaw:H,pitch:U}=c?t.walk(d.dolly,c):function(e,t,n){let[r,i]=[e(n,!1),e(0,!1)],a=1-n,o=[t.x,t.tall??rd,t.at-t.from],[s,c,l]=r.eye.map((e,t)=>e+(o[t]-i.eye[t])*a);return{eye:[s,c,l],yaw:r.yaw+(t.yaw-i.yaw)*a,pitch:r.pitch-i.pitch*a}}(t.walk,f,d.dolly),W=d.x*m*1.5/h.f,G=-d.y*m/h.f;N+=((F.here?F.vx/9e3:0)-N)*Math.min(1,B*2);let K={...h,eye:[V[0]+W,Math.max(.35,V[1]+G),V[2]],yaw:H-W/m*.7+T(N,-.05,.05),pitch:U-G/m*.6};if(x.count=C.count=E.count=O.count=k.count=0,v.step(i,K,V[2]+m-.9,0),b.step(B),y.step(B,i.flow,j,t.air),R={f:i,dt:B,t:j,p:M,view:K,wide:c,w:a,h:s,hole:u,torch:v,mist:y,ripples:b,points:x,lines:C,threads:E,paint:O,strokes:k,knobs:A},P&&(P=!1,i.progress>.01)){let e=new S;e.resize(a,s);let n={...i.mouse,here:!1,held:!1,speed:0,charge:0,release:0},r={...R,dt:.05,f:{...i,dt:.05,mouse:n,flow:e}};for(let e=0;e<od/r.dt;e++){for(let e of[x,C,E,O,k])e.count=0;t.play(r)}for(let e of[x,C,E,O,k])e.count=0}let q=t.play(R),ee=_.write(q.people),Y={view:K,t:j,progress:M,sea:q.sea??-500,open:q.level*(.75+.25*Z(0,1.6,j)),lamps:q.lamps,joints:_.joints,hems:_.hems,faces:_.faces,boxes:_.boxes,figures:ee,ripples:b.data,knobs:A,tones:q.tones,neon:r,sparks:q.sparks,beams:q.beams,focus:{at:m,blur:q.blur??9,smoke:m-1},smoke:q.smoke,points:x,lines:C,threads:E,paint:O,strokes:k,mist:y,title:t.title-K.eye[2]},te=su();te.prepare(t.world);let ne=te.draw(e,t.world,Y,a,s,u);if(ne?z=null:(z??=function(e,t,n,r){let[i,a,s,,,c]=t.tones,{x:u,y:d}=nu(e,[0,1.3,t.people[0]?.z??11]),f=Math.round(e.hz);return w(n,r,e=>{p(e,0,0,n,f,[i,a,s]),o(e,0,f,n,r-f,c),l(e,u,d,r*.3,s,.7)})}(K,q,a,s),function(e,t,n,r){e.drawImage(r,0,0);let[i]=n.tones,a=D(i,`#101826`,.45);for(let r of n.people)for(let[n,i,o]of ad){let s=nu(t,r.joint(n)),c=nu(t,r.joint(i));J(e,s.x,s.y,c.x,c.y,a,Math.max(2,Math.round(o*s.k)))}}(e,K,q,z),j=0),c||id(e,a,s,r[0]),g.clearRect(0,0,a,s),ne&&te.front(g,a,s),c||(g.globalCompositeOperation=`source-atop`,id(g,a,s,r[0]),g.globalCompositeOperation=`source-over`),n(g,i,u,{dark:D(r[0],r[3],.3),key:r[1]}),(0,i.title)(e,g.canvas),e.drawImage(g.canvas,0,0),ne&&(L-=B)<0){let e=I.shift();e&&te.warm(e),L=1.2}}}}var cd={key:`nave`,figures:1,far:130,steps:110,step:.85,fog:.0062,thick:.4,waves:.13,glsl:`
const float PITCH = 7.;
vec3 slot;                  // which monolith: side, row, height
float tower(vec3 p, float x0, float seed, out vec3 q){
  float side = p.x < 0. ? -1. : 1.;
  float row = clamp(floor(p.z / PITCH), 0., 12.);
  float a = h1(row * 3.1 + side * 7.7 + seed), b = h1(row * 5.3 - side * 2.9 + seed);
  float tall = 7. + 15. * a * a + row * .7;
  float up = K[0].y * (3. + 9. * b) * smoothstep(0., 1., K[0].y * 2. - b);
  vec3 c = vec3(side * (x0 + b * 1.7), tall + up - 1.5, (row + .5) * PITCH + (a - .5) * 1.4);
  q = p - c;
  q.xz *= rot(K[0].z * (b - .5) * 2.4 + (a - .5) * .12);
  q.xy *= rot(K[0].y * (a - .5) * .5);
  slot = vec3(side, row, tall);
  float d = box(q, vec3(1.35 + b * .5, tall, 1.15 + a * .6)) - .03;
  // A step cut into every few metres, so the block reads as stacked machines.
  float cut = abs(mod(q.y + 2., 4.) - 2.);
  if (d < .3) d += .07 * smoothstep(.1, .06, cut);
  float edge = min(abs(p.z - row * PITCH), abs(p.z - (row + 1.) * PITCH));
  return min(d, edge + 1.1 + loose);
}
float rings(vec3 p){
  // At the end of the walk: a gyroscope as tall as a house, turning in the sun.
  p -= vec3(1.5, 11. + K[1].x, 104.);
  vec3 q = p; q.xz *= rot(now * .21); q.yz *= rot(.5);
  float d = length(vec2(length(q.xy) - 8.6, q.z)) - .8;
  q = p; q.yz *= rot(now * .33 + 1.); q.xy *= rot(.4);
  d = min(d, length(vec2(length(q.xz) - 5.8, q.y)) - .62);
  q = p; q.xy *= rot(now * .4); q.xz *= rot(1.1);
  d = min(d, length(vec2(length(q.xy) - 3.5, q.z)) - .46);
  return min(d, length(p) - 1.5);
}
float map(vec3 p){
  float d = 1e3; vec3 q;
  near(d, tower(p, 5.6, 0., q), 10.);
  near(d, tower(p - vec3(0., 0., 3.), 12.5, 4., q), 11.);
  if (p.z > 80.) near(d, rings(p), 12.);
  // Arches where the nave narrows.
  float rib = abs(mod(p.z - 30., 28.) - 14.) - .5;
  if (p.z > 26.) near(d, max(max(rib, abs(length(p.xy * vec2(1., .62) - vec2(0., 4.)) - 9.4) - .55), p.z - 88.) * .8, 13.);
  crowd(d, p);
  return d;
}
vec2 surf(vec3 p, vec3 n, float m, float t){
  if (m < 9.) return skin(p, m);
  if (m > 12.5) { ink = vec3(.86, .9, .95); return vec2(.5, .5); }
  if (m > 11.5) { ink = vec3(1., .72, .38); return vec2(1., .72); }
  vec3 q; float outer = m > 10.5 ? 1. : 0.;
  if (outer > .5) tower(p - vec3(0., 0., 3.), 12.5, 4., q); else tower(p, 5.6, 0., q);
  vec3 at = slot;
  float awake = smoothstep(0., 1., K[0].x * 15. - at.y - outer * 3.);
  // Polished drawers from floor to sky; colour travels up them like oil on water.
  float u = abs(n.x) > abs(n.z) ? q.z : q.x;
  vec2 g = vec2(u * 2.2, q.y * 1.6), c = floor(g), f = fract(g);
  vec3 oil = film(q.y * .045 + at.y * .13 + outer * .2 + .35 * n2(vec2(u, q.y) * .3) - now * .03);
  oil = mix(oil, vec3(.3, .62, .78), .68);
  ink = mix(vec3(.4, .52, .6), oil * .8, .15 + .3 * awake);
  ink *= .93 + .1 * h2(c + at.y);
  ink *= mix(.62, 1., step(.05, f.y) * step(.03, f.x));
  float run = fract(q.y * .03 - now * .09 + h1(at.y + at.x));
  emit = oil * awake * smoothstep(.86, 1., run) * .5;
  float light = step(.9, h2(c + at.y * 3.)) * step(abs(f.x - .5), .3) * step(abs(f.y - .5), .1);
  emit += light * awake * vec3(1., .85, .55) * (.6 + .4 * sin(now * .8 + h2(c) * 40.));
  return vec2(.7, step(.35, h2(c.yx + at.y)) * .2 + .68);
}
float door(vec3 rd){
  vec2 q = rd.xy / max(rd.z, .01);
  float slit = max(abs(q.x + .003) - .052, q.y - .24 + abs(q.x) * 1.3);
  return exp(-max(slit, 0.) * 6.5);
}
vec3 haze(vec3 rd){ float d = door(rd); return mix(dome(vec3(rd.x, max(rd.y, 0.) * .6, rd.z)), vec3(.7, .97, 1.), d * d * .6 * min(K[0].w, 1.)); }
vec3 sky(vec3 rd){
  vec2 q = rd.xz / (max(rd.y, 0.) + .16);
  float k = n2(q * .22 + now * .006) * .65 + n2(q * .7 - now * .004) * .35;
  return mix(haze(rd), H[2], smoothstep(.52, .78, k) * .7 * smoothstep(0., .12, rd.y));
}
vec3 deep(vec3 p, vec3 rd, float d){
  float net = pow(max(1. - abs(n2(p.xz * .7 + now * .05) - n2(p.xz * .8 - now * .04 + 3.)) * 1.6, 0.), 5.);
  return H[5] * (.8 + .5 * net);
}
float puddle(vec3 p, float m){ return 0.; }
`},ld={key:`range`,figures:1,far:170,steps:100,step:.9,fog:.0045,waves:.1,glsl:`
const vec4 ISLE[6] = vec4[6](vec4(-5., -5., 27., 3.4), vec4(6.5, -3.4, 35., 4.2), vec4(-1.2, -11., 44., 5.), vec4(14., -8., 52., 6.), vec4(-15., -2.5, 58., 5.), vec4(4., -20., 66., 8.));
vec3 moonAt(){ return vec3(5.5, K[0].x, 98.); }
float map(vec3 p){
  float d = 1e3;
  // The tee: a slab over nothing, its far edge breaking off plate by plate.
  vec3 q = p - vec3(1.5, -.35, 6.);
  float slab = box(q, vec3(11., .33, 6.6)) - .02;
  if (slab < 1.) slab = max(slab, p.z - 11.7 + (n2(vec2(p.x * .8, 3.)) - .5) * 1.6 + K[4].x * 1.7 * n2(vec2(p.x * .35, 9.)));
  near(d, slab, 10.);
  float cell = floor(p.x / 1.7);
  vec3 shelf = vec3(p.x - 1.7, p.y + 5., p.z - 14.);
  float around = box(shelf, vec3(12., 6.5, 4.));
  if (around > .6) d = min(d, around + .1 + loose);
  else {
    float a = h1(cell), go = max(0., K[4].x * 1.5 - a * .9);
    vec3 c = vec3((cell + .5) * 1.7, -.35 - go * go * 9., 12.5 + a * .9 + go * 2.5);
    vec3 r = p - c; r.yz *= rot(go * (a - .3) * 1.7); r.xy *= rot(go * (a - .6));
    if (abs(cell - 1.) < 6.5) near(d, min(box(r, vec3(.62, .26, .5 + a * .2)), max(.12, 1.05 - abs(p.x - c.x)) + loose), 10.);
  }
  // Tiers of bays going back on the left.
  vec3 b = p - vec3(-10.5, 0., 26.);
  float level = clamp(round(b.y / 4.2), 0., 3.);
  float bay = clamp(round(b.z / 4.4), -4., 4.);
  float tiers = box(b - vec3(0., level * 4.2 - .15, 0.), vec3(3., .16, 21.));
  tiers = min(tiers, box(b - vec3(1.9, 7., bay * 4.4), vec3(.13, 9., .13)));
  tiers = min(tiers, box(b - vec3(-2.6, 6., 0.), vec3(.3, 9., 21.)));
  near(d, tiers, 11.);
  for (int i = 0; i < 6; i++) {
    vec3 r = p - ISLE[i].xyz; r.y -= sin(now * .23 + float(i) * 2.) * .25;
    float w = ISLE[i].w;
    if (length(r) > w * 2.4) { d = min(d, length(r) - w * 2. + loose); continue; }
    float top = drum(r, w * (1. + .1 * sin(atan(r.z, r.x) * 3. + float(i))), .16);
    float root = length(r + vec3(0., w * .35, 0.)) - w * .82 + (n2(r.xy * .8 + r.z) - .5) * 1.1;
    near(d, min(top, max(root * .6, r.y + .1)), 20. + float(i));
    near(d, max(length(r.xz - vec2(w * .2, 0.)) - .05, abs(r.y - 1.6) - 1.6), 13.);
  }
  for (int i = 0; i < 2; i++) near(d, box(vec3(abs(p.x - 2.) - 23., p.y - 4., p.z - 40. - float(i) * 34.), vec3(.35, 34., .35)), 12.);
  vec3 m = p - moonAt();
  float far = length(m) - 21.;
  if (far < 2.) {
    m.xz *= rot(K[0].y); m.xy *= rot(.35);
    vec3 s = normalize(m);
    float lat = asin(clamp(s.y, -1., 1.)) * 9.5, row = floor(lat + .5);
    float lots = max(1., floor(cos(row / 9.5) * 58.));
    float lon = atan(s.z, s.x) / 6.2832 * lots + mod(row, 2.) * .5;
    vec2 e = vec2((fract(lon) - .5) * 6.2832 * cos(row / 9.5) / lots * 9.5, lat - row);
    far += .55 * smoothstep(.46, .1, length(e));
  }
  near(d, far * .8, 14.);
  crowd(d, p);
  return d;
}
vec2 surf(vec3 p, vec3 n, float m, float t){
  if (m < 9.) return skin(p, m);
  vec3 lawn = mix(vec3(.08, .22, .07), vec3(.3, .4, .13), n2(p.xz * 1.7) * .45 + .35 * n2(p.xz * 9.) + .2 * h2(floor(p.xz * vec2(26., 9.))));
  vec3 rock = mix(vec3(.62, .36, .24), vec3(.9, .7, .5), n2(vec2(p.x + p.z, p.y * 3.) * .5));
  if (m < 10.5) {
    ink = n.y > .5 ? lawn * (.82 + .3 * step(.5, fract(p.x * .29 + p.z * .12))) : rock;
    float mat = step(abs(p.x + .2), 1.25) * step(abs(p.z - 10.7), .95) * step(.5, n.y);
    float rim = max(step(1.17, abs(p.x + .2)), step(.87, abs(p.z - 10.7)));
    ink = mix(ink, mix(vec3(.1, .5, .46), vec3(.95), rim), mat);
    return vec2(.05, 0.);
  }
  if (m < 11.5) {
    ink = mix(vec3(.92, .88, .8), vec3(.95, .42, .3), step(.5, fract(p.z * .114)) * step(p.x, -12.8));
    emit = vec3(1., .8, .5) * step(n.y, -.5) * step(.9, abs(sin(p.z * .714 + .6))) * .5;
    return vec2(.1, 0.);
  }
  if (m < 12.5) { ink = vec3(.95); return vec2(.3, .2); }
  if (m < 13.5) { ink = fract(p.y * .9) > .5 ? vec3(.95, .25, .18) : vec3(.95); return vec2(.3, 0.); }
  if (m < 14.5) {
    ink = mix(vec3(.94, .95, .97), vec3(1., .74, .42), K[0].w * smoothstep(.35, .7, n2(p.xy * .05 + 4.)));
    return vec2(.25, .12);
  }
  int i = int(m - 19.5);
  float lit = i < 4 ? K[1][i] : K[2][i - 4];
  float turf = step(.5, n.y);
  vec2 q = p.xz - ISLE[i].xz - vec2(ISLE[i].w * .2, 0.);
  float far = length(q);
  ink = mix(rock, lawn, turf);
  ink = mix(ink, vec3(.95, .82, .58), turf * (1. - smoothstep(1.1, 1.3, length(q + vec2(ISLE[i].w * .7, .6)))));
  emit = turf * lit * vec3(1., .55, .3) * (1. - smoothstep(0., .14, abs(far - ISLE[i].w * (.25 + .4 * fract(now * .4))))) * .8;
  return vec2(.03, 0.);
}
vec3 billow(vec3 rd){
  // The floor of this world is weather.
  vec2 q = (eye.xz + rd.xz * (34. / max(-rd.y, .03))) * .012 + vec2(now * .006, 0.);
  float k = n2(q * 2.) * .5 + n2(q * 5. + 2.) * .32 + n2(q * 13.) * .18;
  float up = n2(q * 2. + .02) * .5 + n2(q * 5. + 2.05) * .32 + n2(q * 13. + .06) * .18;
  vec3 c = mix(H[5], H[2] * 1.1, smoothstep(.3, .66, k));
  return c + (k - up) * vec3(.9, .7, 1.5);
}
vec3 haze(vec3 rd){ return mix(H[2], H[5], smoothstep(0., .5, -rd.y) * .5); }
vec3 sky(vec3 rd){
  if (rd.y < 0.) return mix(H[2], billow(rd), smoothstep(.005, .09, -rd.y));
  float k = n2(vec2(rd.x / rd.z * 1.3 + now * .003, rd.y * 7.)) * .65 + n2(vec2(rd.x / rd.z * 4., rd.y * 19.)) * .35;
  return mix(dome(rd), H[2], smoothstep(.54, .8, k) * .8 * smoothstep(.0, .05, rd.y));
}
vec3 deep(vec3 p, vec3 rd, float d){ return H[5]; }
float puddle(vec3 p, float m){ return 0.; }
`},ud={key:`eclipse`,figures:1,far:150,steps:84,step:.92,fog:.0065,thick:.4,waves:.17,glsl:`
float stack(vec3 p, vec3 at, vec3 b, float lean, float seed){
  p -= at; p.xy *= rot(lean); p.xz *= rot(seed);
  float d = box(p, vec3(b.x * .72, b.y, b.z * .72)) - 1.;
  if (d > 4.) return d - 1.8;
  // Sea stacks: beds of stone cut by the wind, wider where the rock is hard.
  float bed = n2(vec2(p.y * .32 + seed * 7., seed)) * 2.2 + n2(vec2(p.y * 1.3, seed + 2.)) * .6;
  float worn = n2(vec2(p.x + p.z, p.y * .4) * .3 + seed) * 2. + n2(p.xz * .5 + p.y * .2) * .8;
  return (d - bed - worn + 2.4) * .55;
}
float arch(vec3 p){
  p -= vec3(15., K[2].y - 2., 62.); p.xz *= rot(.45);
  float d = length(vec2(length(p.xy * vec2(1., .8)) - 10.5, p.z * .8)) - 2.7;
  if (d > 4.) return d - 1.6;
  return (d - n2(p.xy * .22 + 3.) * 2.2 - n2(p.xy * .8) * .6 + 1.4) * .6;
}
float map(vec3 p){
  float d = 1e3;
  vec3 q = p - vec3(-1.35, -.2, 11.2); q.xz *= rot(.35); q.xy *= rot(.03);
  near(d, box(q, vec3(1.7, .22, 1.2)) - .05 + (n2(q.xz * 1.4) - .5) * .1, 10.);
  near(d, stack(p, vec3(-15., 4., 33.), vec3(4., 7., 4.), .1, .3), 11.);
  near(d, stack(p, vec3(-23., 6., 52.), vec3(5., 12., 5.), -.05, .8), 11.);
  near(d, stack(p, vec3(12.5, 2., 29.), vec3(3.6, 6., 4.), -.13, 1.2), 11.);
  near(d, stack(p, vec3(24., 5., 46.), vec3(6., 10., 5.), .07, 2.1), 11.);
  near(d, stack(p, vec3(-11.5, 1., 74.), vec3(4., 14., 4.), .2, 1.7), 11.);
  near(d, stack(p, vec3(29., 8., 92.), vec3(9., 18., 7.), -.03, 2.7), 11.);
  near(d, stack(p, vec3(-40., 8., 96.), vec3(11., 16., 7.), .04, .1), 11.);
  // Lamps of a sunken pier, marking the way out.
  float row = clamp(round((p.z - 15.) / 9.), 0., 6.);
  float side = p.x < -.4 ? -1. : 1.;
  vec3 l = p - vec3(-.4 + side * 4.6, 0., 15. + row * 9.);
  l.xy *= rot(side * .04 + (h1(row * 2. + side) - .5) * .2);
  float post = max(length(l.xz) - .06, abs(l.y - 1.) - 3.);
  post = min(post, rod(l, vec3(0., 4., 0.), vec3(-side * 1.2, 4.3, 0.), .05));
  near(d, post, 12.);
  near(d, box(l - vec3(-side * 1.3, 4.24, 0.), vec3(.3, .07, .12)), 13.);
  near(d, arch(p), 14.);
  crowd(d, p);
  return d;
}
vec2 surf(vec3 p, vec3 n, float m, float t){
  if (m < 9.) return skin(p, m);
  if (m < 10.5) { ink = mix(vec3(.82, .68, .5), vec3(.95, .86, .7), n2(p.xz * 2.)); return vec2(.4, 0.); }
  if (m < 11.5 || m > 13.5) {
    ink = mix(vec3(.72, .5, .36), vec3(.98, .88, .7), n2(vec2(p.x + p.z, p.y * 2.6) * .3));
    float green = smoothstep(.35, .7, n.y + (n2(p.xz * .7 + p.y * .3) - .5) * .9) * smoothstep(2., 6., p.y);
    ink = mix(ink, mix(vec3(.12, .34, .12), vec3(.34, .56, .16), n2(p.xz * 2. + p.y)), green);
    return vec2(.05, 0.);
  }
  ink = vec3(.9, .86, .78);
  if (m > 12.5) { float row = round((p.z - 15.) / 9.); emit = vec3(1., .7, .32) * clamp(K[2].x * 8. - row, 0., 1.) * step(n.y, .3) * 1.3; }
  return vec2(.2, 0.);
}
vec3 disc(vec3 rd, vec3 c){
  vec2 q = rd.xy / max(rd.z, .02), s = q - K[0].xy;
  float R = K[0].z, r = length(s) / R, a = atan(s.y, s.x);
  float moon = length(q - K[1].xy) / R - 1.03;
  float clear = smoothstep(0., .025, moon);
  c += vec3(.4, .85, 1.) * exp(-max(r - 1., 0.) * .9) * (1. - K[0].w) * .3;
  // Threads of the corona: long at the equator, combed by the field at the poles.
  float comb = n2(vec2(a * 3.2, r * .32 - now * .016)) * .6 + n2(vec2(a * 9.5 + 3., r * .7 - now * .03)) * .4;
  float reach = 1.05 + .9 * abs(cos(a - .35)) + .5 * comb;
  float k = max(r - .97, 0.);
  float corona = exp(-k * 3. / reach) * .8 + pow(max(comb * 1.75 - .42, 0.), 2.) * exp(-k * .95 / reach);
  c += K[1].z * corona * mix(vec3(.3, .6, 1.), vec3(.85, 1., 1.), exp(-k * 2.5)) * 1.2;
  c = mix(c, vec3(.9, 1., 1.) * 2., (1. - smoothstep(.985, 1.015, r)) * clear);
  // The moon is the colour of the sky it stands in, a little deeper.
  c = mix(c, mix(H[0] * .62, H[0] * .5, K[1].z), (1. - clear) * (1. - smoothstep(.98, 1.03, r)));
  vec2 b = s / R - normalize(vec2(-.72, .69));
  return c + vec3(1., .96, .85) * K[1].w * (exp(-dot(b, b) * 26.) * 1.6 + exp(-abs(b.y) * 26.) * exp(-abs(b.x) * 1.5) * .4);
}
vec3 haze(vec3 rd){
  vec2 s = rd.xy / max(rd.z, .02) - K[0].xy;
  return mix(H[2], H[2] * 1.7, exp(-length(s * vec2(.75, 1.5)) * 3.6) * .3);
}
vec3 sky(vec3 rd){
  vec2 q = rd.xy / max(rd.z, .02);
  float cloud = n2(vec2(q.x * 1.4 + now * .003, q.y * 8.)) * .65 + n2(vec2(q.x * 4., q.y * 21. + 5.)) * .35;
  float bar = smoothstep(.52, .76, cloud) * smoothstep(.0, .06, q.y);
  vec3 c = mix(dome(rd), haze(rd), (1. - smoothstep(.0, .12, rd.y)) * .6);
  c = mix(c, H[2] * 1.15, bar * .75);
  float star = step(.9975, h2(floor(q * 250.))) * smoothstep(.05, .2, q.y);
  return disc(rd, c + star * K[1].z * .6);
}
vec3 deep(vec3 p, vec3 rd, float d){
  // Bands of light race over the shallows in the last seconds before the sun is covered.
  float band = sin(p.x * 2.2 + p.z * 1.1 - now * 5. + n2(p.xz * .6) * 5.) * .5 + .5;
  float when = smoothstep(.55, .95, K[0].w) * (1. - K[1].z);
  float net = pow(max(1. - abs(n2(p.xz * .5 + now * .04) - n2(p.xz * .6 - now * .05 + 3.)) * 1.7, 0.), 5.);
  return H[5] * (.75 + .5 * net + band * band * when * .6) + vec3(0., .05, .04) * exp(-d * .4);
}
float puddle(vec3 p, float m){ return m == 10. ? .6 : 0.; }
`},dd={key:`pendulum`,figures:1,far:110,steps:110,step:.86,fog:.005,thick:.2,waves:.1,glsl:`
const vec3 MID = vec3(-.7, 0., 23.);
float stones(vec3 p){
  vec3 q = p - MID;
  float a = atan(q.x, -q.z) / 6.2832 * 12.;
  float n = mod(round(a), 12.);
  float r = length(q.xz), off = (a - round(a)) * 6.2832 / 12.;
  vec3 s = vec3(sin(off) * r, q.y + .3, cos(off) * r - 9.);
  int i = int(n + .5);
  float fall = i < 4 ? K[2][i] : i < 8 ? K[3][i - 4] : K[4][i - 8];
  s.z -= .6; s.yz *= rot(-fall * 1.5); s.z += .6;
  float tall = 3.2 + 1.7 * h1(n + 2.);
  s.y -= tall;
  float slim = 1. - .22 * smoothstep(-tall, tall, s.y);
  float d = box(s / vec3(slim, 1., slim), vec3(.62 + .2 * h1(n), tall, .46)) * .9 - .04;
  d += (n2(vec2(s.x + s.z, s.y) * .9 + n) - .5) * .14;
  return min(d, abs(.5 - abs(a - round(a))) * r * .5 + .7 + loose);
}
float reel(vec3 p){
  // Two chromed halves around an axle: the bob is a yo-yo.
  p -= K[0].xyz;
  p.xz *= rot(K[1].y); p.xy *= rot(K[1].z);
  float r = length(p.xy), z = abs(p.z);
  float lens = max(length(vec3(p.xy, max(z - .28, 0.) * 2.6)) - 2.3, .28 - z);
  float d = smin(lens, max(r - .5, z - .5), .12);
  d = max(d, -(length(vec2(r - 1.45, z - .92)) - .13));
  return d * .6;
}
float map(vec3 p){
  float d = 1e3;
  near(d, stones(p), 10.);
  near(d, reel(p), 14.);
  // The court around them: two open galleries of marble under the sky.
  vec3 q = p - MID;
  float a = atan(q.x, q.z);
  float r = length(q.xz);
  float wall = 27. - r + .7 * smoothstep(.3, .0, abs(fract(a * 7.) - .5));
  float gallery = max(abs(mod(q.y - 7., 11.) - 5.5) - 3.2, abs(fract(a * 3.5) - .5) * r * 1.6 - 5.4);
  wall = max(wall, -max(gallery, r - 33.));
  near(d, max(wall * .6, p.y - 13. - 2. * step(.5, fract(a * 3.5))), 11.);
  near(d, max(abs(r - 14.6) - .3, abs(q.y + .06) - .1), 12.);
  // Look up at the end of the walk: a balloon holds the string.
  if (K[5].y > .01 && p.y > 20.) {
    vec3 h = p - vec3(MID.x, 46. + sin(now * .4) * .5, MID.z);
    float g = smin(length(h * vec3(1., .94, 1.)) - 9.5, cone(h, vec3(0., -8., 0.), vec3(0., -12.6, 0.), 4.6, 1.5), 3.);
    near(d, g * .9, 13.);
    near(d, box(h + vec3(0., 15.4, 0.), vec3(1.1, .8, 1.1)) - .1, 15.);
    near(d, rod(vec3(abs(h.x), h.y, abs(h.z)), vec3(1., -12.4, 1.), vec3(1., -14.6, 1.), .05), 15.);
  }
  crowd(d, p);
  return d;
}
vec2 surf(vec3 p, vec3 n, float m, float t){
  if (m < 9.) return skin(p, m);
  vec3 q = p - MID;
  float a = atan(q.x, q.z);
  if (m < 10.5) {
    float pane = mod(round(atan(q.x, -q.z) / 6.2832 * 12.), 12.);
    // Four old glass colours, never the whole rainbow: teal, amber, wine, sapphire.
    int glass = int(mod(pane, 4.));
    ink = glass == 0 ? vec3(.05, .42, .44) : glass == 1 ? vec3(.92, .5, .12) : glass == 2 ? vec3(.62, .1, .2) : vec3(.09, .2, .6);
    ink *= .7 + .6 * n2(vec2(p.x + p.z, p.y * .4) * 1.4);
    emit = (glass == 0 || glass == 3 ? vec3(.05, .75, .95) : vec3(.6, .14, 1.)) * (.25 + .5 * n2(vec2(p.x - p.z, p.y * .3) + now * .2));
    return vec2(1., .22);
  }
  if (m < 11.5) {
    float vein = 1. - smoothstep(0., .06, abs(n2(vec2(a * 5., p.y * .12)) - .5));
    ink = mix(vec3(.95, .9, .84), vec3(.8, .72, .72), vein * .6);
    // Green spills over every balcony.
    float ledge = mod(q.y - 7., 11.) - 8.7;
    float vine = smoothstep(.0, .5, n2(vec2(a * 13., p.y * .5)) * 3.4 - 1.1 - abs(ledge + 1.2) * .7);
    ink = mix(ink, mix(vec3(.1, .36, .16), vec3(.4, .62, .2), n2(vec2(a * 40., p.y * 2.))), vine);
    ink = mix(ink, vec3(.95, .3, .45), vine * step(.8, h2(floor(vec2(a * 240., p.y * 9.)))));
    return vec2(.05, 0.);
  }
  if (m < 12.5) { ink = vec3(.95, .74, .45); return vec2(.8, .3); }
  if (m < 13.5) { ink = mix(vec3(.98, .95, .9), vec3(.95, .3, .22), step(.5, fract(a * 1.9099))); return vec2(.1, 0.); }
  if (m > 14.5) { ink = vec3(.6, .36, .18); return vec2(.05, 0.); }
  vec3 w = p - K[0].xyz; w.xz *= rot(K[1].y); w.xy *= rot(K[1].z);
  float r = length(w.xy), turn = atan(w.y, w.x) + K[1].x;
  ink = mix(vec3(.9, .95, 1.), film(turn / 6.2832 * 2.), step(1.05, r) * step(r, 1.2) * .8);
  ink *= .8 + .4 * n2(vec2(r * 14., turn * .4));
  return vec2(1., .8);
}
vec3 haze(vec3 rd){ return dome(vec3(rd.x, max(rd.y, 0.) * .5, rd.z)); }
vec3 sky(vec3 rd){
  vec2 q = rd.xz / (max(rd.y, 0.) + .2);
  float k = n2(q * 1.1 + now * .008) * .55 + n2(q * 3.1 - now * .01) * .3 + n2(q * 8.) * .15;
  return mix(dome(rd), H[2], smoothstep(.5, .74, k) * .8 * smoothstep(0., .1, rd.y));
}
vec3 deep(vec3 p, vec3 rd, float d){
  float r = length(p.xz - MID.xz);
  float tile = step(.08, fract(r * .38)) * .16 + .84;
  float net = pow(max(1. - abs(n2(p.xz * .6 + now * .05) - n2(p.xz * .7 - now * .04 + 3.)) * 1.7, 0.), 5.);
  return H[5] * tile * (.75 + .55 * net);
}
float puddle(vec3 p, float m){ return 0.; }
`},fd=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),pd=class{#e;constructor(e){let t=Y(77);this.#e=Array.from({length:e},(e,n)=>({p:[0,0,0],v:[0,0,0],free:!1,edge:t(),seat:n}))}step({f:e,dt:t,t:n,view:r,paint:i},a,o,c){let{mouse:l}=e,u=l.charge,d=ru(r,l.x,l.y,a.z-.3);this.#e.forEach((f,p)=>{let{p:m,v:h,edge:g}=f,_=o>.03&&g<o*1.08;if(!_&&!f.free)return;let v=a.spot(f.seat);_&&!f.free&&(f.free=!0,m[0]=v[0],m[1]=v[1],m[2]=v[2],h[0]=h[1]=h[2]=0);let y=nu(r,m),b=e.flow.at(y.x,y.y);if(_){let e=n*.7+m[1]*1.3+g*2,r=.5+m[1]*.16+g*.7;h[0]+=(Math.cos(e)*r+a.x-m[0])*t*2.2+b.x/y.k*t*9,h[2]+=(Math.sin(e)*r+a.z-m[2])*t*2.2,h[1]+=(c*(.6+g)-h[1]*.4)*t+b.y/y.k*t*9,m[1]>7+g*8&&(m[1]=.1)}else h[0]+=(v[0]-m[0])*t*34,h[1]+=(v[1]-m[1])*t*34,h[2]+=(v[2]-m[2])*t*34,Math.hypot(v[0]-m[0],v[1]-m[1],v[2]-m[2])<.09&&(f.free=!1);if(u>.05&&(h[0]+=(d[0]-m[0])*t*14*u,h[1]+=(d[1]-m[1])*t*14*u),l.release>.2){let e=m[0]-d[0],t=m[1]-d[1],n=Math.hypot(e,t)+.3;h[0]+=e/n/n*6*l.release,h[1]+=t/n/n*6*l.release}let x=Math.exp(-t*(_?1.1:6.5));for(let e=0;e<3;e++)h[e]*=x,m[e]+=h[e]*t;let S=Math.min(1,Math.hypot(h[0],h[1],h[2])/3);i.put(m[0],m[1],m[2],p%5?1:2,s(g*.7+m[1]*.12+n*.05,1),.7+.3*S)})}};function md(e){let t=new gu(173,140),n=new pu(-.35,11,`hair`,2),r=new pd(2400),i=new h(0,1.6,.8),a=Y(5),o=Array.from({length:15},(e,t)=>({z:12+t*4.6+a()*2,y:7+a()*9,sag:1.5+a()*3.5,x:4.6+a(),s:new h(0,1.4+a(),.12)})),c=new mu(28,55,7),l=1,d=0;return{world:cd,title:e.wide?15:8.5,phone:{x:-1.05,at:11,from:7,yaw:-.1},air:{rise:3,wind:4,fade:.09},walk:(e,t)=>({eye:[.95*Z(0,.35,e)+.6*e,1.35+e*1.6,(t?0:.4)+e*62],yaw:-.012*Z(0,.4,e),pitch:.075*Z(.4,1,e)}),play(e){let{f:a,dt:f,t:p,p:m,view:h,torch:g,ripples:_,threads:v,mist:y,knobs:b}=e,x=t.step(a),{mouse:S}=a,C=s(x,64),w=+(C>44&&C<58);m>.8&&m<.945&&(w=1),n.near>.5&&S.speed>.5&&(w=1),w=Math.max(w,S.charge>.25?S.charge:0),l=fd(l,w,f,w>l?1.1:.8),e.wide||(l=Math.min(l,.4)),n.gone=l;let E=m>.945;n.update(a,h,x,{move:_u([`idle`,`wave`,`summon`,`tilt`],x,m),turn:E?Math.PI*.85:.25,leap:.4}),r.step(e,n,l,m>.78?2.6:.7);let D=i.to(ml(m,[.4,0],[.62,.35],[.8,1],[.93,1],[.985,0])+S.charge*.3,f),O=ml(m,[0,.15],[.42,1],[1,1]),k=c.step(f),A=1+.5*Math.sin(Math.PI*k.at)**3;k.at>0&&Math.random()<f*5&&_.add((Math.random()-.5)*6,30+Math.random()*8,1.4);let j=A*ml(m,[0,.55],[.5,.8],[.85,1.1],[.95,.8],[1,.4]);if(b.set([O,D,ml(m,[.5,0],[.88,1],[1,0]),j]),b[4]=ml(m,[.4,-14],[.75,0],[1,2]),S.release>.3)for(let e=0;e<5;e++)_.add((e-2)*3,14+e*5,.9*S.release);g.floor&&S.speed>.12&&Math.random()<f*14&&_.add(g.floor[0],g.floor[2],.12+S.speed*.5),(d+=f*(.5+a.mid*2+D*3))>1&&(d=0,_.add((Math.random()-.5)*9,6+Math.random()*20,.25));for(let e of o){let t=nu(h,[0,e.y-e.sag,e.z]),n=a.flow.at(t.x,t.y),r=e.s.to(Math.sin(p*.35+e.z)*.12+T(n.x/90,-2,2),f),i=[-e.x,e.y,e.z];for(let t=1;t<=14;t++){let n=t/14,a=4*n*(1-n),o=[u(-e.x,e.x,n)+r*a,e.y-e.sag*a+D*3,e.z+r*a*.4];v.line(i,o,.62,0),i=o}}return Math.random()<f*3&&y.pour(Math.random()*e.w,h.hz+14+Math.random()*30,.13,60),{people:[n],level:.8,sea:-.06,tones:hl(m,[0,[`#10185c`,`#2458b8`,`#58d0f0`,`#3c68d0`,`#5c38b8`,`#0c4c98`]],[.6,[`#141a70`,`#3a50c8`,`#70c8f4`,`#4a60d8`,`#7038c4`,`#0c50a4`]],[1,[`#241878`,`#6048d0`,`#a8a0ff`,`#5c58d8`,`#7c3cc8`,`#283c9c`]]),sparks:[`#ffffff`,`#c86aff`],beams:{at:[h.eye[0]-.27,9,h.eye[2]+90],power:.5*j,color:`#8ceaff`},smoke:`#5a78d8`,blur:5,lamps:[{at:[-14,26,-4],reach:60,power:.75,color:`#7fe4ff`,shadow:!0},{at:[0,8,92],reach:34,power:.9*j,color:`#d8f8ff`},{at:[n.x,1.2,n.z+.2],reach:1.6,power:l*.8,color:`#9fe8ff`},g.lamp(a,.6,`#e0a0ff`,1.7)]}},poke(e,t,n){let r=n.torch.floor;r?n.ripples.add(r[0],r[2],1.3):i.kick(.5)}}}var hd=[-.62,.05,11.05],gd=[[-5,-4.8,27],[6.5,-3.2,35],[-1.2,-10.8,44],[14,-7.8,52],[-15,-2.3,58],[4,-19.8,66]],_d=[-.7,0,23],ef=[`#0a1030`,`#5cf0ff`,`#c86aff`,`#5a3cff`],tf={"5202-type-beat":md,golfista:function(){let e=new gu(185,138),t=new pu(-.2,11.15,`cap`,0),n=[],r=new Float32Array(6),i=[],a={x:0,y:0,z:0,vx:0,vy:0,vz:0,ready:!1},o=new h(-22,.9,1),s=new mu(26,50,3),c=Array.from({length:170},(e,t)=>({p:[Math.sin(t*7.3)*20,-5-t*5.7%44,16+t*3.1%34],s:t*.61})),l=-1,u=0,d=0,f=(e,t,r,i)=>{n.length>9&&n.shift(),n.push({p:[...e],v:[(t[0]-e[0])/i,(t[1]-e[1])/i+9.8*i/2,(t[2]-e[2])/i],aim:r,age:0,land:i,trail:[[[...e],0]]})},p=(e,t,n)=>{for(let r=0;r<t&&i.length<500;r++){let t=Math.random()*6.28,r=n*(.2+Math.random());i.push({p:[...e],v:[Math.cos(t)*r,n*(.4+Math.random()),Math.sin(t)*r],life:.8+Math.random()})}};return{world:ld,title:14,phone:{x:-.65,at:11.15,from:7,yaw:-.13},air:{rise:7,wind:-5,fade:.12},walk:(e,t)=>({eye:[.5*e+.9*Z(0,.5,e),1.75+e*1.2,(t?0:-.2)+e*12.4],yaw:.02*e,pitch:-.035-.5*Z(.45,1,e)}),play(m){let{f:h,dt:g,p:_,t:v,view:y,knobs:b,paint:x,strokes:S,torch:C,mist:w}=m,T=e.step(h),{mouse:E}=h;t.update(h,y,T,{move:`swing`,turn:-1.15,attention:.35,leap:.6});let O=t.joint(`handL`),k=t.joint(`handR`),A=[(O[0]+k[0])/2,(O[1]+k[1])/2,(O[2]+k[2])/2],j=t.joint(`chest`),M=A[0]-j[0],N=A[1]-j[1],P=A[2]-j[2],F=Math.hypot(M,N,P)||1;a.ready||(a.ready=!0,a.x=A[0]+M/F*1,a.y=A[1]+N/F*1,a.z=A[2]+P/F*1),a.vx+=(A[0]+M/F*1-a.x)*g*220,a.vy+=(A[1]+N/F*1-a.y)*g*220,a.vz+=(A[2]+P/F*1-a.z)*g*220;let I=Math.exp(-g*15);a.vx*=I,a.vy*=I,a.vz*=I,a.x+=a.vx*g,a.y+=a.vy*g,a.z+=a.vz*g;let L=a.x-A[0],R=a.y-A[1],z=a.z-A[2],B=1/(Math.hypot(L,R,z)||1),V=[A[0]+L*B,Math.max(.03,A[1]+R*B),A[2]+z*B];S.line(A,V,-1,.95,1),x.put(...V,3,.02,.95);let H=Math.floor((T-8.7)/16);if(l<0||Math.abs(H-l)>1)l=H;else if(H>l&&h.playing){l=H;let e=d++%6;f(hd,gd[e],e,2.4+gd[e][2]*.018),p(hd,14,1.5),h.flow.push(nu(y,hd).x,nu(y,hd).y,120,-160,40)}if(E.release>.35)for(let e=0;e<1+E.release*5;e++){let t=(d+e)%6,n=gd[t];f(hd,[n[0]+(Math.random()-.5)*3,n[1],n[2]],t,2+Math.random()*1.6)}s.step(g).now&&f([3,-26,34],hd,-1,3);for(let{p:e,s:t}of c)e[1]-=g*(.5+t%1*.7),e[1]<-50&&(e[1]=-5),x.put(e[0]+Math.sin(v*.3+t)*.4,e[1],e[2],t%3<1?2:1,-1,1);for(let e=n.length-1;e>=0;e--){let t=n[e];if(t.age+=g,t.age<t.land){let e=nu(y,t.p),n=h.flow.at(e.x,e.y);t.v[1]-=9.8*g;for(let e=0;e<3;e++)t.p[e]+=t.v[e]*g;t.p[0]+=n.x/e.k*g*.8,t.p[1]+=n.y/e.k*g*.8,t.trail.push([[...t.p],t.age]),x.put(...t.p,3,-1,1)}else t.age-g<t.land&&t.aim>=0&&(r[t.aim]=1,p(t.p,34,4));for(;t.trail.length&&t.age-t.trail[0][1]>1.1;)t.trail.shift();t.age>t.land&&!t.trail.length&&n.splice(e,1),t.trail.forEach(([e],n)=>{n&&S.line(t.trail[n-1][0],e,.03,1)})}for(let e=i.length-1;e>=0;e--){let t=i[e];t.life-=g,t.v[1]-=9.8*g*.8;for(let e=0;e<3;e++)t.p[e]+=t.v[e]*g;t.life<=0?i.splice(e,1):x.put(...t.p,1,e%3?.28:-1,.85)}n.every(e=>e.age>e.land)&&x.put(...hd,2,-1,1);for(let e=0;e<6;e++)r[e]=Math.max(_>.75?.5:0,r[e]*Math.exp(-g*.11));let U=o.to(ml(_,[0,m.wide?-19:-13],[.3,m.wide?-11:-8],[.6,2],[.86,11],[1,13])+E.charge*3,g),W=Z(-26,6,U);u+=g*(.035+(E.here?E.vx/9e3:0)),b.set([U,u,W,ml(_,[.8,0],[.93,1],[1,1])]),b.set(r,4),b[16]=ml(_,[.42,0],[.9,.9],[1,.2]);let{threads:G}=m;for(let[e,t]of[[40,30],[74,34]])for(let n=0;n<7;n++){let r=null;for(let i=0;i<=12;i++){let a=i/12,o=2+(a-.5)*45,s=t-n*4-Math.sin(a*Math.PI)*(2.6+n*.2),c=nu(y,[o,s,e]),l=h.flow.at(c.x,c.y),u=[o,s,e+Math.sin(v*.5+o*.3+n)*.7+l.x*.02];u[1]+=l.y*.02,r&&G.line(r,u,.92,0),r=u}}return gd.forEach((e,t)=>{let n=e[1]+Math.sin(v*.23+t*2)*.25;for(let t of[-1,1])G.line([e[0]+t*2,n,e[2]],[e[0]+t*1.2,n+46,e[2]+2],.8,0)}),Math.random()<g*4&&w.pour(Math.random()*m.w,y.hz+60+Math.random()*50,.16,70),{people:[t],level:m.wide?1.15:.55,tones:hl(_,[0,[`#141260`,`#3c30a8`,`#8058e0`,`#4c50cc`,`#5c34a8`,`#281c7c`]],[.55,[`#181468`,`#5034b8`,`#a464f0`,`#5850d4`,`#6838b4`,`#34208c`]],[1,[`#2c1878`,`#7c40cc`,`#d48cff`,`#6c58dc`,`#803cc0`,`#4c2894`]]),sparks:[`#ffffff`,`#c86aff`],smoke:`#8a68e0`,blur:4,lamps:[{at:[-24,30,-8],reach:90,power:1.1,color:D(`#a8ecff`,`#d0a0ff`,Z(.7,1,_)),shadow:!0},{at:[4,Math.max(3,U+4),70],reach:45,power:.4*W,color:`#c890ff`},C.lamp(h,.6,`#c8f4ff`,1.7)]}},poke(e,t,n){let r=ru(n.view,e,t,46);f(hd,r,-1,1.7)}}},"eclipse-solar":function(e){let t=new gu(173,144),n=new pu(-1.5,11.1,`hair`,2,1.8,.05),r=new h(-2.1,1.7,1),i=new h(0,2.2,.5),a=Array.from({length:46},(e,t)=>({p:[Math.sin(t)*14,7+t%9,34+t%13],v:[2,0,0],s:t*1.7})),o=e.wide,c=new mu(24,50,8),l=o?{x:-.035,y:.024,r:.06}:{x:.24,y:.1,r:.09},d=0;return{world:ud,title:16,phone:{x:-3.6,at:11.1,from:10,yaw:0,tall:3.65},air:{rise:1,wind:6,fade:.1},walk:(e,t)=>({eye:[-.1+1.6*Z(0,.4,e)+4.5*Z(.3,1,e),1.35+e*.9,(t?0:-.4)+e*40],yaw:.16*Z(.55,1,e),pitch:.06*Z(.6,1,e)}),play(e){let{f,dt:p,t:m,p:h,view:g,knobs:_,torch:v,ripples:y,points:b,mist:x}=e,S=t.step(f),{mouse:C}=f,w=ml(h,[.02,o?-2.1:-1.3],[.3,-.95],[.57,0],[.71,0],[.8,.13],[1,1.05]),E=g.cx+l.x*g.f,O=g.hz-l.y*g.f,k=C.here?T(1-Math.hypot(C.x-E,C.y-O)/110):0,A=i.to(k*T(C.vx/900,-.35,.35),p),j=r.to(u(w,0,Math.min(1,C.charge*1.3)),p)+A,M=T(1-Math.abs(j)/2),N=Z(.075,.015,Math.abs(j));d=fd(d,N,p,2.2);let P=j>.02?Z(.02,.06,j)*Z(.24,.1,j):Z(-.13,-.07,j)*Z(-.02,-.05,j)*.7;_.set([l.x,l.y,l.r,Math.max(M**8,N)]),_.set([l.x+.72*j*l.r,l.y-.69*j*l.r,d,P],4);let F=Z(.42,.62,h)*(1-Z(.9,.99,h))+d*.5;_[8]=T(F),_[9]=ml(h,[.3,-14],[.6,0],[1,0]),n.update(f,g,S,{move:d>.5?`summon`:_u([`idle`,`turnaway`,`wave`],S,h),turn:Math.PI-.35,attention:.6,leap:.7});let I=nu(g,[n.x,.4,n.z]);d>.05&&f.flow.push(I.x,I.y,Math.sin(m*.9)*40*p,-420*p*d,46);let L=n.joint(`footR`);Math.random()<p*.8&&y.add(L[0]+1.4,L[2]-.8,.2),v.floor&&C.speed>.1&&Math.random()<p*14&&y.add(v.floor[0],v.floor[2],.15+C.speed*.5);let R=c.step(p).at;R>0&&Math.random()<p*9&&y.add(u(-11,12,R),17+Math.sin(R*7)*3,1.1*Math.sin(Math.PI*R));let z=ru(g,E,O,44);for(let t of a){let n=m*.35+t.s,r=5+t.s%7+9*(1-d),i=[z[0]+Math.cos(n)*r,Math.max(2.4,z[1]+3+Math.sin(n)*r*.5+(1-d)*3),42+Math.sin(n*.7)*8],a=nu(g,t.p),o=f.flow.at(a.x,a.y);for(let e=0;e<3;e++)t.v[e]=(t.v[e]+(i[e]-t.p[e])*p*.7)*Math.exp(-p*.35);t.v[0]+=o.x*p*.16,t.v[1]+=o.y*p*.16;for(let e=0;e<3;e++)t.p[e]+=t.v[e]*p;let s=Math.sin(m*(5+t.s%3)+t.s)*.34,[c,l,u]=t.p;e.threads.line([c-.55,l+s,u],[c,l,u],.3,0),e.threads.line([c,l,u],[c+.55,l+s,u],.3,0)}if(Math.random()<p*3&&x.pour(Math.random()*e.w,g.hz+6+Math.random()*12,.12,50),d>.3)for(let e=0;e<40;e++){let t=s(e*.37+m*(.25+e%5*.09),5);b.put(n.x+Math.sin(e*9.1+m*.3)*(.7+t*.35),t,n.z+Math.cos(e*5.3)*1.4,1,.3*d*(1-t/5),0)}let B=(1-Math.max(M**8,N))**1.2,V=[g.eye[0]+l.x*130,1.35+l.y*130+2,g.eye[2]+130],H=hl(h,[0,[`#102070`,`#2c60c0`,`#6cc8f4`,`#4068d4`,`#5838b0`,`#0c509c`]],[.5,[`#101c6c`,`#2c50bc`,`#80a8f8`,`#405cd0`,`#5c38b4`,`#0c4898`]],[.8,[`#14206c`,`#3458c4`,`#8cb8f8`,`#4864d4`,`#6440b8`,`#104c9c`]],[1,[`#182c80`,`#3c70d0`,`#90dcff`,`#4c74dc`,`#6848bc`,`#105ca8`]]),U=[`#0e1258`,`#3428a0`,`#b45cf8`,`#4844c0`,`#6c34b4`,`#141c74`];return{people:[n],level:.74,sea:0,tones:H.map((e,t)=>D(e,U[t],d)),sparks:[`#d0f8ff`,`#c86aff`],beams:{at:V,power:.35+d*.3,color:`#a0e8ff`},smoke:D(`#4a70d0`,`#8a5ae0`,d),blur:4,lamps:[{at:V,reach:95,power:.9*B,color:`#90e4ff`},{at:[-16,24,-6],reach:60,power:.75*(1-d*.55),color:`#b078ff`,shadow:!0},{at:[V[0],V[1]+6,V[2]],reach:95,power:.8*d+P*.8,color:`#c880ff`},{at:[-3.7,4,15],reach:3.2,power:T(F*7)*1.1,color:`#6cf0ff`},{at:[2.9,4,15],reach:3.2,power:T(F*7-.6),color:`#6cf0ff`},v.lamp(f,.6,`#e0b0ff`,1.6)]}},poke(e,t,n){let r=n.torch.floor;r&&n.ripples.add(r[0],r[2],1.4),i.kick(e>n.view.cx?2:-2)}}},"yo-yo":function(){let e=new gu(196,132),t=new pu(1.05,11,`hair`,4),n=Array.from({length:12},()=>({angle:0,speed:0,down:!1})),r=[0,7,1,9,3,11,5,8,2,10,4,6],i={x:9,z:0,vx:0,vz:4},a=new mu(26,50,3),o=0,c=0,l=2,d=0,f=[];return{world:dd,title:11,phone:{x:.75,at:11,from:7,yaw:-.15},air:{rise:2,wind:3,fade:.11},walk:(e,t)=>({eye:[.2+1.4*e,1.35+e*.5,(t?0:-.4)+e*10.5],yaw:0,pitch:.95*Z(.35,1,e)}),play(p){let{f:m,dt:h,t:g,p:_,view:v,knobs:y,torch:b,ripples:x,paint:S,strokes:C,mist:w}=p,E=e.step(m),{mouse:D}=m,O=Math.floor(T((_-.05)/.83)*12.01),k=r[Math.min(11,O)];o=fd(o,ml(_,[.93,0],[.995,1]),h,1.5);let A=k/12*Math.PI*2,j=Math.sin(A),M=-Math.cos(A),N=i.x*M-i.z*j,P=i.vx*M-i.vz*j,F=_<.9?.9:.2;i.vx+=(-.5882352941176471*i.x-M*(N*.35+P*.9)*F)*h,i.vz+=(-.5882352941176471*i.z+j*(N*.35+P*.9)*F)*h;let I=(i.vx**2+i.vz**2)/2+20/34*(i.x**2+i.z**2)/2,L=20/34*(_>.9?1:ml(_,[0,5],[.12,8.6],[1,8.6]))**2/2,R=1+T((L-I)/14,-1,1)*h*.7;i.vx*=R,i.vz*=R;let z=2.75+34*(1-Math.cos(Math.hypot(i.x,i.z)/34))+o*26,B=p.wide?1:m.camera.dolly,V=1.6+2.2*nd(p.w,p.h),H=[_d[0]+V*(1-B),30.4,_d[2]-.3-5*(1-B)],U=[H[0]+i.x*u(.25,1,B),z,H[2]+.3+i.z*u(.4,1,B)],W=nu(v,U);if(D.held&&Math.hypot(D.x-W.x,D.y-W.y)<60+D.charge*170){let e=ru(v,D.x,D.y,U[2]);i.vx+=(e[0]-U[0])*h*5,i.vx*=Math.exp(-h*1.5),i.vz+=(e[1]-U[1])*h*1.5}D.release>.2&&(i.vx+=(U[0]>t.x?1:-1)*D.release*5);let G=m.flow.at(W.x,W.y);i.vx+=G.x/W.k*h*.35;let K=Math.hypot(i.vx,i.vz),q=Math.hypot(i.x,i.z);q>11&&(i.x*=11/q,i.z*=11/q),i.x+=i.vx*h,i.z+=i.vz*h,l=fd(l,5+m.level*12+D.charge*14,h,.7),c+=h*l,n.forEach((e,t)=>{let n=r.indexOf(t),a=n<O,o=t/12*Math.PI*2,s=Math.hypot(i.x-Math.sin(o)*8.6,i.z+Math.cos(o)*8.6),c=n<O-1;if(a&&!e.down&&(s<3.2||c)&&(e.down=!0,e.speed=.25,d=1),!a&&e.down&&(e.down=!1),e.down){let t=e.angle;if(e.speed+=(.18+Math.sin(e.angle*1.5)*1.5)*h,e.angle+=e.speed*h,e.angle>1){if(e.angle=1,t<.985){for(let e=2;e<8;e+=2){let t=9+e;x.add(_d[0]+Math.sin(o)*t,_d[2]-Math.cos(o)*t,1.2)}let e=nu(v,[_d[0]+Math.sin(o)*12,.4,_d[2]-Math.cos(o)*12]);w.pour(e.x,e.y,.8,1.6*e.k),m.flow.blast(e.x,e.y,160,60);for(let e=0;e<60;e++){let e=9+Math.random()*7;f.push({p:[_d[0]+Math.sin(o)*e,.1,_d[2]-Math.cos(o)*e],v:[(Math.random()-.5)*3,2+Math.random()*5,(Math.random()-.5)*3],life:1.6})}}e.speed*=-.16}}else e.speed=0,e.angle=fd(e.angle,0,h,1.4);y[8+t]=e.angle}),d=Math.max(0,d-h*.8);let J=a.step(h);J.now&&(d=1),J.at>0&&f.length<300&&f.push({p:[_d[0]+(Math.random()-.5)*7,9+Math.random()*4,_d[2]+(Math.random()-.5)*7],v:[0,-2,0],life:2.4});for(let e=f.length-1;e>=0;e--){let t=f[e];t.life-=h,t.v[1]-=9.8*h;for(let e=0;e<3;e++)t.p[e]+=t.v[e]*h;t.life<=0||t.p[1]<0?f.splice(e,1):S.put(...t.p,1+e%2,s(e*.13,1),.95)}y.set([...U,0],0),y.set([c,.55+Math.sin(g*.21)*.35,-i.x/34,.4+d],4),y[20]=ml(_,[0,.55],[.5,.8],[.9,1.1],[1,.5]),y[21]=1;let ee=U;for(let e=1;e<=40;e++){let t=e/40,n=Math.sin(t*Math.PI)*(.03+d*.22+D.charge*.1)*Math.sin(g*31+t*9),r=nu(v,ee),i=m.flow.at(r.x,r.y).x/Math.max(20,r.k),a=[u(U[0],H[0],t)+n+Math.sin(t*Math.PI)*i*.25,u(U[1],H[1],t),u(U[2],H[2],t)];C.line(ee,a,.01,.95),C.line([ee[0]+.05,ee[1],ee[2]],[a[0]+.05,a[1],a[2]],.01,.8),ee=a}o<.2&&Math.random()<h*(3+K*1.4)&&x.add(U[0],U[2],.25+K*.06),b.floor&&D.speed>.1&&Math.random()<h*12&&x.add(b.floor[0],b.floor[2],.15+D.speed*.5),m.flow.push(W.x,W.y,i.vx*W.k*h*1.2,0,Math.min(90,2.4*W.k)),Math.random()<h*2.5&&w.pour(Math.random()*p.w,v.hz+10+Math.random()*30,.12,60);let Y=T(1-Math.hypot(U[0]-t.x,U[2]-t.z)/6);return t.update(m,v,E,{move:Y>.25?`crouch`:_u([`idle`,`sway`,`tilt`,`rock`],E,_),turn:Y>.25?.9:2.5+Math.sin(g*.3)*.4,goal:[1.05+Y*.5,11-Y*.5],leap:.8}),{people:[t],level:p.wide?.66:.45,sea:.02,tones:hl(_,[0,[`#181458`,`#3c2ca0`,`#8c58e8`,`#4860d0`,`#3870c0`,`#10a0cc`]],[.6,[`#141864`,`#3438b0`,`#7c60ec`,`#4468d8`,`#3878c8`,`#10acd8`]],[1,[`#241870`,`#5c40c8`,`#b880ff`,`#5c60dc`,`#5868cc`,`#2094cc`]]),sparks:[`#ffffff`,`#c86aff`],smoke:`#4a80d8`,blur:4,lamps:[{at:[-20,40,4],reach:80,power:1.05*y[20]**.3,color:`#9ce8ff`,shadow:!0},{at:[U[0],U[1]-.4,U[2]-2.6],reach:p.wide?3:7,power:(p.wide?.1:1.1)+d*.8,color:`#e090ff`},b.lamp(m,.6,`#d0f4ff`,1.7)]}},poke(e,t,n){let r=n.torch.floor;r&&n.ripples.add(r[0],r[2],1.3);let a=nu(n.view,[_d[0]+i.x,3,_d[2]+i.z]);i.vx+=T((a.x-e)/60,-1,1)*1.6}}}},nf=(e,t)=>sd(e,(tf[t]??md)(e),function(e,t){let n=td(e),r=Y(t),i=Array.from({length:e.wide?5:0},(e,t)=>{let i=n.x+n.w*(.05+.2*t+r()*.12);return{rope:new v(1,6+Math.floor(r()*7),4,{x:i,y:n.y+n.h+6}),x:i}}),a=Array.from({length:90},()=>({s:r(),kind:r(),pace:.2+r()*.7,phase:r()*9}));return(t,n,r,{dark:s,key:c})=>{let l=D(s,c,.45),u=D(s,c,.95),{x:d,y:f,w:p,h:m}=r,h=e.wide?6:4,g=e.wide?6:2;o(t,d-h,f-h,p+h*2,h,l),o(t,d-h,f+m,p+h*2,g,l),o(t,d-h,f,h,m,l),o(t,d+p,f,h,m,l);let _=2*(p+m);for(let{s:e,kind:r,pace:i,phase:u}of a){let a=e*_,[h,v]=a<p?[d+a,f-4]:a<p*2?[d+a-p,f+m+g-2-(g>2?2:0)]:a<p*2+m?[d-4,f+a-p*2]:[d+p+2,f+a-p*2-m],y=r>.72?T(Math.sin(n.t*i+u)*.5+.3):0;o(t,h,v,2,2,D(l,r>.72?c:s,r>.72?y*.8:.6))}o(t,d-h,f-h,p+h*2,1,u),o(t,d-h,f-h,1,m+h+g,D(s,c,.8)),o(t,d-1,f-1,p+2,1,s),o(t,d-1,f+m,p+2,1,s),o(t,d-1,f,1,m,s),o(t,d+p,f,1,m,s);for(let e of[.12,.86])J(t,d+p*e,0,d+p*e,f-h,D(s,c,.16),2),o(t,d+p*e,0,1,f-h,u);for(let{rope:e,x:r}of i){e.pin(0,0,r,f+m+h),e.step(n.dt,n.flow,{gravity:260,drag:.985,wind:13});for(let n=1;n<e.rows;n++){let r=e.at(0,n-1),i=e.at(0,n),a=Math.max(r.y,f+m+h),o=Math.max(i.y,f+m+h);J(t,r.x,a,i.x,o,D(s,c,.08),2),J(t,r.x,a,i.x,o,D(s,c,.24))}}}}(e,t.length*7),ef,[cd,ld,ud,dd]),rf=`
#define SHORE 19.
#define FLAT 19.
#define CEIL 21.
float brickline(vec2 p){
  p *= vec2(2.1, 6.4); float row = floor(p.y);
  vec2 f = fract(p + vec2(mod(row, 2.) * .5, 0.));
  // The mortar lies back from the bricks, and the light goes in there last.
  pit = .75 * max(smoothstep(.12, .02, min(f.x, 1. - f.x)), smoothstep(.3, .06, min(f.y, 1. - f.y)));
  return step(.05, f.x) * step(.13, f.y) * (.72 + .5 * h2(floor(p + vec2(mod(row, 2.) * .5, 0.))));
}
float city(vec3 p, out vec4 cell){
  // Blocks far below the parapet, taller towards the middle distance.
  vec2 g = vec2(15., 17.), c = floor(p.xz / g);
  c.y = clamp(c.y, 2., 9.);
  float a = h2(c), b = h2(c.yx + 5.);
  vec2 mid = (c + .5) * g + (vec2(a, b) - .5) * 4.;
  float gap = smoothstep(0., 34., abs(mid.x - 1. - mid.y * .06));
  float top = -13. + a * a * 19. + c.y * 1.2 - (1. - gap) * 7.;
  vec3 q = vec3(p.x - mid.x, p.y - top + 40., p.z - mid.y);
  float d = box(q, vec3(3.6 + b * 1.6, 40., 4.2 + a * 1.4));
  d = min(d, box(q - vec3(b * 3. - 1.5, 41., 0.), vec3(1.2, 1.6 + a, 1.3)));
  cell = vec4(c, a, top);
  vec2 edge = min(abs(p.xz - c * g), abs(p.xz - (c + 1.) * g));
  return min(d, min(edge.x, edge.y) + 1.4 + loose);
}
float decks(vec3 p){
  p -= vec3(3.5, 0., 11.9);
  float d = box(p - vec3(0., .86, 0.), vec3(1.02, .035, .36));
  d = min(d, box(vec3(abs(p.x) - .88, p.y - .42, abs(p.z) - .27), vec3(.03, .42, .03)));
  d = min(d, box(vec3(abs(p.x) - .58, p.y - .94, p.z), vec3(.27, .045, .22)));
  d = min(d, drum(vec3(abs(p.x) - .6, p.y - 1.0, p.z), .19, .014));
  d = min(d, box(p - vec3(0., .97, 0.), vec3(.2, .075, .24)));
  return d;
}
float stack(vec3 p){
  float d = box(p - vec3(0., .52, 0.), vec3(.42, .5, .4)) - .015;
  d = min(d, box(p - vec3(.03, 1.5, .02), vec3(.4, .44, .38)) - .015);
  float a = length(p.xy - vec2(0., .5)) , b = length(p.xy - vec2(.03, 1.48));
  float cup = min(a - .3, b - .25);
  if (p.z < 0.) d = max(d, -max(cup, abs(p.z + .42) - .07 + .22 * min(a, b)));
  return d;
}
float tank(vec3 p){
  p -= vec3(-5.4, 0., 16.6);
  p.xy *= rot(-K[0].x); p.y += K[0].y;
  float d = drum(p - vec3(0., 5.3, 0.), 1.75, 1.7);
  float a = atan(p.x, p.z);
  if (d < .2) d += .03 * step(.9, fract(p.y * 1.3)) - .02 * smoothstep(.1, .0, abs(fract(a * 4.8) - .5));
  d = min(d, cone(p, vec3(0., 7., 0.), vec3(0., 7.75, 0.), 1.7, .12) * .6);
  vec3 q = vec3(abs(p.x) - 1.2, p.y, abs(p.z) - 1.2);
  d = min(d, rod(q, vec3(0.), vec3(-.1, 3.7, -.1), .075));
  d = min(d, min(rod(q, vec3(0., .4, 0.), vec3(-2.3, 3., 0.), .03), rod(q, vec3(0., 3., 0.), vec3(-2.4, .4, -.1), .03)));
  return min(d, box(p - vec3(0., 3.5, 0.), vec3(1.5, .1, 1.5)));
}
float cooler(vec3 p){
  p -= vec3(7.4, .62, 13.6);
  float d = box(p, vec3(.75, .6, .5)) - .02;
  return max(d, -max(length(p.xy) - .46, abs(p.z + .5) - .1));
}
float map(vec3 p){
  float d = 1e3;
  // The roof ends; beyond it there is only the city.
  if (!bare) { id = 10.; d = max(p.y + (p.y < .3 ? (n2(p.xz * .5) - .5) * .05 : 0.), max(p.z - 19., abs(p.x) - 17.)); }
  near(d, min(box(p - vec3(0., .42, 19.), vec3(17., .56, .17)), box(p - vec3(0., 1., 19.), vec3(17., .06, .25))), 11.);
#if SONG == 0
  near(d, decks(p), 12.);
  near(d, stack(p - vec3(5.4, 0., 12.4)), 13.);
#endif
#if SONG == 1
  // The sound system: two walls of boxes with the city between them.
  vec3 w = vec3(abs(abs(p.x - .4) - 5.) - .47, p.y - step(1.97, p.y) * 1.97, p.z - 16.4);
  near(d, stack(w), 13.);
#endif
#if SONG == 2
  float round = length(p.xz - vec2(-5.4, 16.6)) - 4.2;
  if (round > .5) d = min(d, round + loose); else near(d, tank(p), 15.);
#endif
#if SONG == 3
  // One speaker lies where the party left it.
  vec3 w = p - vec3(3.1, .41, 15.6);
  near(d, stack(vec3(w.z, w.x + 1., -w.y)), 13.);
#endif
#if SONG == 0 || SONG == 3
  near(d, cooler(p), 14.);
#endif
#if SONG != 0
  // The stair house, its door ajar.
  vec3 h = p - vec3(-11., 1.7, 15.5);
  near(d, max(box(h, vec3(2.4, 1.7, 2.)), -box(h - vec3(.6, -.5, -2.), vec3(.5, 1.1, .3))), 16.);
#if SONG == 2
  near(d, max(length(p.xz - vec2(3.6, 18.2)) - .05, p.y - 11.), 17.);
#endif
#else
  // The lift house: a cliff of brick with the whole roof's shadows on it.
  vec3 h = p - vec3(-1.4, 5.5, 18.);
  float wall = box(h, vec3(7.6, 5.7, 2.5));
  wall = min(wall, box(h - vec3(0., 5.8, 0.), vec3(7.8, .16, 2.7)));
  wall = min(wall, rod(p, vec3(4.6, 0., 15.3), vec3(4.6, 11., 15.3), .09));
  near(d, wall, 18.);
  near(d, box(p - vec3(-5.2, .75, 14.7), vec3(.8, .75, .6)), 14.5);
#endif
#if SONG == 2
  // Masts and cloth fill one slab of the roof; everywhere else they cost one subtraction.
  float slab = max(abs(p.z - 16.6) - 1.5, p.y - 7.6);
  if (slab > .4) d = min(d, slab + loose);
  else for (int i = 0; i < 5; i++) {
    float x = -9.5 + float(i) * 4.1 + (i > 1 ? 1.5 : 0.) + (i > 2 ? K[2].x : -K[2].x), z = 17.4 - mod(float(i), 2.) * 1.6;
    vec3 q = p - vec3(x, 0., z);
    if (abs(q.x) > 3.4) { d = min(d, abs(q.x) - 3. + loose); continue; }
    near(d, max(length(q.xz) - .045, q.y - 7.4), 17.);
    // Cloth on a pole: pinned at the mast, freer and later the further out it goes.
    float s = clamp(q.x / 2.3, 0., 1.), w = K[0].z;
    float t = now * (3.4 + w * 2.6) + float(i) * 1.9;
    float drop = (1. - clamp(abs(w), 0., 1.)) * s * 1.6;
    vec3 c = q - vec3(1.15, 5.6 - drop + sin(t * .7 - s * 4.) * .2 * s, 0.);
    c.z += (sin(t - s * 6. + q.y * .8) * .34 + sin(t * 1.7 - s * 11. - q.y) * .13) * s;
    float torn = n2(vec2(s * 3. + float(i), q.y * 1.2)) * .5 * s;
    near(d, box(c, vec3(1.15 - torn, 1.55 - torn * .7, .012)) * .55, 19.);
  }
#endif
  if (p.z > 19.5 && p.y < 26.) { vec4 cell; near(d, city(p, cell), 20.); }
  else if (p.z <= 19.5) d = min(d, max(19.8 - p.z, .4) + 6.);
  crowd(d, p);
  return d;
}
const vec3 PAINT[6] = vec3[6](vec3(.93, .42, .3), vec3(.95, .78, .5), vec3(.32, .62, .64), vec3(.94, .88, .78), vec3(.86, .5, .56), vec3(.46, .5, .78));
vec2 surf(vec3 p, vec3 n, float m, float t){
  float wet = K[1].z;
  if (m < 9.) return skin(p, m);
  if (m < 10.5) {
    // Somebody painted a court up here: clay red, a teal circle, white lines.
    float worn = n2(p.xz * .9) * .5 + n2(p.xz * 7.) * .5;
    float r = length(p.xz - vec2(.2, 12.6));
    ink = mix(vec3(.78, .4, .28), vec3(.16, .52, .54), step(r, 3.6));
    ink = mix(ink, vec3(.95), step(abs(r - 3.6), .06) + step(abs(p.z - 12.6), .05) * step(abs(p.x), 9.));
    ink *= .74 + .4 * worn;
    return vec2(.08 + wet * .4, 0.);
  }
  if (m < 11.5) { ink = vec3(.95, .84, .7) * (.8 + .3 * n2(p.xy * 1.5)); return vec2(.06, 0.); }
  if (m < 12.5) {
    vec3 q = p - vec3(3.5, 0., 11.9);
    float r = length(vec2(abs(q.x) - .6, q.z));
    ink = q.y < .84 ? vec3(.62, .36, .2) : vec3(.9);
    if (q.y > .99 && r < .2) {
      float a = atan(q.z, q.x - sign(q.x) * .6) + K[2].x * sign(q.x);
      ink = r < .06 ? vec3(.95, .35, .25) : film(a / 6.2832 * 2.) * .35 + .08;
      return vec2(.9, .2);
    }
    emit = film(floor(q.x * 13.) * .11) * step(.93, n.y) * step(abs(q.x), .19) * step(.6, h2(floor(q.xz * 26.))) * .7;
    return vec2(.4, 0.);
  }
  if (m < 13.5) {
    ink = mix(vec3(.95, .5, .2), vec3(.25, .16, .2), step(n.z, -.8) * step(.5, fract(p.x * 30.)) * .55);
    return vec2(.2, 0.);
  }
  if (m < 14.7) { ink = vec3(.86, .88, .86) * (.8 + .3 * n2(p.xy * 3.)); return vec2(.2, .1); }
  if (m < 15.5) {
    ink = mix(vec3(.2, .62, .62), vec3(.96, .9, .8), step(abs(p.y - 5.3), .5));
    ink *= .82 + .26 * n2(vec2(atan(p.x + 5.4, p.z - 16.6) * 9., p.y * .4));
    return vec2(.25, 0.);
  }
  if (m < 16.5) {
    float open = step(abs(p.x + 10.4), .5) * step(abs(p.y - 1.2), 1.1) * step(p.z, 13.9);
    ink = vec3(.93, .56, .58) * (.86 + .2 * n2(p.xy * 2.));
    emit = open * K[3].w * vec3(1., .72, .4);
    return vec2(.03, 0.);
  }
  if (m < 17.5) { ink = vec3(.92); return vec2(.4, .2); }
  if (m < 18.5) {
    vec2 q = abs(n.x) > .5 ? p.zy : p.xy;
    float bare = smoothstep(.56, .6, n2(q * .42 + 1.));
    ink = mix(vec3(.9, .46, .32) * brickline(q), vec3(.96, .82, .66), bare * .6) * (.86 + .24 * n2(q * .3 + 4.));
    pit *= 1. - bare;
    return vec2(.04, 0.);
  }
  if (m < 19.5) {
    float i = floor((p.x + 9.6) / 4.2);
    ink = PAINT[int(mod(i * 2., 6.))];
    ink = mix(ink, vec3(.97), step(abs(fract(p.y * .32) - .5), .1));
    return vec2(.1, 0.);
  }
  vec4 cell; city(p, cell);
  vec2 q = vec2(abs(n.x) > .5 ? p.z : p.x, p.y);
  vec2 c = floor(q / vec2(1.25, 1.7)), f = fract(q / vec2(1.25, 1.7));
  float glass = step(.3, f.x) * step(f.x, .74) * step(.32, f.y) * step(f.y, .78) * step(abs(n.y), .5);
  float on = glass * step(h2(c + cell.xy * 7.), K[1].x * (.45 + .3 * cell.z));
  ink = PAINT[int(h2(cell.xy + 9.) * 5.99)] * (.84 + .24 * n2(q * .3));
  ink = mix(ink, H[3] * .8, glass * .75);
  emit = on * mix(vec3(1., .7, .36), film(h2(c * 1.7 + 2.)), step(.72, h2(c + 5.)) * .7) * 2.2;
#if SONG == 1 || SONG == 2
  // Neon runs down the corners of some of the towers.
  float strip = step(.93, fract(q.x * .13 + cell.z)) * step(.45, h2(cell.xy + 21.)) * step(abs(n.y), .5);
  emit += strip * film(h2(cell.xy + 13.)) * K[1].x * 2.;
#endif
  return vec2(.05, 0.);
}
float clouds(vec3 rd){
  vec2 q = rd.xz / max(rd.y + .1, .05);
  return n2(q * .32 + vec2(now * .012, 0.)) * .6 + n2(q * .9 - vec2(now * .021, 3.)) * .4;
}
vec3 haze(vec3 rd){
  vec2 s = rd.xy / max(rd.z, .05) - K[3].xy;
  float g = exp(-length(s * vec2(.8, 1.5)) * 3.2);
  return mix(dome(vec3(rd.x, max(rd.y, 0.) * .6, rd.z)), vec3(1., .84, .54), g * (.2 + .5 * K[3].z));
}
vec3 sky(vec3 rd){
  vec3 c = haze(rd);
  float k = clouds(rd), up = smoothstep(.0, .12, rd.y);
  vec2 s = rd.xy / max(rd.z, .05) - K[3].xy;
  c = mix(c, H[2], smoothstep(.48, .78, k) * up * .62);
#if SONG == 1 || SONG == 2
  c += step(.9984, h2(floor(rd.xy / max(rd.z, .1) * 300.))) * up * smoothstep(0., .2, .62 - k) * .6;
#endif
#if SONG == 2
  // Lightning is seen in the cloud before it is seen in the air.
  c += K[0].w * vec3(1., .6, .8) * (.35 * smoothstep(.35, .75, k)) * exp(-abs(rd.x - K[3].x) * 2.2);
  s = rd.xy / max(rd.z, .05) - K[2].yw;
  float moon = 1. - smoothstep(K[1].y - .003, K[1].y + .003, length(s));
  float shown = .35 + .65 * K[1].w;
  c += shown * vec3(1., .82, .7) * .3 * exp(-max(length(s) - K[1].y, 0.) * 6.);
  c = mix(c, vec3(1.9, 1.75, 1.45) * (.8 + .4 * n2(s * 14.)), moon * shown * (1. - .5 * smoothstep(.5, .8, k)));
#else
  float bar = smoothstep(.5, .75, n2(vec2(rd.x * 2.2 + now * .004, rd.y * 15.)) * .65 + n2(vec2(rd.x * 6., rd.y * 34.)) * .35);
  c = mix(c, vec3(1., .66, .5), bar * exp(-abs(rd.y - .08) * 9.) * .5);
  c = mix(c, vec3(1., .9, .74) * 1.8, K[3].z * (1. - smoothstep(SONG == 3 ? .05 : .078, SONG == 3 ? .054 : .083, length(s))));
#endif
  return c;
}
vec3 deep(vec3 p, vec3 rd, float d){
  // Rainwater is clear: the painted floor shows through where it is thin.
  return mix(H[5], vec3(.4, .5, .55), exp(-d * 3.) * .5);
}
float puddle(vec3 p, float m){
  if (m != 10. || K[1].z < .02) return 0.;
  float low = n2(p.xz * .31 + 1.7) * .7 + n2(p.xz * 1.1) * .3;
  return smoothstep(.62 - K[1].z * .3, .68 - K[1].z * .26, low) * .95;
}
`,af=(e,t,n,r={})=>({key:t,figures:n,far:170,steps:96,step:.88,fog:.0055,waves:.09,glsl:rf.replaceAll(`SONG`,`${e}`),...r}),of=af(0,`wall`,3,{shadow:60}),sf=af(1,`fire`,5,{fog:.006}),cf=af(2,`storm`,4,{fog:.0055,waves:.14,steps:72}),lf=af(3,`dawn`,5,{fog:.005,steps:78}),uf=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),df=class{limit;list=[];constructor(e){this.limit=e}add(e,t,n,r=1){this.list.length<this.limit&&this.list.push({p:[...e],v:t,life:n,hot:r})}step({f:e,dt:t,view:n,lines:r,points:i},a,o,s,c=.02){let{list:l}=this;for(let u=l.length-1;u>=0;u--){let d=l[u];if(d.life-=t,d.life<=0){l[u]=l[l.length-1],l.pop();continue}let f=nu(n,d.p),p=e.flow.at(f.x,f.y);d.v[1]-=9.8*t,d.v[0]+=p.x/f.k*t*12,d.v[1]+=p.y/f.k*t*12;let m=Math.exp(-t*.9);for(let e=0;e<3;e++)d.v[e]*=m,d.p[e]+=d.v[e]*t;if(d.p[1]<c){if(a<=0){d.life=0;continue}d.p[1]=c,d.v[1]=Math.abs(d.v[1])*a*(.5+Math.random()*.6),d.v[0]=d.v[0]*.6+(Math.random()-.5)*1.4,d.v[2]=d.v[2]*.6+(Math.random()-.5)*1.4,d.life*=.7}let h=Math.min(1,d.life*2.2)*d.hot,[g,_,v]=d.p;r.line([g-d.v[0]*.045,_-d.v[1]*.045,v-d.v[2]*.045],d.p,o*h,s*h,.2),d.life>.7&&u%5==0&&i.put(g,_,v,2,o*h,s*h)}}},ff=class{frozen;#e;constructor(e,t){this.frozen=t;let n=Y(31);this.#e=Array.from({length:e},()=>({p:[(n()-.5)*22,n()*8.5,3.5+n()**1.4*24],v:[0,0,0],free:!t,bright:.35+n()*.65}))}step(e,t,n,r,i,a=!1){let{f:o,dt:s,view:c,lines:l,points:u,ripples:d,t:f}=e,{mouse:p}=o,m=c.eye[2],h=this.#e.length*T(t);for(let e=0;e<h;e++){let t=this.#e[e],{p:h,v:g}=t,_=nu(c,h),v=p.here?1-Math.hypot(_.x-p.x,_.y-p.y)/(30+p.charge*130):0;if(!t.free){(a||v>0&&(p.speed>.03||p.charge>.1))&&(t.free=!0);let n=(.42+v*.6)*i*t.bright*(.8+.2*Math.sin(f*.8+e));u.put(h[0],h[1],h[2],_.k>90?2:1,n,n*.5);continue}let y=o.flow.at(_.x,_.y),b=p.charge*T(v*2);g[0]+=(n*5+y.x/_.k*16-g[0])*Math.min(1,s*4),g[1]+=((-11+y.y/_.k*8)*(1-b)-g[1])*Math.min(1,s*(this.frozen?2.2:6)),h[0]+=g[0]*s,h[1]+=g[1]*s;let x=T(-g[1]*.02,.02,.24),S=t.bright*i;if(h[2]-m>1&&l.line([h[0]-g[0]*.02,h[1]+x,h[2]],h,.5*S,.06*S,.15),h[1]<r||h[0]>16||h[0]<-16){if(h[2]<19&&h[1]<r+.3){for(let e=0;e<2;e++)u.put(h[0]+(Math.random()-.5)*.14,r+.03+Math.random()*.08,h[2],1,.4*S,.05);e%90==0&&d.add(h[0],h[2],.3)}h[0]=(Math.random()-.5)*24-n*3,h[1]=this.frozen?.6+Math.random()*7.5:7+Math.random()*3,g[0]=g[1]=0,t.free=!this.frozen||a}}}},pf=class{#e;constructor(e,t){let n=Y(t);this.#e=Array.from({length:e},()=>({p:[(n()-.5)*20,n()*8,6+n()*12],v:[0,0,0],hue:n()<.2?-1:n(),turn:n()*6.28}))}step({f:e,dt:t,t:n,view:r,paint:i},a,o=0){let{mouse:s}=e,c=this.#e.length*T(a);for(let a=0;a<c;a++){let c=this.#e[a],{p:l,v:u}=c,d=nu(r,l),f=e.flow.at(d.x,d.y),p=Math.min(1,t*2.4);u[0]+=(Math.sin(n*1.3+c.turn)*.5+f.x/d.k*14-u[0])*p,u[1]+=(-.55-Math.sin(n*2.6+c.turn*3)*.3+f.y/d.k*14-u[1])*p,o>.05&&(u[0]+=T((s.x-d.x)/d.k,-4,4)*t*5*o,u[1]+=T((d.y-s.y)/d.k,-4,4)*t*5*o);for(let e=0;e<3;e++)l[e]+=u[e]*t;l[1]<.03&&(l[0]=(Math.random()-.5)*20,l[1]=7+Math.random()*2,u[1]=0);let m=.6+.4*Math.abs(Math.sin(n*5+c.turn*7));i.put(l[0],l[1],l[2],d.k>75?2:1,c.hue,m)}}},mf=class{#e=[new h(0,1.7,.1),new h(0,1.3,.1)];dead=new Set;draw({f:e,dt:t,t:n,view:r,threads:i,points:a,strokes:o},c,l=!1){[[[-7,4.6,13.4],[3.6,5.6,18]],[[-9,3.4,17.5],[9,3.2,14.5]]].forEach(([d,f],p)=>{let m=nu(r,[(d[0]+f[0])/2,3,(d[2]+f[2])/2]),h=e.flow.at(m.x,m.y),g=this.#e[p].to(Math.sin(n*.5+p)*.1+T(h.x/70,-1.6,1.6),t),_=d;for(let e=1;e<=24;e++){let t=e/24,r=4*t*(1-t),m=[u(d[0],f[0],t)+g*r*.7,u(d[1],f[1],t)-r*1.3+Math.abs(g)*r*.15,u(d[2],f[2],t)+g*r*.4];i.line(_,m,.45,0);let h=p*30+e;if(l&&!(e%2)&&e<24)for(let e=0;e<5;e++){let t=m[0]+(e-2)*.045,r=Math.sin(n*3+h+e*.5)*.05+g*.1;o.line([t,m[1],m[2]],[t+r,m[1]-.34+Math.abs(e-2)*.13,m[2]],s(h*.17,1),.95)}if(e%2&&e<24&&c>.02&&!this.dead.has(h)){let e=Math.sin(n*13+h*7)>-.93||h%5?1:.2;a.put(m[0],m[1]-.1,m[2],2,.1*c,.85*c*e)}_=m}})}poke(e,t,{view:n}){let r=T(Math.floor((ru(n,e,t,15)[0]+7)*2.2),1,23);this.dead.add(r|1),this.dead.add(30+(r|1))}},hf=(e,t)=>{Object.assign(e,{hipY:.47,leanZ:.28,nod:.55+Math.sin(t*Math.PI)*.12,leftX:.02,leftY:-.17,leftZ:.2,rightX:-.02+Math.sin(t*Math.PI*.5)*.05,rightY:-.16,rightZ:.21,twist:Math.sin(t*Math.PI*.25)*.25,hipX:Math.sin(t*Math.PI*.5)*.02,footLX:-.12,footRX:.1})},gf=(e,t,n)=>{let r=Math.abs(Math.sin((t+n*.12)*Math.PI));Object.assign(e,{hipY:.465+r*.02,hipX:Math.sin(t*Math.PI*.5+n*2)*.03,leanX:Math.sin(t*Math.PI*.5+n*2)*.07,nod:-.1+r*.12,leftX:-.12,leftY:(n?.1:-.04)+r*.05,leftZ:.12,rightX:.1+Math.sin(t*Math.PI*.5)*.05,rightY:(n?.24:0)+r*.06,rightZ:.1,footLX:-.12,footRX:.12})};function _f(e){let t=1-nd(e.w,e.h),n=new gu(208,140),r=new pu(-1.1,11,`cap`,2),i=new pu(1.1,11,`cap`,3),a=new pu(3.5,12.75,`cap`,6),o=new mf,s=new h(0,1.4,.7),c=new h(0,1.8,.6),l=new mu(24,48,7),d=new pf(620,12);return{world:of,title:13,phone:{x:-1.75,at:11,from:7.8+2*t,yaw:0,tall:2.6+.9*t},air:{rise:9,wind:3,fade:.16},walk:(e,t)=>({eye:[2.3*Z(0,.45,e)+4.3*Z(.35,1,e),1.35+.6*e,(t?0:-.4)+e*14.2],yaw:.55*Z(.45,1,e),pitch:-.05*e}),play(e){let{f:t,dt:f,t:p,p:m,view:h,knobs:g,torch:_,mist:v,points:y}=e,b=n.step(t),{mouse:x}=t,S=ml(m,[.05,1.15],[.32,.8],[.58,.2],[.9,.12],[1,1.2])*(e.wide?1:.68),C=Z(.52,.62,m)*(1-Z(.93,.98,m)),w=_u([`sway`,`wave`,`rock`,`hit`,`tilt`,`spin`,`drop`],b,m);r.update(t,h,b,{move:C>.5?`summon`:w,goal:[-S,11-C*.25],turn:C*.2}),i.update(t,h,b+C*4,{move:C>.5?`wave`:w,goal:[S,11+C*.45],turn:-C*.2}),a.update(t,h,b,{move:e=>hf(e,b),attention:.4,leap:.3});let E=s.to(C*ml(m,[.6,.2],[.88,1])+x.charge*.4,f),D=x.here?T((x.x-h.cx)/260,-1,1)*.9:0,O=e.wide?D:D*.25-.35,k=[c.to(O+Math.sin(p*.21)*.12,f),.72-E*.2,7.5+E*1.05],A=ml(m,[.955,1],[.985,.7]);y.put(...k,4,A,A);let j=l.step(f).at;if(g.set([0,0,0,0,.2+m*.6,0,0,0,p*3.5,0,p*5,0,.5,.085-m*.05,1,0]),o.draw(e,.4+m*.6,!0),d.step(e,.35+C*.65,x.charge),Math.random()<f*5){let e=nu(h,[(Math.random()-.5)*9,.2,13]);v.pour(e.x,e.y,.22,34)}return{people:[r,i,a],level:e.wide?.55:.5,tones:hl(m,[0,[`#3c1450`,`#90305c`,`#ff9440`,`#84408c`,`#b0483c`,`#8c3454`]],[.55,[`#38104c`,`#8c2860`,`#ff8040`,`#803884`,`#a84040`,`#883058`]],[1,[`#300e48`,`#7c205c`,`#ff6c50`,`#783080`,`#a03c48`,`#7c2858`]]),sparks:[`#fff2d0`,`#ffb050`],smoke:`#c05060`,blur:4,lamps:[{at:k,reach:15,power:1.9*A,color:`#ffbe70`,shadow:!0},{at:[16,12,30],reach:40,power:.5,color:`#ffa878`},{at:[3.5,1.5,11.6],reach:1.2,power:.4+t.mid*.2,color:`#ff5c96`},_.lamp(t,.6,`#ffd0e0`,1.5),{at:[u(-13,15,j),9+Math.sin(j*9),4],reach:12,power:1.3*Math.sin(Math.PI*j),color:`#fff0c0`,shadow:!0}]}},poke(e,t,n){o.poke(e,t,n),c.kick(e>n.view.cx?3:-3)}}}var ep=(e,t,n)=>{Object.assign(e,{hipY:.3,hipZ:-.02,leanZ:.16+Math.sin(t*.4+n)*.03,leanX:Math.sin(t*.17+n*2)*.05,nod:.25+Math.sin(t*.23+n)*.12,look:Math.sin(t*.13+n*3)*.5,leftX:-.1,leftY:-.24,leftZ:.08,rightX:.1,rightY:-.24,rightZ:.08,footLX:-.07,footLY:.02+Math.sin(t*.9+n)*.02,footLZ:.24,footRX:.07,footRY:.02,footRZ:.26})},tp=[`#2a1024`,`#ffa03c`,`#ff5c96`,`#8a2c96`],np={"super-gotenks":_f,diabla:function(e){let t=new gu(211,134),n=new pu(-.15,11,`hair`,2),r=[new pu(e.wide?-1.36:-2,e.wide?6.2:15,`cap`,3,1.66),new pu(e.wide?1.12:-.8,e.wide?6.5:13.6,`cap`,6),new pu(-2.1,12.8,`cap`,5),new pu(1.7,13.6,`hair`,4)],i=new mf,a=new df(2300),o=new mu(16,34,2.2),s=new pf(260,21),c=0,l=0,u=0,d=0,f=null;return{world:sf,title:11.8,phone:{x:-1.5,at:11,from:7,yaw:0},air:{rise:15,wind:6,fade:.13},walk:(e,t)=>({eye:[.1+1.5*Z(.1,.5,e)-.6*Z(.5,1,e),1.5+e*.2+1.3*Z(.6,1,e),(t?3.5:.9)+e*(t?12.8:15.4)],yaw:0,pitch:-.16*Z(.6,1,e)}),play(p){let{f:m,dt:h,t:g,p:_,view:v,knobs:y,torch:b,mist:x,lines:S,points:C}=p,w=t.step(m),{mouse:T}=m,E=ml(_,[0,.8],[.4,1]),D=ml(_,[0,.55],[.2,.5],[.32,.7],[.6,.85],[.82,1],[.93,1],[.975,0]);d=uf(d,Math.max(D,T.charge*.9),h,1.8);let O=5+d*9+T.charge*8;l=uf(l,O,h,1.2),c+=l*h;let k=d>.04,A=[n.x+.16,1.92+d*.06,n.z-.3];n.grip=k?{right:A}:null,n.update(m,v,w,{move:k?`sway`:_u([`idle`,`wave`,`turnaway`,`tilt`],w,_),turn:Math.sin(g*.19)*.5,attention:.5});let j=n.joint(`handR`),M=[j[0],j[1],j[2]-.06],N=.45+d*.55,P=.35+Math.sin(g*.23)*.3,F=(e,t=N)=>{let n=Math.cos(e)*t,r=Math.sin(e)*t;return[M[0]+n,M[1]+r*Math.cos(P),M[2]+r*Math.sin(P)]},I=F(c);if(e.wide)for(let[e,t]of[1.74,1.92].entries()){let n=r[e],i=nu(v,[n.x,t,n.z]);n.ground=Math.min(0,(i.y-p.h*.445)/i.k)}if(r.forEach((t,r)=>t.update(m,v,w+r*.35,{move:r<2?e=>gf(e,w,r):_u([`sway`,`rock`,`wave`],w,_,r),turn:r<2?Math.PI+(r?.25:-.25):-Math.atan2(t.x-n.x,4)*.8,attention:e.wide&&!r?0:.35,leap:e.wide&&!r?0:.4})),k){S.line(M,I,.25,.1,.4);let[t,n]=e.wide?[9,.07]:[30,.2];for(let r=0;r<t;r++){let i=c-r*n,a=e.wide?1-r/t:1-.6*r/t;S.line(F(i-n),F(i),.9*d*a,.5*a),e.wide||S.line(F(i-n,N*.95),F(i,N*.95),.9*d*a,.8*a)}for(u+=h*d*(900+m.mid*500+T.charge*900);u>1;){--u;let e=c-Math.random()*l*h,t=F(e),n=N*l*(.35+Math.random()*.5);a.add(t,[-Math.sin(e)*n+(Math.random()-.5)*.9,Math.cos(e)*Math.cos(P)*n+(Math.random()-.5)*.9,Math.cos(e)*Math.sin(P)*n+(Math.random()-.5)*1.6],.35+Math.random()**2*1.5,.55+Math.random()*.45)}}if(T.release>.3)for(let e=0;e<260*T.release;e++){let e=Math.random()*6.28,t=2+Math.random()*7;a.add(I,[Math.cos(e)*t,Math.sin(e)*t+2,(Math.random()-.5)*4],1+Math.random(),1)}let L=o.step(h);if(L.at>0&&L.at<.55){let e=[-6+L.at*3,-4+L.at*32,44];C.put(...e,2,.8,.6),f=e}else if(f){for(let e=0;e<260;e++){let e=Math.random()*6.28,t=Math.acos(Math.random()*2-1);a.add(f,[Math.sin(t)*Math.cos(e)*11,Math.cos(t)*11+3,Math.sin(t)*Math.sin(e)*11],1.4+Math.random()*.8,.9)}f=null}a.step(p,.42,.95,.3);let R=[[[-3.3,.12,14.6],Z(.3,.34,_)],[[2.9,.12,15.2],Z(.47,.51,_)],[[-.6,.12,17.6],Z(.64,.68,_)]],z=1-Z(.94,.99,_),B=R.map(([e,t],n)=>{let r=t*z*(.86+.14*Math.sin(g*23+n*5)*Math.sin(g*9.1));if(r>.05){C.put(e[0],e[1]+.1,e[2],3,.5*r,r);let t=nu(v,[e[0],.5,e[2]]);Math.random()<h*26&&x.pour(t.x,t.y,.13*r,.9*t.k),Math.random()<h*30&&a.add([e[0],.2,e[2]],[(Math.random()-.5)*2,1.5+Math.random()*3,(Math.random()-.5)*2],.5,.6)}return{at:[e[0],.6,e[2]],reach:4,power:1.5*r,color:[`#ff6a50`,`#ff5c96`,`#ffb040`][n]}});return i.draw(p,E,!0),s.step(p,.5+_*.5,T.charge*.5),y.set([0,0,0,0,E,0,.25,0,g*3.5*E,0,g*6*E,0,.02,.02,0,.6]),{people:e.wide?[n,...r]:[n,r[0],r[1]],level:e.wide?.6:.46,tones:hl(_,[0,[`#3a1048`,`#b03c40`,`#ffa038`,`#8c3c70`,`#d06030`,`#a8442c`]],[.6,[`#360e48`,`#a83440`,`#ff8c30`,`#88386c`,`#c85830`,`#a03c2c`]],[1,[`#341050`,`#a03458`,`#ff8448`,`#8c3c80`,`#c05440`,`#94383c`]]),sparks:[`#fff0b8`,`#ff9038`],smoke:`#f08040`,blur:4,lamps:[{at:I,reach:8,power:(e.wide?2.2:1.5)*d,color:`#ffb050`,haze:.05},{at:[-9,9,3],reach:22,power:1,color:`#ffa860`,shadow:!0},{at:[10,7,6],reach:14,power:.45,color:`#c850b8`},...B,b.lamp(m,.6,`#ffd0f0`,1.4)]}},poke(e,t,n){let r=ru(n.view,e,t,11);for(let e=0;e<90;e++){let e=Math.random()*6.28,t=1+Math.random()*4;a.add(r,[Math.cos(e)*t,Math.sin(e)*t+1.5,(Math.random()-.5)*3],.8+Math.random(),1)}}}},madara:function(e){let t=new gu(154,142),n=new pu(-.35,8.4,`hair`,2),r=new ff(1900,!1),i=[new pu(e.wide?-2.3:-1.4,e.wide?10.6:12.8,`cap`,3),new pu(e.wide?1.5:1.15,e.wide?9.8:11.6,`hair`,4),new pu(.35,13.8,`cap`,5)],a=new df(1500),o=new h(.3,1.6,.5),s=new h(0,2.6,.45),c=0,l=4,u=[],d=0,f=.03,p=(e,t,n)=>{c=1,d=e/n,u=[[e+6*(Math.random()-.5),46,n]];let r=u[0][0];for(let i=42;i>t;i-=2.2)r+=(e-r)*.16+(Math.random()-.5)*3.4,u.push([r,i,n+(Math.random()-.5)*2]);u.push([e,t,n])};return{world:cf,title:12,phone:{x:-1.75,at:8.4,from:7,yaw:0},air:{rise:2,wind:34,fade:.2},walk:(e,t)=>({eye:[1.3*Z(0,.45,e)-1.2*Z(.5,1,e),.42+e*.3+1.75*Z(.45,1,e),(t?0:-.4)+e*17],yaw:0,pitch:.05-.37*Z(.62,1,e)}),play(m){let{f:h,dt:g,t:_,p:v,view:y,knobs:b,torch:x,mist:S,lines:C,ripples:w}=m,E=t.step(h),{mouse:D}=h,O=ml(v,[0,.35],[.35,.6],[.6,.75],[.86,.6],[1,.4]),k=o.to(O*(.75+.35*Math.sin(_*.37)+.2*Math.sin(_*1.1))+T(D.vx/900,-.8,.8),g);if((l-=g*(.5+O))<0&&v<.93&&(l=10+Math.random()*14,p((Math.random()-.5)*60,-6,74+Math.random()*30)),D.release>.3){let e=ru(y,D.x,D.y,18);p(e[0],Math.max(0,e[1]),18.4);for(let t=0;t<200*D.release;t++){let t=Math.random()*6.28;a.add([e[0],Math.max(.1,e[1]),18],[Math.cos(t)*4,2+Math.random()*6,Math.sin(t)*2],1,1)}}if((c*=Math.exp(-g*(c>.55?9:2.6)))>.3&&c<.34&&Math.random()<.4&&(c=.8),c>.12)for(let e=1;e<u.length;e++)C.line(u[e-1],u[e],c*1.2,0),C.line([u[e-1][0]+.12,u[e-1][1],u[e-1][2]],[u[e][0]+.12,u[e][1],u[e][2]],c,0),e%4==2&&C.line(u[e],[u[e][0]+e*37%9-4,u[e][1]-4,u[e][2]],c*.5,0,0);s.to(Math.sin(_*1.7)*.008,g);let A=ml(v,[.38,0],[.46,.7],[.6,1],[.9,1],[.97,.3]);for(let e=0;e<A*g*620;e++){let e=-.95+Math.random()*1.9;a.add([-5.4+Math.sin(e)*.4,7.9,16.6-Math.cos(e)*.4],[Math.sin(e)*3.4+1,3+Math.random()*1.6,-Math.cos(e)*(2+Math.random()*1.6)],2.6,.6+Math.random()*.4)}A>.2&&Math.random()<g*7&&w.add(-6+Math.random()*5,12+Math.random()*3,.6);let j=ml(v,[0,.03],[.6,.08],[.9,.09],[1,.04]);f=uf(f,j,g,1.5),a.step(m,f>.03?0:.2,.6,.1,Math.max(.02,f)),r.step(m,ml(v,[0,.3],[.3,.42],[.6,.2],[.88,.1],[.96,0]),k,Math.max(.02,f),.75+c*.5),n.update(h,y,E,{move:_u([`wave`,`rock`,`summon`,`spin`,`sway`,`hit`],E,v),turn:.35*Math.sin(_*.2),attention:.7,leap:.8}),i.forEach((e,t)=>e.update(h,y,E+t*.25,{move:_u([`rock`,`sway`,`wave`,`drop`],E,v,t+1),turn:-Math.atan2(e.x,5)*.8,attention:.4,leap:.6}));let M=nu(y,[n.x,.7,n.z]);h.flow.push(M.x,M.y,k*240*g,0,60),f>.02&&Math.random()<g*2&&w.add(n.x+.1,n.z,.4),x.floor&&D.speed>.1&&Math.random()<g*14&&w.add(x.floor[0],x.floor[2],.2+D.speed*.5),Math.random()<g*6*O&&S.pour(-10,y.hz+Math.random()*90-20,.22,60);let N=Z(.55,.9,v);b.set([s.value,0,k,c,1,e.wide?.165:.12,1,.7+N*.3,e.wide?0:2.2,e.wide?-.025:.22,_*(2+k*9),e.wide?.035+v*.03:.11,d,0,0,.35]);let P=Math.max(0,Math.sin(_*1.5))**8;return{people:[n,...i],level:.66,sea:f,tones:hl(v,[0,[`#240c50`,`#64188c`,`#e83c9c`,`#742c94`,`#8c2c78`,`#5c1c74`]],[.6,[`#280e54`,`#701c90`,`#f044a0`,`#7c2c98`,`#942c74`,`#641c74`]],[1,[`#30105c`,`#842894`,`#ff60a0`,`#883898`,`#a03470`,`#742474`]]),sparks:[`#ffd0dc`,`#ffb888`],smoke:`#9c4088`,blur:4,beams:{at:[-2.6,34,130],power:.1+N*.2,color:`#ffe0c8`},lamps:[{at:[d*60,38,62],reach:48,power:c*.9,color:`#ffb0c8`},{at:[-8,9,3],reach:20,power:.95,color:`#ff70a8`,shadow:!0},{at:[10,6,6],reach:15,power:.75,color:`#ffa03c`},{at:[3.6,11.1,18.1],reach:5,power:P,color:`#ff7058`,haze:.02},x.lamp(h,.7,`#ffe8c0`,1.6),{at:[-10.4,1.4,13],reach:4,power:.9,color:`#ffb060`},{at:[3.5,1.5,11.6],reach:1.4,power:.5,color:`#ffa050`}]}},poke(e,t,n){let r=ru(n.view,e,t,60);p(r[0],Math.max(-6,r[1]),60)}}},vispera:function(e){let t=new gu(141,136),n=new pu(-1.15,16.9,`hair`,2),r=(e.wide?[-4.4,.75,1.75]:[-2.6,-1.9,.3]).map((e,t)=>[t,new pu(e,18.85,t===1?`hair`:`cap`,t+3,1.75,.55)]),i=new pu(4.9,14.2,`cap`,8),a=new ff(2400,!0),o=Array.from({length:70},(e,t)=>({p:[-14+t%10*.7,-3-t%7*.5,40+t%9],s:t*1.31})),s=e.wide?{x:.075,y:.012}:{x:.23,y:.06},c=new mu(24,46,1.1),l=0;return{world:lf,title:14,phone:{x:-2.55,at:16.9,from:7,yaw:0},air:{rise:1.5,wind:2,fade:.06},walk:(e,t)=>({eye:[.9*Z(0,.5,e),3.4-e*.2,(t?6:4.6)+e*(t?12.4:13.8)],yaw:0,pitch:-.13-.12*e}),play(u){let{f:d,dt:f,t:p,p:m,view:h,knobs:g,torch:_,mist:v,points:y,lines:b,threads:x}=u,S=t.step(d),C=m>.929;l=uf(l,+!!C,f,.8);let w=ml(m,[0,.24],[.4,.42],[.75,.62],[.92,.76],[.95,.95],[1,1.05]),E=ml(m,[.6,-.03],[.93,-.012],[1,.024]),O=n.joint(`handR`);n.update(d,h,S*.5,{move:C?`summon`:e=>Object.assign(e,{rightX:-.03,rightY:.03,rightZ:.22,leftX:.03,leftY:-.02,leftZ:.2,nod:.42,hipX:.015+Math.sin(p*.5)*.006,footRX:.11}),turn:C?Math.PI*.9:-.9,attention:.45,leap:.5}),r.forEach(([e,t])=>t.update(d,h,S,{move:t=>ep(t,p,e*2.1),turn:Math.PI,attention:.3,leap:0,stands:!1})),i.update(d,h,S*.5,{move:`idle`,turn:Math.PI*.8,goal:[m>.45?2.9:4.9,m>.45?17.9:14.2],attention:.3,leap:.4}),a.step(u,1-Z(.975,.999,m)*.7,0,.02,.55+w*.9,C);let k=C?1-l:1,A=d.flow.at(nu(h,O).x,nu(h,O).y),j=T(A.x/120,-1,1);for(let e=0;e<5;e++)y.put(O[0]+j*e*.02,O[1]+.04+e*.022,O[2]-.05,e<2?2:1,(.9-e*.16)*k,k);let M=c.step(f).at;if(M>0&&!C){let e=Math.sin(Math.PI*M);b.line([-30+M*34,38-M*9,90],[-26+M*34,36.9-M*9,90],e,.3*e,0)}for(let e of o){let t=l*(1+e.s%1*.6),n=e.s+p*.5,r=e.p[0]+t*(10+e.s%5*3)+Math.sin(n)*2.2*t,i=e.p[1]+t*(9+e.s%4*2.6)+Math.cos(n*1.3)*t,a=e.p[2]-t*8;if(t<.04)continue;let o=Math.sin(p*(9+e.s%3)+e.s)*.32;x.line([r-.45,i+o,a],[r,i,a],.35,0),x.line([r,i,a],[r+.45,i+o,a],.35,0)}Math.random()<f*1.6&&v.pour(Math.random()*u.w,h.hz+6+Math.random()*22,.1,60),g.set([0,0,.05,0,.75-w*.6,0,.8,w,p*.6*(1-l),0,p,0,s.x,E+s.y,Z(.93,.97,m),.25]);let N=[h.eye[0]+s.x*140,h.eye[1]+(E+s.y)*140+3,h.eye[2]+140],P=Z(.9,.99,m);return{people:e.wide?[n,...r.map(([,e])=>e),i]:[n,...r.map(([,e])=>e)],level:.72-.16*P,tones:hl(m,[0,[`#2c1054`,`#5c2470`,`#ec7048`,`#6c3480`,`#84344c`,`#5c2458`]],[.5,[`#341258`,`#803068`,`#ff7850`,`#80387c`,`#a04448`,`#743054`]],[.92,[`#481858`,`#b04860`,`#ff9c44`,`#984c78`,`#c45c40`,`#944050`]],[1,[`#602060`,`#dc5468`,`#ffb050`,`#ac5880`,`#d06c48`,`#ac4c58`]]),sparks:[`#ffffff`,`#ffc070`],smoke:D(`#a04878`,`#f09070`,P),blur:4,beams:{at:N,power:.12+Z(.93,.97,m)*.4,color:`#ffdc98`},lamps:[{at:N,reach:100,power:.3*w+.8*Z(.93,.97,m),color:`#ffc880`},{at:[-14,14,2],reach:40,power:.45+.3*w,color:`#ffd4c8`,shadow:!0},{at:[O[0],O[1]+.1,O[2]-.12],reach:1.3,power:+k,color:`#ffb050`},_.lamp(d,.55,`#ffe0e8`,1.5),{at:[-10.4,1.4,13],reach:3,power:.7*(1-w*.7),color:`#ffb060`}]}},poke(e,t,n){n.f.flow.blast(e,t,260,90)}}}},rp=(e,t)=>sd(e,(np[t]??_f)(e),function(e){let t=td(e),n=e=>Array.from({length:Math.ceil(e/3)+1},()=>new h(0,7,.22)),[r,i]=[n(t.w),n(t.w)],[a,c]=[n(t.h),n(t.h)];return(t,n,{x:l,y:u,w:d,h:f},{dark:p,key:m})=>{let h=D(p,m,.84),g=D(p,m,.62),_=m,v=(e,t,r,i)=>{let a=n.flow.at(t,r);return(i?a.y:a.x)*.05+Math.sin(n.t*1.3+e*.37)*1.1+Math.sin(n.t*.7-e*.16)*.9};for(let[e,n,r,i]of[[l-4,u-4,l-26,0],[l+d+4,u-4,l+d+20,0],[l-4,u+f+4,l-20,u+f+34],[l+d+4,u+f+4,l+d+18,u+f+30]])J(t,e,n,r,i,D(p,m,.3)),o(t,e-1,n-1,3,3,_);let y=(e,t,r,i)=>e.forEach((e,a)=>{let o=Math.min(t,a*3),[c,l,u,d]=i(o),f=Math.sin(o/t*Math.PI),p=5-f*1.5+e.to(v(a,c,l,u)*d*f,n.dt);r(o,T(p,1,9),s(a*.31+Math.sin(a*1.7)*.4,1)>.62?g:h)});y(r,d,(e,n,r)=>{o(t,l+e,u-n,3,n,r),o(t,l+e,u-n,3,1,_)},e=>[l+e,u-6,!0,-1]),y(i,d,(n,r,i)=>{let a=e.wide?r:Math.min(r,3);o(t,l+n,u+f,3,a,i),o(t,l+n,u+f+a-1,3,1,g)},e=>[l+e,u+f+6,!0,1]),y(a,f,(e,n,r)=>{o(t,l-n,u+e,n,3,r),o(t,l-n,u+e,1,3,_)},e=>[l-6,u+e,!1,-1]),y(c,f,(e,n,r)=>{o(t,l+d,u+e,n,3,r),o(t,l+d+n-1,u+e,1,3,g)},e=>[l+d+6,u+e,!1,1])}}(e),tp,[of,sf,cf,lf]),ip=-5.4,ap=6.6,op=48,sp=.04,cp=op/sp,lp=460,up=Math.round(12/sp),dp=5,fp=170;function pp(e,t,n,r){let i=e.focal/Math.max(.15,r-e.z);return{x:e.vx+(t-e.x)*i,y:e.hz-(n-e.y)*i,scale:i}}var mp=[`end`,`lamps`,`homes`,`sky`,`main`,`accent`],hp=256,gp=(()=>{let e=Y(2017);return Float32Array.from({length:hp*hp},e)})();function _p(e,t){let n=Math.floor(e),r=Math.floor(t),a=i(e-n),o=i(t-r),s=(r&255)*hp,c=(r+1&255)*hp,l=n&255,u=n+1&255,d=gp[s+l]+(gp[s+u]-gp[s+l])*a;return d+(gp[c+l]+(gp[c+u]-gp[c+l])*a-d)*o}var em=(e,t)=>_p(e,t)*.55+_p(e*2.3+40,t*2.3+9)*.3+_p(e*5.1+7,t*5.1+80)*.15,tm=(e,t=0)=>gp[(t*7+13&255)*hp+(e*31+5&255)],nm=e=>{let t=[];for(let n=0,r=0;n<47.9;r++){let i=op-n<13?op:n+7+tm(e+r,3)*5,a=i-n;t.push({from:n,to:i,id:e+r*9,top:10.5+tm(e+r,5)*7.4,bay:a/Math.max(2,Math.round(a/(2.3+tm(e+r,9)))),floor:3.3+tm(e+r,7)*.5,tone:.5+tm(e+r,11)*.42}),n=i}return t},rm=[nm(3),nm(57)],im=[{side:0,from:18.6,to:22.2},{side:1,from:33,to:36}],am=(e,t)=>(e.id+t)%2,om=(e,t,n)=>{let r=0;for(let i=-2;i<=2;i++){let a=s(t+i*.9,op);am(rm[e].find(e=>a<e.to)??rm[e][0],e)===n&&(r+=.2)}return r},sm=6,[cm,lm,um,dm,fm,pm,mm,hm,gm]=[7,8,9,10,11,12,13,14,15],_m=[`#e8a07c`,`#c9a9a0`,`#e6cdb8`,`#4e8a4a`],eh=4.3,th={x:-.55,y:.5,z:.66};function nh(e,t,n,r){let i=rm[e].find(e=>t<e.to)??rm[e][0],a=t-i.from,o=i.to-i.from,c=i.top-n;if(r.glow=0,r.paint=1+(i.id*5+e*2)%sm,c<0){r.albedo=-1;return}let l=em(t*.8+e*60,n*.7),u=T(_p(t*6.5+e*31,n*.35)*1.9-.85),d=(.72+i.tone*.16+l*.2)*(1-u*.16),f=em(t*4+e*9,n*4)*.022;(a<.1||o-a<.1)&&(f-=.09);let p=T((_p(t*.9+77+e*12,n*.8+31)-.68)*9);if(p>0){let e=Math.floor(n/.09),i=s(n,.09)<.022||s(t+e%2*.13,.26)<.022;f-=.035*p+(i?.018*p:0),d*=1-p*(i?.34:.12),p>.5&&(r.paint=fm)}if(n<4.1){let o=im.find(n=>n.side===e&&t>n.from&&t<n.to);if(o&&n<3.1){let e=(t-o.from)/(o.to-o.from),i=Math.floor(n*2.5),a=tm(Math.floor(t*7),i+3),c=s(n*2.5,1),l=e>.36&&e<.64;r.glow=l?.6+.3*T(1-Math.abs(n-2.2)):c<.08?.05:c<.18+a*.62?.55+a*.6:.62,r.glow*=.55+.45*T(n/2.6),(Math.abs(e-.36)<.012||Math.abs(e-.64)<.012||e<.02||e>.98)&&(r.glow=0),r.albedo=.14,r.paint=l||c>=.18+a*.62?0:1+Math.floor(a*97)%sm,r.height=-.45;return}let c=s(a/3.05,1),u=Math.floor(a/3.05),p=tm(i.id+u,21);if(c>.13&&c<.87&&n<3&&p>.3){let e=_p(t*1.7+5,n*1.5)*.07;f=-.15+Math.sin(n*62)*.012+e,d=.6+l*.3,r.paint=lm;let a=Math.sin(t*5.7+Math.sin(n*4.1+i.id)*1.9)*.5+1.45;p>.5&&Math.abs(a-n)<.075+_p(t*3,n)*.05&&(d=.95,r.paint=1+(u*3+i.id)%sm),Math.abs(n-.16)<.05&&(f+=.05)}else c>.22&&c<.6&&n<2.75?(f=-.3-(Math.abs(s(n,1.3)-.65)<.46&&Math.abs(s((c-.22)/.19,1)-.5)<.32?.04:0),d=.62+l*.2,r.paint=um):n<.7&&(f+=.06,d*=.8);Math.abs(n-4.1+.13)<.13&&(f+=.17,d=.92,r.paint=cm)}else{let e=Math.floor((n-4.1)/i.floor),o=s(n-4.1,i.floor)/i.floor,u=Math.floor(a/i.bay),p=Math.abs(s(a/i.bay,1)-.5),m=Math.floor(n/.52);(s(n,.52)<.04||s(a+m%2*.5,1.05)<.035)&&(f-=.028,d*=.82);let h=c>i.floor*.7;if(h&&p<.27&&o>.04&&o<.8&&(f+=.1,d=.9,r.paint=cm,p<.2&&o<.73)){let a=tm(i.id+u*3,e+40);f=-.24,d=.34,r.paint=0,a>.5?(f=-.13+Math.sin(n*78)*.013,d=.72+l*.15,r.paint=lm,a>.72&&p<.1&&(f=-.26,d=.2,r.paint=0)):((p<.014||Math.abs(o-.5)<.012)&&(f=-.18,d=.8,r.paint=cm),a<.3&&(r.glow=(.35+.4*_p(t*3.4,n*1.1))*(Math.abs(p-.13)<.06?.55:1)*(p<.014?.1:1)))}if(h&&p<.37){if(o<.045)f+=.5,d=.95,r.paint=cm;else if(o<.3){let e=s(t,.12),n=.15+Math.sin(t*26)*.035;(e<.036||o>.285||Math.abs(o-n)<.014)&&(f+=.45,d=.6,r.paint=dm,r.glow*=.1)}else o>.9&&(d*=.7+(1-o)*2);let a=tm(i.id+u*5,e+77),c=_p(t*5+3,n*5)*.5+_p(t*13,n*13+9)*.5;a>.42&&o>.12&&o<.2+c*.24&&c>.4&&(f+=.62,d=.5+c*.5,r.glow=0,r.paint=_p(t*17,n*17)>.52?gm:hm)}c<.95&&(f+=c<.42?.5:.26,d=.92,r.paint=cm,c>.45&&s(t,.55)<.2&&(f-=.24))}r.height=f,r.albedo=T(d,.02,1)}function rh(e,t,n){let r=Math.min(e-ip,ap-e),a=_p(e*.5+3,t/op*20+60)*.7+_p(e*1.6+30,t/op*64+9)*.3,o=i(T((a-.55)*8)),c=em(e*1.2+4,t*1.2),l,u;if(r<1.75){let i=s(e*1.25,1)<.05||s(t*1.25,1)<.05;l=(i?-.02:em(e*6,t*6)*.014)+.02,u=.66+c*.26-(i?.2:0),n.paint=mm,Math.abs(r-1.66)<.09&&(u+=.12)}else{n.paint=pm;let r=Math.floor(t/.16),i=tm(r,90)*.24,a=Math.abs(s(t/.16,1)-.5)*2,o=Math.abs(s((e+i)/.24,1)-.5)*2,d=tm(Math.floor((e+i)/.24)+r*5,r),f=Math.max(o**4,a**4);l=(1-f)*.034+d*.012,u=(.54+d*.3+c*.2)*(1-f*.45);let p=T((_p(e*.7+90,t*.25+12)-.62)*9);l*=1-p*.85,u=u*(1-p)+(.42+c*.14)*p}n.height=l*(1-o),n.albedo=u*(1-o*.6),n.wet=.32+o*.68,n.glow=0}var ih=[2,6].flatMap(e=>Array.from({length:8},(t,n)=>{let r=Math.round(Math.cos(n/8*Math.PI*2)*e),i=Math.round(Math.sin(n/8*Math.PI*2)*e);return{l:r,a:i,far:Math.hypot(r,i)*sp}}));function ah(){return[0,1,2].map(e=>{let t=e===2?up:lp,n=cp*t,r=new Float32Array(n),i=new Uint8Array(n),a=new Uint8Array(n),o=new Uint8Array(n),c=new Uint8Array(e===2?n:0),l={height:0,albedo:0,glow:0,wet:0,paint:0};for(let n=0,s=0;n<cp;n++)for(let u=0;u<t;u++,s++){let t=(n+.5)*sp;e===2?(rh(ip+(u+.5)*sp,t,l),c[s]=l.wet*255):nh(e,t,(u+.5)*sp,l),r[s]=l.height,o[s]=l.paint,i[s]=l.albedo<0?0:Math.max(2,l.albedo*255),a[s]=T(l.glow)*255}let u=new Int8Array(n),d=new Int8Array(n),f=mp.map(()=>new Uint8Array(n)),p=e===0?ip:ap,m=e===0?1:-1;for(let n=0,o=0;n<cp;n++){let c=(s(n-1,cp)-n)*t,l=(s(n+1,cp)-n)*t,h=(n+.5)*sp,g=[0,1].map(e=>[0,1].map(t=>om(e,h,t)));for(let _=0;_<t;_++,o++){if(!i[o])continue;let v=_>0?-1:0,y=_<t-1&&i[o+1]?1:0,b=T((r[o+l]-r[o+c])/(2*sp),-2,2),x=T((r[o+y]-r[o+v])/(2*sp),-2,2);u[o]=b*-63,d[o]=x*-63;let S=1/Math.sqrt(1+b*b+x*x),C=e===2?-x*S:m*S,w=e===2?S:-x*S,E=-b*S,D=e===2?ip+(_+.5)*sp:p+m*r[o],O=e===2?0:(_+.5)*sp,k=i[o]/255,A=e===2?1:T(1-Math.max(0,r[Math.min(o+7,o-_+t-1)]-r[o])*1.6,.18,1),j=T(e===2?.72+Math.min(D-ip,ap-D)*.4:.66+O*.5),M=0;for(let e of ih){let a=_+e.a;if(a<0||a>=t)continue;let c=s(n+e.l,cp)*t+a,l=r[c]-r[o];l>.004&&i[c]&&(M+=l/Math.hypot(l,e.far))}let N=0;if(e<2)for(let e of[6,13,22,34]){if(_+e>=t)break;let n=r[o+e]-r[o];n>.05&&(N=Math.max(N,n/Math.hypot(n,e*sp)))}let P=e===2?Math.min(D-ip,ap-D):O,F=.36*Math.exp(-P/.16)+.44*Math.exp(-P/1.2),I=1-Math.min(.74,M/ih.length*1.3+N*.85+F),L=.25+.75*I,R=(D-ip)/-th.x,z=s(h+R*th.z,op),B=(rm[0].find(e=>z<e.to)??rm[0][0]).top,V=e===0?0:T((O+R*th.y-B)*2.2+.5),H=(Math.max(0,C*th.x+w*th.y+E*th.z)*V*1.25+(e===0?.13+Math.max(0,E)*.5:.1+Math.max(0,E)*.2)*I)*k*j,U=0;for(let e=-2;e<=3;e++){let t=.6-D,n=6.4-O,r=e*16+8-h,i=t*t+n*n+r*r,a=(C*t+w*n+E*r)/Math.sqrt(i);if(a<=0)continue;let o=n<0?.02:T(1.7-Math.hypot(t,r)/(n*.95+.3),.05,1);U+=a*o/(1+i/22)}let W=0;for(let e of im){let t=(e.from+e.to)/2,n=e.side?ap:ip;for(let r of[-48,0,op]){let i=n-D+(e.side?.3:-.3),a=t+r-h,o=1.8-O,s=i*i+o*o+a*a+.3;if(s>150)continue;let c=(C*i+w*o+E*a)/Math.sqrt(s),l=Math.abs(i)/Math.sqrt(s);c>0&&(W+=c*l*1.5/(1+s/7))}}let G=e===2?.86:.6+.4*T(O/13),K=Math.max(0,w*.5+E*.16+(e===2?.2:.62))*G*j,q=.8+.4*I,J=(e,t=0)=>Math.min(255,Math.sqrt(Math.max(0,e*q+t))*180);f[0][o]=J(H*A*1.5),f[1][o]=J(U*k*A*L*2.6),f[2][o]=J(W*k*A*L,a[o]/255),f[3][o]=J(K*k*A*I);for(let t=0;t<2;t++){let n=0;for(let r=0;r<2;r++){let i=g[r][t];if(!i)continue;let a=(r?6.25:-5.050000000000001)-D,o=eh-O,s=a*a+o*o+.05,c=Math.max(0,(C*a+w*o)/Math.sqrt(s)+.12*I);n+=i*c/(1+s/(e===2||r!==e?16:2.6))}f[4+t][o]=J(n*k*L*1.5)}}}return{across:t,albedo:i,paint:o,along:u,rise:d,wet:c,light:f.map(e=>{let n=[e];for(let e=1;e<dp;e++){let r=n[e-1],i=t>>e-1,a=t>>e,o=cp>>e,s=new Uint8Array(a*o);for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=e*2*i+t*2;s[e*a+t]=r[n]+r[n+1]+r[n+i]+r[n+i+1]>>2}n.push(s)}return n})}})}var oh=null,sh=!1,ch=Float32Array.from({length:256},(e,t)=>(t/180)**2);function lh(e,t,n,r,i){let a=e>t?e>n?e:n:t>n?t:n;if(a<8e-4)return 0xff000000;let o=Math.floor(Math.min(1,Math.sqrt(a))*26+C(r,i))/26,s=a>1?Math.min(.75,(a-1)*.3)*255:0,c=o*o/a*255,l=Math.min(255,n*c+s),u=Math.min(255,t*c+s),d=Math.min(255,e*c+s);return(255<<24|l<<16|u<<8|d)>>>0}var uh=(e,t)=>{let n=w(e,t,()=>{}),r=n.getContext(`2d`);if(!r)throw Error(`Canvas 2D is not available`);let i=r.createImageData(n.width,n.height);return{canvas:n,ctx:r,image:i,pixels:new Uint32Array(i.data.buffer)}},dh=class{lens;colours;fog=34;air=`#000000`;sheen=[0,0,0];dark=1/0;deep=`#2a2450`;hidden={x:0,y:0,w:0,h:0};gloss=1;level=0;#e;#t;#n=1;#r=new Float32Array(18);#i=[0,0,0];#a;#o=[0,0,0];#s={end:-1,lamps:-1,homes:-1,sky:-1,main:-1,accent:-1};#c;#l;#u;#d=!1;#f=0;#p;#m;#h;constructor(e,t,n=[]){this.lens=e,this.colours=t;let[r,i,a,o]=[6,7,8,9].map(e=>n[e]??`#e8dccb`),s=[`#ffffff`,...Array.from({length:sm},(e,t)=>n[t]??`#e8dccb`),r,i,a,`#5a4660`,..._m.map((e,t)=>n[10+t]??e),o];this.#a=Float32Array.from(s.flatMap(e=>c(e).map(e=>e/255)));let{w:l,h:u,hz:d}=e;sh||(oh??=ah()),this.#p=+!!oh,this.#e=[lp,lp,up].map(e=>Array.from({length:dp},(t,n)=>new Uint32Array((cp>>n)*(e>>n)))),this.#t=[0,1,2].map(()=>Array.from({length:dp},(e,t)=>new Uint16Array(cp>>t))),this.#c=uh(l,u),this.#l=uh(l>>1,u>>1),this.#u=uh(l>>1,u-d>>1),this.#m=new Float32Array(this.#u.pixels.length),this.#h=new Float32Array(this.#u.pixels.length)}tubes(e,t){let n=[];for(let r=Math.floor(e/op);r*op<t;r++)for(let i of[0,1])for(let a of rm[i]){let o=Math.max(e,r*op+a.from+.25),s=Math.min(t,r*op+a.to-.25);s>o&&n.push({side:i,from:o,to:s,accent:am(a,i)===1})}return n}light(e,t=this.colours){let n=this.#s;(t!==this.colours||Object.keys(e).some(t=>Math.abs(e[t]-n[t])>.012+n[t]*.03))&&(this.colours=t,this.#s={...e},this.#n=this.#n%65e3+1,mp.forEach((t,n)=>{let[r,i,a]=c(this.colours[t]);this.#r.set([r/255*e[t],i/255*e[t],a/255*e[t]],n*3)}),this.#i=[0,1,2].map(e=>this.#r[9+e]*.5+this.#r[e]*.16))}#g(e,t,n){if(!oh)return;let r=this.#t[e][t],i=this.#n-r[n];if(i===0||r[n]&&i>0&&i<4&&(n+this.#f)%3)return;r[n]=this.#n;let a=oh[e],o=a.across>>t,s=this.#e[e][t],c=this.#r,[l,u,d,f,p,m]=a.light.map(e=>e[t]),h=a.albedo,{paint:g}=a,_=this.#a;for(let r=0,i=n*o;r<o;r++,i++){let o=(n<<t)*a.across+(r<<t);if(e<2&&!h[o]){s[i]=0;continue}let v=g[o]*3,y=ch[l[i]],b=ch[u[i]],x=ch[d[i]],S=ch[f[i]],C=ch[p[i]],w=ch[m[i]];s[i]=lh((y*c[0]+b*c[3]+x*c[6]+S*c[9]+C*c[12]+w*c[15])*_[v],(y*c[1]+b*c[4]+x*c[7]+S*c[10]+C*c[13]+w*c[16])*_[v+1],(y*c[2]+b*c[5]+x*c[8]+S*c[11]+C*c[14]+w*c[17])*_[v+2],r,n)}}#_(e){let t=this.dark===1/0?1:T((this.dark-e)/7,.05,1);return Math.round(256*Math.exp(-e/this.fog)*t)}draw(e){if(!oh)return;this.#p=Math.min(1,this.#p+.05),this.#f=(this.#f+1)%3;let{w:t,h:n,vx:r,focal:i,x:a,y:o,z:l}=this.lens,u=Math.round(this.lens.hz),{pixels:d,image:f,canvas:p}=this.#c;d.fill(0);let[m,h,g]=c(this.air);this.#o=[m/255,h/255,g/255];let _=e=>{let t=1-e/256;return Math.round(g*t)<<16|Math.round(h*t)<<8|Math.round(m*t)};for(let e=0;e<t;e++){let c=(e+.5-r)/i,f=c<0?0:1,p=((f?ap:ip)-a)/c;if(!(p<fp))continue;let m=Math.min(4,Math.max(0,Math.floor(Math.log2(p/i*Math.sqrt(p/6)/sp)+.35))),h=lp>>m,g=Math.floor(s(p+l,op)/sp)>>m;this.#g(f,m,Math.min(g,(cp>>m)-1));let v=this.#e[f][m],y=this.#_(p),b=_(y),x=sp*(1<<m),S=p/i/x,C=Math.max(0,Math.ceil(u-(lp*sp-o)*i/p)),w=Math.min(n-1,Math.floor(u+o*i/p)),T=(o+(u-C-.5)*p/i)/x,E=Math.min(g,(cp>>m)-1)*h,D=w;for(let n=C,r=C*t+e;n<=w;n++,r+=t,T-=S){let e=v[E+(T<0?0:T>=h?h-1:T|0)];e&&(n<D&&(D=n),d[r]=(0xff000000|((e&0xff00ff)*y>>>8&0xff00ff)+((e&65280)*y>>>8&65280)+b)>>>0)}this.#v(e,c,p,D,f)}for(let e=u+1;e<n;e++){let n=o*i/(e+.5-u);if(n>fp)continue;let c=Math.min(4,Math.max(0,Math.floor(Math.log2(n/i*Math.sqrt(Math.max(1,n/o))/sp)+.1))),f=up>>c,p=Math.min(Math.floor(s(n+l,op)/sp)>>c,(cp>>c)-1);this.#g(2,c,p);let m=this.#e[2][c],h=this.#_(n),g=_(h),v=sp*(1<<c),y=Math.max(0,Math.ceil(r+(ip-a)*i/n)),b=Math.min(t-1,Math.floor(r+(ap-a)*i/n)),x=n/i/v,S=(a+(y+.5-r)*n/i-ip)/v,C=p*f;for(let n=y,r=e*t+y;n<=b;n++,r++,S+=x){let e=m[C+(S<0?0:S>=f?f-1:S|0)];d[r]=(0xff000000|((e&0xff00ff)*h>>>8&0xff00ff)+((e&65280)*h>>>8&65280)+g)>>>0}}this.#c.ctx.putImageData(f,0,0),e.globalAlpha=this.#p,e.drawImage(p,0,0),e.globalAlpha=1}#v(e,t,n,r,i){let{w:a,focal:o,y:s,z:c}=this.lens,l=Math.round(this.lens.hz),{pixels:u}=this.#c,d=Math.abs(i?ap:ip),f=n+c,p=r;for(let r=Math.floor(f/op);r*op<f+fp;r++)for(let f of rm[i]){let m=r*op+f.from-c;if(m<=n||m>fp)continue;if(Math.abs(t*m)-d>13)return;let h=Math.max(0,Math.ceil(l-(f.top-.1-s)*o/m));if(h>=p)continue;let g=this.#_(m)/256,_=(1+(f.id*5+i*2)%sm)*3,v=1-g;for(let n=h;n<p;n++){let r=s+(l-n)*m/o,i=(_p(t*m*1.1+f.id,r*.6)*.3+.75)*(n-h<2?1.2:1);u[n*a+e]=lh(this.#i[0]*this.#a[_]*i*g+this.#o[0]*v,this.#i[1]*this.#a[_+1]*i*g+this.#o[1]*v,this.#i[2]*this.#a[_+2]*i*g+this.#o[2]*v,e,n)}p=h}}shine(e,t,n){if(!oh)return;let{vx:r,hz:i,focal:a,x:o,y:l,z:u}=this.lens,{canvas:d,image:f,pixels:p}=this.#l,{hidden:m}=this,h=d.width,g=d.height;this.#d=!this.#d;{let e=t.filter(e=>e.power>.01).map(e=>{let[t,r,i]=c(e.color),a=e.aim?Math.hypot(e.aim.x,e.aim.y,e.aim.z):1;return{...e,r:t/255*e.power,g:r/255*e.power,b:i/255*e.power,near:1/(e.reach*e.reach),cut:(e.power/.005-1)*e.reach*e.reach,blocks:n.map(t=>{let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r)||1;return{body:t,nx:n/i,nz:r/i,far:i}}).sort((e,t)=>e.far-t.far).slice(0,4),aim:e.aim?{x:e.aim.x/a,y:e.aim.y/a,z:e.aim.z/a,edge:e.aim.edge}:null}});if(!e.length)p.fill(0);else for(let t=+!!this.#d;t<h;t+=2){for(let e=0,n=t;e<g;e++,n+=h)p[n]=0;let n=(t*2+1-r)/a,c=n<0?0:1,d=Math.min(fp,((c?ap:ip)-o)/n),f=t*2>m.x&&t*2+2<m.x+m.w?Math.ceil(m.y/2):g,_=Math.floor((m.y+m.h)/2);for(let r=0;r<g;r++){r===f&&(r=_);let m=(i-r*2-1)/a,g=m<0?-l/m:1/0,v=g<d,y=v?g:d;if(y>60)continue;let b=o+n*y,x=v?0:l+m*y;if(x>=lp*sp)continue;let S=oh[v?2:c],C=s(y+u,op)/sp|0,w=v?(b-ip)/sp|0:x/sp|0;if(w<0||w>=S.across)continue;let T=Math.min(C,1199)*S.across+w,E=S.albedo[T];if(!E)continue;let D=S.along[T]/63,O=S.rise[T]/63,k=1/Math.sqrt(1+D*D+O*O),A=v?O*k:c?-k:k,j=v?k:O*k,M=D*k,N=y+u,P=0,F=0,I=0;for(let t of e){let e=t.x-b,n=t.y-x,r=t.z-N,i=e*e+n*n+r*r;if(i>t.cut)continue;let a=Math.sqrt(i)+.02,o=(A*e+j*n+M*r)/a;if(o<=0)continue;let s=o*E/255/(1+i*t.near);if(t.aim){let i=-(t.aim.x*e+t.aim.y*n+t.aim.z*r)/a;if(i<t.aim.edge)continue;s*=Math.min(1,(i-t.aim.edge)*9)}for(let i of t.blocks){let a=-(e*i.nx+r*i.nz);if(a<=i.far)continue;let o=i.far/a,c=t.x-e*o-i.body.x,l=t.z-r*o-i.body.z,u=(t.y-n*o)/i.body.height;if(u<0||u>1.3)continue;let d=(c*i.nz-l*i.nx)/i.body.height;if(d>-.6&&d<.6&&i.body.solid(d,u)){s*=.07;break}}P+=s*t.r,F+=s*t.g,I+=s*t.b}if(P+F+I>.002){let e=Math.exp(-y/this.fog),n=S.paint[T]*3;p[r*h+t]=lh(P*e*this.#a[n],F*e*this.#a[n+1],I*e*this.#a[n+2],t,r)}}}this.#l.ctx.putImageData(f,0,0)}e.globalCompositeOperation=`lighter`,e.drawImage(d,0,0,h*2,g*2),e.globalCompositeOperation=`source-over`}touch(e,t,n,r=3){let{width:i,height:a}=this.#u.canvas,o=Math.round(e/2),s=Math.round((t-this.lens.hz)/2),c=Math.max(1,Math.round(r*(.3+s/a*1.4))),l=Math.max(1,Math.round(c*.4));for(let e=-l;e<=l;e++)for(let t=-c;t<=c;t++){let r=o+t,u=s+e;if(r<1||u<1||r>=i-1||u>=a-1)continue;let d=1-(t/(c+.5))**2-(e/(l+.5))**2;d>0&&(this.#m[u*i+r]-=n*d)}}water(e,t,n){if(!oh)return;let{w:r,h:i,vx:a,focal:o,x:l,z:u}=this.lens,d=Math.round(this.lens.hz),{canvas:f,image:p,pixels:m}=this.#u,h=f.width,g=f.height,_=T(this.level*9),v=Math.max(.1,this.lens.y-this.level);{let e=this.#m,r=this.#h;if(this.#d)for(let t=1;t<g-1;t++)for(let n=1,i=t*h+1;n<h-1;n++,i++)r[i]=(2*e[i]-r[i]+(e[i-1]+e[i+1]-2*e[i])*.34+(e[i-h]+e[i+h]-2*e[i])*.11)*.974;this.#d&&(this.#m=r,this.#h=e);let i=this.#m,d=n.filter(e=>e.power>.02&&e.z-u>.5).map(e=>{let t=pp(this.lens,e.x,e.y,e.z),[n,r,i]=c(e.color);return{x:t.x,down:(e.y-this.level*2+this.lens.y)*o/(e.z-u),size:t.scale,power:Math.min(2,e.power),r:n/255,g:r/255,b:i/255}}),f=oh[2];for(let e=+!!this.#d;e<g;e+=2){let n=e*h,r=e*2+1.5,c=v*o/r,p=Math.max(0,1-r/(o*.6))**3,y=c+u,b=.05*T(r/14+.25),x=(.35+r*.012)*(.35+_*1.5),S=Math.min(s(this.lens.y*o/r+u,op)/sp|0,1199)*up;for(let _=0;_<h;_++,n++){let C=_*2+1,w=Math.abs(C-a)/Math.abs((C<a?ip:ap)-l),E=1;if(r<=v*w||this.level<.01){if(r<=this.lens.y*w){m[n]=0;continue}let e=(l+(C-a)*this.lens.y/r-ip)/sp|0;E=f.wet[S+T(e,0,299)]/255}let D=(C-a)*c/o+l,O=_>0&&_<h-1&&e>0&&e<g-1,k=(O?i[n+1]-i[n-1]:0)+Math.sin(D*1.3+y*2.1-t.t*1.3)*.02*x,A=(O?i[n+h]-i[n-h]:0)+(Math.sin(y*5.2+D*.8+t.t*1.6)*.5+Math.sin(y*11-D*2.7+t.t*2.3)*.3)*b*x,j=C+k*(16+r*.4),M=r+A*(20+r*.5),N=j<a?0:1,P=Math.min(fp,((N?ap:ip)-l)/((j-a)/o||1e-4)),F=M*P/o-v+this.level,I=0,L=0,R=0,z=(.2+p*.8)*E*this.gloss;if(F>0&&F<lp*sp){let e=Math.min(4,1+Math.max(0,Math.floor(Math.log2(P/9)))),t=Math.min(Math.floor(s(P+u,op)/sp)>>e,(cp>>e)-1);this.#g(N,e,t);let n=lp>>e,r=this.#e[N][e][t*n+Math.min(n-1,F/sp>>e)],i=this.#_(P+c*.3)/65280*z*1.25;I=(r&255)*i,L=(r>>8&255)*i,R=(r>>16&255)*i}F>=rm[N][0].top&&(I+=this.sheen[0]*z*(.25+p),L+=this.sheen[1]*z*(.25+p),R+=this.sheen[2]*z*(.25+p));for(let e of d){let t=(j-e.x)/(2+e.size*.09+r*.05),n=(M-e.down)/(12+e.size*.4+r*.35),i=e.power*E*.8/(1+(t*t+n*n)*2.4)**2;i<.004||(I+=i*e.r,L+=i*e.g,R+=i*e.b)}m[n]=lh(I,L,R,_,e)}}this.#u.ctx.putImageData(p,0,0)}if(this.level>.01){e.globalAlpha=_*.94,e.fillStyle=this.deep;for(let t=0;t<r;t+=2){let n=Math.round(d+v*Math.abs(t+1-a)/Math.abs((t<a?ip:ap)-l));e.fillRect(t,n,2,i-n)}e.globalAlpha=1}e.globalCompositeOperation=`lighter`,e.drawImage(f,0,d,h*2,g*2),e.globalCompositeOperation=`source-over`}},fh=(e,t,n)=>i(T((e-t)/(n-t))),ph=new Map,mh=(e,t,n)=>w(e,t,r=>{let i=r.createImageData(e,t),a=new Uint32Array(i.data.buffer);for(let r=0,i=0;r<t;r++)for(let t=0;t<e;t++,i++)a[i]=n(t,r);r.putImageData(i,0,0)});function hh(e,t,n,r,i,a){let o=T(Math.round(r/6)*6,6,240);if(a<.01||t<-o||n<-o||t>e.canvas.width+o)return;let s=`${i}${o}`,l=ph.get(s);if(!l){let[e,t,n]=c(i).map(e=>e/255);l=mh(o*2,o*2,(r,i)=>{let a=Math.hypot(r+.5-o,i+.5-o)/o,s=a>1?0:(1-a)**2*(.16/(.05+a*a)+.12)*.42;return lh(e*s,t*s,n*s,r,i)}),ph.set(s,l)}e.globalCompositeOperation=`lighter`;for(let r=Math.min(2.5,a);r>0;r--)e.globalAlpha=Math.min(1,r),e.drawImage(l,Math.round(t)-o,Math.round(n)-o);e.globalAlpha=1,e.globalCompositeOperation=`source-over`}function gh(e,t,n,r,i,a,o=0){if(a<.02)return;let s=`shaft${i}`,l=ph.get(s);if(!l){let[e,t,n]=c(i).map(e=>e/255);l=mh(150,160,(r,i)=>{let a=i/160,o=Math.abs(r-75)/(4+a*70),s=o>1?0:(1-o*o)*(1-a)**1.3*(.08+.12/(.25+a*3));return lh(e*s,t*s,n*s,r,i)}),ph.set(s,l)}e.save(),e.globalCompositeOperation=`lighter`,e.globalAlpha=Math.min(1,a),e.imageSmoothingEnabled=!1,e.transform(1,0,o,1,Math.round(t),Math.round(n)),e.drawImage(l,-r*.42,0,r*.84,r),e.restore()}function _h(e,t,n,r){let i=0,a=0,o=0;for(let s of e){if(s.power<.02)continue;let e=t-s.x,l=n-s.y,u=r-s.z,d=e*e+l*l+u*u,f=s.power/(1+d/(s.reach*s.reach));if(s.aim){let t=Math.hypot(s.aim.x,s.aim.y,s.aim.z),n=(s.aim.x*e+s.aim.y*l+s.aim.z*u)/(t*Math.sqrt(d)+.01);f*=T((n-s.aim.edge)*9,.04,1)}let[p,m,h]=c(s.color);i+=p/255*f,a+=m/255*f,o+=h/255*f}return[i,a,o]}var eg=(e,t,n,r=9)=>{let i=Math.max(e,t,n,.001),a=(Math.round(T(Math.sqrt(i))*r)/r)**2/i*255,o=e=>Math.round(Math.min(255,e*a));return`rgb(${o(e)} ${o(t)} ${o(n)})`},tg=class{list=[];ambient=[0,0,0];heat=[`#fff0c8`,`#ffb04a`,`#e0561c`,`#6e1f10`];#e=Y(77);add(e,t,n,r,i=0){let a=this.#e,o={kind:e,x:t,y:n,z:r,vx:(a()-.5)*i,vy:a()*i*.7,vz:(a()-.5)*i,turn:a()*d,roll:a()*d,spin:(a()-.5)*6,life:e===`spark`?.5+a()*.9:e===`ember`?1.5+a()*3:1/0,size:e===`paper`?.7+a()*.6:1,tint:null};return this.list.push(o),this.list.length>420&&this.list.shift(),o}burst(e,t,n,r,i){for(let a=0;a<r;a++)this.add(`spark`,e,t,n,i*(.4+this.#e()))}step(e,t,n,r){let{dt:i,flow:a,t:o}=e;for(let e=this.list.length-1;e>=0;e--){let s=this.list[e],c=pp(t,s.x,s.y,s.z),l=a.at(c.x,c.y),u=c.scale>0?1/Math.max(28,c.scale):0,d=s.kind===`paper`?3.4:s.kind===`ember`?2.4:.5,f=Math.sin(o*.7+s.z*.35)*.5+Math.sin(o*1.9+s.x*1.3+s.z)*.3,p=n.x*(.7+f)+l.x*u*1.6,m=n.z*(.8+f*.5),h=-l.y*u*1.6+(s.kind===`ember`?.9:Math.max(0,f)*Math.hypot(n.x,n.z)*.45);if(s.vx+=(p-s.vx)*Math.min(1,d*i),s.vz+=(m-s.vz)*Math.min(1,d*i),s.vy+=(h-s.vy)*Math.min(1,d*i)-(s.kind===`paper`?2.6:s.kind===`spark`?9.8:0)*i,s.kind===`paper`){s.vx+=Math.sin(s.turn)*Math.max(0,-s.vy)*i*3;let e=Math.hypot(s.vx,s.vy,s.vz);s.turn+=s.spin*i*(.2+e*.4),s.roll+=s.spin*.7*i*(.2+e*.4)}else s.life-=i;s.x+=s.vx*i,s.y+=s.vy*i,s.z+=s.vz*i;let g=r+.02;s.y<g&&(s.y=g,s.kind===`spark`?(s.vy*=-.35,s.vx*=.6,r>.05&&(s.life=0)):(s.vy=Math.max(0,s.vy),s.vx*=1-Math.min(1,i*5),s.vz*=1-Math.min(1,i*5),s.turn+=(Math.round(s.turn/Math.PI)*Math.PI-s.turn)*Math.min(1,i*9))),(s.x<-5.4+.1||s.x>6.5)&&(s.vx*=-.3),s.x=T(s.x,ip+.1,ap-.1),(s.life<=0||s.z<t.z-1||s.z>t.z+45)&&this.list.splice(e,1)}}draw(e,t,n,r,i){for(let o of this.list){let s=o.z-t.z;if(s<r||s>=i||s<1.1)continue;let l=pp(t,o.x,o.y,o.z);if(l.x<-40||l.x>t.w+40||l.y<-40||l.y>t.h+40)continue;if(o.kind!==`paper`){let n=T(o.life/(o.kind===`spark`?.7:2)),r=this.heat[n>.75?0:n>.45?1:n>.2?2:3],i=pp(t,o.x-o.vx*.022,o.y-o.vy*.022,o.z-o.vz*.022);J(e,i.x,i.y,l.x,l.y,r);continue}let u=.105*o.size*l.scale,d=.148*o.size*l.scale,f=Math.cos(o.turn),p=Math.sin(o.turn),m=o.y<.05?.2:Math.cos(o.roll),h=f*u,g=p*u*(o.y<.05?.25:.7),_=-p*d*.8,v=(Math.abs(m)<.15?.15:m)*d,y=_h(n,o.x,o.y,o.z),b=o.tint?c(o.tint):[255,250,238],[x,S,C]=y.map((e,t)=>(e*.6+this.ambient[t])*b[t]/255),w=.9+.3*Math.abs(Math.cos(o.turn*.7+o.roll)),E=o.tint?.88:.72,D=l.x,O=l.y,k=(e,t)=>[D+h*e+_*t,O+g*e+v*t];if(u<1.4?(e.fillStyle=eg(x*w,S*w,C*w),e.fillRect(Math.round(D),Math.round(O),1,Math.max(1,Math.round(Math.abs(v))))):(a(e,[k(-1,-1),k(0,-1.12),k(0,.9),k(-1,1)],eg(x*w,S*w,C*w)),a(e,[k(0,-1.12),k(1,-1),k(1,1),k(0,.9)],eg(x*w*E,S*w*E,C*w*E))),!o.tint&&u>5&&Math.abs(v)>4){let t=eg(x*w*.35,S*w*.35,C*w*.35);for(let n=-.7;n<.75;n+=.28){let[r,i]=k(-.75,n),[a,o]=k(n>.5?.1:.72,n);J(e,r,i,a,o,t)}}}}},ng=class{#e;#t=Y(31);constructor(e){let t=this.#t;this.#e=Array.from({length:e},()=>({x:ip+t()*(ap-ip),z:1.1+t()**1.5*17,y:t()*9,speed:8+t()*3,pushed:0}))}draw(e,t,n,r,i,a,o,s){let l=Math.round(this.#e.length*T(i)),[u,d,f]=c(o).map(e=>e/255);for(let i=0;i<l;i++){let o=this.#e[i];o.y-=o.speed*t.dt;let c=o.x+o.pushed,l=pp(n,c+n.x,o.y,n.z+o.z),p=t.flow.at(l.x,l.y);if(o.pushed+=p.x/Math.max(40,l.scale)*1.6*t.dt+a*t.dt,o.y<0){l.y>n.hz+2&&l.y<n.h&&l.x>0&&l.x<n.w&&s(l.x,l.y,l.scale),o.y=7+this.#t()*3,o.x=ip-1+this.#t()*(ap-ip+2),o.pushed=0;continue}if(l.x<0||l.x>n.w||l.y>n.h||l.y<-20)continue;let[m,h,g]=_h(r,c+n.x,o.y,n.z+o.z),_=o.z<2?.55:.8,v=(a+p.x/Math.max(40,l.scale)*1.6)/o.speed,y=Math.min(26,l.scale*.24);e.globalAlpha=T(.34+(m+h+g)*.4,0,.85)*_,J(e,l.x,l.y,l.x-v*y,l.y-y,eg(m*.5+u*.9,h*.5+d*.9,g*.5+f*.9))}e.globalAlpha=1}},rg=new Map,ig={chrome:[.9,.74,1],glass:[.72,.52,1],tyre:[.3,.16,.44]};function ag(e,t,n,r){for(let i=0;i<t.length-1;i++){let a=t[i],o=t[i+1],s=r((a.x+o.x)/2,(a.y+o.y)/2);for(let t=0;t<n;t++)J(e,a.x,a.y+t,o.x,o.y+t,s)}}function og(e,t,n,r,i){return mh(e,t,(a,o)=>{let s=Math.hypot((a-n)/e,(o-r)/t*.8),c=T((s-.3)*1.5)*i;return Math.round(Math.floor(c*12+C(a,o))/12*255)<<24>>>0})}var sg=new Map;function cg(e,t,n,r,i){let o=n.z-t.z;if(o<1.2||o>60)return;let s=pp(t,n.x,0,n.z),{scale:l}=s;if(s.x<-l*4||s.x>t.w+l*4)return;let u=s.y-n.tall*.62*l,d=i*l*.12;e.globalAlpha=T(1.35-o/55);for(let[t,n,i]of[[0,0,.13],[.55,-.9,.07],[.6,.85,.07]])a(e,[[s.x-i*l,s.y-(s.y-u)*t],[s.x+i*l,s.y-(s.y-u)*t],[s.x+n*l+d+i*.5*l,u-.3*l],[s.x+n*l+d-i*.5*l,u-.3*l]],r.trunk);let f=function(e,t){let n=e+t,r=sg.get(n);if(!r){let i=c(e).map(e=>e/255),a=c(t).map(e=>e/255);r=mh(132,96,(e,t)=>{let n=(e+.5)/132-.5,r=(t+.5)/96-.48,o=_p(e*.06+3,t*.075+8),s=_p(e*.24,t*.24+40);if(.5-Math.hypot(n,r*1.06)+(o-.5)*.34+(s-.5)*.16<.05)return 0;let c=_p(e*.09+9,t*.11+2)-_p(e*.09+9.3,t*.11+2.5),l=T(.84+c*.7-n*.3-r*.6+(s-.5)*.3,.5,1.2),u=_p(e*.17+70,t*.17+5)>.78?a:i,d=Math.max(0,l-1)*.7;return lh(u[0]*l+d,u[1]*l+d,u[2]*l+d,e,t)}),sg.set(n,r)}return r}(r.flower,r.leaf);e.imageSmoothingEnabled=!1;for(let[t,r,a,o]of[[.9,.35,.72,.3],[-1,.25,.78,.15],[.05,-.5,1,0]]){let c=T((n.grow-o)/.7);if(c<=0)continue;let d=3.5*a*l*(.35+.65*c),p=d*.72;e.drawImage(f,Math.round(s.x+(t+i*(.1+a*.08))*l-d/2),Math.round(u+(r-.35)*l-p/2),Math.round(d),Math.round(p))}e.globalAlpha=1,hh(e,s.x,u-.3*l,14+l*2.2,r.flower,n.grow*.3)}function lg(e,t,n,r,i,s,c){let l=n.z-t.z;if(l<1.6||l>44)return;let u=Array.from({length:27},(e,r)=>{let i=r/26,a=Math.sin(s*1.1+n.z+i*5)*.05;return pp(t,ip+(ap-ip)*i,n.high-Math.sin(i*Math.PI)*(n.sag+a),n.z)}),{scale:d}=u[0];e.globalAlpha=T(1.3-l/40),ag(e,u,1,()=>r.cord);for(let l=0;l<26;l++){let f=u[l];if(f.x<-20||f.x>t.w+20||f.y<-40)continue;let p=r.flags[l%r.flags.length];if(l%2==0){let t=.3*d,i=(Math.sin(s*2.3+l*1.7+n.z)*.1+c(f.x,f.y))*d;t<1.5?o(e,f.x,f.y,1,2,p):(a(e,[[f.x,f.y],[f.x+t,f.y+1],[f.x+t/2+i,f.y+.42*d]],p),a(e,[[f.x+t/2,f.y],[f.x+t,f.y+1],[f.x+t/2+i,f.y+.42*d]],D(p,r.cord,.3)))}else{let t=T(i*1.6-l/26*.6),n=Math.max(1,Math.round(.05*d));o(e,f.x-n/2,f.y+1,n,n+1,t>.5?`#ffffff`:D(p,r.cord,.5)),t>.05&&hh(e,f.x,f.y+2,9+d*.22,r.bulb,t)}}e.globalAlpha=1}var ug={duki:{ink:`#160a28`,main:`#b96aff`,accent:`#ff6f94`,shadow:`#8a2be2`},record5202:{ink:`#0a1030`,main:`#5cf0ff`,accent:`#c86aff`,shadow:`#5a3cff`},divierto:{ink:`#2a1024`,main:`#ffa03c`,accent:`#ff5c96`,shadow:`#e8483f`},bunny:{ink:`#2a1040`,main:`#ff6a8a`,accent:`#5ce8f0`,shadow:`#ff3f6e`},feid:{ink:`#04180f`,main:`#3cff6a`,accent:`#d8ff3c`,shadow:`#0f9a3c`}},dg=[`#c98a62`,`#8f5638`,`#e0a880`,`#a86a46`,`#7a4630`],fg=[`#2a1826`,`#3a2030`,`#241420`];function pg(e,t){let{ink:n,main:r,accent:i,shadow:a}=e,o=D(`#ffffff`,r,.08),s=D(n,r,.34),c=[i,o,r,a,s,D(r,`#ffffff`,.45)][t%6],l=[o,a,s,o,i,s][t%6];return{outfit:[`hood`,`hair`,`cap`,`coat`,`hair`,`cap`][t%6],cloth:c,trousers:l,shirt:t%2?o:r,shoes:t%3?o:i,skin:dg[t*2%dg.length],hair:fg[t%fg.length],short:t%2==1,seed:t}}function mg(e,t,n,r=1,i=1){if(r<.03)return;let a=D(`#1a1026`,n,T(r)),o=D(n,`#ffffff`,.75*T(r));for(let n=1;n<t.length;n++){let r=t[n-1],s=t[n];for(let t=-i;t<=i;t++)J(e,r.x,r.y+t,s.x,s.y+t,a);J(e,r.x,r.y,s.x,s.y,o)}let s=Math.max(1,Math.floor(t.length/5));for(let a=0;a<t.length;a+=s)hh(e,t[a].x,t[a].y,12+i*10,n,r*.4)}var hg=new Map;function gg(e,t,n,r=1){let{ink:i,main:a}=n,{x:s,y:c,w:l,h:u}=t;o(e,s-6,c-6,l+12,u+12,D(i,`#000000`,.3));let d=D(i,a,.4+.6*T(r));o(e,s-5,c-5,l+10,3,d),o(e,s-5,c+u+2,l+10,3,d),o(e,s-5,c-5,3,u+10,d),o(e,s+l+2,c-5,3,u+10,d);let f=D(a,`#ffffff`,.7*T(r));o(e,s-4,c-4,l+8,1,f),o(e,s-4,c+u+3,l+8,1,f),o(e,s-4,c-4,1,u+8,f),o(e,s+l+3,c-4,1,u+8,f),o(e,s,c,l,u,`#000000`)}var _g=class{street;figure;tall;x;z;shown=1;gloom=0;#e=1;#t={x:0,y:0};#n=99;constructor(e,t){this.street=e,this.x=t.x,this.z=t.z,this.tall=t.tall??1.75;let n=pp(e.lens,this.x,0,this.z);this.figure=new R({...t,planted:!0,x:n.x,foot:n.y,height:this.tall*n.scale})}get visible(){let{x:e}=this.#t,t=this.figure.height*this.#e;return this.shown>0&&this.#n>1&&e>-t*.6&&e<this.street.lens.w+t*.6}step({f:e,beat:t},n,r={}){let{lens:i}=this.street;this.#n=this.z-i.z;let a=pp(i,this.x,0,this.z);if(this.#t=a,!this.visible)return;let o=this.tall*a.scale,s=Math.min(o,210);this.#e=o/s,this.figure.place(a.x,a.y,s);let c=r.goal;this.figure.update(e,t,n,{...r,goalX:c===void 0?void 0:a.x+(c-this.x)*(s/this.tall),ground:{x:this.x/this.tall,z:-this.z/this.tall},eye:{side:(a.x-i.vx)/o,down:(a.y-i.hz)/o,rise:this.tall/this.#n}}),this.x+=(this.figure.x-a.x)*this.tall/s}draw(e,t){if(!this.visible)return;let{street:n}=this,{x:r,y:i}=this.#t,{lamps:a,power:o}=t(this),s=1-Math.exp(-this.#n/(n.street.fog*.9));e.save(),this.#e>1.01&&(e.imageSmoothingEnabled=!1,e.translate(Math.round(r),Math.round(i)),e.scale(this.#e,this.#e),e.translate(-Math.round(r),-Math.round(i))),e.globalAlpha=T((this.#n-1)/.8),this.figure.draw(e,{lights:a,ambient:o,rim:.55,sky:D(n.colours.sky,`#ffffff`,.45),shade:n.look.shade,fog:n.street.air,haze:T(s*.9,0,.7),wet:n.street.level>.02?.4:.14,shadow:n.street.level>.02?.25:.5,contact:n.street.level>.1?0:n.street.level>.02?.6:1}),e.restore()}get caster(){return{x:this.x,z:this.z,height:this.tall,solid:(e,t)=>this.figure.covers(e,t)}}},e_=class{stage;look;lens;street;near;track=0;aside=-1.5;depth=9.5;powers={end:1,lamps:1,homes:1,sky:1,main:1,accent:1};lamps=[];things=[];casters=[];bits=new tg;wind={x:.4,z:-.2};rain=0;dusk=0;bulbs=0;shake=new h(0,21,.13);hits=[];#e;#t=new Map;cables=[];constructor(e,t){this.stage=e,this.look=t;let{w:n,h:r,wide:i}=e,{vx:a,hz:o,focal:s,near:c,eye:l}=i?t.view.wide:t.view.tall;this.lens={w:n,h:r,vx:Math.round(n*a),hz:Math.round(r*o),focal:r*s,x:0,y:l,z:0},this.near=c,this.#e=l,this.street=new dh(this.lens,t.colours,t.paints),this.street.fog=t.fog,this.street.air=t.air,this.street.deep=t.water}beside(e,t){return(e*this.lens.w-this.lens.vx)*t/this.lens.focal}unproject(e,t,n){let{vx:r,hz:i,focal:a,x:o,y:s,z:c}=this.lens;return{x:o+(e-r)*n/a,y:s+(i-t)*n/a,z:c+n}}move(e,t){let{camera:n}=e,{w:r,h:a}=this.stage,o=T(n.dolly,-.2,1),s=i(T(o*1.5)),c=this.shake.to(0,e.dt);return this.lens.x=n.x/r*9+this.aside*s+Math.sin(e.t*.21)*.05,this.lens.y=T(this.#e-n.y/a*7+t*.03+c*.05,this.street.level+.22,2),this.lens.z=this.track+o*this.depth,Math.max(0,o)}#n=[];get colours(){let e=Math.round(T(this.dusk)*20),{colours:t,later:n}=this.look;return this.#n[e]??={end:D(t.end,n.colours.end,e/20),lamps:D(t.lamps,n.colours.lamps,e/20),homes:D(t.homes,n.colours.homes,e/20),sky:D(t.sky,n.colours.sky,e/20),main:D(t.main,n.colours.main,e/20),accent:D(t.accent,n.colours.accent,e/20)}}glow(e,t){let{lens:n,powers:r,colours:i,street:a}=this;for(let o of a.tubes(n.z+1.2,n.z+60).reverse()){let a=o.side?ap-.3:ip+.3,s=(o.from+o.to)/2,c=(o.accent?r.accent:r.main)*(.8+.2*Math.sin(t*.8-s*.24))*Math.exp(-(o.from-n.z)/46),l=Array.from({length:5},(e,t)=>pp(n,a,eh,o.from+(o.to-o.from)*t/4));mg(e,l,o.accent?i.accent:i.main,T(c),+(l[2].scale>20))}}signs(e,t){let{lens:n,powers:r,colours:i}=this,a=Math.floor(n.z/48);for(let s=a+1;s>=a;s--)for(let a of c_){let c=s*48+a.z,l=c-n.z;if(l<2||l>44)continue;let u=pp(n,a.side?ap-.95:ip+.95,a.y,c),d=.62*u.scale;if(d<2||u.x<-d*2||u.x>n.w+d*2)continue;let f=a.accent?i.accent:i.main,p=T((a.accent?r.accent:r.main)*Math.exp(-l/50)*1.2)*(.86+.14*Math.sin(t*.8-a.z));o(e,u.x-d,u.y-d*1.25,d*2,d*2.5,this.look.night.ink);let m=[[-1,-1.25],[1,-1.25],[1,1.25],[-1,1.25],[-1,-1.25]],h=+(d>13),g=([e,t])=>({x:u.x+e*d,y:u.y+t*d});mg(e,m.map(g),f,p,0),mg(e,a.shape.map(g),a.accent?i.main:i.accent,p,h),hh(e,u.x,u.y,16+d*2.4,f,p*.7)}}dress(e,t){let{lens:n}=this,r=Math.ceil((n.z+1.6-4)/8);for(let i=r+4;i>=r;i--)lg(e,n,{z:i*8+4,high:6+i%2*.7,sag:1.05},{flags:this.look.flags,cord:r_,bulb:this.colours.lamps},T(this.bulbs*2-(i-r)*.18),t.t,(e,n)=>T(t.flow.at(e,n).x/260,-.4,.4)+this.wind.x*.07)}hang(e,t){let{lens:n,street:r}=this,i=this.colours.lamps;this.cables.length=0;let a=Math.ceil((n.z+1-8)/16);for(let e of this.#t.keys())(e<a-1||e>a+5)&&this.#t.delete(e);for(let s=a+3;s>=a;s--){let a=s*16+8,c=pp(n,.6,7.1,a),l=this.#t.get(s);l||(l={swing:new h(0,2.1,.09)},this.#t.set(s,l));let u=a-n.z,d=t.flow.at(c.x,c.y);l.swing.kick((T(d.x/160,-2,2)+this.wind.x*.25*Math.sin(t.t*.9+s*2))*t.dt*2);let f=l.swing.to(0,t.dt),p=.6+f*.8,m=pp(n,p,6.4,a),g=this.powers.lamps*Math.exp(-u/(r.fog*1.6)),_=(e,t,r)=>Array.from({length:9},(i,o)=>{let s=o/8;return pp(n,e+(t-e)*s,7.5-Math.sin(s*Math.PI)*r,a)}),v=c.scale>34?2:1,y=()=>r_;ag(e,[..._(ip,.6,.1).slice(0,8),c],v,y),ag(e,[c,..._(.6,ap,.1).slice(1)],v,y),ag(e,[c,m],1,y);let b=.2*m.scale;o(e,m.x-b,m.y-b*.9,Math.max(2,b*2),Math.max(1,b*.7),D(this.look.night.ink,this.look.night.main,.3)),o(e,m.x-b*.5,m.y-b*1.5,Math.max(1,b),Math.max(1,b*.7),D(this.look.night.ink,this.look.night.main,.2)),g>.02&&(o(e,m.x-b*.7,m.y-b*.2,Math.max(1,b*1.4),Math.max(1,b*.35),g>.3?`#ffffff`:i),hh(e,m.x,m.y,26+m.scale*1.1,i,Math.min(1.1,g*.55)),gh(e,m.x,m.y,m.scale*5.4,i,g*.3,f*.3)),this.cables.push({x:p,y:6.4,z:a,color:i,power:g*.9,reach:4.2})}}shade=e=>{let{figure:t,gloom:n}=e,r=t.height/e.tall,{lens:i,powers:a,colours:o,look:s}=this,c=[],l=(n,i)=>{let a=Math.min(1.7,n.power*i);if(n.aim){let t=e.x-n.x,r=1-n.y,i=e.z-n.z,o=Math.hypot(n.aim.x,n.aim.y,n.aim.z)*Math.hypot(t,r,i);a*=T(((n.aim.x*t+n.aim.y*r+n.aim.z*i)/o-n.aim.edge)*9)}c.push({x:t.x+(n.x-e.x)*r,y:t.foot-n.y*r,z:(e.z-n.z)*r,color:n.color,power:a,reach:n.reach*r})};for(let e of this.lamps)l(e,1.1);for(let e of this.cables)l(e,.8);for(let e of[-1,1])c.push({x:t.x+e*2.8*r,y:t.foot-2.3*r,z:-1.1*r,color:e<0?o.main:o.accent,power:(e<0?a.main:a.accent)*1.15,reach:4*r,cast:e<0});let u={x:t.x+(i.vx-t.x)*.3-1.8*r,y:t.foot-2.6*r,z:3*r,color:D(o.sky,`#ffffff`,.62),power:.62,reach:5.4*r,cast:!1},d=e=>e.power/(1+(Math.hypot(e.x-t.x,e.y-t.foot+r,e.z)/e.reach)**2);return{lamps:[u,...c.sort((e,t)=>d(t)-d(e)).slice(0,2)].map(e=>n?{...e,power:e.power*(1-n)}:e),power:s.ambient*a.sky*(1-n*.6)}}},t_=class{at=0;#e=1.1;#t=-1;#n=0;step(e){if(this.#n+=e.dt,e.beats!==this.#t){let t=e.beats-this.#t;this.#t>=0&&t>0&&t<4&&this.#n>.2&&(this.#e+=(T(t/this.#n,.8,3)-this.#e)*.25),this.#t=e.beats,this.#n=0}if(!e.playing)return this.at/2;this.at+=this.#e*e.dt;let t=s(e.beats+this.#n*this.#e-this.at+.5,1)-.5;return this.at+=t*Math.min(1,e.dt*1.5),this.at/2}},n_=[{x:2.6,z:6.4},{x:-2.7,z:9.5},{x:1.2,z:15}],r_=`#4a2f72`,i_=Array.from({length:11},(e,t)=>{let n=t/10*Math.PI*2-Math.PI/2,r=t%2?.3:.74;return[Math.cos(n)*r,Math.sin(n)*r]}),a_=Array.from({length:19},(e,t)=>{let n=t/18*Math.PI*2;return[Math.sin(n)**3*.72,-(13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n))*.045]}),o_=[[-.55,.62],[-.2,.5],[-.2,-.75],[.6,-.95],[.6,.3],[.25,.42]],s_=[[.25,-.95],[-.5,.1],[.1,.1],[-.25,.95],[.55,-.2],[-.05,-.2],[.25,-.95]],c_=[{side:0,z:10.8,y:5.6,accent:!0,shape:o_},{side:1,z:9.4,y:3.1,accent:!0,shape:a_},{side:0,z:16.5,y:6.1,accent:!1,shape:a_},{side:1,z:19,y:3.4,accent:!1,shape:s_},{side:0,z:25,y:5.2,accent:!0,shape:i_},{side:0,z:37,y:5.8,accent:!1,shape:s_},{side:1,z:40,y:4,accent:!0,shape:i_}].sort((e,t)=>t.z-e.z);(function(){if(oh||sh||typeof Worker>`u`)return;sh=!0;let e=new Worker(new URL(new URL(`barrio-street.worker-D5OrUmCS.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),t=t=>{oh=t,e.terminate()};e.addEventListener(`message`,({data:e})=>t(e)),e.addEventListener(`error`,()=>t(ah()))})();var l_=e=>{let t=-1/0,n=[null,null];return r=>{let{w:a,h:s,wide:l}=r,{look:u}=e,d=new e_(r,u),{lens:f,street:p,bits:g}=d,_=e.open(d),v=td(r);p.hidden=v;let[y,b,x]=(l?u.view.wide:u.view.tall).moon,S=D(u.night.main,`#ffffff`,.12),E=[u.sky,u.later.sky].map(e=>({...function(e,t,n){let r=e.w+80,a=Math.round(e.hz)+6,o=0,s=()=>!0;return{canvas:w(r,a,l=>{let u=l.createImageData(r,a),d=new Uint32Array(u.data.buffer),f=e=>c(e).map(e=>e/255),[p,m,h]=[t.high,t.middle,t.low].map(f),[g,_,v,y]=[t.cloud,t.shade,t.ink,t.sun].map(f),b=e.vx+40,x=e.focal/420,S=t.sunUp*250,w=[0,0,0],E=()=>{for(let a=0,s=o*r;a<r;a++,s++){let r=(e.hz-o)/x,c=(a-b)/x,l=T(r/270),u=em(a*.009+n,o*.014)*2.4,f=e=>em(c*.011+u+n,(r+e)*.03+u*.5+12),E=f(0),D=i(T((E-.47)*5.5)),O=T(.5+(E-f(-9))*5),k=Math.hypot(c+16,r-S),A=1/(1+k*k/3400),j=k<15?1:T((17-k)/2);for(let e=0;e<3;e++){let t=l<.42?h[e]+(m[e]-h[e])*i(l/.42):m[e]+(p[e]-m[e])*i((l-.42)/.58),n=_[e]+(g[e]-_[e])*O;w[e]=t+(n-t)*D*.85+y[e]*A*.5,w[e]+=(y[e]*1.3-w[e])*j*(1-D*.5)}let M=c-24,N=r<62?4.2-r*.022:(70-r)*.35,P=r<14+tm(Math.floor(a/7),3)*20;if(Math.abs(M)<N||P){let e=P&&tm(Math.floor(c/2)+300,Math.floor(r/3))>.84&&r%3<1.6,t=e?.1:P?.34:M<-N*.2?.45:.24;for(let n=0;n<3;n++)w[n]=e?y[n]*.95:v[n]*(1-t)+w[n]*t}if(!t.steps)d[s]=lh(w[0],w[1],w[2],a,o);else{let e=Math.max(w[0],w[1],w[2],.001),n=Math.floor(Math.sqrt(e)*t.steps+C(a,o))/t.steps,r=n*n/e;d[s]=lh(w[0]*r,w[1]*r,w[2]*r,0,0)}}};s=e=>{let t=performance.now()+e;for(;o<a&&performance.now()<t;o++)E();return o===a&&l.putImageData(u,0,0),o===a}}),paint:s}}(f,e,4),ready:!1,shown:0})),O=(e,t)=>{if(e.ready||!e.paint(t))return;e.ready=!0;let n=e.canvas.getContext(`2d`);n&&function(e,t,n,r,i){let a=Math.round(r),o=`${i}${a}`,s=hg.get(o);if(!s){let e=a*6,[t,n,r]=c(i).map(e=>e/255);s=w(e,e,i=>{let o=i.createImageData(e,e),s=new Uint32Array(o.data.buffer);for(let i=0,o=0;i<e;i++)for(let c=0;c<e;c++,o++){let l=(c+.5-e/2)/a,u=(i+.5-e/2)/a,d=Math.hypot(l,u);if(d<1){let e=T((_p(l*2.1+9,u*2.1+4)-.5)*1.9),a=1-e*.16-d**6*.1,f=.7-e*.3;s[o]=lh((t+(1-t)*f)*a,(n+(1-n)*f)*a,(r+(1-r)*f)*a,c,i)}else if(d<3){let e=((3-d)/2)**2.2*.75;e>C(c,i)*.95+.03&&(s[o]=(Math.round(70+e*110)<<24|Math.round(r*255)<<16|Math.round(n*255)<<8|Math.round(t*255))>>>0)}}i.putImageData(o,0,0)}),hg.set(o,s)}e.drawImage(s,Math.round(t)-a*3,Math.round(n)-a*3)}(n,y*a+40,b*s,x*s,S)},k=performance.now()-t>1e3,A=n.map(e=>k?null:e);g.heat=[`#ffffff`,u.night.accent,u.night.main,u.night.shadow];let j=og(a,s,f.vx,f.hz,.16),M=new m(a,s),N=new ng(l?330:210),P=new t_,F=Y(9),I={x:0,y:0,power:new h(0,6,1)},L=new h(0,5,.8),R=0,z=0,B=0,V=0;p.sheen=c(u.sky.low).map(e=>e/255*.8);let H=(e,t,n)=>{for(let n of[t.x+t.w*.2,t.x+t.w*.8])o(e,n,0,2,t.y-5,r_);gg(e,t,u.night,n)};return{screen:v,draw(e,r){R+=r.dt,z++,t=performance.now(),V+=((r.playing?r.level:0)-V)*Math.min(1,r.dt*2);let l=i(T(R/4)),m=d.move(r,L.to(r.bass,r.dt));d.lamps=[],d.things=[],d.casters=[],d.wind={x:.4,z:-.2};let h=P.step(r),x=r.progress-B;B=R<.1||Math.abs(x)<.004?r.progress:B+x*(1-Math.exp(-r.dt*4)),_({f:r,p:B,since:R,beat:h,loud:V,walk:m});let{powers:C}=d,w={end:C.end*(.72+.28*i(T(R/3))),homes:C.homes*i(T((R-.6)/2.4)),lamps:C.lamps*i(T((R-.6)/2.4)),sky:C.sky*(.8+.2*l),main:C.main*(.55+.45*i(T(R/1.6))),accent:C.accent*(.35+.65*i(T((R-.5)/1.8)))};d.powers=w;let{mouse:U}=r,W=I.power.to(U.here?.26+U.charge*.9:0,r.dt);I.x+=(U.x-I.x)*Math.min(1,r.dt*9),I.y+=(U.y-I.y)*Math.min(1,r.dt*9);let G=d.unproject(I.x,I.y,d.near*.72);W>.02&&d.lamps.push({x:T(G.x,ip+.3,ap-.3),y:Math.max(.15,G.y),z:G.z,color:u.lantern,power:W,reach:2.6});for(let e of d.hits){let t=e.y>f.hz+3?(f.y-p.level)*f.focal/(e.y-f.hz):40,n=Math.abs(((e.x<f.vx?ip:ap)-f.x)/((e.x-f.vx)/f.focal||.001)),r=d.unproject(e.x,e.y,Math.min(t,n,16));g.burst(r.x,Math.max(p.level+.05,r.y),r.z,26,4),t<n&&p.touch(e.x,e.y,3.4,9),d.shake.kick(1.6)}d.hits.length=0,p.level>.02&&U.here&&U.y>f.hz&&p.touch(U.x,U.y,U.speed*1.4,4),U.release>.3&&d.shake.kick(6*U.release);let K=Math.round(T(d.dusk)*40)/40;p.air=D(u.air,u.later.air,K),e.fillStyle=p.air,e.fillRect(0,0,a,s);let q=pp(f,f.x,f.y,f.z+1e3);E.forEach((t,i)=>{if(i&&K===0)return O(t,1.5);let a=A[i];(a||i||!k||z>2)&&O(t,a?2.5:4);let o=Math.round(q.x-f.vx)-40-Math.round(f.x*2),s=i?K:1;a&&(e.globalAlpha=s,e.drawImage(a,o,0,t.canvas.width,t.canvas.height)),t.ready&&(t.shown=Math.min(1,t.shown+r.dt*3),t.shown===1&&(A[i]=null),n[i]=t.canvas,e.globalAlpha=s*t.shown,e.drawImage(t.canvas,o,0))}),e.globalAlpha=1;let{colours:J}=d;p.light(w,J),g.ambient=c(J.sky).map(e=>.3+e/255*w.sky*.5),p.draw(e),hh(e,f.vx-12,f.hz-8,s*.3,u.colours.end,w.end*.4);let ee=z%2==0;(!k||z>1)&&p.shine(e,d.lamps,d.casters);let Y=pp(f,0,0,f.z+d.near);d.lamps.push({x:(v.x+v.w/2-Y.x)/Y.scale+f.x,y:Math.max(1.6,(Y.y-v.y-v.h)/Y.scale),z:f.z+d.near-.4,color:`#9fb4d8`,power:r.playing?.12+r.mid*.1:.06,reach:1.7});let te=d.lamps,ne={...d.unproject(y*a,b*s,40),color:S,power:.9,reach:9};(!k||z>2)&&p.water(e,r,[...te,...d.cables,{x:.3,y:5,z:f.z+48,color:J.end,power:w.end*.8,reach:9},ne]),d.glow(e,h),d.signs(e,h),d.hang(e,r),d.dress(e,r),g.step(r,f,d.wind,p.level);let X=[...te,{x:.6,y:6.4,z:f.z+8,color:J.lamps,power:w.lamps,reach:4},{x:0,y:3,z:f.z+22,color:J.end,power:w.end*.5,reach:9}],re=[...d.things].sort((e,t)=>t.z-e.z),ie=60,ae=!1,oe=()=>{ae||(ae=!0,e.globalCompositeOperation=`lighter`,e.globalAlpha=.55,M.draw(e,u.mist),e.globalAlpha=1,e.globalCompositeOperation=`source-over`,e.drawImage(j,0,0),r.title(e))};for(let t of re){let n=t.z-f.z;g.draw(e,f,X,n,ie),ie=n,n<d.near+.6&&oe(),t.draw(e)}oe(),g.draw(e,f,X,0,ie);for(let e of n_){let t=e.z+Math.ceil((f.z+1.5-e.z)/16)*16,n=pp(f,e.x,p.level,t);if(n.x<0||n.x>a||n.y>s)continue;let i=.5+Math.sin(r.t*.6+e.x)*.3+r.bass*.9;for(let e=0;e<2;e++)M.pour(n.x+(F()-.5)*n.scale*1.5,n.y-F()*n.scale*.5,i*r.dt*(p.level>.1?.3:.85),9+F()*n.scale*.4)}ee&&M.step(r.dt*2,r.flow,{rise:24,fade:.42});let se=d.rain;se>.01&&N.draw(e,r,f,X,se,d.wind.x,J.sky,(t,n,r)=>{p.touch(t,n,.1+r*.0012,1),r>40&&o(e,t-1,n-1,3,1,u.mist[u.mist.length-1])}),H(e,v,.78+V*.4)},poke(e,t){d.hits.push({x:e,y:t})}}}};function u_(e,t,n=!0){t.visible&&(e.things.push({z:t.z,draw:n=>t.draw(n,e.shade)}),n&&e.casters.push(t.caster))}var d_=512,f_=256,p_=null,m_=()=>p_??B(h_());function*h_(){if(p_)return p_;for(let e=0;e<g_;e++){let t=Math.sin((e+__)*127.1)*43758.5453;e1[e]=t-Math.floor(t)}yield;for(let e=0;e<=c1;e++){let t=(e/c1*2)**1.12*1.2;l1[e]=t<.7?t:.7+.3*(1-Math.exp(-(t-.7)/.3))}for(let e=0,t=0;e<16;e++)for(let n=0;n<=c1;n++,t++)p1[t]=Math.min(o1-1,l1[n]*(o1-1)+d1[e]|0)*s1,m1[t]=Math.min(s1-1,l1[n]*(s1-1)+d1[e]|0);yield;let e=new Float32Array(d_*f_),t=(e,t,n)=>{let r=Math.sin(e*91.7+t*271.3+n*57.1)*43758.5453;return r-Math.floor(r)},n=.5;for(let r=0;r<6;r++){let a=64>>r,o=d_/a,s=f_/a,c=Float32Array.from({length:o*s},(e,n)=>t(n%o,n/o|0,r));for(let t=0;t<f_;t++){t%8==0&&(yield);let r=Math.floor(t/a),l=i(t/a-r),d=r*o,f=(r+1)%s*o;for(let r=0;r<d_;r++){let s=Math.floor(r/a),p=i(r/a-s),m=(s+1)%o,h=u(c[d+s],c[d+m],p),g=u(c[f+s],c[f+m],p);e[t*d_+r]+=n*u(h,g,l)}}n*=.5}return p_=e,e}var g_=8192,__=-2048,e1=new Float64Array(g_);function t1(e){let t=Math.floor(e),n=t-__;if(!(n>=0&&n<8191))return _(e);let r=e-t;return e1[n]+(e1[n+1]-e1[n])*(r*r*(3-2*r))}var n1=(e,t,n)=>i(T((n-e)/(t-e))),r1=e=>e>=1?0:(1-e)*(1-e)*(.6+e*1.2)+.4*T(1.5-e*4),i1=.6,a1=.52,o1=32,s1=18,c1=1024,l1=new Float32Array(1025),u1=e=>l1[e<=0?0:e>=2?c1:e*c1*.5|0],d1=Float32Array.from({length:16},(e,t)=>C(t&3,t>>2)*.9+.05),f1=1025,p1=new Uint16Array(16*f1),m1=new Uint16Array(16*f1),h1=(e,t)=>{let n=T(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n)),i=c(e[r]),a=c(e[r+1]);return i.map((e,t)=>u(e,a[t],n-r))};function g1(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);if(!r)throw Error(`Canvas 2D is not available`);let i=r.createImageData(e,t);return{canvas:n,ctx:r,image:i,pixels:new Uint32Array(i.data.buffer)}}var _1=class{w;h;cool;warm;solid;fore=!1;sea=0;#e=0;near;nearLow=0;nearHigh=-1;behind=!1;close;#t;#n=-1;#r=new Uint32Array(4096);#i=0;#a=new Uint32Array(576);#o;#s;#c=0;#l=-1;#u=0;#d=-1;constructor(e,t,n,r){this.w=e,this.h=t,this.cool=new Float32Array(e*t),this.warm=new Float32Array(e*t),this.solid=new Uint8Array(e*t),this.near=new Float32Array(e*t),this.close=new Float32Array(e*t),this.#t=t,this.#o=g1(e,t),this.#s=g1(e,t);for(let e=0;e<o1;e++)for(let t=0;t<s1;t++){let i=h1(r,t/17),a=Math.min(1,t/17*1.3),[o,s,c]=h1(n,e/31).map((e,t)=>{let n=e+(i[t]-e)*a;return Math.round(255-(255-n)*(255-e*a*.22)/255)});this.#a[e*s1+t]=(255<<24|c<<16|s<<8|o)>>>0}}color(e,t=0){let n=Math.round(T(e)*31);return(e=>`#${((e&255)<<16|e&65280|e>>16&255).toString(16).padStart(6,`0`)}`)(this.#a[n*s1+Math.round(T(t)*17)])}clear(){this.warm.fill(0),this.solid.fill(0),this.nearHigh>=this.nearLow&&this.near.fill(0,this.nearLow*this.w,(this.nearHigh+1)*this.w),this.nearLow=this.h,this.nearHigh=-1,this.#i=0,this.#u=this.#c,this.#d=this.#l,this.#l>=this.#c&&this.#s.pixels.fill(0,this.#c*this.w,(this.#l+1)*this.w),this.#c=this.h,this.#l=-1}leave(){this.#n>=this.#t&&this.close.fill(0,this.#t*this.w,(this.#n+1)*this.w),this.#t=this.h,this.#n=-1}pool(e,t,n,r,i,a=1){let{w:o,h:s}=this,c=Math.max(0,Math.ceil(n-r*a)),l=Math.min(s-1,Math.floor(n+r*a)),u=Math.max(0,Math.ceil(t-r)),d=Math.min(o-1,Math.floor(t+r));for(let s=c;s<=l;s++){let c=(s-n)/a;for(let n=u;n<=d;n++){let a=1-((n-t)*(n-t)+c*c)/(r*r);a>0&&(e[s*o+n]+=a*a*a*i)}}}rest(e,t,n,r,i){if(i<=.02)return;let{w:a,h:o,close:s}=this,c=Math.max(0,Math.ceil(t-r)),l=Math.min(o-1,Math.floor(t+r)),u=Math.max(0,Math.ceil(e-n)),d=Math.min(a-1,Math.floor(e+n));c<this.#t&&(this.#t=c),l>this.#n&&(this.#n=l);for(let o=c;o<=l;o++){let c=(o-t)/r,l=c*c;for(let t=u,r=o*a+u;t<=d;t++,r++){let a=(t-e)/n,o=a*a+l;if(o>=1)continue;let c=r1(Math.sqrt(o))*i;c>s[r]&&(s[r]=c)}}}press(e,t,n,r,i){let{w:a,h:o,cool:s,warm:c,solid:l}=this,u=Math.max(0,Math.ceil(t-r),this.sea),d=Math.min(o-1,Math.floor(t+r)),f=Math.max(0,Math.ceil(e-n)),p=Math.min(a-1,Math.floor(e+n));for(let o=u;o<=d;o++){let u=(o-t)/r,d=u*u;for(let t=f,r=o*a+f;t<=p;t++,r++){let a=(t-e)/n,o=a*a+d;if(o>=1||l[r]===2)continue;let u=r1(Math.sqrt(o))*i;s[r]*=1-u*i1,c[r]*=1-u*a1}}}put(e,t,n,r=0){let i=e|0,a=t|0;if(i<0||a<0||i>=this.w||a>=this.h)return;let o=a*this.w+i;this.behind&&this.solid[o]===2||(this.cool[o]=n,this.warm[o]=r,this.fore&&t<this.sea?(this.solid[o]!==3&&this.#f(o),this.solid[o]=3):this.solid[o]=1)}#f(e){if(this.#i===this.#r.length){let e=new Uint32Array(this.#r.length*2);e.set(this.#r),this.#r=e}this.#r[this.#i++]=e}stroke(e,t,n,r,i,a=0){let o=Math.max(1,Math.ceil(Math.max(Math.abs(n-e),Math.abs(r-t))));for(let s=0;s<=o;s++){let c=s/o;this.put(e+(n-e)*c,t+(r-t)*c,i,a)}}spark(e,t,n,r=0){let i=e|0,a=t|0;if(i<0||a<0||i>=this.w||a>=this.h)return;a<this.#c&&(this.#c=a),a>this.#l&&(this.#l=a);let o=u1(n)*31+.5|0,s=u1(r)*17+.5|0;this.#s.pixels[a*this.w+i]=this.#a[o*s1+s]}get whole(){return this.#e%8==0}show(e,t=1,n){let{w:r,h:i}=this,a=c1*.5*t,o=this.whole?void 0:n;this.#e++;for(let e=0;e<i;e++)o&&e>o.y+2&&e<o.y+o.h-3?(this.#p(e,0,o.x+2,a),this.#p(e,o.x+o.w-3,r,a)):this.#p(e,0,r,a);this.#o.ctx.putImageData(this.#o.image,0,0),e.drawImage(this.#o.canvas,0,0)}#p(e,t,n,r){let{w:i,cool:a,warm:o}=this,{pixels:s}=this.#o,c=this.#a,l=(e&3)*4*f1,u=l+4*f1,d=l+(t&3)*f1;for(let f=e*i+t,p=e*i+n;f<p;f++){let e=a[f]*r|0,t=o[f]*r|0;e>>>0>c1&&(e=e<0?0:c1),t>>>0>c1&&(t=t<0?0:c1),s[f]=c[p1[d+e]+m1[d+t]],(d+=f1)===u&&(d=l)}}raise(){let{solid:e,w:t}=this,n=this.#o.pixels,r=this.#s.pixels;for(let i=0;i<this.#i;i++){let a=this.#r[i];if(e[a]!==3)continue;r[a]=n[a];let o=a/t|0;o<this.#c&&(this.#c=o),o>this.#l&&(this.#l=o)}}showFront(e){let{w:t}=this,{canvas:n,image:r,ctx:i}=this.#s,a=Math.min(this.#c,this.#u),o=Math.max(this.#l,this.#d)+1-a;if(o<=0||(i.putImageData(r,0,0,0,a,t,o),this.#l<this.#c))return;let s=this.#l+1-this.#c;e.drawImage(n,0,this.#c,t,s,0,this.#c,t,s)}},e0=class{w;h;wide;screen;hz=0;high;truck=0;walk=0;shore;far;#e;#t;#n=1;#r=0;constructor(e,t,n,r,i=n?3.4:1.4){this.w=e,this.h=t,this.wide=n,this.screen=r,this.high=this.#t=i;let a=r.y+r.h+Math.round(t*(n?.045:.02));this.shore=a+Math.round(t*(n?.085:.018)),this.#e=e*(n?.8:1.3),this.far=this.high*this.#e/(this.shore-a),this.hz=a,this.#n=this.#e,this.#r=e/2}aim({camera:e}){let t=T(e.dolly,-.2,1.05);this.walk=t*(this.wide?6.4:3.6),this.high=this.#t*(1-T(t)*.44-e.y/this.h/3.4),this.truck=e.x/this.w*26,this.#n=this.#e*(1-this.walk/this.far),this.hz=Math.round(this.shore-this.high*this.scale(this.far)),this.#r=this.w/2+this.truck*this.scale(this.far)}scale(e){return this.#n/Math.max(.6,e-this.walk)}x(e,t){return this.#r+(e-this.truck)*this.scale(t)}y(e,t){return this.hz+(this.high-e)*this.scale(t)}depth(e,t=0){return this.walk+(this.high-t)*this.#n/Math.max(.5,e-this.hz)}worldX(e,t){return(e-this.#r)/this.scale(t)+this.truck}},t0=0,n0=1,r0=2,i0=3,a0=4,o0=5,s0=6;function c0(e,t,n,r,i){if(t>1.1&&t>i+.36)return 0;let a=Math.abs(e)-1.43,o=Math.sqrt(a*a+(t-.35)*(t-.35)),s=T((Math.abs(n)-.6)*5),c=T(1-(t-i)/.36);if(r===r0||r===i0)return Math.max(c,T((t-.42)/.24));if(c=Math.max(c,T(1-Math.abs(o-.42)/.27)*s,T((.6-t)/.34)),e>-1.7&&e<1.15){let e=r===n0?(t-.9)/.2:Math.abs(t-.91)/.15;c=Math.max(c,T(1-e)*.8)}return c*c*(3-2*c)}var l0=null,u0=(e,t)=>({px:new Float32Array(e),py:new Float32Array(e),pd:new Float32Array(e),wx:new Float32Array(e),wy:new Float32Array(e),wz:new Float32Array(e),nx:new Float32Array(e),ny:new Float32Array(e),nz:new Float32Array(e),high:new Float64Array(e),scale:new Float64Array(e),close:new Float64Array(t),order:[]}),d0=u0(0,0),f0=class{paint;coral;x=0;z=20;yaw=0;lift=0;roll=0;pitch=0;wheels=0;lamps=1;tails=.5;constructor(e=.3,t=0){this.paint=e,this.coral=t,l0||(l0=function(){let e=[],t=[],n=(e,n,r,i,a)=>{t.push([e,n,r,a],[e,r,i,a])},r=(r,i)=>{let a=e.length,o=r[0].length;for(let t of r)e.push(...t);for(let e=0;e+1<r.length;e++)for(let t=0;t+1<o;t++){let r=a+e*o+t;n(r,r+1,r+o+1,r+o,i(e,t))}for(let n of[0,r.length-1]){let r=a+n*o,i=e.length,[s]=e[r];e.push([s,.55,0]);for(let e=0;e+1<o;e++)t.push([r+e,r+e+1,i,t0])}},i=(e,t)=>[...e.map(([e,n])=>[t,e,n]),...[...e].reverse().map(([e,n])=>[t,e,-n])];r([[-2.36,.72,.36,.8],[-2.26,.83,.27,.94],[-1.7,.88,.22,.98],[-1,.9,.19,.95],[0,.9,.18,.92],[.9,.9,.19,.9],[1.5,.88,.21,.84],[2.1,.84,.23,.74],[2.34,.74,.28,.62]].map(([e,t,n,r])=>i([[n,t*.86],[n+.1,t*.97],[n+(r-n)*.55,t],[r-.09,t*.985],[r-.02,t*.9],[r+.02,t*.45]],e)),(e,t)=>t===0||t===10?s0:t0),r([[-1.55,.8,.62,.95],[-.86,.79,.56,1.27],[-.42,.79,.57,1.33],[-.34,.79,.57,1.335],[.16,.79,.57,1.31],[1.02,.8,.6,.91]].map(([e,t,n,r])=>i([[.9,t],[Math.max(.91,r-.06),n+(t-n)*.18],[r,n*.86],[r+.02,n*.4]],e)),(e,t)=>e===2?t0:e===0||e===4?t===0||t===6?t0:n0:t===0||t===6?n0:t0);let a=(n,r,i,a,o=1,s=.33)=>{let c=e.length;e.push([n,s,r]);for(let t=0;t<14;t++){let a=t/14*d;e.push([n+Math.cos(a)*i,s+Math.sin(a)*i*o,r])}for(let e=0;e<14;e++)t.push([c,c+1+e,c+1+(e+1)%14,a])};for(let e of[-1.42,1.44])for(let t of[-1,1])a(e,t*.9,.42,r0,1,.37),a(e,t*.925,.33,r0),a(e,t*.935,.24,i0);let o=(t,r,i,a,o,s)=>{let c=e.length;e.push([t,r,a],[t,r,o],[t,i,o],[t,i,a]),n(c,c+1,c+2,c+3,s)};for(let e of[-1,1])o(2.365,.47,.6,e*.36,e*.68,a0),o(-2.375,.62,.72,e*.3,e*.7,o0);o(2.36,.33,.4,-.5,.5,s0),o(-2.372,.4,.5,-.24,.24,s0);let s=e.map(()=>[0,0,0]);for(let[n,r,i,a]of t){let[t,o,c]=e[n],[l,u,d]=e[r],[f,p,m]=e[i],h=(u-o)*(m-c)-(d-c)*(p-o),g=(d-c)*(f-t)-(l-t)*(m-c),_=(l-t)*(p-o)-(u-o)*(f-t),v=(t+l+f)/3,y=(o+u+p)/3-.6,b=(c+d+m)/3;h*v*.3+g*y+_*b<0&&([h,g,_]=[-h,-g,-_]),a===a0&&([h,g,_]=[.01,0,0]),a===o0&&([h,g,_]=[-.01,0,0]);for(let e of[n,r,i])s[e][0]+=h,s[e][1]+=g,s[e][2]+=_}for(let e of s){let t=Math.hypot(...e)||1;e[0]/=t,e[1]/=t,e[2]/=t}return{points:e,normals:s,faces:t}}(),d0=u0(l0.points.length,l0.faces.length))}hull(){return{x:this.x,z:this.z,yaw:this.yaw,long:4.7,wide:1.8}}world(e,t,n){let r=Math.cos(this.yaw),i=Math.sin(this.yaw),a=t+this.lift+e*this.pitch+n*this.roll;return[this.x+e*r-n*i,a,this.z+e*i+n*r]}beams(){if(this.lamps<.02)return[];let e=Math.cos(this.yaw),t=Math.sin(this.yaw);return[-.52,.52].map(n=>{let[r,i,a]=this.world(2.4,.54,n);return{x:r,y:Math.max(.3,i),z:a,dx:e,dz:t,power:this.lamps,fire:!0}})}#e=new Float64Array(3072);#t=0;#n={x:0,y:0,s:0,split:0};#r=0;draw(e,t,n,r){if(this.z-t.walk<3)return;let i={x:t.x(this.x,this.z),y:t.y(0,this.z),s:t.scale(this.z),split:0},a=this.#n;n.t-this.#r<r&&this.#t&&Math.abs(i.s/a.s-1)<.02?this.#i(e,Math.round(i.x-a.x),Math.round(i.y-a.y)):(this.#r=n.t,this.#t=0,this.#o(t),this.#s(e,t,n,!0),i.split=this.#t,this.#s(e,t,n,!1),this.#n=i)}#i(e,t,n){let{w:r,h:i,cool:a,warm:o,solid:s}=e,c=this.#e,{split:l}=this.#n;for(let e=0;e<this.#t;e+=3){let u=c[e]%r+t,d=Math.floor(c[e]/r)+n;if(u<0||d<0||u>=r||d>=i)continue;let f=d*r+u;if(e>=l)a[f]=c[e+1],o[f]=c[e+2],s[f]=1;else for(let t=f;t<=f+r&&t<a.length;t+=r)for(let n=t;n<=t+ +(u+1<r);n++)a[n]=a[n]*.25+c[e+1],o[n]=o[n]*.4+c[e+2]}}#a(e,t,n){let r=this.#e,i=this.#t;i+3>r.length&&((r=new Float64Array(r.length*2)).set(this.#e),this.#e=r),r[i]=e,r[i+1]=t,r[i+2]=n,this.#t=i+3}#o(e){if(!l0)return;let{points:t,normals:n,faces:r}=l0,{px:i,high:a,pd:o,wx:s,wy:c,wz:l,nx:u,ny:d,nz:f,close:p,order:m}=d0,h=Math.cos(this.yaw),g=Math.sin(this.yaw);for(let r=0;r<t.length;r++){let[p,m,_]=t[r],v=this.x+p*h-_*g,y=m+this.lift+p*this.pitch+_*this.roll,b=this.z+p*g+_*h;s[r]=v,c[r]=y,l[r]=b,a[r]=y,i[r]=e.x(v,b),o[r]=1/Math.max(.5,b-e.walk),d0.scale[r]=e.scale(b);let[x,S,C]=n[r];u[r]=x*h-C*g,d[r]=S,f[r]=x*g+C*h}m.length=r.length;for(let e=0;e<r.length;e++){let[t,n,i]=r[e];p[e]=o[t]+o[n]+o[i],m[e]=e}m.sort((e,t)=>p[t]-p[e])}#s(e,t,n,r){if(!l0)return;let{w:i,h:a,cool:o,warm:s,near:c,solid:l}=e,{faces:u}=l0,{px:d,py:f,high:p,scale:m,pd:h,wx:g,wy:_,wz:v,nx:y,ny:b,nz:x,order:S}=d0,C=Math.cos(this.yaw),w=Math.sin(this.yaw);for(let e=0;e<l0.points.length;e++){let i=r?2*n.level-p[e]:p[e];f[e]=t.hz+(t.high-i)*m[e]}let{screen:E,far:D}=t,O=t.worldX(E.x,D),k=t.worldX(E.x+E.w,D),A=t.high+(t.hz-E.y)/t.scale(D),j=t.high+(t.hz-E.y-E.h)/t.scale(D),M=n.level,N=r?.6:1,P=a,F=-1;for(let e of S){let[p,m,S,E]=u[e],I=Math.max(0,Math.floor(Math.min(d[p],d[m],d[S]))),L=Math.min(i-1,Math.ceil(Math.max(d[p],d[m],d[S]))),R=Math.max(0,Math.floor(Math.min(f[p],f[m],f[S]))),z=Math.min(a-1,Math.ceil(Math.max(f[p],f[m],f[S]))),B=(d[m]-d[p])*(f[S]-f[p])-(f[m]-f[p])*(d[S]-d[p]);if(Math.abs(B)<.01)continue;let V=1/B;R<P&&(P=R),z>F&&(F=z);for(let e=r?R&-2:R;e<=z;e+=r?2:1){let a=r?Math.round(Math.sin(e*.9+n.t*3.1)*n.rough*2.4*(.4+(e-R)*.02)):0,u=e+.5,P=f[p]-u,F=f[m]-u,z=f[S]-u;for(let u=r?I&-2:I;u<=L;u+=r?2:1){let f=u+.5,I=((d[m]-f)*z-F*(d[S]-f))*V,L=((d[S]-f)*P-z*(d[p]-f))*V,R=1-I-L;if(I<-.001||L<-.001||R<-.001)continue;let B=u+a;if(B<0||B>=i)continue;let H=_[p]*I+_[m]*L+_[S]*R;if(H<M-.02&&!r||r&&H<M)continue;let U=h[p]*I+h[m]*L+h[S]*R+(E>=a0?4e-4:0),W=e*i+B;if(U<=c[W]-(E===i0?4e-4:0))continue;let G=0,K;if(E===a0){let e=T(-w*1.2+.1);G=.12+this.lamps*(.25+e*.75),K=this.lamps*(.5+e*.5)}else if(E===o0)K=.16+this.tails*.36;else{let r=g[p]*I+g[m]*L+g[S]*R,i=v[p]*I+v[m]*L+v[S]*R,a=y[p]*I+y[m]*L+y[S]*R,o=b[p]*I+b[m]*L+b[S]*R,s=x[p]*I+x[m]*L+x[S]*R,c=Math.sqrt(a*a+o*o+s*s)||1;a/=c,o/=c,s/=c;let l=r-t.truck,d=H-t.high,f=i-t.walk,h=Math.sqrt(l*l+d*d+f*f);l/=h,d/=h,f/=h;let _=l*a+d*o+f*s;_>0&&(a=-a,o=-o,s=-s,_=-_);let N=l-2*_*a,P=d-2*_*o,F=f-2*_*s,z=(1+_)*(1+_)*(1+_),B;if(F>.04){let e=(D-i)/F,t=r+N*e,a=H+P*e,o=Math.min(t-O,k-t),s=Math.min(a-j,A-a),c=T(Math.min(o,s)/2+.6);B=n.glow*.5*Math.exp(-Math.abs(P)*5)*(P>-.03?1:.15),B+=c*n.screen*.62+n.flash*.35*T(P+.2)}else B=n.day*(.12+T(P)*.5);let V=F>.04?Math.exp(-Math.abs(P-.12)*3.2):T(P)*.3,U=n.heat*V*(.3+z*.7),W=(O+k)/2-r,q=9-H,J=D-i,ee=Math.sqrt(W*W+q*q+J*J),Y=T((a*W+o*q+s*J)/ee);if(K=U*(E===n0?.9:.6),E===n0)G=.12+B*(.6+z*.9);else if(E===r0)G=.05+B*.1,K=0;else if(E===i0)G=.1+(Math.sin(Math.atan2(H-.33-this.lift,r-this.x)*5+this.wheels)>.1?.3+B*.4:0);else if(E===s0)G=.1+B*.2;else{let e=.5+T(o)*.5+Y*n.screen*.3;G=this.paint*e+B*(.25+z*.6),K+=this.coral*(.45+e*.6)*(1-z*.5)}let te=r-this.x,ne=i-this.z,X=H-this.lift,re=c0(te*C+ne*w,X,ne*C-te*w,E,M-this.lift);if(G*=1-re*i1,K*=1-re*a1,n.hand.power>.02){let t=n.hand.x-u,r=n.hand.y-e,i=t*t+r*r;if(i<14e3){let e=T((t*a-r*o+26)/Math.sqrt(i+900));K+=n.hand.power*e*e*(1-i/14e3)*(E===r0?.05:.3)}}K+=this.tails*.1*T(-(r-this.x)*C-(i-this.z)*w-1.9)}if(!r)c[W]=U,o[W]=G,s[W]=K,l[W]=1,this.#a(W,G,K);else{this.#a(W,G*N,K*N);for(let e=W;e<=W+i&&e<c.length;e+=i)for(let t=e;t<=e+ +(B+1<i);t++)c[t]=U,o[t]=o[t]*.25+G*N,s[t]=s[t]*.4+K*N}}}}!r&&P<=F&&(e.nearLow=Math.min(e.nearLow,P),e.nearHigh=Math.max(e.nearHigh,F)),r&&P<=F&&c.fill(0,Math.max(0,P-1)*i,(F+2)*i)}},p0=[[.85,.1],[.35,.62],[.62,.02],[.3,.42],[.6,.82],[.45,.24]],m0=class{field;view;#e;#t=!1;constructor(e,t,n,r,i,a,o){this.field=e,this.view=t;let s=Y(o);this.#e=Array.from({length:n},(e,t)=>{let c=t>>1;return{x:r+(t1(c*3.1+o)*.5+c*2+t%2*.34)/n*(i-r),z:u(a[0],a[1],t1(c*7.7+o)),tall:1.58+s()*.26,seed:c*1.7+t%2*.5,side:t%2?-1:1,cloth:p0[Math.floor(s()*p0.length)],legs:s()<.5?[.2,.1]:[.5,.2],joy:0,hop:0,away:-1}}).sort((e,t)=>t.z-e.z)}draw(e,t,n){let{field:r,view:i}=this,a=Math.min(e.dt,.034);this.#e.forEach((o,s)=>{let c=i.scale(o.z);if(s/this.#e.length>n.shown)return void(o.away=-1);let l=i.x(o.x,o.z)<i.w/2?-1:1,f=((l<0?i.x(o.x,o.z):i.w-i.x(o.x,o.z))+12)/c;o.away<0&&(o.away=this.#t?f:0),o.away=Math.max(0,o.away-a*2.4);let p=T(o.away),m=o.tall*c,h=t*.5+o.seed,g=e.mouse.here?T(1.3-Math.hypot(e.mouse.x-i.x(o.x,o.z),e.mouse.y-i.y(1,o.z))/(c*4)):0;o.joy+=(Math.max(g,n.cheer*t1(o.seed*5))-o.joy)*a*3,n.cheer>.6&&(o.hop=Math.max(o.hop,.2+t1(o.seed)*.8)),o.hop=Math.max(0,o.hop-a);let _=Math.sin(T(o.hop/.8)*Math.PI)*.45,v=Math.sin(h*Math.PI)*.09,y=i.x(o.x+l*o.away+Math.sin(h*.35)*.25*(1-p),o.z),b=i.y(n.foot+_,o.z),x=y+v*c,S=y-v*c*.5,C=b-m*.48,w=b-m*.84,[E,D]=o.cloth,[O,k]=o.legs;r.rest(y,i.y(n.foot,o.z),m*.7,Math.max(4,m*.2),1-_*2);for(let e of[-1,1]){let t=u(h*Math.PI,o.away*4.4,p)+(e>0?Math.PI:0),n=T(Math.sin(t))*m*.06,i=Math.cos(t)*m*.13*p*l,a=x+e*m*.06*(1-p*.7)+v*c*.6+i*.6;r.stroke(x+e*m*.03,C,a,b-m*.24-n,O,k),r.stroke(a,b-m*.24-n,y+e*m*.075*(1-p*.7)+i,b-n,O,k)}for(let e=w;e<=C+m*.06;e++){let t=(e-w)/(C-w),i=m*u(.085,.062,T(t*1.4))+(t>.8?m*.02:0),a=u(S,x,t);for(let t=-i;t<=i;t++){let i=t*o.side>0?1:.4;r.put(a+t,e,E*(.6+i*.4),D+n.heat*.22*i)}}for(let e of[-1,1]){let t=Math.sin(h*d*.5+e+o.seed),n=T(o.joy+(e===o.side?.45:.15)+t*.35),i=S+e*m*.15,a=w+m*(.16-n*.18);r.stroke(S+e*m*.07,w+1,i,a,.3,.38),r.stroke(i,a,i+e*m*(.05-n*.03),a+m*(.12-n*.3),.36,.44)}let A=m*.062;for(let e=-A;e<=A;e++)for(let t=-A;t<=A;t++)if(t*t+e*e<=A*A){let n=e<-A*.2||t*o.side<-A*.3;r.put(S+t,w-A*1.2+e,n?.12:.36,n?.14:.46)}}),this.#t=!0}},h0=class{field;view;#e;constructor(e,t,n,r){this.field=e,this.view=t;let i=Y(r);this.#e=Array.from({length:n},(n,r)=>({x:i()*e.w,y:t.hz*(.25+i()*.6),z:.55+i()*.95,vx:-20,vy:0,beat:i()*d,seed:r*1.37})).sort((e,t)=>e.z-t.z)}draw(e,t,n,r){let{field:i,view:a}=this,o=Math.min(e.dt,.034),s=i.w*(a.wide?.011:.018);for(let c of this.#e){let l=e.t*.32*(.7+t1(c.seed)*.6)+c.seed*1.9,u=t.x+Math.cos(l)*t.wide*(.4+t1(c.seed*3)*.8),d=t.y+Math.sin(l*1.3)*t.wide*.24+(c.z-1)*16,f=c.x-e.mouse.x,p=c.y-e.mouse.y,m=Math.hypot(f,p)+1,h=e.mouse.here?T(1-m/90)*(.6+e.mouse.speed)+n:n;c.vx+=((u-c.x)*.55-c.vx*.5+r*.2+f/m*h*420)*o,c.vy+=((d-c.y)*.9-c.vy*.8+(p/m-.5)*h*380)*o;let g=Math.hypot(c.vx,c.vy);g>130&&(c.vx*=130/g,c.vy*=130/g),c.x+=c.vx*c.z*o,c.y=Math.min(a.hz-6,c.y+c.vy*c.z*o);let _=T(.25-c.vy/26+h);c.beat+=o*(3+_*11);let v=Math.sin(c.beat)*(.18+_*.7)+.16,y=T(c.vx/90,-1,1),b=s*c.z;i.fore=c.z>.9;for(let e of[-1,1]){let t=c.x+e*b*(.5-y*e*.1),n=c.y-v*b*.62,r=t+e*b*.55,a=n+v*b*.4+b*.1,o=e*y<0?.92:.7;i.stroke(c.x,c.y,t,n,o,.16),i.stroke(c.x,c.y+1,t,n+1,o*.8,.3),i.stroke(t,n,r,a,o*.8,.12)}i.stroke(c.x-y*b*.3,c.y,c.x+y*b*.34,c.y,.95,.1)}i.fore=!1}},g0=class{field;view;#e;#t=!1;constructor(e,t,n,r){this.field=e,this.view=t;let i=Y(r);this.#e=Array.from({length:n},(e,t)=>({x:i(),k:t*.618%1,pace:.6+i()*.7,z:.35+i()**2*1.1,seed:t*2.1,lit:0})).sort((e,t)=>e.z-t.z)}draw(e,t,n,r){let{field:i,view:a}=this,o=Math.min(e.dt,.034);this.#e.forEach((s,c)=>{let l=t1(c*9.1)*.95>t?0:1;if(s.lit=this.#t?s.lit+T(l-s.lit,-o,o):l,s.lit===0)return;s.k+=o*.012*s.pace*(1+r*5),s.k>1.05&&(s.k=0);let u=a.hz*(1-s.k*1.05)-4,d=s.x*i.w+n*s.k*1.6+Math.sin(e.t*.3+s.seed)*7,f=e.flow.at(d,u),p=d+T(f.x*.12,-30,30),m=T(s.k*12)*T((1.02-s.k)*8)*s.lit,h=((a.wide?2.6:3.2)*s.z+.6)*m;i.fore=s.z>.8;let g=m*(.8+.2*t1(e.t*3+s.seed));i.pool(i.warm,p,u,h*4.5,.3*g);for(let e=-h*1.3;e<=h*1.2;e++){let t=h*(.72+.28*Math.cos(e/h*1.1));for(let n=-t;n<=t;n++){let t=T(1-Math.hypot(n,e-h*.7)/(h*2));i.put(p+n,u+e,.35+t*.3,.45+g*(.25+t*.6))}}}),i.fore=!1,this.#t=!0}},_0=e=>T((e.walk/(e.wide?6.4:3.6)-.35)/.6),ev=104,tv=7,nv=6,rv=(e,t)=>{let n=(e-t.z)/t.width,r=1/(1+(n<0?n*n*5:n*n*.8));return r*r},iv=(e,t,n)=>-1.1-(t-n)*.045+(t1(e*.09+t*.05)-.5)*1.6+t1(t*.21)*.5,av=class{field;view;waves=[];#e;#t;#n;#r;#i;#a;#o;#s=[];#c;#l;#u=new Float64Array(624);#d=[];#f=new Float64Array(3);constructor(e,t){this.field=e,this.view=t,this.#e=Math.ceil(e.w/2)+1,this.#t=new Float32Array(this.#e),this.#n=new Float32Array(this.#e),this.#r=new Float32Array(this.#e),this.#i=new Float32Array(this.#e),this.#a=new Float32Array(this.#e),this.#o=new Float32Array(this.#e),this.#c=new Int16Array(this.#e),this.#l=new Float64Array(this.#e*tv)}draw(e){let{field:t,view:n,waves:r}=this,{w:i,h:a,cool:o,warm:s,solid:c}=t,l=n.hz,u=this.#e,d=m_(),f=this.#t,p=this.#n,m=this.#r,{t:h,chop:g,from:_}=e;f.fill(Math.min(a,n.y(Math.min(0,e.level)-1,_)+4)),p.fill(.02),m.fill(e.level);let v=this.#d;v.length=0;for(let e of r){if(e.height===0)continue;let t=this.#s[v.length]??=new Float32Array(u);v.push(e);for(let r=0;r<u;r++){let i=n.worldX(r*2,e.z),a=(i-e.x)/e.reach,o=t1(i*.13+e.seed)*.38+t1(i*.6+e.seed)*.08;t[r]=e.height*(.72+o)/(1+a*a)}}let y=e.level<-1.2,b=this.#i,x=this.#a,S=this.#o;S.fill(0);let C=Math.max(0,l-9)*i,w=0,E=0;for(let e=-40;e<u;e++){let t=C+T((e+20)*2,0,i-1);if(w+=o[t],E+=s[t],e>=0){let t=C+T((e-20)*2,0,i-1);w-=o[t],E-=s[t],b[e]=w/60,x[e]=E/60}}let D=new Float32Array(v.length),O=this.#s,k=v.length,A=this.#c.fill(-1),j=this.#l,M=this.#u,N=this.#f,P=r.length?ev:60;this.#p(P,_);for(let t=0;t<P;t++){let r=M[t*nv],b=n.scale(r),x=n.worldX(0,r),C=T(1.4-r/160,.12,1);for(let e=0;e<k;e++)D[e]=rv(r,v[e]);let w=(r*5.2-h*13&255)<<9,E=(r*9.7+h*9+60&255)<<9,P=r<n.far,F=-1.1-(r-_)*.045,I=y?t1(r*.21)*.5:0;for(let _=0;_<u;_++){let u=_*2,M=x+u/b,L=d[w+(M*4.1+h*5&511)],R=d[E+(M*8.3-h*7&511)],z=(L-.5)*1.5+(R-.5)*.7,B=0,V=0,H=0;for(let e=0;e<k;e++){let t=D[e],n=O[e][_]*t;if(B+=n,n<.35)continue;let i=v[e],a=r<i.z;V=Math.max(V,i.foam*(t>.55?1:t*(a?1.4:.5))),a&&(H=Math.max(H,t*(1-t)*4*T(n/2)))}let U=e.level+z*g*C*(1+B*.12)+B,W=0;if(y){let e=F+(t1(M*.09+r*.05)-.5)*1.6+I+z*.12;e>U&&(W=T((e-U)*3),U=e)}let G=l+(n.high-U)*b,K=U-m[_];m[_]=U;let q=f[_];if(G>=q)continue;let J=Math.max(0,Math.ceil(G)),ee=Math.min(a,Math.ceil(q));if(f[_]=G,J>=ee){let e=_*tv;A[_]=t,j[e]=L,j[e+1]=R,j[e+2]=B,j[e+3]=V,j[e+4]=H,j[e+5]=K,j[e+6]=W;continue}A[_]>=0&&this.#m(e,_);let Y=p[_],te=S[_];this.#h(e,_,t,L,R,B,V,H,K,W);let ne=N[0],X=N[1],re=N[2],ie=Math.max(1,q-G),ae=B>.6&&P?2:0,oe=W<.5&&ie>2&&(H>.05||re>.05),se=u+1<i;for(let e=J;e<ee;e++){let t=(q-e)/ie,n=Y+(ne-Y)*t,r=te+(X-te)*t,a=e*i+u;if(u>=i)break;if(oe){let t=(e*.9+h*34&255)<<9;for(let r=u;r<u+2&&r<i;r++){let a=d[t+(r*2.3+e*.35&511)],s=n+(a-.5)*(.2+re*.5);a>.6&&(s+=(a-.6)*1.2),o[e*i+r]=s}}else o[a]=n,se&&(o[a+1]=n);s[a]=r,c[a]=ae,se&&(s[a+1]=r,c[a+1]=ae)}p[_]=ne,S[_]=X}}for(let t=0;t<u;t++)if(!(l>=f[t])){A[t]>=0&&this.#m(e,t);for(let e=l;e<f[t];e++)for(let n=t*2;n<Math.min(i,t*2+2);n++)o[e*i+n]=p[t],s[e*i+n]=S[t]}}#p(e,t){let{far:n}=this.view,{w:r}=this.field;for(let i=0,a=0;i<e;i++,a+=nv){let o=i/(e-1),s=t*(900/t)**(o*o*.55+o*.45);this.#u[a]=s,this.#u[a+1]=1/(1+((s-n)/26)**2),this.#u[a+2]=T(70/s,.15,1),this.#u[a+3]=T(.55+s/240),this.#u[a+4]=.8+T(1.2-s/130)*.5,this.#u[a+5]=r*(.035+5/(s+60))}}#m(e,t){let n=this.#l,r=t*tv;this.#h(e,t,this.#c[t],n[r],n[r+1],n[r+2],n[r+3],n[r+4],n[r+5],n[r+6]),this.#n[t]=this.#f[0],this.#o[t]=this.#f[1],this.#c[t]=-1}#h(e,t,n,r,i,a,o,s,c,l){let{view:u}=this,{w:d}=this.field,{screen:f}=u,p=f.x+f.w/2,m=t*2,h=(r-.5)*1.5+(i-.5)*.7,g=n*nv,_=this.#u,v=_[g],y=_[g+1],b=_[g+2],x=_[g+3],S=this.#a[t],C=(m-p)/(d*.27),w=e.screen*y/(1+C*C*1.6),E=this.#i[t],D=h<-.4?-.4:h>.5?.5:h,O=e.body*_[g+4]*(.85+D*.7*b)+E*(.12+x*.2+D*.4*b)*(1-s*.4),k=S*(.1+x*.42+D*.6*b)*(1-s*.5),A=h*1.8-.35,j=(m-e.sunX)/_[g+5],M=e.sun/(1+j*j);if(A>0&&(O+=A*(w*.5+e.glow*.14+e.flash*.2)),A>-.35&&(k+=(A+.35)*M*1.2),a>5){let t=T((a-5)/16);O+=t*(.12+e.glow*.4*(.2+r*.75))}if(a>.8&&c>0){let t=T(a/7)*(1-s*.6);O+=t*(.16+w*.3+e.glow*.2),k+=t*M*.7}let N=Math.abs(r-i),P=(o*1.25-N*2.6)*2,F=e.foam*b*1.6-N*9-v/90,I=P>F?P:F,L=I<0?0:I>1?1:I,R=.8+w*.2+e.glow*.1;if(O+=(R-O)*L,k+=(S*.35+M*.3-k)*L,l>0){let t=Math.abs((v*1.4+r*9)%2-1),n=e.body*.8+t*.14+c*.05+i*.05;O+=(n+w*.12-O)*l,k+=(.08+t*.12+S*.22-k)*l}let z=this.#f;z[0]=O,z[1]=k,z[2]=L}over(e,t){let n=0;for(let r of this.waves){let i=(e-r.x)/r.reach;n+=r.height*rv(t,r)/(1+i*i)}return n}},ov=3,sv=2,cv=4,lv=1.9;function uv(e){return e<.47?.05:e<.8?.085+(e-.47)*.08:e<.86?.045:e<1?.056:0}var dv=class{field;view;sky;#e;#t;#n;#r;#i=0;#a=0;#o;#s;#c;#l;#u;#d;#f;#p;constructor(e,t,n){this.field=e,this.view=t,this.sky=n;let r=e.h-t.shore+60;this.#e=Math.ceil(e.w/ov)+2,this.#t=Math.ceil(r/sv)+2,this.#n=new Float32Array(this.#e*this.#t),this.#r=new Float32Array(this.#e*this.#t),this.#o=new Float32Array(e.w*e.h),this.#s=new Float32Array(e.w*e.h),this.#u=Math.ceil(e.w/cv)+2;let i=this.#u*(Math.ceil(r/cv)+3);this.#c=new Float32Array(i),this.#l=new Float32Array(i),this.#d=new Int16Array(e.w),this.#f=new Float64Array(this.#u),this.#p=new Float64Array(this.#u)}touch(e,t,n,r=6){let i=e/ov,a=(t-this.view.shore+30)/sv,o=r/ov,s=Math.max(1,r/sv/2.6);for(let e=Math.max(1,Math.floor(a-s));e<=Math.min(this.#t-2,a+s);e++)for(let t=Math.max(1,Math.floor(i-o));t<=Math.min(this.#e-2,i+o);t++){let r=1-((t-i)/o)**2-((e-a)/s)**2;r>0&&(this.#n[e*this.#e+t]+=n*r)}}height(e,t){let n=T(Math.round(e/ov),0,this.#e-1),r=T(Math.round((t-this.view.shore+30)/sv),0,this.#t-1);return this.#n[r*this.#e+n]}#m(){let e=this.#e,t=this.#n,n=this.#r;for(let r=1;r<this.#t-1;r++)for(let i=1,a=r*e+1;i<e-1;i++,a++){let r=2*t[a],i=t[a-1]+t[a+1]-r,o=t[a-e]+t[a+e]-r,s=(r-n[a]+i*.22+o*.12)*.986;n[a]=s>3?3:s<-3?-3:s}this.#n=n,this.#r=t}#h(e){let{view:t,field:n}=this,{screen:r}=t,i=Math.ceil((n.h-t.shore+34)/cv)+2,a=t.worldX(r.x+r.w/2,t.far),o=this.#u,s=this.#f,c=this.#p;for(let n=0;n<i;n++){let r=t.depth(Math.max(t.hz+3,t.shore-30+n*cv)),i=t.worldX(0,r),l=cv/t.scale(r),u=t.far-r,d=e.day+e.flash*.3,f=1+u*u/900;for(let t=0;t<o;t++){let n=i+t*l-a;s[t]=d+e.screen*1.15/(f+n*n/260)}c.fill(0);for(let t of e.lamps){let e=t.fire?c:s,{power:n}=t,a=r-t.z;if(t.dx||t.dz)for(let r=0;r<o;r++){let o=i+r*l-t.x,s=o*t.dx+a*t.dz;if(s<.4)continue;let c=(o*t.dz-a*t.dx)/(.5+s*.3),u=1-c*c;u<=0||(e[r]+=u*u*T((s-.4)/2.4)/(1+s*s/60)*n)}else{let r=t.y*t.y*1.4;for(let s=0;s<o;s++){let o=i+s*l-t.x,c=1+(o*o+a*a)/r;e[s]+=1/(c*Math.sqrt(c))*n}}}this.#c.set(s,n*o),this.#l.set(c,n*o)}}#g(e,t,n,r,i,a){let{view:o,field:s}=this,{w:c,h:l}=s,u=e.x-t,d=e.z-r,f=Math.hypot(u,d)||1,{tall:p}=e,m=n>p*1.1?p*f/(n-p):15,h=n>p*1.1?1:n/p*.98,g=d/f*m,_=o.y(0,e.z),v=o.y(0,Math.max(o.walk+.8,e.z+g)),y=Math.max(o.shore-10,Math.floor(Math.min(_,v))),b=Math.min(l-1,Math.ceil(Math.max(_,v))),x=Math.abs(d)<.3?0:u/d;for(let t=y;t<=b;t++){let r=o.depth(t),s=Math.abs(r-e.z)/Math.max(.01,Math.abs(g));if(s>1)continue;let l=s*h,u=o.scale(r),d=1+s*(n<p?1.6:.35),f=uv(l)*e.tall*d*u;if(f<=0)continue;let m=o.x(e.x+x*(r-e.z),r),_=.8+s*5,v=i*(1-s*.45),y=(e,n)=>{let r=Math.max(0,Math.floor(e-n-_)),i=Math.min(c-1,Math.ceil(e+n+_));for(let o=r;o<=i;o++){let r=T((n+_-Math.abs(o-e))/(_*2))*v,i=t*c+o;r>a[i]&&(a[i]=r)}},b=e.tall*u*d;if(l<.47){let e=(.02+(.47-l)*.13)*b;y(m-e,f*.62),y(m+e,f*.62)}else y(m,f)}}#_(e){let{view:t,field:n}=this,{w:r,h:i,close:a}=n,o=Math.cos(e.yaw),s=Math.sin(e.yaw),c=Math.hypot(e.long,e.wide)/2+lv,l=Math.max(t.shore-10,Math.floor(t.y(0,e.z+c))),u=Math.min(i-1,Math.ceil(t.y(0,Math.max(t.walk+1,e.z-c))));for(let n=l;n<=u;n++){let i=t.depth(n),l=t.scale(i),u=Math.max(0,Math.floor(t.x(e.x-c,i))),d=Math.min(r-1,Math.ceil(t.x(e.x+c,i))),f=t.worldX(0,i);for(let t=u;t<=d;t++){let c=f+t/l-e.x,u=i-e.z,d=Math.abs(c*o+u*s)-e.long/2+.2,p=Math.abs(-c*s+u*o)-e.wide/2+.05,m=Math.max(d,p);if(m>lv)continue;let h=T(1-m/.55),g=n*r+t;h>this.#o[g]&&(this.#o[g]=h),h>this.#s[g]&&(this.#s[g]=h);let _=Math.max(0,Math.abs(Math.abs(c*o+u*s)-1.43)-.1),v=Math.max(0,Math.abs(Math.abs(-c*s+u*o)-.86)-.08),y=r1(Math.sqrt(_*_+v*v)/.7),b=.95*r1(m<0?0:m/lv),x=y>b?y:b;x>a[g]&&(a[g]=x)}}}#v=0;#y=0;begin(e){let{view:t}=this,{w:n,h:r}=this.field,{screen:i,shore:a,hz:o}=t;for(this.#a=Math.min(3,this.#a+(e.t-this.#i)*60),this.#i=e.t;this.#a>.5;this.#a--)this.#m();(this.#v++%2==0||e.flash>.2)&&this.#h(e);let s=Math.max(0,a-10)*n;this.#o.fill(0,s),this.#s.fill(0,s);let c=t.worldX(i.x+i.w/2,t.far);for(let n of e.casters){this.#g(n,c,9,t.far,T(e.screen*1.7),this.#o);for(let e of n.lamps)this.#g(n,e.x,e.y,e.z,.92,e.fire?this.#s:this.#o)}for(let t of e.hulls)this.#_(t);let l=this.#d,u=r;for(let t=0;t<n;t++)l[t]=Math.round(e.start(t)),l[t]<u&&(u=l[t]);this.#y=Math.max(u,o+4)}pave(e,t,n){let{field:r,view:i,sky:a}=this,{w:o,h:s,cool:c,warm:l,solid:u,close:d}=r,{shore:f,hz:p}=i,m=m_(),{t:h,level:g,rough:_,moon:v,body:y}=e,b=this.#d,x=this.#y,S=Math.round(x+(s-x)*n),C=f-g*i.scale(i.far),w=T(1.6-g*12),E=this.#e,D=this.#n,O=this.#u,k=this.#c,A=this.#l,j=this.#f,M=this.#p,N=this.#o,P=this.#s,F=a.cool,I=a.warm,L=a.cols,R=i.wide?s*.76:0,z=1-Math.exp(-Math.max(0,g)*5),B=1-Math.exp(-Math.max(0,g-.02)*11),V=g+.05,H=e.heat,U=2*p-2;for(let e=Math.round(x+(s-x)*t);e<S;e++){let t=e*o,n=e>R;if(n&&e&1&&e>x){for(let n=0,r=t;n<o;n++,r++)!(u[r]&1)&&e>=b[n]&&(c[r]=c[r-o],l[r]=l[r-o]);continue}let r=i.depth(e),a=i.scale(r),g=i.worldX(0,r),S=T(13/r,.12,1.1),W=e-C,G=T(e-f+30>>1,0,this.#t-2),K=(e-f+30)/cv,q=Math.max(0,K|0),J=K-q,ee=(r*26&255)<<9,Y=(r*3.1+40&255)<<9,te=(r*7-h*7&255)<<9,ne=(r*15+h*11&255)<<9,X=(e*37&255)<<9,re=T(.34+r/46,0,.9),ie=re+(1-re)*.25,ae=(3+W*.17)*(.3+_*1.3),oe=.62*T((e-f)/(s-f))**.7,se=i.wide?0:T((e-f-s*.035)/(s*.08)),ce=r>6?.006*S+.002:-1,le=2*C-e,ue=o*.05+W*.16,de=H*.16,fe=K<=0?0:q*O,pe=1/a;for(let e=0;e<O;e++){let t=(K<=0?0:e)+fe,n=t+O;j[e]=k[t]+(k[n]-k[t])*J,M[e]=A[t]+(A[n]-A[t])*J}let me=n?2:1;for(let i=0,a=t;i<o;i+=me,a+=me){if(e>=b[i]&&!(u[a]&1)){let t=g+i*pe,n=m[ee+(t*26&511)],s=m[Y+(t*3.1&511)],f=i>>2,_=(i&3)*.25,b=N[a],x=(j[f]+(j[f+1]-j[f])*_)*(1-b*.42),C=(M[f]+(M[f+1]-M[f])*_)*(1-P[a]*.93)+H*(1-b*.85),T=.1+(n-.5)*.24*S+(s-.5)*.09,O=r+t*.16;Math.abs(Math.abs(O-16.4)-.24)<.09&&n>.42&&(T+=.13*w),Math.abs(O-30)<.16&&(T+=.1*w),Math.abs(s-.5)<ce&&(T*=.35),T<.015&&(T=.015);let k=V-(s-.36)*.34,A=k<=0?0:k>=.045?1:k/.045,R=G*E+(i/ov|0),K=D[R+1]-D[R],q=D[R+E]-D[R],J=m[te+(t*6+h*4&511)],re=m[ne+(t*13-h*6&511)],fe=(J-.5)*1.1+(re-.5)*.7,me=fe*ae+q*12,he=(n-.5)*22+5,ge=(me-he)*A,_e=(m[X+(i*53&511)]-.5)*W,et=0,tt=0;if(se<1){let t=le+he+ge-_e*.2|0,r=i+(fe*ae*.4+K*14)*A+(n+J-1)*W*.42+_e*.22|0;r<0?r=0:r>=o&&(r=o-1),t<0?t=0:t>=e&&(t=e-1);let a=t*o+r;if(u[a])et=c[a],tt=l[a];else{let t=U-e+(he+ge)*1.4|0;t<0?t=0:t>=p&&(t=p-1);let n=(t>>1)*L+(r>>1);et=F[n],tt=I[n]}}se>0&&(et+=(.1-et)*se,tt+=(de-tt)*se);let nt=(.2+A*.72)*ie,rt=A*z,it=1-rt*.8,at=A*B,ot=d[a],st=1-ot*i1,ct=nt*st,lt=.006+T*x*it*st+et*ct,ut=(T*C*it*2.1*(1-ot*a1)+tt*ct)*(1-at*.85);if(lt+=at*(y*(.85+fe*.5)*st-lt*.45),at>.4&&(lt*=1-at*oe,fe>-.12)){let e=(i-v)/ue;ut+=(fe+.12)*1.5*at*(1-oe)/(1+e*e)}C>.05&&(ut+=Math.min(C,.5)*(.03+rt*.1+Math.max(0,fe-.12)*A*.9));let dt=K+q;if(dt>.03){let e=Math.min(.5,dt)*A;lt+=e*(.1+x*.5),ut+=e*C}c[a]=lt,l[a]=ut}n&&i+1<o&&!(u[a+1]&1)&&(c[a+1]=c[a],l[a+1]=l[a])}}}},fv=34,pv=class{field;view;#e=new h(0,2.4,.12);#t=Float64Array.from({length:35},(e,t)=>.6+T(t/fv)*.4);#n;constructor(e,t){this.field=e,this.view=t,this.#n=new Int32Array(t.screen.w)}picture(e,t,n=!1){let{cool:r,warm:i,solid:a,w:o}=this.field,{x:s,y:c,w:l,h:u}=this.view.screen,d=m_(),f=this.#t;for(let t=0;t<l;t++)this.#n[t]=(s+t)*.5-e*6&511;let p=this.#n;for(let m=0;m<u;m++){let h=(m*.55+e*4&255)<<9,g=n&&m>2&&m<u-3,_=(c+m)*o+s;i.fill(0,_,_+l),a.fill(1,_,_+l);for(let e=0;e<l;e++){g&&e===2&&(e=l-3);let n=f[Math.min(e,l-e,m,u-m,fv)];r[_+e]=t*(.36+(d[h+p[e]]-.45)*1.5)*n}}}draw(e,t,n,r){let{field:i,view:a}=this,{x:o,y:s,w:c,h:l}=a.screen,u=m_(),d=o+c,f=s+l,p=(e,t)=>u[(t*3&255)*512+(e*3&511)];i.behind=!1;for(let e=s-7;e<f+7;e++)for(let t=o-7;t<d+7;t++){t===o&&e>=s&&e<f&&(t=d);let a=Math.max(o-t,t-d+1,s-e,e-f+1),c=p(t,e),l=a===4&&(t+e)%23==0?.1:0,u=a===1?.34*n:a===2?.1*n:0,m=e<s-5?.12:0,h=.2+(c-.5)*.3+(e<s-4||t<o-4?.22:0);i.put(t,e,.16+u+m+l+(c-.5)*.1+r*.06,h)}i.behind=!0;let m=a.shore+2,h=[o+c/2,m+3,c*.62,l*.2];i.press(...h,.35),i.rest(...h,.95);let g=a.wide?[.06,.34,.66,.94]:[.05,.36,.64,.95],_=m-f-7,v=e=>.2+.2*n/(1+((e-f)/13)**2)+r*.16;for(let e of g){let t=Math.round(o+c*e),n=a.wide?6:5,r=e<.5?-1:1;for(let e=0;e<=_;e++){let r=f+7+e,a=n+e/_*3,o=Math.max(T(1-e/24),T(1-(_-e-1)/12))**1.5,s=v(r)*(.7+p(t,r)*.6)*(1-o*i1);i.put(t-a,r,s,.42*(1-o*a1)),i.put(t-a+1,r,s*.45,.12),i.put(t+a,r,s*.8);let c=Math.abs(e*1.25%(a*4)-a*2)-a;i.put(t+c,r,s*.6),i.put(t-c,r,s*.42)}i.press(t,m+2,n+24,12,.8),i.rest(t,m+2,n+24,12,.8);for(let e=-n-5;e<=n+5;e++)for(let n=0;n<4;n++)i.put(t+e,m-2+n,.2+(n?0:.16),n?.1:.4);let s=t+r*(a.wide?26:16);i.stroke(t,f+8,s,m-2,.14,.16)}let y=e=>o+c*g[e];for(let e of[0,2])i.stroke(y(e),f+12,y(e+1),m-6,.18,.2),i.stroke(y(e+1),f+12,y(e),m-6,.14,.1);for(let e=o-4;e<d+4;e++)if(i.put(e,f+9,.2+.16*n*(.6+p(e,3)*.8),.3),e%19<1)for(let t=4;t<9;t++)i.put(e,f+t+5,.16,.1);let b=this.#e.to(t.x*.05+e.flow.at(o-30,s+40).x*.06,e.dt),x=(n,r,a,c,l,u)=>{let p=Math.ceil(Math.hypot(a-n,c-r));for(let m=0;m<=p;m++){let h=m/p,g=Math.sin(h*Math.PI),_=Math.sin(e.t*9+h*30+u)*Math.min(1.2,Math.abs(t.x)*.012),v=n+(a-n)*h+g*(b*(.7+u*.2)+_),y=r+(c-r)*h+g*l;v>o-7&&v<d+7&&y>s-7&&y<f+7||i.put(v,y,.2,.2)}};a.wide&&(x(o-7,s+2,o-74,m+3,7,0),x(o-7,s+70,o-46,m+4,5,1),x(d+6,s+4,d+60,m+2,6,2))}},mv=class{field;view;#e;constructor(e,t){this.field=e,this.view=t;let n=Y(23);this.#e=[45,31].flatMap(e=>Array.from({length:11},(t,r)=>({x:(r-5)*7.6+n()*1.6,z:e+n()*1.4,lean:(n()-.5)*.08})))}get tall(){return this.view.wide?3.3:2.1}draw(e,t,n,r){let{field:i,view:a}=this;this.#e.forEach((o,s)=>{let c=a.scale(o.z),l=a.x(o.x,o.z),u=a.y(r,o.z),d=this.tall*c;i.rest(l+.5,u,Math.max(3,c*.8),Math.max(2.5,c*.24),.95);for(let e=0;e<d;e++){let t=l+o.lean*e;i.put(t,u-e,.16,.12),i.put(t+1,u-e,.2,.34)}let f=this.#e[s+1];if(!f||Math.abs(f.z-o.z)>4)return;let p=a.scale(f.z),m=l+o.lean*d,h=u-d,g=a.x(f.x,f.z)+f.lean*this.tall*p,_=a.y(r,f.z)-this.tall*p,v=Math.ceil(Math.abs(g-m)),y=Math.max(5,Math.round(c*.55)),b=Math.sin(e*1.3+s)*.6+n*.03;for(let n=0;n<=v;n++){let r=n/v,a=Math.sin(r*Math.PI),o=m+(g-m)*r+b*a,l=h+(_-h)*r+a*c*.55;if(i.put(o,l,.16,.1),n%y!==0||n===0)continue;let d=t*(.82+.18*Math.sin(e*2.1+n+s*3));i.put(o,l+1,.5,.35+d*.6),c>14&&i.put(o+1,l+1,.4,.3+d*.45),d>.1&&i.pool(i.warm,o,l+1,3+c*.16,d*.24);let f=2*u-l;f<i.h&&i.put(o+b,f,.3,d*.45)}})}},hv=class{x;z;tall;lean;seed;#e=new h(0,1.7,.22);#t;crown={x:0,y:0};constructor(e,t,n,r,i){this.x=e,this.z=t,this.tall=n,this.lean=r,this.seed=i;let a=Y(i*77+5);this.#t=Array.from({length:15},(e,t)=>({angle:t/15*Math.PI*2+a()*.35,long:2.7+a()*1.5,pace:2+a()*2.6,bend:new h(0,3.4+a()*3,.24),leaves:{count:-1,shape:new Float64Array}}))}#n(e,t){let{leaves:n}=e;if(n.count===t)return n.shape;n.count=t,n.shape.length<t*2&&(n.shape=new Float64Array(t*2+32));for(let r=0,i=0;r<t;r+=2,i+=3){n.shape[i]=Math.sin(Math.PI*Math.min(1,r/t*.93+.09))**.6;for(let t of[-1,1])n.shape[i+(t>0?2:1)]=.6+t1(r*1.7+e.angle*9+t)*.6}return n.shape}draw(e,t,n,r,i){let a=t.scale(this.z),o=t.x(this.x,this.z),s=t.y(-.2,this.z),c=m_(),l=n.flow.at(this.crown.x,this.crown.y),u=.55+t1(n.t*.55+this.x*.06+this.seed)*.95,d=r.x*u+l.x*.45,f=this.#e.to(T(d*.0052,-1.05,1.05),n.dt),p=Math.ceil(this.tall*a),m=o,h=s,g=e=>Math.max(T(1-e/(a*1.6)),T(1-(p-e)/(a*2.6)))**1.4;for(let t=0;t<p;t++){let n=t/p,r=this.lean*(.35+n*.9)-this.lean*n*n*.9+f*n**1.3;m+=Math.sin(r),h-=Math.cos(r);let o=(.2-n*.075+(n<.06?(.06-n)*2.4:0))*a,s=(t*5&255)*512,l=Math.sign(i.x-m)||1,u=g(t),d=i.power/(1+((i.x-m)**2+(i.y-h)**2)/26e3),_=t*5%Math.max(4,Math.round(a*.34))<5?.045:0;for(let t=-o;t<=o;t++){let n=o>.5?t/o*l:l,r=c[s+((t+40)*9+this.seed*50&511)],a=T(n*.75+.3),f=.14+i.haze+(r-.5)*.16+_*(.8+d),p=i.heat*(.12+a*a*.5+(r-.5)*.25);e.put(m+t,h,f*(1-u*i1),p*(1-u*a1))}}this.crown={x:m,y:h};for(let t of this.#t){let r=Math.sin(n.t*t.pace*2.4+t.angle*5)*Math.abs(d)*.12,o=t.bend.to((d+r)*.0135,n.dt),s=Math.sin(t.angle),c=Math.cos(t.angle)*(.75+Math.abs(s)*.1),l=-.62-Math.max(0,s)*.45,u=t.long*a*(1-Math.max(0,-s)*.22),f=Math.ceil(u),p=this.#n(t,f),g=m,_=h,v=s>0?.55:1;for(let t=0;t<f;t++){let n=t/f,r=1/f;c+=o*r*(1.2+n*3),l+=r*(1.9+n*1.1)-Math.abs(o)*r*.9;let s=Math.sqrt(c*c+l*l)||1;c/=s,l/=s,g+=c,_+=l;let u=T(((i.x-g)*l-(i.y-_)*c)/240+.4),d=(.3+i.power/(1+((i.x-g)**2+(i.y-_)**2)/3e4)*.3)*u*v,m=T(1-t/(a*2.3))**1.1,h=1-m*i1,y=i.heat*(1-m*a1);if(e.put(g,_,(.2+i.haze+d*.4)*h,y*d*1.3),t%2)continue;let b=(t>>1)*3;for(let t=-1;t<=1;t+=2){let n=-l*t+c*.8+o*.75,r=c*t*.8+l*.8+.75,s=Math.sqrt(n*n+r*r)||1;n/=s,r/=s;let u=p[b]*a*.52*p[b+(t>0?2:1)],f=t*c<0?1:.35,m=.13+i.haze+v*.07+d*.35*f,x=y*d*f;for(let t=1;t<u;t++){let i=t<3?.72+t*.09:1;e.put(g+n*t,_+r*t,(m+t*.004)*h*i,x)}}}}for(let t=0;t<5;t++){let n=t*1.3+this.seed,r=m+Math.cos(n)*a*.24,o=h+Math.sin(n)*a*.16+a*.14,s=a*.13;for(let t=-s;t<=s;t++)for(let n=-s;n<=s;n++)n*n+t*t<=s*s&&e.put(r+n,o+t,.14,n*Math.sign(i.x-m)>s*.2?i.heat*.45:.1)}}},gv=46,_v=class{w;deep;flashes=[];#e=[];cols;cool;warm;#t;#n;#r;constructor(e,t){this.w=e,this.deep=t,this.cols=Math.ceil(e/2)+2;let n=this.cols*(Math.ceil(t/2)+3);this.cool=new Float32Array(n),this.warm=new Float32Array(n),this.#t=new Float64Array(this.cols),this.#n=new Float64Array(this.cols);let r=Y(41);this.#r=Array.from({length:Math.round(e*t/420)},()=>({x:Math.floor(r()*e),y:Math.floor(r()*t*.94),tone:.12+r()**5*.8}))}flicker(e,t,n,r=60){this.flashes.push({x:e,y:t,power:n,reach:r})}ray(e,t=1){this.#e.push({x:e,lean:(Math.random()-.5)*this.w*.12,wide:this.w*(.03+Math.random()*.035),power:t}),this.flicker(e,20,t*.4,90)}get lit(){let e=0;for(let t of this.flashes)e+=t.power*(t.reach/110);return Math.min(1.1,e)}step(e){let t=Math.exp(-e*4.2);for(let n of this.flashes)n.power*=t*(Math.random()<e*4.2?1.5:1);for(let t of this.#e)t.power*=Math.exp(-e*.75);this.#e=this.#e.filter(e=>e.power>.04);for(let e=this.flashes.length-1;e>=0;e--)this.flashes[e].power<.02&&this.flashes.splice(e,1)}#i=-1;#a=0;draw(e,t,n,r,i){let{w:a,cols:o,cool:s,warm:c}=this,l=Math.ceil(t/2)+2,u=m_(),{high:d,heat:f,drift:p,glow:m,eye:h,pull:g,cell:_}=r,v=.64-r.cover*.36,y=this.flashes.slice(-6),b=n/gv%1*gv,x=(n/gv+.5)%1*gv,S=1-Math.abs(b/gv-.5)*2,C=1-S,w=r.turn*.05,E=a*.23,D=t*.42,O=(r.eyeX-a/2)*.55,k=Math.max(70,a*.105),A=g.power>.01,j=y.some(e=>e.power>.3)||A||t!==this.#i;this.#i=t,this.#a=1-this.#a;let M=this.#t,N=this.#n;for(let e=0;e<o;e++){let t=(e*2-r.glowX)/(a*.46);M[e]=.3+.7/(1+t*t*2.4);let n=(e*2-r.glowX)/(a*.27);N[e]=n*n}let P=r.glowX-r.cellX;for(let e=j?0:this.#a;e<l;e+=j?1:2){let l=e*2,j=Math.max(0,t-l),F=j/t,I=84/(j+12),L=Math.exp(-F*5.2),R=.4+T(j/30)*.6,z=I*100,B=l>i.y+4&&l<i.y+i.h-6,V=L*m,H=d*(1-F*.3),U=Math.exp(-F*2.7)*.36,W=Math.exp(-F*.9),G=(l-r.sunY)/(t*.62),K=G*G,q=_>.01?F/(_*.96):2,J=(F-.3)*26,ee=(l*1.35+n*.7&255)<<9,Y=(l*3.1+n*1.1&255)<<9,te=(l*1.35+6+n*.7&255)<<9;for(let t=0,n=e*o;t<o;t++,n++){let e=t*2;if(B&&e>i.x+4&&e<i.x+i.w-6){s[n]=d,c[n]=f*L*.4;continue}let o=(e-a/2)*I*.95,m=z;if(A){let t=e-g.x,n=l-g.y,r=g.power*60/(1+(t*t+n*n)/8100);o+=(-n*.02-t*.012)*r,m+=t*.02*r}let _=o-O,j=m-70,F=w/(.35+Math.sqrt(_*_+j*j)*.006),G=F*b,ne=F*x,X=u[((m+_*G*.5&255)<<9)+(o-j*G+p&511)],re=u[((m+_*ne*.5+77&255)<<9)+(o-j*ne+p+211&511)],ie=X*S+re*C,ae=u[((m*2.7+90&255)<<9)+(o*2.7+p*1.6+ie*60&511)],oe=.5+((ie-.5)*1.25+(ae-.5)*.55)*R,se=(oe-v)*4.6;se=se<0?0:se>1?1:se*se*(3-2*se);let ce=V*M[t],le=0,ue=H+ce*.3,de=d*.62+ce*(.2+(ae-.42)*.8)+(ae-.5)*.26;if(de+=(1-se)*d*.8,q<1.2){let t=Math.abs(e-r.cellX-J)/k;if(t<4){let n=e*1.15+40,i=u[ee+(n&511)],a=u[Y+(n*2.4&511)],o=q>.72?(q-.72)*(q-.72)*34:0,s=.85+q*.35+o+(i-.5)*1.5+(a-.5)*.45,c=T((s-t)*3.2)*T((1.04+(i-.5)*.3-q)*9);if(c>0){let t=(i-u[te+(n+7&511)])*1.5+(a-.5)*.2,o=d*.8+ce*.2+t*.35;ue+=(o-ue)*c;let s=(e-r.cellX)*P>0?1:.5;le=c*T(.3+t*1.5)*s*(1-q*.3)}}}let fe=1/(1+(N[t]+K)*3),pe=ae<.34?0:(ae-.34)*2.3,me=f*(U+fe*.34),he=me+(f*(.12+pe*W)*(.5+fe*.8)-me)*se+le*f;if(h>.01){let t=(e-r.eyeX)/E,n=(l-r.eyeY)/D,i=Math.sqrt(t*t+n*n)/h+(oe-.5)*.9;se*=1-T((1.15-i)*3.4);let a=1-Math.abs(i-1.18)*2.6;a>0&&(de+=a*h*(.05+T(ae-.4)*.9))}let ge=ue+(de-ue)*se;for(let t=0;t<y.length;t++){let n=y[t],r=e-n.x,i=(l-n.y)*1.5,a=n.power/(1+(r*r+i*i)/(n.reach*n.reach));ge+=a*(.04+T(ae-.3)*.7),he+=a*(.1+T(ae-.3)*1.2)}s[n]=ge,c[n]=he}}this.#s(e,t,i),this.#l(e,t,n,r),this.#o(e,t,r)}#o(e,t,n){let{w:r}=this,{glowX:i,sunY:a,sunR:o,sun:s}=n;if(s>.01)for(let n=Math.max(0,Math.floor(a-o));n<Math.min(t,a+o);n++)for(let t=Math.max(0,Math.floor(i-o));t<Math.min(r,i+o);t++){let c=o-Math.sqrt((t-i)*(t-i)+(n-a)*(n-a));if(c<=0)continue;let l=n*r+t,u=T(c/1.5)*s;e.warm[l]+=(1.25-e.warm[l])*u,e.cool[l]+=(.5-e.cool[l])*u}for(let n of this.#e)for(let i=0;i<t;i++){let a=n.wide*(.25+i/t*.75),o=n.x+(i/t-1)*n.lean,s=Math.max(0,Math.ceil(o-a)),c=Math.min(r-1,Math.floor(o+a));for(let t=s;t<=c;t++){let s=(t-o)/a,c=.65+.35*Math.sin(s*9+n.lean);e.warm[i*r+t]+=n.power*(1-s*s)*c*.34,e.cool[i*r+t]+=n.power*(1-s*s)*c*.12}}}#s(e,t,n){let{w:r}=this;for(let i=0;i<t;i++)i>=n.y&&i<n.y+n.h&&i<t-10?(this.#c(e,i,0,n.x),this.#c(e,i,n.x+n.w&-2,r)):this.#c(e,i,0,r)}#c(e,t,n,r){let{cool:i,warm:a}=this,o=e.cool,s=e.warm,c=t&1?this.cols:0,l=(t>>1)*this.cols+(n>>1);for(let e=n,u=t*this.w+n;e<r;e+=2,u+=2,l++){if(o[u]=(i[l]+i[l+c])*.5,s[u]=(a[l]+a[l+c])*.5,e+1>=r)return;o[u+1]=(i[l]+i[l+1+c])*.5,s[u+1]=(a[l]+a[l+1+c])*.5}}#l(e,t,n,r){let i=this.w*.23,a=t*.42;for(let o of this.#r){if(o.y>=t)continue;let s=Math.hypot((o.x-r.eyeX)/i,(o.y-r.eyeY)/a),c=Math.max(T((r.eye-s)*3),(1-r.cover)*.25),l=o.y*this.w+o.x;c<.05||e.warm[l]>.3||(e.cool[l]+=o.tone*c*1.3*(.75+.25*Math.sin(n*1.3+o.x)))}}},ey=4,ty=.0249,ny=class{field;cols;rows;#e;#t;#n;#r;constructor(e){this.field=e,this.cols=Math.ceil(e.w/ey)+2,this.rows=Math.ceil(e.h/ey)+2;let t=this.cols*this.rows;this.#e=new Float32Array(t),this.#t=new Float32Array(t),this.#n=new Float32Array(t),this.#r=new Float32Array(t)}pour(e,t,n,r=10){let i=e/ey,a=t/ey,o=r/ey+.5;for(let e=Math.max(0,Math.floor(a-o));e<=Math.min(this.rows-1,a+o);e++)for(let t=Math.max(0,Math.floor(i-o));t<=Math.min(this.cols-1,i+o);t++){let r=1-Math.hypot(t-i,e-a)/o;if(r<=0)continue;let s=e*this.cols+t;this.#e[s]=Math.min(1.5,this.#e[s]+n*r)}}step(e,t,n,{rise:r=8,fade:i=.25,column:a=0,x:o=0,lean:s=0,tall:c=1}={}){let l=Math.exp(-e*i),u=e/ey,{cols:d,rows:f}=this,p=this.#e,m=this.#t,{u:h,v:g}=t,_=n.x*.4,v=a>.01,y=Math.min(d,t.cols);for(let e=0,n=0;e<f;e++){let i=Math.min(e,t.rows-1)*t.cols,b=e*ey,x=T(b/c),S=s*x;for(let t=0;t<d;t++,n++){let s=i+Math.min(t,y-1),c=h[s]+_,C=g[s]-r;if(v){let e=t*ey-o-S,n=Math.exp(-(e*e)/5200)*a;c+=-e*1.1*n+Math.sin(b*.05+e*.06)*46*n,C-=n*95*x}let w=t-c*u,T=e-C*u;w=w<0?0:w>d-1.01?d-1.01:w,T=T<0?0:T>f-1.01?f-1.01:T;let E=w|0,D=T|0,O=w-E,k=T-D,A=D*d+E,j=p[A]+(p[A+1]-p[A])*O,M=p[A+d]+(p[A+d+1]-p[A+d])*O;m[n]=(j+(M-j)*k)*l}}this.#e=m,this.#t=p}#i(e,t,n){let{cols:r,rows:i}=this,a=this.#n.fill(t),o=this.#r.fill(n);for(let t of e){if(!t.cool&&!t.warm)continue;let e=t.reach*2.17,n=Math.max(0,Math.floor((t.x-e)/ey)),s=Math.min(r-1,Math.ceil((t.x+e)/ey)),c=Math.max(0,Math.floor((t.y-e)/ey)),l=Math.min(i-1,Math.ceil((t.y+e)/ey)),u=1/(t.reach*t.reach);for(let e=c;e<=l;e++){let i=e*ey-t.y;for(let c=n,l=e*r+n;c<=s;c++,l++){let e=c*ey-t.x,n=(e*e+i*i)*u;if(n>4.7)continue;let r=1/(1+n*n*1.5+n)-.026;r<=0||(a[l]+=t.cool*r,o[l]+=t.warm*r)}}}}draw(e,t,n,r,i,a=this.field.h){let{field:o,cols:s}=this,{w:c,cool:l,warm:u}=o,d=m_();this.#i(e,t,n);let f=this.#e,p=this.#n,m=this.#r,h=c+ey-1>>2;for(let e=0;e*ey<a;e++){let t=e*ey;for(let n=0,o=e*s;n<h;n++,o++){let e=f[o],h=f[o+1],g=f[o+s],_=f[o+s+1];if(!(e<ty&&h<ty&&g<ty&&_<ty))for(let f=t;f<t+ey&&f<a;f++){let t=(f&3)/ey,a=(f*2.1+r*9&255)<<9,v=f>=i.y&&f<i.y+i.h;for(let r=n*ey;r<n*ey+ey&&r<c;r+=2){if(v&&r>=i.x&&r+1<i.x+i.w)continue;let n=(r&3)/ey,y=e+(h-e)*n,b=y+(g+(_-g)*n-y)*t;if(b<.025)continue;let x=d[a+(r*1.7+b*90&511)],S=b*(.45+x*1.15)-.02;if(S<=0)continue;S>.94&&(S=.94);let C=.55+x*.9,w=p[o]+(p[o+1]-p[o])*n,T=p[o+s]+(p[o+s+1]-p[o+s])*n,E=m[o]+(m[o+1]-m[o])*n,D=m[o+s]+(m[o+s+1]-m[o+s])*n,O=(w+(T-w)*t)*C,k=(E+(D-E)*t)*C,A=f*c+r;l[A]+=(O-l[A])*S,u[A]+=(k-u[A]*.7)*S,r+1>=c||(l[A+1]+=(O-l[A+1])*S,u[A+1]+=(k-u[A+1]*.7)*S)}}}}}},ry=3400,iy=class{field;#e=new Float32Array(ry);#t=new Float32Array(ry);#n=new Float32Array(ry);#r=new Float32Array(ry);#i=new Float32Array(ry);#a=new Float32Array(ry);#o=new Float32Array(ry);#s=0;constructor(e){this.field=e}add(e,t,n,r,i,a,o=this.field.h){let s=this.#s;this.#s=(s+1)%ry,this.#e[s]=e,this.#t[s]=t,this.#n[s]=n,this.#r[s]=r,this.#i[s]=i,this.#a[s]=a,this.#o[s]=o}draw(e,t,n,r){let i=Math.min(e.dt,.034),{field:a}=this;for(let o=0;o<ry;o++){if(this.#i[o]<=0)continue;this.#i[o]-=i;let s=this.#e[o],c=this.#t[o],l=this.#a[o],u=l<0,d=e.flow.at(s,c),f=u?1.6:.7;if(this.#n[o]+=(t.x+d.x-this.#n[o])*f*i,this.#r[o]+=((u?110:210)+(d.y-this.#r[o])*f*.6)*i,this.#e[o]+=this.#n[o]*i,this.#t[o]+=this.#r[o]*i,this.#t[o]>this.#o[o]){u&&this.#r[o]>40?(this.#t[o]=this.#o[o],this.#r[o]*=-.35,this.#i[o]*=.6):(this.#i[o]=0,r(s,this.#o[o]));continue}let p=T(this.#i[o]*2.5),m=Math.hypot(this.#n[o],this.#r[o]),h=Math.min(u?6:4,1+m*.018),g=this.#n[o]/(m||1),_=this.#r[o]/(m||1);if(u)for(let e=0;e<h*p;e++)a.spark(s-g*e,c-_*e,.5,-l*(.6+p*.5)*(1-e/12));else{let e=.55+n(s)*l*.4,t=h*p;for(let n=0;n<t;n++)a.spark(s-g*n,c-_*n,e,l*.12)}}}},ay=class{#e=[];throw(e){this.#e.length<150&&this.#e.push(e)}step(e,t,n,r){for(let i=this.#e.length-1;i>=0;i--){let a=this.#e[i];if(a.life-=e,a.vx+=(n.x-a.vx)*e*.5,a.vy+=210*e,a.x+=a.vx*e,a.y+=a.vy*e,a.life<=0||a.y>a.floor)this.#e.splice(i,1);else if(t.pour(a.x,a.y,9*e*T(a.life*1.5),a.r),Math.random()<e*27){let e=Math.random()*Math.PI*2,t=a.r*(.4+Math.random());r.add(a.x+Math.cos(e)*t,a.y+Math.sin(e)*t,a.vx+Math.cos(e)*26,a.vy*.8+Math.sin(e)*26,2.6,.3+Math.random()*.6,a.floor+Math.random()*24)}}}},oy=class{field;#e;constructor(e){this.field=e;let{w:t,h:n}=e;this.#e=Array.from({length:Math.round(t*n/620)},()=>({x:Math.random()*t,y:Math.random()*n,vx:0,deep:.35+Math.random()**1.6*.75,floor:n}))}draw(e,t,n,r,i,a){let{field:o}=this,{w:s,h:c}=o,l=Math.round(this.#e.length*T(t)),u=Math.min(e.dt,.034);for(let t=0;t<l;t++){let l=this.#e[t],d=e.flow.at(l.x,l.y),f=(430+d.y)*l.deep;l.vx+=(n.x*1.5+d.x*1.3-l.vx)*u*5,l.x+=l.vx*l.deep*u,l.y+=f*u,(l.y>l.floor||l.y<-60)&&(l.y>0&&Math.random()<.35&&a(l.x,l.floor),l.y=-Math.random()*40,l.x=Math.random()*(s+200)-100,l.floor=r+(c-r)*T(l.deep*1.1-.25+Math.random()*.3)),l.x<-30?l.x+=s+60:l.x>s+30&&(l.x-=s+60);let[p,m]=i(l.x,l.y),h=.5+p*l.deep*.5,g=3+l.deep*8,_=l.vx*l.deep/Math.max(60,f);for(let e=0;e<g;e++)e%3==2&&l.deep<.6||o.spark(l.x-_*e,l.y-e,h,.12+m*l.deep)}}},sy=class extends S{source=this;gale={x:0,y:0};at(e,t){if(this.source===this)return{x:0,y:0};let n=this.source.at(e,t);return{x:n.x+this.gale.x,y:n.y+this.gale.y}}},cy=class{stage;bpm;field;view;sky;ocean;road;set;haze;spray;rain;plumes=new ay;shot;palms=[];hold=0;blow=0;landed=0;omen=0;omened=!1;#e=16+Math.random()*14;age=0;beat=0;#t=new sy;#n=-1;hurried=!1;constructor(e,t,n,r,i){this.stage=e,this.bpm=t;let{w:a,h:o,wide:s}=e;this.field=new _1(a,o,n,r),this.view=new e0(a,o,s,td(e),i),this.sky=new _v(a,this.view.shore+4),this.ocean=new av(this.field,this.view),this.road=new dv(this.field,this.view,this.sky),this.set=new pv(this.field,this.view),this.haze=new ny(this.field),this.spray=new iy(this.field),this.rain=new oy(this.field),this.shot={sky:{cover:.6,glow:.3,glowX:a*.6,high:.35,drift:0,turn:1,cell:0,cellX:a*.4,eye:0,eyeX:a*.45,eyeY:this.view.hz*.5,heat:.8,sunY:this.view.hz*.8,sunR:o*.05,sun:1,pull:{x:0,y:0,power:0}},ocean:{t:0,chop:.4,level:0,screen:.5,glow:.3,flash:0,from:50,foam:.3,body:.4,sunX:a*.4,sun:.8},gale:{x:0,y:0},rain:0,level:0,rough:.3,screen:.6,exposure:1,mist:.1,lamps:[],casters:[],hulls:[],glows:[]}}step(e){let t=Math.min(e.dt,.034),{mouse:n}=e;this.age+=t,this.beat+=e.playing?t*this.bpm/60:t*.5,this.hold+=((n.held?n.charge:0)-this.hold)*Math.min(1,t*(n.held?6:2)),this.landed=n.release>.25?n.release:0,this.blow=Math.max(this.blow*Math.exp(-t*.8),this.landed),this.omen=Math.max(0,this.omen-t),this.#e-=t,this.omened=this.#e<0,this.omened&&(this.#e=24+Math.random()*30,this.omen=4.5),this.view.aim(e);let{shot:r}=this;if(r.lamps=[],r.casters=[],r.hulls=[],r.glows=[],r.sky.pull={x:n.x,y:n.y,power:this.hold},this.sky.step(t),n.here&&n.y>this.view.shore){let e=this.view.depth(n.y),t=this.view.worldX(n.x,e);r.lamps.push({x:t,y:1.1,z:e,dx:0,dz:0,power:.32+this.hold*.5,fire:!0}),this.road.touch(n.x,n.y,-.05-n.speed*.8,6+n.speed*9)}return t}tell(e){let t=e.progress-this.#n,n=Math.abs(t);return this.hurried=this.#n>=0&&n>.004,this.hurried?this.#n+=Math.sign(t)*Math.min(n,Math.min(e.dt,.034)*Math.max(.12,n*2.6)):this.#n=e.progress,this.#n}windy(e){return this.#t.source=e.flow,this.#t.gale=this.shot.gale,{...e,flow:this.#t,mouse:{...e.mouse,release:0}}}lights(e,t,n,r,i){let{field:a,view:o,shot:s}=this,{screen:c}=o,l=a.color(.72),u=a.color(.3,.86),d=T(s.sky.heat),f=[{x:c.x+c.w/2,y:c.y+c.h*.6,z:-r*1.6,color:l,power:.5+s.screen*2.4,reach:r*3.4},{x:t+(s.sky.glowX-t)*.8,y:o.hz-r*.3,z:-r*1.1,color:u,power:2.6*d,reach:r*5},{x:t+Math.sign(s.sky.glowX-t)*r*1.5,y:o.hz-r,z:r*.55,color:u,power:.75*d,reach:r*4}];for(let e of i){let i=t-o.x(e.x,e.z),a=o.worldX(t,n)-e.x,s=n-e.z,c=Math.hypot(a,s),l=T(((a*e.dx+s*e.dz)/c-.72)*4);l<.03||f.push({x:t-i,y:o.y(e.y,e.z),z:(n-e.z)*o.scale(n),color:u,power:e.power*l*1.6,reach:r*2.2})}let{mouse:p}=e;return p.here&&f.push({x:p.x,y:p.y,z:r*.35,color:u,power:.55+this.hold*.8,reach:r*.9}),{lights:f,ambient:.62,sky:a.color(.8,.12),rim:.5,fog:a.color(.4,.3),haze:T((n-o.walk)/190+s.mist*.05)}}stand(e){let{bones:t,height:n}=e,r=e.wade,i=1;for(let[a,o,s]of[[t.kneeL,t.footL,t.toeL],[t.kneeR,t.footR,t.toeR]]){let t=t=>e.foot+t*n*.1,c=(t(s.z)-s.y)/n;if(r>.03){let i=(t(o.z)-o.y)/n,s=(t(a.z)-a.y)/n,c=T((r-i)/Math.max(.05,s-i)),l=o.x+(a.x-o.x)*c,u=T((r-i)/.05);this.field.rest(l,e.foot-r*n,n*.18,n*.07,u);continue}let l=T(1-(c-.012)/.13);i=Math.min(i,l);let u=n*(.19+(1-l)*.06),d=t((o.z+s.z)/2);this.field.rest((o.x+s.x)/2,d+1,u,u*.44,Math.sqrt(l))}let a=(t.footL.x+t.footR.x)/2;this.field.rest(a,e.foot-r*n,n*.8,n*.27,.4+i*.6)}burst(e,t,n=1){this.sky.flicker(e,t,.55*n,46);let r=Math.round(70*n);for(let i=0;i<r;i++){let a=i*2.4,o=95*n*Math.sqrt((i+.5)/r)*(.9+Math.random()*.2),s=i%3?-.95:-.55;this.spray.add(e,t,Math.cos(a)*o,Math.sin(a)*o-16,1.5+Math.random(),s,this.view.hz)}}splash(e,t,n){this.road.touch(e,t,2.4*n,10+n*16);for(let r=0;r<26*n;r++){let r=-Math.PI/2+(Math.random()-.5)*1.5,i=40+Math.random()*110*n;this.spray.add(e+(Math.random()-.5)*12,t,Math.cos(r)*i,Math.sin(r)*i,1.6,.9,t+2)}}often(e,t){return Math.random()<1-Math.exp(-e*t)}settle(e,t,n){return this.age<.1?e.value=t:e.to(t,n)}},ly=[`#260c3e`,`#4a1762`,`#74226f`,`#8f3480`,`#5f7cc0`,`#5ce8f0`,`#c6f9f7`,`#ffffff`],uy=[`#8a1a5c`,`#d42f68`,`#ff3f6e`,`#ff6a8a`,`#ffaabb`,`#fff4f4`],dy=[{cloth:`#f6eef8`,trousers:`#3fb4cc`,skin:`#8a5438`,hair:`#24141c`},{cloth:`#ff5a7e`,trousers:`#5a3a90`,skin:`#a66a48`,hair:`#1f1420`},{cloth:`#4cd4e0`,trousers:`#f0e4f4`,skin:`#7a4a34`,hair:`#1f1420`},{cloth:`#ffa6b8`,trousers:`#d8305f`,skin:`#b87a56`,hair:`#3a1c24`},{cloth:`#e8407a`,trousers:`#4a3f98`,skin:`#8f5a40`,hair:`#24141c`},{cloth:`#a8f0f4`,trousers:`#7a3a96`,skin:`#9c6244`,hair:`#1f1420`}].map(e=>({...e,shoes:`#f6eef8`,short:!0})),fy=[`rock`,`box`,`spin`,`swing`,`freeze`],py=[`sway`,`rock`,`wave`,`swing`,`drop`],my=[`#1c0d40`,`#34196a`,`#4a2a94`,`#3f62b8`,`#2f9fd0`,`#5ce8f0`,`#c2f8f6`,`#ffffff`],hy=[`#7a1c5c`,`#c22f68`,`#ff4a74`,`#ff6a8a`,`#ffa6b8`,`#fff2f4`],gy=.31,_y=.62,e2=.27,t2=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},n2=512,r2=64,i2=new Float64Array(n2*r2),a2=(e,t)=>{let n=(e+n2/2)*r2+t;return e>=-256&&e<n2/2&&t>=0&&t<r2?i2[n]||(i2[n]=t2(e,t)):t2(e,t)},o2=class{field;view;z;slant;seat;tall=gy*3;#e;#t;#n;constructor(e,t,n,r,i){this.field=e,this.view=t,this.z=n,this.slant=r,this.seat=i,this.#n=new Float64Array(e.w);let a=Y(53),o=this.at(i);this.#e=[{x:3.1,z:1.2,r:.62,tall:.75},{x:4.3,z:2.4,r:.85,tall:.95},{x:5.9,z:1.5,r:.5,tall:.5},{x:6.9,z:4.4,r:1.05,tall:1.05},{x:9.4,z:6.5,r:.8,tall:.7},{x:4.9,z:-.6,r:.42,tall:.42},{x:12.6,z:9.6,r:1.7,tall:1.5},{x:14.2,z:9.2,r:1.1,tall:.9}].map(e=>({...e,x:e.x+i,z:e.z+o,seed:a()*40})).sort((e,t)=>t.z-e.z);let s=t.wide?[-9.6,-5.4,-2.7]:[-4.4,-2.2];this.#t=s.flatMap((e,t)=>Array.from({length:34},()=>{let n=a()+a()-1;return{x:i+e+n*(t===1?1.5:1.05),long:(.25+a()*.75)*(1-n*n*.75),lean:(a()-.5)*.5,seed:a()*50,lucks:new Float64Array}}));for(let e of this.#t)e.lucks=Float64Array.from({length:Math.ceil(3+e.long*9)},(t,n)=>t2(e.seed,n))}at(e){return this.z+this.slant*e}depth(e){let{view:t}=this,n=t.worldX(e,t.walk+10),r=(t.worldX(e,t.walk+20)-n)/10;return(this.z+this.slant*(n-r*(t.walk+10)))/(1-this.slant*r)}#r(e){let t=e-this.seat-.55,n=Math.floor(e/.66+.4),r=+(a2(n,7)<.16&&t<-1.2),i=t>0?Math.ceil((t+a2(n,3)*.3)/.62):0;return Math.max(0,3-Math.max(r,i))*gy}#i(e){let t=this.at(this.seat)-e;return this.seat+2.05+t*.16+(a2(Math.floor(e/.9),5)-.5)*.36}#a(e){let t=this.view.wide?3.7:3.1;return this.at(e)-t-(a2(Math.floor(e/.9),13)-.5)*.34}water(e){let{field:t,view:n}=this,{w:r,h:i,cool:a,warm:o,solid:s}=t,c=m_(),{t:l,sea:u}=e;if(u<-1.5)return;let d=Math.max(n.hz+6,Math.floor(n.y(u,60))),f=n.wide?i*.9:i,p=this.#n;for(let t=0;t<r;t++){let n=(t-e.sunX)/(r*.09);p[t]=e.sun/(1+n*n)}let m=this.at(this.seat),h=this.#a(this.seat),g=n.wide?1:2;for(let t=d;t<f;t+=g){!n.wide&&t>i*.68&&(g=4);let d=n.depth(t,u),f=n.scale(d),_=n.worldX(0,d),v=T(1.5-d/42)*T((d-n.walk)/(n.wide?9:7)),y=(d*21-l*7&255)<<9,b=(d*33+l*6&255)<<9,x=(d*3.4-l*1.6&255)<<9,S=this.#i(d),C=d<m&&d>h+.5,w=C?Math.max(0,Math.floor(n.x(S,d))):0,E=d<=h+.5,D=l*3,O=T((n.wide?1.2:2.2)-(d-n.walk)/(n.wide?11:8))*.8;for(let n=w-w%g;n<r;n+=g){let u=t*r+n,m=_+n/f,w=c[y+(m*17+D&511)],k=c[b+(m*27-l*4&511)],A=c[x+(m*2.6+l&511)],j=Math.abs(w-k),M=C?T(1.25-(m-S-_y)*.8):E&&m<S+1?T(1-(h-d)*1.1):0,N=(A-.5)*3+M*.8+e.wash*.6,P=N<0?0:N>1?1:N,F=(.016+P*.06-j)*26,I=F<=0?0:F>=1?v:F*v,L=s[u]===2?.45:1,R=(.03-Math.abs(w-.5))*34,z=R<=0?0:R>=1?v*L:R*v*L,B=p[n],V=w+k>1.12?(w+k-1.12)*3:0,H=I*(.2+P*.55)+z*.09,U=V*B*1.4*v+I*B*.2,W=H+(.5-A)*.16*v,G=O*.7,K=Math.max(I*.5,O*.6);if(g===1)a[u]+=W-a[u]*G,o[u]+=U-o[u]*K;else for(let e=0;e<g&&t+e<i;e++)for(let t=0;t<g&&n+t<r;t++){let n=u+e*r+t;a[n]+=W-a[n]*G,o[n]+=U-o[n]*K}}}}#o(e,t){let{field:n,view:r}=this,i=r.scale(e.z),a=t.sea<-1.5,o=Math.max(-.75,Math.min(-.2,t.sea)),s=r.y(o,e.z),c=r.x(e.x,e.z),l=e.r*i*(a?1.3:1),u=(e.tall-o-.3)*i,d=m_();n.press(c,s,l*1.8,l*.7+3,1);for(let r=-l;r<=l;r++){let o=r/l,f=u*Math.sqrt(Math.max(0,1-o*o))*(.78+t1(o*3+e.seed)*.34);for(let a=0;a<f;a++){let l=a/u,p=d[((a*5&255)<<9)+(r*5+e.seed*40&511)],m=t1(o*2.6+l*2.1+e.seed)-.5,h=T(-o*.55+l*.5+m*.9),g=f-a<1.6?.34:0,_=T(1-a/(i*.16)),v=r1(a/(u*.75));n.put(c+r,s-a,(.17+h*.16+(p-.5)*.2-_*.02)*(1-v*i1),t.heat*(.12+h*.42+g+(p-.5)*.3)*(1-_*.5)*(1-v*a1))}if(!a){let a=t1(r*.6+t.t*1.8+e.seed),u=s-Math.sin(t.t*1.1+e.seed)*.05*i+Math.sqrt(1-o*o)*l*.12;for(let e=0;e<1+a*i*.09;e++)n.put(c+r,u+e,.8+a*.2,.06)}}}draw(e){for(let t of this.#e)this.#o(t,e);this.#s(e),this.#c(e),this.#l(e)}#s(e){let{field:t,view:n}=this,{w:r,h:i,cool:a,warm:o,solid:s,close:c}=t,l=m_(),{t:u,heat:d}=e,f=Math.max(n.hz+6,Math.floor(n.y(0,this.at(this.seat+3))-2)),p=e.sea+Math.sin(u*.9)*.05+e.wash*.16,m=n.wide?1:2;for(let t=f;t<i;t++){let h=t>i*.84?2:m;if(h===2&&t&1&&t>f){let e=(t-1)*r;a.copyWithin(t*r,e,e+r),o.copyWithin(t*r,e,e+r),s.copyWithin(t*r,e,e+r)}else for(let f=3;f>=0;f--){let m=-.27*f,g=n.depth(t,m),_=this.at(this.seat),v=n.scale(g),y=this.#i(g),b=f?y+(f-1)*_y:-1e3,x=y+f*_y,S=Math.max(0,Math.floor(n.x(b,g))),C=Math.min(r-1,Math.floor(n.x(x,g))),w=p-m,E=n.worldX(0,g),D=Math.floor(g/.74),O=g/.74-D,k=Math.max(.03,.6/(v*.74)),A=(g*27&255)<<9,j=(g*2.6+30&255)<<9,M=(g*11-u*5&255)<<9,N=t*r,P=(D&1)*.5,F=a2(D,1)*.4;for(let p=S;p<=C;p+=h){let m=E+p/v,y=this.at(m)-g;if(y<0&&(f===0||g>_+1.6)||g<this.#a(m))continue;let x=N+p,S=l[A+(m*27&511)],I=l[A+(m*27+3&511)],L=l[j+(m*2.6&511)],R=m/1.15+P+F,z=Math.floor(R),B=R-z,V=a2(z+f*9,D),H=+(B<k*.6||O<k),U=+(!H&&(B<k*1.6||O>1-k*1.4)),W=.17+V*.09+(S-.5)*.16-H*.09+U*.06,G=.24+V*.14+(S-I)*2.4+U*.2-H*.16,K=c[x];if(f===0){let t=m-y*.28,n=this.#r(t)-.04,r=t-this.seat+.12,i=e.man*Math.sqrt(Math.max(0,1-(r/.3)**2)),a=(n+(n>.5?i:0))/.34,o=T((a-y)*3.4);G*=1-o*.72,W-=o*.025,n>0&&(K=Math.max(K,r1(y/1.6)*T(n*2.4)))}else{let e=(m-b)/_y;K=Math.max(K,r1(e)),G=G*.62+(e>.88?.34:0)}W*=1-K*i1,G*=1-K*a1;let q=T((L-.5+e.wash*.16)*14)*(1-H*.5);if(q>0&&w<0){let e=(l[M+(m*12+u*3&511)]-.5)*7,s=n.y(0,this.depth(p)),c=T(2*s-t+e|0,0,i-1),f=T(p+e*.5|0,0,r-1),h=c*r+f;W+=(a[h]*.94+.02-W)*q*.72,G=G*d+(o[h]*.94-G*d)*q*.72}else G*=d;if(w>0){let e=l[M+(m*14+u*3&511)],t=l[((g*23+u*4&255)<<9)+(m*23-u*3&511)],n=T((.05-Math.abs(e-t))*22)*T(1.3-w*2.2),r=T(1-w*16),i=T(.35+w*1.7);W+=(.44+(e-.5)*.3-W)*i,G*=1-i*.8;let a=Math.max(n*.7,r);W+=(.88-W)*a,G+=(.12-G)*a}for(let e=0;e<h&&p+e<=C;e++)a[x+e]=W,o[x+e]=G,s[x+e]=1}}}}#c(e){let{field:t,view:n}=this,{w:r,h:i,cool:a,warm:o,solid:s}=t,c=m_(),l=this.#a(this.seat),u=e.sea+Math.sin(e.t*.9)*.05+e.wash*.16;for(let t=0;t<r;t++){let d=this.#a(n.worldX(t,l));if(d<n.walk+.8)continue;let f=n.worldX(t,d),p=f-this.#i(d),m=p>0?Math.ceil(p/_y):0;if(m>3)continue;let h=n.scale(d),g=n.y(-.27*m,d),_=n.y(Math.max(u,iv(f,d,n.walk+2)),d);for(let n=Math.max(0,Math.ceil(g));n<Math.min(i,_);n++){let i=n*r+t,l=(n-g)/h,u=Math.floor(l/e2),d=f/.9+u*.5,p=c[((l*40&255)<<9)+(f*40&511)],m=d-Math.floor(d)<1.2/(h*.9)?.08:0,v=+(n-g<1.5),y=v?0:Math.max(r1((n-g-1.5)/(h*.5)),r1((_-n)/(h*.5)));a[i]=(.2+(p-.5)*.2-m+v*.12)*(1-y*i1),o[i]=e.heat*(.2+(p-.5)*.4-m+v*.6)*(1-y*a1),s[i]=1}if(_<=g||e.sea<-1.5)continue;let v=1+t1(f*2.2+e.t*.8)*h*.07,y=h*.9;for(let n=0;n<y;n++){let s=_+n|0;if(s<0||s>=i)continue;let c=s*r+t,l=t1(n*.35+e.t*1.6+f*.7);if(n<v){a[c]=.74+l*.2,o[c]=.08;continue}let u=(1-n/y)*(.35+l*.4);a[c]+=(.12-a[c])*u,o[c]+=(e.heat*.2-o[c])*u}}}#l(e){let{field:t,view:n}=this,{w:r,cool:i,warm:a,solid:o,close:s}=t,c=m_(),{heat:l,t:u}=e;for(let t=0;t<r;t++){let d=this.depth(t);if(d<n.walk+1)continue;let f=n.worldX(t,d),p=this.#r(f);if(p<=0)continue;let m=n.scale(d),h=(t1(f*9)-.5)*.05,g=n.y(p+h,d),_=n.y(p+h,d+.6),v=n.y(0,d);for(let n=Math.max(0,Math.ceil(_));n<v;n++){let d=n*r+t,p=(v-n)/m,h=c[((p*46&255)<<9)+(f*46&511)];if(n<g){let e=f/1.32+.4,t=e-Math.floor(e)<.045?.16:0,n=s[d];i[d]=(.34+(h-.5)*.24-t)*(1-n*i1),a[d]=l*(.78+(h-.5)*.7-t*2)*(1-n*i1),o[d]=1;continue}let _=Math.min(2,Math.floor(p/gy)),y=p/gy-_,b=f/.66+_*.47+a2(_,9)*.5,x=Math.floor(b),S=b-x,C=a2(x,_+20),w=1.1/(m*gy),E=c[((p*46+4&255)<<9)+(f*46+4&511)],D=c[((p*9+50&255)<<9)+(f*9&511)],O=y<w*.9||S<w*.5,k=+(!O&&(y>1-w*1.5||S<w*1.4)),A=T((E-h)*3.2+.12,-.2,.7),j=.2+C*.12+(h-.5)*.2,M=.17+C*.16+A*.5+(D-.46)*.8+k*.32;O&&(j-=.1,M*=.35);let N=T(1-p/(.16+D*.34));j+=N*(.08-j*.2),M*=1-N*.7;let P=c[((p*-30-u*40&255)<<9)+(f*52&511)];e.wash>.05&&P>.66-e.wash*.2&&(j+=e.wash*.4,M*=.7);let F=Math.min(Math.min(y,1-y)*gy,Math.min(S,1-S)*.66),I=Math.max(s[d],r1(F/.07)*.6,r1(p/.7),r1((n-g)/(m*.5))*.9);i[d]=j*(1-I*i1),a[d]=l*M*(1-I*a1),o[d]=1}}}flowers(e,t,n){let{field:r,view:i}=this,{w:a,h:o,cool:s,warm:c}=r,l=l=>{for(let d of this.#t){let f=this.at(d.x)-.06;if(f<i.walk+1)continue;let p=i.scale(f),m=i.x(d.x,f);if(m<-30||m>a+30)continue;let h=i.y(this.#r(d.x)+.1,f+.2),g=(e.flow.at(m,h).x*.05+n*.05)*.05+Math.sin(e.t*1.2+d.seed)*.035,_=Math.max(1,p*.05),v=d.lucks.length;for(let e=0;e<v;e++){let n=e/v,i=h+(n*d.long-Math.sin(Math.min(1,n*4)*Math.PI)*.09)*p,f=m+(d.lean*n+g*n*n*3)*p,y=e&1?1:-1,b=d.lucks[e],x=b<t*(.45+n*.4),S=f+y*_*(.6+b);if(l){let e=Math.ceil(_*1.2);for(let t=0;t<e;t++)for(let n=-e;n<=e;n++){let e=S+p*.09+n|0,r=i+p*.1+t|0;if(e<0||r<0||e>=a||r>=o)continue;let l=r*a+e;c[l]*=.52,s[l]*=.68}continue}let C=T(.75-n*.5+(b-.5)*.7),w=x?_*1.05:_*1.25;for(let e=-w;e<=w;e++)for(let t=-w;t<=w;t++){if(!(x?t*t+e*e<=w*w*(.72+.28*Math.sin(Math.atan2(e,t)*3+b*9)):Math.abs(t*1.5-e*.4*y)+Math.abs(e)<=w))continue;let n=T(C+(e<0?.22:-.08));x?r.put(S+t,i+e,u(.1,.36,n),u(.4,.74,n)):r.put(S+t,i+e,u(.16,.5,n),.02)}}}};l(!0),l(!1)}bare(e){return n1(-.9,-1.8,e)}},s2=[`#1e0c3a`,`#35155e`,`#4d2386`,`#4a4fb0`,`#2fa3d2`,`#5ce8f0`,`#b8f8f6`,`#ffffff`],c2=[`#6e1854`,`#b82c64`,`#ff3f6e`,`#ff6a8a`,`#ffa0b4`,`#fff0f2`],l2={hipY:.56,footLX:-.1,footLY:.31,footLZ:.2,footRX:.07,footRY:.51,footRZ:.27,leftX:-.04,leftY:-.31,leftZ:-.13,rightX:.03,rightY:-.27,rightZ:.2},u2=e=>{e.hipY+=.51,e.footLY+=.51,e.footRY+=.51},d2=1.15,f2=e=>Math.max(0,1-(e/d2)**2),p2={diles:function*(e){let{w:t,h:n,wide:r}=e,i=new cy(e,128,my,hy,r?2.1:void 0);yield;let{view:a,shot:o,field:c}=i,l=r?{px:.5,z:13}:{px:.6,z:30},d=a.worldX(t*l.px,l.z),f=1.78*a.scale(l.z)*1.25,p={x:t*l.px,foot:0,height:f},m=new R({...p,outfit:`hair`,cloth:`#ff5a7e`,trousers:`#d8305f`,skin:`#a9694a`,hair:`#2a1626`,seed:1}),h=new R({...p,outfit:`cap`,cloth:`#f6eef8`,trousers:`#3fb4cc`,skin:`#8d573c`,hair:`#22161c`,shoes:`#f6eef8`,short:!0,seed:0}),g=new f0(.24,.42),_=r?{px:.86,z:25}:{px:.24,z:33},v=a.worldX(t*_.px,_.z),y=new h0(c,a,r?13:8,5),b=new g0(c,a,r?58:34,8),x=new m0(c,a,r?7:6,a.worldX(t*(r?.3:-.1),46),a.worldX(t*(r?1.04:1.1),46),[43,49],4),S=0,C=0;yield,i.palms=r?[new hv(a.worldX(t*.955,44),44,10.5,-.2,1),new hv(a.worldX(t*.99,36),36,11.5,.12,3),new hv(a.worldX(t*-.012,34),34,11,.14,4)]:[new hv(a.worldX(t*.015,34),34,13.4,.05,1),new hv(a.worldX(t*.985,38),38,15,-.05,3)];let w=Y(9),E=r?46:30,D=Array.from({length:E},(e,t)=>({x:w()**.8*(r?.55:.8),up:w(),from:(t+w())/E*.7-.12,pace:w()*9})),O=Array.from({length:r?17:9},(e,t)=>({x:w(),z:u(r?14:25,47,((t+w())/(r?17:9))**.8),seed:w()*40})).sort((e,t)=>t.z-e.z),k=({x:e,z:r,seed:i},l)=>{let u=a.scale(r),d=t*1.3/a.scale(r),f=a.worldX(t*.5,r)+(s(e+C,1)-.5)*d,p=a.x(f,r)+Math.sin(l.t*.5+i)*u*.1,m=a.y(o.level,r)+Math.sin(l.t*1.3+i)*u*.02,h=Math.max(1,u*.13),g=Math.max(2,u*.34),_=.8+.2*t1(l.t*3+i);c.pool(c.warm,p,m-g*.5,4+u*.8,.34*_);for(let e=0;e<g;e++)for(let t=-h;t<=h;t++){let n=T(1-Math.hypot(t,e-g*.35)/g);c.put(p+t,m-e,.3+n*.34,.42+_*(.2+n*.6))}let v=u*1.5;for(let e=1;e<v;e++){let r=m+e|0;if(r>=n)break;let a=1-e/v,o=(t1(e*.5-l.t*2.2+i)-.5)*(1+e*.22),s=h*(.4+t1(e*.9+l.t*3+i)*.8);for(let e=-s;e<=s;e++){let n=p+o+e|0;n>=0&&n<t&&(c.warm[r*t+n]+=.6*a*_)}}},A=0;return{kit:i,act:{edge:e=>a.y(0,51)-1-t1(e*.07)*1.5,step(e,s){let c=e.progress,{sky:f,ocean:p}=o,y=n1(.25,.95,c),b=.5+t1(e.t*.21)*.8;o.level=(e=>.14+n1(.1,.75,e)*.1)(c)-i.hold*.1,o.rough=.08+y*.1+i.hold*.35+i.blow*.5;let x=n1(.52,.56,c)*(1-n1(.62,.67,c));o.rain=x*.45+i.blow*.12,o.gale.x=-(10+b*16+x*22)*(1-i.hold*.8)-i.blow*110,o.gale.y=-i.hold*60,o.screen=.42+t1(e.t*1.7)*.1+e.level*.06,o.exposure=(.9+.1*n1(0,1.6,i.age))*u(.92,.8,y),o.mist=.25,f.cover=u(.46,.6,y),f.glow=.5,f.glowX=t*(r?.42:.32),f.high=u(.34,.26,y),f.heat=u(.44,.38,y),f.sunY=a.hz-n*u(r?.012:-.03,r?.035:.005,n1(0,.9,c)),f.sunR=n*(r?.1:.07),f.sun=1,f.cell=u(.5,.92,n1(0,.6,c)),f.cellX=t*(r?.22:.76),f.turn=.4,f.eye=i.hold*.4,f.eyeX=e.mouse.x,f.eyeY=e.mouse.y,f.drift+=s*(3+x*8),p.t=e.t,p.chop=.24+x*.3+i.hold*.5,p.level=o.level-.1,p.screen=o.screen,p.glow=f.glow,p.flash=i.sky.lit,p.from=50,p.foam=.25,p.body=u(.56,.62,y),p.sunX=f.glowX,p.sun=u(.8,.4,y),C+=s*(.0022+i.blow*.012),A=i.landed,i.landed&&(i.sky.ray(e.mouse.x),i.road.touch(e.mouse.x,Math.max(e.mouse.y,a.shore+20),2,60)),g.x=v,g.z=_.z,g.yaw=r?Math.PI+.62:-Math.PI/2+.3,g.roll+=(Math.sin(e.t*.83)*.004-g.roll)*s*3,g.lamps=.7*n1(.1,.5,i.age),g.tails=.35;let w=g.beams();o.lamps.push(...w),o.hulls.push(g.hull());let E=e.mouse.here?T((e.mouse.x-t*l.px)/t)*.4:0,D=d+Math.sin(i.beat*.098)*.5-E,O=l.z+Math.sin(i.beat*.061)*.4,k=a.scale(O),j=i.windy(e),M=i.beat/4,N=i.beat*.049;for(let[e,t]of[[h,-1],[m,1]])e.place(a.x(D+t*.27*Math.cos(N*.6),O),a.y(0,O)+t*Math.sin(N)*1.5,(t<0?1.82:1.7)*k),e.wade=T((o.level+.02)/1.8,0,.6),e.update(j,M+(t>0?4:0),S>0&&t>0?`spin`:`embrace`,{attention:.35,turn:Math.sin(N)*.35}),i.stand(e),o.level>.06&&Math.random()<s*5&&i.road.touch(e.x,e.foot-o.level*k,.22,11);o.casters.push({x:D-.24,z:O,tall:1.8,lamps:w},{x:D+.24,z:O,tall:1.68,lamps:w}),i.often(21,s)&&i.haze.pour(Math.random()*t,a.shore-4+Math.random()*10,.05,26),i.omen>0&&(i.omened||Math.random()<s*1.3)&&i.burst(t*(.08+Math.random()*(r?.42:.8)),a.hz*(.2+Math.random()*.35),.8),S=Math.max(0,S-s)},air(e){let n=e.progress;b.draw(e,T(.42+n1(.2,.92,n)*.58+_0(a)*.5),o.gale.x,i.hold),y.draw(e,{x:t*(r?.42:.4),y:a.hz*.6,wide:t*.2},A,o.gale.x)},far(e){let n=t*(r?.62:.85),s=e=>{let t=T(1-e/n);return(4+t1(e*.031+4)*17+t1(e*.11)*4)*t**.7};for(let e=0;e<n;e++){let t=s(e);for(let n=0;n<t;n++)c.put(e,a.hz+1-n,.16+t1(e*.3+n*.7)*.07,.14+o.sky.heat*(.12+(n>t-1.6?.3:0)))}for(let n of D){if(e.progress<n.from)continue;let r=n.x*t,i=a.hz-s(r)*n.up*.8,o=(.7+.25*t1(e.t*.6+n.pace))*T((e.progress-n.from)*60);c.put(r,i,.3,Math.max(.3,o));for(let n=1;n<7;n++){let i=(a.hz+n*2|0)*t+(r+Math.sin(e.t*2+n*2+r)*1.4|0);c.warm[i]+=o*.5*(1-n/8)}}x.draw(e,i.beat,{shown:.35+n1(.05,.6,e.progress)*.65,foot:0,heat:o.sky.heat,cheer:Math.max(i.blow,i.omen>0?.7:0)})},middle(e){for(let t of O)k(t,e);if(g.draw(c,a,{screen:o.screen,flash:0,glow:o.sky.glow,day:.8,heat:o.sky.heat,level:Math.max(0,o.level),rough:o.rough,t:e.t,hand:{x:e.mouse.x,y:e.mouse.y,power:e.mouse.here?.6+i.hold:0}},.045),g.lamps>.03)for(let e of g.beams())o.glows.push({x:a.x(e.x+e.dx*1.2,e.z),y:a.y(e.y,e.z),reach:a.scale(e.z)*1.5,cool:.1*g.lamps,warm:.7*g.lamps})},people(e,t){let n=g.beams();for(let r of[h,m])r.draw(e,{...i.lights(t,r.x,l.z,r.height,n),wet:.85})},poke(e,n){return Math.abs(e-h.x)<h.height*.4&&n<h.foot&&n>h.foot-h.height?(S=3,i.burst(t*(r?.4:.5),a.hz*.4,.7),i.road.touch(e,h.foot,1.6,30),!0):Math.hypot(e-a.x(g.x,g.z),n-a.y(.7,g.z))>a.scale(g.z)*2?!1:(g.roll+=.08,i.splash(e,a.y(o.level,g.z),.8),!0)}}}},"soy-peor":function*(e){let{w:t,h:n,wide:r}=e,i=new cy(e,124,s2,c2);yield;let{view:a,shot:o,field:s,ocean:c}=i,l=r?{px:.5,z:17}:{px:.47,z:20},d=r?.2:.12,f=a.worldX(t*l.px,l.z),p=new o2(s,a,l.z-d*f,d,f),m=1.82*a.scale(l.z)*1.25,h=new R({x:t*l.px,foot:0,height:m,outfit:`cap`,cloth:`#f6eef8`,trousers:`#ff5a7e`,skin:`#8f5a40`,hair:`#241627`,shoes:`#c8f6f8`,short:!0,seed:0});yield,i.palms=r?[new hv(a.worldX(t*-.065,15),15,7.2,.26,6),new hv(a.worldX(t*.985,27),27,8.8,-.22,7)]:[new hv(a.worldX(t*.02,20),20,10.5,.16,6)];let g=Y(31),_=Array.from({length:r?30:22},()=>{let e=36+g()**1.3*120;return{x:a.worldX(g()*t*1.1-t*.05,e),z:e,tall:1+g()*1.9,wide:1.8+g()*3,kind:Math.floor(g()*4),lean:(g()-.5)*.24}});_.sort((e,t)=>t.z-e.z);let v=c.waves,y={z:900,height:0,width:16,seed:3,foam:0,x:0,reach:70};v.push(y);let b=1,x={wash:0,white:0,lit:0},S=0,C=0,w=0,E=-1,D=0,O=0,k=0,M=0,N=0,P={...F},I=new h0(s,a,r?15:9,3),L=0,z=(e,n)=>{v.push({z:n,height:0,full:e,width:2.6+e*.62,seed:Math.random()*90,foam:0,x:a.worldX(t*(.3+Math.random()*.3),40),reach:15+Math.random()*16})},B=(e,r)=>{let o=a.x(e.x*.6+f*.4,l.z),s=t*.1+r*t*.11,c=Math.round(40+r*140),u=a.scale(l.z),d=Math.sqrt(420*u*(1.6+r*4.4));for(let r=0;r<c;r++){let r=Math.random()+Math.random()+Math.random()-1.5,c=o+r*s,l=p.depth(T(c,0,t)),u=a.y(p.tall,l),f=d*(.35+t1(c*.06+e.seed)*.95)*(.25+Math.random()*.8)*(1-Math.abs(r)*.42);i.spray.add(c,u+Math.random()*4,r*34+(Math.random()-.5)*30,-f,3.5,.35+Math.random()*.75,a.y(0,l)+2+Math.random()**2*(n*.16))}for(let e=0;e<14+r*26;e++){let e=Math.random()+Math.random()+Math.random()-1.5,n=o+e*s,c=p.depth(T(n,0,t));i.plumes.throw({x:n,y:a.y(p.tall,c),vx:e*24,vy:-d*(.2+Math.random()*.8)*(1-Math.abs(e)*.4),r:5+r*6+Math.random()*7,life:1.5+Math.random(),floor:a.y(.2,c)})}M<.05&&(N=o),x.lit=Math.max(x.lit,.35+r*.65),x.wash=Math.max(x.wash,.5+r*.5),C=Math.max(C,T(1.1-Math.abs(a.x(f,l.z)-o)/(s*1.6))*r)};return{kit:i,act:{step(e,c){let d=e.progress,{sky:m}=o,g=n1(.4,.58,d)*(1-n1(.86,.885,d)),_=n1(.7,.885,d),I=n1(.905,.965,d),R=n1(-.1,.32,d)*(1-n1(.36,.44,d))+.12*n1(.95,1,d),V=a.scale(l.z);x.wash*=Math.exp(-c*.35),x.white*=Math.exp(-c*.55),x.lit*=Math.exp(-c*.5);let H=Math.min(1,c*5);S+=(x.wash-S)*H,k+=(x.white-k)*H,M+=(x.lit-M)*H,C*=Math.exp(-c*1.3),M>.02&&o.glows.push({x:N,y:a.y(4,l.z),reach:t*.16,cool:M*.46,warm:0}),(b-=c*(.7+R*.6))<0&&(b=3.4+Math.random()*3.6,R>.06&&z((1.2+R*2.7)*(.7+Math.random()*.5),105)),i.landed&&g<.3&&z(3+i.landed*9,60);for(let e=v.length-1;e>0;e--){let t=v[e],n=t.full??0;if(t.broke!==void 0){t.broke+=c,t.height=n*f2(t.broke),t.broke>=d2&&v.splice(e,1);continue}t.z-=c*(11+t.height*1.3)*(1-i.hold*.75);let r=p.at(t.x)+1;t.foam=n1(r+24,r+5,t.z),t.full=n*(1+c*.16),t.height+=(t.full-t.height)*Math.min(1,c*1.5),t.z<r+1&&(B(t,T(t.height/9,.1,1.3)),t.full=t.height,t.broke=0)}y.z=l.z+7+420*(1-_)**1.5;let U=d>.69&&d<.885;if(D+=((U||O<d2?1:0)-D)*Math.min(1,c*(i.hurried?6:1.6)),O=U?0:i.hurried||E<0?d2:Math.min(d2,O+c),y.height=(5+_*8.5)*n1(.69,.73,d)*D*f2(O),y.width=u(30,10,_),y.reach=u(320,75,_),y.foam=n1(.55,1,_)*.95,y.x=f+u(6,1,_),E>=0&&E<.885&&d>=.885&&!i.hurried){for(let e=0;e<3;e++)B({...y,x:f+(e-1)*9,seed:e*9},1.3);x.white=1,N=a.x(f,l.z)}E=d;let W=n1(.02,.9,d);m.cover=u(.5,.66,n1(0,.5,d))*(1-I*.3),m.glow=.5,m.glowX=t*(r?.4:.34),m.high=u(.36,.26,W),m.heat=u(.8,.54,W)-I*.08,m.sunY=a.hz-n*u(.2,-.045,W),m.sunR=n*.088,m.sun=1,m.turn=.4+_*.3,m.drift+=c*(5+R*7),m.eye=I*1.15+i.hold*.3*(1-I),m.eyeX=t*(r?.36:.5),m.eyeY=a.hz*(r?.3:.2),o.gale.x=-(18+R*34+_*20)*(1-I*.8)-i.blow*90,o.gale.y=-i.hold*50,o.level=.01+S*.05+n1(.885,.9,d)*.05,o.rough=.16+R*.2+S*.3+i.hold*.3,o.screen=.4+t1(e.t*.9)*.12,o.exposure=(.9+.1*n1(0,1.5,i.age))*u(.95,.72,W)+k*.25,o.mist=.2+S*.2;let G=o.ocean;G.t=e.t,G.chop=(.35+R*1.1+i.hold*.5)*(1-g*.7)*(1-I*.7),G.level=u(-.3,-9,g)-i.hold*1.3*(1-g),G.screen=o.screen,G.glow=m.glow,G.flash=i.sky.lit,G.body=u(.4,.34,W),G.sunX=m.glowX,G.sun=u(1,.45,W),G.from=Math.max(a.walk+1,a.depth(n)*.96),G.foam=.3+R*.45,Math.random()<c*(.05+_*.2)&&i.sky.ray(t*(.1+Math.random()*.5),.6),i.landed&&i.sky.ray(e.mouse.x),i.often(21,c)&&i.haze.pour(Math.random()*t,a.y(1.4,24),.03+R*.05,18);let K=a.y(0,l.z),q=i.windy(e);h.place(a.x(f,l.z)-C*2.5,K,1.82*V),L=Math.max(0,L-c);let J=L>0||i.omen>0,ee=e.mouse.here&&Math.abs(e.mouse.x-h.x)<t*.2;w+=((J?2.6:+!!ee)-w)*c*1.5,h.update(i.age<=c?{...q,dt:1}:q,i.beat/4,t=>{let n=Math.sin(e.t*1.1)*.006;Object.assign(t,F,l2),t.yaw=1.85-w*.35,t.leanY=1+n,t.leanZ=-.3-R*.08+Math.sin(e.t*.31)*.05,t.nod=.1+Math.sin(e.t*.23)*.16,t.look=Math.sin(e.t*.19)*.3-w*.6,t.footLZ+=Math.sin(e.t*1.35)*.035;let i=n1(.75,.79,d)*(1-n1(.92,.95,d));i>0&&(A(`summon`,5+n1(.79,.86,d)*5,P),P.yaw=2.5,r&&u2(P),j(t,P,i));let a=T(i*n1(.876,.886,d)*(1-n1(.9,.92,d))+C*.8*(1-i));a>.01&&(A(`crouch`,e.t,P),P.yaw=2.2,r&&u2(P),j(t,P,a))},{attention:0}),i.stand(h);let{bones:Y,height:te}=h,ne=a.y(p.tall,l.z);for(let[e,t,n]of[[Y.hip,.46,.05],[Y.handL,.13,.01],[Y.handR,.13,.01],[Y.toeL,.14,.01],[Y.toeR,.14,.01]]){let r=Math.abs(ne-e.y-n*te)/te;s.rest(e.x,ne,t*te,t*te*.4,T(1.4-r*14))}o.casters.push({x:f,z:l.z,tall:1.8,lamps:[]})},air(e){let n=n1(.4,.58,e.progress);I.draw(e,{x:t*(r?.36:.5),y:a.hz*u(.6,.72,n),wide:t*.22},Math.max(i.landed,k*.3),o.gale.x),s.behind=!0;let c=u(t*1.02,t*-.04,T(e.progress*1.25)),l=a.wide?1:.8,d=Math.sin(e.t*.7)*.06+T(e.flow.at(c,a.hz-8).x/300,-.4,.4);for(let e=0;e<19*l;e++){let t=a.hz-2-e,n=c+d*e;for(let r=0;r<(19*l-e)*.5;r++)s.put(n+r,t,.8,.12+r*.03);for(let r=1;r<(16*l-e)*.36;r++)s.put(n-r,t,.62,.3)}for(let e=-7*l;e<9*l;e++)s.put(c+e,a.hz-1,.2,.25),Math.abs(e)<6*l&&s.put(c+e,a.hz,.16,.2);s.behind=!1},far(e){let t=o.ocean.level;if(t<-1.6)for(let n of _)V(n,t,e.t);let n={t:e.t,heat:o.sky.heat,sea:t,wash:S,sunX:o.ocean.sunX,sun:o.ocean.sun,man:.9};p.water(n),p.draw(n),p.flowers(e,.42+_0(a)*.58,o.gale.x)},people(e,t){h.draw(e,i.lights(t,h.x,l.z,h.height,[]))},poke(e,t){return Math.abs(e-h.x)>h.height*.3||t>h.foot||t<h.foot-h.height?!1:(L=4,!0)}}};function V(e,n,r){let{x:i,z:c,kind:l,lean:u}=e,d=a.scale(c),f=a.y(iv(i,c,o.ocean.from),c)+1,p=Math.min(f,a.y(n,c)),m=a.x(i,c),h=e.wide/2*d,g=e.tall*d;if(m<-h||m>t+h)return;let _=T((c-40)/160),v=.3+(l===2?.22:0)+_*.1,y=[.26,.4,.04,.5][l]*(1-_*.4),b=o.sky.glowX>m?1:-1;if(f<=p&&s.press(m,f,h*1.9,6,1),l===0||l===2){for(let e=-h;e<=h;e++){let t=e/h,n=g*(l===2?.55:.8)*Math.sqrt(1-t*t);for(let r=0;r<n;r++){if(f-r>p)continue;let n=Math.sin(e*.9+Math.sin(r*.7+i)*1.8),a=T(t*b*.6+r/g),o=r1(r/(g*.75));s.put(m+e,f-r,(v+a*.2+n*.05)*(1-o*i1),(y+a*.22+n*.05)*(1-o*a1))}}return}let x=(e,t,n,a,o)=>{let c=n+Math.sin(r*.9+i+o)*.05,u=e+Math.sin(c)*a,d=t-Math.cos(c)*a,f=T(Math.sin(c)*b*.5+.5);if(t<=p+1&&(s.stroke(e,t,u,d,v+f*.15,y+f*.2),o>1&&s.stroke(e+1,t,u+1,d,v,y)),o===0||a<1.5)return;let m=l===3?.5:.34;x(u,d,n-m,a*.72,o-1),x(u,d,n+m*.9,a*.76,o-1)};for(let e of[-.5,0,.5])x(m+e*h*.5,f,u+e,g*.36,3)}},"tu-no-metes-cabra":function*(e){let{w:t,h:n,wide:r}=e,i=new cy(e,132,ly,uy);yield;let{view:a,shot:o,field:c}=i,l={px:r?.62:.56,z:r?15.2:19},f=a.worldX(t*l.px,l.z),p=(e,t,n,r,i,o)=>({side:e,at:f+e*(2+t),out:t,z:n,tall:r,late:o*.13,body:new R({x:a.x(f+e*(2+t),n),foot:a.y(0,n),height:r*a.scale(n)*1.25,outfit:i,...dy[o],seed:o})}),m=p(-1,0,l.z,1.84,`cap`,0),h=p(1,0,l.z+.3,1.74,`hair`,1),g=[...r?[p(-1,2.3,18.4,1.76,`cap`,2),p(-1,3.9,17.2,1.7,`hair`,4),p(1,1.9,18.8,1.74,`hair`,3),p(1,3.6,17.4,1.82,`cap`,5)]:[p(-1,.7,21,1.76,`cap`,2),p(1,.7,21.2,1.72,`hair`,3)],h,m].sort((e,t)=>t.z-e.z),_=[new f0(.5),new f0(.3,.34),new f0(.95,.12)],[v,y,b]=_;v.x=a.worldX(t*(r?.365:.3),25),v.z=25,v.yaw=-Math.PI/2+.62,y.x=a.worldX(t*(r?.955:.97),23),y.z=23,y.yaw=-Math.PI/2-.72;let x={x:a.worldX(t*(r?.605:.58),31),z:31,r:r?6.6:4.4},S=new mv(c,a),C=new h0(c,a,r?16:9,11),w=new m0(c,a,r?24:14,a.worldX(t*(r?.12:-.1),46),a.worldX(t*(r?1.04:1.1),46),[43,49],21);yield,i.palms=r?[new hv(a.worldX(t*.455,46),46,12,.14,8),new hv(a.worldX(t*.99,37),37,11,-.1,9),new hv(a.worldX(t*-.012,30),30,11,.2,5)]:[new hv(a.worldX(t*.02,32),32,13,.1,8),new hv(a.worldX(t*.99,36),36,14,-.1,9)];let E=t*(r?.455:.5),D=1.2,O=0,k=0,A=4.6,j=0,M,N=0,P=Array.from({length:110},(e,t)=>({k:t*.618%1,a:t*2.4,r:t1(t)}));return{kit:i,act:{edge:e=>a.y(0,51)-1-t1(e*.05+3)*1.6,step(e,s){let c=e.progress,{sky:l}=o,d=n1(.35,.95,c),p=n1(.08,.16,c)*(1-n1(.86,.9,c)),S=n1(.42,.7,c)*(1-n1(.88,.94,c)),C=n1(.88,.94,c);j+=(T(S+i.hold)-j)*Math.min(1,s*2),o.level=.012,o.rough=.12+i.hold*.3+i.blow*.4,o.gale.x=-(12+t1(e.t*.3)*18)*(1-i.hold)-i.blow*120,o.gale.y=-S*16-i.hold*60,o.screen=.4+t1(e.t*1.4)*.12,o.exposure=(.9+.1*n1(0,1.4,i.age))*u(.95,.84,d),o.mist=.2+S*.3,l.cover=u(.36,.55,d),l.glow=.5,l.glowX=t*(r?.43:.42),l.high=u(.38,.24,d),l.heat=u(.82,.62,d),l.sunY=a.hz-n*u(.15,.03,n1(0,.85,c)),l.sunR=n*.08,l.sun=1,l.turn=.4+j*.9,l.drift+=s*(4+j*8);let w=o.ocean;w.t=e.t,w.chop=.36,w.level=-.1,w.screen=o.screen,w.glow=l.glow,w.flash=i.sky.lit,w.foam=.35,w.body=u(.52,.48,d),w.sunX=l.glowX,w.sun=u(.95,.55,d),i.landed&&i.burst(e.mouse.x,Math.min(e.mouse.y,a.hz*.6),.6+i.landed*.6);let E=C*1.1+(i.omen>0?1.2:0);(i.omened||Math.random()<s*E)&&i.burst(t*(.06+Math.random()*(r?.46:.88)),a.hz*(.14+Math.random()*.4),.75+Math.random()*.4);let P=p*(.95+e.level*.5+j*.65)*(1-i.hold*.55)+i.blow*p*.7;O+=(P-O)*Math.min(1,s*1.4),k+=(T(O*.62+t1(e.t*.7)*.3)-k)*Math.min(1,s*2),D+=O*s,b.x=x.x+Math.cos(D)*x.r,b.z=x.z+Math.sin(D)*x.r*.72,b.yaw=D+Math.PI/2+k*.85,b.roll=-k*.075,b.pitch=Math.sin(e.t*7)*.006*O,b.wheels+=s*(4+O*26);for(let t of[-.8,.8]){let[n,r,o]=b.world(-1.5,.1,t),c=a.x(n,o),l=a.y(Math.max(0,r),o),u=a.scale(o);if(O>.02&&i.haze.pour(c,l-u*.3,15.4*O*Math.min(1,O)*s,u*(.8+Math.random()*.7)),i.often(O*41,s)&&i.road.touch(c,l,.4,7),t>0&&k>.45&&t1(e.t*2.3)>.52)for(let e=0;e<240*s;e++)i.spray.add(c,l-1,Math.cos(b.yaw+Math.PI)*(50+Math.random()*130)+(Math.random()-.5)*40,-Math.random()*60,.4+Math.random()*.9,-.55-Math.random()*.45,l+Math.random()*7)}let F=e=>+(i.age>e)*T((i.age-e)*3);v.lamps=.55*F(.05),y.lamps=.5*F(.9),b.lamps=.5*F(.3),v.tails=y.tails=.3+C*.2,b.tails=.4+O*.3+C*.4;for(let e of _){if(e.tails>.05){let[t,,n]=e.world(-2.9,.6,0);o.lamps.push({x:t,y:1.2,z:n,dx:0,dz:0,power:e.tails*.9,fire:!0})}o.lamps.push(...e.beams()),o.hulls.push(e.hull())}v.roll=Math.sin(e.t*23)*.003+e.bass*.006,y.roll=Math.sin(e.t*19+1)*.003-e.bass*.005;let L=u(4,1.7,n1(.08,.6,c));A+=(L-A)*s*1.2;let R=i.windy(e),z=i.beat/2;N-=s;for(let e of g){let{body:t,side:n,z:r}=e,l=a.scale(r),u=f+n*(A*.5+e.out),d=a.x(u,r);t.place(a.x(e.at,r),a.y(0,r),e.tall*l);let p=e===m||e===h,g=I(p?fy:py,z-e.late*2,c);C>.3&&(g=e.late%.26<.1?`wave`:`swing`),e===M&&N>0&&(g=p?`hit`:`leap`),t.update(R,z-e.late,g,{goalX:d,attention:p?.8:.45,turn:-n*(p?.95:.55)*(g===`box`?.35:1)}),e.at=a.worldX(t.x,r),i.stand(t),i.blow>.4&&Math.random()<s*6&&i.road.touch(t.x,t.foot,.5,9),o.casters.push({x:a.worldX(t.x,r),z:r,tall:e.tall,lamps:p?[...v.beams().slice(0,1),...y.beams().slice(0,1)]:[]})}i.often(17,s)&&i.haze.pour(Math.random()*t,a.shore+4,.08,24)},funnel:()=>({power:j,x:E,lean:a.x(x.x,x.z)-E}),air(e){C.draw(e,{x:E,y:a.hz*u(.62,.4,j),wide:t*u(.2,.13,j)},i.landed,o.gale.x)},far(e){S.draw(e.t,.5+n1(.1,.6,e.progress)*.5,o.gale.x,0),w.draw(e,i.beat,{shown:.4+n1(0,.4,e.progress)*.6,foot:0,heat:o.sky.heat,cheer:Math.max(i.blow,i.omen>0?.7:0,n1(.88,.94,e.progress))})},middle(e){let n={screen:o.screen,flash:0,glow:o.sky.glow,day:.85,heat:o.sky.heat,level:.012,rough:o.rough,t:e.t,hand:{x:e.mouse.x,y:e.mouse.y,power:e.mouse.here?.6+i.hold:0}};for(let e of[..._].sort((e,t)=>t.z-e.z)){e.draw(c,a,n,e===b?.03:.045);for(let t of e.beams()){let e=a.scale(t.z),n=T(.3-t.dz);for(let[r,i]of[[.5,.75],[2.6,.4],[5.2,.2]])t.z+t.dz*r>a.walk+4&&o.glows.push({x:a.x(t.x+t.dx*r,t.z+t.dz*r),y:a.y(t.y,t.z+t.dz*r),reach:e*(.9+r*.5),cool:.55*t.power*i,warm:.08*t.power*i*(.5+n*.5)})}let[t,r,i]=e.world(-2.5,.66,0);o.glows.push({x:a.x(t,i),y:a.y(r,i),reach:a.scale(i)*1.5,cool:0,warm:e.tails*.16})}let r=j*n1(.45,.6,e.progress);if(r<.05)return;let l=a.x(x.x,x.z),d=a.y(0,x.z);for(let n of P){let i=s(n.k+e.t*(.05+n.r*.07),1),a=(14+i**1.5*t*.16)*(.5+n.r*.6),o=n.a+e.t*(3.4-i*1.8),f=u(l,E,i**.7),p=f+Math.cos(o)*a+Math.sin(i*5+e.t)*14*i,m=d-i*d*1.05+Math.sin(o)*a*.2,h=Math.sin(Math.PI*i)**.5*r*(Math.sin(o)>0?1:.45);for(let e=0;e<4;e++){let n=o-e*.05,r=(m+e*.4|0)*t+(f+Math.cos(n)*a+(p-f-Math.cos(o)*a)|0);r>0&&r<c.warm.length&&(c.warm[r]+=h*(.4-e*.09))}}},people(e,t){let n=[...v.beams().slice(0,1),...y.beams().slice(0,1),...b.beams().slice(0,1)];for(let r of g)r.body.draw(e,{...i.lights(t,r.body.x,r.z,r.body.height,r===m||r===h?n:[]),wet:.22})},poke(e,t){if(M=g.findLast(({body:n})=>Math.abs(e-n.x)<n.height*.25&&t<n.foot+4&&t>n.foot-n.height))return N=1.6,i.road.touch(e,M.body.foot,1.2,22),!0;let n=_.find(n=>Math.hypot(e-a.x(n.x,n.z),t-a.y(.7,n.z))<a.scale(n.z)*2);if(!n)return!1;let[r,,o]=n.world(-2.4,.3,0);for(let e=0;e<4;e++)i.haze.pour(a.x(r,o),a.y(.3,o),.7,a.scale(o)*(.8+e*.2));for(let e=0;e<30;e++)i.spray.add(a.x(r,o),a.y(.2,o),Math.cos(Math.random()*d)*90,-Math.random()*80,.8,-.8,a.y(0,o)+3);return!0}}}}},m2=e=>e in p2,h2=10,g2=14,_2=4,e4=2,t4=(e,t)=>z(function*(n){function*r(e,r){let i=yield*n4(e,t);for(let e=0;e<r;e++){yield;let t=n();t&&(yield*i.play(t.ctx,{...t.f,dt:1/60,t:t.f.t+e/60}))}yield}if(yield*h_(),n()){let{w:t,h:n,px:i}=e;yield*r(x(Math.ceil(t/_2),Math.ceil(n/_2),i*_2),g2),yield*r(e,e4)}return yield*n4(e,t)},td(e));function*n4(e,t){let{kit:n,act:r}=yield*p2[m2(t)?t:`diles`](e),{field:i,view:a,shot:o}=n,{screen:s}=a,c=s.x+s.w/2,l=i.w*.3,u=e=>o.screen/(1+((e-c)/l)**2*1.4),d=(e,t)=>{t>a.shore&&n.road.touch(e,t,.32,4)};function*f(e){let t=n.sky.lit;i.clear(),i.sea=a.hz,n.sky.draw(i,a.hz,e.t,o.sky,s),yield,n.ocean.draw(o.ocean),yield,r.air?.(e),n.set.picture(e.t,o.screen),yield,n.set.draw(e,o.gale,o.screen,t),i.behind=!1,yield,r.far?.(e);for(let t of n.palms){let n=a.scale(t.z),s=[a.x(t.x,t.z),a.y(0,t.z),n*2.1,n*.62];r.edge?i.rest(...s,.95):i.press(...s,.95),i.fore=t.z<35,t.draw(i,a,e,o.gale,{x:o.sky.glowX,y:o.sky.sunY,power:.7,haze:T((t.z-a.walk)/500),heat:o.sky.heat}),i.fore=!1,yield}if(r.edge){let i={t:e.t,level:o.level,rough:o.rough,screen:o.screen,flash:t,glow:o.sky.glow,day:.85,body:o.ocean.body,moon:o.sky.glowX,heat:o.sky.heat*.72,lamps:o.lamps,casters:o.casters,hulls:o.hulls,start:r.edge};n.road.begin(i);for(let e=0;e<h2;e++)yield,n.road.pave(i,e/h2,(e+1)/h2)}yield,r.middle?.(e),yield,o.glows.push({x:c,y:s.y+s.h,reach:i.w*.17,cool:.3+o.screen*.3,warm:0}),e.mouse.here&&o.glows.push({x:e.mouse.x,y:e.mouse.y,reach:34+n.hold*40,cool:0,warm:.34+n.hold*.5}),n.haze.draw(o.glows,.4+t*.2,o.sky.heat*.14,e.t,s,a.wide?i.h:a.shore+i.h*.24),yield,n.set.picture(e.t,o.screen*.5,!i.whole),yield}function*p(e,t){let c=n.step(t),l={...t,progress:n.tell(t)};r.step(l,c),yield;let p=r.funnel?.()??{power:0,x:0,lean:0};n.plumes.step(c,n.haze,o.gale,n.spray),yield,n.haze.step(c,l.flow,o.gale,{rise:7+p.power*14,fade:.2+o.rain*.25,column:p.power,x:p.x,lean:p.lean,tall:a.shore}),yield,yield*f(l),i.leave(),i.show(e,o.exposure,s),yield,l.title(e),yield,r.people(e,l),yield,i.raise();let m=n.sky.lit;n.spray.draw(l,o.gale,e=>.2+u(e)*.9+m*.6,d),n.rain.draw(l,o.rain,o.gale,a.shore,(e,t)=>{let n=l.mouse.here?Math.exp(-((e-l.mouse.x)**2+(t-l.mouse.y)**2)/2600)*.5:0;return[u(e)*.34+m*.45,n]},d),i.showFront(e)}return{screen:s,play:p,poke(e,t){r.poke?.(e,t)||(t<a.hz?(n.sky.ray(e,.9),n.burst(e,t,.55)):n.splash(e,t,.7))},draw(e,t){B(p(e,t))}}}var r4=512,i4=511,a4=null;function Q(e,t){let n=a4??=function(){let e=new Float32Array(r4*r4),t=.52;for(let n=0;n<6;n++){let r=64>>n,a=r4/r,o=Float32Array.from({length:a*a},(e,t)=>{let r=Math.sin(t%a*127.1+Math.floor(t/a)*311.7+n*74.7)*43758.5453;return r-Math.floor(r)});for(let n=0;n<r4;n++){let s=Math.floor(n/r),c=i(n/r-s),l=s*a,d=(s+1)%a*a;for(let s=0;s<r4;s++){let f=Math.floor(s/r),p=i(s/r-f),m=(f+1)%a,h=u(o[l+f],o[l+m],p);e[n*r4+s]+=t*u(h,u(o[d+f],o[d+m],p),c)}}t*=.5}return e}(),r=Math.floor(e),a=Math.floor(t),o=e-r,s=r&i4,c=r+1&i4,l=(a&i4)<<9,d=(a+1&i4)<<9,f=n[l+s]+(n[l+c]-n[l+s])*o;return f+(n[d+s]+(n[d+c]-n[d+s])*o-f)*(t-a)}var o4=(e,t,n)=>i(T((n-e)/(t-e))),s4=(e,t,n)=>Float64Array.from({length:e},(e,r)=>Math.exp(-(((r-t)/n)**2))),$=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},c4=Float32Array.from({length:16},(e,t)=>(C(t&3,t>>2)-.5)*.9+.5),l4=(e,t)=>c4[(t&3)*4+(e&3)],u4=255,d4=e=>{let t=e.getContext(`2d`);if(!t)throw Error(`Canvas 2D is not available`);return t},f4=(e,t)=>{let n=T(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n)),i=c(e[r+1]);return c(e[r]).map((e,t)=>u(e,i[t],n-r))},p4=class{ramps;haze;#e;#t;table;air=[0,0,0];lamp;hour=-1;version=0;constructor(e,t,n){this.ramps=e,this.haze=t,this.#e=Object.keys(e).filter(t=>t in e),this.#t=new Map(this.#e.map((e,t)=>[e,t])),this.table=new Uint8ClampedArray(this.#e.length*48*3),this.lamp=c(n),this.set(0)}id(e){return this.#t.get(e)??-1}set(e){if(Math.abs(e-this.hour)<.012)return;this.hour=e,this.version++,this.#e.forEach((t,n)=>{let[r,i]=this.ramps[t];for(let t=0;t<48;t++){let a=(t/47)**2.1,o=f4(r,a),s=f4(i,a);for(let r=0;r<3;r++)this.table[(n*48+t)*3+r]=Math.round(u(o[r],s[r],e))}});let t=c(this.haze[0]),n=c(this.haze[1]);for(let r=0;r<3;r++)this.air[r]=u(t[r],n[r],e)}hex(e,t){let n=(this.id(e)*48+Math.round(T(t)*47))*3;return`#${(this.table[n]<<16|this.table[n+1]<<8|this.table[n+2]).toString(16).padStart(6,`0`)}`}airHex(){let[e,t,n]=this.air.map(Math.round);return`#${(e<<16|t<<8|n).toString(16).padStart(6,`0`)}`}},m4=.34,h4=(e,t,n=2)=>e>=t?0:Math.max(1-Math.max(0,e-n*.5)/n,.68*(1-e/t)**1.2),g4=class{x;y;w;h;z;ramp;light;#e;#t;#n;canvas;#r;#i;#a=-1;haze=[0,0];wrap=!1;constructor({x:e,y:t,w:n,h:r,z:i}){this.x=Math.round(e),this.y=Math.round(t),this.w=Math.ceil(n),this.h=Math.ceil(r),this.z=i;let a=this.w*this.h;this.ramp=new Uint8Array(a).fill(u4),this.light=new Uint8Array(a),this.#e=new Uint8Array(a),this.#t=new Uint8Array(a),this.#n=new Uint8Array(a),this.canvas=w(this.w,this.h,()=>{}),this.#r=d4(this.canvas),this.#i=this.#r.createImageData(this.w,this.h)}#o(e,t){let n=Math.round(e)-this.x,r=Math.round(t)-this.y;return this.wrap&&(n<0||n>=this.w)&&(n=s(n,this.w)),n<0||r<0||n>=this.w||r>=this.h?-1:r*this.w+n}set(e,t,n,r){let i=this.#o(e,t);i<0||(this.ramp[i]=n,this.light[i]=T(r)*255,this.#e[i]=0,this.#n[i]=0)}occlude(e,t,n){let r=this.#o(e,t);r>=0&&(this.#n[r]=Math.max(this.#n[r],T(n)*255))}rest(e,t,n,r,i=1){let a=Math.ceil(r);for(let o=-a;o<=a;o++)for(let a=Math.floor(e-r);a<=t+r;a++){let s=Math.max(0,e-a,a-t),c=Math.hypot(s,o>0?o*1.5:o);c<=r&&this.occlude(a,n+o,i*h4(c,r+.5))}}repeat(e,t){this.ramp[e]=this.ramp[t],this.light[e]=this.light[t],this.#n[e]=this.#n[t]}copy(e,t){this.ramp.set(e.ramp),this.#n.set(e.#n);for(let n=0;n<this.light.length;n++)this.light[n]=e.light[n]*t}block(e,t,n,r,i,a){for(let o=0;o<r;o++)for(let r=0;r<n;r++)this.set(e+r,t+o,i,a)}line(e,t,n,r,i,a,o=1){let s=Math.max(1,Math.ceil(Math.max(Math.abs(n-e),Math.abs(r-t))));for(let c=0;c<=s;c++)this.block(e+(n-e)*c/s-(o-1)/2,t+(r-t)*c/s-(o-1)/2,o,o,i,a)}shade(e,t,n){let r=this.#o(e,t);r>=0&&(this.light[r]=T(this.light[r]/255+n)*255)}lamp(e,t,n,r=0){let i=this.#o(e,t);i<0||(this.#e[i]=T(n)*255,this.#t[i]=T(r)*254)}has(e,t){let n=this.#o(e,t);return n>=0&&this.ramp[n]!==u4}blank(e){return this.ramp[e]===u4}erase(e){this.ramp[e]=u4}clear(){this.ramp.fill(u4),this.#a=-1}behind(e){return e-this.#a}paint(e){this.#a=e.version;let{data:t}=this.#i,{table:n,air:r,lamp:i,hour:a}=e,[o,s]=this.haze,c=a*254;for(let e=0,a=0;e<this.h;e++){let l=u(o,s,e/this.h);for(let o=0;o<this.w;o++,a++){let s=this.ramp[a],u=a*4;if(s===u4){t[u+3]=0;continue}let d=l4(o,e),f=1-this.#n[a]/255*m4,p=this.light[a]/255*f*47+d|0;p>=48&&(p=47);let m=(s*48+p)*3,h=l>0?Math.min(1,(l*24+d|0)/24):0,g=this.#e[a]&&c>=this.#t[a]?this.#e[a]/255:0;for(let e=0;e<3;e++){let a=n[m+e]+(r[e]-n[m+e])*h;t[u+e]=a+(i[e]-a)*g}t[u+3]=255}}this.#r.putImageData(this.#i,0,0)}draw(e,t,n=0,r=0){let i=t.camera.place(this.x+n,this.y+r,this.z);_4(e,this.canvas,i.x,i.y,i.scale)}};function _4(e,t,n,r,i){if(Math.abs(i-1)>.002){let[a,o]=[t.width*i,t.height*i].map(Math.round);e.drawImage(t,Math.round(n),Math.round(r),a,o);return}let a=e.imageSmoothingEnabled;e.imageSmoothingEnabled=!0,e.drawImage(t,n,r),e.imageSmoothingEnabled=a}var e3=12,t3=class{plate;speed;seed;#e=new Float32Array(200);#t=0;#n=null;#r=null;constructor(e,t,n=0){this.plate=e,this.speed=t,this.seed=n,e.wrap=!0}draw(e,t,n,r=0){let{plate:i}=this;this.#t+=t.dt*this.speed*(.7+t.level*.7);let a=Math.sin(t.t*.23+this.seed)*2,o=t.camera.place(0,i.y+r+a,i.z),{scale:c}=o,l=this.#t-o.x/c,u=Math.floor(l/e3),d=u-(this.#n??u);this.#n=u,d>0&&this.#e.copyWithin(0,d),d<0&&this.#e.copyWithin(-d,0),this.#r??=d4(w(n+24,i.h+28,()=>{}));let f=this.#r;f.clearRect(0,0,f.canvas.width,f.canvas.height);let p=Math.exp(-t.dt*.9),m=(u*e3-l)*c,h=T(o.y+12,0,t.camera.place(0,9999,1).y);for(let e=0;e*e3<f.canvas.width;e++){let r=t.flow.at(T(m+(e+.5)*e3*c,0,n-1),h);this.#e[e]=T((this.#e[e]+Math.hypot(r.x,r.y)*t.dt*.55)*p,0,26);let a=s((u+e)*e3,i.w),o=Math.min(e3,i.w-a),l=Math.round(this.#e[e]);if(f.drawImage(i.canvas,a,0,o,i.h,e*e3,l,o,i.h),o<e3){let t=e3-o;f.drawImage(i.canvas,0,0,t,i.h,e*e3+o,l,t,i.h)}}_4(e,f.canvas,m,o.y,c)}},n3=-1e9,r3=new Float32Array,i3=new Float32Array;function a3(e,t,n,r,i=[.25,1],a=0){let o=Math.max(...n.map(e=>e.r)),s=Math.ceil(o*1.2)+1,c=Math.floor(Math.min(...n.map(e=>e.x)))-s,l=Math.floor(Math.min(...n.map(e=>e.y)))-s,d=Math.ceil(Math.max(...n.map(e=>e.x)))+s-c+1,f=Math.ceil(Math.max(...n.map(e=>e.y)))+s-l+1;r3.length<d*f&&(r3=new Float32Array(d*f),i3=new Float32Array(d*f));let p=r3.fill(n3,0,d*f),m=a?2.05:1.7;for(let o of n){let n=Math.ceil(o.r*1.2);for(let s=-n;s<=n;s++)for(let f=-n;f<=n;f++){let n=(f*f+s*s)/(o.r*o.r);if(n>m)continue;let h=Math.round(o.x+f),g=Math.round(o.y+s),_=Q(h*2.6+o.r*9,g*2.6)-.5,v=Q(h*7.3,g*7.3+o.r)-.5,y=a?$(h>>1,g+(h&1)>>1)-.5:0,b=n+_*.9+v*.5+y*.7;if(b>1)continue;let x=Math.sqrt(1-Math.max(0,b))*o.r+o.y*.35,S=(g-l)*d+h-c;if(p[S]>=x)continue;p[S]=x,i3[S]=Math.sqrt(Math.max(0,1-n))*o.r+o.y*.35;let C=T(f/o.r,-1,1),w=T(s/o.r,-1,1),E=Math.sqrt(Math.max(0,1-C*C-w*w)),D=C*r.x*.6-w*r.y*.75+E*.24,O=_*.7+v*.5+y*.5;e.set(h,g,t,u(i[0],i[1],T(.4+D*.55+O)))}}if(o<2.5)return;let h=Math.max(1,Math.round(o*.22));for(let t=h;t<f-h;t++)for(let n=h;n<d-h;n++){let r=t*d+n;if(p[r]===n3)continue;let i=0;for(let e of[h,h*d,h*3,h*3*d]){if(r<e||r+e>=d*f||p[r-e]===n3||p[r+e]===n3)continue;let t=(i3[r-e]+i3[r+e])/2-i3[r],n=e===h*3||e===h*3*d;i=Math.max(i,Math.min(n?.6:1,t/(o*(n?.5:.17))))}i>.2&&e.occlude(c+n,l+t,i)}}function o3(e,t,n,r=.9){for(let i=e.x;i<e.x+e.w;i++){let a=Math.round(t(i));for(let t=a-Math.ceil(n);t<a+14;t++)e.occlude(i,t,r*h4(Math.max(0,a-t),n))}}function s3(e,t,n,{r,seed:a,range:o}){e.wrap=!0;let[s,c]=o??[.25,1],l=[],d=e.y+r*2.2;for(let n=Math.round(d-r*.3);n<e.y+e.h;n++)for(let r=0;r<e.w;r++){let i=(n-d)/e.h,o=Q(r*.9+a*60,n*3.4)-.5;if(n<d&&o<.1)continue;let l=Q(r*3.4,n*6)-.5;e.set(e.x+r,n,t,u(s,c,.4-i*.4+o*.8+l*.16))}let f=Math.max(3,Math.round(e.w/(r*4.2)));for(let t=0;t<f;t++){let n=e.x+(t+$(t,a)*.8)/f*e.w,i=r*(.35+$(t,a+2)**1.6*.85),o=1.5+$(t,a+4)*1.6;for(let e=0;e<11;e++){let r=e/10*2-1,s=1-r*r,c=$(t*13+e,a+6);l.push({x:n+r*i*o*1.25,y:d-s*i*(.5+c*.75),r:i*(.3+s*.42+c*.22)})}}let p=d+r*.5;for(let t=Math.round(p-r*1.3);t<p+r*1.6;t++){let n=1-Math.abs(t-p)/(r*(t<p?1.3:1.6));for(let r=0;r<e.w;r++)e.occlude(e.x+r,t,.5*i(T(n)))}a3(e,t,l,n,o)}function c3(e,t){let n=e.w-t;for(let r=0;r<e.h;r++)for(let i=0;i<t;i++){if(l4(i,r)<i/t)continue;let a=r*e.w+i;e.repeat(a,a+n)}return n}function l3(e,t,n,r,i,a,o=!1){let c=t.camera.place(0,n.y,n.z),{scale:l}=c,u=r*l,d=Math.round(n.h*l),f=o&&Math.abs(l-1)<.002;for(let t=-s(i*l-c.x,u);t<a;t+=u){let i=Math.round(t),a=Math.round(c.y);if(f)e.drawImage(n.canvas,0,0,1,n.h,Math.floor(t)-1,a,3,d),e.imageSmoothingEnabled=!0,e.drawImage(n.canvas,0,0,r,n.h,t,c.y,r,n.h),e.imageSmoothingEnabled=!1;else{let o=Math.round(t+u)-i;e.drawImage(n.canvas,0,0,r,n.h,i,a,o,d)}}}function u3(e,t,n,r,{grain:i=1,seed:a=0,base:o=.46,strong:s=1,bottom:c=1/0}={}){let l=Math.min(e.y+e.h,c);for(let c=e.x;c<e.x+e.w;c++){let u=Math.round(n(c)),d=(n(c+3)-n(c-3))/6;for(let n=Math.max(e.y,u);n<l;n++){let l=n-u,f=(c*1.25+l*.32*Math.sin(c*.011+a))/i,p=l*.42/i,m=Q(f+a*50,p+a*20),h=(Q(f+2.2+a*50,p+a*20)-m)*r.x*5.2*s,g=(Q(c*2.3+a,n*2.3)-.5)*.16,_=l<2?.16:0;e.set(c,n,t,o+h+d*-r.x*.28+g+_-l*8e-4)}}}function d3(e,t,n,r,i,a,o,s=0){a>3&&e.rest(r-a*.5,r+a*.5,i,a*1.1),e.block(r-Math.max(0,a*.1),i-a*1.2,Math.max(1,a*.22),a*1.2,n,.3),a3(e,t,Array.from({length:a>7?9:5},(e,t)=>({x:r+($(s+t,3)-.5)*a*1.5,y:i-a*(1.1+$(s+t,8)*1.1),r:a*(.45+$(s+t,5)*.32)})),o,[.02,.86],1)}function f3(e,t,n,r,i,a,o,s,c=.4){let l=t.walls[Math.floor($(s,1)*t.walls.length)],u=Math.max(2,Math.round(i*(.3+$(s,2)*.2))),d=o.x<0,f=d?u:i-u,p=T(a*.42,2,20);a>5&&e.rest(n,n+i-1,r,p*1.3);let m=Math.max(2,Math.round(a*(.16+$(s,4)*.12)));for(let t=0;t<i;t++){let i=d?t<f:t>=f;for(let o=0;o<a;o++){let c=(Q((n+t)*2.2,(r-o)*1.4+s)-.5)*.12;e.set(n+t,r-o,l,(i?.86:.47)+c-(o<2?.1:0));let u=h4(a-1-o,p);u>0&&e.occlude(n+t,r-o,u)}}for(let o=0;o<m;o++){let s=Math.round(o/m*u*.6);for(let c=-1+s;c<i+1-s;c++){let i=d?c<f-s*.3:c>=f+s*.3,l=(c+(o&1))%3==0?-.09:0;e.set(n+c,r-a-o,t.roof,(i?.88:.5)+l-(o?0:.18))}}let h=Math.max(1,Math.round(a*.13)),g=Math.max(1,Math.floor((i-u-2)/(h*2.6)));for(let o=0;o<Math.max(1,Math.floor(a/(h*4.2)));o++)for(let l=0;l<g;l++){if($(s+l,o+7)<.2)continue;let p=n+(d?f+1:1)+Math.round((l+.35)*(i-u-1)/g),m=r-a+h*1.4+o*h*4,_=c+$(s+l*3,o+2)*.4;for(let n=0;n<h;n++)for(let r=0;r<h*1.5;r++)e.set(p+n,m+r,t.dark,.16),$(s+l,o+17)>.35&&e.lamp(p+n,m+r,.95,_)}}function p3(e,t,n,r,{from:i,to:a,rows:o,step:s,size:c,seed:l,dense:u=.5,when:d=.35}){for(let f=0;f<o;f++){let p=c*(.75+f/o*.5);for(let o=i+$(f,l)*p;o<a;){let i=$(Math.round(o),f+l),a=n(o)+f*s+(i-.5)*s*.5,m=Q(.7/c*o+l*40,f*2.2+l*13),h=Math.round(p*(.8+i*.7));if(m>1-u){let n=Math.round(p*(.7+$(Math.round(o),f+31)*.6));f3(e,t,Math.round(o),Math.round(a),h,n,r,Math.round(o*3+f*101),d),o+=h+1}else m>.86-u&&i>.35&&d3(e,t.leaf,t.bark,o+h/2,a,p*(.34+i*.26),r,Math.round(o+f)),o+=h*(.9+i)}}}function m3(e,t,n=1){let[r,i,a]=c(t);return w(e*2,e*2,t=>{let o=t.createImageData(e*2,e*2);for(let t=0;t<e*2;t++)for(let s=0;s<e*2;s++){let c=1-((s-e+.5)**2+(t-e+.5)**2)/(e*e);if(c<=0)continue;let l=(t*e*2+s)*4;o.data[l]=r,o.data[l+1]=i,o.data[l+2]=a,o.data[l+3]=(c*c*n*12+l4(s,t)|0)/12*255}t.putImageData(o,0,0)})}var h3=(e,t,n,r,i,a=1)=>{if(i<.01)return;e.globalAlpha=Math.min(1,i);let o=t.width*a,s=t.height*a;e.drawImage(t,Math.round(n-o/2),Math.round(r-s/2),Math.round(o),Math.round(s)),e.globalAlpha=1},g3={sky:[[`#06281c`,`#0a4c32`,`#127c48`,`#38c464`,`#ccff84`],[`#083424`,`#0c603c`,`#1a9c50`,`#5ce464`,`#e4ff94`]],cloud:[[`#0c4c38`,`#1c8c54`,`#68e088`,`#f0ffd4`],[`#0e5c3c`,`#24a458`,`#8cf880`,`#f8ffdc`]],hill:[[`#052419`,`#0a4630`,`#147442`,`#34bc54`,`#c4ff6c`],[`#062c1e`,`#0c5636`,`#1a8c48`,`#4cdc54`,`#d8ff70`]],leaf:[[`#052a1c`,`#0c5834`,`#1c9c44`,`#70ec54`,`#e4ff88`],[`#063020`,`#0e683a`,`#24b848`,`#8cff50`,`#ecff90`]],bone:[[`#0e4636`,`#2c8c60`,`#90dca4`,`#f4ffe8`],[`#10543c`,`#38a468`,`#a8f0a4`,`#fcfff0`]],jade:[[`#063a28`,`#0e7044`,`#28c05c`,`#a4ff94`],[`#08462c`,`#12844a`,`#34dc60`,`#b8ff90`]],acid:[[`#1c5424`,`#58a02c`,`#b0e83c`,`#f8ffac`],[`#24642a`,`#6cb42c`,`#c8fc3c`,`#fcffb8`]],roof:[[`#052c20`,`#0c603c`,`#20a454`,`#98fc7c`],[`#063424`,`#107444`,`#2cc05c`,`#b0ff7c`]],wood:[[`#041c14`,`#083c2a`,`#187046`,`#7cd88c`],[`#05241a`,`#0c4a30`,`#208450`,`#94ec90`]],linen:[[`#2c7c5c`,`#80cc9c`,`#dcf8d4`,`#ffffff`],[`#34906a`,`#94e4a4`,`#ecffd8`,`#ffffff`]],flower:[[`#4c9828`,`#b8f038`,`#ecff98`,`#ffffff`],[`#5cac28`,`#ccff3c`,`#f4ffa4`,`#ffffff`]]},_3=(e,t=`#dcff48`,n={})=>new p4({...g3,...n},e,t),e6=`#eaffc4`,t6=`#d8ff3c`,n6=`#3cff6a`,r6=`#04180f`,i6=`#4c9470`,a6=6,o6=e=>{let t=e.getContext(`2d`);if(!t)throw Error(`Canvas 2D is not available`);return t},s6=new Map,c6=class{w;h;#e;#t=0;#n=0;#r=0;#i=0;constructor(e,t){this.w=e,this.h=t,this.#e=o6(w(e,t,()=>{}))}begin(e,t,n,r){this.#t=Math.max(0,Math.floor(e)),this.#n=Math.max(0,Math.floor(t)),this.#r=Math.min(this.w,Math.ceil(e+n))-this.#t,this.#i=Math.min(this.h,Math.ceil(t+r))-this.#n,this.#r>0&&this.#i>0&&this.#e.clearRect(0,0,this.#r,this.#i)}touch(e,t,n,r,i){if(i<.04)return;let a=function(e,t){let n=e*1024+t,r=s6.get(n);if(r)return r;let i=w(e*2+1,t*2+1,n=>{n.fillStyle=i6;let r=Math.max(0,e-t*1.6);for(let i=-t;i<=t;i++)for(let a=-e;a<=e;a++){let o=Math.max(0,Math.abs(a)-r)/(e-r+.5),s=1-Math.hypot(o,i/(t+.5));if(s<=0)continue;let c=s**.8*a6+l4(a+e,i+t)|0;n.globalAlpha=Math.min(1,c/a6),n.fillRect(a+e,i+t,1,1)}});return s6.set(n,i),i}(Math.max(1,Math.round(n)),Math.max(1,Math.round(r)));this.#e.globalAlpha=T(i),this.#e.drawImage(a,Math.round(e)-this.#t-(a.width>>1),Math.round(t)-this.#n-(a.height>>1)),this.#e.globalAlpha=1}press(e,t=!1){let[n,r,i,a]=[this.#t,this.#n,this.#r,this.#i];i<=0||a<=0||(t&&(this.#e.globalCompositeOperation=`destination-in`,this.#e.drawImage(e.canvas,n,r,i,a,0,0,i,a),this.#e.globalCompositeOperation=`source-over`),e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation=`multiply`,e.drawImage(this.#e.canvas,0,0,i,a,n,r,i,a),e.restore())}stand(e,t,n){let r=t.map(e=>n(e.x,e.foot)),i=t.map((e,t)=>e.height*r[t].scale),a=Math.max(...i)*.6,o=Math.min(...r.map(e=>e.x))-a,s=Math.min(...r.map(e=>e.y))-a*.3,c=Math.max(...r.map(e=>e.x))+a,l=Math.max(...r.map(e=>e.y))+a*.4;this.begin(o,s,c-o,l-s),t.forEach(({bones:e,foot:t,height:a,lift:o},s)=>{let c=i[s],l=[[e.footL,e.toeL],[e.footR,e.toeR]].map(([e,i])=>{let l=t+i.z*a*.1,u=Math.max(0,l-i.y-a*.01)+o,d=n((e.x+i.x)/2,t+(e.z+i.z)/2*a*.1),f=c*.045+Math.abs(i.x-e.x)*r[s].scale/2;return{...d,long:f,down:T(1-u/(a*.07))}}),[u,d]=l,f=c*.27+Math.abs(u.x-d.x)/2,p=.66+.12*(u.down+d.down);this.touch((u.x+d.x)/2,(u.y+d.y)/2+1,f,c*.1,p);for(let{x:e,y:t,long:n,down:r}of l)this.touch(e,t+1,n+c*.06,c*.036,.6*r),this.touch(e,t,n+c*.012,c*.018,r)}),this.press(e)}};function l6(e,t){let n=o6(w(e,t,()=>{}));return n.imageSmoothingEnabled=!1,n}var u6=class{stage;screen;palette;plates;bpm;beat=-1;age=0;progress=0;hand=0;#e=!0;#t=1;#n=0;#r=0;#i=new h(0,3.4,1);#a=m3(58,`#e8ffb0`,.6);constructor(e,t,n,r,i){this.stage=e,this.screen=t,this.palette=n,this.plates=r,this.bpm=i}*prime(e){this.palette.set(T(e));for(let e of this.plates)yield,e.paint(this.palette)}tick(e){this.#e&&(this.beat=this.#r=e.beats,this.#i.value=e.progress),this.progress=T(this.#i.to(e.progress,e.dt)),this.#t+=((e.playing?1:.16)-this.#t)*(1-Math.exp(-e.dt*3)),this.beat+=e.dt*this.bpm*this.#t/60,e.beats!==this.#r&&(this.#n=Math.round(this.beat)-this.beat),this.#r=e.beats;let t=this.#n*(1-Math.exp(-e.dt*2));this.#n-=t,this.beat+=t,this.age+=e.dt;let n=e.mouse.here?.5+e.mouse.charge*.9:0;return this.hand+=(n-this.hand)*Math.min(1,e.dt*4),this.palette.set(this.progress),function(e,t){let n=null;for(let r of e)r.behind(t.version)>(n?.behind(t.version)??0)&&(n=r);n?.paint(t)}(this.plates,this.palette),this.#e=!1,this.progress}light(e,t,n,r=[]){let{stage:i}=this,a=[{...t,z:-70,color:e6,power:n,reach:i.h*.7},{x:t.x+(t.x<i.w/2?1:-1)*i.w*.2,y:0,z:220,color:e6,power:.5,reach:900},...r];return this.hand>.02&&a.push({x:e.mouse.x,y:e.mouse.y,z:44,color:e6,power:.5*this.hand,reach:70}),{lights:a,ambient:.5,sky:`#b4f4c4`,shade:r6,rim:.6}}sweep(e,t){this.hand<.02||(e.save(),e.globalCompositeOperation=`overlay`,h3(e,this.#a,t.mouse.x,t.mouse.y,this.hand,1.6),e.restore())}close(e,t){e.drawImage(t.canvas,t.x,t.y);let{x:n,y:r,w:i,h:a}=this.screen;o(e,n,r,i,a,`#020304`)}},d6=3,f6=class{r;#e;constructor(e,t){this.r=e;let n=Math.ceil(e*2*d6),[r,i,a]=c(t);this.#e=w(n,n,t=>{let o=t.createImageData(n,n);for(let t=0,s=0;t<n;t++)for(let c=0;c<n;c++,s+=4){let l=(c+.5-n/2)/e,u=(t+.5-n/2)/e,d=Math.hypot(l,u);if(d<1){let e=T((Q(l*58+9,u*58+4)-.44)*3.4),t=Math.round((e*.9+d**12*.1)*9)/9,n=.72-t*.66,c=1-t*.3;o.data[s]=(r+(255-r)*n)*c,o.data[s+1]=(i+(255-i)*n)*c,o.data[s+2]=(a+(255-a)*n)*c,o.data[s+3]=255}else if(d<d6){let e=((d6-d)/2)**2.2*.75;e>l4(c,t)*.95+.03&&o.data.set([r,i,a,70+e*110],s)}}t.putImageData(o,0,0)})}draw(e,t,n){let r=this.#e.width/2;_4(e,this.#e,t-r,n-r,1)}};function p6(e,t,n){for(let r=e.y;r<e.y+e.h;r++)for(let i=e.x;i<e.x+e.w;i++){let a=Math.max(t.x-i,i-(t.x+t.w)+1),o=Math.max(t.y-r,r-(t.y+t.h)+1),s=Math.max(a,o);if(s<=0)continue;let c=n(i,r,s);c&&e.set(i,r,c[0],c[1])}}var m6=class{from;to;z;lamps;#e;#t;#n;#r;constructor(e,t,n,r,i,a=1.05){this.from=e,this.to=t,this.z=n,this.lamps=r;let o=Math.hypot(t.x-e.x,t.y-e.y)*a/14;this.#e=new v(15,1,o,e,e=>e===0||e===14);for(let n=0;n<15;n++){let r=this.#e.at(n);r.x=r.px=u(e.x,t.x,n/14),r.y=r.py=u(e.y,t.y,n/14)}this.#t=Array.from({length:r},()=>0),this.#n=Array.from({length:r},()=>0),this.#r=m3(22,i,.7)}#i(e){let t=(e+.6)/this.lamps*(this.#e.cols-1)*.98,n=Math.min(this.#e.cols-2,Math.floor(t)),r=this.#e.at(n),i=this.#e.at(n+1);return{x:u(r.x,i.x,t-n),y:u(r.y,i.y,t-n)+3}}poke(e,t,n){for(let r=0;r<this.lamps;r++){let i=this.#i(r),a=n.camera.place(i.x,i.y,this.z);Math.hypot(a.x-e,a.y-t)<10&&(this.#n[r]=9)}}draw(e,t,n,r){this.#e.step(t.dt,t.flow,{gravity:150,wind:8,drag:.988});let i=e=>t.camera.place(e.x,e.y,this.z);e.fillStyle=n;for(let t=0;t+1<this.#e.cols;t++){let n=i(this.#e.at(t)),r=i(this.#e.at(t+1)),a=Math.ceil(Math.max(Math.abs(r.x-n.x),Math.abs(r.y-n.y),1)),o=Math.max(1,Math.round(n.scale*.8));for(let t=0;t<a;t++)e.fillRect(Math.round(u(n.x,r.x,t/a)),Math.round(u(n.y,r.y,t/a)),o,o)}e.save(),e.globalCompositeOperation=`screen`;for(let a=0;a<this.lamps;a++){this.#n[a]=Math.max(0,this.#n[a]-t.dt);let s=this.#n[a]>0?0:r(a);this.#t[a]+=(s-this.#t[a])*Math.min(1,t.dt*(s?2:12));let c=i(this.#i(a)),l=this.#t[a];h3(e,this.#r,c.x,c.y,l,c.scale);let u=Math.max(1,Math.round(c.scale));o(e,c.x-u,c.y-u,u*2,u*3,l>.3?`#fbffd8`:n)}e.restore()}},h6=class{w;h;colors;fall;slide;#e;constructor(e,t,n,r,i,a){this.w=t,this.h=n,this.colors=r,this.fall=i,this.slide=a,this.#e=Array.from({length:e},(e,r)=>({x:r*97.3%t,y:r*61.7%n,z:.6+r*37%10/9,seed:r*2.4}))}draw(e,t,n=1){let{w:r,h:i}=this,a=Math.round(this.#e.length*T(n));for(let n=0;n<a;n++){let a=this.#e[n],o=t.flow.at(T(a.x,0,r-1),T(a.y,0,i-1)),s=Math.sin(t.t*1.4+a.seed);a.x+=(this.slide*a.z+s*9+o.x*.9)*t.dt,a.y+=(this.fall*a.z+Math.cos(t.t*1.1+a.seed)*5+o.y*.9)*t.dt,a.x<-5&&(a.x=r+4),a.x>r+5&&(a.x=-4),a.y>i+5&&(a.y=-4),a.y<-5&&(a.y=i+4);let c=a.z>1.2?2:1;e.fillStyle=this.colors[n%this.colors.length],e.fillRect(Math.round(a.x),Math.round(a.y),(Math.abs(s)>.45?2:1)*c,c)}}},g6=class{w;top;low;count;#e=-30;#t=0;#n;constructor(e,t,n,r=9,i=2){this.w=e,this.top=t,this.low=n,this.count=r,this.#n=i,this.#t=u(t,n,.4)}draw(e,t,n){if(this.#n-=t.dt,!(this.#n>0)){this.#e+=t.dt*32,this.#e>this.w+120&&(this.#e=-30,this.#n=14+Math.random()*22,this.#t=u(this.top,this.low,Math.random())),e.fillStyle=n;for(let n=0;n<this.count;n++){let r=Math.ceil(n/2)*(n%2?1:-1),i=this.#e-Math.abs(r)*11+Math.sin(t.t*.7+n)*3,a=this.#t+r*5+Math.sin(t.t*.5+n*1.3)*3,o=Math.hypot(i-t.mouse.x,a-t.mouse.y)+1;t.mouse.here&&o<50&&(i+=(i-t.mouse.x)/o*(50-o),a+=(a-t.mouse.y)/o*(50-o));let s=Math.sin(t.t*8+n*.9);for(let t=-3;t<=3;t++)e.fillRect(Math.round(i+t),Math.round(a-Math.abs(t)*s*.8),1,1)}}}},_6=e=>o4(.3,.9,e.camera.dolly),eb=(e,t=0,n=3)=>o4(t,t+n,e),tb=-Math.PI/2,nb=e=>{let t=s(e,32);return t<13?`sway`:t<21?`rock`:t<25?`spin`:`sway`},rb=class{w;h;depth;nx;ny;tone;canvas;#e;#t;x=0;y=0;reach;constructor(e,t){this.w=e,this.h=t,this.reach=Math.max(2,Math.round(t*.03)),this.depth=new Float32Array(e*t),this.nx=new Float32Array(e*t),this.ny=new Float32Array(e*t),this.tone=new Float32Array(e*t),this.canvas=w(e,t,()=>{});let n=this.canvas.getContext(`2d`);if(!n)throw Error(`Canvas 2D is not available`);this.#e=n,this.#t=n.createImageData(e,t)}begin(e,t){this.x=Math.round(e),this.y=Math.round(t),this.tone.fill(0)}bone(e,t,n,r,i,a=0){let{w:o,h:s}=this,c=e.x-this.x,l=e.y-this.y,u=t.x-e.x,d=t.y-e.y,f=u*u+d*d||.001,p=Math.max(n,r)+1,m=Math.max(0,Math.floor(Math.min(c,c+u)-p)),h=Math.min(o-1,Math.ceil(Math.max(c,c+u)+p)),g=Math.min(s-1,Math.ceil(Math.max(l,l+d)+p));for(let e=Math.max(0,Math.floor(Math.min(l,l+d)-p));e<=g;e++)for(let t=m,s=e*o+m;t<=h;t++,s++){let o=t+.5-c,p=e+.5-l,m=T((o*u+p*d)/f),h=n+(r-n)*m,g=(o-u*m)/h,_=(p-d*m)/h,v=g*g+_*_;if(v>1)continue;let y=a+Math.sqrt(1-v)*h;this.tone[s]&&y<=this.depth[s]||(this.depth[s]=y,this.nx[s]=g,this.ny[s]=_,this.tone[s]=i)}}hoop(e,t,n,r,i,a=0){for(let o=0;o<26;o++){let s=o/26*d,c=(o+1)/26*d;this.bone({x:e+Math.cos(s)*n,y:t+Math.sin(s)*n},{x:e+Math.cos(c)*n,y:t+Math.sin(c)*n},r,r,i,a)}}#n(e,t,n,r){let{w:i,depth:a,tone:o,reach:s}=this,c=a[n],l=s*3.5,u=0;for(let e=0;e<4;e++){let t=e&1?s*2:s,r=n+(e===0?t:e===1?-t:(e===2?t:-t)*i);if(!o[r])continue;let d=a[r]-c;d>.7&&d<l&&(u+=(1-d/l)*.7)}for(let n of r){let r=e+this.x-n.x,i=t+this.y-n.y,a=1-(r*r+i*i)/(n.r*n.r);a>u&&(u=a)}return u<1?u:1}show(e,t,n,r=[]){let{w:i,h:a}=this,{data:o}=this.#t,{table:s}=e,c=e.id(`acid`),l=e.id(`bone`),u=e.id(`wood`);for(let e=0,d=0;e<a;e++)for(let a=0;a<i;a++,d++){let i=this.tone[d],f=d*4;if(o[f+3]=i?255:0,!i)continue;let p=this.nx[d],m=this.ny[d],h=Math.min(1,p*p+m*m),g=Math.sqrt(1-h),_=1-this.#n(a,e,d,r)*.75,v=n*i*_;for(let n of t){let t=n.x-a-this.x,r=n.y-e-this.y,o=n.z-this.depth[d],s=Math.sqrt(t*t+r*r+o*o)+.01,c=n.power/(1+(s/n.reach)**2),l=Math.max(0,(p*t+m*r+g*o)/s)*i,u=o<0?Math.max(0,(p*t+m*r)/s+.1)*h**3*.8:0;v+=(l+u)*c*(n.sky?_:1)}let y=i>.72&&i<.86?c:i<.3?u:l,b=Math.min(47,T(v)*47+l4(a,e)|0),x=(y*48+b)*3;o[f]=s[x],o[f+1]=s[x+1],o[f+2]=s[x+2]}this.#e.putImageData(this.#t,0,0)}},ib=1.5,ab=2,ob=new e,sb=class{style;body;#e=null;#t=!1;constructor(e){this.style=e,this.body=new R(e)}update(e,t,n,r={}){let i=e.camera.place(0,0,ib),{mouse:a}=e,o=t=>({...e,mouse:{...a,x:(a.x-i.x)/i.scale*t,y:(a.y-i.y)/i.scale*t}}),s=a.charge>.05||a.release>0?0:r.attention??1;if(this.body.update(o(1),t,n,{...r,attention:s}),this.#t=i.scale>1.35,!this.#t)return;let{x:c,foot:l}=this.body,u=1;if(!this.#e){let{height:e}=this.style;this.#e=new R({...this.style,x:c*ab,foot:l*ab,height:e*ab}),u=24}let d=this.#e,f=Math.abs(d.x-c*ab);d.x=c*ab,d.foot=l*ab;let p=r.goalX!==void 0&&f>.01?r.goalX*ab:void 0;for(let e=0;e<u;e++)d.update(o(ab),t,n,{turn:r.turn,attention:s,goalX:p});d.x=c*ab}draw(e,t,n,r=.45,i=.32){let a=t.camera.place(0,0,ib),o=this.#t&&this.#e?ab:1,s=o===ab&&this.#e?this.#e:this.body;e.save(),e.imageSmoothingEnabled=!1,e.translate(Math.round(a.x),Math.round(a.y)),e.scale(a.scale/o,a.scale/o),s.draw(e,{...n,lights:n.lights.map(e=>({...e,x:(e.x-a.x)/a.scale*o,y:(e.y-a.y)/a.scale*o,z:e.z*o,reach:e.reach*o})),shadow:r,wet:i}),e.restore()}},cb={...F,yaw:1.35,hipY:.475,footLX:-.11,footRX:.1,leftX:.04,leftY:.17,leftZ:.27,rightX:.12,rightY:-.27,rightZ:.04,look:.2,nod:0},lb={...F,yaw:1.35,hipY:.485,footLX:-.03,footRX:.05,footRY:.035,leanX:.05,rightX:.02,rightY:.25,rightZ:.14,leftX:-.24,leftY:-.1,leftZ:.03,nod:-.1},ub={...cb,hipY:.42,leanZ:.42,footLZ:.2,footRZ:-.16,leftX:.02,leftY:-.13,leftZ:.27,rightX:.02,rightY:-.2,rightZ:.25,nod:.6},db={...lb,hipY:.43,leanZ:-.75,leanY:.8,footLZ:.1,footRZ:.24,footRY:0,rightX:.02,rightY:.12,rightZ:.24,leftX:-.1,leftY:-.3,leftZ:-.1,nod:-.7},fb=class{x;foot;height;lead;follow;#e=new h(0,7,.35);#t=new h(0,5,.4);#n=0;#r=0;#i=0;#a=0;#o=0;#s=0;#c=0;#l=0;#u;canvas;size;#d=1;constructor(e,t,n){this.x=e,this.foot=t,this.height=n,this.lead=new sb({x:e,foot:t,height:n,outfit:`cap`,cloth:`#f4ffec`,trousers:`#1c7a4c`,skin:`#a86c44`,shoes:`#f4ffec`}),this.follow=new sb({x:e,foot:t,height:n*.93,outfit:`hair`,cloth:`#c8f03c`,trousers:`#b87850`,skin:`#b87850`,hair:`#1c3428`,shoes:`#c8f03c`,short:!0}),this.size=Math.ceil(n*1.5),this.canvas=w(this.size,this.size,()=>{});let r=this.canvas.getContext(`2d`);if(!r)throw Error(`Canvas 2D is not available`);this.#u=r}turn(){this.#l||=.001}update(e,t,n,r){let{mouse:a,dt:o}=e,c=s(t,32);a.release>.4&&this.turn(),this.#l&&(this.#l+=o/3),this.#l>1&&(this.#l=0);let l=+(this.#l>0&&this.#l<.8);this.#d+=o;let u=Math.max(l,i(T((c-20)/3))*i(T((31-c)/3)));this.#r+=(u*(1-n)*(1-r)-this.#r)*Math.min(1,o*2.6),this.#i+=(n-this.#i)*Math.min(1,o*1.8),this.#a+=(r-this.#a)*Math.min(1,o);let f=Math.floor(t/4)+i(T((s(t,4)-.6)/2.6)),p=Math.sin(f*.42)*.75+.1;this.#n+=(p-this.#n)*Math.min(1,o*2);let m=this.height,h=i(T((c-22)/6.5))*d,g=i(T((this.#l-.12)/.7))*d,_=1.5+this.#n,v=(.27+this.#r*.2+this.#i*.06)*m,{lead:y,follow:b}=this;y.body.x=this.x-Math.sin(_)*v*.5,b.body.x=this.x+Math.sin(_)*v*.5,y.body.foot=this.foot-Math.cos(_)*v*.1,b.body.foot=this.foot+Math.cos(_)*v*.1,this.#s+=Math.max(0,t-(this.#c||t))*.5*(1-this.#a),this.#c=t;let x=this.#s;y.update(e,x,e=>{A(`embrace`,x,e),e.leftY-=.1,j(e,cb,this.#r),j(e,ub,this.#i)},{attention:.35,turn:this.#n}),b.update(e,x,e=>{A(`embrace`,x+4,e),j(e,lb,this.#r),j(e,db,this.#i)},{attention:.35,turn:this.#n+Math.PI+h*+(this.#r>.05)+g});let S=b.body.bones.hip.x,C=o>0?(S-this.#o)/o:0;this.#o=S;let w=e.flow.at(S,this.foot-m*.35);this.#e.to(T(-C*.12+w.x*.07,-m*.2,m*.2),o);let E=this.#r*i(T((c-21)/2))*i(T((30-c)/2));this.#t.to(E+T(Math.abs(w.x)/300)*.5,o)}#f(e,t,{lights:n}){let{hip:r,chest:i,kneeL:a,kneeR:o}=this.follow.body.bones,s=this.follow.style.height,c={x:r.x+(i.x-r.x)*.22,y:r.y+(i.y-r.y)*.22},l=Math.max(a.y,o.y)+s*.06,u=Math.min(this.follow.body.foot-s*.1,l),d=this.#t.value,f=t.camera.place(0,0,ib),p=Math.max(4,Math.round(u-c.y-d*s*.07));e.save(),e.translate(Math.round(f.x),Math.round(f.y)),e.scale(f.scale,f.scale);let m=n.map(e=>({...e,x:(e.x-f.x)/f.scale,y:(e.y-f.y)/f.scale})),h=(a.x+o.x)/2;for(let n=0;n<=p;n++){let r=n/p,i=s*(.062+.05*Math.sqrt(r)+(.03+d*.15)*r*r),a=c.x+(h-c.x)*r*.8+this.#e.value*r*r,o=Math.round(c.y+n),l=Math.round(a-i),u=Math.round(a+i);for(let s=l;s<=u;s++){let c=T((s-a)/i,-1,1),l=Math.sin(Math.asin(c)*5+this.#n*5+t.t*.3)*(.15+r*.6);if(n>p-2&&l<-.1)continue;let u=.62+(1-Math.abs(c))*.2+l*.34,d=150*u,f=190*u,h=38*u;for(let e of m){let t=e.x-s,n=e.y-o,i=Math.hypot(t,n,e.z)+1,a=T(c*.9+l*.5,-1,1),u=Math.sqrt(1-a*a),p=(a*t-.12*n*-1*(1-r)+u*e.z)/i,m=e.z<0?Math.max(0,a*t/i)*a**6*1.4:0,g=e.power/(1+(i/e.reach)**2)*(Math.max(0,p)+m),_=parseInt(e.color.slice(1),16);d+=(_>>16)*g*.34,f+=(_>>8&255)*g*.36,h+=(_&255)*g*(e.z<0?.3:.1)}let g=e=>Math.min(255,Math.round(e/12)*12);e.fillStyle=`rgb(${g(d)},${g(f)},${g(h)})`,e.fillRect(s,o,1,1)}}e.restore()}draw(e,t,n,r=.5,i=.32,a){let o=this.follow.body.foot<this.lead.body.foot,s=(e,a)=>{this.follow.draw(e,t,n,r,i),a(),this.#f(e,t,n)};if(!a){o&&s(e,()=>{}),this.lead.draw(e,t,n,r,i),o||s(e,()=>{});return}let{people:c,hollow:l}=a,u=this.#p(t);c.clearRect(u.x,u.y,u.w,u.h);let d=()=>this.#h(c,t,l);o?s(c,d):this.lead.draw(c,t,n,r,i),this.#m(c,t,l,o?this.lead.body:this.follow.body),o?this.lead.draw(c,t,n,r,i):s(c,d),e.drawImage(c.canvas,u.x,u.y,u.w,u.h,u.x,u.y,u.w,u.h)}#p(e){let t=e.camera.place(this.x,this.foot,ib),n=this.height*t.scale;return{x:Math.max(0,Math.floor(t.x-n)),y:Math.max(0,Math.floor(t.y-n*1.3)),w:Math.max(1,Math.ceil(n*2)),h:Math.max(1,Math.ceil(n*1.9))}}touch(e,t,n){n.stand(e,[this.lead.body,this.follow.body],(e,n)=>t.camera.place(e,n,ib))}#m(e,t,n,{bones:r,height:i}){let{x:a,y:o,w:s,h:c}=this.#p(t);n.begin(a,o,s,c);for(let[e,a]of[[r.head,.15],[r.chest,.21],[r.hip,.2],[r.elbowL,.1],[r.elbowR,.1],[r.handL,.085],[r.handR,.085],[r.kneeL,.13],[r.kneeR,.13]]){let r=t.camera.place(e.x,e.y,ib),o=a*i*r.scale;n.touch(r.x,r.y+o*.15,o,o,.9)}n.press(e,!0)}#h(e,t,n){let{kneeL:r,kneeR:i}=this.follow.body.bones,{height:a}=this.follow.style,{x:o,y:s,w:c,h:l}=this.#p(t),u=t.camera.place((r.x+i.x)/2+this.#e.value,Math.min(this.follow.body.foot-a*.1,Math.max(r.y,i.y)+a*.06),ib),d=a*u.scale;n.begin(o,s,c,l),n.touch(u.x,u.y,d*.19,d*.1,1),n.press(e,!0)}trace(e){if(this.#d<.045)return;this.#d=0;let t=this.#u,{size:n}=this,r={...e,camera:ob};t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n,n),t.translate(Math.round(n/2-this.x),Math.round(n-6-this.foot)),this.draw(t,r,{lights:[],ambient:1},0,0)}},pb={morena:{build:function*(e,t){let{w:n,h:r,wide:i}=e,a=td(e),o=_3([`#14804a`,`#2ca858`]),s=e=>o.id(e),c=i?r/405:r/844,l=(e,t)=>n*(i?e:t),d=(e,t)=>r*(i?e:t),f=Math.round(r*(i?.35:.165)),p=Math.round(l(.425,.77)),m=Math.round(d(.862,.822)),g=Math.round(d(.772,.764)),_={x:l(.436,.835),y:d(.495,.582),r:Math.round((i?58:50)*c)},v=d(.55,.612),y={x:-.75,y:.65},b={walls:[s(`bone`),s(`jade`),s(`bone`),s(`jade`),s(`acid`)],roof:s(`roof`),dark:s(`wood`),leaf:s(`leaf`),bark:s(`wood`)},x=e=>({x:-70/Math.min(e,1.2),w:n+140/Math.min(e,1.2)}),S=new g4({x:0,y:0,w:n,h:r,z:1/0}),C=s4(n,_.x,n*(i?.3:.36)),w=s4(r,_.y,r*.25);for(let e=0;e<r;e++){let t=T(e/(_.y+30*c)),r=.12+t**1.5*.34;e&7||(yield);for(let i=0;i<n;i++){let n=C[i]*w[e];S.set(i,e,s(`sky`),r+n*.42);let a=e<_.y?Q(i*.42+e*.5,e*3.1+i*.14)*.7+Q(i*.14,e*.8+90)*.5:0;a>.68?S.set(i,e,s(`cloud`),.14+(a-.68)*1.3+n*.6+t*.14):$(i,e)>.9988&&n<.4&&S.set(i,e,s(`linen`),.5+$(e,i)*.5)}}let E=(e,t,n,r)=>i=>e-(Q(i*n+r*70,r*9)-.42)*t-(Q(i*n*4+r,5)-.5)*t*.16,D=new g4({...x(7),y:v-60*c,h:170*c,z:7});yield,u3(D,s(`hill`),E(v+16*c,100*c,.24,1),y,{grain:1.3,seed:1}),D.haze=[.62,.86];let O=(e,t)=>t*Math.exp(-(((e-_.x)/(n*(i?.17:.34)))**2)),k=new g4({...x(4.4),y:v-40*c,h:190*c,z:4.4}),A=e=>E(v+26*c,90*c,.2,3)(e)+O(e,26*c);yield,u3(k,s(`hill`),A,y,{grain:1.7,seed:3,base:.42}),o3(D,A,40*c),yield,p3(k,b,e=>A(e)+26*c,y,{from:k.x,to:k.x+k.w,rows:5,step:7*c,size:5*c,seed:4,dense:.46,when:.1}),k.haze=[.3,.6];let j=new g4({...x(2.6),y:v-10*c,h:220*c,z:2.6}),M=e=>E(v+46*c,54*c,.17,6)(e)+O(e,30*c)-(i?o4(n*.3,0,e)*34*c:0);yield,u3(j,s(`hill`),M,y,{grain:2.2,seed:5,base:.38}),yield,o3(k,M,46*c),yield,p3(j,b,e=>M(e)+16*c,y,{from:i?n*.27:n*.05,to:j.x+j.w,rows:5,step:13*c,size:13*c,seed:7,dense:.52,when:0});for(let e=0;e<26;e++)e%5==0&&(yield),d3(j,s(`leaf`),s(`wood`),j.x+e/26*(n*(i?.38:.2)-j.x),M(j.x+e*13)+14*c+e%4*17*c,(13+$(e,4)*11)*c,y,e);j.haze=[.06,.3],o3(j,()=>g-4*c,30*c,.8),yield;let N=new g4({...x(1.9),y:g-74*c,h:100*c,z:1.9}),P=(i?[[.56,.2,34],[.79,.24,46],[-.04,.2,40]]:[[.02,.3,30],[.84,.3,44]]).map(([e,t,r],i)=>{let a=Math.round(n*e),o=Math.round(g+16*c),l=Math.round(n*t);f3(N,b,a,o,l,Math.round(r*c),y,i*3+2,0);let u=o-Math.round(r*c)-5*c;N.block(a-2,u,l+4,6*c,s(`bone`),.56),N.block(a-2,u,l+4,1,s(`bone`),.96),N.rest(a+l*.84-7*c,a+l*.84+7*c,u,11*c);for(let e=0;e<13*c;e++)for(let t=-7*c;t<=7*c;t++){let n=.6-t/(7*c)*.34-(e%5?0:.12);N.set(a+l*.84+t,u-e,s(`jade`),n)}return{x:a+l*.4,y:u}}),F=new g4({...x(1.5),y:g-4*c,h:r-g+60,z:1.5}),I=g-58*c;for(let e=F.y;e<F.y+F.h;e++){e&7||(yield);for(let t=F.x;t<F.x+F.w;t++){if(e<g){F.set(t,e,s(`bone`),e===F.y?.98:.5);continue}let n=62*c/(e-I),r=(t-_.x)*n/(15*c),i=n*13.2,a=$(Math.floor(r),Math.floor(i)),o=Math.abs(r%1)<.05*n+.03||Math.abs(i%1)<.07,l=Math.exp(-(((t-_.x)/((26+(e-g)*.7)*c))**2)),u=(Q(t*2.4,e*3)-.5)*.14,d=o?.14+l*.3:.3+a*.16+u+l*(.44+a*.14);F.set(t,e,s(`roof`),d),F.occlude(t,e,h4(e-g-2,44*c))}}let L=(e,t,n,r)=>{F.rest(e-n*.6,e+n*.6,t,n*1.7);for(let r=0;r<n*1.5;r++){let i=n*(.62+r/(n*1.5)*.36);for(let a=-i;a<=i;a++)F.set(e+a,t-r,s(`bone`),.5-a/i*.36+(r>n*1.3?.16:0));let a=Math.max((r-n*1.32)/(n*.18),r<n*1.3?(r-n)/(n*.3):0);if(a>0)for(let n=-i;n<=i;n++)F.occlude(e+n,t-r,a*.8)}d3(F,s(`leaf`),s(`wood`),e,t-n*1.4,n*1.25,y,r);for(let i=0;i<16;i++){let a=e+($(r+i,1)-.5)*n*3,o=t-n*(1.8+$(r+i,2)*2);F.block(a,o,2,2,s(`flower`),.4+$(i,3)*.6)}};i?(L(n*.945,g+26*c,15*c,3),L(n*.895,g+18*c,10*c,8),L(n*.62,g+9*c,9*c,12)):(L(n*.07,g+12*c,14*c,3),L(n*.97,g+26*c,17*c,8));let R=new g4({x:0,y:_.y+12*c,w:n*1.3,h:74*c,z:5.4});yield,s3(R,s(`cloud`),y,{r:15*c,seed:2,range:[.16,.86]});for(let e=0;e<R.h;e++)for(let t=0;t<R.w;t++)Q(t*.7,e*2.4+60)+e/R.h*.9>1.02&&R.erase(e*R.w+t);R.haze=[.1,.4];let z=new t3(R,2.2,1),B=Math.round((i?112:94)*c),V=new g4({x:0,y:0,w:B,h:B*.8,z:.86});for(let e=0;e<6;e++){yield;let t=0,n=e*3*c,r=.02+e*.09,i=B*(.92-e*.09);for(let a=0;a<i;a++){if(r+=($(e,a)-.47)*.12+.002,t+=Math.cos(r),n+=Math.sin(r)*.9,V.block(t,n,2,2,s(`wood`),.4),a%5)continue;let i=$(e,a+3)-.5,o=[{x:t+i*11*c,y:n+i*9*c,r:(3+$(a,e)*3.4)*c},{x:t-i*6*c,y:n+5*c,r:(2+$(a,e+2)*2.6)*c}],l=$(e+9,a)>.55?`flower`:`leaf`;a3(V,s(l),o,y,l===`leaf`?[.02,.7]:[.04,.9],1)}}let H=new h(0,1.1,.25),U=a.x+a.w,W=a.y+a.h,G=new g4({x:a.x-16,y:a.y-16,w:a.w+32,h:(i?g:W+40)-a.y+26,z:1/0});yield,p6(G,a,(e,t,n)=>{let r=e<a.x-8?a.x-13-e:e-U-8;if(r>=-4&&r<=0&&t>a.y-14){let n=e<a.x?-r:4+r;return[s(`wood`),.36+n*.14+(Q(e*3,t*.7)-.5)*.2]}if(t>W+7||t<a.y-7)return null;if(t%13<2&&n<11)return[s(`linen`),.5];if(n>7-Q(e*.9,t*.9)*2)return null;let i=(Q(e*1.1,t*1.1)-.5)*.4;return[s(`linen`),.4+i-(n>5?.16:0)]}),yield;let K=m3(60,t6,.45);yield;let q=new fb(p,m,f),J=new c6(n,r),ee=l6(n,r),Y=[new m6({x:l(.03,.02),y:d(.52,.5)},{x:a.x-11,y:d(.44,.475)},1.5,9,t6),new m6({x:i?a.x+4:n*.02,y:d(.565,.53)},{x:i?U+6:n*.98,y:d(.575,.5)},1.5,8,t6,1.03)],te=new h6(26,n,r,[`#d8ff3c`,`#f4ffc0`,`#5cff70`],13,9),ne=new g6(n,d(.36,.48),d(.5,.56)),X=[S,D,k,j,N,F,R,V,G];yield;let re=new f6(_.r,`#d0ff80`),ie=new u6(e,a,o,X,t),ae=null;return{prime:e=>ie.prime(e),poke(e,t){if(ae)for(let n of Y)n.poke(e,t,ae);let r=ae?.camera.place(p,m,1.5)??{x:p,y:m,scale:1},i=r.scale;Math.abs(e-r.x)<f*.45*i&&t>r.y-f*i&&q.turn(),H.kick(e<n/2?2:-1.4)},draw(e,t){ae=t;let a=ie.tick(t);e.imageSmoothingEnabled=!1,S.draw(e,t);let o=u(-14*c,_.r*1.15,o4(.3,1,a)),s=t.camera.place(_.x,_.y+o,9);re.draw(e,s.x,s.y),ne.draw(e,t,r6),D.draw(e,t),z.draw(e,t,n),q.trace(t),k.draw(e,t),ie.sweep(e,t),t.title(e),j.draw(e,t),N.draw(e,t),function(e,t,n){P.forEach((r,a)=>{let o=Math.max(_6(t),o4(.24+a*.17,.3+a*.17,n));if(o<.02)return;let s=t.camera.place(r.x,r.y,1.9),c=q.size*(i?.27:.25)*s.scale;J.begin(s.x-c/2,s.y-9,c,18),J.touch(s.x,s.y+1,c*.3,c*.08,o*.7),J.touch(s.x,s.y,c*.17,c*.03,o),J.press(e),e.globalAlpha=o,e.drawImage(q.canvas,s.x-c/2,s.y-c*.955,c,c),e.globalAlpha=1})}(e,t,a),F.draw(e,t);let l=e=>eb(ie.age,.1+e*.1,.6)*(.55+.45*o4(.2,.6,a));for(let n of Y)n.draw(e,t,r6,l);let d=t.camera.place(p,m,1.5);h3(e,K,d.x,d.y,.3+o4(.3,.8,a)*.4,1.4*d.scale);let f=o4(.855,.87,a)*(1-o4(.893,.905,a));q.update(t,ie.beat,f,o4(.965,.98,a)),q.touch(e,t,J),q.draw(e,t,ie.light(t,s,1.15),.7,.2,{people:ee,hollow:J}),te.draw(e,t,.4+.6*o4(.4,.9,a));let h=t.flow.at(T(B*.4,0,n-1),T(B*.3,0,r-1));H.to(T((h.x+h.y)*.05,-10,10)+Math.sin(t.t*.5)*1.6,t.dt);for(let n=0;n<V.h;n+=6){let r=t.camera.place(-6+H.value*(n/V.h)*1.6,n-4,.86);e.drawImage(V.canvas,0,n,V.w,6,Math.round(r.x),Math.round(r.y),Math.round(V.w*r.scale),Math.ceil(6*r.scale))}ie.close(e,G)}}},bpm:94},"que-raro":{build:function*(e,t){let{w:n,h:r,wide:i}=e,a=td(e),o=_3([`#1c9458`,`#3cb866`],`#f0ff70`,{cloud:[[`#0a4838`,`#1c8c60`,`#5cd894`,`#e8ffe0`],[`#0e5c40`,`#28a45c`,`#8cf488`,`#f8ffdc`]]}),c=e=>o.id(e),l=i?r/405:r/844,d=(e,t)=>n*(i?e:t),f=(e,t)=>r*(i?e:t),p={x:d(.605,.95),y:f(.665,.638),r:Math.round((i?38:34)*l)},m={x:.55,y:.6},g=new g4({x:0,y:0,w:n,h:r,z:1/0});for(let e=0;e<r;e++){e&7||(yield);for(let t=0;t<n;t++){let a=e/(r*.72),o=Math.exp(-(((t-p.x)/(n*.3))**2)-((e-p.y)/(r*.24))**2);g.set(t,e,c(`sky`),.2+T(a)**1.6*.42+o*.26);let s=$(t,e);s>.9982&&a<.75&&g.set(t,e,c(`linen`),.5+$(e,t)*.5);let u=Math.abs(e-r*.32+(t-n*.5)*(i?.34:.7))/(46*l);u<1&&s>.985-(1-u)*.05&&o<.3&&g.set(t,e,c(`sky`),.66+(1-u)*.2)}}let _=f(.66,.68),v=new g4({x:-70/1.2,w:n+140/1.2,y:_-74*l,h:110*l,z:9});yield,u3(v,c(`hill`),e=>{let t=e/n,r=(e,n,r)=>n*l*Math.max(0,1-Math.abs(t-e)/r)**1.25,i=Math.max(r(.44,62,.13),r(.86,48,.17),r(.02,38,.15));return _+14*l-i-(Q(e*1.6,3)-.5)*14*l},m,{grain:1.1,seed:2,base:.5,strong:1.3}),v.haze=[.3,.72],o3(v,()=>_-8*l,44*l);function*y(e,t,i,a,o){yield;let s=new g4({x:0,y:t,w:n*1.25,h:r-t+70*l,z:e});return s3(s,c(`cloud`),m,{r:i,seed:a,range:[.14,.94]}),new t3(s,o,a)}let b=[yield*y(8,_-22*l,11*l,1,1.2),yield*y(5,_+2*l,19*l,2,2.4),yield*y(3.2,_+34*l,28*l,3,4.4),yield*y(2.1,_+76*l,38*l,4,7.5)];b[0].plate.haze=[.34,.6],b[1].plate.haze=[.12,.34];let x=(i?[[.69,.61,5.6,17,1,0],[.76,.7,4.2,24,0,0],[.925,.68,3.1,32,2,0],[.335,.62,6.4,13,4,.16],[.52,.72,7,12,2,.3],[.59,.86,2.4,30,3,.48],[.235,.36,8,9,0,.4]]:[[.585,.715,5,15,1,0],[.6,.575,7,9,0,0],[.9,.54,6,14,2,.2],[.5,.735,4,17,4,.36],[.63,.65,8,7,3,.5]]).map(([e,t,i,a,o,s],u)=>({x:n*e,y:r*t,z:i,r:a*l,plate:function(e,t,n,r){let i=new g4({x:-e-3,y:-e-3,w:e*2+6,h:e*3.6,z:t}),a=[[`acid`,`linen`],[`jade`,`acid`],[`linen`,`jade`],[`jade`,`jade`,`linen`],[`acid`,`jade`]],o=a[n%a.length],s=e*1.42;for(let t=-e;t<s;t++){let n=t/e,r=n<.15?Math.sqrt(1-(n-.15)**2/1.3225):1-((n-.15)/1.27)**1.7*.8;for(let a=Math.ceil(-r*e);a<=r*e;a++){let s=Math.asin(T(a/(r*e),-1,1))/Math.PI+.5,l=Math.floor(s*9),u=Math.abs(s*9-l-.5)*2,d=a/e,f=Math.sqrt(Math.max(0,1-(a/(r*e))**2)),p=.42+d*m.x*.5-n*.26+f*.16-u**4*.16,h=+(n>.3&&n<.46);i.set(a,t,c(o[(l+h)%o.length]),p+(Q(a*3,t*3)-.5)*.1),e>14&&i.occlude(a,t,(u-.5)*2)}}let l=e*1.9,u=e*.17;for(let t of[-1,-.35,.35,1])i.line(t*e*.2,s,t*u,l,c(`linen`),.4);for(let t=0;t<e*.32;t++)for(let e=-u;e<=u;e++){let n=(Math.floor(e/2)+Math.floor(t/2))%2?.12:0;i.set(e,l+t,c(`acid`),t<2?.7:.3+n-e/u*.16),t>=2&&i.occlude(e,l+t,h4(t-2,6))}return i}(Math.round(a*l),i,o,!1),sway:new h(0,1.2,.2),fire:0,burn:0,seed:u*1.7,joins:s})),S=Math.round(80*l),C={x:d(.424,.765),y:f(.262,.585)},w=Math.round(f(.79,.79)),E=Math.round((i?60:62)*l),D=new g4({x:-S-4,y:-S-4,w:S*2+8,h:S*2.5,z:1.5}),O=Math.round(S*1.08);for(let e=-S;e<O;e++){e&7||(yield);let t=e/S,n=t<.1?Math.sqrt(1-(t-.1)**2/1.21):1-((t-.1)/.98)**1.9*.78;for(let r=Math.ceil(-n*S);r<=n*S;r++){let i=Math.asin(T(r/(n*S),-1,1))/Math.PI+.5,a=Math.floor(i*11),o=Math.abs(i*11-a-.5)*2,s=Math.abs(i*11*2%2-1)*.12,l=t>.2+s&&t<.42+s,u=.44+r/S*m.x*.46-t*.2-o**6*.2+(Q(r*2,e*2)-.5)*.12;D.set(r,e,c(l?`linen`:a%2?`jade`:`acid`),u),D.occlude(r,e,Math.max((o-.45)*1.8,h4(O-e,S*.7)))}}let k=new g4({x:-E-8,y:-6,w:E*2+16,h:r-w+60,z:1.5});yield;for(let e=-4;e<k.h-6;e++){e&7||(yield);let t=E+6-Math.min(1,Math.max(0,e)/(60*l))*9*l;for(let n=-Math.round(t);n<=t;n++){let r=.46-n/t*.26;if(e<5){k.set(n,e,c(`linen`),r+.22-Math.abs(e)*.07);continue}let i=5*Math.max(1,l),a=(Math.floor((n+e%2)/i)+Math.floor(e/3))%2,o=s(n,i*2)<1?-.16:0;k.set(n,e,c(`acid`),r-.12+a*.13+o-e/k.h*.16);let u=s(n+e%2,i),d=a?0:1-Math.min(u,i-u)/2;k.occlude(n,e,Math.max(h4(e-5,34*l),d*.8))}}for(let e of[-1,-.42,.42,1])k.rest(e*(E-4)-1,e*(E-4)+1,0,2.5*Math.max(1,l),.7);let A=new g4({x:a.x-14,y:0,w:a.w+28,h:a.y+a.h+14,z:1/0}),j=a.x+a.w;yield,p6(A,a,(e,t,n)=>{let r=Math.abs(e-a.x-14)<1||Math.abs(e-j+14)<1;return t<a.y-6?r?[c(`linen`),.6]:null:n>6?t>a.y+a.h&&s(e,9)<2&&n<6+7*$(e>>1,3)?[c(`flower`),.6]:null:n>4?[c(`jade`),.7]:n>2?[c(`acid`),.78]:[c(`wood`),.3]});let M=Math.round((i?118:124)*l),N=ug.feid,P={...pg(N,1),outfit:`cap`,short:!1},F={...pg(N,0),outfit:`hair`,short:!0},I=(e,t,n)=>new R({...e,x:t,foot:w+n*.4,height:n}),L=I(P,C.x+20*l,M),z=I(F,C.x-20*l,M*.93);yield;let B=m3(Math.round(34*l),`#f4ff80`,.85);yield;let V=m3(Math.round(96*l),t6,.5),H=new h6(18,n,r,[`#f4ffc0`,t6,`#7cffa0`],-5,14),U=new g6(n,f(.4,.5),f(.6,.62),11,1),W=[g,v,...b.map(e=>e.plate),...x.map(e=>e.plate),D,k,A];yield;let G=new f6(p.r,`#d4ff88`),K=l6(n,r),q=new c6(n,r),J=new u6(e,a,o,W,t),ee=new h(0,.7,.18),Y=0,te=1.2,ne=0,X={x:0,y:0},re=null,ie=(e,t,n)=>{let i=1-Math.max(_6(t),o4(e.joins-.14,e.joins,n)),a=Math.sin(t.t*.32+e.seed)*5*l;return t.camera.place(e.x+Math.sin(t.t*.05+e.seed)*9*l+e.sway.value,e.y+a+i*r*.4-o4(.88,1,n)*16*l,e.z)};function ae(e,t,i,a){let o=ie(i,t,a),c=t.flow.at(T(o.x,0,n-1),T(o.y,0,r-1));i.sway.to(T(c.x*.12,-24,24),t.dt),i.burn=Math.max(0,i.burn-t.dt);let u=s(J.beat+i.seed*3,16)<2.4,d=i.burn>0||u||a>.93?1:0;i.fire+=(d-i.fire)*Math.min(1,t.dt*(d?7:2.4));let f=o.x-i.plate.w/2*o.scale;if(_4(e,i.plate.canvas,f,o.y-(i.r+3)*o.scale,o.scale),i.fire<.03)return;let p=i.r/(34*l)*o.scale;e.save(),e.globalCompositeOperation=`screen`,h3(e,B,o.x,o.y+i.r*.55*o.scale,i.fire*.9,p*1.7),h3(e,B,o.x,o.y+i.r*1.5*o.scale,i.fire,p*.55),e.restore()}return{prime:e=>J.prime(e),poke(e,t){if(!re)return;let n=J.progress,i=x.find(r=>{let i=ie(r,re,n);return Math.hypot(i.x-e,i.y-t)<r.r*1.3*i.scale});i?i.burn=2.6:Math.abs(e-C.x)<E&&t>r*.4?te=2.4:t<_?(ne=1,X={x:e-30,y:t-10}):ee.kick(e<C.x?3:-3)},draw(e,t){re=t;let i=J.tick(t);e.imageSmoothingEnabled=!1,g.draw(e,t);let a=t.camera.place(p.x,p.y-o4(0,1,i)*12*l,14);G.draw(e,a.x,a.y),function(e,t){if(ne<=0)return;ne-=t.dt*1.1;let n=1-ne;for(let t=0;t<26;t++)e.globalAlpha=T((1-t/26)*Math.sin(n*Math.PI)),e.fillStyle=t<5?`#ffffff`:t6,e.fillRect(Math.round(X.x+n*120-t*2),Math.round(X.y+n*44-t*.74),2,1);e.globalAlpha=1}(e,t),v.draw(e,t);let o=u(-6,16,o4(0,.9,i))*l;b[0].draw(e,t,n,o*.3);for(let n of x)n.z>6&&n.z!==8&&ae(e,t,n,i);b[1].draw(e,t,n,o*.6),U.draw(e,t,r6);for(let n of x)n.z<=6&&n.z>4.5&&ae(e,t,n,i);for(let n of x)n.z<=4.5&&n.z>3&&ae(e,t,n,i);b[2].draw(e,t,n,o);for(let n of x)n.z<=3&&ae(e,t,n,i);b[3].draw(e,t,n,o*1.5+(1-eb(J.age,0,3))*10),J.sweep(e,t),te=Math.max(0,te-t.dt);let c=+(te>0||s(J.beat,16)>13.4||i>.93);Y+=(c-Y)*Math.min(1,t.dt*(c?7:2));let d=t.flow.at(T(C.x,0,n-1),r*.5);ee.to(T(d.x*.05,-9,9)+Math.sin(t.t*.4)*2,t.dt);let f=Math.sin(t.t*.5)*2*l,m=t.camera.place(C.x,C.y,1.5),h=m.scale,_=t.camera.place(C.x+ee.value,w+f,1.5),y=m.x+(D.x+ee.value*.3)*h;_4(e,D.canvas,y,m.y+(D.y+f)*h,h);let j={x:m.x+ee.value*.4*h,y:m.y+(O+3)*h};e.save(),e.globalCompositeOperation=`screen`,h3(e,V,j.x,j.y-S*.55*h,Y*.85,h),e.restore(),t.title(e);for(let n of x)n.z===8&&ae(e,t,n,i);e.fillStyle=r6;for(let t of[-1,-.42,.42,1])for(let n=0;n<=60;n++){let r=u(j.x+t*S*.2*h,_.x+t*(E-4)*h,n/60),i=u(j.y-6*h,_.y,n/60);e.fillRect(Math.round(r),Math.round(i),Math.ceil(h),Math.ceil(3*h))}let N=o4(.24,.5,i),P=u(29,15,N)*l;L.x=C.x+ee.value+P,z.x=C.x+ee.value-P,L.foot=w+f+M*.4,z.foot=w+f+M*.37;let F=i>.58&&i<.66,I=u(.6,-.9,N);L.update(t,J.beat*.5,F?`wave`:`idle`,{turn:I,attention:.4}),z.update(t,J.beat*.5+2,i>.9?`wave`:`sway`,{turn:-I,attention:.4});let R={x:C.x,y:j.y,z:26,color:`#f4ff9c`,power:.3+Y*.9,reach:120*l},W=t.camera.place(0,0,1.5),ie=J.light(t,a,1.1,[R]),oe=M*1.3*h,se={x:_.x-oe,y:_.y-M*h,w:oe*2,h:M*1.5*h},ce=e=>{K.save(),K.translate(Math.round(W.x),Math.round(W.y)),K.scale(W.scale,W.scale),e.draw(K,ie),K.restore()};K.clearRect(se.x,se.y,se.w,se.h),ce(z),q.begin(se.x,se.y,se.w,se.h);for(let[e,n]of[[L.bones.head,.15],[L.bones.chest,.24],[L.bones.hip,.24],[L.bones.elbowL,.12],[L.bones.handL,.1]]){let r=t.camera.place(e.x,e.y,1.5);q.touch(r.x,r.y,n*M*h,n*M*h,.9)}q.press(K,!0),ce(L),q.begin(se.x,se.y,se.w,se.h),q.touch(_.x,_.y-3*h,E*h,34*l*h,1),q.press(K,!0);let[le,ue]=[Math.max(0,Math.floor(se.x)),Math.max(0,Math.floor(se.y))],[de,fe]=[Math.min(n-le,Math.ceil(se.w)),Math.min(r-ue,Math.ceil(se.h))];de>0&&fe>0&&e.drawImage(K.canvas,le,ue,de,fe,le,ue,de,fe),_4(e,k.canvas,_.x+k.x*h,_.y+k.y*h,h),e.save(),e.globalCompositeOperation=`screen`;let pe=.9+Math.sin(t.t*31)*.1;h3(e,B,j.x,j.y+4*h,.25+Y*.75*pe,h*(.5+Y*.6)),e.restore();for(let t=0;t<16*Y*l;t++){let n=t/16,r=Math.sin(n*Math.PI)*5*l*h*pe;e.fillStyle=n<.5?`#ffffff`:`#f0ff80`,e.fillRect(Math.round(j.x-r),Math.round(j.y+(8-t*1.5)*h),Math.round(r*2),Math.ceil(2*h))}H.draw(e,t,.3+Y*.5+o4(.9,1,i)*.4),J.close(e,A)}}},bpm:92},911:{build:function*(e,t){let{w:n,h:r,wide:i}=e,a=td(e),c=_3([`#0f6a40`,`#1c8c4c`],`#e4ff50`),l=e=>c.id(e),f=i?r/405:r/844,p=(e,t)=>n*(i?e:t),m=(e,t)=>r*(i?e:t),g=m(.55,.58),_=Math.round(m(.745,.72)),v=Math.round(m(.875,.815)),y=Math.round((i?128:122)*f),b=y*.8,x=p(.42,.66),S={x:p(.437,.82),y:m(.44,.575),r:Math.round((i?52:42)*f)},C={x:-.7,y:.6},E={walls:[l(`jade`),l(`bone`),l(`jade`),l(`hill`)],roof:l(`roof`),dark:l(`wood`),leaf:l(`leaf`),bark:l(`wood`)},D=new g4({x:0,y:0,w:n,h:r,z:1/0});for(let e=0;e<r;e++){e&7||(yield);for(let t=0;t<n;t++){let i=T(e/g),a=Math.exp(-(((t-S.x)/(n*.32))**2)-((e-S.y)/(r*.3))**2);D.set(t,e,l(`sky`),.16+i**2.2*.42+a*.26);let o=Q(t*.22,e*5.2+t*.1)*.75+Q(t*.7,e*9)*.3;o>.63?D.set(t,e,l(`cloud`),.1+i*.3+(o-.63)*1.6+a*.3):$(t,e)>.9988&&i<.7&&D.set(t,e,l(`linen`),.8)}}let O=Math.round(n*1.25),k=(e,t,n,r)=>i=>{let a=i/O*d;return e-(Math.sin(a*n+r)*.42+Math.sin(a*(n*2+1)+r*2.3)*.26+Math.sin(a*(n*5+2)+r*4.1)*.09)*t},j=(e,t,n)=>new g4({x:0,y:t,w:O+60,h:n,z:e}),M=j(9,g-70*f,150*f);yield,u3(M,l(`hill`),k(g-6*f,46*f,2,1),C,{grain:1.3,seed:1}),M.haze=[.45,.85],yield,c3(M,60);let N=j(4.6,g-30*f,170*f),P=k(g+22*f,26*f,2,4);yield,o3(M,P,40*f),u3(N,l(`hill`),P,C,{grain:1.8,seed:3,base:.36}),yield,p3(N,E,e=>P(e)+15*f,C,{from:60,to:O-6*f,rows:7,step:8*f,size:6*f,seed:5,dense:.55,when:0});let F=[18,38,60].map((e,t)=>{let n=k(0,12*f,3+t,2+t*1.7);return t=>P(t)*.35+(g+22*f)*.65+e*f+n(t)});for(let e of F)for(let t=0;t<N.w;t++)N.block(t,e(t),1,Math.ceil(3*f),l(`wood`),.2);N.haze=[.12,.4],yield,c3(N,60);let I=j(2.3,_-58*f,100*f),L=k(_-13*f,26*f,3,7);yield,o3(N,L,40*f),u3(I,l(`hill`),L,C,{grain:2.4,seed:6,base:.26});for(let e=0;e<40;e++){e%8==0&&(yield);let t=60+e/40*(O-60-20*f);Q(e*9,40)>.46&&d3(I,l(`leaf`),l(`wood`),t,L(t)+12*f,(9+$(e,4)*13)*f,C,e)}yield,c3(I,60);let z=Math.round(46*f),B=Math.round(O/z);o3(I,()=>_-18*f,26*f),yield;let V=new g4({x:0,y:_-20*f,w:B*z,h:26*f,z:1.75});for(let e=0;e<V.w;e++){let t=e%z;for(let n=0;n<9*f;n++){let r=n/(9*f),i=Math.abs(Math.sin(r*Math.PI*2)),a=t===4?-.2:0;V.set(e,V.y+3*f+n,l(`bone`),.2+i*.5-r*.12+a),r>.35&&r<.65&&V.occlude(e,V.y+3*f+n,1-i*1.6)}if(t<4*f)for(let n=V.y+12*f;n<V.y+V.h;n++)V.set(e,n,l(`bone`),.36-t/(4*f)*.2),V.occlude(e,n,h4(n-V.y-12*f,9*f));t>1&&t<5&&Math.floor(e/z)%2&&V.block(e,V.y,1,3*f,l(`acid`),.95)}let H=new g4({x:-80,y:_,w:n+160,h:r-_+70,z:1.5});for(let e=H.y;e<H.y+H.h;e++){e&7||(yield);for(let t=H.x;t<H.x+H.w;t++){let i=(e-_)/(r-_),a=Q(t*.35,e*8)-.5,o=Math.exp(-(((t-S.x)/(n*.2))**2))*(1-i*.6);H.set(t,e,l(`wood`),.36+a*.34+o*.36-i*.12),H.occlude(t,e,h4(e-_,46*f))}}let U=j(.92,r-36*f,70*f);for(let e=0;e<O/5;e++){let t=$(e,2)*O;if(Q(t*.8,77)<.47)continue;let n=(12+$(e,5)*30)*f;for(let e=0;e<n;e++)U.block(t+(e/n)**2*16*f,U.y+46*f-e,e<n*.5?3:2,1,l(`leaf`),.1+e/n*.5)}let W=new g4({x:Math.max(0,a.x-18),y:a.y-12,w:Math.min(n,a.w+36),h:(i?_+14*f:a.y+a.h+16)-a.y+12,z:1/0}),G=a.x+a.w,K=a.y+a.h,q=i?_-8*f:1/0;yield,p6(W,a,(e,t,n)=>{if(n<=7)return n<3?[l(`wood`),.16]:n<5?[l(`acid`),.9]:[l(`jade`),.5];if(!i||t<K)return null;if(t>=q)return t>q+11*f?null:t>q+5*f&&t<q+8*f&&s(e,22)<5?[l(`acid`),.95]:[l(`jade`),.34-(t-q)/(11*f)*.24];let r=s(e-a.x,54),o=(t-K)/(q-K),c=Math.abs(r-o*54)<1.2||Math.abs(r-(1-o)*54)<1.2,u=r<3||e>G-3;return e<a.x||e>=G?null:u?[l(`bone`),.5-r*.1]:c?[l(`bone`),.24]:null});let J=ug.feid,ee=-.16*b;yield;let Y=new R({...pg(J,1),outfit:`cap`,cloth:`#f2ffe8`,trousers:`#128a48`,short:!1,x:x+ee,foot:v,height:y}),te=Math.round(y*.72);yield;let ne=new R({...pg(J,0),outfit:`hair`,x:0,foot:0,height:te}),X=new rb(Math.round(b*1.5),Math.round(b));yield;let re=m3(Math.round(30*f),`#f4ffb0`,.9);yield;let ie=m3(Math.round(20*f),t6,.8);yield;let ae=m3(7,`#e8ff70`,.9),oe=Math.round(230*f);yield;let se=w(oe,Math.round(96*f),e=>{let t=e.createImageData(oe,Math.round(96*f));for(let e=0;e<t.height;e++)for(let n=0;n<oe;n++){let r=n/oe,i=t.height*(.16+r*.34),a=Math.abs(e-i)/(t.height*(.05+r*.42));if(a>1)continue;let o=(1-a**2)*(1-r)**1.3*.62,s=(e*oe+n)*4;t.data.set([236,255,160,(o*12+l4(n,e)|0)/12*255],s)}e.putImageData(t,0,0)}),ce=new h6(20,n,r,[`#d8ff8c`,n6,`#f4ffd8`],6,-150),le=[D,M,N,I,V,H,U,W];yield;let ue=new f6(S.r,`#d0ff80`),de=new u6(e,a,c,le,t),fe=new h(0,1.6,.3),pe=new c6(n,r),me=[],he=e=>A(`ride`,de.beat,e),ge=0,_e=1,et=0,tt=0,nt=0,rt=null;function it(e,t,n,r,i){let a=b*r;pe.begin(t-a,n-a*.2,a*2,a*.42),pe.touch(t+a*.02,n+2*r,a*.72,a*.13,.75*T(1-i*2));for(let[e,r]of[[-.42,1],[.46,T(1-i*9)]])pe.touch(t+e*a,n+1,a*.2,a*.05,.85*r),pe.touch(t+e*a,n,a*.09,a*.018,r);pe.press(e)}function at(e,t,n,r,i,a,s){let c=X;e.save(),e.translate(Math.round(r-b*.42*a),Math.round(i)),e.rotate(-s),e.drawImage(c.canvas,Math.round((-c.w*.48+b*.42)*a),Math.round((2-c.h)*a),Math.round(c.w*a),Math.round(c.h*a)),e.translate(-Math.round(r-b*.42*a),-Math.round(i)),n.draw(e,{...de.light(t,{x:S.x,y:S.y-30},1.1),shadow:0,wet:0}),e.restore();let l={x:r+.39*b*a,y:i-.57*b*a-Math.sin(s)*b*.8*a};e.save(),e.globalCompositeOperation=`screen`,e.globalAlpha=.9,e.drawImage(se,Math.round(l.x),Math.round(l.y-se.height*.16*a),Math.round(oe*a),Math.round(se.height*a)),e.globalAlpha=1,h3(e,re,l.x,l.y,1,a),h3(e,ie,r-.46*b*a,i-.6*b*a,.9,a),e.restore(),o(e,r-.5*b*a,i-.62*b*a,4*a,3*a,`#f8ff9c`)}return{prime:e=>de.prime(e),poke(e,t){let n=rt?.camera.place(x,v,1.5)??{x,y:v,scale:1},r=n.scale;Math.abs(e-n.x)<b*.8*r&&t>n.y-y*r?et||=1:t<_&&t>g-20*f?(me.push({x:e,age:0}),me.length>3&&me.shift()):fe.kick(3)},draw(e,t){rt=t;let l=de.tick(t);e.imageSmoothingEnabled=!1;let m=(t.playing?1:.12)*(1+t.mouse.charge*.9+o4(.94,.99,l)*1.2);_e+=(m-_e)*Math.min(1,t.dt*1.4);let h=330*f*_e;ge+=h*t.dt,nt+=h*t.dt/(.19*b);for(let e of me)e.age+=t.dt;for(;me.length&&me[0].age>5;)me.shift();D.draw(e,t);let g=t.camera.place(S.x,S.y-o4(0,.9,l)*(i?34:22)*f,16);ue.draw(e,g.x,g.y),l3(e,t,M,O,ge*.035,n,!0),de.sweep(e,t),t.title(e),l3(e,t,N,O,ge*.13,n,!0),function(e,t,r){let i=t.camera.place(0,0,N.z),a=ge*.13,o=o4(0,.75,r);F.forEach((r,c)=>{let l=u(10,64,o),d=c%2?-1:1,f=Math.max(1,Math.round(i.scale));for(let u=0;u<l;u++){let p=s(u*.618034+c*.31,1)*O,m=T(l-u),h=s(p+t.t*d*(9+c*4),O),g=s(h-a,O);g>O-40&&(g-=O);let _={x:i.x+g*i.scale,y:i.y+(r(h)+1)*i.scale};if(_.x<-8||_.x>n+8)continue;let v=0;for(let e of me)v=Math.max(v,1-Math.abs(Math.abs(_.x-e.x)-e.age*160)/26);let y=Math.round((4+o*11+v*14)*i.scale);e.globalAlpha=.45*m,e.fillStyle=d>0?t6:n6,e.fillRect(Math.round(_.x-(d>0?y:0)),Math.round(_.y),y,f),e.globalAlpha=m,e.fillStyle=`#fbffe0`,e.fillRect(Math.round(_.x),Math.round(_.y),f+1,f);let b=Math.max(u%3?0:.6,.6*o4(0,.4,v))+v;b>.02&&h3(e,ae,_.x,_.y,b*m,1+v),e.globalAlpha=1}})}(e,t,l),l3(e,t,I,O,ge*.36,n,_e<.4),H.draw(e,t),l3(e,t,V,V.w,ge*.72,n);let C=t.camera.place(0,0,1.5),w=C.scale,E=e=>C.y+e*w;for(let[t,i,a,c,l]of[[_+(v-_)*.42,120,56,2,.86],[r-(r-v)*.42,190,96,4,1.25]])for(let r=-s(ge*l,i*f)-i*f;r<(n-C.x)/w;r+=i*f)o(e,C.x+r*w,E(t),a*f*w,c*f*w,`#c8f0a0`);(function(e){if(!i)return;let t=11*f,n=[.1,.2,.68,.78,.92];pe.begin(a.x-20,_,a.w+40,44*f),pe.touch(a.x+a.w/2,_+14*f,a.w*.56,17*f,.8);for(let e of n)pe.touch(a.x+a.w*e,_+6*f+t,t*.9,3*f,1);pe.press(e);for(let r of n){let n=a.x+a.w*r,i=_+6*f;for(let r=-t;r<=t;r++){let a=Math.sqrt(t*t-r*r);o(e,n-a,i+r,a*2,1,r6)}for(let r=0;r<4;r++){let a=nt*.8+r*d/4;o(e,n+Math.cos(a)*t*.5-1,i+Math.sin(a)*t*.5-1,2,2,`#9cf0a4`)}}})(e);let k=Math.max(_6(t),o4(.3,.42,l)*(1-o4(.8,.9,l))),A=[{x:S.x,y:S.y,z:-60,power:.9,reach:300},{x:x+b,y:0,z:190,power:.75,reach:700,sky:!0}];de.hand>.02&&A.push({x:t.mouse.x,y:t.mouse.y,z:46,power:.6*de.hand,reach:70}),X.begin(x-X.w*.48,v-X.h+2),function(e,t,n,r,i){let a=(e,i)=>({x:t+e*r,y:n-i*r}),o=.185;for(let t of[-.42,.46]){let n=a(t,.215);e.hoop(n.x,n.y,o*r,.034*r,.22),e.hoop(n.x,n.y,o*.42*r,.012*r,.7);for(let t=0;t<5;t++){let a=i+t*d/5,s={x:n.x+Math.cos(a)*o*.9*r,y:n.y+Math.sin(a)*o*.9*r};e.bone(n,s,.012*r,.01*r,.5,-.01*r)}}return e.bone(a(.46,.215),a(.29,.63),.02*r,.026*r,.9,.03*r),e.bone(a(-.42,.215),a(-.06,.28),.024*r,.03*r,.6,.03*r),e.bone(a(-.3,.28),a(-.2,.47),.016*r,.016*r,.9,.04*r),e.bone(a(.02,.2),a(.12,.3),.085*r,.09*r,.55),e.bone(a(.1,.3),a(.15,.4),.06*r,.055*r,.75,.02*r),e.bone(a(-.06,.32),a(0,.25),.075*r,.07*r,.4,.01*r),e.bone(a(0,.5),a(.2,.545),.07*r,.075*r,.8,.02*r),e.bone(a(-.32,.545),a(-.04,.485),.03*r,.042*r,.35,.02*r),e.bone(a(-.46,.6),a(-.3,.54),.012*r,.032*r,.6),e.bone(a(.16,.22),a(-.05,.12),.022*r,.024*r,.9,.06*r),e.bone(a(-.05,.12),a(-.48,.23),.026*r,.038*r,.9,.06*r),e.bone(a(.28,.64),a(.19,.69),.013*r,.013*r,.7,.05*r),e.bone(a(.25,.66),a(.21,.79),.007*r,.007*r,.6,.06*r),e.bone(a(.2,.79),a(.23,.8),.022*r,.018*r,.6,.06*r),e.bone(a(.32,.57),a(.35,.57),.048*r,.045*r,.7,.03*r),e.bone(a(.3,.41),a(.62,.36),.01*r,.014*r,.4),a(.39,.57)}(X,x,v,b,nt);let{hip:j,handL:P,handR:L,footL:R,footR:z}=Y.bones,B=x+ee-Y.x;if(X.show(c,A,.3,[j,P,L,R,z].map(({x:e,y:t},n)=>({x:e+B,y:t,r:b*(n?.08:.17)}))),k>.01){let n=u(-b,p(.262,.3),k)+Math.sin(t.t*.7)*8*f,r=u(_,v,.3),i=t.camera.place(n,r,1.5);ne.x=i.x+ee*.72,ne.foot=i.y,ne.update(t,de.beat,he,{attention:0}),it(e,i.x,i.y,.72,0),at(e,t,ne,i.x,i.y,.72,0)}let G=t.flow.at(T(x,0,n-1),T(v-y*.5,0,r-1));fe.to(T(G.x*.04,-8,8)+Math.sin(t.t*.9)*3,t.dt),et=Math.max(0,et-t.dt*.55);let K=Math.sin(T(et)*Math.PI)*.34+o4(.945,.965,l)*.12,q=o4(.972,1,l)**2*n*.75;tt>n*.68&&q<tt-20&&(tt=-x-b),tt+=(q-tt)*(1-Math.exp(-t.dt*(tt<0?1.8:6)));let J=x+fe.value+tt,te=Math.sin(ge*.05)*.6,re=t.camera.place(J,v+te,1.5);it(e,re.x,re.y,w,K),e.save(),e.translate(Math.round(re.x),Math.round(re.y)),e.scale(w,w),e.translate(-Math.round(J),-Math.round(v)),Y.x=J+ee,Y.foot=v,Y.update(t,de.beat,he,{attention:.15}),at(e,t,Y,J,v,1,K),e.restore(),ce.draw(e,t,T(_e)),l3(e,t,U,O,ge*1.55,n),de.close(e,W)}}},bpm:95},"50-mil-piex":{build:function*(e,t){let{w:n,h:r,wide:i}=e,a=td(e),o=_3([`#1a9054`,`#30b060`],`#f0ff70`),s=e=>o.id(e),c=i?r/405:r/844,l=(e,t)=>n*(i?e:t),d=(e,t)=>r*(i?e:t),f={x:-.65,y:.75},p=d(.47,.545),m={x:l(.44,.83),y:d(.45,.565),r:Math.round((i?46:42)*c)},g={walls:[s(`bone`)],roof:s(`acid`),dark:s(`wood`),leaf:s(`leaf`),bark:s(`wood`)},_=new g4({x:0,y:0,w:n,h:r,z:1/0}),v=s4(n,m.x,n*.26),y=s4(r,m.y,r*.2);for(let e=0;e<r;e++){let t=T(e/p),r=.08+t**5*.62+t*.14;e&7||(yield);for(let i=0;i<n;i++){_.set(i,e,s(`sky`),r+v[i]*y[e]*.24);let n=t<.95?Q(i*.5+40,e*1.1-i*.3):0;n>.55&&_.shade(i,e,(n-.55)*.7),$(i,e)>.9945+t*.005&&_.set(i,e,s(`linen`),.3+$(e,i)*.7)}}let b=new g4({x:-40,y:p-4*c,w:n+80,h:r-p+90,z:22});for(let e=b.x;e<b.x+b.w;e++){e&63||(yield);let t=((e-n*.5)/(n*.5))**2*15*c;for(let r=Math.round(p+t);r<b.y+b.h;r++){let i=r-p-t+3*c,a=150*c/i,o=(e-n*.5)*a/(26*c),l=a*9,u=Q(o*5,l*5)-.5,d=o*1.3+l*.4+u,f=l*1.5-o*.3+u,m=$(Math.floor(d),Math.floor(f)),h=Math.min(d-Math.floor(d),f-Math.floor(f))<.05+a*.012,g=Q(o*8,l*8)-.5,_=T(1-i/(90*c)),v=.3+m*.2+g*.44-(h?.12:0),y=Math.abs(Q(o*3.2+12,l*3.2+4)-.5);y<.022&&(v=.8);let x=Math.min(d-Math.floor(d),f-Math.floor(f))-.05;b.set(e,r,s(y<.022?`bone`:m>.72?`jade`:`hill`),v+_*.1),y>=.022&&b.occlude(e,r,(1-_*.6)*h4(x*10,5.5,.9));let S=Q(o*4.6+70,l*4.6),C=S>.6?(S-.6)*2.4:h?.05:.002;y>=.022&&$(e*3,r*5)<C&&b.lamp(e,r,.9,$(r,e)*.7)}}b.haze=[.7,.04];function x(e,{cx:t,top:n,half:r,deep:i,seed:a}){for(let o=Math.round(t-r);o<=t+r;o++){let l=(o-t)/r,u=n+(Q(o*1.4+a*30,a)-.5)*6*c+l*l*r*.05,d=(1-Math.abs(l)**1.7)**.8,p=.62+Q(o*2.4+a*50,9)*.75,m=u+5*c+d*i*p,h=(4+$(o,a)*6)*c*(.6+r/(220*c));for(let t=Math.round(u);t<m;t++){let n=(t-u)/(i+1);if(t-u<h){let n=$(o,t>>1)*.26;e.set(o,t,s(`leaf`),.62+n-l*f.x*-.2-(t-u)*.03);continue}let r=Q(o*.8+a*9,t*4.6)-.5,c=Q(o*3.4+a,t*1.1)-.5,d=Q(o*2+3,t*1.4+a)-Q(o*2-3,t*1.4+a),p=.46+l*f.x*.3-n*.32+r*.24+c*.3+d*.7;e.set(o,t,s(`bone`),p);let m=h4(t-u-h,i*.7+4,3);e.occlude(o,t,Math.max(m,(-c-.12)*3))}if($(o,a+3)>.9)for(let t=0;t<(6+$(o,a+5)*18)*c*(r/(150*c));t++)e.set(o+Math.sin(t*.3+o)*1.4,m-2+t,s(`leaf`),.3)}}let S=Math.round((i?168:150)*c),C=Math.round(d(.8,.79)),w=l(.5,.62),E=Math.round((i?130:96)*c),D=Math.round(96*c);yield;let O=new g4({x:w-S-6,y:C-D,w:S*2+12,h:D+E*1.5,z:1.5});x(O,{cx:w,top:C,half:S,deep:E,seed:3});let k=e=>w+S*e,A=i?.42:-.62,j=Math.round((i?54:44)*c);f3(O,g,Math.round(k(A)),C+4*c,j,Math.round(j*.62),f,5),O.rest(k(A),k(A)+j,C+4*c,15*c);let M=k(i?.27:.62);O.rest(M-5*c,M+5*c,C+3*c,14*c);for(let e=0;e<40*c;e++){let t=(5-e/(40*c)*2+(e<5?3-e*.6:0))*c,n=Math.sin(e*.06)*4*c;for(let r=-t;r<=t;r++)O.set(M+n+r,C+3*c-e,s(`wood`),.46-r/t*.26)}for(let[e,t,n]of[[-15,46,15],[13,48,17],[0,60,18],[26,40,10]])yield,d3(O,s(`leaf`),s(`leaf`),M+e*c,C-(t-n)*c,n*c,f,e+40);yield;for(let e=0;e<46;e++){let t=k($(e,1)*1.7-.85);O.block(t,C+(1+$(e,2)*3)*c,1,2,s(`flower`),.3+$(e,3)*.7)}let N=(i?[[.76,.62,44,40,4.2,0],[.93,.72,34,34,3,0],[.08,.63,30,28,5.4,0],[.62,.55,18,16,8,.12],[.2,.36,17,15,7,.4]]:[[.16,.64,36,32,4.2,0],[.88,.57,26,26,5.4,0],[.45,.56,14,13,8,.15],[.06,.5,13,12,7,.4]]).map(([e,t,i,a,o,l],u)=>{let d=Math.round(i*c),p=new g4({x:-d-3,y:-d*1.1,w:d*2+6,h:d*1.1+a*1.7*c,z:o});return x(p,{cx:0,top:0,half:d,deep:a*c,seed:u+8}),d3(p,s(`leaf`),s(`wood`),-d*.4,3*c,d*.36,f,u),u%2==0&&f3(p,g,Math.round(d*.05),3*c,Math.round(d*.5),Math.round(d*.36),f,u),p.haze=[o*.05,o*.06],{x:n*e,y:r*t,z:o,joins:l,seed:u*1.9,plate:p,sway:new h(0,1,.2)}});function*P(e,t,r,i,a,o){yield;let l=new g4({x:0,y:t,w:n*1.3,h:r*4.4,z:e});s3(l,s(`cloud`),f,{r,seed:i,range:[.14,.9]});for(let e=0;e<l.h;e++)for(let t=0;t<l.w;t++)l.blank(e*l.w+t)||Q(t*.8+i*90,e*1.9)+e/l.h*.75+(Math.min(t,l.w-t)<24*c?.3:0)>o&&l.erase(e*l.w+t);return new t3(l,a,i)}let F=[yield*P(12,d(.6,.6),9*c,1,1.6,.98),yield*P(4.8,d(.72,.7),20*c,2,4,.96)];F[0].plate.haze=[.3,.4];let I=a.x+a.w,L=new g4({x:a.x-16,y:0,w:Math.min(n-a.x+16,a.w+32),h:a.y+a.h+16,z:1/0});yield,p6(L,a,(e,t,n)=>{let r=(i?15:10)*c*(.5+Q(e*1.6,21)*1.3);return t<r?[s(t>r-3?`leaf`:`bone`),.2+Q(e*2.4,t*3)*.42]:t<a.y-9?[a.x+8,a.x+a.w*.33,I-a.w*.33,I-8].some(t=>Math.abs(e-t)<1)?[s(`linen`),.4+t%3*.1]:null:n>9?null:n===1||n===8?[s(`acid`),.85]:n>8?null:[s(`wood`),.5+(Q(e*1.2,t*1.2)-.5)*.5]}),yield;for(let[e,t,n,r]of[[a.x-5,a.y+a.h+5,1,-1],[I+5,a.y-5,-1,1]])for(let i=0;i<26;i++){let a=(i>>1)*4.4,o=7-i*.2,c=i%2?{x:e+n*a,y:t,r:o}:{x:e,y:t+r*a,r:o};a3(L,s(`leaf`),[c],f,[.04,.86],1)}let z=ug.feid,B=Math.round((i?88:92)*c),V=i?-.52:-.02,H=i?-.3:.24,U=[new R({...pg(z,2),cloth:`#f0ffe4`,x:k(V),foot:C+5*c,height:B}),new R({...pg(z,0),outfit:`cap`,cloth:t6,trousers:`#128a48`,x:k(H),foot:C+7*c,height:B*.97})];yield;let W=m3(Math.round(20*c),`#f0ff70`,.85),G=Array.from({length:i?44:34},(e,t)=>({x:($(t,4)*1.1-.05)*n,at:.42+t/44*.42,z:.5+$(t,7)*1.1,seed:t*2.1,dx:0})),K=new m6({x:k(A)+(i?2:j-2),y:C-j*.6},{x:M+(i?0:-6)*c,y:C-30*c},1.5,5,t6,1.12),q=new h6(22,n,r,[`#f4ffc0`,t6,`#7cffa0`],-7,6),J=new g6(n,d(.52,.56),d(.66,.66),9,1),ee=new c6(n,r),Y=[_,b,...F.map(e=>e.plate),...N.map(e=>e.plate),O,L];yield;let te=new f6(m.r,`#d0ff80`),ne=new u6(e,a,o,Y,t),X=new h(0,.6,.16),re=[],ie=0;function ae(e,t,i,a,o=!1){e.save(),e.globalCompositeOperation=`screen`;for(let s of G){if(i<s.at||s.z>1.1!==a)continue;let c=(i-s.at)/(1-s.at)*r*(.55+s.z*.4),l=r*.84-c+Math.sin(t.t*.6+s.seed)*4,u=s.x+Math.sin(t.t*.3+s.seed)*9+s.dx;if(l<-20)continue;let d=t.flow.at(T(u,0,n-1),T(l,0,r-1));o||(s.dx=(s.dx+d.x*t.dt*.8)*Math.exp(-t.dt*.4)),oe(e,t,u,l,s.z,s.seed,o4(0,r*.09,c),o)}if(a)for(let n of re)oe(e,t,n.x+Math.sin(n.age)*8,n.y-n.age*17,1.3,n.x,n.power,o);e.restore()}function oe(e,t,n,i,a,o,s,l){let u=.85+Math.sin(t.t*5+o*3)*.12;if(l===i<r*.42&&h3(e,W,n,i,u*s,a),l)return;e.globalAlpha=s;let d=Math.max(1,Math.round(3.4*a*c));e.fillStyle=`#f4ff90`,e.fillRect(Math.round(n-d),Math.round(i-d*1.4),d*2,Math.round(d*2.4)),e.fillStyle=`#ffffff`,e.fillRect(Math.round(n-d*.5),Math.round(i),d,Math.max(1,d-1)),e.globalAlpha=1}return{prime:e=>ne.prime(e),poke(e,t){if(Math.abs(e-k((V+H)/2))<B*.7&&t>C-B)ie=1;else{let n=re.filter(e=>!e.leaves);n.length>7&&(n[0].leaves=!0),re.push({x:e,y:t,age:0,power:0,leaves:!1})}X.kick(e<w?-1.6:1.6)},draw(e,t){let a=ne.tick(t);e.imageSmoothingEnabled=!1;let o=o4(0,1,a);_.draw(e,t);let s=t.camera.place(m.x,m.y-o*12*c,40);te.draw(e,s.x,s.y),b.draw(e,t,0,o*24*c),F[0].draw(e,t,n,o*30*c),J.draw(e,t,r6);let l=i=>{let o=1-Math.max(_6(t),o4(i.joins-.12,i.joins,a)),s=t.camera.place(i.x,i.y,i.z),l=t.flow.at(T(s.x,0,n-1),T(s.y,0,r-1));i.sway.to(T(l.x*.08,-14,14),t.dt),i.plate.draw(e,t,i.x+i.sway.value,i.y+Math.sin(t.t*.35+i.seed)*4*c+o*r*.5)};for(let e of N)e.z>6.5&&e.y>r*.4&&l(e);ne.sweep(e,t),ae(e,t,a,!1,!0),ae(e,t,a,!0,!0),t.title(e);for(let e of N)e.z>6.5&&e.y<=r*.4&&l(e);for(let e of N)e.z<=6.5&&l(e);ae(e,t,a,!1),F[1].draw(e,t,n,o*44*c);let d=t.flow.at(T(w,0,n-1),T(C+20,0,r-1));X.to(T(d.y*.03,-5,5)+Math.sin(t.t*.45)*2.4,t.dt);let f=X.value*c,p=t.camera.place(0,f,1.5),h=p.scale,g=k(i?.8:-.9);O.draw(e,t,0,f),function(e,t,a,o,s){let l=Math.round(17*c*s),u=Math.round((i?110:84)*c*s),d=t.flow.at(T(a,0,n-1),T(o+20,0,r-1));for(let n=0;n<l;n++){let r=46+$(n,2)*40;for(let i=0;i<u;i+=3){let s=i/u,c=Q(n*9,(i-t.t*r*1.6)*1.7);if(c<.3+s*.42)continue;let f=s*s*(T(d.x*.12,-26,26)+(n-l/2)*.9);e.fillStyle=c>.6?`#f8ffe8`:`#8cf4a8`,e.fillRect(Math.round(a+n+f),Math.round(o+i),1,3)}}}(e,t,p.x+g*h,p.y+(C+8*c)*h,h),K.draw(e,t,r6,()=>.9),ie=Math.max(0,ie-t.dt*.4);let v=a>.38&&a<.86;e.save(),e.translate(Math.round(p.x),Math.round(p.y)),e.scale(h,h);let y={x:k(A)+j/2,y:C-j*.3,z:20,color:`#e8ff70`,power:.7,reach:60*c},x={...ne.light(t,s,1.1,[y]),shadow:.4,wet:0};U.forEach((n,r)=>{let i=ie>.05?`spin`:a>.88?`wave`:v?`rock`:r?`sway`:`idle`;n.update(t,ne.beat*(v?1:.5)+r*2,i,{turn:u(r?-.6:.6,0,+!!v),attention:.5}),ee.stand(e,[n],(e,n)=>t.camera.place(e,n+f,1.5)),n.draw(e,x)}),e.restore();for(let e of re)e.age+=t.dt,e.power+=(+!e.leaves-e.power)*(1-Math.exp(-t.dt*5));let S=re.findIndex(e=>e.y-e.age*17<-40||e.leaves&&e.power<.01);S>=0&&re.splice(S,1),ae(e,t,a,!0),q.draw(e,t),ne.close(e,L)}}},bpm:94},mentira:{build:function*(e,t){let{w:n,h:r,wide:i}=e,a=td(e),o=_3([`#128048`,`#24a050`],`#e0ff50`),c=e=>o.id(e),l=i?r/405:r/844,d=(e,t)=>n*(i?e:t),f=(e,t)=>r*(i?e:t),p={x:.6,y:.7},m=Math.round(f(.635,.63)),h={x:d(.415,.81),y:f(.5,.575),r:Math.round((i?56:40)*l)},g=new g4({x:0,y:0,w:n,h:r,z:1/0}),_=new g4({x:-60,y:m,w:n+120,h:r-m+70,z:6}),v=(e,t)=>{let i=T(t/m),a=Math.exp(-(((e-h.x)/(n*.26))**2)-((t-h.y)/(r*.24))**2),o=Q(e*1.1+t*.35,t*.3+20)-.5;return .13+i**2*.3+a*.32+o*.2};for(let e=0;e<r;e++){e&7||(yield);for(let t=0;t<n;t++)g.set(t,e,c(`sky`),v(t,e))}for(let e=_.y;e<_.y+_.h;e++){e&7||(yield);for(let t=_.x;t<_.x+_.w;t++){let r=e-m,i=Q(t*.5,r*(7-Math.min(5,r*.05)))-.5,a=Math.exp(-(((t-h.x)/((20+r*.42)*l))**2))*(.2+T(i*3+.4)*.5),o=v(T(t,0,n),m-r*.8)*.8+i*.2+a-r*8e-4;_.set(t,e,c(`sky`),r<1?.7:o)}}let y=new g4({x:-70,w:n+140,y:m-60*l,h:61*l,z:9});yield,u3(y,c(`hill`),e=>m-8*l-(Q(e*.3+90,4)-.34)*62*l-(Q(e*1.4,8)-.5)*9*l,p,{grain:1.2,seed:9,base:.4,bottom:m+1});for(let e=0;e<260;e++){let t=y.x+$(e,1)*y.w,n=m-2-$(e,2)**2*16*l;y.has(t,n)&&Q(t*.6,50)>.45&&y.lamp(t,n,.95,$(e,3)*.5)}o3(y,()=>m,14*l,.7),y.haze=[.35,.6];let b=new g4({x:0,y:m-40*l,w:n*1.2,h:41*l,z:8});yield,s3(b,c(`cloud`),p,{r:9*l,seed:5,range:[.12,.7]});for(let e=0;e<b.h;e++)for(let t=0;t<b.w;t++)Q(t*.8,e*2.6+9)+e/b.h>1.05&&b.erase(e*b.w+t);b.haze=[.2,.5];let x=new t3(b,1.6,3),S=ug.feid,C=i?[[.315,.755,58,112,2.1,.14,0],[.492,.77,60,176,1.9,.26,0],[.6,.75,52,88,2.3,.37,0],[.715,.765,56,94,2.1,.48,0],[.83,.75,52,88,2.3,.59,0],[.935,.765,56,94,2.1,2,0],[.24,.675,20,52,4.4,2,.24],[.385,.66,13,34,6,2,.34]]:[[.68,.79,36,82,2.1,.14,0],[.93,.755,50,190,1.9,.3,0],[.755,.665,14,36,6,2,.24]],E=[];for(let[e,[t,a,o,u,d,f,p]]of C.entries()){yield;let m=Math.round(o*l),h=Math.round(u*l),g=new g4({x:0,y:0,w:m,h,z:d}),_=m*(.3+$(e,4)*.4),v=h*(.26+$(e,5)*.16);for(let t=0;t<h;t++)for(let n=0;n<m;n++){let r=Math.min(n,t,m-1-n,h-1-t);if(r<2){g.set(n,t,c(r?`jade`:`linen`),r?.4:.92-t/h*.3);continue}let i=n/m,a=t/h,o=Math.hypot(n-_,t-v)/(m*.23),u=Math.max(0,1-Math.abs(s(i*.9+a*.8+e*.31,1.1)-.5)/.07),d=a>.86?.14+(Q(n*2,t*9)-.5)*.3:0,f=.2+a**2*.34+Math.exp(-(o**2)/5)*.26;g.set(n,t,c(`sky`),o<1?1.02-Math.max(0,Q(n*2.2+60,t*2.2)-.5)*.4:f+u*.14+d),o>=1&&g.occlude(n,t,.5*h4(r-2,14*l))}let y=w(m,h,()=>{}),b=y.getContext(`2d`);if(!b)throw Error(`Canvas 2D is not available`);let x=f<2||i&&e===5?new R({...pg(S,e*2+1),outfit:`coat`,loose:!0,cloth:[t6,`#f0ffe4`,n6,`#a8f0a4`,`#c0f040`,`#ffffff`][e],trousers:[`#0f6a38`,`#1c9c50`,`#eaffd8`,`#0f6a38`,`#f0ffe4`,`#1c9c50`][e],x:m/2,foot:h-6*l,height:Math.round(Math.min(h*.78,(i?104:118)*l))}):null;E.push({x:n*t,foot:r*a,w:m,h,z:d,lies:f,joins:p,back:g,canvas:y,ctx:b,body:x,crack:null,since:1})}yield;let D=w(80,256,e=>{for(let t=0;t<26;t++){let n=$(t,1)*80,r=$(t,2)*256,i=30+$(t,3)*90;for(let a=0;a<i;a++)n+=($(t,a>>2)-.5)*.7,e.fillStyle=a>i-4?`#ffffff`:`rgba(220,255,200,${a/i*.4})`,e.fillRect(Math.round(s(n,80)),Math.round(s(r+a,256)),1,1)}}),O=a.x+a.w,k=a.y+a.h,j=new g4({x:a.x-12,y:a.y-12,w:Math.min(n-a.x+12,a.w+24),h:a.h+24,z:1/0});yield,p6(j,a,(e,t,n)=>{if(n>9)return null;if(n===9)return[c(`linen`),t<a.y||e<a.x?.95:.6];if(n===1)return[c(`acid`),.9];let r=Math.max(0,1-Math.abs(s(e+t*.6,150)-40)/16),i=t<a.y?.56:t>=k?.24:e>=O?.3:.42;return[c(`jade`),i+r*.4]});let M=Math.round((i?122:128)*l),N=Math.round(d(.404,.81)),P=Math.round(f(.875,.82));yield;let F=new R({...pg(S,1),outfit:`coat`,loose:!0,cloth:`#f4ffec`,shirt:t6,trousers:`#128a48`,short:!1,x:N,foot:P,height:M});yield;let I=new R({...pg(S,4),cloth:t6,x:-40,foot:E[1].h-6*l,height:Math.round((i?96:108)*l)});yield;let L=m3(Math.round(70*l),`#c8ff80`,.35),z=Array.from({length:i?90:70},(e,t)=>({x:$(t,1)*n,y:$(t,2)*r,z:.5+$(t,3)*.9})),B=Array.from({length:22},(e,t)=>({x:0,y:0,age:$(t,6)})),V=new c6(n,r),H=[],U=[g,_,y,b,...E.map(e=>e.back),j];yield;let W=new f6(h.r,`#d0ff80`),G=new u6(e,a,o,U,t),K=0,q=null,J=(e,t)=>{let n=Math.max(_6(t),o4(e.joins-.1,e.joins,G.progress));return{...t.camera.place(e.x-e.w/2,e.foot,e.z),up:e.joins?n:1}};function ee(e,t,n,r){let{ctx:i,body:a}=e;if(i.drawImage(e.back.canvas,0,0),a){let o={...n,mouse:{...n.mouse,here:!1,charge:0,release:0}};(function(e,t,n,r){let{body:i}=e;if(!i)return;let{beat:a}=G,o=a-(t+1)*.12,s=(t,r,a)=>i.update(n,r,e=>A(t,r,e),{turn:a,attention:0,goalX:e.w/2});r>.86?s(nb(a),a*.5,Math.PI):r<e.lies?s(nb(o),o*.5,Math.PI):t%5==0?s(nb(a-3),(a-3)*.5,Math.PI):t%5==1?s(`idle`,n.t*.5,Math.PI*.95):t%5==2?s(`embrace`,a*.5,.5):t%5==3?s(`wave`,a*.5,0):s(`turnaway`,a*.5,0)})(e,t,o,r);let c={...G.light(n,{x:e.w*.2,y:0},1),ambient:.62,rim:.5};if(V.stand(i,[a],(e,t)=>({x:e,y:t,scale:1})),a.draw(i,c),t===1&&r<.86&&(r>.4||_6(n)>.5)){let t=s(n.t*.055,1);I.update(o,n.t,`idle`,{goalX:u(-60,e.w+60,+(t>.5))}),I.draw(i,c)}}let o=s(n.t*34+t*71,256);for(let n=o-256;n<e.h;n+=256)i.drawImage(D,t*13%20,0,60,256,0,Math.round(n),60,256);e.crack&&function(e,t,n,r){let i=o4(0,.25,n.age)*74;e.globalAlpha=1-o4(12,16,n.age),e.fillStyle=`#ffffff`;for(let a=0;a<9;a++){let o=a/9*Math.PI*2+$(r,a)*.6,{x:s,y:c}=n;for(let n=0;n<i*(.4+$(a,r+4))&&(n%7==0&&(o+=($(a*9+n,r)-.5)*.8),s+=Math.cos(o),c+=Math.sin(o),!(s<2||c<2||s>t.w-3||c>t.h-3));n++)e.fillRect(Math.round(s),Math.round(c),1,1)}e.globalAlpha=1}(i,e,e.crack,t),i.clearRect(e.w,0,9,e.h)}function Y(e,t,n,r,i){let a=J(n,t);if(a.up<.01)return;let o=a.scale,s=n.h*a.up,c=Math.round(n.w*o),u=Math.round(a.x),d=1-.75*o4(.955+r*.004,.965+r*.004,i),f=Math.round(a.y);e.fillStyle=r6,e.fillRect(u,f-Math.round(s*o),c,Math.round(s*o)),e.globalAlpha=d;let p=n.crack?4*(1-o4(12,16,n.crack.age)):0;if(p){let t=Math.round(T(n.crack?.y??0,0,s));e.drawImage(n.canvas,0,0,n.w,t,u,f-Math.round(s*o),c,Math.round(t*o)),e.drawImage(n.canvas,0,t,n.w-p,s-t,u+p*o,f-Math.round((s-t)*o),c-p*o,Math.round((s-t)*o))}else e.drawImage(n.canvas,0,0,n.w,s,u,f-Math.round(s*o),c,Math.round(s*o));let m=Math.min(s,n.h*.7);for(let i=0;i<m;i+=3){let a=s-i-3;if(a<0)break;e.globalAlpha=.5*(1-i/m)*d;let l=Math.sin(i*.42-t.t*2.2+r)*(.6+i*.028);for(let e of H){let t=Math.hypot(u+c/2-e.x,(f+i*o-e.y)*2.4)-e.age*60;Math.abs(t)<26&&(l+=Math.sin(t*.3)*5*(1-e.age/4))}e.drawImage(n.canvas,0,a,n.w,3,Math.round(u+l*o),Math.round(f+i*o),c,Math.ceil(3*o))}e.globalAlpha=1;let h=Math.max(3,15*l*o*(1.9/n.z));V.begin(u-h*2,f-h,c+h*4,h*2+2),V.touch(u+c/2,f+1,c/2+h,h,.6*a.up),V.touch(u+c/2,f,c/2+1,2,.7*a.up),V.press(e)}function te(e,t,n,r,i){if(r<1||i<.03)return;e.globalAlpha=i;let a=Math.min(40,6+Math.round(r*2));for(let i=0;i<a;i++){let o=i/a*Math.PI*2;e.fillRect(Math.round(t+Math.cos(o)*r),Math.round(n+Math.sin(o)*r*.34),2,1)}e.globalAlpha=1}return{prime:e=>G.prime(e),poke(e,t){if(q){for(let n of[...E].reverse()){let r=J(n,q),i=(e-r.x)/r.scale,a=n.h+(t-r.y)/r.scale;if(!(r.up<.9||i<0||i>n.w||a<0||a>n.h)&&(n.crack={x:i,y:a,age:0},n.body))return}t>m&&(H.push({x:e,y:t,age:0}),H.length>4&&H.shift())}},draw(e,t){q=t;let i=G.tick(t);e.imageSmoothingEnabled=!1,g.draw(e,t);let a=t.camera.place(h.x,h.y-o4(0,1,i)*16*l,14);W.draw(e,a.x,a.y),y.draw(e,t),x.draw(e,t,n),G.sweep(e,t),t.title(e),_.draw(e,t);for(let e of H)e.age+=t.dt;for(;H.length&&H[0].age>4;)H.shift();for(let[e,n]of E.entries())n.since+=t.dt,n.crack&&(n.crack.age+=t.dt)>16&&(n.crack=null),n.since<(n.body?e>1?.024:0:.12)||(ee(n,e,{...t,dt:Math.min(.05,n.since)},i),n.since=0);let o=[...E.keys()].sort((e,t)=>E[t].z-E[e].z);for(let n of o)Y(e,t,E[n],n,i);e.fillStyle=`#d8ffb8`;for(let i of B){i.age+=t.dt*1.3,i.age>1&&(i.age=0,i.x=Math.random()*n,i.y=u(m+6,r,Math.random()));let a=(i.y-m)/(r-m);te(e,i.x,i.y,i.age*(4+a*14),(1-i.age)*.6)}for(let t of H)for(let n of[0,.16])te(e,t.x,t.y,(t.age-n)*60,.9-t.age/4);K+=(+(i>.86)-K)*Math.min(1,t.dt*2);let s=t.camera.place(N,P,1.5),c=t.camera.place(0,0,1.5),d=c.scale;h3(e,L,s.x,s.y,.7,d);let f=K>.5?t.t*.5:G.beat*.5,p=K>.5?`turnaway`:nb(G.beat);F.update(t,f,e=>A(p,f,e),{turn:K>.5?.6:0,attention:.4}),V.stand(e,[F],(e,n)=>t.camera.place(e,n,1.5)),e.save(),e.translate(Math.round(c.x),Math.round(c.y)),e.scale(d,d),F.draw(e,{...G.light(t,a,1.2),shadow:0,wet:.5}),e.restore(),e.fillStyle=`#c8ffc0`,e.globalAlpha=.5;for(let i of z){let a=t.flow.at(T(i.x,0,n-1),T(i.y,0,r-1));i.x+=(-34*i.z+a.x*.6)*t.dt,i.y+=(360*i.z+a.y*.5)*t.dt,(i.y>r||i.x<-6||i.x>n+6)&&(i.x=Math.random()*n*1.08,i.y=i.y>r?-10:Math.random()*r),e.fillRect(Math.round(i.x),Math.round(i.y),1,Math.round(3+i.z*6))}e.globalAlpha=1,G.close(e,j)}}},bpm:96},paradixe:{build:function*(e,t){let{w:n,h:r,wide:i}=e,a=td(e),o=_3([`#148848`,`#30b858`],`#f0ff70`),c=e=>o.id(e),l=i?r/405:r/844,d=(e,t)=>n*(i?e:t),f=(e,t)=>r*(i?e:t),p={x:.5,y:.75},m=Math.round(f(.655,.635)),g={x:d(.435,.83),y:f(.545,.575),r:Math.round((i?40:42)*l)},_={walls:[c(`bone`),c(`jade`)],roof:c(`roof`),dark:c(`wood`),leaf:c(`leaf`),bark:c(`wood`)},v=new g4({x:0,y:0,w:n,h:r,z:1/0});for(let e=0;e<r;e++){e&7||(yield);for(let t=0;t<n;t++){let i=Math.exp(-(((t-g.x)/(n*.3))**2)-((e-g.y)/(r*.26))**2),a=T(e/m),o=Q(t*.5,e*1.6+t*.2)-.5;v.set(t,e,c(`sky`),.14+a**1.8*.36+i*.32+o*.16),$(t,e)>.9986&&a<.8&&v.set(t,e,c(`linen`),.7)}}let y={x:-70,w:n+140},b=new g4({...y,y:m-86*l,h:88*l,z:5}),x=e=>m-12*l-(Q(e*.26+30,14)-.34)*100*l*(1-.8*Math.exp(-(((e-g.x)/(n*.13))**2)));yield,u3(b,c(`hill`),x,p,{grain:1.5,seed:4,base:.4,bottom:m+1}),yield,p3(b,_,e=>Math.min(m-3,x(e)+14*l),p,{from:b.x,to:b.x+b.w,rows:3,step:11*l,size:7*l,seed:3,dense:.42,when:0});for(let e=m+2;e<b.y+b.h;e++)for(let t=b.x;t<b.x+b.w;t++)b.erase((e-b.y)*b.w+t-b.x);b.haze=[.16,.42],o3(b,()=>m,16*l,.6);let S=new g4({...y,y:m,h:r-m+70,z:3.4});for(let e=S.y;e<S.y+S.h;e++){e&7||(yield);for(let t=S.x;t<S.x+S.w;t++){let n=e-m,r=Q(t*.5,n*5)-.5,i=Math.exp(-(((t-g.x)/((15+n*.5)*l))**2));S.set(t,e,c(`sky`),.3+r*.3+i*(.26+r*.9)-n*.0012)}}let C=Math.round(f(.8,.775)),w=new g4({...y,y:C-14*l,h:r-C+90,z:1.5});for(let e=w.x;e<w.x+w.w;e++){e&63||(yield);let t=C+(Q(e*.9,3)-.5)*15*l;for(let n=Math.round(t);n<w.y+w.h;n++){let r=n-t,i=Q(e*1.1+70,n*2.6)-.52,a=i>0&&r>7*l,o=Q(e*2.4,n*4)-.5,s=Math.exp(-(((e-g.x)/(110*l))**2)),u=(r<3?.68:.3)+o*.5+s*.22-r*.0014;w.set(e,n,c(a?`bone`:`leaf`),a?u*.8:u),r>7*l&&i<=0&&w.occlude(e,n,1+i*9)}}let E=Array.from({length:5},(e,t)=>{let n=Math.round((i?130:128)*l),r=n*(.17+$(t,1)*.1),a=new g4({x:-4,y:-n*.42,w:n+8,h:n*.94,z:1}),o=t%2==1,s=0,u=0;for(let e=0;e<=n*1.5;e++){let i=e/(n*1.5),d=-.14+i*i*(.7+$(t,2)*.5);s+=Math.cos(d)/1.5,u+=Math.sin(d)/1.5;let f=(i-.18)/.82,p=f<0?1.3*l:r*Math.sin(Math.PI*f**.72)**.75;o&&f>.12&&(p*=.55+.45*Math.min(1,Math.abs(Math.sin(f*15))*2.4));for(let e=-Math.ceil(p*1.4);e<=p*1.4;e++){let n=e/(p*1.4),r=Math.abs((f*9-Math.abs(n)*1.7+9)%1-.5)>.42,o=Math.abs(n)<.06||f<0,l=(Q(s*1.6+t*40,(u+e)*1.6)-.5)*.3,m=n<0?.62:.34,h=Math.abs(n)>.9?.2:0,g=o?.86:m+l+h-(r?.14:0)+i*.12,[_,v]=[s-Math.sin(d)*n*p,u+Math.cos(d)*n*p];a.set(_,v,c(`leaf`),g);let y=o?0:1-(Math.abs(n)-.06)/.24;a.occlude(_,v,Math.max(y*.85,1.15-i/.5))}}return a}),D=E.slice(0,3).map(e=>{let t=new g4({x:e.x,y:e.y,w:e.w,h:e.h,z:1});return t.copy(e,.42),t}),O=[],k=[],j=([e,t],i,a,o,s,c,l)=>{i>1&&i<=1.8&&k.push({x:n*e,y:r*t,z:i});for(let u=0;u<a;u++){let d=O.length,f=a>1?u/(a-1)-.5:0;O.push({x:n*e+($(d,1)-.5)*12,y:r*t,z:i,angle:s+f*c+($(d,2)-.5)*.2,size:o*(.74+$(d,3)*.42),shape:d,flip:f<0||f===0&&d%2?-1:1,part:l*(.7+$(d,4)*.6),sway:new h(0,1.1+$(d,5)*.9,.22),seed:d*1.7})}};i?(j([.32,.81],1.9,6,.74,tb,2.4,-.5),j([.565,.82],1.9,5,.6,tb+.2,2.2,.5),j([.73,.83],1.7,5,.62,tb,2.4,.3),j([.93,.83],1.7,6,.72,tb-.1,2.3,.3),j([-.03,-.06],.9,4,.6,.5,1.1,-.3),j([.07,1.04],.9,4,1.15,tb+.5,1.5,-.4),j([1.02,1],.9,4,1.05,tb-.7,1.1,.3)):(j([.7,.785],1.9,4,.42,tb-.1,2,-.5),j([1,.79],1.7,6,.9,tb-.5,1.7,.4),j([-.04,-.01],.9,4,.58,.5,1.2,-.3),j([1.04,.97],.9,4,1,tb-.6,1.2,.4),j([0,1],.9,3,.9,tb+.6,1.2,-.4));let M=new g4({x:-16,y:-16,w:32,h:32,z:1});for(let e=-16;e<16;e++)for(let t=-16;t<16;t++){let n=Math.hypot(t,e*1.1)/15,r=Math.abs(Math.cos(Math.atan2(e,t)*2.5));if(n>.48+r*.52)continue;let i=n<.2;M.set(t,e,c(i?`acid`:`flower`),i?.6:.34+r*.24+n*.42),i||M.occlude(t,e,1-(n-.2)/.3)}let N=i?[.215,.255,.3,.345,.55,.59,.635,.69,.75,.81,.87,.92,.97]:[.71,.75,.79,.86,.9,.94,.98],P=N.map((e,t)=>({x:e*n,y:C-(4+$(t,7)*(i?62:80))*l,z:1.8,r:(5+$(t,8)*6)*l,at:t*5%N.length*(.62/N.length)-.1,sway:new h(0,1.4,.25),lit:0})),F=Array.from({length:30},(e,t)=>({x:n*(.25+$(t,1)*.75),y:r*(.5+$(t,2)*.35),vx:0,vy:0,phase:$(t,3)*100})),I=a.x+a.w,L=a.y+a.h,z=new g4({x:a.x-18,y:Math.max(0,a.y-22),w:Math.min(n-a.x+18,a.w+36),h:a.h+46,z:1/0});yield,p6(z,a,(e,t,n)=>n>6?null:n<3?[c(`acid`),n===1?.5:.86]:[c(`wood`),.46+(s(e+t,6)<3?.14:0)]);let B=Math.round((a.w+a.h)*2);yield;for(let e=0;e<B;e+=5){e%200==0&&(yield);let t=a.x,n=a.y-6;e<a.w?t+=e:e<a.w+a.h?[t,n]=[I+6,a.y+e-a.w]:e<a.w*2+a.h?[t,n]=[I-(e-a.w-a.h),L+6]:[t,n]=[a.x-6,L-(e-a.w*2-a.h)];let r=Q(e*1.1,31);if(r<.46)continue;let i=(2.5+(r-.46)*22)*(.7+$(e,2)*.5),o=[{x:t,y:n,r:Math.min(8,i)}];a3(z,c($(e,9)>.86?`flower`:`leaf`),o,p,[.04,.86],1)}d3(z,c(`leaf`),c(`leaf`),a.x+4,L+18,8,p,3);let V=ug.feid,H=Math.round((i?104:112)*l),U=Math.round(f(.872,.818)),W=[{home:d(.43,.865),from:d(.43,.865),cloth:`#f4ffec`,trousers:`#128a48`,enter:0,k:1},{home:d(.36,.765),from:n+40,cloth:t6,trousers:`#eaffd8`,enter:.3,k:.95},{home:d(.5,.965),from:n+40,cloth:n6,trousers:`#0c5c34`,enter:.42,k:.98}].map((e,t)=>({...e,body:new R({...pg(V,t+1),outfit:t===1?`hair`:`cap`,cloth:e.cloth,trousers:e.trousers,x:e.from,foot:U+[0,5,3][t]*l,height:Math.round(H*e.k),seed:t*2})}));yield;let G=m3(Math.round(26*l),`#e0ff70`,.8),K=new h6(34,n,r,[`#f4ffc0`,t6,`#7cffa0`],-6,5),q=[v,b,S,w,...E,...D,M,z];yield;let J=new f6(g.r,`#d4ff88`),ee=new u6(e,a,o,q,t),Y=new c6(n,r),te=null;function ne(e,t,i,a){let o=t.camera.place(i.x,i.y,i.z),s=i.z<1?D[i.shape%D.length]:E[i.shape%E.length],c=i.size*o.scale*(.72+.28*eb(ee.age,i.seed%5*.1,2.4)),l=i.angle+i.part*a+i.sway.value,u=o.x+Math.cos(l)*s.w*c*.6,d=o.y+Math.sin(l)*s.w*c*.6,f=t.flow.at(T(u,0,n-1),T(d,0,r-1)),p=(f.y*Math.cos(l)-f.x*Math.sin(l))/240;i.sway.to(T(p,-.7,.7)+Math.sin(t.t*.43+i.seed)*.05,t.dt),e.save(),e.translate(Math.round(o.x),Math.round(o.y)),e.rotate(l),e.scale(c,c*i.flip),e.drawImage(s.canvas,s.x,s.y),e.restore()}function X(e,t,i,a){let o=t.camera.place(i.x,i.y,i.z),s=t.flow.at(T(o.x,0,n-1),T(o.y,0,r-1));i.sway.to(T(s.x/30,-7,7)+Math.sin(t.t*.6+i.x)*1.2,t.dt);let c=t.mouse.here?T(1-Math.hypot(o.x-t.mouse.x,o.y-t.mouse.y)/60):0,u=Math.max(o4(i.at,i.at+.07,a),c,_6(t));i.lit+=(u-i.lit)*Math.min(1,t.dt*2.5);let d=i.r*o.scale*(.5+i.lit*.6),f=o.x+i.sway.value;e.save(),e.globalCompositeOperation=`screen`;let p=.85+Math.sin(t.t*.9+i.x)*.15;h3(e,G,f,o.y,i.lit*p*.85,d/(11*l)*1.3),e.restore(),e.save(),e.translate(Math.round(f),Math.round(o.y)),e.rotate(i.x+i.sway.value*.05),e.scale(d/15,d/15),e.drawImage(M.canvas,M.x,M.y),e.restore()}return{prime:e=>ee.prime(e),poke(e,t){if(te){for(let n of O){let r=te.camera.place(n.x,n.y,n.z);Math.hypot(r.x-e,r.y-t)<150*l*n.size&&n.sway.kick(e<r.x?3:-3)}for(let n of P)Math.hypot(n.x-e,n.y-t)<60&&(n.lit=1.6);for(let n of F){let r=Math.hypot(n.x-e,n.y-t)+6;r>90||(n.vx+=(n.x-e)/r*190,n.vy+=(n.y-t)/r*190)}}},draw(e,t){te=t;let a=ee.tick(t);e.imageSmoothingEnabled=!1;let o=o4(.16,.5,a)*(1-.85*o4(.965,1,a));v.draw(e,t);let s=t.camera.place(g.x,g.y-o4(0,1,a)*14*l,14);J.draw(e,s.x,s.y);let c=o4(-.04,.55,a)*(1-o4(.975,1,a)),d=t.camera.place(b.x,0,7);e.save(),e.globalAlpha=.8+.2*c,e.translate(Math.round(d.x),Math.round(u(-2,14,c)*l+d.y)),e.scale(-d.scale*1.12,-d.scale*1.5),e.drawImage(b.canvas,-b.w,-b.h),e.restore(),ee.sweep(e,t),t.title(e),b.draw(e,t),S.draw(e,t);let f=t.camera.place(b.x,m,3.4);for(let n=0;n<54*l;n+=2){let r=m-b.y-n*1.4-2;if(r<0)break;e.globalAlpha=.5*(1-n/(54*l));let i=Math.sin(n*.5-t.t*1.7)*(.5+n*.05);e.drawImage(b.canvas,0,Math.round(r),b.w,2,Math.round(f.x+i),Math.round(f.y+n*f.scale),Math.round(b.w*f.scale),Math.ceil(2*f.scale))}e.globalAlpha=1;for(let n of O)n.z>1.8&&ne(e,t,n,o);w.draw(e,t),Y.begin(0,C-40*l,n,r);for(let{x:e,y:n,z:r}of k){let i=t.camera.place(e,n,r);Y.touch(i.x,i.y,74*l*i.scale,22*l*i.scale,.8),Y.touch(i.x,i.y,20*l*i.scale,5*l*i.scale,1)}Y.press(e);for(let n of O)n.z>1&&n.z<=1.8&&ne(e,t,n,o);for(let n of P)X(e,t,n,a);let p=t.camera.place(0,0,1.5);e.save(),e.translate(Math.round(p.x),Math.round(p.y)),e.scale(p.scale,p.scale);let h={...ee.light(t,s,1.2),shadow:.5,wet:0};for(let[n,r]of W.entries()){let i=a<r.enter;if(i&&Math.abs(r.body.x-r.from)<4)continue;let o=a>.55&&a<.93,s=o?n?`sway`:`rock`:`turnaway`,c=o?ee.beat*.5+n:t.t*(.55+n*.07);r.body.update(t,c,e=>A(s,c,e),{goalX:i?r.from:r.home,turn:o?(n-1)*-.3:0,attention:.5}),Y.stand(e,[r.body],(e,n)=>t.camera.place(e,n,1.5)),r.body.draw(e,h)}e.restore(),K.draw(e,t,.4+.6*a),function(e,t){let{mouse:a}=t;F.forEach((o,s)=>{let c=t.flow.at(T(o.x,0,n-1),T(o.y,0,r-1)),l=a.here?a.x:g.x+Math.sin(o.phase)*n*(i?.3:.12),u=a.here?a.y:r*.66+Math.cos(o.phase*3)*r*.1,d=a.here?.35+a.charge*2.5:.12,f=Math.sin(t.t*2.3+o.phase)*60;o.vx+=((l-o.x)*d+f+c.x*2)*t.dt,o.vy+=((u-o.y)*d+Math.cos(t.t*1.9+o.phase*2)*50+c.y*2)*t.dt;let p=Math.exp(-t.dt*1.4);o.vx*=p,o.vy*=p,o.x=T(o.x+o.vx*t.dt,0,n-1),o.y=T(o.y+o.vy*t.dt,0,r-1);let m=Math.round(1+Math.abs(Math.sin(t.t*9+o.phase*5))*3),h=Math.round(o.x),_=Math.round(o.y);e.fillStyle=[t6,`#ffffff`,`#8cff9c`][s%3],e.fillRect(h-m,_-2,m,2),e.fillRect(h+1,_-2,m,2),e.fillRect(h-Math.ceil(m/2),_,Math.ceil(m/2),2),e.fillRect(h+1,_,Math.ceil(m/2),2)})}(e,t);for(let n of O)n.z<1&&ne(e,t,n,o);ee.close(e,z)}}},bpm:98}},mb=7,hb=.35,gb=900,_b=null,e8=e=>w(e.width,e.height,t=>t.drawImage(e,0,0)),t8=(e,t)=>{let{w:n,h:r}=e,i=t in pb?t:`morena`,{build:a,bpm:o}=pb[i],s=null,c=null,l=!1,u=1,d=0,f=0,p=(function*(){s=yield*a(e,o),yield*s.prime(f),l=!0})(),m=(e,t)=>e.drawImage(t,0,0,n,r);function h(e){let t=_b?.picture;t?.width!==n||t.height!==r?_b={picture:e8(e.canvas),id:i}:(_b={picture:t,id:i},t.getContext(`2d`)?.drawImage(e.canvas,0,0))}return{screen:td(e),poke:(e,t)=>l&&s?.poke(e,t),draw(e,t){if(f=t.progress,!c){let t=_b?.id===i?_b.picture:null;c=t!==null&&(t.width!==n||t.height!==r)?t:e8(e.canvas),m(e,c)}else if(l)s?.draw(e,t),u>0?(u-=t.dt/hb,e.globalAlpha=T(u),m(e,c),e.globalAlpha=1,u<=0&&h(e)):++d%gb===0&&h(e);else{let t=performance.now()+mb;for(;performance.now()<t&&!p.next().done;);m(e,c)}}}},n8={...F},r8=(e,t,n,r,i=!1)=>a=>{A(e,r,a,i),A(t,r,n8,i),j(a,n8,n)},i8=ug.duki,{main:a8,accent:o8,ink:s8,shadow:c8}=i8,l8=D(a8,`#ffffff`,.86),u8=[`#ffffff`,o8,a8,D(o8,`#ffffff`,.5)];function d8(e){let{cool:t=0,dim:n=0,lead:r}=e,i=e=>D(e,`#4a48e0`,t),a=+(r===`accent`),o=e=>D(i(e),o8,a*.75),s=e=>({colours:{end:D(a?o8:i(a8),`#ffffff`,.45-a*.15),lamps:D(r===`accent`?o8:a8,`#ffffff`,.4),homes:D(o8,`#ffffff`,.55),sky:D(i(D(c8,a8,.5-e*.2)),o8,a*.65),main:D(i(a8),o8,a*.92),accent:a?a8:o8},sky:{high:D(s8,o(c8),.34-e*.08),middle:D(o(D(c8,s8,.22+e*.1)),s8,n),low:D(D(o(a8),o8,.3+a*.5),s8,n),cloud:D(D(o(a8),o8,.35+a*.5),s8,n),shade:D(o(D(c8,s8,.4)),s8,n),ink:D(s8,c8,.22),sun:D(o8,`#ffffff`,.45),sunUp:-.28,steps:11},air:D(s8,o(a8),.42-e*.06)});return{...s(0),later:s(1),night:i8,view:e.view,paints:[`#cfaaff`,`#a98af2`,`#efb0d8`,`#9a86ee`,`#dcc4ff`,`#c49af0`,`#f6e8ff`,`#7a5ad0`,`#ff7fa4`,`#ff8fb4`,`#c79ae8`,`#c0a8e0`,`#d8c4f0`,`#7a68c0`].map(e=>D(e,`#ff8fb0`,a*.45)),shade:D(s8,c8,.12),ambient:1.05-n*.5,water:D(s8,c8,.3),flags:[`#ffffff`,a8,o8,D(a8,`#ffffff`,.5)],fog:e.fog,lantern:l8,mist:[.1,.16,.24,.32].map(e=>D(`#000000`,o(a8),e))}}var f8=(e,t,n,r,i=7)=>{if(!t.playing||n<=0)return;let a=Math.floor(n*t.dt+_(t.t*83));for(let n=0;n<a;n++){let a=e.bits.add(`paper`,ip+.6+_(t.t*91+n*7)*(ap-ip-1.2),i*(.55+_(t.t*57+n*3)*.45),e.lens.z+2.6+_(t.t*35+n*11)*15,1.4);a.tint=r[Math.floor(_(t.t*71+n*5)*r.length)%r.length],a.size*=.4}},p8={look:d8({lead:`main`,view:{wide:{vx:.475,hz:.625,focal:.8,near:4.15,eye:1,moon:[.466,.064,.054]},tall:{vx:.78,hz:.735,focal:.355,near:4.2,eye:.85,moon:[.7,.486,.03]}},fog:40}),open(e){let{near:t}=e,{wide:n}=e.stage,r=new _g(e,{x:n?0:e.beside(.87,t),z:t,outfit:`coat`,cloth:o8,shirt:`#ffffff`,trousers:l8,skin:`#c98a62`,hair:`#2a1816`,shoes:`#ffffff`,seed:0}),i=[{x:1.75,z:t+1.3,seed:1,look:0},{x:-1.55,z:t+1.7,seed:2,look:1},{x:2.75,z:t+2.1,seed:3,look:2},{x:3.15,z:t+.7,seed:5,look:4},{x:-2.9,z:t+3.6,seed:4,look:5},{x:.7,z:t+3.4,seed:7,look:3}],a=(n?i:i.map((t,n)=>{let r=8+n%3*.7;return{...t,x:e.beside([.95,.5,.6,.99,.7,.78][n],r),z:r}})).map(({look:t,...n},r)=>new _g(e,{...pg(i8,t),...n,tall:1.66+_(r*3)*.16})),o=[{look:7,seed:0,tall:1.8},{look:4,seed:1,tall:1.68}].map(({look:t,...n})=>new _g(e,{...pg(i8,t),...n,x:-2.6,z:14.6})),s=[`rock`,`sway`,`wave`,`hit`,`tilt`,`spin`,`drop`,`freeze`],l=60;return n=>{let{f:i,p:u,beat:d,loud:f,walk:p}=n,m=Math.max(fh(u,.13,.2)*(1-fh(u,.27,.32))*.62,fh(u,.42,.5)*(1-fh(u,.6,.65))*.8,fh(u,.76,.86)),h=fh(u,.915,.94),g=62-m*(62-t-5.4);l+=(g-l)*(n.since<.1?1:Math.min(1,i.dt*.9));let _=T(m*1.5)*.5*(1-h*.6);e.dusk=fh(u,.25,.97),e.bulbs=h,e.powers={end:.5,lamps:.4+h*.4,homes:1.7+h*.3,sky:.5,main:.95+h*.15,accent:1.15+h*.25},e.wind={x:.7+f*.9,z:-.7-m*.8-f*.5},l<52&&e.things.push({z:l,draw:t=>{let n=pp(e.lens,1.2,0,l);l-e.lens.z>.9&&L(t,n.x,n.y,n.scale*.6,n.scale*.07,s8,1),function(e,t,n,r){let i=n.z-t.z;if(i<.9)return;let a=pp(t,n.x,n.y,n.z),{sprite:o,unit:s}=function(e,t){let n=e+t,[r,i]=[e,t].map(e=>c(e).map(e=>e/255)),a=rg.get(n);return a??=mh(148,106,(e,t)=>{let n=(e+.5-74)/72,a=(106-t-.5)/72,o=Math.abs(n),s=-1,c=r;if(o>.66&&o<.9&&a<.36&&(s=.6,c=ig.tyre),a>.2&&a<.94-o*o*.1&&o<.97-Math.max(0,a-.62)*.35&&(s=.62+(a>.66?.5*(a-.66)*(1.3-o):0),c=a>.66?i:r,a>.84-o*o*.1&&(s+=.2*(1-o*.6)),a>.66&&Math.abs(o-.5-(a-.66)*-.3)<.012&&(s+=.16)),a>.43&&a<.65&&o<.31&&(s=Math.floor(a*90)%2?.8*(1.1-o):.22,(o>.29||a>.635||a<.445||o<.012)&&(s=.95),c=ig.chrome),a>.27&&a<.41&&o<.99){let e=(a-.27)/.14;s=.3+.75*Math.exp(-(((e-.72)/.1)**2))+.12*Math.exp(-(((e-.25)/.12)**2)),s*=.72+.28*Math.sin(n*5+1.4)**2,c=ig.chrome}for(let e of[.42,.68]){let t=Math.hypot(o-e,a-.54);t<.115&&(s=t>.095?.95:.7+.3*T(1-t*9),c=ig.chrome)}let l=1.42-o*o*.12;if(a>=.9&&a<l){let e=.82-(a-.9)*.5;if(o<e){let t=o<e-.05&&a<l-.07&&a>.93;s=t?.55+.45*T(1-Math.abs(n*.8+a-1.35)*6):.66+.25*T((a-l+.05)*20),c=t?ig.glass:r}}return o>.86&&o<1&&a>.93&&a<1.05&&(s=.7),s<0?0:lh(s*c[0],s*c[1],s*c[2],e,t)}),rg.set(n,a),{sprite:a,unit:72}}(n.roof,n.hood),l=a.scale/s,u=o.width*l,d=o.height*l;e.save(),e.imageSmoothingEnabled=!1,e.translate(Math.round(a.x),Math.round(a.y)),e.rotate(n.tilt),e.globalAlpha=T(1.25-i/45),e.drawImage(o,-u/2,-d,u,d),e.restore();for(let t of[-.68,-.42,.42,.68]){let r=a.x+(Math.cos(n.tilt)*t+Math.sin(n.tilt)*.54)*a.scale,i=a.y+(Math.sin(n.tilt)*t-Math.cos(n.tilt)*.54)*a.scale;if(n.beam<.02)continue;let o=.09*a.scale*Math.min(1,n.beam*1.4);e.fillStyle=n.beam>.35?`#ffffff`:n.color;for(let t=-Math.ceil(o);t<=o;t++){let n=Math.sqrt(Math.max(0,o*o-t*t));e.fillRect(Math.round(r-n),Math.round(i+t),Math.max(1,Math.round(n*2)),1)}if(hh(e,r,i,26+a.scale*1.1,n.color,n.beam*.8),Math.abs(t)<.5||n.beam<.3)continue;e.globalCompositeOperation=`lighter`;let s=(30+a.scale*2.2)*n.beam,[l,u,d]=c(n.color);for(let t=0;t<s;t+=2)e.fillStyle=`rgba(${l},${u},${d},${((1-t/s)**2*.42).toFixed(2)})`,e.fillRect(Math.round(r+t),Math.round(i),2,1),e.fillRect(Math.round(r-t-2),Math.round(i),2,1);e.globalCompositeOperation=`source-over`}}(t,e.lens,{x:1.2,y:0,z:l,tilt:0,beam:_,color:`#ffffff`,roof:a8,hood:D(a8,o8,.35)})}}),f8(e,i,3+f*5+h*95*(1-fh(u,.975,1)),u8);let v=fh(u,.835,.875)*(1-fh(u,.945,.965)),y=fh(u,.895,.926)*(1-fh(u,.945,.96));r.step(n,v>.02?e=>{A(`idle`,d,e),e.rightX+=(.2-e.rightX)*y,e.rightY+=(.12-e.rightY)*y,e.rightZ+=(.26-e.rightZ)*y,e.yaw=v*2.75}:I(s,d,u));let b=.55*(1-fh(u,.1,.78));a.forEach((e,t)=>{let r={...n,beat:d-(t+1)*b};e.step(r,h>.1?r8(`sway`,`wave`,h,d+t*.5):I(s,r.beat,u),{attention:.7})});let x=d*(.35+p*.4);o.forEach((e,t)=>{let r=x+t*Math.PI;e.x=-2.6+Math.sin(r)*.24,e.z=14.6+Math.cos(r)*.24,e.step(n,e=>{A(`sway`,d*.5,e,t===1),e.yaw=r,e.rightX=t?.1:-.02,e.rightY=-.02,e.rightZ=.24},{attention:0})});for(let t of[...o,...a,r])u_(e,t,t===r)}}},m8={look:d8({lead:`main`,cool:.75,view:{wide:{vx:.49,hz:.72,focal:.8,near:3.4,eye:.6,moon:[.494,.475,.062]},tall:{vx:.52,hz:.762,focal:.355,near:5,eye:.6,moon:[.53,.486,.032]}},fog:32}),open(e){let{near:t}=e,{wide:n}=e.stage,r=e.beside(n?.4:.8,t);e.aside=r*(n?.28:.5),e.depth=t*.3;let a=0,s=0,c=0,l=0,u=new _g(e,{x:r,z:400+t,outfit:`coat`,loose:!0,cloth:o8,shirt:`#ffffff`,trousers:D(s8,c8,.5),skin:`#dca078`,hair:`#2c1626`,shoes:`#ffffff`,seed:0,tall:1.72}),d=[D(a8,`#ffffff`,.35),a8,o8];return r=>{let{f,p,beat:m,loud:h,walk:g}=r,v=fh(p,.945,.958),y=f.playing?T(m-c,0,.1)*(1-v):0;c=m,a+=y*2,e.track=400-a*.2*u.tall,u.z=e.track+t,e.dusk=fh(p,.1,.95);let b=1-fh(p,.86,.95)*.85,x=fh(p,.08,.5);n||e.things.push({z:e.lens.z+58,draw:t=>{for(let n=0;n<e.lens.h*.23;n++){let r=Math.abs(n/e.lens.h-.13)/.1;t.globalAlpha=.62*i(T(1.6-r*1.5)),o(t,0,n,e.lens.w,1,D(c8,s8,.45))}t.globalAlpha=1}}),e.street.gloss=1.7,e.rain=b,e.street.level=.05,e.bulbs=fh(p,.4,.7),e.powers={end:.42,lamps:.3,homes:1.4,sky:.52,main:.8,accent:.7+x*.3},e.wind={x:-.7+Math.sin(f.t*.5)*.7,z:.5};let{lens:S}=e;for(let t=Math.floor(S.z/6.5);t*6.5<S.z+46;t++){let n=_(t*3.7),r=t*6.5+n*2;if(r<S.z+1.3)continue;let i=T(.16+x*T((r-u.z+1.5)/6)*1.1),a={x:t%2?ip+1.05:ap-1.05,z:r,tall:5.4+n*1.6,grow:i},o=pp(S,a.x,4,r),s=T(f.flow.at(o.x,o.y).x/200,-1.2,1.2);e.things.push({z:r,draw:e=>{let n=pp(S,a.x,0,r);r-S.z<26&&L(e,n.x,n.y,n.scale*.2,n.scale*.05,s8,1),cg(e,S,a,{flower:`#a45cff`,leaf:`#ff8fc0`,trunk:D(s8,c8,.4)},Math.sin(f.t*.8+t*1.9)*(.35+h*.4)+s)}})}f8(e,f,x*(9+h*16)+v*26,d),l+=(v-l)*Math.min(1,f.dt*1.6),u.step(r,e=>{A(`walk`,a,e);let t=a*Math.PI/2;e.hipX=-.02*Math.sin(t),e.leanX=.03*Math.sin(t),e.twist=-.16*Math.cos(t),e.yaw=.12+Math.sin(a*.25)*.05,l>.01&&(A(`turnaway`,12.5+Math.sin(f.t*.3)*.4,n8),j(e,n8,i(l)))},{attention:0});let C=Math.floor(a/2);if(C!==s){s=C;let t=C%2?.07:-.07,n=pp(S,u.x+t,e.street.level,u.z-.2*u.tall);e.street.touch(n.x,n.y,2.4,7)}if(u_(e,u),g>.1)for(let t=0;t<16;t++){let n=f.t*(.5+_(t*3)*.5)+t*2.4,r=.45+_(t*7)*.4,a=u.z+Math.cos(n)*r;e.things.push({z:a,draw:e=>{let s=pp(S,u.x+Math.sin(n)*r,.5+_(t*11)*1.3+Math.sin(f.t*1.3+t)*.1,a),c=f.flow.at(s.x,s.y),l=s.x+T(c.x*.12,-30,30),d=s.y+T(c.y*.12,-30,30),p=t%3?l8:o8;o(e,l,d,2,2,`#ffffff`),hh(e,l,d,14,p,i(T(g*1.4-.1))*1.3)}})}}}},h8={look:d8({lead:`accent`,dim:.45,view:{wide:{vx:.47,hz:.655,focal:.8,near:3.5,eye:1.15,moon:[.462,.062,.038]},tall:{vx:.8,hz:.735,focal:.355,near:5,eye:.95,moon:[.7,.484,.026]}},fog:36}),open(e){let{near:t}=e,{wide:n}=e.stage,r=e.beside(n?.43:.85,t);e.aside=n?.1:r,e.depth=t*.22;let a=new _g(e,{x:r,z:t,outfit:`hood`,cloth:`#ffffff`,trousers:c8,skin:`#b97a52`,shoes:o8,short:!0,seed:0}),s=r-(n?1.7:.6),l=new _g(e,{x:s,z:t+1.5,outfit:`cap`,cloth:a8,trousers:l8,skin:`#7d4a32`,shoes:`#ffffff`,short:!0,seed:0,tall:1.8}),u=Array.from({length:5},(t,i)=>{let a=i%2?1:-1;return new _g(e,{...pg(i8,i*3+1),x:r+a*(.5+_(i*5)*(n?3.4:2)),z:12+_(i*9)*3,seed:i,tall:1.6+_(i*7)*.24})}),d=new _g(e,{...pg(i8,1),x:1.7,z:t+9.2,seed:6,tall:1.7}),f={x:.3,z:.1,vx:.9,vz:.4},p=t+1.55,m=[o8,`#ffffff`,a8].flatMap((e,t)=>{let n=.5+t*.38,i=c(e);return[{y:n,cord:i,from:[r-2.5,p],to:[r+2.5,p],cloth:null},{y:n,cord:i,from:[r-2.5,.4],to:[r-2.5,p],cloth:null},{y:n,cord:i,from:[r+2.5,.4],to:[r+2.5,p],cloth:null}]}),h=0;return c=>{let{f:g,p:y,beat:b,loud:x,walk:S}=c,{lens:C}=e,w=fh(y,.46,.54),E=fh(y,.93,.955);e.dusk=fh(y,.05,.9),e.bulbs=.45+fh(y,.3,.6)*.25+E*.5,e.powers={end:.35,lamps:.25+E*.2,homes:.9,sky:.3,main:.5+E*.25,accent:.3+E*.3},e.wind={x:Math.sin(g.t*.4)*.5,z:-.25};let O=3.56-w*.98,k={x:r+(n?.85:.62)*(1-w),y:4.75,z:t-.42+w*.72},M=pp(C,k.x+f.x,k.y-O,k.z+f.z),N=g.flow.at(M.x,M.y),P=1+E*6;f.vx+=-9.8/O*f.x*g.dt+T(N.x/55,-7,7)*g.dt-f.vx*.11*P*g.dt,f.vz+=-9.8/O*f.z*g.dt-T(N.y/80,-4,4)*g.dt-f.vz*.14*P*g.dt,f.vx+=Math.sign(f.vx)*x*.7*(1-E)*g.dt;let F=k.x+f.x-a.x-.34;w<.2&&F<0&&f.vx<0&&(f.vx*=-.7),f.x=T(f.x+f.vx*g.dt,-1.7,1.7),f.z=T(f.z+f.vz*g.dt,-.9,.9);let I=Math.sqrt(Math.max(.2,O*O-f.x*f.x-f.z*f.z)),R={x:k.x+f.x,y:k.y-I,z:k.z+f.z,color:`#ffb4c8`,power:2.4+g.mouse.charge*.8,reach:3.4};e.lamps.push(R),e.things.push({z:R.z,draw:e=>{let t=pp(C,k.x,k.y+4,k.z),n=pp(C,R.x,R.y,R.z),r=pp(C,k.x+f.x*.5,k.y-I*.45,k.z+f.z*.5);ag(e,[t,pp(C,k.x,k.y,k.z),r,n],1,()=>D(s8,c8,.4));let i=Math.max(1.5,n.scale*.035);o(e,n.x-i*.7,n.y-i*2.6,i*1.4,i*1.6,D(s8,c8,.4));for(let t=-i;t<=i;t++){let r=Math.sqrt(i*i-t*t);o(e,n.x-r,n.y+t,r*2,1,`#ffffff`)}hh(e,n.x,n.y,9+n.scale*.14,D(o8,`#ffffff`,.2),R.power*.5)}}),e.things.push({z:C.z+58,draw:e=>{let t=pp(C,R.x,R.y,R.z);hh(e,t.x,t.y,24+t.scale*.5,D(o8,`#ffffff`,.2),R.power*.8)}});let z=b*2,B=e=>c.since>.1&&Math.floor((z-e)/8)!==Math.floor((h-e)/8),V=B(3)||B(6.2),H=B(7.6)?l:B(1.6)?a:null;h=z;let U=w>.9&&E<.1;V&&w<.2&&(f.vx+=1.7),H&&U&&(H.figure.flinch(.22),e.shake.kick(2));let W=e=>t=>{A(`box`,z+(e>0?0:2),t,e<0),t.yaw+=e*.45*w,A(`idle`,b*.6,n8),n8.yaw=e*1.25,e>0?Object.assign(n8,{rightX:.04,rightY:-.05,rightZ:.31}):Object.assign(n8,{leftX:-.04,leftY:-.05,leftZ:.31}),j(t,n8,E)},G=.43+E*.06,K=Math.sin(b*.39)*.22*(1-E),q=t+1.5*(1-w);c.since<.1&&(l.z=q,w>.4&&(l.x=r-G,a.x=r+G+.1)),a.step(c,W(w>.35?-1:1),{attention:.8*(1-w),footwork:!0,goal:w>.4?r+G+K+.1:r+(n?0:.1)+Math.sin(b*.2)*.12});let J=W(1);l.step(c,e=>{if(A(`rock`,b,e),w>.02){let t={...e};J(e),j(t,e,w),Object.assign(e,t)}},{attention:.4*(1-w),footwork:w>.98,goal:w>.02?r-G+K:s}),l.z+=(q-l.z)*Math.min(1,g.dt*1.2);let ee=fh(y,.05,.85);u.forEach((n,r)=>{let i=t+2.2+_(r*11)*2.2+(1-ee)*1.4;n.z+=(i-n.z)*(c.since<.1?1:Math.min(1,g.dt*.35));let a=r%3==0?`rock`:`sway`;n.gloom=.55*(1-E*.6),n.step(c,r8(a,`wave`,Math.max(E,x*.4),b+r*.3),{attention:.5}),u_(e,n,!1)}),d.step(c,r8(`crouch`,`idle`,i(T(S*2.4-1.3)),b*.5),{attention:S}),d.gloom=.4,u_(e,d,!1),u_(e,a),u_(e,l,w>.6),f8(e,g,2+E*80*(1-fh(y,.98,1)),u8);for(let t of m){let[n,r]=t.from,[i,a]=t.to;if(a-C.z<.6){t.cloth=null;continue}let s=pp(C,n,t.y,Math.max(r,C.z+.8)),c=pp(C,i,t.y,a),l=Math.hypot(c.x-s.x,c.y-s.y)/14,u=t.cloth;if(!u||Math.abs(u.gap/l-1)>.02){let e=new v(15,1,l*1.002,s,e=>e===0||e===14),[n,r]=u?[u.at(0),u.at(14)]:[],i=u?l/u.gap:1;e.knots.forEach((e,t)=>{let a=t/14,o=s.x+(c.x-s.x)*a,l=s.y+(c.y-s.y)*a,d=u?.at(t);if(d&&n&&r){let t=n.x+(r.x-n.x)*a,s=n.y+(r.y-n.y)*a;e.x=o+(d.x-t)*i,e.y=l+(d.y-s)*i,e.px=e.x-(d.x-d.px)*i,e.py=e.y-(d.y-d.py)*i}else e.x=e.px=o,e.y=e.py=l+Math.sin(a*Math.PI)*c.scale*.04}),t.cloth=e}let d=t.cloth;if(!d)continue;d.pin(0,0,s.x,s.y),d.pin(14,0,c.x,c.y),d.step(g.dt,g.flow,{gravity:c.scale*1.2,drag:.975**(g.dt*60),wind:7});let f=pp(C,R.x,R.y,R.z);e.things.push({z:Math.max(r,C.z+.8),draw:e=>{d.knots.forEach((n,r)=>{let i=d.knots[r+1];if(!i)return;let a=s.scale+(c.scale-s.scale)*(r+.5)/14,l=Math.max(2,Math.round(a*.03)),u=Math.hypot(n.x-f.x,n.y-f.y)/C.h,p=T(1.2-u*1.1,.42,1),m=e=>`rgb(${t.cord.map((t,n)=>Math.min(255,Math.round(t*e**[.7,1.7,1][n]))).join(` `)})`,[h,g]=[m(p*1.1),m(p*.6)],_=Math.round(Math.min(n.x,i.x)),v=Math.round(Math.max(n.x,i.x));for(let t=Math.max(0,_);t<Math.min(C.w,Math.max(v,_+1));t++){let r=T((t-n.x)/(i.x-n.x||1)),a=Math.round(n.y+(i.y-n.y)*r-l/2);o(e,t,a,1,l,g),o(e,t,a,1,Math.ceil(l/2),h)}})}})}for(let t of[r-2.5,r+2.5])e.things.push({z:p,draw:e=>{let n=pp(C,t,0,p),r=Math.max(2,n.scale*.07),i=n.scale*1.42;L(e,n.x,n.y,r*1.3,r*.4,s8,1),o(e,n.x-r/2,n.y-i,r,i,D(s8,o8,.45)),o(e,n.x-r/2,n.y-i,1,i,o8)}})}}},g8=l_(p8),_8={"no-vendo-trap":g8,"she-dont-give-a-fo":l_(m8),"hello-cotto":l_(h8),diles:t4,"soy-peor":t4,"tu-no-metes-cabra":t4,morena:t8,"que-raro":t8,911:t8,"50-mil-piex":t8,mentira:t8,paradixe:t8,"5202-type-beat":nf,golfista:nf,"eclipse-solar":nf,"yo-yo":nf,"super-gotenks":rp,diabla:rp,madara:rp,vispera:rp},ex=(e,t)=>(Object.hasOwn(_8,t)?_8[t]:g8)(e,t),tx={diles:ge,"soy-peor":is,"tu-no-metes-cabra":r,"super-gotenks":ls,diabla:se,madara:pr,vispera:oc,"she-dont-give-a-fo":ct,"hello-cotto":or,"no-vendo-trap":ha,morena:pi,"que-raro":go,911:na,"50-mil-piex":co,mentira:ni,paradixe:ro,"5202-type-beat":tc,"yo-yo":tl,golfista:mn,"eclipse-solar":gt};export{tx as designs,ex as factory};