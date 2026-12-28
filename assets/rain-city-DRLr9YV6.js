import{A,D as N,E,F,I as i,M as a,N as o,O as s,P as c,T as l,_ as u,a as d,b as f,f as p,g as m,i as h,k as g,l as _,m as v,n as y,p as b,r as x,s as S,u as C,w,y as T}from"./index-BZO4QZAP.js";import{n as I,t as D}from"./type-mesh-CwXamOXc.js";import{n as O,t as k}from"./opening-CIAnw1Ei.js";import{t as M}from"./barrio-crew-CpAlzT9U.js";import{n as ee,t as te}from"./barrio-rig-CPZuxNA4.js";function j({wide:e}){return e?[{text:`DAY BIRD`,near:{x:.05,top:.14,base:.44},far:{x:.53,top:.18,base:.415}}]:[{text:`DAY`,near:{x:.09,top:.07,base:.215},far:{x:.78,top:.092,base:.2}},{text:`BIRD`,near:{x:.12,top:.245,base:.365},far:{x:.88,top:.253,base:.35}}]}var e=`
float far_(){ return kin.w; }
void steer(inout vec4 v, float calm){
  float fast = length(v.xy) / unit;
  float to = mix(-.34 + .1 * sin(t * .7 + home.x * .02), atan(v.y, v.x), smoothstep(30., 110., fast) * calm);
  float d = mod(to - v.w + 3.14159, TAU) - 3.14159;
  v.w += d * (1. - exp(-dt * 9.));
}
/* Out of the sun, in one long stream. */
void rise(inout vec4 p, inout vec4 v, vec2 sun){
  float a = seed.x * TAU;
  p.xyz = vec3(sun + vec2(cos(a), sin(a) * .5) * 50. * seed.y * unit, -640. * unit - seed.z * 260. * unit);
  v = vec4(-160. * unit, -140. * unit * (seed.w - .2), 0., 3.); p.w = seed.w * 40.;
}
`,ne=`uniform vec2 sun; uniform float beats;
${e}
void born(inout vec4 p, inout vec4 v){ rise(p, v, sun); }
void live(inout vec4 p, inout vec4 v){
  float when = age - .05 - kin.y * .45 - seed.w * .55;
  float k = smoothstep(0., .9, when);
  float go = smoothstep(0., .4, leave * 1.35 - seed.w * .35);
  /* The flock breathes: one long wave of lift runs through the whole word. */
  float wave = sin(t * 1.25 - home.x / unit * .021);
  vec3 to = home.xyz + vec3(sin(t * .9 + seed.x * TAU) * .8, wave * 2.6 + cos(t * 1.1 + seed.y * TAU) * .7, 0.) * unit * far_();
  /* Every beat flushes other birds out of the word, and a loud drop a sixth of the flock. */
  float loud = smoothstep(.38, .6, music.w);
  float flushed = step(fract(seed.w * 7.3 + beats * .618), .06 + .11 * loud) * smoothstep(.5, 1., beat);
  float a = seed.x * TAU;
  v.xyz += vec3(cos(a), sin(a) - .55, seed.y * .8) * flushed * (6500. + 3000. * loud) * unit * dt;
  /* Before they land they circle once. */
  vec2 arm = p.xy - to.xy;
  v.xy += vec2(-arm.y, arm.x) * 3.4 * (1. - k) * dt;
  spring(p, v, to, mix(7., 78., k) * (1. - go), mix(1.5, 10.5, k) * (1. - go * .8));
  handle(p, v, 1.15, 34. * unit);
  v.xy += airAt(p.xyz) * dt * 2.;
  /* When the song ends they are off over the roofs. */
  v.xyz += go * vec3(520. + 300. * seed.x, -420. - 420. * seed.y, 260. * (seed.z - .3)) * unit * dt * 2.4;
  float fast = length(v.xyz) / unit;
  p.w += dt * (6.5 + 3. * seed.y + min(fast * .07, 15.) + 6. * music.y);
  steer(v, 1.);
}`,re=`uniform vec2 sun, middle, girth;
${e}
void born(inout vec4 p, inout vec4 v){ rise(p, v, sun); }
void live(inout vec4 p, inout vec4 v){
  float a = home.w * TAU + t * (.34 + .12 * seed.x) + sin(t * .3 + seed.y * 9.) * .4;
  float r = 1. + .22 * (seed.z - .5) + .1 * music.x;
  vec3 to = vec3(middle + vec2(cos(a), sin(a) * (.8 + .4 * seed.w)) * girth * r, sin(a + seed.x) * 150. * unit);
  spring(p, v, to, 14. * smoothstep(0., 1.5, age) * (1. - leave), 3.4);
  handle(p, v, .9, 50. * unit);
  v.xy += leave * vec2(700., -760.) * unit * dt * 2.;
  p.w += dt * (8. + 5. * seed.y);
  steer(v, 1.);
}`,ie=`
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  /* Both wings are lit from above. */
  if (n.z < 0.) n = -n;
  float reach = abs(a.y), side = sign(a.y);
  float loose = smoothstep(40., 200., length(v.xyz) / unit);
  /* The hand of the wing follows its arm. */
  float beat_ = sin(p.w - reach * .85);
  float lift = (.12 + beat_ * mix(.42, .85, loose)) * smoothstep(.08, .4, reach);
  a = vec3(a.x + .1 * beat_ * reach, side * reach * cos(lift), a.z + reach * sin(lift));
  n = vec3(n.x, n.y * cos(lift) - side * n.z * sin(lift), n.z * cos(lift) + side * n.y * sin(lift));
  mat3 m = turnZ(v.w) * turnX(.24 + clamp(v.y / unit * .003, -.6, .6)) * turnY(-.12);
  a = m * a * 4.1 * kin.w * unit * (.9 + .2 * seed.z) * (1. - smoothstep(.45, .95, leave));
  n = m * n;
  /* Scarlet in the shade of the houses, gold where the flock meets the sun. */
  vec3 plume = mix(vec3(1., .07, .1), vec3(1., .26, .05), smoothstep(0., 1., kin.y + (seed.x - .5) * .3));
  plume *= .8 + .35 * seed.y;
  tint = mix(plume, vec3(.05, .03, .16), smoothstep(1.55, 1.62, reach));
  glow = reach;
}`,ae=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float d = dot(n, key.xyz);
  bool bill = on.x > .95;
  vec3 c = bill ? vec3(.12, .06, .16) : tint;
  /* Thin wings let the sun through, the body does not. */
  float through = max(-d, 0.) * smoothstep(.2, .6, glow) * .9;
  vec3 light = keyColor.rgb * (max(d, 0.) * 1.05 + through) + haze(at, 5.) * .32 + vec3(.1, .12, .24);
  /* The quills. */
  c *= .86 + .14 * step(.3, fract(on.x * 3.2 + abs(on.y)));
  vec3 rim = keyColor.rgb * pow(max(1. - abs(n.z), 0.), 3.) * .35;
  return (c * light * 1.35 + rim * c) / max(1., exposure() * .85);
}`,t={grain:2,key:{from:[.72,-.5,.42],color:[1.15,1,.8]},swarms(e){let t=e.wide?e.h/405:e.w/420,n=F(41),r=j(e).flatMap(n=>function(e,t,n){let r=S([{text:e.text,alphabet:`caps`,x:0,y:1,width:1,track:34,space:40}],{...t,w:1e3,h:1e3},9),i=Math.min(...r.flatMap(({points:e})=>e.map(({y:e})=>e))),{near:a,far:o}=e,s=(a.base-a.top)/(o.base-o.top),c=e=>{let r=(e/t.w-a.x)/(o.x-a.x);return(a.base-a.top+(o.base-o.top-a.base+a.top)*r)*t.h/(134*n)};return r.map(e=>{let n=e.points.map(({x:e,y:n})=>{let r=e/1e3,c=(n-i)/(1e3-i),l=r*s/(1+r*(s-1)),u=a.top+(o.top-a.top)*l,d=a.base+(o.base-a.base)*l;return{x:(a.x+(o.x-a.x)*l)*t.w,y:(u+(d-u)*c)*t.h,angle:0}});return{stroke:{...d(n,e.word,e.letter),order:e.order},size:c}})}(n,e,t)).flatMap(({stroke:e,size:r})=>{let i=r(e.points[e.points.length>>1].x);return[-1,1].flatMap(a=>h([e],Math.round(e.length/(5.4*i*t)),(e,i,o)=>{let s=r(e.x),c=(a*3+(n()-.5)*.7)*s*t;e.x+=i.x*c,e.y+=i.y*c,e.x+=a*1.5*s*t*Math.cos(e.angle),e.y+=a*1.5*s*t*Math.sin(e.angle),e.z=(o%3-1)*4*t,e.kind=s}))}),i=Array.from({length:e.wide?60:44},(e,t,r=60)=>({x:0,y:0,s:t/r+n()*.03,kind:.55+n()*.35})),a=function(){let e=e=>[[[.42,.1*e,0],[.56,.8*e,0],[-.24,.86*e,0],[-.42,.12*e,0]],[[.56,.8*e,0],[.3,1.42*e,0],[-.32,1.36*e,0],[-.24,.86*e,0]],[[.3,1.42*e,0],[-.12,1.92*e,0],[-.48,1.74*e,0],[-.32,1.36*e,0]],[[.9,0,.16],[.3,.19*e,.04],[-.6,.13*e,.03],[-.6,0,.12]],[[-.5,0,.05],[-1.1,.3*e,.02],[-1.16,0,.05]],[[.86,.05*e,.1],[1.62,0,-.04],[.86,0,.14]]];return I([...e(1),...e(-1)])}();return[{as:`solid`,seats:i,live:re,mesh:a,form:ie,finish:ae},{as:`solid`,seats:r,live:ne,mesh:a,form:ie,finish:ae}]},tune({f:e,stage:{w:t,h:n,wide:r}}){return{beats:e.beats%1e3,sun:r?[.66*t,.42*n]:[.62*t,.24*n],middle:r?[.29*t,.28*n]:[.48*t,.21*n],girth:r?[.33*t,.215*n]:[.5*t,.15*n]}},spill:`vec4 spill(vec2 at){
    /* The flock crosses the light: its shadow falls on the houses, down and to the left. */
    vec2 off = vec2(13., -17.) * unit;
    float shade = printed(at + off, 1.6).a * .34 + printed(at + off * .4, 3.6).a * .2;
    vec3 warm = printed(at, 4.).rgb * .1;
    return vec4(vec3(.02, .06, .2) * shade + warm, shade);
  }`},P=30,oe=24;function se({wide:e}){let t={alphabet:`caps`,track:P,space:oe};return e?[{...t,text:`MELL S`,x:.085,y:.262,width:.4,tall:.86,depth:-26},{...t,text:`PARADE`,x:.045,y:.452,width:.455,tall:.88,depth:0}]:[{...t,text:`MELL S`,x:.1,y:.18,width:.78,tall:1.1,depth:-26},{...t,text:`PARADE`,x:.08,y:.345,width:.82,tall:1.12,depth:0}]}var ce=({h:e,wide:t})=>t?.6*e:.4*e,le=`uniform float street;
float step_(){ return t * 2.7 + kin.y * 7.; }
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xyz, .3 * sin(kin.y * 30.)); v = vec4(0.); }
void live(inout vec4 p, inout vec4 v){
  float k = smoothstep(0., .95, age - .4 - kin.y * .6);
  /* Up over the heads of the crowd, with a last little overshoot. */
  float up = 1. - k - .06 * sin(k * 3.14159);
  vec3 c = project(vec3(home.w, kin.z, home.z));
  vec2 d = (c.xy - mouse.xy) / unit;
  float near = exp(-dot(d, d) / 2600.) * touch.x;
  float push = clamp(mouse.z / (240. * unit), -4., 4.) * near + touch.y * near * sign(d.x + .01) * 1.6;
  vec2 e = (c.xy - epicentre) / unit;
  float hit = kick * exp(-dot(e, e) / 9000.) * sign(e.x + .01);
  float to = sin(step_()) * (.03 + .035 * music.x) + gust(c.xy).x * .12;
  v.w += ((to - p.w) * 46. + push * 5.) * dt + hit * .9;
  v.w *= exp(-3.8 * dt);
  p.w = clamp(p.w + v.w * dt, -.4, .4);
  /* Every step lifts it a little. */
  /* Let go of at the end, they float off over the roofs. */
  float off_ = smoothstep(0., 1., leave * 1.3 - kin.y * .3);
  float bob = abs(cos(step_())) * (1.6 + 2.6 * music.x) + beat * 1.2;
  p.xyz = home.xyz + vec3(0., up * 230. - bob - off_ * off_ * 130., -off_ * 200.) * unit;
  v.xyz = vec3(0.);
}`,B=`uniform float street;
float lit(){
  float on_ = smoothstep(0., .35, age - 1. - kin.y * .65) * (1. - smoothstep(0., .3, leave * 1.4 - kin.y * .3));
  /* A flame, not a lamp. */
  float flame = .9 + .06 * sin(t * 11. + kin.y * 50.) + .05 * sin(t * 17.3 + kin.y * 91.);
  return on_ * flame * (.78 + .34 * music.x + .22 * beat);
}
/* Leans a part of the letter with its pole, and turns it a little so that it shows its side. */
vec3 carry(vec3 a, inout vec3 n){
  a *= smoothstep(0., .25, age - .4 - kin.y * .6) * (1. - smoothstep(.3, .85, leave * 1.2 - kin.y * .2));
  vec3 pole = vec3(home.w, street, home.z);
  vec3 q = p.xyz + a - pole;
  mat3 m = turnZ(p.w * .55) * turnY(.3 * sin(t * .8 + kin.y * 6.) + p.w * 1.5);
  n = m * n;
  return m * q + pole - p.xyz;
}
/* Ivory paper dipped in dye: every letter is vermilion at its foot, deeper on every other one. */
vec3 paper(vec3 a){
  float foot = smoothstep(-40., 24., (home.y + a.y - kin.z) / unit);
  vec3 dye = mod(kin.w, 2.) < .5 ? vec3(1., .16, .03) : vec3(1., .07, .2);
  return mix(vec3(1., .8, .46), dye, foot * .92);
}
/* A broad pen: upright strokes are full, level ones slim. */
float nib(){ return mix(4.1, 9.2, pow(abs(sin(kin.x - .12)), 1.4)); }
`,ue=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float lit_ = max(dot(n, key.xyz), 0.), face = max(n.z, 0.);
  /* One hair of bamboo under the paper in each section. */
  float rib = 1. - smoothstep(.05, .16, abs(on.x));
  float fibre = .8 + .34 * cloud(at / unit * vec2(.1, .22) + who.y * 3.);
  vec3 c = tint * (keyColor.rgb * lit_ * .5 + haze(at, 5.) * .22 + vec3(.1, .04, .12));
  /* The flame behind the paper: nearly white where it faces us, pure dye where it turns away. */
  float core = pow(face, 1.6);
  vec3 fire = mix(tint * tint * vec3(.8, .42, .5), tint * 1.1 + vec3(.2, .15, .06) * core, core);
  shine_ = glow * core * .7;
  c += fire * glow * fibre * (.48 + .42 * core);
  c *= 1. - rib * .3;
  /* Ink along the outline, as on a painted float. */
  c = mix(c, vec3(.2, .015, .07) + tint * lit_ * .12, smoothstep(.36, .12, face) * .85);
  return c / max(1., exposure() * .8);
}`,de=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float lit_ = max(dot(n, key.xyz), 0.);
  return tint * (keyColor.rgb * lit_ * .9 + haze(at, 5.) * .4 + vec3(.16, .09, .16) + vec3(1., .5, .16) * glow) / max(1., exposure() * .85);
}`,n={grain:2,key:{from:[.62,-.5,.45],color:[1.1,.78,.46]},swarms(e){let t=e.wide?e.h/405:e.w/420,n=F(63),r=7.2*t,i=[],a=[],o=0;for(let n of se(e)){let r=S([n],e,3),s=[];for(let e of r)(s[e.letter]??=[]).push(e);let c=(e,r)=>{let s=e.flatMap(({points:e})=>e.map(({x:e})=>e)),c=e.flatMap(({points:e})=>e.map(({y:e})=>e)),l=Math.min(...s),u=Math.max(...s),d=Math.max(...c),f={x:(l+u)/2,y:(Math.min(...c)+d)/2,left:l,right:u,low:d,depth:n.depth*t,order:(n.depth?0:.35)+r*.65,kind:o++};return a.push(f),i.push(...e.map(e=>({stroke:e,letter:f}))),f};if(s.forEach((e,t)=>c(e,t/6)),n.text.includes(` `)){let[e,n]=a.slice(-2),i=Math.min(...r.flatMap(({points:e})=>e.map(({y:e})=>e))),o=(e.right+n.left)/2+2*t;c([d([0,1,2,3,4].map(e=>({x:o-e*t*.7,y:i+e*3*t,angle:0})))],.75)}}let s=(e,t)=>({x:e.x,y:e.y,z:e.depth,s:e.x,own:e.y,order:e.order,kind:e.kind,...t}),c=[],l=[];for(let{stroke:e,letter:n}of i){let r=Math.max(1,Math.round(e.length/(7.6*t)));c.push(...h([e],r).map(({x:e,y:t,angle:r})=>s(n,{x:e,y:t,angle:r})));let i=e.points[0],a=e.points[e.points.length-1];Math.hypot(i.x-a.x,i.y-a.y)>t&&l.push(s(n,{x:i.x,y:i.y,angle:i.angle+Math.PI}),s(n,{x:a.x,y:a.y,angle:a.angle}))}let u=a.map(n=>s(n,{y:n.low,z:n.depth-5*t,angle:ce(e)-n.low})),f=a.flatMap(e=>{let i=Math.max(2,Math.round((e.right-e.left)/(9*t)));return Array.from({length:i},(a,o)=>s(e,{x:e.left+(e.right-e.left)*(o+.5)/i,y:e.low+r*.8,z:e.depth+2*t,angle:(5+n()*5)*t}))}),p={live:le,finish:ue};return[{as:`solid`,seats:c,mesh:function(){let e=[-1,-.55,0,.55,1],t=(e,t)=>{let n=1-.03*e*e,r=t/12*Math.PI*2;return[e,Math.cos(r)*n,Math.sin(r)*n]};return I(e.slice(1).flatMap((n,r)=>Array.from({length:12},(i,a)=>[t(e[r],a+1),t(n,a+1),t(n,a),t(e[r],a)])))}(),...p,form:`${B}
        void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
          mat3 m = turnZ(kin.x);
          a = m * (a * vec3(6.4, nib(), 8.) * unit); n = normalize(m * (n / vec3(1., nib() / 8., 1.)));
          tint = paper(a); a = carry(a, n); glow = lit();
        }`},{as:`solid`,seats:l,mesh:function(){let e=(e,t)=>{let n=t/12*Math.PI*2,r=Math.cos(e)*.97;return[Math.sin(e)*.62,Math.cos(n)*r,Math.sin(n)*r]},t=[0,.5,1,Math.PI/2-.02];return I(t.slice(1).flatMap((n,r)=>Array.from({length:12},(i,a)=>[e(t[r],a+1),e(n,a+1),e(n,a),e(t[r],a)])))}(),...p,form:`${B}
        void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
          mat3 m = turnZ(kin.x);
          a = m * (a * vec3(min(nib(), 6.), nib(), 8.) * unit); n = normalize(m * (n / vec3(1., nib() / 8., 1.)));
          tint = paper(a); a = carry(a, n); glow = lit() * .95;
        }`},{as:`solid`,seats:u,live:le,mesh:D(),finish:de,form:`${B}
        void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
          float joint = step(.86, abs(a.y));
          a = vec3(a.x * 1.15 * unit, (a.y * .5 + .5) * kin.x, a.z * 1.15 * unit);
          a = carry(a, n); tint = vec3(.62, .26, .1); glow = .25 * lit();
        }`},{as:`solid`,seats:f,live:le,mesh:D(),finish:de,form:`${B}
        void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
          float down = a.y * .5 + .5;
          a = vec3(a.x * (1.3 - .5 * down) * unit, down * kin.x, a.z * .5 * unit);
          a.x -= down * down * (v.w * 13. + sin(t * 2.2 + seed.x * TAU) * 1.4) * unit;
          a = carry(a, n);
          tint = mix(vec3(1., .74, .3), seed.y > .5 ? vec3(.95, .08, .32) : vec3(.05, .6, .6), step(.3, down));
          glow = (1. - down) * .8 * lit();
        }`},{as:`light`,seats:c.filter((e,t)=>t%2==0),live:`void born(inout vec4 p, inout vec4 v){ p.w = seed.w; }
          void live(inout vec4 p, inout vec4 v){
            p.w = fract(seed.w + t * (.12 + .1 * seed.x));
            float up = p.w;
            p.xyz = home.xyz + vec3(sin(t * 1.3 + seed.y * TAU) * 7. * up + 16. * up, -58. * up * (.5 + seed.z), 12.) * unit;
            p.xy += gust(p.xy) * 30. * up * unit;
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          float on_ = smoothstep(1.6, 2.4, age) * (1. - smoothstep(0., .3, leave));
          radius = (.5 + .5 * seed.x) * unit; stretch = 0.;
          c = mix(vec3(1., .75, .3), vec3(1., .2, .1), p.w) * sin(p.w * 3.14159) * on_ * (.5 + music.y); }`}]},tune:({stage:e})=>({street:ce(e)}),spill:`vec4 spill(vec2 at){
    /* Lantern light on the walls behind, and a shadow under the paper so that it stands off them. */
    vec4 near = printed(at + vec2(-4., -6.) * unit, 1.6), far = printed(at, 5.);
    float shade = near.a * .42 + far.a * .34;
    return vec4(vec3(.16, .01, .12) * shade + far.rgb * vec3(.34, .2, .16), shade);
  }`},et=.34,tt=[0,et],nt=[.6599999999999999,1],rt=[0,1],L={N:{wide:1.12,plan:e=>{let t=(e-.12)*.9;return[tt,nt,[Math.max(0,Math.min(.7,t)),Math.max(.3,Math.min(1,t+.36))]]}},I:{wide:.38,plan:()=>[rt]},G:{wide:1,plan:e=>e<.1||e>.9?[e<.03||e>.97?[.12,.88]:rt]:e<.26?[tt,nt]:e<.47?[tt]:e<.57?[tt,[.52,1]]:[tt,nt]},H:{wide:1,plan:e=>e>.44&&e<.55?[rt]:[tt,nt]},T:{wide:1,plan:e=>e<.11?[rt]:[[.5-et/2,.67]]},O:{wide:1,plan:e=>e<.1||e>.9?[e<.03||e>.97?[.12,.88]:rt]:[tt,nt]},W:{wide:1.94,plan:e=>{let t=Math.min(1,Math.floor(e*9.5)/8),n=.085+t*.195,r=.5-t*.22,i=e=>[e-.085,e+.085],a=[i(n),i(1-n)];return e<.2?a:[...a,i(r),i(1-r)]}},L:{wide:.86,plan:e=>e>.89?[rt]:[[0,.4]]}};function R({w:e,h:t,wide:n}){return n?[{text:`NIGHT OWL`,x:.068*e,y:.452*t,width:.447*e,tall:.325*t,order:0}]:[{text:`NIGHT`,x:.08*e,y:.222*t,width:.8*e,tall:.134*t,order:0},{text:`OWL`,x:.08*e,y:.37*t,width:.8*e,tall:.122*t,order:.6}]}var z=4.4,it=.46,r=`
float height(){ return kin.z; }
float street(){ return home.y + (home.z + .5) * 4.4 * unit; }
float open_(){ return smoothstep(0., 1., (age - .1 - kin.y * .55 - height() * .3) * 1.6); }
float shut(){ return smoothstep(0., .55, leave * 1.5 - (1. - height()) * .35 - kin.y * .3); }
`,V=`${r}
void born(inout vec4 p, inout vec4 v){
  p = vec4(home.xy, 0., 2.2 + kin.y); p.y += 150. * unit; v = vec4(0.);
}
void live(inout vec4 p, inout vec4 v){
  float k = open_() * (1. - shut());
  vec3 to = vec3(home.xy, 0.);
  /* Built floor by floor out of the street, and taken back into it. */
  to.y += (1. - k) * 150. * unit;
  /* Bass climbs the building as a sway, higher floors give more. */
  float up = height() * height();
  to.x += sin(t * .55 + kin.y * 4.) * 1.1 * up * unit;
  to.z += beat * 9. * unit * exp(-sq(fract(t * .5) * 1.5 - height()) * 20.);
  spring(p, v, to, 170., 15.);
  /* A gust from the hand turns the storeys around their shaft and slides them off it. */
  vec3 seen = project(vec3(home.w, p.yz));
  vec2 d = (seen.xy - mouse.xy) / unit;
  float near = exp(-(d.x * d.x * .5 + d.y * d.y) / 700.) * touch.x;
  float side = clamp(mouse.z / (260. * unit), -5., 5.);
  handle(p, v, .32, 30. * unit);
  v.y *= exp(-6. * dt);
  float to_ = sin(t * .4 + kin.y * 9. - height() * 1.6) * .05 + (1. - k) * 2.2;
  v.w += (to_ - p.w) * 90. * dt + side * near * 26. * dt;
  v.w += touch.y * near * 60. * dt * (.35 + height());
  vec2 e = (seen.xy - epicentre) / unit;
  v.w += kick * 15. * exp(-dot(e, e) / 5200.) * (e.x < 0. ? -1. : 1.);
  v.w *= exp(-9. * dt);
  p.w = clamp(p.w + v.w * dt, -3., 3.);
}`,at=`
mat3 shaft(){ return turnY(p.w); }
vec3 around(vec3 a){ vec3 d = vec3(home.x - home.w, 0., 0.); return shaft() * (a + d) - d; }
`,ot=`${r}${at}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  vec3 big = vec3(kin.w * .5, ${(z/2).toFixed(2)}, 11.) * unit;
  /* What has not come out of the street yet is not there. */
  big *= step(p.y, street());
  a = around(a * big + vec3(0., 0., -8. * unit)) + vec3(0., 0., 8. * unit);
  n = shaft() * n;
  /* The lights come on from the street up, once the floor is in its place. */
  float on_ = smoothstep(0., .22, age - .7 - kin.y * .6 - height() * .55) * (1. - smoothstep(0., .3, leave * 1.6 - height() * .4));
  /* The level of the music climbs the front like a meter, over a word that is always lit. */
  float level = .16 + music.x * .5 + music.w * .55 + .1 * sin(t * 1.7 + kin.y * 21.);
  float meter = smoothstep(.09, 0., height() - level) + 1.6 * exp(-sq((height() - level) * 13.));
  glow = on_ * (.5 + .3 * meter * (.35 + .65 * playing));
  tint = vec3(kin.y, height(), kin.w);
}`,st=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float lit = max(dot(n, key.xyz), 0.), up = tint.y;
  vec3 sky = haze(at, 5.);
  vec3 wall = mix(vec3(.06, .07, .24), vec3(.16, .07, .3), up);
  bool face = on.z > .99;
  vec3 c = wall * (sky * .9 + vec3(.2, .3, .6)) * (face ? .5 : .36) + keyColor.rgb * lit * vec3(.2, .1, .26);
  if (abs(on.y) > .99) return c * (on.y < 0. ? 1.7 : .35) / max(1., exposure() * .8);
  float across = (face ? on.x : on.z) * .5 + .5;
  float many = face ? max(2., floor(tint.z / 2.75 + .5)) : 7.;
  float u = fract(across * many), cell = floor(across * many);
  float id = fract(sin(dot(vec2(cell + who.x * 91., who.y * 57.), vec2(12.99, 78.23))) * 43758.5);
  float pane = step(.17, u) * step(u, .83) * step(-.56, on.y) * step(on.y, .62);
  /* Somebody goes home, somebody comes back. */
  float awake = smoothstep(.0, .1, id - (face ? .05 : .5) - .05 * sin(t * .5 + id * 90.));
  vec3 lamp = mix(vec3(1., .38, .07), vec3(1., .64, .22), fract(id * 7.3));
  lamp = mix(lamp, vec3(1., .26, .3), smoothstep(.45, 1., up) * .5);
  if (!face) lamp = vec3(.1, .5, .7) * .45;
  /* Behind the glass: a ceiling lamp over a darker floor. */
  float room = mix(1.15, .72, (on.y + 1.) * .5);
  c = mix(c, vec3(.02, .04, .14) + sky * .16, pane);
  c += lamp * pane * awake * glow * room * 1.55;
  /* The light spills over the sill, so a lit wall never reads as black bars. */
  c += lamp * (1. - pane) * glow * (face ? .16 : .04) * vec3(1., .42, .3);
  /* Neon runs up both corners of the front. */
  float edge = face ? step(1. - 1.3 / tint.z, abs(on.x)) : 0.;
  shine_ = max(pane * awake * step(.1, glow), edge);
  c = mix(c, vec3(.1, .95, 1.) * (.45 + glow * .75), edge * .8 * min(glow * 2., 1.));
  return c / max(1., exposure() * .8);
}`,ct=`${r}${at}
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  vec3 big = kin.z < .5 ? vec3(kin.w * .5 + .7, .8, 8.6) : kin.z < 1.5 ? vec3(1.9, 2.2, 3.) : vec3(.42, 5. + 5. * seed.x, .42);
  vec3 at_ = vec3(0., -big.y, kin.z < .5 ? 0. : kin.z < 1.5 ? -2. : 3.);
  big *= step(p.y, street());
  a = around((a * big + at_ + vec3(0., 0., -8.)) * unit) + vec3(0., 0., 8. * unit);
  n = shaft() * n; glow = 0.;
  tint = kin.z < .5 ? vec3(.34, .2, .5) : kin.z < 1.5 ? vec3(.4, .16, .26) : vec3(.6, .5, .7);
}`,lt={crease:9,grain:2,key:{from:[.8,-.42,.16],color:[1,.74,.86]},swarms(e){let t=e.wide?e.h/405:e.w/420,{floors:n,roofs:r,lifts:i}=function(e,t){let n=F(77),r=[],i=[],a=[];for(let o of R(e)){let s=[...o.text],c=s.reduce((e,t,n)=>e+(t===` `?.44:L[t].wide+(n?it:0)),0),l=o.width/c,u=o.x;s.forEach((c,d)=>{if(c===` `){u+=.44*l;return}d&&(u+=it*l);let f=L[c],p=f.wide*l,m=o.tall*(.93+.13*n()),h=Math.round(m/(z*t)),g=o.order+d/s.length*(e.wide?1:.4),_=u+p/2;for(let e=0;e<h;e++){let a=(h-e-.5)/h,s=[...f.plan(a)].sort((e,t)=>e[0]-t[0]).reduce((e,[t,n])=>{let r=e.at(-1);return r&&t<=r[1]?r[1]=Math.max(r[1],n):e.push([t,n]),e},[]);for(let[n,i]of s)r.push({x:u+(n+i)/2*p,y:o.y-(e+.5)*z*t,z:e,s:_,order:g,own:e/h,kind:(i-n)*p/t});if(e===h-1)for(let[e,r]of s){let a=t=>u+(e+(r-e)*t)*p,s=o.y-h*z*t;i.push({x:a(.5),y:s,s:_,order:g,kind:(r-e)*p/t,own:0,z:h}),i.push({x:a(.3),y:s,s:_,order:g,kind:3.4,own:1,z:h}),n()>.35&&i.push({x:a(.72),y:s,s:_,order:g,kind:.7,own:2,z:h})}}if(c!==`W`){let[e,n]=f.plan(.7)[0];a.push({x:u+(e+n)/2*p,y:o.y,s:_,order:g,own:(m-14*t)/t})}u+=p})}return{floors:r,roofs:i,lifts:a}}(e,t),a=R(e).flatMap(e=>{let n=e.x+e.width+9*t;return Array.from({length:Math.ceil((n- -30)/(16*t))},(r,i)=>({x:n-(i+.5)*16*t,y:e.y,order:e.order,kind:i}))}),o=R(e).flatMap(e=>Array.from({length:26},(t,n)=>({x:e.x+e.width,y:e.y,s:n*.618%1,order:e.order,kind:n%2})));return[{as:`solid`,seats:n,live:V,mesh:D(),form:ot,finish:st},{as:`solid`,seats:r,live:V.replace(/kin\.z/g,`1.`),mesh:D(),form:ct},{as:`solid`,seats:a,live:`void born(inout vec4 p, inout vec4 v){ p.x -= 420. * unit; }
          void live(inout vec4 p, inout vec4 v){
            float k = smoothstep(0., .8, age - .05) * (1. - smoothstep(.05, .55, leave));
            vec3 to = home.xyz; to.x -= (1. - k) * 420. * unit;
            spring(p, v, to, 120., 16.); handle(p, v, .16, 34. * unit);
          }`,mesh:D(),form:`void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
          a = (a * vec3(8.05, 2.1, 17.) + vec3(0., 2.2, 0.)) * unit * (1. - smoothstep(.3, .62, leave)); tint = vec3(.2, .13, .4); glow = 0.; }`,finish:`vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
          vec3 sky = haze(at, 5.);
          vec3 c = tint * (sky + vec3(.25, .3, .6)) * (on.y < -.99 ? 1.5 : on.y > .99 ? .4 : 1.);
          if (on.z > .99) {
            /* A line of coral light under the kerb, and joints between the slabs. */
            c *= .7 + .3 * step(.04, fract(on.x * .5 + .5));
            shine_ = step(.35, on.y) * step(on.y, .8);
            c = mix(c, vec3(1., .3, .34) * (1. + music.x * .8), step(.35, on.y) * step(on.y, .8));
          }
          return c / max(1., exposure() * .8);
        }`},{as:`light`,seats:i,live:`void born(inout vec4 p, inout vec4 v){}
          void live(inout vec4 p, inout vec4 v){
            float go = abs(fract(t * (.05 + .05 * seed.x) + seed.y) * 2. - 1.);
            p.xyz = home.xyz - vec3(0., (6. + kin.z * smoothstep(.12, .88, go)) * unit, -2. * unit);
            p.w = smoothstep(3., 3.6, age) * (1. - smoothstep(0., .3, leave));
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = 3.4 * unit; stretch = 0.; c = vec3(.35, 1., 1.) * p.w * 1.1; }`},{as:`light`,seats:r.filter(e=>e.own===2),live:`void born(inout vec4 p, inout vec4 v){}
          void live(inout vec4 p, inout vec4 v){
            p.xyz = home.xyz - vec3(0., (11. + 9. * seed.x) * unit, 0.);
            p.w = smoothstep(2.6, 3., age - kin.y) * (1. - smoothstep(0., .3, leave)) * (.35 + .65 * pow(.5 + .5 * sin(t * 1.8 + seed.y * TAU), 3.));
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = 2.6 * unit; stretch = 0.; c = vec3(1., .2, .25) * p.w * 1.6; }`},{as:`light`,seats:o,live:`void born(inout vec4 p, inout vec4 v){}
          void live(inout vec4 p, inout vec4 v){
            float s = fract(home.w + (kin.w > .5 ? t : -t) * (.035 + .02 * seed.x));
            p.xyz = vec3(mix(-12. * unit, home.x, s), home.y - 1.4 * unit, (kin.w > .5 ? 15. : 12.) * unit);
            v.xy = vec2(1., 0.);
            p.w = smoothstep(0., .06, s) * smoothstep(1., .94, s) * smoothstep(1., 1.6, age) * (1. - smoothstep(0., .3, leave));
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = .9 * unit; stretch = 1.4 * unit; c = (kin.w > .5 ? vec3(1., .16, .14) : vec3(1., .92, .7)) * p.w * 1.5; }`}]},spill:`vec4 spill(vec2 at){
    /* The air around the towers takes their light, and the town behind steps back. */
    vec4 near = printed(at, 2.), far = printed(at, 5.);
    return vec4(near.rgb * .1 + far.rgb * vec3(.24, .16, .2), clamp(near.a * .35 + far.a * .8, 0., .66));
  }`};function ut({wide:e}){let t={alphabet:`caps`,track:30};return e?[{...t,text:`ONLY`,x:.07,y:.37,width:.16,tall:.9},{...t,text:`INSTRUMENTAL`,x:.07,y:.462,width:.445,tall:.94}]:[{...t,text:`ONLY`,x:.08,y:.238,width:.42,tall:.95},{...t,text:`INSTRUMENTAL`,x:.08,y:.318,width:.84,tall:1.55}]}var dt=({h:e,wide:t})=>(t?.274:.169)*e,en=({wide:e})=>e?1:.55;function tn(e,t){let n=(n,r)=>{let i=r/e*Math.PI*2;return[Math.cos(i),n/t*2-1,Math.sin(i)]},r=Array.from({length:t},(t,r)=>Array.from({length:e},(e,t)=>[n(r+1,t),n(r+1,t+1),n(r,t+1),n(r,t)])).flat(),i=t=>Array.from({length:e},(e,r)=>n(t,r));return I([...r,i(0),i(t)])}var nn=`uniform float surface, fold_;
float struck(){
  /* Low notes to the left, high ones to the right; each strike picks other chimes. */
  float band = mix(mix(music.x, music.y, smoothstep(.1, .5, kin.y)), music.z * 1.5, smoothstep(.55, .95, kin.y));
  float turn = t * (1.1 + .5 * seed.x) + seed.y * 7.;
  float pick = step(.7, fract(sin(floor(turn) * 12.9 + seed.z * 78.2) * 4375.8));
  return pick * exp(-fract(turn) * 5.) * clamp(band * 1.5, 0., 1.);
}
`,rn=`${nn}
void born(inout vec4 p, inout vec4 v){ p = vec4(home.xy + vec2(0., (home.y < surface ? -170. : 0.) * unit), 0., 0.); }
void live(inout vec4 p, inout vec4 v){
  float k = smoothstep(0., .8, age - .05 - kin.y * .55 - seed.w * .25);
  float go = smoothstep(0., .6, leave * 1.4 - seed.w * .4);
  float up = home.y < surface ? -1. : 0.;
  vec3 to = home.xyz;
  to.y += up * ((1. - k) + go * go) * 170. * unit;
  /* All of them hang in the same slow air. */
  to.x += sin(t * .8 + home.x / unit * .03) * 1.1 * unit;
  spring(p, v, to, 105., 7.);
  handle(p, v, home.y < surface ? .95 : .25, 26. * unit);
  /* The picture in the water does what the chime above it does. */
  vec4 q = p; q.y = surface - (p.y - surface) * fold_;
  if (home.y > surface) handle(q, v, .95, 26. * unit);
  v.x += struck() * sin(t * 60. + seed.x * 9.) * 160. * unit * dt;
  v.y *= exp(-5. * dt);
  p.w = struck();
}`,an=`uniform float surface;
void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
  float wet = kin.w;
  float thick = wet > .5 ? 1.55 : 1.3;
  a *= vec3(thick * unit, kin.x + (wet > .5 ? .2 * unit : 0.), thick * unit);
  /* The picture lives and dies with the water under it. */
  a *= wet > .5 ? smoothstep(.6, 1.3, age) * (1. - smoothstep(.05, .4, leave)) : 1. - smoothstep(.4, .85, leave);
  /* It swings from its string: the free end goes furthest. */
  a.x += v.x * .012 * (a.y / kin.x) * (wet > .5 ? 1. : -1.);
  if (wet > .5) {
    vec2 at = p.xy + a.xy;
    float down = (at.y - surface) / unit;
    vec3 w = ripple(at);
    a.x += sin(down * .17 - t * 1.5 + p.x / unit * .012) * (.5 + down * .022) * unit + clamp(w.y * 26., -14., 14.) * unit;
    a.y += clamp(w.z * 18., -9., 9.) * unit;
  }
  float low = kin.y;
  tint = mix(mix(vec3(1., .2, .3), vec3(1., .42, .2), smoothstep(0., .55, low)), vec3(.72, .2, .9), smoothstep(.6, 1., low));
  glow = p.w;
}`,on=`uniform float surface;
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float open_ = max(1., exposure() * .85);
  float edge = pow(1. - abs(n.z), 2.), spark_ = pow(max(dot(n, normalize(key.xyz + vec3(0., 0., 1.))), 0.), 26.);
  if (who.w > .5) {
    float down = (at.y - project(vec3(0., surface, 0.)).y) / unit;
    /* Flat glints cut the picture, wider the further it is from the glass above. */
    float cut_ = sin(down * .62 - t * 1.3 + sin(at.x / unit * .035 + t * .5) * 1.8);
    if (cut_ > .985 - down * .0004) discard;
    vec3 c = mix(vec3(1., .96, .84), vec3(1., .62, .46), smoothstep(4., 76., down));
    /* Each chime is still there in its picture: a lit middle, coloured flanks. */
    c = mix(c, tint * 1.1, .1 + .62 * edge);
    shine_ = 1.;
    return c * (.8 + .5 * glow + .12 * music.w) / open_;
  }
  /* Rose glass against the light: the town shows through, the rims shine. */
  vec3 behind_ = haze(at + n.xy * 9. * unit, 2.);
  float body_ = smoothstep(-1., .8, on.y);
  vec3 c = behind_ * tint * .55 + tint * (.42 + edge * .8) + keyColor.rgb * spark_ * 1.2;
  /* Thin gold where each chime ends. */
  c = mix(c, vec3(1., .74, .34) * (.7 + spark_), smoothstep(.9, .96, abs(on.y)) * .8);
  c *= mix(.8, 1.12, body_);
  shine_ = glow;
  return (c + tint * glow * 1.7) / open_;
}`,sn={grain:2,key:{from:[.5,-.45,.6],color:[1.1,.86,.84]},swarms(e){let t=e.wide?e.h/405:e.w/420,n=F(12),r=dt(e),i=en(e),a=function(e,t){let n=2.7*t,r=(e.wide?3.5:3.7)*t,i=e=>e.points.flatMap((e,t,n)=>{let r=n[t+1]??e;return[0,.25,.5,.75].map(t=>({x:e.x+(r.x-e.x)*t,y:e.y+(r.y-e.y)*t}))}),a=new Map;for(let o of ut(e))for(let s of S([o],e,4*t))for(let{x:t,y:c}of i(s))for(let i=Math.ceil((t-r)/n);i*n<=t+r;i++){let l=Math.sqrt(Math.max(0,r*r-(i*n-t)**2)),u=`${o.text}/${s.letter}/${i}`,d=a.get(u);d||(d={x:i*n,order:t/e.w/.52,spans:[]},a.set(u,d)),d.spans.push([c-l,c+l])}let o=[];for(let{x:e,order:n,spans:r}of a.values()){r.sort((e,t)=>e[0]-t[0]);let[i,a]=r[0],s=()=>{a-i>.8*t&&o.push({x:e,from:i,to:a,order:n})};for(let[e,n]of r)e>a+.4*t?(s(),[i,a]=[e,n]):a=Math.max(a,n);s()}return o}(e,t),o=({x:e,from:t,to:n,order:a},o)=>{let s=(t+n)/2,c=(n-t)/2;return o?{x:e,y:s,angle:c,order:a,kind:1}:{x:e,y:r-(s-r)*i,angle:c*i,order:a,kind:0}},s=new Map;for(let e of a){let t=`${Math.round(e.x)}`,n=s.get(t);(!n||e.to>n.to)&&s.set(t,e)}let c=[...s.values()].filter(()=>n()>.45).map(e=>{let n=r-(e.to-r)*i;return{x:e.x,y:n/2-20*t,angle:n/2+20*t,order:e.order}});return[{as:`solid`,seats:a.map(e=>o(e,0)),live:rn,mesh:tn(6,1),form:an,finish:on},{as:`solid`,seats:a.map(e=>o(e,1)),live:rn,mesh:tn(6,6),form:an,finish:on},{as:`solid`,seats:c,live:rn,mesh:D(),form:`void form(inout vec3 a, inout vec3 n, out vec3 tint, out float glow){
          a *= vec3(.26 * unit, kin.x, .26 * unit) * (1. - smoothstep(.3, .6, leave)); a.z -= 3. * unit; tint = vec3(.42, .26, .5); glow = 0.; }`},{as:`light`,seats:a.filter((e,t)=>t%3==0).map(e=>o(e,1)),live:`${nn}
          void born(inout vec4 p, inout vec4 v){}
          void live(inout vec4 p, inout vec4 v){
            p.xyz = vec3(home.x, surface + (2. + 60. * seed.w * seed.w) * unit, 6.);
            v.xy = vec2(1., 0.);
            p.w = max(p.w * exp(-dt * 3.), struck()) * smoothstep(1.6, 2.2, age) * (1. - smoothstep(0., .3, leave));
          }`,form:`void spark(out float radius, out float stretch, out vec3 c){
          radius = .8 * unit; stretch = (4. + 9. * (1. - p.w)) * unit; c = vec3(1., .86, .8) * p.w * .8; }`}]},tune:({stage:e})=>({surface:dt(e),fold_:en(e)}),spill:`uniform float surface;
  vec4 spill(vec2 at){
    /* A bowl of still water in the air: flat on top, round below, open to the edge of the picture. */
    bool tall_ = size.y > size.x;
    /* The lens moves the letters, so it has to move their water too. */
    vec3 rim = project(vec3((tall_ ? 1.16 : .6) * size.x, surface, 0.));
    float down = (at.y - rim.y) / unit / rim.z, end = rim.x;
    float along_ = clamp(at.x / end, 0., 1.);
    float deep = (tall_ ? 146. : 94.) * pow(max(1. - pow(along_, 7.), 0.), .5) + sin(at.x / unit * .05 + t * .8) * 1.2;
    /* Most of the picture has neither glass nor water: it costs nothing. */
    if (at.x > end || down > deep + 60.) return vec4(0.);
    vec4 l = printed(at, 4.);
    if (down < 0.) {
      /* The glass above throws a soft shade on the houses so that it stands off them. */
      vec4 s_ = printed(at + vec2(-4., -5.) * unit, 1.8);
      return vec4(vec3(.16, .05, .24) * s_.a * .34 + l.rgb * .1, s_.a * .34);
    }
    if (down < deep) {
      vec3 w = ripple(at);
      float k = down / max(deep, 1.);
      vec2 r = vec2(at.x + sin(down * .17 - t * 1.5) * (1. + down * .05) * unit + w.y * 40. * unit, 2. * rim.y - at.y + w.z * 24. * unit);
      vec3 sky = haze(r, .6);
      /* The town and the sky, head down, sunk in violet: deeper water shows less of them. */
      vec3 c = sky * mix(vec3(.6, .34, .56), vec3(.24, .22, .56), smoothstep(0., .9, k)) + vec3(.05, .02, .14);
      float glint = smoothstep(.6, .85, cloud(vec2(at.x * .022, at.y * .2) / unit + vec2(t * .1, -t * .15)));
      c += vec3(1., .5, .52) * glint * .16 * (1. - k * .6) + max(w.y + w.z, 0.) * vec3(.9, .7, .8);
      /* Bright skin on top, and the light gathered along the curve of the bowl. */
      c += vec3(1., .82, .8) * exp(-down * .9) * .7;
      c += vec3(1., .55, .62) * exp(-(deep - down) * .22) * .5;
      return vec4(c + l.rgb * .12, .95);
    }
    /* What runs over falls as thin threads and is gone. */
    float fall = down - deep;
    float thread = smoothstep(.56, .74, cloud(vec2(at.x * .16 / unit, fall * .02 - t * 1.1)));
    float veil_ = thread * exp(-fall * .06) * smoothstep(60., 40., fall) * (1. - along_ * .5);
    return vec4(vec3(1., .84, .9) * veil_ * .6, veil_ * .5);
  }`},H=(e,t=0,n=0)=>{let r=T(e*255,0,255),i=T(128+t*127,0,255),a=T(128+n*127,0,255);return(255<<24|i<<16|a<<8|r)>>>0},cn=class{w;h;pixels;ox=0;oy=0;constructor(e,t){this.w=e,this.h=t,this.pixels=new Uint32Array(e*t)}dot(e,t,n){let r=Math.floor(e+this.ox),i=Math.floor(t+this.oy);r>=0&&i>=0&&r<this.w&&i<this.h&&(this.pixels[i*this.w+r]=n)}dim(e,t,n){let r=Math.floor(e+this.ox),i=Math.floor(t+this.oy);if(r<0||i<0||r>=this.w||i>=this.h)return;let a=i*this.w+r,o=this.pixels[a];o&&(this.pixels[a]=(o&0xffffff00|(o&255)*(1-n))>>>0)}row(e,t,n,r){let i=t+this.oy;if(i<0||i>=this.h)return;let a=Math.max(0,e+this.ox),o=Math.min(this.w,e+this.ox+n);o>a&&this.pixels.fill(r,i*this.w+a,i*this.w+o)}blit(e,t,n){let r=Math.round(t),i=Math.round(n);for(let t=0,n=0;t<e.h;t++)for(let a=0;a<e.w;a++,n++)e.pixels[n]&&this.dot(r+a,i+t,e.pixels[n])}};function ln(e,t,n){let r=new cn(Math.max(1,Math.ceil(e)),Math.max(1,Math.ceil(t)));return n(r),r}function U(e,t,n,r,i,a){let o=Math.round(t),s=Math.round(n),c=Math.round(r);for(let t=0;t<Math.round(i);t++)e.row(o,s+t,c,a)}function W(e,t,n,r,i,a){let o=Math.round(t),s=Math.round(n),c=Math.round(i);for(let t=-c;t<=c;t++){let n=Math.round(r*Math.sqrt(Math.max(0,1-(t/(i+.35))**2)));e.row(o-n,s+t,n*2+1,a)}}function G(e,t,n,r,i,a,o=1){let s=Math.max(1,Math.ceil(Math.max(Math.abs(r-t),Math.abs(i-n)))),c=Math.floor(o/2);for(let l=0;l<=s;l++){let u=Math.round(t+(r-t)*l/s)-c,d=Math.round(n+(i-n)*l/s)-c;for(let t=0;t<o;t++)e.row(u,d+t,o,a)}}var K=[];function q(e,t,n){let r=1/0,i=-1/0;for(let[,e]of t)r=Math.min(r,e),i=Math.max(i,e);let a=Math.max(Math.round(r),-e.oy),o=Math.min(Math.round(i),e.h-1-e.oy);for(let r=a;r<=o;r++){K.length=0;let i=r+.5;for(let e=0;e<t.length;e++){let[n,r]=t[e],[a,o]=t[e+1===t.length?0:e+1];r<=i!=o<=i&&K.push(n+(i-r)/(o-r)*(a-n))}K.length>2?K.sort((e,t)=>e-t):K[0]>K[1]&&K.reverse();for(let t=0;t+1<K.length;t+=2){let i=Math.round(K[t]);e.row(i,r,Math.max(1,Math.round(K[t+1])-i),n)}}}function J(e,t,n,r,i,a){let o=Math.hypot(n.x-t.x,n.y-t.y)||1,s=-(n.y-t.y)/o,c=(n.x-t.x)/o;q(e,[[t.x+s*r,t.y+c*r],[n.x+s*i,n.y+c*i],[n.x-s*i,n.y-c*i],[t.x-s*r,t.y-c*r]],a)}var Y=(e,t,n)=>i(T((e-t)/(n-t))),un=19,dn=class{set;tilt=0;weather=1;wind=0;gravity=1;hang=0;swell=.4;awe=null;stand=null;#e;#t;#n;#r=new p(0,3,.8);#i=new p(0,3,.8);#a=new p(.5,1.5,.9);#o=new p(0,2,.8);#s=new p(0,2,.5);#c;#l=0;constructor(e){this.set=e;let{plan:t,seed:n}=e,r=t.wide?.72:.5;this.#e=r,this.#c=new p(t.vanish,.9,.9);let i=F(n+9),a=Math.round(84*r),o=Math.round(118*r);this.#t=ln(a,o,e=>{for(let t=0;t<o;t++){let n=t/o,i=a/2*Math.sin(Math.PI*Math.min(1,.24+n*.72))**.8,c=g(t*.4)*3;for(let o=Math.ceil(a/2-i+c);o<a/2+i-c;o++){let c=(o-a/2)/i,l=(8+n*4)*r,u=Math.floor(t/l),d=(9+n*4)*r,f=g(u*3.7)*d,p=s(o+f,d)-d/2,m=t-u*l+Math.abs(p)*.6,h=.4+g(o*.31+t*.17)*.12+m/l*.3;m<1.6&&(h*=.6);let _=Math.abs(p)<.8&&m>2&&g(u*5.3+o*.09)>.62?.6:0;U(e,o,t,1,1,H(h,T(c*1.3+p*.05,-1,1),u%3?_:-_))}}});let c=Math.round(96*r),l=Math.round(72*r);this.#n=ln(c,l,e=>{for(let t=0;t<l;t++)for(let n=0;n<c;n++){let a=n/r-48,o=t/r-40,s=Math.abs(a),c=g(n*.9+7)*2.4,l=-17-Math.sqrt(Math.max(0,1-(s/34)**2))*3.5+c*.5,u=28-(s/33)**2.4*22+c,d=s>17&&s<46&&o>-17-(s-17)*.36&&o<-15+(s-17)*.1,f=s<34-Math.max(0,o-4)*.12-c*.4&&o>l&&o<u;if(!f&&!d)continue;let p=.5+i()*.1+g(a*.8+o*.3)*.16,m=T(a/30,-1,1),h=s-13.5,_=o-4,v=Math.hypot(h,_*.9);if(f&&v<17&&s>1.5){let e=g(Math.atan2(_,h)*17+30+v*.12)*.16;p=v>15?.32:.4+v*.012+e*1.4,m=T(-h/16*Math.sign(a||1)*.55,-1,1)}let y=o-(0-s*.24);s<34&&y>-5&&y<0&&(p=y<-2?.92:.26),s<3.6-Math.max(0,o-9)*.27&&o>5&&o<22?(m=T(a/2.4,-1,1),p=.36-(o-5)*.012):s<6.5-Math.abs(o-12)*.5&&o>4&&(p=.3+i()*.16),U(e,n,t,1,1,H(p,m))}})}step(e){let t=e.progress,{gale:n,plan:r}=this.set;this.tilt=(Y(t,.16,.4)-Y(t,.93,1))*12,this.weather=.34*(1-Y(t,.1,.4)),this.wind=-18;let i=.35+.65*Y(Math.sin(e.t*.37),-.2,.7);this.#a.to(T(i+e.level*.3+e.mouse.charge*.5,0,1.2),e.dt),this.#l+=e.dt*(1.5+this.#a.value*2.1);let{mouse:a}=e,o=r.vanish+(r.wide?36:6)+Math.sin(e.t*.23)*r.w*.09,s=a.here?l(o,a.x,.3):o,c=this.#c.value;this.#c.to(s,e.dt),this.#o.to(T((this.#c.value-c)/Math.max(e.dt,.004)/90,-.4,.4),e.dt),a.release>.3&&this.#s.kick(-a.release*90),this.#s.to(0,e.dt);let{x:u,y:d}=this.#u(e),f=a.here?T((a.x-u)/130,-1,1):Math.sin(e.t*.21)*.7;this.#r.to(f,e.dt),this.#i.to(a.here?T((a.y-d)/130,-.6,1):.25,e.dt);let p=t>.14&&t<.98;this.awe=p?{x:u,y:d}:null,this.stand=p?{axis:r.horizon+4,z:7,front:!0,fog:.06}:null;let m=Y(t,.2,.34)*(1-Y(t,.9,.97));n.lift=-Math.max(0,Math.cos(this.#l))*26*m*this.#a.value}#u(e){let{plan:t}=this.set,n=e.progress,r=1-Y(n,.15,.34),i=Y(n,.86,.975)**1.6;return{x:this.#c.value+r*150-i*60,y:t.horizon*(t.wide?.4:.56)-(r+i)*(t.horizon+60)+this.#s.value-Math.cos(this.#l-.5)*5*this.#a.value}}*paint(e,t){let n=this.#e,r=this.#u(t),i=Math.round(r.x),a=Math.round(r.y);for(let t=-4;t<=4;t++){let r=Math.PI/2+t*.13-this.#o.value*.7,o={x:i+t*2*n,y:a+88*n},s=(54-Math.abs(t)*3)*n,c={x:o.x+Math.cos(r)*s,y:o.y+Math.sin(r)*s};J(e,o,c,3*n,5*n,H(.55+(t&1)*.16,t*.15)),G(e,o.x,o.y,c.x,c.y,H(.7,0,-.6))}yield;for(let t of[-1,1])this.#f(e,i,a+22*n,t),yield;this.#d(e,i,a+48*n,44*n,52*n),e.blit(this.#t,i-42*n,a+2*n),yield;let o=i+Math.round(this.#r.value*7*n),s=a+Math.round(this.#i.value*5*n);this.#d(e,o,s+6*n,40*n,32*n),e.blit(this.#n,o-48*n,s-40*n);let c=4.4*n,l=[-1,1].map(e=>({side:e,x:o+this.#r.value*2*n+e*13.5*n,y:s+4*n}));for(let t of l)for(let n=-c;n<=c;n++)for(let r=-c;r<=c;r++){if(Math.hypot(r,n)/c>1||n<-c*.15-r*t.side*.4)continue;let i=Math.hypot(r-this.#r.value,n-this.#i.value*.8)<c*.48;U(e,t.x+r,t.y+n,1,1,i?H(.02):H(.8,0,.7))}}light(e,t){let n=t.progress,r=Y(n,.18,.34)*(1-Y(n,.88,.96)),i=e.seen(this.#u(t));e.shine(i.x,i.y+30,190*this.#e,.22*r,`accent`),r>.5&&Math.random()<t.dt*(6+this.#a.value*16)&&this.set.particles.add({x:i.x+(Math.random()-.5)*300*this.#e,y:i.y+20+Math.random()*60,vx:(Math.random()-.5)*12,vy:6,gravity:9,life:1.5+Math.random()*2,color:Math.random()>.5?`#8ff2e4`:`#ffc6a0`})}#d(e,t,n,r,i){for(let a=-i-13;a<=i+13;a++)for(let o=-r-13;o<=r+13;o++){let s=(Math.hypot(o/r,a/i)-1)*Math.min(r,i);s<13&&e.dim(t+o,n+a,s<2?.6:.46*(1-s/13))}}#f(e,t,n,r){let i=this.#e,a=this.#a.value,o=Math.sin(this.#l)*a,s=Math.sin(this.#l-.8)*a,c=this.#o.value*40*r,u=e=>{let t=e*Math.PI/180;return[Math.cos(t)*r,Math.sin(t)]},[d,f]=u(-24+c+o*26),p={x:t+r*24*i,y:n},m={x:p.x+d*48*i,y:p.y+f*48*i},[h,g]=u(4+c+s*30),_={x:m.x+h*70*i,y:m.y+g*70*i};for(let t of[!1,!0])for(let n=0;n<un;n++){let o=n/18,[s,d,f]=o<.45?[p,m,o/.45]:[m,_,(o-.45)/.55],h={x:l(s.x,d.x,f),y:l(s.y,d.y,f)},g=Math.sin(this.#l-.7-o*1.3)*a,[v,y]=u(106-o*106+c+g*20),b=(t?24+o*14:68+o*52)*i,x={x:h.x+v*b,y:h.y+y*b},S=(t?6.4:8.6-o*2)*i,C=-y*S*.8,w=v*S*.8,T=(t,n)=>G(e,h.x+C*t,h.y+w*t,x.x+C*t*.7,x.y+w*t*.7,n);J(e,h,x,S,S*.7,H(.46+n%3*.09,r*.35)),T(1,H(.9,-r)),t||T(-1,H(.28)),T(0,H(.7,r*.6,t?.5:-.6));for(let n=.3;n<1&&!t;n+=.17){let t=l(h.x,x.x,n),r=l(h.y,x.y,n);G(e,t-C*.7,r-w*.7,t+C*.7,r+w*.7,H(.3,0,.3))}}J(e,p,m,10*i,7*i,H(.55,r*.3)),J(e,m,_,7*i,3*i,H(.55,r*.3)),G(e,p.x,p.y-9*i,m.x,m.y-6*i,H(.9,-r)),G(e,m.x,m.y-6*i,_.x,_.y-3*i,H(.9,-r))}},er=class{set;tilt=0;weather=0;wind=14;gravity=1;hang=0;swell=.25;awe=null;stand;#e;#t;#n;#r;#i;#a;#o;#s=0;#c=!0;constructor(e){this.set=e;let{plan:t,seed:n}=e,r=F(n+21);this.stand={axis:t.horizon+3,z:14,front:!0,fog:.12},this.#e=t.wide?3400:2200;let i=()=>new Float32Array(this.#e);this.#t=i(),this.#n=i(),this.#r=i(),this.#i=i(),this.#a=Float32Array.from({length:this.#e*3},r),this.#o={x:t.w*.66,y:t.horizon*.4};for(let e=0;e<this.#e;e++)this.#t[e]=r()*t.w*1.3,this.#n[e]=r()*t.horizon*.8}step(e){let{plan:t,gale:n}=this.set,{mouse:r,dt:i,t:a}=e,o=e.progress;this.tilt=Y(o,.45,.7)*12-Y(o,.9,1)*12;let s=Y(o,.5,.66)*(1-Y(o,.86,.95)),c=Y(o,.88,1);this.#s+=i*(1.5+e.level*2.4);let d=t.wide?1.35:.95,f=t.w*(t.wide?.69:.5),p=t.horizon*(t.wide?.42:.62),m=.55+e.mid*.8,h=f+Math.sin(a*.43*m)*t.w*.2+Math.sin(a*1.1)*t.w*.06,g=p+Math.sin(a*.71+1)*t.horizon*.22;this.#o.x+=(l(h,f,s)-this.#o.x)*Math.min(1,i*1.6),this.#o.y+=(l(g,p,s)-this.#o.y)*Math.min(1,i*1.6),this.awe=o>.3&&o<.95?this.#o:null;let _=this.#e*l(.12,1,Y(o,.08,.5));for(let e=0;e<this.#e;e++){let o=this.#a[e*3],f=this.#a[e*3+1],p=this.#a[e*3+2],m=a*(.7+p*.5)+o*u,h=Math.sin(a*.5+f*3)*.5,g=this.#o.x+Math.cos(m)*(14+f*74)*d,v=this.#o.y+Math.sin(m+h)*(6+f*30)*d+(p-.5)*16;if(s>0){let e,t;if(o<.2)e=(p-.5)*(f<.25?9:f<.7?22:8+(f-.7)*70),t=f*50-24;else{let n=o<.6?-1:1,r=1-(1-f)**1.25,i=(1-r*.5)*44*p+(p>.6?Math.sin(r*38)*5:0),a=Math.sin(this.#s-r*1.3)*r**1.3*42;e=n*(5+r*118),t=-10-Math.sin(r*2.4)*17-a+i}g=l(g,this.#o.x+e*d,s),v=l(v,this.#o.y+t*d,s)}c>0&&(g=l(g,t.w*.75+(o-.2)*t.w*1.4,c),v=l(v,-60-f*80,c)),e>=_&&(g=t.w*1.12+o*140,v=t.horizon*(.1+f*.6),this.#c&&(this.#t[e]=g,this.#n[e]=v));let y=this.#t[e],b=this.#n[e],x=(g-y)*(2.4+s*4),S=(v-b)*(2.4+s*4);if(r.here){let t=y-r.x,n=b-r.y,i=t*t+n*n;if(r.held&&i<42e3){let e=Math.sqrt(i)+8;x+=(-t*3.2-n/e*260)*r.charge*3,S+=(-n*3.2+t/e*260)*r.charge*3}else if(i<3e3){let e=(1-i/3e3)*2100,r=Math.sqrt(i)+1;x+=t/r*e,S+=n/r*e}if(r.release>.2&&i<4e4){let a=Math.sqrt(i)+6;this.#r[e]+=t/a*380*r.release*(.4+p),this.#i[e]+=n/a*380*r.release*(.4+o)}}let C=Math.exp(-i*(2.1+s*2.4));if(this.#r[e]=(this.#r[e]+x*i)*C,this.#i[e]=(this.#i[e]+S*i)*C,this.#t[e]=y+this.#r[e]*i,this.#n[e]=b+this.#i[e]*i,e%8==0){let t=n.air?.at(y,b);t&&(this.#r[e]+=t.x*i*5,this.#i[e]+=t.y*i*5)}}this.#c=!1}*paint(e,t){let{plan:n}=this.set,r=[H(.12),H(1,0,.12)];for(let i=0;i<this.#e;i++){i%1200==1199&&(yield);let a=Math.round(this.#n[i]);if(a>n.horizon-3)continue;let o=this.#a[i*3+2],s=r[o>.4?0:1],c=Math.round(this.#t[i]),l=+(Math.sin(t.t*(9+o*5)+i)>0);o>.5?(e.row(c-2,a-l,2,s),e.row(c,a,1,s),e.row(c+1,a-l,2,s)):e.row(c,a,1+l,s)}}},tr=class{set;tilt=0;weather=1;wind=8;gravity=1;hang=0;swell=.1;awe=null;stand;#e;constructor(e){this.set=e;let{plan:t,seed:n}=e;this.stand={axis:t.horizon+12,z:5,front:!0,fog:.1};let r=F(n+33);this.#e=Array.from({length:t.wide?46:30},()=>({x:t.w*(t.wide?.3+r()*.55:r()),seed:r(),size:1+r()**3*8}))}step(e){let{plan:t}=this.set,n=e.progress,r=Y(n,.08,.68)-Y(n,.86,.995);this.hang=r+Math.sin(e.t*.5)*.008*r,this.gravity=l(1,-.55,Y(n,.48,.62)-Y(n,.84,.92)),this.tilt=r*12,this.wind=9+r*12+e.level*10,this.awe=n>.2&&n<.92?{x:t.vanish,y:20}:null,this.weather=l(.5,1,Y(n,.1,.8))}*paint(e,t){let{plan:n}=this.set,r=Y(t.progress,.44,.74)-Y(t.progress,.85,.93);if(!(r<=0)){yield;for(let{x:i,seed:a,size:o}of this.#e){let s=T(r*1.6-a*.6);if(s<=0)continue;let c=s**1.5*(40+a*120),l=Math.sin(t.t*(.5+a)+a*40)*3,u=this.set.gale.air?.at(i,n.horizon-c)??{x:0,y:0},d=i+l+u.x*.08,f=n.horizon+4-c+l*.5+u.y*.08,p=t.t*(a-.5)*1.1+a*9,m=(e,t)=>[d+Math.cos(p+e)*t,f+Math.sin(p+e)*t*.8],[h,g]=[m(0,o),m(1.2,o*.8)],[_,v]=[m(2.9,o),m(4.3,o*.7)];q(e,[h,g,_,v],H(.8,Math.cos(p))),q(e,[_,v,m(5.2,o*1.1)],H(.45,-Math.cos(p)))}}}},nr=42,rr=4.7,ir=nr*rr,X={w:420,h:112},ar=22,or=e=>ar*Math.min(1,e/.2)**.5*l(1,.2,i(T((e-.3)/.68))),sr=null;function*cr(){if(sr)return sr;let e=new cn(X.w,X.h),t=[{s:.1,v:0,r:.075},{s:.31,v:.08,r:.13},{s:.36,v:.36,r:.09},{s:.56,v:0,r:.1},{s:.66,v:.26,r:.075},{s:.84,v:.05,r:.09}];for(let n=0;n<X.w;n++){n%60==59&&(yield);for(let r=0;r<X.h;r++){let i=n/X.w,a=r/X.h,o=.19-(a-.45)**2*.22,s=i*ir,c=a*Math.PI*or(T(i,.12,.9)),l=(g(s*.16+c*.05)+g(c*.21+20)-1)*.05,u=t.some(e=>Math.hypot(i-e.s,(a-e.v)*.42)+l<e.r),d=i*15%1,f=Math.sin(d*Math.PI)*(.35+a*.65),p=.8+f*.2,m=u?-.72+f*.16:f*.2;if(i<o){p=.9-Math.abs(a-.3)*.24,i>o-.009&&(p=.42);let e=Math.hypot((i-.088)*ir,(a-.36)*58);e<3.1&&(p=e<1.7?.02:.95,m=e<1.7?0:.75),a>.56&&a<.66&&i<.05&&(p=.3)}else{let e=Math.floor(s/4.3),t=s/4.3-e,n=(c+e%2*3.1)%6.2/6.2*2-1,r=t-(1-n*n*.62);r>0?p*=.62:r>-.2?p=Math.min(1,p*1.2):p*=.9+t*.1,d<.05&&(p*=.68),Math.abs(a-.46)<.012&&t>.4&&(p*=.6)}e.dot(n,r,H(p,0,m))}}return sr=e,e}var lr=class{plan;size;head;#e;#t;#n=k(cr());#r=0;#i=0;#a=new p(1,1.6,.9);#o=new p(0,1.4,.9);constructor(e,t){this.plan=e,this.size=t;let{w:n,horizon:r}=e;this.#e=Array.from({length:nr},(e,i)=>({x:n+60+i*rr*t,y:r*.5})),this.#t=this.#e.map(e=>({...e})),this.head=this.#e[0]}get inView(){let{w:e}=this.plan;return this.#t.some(t=>t.y>-80&&t.x>-80&&t.x<e+80)}along(e){return this.#t[Math.floor(T(e,0,.99)*nr)]}step(e,t){let{plan:n,size:r}=this,{mouse:i,dt:a}=e,o=e.progress,s=this.#e,c=Y(o,.2,.32),u=Y(o,.86,.99);this.#r+=a*(.3+e.level*.3);let d=this.#r,f={x:n.w*(n.wide?.6:.44)+Math.sin(d)*n.w*(n.wide?.2:.3),y:n.horizon*(n.wide?.4:.58)+Math.sin(d*2)*n.horizon*.2};if(i.here&&i.y<n.horizon){let e=.3+i.charge*.6;f.x=l(f.x,i.x,e),f.y=l(f.y,i.y,e)}f.x=l(l(n.w+90,f.x,c),n.w*.5,u),f.y=l(f.y,-260,u);let[p,m]=s,h=n.horizon*(n.wide?.68:.8);p.y>h&&(f.y-=(p.y-h)*5);let g=f.x-p.x,_=f.y-p.y,v=Math.hypot(g,_)||1,y=Math.atan2(p.y-m.y,p.x-m.x),b=Math.atan2(Math.sin(Math.atan2(_,g)-y),Math.cos(Math.atan2(_,g)-y)),x=this.#o.to(Math.min(v*1.3,74)+16+T((v-200)/200)*130+i.charge*60,a),S=y+T(b,-1,1)*Math.min(1,a*7);p.x+=Math.cos(S)*x*a,p.y+=Math.sin(S)*x*a,this.#i+=a*(2.2+x*.025);let C=rr*r;for(let e=1;e<nr;e++){let n=s[e-1],r=s[e],i=t.air?.at(r.x,r.y);if(i&&(r.x+=i.x*a*.5,r.y+=i.y*a*.5),e>1){let t=s[e-2],i=Math.atan2(n.y-t.y,n.x-t.x),a=Math.atan2(r.y-n.y,r.x-n.x),o=Math.atan2(Math.sin(a-i),Math.cos(a-i)),c=i+T(o,-.12,.12);r.x=n.x+Math.cos(c)*C,r.y=n.y+Math.sin(c)*C;continue}let o=Math.hypot(r.x-n.x,r.y-n.y)||1;r.x=n.x+(r.x-n.x)/o*C,r.y=n.y+(r.y-n.y)/o*C}for(let e=0;e<nr;e++){let t=this.#s(s,e),n=e/nr,i=Math.sin(this.#i-n*5.4)*(.6+n*n*9)*r;this.#t[e].x=s[e].x+t.x*i,this.#t[e].y=s[e].y+t.y*i}let w=this.#s(s,12);this.#a.to(T(-w.y*1.7,-1,1),a)}#s(e,t){let n=e[Math.max(0,t-1)],r=e[Math.min(41,t+1)],i=Math.hypot(r.x-n.x,r.y-n.y)||1;return{x:-(r.y-n.y)/i,y:(r.x-n.x)/i}}paint(e,t){let n=this.#a.value*1.32;this.#f(e,t.t);let r=[{s:.24,turn:1.95,long:40,wide:.1,lag:0},{s:.24,turn:-1.95,long:40,wide:.1,lag:.5},{s:.55,turn:2.25,long:25,wide:.07,lag:1.3},{s:.55,turn:-2.25,long:25,wide:.07,lag:1.8},{s:.76,turn:Math.PI,long:19,wide:.08,lag:2.4}];for(let t of r)Math.cos(n+t.turn)<=0&&this.#d(e,n,t);this.#u(e,n),this.#l(e,n);for(let t of r)Math.cos(n+t.turn)>0&&this.#d(e,n,t);this.#p(e,n,t.t)}#c(e){let t=T(e,0,.999)*41,n=Math.floor(t),r=t-n,i=this.#t[n],a=this.#t[Math.min(41,n+1)],o=this.#s(this.#t,n),s=this.#s(this.#t,Math.min(41,n+1));return{x:l(i.x,a.x,r),y:l(i.y,a.y,r),nx:l(o.x,s.x,r),ny:l(o.y,s.y,r)}}#l(e,t){let{size:n}=this,r=this.#n.pixels,i=Math.ceil(ir*n*1.9);for(let a=0;a<i;a++){let o=a/i,{x:s,y:c,nx:l,ny:u}=this.#c(o),d=or(o)*n,f=Math.floor(o*X.w),p=Math.ceil(d*3.4);for(let n=0;n<=p;n++){let i=n/p*2-1,a=Math.asin(i),o=r[Math.min(X.h-1,Math.floor(Math.abs(a-t)/Math.PI*X.h))*X.w+f],m=.74+.26*Math.sqrt(1-i*i),h=(o&255)*m,g=T(128+l*i*127,0,255);e.dot(s+l*i*d,c+u*i*d,(255<<24|g<<16|o&65280|h)>>>0)}}}#u(e,t){let{size:n}=this,r=Math.sin(t),i=null;for(let t=0;t<=13;t++){let a=t/13,o=this.#c(.27+a*.36),s=or(.27+a*.36)*n*r*.95,c={x:o.x+o.nx*s,y:o.y+o.ny*s},l=(17*Math.sin(Math.PI*(.2+a*.75))+2*Math.sin(this.#i*1.4-a*5))*n*r,u=9*n,d={x:c.x+o.nx*l+o.ny*u,y:c.y+o.ny*l-o.nx*u};i&&q(e,[[i.root.x,i.root.y],[i.tip.x,i.tip.y],[d.x,d.y],[c.x,c.y]],H(.72+t%2*.12,o.nx*r,-.5)),G(e,c.x,c.y,d.x,d.y,H(1,0,-.1)),i={root:c,tip:d}}}#d(e,t,{s:n,turn:r,long:i,wide:a,lag:o}){let{size:s}=this,c=Math.sin(t+r),l=null;for(let t=0;t<=8;t++){let r=t/8,u=this.#c(n+r*a),d=or(n+r*a)*s*c*.92,f={x:u.x+u.nx*d,y:u.y+u.ny*d},p=Math.sin(this.#i*.8-o-r*1.1)*.24,m=.62+r*.72+p,h=i*s*(1-r*.42),g=Math.cos(m)*h*c,_=Math.sin(m)*h,v=(e,t)=>({x:f.x+u.nx*g*e+u.ny*(_*e+t),y:f.y+u.ny*g*e-u.nx*(_*e+t)}),y=v(.55,0),b=v(1,3*Math.sin(this.#i-r*2)*s);if(l){let n=H(.95,u.nx*c,t%2?.1:.02),r=H(.7+t%2*.1,u.nx*c,-.42);q(e,[[l.root.x,l.root.y],[l.middle.x,l.middle.y],[y.x,y.y],[f.x,f.y]],n),q(e,[[l.middle.x,l.middle.y],[l.tip.x,l.tip.y],[b.x,b.y],[y.x,y.y]],r)}G(e,f.x,f.y,b.x,b.y,H(.52,0,.1)),l={root:f,middle:y,tip:b}}}#f(e,t){let{size:n}=this,r=this.#c(.985),i=Math.atan2(-r.nx,r.ny),a=.74+Math.sin(this.#i-5.4)*.12,o=[];for(let e=0;e<=20;e++){let s=e/20*2-1,c=(34+46*Math.abs(s)**1.3)*n,l=[],u=r.x+r.nx*s*3.4*n,d=r.y+r.ny*s*3.4*n;l.push({x:u,y:d});for(let e=1;e<=9;e++){let n=e/9,r=Math.sin(this.#i-5.6-n*2.6-Math.abs(s)*.5)*n*.62,o=Math.sin(t*6.1-n*5+s*3)*n*.1,f=i+s*a*(1-n*.22)+r+o;u+=Math.cos(f)*c/9,d+=Math.sin(f)*c/9,l.push({x:u,y:d})}o.push(l)}for(let t=0;t<20;t++){let[n,r]=[o[t],o[t+1]],i=Math.abs((t+.5)/20-.5)*2;for(let a=0;a<9;a++){let o=a/9,s=T((r[a+1].y-n[a+1].y)/12,-1,1),c=o>.72?-.74:o>.3?-.2-i*.34:.08;q(e,[[n[a].x,n[a].y],[n[a+1].x,n[a+1].y],[r[a+1].x,r[a+1].y],[r[a].x,r[a].y]],H(.92-o*.16-t%2*.1,s,c))}}for(let t=0;t<=20;t+=2)for(let n=0;n<9;n++)G(e,o[t][n].x,o[t][n].y,o[t][n+1].x,o[t][n+1].y,H(1,0,.06))}#p(e,t,n){let{size:r}=this,i=this.#c(.02);for(let[a,o,s]of[[1.7,11,0],[-1.7,11,.6],[2.3,7,1.2],[-2.3,7,1.7]]){let c=Math.sin(t+a);if(Math.cos(t+a)<-.55)continue;let l=i.x+i.nx*c*6*r,u=i.y+i.ny*c*6*r;for(let t=0;t<o;t++){let a=c*(1.1-t*.16)+Math.sin(n*3.4-t*.55-s)*.55,o=l+(i.nx*a+i.ny*1.9)*r*1.2,d=u+(i.ny*a-i.nx*1.9)*r*1.2;G(e,l,u,o,d,H(1,0,.3)),l=o,u=d}}}},ur=[`#ffb347`,`#ff5f6d`,`#d94fb0`,`#fff0c9`,`#3fc1b5`],dr=13,ei=class{set;tilt=0;weather=1;wind=-16;gravity=1;hang=0;swell=.25;awe=null;stand;shore;#e=0;#t=[];#n;#r;#i;constructor(e){this.set=e;let{plan:t,seed:n}=e,{w:r,horizon:i,wide:a}=t;this.shore=i+(a?32:40),this.stand={axis:this.shore+dr,z:2.4,front:!0,fog:.03},this.#n=r+120,this.#a(F(n+4));let o=this.#t.filter(e=>e.prop===`kite`);this.#r=o.map((e,t)=>({owner:e,drift:(g(t*3.7)-.3)*60,high:i*(.2+g(t*7.3+n)*.5),at:{x:-200,y:i*.4},speed:{x:0,y:0},tail:new _(1,11,4,{x:-200,y:i*.4}),size:6+g(t*3.1)*7,dye:[-.7,.62,0,-.45][t%4],roll:0})),this.#i=new lr(t,a?1:.74)}#a(e){let t=[[`streamer`,`none`,`parasol`],[`kite`,`none`],[`drum`,`drum`,`streamer`,`none`],[`parasol`,`child`],[`lantern`,`lantern`,`kite`,`none`,`none`],[`streamer`,`streamer`],[`kite`,`child`,`none`],[`parasol`,`none`,`none`,`lantern`],[`kite`],[`drum`,`streamer`,`none`]],n=this.set.plan.wide?t:t.slice(0,6),r=this.#n/n.length;n.forEach((t,n)=>{let i=r*(n+.3+e()*.4);t.forEach((n,r)=>{let a=T((r+e())/t.length);this.#t.push({along:i+(r-(t.length-1)/2)*(14+e()*5),lane:a,tall:(n===`child`?20:31)+a*14+e()*7,dress:[`skirt`,`trousers`,`coat`,`trousers`][Math.floor(e()*4)],dye:[.7,-.78,.34,-.3,.06,-.6][Math.floor(e()*6)],skin:.12+e()*.45,prop:n,phase:e(),joy:.3+e()*.7,hand:{x:-200,y:0},here:null})})});let i=this.set.plan.wide?14:8;for(let t=0;t<i;t++)this.#t.push({along:this.#n*(Math.floor(t/2)*2+.6)/i+t%2*8+e()*12,lane:-.35-e()*.2,tall:20+e()*5,dress:e()>.5?`coat`:`skirt`,dye:e()>.5?.3:-.35,skin:.4,prop:t%5==0?`parasol`:`none`,phase:e(),joy:.1,hand:{x:-200,y:0},here:null});this.#t.sort((e,t)=>e.lane-t.lane)}#o(e){let t=1+e.lane*.16;return s(e.along-this.#e*13*t,this.#n)-60}step(e){let{gale:t,particles:n}=this.set,{mouse:r,dt:i,t:a}=e,o=e.progress;this.#e+=i*(.7+e.level*.9),this.wind=-14-Y(o,.3,.7)*10,this.tilt=(Y(o,.24,.5)-Y(o,.92,1))*10,this.weather=.35+Y(o,.5,.85)*.65;for(let[e,n]of this.#r.entries()){let{hand:o}=n.owner,s={x:o.x+n.drift-14,y:n.high};Math.abs(n.at.x-o.x)>260&&(n.tail=new _(1,11,4,s),n.at={...s});let c=t.at(n.at.x,n.at.y),l=Math.sin(a*.6+e*2.1)*16;if(n.speed.x+=((s.x+l-n.at.x)*2.2+c.x*1.6)*i,n.speed.y+=((s.y+Math.sin(a*.9+e)*9-n.at.y)*2.2+c.y*2)*i,r.release>.2){let e=n.at.x-r.x,t=n.at.y-r.y,i=Math.hypot(e,t)+20;n.speed.x+=e/i*r.release*90,n.speed.y+=t/i*r.release*90}let u=Math.exp(-i*1.5);n.speed.x*=u,n.speed.y*=u,n.at.x+=n.speed.x*i,n.at.y+=n.speed.y*i,n.roll+=(T(n.speed.x*.02,-.7,.7)-n.roll)*Math.min(1,i*4);let d=this.#l(n,0,1.35);n.tail.pin(0,0,d.x,d.y),n.tail.step(i,t,{gravity:46,drag:.97,wind:6})}if(this.#i.step(e,t),this.awe=o>.22&&o<.95?this.#i.head:null,o>.26&&this.#i.inView&&Math.random()<i*(3+Y(o,.86,.99)*60)){let e=this.#i.along(Math.random());n.add({x:e.x,y:e.y,vx:(Math.random()-.5)*40,vy:(Math.random()-.3)*30,gravity:16,life:2+Math.random()*2,size:1+Math.round(Math.random()),color:ur[Math.floor(Math.random()*ur.length)]})}}*paint(e,t){for(let t of this.#r)this.#u(e,t);yield,this.#i.inView&&this.#i.paint(e,t),yield,this.#s(e),yield;let n=l(.62,1,Y(t.progress,.02,.4));for(let[r,i]of this.#t.entries()){let a=this.#o(i);(i.here===null||a<-34||a>this.set.plan.w+34)&&(i.here=g(r*5.1+3)<=n),i.here&&(this.#p(e,t,i,r),r%6==5&&(yield))}this.#c(e)}light(e){if(this.#i.inView)for(let t of[.3,.6]){let n=e.seen(this.#i.along(t));e.shine(n.x,n.y,66,.14,`warm`)}}#s(e){let{plan:t}=this.set,n=this.shore;for(let r=0;r<9;r++){U(e,0,n-2+r,t.w,1,H(.4+r*.022,0,.16));let i=11+r*.7;for(let a=0;a<t.w/i+1;a++)e.row(Math.round(t.vanish+(a-Math.floor(t.vanish/i))*i),n-2+r,1,H(.3,0,.16))}U(e,0,n-12,t.w,1,H(.7,0,.1));for(let r=6;r<t.w;r+=13)U(e,r,n-11,1,9,H(.5));U(e,0,n+dr-6,t.w,1,H(.95,-.4,.3));for(let r=6;r<t.w;r+=13)for(let t of[-1,1,2])e.dim(r+t,n-2,.42);U(e,0,n+dr-5,t.w,5,H(.2,0,.1));for(let r=10;r<t.w;r+=38)U(e,r,n+dr-5,4,5,H(.1))}#c(e){let{plan:t}=this.set,n=this.shore+dr-6;for(let r=10;r<t.w+38;r+=38){U(e,r,n-10,2,10,H(.42,-.5));let t={x:r,y:n-10};for(let i=1;i<=12;i++){let a=i/12,o={x:r+a*38,y:n-10+Math.sin(a*Math.PI)*5};if(G(e,t.x,t.y,o.x,o.y,H(.9,-.3)),i%3==2){let t=[-.8,.6,.02][(r+i)%3];q(e,[[o.x-2,o.y],[o.x+2,o.y],[o.x,o.y+5]],H(.92,0,t))}t=o}}}#l(e,t,n){let r=Math.cos(e.roll),i=Math.sin(e.roll),a=e.size;return{x:e.at.x+(t*r-n*i)*a,y:e.at.y+(t*i+n*r)*a}}#u(e,t){let n=(e,n)=>{let r=this.#l(t,e,n);return[r.x,r.y]},r=n(0,-.15),[i,a,o,s]=[n(0,-1),n(.78,-.15),n(0,1.35),n(-.78,-.15)],{hand:c}=t.owner,u={x:r[0],y:r[1]};for(let t=1;t<=12;t++){let n=t/12,i={x:l(r[0],c.x,n),y:l(r[1],c.y,n)+Math.sin(n*Math.PI)*10};G(e,u.x,u.y,i.x,i.y,H(.9)),u=i}q(e,[i,a,r],H(.8,.8,t.dye)),q(e,[i,s,r],H(.7,-.8,t.dye*.8)),q(e,[o,a,r],H(.95,.3,t.dye*.35)),q(e,[o,s,r],H(.55,-.3,t.dye));for(let n=0;n<10;n++){let r=t.tail.at(0,n),i=t.tail.at(0,n+1);G(e,r.x,r.y,i.x,i.y,H(.9,0,t.dye*.5)),n%2&&U(e,i.x-2,i.y-1,4,2,H(.8,0,n%4==1?.6:-.6))}}#d(e,t,n,r,i){let a=1-T(i);if(a<=0)return;let o=Math.round(t),s=Math.round(5*r);for(let t=-1;t<=2;t++)for(let i=-s;i<=s;i++){let c=Math.hypot(i/s,(t-.3)/2.4);Math.abs(i)<=2.2*r&&t>=0&&t<2?e.dim(o+i,n+t,.8*a):c<1&&(o+i+n+t)%2==0&&e.dim(o+i,n+t,.66*a*(1-c*.5))}}#f(e,t,n,r){let i=Math.round(12*r);for(let r=-3;r<=4;r++)for(let a=-i;a<=i;a++){let o=Math.hypot(a/i,r/4.5);(o<.62||o<1&&(t+a+n+r)%2==0)&&e.dim(t+a,n+r,.55*(1-o*.5))}}#p(e,t,n,r){let a=this.#o(n),o=this.shore+n.lane*6,c=n.tall/36,{mouse:u}=t,d=u.here?T(1-Math.hypot(u.x-a,u.y-o+14)/70):0,f=Math.min(1.3,n.joy+d*.6);this.#f(e,Math.round(a),Math.round(o)+1,c);let p=6*c,m=this.#e*13*(1+n.lane*.16)/(p*4)+n.phase,h=Math.sin(m*Math.PI*2),g=n.tall*.51,_=-p+4*p*s(m,.5)-h*f,v=Math.sqrt(g*g-_*_),y=this.set.gale.at(a,o-20),x=T(y.x/26,-7,7)*c,{dye:S}=n,C=n.lane<0?.22:0,w=(e,t=0,n=0)=>H(l(e,.78,C),t,n),I=w(n.skin,0,.62),D=-1.4*c,O={x:a+h*f,y:o-v},k={x:O.x+D+h*f*.8,y:O.y-n.tall*.3},M=n.dress===`trousers`?w(.3,.2,S*.8):w(.06,0,.5);for(let t of[1,-1]){let r=s(m+(t>0?.5:0),1),i=r<.5,l=(r-.5)*2,u={x:a+(i?-p+4*p*r:p-2*p*l*l*(3-2*l)),y:o-(i?0:Math.sin(l*Math.PI)*(2+f*2)*c)};this.#d(e,u.x-.6*c,Math.round(o)+1,c,(o-u.y)/(3*c));let{joint:d,end:h}=b(O,u,n.tall*.26,n.tall*.26,-1),g=n.dress===`trousers`?1.15:1;J(e,O,d,2.1*c*g,1.7*c*g,M),J(e,d,h,1.6*c*g,1.1*c*g,M),U(e,h.x-2.4*c,h.y-1,3.4*c,1.6,w(.1))}let ee=w(.74,.25,n.dress===`trousers`?-S*.8:S),te=w(1,-1,S*.45),j=3.6*c;if(n.dress!==`trousers`){let t=Math.sin(m*Math.PI*2-.9)*2.2*f*c+x*.5,r=(n.dress===`coat`?8:10)*c,i=(n.dress===`coat`?4.6:7.4)*c,a=O.y+r,o=[[O.x-j*.8,O.y-3*c],[O.x+j*.8,O.y-3*c],[O.x+i+t,a-Math.max(0,-t)*.3],[O.x-i+t,a-Math.max(0,t)*.3]];q(e,o,ee);for(let n of[-.35,.3])G(e,O.x+n*j,O.y,O.x+n*i+t,a,w(.5,0,S));G(e,o[0][0],o[0][1],o[3][0],o[3][1],te),G(e,o[3][0],a,o[2][0],a,w(.95,0,S*.3));for(let t=1;t<=3;t++)for(let n=-2.4*c;n<=2.4*c;n++)e.dim(O.x+n,a+t,.6-t*.14)}q(e,[[k.x-j,k.y],[k.x+j,k.y+.5],[O.x+j*.72,O.y],[O.x-j*.72,O.y]],ee),G(e,k.x-j,k.y,O.x-j*.72,O.y,te);let A={x:k.x+D*.4,y:k.y-4.4*c-Math.abs(h)*.4};U(e,A.x-c,A.y+c,2*c,3*c,I);for(let t=-c;t<c;t++)e.dim(A.x+t,A.y+3*c,.36);W(e,A.x,A.y,2.1*c,2.7*c,I),W(e,A.x+.8*c,A.y-1.1*c,2.3*c,2*c,w(0,.3,.95)),r%5==1&&(U(e,A.x-4*c,A.y-2*c,8*c,1,w(.95,0,S*.3)),U(e,A.x-2*c,A.y-4*c,4*c,2*c,w(.95,0,S*.3)));let ne=6.2*c;for(let a of[1,-1]){let o={x:k.x+a*j*.8,y:k.y+1.4*c},s=Math.sin(m*Math.PI+a*.9+r),u={x:o.x+a*(2+s)*c,y:k.y+(11+s)*c};if(n.prop!==`none`&&n.prop!==`drum`&&n.prop!==`child`&&a<0)u.x=o.x-(3+s*f*2)*c,u.y=k.y-(7+s*f*2)*c;else if(n.prop===`drum`)u.x=O.x-5*c+a*2*c,u.y=O.y-(4+Math.max(0,Math.sin(m*Math.PI*4+a*1.6))*5)*c;else{let e=i(T((f-.7)/.3));u.x=l(u.x,o.x+a*(5-s*2)*c,e),u.y=l(u.y,k.y-(2+s*6)*c,e)}let d=b(o,u,ne,ne,a);J(e,o,d.joint,1.7*c,1.4*c,a<0?te:ee),J(e,d.joint,d.end,1.3*c,.9*c,n.dress===`coat`?ee:I),a>0||(n.hand=d.end,n.prop===`parasol`?this.#m(e,d.end,h+x*.3,S,c):n.prop===`streamer`?this.#g(e,d.end,t.t,x,r,S):n.prop===`lantern`?this.#h(e,d.end,h+x*.4,c):n.prop===`drum`&&(W(e,O.x-5*c,O.y+c,3.4*c,4*c,w(.8,-.4,.6)),W(e,O.x-6.4*c,O.y+c,1.6*c,3.4*c,w(1))))}}#m(e,t,n,r,i){let a={x:t.x+n,y:t.y-13*i},o=11*i;G(e,t.x,t.y+2,a.x,a.y,H(.9));for(let t=0;t<6;t++){let n=Math.PI+t/6*Math.PI,s=Math.PI+(t+1)/6*Math.PI;q(e,[[a.x,a.y-5*i],[a.x+Math.cos(n)*o,a.y+Math.sin(n)*2+1],[a.x+Math.cos(s)*o,a.y+Math.sin(s)*2+1]],H(.9,Math.cos((n+s)/2),t%2?r:0))}}#h(e,t,n,r){let i={x:t.x-5*r,y:t.y-9*r};G(e,t.x,t.y+2,i.x,i.y,H(.6));let a={x:i.x+n*.8,y:i.y+7*r};G(e,i.x,i.y,a.x,a.y-3*r,H(.8)),W(e,a.x,a.y,3.2*r,3.8*r,H(1,0,.5)),W(e,a.x,a.y,1.4*r,2.4*r,H(1,0,.12));for(let t of[-1.6,1.6])U(e,a.x-3*r,a.y+t*r,6*r,1,H(.7,0,.8))}#g(e,t,n,r,i,a){let o=t;for(let s=1;s<15;s++){let c={x:t.x+s*(r*.42-.8),y:t.y-s*.4+Math.sin(n*5-s*.6+i)*s*.4};G(e,o.x,o.y,c.x,c.y,H(.95,0,a*(s%4<2?1:.4)),2),o=c}}},ti=class extends C{base=0;gust=0;lift=0;t=0;air=null;ride(e){this.air=e,this.u.length!==e.u.length&&(this.cols=e.cols,this.rows=e.rows,this.u=new Float32Array(e.u.length),this.v=new Float32Array(e.v.length));for(let t=0;t<e.u.length;t++)this.u[t]=e.u[t]+this.base*.45,this.v[t]=e.v[t]+this.lift*.4}at(e,t){let n=this.air?.at(e,t)??{x:0,y:0},r=Math.sin(e*.014-this.t*1.7+t*.008)*.6+Math.sin(e*.031-this.t*3.1)*.4;return{x:n.x+this.base+this.gust*r,y:n.y+this.lift+this.gust*.3*Math.sin(this.t*2.3+e*.05)}}};function ni(e,t,n,r,i,o){let s=Math.hypot(n.x-t.x,n.y-t.y)||1,c=-(n.y-t.y)/s,l=(n.x-t.x)/s;a(e,[[t.x+c*r,t.y+l*r],[n.x+c*i,n.y+l*i],[n.x-c*i,n.y-l*i],[t.x-c*r,t.y-l*r]],o)}var ri=1.5,ii=class{plan;colors;#e;#t;#n;#r=new p(0,4,.35);#i=5;#a=1;#o=new p(1,.9,1);#s=0;#c=w(90,80,()=>{});#l=null;constructor(e,t){this.plan=e,this.colors=t;let{wide:n,w:r,horizon:i,scale:a,eye:o,ledgeX:s}=e;this.#n=n?[r*.385,s-26]:[26,s-24],this.#e=n?r*.42:r*.2,this.#t=Math.round(i+o*a/ri)+6}step(e,t,n){let{mouse:r}=e;this.#s+=e.dt*(.75+e.level*.5);let i=Math.max(0,Math.cos(this.#s*2))*14,a=n.air?.at(this.#e,this.#t-12)??{x:0,y:0},[o,s]=this.#n;this.#e>s&&(this.#a=-1),this.#e<o&&(this.#a=1);let c=this.#o.to(this.#a,e.dt),l=this.#a*(3+i)*T(c*this.#a)+T(a.x*.06,-3,3);if(this.#i+=(l-this.#i)*Math.min(1,e.dt*1.1),this.#e+=this.#i*e.dt,this.#l=t.look({x:this.#e,y:this.#t},ri),!this.#l)return;let{x:u,y:d}=this.#l,f=t.height(u+12,d)*.05;this.#r.to(T(f+a.x*.002,-.3,.3),e.dt),Math.abs(this.#i)>3&&t.touch(u+18*c,d,12*e.dt,0),r.release&&Math.hypot(r.x-u,r.y-d)<90&&this.#r.kick(r.release*4)}get#u(){let e=this.#r.value,t=19*this.#o.value;return{x:t+15*e,y:-15+t*e}}light(e){if(!this.#l)return;let{x:t,y:n,scale:r}=this.#l,i=this.#u;e.shine(t+i.x*r,n+(i.y+18)*r,40*r,.8,`warm`),e.shine(t+i.x*r,n+i.y*r,13*r,1.2,`warm`)}draw(e,t,n){let r=this.#c.getContext(`2d`);if(!this.#l||!r)return;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,90,80),r.setTransform(1,0,0,1,42,48),this.#d(r,t,n);let{x:i,y:a,scale:o}=this.#l,s=Math.sin(t.t*1.3)*.7,c=Math.round(i-42*o),l=Math.round(a-48*o+s);e.drawImage(this.#c,c,l,Math.round(90*o),Math.round(80*o))}#d(e,t,n){let{hull:r,trim:i,skin:s,shirt:c,water:l}=this.colors,u=this.#r.value,d=this.#o.value,p=6*Math.sqrt(Math.max(0,1-d*d)),m=(e,t)=>{let n=e*d+T(e/12,-1,1)*p;return[n-t*u,t+n*u]};for(let n=1;n<13;n++){let r=Math.sin(n*.9+t.t*3)*n*.16;if(n%4!=3){let t=Math.max(5,34-n*3.4)*Math.max(.45,Math.abs(d));o(e,r-t/2,2+n,t,1,l)}}let h=(t,n)=>a(e,[m(-25,-6+t),m(-18,t-1),m(-4,t),m(12,t-.6),m(24,-8+t),m(18,2+t),m(-15,3+t)],n),g=N(N(l,r,.35),`#2a1a6a`,.45),_=30*Math.max(.45,Math.abs(d));e.globalAlpha=.75,o(e,-_/2,3,_,1,g);for(let t=0;t<6;t++){let n=_/2+7-t*2;e.globalAlpha=.5-t*.06;for(let r=-n+t%2;r<n;r+=t<2?1:2)o(e,r,4+t,1,1,g)}e.globalAlpha=1,h(-1,n),h(0,r),E(e,...m(-21,-3),...m(-4,1.4),i),E(e,...m(-4,1.4),...m(21,-4),i);let v=Math.sin(this.#s*2)*d,y=Math.sin(this.#s*2),[x,S]=m(-9,-11),C={x:x+v*2.6+1.4*d,y:S-9},w={x:x+6*d+v*3,y:S-7-y*3};E(e,w.x+3*d,w.y-15,x+3*d-v*7,10,n),ni(e,{x:x-d,y:-1},{x,y:S},2.8,1.9,i),ni(e,{x,y:S},C,1.9,2.5,c);let{joint:I,end:D}=b({x:C.x,y:C.y+1},w,6,6,d<0?-1:1);ni(e,C,I,1.2,1,c),ni(e,I,D,1,.7,s),f(e,C.x+1.4*d,C.y-3,1.4,2,s),E(e,C.x+1.4*d-2.5,C.y-5,C.x+1.4*d+2.5,C.y-5,i),E(e,C.x+3*d,C.y-4,C.x+3*d,C.y-2,n),E(e,C.x+2.6*d,C.y,x+2*d,S+4,n);let O=this.#u;E(e,O.x,O.y,...m(19,-6),i),o(e,O.x-1,O.y,2,3,`#ffd9a0`)}},ai=new Float32Array(4096),oi=new Float32Array(65536);function*si(){let e=ai.length,t=Float32Array.from({length:e},F(5));for(let n=0;n<5;n++){let n=new Float32Array(e);for(let r=0;r<e;r++){r%1024==1023&&(yield);let e=r&63,i=r>>6,a=0,o=0;for(let n=-3;n<=3;n++)for(let r=-3;r<=3;r++){let s=Math.exp(-(r*r+n*n)/4);a+=t[(i+n&63)<<6|e+r&63]*s,o+=s}n[r]=t[r]-a/o}yield;let r=Array.from(n.keys()).sort((e,t)=>n[e]-n[t]);t=new Float32Array(e),r.forEach((n,r)=>t[n]=(r+.5)/e)}ai.set(t)}function*ci(){let e=new Float32Array(oi.length),t=F(71);for(let n=0,r=8,i=.5;n<5;n++,r*=2,i*=.55){let n=Float32Array.from({length:r*r},t),a=r/256;for(let t=0;t<256;t++){t%64==0&&(yield);let o=t*a,s=o|0,c=o-s,l=c*c*(3-2*c),u=s*r,d=(s+1)%r*r;for(let o=0;o<256;o++){let s=o*a,c=s|0,f=(c+1)%r,p=s-c,m=p*p*(3-2*p),h=n[u+c]+(n[u+f]-n[u+c])*m,g=n[d+c]+(n[d+f]-n[d+c])*m;e[t*256+o]+=(h+(g-h)*l)*i}}}yield;let n=9,r=0;for(let t of e)n=Math.min(n,t),r=Math.max(r,t);oi.set(e.map(e=>(e-n)/(r-n)))}var li=function*(){return yield*si(),yield*ci(),!0}(),ui=!1;function*di(){for(;!ui;)ui=li.next().done===!0,yield}var Z=(e,t)=>oi[(t&255)<<8|e&255],ea=Uint8Array.from({length:257},(e,t)=>(t/256)**2*255),ta=class{w;h;#e;#t;#n;#r;sky=[.045,.05,.06];constructor(e,t){this.w=e,this.h=t;let n=w(e,t,()=>{}).getContext(`2d`);if(!n)throw Error(`Canvas 2D is not available`);this.#t=n,this.#e=new cn(e,t),this.#n=n.createImageData(e,t),this.#r=new Uint32Array(this.#n.data.buffer)}draw(e,t,n,r,i){let{w:a,h:o}=this,s=Math.round(t),l=Math.round(n),u=this.#e,d=u.pixels;d.fill(0),u.ox=-s,u.oy=-l,i(u);let f=r.filter(e=>e.power>.02).map(e=>({...e,rgb:c(e.color).map(e=>e/255)})),[p,m,h]=this.sky;for(let e=0,t=0;e<o;e++)for(let n=0;n<a;n++,t++){let r=d[t];if(r===0){this.#r[t]=0;continue}let i=(r&255)/255,o=((r>>8&255)-128)/127,c=((r>>16&255)-128)/127,u=Math.sqrt(Math.max(0,1-c*c)),g=e===0||!d[t-a],_=n===0||!d[t-1],v=n===a-1||!d[t+1],y=p*i,b=m*i,x=h*i;for(let t of f){let r=t.x-(n+s),a=t.y-(e+l),o=Math.sqrt(r*r+a*a+t.z*t.z)+.01,d=t.power/(1+(o/t.reach)**2),f=Math.max(0,(c*r+u*t.z)/o),p=r<0?_:v,m=t.z<0&&(p&&(e&7)>1||g&&a<0)?.34:0,h=(i*f*1.8+m)*d;y+=h*t.rgb[0],b+=h*t.rgb[1],x+=h*t.rgb[2]}o>.02&&(y=Math.max(y,o),b=Math.max(b,o*.6),x=Math.max(x,o*.18));let S=(ai[(e+l&63)<<6|n+s&63]-.5)/16,C=e=>ea[Math.max(0,Math.min(16,Math.round((Math.sqrt(Math.min(1,e))+S)*16)))*16];this.#r[t]=(255<<24|C(x)<<16|C(b)<<8|C(y))>>>0}this.#t.putImageData(this.#n,0,0),e.drawImage(this.#t.canvas,s,l)}},na=ln(18,30,e=>{for(let t=0;t<30;t++)for(let n=0;n<18;n++){let r=n-8.5,i=t<7?5.4+t*.42:t<17?8.2-(t-7)*.12:7-(t-17)*.38;if(Math.abs(r)>i)continue;let a=Math.abs(r)>i-2.6&&t>4,o=Math.floor(t/3),s=(n+o*2)%4==0&&t%3>0,c=a?.2:.42+g(n*1.7+t)*.12;s&&!a&&(c=.1),a&&(t+n)%5==0&&(c=.34),t<7&&(c*=t<5?.64:.82),t>20&&(c=.14+(t%3==0?.16:0)),U(e,n,t,1,1,H(c,T(r/i*1.1,-1,1)))}}),ra=class{x;y;state=`perch`;onArm=!1;#e=0;#t=0;#n;#r;#i=`post`;#a=0;#o=0;#s=new p(0,7,.9);#c=new p(0,10,.7);#l=new p(0,14,.75);#u=new p(0,14,.6);#d=new ta(116,104);constructor(e,t){this.#d.sky=t,this.#r=e,this.#n=e,this.x=e.x,this.y=e.y}get wantsArm(){return this.#i===`arm`&&(this.state!==`perch`||this.onArm)}get speed(){return Math.hypot(this.#e,this.#t)}hunt(e){this.#n=e,this.#i=null,this.#a=2.6,this.state===`perch`?this.#f():this.state=`stoop`}call(){this.#i=`arm`,this.state===`perch`&&this.#f()}#f(){this.state=`gather`,this.onArm=!1,this.#a=.34,this.#u.kick(60)}step(e,t,n){let{dt:r,mouse:i}=e;if(this.#a-=r,this.state===`perch`){let a=this.onArm?n:this.#r;this.x+=(a.x-this.x)*Math.min(1,r*18),this.y+=(a.y-this.y)*Math.min(1,r*18);let o=t.at(this.x,this.y);this.#c.to(T((Math.abs(o.x)-95)/160),r);let s=Math.sin(e.t*.37)>.3?1:Math.sin(e.t*.23)>0?-1:.1,c=i.here?T((i.x-this.x)/40,-1,1):s;this.#l.to(c,r),this.#u.to(0,r),i.held&&i.charge>.12?(this.#i=null,this.#f()):this.onArm&&this.#a<-9&&(this.#i=`post`,this.#f());return}if(this.state===`gather`){this.#u.to(5,r),this.#c.to(this.#a<.16?1:.2,r),this.#a<0&&(this.state=`fly`,this.#t=-78,this.#e=Math.sign(this.#n.x-this.x||-1)*34,this.#o=0,this.#a=this.#i?1.5:3);return}if(this.#u.to(0,r),this.#c.to(1,r),i.held){let t=e.t*2.4;this.#n={x:i.x+Math.cos(t)*46,y:i.y+Math.sin(t)*24},this.#i=null,this.#a=1,this.state=`fly`}else!this.#i&&this.#a<0&&(this.#i=this.#a<-40?`arm`:`post`);let a=this.#i===`arm`?n:this.#r,o=this.#i?{x:a.x,y:a.y-5}:this.#n,s=o.x-this.x,c=o.y-this.y,l=Math.hypot(s,c)||1;if(this.#i&&l<5){this.state=`perch`,this.onArm=this.#i===`arm`,this.#a=0,this.#u.kick(70);return}let u=this.state===`stoop`?210:118,d=this.#i?Math.min(u,l*2.1+14):u;!this.#i&&l<12&&(this.state=`fly`,this.#n={x:this.x+this.#e,y:this.y-26});let f=t.at(this.x,this.y),p=this.#i?T(l/70):1,m=s/l*d-this.#e,h=c/l*d-this.#t;this.#e+=(m*2.6+f.x*.9*p)*r,this.#t+=(h*2.6+f.y*.9*p)*r,this.x+=this.#e*r,this.y+=this.#t*r;let g=this.#t<6||this.#i!==null&&l<34;this.#s.to(g?1:.16,r),this.#o+=r*(5.5+this.#s.value*7),this.#l.to(T(s/30,-1,1),r)}draw(e,t,n){let r=this.state===`fly`||this.state===`stoop`;this.#d.draw(e,this.x-58,this.y-62,t,e=>r?this.#h(e):this.#m(e,n))}#p(e,t,n,r,i){for(let i=-7;i<=6;i++)for(let a=-8;a<=8;a++){let o=Math.abs(a),s=o>=4&&o<=8&&i>=-4-(o-3)*.7&&i<=-2-(o-4)*.4,c=(a/6.6)**2+((i-.6)/5)**2<=1;if(!c&&!s)continue;let l=a-r*2.4,u=Math.abs(l),d=Math.hypot(u-2.6,(i-1)*.9),f=d<2.9?.4-d*.05:.18;d>=2.9&&d<3.7&&(f=.05);let p=i-(.2-u*.42);c&&u<6&&p>-2&&p<=-1&&(f=.62),c&&u<6&&p>-1&&p<=0&&(f=.02),U(e,t+a,n+i,1,1,H(f,T(a/6.6,-1,1)))}let a=t+r*2.4;for(let t of[-1,1])t*r>.85||(U(e,a+t*2.6-.5,n,2,2,H(.02)),i||U(e,a+t*2.6-(t>0?.5:-.5),n+1,1,1,H(0,0,.72)));U(e,a,n+1,1,3,H(.16,r)),U(e,a+Math.sign(r),n+3,1,1,H(.1,r))}#m(e,t){let n=this.x,r=this.#u.value,i=this.y+r*.5,a=this.#c.value;if(a>.06)for(let t of[-1,1])for(let r=6;r>=0;r--){let o=r/6,s=1.5-a*(.4+o*1.5),c={x:n+t*(5+a*9*o),y:i-15-a*7*o},l=13+a*(6+o*7),u={x:c.x+t*Math.cos(s)*l,y:c.y+Math.sin(s)*l};J(e,c,u,2.4,1.5,H(r%2?.16:.24,t*.5)),G(e,c.x,c.y-1,u.x,u.y-1,H(.42,t))}e.blit(na,n-9,i-20+r*.7),U(e,n-1,i-2,2,2,H(.08));for(let t of[-1,1]){U(e,n+t*3-1.5,i-3,3,3,H(.4,t*.4));for(let r=-1;r<=1;r++)U(e,n+t*3+r*1.4,i,1,2,H(.5,r))}let o=+(Math.sin(t*.9)>.94);this.#p(e,n+this.#l.value,i-23+r*.9+o,this.#l.value,s(t,5.7)<.14)}#h(e){let{x:t,y:n}=this,r=Math.max(20,this.speed),i=this.#e/r,a=T(this.#t/r,-.6,.8),o=i<0?-1:1,s=1-T(Math.abs(i)*1.5),c=.25+this.#s.value*.85,l=Math.sin(this.#o)*c+.22,u=Math.sin(this.#o-1)*c+.16,d=(r,i)=>{let a=r*(s*15+4),c=-o*(1-s),d={x:t+r*2+o*2,y:n-2},f={x:d.x+a+c*2,y:d.y-l*16-2},p={x:f.x+a*1.2+c*14,y:f.y-u*17+2},m=i?.5:1;for(let t=0;t<13;t++){let n=t/12,i=n<.45,a=i?n/.45:(n-.45)/.55,[o,l]=i?[d,f]:[f,p],h={x:o.x+(l.x-o.x)*a,y:o.y+(l.y-o.y)*a},g=Math.max(0,n-.6)*2.5,_=15-g*5,v={x:h.x+c*(9+n*5)+r*s*g*9,y:h.y+_*(1-g*.35)-u*g*6};J(e,h,v,1.9,1.2,H((t%2?.17:.27)*m,r*.4));let y={x:h.x+(v.x-h.x)*.62,y:h.y+(v.y-h.y)*.62};U(e,y.x-1,y.y,2,1,H(.06))}J(e,d,f,2.6,2,H(.3*m,r*.5)),J(e,f,p,2,.8,H(.3*m,r*.5)),G(e,d.x,d.y-2,f.x,f.y-2,H(.5*m,r))};d(-o,!0);let f={x:t+i*9,y:n+a*7},p={x:t-i*10,y:n-a*7+s*9};q(e,[[p.x-i*8-4*s,p.y+3+s*4],[p.x-i*8+4*s,p.y-2+s*4],[t+2,n-2],[t-2,n+3]],H(.14,-o*.3)),J(e,f,p,4.6,2,H(.3,o*.3));for(let t=.2;t<.9;t+=.18)U(e,f.x+(p.x-f.x)*t,f.y+(p.y-f.y)*t+1,1,2,H(.08));if(this.#i&&r<80)for(let r of[-1,2]){J(e,{x:t+r,y:n+3},{x:t+r+o*4,y:n+10},1.2,.8,H(.4));for(let i of[-1,1,3])G(e,t+r+o*4,n+10,t+r+o*4+i*o,n+13,H(.5))}this.#p(e,f.x+i*2,f.y-1,T(i*1.2,-1,1),!1),d(o,!1)}},ia=8,aa=class{height;ambient;#e;#t;#n;#r;#i;#a;#o;#s;#c;#l=new Map;#u=Array.from({length:7},(e,t)=>new p(0,5.2+t%3*.7,.42));#d=[];constructor(e,t,n){this.height=e,this.ambient=n,this.#i=Math.ceil(e*1.9);let r=()=>{let e=w(this.#i,this.#i,()=>{}).getContext(`2d`);if(!e)throw Error(`Canvas 2D is not available`);return e};this.#t=r(),this.#r=r(),this.#n=this.#t.createImageData(this.#i,this.#i),this.#e=new cn(this.#i,this.#i);let i=(e,t,n)=>Array.from({length:ia},(r,i)=>{let a=i/7;return A(a<.55?N(t,e,a/.55):N(e,n,(a-.55)/.45))});this.#a=i(t,N(t,`#1e1446`,.68),N(t,`#ffe2bc`,.62));let a=N(t,`#2a1f4e`,.72);this.#o=i(a,`#1c1638`,N(a,`#ffd9b8`,.4)),this.#s=i(`#4a2f3c`,`#241930`,`#c98a6a`),this.#c=i(`#b9785c`,`#6a3c4c`,`#ffd2a8`);let o=[this.#a,this.#s,this.#c,this.#o];for(let[e,t]of o.entries())t.forEach((n,r)=>this.#l.set(n,{part:e,deep:t[Math.max(0,r-1)]}))}#f(){let e=this.#i,t=this.#e.pixels;for(let n=t.length-1;n>=e*3;n--){let r=t[n];if(r===0)continue;let i=this.#l.get(r);if(i&&i.part!==0)for(let r=1;r<=3;r++){let a=this.#l.get(t[n-e*r]);if(!a||a.part>=i.part)continue;let o=i.deep;t[n]=r===1?this.#l.get(o)?.deep??o:o;break}}}step(e,t,n){let r=this.height/69,i=Math.min(1,Math.abs(n)/40);this.#u.forEach((a,o)=>{let s=Math.sin(t*4.4-o*.85)*(.7+i*3.4);a.to((T(n*.2,-15,15)+s)*r,e)})}draw(e,t,n,r,i){let a=this.#i,o=Math.round(a-this.height*.14),s=Math.round(n.x-a/2),c=Math.round(n.y)-o,l=this.#e;l.pixels.fill(0),l.ox=-s,l.oy=-c,this.#d=r.filter(e=>e.power>.02).map(e=>{let n=e.x-t.chest.x,r=e.y-t.chest.y,i=Math.hypot(n,r,e.z)||1,a=e.power/(1+(i/e.reach)**2);return{x:n/i,y:r/i,z:e.z/i,share:a}}),this.#m(t),this.#g(t),this.#_(t),this.#y(t),this.#f(),this.#b(r),this.#t.putImageData(this.#n,0,0);let u=r.find(e=>e.z<0);if(i&&u){let t=this.#r;t.globalCompositeOperation=`source-over`,t.clearRect(0,0,a,a),t.drawImage(this.#t.canvas,0,0),t.globalCompositeOperation=`source-in`,t.fillStyle=`#2c2358`,t.fillRect(0,0,a,a);let r=T((n.x-u.x)/60,-1.3,1.3);e.save(),e.globalAlpha=.42,e.transform(1,0,-r,-.17,n.x+r*-1,n.y+1),e.drawImage(t.canvas,-a/2,-o),e.restore()}e.drawImage(this.#t.canvas,s,c)}#p(e,t,n=1){let{x:r,y:i=0}=t,a=t.z??Math.sqrt(Math.max(0,1-r*r-i*i)),o=this.ambient*.62;for(let e of this.#d)o+=e.share*Math.max(0,r*e.x+i*e.y+a*e.z)*.62;let s=T(Math.sqrt(o)*n);return e[Math.round(s*7)]}#m(e){let t=this.height,n=this.#e;for(let[r,i,a]of[[e.hipL,e.kneeL,e.footL],[e.hipR,e.kneeR,e.footR]]){let o=this.#p(this.#o,{x:-.2});J(n,r,i,t*.046,t*.036,o),J(n,i,a,t*.036,t*.027,o),G(n,i.x,i.y,a.x,a.y-1,this.#p(this.#o,{x:-.75},1.1)),G(n,i.x+t*.022,i.y,a.x+t*.017,a.y,this.#p(this.#o,{x:.9},.5));let s=a.x<e.hip.x?-1:1;q(n,[[a.x-t*.03,a.y-1],[a.x+t*.03,a.y-1],[a.x+t*(.032+s*.026),a.y+t*.03],[a.x-t*(.032-s*.026),a.y+t*.03]],this.#o[1]),U(n,a.x-t*.02,a.y,t*.03,1,this.#o[4])}}#h(e){let t=T((e.hip.x-(e.footL.x+e.footR.x)/2)/(this.height*.03),-1,1);return{x:l(e.chest.x,e.hip.x,.66),y:l(e.chest.y,e.hip.y,.66),half:this.height*.083,load:t,tilt:-t*this.height*.014}}#g(e){let t=this.height,n=this.#e,r=this.#h(e),i=e.hip.y+t*.035,a=l((e.kneeL.y+e.kneeR.y)/2,(e.footL.y+e.footR.y)/2,.06),o=l(e.hip.x,(e.kneeL.x+e.kneeR.x)/2,.6),s=this.#u.map((n,s)=>{let c=s/6*2-1,l=n.value;return{u:c,a:{x:r.x+c*r.half,y:r.y+c*r.tilt},b:{x:e.hip.x+c*t*.1+l*.12,y:i+c*r.tilt},c:{x:o+c*t*.122+l,y:a-Math.abs(l)*.24+(1-c*c)*t*.018}}}),[c,u]=[s[2],s[4]];q(n,[[c.b.x,c.b.y],[u.b.x,u.b.y],[u.c.x,u.c.y-t*.03],[c.c.x,c.c.y-t*.03]],this.#a[0]);let d=T(Math.abs(this.#u[3].value)/t,.02,.09)*t;for(let e=0;e<6;e++){let[r,i]=[s[e],s[e+1]],a=(r.u+i.u)/2,o=(e%2?.42:-.34)+T((i.c.x-r.c.x-t*.041)/t,-.3,.3),c=e===3?d*.5:0,l=e===2?d*.5:0,u=this.#p(this.#a,{x:T(a*.8+o*.45,-.95,.95)}),f=this.#p(this.#a,{x:T(a*.75+o,-.95,.95),y:.1});q(n,[[r.a.x,r.a.y],[i.a.x,i.a.y],[i.b.x,i.b.y],[r.b.x,r.b.y]],u),q(n,[[r.b.x,r.b.y-1],[i.b.x,i.b.y-1],[i.c.x-l,i.c.y],[r.c.x+c,r.c.y]],f),e>0&&e!==3&&q(n,[[r.a.x,r.a.y+t*.03],[r.c.x+t*.017,r.c.y],[r.c.x-.5,r.c.y]],this.#p(this.#a,{x:.9},.55)),G(n,r.c.x+c,r.c.y,i.c.x-l,i.c.y,this.#a[1])}}#_(e){let t=this.height,n=this.#e,r=this.#h(e),[i,a]=e.shoulderL.x<e.shoulderR.x?[e.shoulderL,e.shoulderR]:[e.shoulderR,e.shoulderL],o=r.load*t*.012,s=(i.x+a.x)/2,c=Math.max(t*.112,(a.x-i.x)/2),u=[s-c,i.y-o],d=[s+c,a.y+o],f=[e.neck.x,e.neck.y-t*.008],p=[r.x,r.y],m=[r.x-r.half,r.y-r.tilt],h=[r.x+r.half,r.y+r.tilt],g=l(f[1],p[1],.4),_=[l(f[0],p[0],.4),g],v=t*.07,y=(e,t,r=1)=>q(n,e,this.#p(this.#a,t,r));y([f,u,[u[0]+t*.008,u[1]+v],_],{x:-.42,y:-.45}),y([f,d,[d[0]-t*.008,d[1]+v],_],{x:.42,y:-.45}),y([[u[0]+t*.008,u[1]+v],_,p,m],{x:-.5,y:.12}),y([[d[0]-t*.008,d[1]+v],_,p,h],{x:.5,y:.12});for(let[e,r,i]of[[-1,u[0]+t*.02,u[1]+v],[1,d[0]-t*.02,d[1]+v]])q(n,[[r,i],[r-e*t*.052,i+t*.07],[r-e*t*.03,i+t*.085]],this.#p(this.#a,{x:e*.8},.66));G(n,f[0],f[1]+1,_[0],_[1],this.#a[1]),G(n,_[0],_[1],p[0],p[1],this.#a[1]);let b=t*.034;q(n,[[m[0],m[1]-b/2],[h[0],h[1]-b/2],[h[0],h[1]+b/2],[m[0],m[1]+b/2]],this.#p(this.#a,{x:-.1},.62)),G(n,m[0],m[1]-b/2,h[0],h[1]-b/2,this.#a[6]);for(let e of[-1,1])U(n,p[0]+e*t*.035,p[1]+e*r.tilt*.5,1,1,this.#a[7]);for(let[n,r]of[[{x:u[0]+t*.012,y:u[1]+t*.022},i===e.shoulderL?e.handL:e.handR],[{x:d[0]-t*.012,y:d[1]+t*.022},i===e.shoulderL?e.handR:e.handL]])this.#v(n,r,n.x<s?-1:1)}#v(e,t,n){let r=this.height,i=this.#e,a=Math.hypot(t.x-e.x,t.y-e.y),o=T(a*.512,r*.12,r*.17),{joint:s,end:c}=b(e,t,o,o,n),u=this.#p(this.#a,{x:n*.45});W(i,e.x,e.y,r*.036,r*.036,u),J(i,e,s,r*.037,r*.031,u),J(i,s,c,r*.031,r*.025,u);let d=(e,t,n,r,a)=>{let o=Math.hypot(t.x-e.x,t.y-e.y)||1,s=r*(Math.abs(t.y-e.y)/o)*n;G(i,e.x+s,e.y,t.x+s*.8,t.y,this.#p(this.#a,{x:r*.92},a),2)};d(e,s,r*.026,1,.6),d(s,c,r*.02,1,.6);for(let t of[.82,1.14]){let a=t<1?{x:l(e.x,s.x,t),y:l(e.y,s.y,t)}:{x:l(s.x,c.x,t-1),y:l(s.y,c.y,t-1)};G(i,a.x-r*.02,a.y+n,a.x+r*.018,a.y-n,this.#a[1])}let f=(c.x-s.x)/o,p=(c.y-s.y)/o;J(i,c,{x:c.x+f*r*.035,y:c.y+p*r*.035},r*.017,r*.013,this.#p(this.#c,{x:n*.3})),J(i,{x:c.x-f*r*.026,y:c.y-p*r*.026},c,r*.029,r*.029,this.#p(this.#a,{x:n*.2},.72))}#y(e){let t=this.height,n=this.#e,{head:r,neck:i,crown:a}=e,o=l(r.x,a.x,.45),s=l(r.y,a.y,.45),c=this.#p(this.#c,{x:-.3});J(n,i,r,t*.025,t*.024,this.#p(this.#c,{x:.2},.8)),W(n,o,s+t*.004,t*.047,t*.06,c);for(let e of[-1,1])U(n,o+e*t*.05-1,s+1,2,t*.03,c);let u=this.#p(this.#s,{x:.1});W(n,o,s-t*.012,t*.052,t*.052,u),U(n,o-t*.034,s+t*.012,t*.068,t*.026,u);let d=this.#u[1].value*.12;q(n,[[o-t*.046,s-t*.03],[o-t*.02+d,s-t*.077],[o+t*.036+d,s-t*.072],[o+t*.05,s-t*.02]],this.#p(this.#s,{x:-.2,y:-.6}));for(let e of[-.6,0,.6])G(n,o+e*t*.034+d,s-t*.066,o+e*t*.044,s-t*.012,this.#s[e===0?1:5]);let f=this.#p(this.#a,{x:-.3,y:-.2});q(n,[[i.x-t*.05,i.y-t*.03],[i.x+t*.05,i.y-t*.03],[i.x+t*.062,i.y+t*.024],[i.x-t*.062,i.y+t*.024]],f),G(n,i.x,i.y-t*.03,i.x,i.y+t*.02,this.#a[1])}#b(e){let t=this.#i,n=this.#e.pixels,r=new Uint32Array(this.#n.data.buffer),i=e.find(e=>e.z<0),a=t/2-this.#e.ox,o=i&&i.x>a?1:-1,[s,c,l]=i?[1,3,5].map(e=>parseInt(i.color.slice(e,e+2),16)):[0,0,0],u=i?T(.55+i.power*.09):0;for(let e=1,i=t;e<t;e++)for(let a=0;a<t;a++,i++){let a=n[i];if(a===0){r[i]=0;continue}let d=e<t*.72?1:.6,f=n[i+o]===0?d:n[i+o*2]===0?d*.36:0,p=n[i-t]===0?.55:0,m=Math.max(f,p)*u;if(m===0){r[i]=a;continue}let h=(a&255)*(1-m)+s*m,g=(a>>8&255)*(1-m)+c*m,_=(a>>16&255)*(1-m)+l*m;r[i]=(255<<24|_<<16|g<<8|h)>>>0}}},oa=9,sa=class{body;#e;#t=new ti;#n;#r;#i=7;#a=new p(0,5,.75);#o=new p(0,2.6,.95);#s=new p(0,1.8,.9);#c=new p(-1,1.7,.9);#l=new p(0,7,.45);#u=new p(0,1.6,.8);#d={...te};#f=0;constructor(e,t,n,r,i){this.#e=new aa(n,r,i),this.body=new M({x:e,foot:t,height:n,outfit:`coat`,cloth:r,seed:2}),this.#r=e,this.#n=new _(oa,1,n*.052,{x:e,y:t-n},e=>e===0)}get chest(){return this.body.bones.chest}get hand(){return this.body.bones.handR}recoil(e){this.#l.kick(e)}step(e,t,n){let{body:r}=this,{dt:i,t:a}=e;if(this.#i-=i,this.#i<0){let[e,t]=n.range;this.#r=e+g(a*3.1)*(t-e),this.#i=11+g(a*1.7)*14,this.#c.to(this.#c.value>0?-1:1,0)}this.#a.to(+!!n.arm,i);let o=!n.arm&&!n.awe&&Math.sin(a*.071+3.4)>.72;this.#o.to(+!!o,i);let s=t.at(r.x,r.foot-r.height*.6);this.#c.to(Math.sin(a*.19)>0?1:-1,i),this.#l.to(0,i),this.#u.to(+(n.gravity<.2),i);let c=n.awe;this.#f=n.reach,this.#s.to(c?T((r.foot-r.height-c.y)/160):0,i);let l=e=>this.#p(e,a,T(s.x/130,-1,1),c),u=n.arm||o,d={...e.mouse,release:0},f=this.#t;f.t=t.t,f.base=T(t.base,-26,26)*.6,f.gust=t.gust*.45,f.lift=t.lift*.5-this.#u.value*40,f.ride(e.flow);let p={...e,mouse:d,flow:f};r.update(p,0,l,{attention:n.arm?.2:.75,goalX:u||n.reach>.05?r.x:this.#r}),this.#e.step(i,a,f.at(r.x,r.foot-r.height*.3).x*1.6);let{neck:m,chest:h}=r.bones;this.#n.pin(0,0,m.x+1,m.y+(h.y-m.y)*.3),this.#n.step(i,t,{gravity:130*n.gravity,drag:.96,wind:5});for(let e=1;e<oa;e++){let t=Math.sin(a*(7+Math.abs(s.x)*.03)-e*1.05);this.#n.at(e,0).y+=t*e*Math.min(4,1+Math.abs(s.x)*.03)*i*.7}}#p(e,t,n,r){let i=Math.sin(t*1.25)*.004,a=this.#c.value,o=this.#d;Object.assign(o,te,{hipX:a*.036,hipY:.478+i,leanX:-a*.045-n*.09+this.#l.value,leanZ:.03,yaw:-.22+a*.1,twist:a*.09,nod:.3,footLX:-.06,footRX:.075,footLZ:.05,leftX:-.02,leftY:-.25,leftZ:.1,rightX:.03,rightY:-.3,rightZ:.04}),r&&(o.nod-=this.#s.value*1.1,o.look+=T((r.x-this.body.x)/160,-1,1),o.leanZ-=this.#s.value*.1);let s=T(this.#o.value);if(s>.01){let e={...o,hipY:.27,leanZ:.32,footLZ:.2,footRZ:-.2,nod:.75};e.footRY=.03,e.rightX=-.02,e.rightY=-.27,e.rightZ=.2,ee(o,e,s)}let c=this.#a.value;o.rightX+=(.25-o.rightX)*c,o.rightY+=(.02-o.rightY)*c,o.rightZ+=(.12-o.rightZ)*c;let l=this.#f;o.leftX+=(-.05-o.leftX)*l,o.leftY+=(.33-o.leftY)*l,o.leftZ+=(.04-o.leftZ)*l,o.nod-=l*.5;let u=this.#u.value*(1-l);o.hipY+=u*(.012+Math.sin(t*.8)*.01),o.leftY+=u*.09,o.leftX-=u*.1,Object.assign(e,o)}draw(e,t,n,r=!0){let{bones:i,x:a,foot:o}=this.body;this.#m(e,o),this.#e.draw(e,i,{x:a,y:o},t,r),this.#h(e,t,n)}#m(e,t){let{footL:n,footR:r}=this.body.bones;e.fillStyle=`#3a2470`;let i=Math.round((n.x+r.x)/2),a=Math.round(this.body.height*.34),o=T(1-(t-2-Math.max(n.y,r.y))/8);for(let n=-4;n<=5;n++)for(let r=-a;r<=a;r++){let s=Math.hypot(r/a,n/5.5);s>=1||s>.6&&(r+n+i)%2!=0||(e.globalAlpha=(s>.6?.5:.44)*o,e.fillRect(i+r,t+1+n,1,1))}for(let i of[n,r]){let n=T(1-(t-2-i.y)/5),r=Math.round(i.x),a=Math.round(Math.max(i.y,t-4))+4;e.globalAlpha=.58*n,e.fillRect(r-4,a-1,9,2),e.globalAlpha=.36*n;for(let t=-2;t<=2;t++){let n=t===0?10:Math.abs(t)===1?8:5;for(let i=-n;i<=n;i++)!(i>=-4&&i<=4&&(t===0||t===-1))&&(i+t+r+a)%2==0&&e.fillRect(r+i,a+t,1,1)}}e.globalAlpha=1}#h(e,t,n){let{neck:r}=this.body.bones,i=this.body.height,o=t.reduce((e,t)=>{let n=Math.hypot(t.x-r.x,t.y-r.y,t.z);return e+t.power/(1+(n/t.reach)**2)},0),s=N(n,`#fff0dc`,T(o*.12,0,.35)),c=N(`#3a1c50`,n,.6),l=i*.034;E(e,r.x-i*.05,r.y+1,r.x+i*.05,r.y+2,c,2),E(e,r.x-i*.05,r.y,r.x+i*.045,r.y+1,s);for(let t=0;t<8;t++){let n=this.#n.at(t,0),r=this.#n.at(t+1,0),i=Math.hypot(r.x-n.x,r.y-n.y)||1,o=-(r.y-n.y)/i,u=(r.x-n.x)/i,d=l*(1-t/oa)+.5,f=l*(1-(t+1)/oa)+.5,p=u>0?1:-1;a(e,[[n.x+o*d,n.y+u*d],[r.x+o*f,r.y+u*f],[r.x-o*f,r.y-u*f],[n.x-o*d,n.y-u*d]],Math.abs(o)>.75?N(s,c,.5):s),E(e,n.x+o*d*p,n.y+u*d*p,r.x+o*f*p,r.y+u*f*p,c)}}},Q={wall:0,plaster:1,tile:2,sky:3,act:4,stone:5,bloom:6,water:7},ca=`
const float WALL = 0., SKY = 3., ACT = 4., STONE = 5., BLOOM = 6., WATER = 7.;
uniform sampler2D noise, blue;
float grain(vec2 p){ return textureLod(noise, (p + .5) / 256., 0.).r; }
float threshold(ivec2 p){ return texelFetch(blue, p & 63, 0).r; }
vec2 light(vec4 v){ return vec2(v.r * 1.4, v.g * 4. - 2.); }
vec4 pack(float c, float e, float hue, int flags){
  return vec4(clamp(c / 1.4, 0., 1.), clamp(e * .25 + .5, 0., 1.), hue / 255., float(flags) / 255.); }
int flags(vec4 v){ return int(v.a * 255. + .5); }
float hueOf(vec4 v){ return floor(v.b * 255. + .5); }
`,la=`#version 300 es
layout(location = 0) in vec4 place; layout(location = 1) in vec4 skin; layout(location = 2) in vec4 grid;
uniform vec4 size, eye; uniform vec2 lens; uniform float mirror;
out vec2 at; out float high; flat out vec4 kin; flat out vec4 cell;
void main(){
  float w = place.z - eye.z;
  float x = size.w * w + place.x * lens.x - eye.x;
  float y = (size.z + eye.w) * w + (lens.y - place.y * mirror) * lens.x - eye.y;
  at = vec2(place.w, grid.w); high = abs(place.y); kin = skin; cell = grid;
  gl_Position = vec4(x / size.x * 2. - w, y / size.y * 2. - w, w * 1.0047 - .2805, w);
}`,ua=`#version 300 es
precision highp float; precision highp int;
layout(location = 0) out vec4 lit; layout(location = 1) out vec4 face;
in vec2 at; in float high; flat in vec4 kin; flat in vec4 cell;
uniform vec4 size, eye, key, tone; uniform vec2 lens; uniform float mirror, fog;
${ca}
float chance(int a, int b, int c){
  int n = (a * 374761393) ^ (b * 668265263) ^ (c * 2147483647);
  n = (n ^ int(uint(n) >> 13)) * 1274126177;
  return float(uint(n ^ int(uint(n) >> 16))) / 4294967296.; }
float soft(vec2 p){ return texture(noise, p / 256.).r; }
void main(){
  ivec2 P = ivec2(gl_FragCoord.xy);
  float z = 1. / gl_FragCoord.w;
  int kind = int(kin.y); int id = int(kin.z); float awake = kin.w;
  float a = at.x / cell.x, b = at.y / cell.y;
  int column = int(floor(a)), storey = int(floor(b));
  float fa = fract(a), fb = fract(b);
  float tall = cell.y * lens.x / z;
  float stain = soft(vec2(at.x * 190. + kin.z * 37., at.y * 46. + kin.z * 11.));
  float rough = soft(vec2(at.x * 700. + kin.z * 5., at.y * 700.));
  float albedo = .34 + stain * .34 + rough * .12, glow = 0., n = kin.x;
  bool slot = kind == 0 ? fa > .2 && fa < .82 && fb > .26 && fb < .8
    : kind == 1 ? fb > .38 && fb < .82
    : kind == 2 ? fa > .34 && fa < .68 && storey % 9 != 0
    : kind == 3 ? chance(column, storey, id) > .9 && fa > .2 && fa < .8 && fb > .3 && fb < .6
    : kind == 4 && fa > .12 && fa < .9 && fb > .12;
  // Far storeys are thinner than a pixel: they melt into their average instead of crawling.
  float clear = smoothstep(.7, 2.4, tall);
  if (slot) {
    albedo *= mix(.72, .32, clear);
    float run = chance(column / 5, storey, id), own = chance(column, storey, id + 7);
    bool on = kind == 1 || kind == 4 ? run < awake * .34 && own < .8 : own < awake * .3;
    if (on) glow = (.34 + own * .9) * min(1., .42 + tall * .09);
    else if (tall > 5. && fa < .34) n = clamp(n + .3, -1., 1.);
  } else if (tall > 3.) {
    if (kind == 3) {
      if (fa < .1) albedo *= .62; else if (fa < .18) albedo *= 1.25;
      if (storey % 3 == 0) albedo *= fb < .14 ? 1.4 : fb < .5 ? .78 : 1.;
    }
    if (fb < .12) albedo *= 1.35;
    if (column % 7 == 0 && kind != 3) albedo *= .62;
  }
  if (storey % 14 == 0 && fb < .6) albedo *= mix(1., 1.5, clear);
  if (storey % 14 == 13 && fb > .5) albedo *= mix(1., .5, clear);

  bool wet = mirror < 0.;
  float sea = size.z + eye.w, y = float(P.y);
  float dx = key.x - float(P.x), dy = key.y - (wet ? 2. * sea - y : y) + eye.w;
  float spread = 1. / (1. + (dx * dx + dy * dy) / (key.z * key.z));
  float thick = 1. - exp(-max(0., z - 1.) * (.05 + fog * .16) * (.35 + exp(-high * .7)));
  float facing = n * dx > 0. ? abs(n) : 0.;
  // Streets are deep: less of the sky reaches the foot of a wall.
  float buried = .7 + .3 * min(1., high * .9);
  // Where two faces meet, the open sky reaches neither: foot of the wall, head of the window.
  float foot = high * lens.x / z, near = smoothstep(18., 5., z);
  float shut = max(.62 * exp(-foot / 3.), .6 * exp(-pow(high / .3, 1.5))) * near;
  // The piers of the elevated line vanish into the shade of its deck, .42 up.
  if (kind == 5 && high < .42) shut = max(shut, .68 * exp(-(.42 - high) / .13) * near);
  if (slot && glow == 0. && kind != 3) {
    float lintel = (kind == 0 ? .8 : kind == 1 ? .82 : 1.) - fb;
    shut = max(shut, .66 * smoothstep(2.6, .6, lintel * tall) * smoothstep(5., 9., tall));
  }
  float c = albedo * buried * (tone.x + facing * key.w * (.42 + spread * 1.1));
  float air = tone.y + key.w * spread * .22, dim = wet ? .86 : 1.;
  c = (c + (air - c) * thick) * dim;
  float hue = thick > .15 + threshold(P) * .95 ? SKY : kind == 5 ? STONE : floor(chance(id, 3, 11) * 3.);
  int mark = int(cell.z);
  lit = pack(c, glow * (1. - thick * .72) * dim, hue, 1 | (mark & 1) << 1 | (wet ? 4 : (mark & 2) << 2));
  // Depth goes along in octaves, for the shade that near walls throw on each other.
  face = vec4(albedo * .6, n * .5 + .5, clamp((log2(z) + 2.) / 7.5, 0., 1.), 1. - shut);
}`,da=`${ca}
uniform sampler2D town, face, act, flower, over, mist, shaft, lamps;
uniform vec4 size, eye, key, tone, sun, role, bud; uniform vec4 rest;
float sky(vec2 p){
  vec2 q = p / 4.;
  float wide = size.x / 4. + 3., tall = size.z / 4. + 3., drift = sun.z, t = sun.w;
  float depth = .8 + q.y / tall * 1.9;
  float x = (q.x - wide * .6) * depth, y = q.y * depth * 2.6;
  float warp = grain(vec2(x * .6 + drift * .5 + 90., y * .5 + t * .5)) * 34.;
  float a = grain(vec2(x * .8 + drift + warp + 500., y + warp * .6));
  float b = grain(vec2(x * 2.1 + drift * 1.7 + 70., y * 2.6 - warp));
  float cloud = clamp((a * .7 + b * .3 - .66 + sun.y * .36) * 3.4, 0., 1.);
  float d = distance(p, key.xy);
  float v = mix(tone.w, tone.z, pow(clamp(p.y / size.z, 0., 1.), 1.5))
    + key.w * .42 / (1. + d * d / (key.z * key.z) * 2.4);
  if (d < sun.x + 1.) v = mix(1.05 - pow(d / sun.x, 5.) * .12, v, clamp(d - sun.x + .5, 0., 1.));
  // Thin cloud scatters the light behind it, thick cloud keeps a soft underside.
  return v + (min(.92, tone.z + .16) - v) * cloud * .7 + cloud * (1. - cloud) * .28;
}
// How much of the sky the nearer walls around a pixel take from it. Far or detached ones take none.
// Two scales: a tight line where they touch, and a broad pool around large shapes.
vec2 closed(ivec2 P, float own, bool wet){
  float z = exp2(own * 7.5 - 2.); vec2 sum = vec2(0.);
  if (z > 18.) return sum;
  float tight = clamp(6. / z, 1., 4.), broad = clamp(64. / z, 5., 34.), turn = threshold(P) * .785;
  ivec2 last = ivec2(size.xy) - 1;
  for (int i = 0; i < 12; i++) {
    bool line_ = i < 4;
    float a = line_ ? float(i) * 1.571 + .4 : float(i) * .785 + turn;
    float r = line_ ? tight : broad * ((i & 1) == 0 ? 1. : .5);
    ivec2 at = clamp(P + ivec2(round(vec2(cos(a), sin(a)) * r)), ivec2(0), last);
    int mark = flags(texelFetch(town, at, 0));
    if ((mark & 1) == 0 || ((mark & 4) != 0) != wet) continue;
    float step_ = (own - texelFetch(face, at, 0).b) * 7.5;
    float held = smoothstep(.03, .09, step_) * smoothstep(1.1, .5, step_);
    if (line_) sum.x += held; else sum.y += held;
  }
  return min(vec2(1.), sum / vec2(2., 2.8)) * smoothstep(18., 7., z);
}
void main(){
  ivec2 P = ivec2(q * size.xy);
  vec2 p = vec2(P);
  float horizon = size.z, vanish = size.w, sea = horizon + eye.w;
  float row = clamp(p.y - eye.w, 0., size.y - 1.);
  bool under = row > horizon;
  float up = clamp(under ? 2. * horizon - row : row, 0., horizon + 1.);
  vec4 wall = texelFetch(town, P, 0);
  int mark = flags(wall);
  bool solid = (mark & 1) != 0, near = (mark & 2) != 0;
  // Above the weather, rolling cloud replaces all light down here: no need to work it out.
  bool veiled = p.y > sea && rest.y > .5;
  float c, e = 0., hue, shut = 0.; bool wet = under, open = false, before = false;
  vec4 seen = vec4(0.); bool below = false;
  if (role.x > 0.) {
    float s = role.x / max(.12, role.x - eye.z);
    vec2 a = floor(vec2(vanish, horizon) + (p - vec2(vanish, sea) + eye.xy / role.x) / s + .5);
    below = a.y > role.y;
    if (below) a.y = 2. * role.y - a.y;
    if (a.y >= 0.) seen = texelFetch(act, ivec2(clamp(a, vec2(0.), size.xy - 1.)), 0);
  }
  if (seen.a > 0. && (role.z > .5 ? !below || !near || (mark & 4) != 0 : !near)) {
    float normal = (seen.b * 255. - 128.) / 127.;
    vec2 d = key.xy - vec2(p.x, below ? 2. * sea - p.y : p.y);
    float spread = 1. / (1. + dot(d, d) / (key.z * key.z));
    float facing = normal * d.x > 0. ? abs(normal) : 0.;
    float body = seen.r * (.3 + tone.x * 1.15 + facing * key.w * (.3 + spread * .6));
    c = body + (tone.y - body) * role.w;
    e = (seen.g * 255. - 128.) / 127.;
    hue = ACT;
    if (below) c *= .8; else { wet = false; before = true; }
  } else if (solid) {
    vec2 v = light(wall);
    c = v.x; e = v.y; hue = hueOf(wall);
    wet = (mark & 4) != 0;
    vec4 skin = texelFetch(face, P, 0);
    // A face in the sun keeps more of its light, and a lit window all of it.
    float sunny = clamp((skin.g * 2. - 1.) * sign(key.x - p.x), 0., 1.);
    vec2 held = veiled ? vec2(0.) : closed(P, skin.b, wet);
    shut = max(1. - skin.a, max(.5 * held.x, .62 * held.y));
    shut *= (1. - sunny * .45) * (1. - min(1., abs(e) * 2.5));
  } else {
    c = veiled ? 0. : sky(vec2(p.x, under ? up : p.y - eye.w)); hue = SKY; open = true;
    float high = rest.x * horizon * .72 - up;
    if (rest.x > .01 && high > 0. && high < horizon) {
      // The upper city is the far side of the same streets, seen upside down.
      float x = size.x + 29. - p.x;
      if (x > size.x - 1.) x = 2. * (size.x - 1.) - x;
      vec4 roof = texelFetch(town, ivec2(x, clamp(high + eye.w, 0., size.y - 1.)), 0);
      if ((flags(roof) & 5) == 1) { vec2 v = light(roof); c = v.x; e = v.y; hue = hueOf(roof); open = false; }
    }
  }
  if (bud.w > 1.) {
    bool wetBud = p.y > bud.y;
    vec2 f = vec2((p.x - bud.x) / bud.z + 110., bud.w - abs(p.y - bud.y) / bud.z);
    if (f.x >= 0. && f.x < 220. && f.y >= 0. && f.y < 118. && !(wetBud && rest.y > .5)) {
      vec4 petal = texelFetch(flower, ivec2(f), 0);
      if (petal.a > 0.) {
        float facing = max(0., (petal.b * 255. - 128.) / 127. * sign(key.x - p.x));
        c = petal.r * (.62 + facing * .4) * (wetBud ? .85 : 1.);
        e = (petal.g * 255. - 128.) / 127.;
        hue = BLOOM; shut = 0.; wet = wetBud; open = false; before = !wetBud;
      }
    }
  }
  float b = threshold(P);
  float m = texture(mist, (p / 4. + .5) / vec2(textureSize(mist, 0))).r;
  float ray = texture(shaft, (p / 8. + .5) / vec2(textureSize(shaft, 0))).r * 2.;
  float dx = key.x - p.x;
  float haze = tone.y + key.w * ray * (.06 + .3 / (1. + dx * dx / (key.z * key.z * 2.)));
  c += (haze - c) * m; e *= 1. - m * .55;
  if (m > b && hue != ACT) hue = SKY;
  // The letters hang far down the street, so thick air drifts across their feet.
  if (m > .2 + b * .9) before = true;
  if (!under) c += ray * key.w * .045;

  vec4 extra = texelFetch(over, P, 0);
  // What glows far away passes behind the performers.
  bool hidden = hue == ACT && !below && (extra.a > .3 && extra.a < .45 || extra.a > .9 && extra.a < .97);
  if (hidden) {} else if (extra.a > .9) { vec2 v = light(extra); c = v.x; e = v.y; hue = hueOf(extra); shut = 0.; open = false; }
  else if (extra.a > .1) { vec2 v = light(extra); c = max(c, v.x); if (abs(v.y) > abs(e)) e = v.y; }

  vec4 skin = texelFetch(face, P, 0);
  float albedo = skin.r / .6, normal = skin.g * 2. - 1.;
  for (int i = 0; i < int(rest.z); i++) {
    vec4 l = texelFetch(lamps, ivec2(i, 0), 0), k = texelFetch(lamps, ivec2(i, 1), 0), g = texelFetch(lamps, ivec2(i, 2), 0);
    vec2 d = p - l.xy; float add = 0.;
    if (g.x < .5) {
      float edge = 1. - dot(d, d) / (l.z * l.z);
      if (edge <= 0.) continue;
      float rise = l.z * .34, far = sqrt(dot(d, d) + rise * rise);
      float turned = solid ? max(0., (rise * (1. - abs(normal)) - d.x * normal * 1.2) / far) : 0.;
      add = edge * edge * (albedo * turned * 1.5 + m * .3 + (wet ? .07 : .01));
    } else {
      float along = dot(d, k.xy), share = along / l.z;
      if (along < 0. || share > 1.) continue;
      float off = abs(d.y * k.x - d.x * k.y) / (k.z + (k.w - k.z) * share);
      if (off >= 1.) continue;
      add = pow(1. - off * off, 2.) * pow(1. - share, 1.4) * (.55 + m * 1.4) * (.4 + .6 / (1. + share * 5.));
    }
    if (g.y == 0.) c += add * l.w; else e += add * l.w * g.y;
  }
  color = pack(c, e, hue, (wet ? 1 : 0) | (open && !under ? 2 : 0) | (before ? 4 : 0) | int(clamp(shut * (1. - m * .5), 0., 1.) * 31. + b) << 3);
}`,eo=`${ca}
uniform sampler2D scene; uniform vec4 size, key; uniform vec2 grid;
void main(){
  vec2 p = q * grid, way = (key.xy / 8. - p) / 14.; float sum = 0.;
  for (float s = 1.; s <= 14.; s++) {
    vec2 at = (p + way * s) * 8.;
    if (at.x < 0. || at.y < 0. || at.x >= size.x || at.y >= size.y) { sum += .4; continue; }
    vec4 v = texelFetch(scene, ivec2(at), 0);
    if ((flags(v) & 2) != 0) sum += .35 + min(1., light(v).x * 2.4);
  }
  sum /= 14.; color = vec4(sum * sum * .5, 0., 0., 1.);
}`,to=`${ca}
uniform sampler2D scene, stone, shape, vines, ripple, table;
uniform vec4 size, eye, key, tone, hand, lens; uniform vec4 rest, stir;
float billow(vec2 p){ return grain(p) * .62 + grain(vec2(p.x * 2.7 + 40., p.y * 2.7)) * .28 + grain(vec2(p.x * 6.1, p.y * 6.1 + 90.)) * .1; }
float tide(ivec2 p){ return texelFetch(ripple, clamp(p, ivec2(0), textureSize(ripple, 0) - 1), 0).r; }
float still(float row, float x){ return texelFetch(noise, ivec2(int(floor(x)) & 255, int(floor(row)) & 255), 0).r - .5; }
float fold(float v, float n){ return clamp(v > n - 1. ? 2. * (n - 1.) - v : v, 0., n - 1.); }
void main(){
  ivec2 P = ivec2(q * vec2(size.x, size.y * 2.));
  bool layer = P.y >= int(size.y);
  if (layer) P.y -= int(size.y);
  vec2 p = vec2(P);
  float b = threshold(P), t = rest.x, sea = size.z + eye.w, d = p.y - sea;
  vec4 raw = texelFetch(scene, P, 0); int mark = flags(raw); vec2 v = light(raw);
  float c = v.x, e = v.y, hue = hueOf(raw), shut = float(mark >> 3) / 31.; bool before = (mark & 4) != 0;

  vec2 at = floor((p - lens.xy) / lens.z + .5);
  ivec2 F = ivec2(fold(at.x, size.x), fold(at.y, size.y));
  // Past its end the wall goes on as plain panels: mirrored whole, its sign would show twice.
  float over = at.x - size.x + 1., plain = size.x > 500. ? 12. : 3.;
  if (over > 0. && float(F.y) < lens.w) F.x = int(size.x - 1. - abs(mod(over + plain, 2. * plain) - plain));
  vec4 rock = texelFetch(stone, F, 0), cut = texelFetch(shape, F, 0);
  // Hanging plants give to the wind, most at their loose ends.
  float drop = clamp((float(F.y) - lens.w) / 150., 0., 1.), hold = drop * (1.3 - drop * .5);
  vec2 push = p - stir.xy;
  float swing = (sin(t * 1.25 + float(F.x) * .045 + drop * 4.) * 2.6 + rest.w * 9. + sin(t * 3.1 + float(F.x) * .11 - drop * 7.) * .9
    + stir.z * exp(-dot(push, push) / 2600.) * 15.) * hold;
  ivec2 G = ivec2(clamp(float(F.x) - swing, 0., size.x - 1.), F.y);
  vec4 leaf = texelFetch(vines, G, 0);
  if (rock.r > 0. || leaf.a > 0.) {
    before = true; shut = leaf.a > 0. ? 0. : 1. - cut.a;
    float albedo = rock.r, own = rock.g * (.5 + key.w * .6);
    vec2 normal = cut.xy * 2. - 1.; e = rock.r > 0. ? rock.b * 2. - 1. : 0.; hue = floor(rock.a * 255. - 99.5);
    if (leaf.a > 0.) {
      albedo = leaf.r; own = leaf.r * .3 * (.5 + key.w * .6); normal = vec2(0., leaf.b * 2. - 1.);
      hue = floor(leaf.g * 255. + .5); e *= .35;
    } else {
      // Their shadow falls on the wall away from the sun.
      vec4 shade = texelFetch(vines, clamp(G - ivec2(3, 4), ivec2(0), ivec2(size.xy) - 1), 0);
      if (shade.a > 0. && cut.b > 0.) { own *= .6; albedo *= .68; shut = max(shut, .35); }
      // Tighter and deeper right where a leaf lies on the stone.
      vec4 close_ = texelFetch(vines, clamp(G - ivec2(1, 1), ivec2(0), ivec2(size.xy) - 1), 0);
      if (close_.a > 0.) shut = max(shut, .55);
      // A thick curtain also keeps the light off the wall around it.
      vec4 wide_ = texelFetch(vines, clamp(G - ivec2(int(b * 18.) - 9, 5 + int(b * 11.)), ivec2(0), ivec2(size.xy) - 1), 0);
      if (wide_.a > 0.) shut = max(shut, .38);
      float net = abs(grain(vec2(at.x * 1.5 + t * 7., at.y * .8 + t * 15.)) - grain(vec2(at.x * 1.1 - t * 9. + 70., at.y * 1.1 + t * 9.)));
      own += pow(max(0., 1. - net * 7.), 2.) * max(0., cut.b * 2. - 1.) * (.1 + key.w * .12);
    }
    c = own + albedo * tone.x * .95;
    if (hand.z > .01) {
      vec2 h = hand.xy - p; float d2 = dot(h, h);
      if (d2 < 7056.) {
        float edge = 1. - d2 / 7056., turned = (20. + dot(h, normal)) / sqrt(d2 + 420.);
        if (turned > 0.) e += hand.z * edge * edge * turned * albedo * 1.1;
      }
    }
  } else if (layer && !before) {
    color = vec4(0.); return;
  } else if (d > 0. && (mark & 1) != 0) {
    ivec2 R = ivec2(P.x / 3 + 1, int(d / 3.));
    float here = tide(R), rx = tide(R + ivec2(1, 0)) - tide(R - ivec2(1, 0)), ry = tide(R + ivec2(0, 1)) - here;
    if (rest.y > .5) {
      // Above the weather there is no canal: rolling cloud, lit from the side of the sun.
      if (hue != BLOOM) {
        float zoom = 170. / (d + 16.), clear = min(1., d / 34.);
        vec2 g = vec2((p.x - size.w) * zoom * .2 + t * 1.4, 7200. / (d + 16.) - t * 2.2);
        float top = mix(.5, billow(g), clear), slope = (top - mix(.5, billow(g + vec2(3., 4.)), clear)) * clear;
        c = tone.y - .47 + top * .9 + slope * 1.5 + clamp((rx + ry) * .05, -.2, .2);
        e *= .25; hue = SKY; shut = 0.;
      }
    } else {
      float deep = max(1., size.y - sea), fresnel = .94 - .5 * min(1., d / (deep * .8));
      float amp = (.8 + d * .15) * (.45 + rest.z), gx = (p.x - size.w) * 170. / (d + 16.);
      float n1 = still(2600. / (d + 7.) + t * 9., gx * .5 + t * 5.);
      float n2 = still(5200. / (d + 5.) - t * 14., gx * 1.3 - t * 7.);
      vec2 to = p + vec2((n1 + n2) * .6 * amp + rx * 3.2, (n1 + n2 * .8) * amp * 1.9 + ry * 4.2 + b);
      to = vec2(clamp(to.x, 0., size.x - 1.), clamp(to.y, sea + 1., size.y - 1.));
      vec4 there = texelFetch(scene, ivec2(to), 0); vec2 u = light(there);
      float crest = n1 + n2 + ry * .12;
      // Water carries only a hint of it, close to the walls, and none on its crests.
      shut = float(flags(there) >> 3) / 31. * .5 * exp(-d / 60.) * step(crest, .3);
      // Close to the eye the mirror breaks: only the slopes that face the light still carry it.
      float facet = clamp(.3 + (n1 + n2 * 1.3) * 3.2, 0., 1.);
      float broken = min(.55, d / (deep * .7)) * min(1., u.x * 4.);
      c = u.x * fresnel * (1. + crest * .9) * (1. - broken * (1. - facet * 1.7)) + .006;
      e = u.y * fresnel * (.9 + crest);
      // Looking down you see into the water; further out it only mirrors.
      hue = b > fresnel * 1.12 - .12 ? WATER : hueOf(there);
      if (crest > .42) c += (crest - .42) * u.x * 1.8;
      if (abs(ry) > .5) c += min(.16, abs(ry) * .035);
      vec2 h = (hand.xy - p) * vec2(1., 1.9); float d2 = dot(h, h);
      if (hand.z > .01 && d2 < 3600.) e += hand.z * pow(1. - d2 / 3600., 2.) * (.05 + max(0., crest) * .7);
    }
  }
  int ci = clamp(int(floor(c * 47. + b)), 0, 47);
  int ei = clamp(int(floor(e * 16. + b)), -16, 16);
  vec3 dye = texelFetch(table, ivec2(ci, int(hue) * 33 + ei + 16), 0).rgb;
  // A shut-in place keeps its colour and only grows deeper: it is lit by its own reflections.
  vec3 pure = dye / max(.01, max(dye.r, max(dye.g, dye.b)));
  color = vec4(dye * mix(vec3(1.), pure * vec3(.62, .56, .78), clamp(shut, 0., 1.)), 1.);
}`,$={x:.7,deck:.47},no=3.4;function*ro(e,t,n){let r=function(e,t,n){let r=F(t),i=[],a=(e,t,n,r,a,o,s)=>i.push({x0:e,x1:t,y0:n,y1:r,z0:a,z1:o,skin:s}),o=t,s=(e=Math.floor(r()*5))=>({kind:e,id:o++,awake:n*(.3+r()*1.1),pane:.022+r()*.026,floor:.036+r()*.022,low:!1});for(let t=1.12;t<26;t*=1.17+r()*.13){for(let n of[-1,1]){let i=1.02+Math.min(.5,(t-1.1)*.4)+r()*.3+(r()>.75?.3:0),o=(Math.max(e.vanish,e.w-e.vanish)+60)/e.scale;for(;i<o*t;){let o=.26+r()*.55,c=r(),l=(.62+Math.min(t,14)*.19)*(.45+c*c*1.5)*(.42+.58*Math.min(1,(i-1)/1.3)),u=t*(.12+r()*.1),d=s(),f=(e,r,i,o,s=0)=>n>0?a(e,r,i,o,t+s,t+u,d):a(-r,-e,i,o,t+s,t+u,d);f(i,i+o,0,l);let p=i,m=i+o;for(let e=0;e<3&&r()>.35;e++){let e=(m-p)*(.1+r()*.16);p+=e,m-=e*r()*1.6;let t=l*(.12+r()*.22);f(p,m,l*.9,l+t,u*.12),l+=t}if(r()>.4){let e=p+(m-p)*r();f(e,e+.007*t,l,l+.12+r()*.4,u*.3)}let h=e.horizon+(e.eye-l)*e.scale/t;d.low=t<no&&h>e.h*(e.wide?.44:.17),i+=o+(r()>.6?r()*.24:.015)}}if(t>2.6&&r()>.62){let e=.68+r()*t*.2;a(-1.3,1.3,e,e+.05+r()*.05,t,t+.1,s(1))}}let{x:c,deck:l}=$;a(c,c+.16,l-.05,l,.3,26,{...s(5),awake:0});for(let e=.98;e<20;e*=1.22)a(c+.04,c+.12,0,l-.05,e,e+.05,{...s(5),awake:0});return i}(e,t,n);yield;let i=[],a=(e,t,{skin:n,z0:r})=>{let a=+(r<no)+(n.low?2:0);for(let r of[0,1,2,0,2,3]){let[o,s,c,l,u]=e[r];i.push(o,s,c,l,t,n.kind,n.id,n.awake,n.pane,n.floor,a,u)}};for(let[t,n]of r.entries()){t%80==79&&(yield);let{x0:r,x1:i,y0:o,y1:s,z0:c,z1:l}=n,u=r>0?r:i<0?i:0;a([[r,o,c,r,o],[i,o,c,i,o],[i,s,c,i,s],[r,s,c,r,s]],0,n),u&&a([[u,o,c,c*.8,o],[u,o,l,l*.8,o],[u,s,l,l*.8,s],[u,s,c,c*.8,s]],u>0?-1:1,n),o>e.eye&&a([[r,o,c,r,c],[i,o,c,i,c],[i,o,l,i,l],[r,o,l,r,l]],0,n)}return yield,{corners:new Float32Array(i),blocks:r}}var io=[`HOTEL`,`RADIO`,`NOCHE`,`MOTOR`,`FARO`],ao={bytes:4,grey:1,half:1,float:4},oo=new Set([`table`,`flower`,`mist`]),so=2,co=`#version 300 es
in vec2 p; out vec2 q; uniform float flip;
void main(){ q = p * .5 + .5; if (flip > .5) q.y = 1. - q.y; gl_Position = vec4(p, 0., 1.); }`,lo=`#version 300 es
precision highp float;
in vec2 q; out vec4 color;
`,uo=class{#e;program;constructor(e,t){this.#e=e,this.program=new y(e,co,lo+t)}run(e,t,n){let r=this.#e;this.program.use(t,{...n,flip:+!e}),r.bindFramebuffer(r.FRAMEBUFFER,e?.frame??null),r.viewport(0,0,e?.w??r.drawingBufferWidth,e?.h??r.drawingBufferHeight),r.drawArrays(r.TRIANGLES,0,3)}},es=class{canvas=document.createElement(`canvas`);#e;#t=null;#n=new Map;#r;#i=[];#a=null;#o=new Map;#s=null;constructor(){let e=this.canvas.getContext(`webgl2`,{antialias:!1,depth:!1});if(!e)throw Error(`WebGL 2 is not available`);this.#e=e,e.pixelStorei(e.UNPACK_ALIGNMENT,1),this.#r=e.createVertexArray(),e.bindVertexArray(this.#r),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}get lost(){return this.#e.isContextLost()}*prepare(){if(this.#t)return;let e=this.#e,t=new y(e,la,ua);yield;let n=new uo(e,da);yield;let r=new uo(e,eo),i=new uo(e,to);this.#t={town:t,compose:n,shaft:r,resolve:i}}ready(e=!1){if(!this.#t)return!1;let{town:t,compose:n,shaft:r,resolve:i}=this.#t;return[t,n.program,r.program,i.program].every(t=>t.ready(e))}*settle(){if(yield*this.prepare(),!this.#t)return;let{town:e,compose:t,shaft:n,resolve:r}=this.#t;for(let i of[e,t.program,n.program,r.program]){for(;!i.ready();)yield;yield}}enter(e,t,n){let r=this.#i.findIndex(t=>t.owner===e);return r<0||this.canvas.width!==t||this.canvas.height!==n*2?!1:(r<this.#i.length-1&&this.#i.push(...this.#i.splice(r,1)),!0)}get#c(){return this.#i[this.#i.length-1]}*load(e,t){yield*this.prepare(),this.ready(!0);let{w:n,h:r}=t;for(this.#a&&this.canvas.width===n&&this.canvas.height===r*2||(this.canvas.width=n,this.canvas.height=r*2,this.#a?.undo(),this.#a=this.#p(n,r),yield),this.#n.has(`noise`)||(this.send(`noise`,256,t.noise,`grey`,!0),this.send(`blue`,64,t.blue,`half`),yield),this.#s!==t.stone&&(this.send(`stone`,n,t.stone,`bytes`),this.send(`shape`,n,t.shape,`bytes`),this.send(`vines`,n,t.vines,`bytes`),this.#s=t.stone,yield),this.#i=this.#i.filter(t=>{let i=t.owner!==e&&t.w===n&&t.h===r;return i||this.#u(t),i});this.#i.length>=so;)this.#u(this.#i.shift());this.#i.push(this.#l(e,t))}release(e){let t=this.#i.findIndex(t=>t.owner===e);t>=0&&this.#u(this.#i.splice(t,1)[0])}#l(e,{w:t,h:n,boxes:r}){let i=this.#e,a=i.createVertexArray(),o=i.createBuffer();i.bindVertexArray(a),i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,r,i.STATIC_DRAW);for(let e=0;e<3;e++)i.enableVertexAttribArray(e),i.vertexAttribPointer(e,4,i.FLOAT,!1,48,e*16);let s=this.#f((t>>3)+2,(n>>3)+2,!0);return{owner:e,w:t,h:n,corners:a,buffer:o,count:r.length/12,shaft:s,images:new Map}}#u(e){if(!e)return;let t=this.#e;t.deleteVertexArray(e.corners),t.deleteBuffer(e.buffer),t.deleteFramebuffer(e.shaft.frame);for(let{texture:n}of[e.shaft,...e.images.values()])t.deleteTexture(n)}send(e,t,n,r,i=!1){let a=this.#e,o=n.length/ao[r]/t;this.#d(e,t,o,r,i);let s=r===`bytes`||r===`grey`?a.UNSIGNED_BYTE:a.FLOAT,c=ao[r]===1?a.RED:a.RGBA;a.texSubImage2D(a.TEXTURE_2D,0,0,0,t,o,c,s,n),i&&a.generateMipmap(a.TEXTURE_2D)}sendRows(e,t,n){let r=this.#e;this.#d(e,t,n.length/t,`bytes`)&&this.#o.delete(e);let i=0,a=n.length-1;for(;i<=a&&n[i]===0;)i++;for(;a>i&&n[a]===0;)a--;let o=i>a?[0,0]:[Math.floor(i/t),Math.floor(a/t)+1],s=this.#o.get(e)??[0,0];this.#o.set(e,o);let[c,l]=[o,s].filter(([e,t])=>t>e);if(!c)return;let u=Math.min(c[0],l?.[0]??c[0]),d=Math.max(c[1],l?.[1]??c[1]),f=new Uint8Array(n.buffer,u*t*4,(d-u)*t*4);r.texSubImage2D(r.TEXTURE_2D,0,0,u,t,d-u,r.RGBA,r.UNSIGNED_BYTE,f)}#d(e,t,n,r,i=!1){let a=this.#e,o=oo.has(e)?this.#c.images:this.#n,s=o.get(e),c=!s||s.w!==t||s.h!==n;if(!s||c){s&&a.deleteTexture(s.texture),s={texture:x(a,{repeat:i}),w:t,h:n},o.set(e,s);let c={bytes:a.RGBA8,grey:a.R8,half:a.R16F,float:a.RGBA32F}[r];a.texStorage2D(a.TEXTURE_2D,i?9:1,c,t,n),r===`bytes`||r===`float`?(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST)):i&&a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR)}return a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,s.texture),c}*draw(e,t,n,r){let i=this.#e;if(!r())return;let a=this.#a;if(!a||!this.#t)return;let o=this.#t,{town:s,scene:c}=a,{shaft:l}=this.#c,u=e=>{let t=this.#c.images.get(e)??this.#n.get(e);if(!t)throw Error(`The city never received ${e}`);return t};i.bindVertexArray(this.#c.corners),i.bindFramebuffer(i.FRAMEBUFFER,s.frame),i.viewport(0,0,s.w,s.h),i.enable(i.DEPTH_TEST),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT);let[d,f]=[u(`noise`),u(`blue`)],{size:p,eye:m,key:h,tone:g}=e,_=[e.unit[0],e.unit[1]];o.town.use({noise:d,blue:f},{size:p,eye:m,key:h,tone:g,lens:_,fog:t});for(let e of[1,-1])o.town.set({mirror:e}),i.drawArrays(i.TRIANGLES,0,this.#c.count);i.disable(i.DEPTH_TEST),yield,r()&&(i.bindVertexArray(this.#r),o.compose.run(c,{noise:d,blue:f,town:s,face:u(`face`),act:u(`act`),flower:u(`flower`),over:u(`over`),mist:u(`mist`),shaft:l,lamps:u(`lamps`)},{size:p,eye:m,key:h,tone:g,sun:e.sun,role:e.role,bud:e.bud,rest:e.rest}),yield,r()&&(i.bindVertexArray(this.#r),i.enable(i.BLEND),i.blendColor(0,0,0,1-Math.exp(-n*14)),i.blendFunc(i.CONSTANT_ALPHA,i.ONE_MINUS_CONSTANT_ALPHA),o.shaft.run(l,{noise:d,blue:f,scene:c},{size:p,key:h,grid:[l.w,l.h]}),i.disable(i.BLEND),yield,r()&&(i.bindVertexArray(this.#r),o.resolve.run(null,{noise:d,blue:f,scene:c,stone:u(`stone`),shape:u(`shape`),vines:u(`vines`),ripple:u(`ripple`),table:u(`table`)},{size:p,eye:m,key:h,tone:g,hand:e.hand,lens:e.ledge,rest:e.water,stir:e.stir}))))}#f(e,t,n=!1){let r=this.#e,i=x(r);n||(r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST)),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,e,t);let a=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i,0),{texture:i,frame:a,w:e,h:t}}#p(e,t){let n=this.#e,r=this.#f(e,t),i=this.#f(e,t),a=this.#f(e,t);n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT1,n.TEXTURE_2D,i.texture,0),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]);let o=n.createRenderbuffer();return n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,e,t),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,o),this.#n.set(`face`,{texture:i.texture,w:e,h:t}),{town:a,scene:r,undo:()=>{n.deleteRenderbuffer(o);for(let{texture:e,frame:t}of[r,i,a])n.deleteTexture(e),n.deleteFramebuffer(t)}}}},ts=null;function ns(){return(!ts||ts.lost)&&(ts=new es),ts}var rs=13,is=36,as=16,os=class{plan;stone;shape;vines;constructor(e){this.plan=e;let t=e.w*e.h*4;this.stone=new Uint8Array(t),this.shape=new Uint8Array(t),this.vines=new Uint8Array(t)}#e(e,t){let{w:n,h:r}=this.plan,i=Math.floor(e),a=Math.floor(t);return i<0||a<0||i>=n||a>=r?-1:(a*n+i)*4}put(e,t,n,r,i,{warm:a=0,damp:o=0,hue:s=Q.stone}={}){let c=this.#e(e,t);c<0||(this.stone[c]=T(n,.02)*255,this.stone[c+1]=T(i)*255,this.stone[c+2]=T(a*.5+.5)*255,this.stone[c+3]=100+s,this.shape[c]=T(r.x*.5+.5)*255,this.shape[c+1]=T(r.y*.5+.5)*255,this.shape[c+2]=128+T(o)*127,this.shape[c+3]=255)}solid(e,t){let n=this.#e(e,t);return n>=0&&this.stone[n]>0}warm(e,t,n){let r=this.#e(e,t);r<0||this.stone[r]===0||(this.stone[r+2]=T(this.stone[r+2]/255+n*.5)*255)}shade(e,t,n){let r=this.#e(e,t);r<0||(this.stone[r]=Math.max(this.stone[r]&&5,this.stone[r]*n),this.stone[r+1]*=n)}close(e,t,n){let r=this.#e(e,t);r<0||this.stone[r]===0||(this.shape[r+3]=Math.min(this.shape[r+3],255*(1-n)))}leaf(e,t,n,r){for(let i=0;i<(n?2:3);i++)for(let a=0;a<2;a++){let o=this.#e(e+i,t+a);o<0||(this.vines[o]=T(r*(a?.62:1))*255,this.vines[o+1]=n?Q.bloom:Q.tile,this.vines[o+2]=a?180:40,this.vines[o+3]=255)}}branch(e,t,n,r,i){let a=(r()-.5)*.2,o=r()*6;for(let s=-4;s<n;s+=1.7){let c=s/n,l=e+Math.sin(s*.07+o)*3.4+s*a,u=1-c*.55;if(r()<.86){let e=r()<.5?-1:1,n=r()<i*(.35+c*.9);this.leaf(l+e*r()*4.6*u,t+s,n,n?.34+r()*.62:.2+r()*.4)}else this.leaf(l,t+s,!1,.16)}}},ss=(e,t)=>{let n=Z(e*3,t*3)+Z(e*9,t*9)*.4;return{x:(Z(e*3+3,t*3)+Z(e*9+9,t*9)*.4-n)*2.4,y:(Z(e*3,t*3+3)+Z(e*9,t*9+9)*.4-n)*2.4}};function cs({ledgeX:e,wide:t},n){let r=Math.floor((n-is)/as),i=(n-is-r*as)/as,a=r%2?-5:5,o=(g(r*5.3+2)-.5)*9,s=i<.13||i>.92?2:0,c=g(r*9.1+7)>.84?6:0,l=(Z(n*3,40)-.5)*4;return Math.round(e+21+a+o+s+c+l-(n-is)*(t?.1:.17))}function*ls(e){let{w:t,h:n,ledge:r,ledgeX:i,wide:a,vanish:o}=e.plan;for(let n=r;n<r+rs;n++){let a=(n-r)/rs;for(let r=i-Math.round(a*5);r<t;r++){let t=ss(r,n*3),i=T((Z(r*1.4,n*5+80)-.46)*5),s=o+(r-o)/(.72+a*.28),c=Math.abs((s%46+46)%46)<1.1,l=c?.05:.26+Z(r*4,n*9)*.3,u=i*(.2-a*.09)+(a===0?.24:0);e.put(r,n,l,{x:t.x*.5,y:-.8+t.y*.4},c?.015:.03+l*.09+u)}}for(let o=r+rs;o<n;o++){o%24==0&&(yield);let n=o-r-rs,s=n>=is,c=n<7?0:n<11?5:n<24?10:n<30?7:15,l=n<2?-.95:n<7?-.1:n<11?.7:n<24?0:n<27?-.6:s?0:.6,u=Math.round((Z(n*7,40)-.5)*5),d=s?cs(e.plan,n):i+c+u,f=Math.floor((n-is)/as),p=n-is-f*as;for(let r=d;r<t;r++){let t=ss(r,o),c=Z(r*2,o>>1)*.4+Z(r*5,o*5)*.3,u=.2+c*.6,m=t.x,h=l+t.y,_=Q.stone,v=0;if(n>=11&&n<24){let e=(r-i)%17;e<6?u*=.16:e<8&&(m-=.8)}if(s){let e=g(f*3.3)*40,t=27+g(f*7.7)*16,i=Math.floor((r+e)/t),s=r+e-i*t,l=g(i*4.7+f*13.1);u=(.26+c*.42)*(.74+l*.5);let y=Z(r*3,o*3+50)*2.4;p<1||s<1?u*=.3:p<2+y*.6?(h-=.7,v=.05+l*.05):p>14.4-y&&(h+=.6,u*=.66),s>t-2&&(m+=.5),l>.7&&(_=Z(r*9,o*9)>.45?Q.plaster:Q.stone);let b=T((Z(r*6,(o>>4)+200)-.6)*4);u+=b*.12;let x=T((n-is)/(a?190:420)-(r-d)/260)*1.5;Z(r*5,o*4+30)<x*.62&&(_=Q.tile,u*=.8);let S=a?T(1.05-(n-is)/240,.4):1;u*=S}Math.abs(Z(r*2+90,o*2)-.5)<.011&&(u*=.35);let y=n===0?.46+Z(r*6,9)*.3:n===1?.2:0,b=r-d,x=b<1?.24:b<3?.08:0;s&&b<4&&(m-=.7);let S=n===24?.12:0,C=T(1-b/150)*T((n-20)/90);e.put(r,o,u,{x:m,y:h},.012+u*.035+y+x+S+v,{damp:C,hue:_})}}}function*us(e){let{w:t,h:n,ledge:r,wall:i,wide:a}=e.plan;for(let o=i;o<t;o++){o%12==0&&(yield);let t=o-i;for(let i=0;i<Math.min(n,r);i++){let n=ss(o+300,i),r=i%61,s=.16+Z(o*2,i)*.3+Z(o*6,i*6)*.2;s*=.55+Z(o*7,(i>>3)+60)*.7;let c=t<3?-.9:n.x;r===0&&(s*=.2);let l=a?t-41:t-13;l>=0&&l<6?(c=(l-2.5)/2.8,s=i%47<3?.7:.4):l>=6&&l<9&&(s*=.25);let u=t===0?.24:t===1?.08:0;e.put(o,i,s,{x:c,y:r===1?-.8:n.y},.008+s*.03+u*(.5+Z(5,i*3)))}}let o=a?21:11,s=a?2:1,c=ol(e.plan),l=(e,t)=>((m[`TONADA`[Math.floor(t/o)]][Math.floor(e/s)]??0)>>Math.floor(t%o/s)&1)==1;yield;for(let n=-40;n<o*6+40;n++)for(let a=-30;a<60;a++){let s=c.x+a,u=c.y+n;if(s<i||s>=t||u<0||u>=r)continue;if(a>=0&&a<12&&n>=0&&n<o*6&&l(a,n)){e.warm(s,u,-.86);continue}let d=Math.max(0,Math.abs(a-5)-5),f=Math.max(0,-n,n-o*6);e.warm(s,u,-(Math.max(0,1-Math.hypot(d,f)/40)**2)*.13)}}function*ds(e,t){let{w:n,h:r}=e.plan,i=Math.round(n*.69),a=Math.round(r*.645),o=a-40,s={x:0,y:0},c={x:i-40,y:a+8};for(let t=0;t<14;t++){let n=c.x-t*9,r=c.y+t*9,i=24+t*1.5;for(let a=n-9;a<n;a++){for(let n=0;n<i;n++){let i=ss(a,r+n),o=n<2,s=(o?.95:n>1&&n<4?.12:.36+i.x*.05)+Z(a*6,n*6)*.14;e.put(a,r+n,s,{x:i.x,y:o?-.9:i.y},o?.42-n*.12:.02,{damp:.4+t/14/2,hue:n>15&&Z(a*4,r+n)<.4?Q.tile:Q.stone})}for(let t=0;t<16;t++)e.shade(a,r+i+t,.55+t*.028)}for(let t=n-9;t<n;t++){let i=r-21+(n-t);e.put(t,i,.12,s,.16),e.put(t,i+1,.06,s,0)}if(t%2==0)for(let t=-20;t<0;t++)e.put(n-4,r+t,.08,s,.02)}yield;let l={x:c.x-126,y:c.y+126};for(let t=l.y+13;t<r;t++)for(let n=l.x-20;n<l.x+30;n++){let r=Math.hypot(n-l.x-5,(t-l.y-50)*.8);if(r<15||t>l.y+50&&Math.abs(n-l.x-5)<15)continue;let i=Math.floor(t/11),a=t%11==0||(n+i*8)%19==0,o=r<18?.16:0;e.put(n,t,(a?.12:.34)+Z(n*5,t*5)*.24+o,{x:n<l.x-17?-.8:0,y:a?0:-.2},n===l.x-20?.2:.03+o*.4,{damp:1,hue:Z(n*4,t*3)<.42?Q.tile:Q.stone})}for(let t=l.x-26;t<l.x+16;t++)for(let n=0;n<13;n++){let r=(n<3?.6:.26)+Z(t*5,n*7)*.2;e.put(t,l.y+n,r,{x:0,y:n<3?-.9:.2},n===0?.26:.02,{damp:1})}yield;for(let t=o-19-5;t<a;t++)for(let n=i-19-5;n<=i+19+5;n++){let r=n-i,c=Math.min(0,t-o),l=c<0?Math.hypot(r,c):Math.abs(r);if(l>24)continue;if(l>19){let i=Math.floor((c<0?Math.atan2(c,r)*5:t/9)+40),a=.5+g(i*3.1)*.24;e.put(n,t,a,{x:r/19/2,y:c/19/2},l>23?.14:.05);continue}let u=Math.abs(r)<1||Math.abs(r)===10||(t-o)%14==0,d=l>17;if(u||d){e.put(n,t,.08,s,.01,{warm:d&&r>0?.5:.12});continue}let f=Math.abs(r)>11-(a-t)*.05,p=Math.sin(r*1.5)*.07,m=Math.max(0,1-Math.hypot(r-5,t-a+24)/34);e.put(n,t,.5,s,.12,{warm:f?.42+p+m*.2:.6+m*.35})}yield;for(let t=i-40;t<=i+36;t++){for(let n=0;n<6;n++)e.put(t,a+2+n,n<2?.7:.34,{x:0,y:n<2?-.9:.4},n?.03:.3);for(let n=0;n<9;n++)e.shade(t,a+8+n,.5+n*.05);if(e.put(t,a-17,.1,s,.2),e.put(t,a-16,.06,s,0),(t-i)%5==0)for(let n=-15;n<2;n++)e.put(t,a+n,.07,s,n===-8?.12:.02)}for(let t of[i-28,i+24])for(let n=0;n<12;n++)for(let r=0;r<6-n/3;r++)e.put(t+r,a+8+n,.4,{x:r-3,y:.4},.03);for(let t=i-60;t<i+60;t++)for(let n=o-60;n<a+90;n++){if(Math.abs(t-i)<19&&n<a)continue;let r=1-Math.hypot(t-i,(n-a+14)*.75)/60;r>0&&e.warm(t,n,r*r*.34)}yield;for(let n=0;n<9;n++){let r=i-37+n*8.6+t()*3;e.branch(r,a-4,14+t()*(n%3==0?74:26),t,.9)}let u={x:l.x-14,y:l.y-24};for(let t=0;t<24;t++)e.put(u.x,u.y+t,.1,s,.05);for(let t=-7;t<1;t++)for(let n=-2;n<=2;n++)e.put(u.x+n,u.y+t,.3,s,.2,{warm:t===-7?0:.92});for(let t=-34;t<44;t++)for(let n=-40;n<40;n++){let r=1-Math.hypot(n,t)/40;r>0&&(Math.abs(n)>2||t>0||t<-7)&&e.warm(u.x+n,u.y+t,r*r*.42)}}var ec=null;function*tc(e){let{w:t,h:n,ledge:r,ledgeX:i,wide:a}=e;if(ec?.plan.w===t&&ec.plan.h===n)return ec;let o=new os(e);yield;let s=F(17);yield*ls(o),yield*us(o),function(e){let t=al(e.plan);for(let n=t.y;n<e.plan.ledge+5;n++)for(let r=0;r<3;r++)e.put(t.x-1+r,n,.3,{x:r-1,y:0},r===0?.3*(.6+Z(3,n*9)):.02);for(let n=-9;n<=9;n++){e.put(t.x+n,t.y,.4,{x:0,y:-1},.34),e.put(t.x+n,t.y+1,.3,{x:0,y:0},.03);let r=Math.round(2+(1-Math.abs(n)/9)*13);Math.abs(n)>1&&e.put(t.x+n,t.y+r,.3,{x:0,y:0},.05)}}(o),yield,function(e){let{w:t,ledge:n,ledgeX:r,wall:i,wide:a}=e.plan,o=(e,t,n)=>t*Math.max(0,1-e/n)**1.6,s=(e,t,n,r)=>Math.max(o(e,t,6),n*Math.max(0,1-(e/r)**1.3)),c=a?64:40;for(let i=r-6;i<t;i++){let t=n+rs;for(let n=0;n<9;n++)e.close(i,t+7+n,s(n,.66,.4,9));for(let n=0;n<5;n++)e.close(i,t+23-n,o(n,.5,5));for(let n=0;n<42;n++)e.close(i,t+30+n,s(n,.7,.55,42))}for(let r=i-c;r<t;r++){let t=Math.max(0,i-r);for(let i=0;i<rs;i++)e.close(r,n+i,s(Math.hypot(i*2,t),.7,.55,c));if(r>=i)for(let t=0;t<c;t++)e.close(r,n-1-t,s(t,.7,.5,c))}let l=al(e.plan);for(let t=-5;t<=7;t++)for(let r=-26;r<=26;r++)if(Math.abs(r)>1||t>0){let i=Math.hypot(r,t*3);e.close(l.x+r,n+5+t,Math.max(o(i,.8,9),.5*Math.max(0,1-i/26)))}}(o),yield,a||(yield*ds(o,s)),yield;let c=r+rs-2;for(let e=0;e<(a?54:44);e++){let n=s()**1.7,r=10+(1-n)*(a?58:66)*s();o.branch(i-5+n*(t-i),c,r,s,.85),e%12==11&&(yield)}let l=a?[6,17,31,78,150]:[2,9,15,24,33,47,70,118,196,214,226];for(let e of l){let t=a?60+s()*46:(e<50?150:90)+s()*150;o.branch(i+e,c,Math.min(t,n-c),s,e>60&&!a?.4:.6)}return ec=o,o}var nc={w:220,h:118,z:2.3},rc=[{count:11,long:92,wide:17,spread:1.36},{count:9,long:84,wide:17,spread:1},{count:7,long:70,wide:15,spread:.62},{count:5,long:54,wide:12,spread:.3}].flatMap(({count:e,long:t,wide:n,spread:r},i)=>Array.from({length:e},(a,o)=>{let s=(o+i%2*.5)/e*Math.PI*2;return{ring:i,long:t,wide:n,spread:r,side:Math.sin(s),front:Math.cos(s)}})).sort((e,t)=>e.front*(4-e.ring)-t.front*(4-t.ring)),ic=.62,ac=.9,oc=class{cols;rows;now;#e;constructor(e,t){this.cols=Math.ceil(e/4)+2,this.rows=Math.ceil(t/4)+2,this.now=new Float32Array(this.cols*this.rows),this.#e=new Float32Array(this.cols*this.rows)}pour(e,t,n,r){let i=Math.ceil(r/4),a=Math.round(e/4),o=Math.round(t/4);for(let s=Math.max(0,o-i);s<=Math.min(this.rows-1,o+i);s++)for(let o=Math.max(0,a-i);o<=Math.min(this.cols-1,a+i);o++){let i=1-Math.hypot(o*4-e,s*4-t)/(r+4);i>0&&(this.now[s*this.cols+o]+=n*i*i)}}step(e,t,n){let{rise:r,fade:i,curl:a=0,t:o=0,wind:s=0}=n,{cols:c,rows:l,now:u}=this,d=this.#e,f=e/4,p=Math.exp(-e*i);for(let e=0,n=0;e<l;e++){let i=e<t.rows?e:t.rows-1;for(let m=0;m<c;m++,n++){let h=i*t.cols+(m<t.cols?m:t.cols-1),g=a?(Z(m*5,e*5+o*60)-.5)*a:0,_=m-(t.u[h]+s+g)*f,v=e-(t.v[h]-r)*f;_=_<0?0:_>c-1.01?c-1.01:_,v=v<0?0:v>l-1.01?l-1.01:v;let y=_|0,b=v|0,x=_-y,S=b*c+y,C=u[S]+(u[S+1]-u[S])*x,w=u[S+c]+(u[S+c+1]-u[S+c])*x;d[n]=(C+(w-C)*(v-b))*p}}this.now=d,this.#e=u}},sc=24,cc=1584,lc=new Float64Array(144),uc=new Float64Array(3);function dc(e,t,n,r){let i=T(t)*(e.length-1),a=Math.min(e.length-2,Math.floor(i)),o=c(e[a]),s=c(e[a+1]);for(let e=0;e<3;e++)n[r+e]=l(o[e],s[e],i-a)}function*el(e,t,n){let r=ns();yield,yield*r.prepare(),yield,yield*di();let i=Uint8Array.from(oi,e=>e*255);yield;let{corners:a,blocks:o}=yield*ro(e,t,n);yield;let{stone:s,shape:c,vines:l}=yield*tc(e),{w:u,h:d}=e,f={w:u,h:d,boxes:a,noise:i,blue:ai,stone:s,shape:c,vines:l},p=function(e,t,n){let r=F(n+5),i=e.wide?[.33,.4,.8,.27]:[.13,.28,.72,.25];return[0,1].flatMap(a=>{let o=io[(n+a*2)%io.length],s=Math.round(e.w*i[a*2]),c=Math.round(e.h*i[a*2+1]),l=function(e,t,n,r){let i=(n-e.vanish)/e.scale,a=(r-e.horizon)/e.scale,o=1/0;for(let{x0:n,x1:r,y0:s,y1:c,z0:l,z1:u}of t){let t=n>0?n:r<0?r:0,d=t/i;for(let f of[l,d]){if(f<l||f>u||f>=o)continue;let d=e.eye-a*f;d<s||d>c||(f===l?i*f>=n&&i*f<=r:t!==0)&&(o=f)}}return o}(e,t,s,c+20);return l===1/0?[]:[{word:o,x:s,y:c,z:l,tone:a===0?-1:1,dead:Math.floor(r()*o.length)}]})}(e,o,t);return yield*r.settle(),{freight:f,signs:p}}var tl=class e{plan;mist;#e=null;#t;#n;#r={x:0,y:0,d:0,tilt:0,z:1};#i=new Uint32Array(nc.w*nc.h);#a=``;#o;#s;#c;#l=new Float32Array(288);#u=0;#d=new Uint32Array(cc*8);#f=!0;#p;#m=0;#h=0;constructor(e,t,n){this.plan=e;let{w:r,h:i,horizon:a}=e;this.#n=n,this.#t=t,this.mist=new oc(r,i),this.#o=new Uint8Array(r*i*4),this.#s=new Uint32Array(this.#o.buffer),this.#c=new Uint32Array(r*i);let o=Math.ceil(r/3)+2,s=Math.ceil((i-a)/3)+2;this.#p={cols:o,rows:s,now:new Float32Array(o*s),past:new Float32Array(o*s)}}static*open(t,{freight:n,signs:r}){let i=new e(t,n,r);return yield,yield*ns().load(i,n),i}leave(){ns().release(this)}palette(e,t,n,r){this.#f=!0;let i=this.#d,a=e===Q.act;for(let e=0;e<48;e++)dc(t,e/47,lc,e*3);for(let t=-16;t<=16;t++){let o=t<0?r:n,s=Math.abs(t)/16,c=Math.min(1,s*1.3),u=1-s*.45;a||dc(o,s,uc,0);for(let n=0;n<48;n++){let r=a?.5+n/48*.62:0;a&&dc(o,.62+n/48*.2,uc,0);let s=255<<24;for(let e=0;e<3;e++){let t=lc[n*3+e],i=a?l(t,uc[e]*r,c):t*u+uc[e];s|=Math.min(255,Math.round(i))<<e*8}i[e*cc+(t+16)*48+n]=s>>>0}}}color(e,t=0,n=Q.stone){let r=Math.round(T(e)*47),i=Math.round(T(t,-1,1)*16),a=this.#d[n*cc+(i+16)*48+r];return`#${((a&255)<<16|a&65280|a>>16&255).toString(16).padStart(6,`0`)}`}touch(e,t,n,r=1){let{cols:i,rows:a,now:o}=this.#p,s=Math.round(e/3),c=Math.round((t-this.plan.horizon)/3);for(let e=-r;e<=r;e++)for(let t=-r*2;t<=r*2;t++){let r=s+t,l=c+e;r<1||l<1||r>=i-1||l>=a-1||(o[l*i+r]+=n/(1+Math.abs(t)*.5+Math.abs(e)))}}height(e,t){let{cols:n,rows:r,now:i}=this.#p,a=T(Math.round(e/3),0,n-1);return i[T(Math.round((t-this.plan.horizon)/3),0,r-1)*n+a]}shine(e,t,n,r,i){this.#g([e,t,n,r,0,0,0,0,0,i===`cold`?0:i===`warm`?1:-1])}beam(e,t,n,r,i,a){this.#g([e.x,e.y,n,a,Math.cos(t),Math.sin(t),r,i,1,0])}#g(e){e[3]<.01||this.#u>=sc||(e.forEach((e,t)=>this.#l[(t>>2)*sc*4+this.#u*4+(t&3)]=e),this.#u++)}#_(e,t,n,r,i,a){let{w:o,h:s}=this.plan;if(e<0||t<0||e>=o||t>=s)return;let c=(t*o+e)*4;this.#o[c]=T(n/1.4)*255,this.#o[c+1]=T(r*.25+.5)*255,this.#o[c+2]=i,this.#o[c+3]=a}spark(e,t,n,r,i=0){this.#_(Math.round(e),Math.round(t),n,r,0,i>this.#r.z?96:128)}set(e,t,n,r,i,a=0){this.#_(e,t,n,r,i,a>this.#r.z?240:255)}get near(){return this.#r.d+.16}#v(e){let t=this.#p;for(this.#m+=Math.min(e,.05);this.#m>1/60;){this.#m-=1/60;let{cols:e,now:n,past:r}=t,i=n.length-e-1;for(let t=e+1;t<i;t++){let i=(n[t-1]+n[t+1])*.36+(n[t-e]+n[t+e])*.14;r[t]=(i*2-r[t])*.974}t.now=r,t.past=n}}look(e,t){let{x:n,y:r,d:i,tilt:a}=this.#r;if(t-i<.14)return null;let{vanish:o,horizon:s}=this.plan,c=t/(t-i);return{x:o+(e.x-o-n/t)*c,y:s+a+(e.y-s-r/t)*c,scale:c}}seen(e){return this.look(e,this.#r.z)??{...e,scale:1}}#y(){for(let{word:e,x:t,y:n,z:r,tone:i,dead:a}of this.#n){let o=this.look({x:t,y:n},r);if(!o)continue;let{scale:s}=o,c=Math.round(o.x);[...e].forEach((e,t)=>{if(t!==a)for(let{x:n,y:a}of rl(e))for(let e=0;e<s;e++)for(let l=0;l<s;l++){let u=c+Math.round(n*s)+l,d=Math.round(o.y+(t*9+a)*s)+e;this.spark(u,d,.7,i*.62,r)}});let l=e.length*9*s;for(let e of[.25,.75])this.shine(c+3,o.y+l*e,l*.8,.5,i<0?`accent`:`warm`)}}#b(e,t){let{mist:n,plan:r}=this,{cols:i,rows:a}=n,{horizon:o}=r,s=10+o*.12,c=Math.min(1,e.dt*2*.55);n.step(e.dt*2,t,{rise:0,fade:0,wind:5});let l=n.now;for(let t=0,n=0;t<a;t++){let r=t*4-o-4,a=Math.exp(-Math.abs(r)/(r<0?s*(1+e.fog*1.5):s*1.5)),u=e.fog*(a*.74+.045);for(let r=0;r<i;r++,n++){let i=Z(r*1.3+e.t*3.4+40,t*4.2+e.t*.8)*.65+Z(r*3.1-e.t*2.1,t*9+100)*.35,a=T(u*T((i-.26)*2.3,0,1.6),0,.93);l[n]+=(a-l[n])*c}}}#x(){let e=ns();return e.enter(this,this.plan.w,this.plan.h)||(k(e.load(this,this.#t)),e.send(`table`,48,new Uint8Array(this.#d.buffer),`bytes`),e.send(`flower`,nc.w,new Uint8Array(this.#i.buffer),`bytes`),e.send(`mist`,this.mist.cols,this.mist.now,`half`)),this.#e=e,e}*paint(e,t,n,r,i){let{plan:a}=this,{w:o,h:s,horizon:c,vanish:u,eye:d,scale:f,wide:p}=a,{camera:m,tilt:h,lamp:g,actor:_,lotus:v}=t,y=m.dolly*ic;this.#r={x:m.x,y:m.y,d:y,tilt:h,z:_?.z??9},this.#v(t.dt);let b=this.#x();if(yield,this.#h++%2==0&&(this.#b(t,n),this.#x().send(`mist`,this.mist.cols,this.mist.now,`half`),yield),this.#u=0,this.#o.fill(0),this.#y(),yield,i(),yield,this.#x()!==b)return;b.send(`lamps`,sc,this.#l,`float`),b.sendRows(`over`,o,this.#s),b.send(`ripple`,this.#p.cols,this.#p.now,`half`),this.#f&&=(b.send(`table`,48,new Uint8Array(this.#d.buffer),`bytes`),!1),b.sendRows(`act`,o,_?_.sheet.pixels:this.#c),yield;let x=this.look({x:u-14,y:c+d*f/nc.z},nc.z),S=[v.open*60,v.lean*12,t.t*8].map(Math.round).join();(this.#a===``||v.rise>.01&&S!==this.#a)&&(this.#a=S,function(e,t,n,r){let{w:i,h:a}=nc,o={x:i/2,y:a-14},s=e=>Math.max(0,Math.min(255,Math.round(e)));e.fill(0);for(let c of rc){let{ring:u,wide:d,side:f,front:p,spread:m}=c,h=T(t*1.6-u*.2),g=h*h*(3-2*h),_=c.long*(.42+.58*g),v=l(.1,m,g)+Math.sin(r*.9+u+f*2)*.02,y=Math.sin(v),b=f*y*_+n*Math.cos(v)*16,x=-Math.cos(v)*_*.92+p*y*_*.16,S=Math.hypot(b,x)||1,C=-x/S,w=b/S,I=d*(.62+.38*Math.abs(p))*(.5+g*.5);for(let t=0;t<S;t+=.8){let n=t/S,r=I*Math.sin(Math.PI*n**.8)**.8*(1-n*.25);for(let t=-r;t<=r;t+=.8){let c=Math.round(o.x+b*n+C*t),l=Math.round(o.y+x*n+w*t);if(c<0||l<0||c>=i||l>=a)continue;let u=Math.abs(t)/(r+.01)>.86?.2:0,d=Math.abs((t+60)%4-2)<.5?.06:0,m=.42+n*.42+u-d-(p>0?0:.12),h=s(128+T(f*.5+t/I*.6,-1,1)*127),g=s(128+(1-n)*53);e[l*i+c]=(255<<24|h<<16|g<<8|s(m*255))>>>0}}}}(this.#i,v.open,v.lean,t.t),this.#x().send(`flower`,nc.w,new Uint8Array(this.#i.buffer),`bytes`),yield);let C=il(a,m);yield*b.draw({size:[o,s,c,u],eye:[m.x,m.y,y,h],unit:[f,d,0,0],key:[g.x,g.y,g.reach,g.power],tone:[g.ambient,g.haze,g.low,g.high],sun:[g.r,t.cover,t.drift,t.t%4e3],role:_?[_.z,_.axis,+!!_.front,_.fog]:[0,0,0,0],bud:x?[x.x,x.y,x.scale*(p?.95:.62),nc.h*v.rise]:[0,0,1,0],rest:[t.hang,+!!t.clouds,this.#u,0],water:[t.t%4e3,+!!t.clouds,t.swell,r.wind],hand:[r.x,r.y,r.power,0],ledge:[C.x,C.y,C.scale,a.ledge+8],stir:[r.x,r.y,r.push,0]},t.fog,t.dt,()=>this.#x()===b),e.drawImage(b.canvas,0,0,o,s,0,0,o,s)}before(e){let{w:t,h:n}=this.plan;this.#e&&e.drawImage(this.#e.canvas,0,n,t,n,0,0,t,n)}},nl=new Map;function rl(e){let t=nl.get(e);if(!t){let n=m[e];t=[];for(let e=0;e<7;e++)n.forEach((n,r)=>{n>>e&1&&t?.push({x:r+1,y:e})});nl.set(e,t)}return t}function il(e,t){if(e.wide)return t.place(0,0,ac);let n=t.scale(ac),r=e.w*.2,i=e.horizon;return{x:r-(r+t.x/ac)*n,y:i-(i+t.y/ac)*n,scale:n}}var al=e=>({x:e.ledgeX+(e.wide?118:96),y:e.ledge-36}),ol=e=>({x:e.wall+(e.wide?18:4),y:Math.round(e.h*(e.wide?.2:.24))}),sl=[`#000000`,`#3a1a08`,`#8a4410`,`#d88428`,`#ffc060`,`#ffe6ae`],cl=[`#000000`,`#3c0c1c`,`#8c2238`,`#e24c58`,`#ff8a7c`,`#ffd2c0`],ll=[`#000000`,`#06302e`,`#0c6a66`,`#1fb0a4`,`#66e8d4`,`#d2fff2`],ul={"night-owl":{colors:[{sky:[`#26348a`,`#37469f`,`#5452b0`,`#8560b8`,`#c070b0`,`#f08c9c`,`#ffbf9e`,`#fff0d2`],walls:[[`#1f2f78`,`#2a4590`,`#3563a8`,`#4688bc`,`#66b0c8`,`#9ad4d2`,`#d2eeda`,`#fff6dc`],[`#342a7c`,`#483a96`,`#6450ac`,`#8a68b8`,`#b684bc`,`#dca6bc`,`#f6cfc4`,`#fff0dc`],[`#1c3f7a`,`#225c90`,`#2c80a0`,`#40a4ac`,`#6cc6ba`,`#a2e0cc`,`#d6f2da`,`#fff8e0`]],water:[`#1c3c8a`,`#22549e`,`#2874ae`,`#3498b8`,`#58bcc0`,`#94dccc`,`#d0f0d8`,`#fff6dc`],act:[`#2c4a9c`,`#3468b4`,`#3c8cc4`,`#4cb2cc`,`#78d4d0`,`#b0ecda`,`#e0fae6`,`#fffaec`],stone:[`#2c2f7a`,`#3e4292`,`#585ca8`,`#7a7cba`,`#a29ec8`,`#cabfd2`,`#ecdcd8`,`#fff4e4`]}],warm:sl,accent:ll,bloom:[`#6a2f8c`,`#9a3f9c`,`#cc58a4`,`#f07ca8`,`#ffa4ae`,`#ffc8bc`,`#ffe4d4`,`#fff8ec`],awake:1.5,lamps:1,key:[`#ffd9c0`,`#ffe8cc`],sky:`#8ea2ee`,coat:`#3c5aa8`,scarf:`#ff5c5c`,boat:{hull:`#7a3f56`,trim:`#ffb27a`,skin:`#d99a78`,shirt:`#e8665e`,water:`#2f5a9e`},cable:`#2b3480`,fall:`rain`,flecks:[`#7c98dc`,`#a4c4ec`,`#dcecf4`],light:{from:[.69,.42],to:[.645,.34],r:.19,power:[.6,.8],ambient:.32,haze:.32,low:.56,high:.12},cover:[.5,.25],fog:[.6,.35]},"day-bird":{colors:[{sky:[`#3f78c4`,`#5a92d4`,`#7eaee0`,`#a6c6e4`,`#d2d2d8`,`#f4d2b0`,`#ffdf9e`,`#fff6d8`],walls:[[`#4a5f9e`,`#6a7cae`,`#9498b4`,`#beb0ac`,`#e0c49c`,`#f4d89e`,`#ffeaba`,`#fff8e0`],[`#6a4f86`,`#8f6288`,`#b87a80`,`#d8967a`,`#eeb482`,`#fad09a`,`#ffe6bc`,`#fff8e4`],[`#3f6a98`,`#5688aa`,`#7aa6b2`,`#a4c0b2`,`#ccd4ae`,`#e8e2b0`,`#f8f0c8`,`#fffbe6`]],water:[`#2f74ac`,`#3c8cbc`,`#52a6c6`,`#74bfcc`,`#a0d4ce`,`#cfe4c8`,`#f4eac0`,`#fff8dc`],act:[`#34508e`,`#4c6ca4`,`#7a94bc`,`#acb8c8`,`#d6d2c8`,`#f0e2c4`,`#fff0d0`,`#fffbec`],stone:[`#5c5a92`,`#8076a0`,`#a894a4`,`#ccb0a0`,`#e6c8a0`,`#f6dcae`,`#ffecc8`,`#fffaea`]},{sky:[`#3a86d4`,`#549ce0`,`#78b6ea`,`#9ecdf0`,`#c6e0ee`,`#ecebd2`,`#ffeeb4`,`#fffbe6`],walls:[[`#4c70ac`,`#7090bc`,`#9caec2`,`#c6c4b8`,`#e6d4aa`,`#f8e4ae`,`#fff0c8`,`#fffbe8`],[`#74609a`,`#9c749a`,`#c48c8c`,`#e2a884`,`#f4c48e`,`#fddaa6`,`#ffecc6`,`#fffbea`],[`#42789e`,`#5a98b2`,`#80b6ba`,`#aacebc`,`#d0e0b8`,`#ecebbc`,`#fbf5d2`,`#fffdec`]],water:[`#2c86bc`,`#3a9ecc`,`#50b6d2`,`#74ccd4`,`#a2ded4`,`#d2ecd0`,`#f6f0ca`,`#fffbe4`],act:[`#3a5a9c`,`#5478b0`,`#84a0c6`,`#b6c4d0`,`#dedccf`,`#f5e9cb`,`#fff4d8`,`#fffdf0`],stone:[`#64669e`,`#8a84aa`,`#b2a2ac`,`#d4bca8`,`#ecd2a8`,`#fae4b6`,`#fff0d0`,`#fffcf0`]}],warm:sl,accent:cl,bloom:[`#b04a7c`,`#d8648c`,`#f0849a`,`#fca4a8`,`#ffc4b8`,`#ffdccc`,`#fff0e0`,`#fffaf2`],awake:.2,lamps:.4,key:[`#ffd08a`,`#fff0c4`],sky:`#a8ccf4`,coat:`#c08a5a`,scarf:`#e8442e`,boat:{hull:`#a2543c`,trim:`#ffe2a0`,skin:`#c98a66`,shirt:`#f6f0dc`,water:`#3c8cba`},cable:`#4f6296`,fall:`petal`,flecks:[`#fff6d4`,`#ffe39a`,`#ffffff`],light:{from:[.635,.7],to:[.655,.34],r:.13,power:[.8,.9],ambient:.27,haze:.36,low:.56,high:.03},cover:[.5,.42],fog:[.8,.3]},"mells-parade":{colors:[{sky:[`#6a4cb4`,`#9a54b4`,`#cc5ea4`,`#f07488`,`#ff9468`,`#ffb85c`,`#ffda80`,`#fff4cc`],walls:[[`#6c3284`,`#8e3c88`,`#b64c80`,`#da646c`,`#f28454`,`#ffaa58`,`#ffd07e`,`#fff0c0`],[`#5a3c94`,`#7e489c`,`#a85a98`,`#d07488`,`#ec9478`,`#fcb878`,`#ffd896`,`#fff2cc`],[`#8a2f74`,`#b03c74`,`#d6506a`,`#f06c58`,`#fc904e`,`#ffb45c`,`#ffd684`,`#fff2c6`]],water:[`#5a48a4`,`#8450ac`,`#b05ca4`,`#d87090`,`#f49074`,`#ffb468`,`#ffd88a`,`#fff2cc`],act:[`#7a2f7c`,`#b8488c`,`#ee8494`,`#ffbcaa`,`#ffdcc8`,`#fff0e0`,`#fff8ee`,`#ffffff`],stone:[`#6a3c8c`,`#8c4a90`,`#b46090`,`#d87c84`,`#f09c7c`,`#fcbe84`,`#ffdca2`,`#fff4d4`]}],warm:[`#000000`,`#4a1404`,`#a03c08`,`#ec7418`,`#ffae48`,`#ffe09a`],accent:ll,bloom:[`#a02c7c`,`#cc4088`,`#ee6090`,`#ff889a`,`#ffb0a6`,`#ffd2bc`,`#ffecd8`,`#fffaf0`],awake:.4,lamps:.5,key:[`#ffb868`,`#ffc878`],sky:`#e8a0c8`,coat:`#2f8f96`,scarf:`#ffd24a`,boat:{hull:`#8a3a5c`,trim:`#ffd27a`,skin:`#c98a66`,shirt:`#3fc1b5`,water:`#a85aa0`},cable:`#6a3a80`,fall:`paper`,flecks:[`#ffcf5c`,`#ff6f91`,`#e052b4`,`#fff3d2`,`#48cbbd`,`#ff8a3c`],light:{from:[.66,.5],to:[.64,.68],r:.15,power:[.85,.9],ambient:.36,haze:.54,low:.7,high:.2},cover:[.45,.6],fog:[.5,.6]},"only-instrumental":{colors:[{sky:[`#6680d0`,`#8890dc`,`#b09ee0`,`#d8a8d4`,`#f4b4c0`,`#ffc8b0`,`#ffe0bc`,`#fff8e8`],walls:[[`#5c62ac`,`#7a76bc`,`#a08cc6`,`#c6a2c6`,`#e6b8c0`,`#f8cfbc`,`#ffe4cc`,`#fff8ec`],[`#7a589e`,`#9c6aa8`,`#c280ac`,`#e098ac`,`#f4b4ae`,`#ffd0b8`,`#ffe6cc`,`#fff8ec`],[`#4c78ac`,`#6692ba`,`#8cacc6`,`#b4c2ca`,`#d8d2c8`,`#f0dfc6`,`#ffecd2`,`#fffaee`]],water:[`#8084cc`,`#a094d6`,`#c4a4d6`,`#e4b2ca`,`#f8c2be`,`#ffd4bc`,`#ffe8d0`,`#fffaf0`],act:[`#6c64b0`,`#907cbc`,`#b896c4`,`#dcb0c4`,`#f4c8c0`,`#ffdcc6`,`#ffeeda`,`#fffcf4`],stone:[`#6464a8`,`#847cb8`,`#a896c4`,`#ccb0c8`,`#e8c6c4`,`#f8dac8`,`#ffecd8`,`#fffaf0`]}],warm:sl,accent:cl,bloom:[`#3c8c8c`,`#54a89c`,`#7cc4ac`,`#a8dcbc`,`#d0eccc`,`#eef6d8`,`#fffbe6`,`#fffef6`],awake:.36,lamps:.45,key:[`#ffc4a0`,`#ffdcae`],sky:`#c4bcf4`,coat:`#6a72b8`,scarf:`#f0506a`,boat:{hull:`#8a5a8c`,trim:`#ffe0a8`,skin:`#c98a70`,shirt:`#fff0e0`,water:`#c0a4d2`},cable:`#6a68ac`,fall:`petal`,flecks:[`#ffd6e0`,`#ffffff`,`#ffb6c4`],light:{from:[.65,.78],to:[.65,.5],r:.14,power:[.65,.75],ambient:.27,haze:.29,low:.47,high:.02},cover:[.5,.45],fog:[.6,.5]}},dl=class{plan;kind;#e;#t;#n;#r;#i;#a;#o=null;constructor(e,t,n){this.plan=e,this.kind=t;let r=t===`rain`?.95:t===`paper`?.4:.22;this.#e=Math.round(e.w*r*(e.wide?1:1.3));let i=e=>Float32Array.from({length:this.#e},()=>n()*e);this.#t=i(e.w),this.#n=i(e.h),this.#r=new Float32Array(this.#e),this.#i=new Float32Array(this.#e),this.#a=i(1)}draw(e,t,n,r){let{plan:i,kind:a}=this,{mouse:o,dt:s,camera:c}=t,{amount:l,gravity:u,colors:d,floor:f,onHit:p}=r,m=a===`rain`?380:a===`paper`?20:12,h=1-o.charge*.9,g=a===`rain`?7:3,_=i.vanish,v=i.horizon,y=this.#e*l,b=this.#o??=Uint8Array.from({length:this.#e},(e,t)=>+(t<y));for(let r=0;r<this.#e;r++){if(!b[r]){if(r>=y)continue;b[r]=1,this.#n[r]=u<0?i.h:-6}let l=.35+this.#a[r]**2*.95,x=this.#t[r],S=this.#n[r],C=n.at(x,S),w=a===`rain`?0:Math.sin(t.t*(1+l)+r)*9,I=m*l*u*h,D=a===`rain`?1.5:.9;if(this.#r[r]+=(C.x*D*l+w-this.#r[r])*Math.min(1,s*g),this.#i[r]+=(I+C.y*D-this.#i[r])*Math.min(1,s*g),o.charge>.05||o.release>.2){let e=o.x-x,t=o.y-S,n=Math.hypot(e,t)+6;if(n<150){let i=o.charge*1100*(1-n/150)*s,a=o.release>.2?-o.release*700*(1-n/150):0,c=n<20?-1:1;this.#r[r]+=e/n*(i*c+a)+-t/n*i*1.1,this.#i[r]+=t/n*(i*c+a)+e/n*i*1.1}}let O=c.speed*l*l*2.4*s,k=x+this.#r[r]*s+(x-_)*O,M=S+this.#i[r]*s+(S-v)*O;if(l>.9&&k>f.x&&S<f.y&&M>=f.y&&(a===`rain`&&p(k),M=-8,k=Math.random()*i.w),r>=y&&(M===-8||M>i.h+4||M<-10)&&(b[r]=0),M>i.h+4&&(M=-6),M<-10&&(M=i.h-2),k>i.w+6&&(k=-5),k<-6&&(k=i.w+5),this.#t[r]=k,this.#n[r]=M,e.fillStyle=d[a===`rain`?l>1.12?2:+(l>.7):r%d.length],a===`rain`){let t=Math.hypot(this.#r[r],this.#i[r])+1,n=T(t/34,1,12)*l,i=this.#r[r]/t,a=this.#i[r]/t,o=Math.abs(a)>.7?2:1;for(let t=0;t<n/2;t++)e.fillRect(Math.round(k-i*t*2),Math.round(M-a*t*2),1,o)}else{let n=l>.75?2:1,i=Math.sin(t.t*(3+l)+r*1.7)>0;e.fillRect(Math.round(k),Math.round(M),n,i?n:1)}}}},eu=.62,tu=7,nu=.15,ru=18,iu=.5;function*au({id:e,song:t,seed:n,plan:r},i){let{w:a,h:u,wide:d}=r,f=F(n),m=yield*tl.open(r,i),h=new v,_=new ti;e===`mells-parade`&&(yield*cr()),yield;let y=function(e,t){return e===`day-bird`?new er(t):e===`mells-parade`?new ei(t):e===`only-instrumental`?new tr(t):new dn(t)}(e,{plan:r,gale:_,particles:h,seed:n});yield;let b=new cn(a,u),x=e===`mells-parade`?null:new ii(r,t.boat);yield;let S=new dl(r,t.fall,f),C=Math.round(d?u*.17:u*.085),I=r.ledge+7;yield;let D=new sa(r.ledgeX+(d?44:38),I,C,t.coat,.3+t.light.ambient*.5),O=al(r);yield;let k=new ra({x:O.x+1,y:O.y-1},c(t.sky).map(e=>e/255*(1+t.light.ambient*1.6))),M=ol(r),ee=[r.ledgeX+20,r.ledgeX+(d?84:62)],te=new p(0,1.6,1),j=[0,1].map(e=>({x:e?1.25:-1.7,angle:new p(-1.4-e*.4,1.4,.8)})),A=[0,1,2].map(e=>({from:{x:a*(d?.5+e*.09:.2+e*.3),y:-12},to:{x:a+14,y:u*(d?.13+e*.05:.1+e*.03)},sag:new p(14+e*9,1.5+e*.4,.12),swing:new p(0,1.7+e*.3,.1)})),ne=-1,re=-1,ie=-1,ae=n%90,P=9,oe=0,se=0,ce=[],le=0,B=0,ue=e===`only-instrumental`&&!d?w(a,u,()=>{}):void 0,de={x:0,y:0,scale:1},et=(e,t)=>({x:(e-de.x)/de.scale,y:(t-de.y)/de.scale}),tt=e=>{oe+=(.75+e.mid*1.5+e.level*.5-oe)*Math.min(1,e.dt*.8),(P-=e.dt*oe)<-.62*tu-5&&(P=ru),B*=Math.exp(-e.dt*3);let n=t.lamps,{vanish:i,horizon:o,scale:s,eye:c}=r,u=(e,t,n)=>m.look({x:i+e*s/n,y:o+(c-t)*s/n},n);for(let e=6;e>=0;e--)for(let t=11;t>=0;t--){let r=t===0&&e>0,i=P+(e+(t+1)/12)*eu,o=Math.max(m.near,i-eu/12);if(i<=o||o>ru)continue;let d=u($.x,$.deck,o),f=u($.x,$.deck,i);if(!d||!f)continue;let p=Math.floor(f.x),h=Math.min(a,Math.ceil(d.x));for(let a=Math.max(0,p);a<h;a++){let c=(a-p)/Math.max(1,d.x-f.x),h=1/l(1/i,1/o,c),g=u($.x,$.deck,h);if(!g)continue;let _=nu*(r?.86:1)*s*g.scale/h,v=t>0&&c>.16&&c<.84,y=(e*12+t)%5==2&&c>.35&&c<.7,b=T(1-h*.05);for(let e=Math.max(0,Math.round(g.y-_));e<g.y;e++){let t=(g.y-e)/_,i=v&&t>.4&&t<.8&&!(y&&t<.68);m.set(a,e,r?.24:t>.94?.9:t<.3?.42:.66,i?.8*b*n:t<.34&&t>.2&&!r?-.5:0,Q.stone,h)}}if(t===6&&o<3.4){let e=u($.x,c,o);e&&(m.shine(e.x,e.y+6,60/o,.3*n*T((o-.5)*3),`warm`),B=Math.max(B,n*T(1.6-o)))}}if(P<=m.near||P>ru)return;let d=u($.x,$.deck,P),f=u($.x+.15,$.deck,P);if(!d||!f)return;let p=Math.max(1,f.x-d.x),h=nu*s*d.scale/P;for(let e=Math.max(0,Math.round(d.x));e<Math.min(a,f.x);e++)for(let t=Math.max(0,Math.round(d.y-h));t<d.y;t++){let r=(e-d.x)/p,i=(d.y-t)/h;if(i>1-Math.max(0,Math.abs(r-.5)-.3)*.9)continue;let a=i>.42&&i<.82&&r>.12&&r<.88,o=i>.16&&i<.3&&Math.abs(Math.abs(r-.5)-.28)<.09;m.set(e,t,a?.2+i*.3:o?1:.52,o?.9*n:i<.38&&i>.33?-.5:0,Q.stone,P)}m.shine((d.x+f.x)/2,d.y-h*.25,Math.min(46,10+40/P),.6*n*T((ru-P)/3)*T((P-.6)*.5,.12,1),`cold`)},nt=e=>{se+=e.dt*(.2+e.level*.6);let n=t.lamps;for(let e=0;e<34;e++){let t=e%2==0,i=e*.618%1*.7+e/60,a=s(se*(t?.2:-.248)+i,1),o=1.6+(t?a:1-a)*13,c=r.vanish-(t?.62:.5)*r.scale/o,l=r.horizon-(t?.42:.55)*r.scale/o,u=m.look({x:c,y:l},o),d=T(Math.min(a,1-a)*9);u&&m.spark(u.x,u.y,0,(t?-.34:.5)*n*T(1.2-o/16)*d,o)}},rt=(e,n)=>{for(let r of A){let i=n.camera.place(r.from.x,r.from.y,.55),a=n.camera.place(r.to.x,r.to.y,.55),o={x:(i.x+a.x)/2,y:(i.y+a.y)/2},s=_.at(o.x,o.y);r.swing.to(T(s.x*.07,-14,14),n.dt),r.sag.to(18*y.gravity+T(s.y*.05,-9,9),n.dt);let c=Math.min(3,Math.round(i.scale)),u=i;for(let n=1;n<=14;n++){let o=n/14,s=4*o*(1-o),d={x:l(i.x,a.x,o)+s*r.swing.value*i.scale,y:l(i.y,a.y,o)+s*r.sag.value*i.scale,scale:1};E(e,u.x,u.y,d.x,d.y,t.cable,c),u=d}}};yield;let L=C*2,R=e===`only-instrumental`?[]:null;for(let e=0;R&&e<34;e++)R.push({image:w(L,L,()=>{}),t:-1}),e%4==3&&(yield);let z=w(r.wall-r.ledgeX,13,()=>{}),it=z.getContext(`2d`);for(let e=0;R&&it&&e<13;e++){e%3==0&&(yield);for(let n=Math.round(g(e*3)*4);n<z.width;n++){let r=g(n*.37+e*5.1)*.6+g(n*1.9+e)*.4,i=e===12?.55:e===0?.3:0,a=T(.2+r*.4+i*r);o(it,n,e,1,1,N(t.colors[0].stone[1],t.colors[0].stone[6],a))}}let V=0,at=(e,n,i,a)=>{let o=a.progress,s=Y(o,.44,.66)-Y(o,.84,.92);if(s<=0){n.forEach(e=>e.t=-1);return}let c=Math.round(D.body.x-L/2);if(n[V].t<0||a.t-n[V].t>=.0155){V=(V+1)%n.length;let e=n[V].image.getContext(`2d`);if(!e)return;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,L,L),e.translate(-c,-(I-L+6)),D.draw(e,i,t.scarf,!1),n[V].t=a.t}let l=n[V];for(let e of n)e.t>=0&&Math.abs(a.t-iu-e.t)<Math.abs(a.t-iu-l.t)&&(l=e);let u=Math.round(I-C*(d?2.32:2.12)-(1-s)*C*2.4);e.drawImage(z,r.ledgeX,u-10),e.save(),e.translate(c,u),e.scale(1,-1),e.drawImage(l.image,0,-L+6),e.restore()},ot=e=>{let[n,r]=t.colors,i=Math.round(e*60),a=i===re?ie:r?Y(e,.1,.8):0;if(re=i,a!==ie){ie=a;let e=(e,t)=>e.map((e,n)=>t?N(e,t[n],a):e),i=(e,n)=>m.palette(e,n,t.warm,t.accent),{walls:o}=n;i(Q.wall,e(o[0],r?.walls[0])),i(Q.plaster,e(o[1],r?.walls[1])),i(Q.tile,e(o[2],r?.walls[2])),i(Q.sky,e(n.sky,r?.sky)),i(Q.water,e(n.water,r?.water)),i(Q.act,e(n.act,r?.act)),i(Q.stone,e(n.stone,r?.stone)),i(Q.bloom,t.bloom)}};return{paint:function*(n,i){let o=i.progress-(ne<0?i.progress:ne),s=Math.max(Math.abs(o)*2.6,.08)*i.dt;ne=i.progress-Math.sign(o)*Math.max(0,Math.abs(o)-s);let c=ne,f={...i,progress:c},{mouse:p,dt:g,camera:v}=f;_.t=f.t,_.base=y.wind*(.75+f.level*.7),_.gust=10+f.bass*26,_.ride(f.flow),y.step(f);let C=Math.round(te.to(y.tilt+p.charge*5,g)),w=il(r,v);de=w,ot(c),yield;let{from:O,to:A,r:re,power:ie,ambient:P,haze:oe,low:se,high:E}=t.light,L=l(ie[0],ie[1],Y(c,.7,.98)),z={x:l(O[0],A[0],c)*a,y:l(O[1],A[1],Y(c,0,.95))*r.horizon,r:re*Math.min(r.horizon,a),power:L,reach:d?120:96,ambient:P,haze:oe,low:se,high:E};ae+=g*(2+f.level*5),e===`night-owl`&&p.release>.45&&h.burst(p.x,p.y,70,[`#8ff2e4`,`#ff9d86`,`#ffe3b0`],150,40);let it=Y(v.dolly,.5,.95);le+=(+(v.dolly>.9)-le)*Math.min(1,g*.7),y.stand&&(b.pixels.fill(0),yield*y.paint(b,f)),yield;let F={x:p.x,y:p.y,power:p.here?(.34+p.charge*.5)*t.lamps:0,push:p.here?T(p.vx/500,-1,1):0,wind:T(_.base/60,-.8,.8)+f.bass*.25};x?.step(f,m,_);let V=+(e===`night-owl`);if(yield*m.paint(n,{t:f.t,dt:g,camera:v,tilt:C,lamp:z,cover:l(t.cover[0],t.cover[1],Y(c,.2,.9)),drift:ae,fog:l(t.fog[0],t.fog[1],Y(c,.1,.8)),hang:y.hang,swell:y.swell,clouds:e===`only-instrumental`,actor:y.stand&&{sheet:b,...y.stand},lotus:{rise:it,open:Y(le,.15,.95),lean:p.here?T((p.x-r.vanish)/160,-1,1):Math.sin(f.t*.4)*.3}},_,F,()=>{nt(f),tt(f),y.light?.(m,f),x?.light(m),p.here&&m.shine(p.x,p.y,72+p.charge*40,(.3+p.charge*.4)*t.lamps,`warm`),V>0&&j.forEach((e,t)=>{let n={x:r.vanish+e.x*r.scale/4.5,y:r.horizon-.95*r.scale/4.5},i=m.look(n,4.5);if(!i)return;let a=-Math.PI/2+Math.sin(f.t*(.17+t*.07)+t*2)*.62,o=p.here&&p.y<i.y-8;e.angle.to(o?Math.atan2(p.y-i.y,p.x-i.x):a,g*2),m.beam(i,e.angle.value,u*.62,1,17,(t?.24:.36)*V)})}),f.title(n,ue),m.before(n),x){let e=w.y+r.ledge*w.scale,t=w.x+r.ledgeX*w.scale;n.save(),n.beginPath(),n.rect(0,0,a,e),n.rect(0,e,Math.max(0,t),Math.max(0,u-e)),n.clip(),x.draw(n,f,m.color(.8,.1)),n.restore()}yield;let st=e=>{n.save(),n.translate(w.x,w.y),n.scale(w.scale,w.scale),n.imageSmoothingEnabled=!1,e(),n.restore()},ct=et(p.x,p.y),lt={...f,mouse:{...p,x:ct.x,y:ct.y}},ut=e===`only-instrumental`?Y(c,.68,.74)-Y(c,.81,.85):0;D.step(lt,_,{arm:k.wantsArm,gravity:y.gravity,range:ee,awe:y.awe,reach:ut}),k.step(lt,_,{x:D.hand.x,y:D.hand.y-2}),p.release>.3&&D.recoil(Math.sign(D.body.x-ct.x)*p.release*1.6/w.scale),yield;let dt=N(t.key[0],t.key[1],c),en=[{x:r.vanish-60,y:r.horizon-130,z:90,color:t.sky,power:1.1+P*2.4,reach:170},{x:z.x,y:z.y,z:-70,color:dt,power:4.5*z.power,reach:150},{x:M.x+6,y:M.y+60,z:26,color:t.accent[4],power:.34*t.lamps,reach:60},{x:r.vanish+90,y:r.horizon-10,z:-40,color:t.warm[4],power:B*1.1,reach:80},{x:ct.x,y:ct.y,z:26,color:`#ffcf94`,power:p.here?(.95+p.charge)*t.lamps:0,reach:46}];st(()=>D.draw(n,en,t.scarf)),yield,R&&st(()=>at(n,R,en,f)),st(()=>k.draw(n,en,f.t)),yield,ce=ce.filter(e=>(e.age+=g*7)<3),st(()=>{n.fillStyle=m.color(.85);for(let{x:e,age:t}of ce){let r=I-6+e*7%11,i=Math.round(t*1.4);n.fillRect(Math.round(e-i),Math.round(r-Math.sin(t)*3),1,1),n.fillRect(Math.round(e+i),Math.round(r-Math.sin(t)*2),1,1)}}),yield,S.draw(n,f,_,{amount:t.fall===`petal`?1:y.weather,gravity:y.gravity,colors:t.flecks,floor:{x:w.x+r.ledgeX*w.scale,y:w.y+I*w.scale},onHit:e=>{ce.length<40&&ce.push({x:et(e,0).x,age:0})}}),h.draw(n,g),rt(n,f)},tintAt:ot,poke(e,t){let n=et(e,t),{chest:i}=D;Math.hypot(n.x-i.x,n.y-i.y)<C*.5?k.call():t>r.horizon+6&&(n.x<r.ledgeX||n.y<r.ledge)?m.touch(e,t,15,2):k.hunt({x:n.x,y:Math.min(n.y,r.horizon-8)})},jump(){ne=-1},leave:()=>m.leave()}}var ou=.55,su=(e,t)=>O(function*(n){let r=function(e,t){let{w:n,h:r,wide:i}=e,a=ul[t]?t:`night-owl`;return{id:a,song:ul[a],seed:[...a].reduce((e,t)=>e*31+t.charCodeAt(0),7)%9973,plan:{w:n,h:r,wide:i,horizon:Math.round(r*(i?.505:.345)),vanish:Math.round(n*(i?.6:.42)),scale:n*(i?.3:.55),eye:.35,ledge:Math.round(r*(i?.7:.47)),ledgeX:Math.round(n*(i?.63:.4)),wall:Math.round(n*(i?.921:.957))}}}(e,t),i=yield*el(r.plan,r.seed,r.song.awake);if(n()){let e=yield*au(r,i);for(let t of[null,ou,null]){yield;let r=n();r&&(e.jump(),yield*e.paint(r.ctx,t===null?r.f:{...r.f,progress:t}))}e.leave(),yield}let{paint:a,poke:o,tintAt:s}=yield*au(r,i);return yield,s(n()?.f.progress??0),{poke:o,draw:(e,t)=>k(a(e,t))}}),cu={"night-owl":lt,"day-bird":t,"mells-parade":n,"only-instrumental":sn};export{cu as designs,su as factory};