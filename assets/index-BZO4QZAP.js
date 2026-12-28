const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./rain-city-DRLr9YV6.js","./type-mesh-CwXamOXc.js","./opening-CIAnw1Ei.js","./barrio-crew-CpAlzT9U.js","./barrio-rig-CPZuxNA4.js","./wilds-BRwnlS_0.js","./late-set-CSEaqvy8.js","./type-round-B72KMRdz.js","./orrery-C79pTTOF.js","./slow-strata-D8x8Lhea.js","./barrio-vxzg7S5g.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ne=Array.isArray,_e=Array.prototype.indexOf,nc=Array.prototype.includes,uc=Array.from,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyDescriptors,s=Object.prototype,c=Array.prototype,l=Object.getPrototypeOf,u=Object.isExtensible,d=Object.prototype.hasOwnProperty,f=()=>{},p=1<<24,m=2048,h=4096,g=8192,_=16384,v=32768,y=1<<25,b=65536,x=1<<19,S=1<<28,C=1<<21,w=1<<22,T=1<<23,E=1<<26,D=Symbol(`$state`),O=Symbol(`component`),k=Symbol(`legacy props`),A=Symbol(`attributes`),j=Symbol(`class`),ee=Symbol(`style`),M=Symbol(`text`),te=Symbol(`form reset`),e=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`),re={},ie=Symbol(`uninitialized`);function ae(e){console.warn(`https://svelte.dev/e/hydration_mismatch`)}var N=!1;function oe(e){N=e}var se=!1;function ce(e){se=e}var P;function le(e){if(e===null)throw ae(),re;return P=e}function ue(){return le(fr(P))}function F(e){if(N){if(fr(P)!==null)throw ae(),re;P=e}}function de(e=1){if(N){for(var t=e,n=P;t--;)n=fr(n);P=n}}function fe(e=!0){for(var t=0,n=P;;){if(br(n)===8){var r=ei(n)??``;if(r===`]`){if(t===0)return n;--t}else(r===`[`||r===`[!`||r.startsWith(`[?`)||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=fr(n);e&&Er(n),n=i}}function pe(e){if(!e||br(e)!==8)throw ae(),re;return ei(e)??``}function me(e){return e===this.v}function he(e){return!function(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}(e,this.v)}function ge(e){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function t(e){throw Error(`https://svelte.dev/e/invalid_bundler_config`)}var ve=[];function ye(){var e=ve;ve=[],function(e){for(var t=0;t<e.length;t++)e[t]()}(e)}function be(e){if(ve.length===0&&!wt){var t=ve;queueMicrotask(()=>{t===ve&&ye()})}ve.push(e)}function xe(){for(;ve.length>0;)ye()}var Se=~(m|h);function I(e,t){e.f=e.f&Se|t}function Ce(e){e.f&512||e.edges===null?I(e,0):I(e,h)}var we=null;function Te(e){we=e}function L(e,t=!1,n){we={p:we,i:!1,c:null,e:null,s:e,x:null,r:wa,l:null}}function Ee(e){var t=we,n=t.e;if(n!==null){t.e=null;for(var r of n)_i(r)}return e!==void 0&&(t.x=e),t.i=!0,we=t.p,R(e)}function R(e={}){return i(e,O,{value:!0}),e}function et(){return!0}var tt=null;function nt(e,t,n,r){r(t.map(et()?it:at))}function rt(e){for(;e.merged!==null;)e=e.merged;return e}function it(e){var t=2|m;return wa!==null&&(wa.f|=x),{ctx:we,deps:null,dv:null,edges:null,effects:null,equals:me,f:t,fn:e,reactions:null,mv:0,rv:0,v:ie,wv:0,parent:wa,ac:null}}function z(e){let t=it(e);return eo(t),t}function at(e){let t=it(e);return t.equals=he,t}function ot(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)ra(t[n])}}function st(e){var t=wa,n=e.parent;if(!ga&&n!==null&&e.v!==ie&&n.f&24576)return console.warn(`https://svelte.dev/e/derived_inert`),Ce(e),e.v;Ta(n);try{return ot(e),ns(e)}finally{Ta(t)}}function ct(e){if(Eo(e)){var t=St?.records,n=t?.get(e),r=n===void 0?null:wo(e);if(n!==void 0&&xo(n.deps,n.dv,r)){if(To(r))return;t.delete(e),ss(e,n)}else st(e)}}function lt(e){return e}function ut(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&ps(t)}var dt=null,ft=null,pt=null,mt=null,ht=null;function gt(e){ht=e}function _t(e){var t=ht={reverted_values:new Map(ht?.reverted_values),derived_cache:null,parent:ht};for(let[n,r]of e??[])t.reverted_values.set(n,r);return t}function vt(e,t){for(var n=ht;n!==null;n=n.parent){var r=n.reverted_values;if(t!==void 0){var i=r.get(e);if(i===void 0||i.v===bt(e))continue;r.set(t,{v:t.v,wv:yo(),e:!1,assigned:!1})}r.delete(e),n.derived_cache?.clear()}}var yt=null;function bt(e){return(yt?.get(e)??e).v}var xt=null,St=null,Ct=null,wt=!1,Tt=null,Et=null,en=0,tn=0;function nn(){return++tn}var rn=1,an=null,on=0,sn=[],cn=[],ln=class e{id=rn++;started=!1;linked=!0;prev=null;next=null;async_deriveds=null;current=new Map;previous=new Map;records=null;folded=[];#e=null;#t=null;#n=null;#r=[];#i=null;#a=null;#o=[];#s=null;#c=null;is_fork=!1;merged=null;merge_requests=null;constructor(){ft===null?dt=ft=this:(ft.next=this,this.prev=ft),ft=this}#l(){return!1}#u(e){if(this.#s?.has(e))return!0;if(this.#c?.has(e))return!1;if(e.f&268435456)return!0;for(var t=this.folded.length-1;t>=0;t--){var n=this.folded[t];if(n.#s?.has(e))return!0;if(n.#c?.has(e))return!1}return!1}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#u(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){(this.#s??=new Set).add(e),this.#c?.delete(e)}unskip_effect(e){(this.#s?.delete(e)||!this.#c?.has(e)&&e.f&268435456)&&this.revalidate_branch(e),(this.#c??=new Set).add(e)}get has_skipped_branches(){return this.#s!==null&&this.#s.size>0}unskip_new_effect(e){(this.#c??=new Set).add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var n=t.f;!(n&24576)&&!this.#u(t)&&(!(n&131168)&&t.fn!==null&&this.schedule(t,h),this.revalidate_branch(t))}}#d(e){var t=[];for(let i of this.#o)if(!(i.f&24576||!(i.f&6144))){for(var n=i,r=!1;n.parent!==null;)if((n=n.parent).f&96){if(n.wv===e){r=!0;break}n.wv=e}r||t.push(n)}return this.#o=[],t}#f(){for(var e=this;e!==null;)e=e.#p()}#p(){if(pt=mt=this,this.#n!==null&&this.#r.length>0){for(let e of this.#r){var t=this.#n.get(e)??0;t<=1?this.#n.delete(e):this.#n.set(e,t-1)}this.#r.length=0}if(ht?.derived_cache?.clear(),this.started=!0,an=this.id,this.#a!==null){for(let[e,t]of this.#a)this.#x(e,t);this.#a.clear()}this.activate();var n=Tt=[],r=[],i=Et=[];for(on+1;this.#o.length>0;){en++>1e3&&(this.#C(),fn());var a=++on,o=this.#d(a);sn.push(o),cn.push(a);try{for(let e=0;e<o.length;e++){var s=o[e];s.f&16384||this.#m(s,n,r,a)}}catch(e){let t=this.#l();if(t)this.#y(r),this.#y(n),this.#y(this.#o),this.#y(i);else{for(let e of this.#o)I(e,0);for(let e of i)I(e,0)}this.#o=[];for(let e of o)Sn(e,0);throw t||this.discard(),e}finally{sn.pop(),cn.pop()}if(this.#o.length>0){for(let e of r)this.#o.push(e);for(let e of n)this.#o.push(e);r.length=0,n.length=0}}if(pt=null,i.length>0){var c=e.ensure();for(let e of i)e.f&6144&&c.schedule(e,h)}if(Et=Tt=null,this.merge_requests!==null&&this.merge_requests.size>0){let e=Array.from(this.merge_requests,rt).filter(e=>e!==this&&e.linked&&!e.is_fork).sort((e,t)=>e.id-t.id);if(this.merge_requests.clear(),e.length>0){this.#y(r),this.#y(n);for(var l=this,u=e.length;u--;){var d=e[u];d!==l&&(d.#_(l),l=d)}return l}}let f=this.#h();if(f)return this.#y(r),this.#y(n),f.#_(this),f;this.#S(!0),this.#b(this.#e);var p=pn,m=mn;try{pn=!0,vn(n,vn(r))}finally{pn=p,mn=m}this.#i?.resolve();var g=pt;if(this.#n?.size||this.#o.length!==0&&g===null||this.#C(),g!==null&&ht!==null)for(let[e,t]of ht.reverted_values)g.previous.get(e)?.wv!==t.wv&&ht.reverted_values.delete(e);return g}#m(e,t,n,r){e.wv=r-1;for(var i=e.first;i!==null;){var a=i.f,o=!!(a&96);if(!(o&&i.wv<r||a&139264||this.#u(i))&&i.fn!==null){o?a&64&&(i.wv=r-1):a&4?t.push(i):a&1048576?n.push(i):Eo(i)&&ps(i);var s=i.first;if(s!==null){i=s;continue}}for(;i!==null;){var c=i.next;if(c!==null){i=c;break}i=i.parent}}}#h(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#g(e))return e;return null}#g(e){for(let t of this.current.keys())if(e.current.has(t))return!0;return!1}#_(e){if(e.merge_requests!==null){for(let t of e.merge_requests)(this.merge_requests??=new Set).add(t);e.merge_requests.clear()}for(let[t,n]of e.current){if(!this.previous.has(t)){let n=e.previous.get(t);n&&this.previous.set(t,n)}this.current.set(t,n)}for(let[t,n]of e.records??[])t.f&16||(this.records?.get(t),(this.records??=new Map).set(t,n),e.records?.delete(t));if(e.#r.length>0){for(let t of e.#r)this.#r.push(t);e.#r.length=0}if(e.#a!==null){for(let[t,n]of e.#a)this.#v(t,n);e.#a.clear()}let t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#C()}#v(e,t){(t===2048||this.#a?.get(e)!==2048)&&(this.#a??=new Map).set(e,t)}#y(e){for(var t=0;t<e.length;t+=1){var n=e[t],r=n.f&(m|h);r!==0&&(this.#v(n,n.dv===null?h:r),I(n,0))}}capture(e,t,n,r=!1,i=null){var a=this.previous.get(e),o=function(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}(this,e);a===void 0&&((a=o?.previous.get(e))!==void 0||e.v===ie&&e.f&4194306||(a={v:e.v,wv:e.wv,e:(e.f&T)!==0,assigned:(e.f&E)!==0}),a!==void 0&&this.previous.set(e,a)),ga?vt(e):a!==void 0&&(ht?.reverted_values.set(e,a),ht?.derived_cache?.clear());var s={v:t,wv:n?e.wv:yo(),e:r,assigned:!!(e.f&2),async:(e.f&w)!==0};this.current.set(e,s),pn&&(mn??=new Set).add(e),yt?.set(e,s),n&&_o(),xt?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,s),!this.is_fork&&!n&&o===null&&function(e,t){_o(),e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|T:e.f&~T,e.f&2&&(e.f|=E,Ce(e))}(e,s),n||(tn++,this.mark(e,m,i))}deactivate(){pt=mt=St=null}flush(){var e=_t(this.previous);try{this.#f()}finally{en=0,Et=Tt=Ct=null,ht=e.parent,this.deactivate()}}discard(){this.#b(this.#t),this.#C(),this.#i?.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#e??=new Map).set(e,gn?.size?gn:null)}ondiscard(e){(this.#t??=new Map).set(e,gn?.size?gn:null)}#b(e){e!==null&&e.size!==0&&(vs(()=>{for(let[n,r]of e)if(r===null)n(this);else{var t=_t();for(let[e,n]of r)t.reverted_values.has(e)&&t.reverted_values.set(e,n);try{n(this)}finally{ht=t.parent}}}),e.clear())}settled(){return(this.#i??=function(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}()).promise}static ensure(){if(pt===null){let t=pt=new e;mt===null&&!wt&&be(()=>{t.started||t.flush()})}return pt}activate(){pt=this,St=this,an!==this.id&&(an=null)}with_view(e){return St===this?e():function(e){var t=St;St=null;try{return e()}finally{St=t}}(()=>(this.activate(),e()))}get_record(e){return this.records?.get(e)}mark(e,t,n=null){var r=e.reactions;if(r!==null)for(var i=et(),a=r.length,o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==wa){var l=(c&m)===0;if(vi&&c&131072){if(!this.is_fork){l&&I(s,t);var u=s;yn.size===0&&be(bn),yn.set(u,this)}}else if(c&2){l&&I(s,t);var d=s;xt?.delete(d),d.mv!==tn&&(d.mv=tn,this.mark(d,h,n))}else if(l){var f=s;c&16&&hn!==null&&(I(f,t),hn.add(f)),n===null?this.schedule(f,t):(I(f,t),n.push(f))}}}}schedule(e,t){Ct=e,mt===this||!this.started&&!this.is_fork&&e===ba||!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&St===null?this.#x(e,t):(e.f&2097152||(t=h),this.#v(e,t))}#x(e,t){e.f&2048||I(e,t),this.#o.push(e)}#S(e=!1){var t=this.records;if(t!==null){this.records=null;for(let[n,r]of t)n.f&16386||(e&&ss(n,r),ls(n))}}#C(){if(this.linked){var e=this.prev,t=this.next;e===null?dt=t:e.next=t,t===null?ft=e:t.prev=e,this.linked=!1,this.#S()}}};function un(e){return dn(e)}function dn(e){var t=wt,n=St===pt?null:St;wt=!0;try{var r;for(e&&(dn(),r=e());;){if(xe(),pt===null)return r;pt.flush()}}finally{wt=t,St=n}}function fn(){try{ge()}catch(e){di(e,Ct)}}var pn=!1,mn=null,hn=null,gn=null;function _n(e){if((e.f&32772)!=4)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function vn(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&24576)&&!pt?.is_skipped(i)&&!_n(i)&&Eo(i)){hn=new Set;var a=io;if(ps(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&aa(i),hn?.size>0){var o=ht;t!==null&&_t(t);var s=gn;gn=new Map(t);try{for(let e of hn){if(e.f&24576||pt?.is_skipped(e))continue;let t=[e],n=e.parent;for(;n!==null;)hn.has(n)&&(hn.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||pt?.is_skipped(n)||ps(n)}}}finally{gn=s,hn?.clear(),ht=o}}if(io!==a&&pt!==null&&mn!==null)for(let e of mn){var c=pt.current.get(e);c!==void 0&&c.wv>a&&(t??=new Map).set(e,c)}}mn?.clear()}return hn=null,t}var yn=new Map;function bn(){un(()=>{let e=yn;yn=new Map;for(let[t,n]of e){let e=xn.get(t);t.f&16384||!(t.f&10240)&&(t.f&4096||I(t,h),Eo(t)===!1)||tr(e)}})}var xn=new WeakMap;function Sn(e,t){if(!(t!==0&&e.f&32&&e.wv<t)){I(e,0);for(var n=e.first;n!==null;)Sn(n,t),n=n.next}}function Cn(e,t){return{f:0,v:e,reactions:null,equals:me,rv:0,wv:0}}function B(e,t){let n=Cn(e,t);return eo(n),n}function wn(e,t=!1,n=!0){let r=Cn(e);return t||(r.equals=he),r}function Tn(e){if(ba!==null){var t=ba.f;(t&131072||!Sa&&t&4194322)&&et()&&(Ea===null||!Ea.has(e))&&function(e){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}()}}function V(e,t,n=!1){return Tn(e),En(e,t,n)}function En(e,t,n=!1){return er(e,n?ir(t):t,Et)}function er(e,t,n=null){var r=e.equals(t)&&!(e.f&8388608),i=yt?.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=ln.ensure();(e.f&67110914)==2050&&st(e),a.capture(e,t,r,!1,n),et()&&wa!==null&&!(wa.f&6240)&&function(e){xa!==null&&(ro??=[]).push(e)}(e)}else ga&&vt(e);return t}function tr(e){{let t=e.v+1;Tn(e),er(e,t,Et)}}function nr(e){En(e,e.v+1)}function rr(e){return((ga&&e.wv<=_a?ht?.reverted_values.get(e):void 0)??yt?.get(e)??e).v}function ir(e){if(typeof e!=`object`||!e||D in e||O in e)return e;let t=l(e);if(t!==s&&t!==c)return e;var n=new Map,r=ne(e),i=B(0),o=null,f=uo,p=e=>{if(uo===f)return e();var t=ba,n=uo;Ca(null),fo(f);var r=e();return Ca(t),fo(n),r};r&&n.set(`length`,B(e.length,o));var m=(e,t)=>p(()=>{var e=t?.writable?t.value:ie,n=B(e,o);try{n.v=ir(e)}catch{}return n});return new Proxy(e,{defineProperty(e,t,r){`value`in r&&r.configurable!==!1&&r.enumerable!==!1&&r.writable!==!1||function(e){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}(),Tn(i);var a=n.get(t);return a===void 0?p(()=>{var e=B(r.value,o);return n.set(t,e),e}):En(a,r.value,!0),!0},deleteProperty(e,t){Tn(i);var r=n.get(t);if(r===void 0){var o=a(e,t);if(o===void 0)return!0;r=m(t,o),n.set(t,r)}else if(bt(r)===ie)return ga&&vt(r,i),!0;return En(r,ie),nr(i),!0},get(r,i,s){if(i===D)return e;var c=n.get(i);if(c===void 0){var l=i in r,u=l?a(r,i):void 0;(!l||u?.writable||!u&&ba!==null)&&(c=p(()=>B(u?ir(r[i]):ie,o)),n.set(i,c))}if(c!==void 0){var d=W(c);return d===ie?Reflect.get(t,i,s):d}return Reflect.get(r,i,s)},getOwnPropertyDescriptor(e,t){this.has?.(e,t);var r=Reflect.getOwnPropertyDescriptor(e,t),i=n.get(t);if(i===void 0&&r===void 0&&ba!==null&&(i=m(t,r),n.set(t,i)),i!==void 0){var a=W(i);if(a===ie)return;if(r&&`value`in r)r.value=a;else return{enumerable:!0,configurable:!0,value:a,writable:!0}}return r},has(e,r){if(r===D)return!0;var i=n.get(r),s=i===void 0&&Reflect.has(e,r);return i!==void 0||(wa!==null||ba!==null)&&(!s||a(e,r)?.writable)?(i===void 0&&(i=p(()=>B(s?ir(e[r]):ie,o)),n.set(r,i)),W(i)!==ie||r in t):s},set(e,o,c,l){Tn(i);var d=n.get(o),f=a(e,o),h=d===void 0?f!==void 0:bt(d)!==ie;if(!h&&f===void 0&&o in e&&(!(a(t,o)??a(s,o))?.writable||!u(e)))return!0;if(r&&o===`length`)for(var g=c;g<bt(d);g+=1){var _=n.get(g+``);_===void 0&&g in e&&(_=m(g+``,a(e,g)),n.set(g+``,_)),_!==void 0&&En(_,ie)}if(d===void 0)(!h||f?.writable)&&(d=m(o,f),En(d,ir(c)),n.set(o,d));else{var v=p(()=>ir(c));En(d,v)}if(f?.set&&f.set.call(l,c),!h){if(r&&typeof o==`string`){var y=n.get(`length`),b=Number(o);Number.isInteger(b)&&b>=bt(y)&&En(y,b+1)}nr(i)}return!0},ownKeys(e){W(i);var t=Reflect.ownKeys(e).filter(e=>{var t=n.get(e);return t===void 0||rr(t)!==ie});for(var[r,a]of n)rr(a)!==ie&&!d.call(e,r)&&t.push(r);return t},setPrototypeOf(){(function(e){throw Error(`https://svelte.dev/e/state_prototype_fixed`)})()}})}var ar,or,sr=t,cr=t;function lr(){return document.createTextNode(``)}function ur(){return document.createTextNode(``)}function dr(e){return sr.call(e)}function fr(e){return cr.call(e)}function H(e,t){if(!N)return dr(e);var n=dr(P);if(n===null)n=wr(P,lr());else if(t&&br(n)!==3){var r=lr();return Tr(n,r),le(r),r}return t&&yr(n),le(n),n}function pr(e,t=!1){if(!N){var n=dr(e);return n instanceof Comment&&ei(n)===``?fr(n):n}if(t){if(br(P)!==3){var r=lr();return P&&Tr(P,r),le(r),r}yr(P)}return P}function mr(e,t=!1){if(!N)return dr(e);var n=H(e,t);return F(e),n}function U(e,t=1,n=!1){let r=N?P:e;for(var i;t--;)i=r,r=fr(r);if(!N)return r;if(n){if(br(r)!==3){var a=lr();return r===null?i&&function(e,t){e.after(t)}(i,a):Tr(r,a),le(a),a}yr(r)}return le(r),r}function hr(){return gn!==null&&(wa.f&v)!==0}function gr(){return document.createDocumentFragment()}function _r(e=``){return document.createComment(e)}function vr(e,t,n=``){if(t.startsWith(`xlink:`))e.setAttributeNS(`http://www.w3.org/1999/xlink`,t,n);else return e.setAttribute(t,n)}function yr(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&br(t)===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function br(e){if(e!=null)return e.nodeType}function xr(e){return e.nodeName}function Sr(e){return e.lastChild}function Cr(e){return e.parentNode}function wr(e,t){return e.appendChild(t)}function Tr(e,t){e.before(t)}function Er(e){e.remove()}function ei(e){return e.nodeValue}function ti(e,t){return e.getAttribute(t)}function ni(e,t){e.removeAttribute(t)}function ri(e,t){return e.hasAttribute(t)}function ii(e,t){return document.importNode(e,t)}function ai(e,t,n,r){e.addEventListener(t,n,r)}function oi(e,t,n,r){e.removeEventListener(t,n,r)}function si(e,t,n,r){e.style.setProperty(t,n,r)}function ci(e,t){e.style.removeProperty(t)}function li(e,t,n){e.classList.toggle(t,n)}function ui(e){var t=wa;if(t===null)return e;if(!(t.f&32768)&&!(t.f&4))throw e;di(e,t)}function di(e,t){if(e===re)throw e;if(!(t!==null&&t.f&16384)){for(;t!==null;){if(t.f&128&&!(t.f&33570816)){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}function fi(e){wa===null&&(ba===null&&function(e){throw Error(`https://svelte.dev/e/effect_orphan`)}({rune:e}),function(e){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}()),ga&&function(e){throw Error(`https://svelte.dev/e/effect_in_teardown`)}({rune:e})}function pi(e,t){var n=wa;n!==null&&n.f&8192&&(e|=g);var r={ctx:we,deps:null,dv:null,edges:null,nodes:null,f:e|m|512,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:tt},i=r;if(e&4)Tt===null?ln.ensure().schedule(r,m):Tt.push(r);else if(t!==null){try{ps(r)}catch(e){throw ra(r),e}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=b))}if(i!==null&&(i.parent=n,n!==null&&function(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}(i,n),ba!==null&&ba.f&2&&!(e&64))){var a=ba;(a.effects??=[]).push(i)}return r}function mi(){return ba!==null&&!Sa}function hi(e){let t=pi(0,null);return I(t,0),t.teardown=e,t}function gi(e){fi(`$effect`);var t=wa.f;if(!ba&&t&32&&we!==null&&!we.i){var n=we;(n.e??=[]).push(e)}else return _i(e)}function _i(e){return pi(4,e)}var vi=!1;function yi(e){return pi(4,e)}function bi(e,t=0){return pi(t,e)}function xi(e,t=[],n=[],r=[]){nt(r,t,n,t=>{pi(0,()=>{e(...t.map(W))})})}function Si(e,t=[],n=[],r=[]){nt(r,t,n,t=>{pi(4,()=>e(...t.map(W)))})}function Ci(e,t=0){return pi(16|t,e)}function wi(e,t=0){return pi(p|t,e)}function Ti(e){return pi(32|x,e)}function Ei(e){var t=e.teardown;if(t!==null){e.teardown=null;let n=ga,r=_a,i=ht,a=ba;va(!0),Ca(null);try{t.call(null)}catch(t){di(t,e.parent)}finally{va(n,r),gt(i),Ca(a)}}}function ea(e,t=!1,n=null){var r=n===null?e.first:n.next;for(n===null&&(e.first=e.last=null);r!==null;){var i=r.next;r.f&64?(n!==null&&aa(r),na(r)):ra(r,t),r=i}}function ta(e){for(var t=e.first;t!==null;){var n=t.next;t.f&64?(aa(t),na(t)):t.f&32||ra(t),t=n}}function na(e){e.parent=e.prev=e.next=null,function(e){for(let t=cn.length-1;t>=0;t--)e.wv>=cn[t]&&sn[t].push(e)}(e)}function ra(e,t=!0){var n=!1;t&&e.nodes!==null&&e.nodes.end!==null&&(ia(e.nodes.start,e.nodes.end),n=!0),e.f|=y,ea(e,t&&!n),fs(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();Ei(e),e.f^=y,e.f|=_;var i=e.parent;i!==null&&i.first!==null&&aa(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function ia(e,t){for(;e!==null;){var n=e===t?null:fr(e);Er(e),e=n}}function aa(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function oa(e,t,n=!0){var r=[];e.f|=256,sa(e,r,!0);var i=()=>{n&&ra(e),t&&t()},a=r.length;if(a>0){var o=ht,s=()=>{if(!--a){var e=ht;try{o&&(o.derived_cache?.clear(),gt(o)),i()}finally{o&&gt(e)}}};for(var c of r)c.out(s)}else i()}function sa(e,t,n){if(!(e.f&8192)){e.f^=g;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&268435520)){var o=!!(i.f&65536)||!!(i.f&32)&&!!(e.f&16);sa(i,t,o?n:!1)}i=a}}}function ca(e){if(e.f&8448){var t=(e.f&S)===0;t&&(e.f&=-257),la(e,!0,t)}}function la(e,t,n){e.f&=~g,e.f&6144&&ln.ensure().schedule(e,h);for(var r=e.first;r!==null;){var i=r.next,a=!!(r.f&65536)||!!(r.f&32);r.f&268435776||la(r,a?t:!1,n),r=i}var o=e.nodes&&e.nodes.t;if(n&&o!==null)for(let e of o)(e.is_global||t)&&e.in()}function ua(e,t){if(e.nodes)for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:fr(n);wr(t,n),n=i}}var da=null,fa=!1;function pa(){fa||(fa=!0,ai(document,`reset`,e=>{if(!(e.target instanceof HTMLFormElement))return;let t=e.target;Promise.resolve().then(function n(){if(e.eventPhase!==Event.NONE)setTimeout(n);else if(!e.defaultPrevented){var r=Reflect.get(HTMLFormElement.prototype,`elements`,t);for(let e of r)e[te]?.()}})},{capture:!0}))}function ma(e){var t=ba,n=wa;Ca(null),Ta(null);try{return e()}finally{Ca(t),Ta(n)}}function ha(e,t,n,r=n){e.addEventListener(t,()=>ma(n));let i=e[te];e[te]=i?()=>{i(),r(!0)}:()=>r(!0),pa()}var ga=!1,_a=0;function va(e,t=io){ga=e,_a=t}var ya={v:void 0,wv:0,e:!1,assigned:!1},ba=null,xa=null,Sa=!1;function Ca(e){ba=e}var wa=null;function Ta(e){wa=e}var Ea=null;function eo(e){ba!==null&&(ba.f&2097152||ba.f&2)&&(Ea??=new Set).add(e)}var to=null,no=null,ro=null,io=1,ao=[],oo=1,so=1;function co(){return so-oo-(to===null?0:to.length)}var lo=0,uo=0;function fo(e){uo=e}var po=0,mo=null,ho=0,go=0;function _o(){(po!==0||yt!==null)&&(mo?.clear(),go++,ho=nn())}function vo(){po=0,mo=null}function yo(e=!1){return e||_o(),++io}function bo(e){return yt===null?(ct(e),e.wv):e.f&2?lt(e).wv:(yt.get(e)??e).wv}function xo(e,t,n=null){if(e!==null){po!==0&&yt!==null&&(po+=t.length)>1e5&&(mo??=new Map);for(var r=0;r<t.length;r++){var i=bo(e[r]);if(To(n))return!0;if(i!==t[r])return!1}}return!0}function So(e,t,n=null,r=null){if(e!==null)for(var i=0;i<e.length;i++){if(To(n))return!1;var a=e[i];if(a.f&2){var o=a;if(yt===null?ct(a):o=lt(a),To(n))return!1;if(o.wv>t){if(o===a?a.f&67108864:!(`dv`in o))return!0;if(r===null)r=new Set;else if(r.has(o))continue;if(So(o.deps,t,n,r))return!0;r.add(o)}}else if(bo(a)>t)return!0}return!1}function Co(e){return!!(e.f&4194320)&&St?.get_record(e)||e}function wo(e){var t=e.f&2?e.parent:e;return To(t)?null:t}function To(e){return e!==null&&!!(e.f&16384)}function Eo(e){var t=e.f;if(!(t&6144))return!1;if((t&67110912)==2048)return!0;var n=wo(e);if(t&67108864){if(So(e.deps,e.wv,n))return!0}else{var r=Co(e),i=r.deps,a=r.dv;if(a===null)return!0;if(po!==0&&(t&514)==2&&yt===null){var o=e,s=ho;if(o.mv===s)return!1;if(!xo(i,a,n))return!0;s===ho&&!To(n)&&(o.mv=s)}else if(!xo(i,a,n))return!0}return To(n)||t&512&&I(e,0),!1}function es(e,t,n,r=m){var i=e.reactions;if(i!==null&&!(Ea!==null&&Ea.has(e)))for(var a=0;a<i.length;a++){var o=i[a];if(o.f&2){var s=o;if(s.mv===n)continue;s.mv=n,es(s,t,n,h)}else t===o&&ln.ensure().schedule(t,r)}}var ts=null;function ns(e){var t=to,n=oo,r=no,i=ro,a=ba,o=xa,s=Ea,c=we,l=Sa,u=uo,d=e.f,f=e.deps;oo=so,ro=no=to=null,ba=d&96?null:e,Ea=null,xa=e,Te(e.ctx),Sa=!1,uo=++lo;var p=ts;ts=null;try{e.f|=C;var m=(0,e.fn)();if(e.f|=v,is(e,d,m,!1),ro!==null&&et()&&!Sa&&so>oo&&!(e.f&6146))for(var h=nn(),g=0;g<ro.length;g++)es(ro[g],e,h);return ro!==null&&a!==null&&a===o&&a!==e&&(i===null?i=ro:i.push(...ro)),m}catch(t){var _=t;try{_=ui(t)}finally{is(e,d,_,_===t)}return _}finally{ts?.signal,to!==null&&rs(to,to.length),f!==null&&rs(f,co()),e.f^=C,so=oo,oo=n,to=t,no=r,ro=i,ba=a,xa=o,Ea=s,Te(c),Sa=l,uo=u,ts=p}}function rs(e,t){if(oo===1)for(let n=0;n<t;n++)e[n].rv=0;else for(let n=t-1;n>=0;n--)e[n].rv=ao.pop()}function is(e,t,n,r){var i=e.deps,a=so-oo,o=e.dv;if(!(e.f&16384)){if(t&2&&ga)(function(e,t,n,r,i){for(var a=0,o=co(),s=0;s<t;s++){var c=s<o?e[s]:to[s-o];a=Math.max(a,_s(c))}ya={v:r,wv:a,e:i,assigned:(n&E)!==0}})(i,a,t,n,r);else if(t&2&&yt===null&&dt!==null&&dt.next!==null&&os(e,t),to===null&&yt===null&&o!==null&&a===i?.length&&e.edges===i&&!(t&4194320)){for(var s=0;s<a;s++)o[s]=i[s].wv;o.length!==a&&(o.length=a),t&2&&as(e,n,r)}else(function(e,t,n,r,i){var a=!(t&4194304)&&(t&32784)!=32784?!1:St!==null&&St===pt,o=e.deps,s=o,c=co();(to!==null||c!==o?.length)&&(s=c===0?to:o.slice(0,c).concat(to??[]));var l=(!a&&yt===null?e.dv:no)??[];if(yt===null)for(var u=0;u<n;u++)l[u]=s[u].wv;else for(u=0;u<n;u++){var d=s[u];d.f&2?l[u]??=-1:l[u]=(yt.get(d)??d).wv}if(yt!==null&&t&2){var f=e,p=yt.get(f);for(a=p!==void 0&&p.wv!==f.wv,u=0;!a&&u<n;u++)d=s[u],a=l[u]!==d.wv||!!(d.f&6144);a||os(f,t)}l.length!==n&&(l.length=n);var m=a||cs(e),h=mi()&&!!(e.f&512),g=e.edges;if(a&&g!==null){if(to!==null){e.edges=g=g.slice();for(d of to)nc.call(g,d)||(g.push(d),h&&(d.reactions??=[]).push(e))}}else if(!m&&g===o){if(g!==null)for(u=c;u<g.length;u++)ds(e,g[u]);if(h&&to!==null)for(d of to)(d.reactions??=[]).push(e);e.edges=s}else{var _=new Set(s);if(m)for(var v=dt;v!==null;v=v.next)for(d of v.records?.get(e)?.deps??[])_.add(d);var y=m?Array.from(_):s;for(d of g??[])_.delete(d)||ds(e,d);if(h)for(d of _)(d.reactions??=[]).push(e);e.edges=y}if(a){var b=St;(b.records??=new Map).set(e,t&2?{deps:s,dv:l,v:r,e:i,wv:function(e,t,n,r){return e.wv}(e,b,r,i),ac:ts}:{deps:s,dv:l,ac:ts})}else e.deps=s,e.dv=l,t&2&&(as(e,r,i),St?.records?.delete(e))})(e,t,a,n,r)}}function as(e,t,n){var r=e.f&~E;(n||r&8388608||!e.equals(t))&&(e.v=t,e.wv=yo(!0),r=n?r|T:r&~T),e.f=r,Ce(e)}function os(e,t){var n=e.dv;if(!(n===null||n.length===0||t&67108864))for(var r,i=dt;i!==null;i=i.next)i!==St&&!i.records?.has(e)&&(r??={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&T)!==0},(i.records??=new Map).set(e,r))}function ss(e,t){if(e.deps=t.deps,e.dv=e.f&2?t.dv.slice():t.dv,e.f&2){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|T:n.f&~T)&~E,Ce(n)}e.ac=t.ac??null,t.ac=null}function cs(e){for(var t=dt;t!==null;t=t.next)if(t.records?.has(e))return!0;return!1}function ls(e){var t=e.edges,n=e.deps;if(!(t===n||cs(e))){for(var r of t)n!==null&&nc.call(n,r)||ds(e,r);e.edges=n}}function us(e,t){var n=e.reactions??=[];nc.call(n,t)||n.push(t)}function ds(e,t){let n=t.reactions;if(n!==null){var r=_e.call(n,e);if(r!==-1){var i=n.length-1;i===0?n=t.reactions=null:(n[r]=n[i],n.pop())}}if(n===null&&t.f&2&&(to===null||!nc.call(to,t))){var a=t;a.f&512&&(a.f^=512,xt?.delete(a)),a.v!==ie&&Ce(a),function(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.f&0x8000000)&&(t.teardown?.(),t.fn!==null&&(t.teardown=f),fs(t),ea(t))}(a),fs(a)}}function fs(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)ds(e,t[n])}function ps(e){var t=e.f;if(!(t&16384)){I(e,0);var n=wa;wa=e;try{if(t&16777232?ta(e):ea(e),Ei(e),e.f&16384)return;var r=ns(e);e.teardown=typeof r==`function`?r:null,t&96||(e.wv=io)}finally{wa=n}}}async function ms(){await Promise.resolve(),un()}function W(e){var t=e.f,n=!!(t&2),r=!1;da?.add(e);var i=null,a=!1;if(ba!==null&&!Sa&&!(wa!==null&&wa.f&16384)&&(Ea===null||!Ea.has(e))){r=n&&!(e.f&512)&&!!(ba.f&512);var o=ba.deps;if(ba.f&2097152)e.rv<oo&&(oo!==1&&ao.push(e.rv),e.rv=so++,to===null?(o===null||o[e.rv-oo]!==e)&&(to=[e]):to.push(e)),a=!0;else{i=ba;var s=ba.edges;s!==null&&nc.call(s,e)||(ba.edges=s===null?[e]:[...s,e]),us(e,ba)}}if(ga){var c=gs(e);if(c!==void 0){if(c.e)throw c.v;return c.v}}var l;if(n){var u=e,d=!(t&32768)&&u.edges===null;if(r&&(u.f|=512),!(t&512)&&!d){var f=po===0;f&&(po=1,ho=nn());try{yt===null?ct(u):l=lt(u)}finally{f&&vo(),r&&(ut(u),hs(u))}}else yt===null?ct(u):l=lt(u);if(l!==void 0&&a){var p=e.rv-oo,m=no??=Array(p+1),h=m[p];h===void 0?m[p]=l.wv:h!==l.wv&&(m[p]=-1)}}else yt!==null&&(l=yt.get(e));if(i!==null&&function(e,t,n){var r=Co(e),i=r.deps;r.dv===null||i!==null&&nc.call(i,t)||(r.deps=i===null?[t]:[...i,t],r.dv.push(n))}(i,e,l===void 0?e.wv:l.wv),l!==void 0&&l!==e){if(l.e)throw l.v;return l.v}if(e.f&8388608)throw e.v;return e.v}function hs(e){if(e.f|=512,e.edges!==null)for(let t of e.edges)us(t,e),t.f&2&&!(t.f&512)&&(ut(t),hs(t))}function gs(e){var t=e.wv>_a?void 0:ht?.reverted_values.get(e);if(!(e.f&2))return t;var n=(ht??_t()).derived_cache??=new Map,r=n.get(e);if(r!==void 0)return r;var i=t??yt?.get(e),a=i===void 0?(e.f&E)!==0:i.assigned,o=i===void 0&&!a?e.dv:null,s=e.deps??[],c=a||o!==null,l=o?.length??s.length;i??={v:e.v,wv:e.wv,e:(e.f&T)!==0,assigned:(e.f&E)!==0};for(var u=0;c&&u<l;u++){var d=_s(s[u]);c=o===null?d<=i.wv:d===o[u]}return c?r=i:(st(e),r=ya,i.wv<r.wv&&!i.e&&!r.e&&e.equals.call(i,r.v)&&(r.wv=i.wv)),n.set(e,r),r}function _s(e){return(gs(e)??yt?.get(e)??e).wv}function vs(e){var t=Sa;try{return Sa=!0,e()}finally{Sa=t}}[...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`)];var ys=[`touchstart`,`touchmove`];function bs(e){return ys.includes(e)}var xs=Symbol(`events`),Ss=Symbol(`propagation stopped at`),Cs=new Set,ws=new Set;function Ts(e,t,n,r={}){var i=tt!=null;function a(...e){if(i)return ma(()=>n?.apply(this,e));var a=e[0];if(r.capture||oc.call(t,a),r.capture||a[Ss]!==t)return ma(()=>n?.call(this,a))}return ai(t,e,a,r),a}function Es(e,t,n,r={}){var i=Ts(t,e,n,r);return()=>{oi(e,t,i,r)}}function ec(e,t,n,r,i){var a={capture:r,passive:i},o=Ts(e,t,n,a);tt==null&&(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&hi(()=>{oi(t,e,o,a)})}function tc(e,t,n){(t[xs]??={})[e]=n}function n(e){for(var t=0;t<e.length;t++)Cs.add(e[t]);for(var n of ws)n(e)}var rc=new Map,ic=null,ac=!1;function oc(e){var t=this,n=e.cancelBubble;if(!(n&&e[Ss]===t)){n||delete e[Ss];var r=t.ownerDocument,a=e.type,o=e.composedPath?.()||[],s=o[0]||e.target;ic=e,ac||(ac=!0,setTimeout(()=>{ac=!1,ic=null}));var c=0,l=ic===e&&e[xs];if(l){var u=o.indexOf(l);if(u!==-1&&(t===document||t===window)){e[xs]=t;return}var d=o.indexOf(t);if(d===-1)return;u<=d&&(c=u)}if((s=o[c]||e.target)!==t){i(e,`currentTarget`,{configurable:!0,get(){return s||r}});var f=ba,p=wa;Ca(null),Ta(null);try{for(var m,h=[];s!==null&&s!==t;){try{var g=s[xs]?.[a];g==null||s.disabled&&e.target!==s||g.call(s,e)}catch(e){m?h.push(e):m=e}if(e.cancelBubble){n||(e[Ss]=t);break}c++,s=c<o.length?o[c]:null}if(m){for(let e of h)queueMicrotask(()=>{throw e});throw m}}finally{s=null,e[xs]=t,delete e.currentTarget,Ca(f),Ta(p)}}}}var sc=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function cc(e){var t,n=document.createElement(`template`);return n.innerHTML=(t=e.replaceAll(`<!>`,`<!---->`),sc?.createHTML(t)??t),n.content}function lc(e,t){var n=wa;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function r(e,t){var n=!!(t&1),r,i=!e.startsWith(`<!>`);return()=>{if(N)return lc(P,null),P;r===void 0&&(r=cc(i?e:`<!>`+e),n||(r=dr(r)));var t=ii(r,!0);return n?lc(dr(t),Sr(t)):lc(t,t),t}}function dc(e,t,n=`svg`){var r=!e.startsWith(`<!>`),i=!!(t&1),a=`<${n}>${r?e:`<!>`+e}</${n}>`,o;return()=>{if(N)return lc(P,null),P;if(!o){var e=dr(cc(a));if(i)for(o=gr();dr(e);)wr(o,dr(e));else o=dr(e)}var t=ii(o,!0);return i?lc(dr(t),Sr(t)):lc(t,t),t}}function fc(e,t){return dc(e,t,`svg`)}function pc(e=``){if(!N){var t=function(e){return document.createTextNode(e)}(e+``);return lc(t,t),t}var n=P;return br(n)===3?yr(n):(Tr(n,n=lr()),le(n)),lc(n,n),n}function mc(){if(N)return lc(P,null),P;var e=gr(),t=_r(``),n=ur();return wr(e,t),wr(e,n),lc(t,n),e}function G(e,t){if(N){var n=wa;n.f&32768&&n.nodes.end!==null||(n.nodes.end=P),ue()}else e!==null&&Tr(e,t)}var hc=b|x,gc=class{parent;is_pending=!1;transform_error;#e;#t=N?P:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;local_pending_count=0;#l=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=wa;t.b=this,t.f|=128,n(e)},this.parent=wa.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=Ci(()=>{if(N){let e=pe(this.#t);if(ue(),e.startsWith(`[?`)){let t=JSON.parse(e.slice(2));this.#d(t)}else this.#u()}else this.#m()},hc),N&&(this.#e=P)}#u(){var e=N;try{this.#a=Ti(()=>this.#r(this.#e))}catch(t){e&&oe(!0),this.error(t)}}#d(e){let t=this.#n.failed,{reset:n,invoke_onerror:r}=this.#f(e);be(r),t&&(this.#s=Ti(()=>{t(this.#e,()=>e,()=>n)}))}#f(e){var t=!1,n=!1;let r=()=>{this.#p()||(t?console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`):(t=!0,n&&function(e){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}(),this.#s!==null&&oa(this.#s,()=>{this.#s=null}),this.#h(()=>{this.#m()})))};return{reset:r,invoke_onerror:()=>{if(!this.#p())try{n=!0,this.#n.onerror?.(e,r),n=!1}catch(e){di(e,this.#i&&this.#i.parent)}}}}#p(){return(this.#i.f&(_|y))!==0}#m(){try{this.local_pending_count=0,this.#a=Ti(()=>{this.#r(this.#e)}),ln.ensure()}catch(e){this.error(e)}}defer_effect(e){this.#l.push(e)}#h(e){var t=wa,n=ba,r=we;Ta(this.#i),Ca(this.#i),Te(this.#i.ctx);try{return ln.ensure().with_view(e)}finally{Ta(t),Ca(n),Te(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){this.is_pending=!1,this.#o&&oa(this.#o,()=>{this.#o=null}),this.#c&&=(Tr(this.#e,this.#c),null)}queue_effects(e){for(let t of this.#l)I(t,m),e.push(t);this.#l.length=0}update_effect_pending(e){}error(e){throw e}};function _c(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[M]??=ei(e))&&(e[M]=n,e.nodeValue=`${n}`)}function vc(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s,renderer:c}){var l=void 0,u=function(e){ln.ensure();let t=pi(64|x,e);return(e={})=>new Promise(n=>{e.outro?oa(t,()=>{ra(t),n(void 0)}):(ra(t),n(void 0))})}(()=>{var o=n??wr(t,ur());new gc(o,{pending:()=>{}},t=>{L({});var n=we;if(a&&(n.c=a),i&&(r.$$events=i),N&&lc(t,null),l=e(t,r)||R(),N&&(wa.nodes.end=P,P===null||br(P)!==8||ei(P)!==`]`))throw ae(),re;Ee()},s);var u=c?null:function(e){var t=new Set,n=n=>{for(var r=0;r<n.length;r++){var i=n[r];if(!t.has(i)){t.add(i);var a=bs(i);for(let t of[e,document]){var o=rc.get(t);o===void 0&&(o=new Map,rc.set(t,o));var s=o.get(i);s===void 0?(t.addEventListener(i,oc,{passive:a}),o.set(i,1)):o.set(i,s+1)}}}};return n(uc(Cs)),ws.add(n),()=>{for(var r of t)for(let t of[e,document]){var i=rc.get(t),a=i.get(r);--a==0?(t.removeEventListener(r,oc),i.delete(r),i.size===0&&rc.delete(t)):i.set(r,a)}ws.delete(n)}}(t);return()=>{if(u?.(),o!==n){var e=Cr(o);e&&function(e,t){return e.removeChild(t)}(e,o)}}});return yc.set(l,u),l}var yc=new WeakMap,bc=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;#a=null;#o=null;constructor(e,t=!0){this.anchor=e,this.#i=t,this.#a=tt}#s(e,t){if(this.#e.has(t)){if(e&&t.is_skipped(e))I(e,m),this.#c(t);else{var n=this.#e.get(t),r=this.#t.get(n);if(r)ca(r),this.#r.delete(n);else{var i=this.#n.get(n);i&&(this.#t.set(n,i.effect),this.#n.delete(n),Er(Sr(i.fragment)),Tr(this.anchor,i.fragment),r=i.effect,r.f&=~S,ca(r))}this.#c(t);for(let[e,t]of this.#t){if(e===n||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var n=gr();ua(t,n),t.f|=S,ca(t),wr(n,ur()),this.#n.set(e,{effect:t,fragment:n})}else ra(t);this.#r.delete(e),this.#t.delete(e)};this.#i||!r?(this.#r.add(e),oa(t,i,!1)):i()}}}}#c=e=>{for(let t of this.#e.keys())t!==e&&t.linked||this.#e.delete(t);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(ra(n.effect),this.#n.delete(e))};ensure(e,t){var n=pt,r=hr();if(t&&!this.#t.has(e)&&!this.#n.has(e)){if(r){var i=gr(),a=ur();wr(i,a);var o=Ti(()=>t(a));o.f|=S,n.unskip_new_effect(o),this.#n.set(e,{effect:o,fragment:i})}else this.#t.set(e,Ti(()=>t(this.anchor)))}if(this.#e.set(n,e),N&&(this.anchor=P),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);this.#o??=this.#s.bind(this,wa),n.oncommit(this.#o),n.ondiscard(this.#c)}else if(this.#s(null,n),n!==null&&n.has_skipped_branches){var s=this.#t.get(e);s!==void 0&&n.unskip_effect(s)}}};function xc(e,t,n=!1){var r;N&&(r=P,ue());var i=new bc(e);function a(e,t){if(N){var n=pe(r);if(e!==parseInt(n.substring(1))){var a=fe();le(a),i.anchor=a,oe(!1),i.ensure(e,t),oe(!0);return}}i.ensure(e,t)}Ci(()=>{var e=!1;t((t,n=0)=>{e=!0,a(n,t)}),e||a(-1,null)},n?b:0)}var Sc=Symbol(`NaN`);function Cc(e,t,n){N&&ue();var r=new bc(e),i=!et();Ci(()=>{var e=t();e!==e&&(e=Sc),i&&typeof e==`object`&&e&&(e={}),r.ensure(e,n)})}function wc(e){return typeof e==`object`?function(e){var t=[],n=new Map;function r(e){var r=t.length;if(t.push(e),!Tc.test(e)){var i=n.get(e);i?i.push(r):n.set(e,[r])}}function i(){for(t.pop();t[t.length-1]===``;)t.pop()}function a(e){if(e){if(typeof e==`string`||typeof e==`number`){t.length&&r(` `);for(var o of(``+e).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g)||[])r(o)}else if(ne(e))for(var s=0;s<e.length;s++)a(e[s]);else if(typeof e==`object`)for(var c in e){var l=e[c];if(l&&c)a(c);else if(l===!1)for(var u of c.split(Tc)){var d=n.get(u);if(d){n.delete(u);for(var f of d)f<t.length-2?t[f]=t[f+1]=``:(i(),i())}}}}}return a(e),t.join(``)}(e):e??``}var Tc=/[ \t\n\r\f\v\u00a0\ufeff]+/;function Ec(e,t){for(var n=0;(n=e.indexOf(t,n))>=0;){var r=n+t.length;if((n===0||Tc.test(e[n-1]))&&(r===e.length||Tc.test(e[r]))){if(r===e.length)return e.substring(0,n-1);e=e.substring(0,n)+e.substring(r+1)}else n=r}return e}function el(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function tl(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function nl(e,t){return t}function rl(e){var t=new Set;for(let n of e.pending.values())for(let r of n)t.add(e.items.get(r).e);return t}function il(e,t,n=!0){for(var r=e.pending.size>0?rl(e):void 0,i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=S,ua(a,gr()),ca(a),a!==e.effect.last&&(pl(e,a.prev,a.next),pl(e,e.effect.last,a),pl(e,a,null))):ra(t[i],n)}}function al(e,t){if(e.outrogroups!==null){for(let n of e.outrogroups)if(n.pending.has(t)||n.done.has(t))return!0}return!1}var ol=new WeakMap,sl={};function cl(){var e=ol.get(tt??sl);if(e)return e;var t=ur();return ol.set(tt??sl,t),t}function ll(e,t,n,r,i,a=null){var o=e,s=new Map;if(t&4){var c=e;o=N?le(dr(c)):wr(c,ur())}N&&ue();var l=null,u=at(()=>{var e=n();return ne(e)?e:e==null?[]:uc(e)}),d=new Map,f=0;function p(e){if(!(g.effect.f&16384)){if(g.pending.delete(e),f===1)return;var n=W(u);g.fallback=l,function(e,t,n,r,i){var a=!!(r&8),o=t.length,s=e.items,c=ul(e.effect.first),l,u=null,d,f=[],p=[],m,h,g,_;if(a)for(_=0;_<o;_+=1)m=t[_],h=i(m,_),(g=s.get(h).e).f&268435456||(g.nodes?.a?.measure(),(d??=new Set).add(g));for(_=0;_<o;_+=1){if(m=t[_],h=i(m,_),g=s.get(h).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(g),t.done.delete(g);if(g.f&8192&&(ca(g),a&&(g.nodes?.a?.unfix(),(d??=new Set).delete(g))),g.f&268435456){if(g.f^=S,a&&g.nodes?.a?.unfix(),g===c)fl(g,null,n),ca(g);else{var v=u?u.next:c;g===e.effect.last&&(e.effect.last=g.prev),g.prev&&(g.prev.next=g.next),g.next&&(g.next.prev=g.prev),pl(e,u,g),pl(e,g,v),fl(g,v,n),ca(g),u=g,f=[],p=[],c=ul(u.next);continue}}if(g!==c){if(l!==void 0&&l.has(g)){if(f.length<p.length){var y=p[0],b;u=y.prev;var x=f[0],C=f[f.length-1];for(b=0;b<f.length;b+=1)fl(f[b],y,n);for(b=0;b<p.length;b+=1)l.delete(p[b]);pl(e,x.prev,C.next),pl(e,u,x),pl(e,C,y),c=y,u=C,--_,f=[],p=[]}else l.delete(g),fl(g,c,n),pl(e,g.prev,g.next),pl(e,g,u===null?e.effect.first:u.next),pl(e,u,g),u=g;continue}for(f=[],p=[];c!==null&&c!==g;)(l??=new Set).add(c),p.push(c),c=ul(c.next);if(c===null)continue}g.f&268435456||f.push(g),u=g,c=ul(g.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(il(e,uc(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(c!==null||l!==void 0){var w=[];if(l!==void 0)for(g of l)g.f&8192||w.push(g);for(;c!==null;)!(c.f&268443648)&&c!==e.fallback&&w.push(c),c=ul(c.next);var T=w.length;if(T>0){var E=r&4&&o===0?n:null;if(a){for(_=0;_<T;_+=1){var D=w[_].nodes?.a;D?.measure(),D?.capture_size()}for(_=0;_<T;_+=1)w[_].nodes?.a?.set_position();for(_=0;_<T;_+=1)w[_].nodes?.a?.set_transform()}(function(e,t,n){for(var r=[],i=t.length,a,o=0;o<i;o++){let n=t[o];oa(n,()=>{if(a){if(a.pending.delete(n),a.done.add(n),a.pending.size===0){var t=e.outrogroups;il(e,uc(a.done)),t.delete(a),t.size===0&&(e.outrogroups=null)}}else r.push(n)},!1)}if(r.length===i){var s=n!==null&&e.pending.size===0;if(s){var c=n,l=Cr(c);(function(e){e.textContent=``})(l),wr(l,c),e.items.clear()}il(e,t,!s)}else{a={pending:new Set(t),done:new Set(r)};for(let e of r)a.pending.delete(e);(e.outrogroups??=new Set).add(a)}})(e,w,E)}}a&&be(()=>{if(d!==void 0)for(g of d)g.nodes?.a?.apply()})}(g,n,o,t,r),l!==null&&(n.length===0?l.f&268435456?(l.f^=S,fl(l,null,o)):ca(l):oa(l,()=>{l=null})),h()}}function m(e){g.pending.delete(e),g.effect.f&16384||h()}function h(){for(var e,t=g.effect.last;t!==null;){var n=t.prev;if(t.f&32&&t!==l){if(!(t.f&268435456))break;!(e??=rl(g)).has(t)&&!al(g,t)&&ra(t)}t=n}}var g={effect:Ci(()=>{var e=++f===1,c=W(u),h=c.length;let g=!1;N&&pe(o)===`[!`!=(h===0)&&(o=fe(),le(o),oe(!1),g=!0);for(var _=new Set,v=pt,y=hr()||!1,b=0;b<h;b+=1){N&&br(P)===8&&ei(P)===`]`&&(o=P,g=!0,oe(!1));var x=c[b],C=r(x,b),w=e?null:s.get(C);w?(w.v&&er(w.v,x),w.i&&er(w.i,b),y&&v.unskip_effect(w.e)):(w=dl(s,e?o:cl(),x,C,b,i,t,n),e||(w.e.f|=S),y&&v.unskip_new_effect(w.e),s.set(C,w)),_.add(C)}if(h===0&&a&&!l&&(e?l=Ti(()=>a(o)):(l=Ti(()=>a(cl())),l.f|=S,y&&v.unskip_new_effect(l))),y&&l!==null&&(h===0?v.unskip_effect(l):v.skip_effect(l)),h>_.size&&function(e){throw Error(`https://svelte.dev/e/each_key_duplicate`)}({a:``,b:``,value:``}),N&&h>0&&le(fe()),!e||y){if(d.set(v,_),y){if(s.size!==_.size)for(let[e,t]of s)_.has(e)||v.skip_effect(t.e);v.oncommit(p),v.ondiscard(m)}else if(p(v),v!==null&&v.has_skipped_branches){for(let e of _){var T=s.get(e);T!==void 0&&v.unskip_effect(T.e)}h===0&&l!==null&&v.unskip_effect(l)}}g&&oe(!0),W(u)}),flags:t,items:s,pending:d,outrogroups:null,fallback:l};N&&(o=P)}function ul(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function dl(e,t,n,r,i,a,o,s){var c=o&1?o&16?Cn(n):wn(n,!1,!1):null,l=o&2?Cn(i):null;return{v:c,i:l,e:Ti(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function fl(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&268435456)?t.nodes.start:n;r!==null;){var o=fr(r);if(Tr(a,r),r===i)return;r=o}}function pl(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function ml(e,t,...n){var r=new bc(e);Ci(()=>{let e=t()??null;r.ensure(e,e&&(t=>e(t,...n)))},b)}function hl(e,t){var n=void 0,r;wi(()=>{n!==(n=t())&&(r&&=(ra(r),null),n&&(r=Ti(()=>{yi(()=>n(e))})))})}function gl(e,t,n,r,i,a){var o=e[j];if(N||o!==n||o===void 0){var s=function(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n)for(var i of Object.keys(n))n[i]?r=r?r+` `+i:i:r.length&&(r=Ec(r,i));return r===``?null:r}(n,r,a);N&&s===ti(e,`class`)||(s==null?ni(e,`class`):t?e.className=s:vr(e,`class`,s)),e[j]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&li(e,c,l)}return a}function _l(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?ci(e,i):si(e,i,a,r))}}function vl(e,t,n,r){var i=e[ee];if(N||i!==t){var a=function(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).trim();var a=!1,o=0,s=[];r&&s.push(...Object.keys(r).map(tl)),i&&s.push(...Object.keys(i).map(tl));var c=0,l=``,u=null;let t=e.length;for(var d=0;d<=t;d++){var f=e[d];if(a)a===f&&(a=!1);else if(f===`/`&&e[d+1]===`*`){var p=e.indexOf(`*/`,d+2);if(p===-1)break;l+=e.slice(c,d),d=p+1,c=d+1}else f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`?o--:o===0&&(f===`:`&&u===null?u=tl((l+e.slice(c,d)).trim()):(f===`;`||d===t)&&(u!==null&&!s.includes(u)&&(l+=e.slice(c,d),n+=` `+l.trim()+`;`),c=d+1,l=``,u=null))}}return r&&(n+=el(r)),i&&(n+=el(i,!0)),(n=n.trim())===``?null:n}return e==null?null:String(e)}(t,r);N&&a===ti(e,`style`)||(a==null?ni(e,`style`):function(e,t){e.style.cssText=t}(e,a)),e[ee]=t}else r&&(Array.isArray(r)?(_l(e,n?.[0],r[0]),_l(e,n?.[1],r[1],`important`)):_l(e,n,r));return r}var yl=Symbol(`is custom element`),bl=Symbol(`is html`),xl=e?`link`:`LINK`;function Sl(e){if(N){var t=!1,n=()=>{if(!t){if(t=!0,ri(e,`value`)){var n=e.value;Cl(e,`value`,null),e.value=n}if(ri(e,`checked`)){var r=e.checked;Cl(e,`checked`,null),e.checked=r}}};e[te]=n,be(n),pa()}}function Cl(e,t,n,r){var i=e[A]??={[yl]:xr(e).includes(`-`),[bl]:tt==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`};if(!(N&&(i[t]=ti(e,t),t===`src`||t===`srcset`||t===`href`&&xr(e)===xl))){var a=i[t];a!==(i[t]=n)&&(n==null?ni(e,t):typeof n!=`string`&&function(e){var t=ti(e,`is`),n=t||xr(e),r=wl.get(n);if(r)return r;r=new Set,customElements&&(t||n.includes(`-`))&&!customElements.get(t||n.toLowerCase())||wl.set(n,r);for(var i,a=e,s=Element.prototype;s!==a;){for(var c in i=o(a))i[c].set&&c!==`innerHTML`&&c!==`textContent`&&c!==`innerText`&&r.add(c);a=l(a)}return r}(e).has(t)?e[t]=n:(!N||typeof n!=`number`&&typeof n!=`boolean`||a!==String(n))&&vr(e,t,n))}}var wl=new Map;function Tl(e,t,n=t){var r=new WeakSet;ha(e,`input`,async i=>{var a=i?e.defaultValue:e.value;if(a=El(e)?eu(a):a,n(a),pt!==null&&r.add(pt),await ms(),a!==(a=t())){var o=e.selectionStart,s=e.selectionEnd,c=e.value.length;if(e.value=a??``,s!==null){var l=e.value.length;o===s&&s===c&&l>c?(e.selectionStart=l,e.selectionEnd=l):(e.selectionStart=o,e.selectionEnd=Math.min(s,l))}}}),(N&&e.defaultValue!==e.value||vs(t)==null&&e.value)&&(n(El(e)?eu(e.value):e.value),pt!==null&&r.add(pt)),bi(()=>{var n=t();e===document.activeElement&&r.has(St)||El(e)&&n===eu(e.value)||(e.type!==`date`||n||e.value)&&n!==e.value&&(e.value=n??``)})}function El(e){var t=e.type;return t===`number`||t===`range`}function eu(e){return e===``?null:+e}function tu(e,t,n=t){var r,i,a=()=>{cancelAnimationFrame(r),e.paused||(r=requestAnimationFrame(a));var t=e.currentTime;i!==t&&n(i=t)};r=requestAnimationFrame(a),e.addEventListener(`timeupdate`,a),bi(()=>{var n=Number(t());i!==n&&!isNaN(n)&&(e.currentTime=i=n)}),hi(()=>{cancelAnimationFrame(r),e.removeEventListener(`timeupdate`,a)})}var nu=new class e{#e=new WeakMap;#t;#n;static entries=new WeakMap;constructor(e){this.#n=e}observe(e,t){var n=this.#e.get(e)||new Set;return n.add(t),this.#e.set(e,n),this.#r().observe(e,this.#n),()=>{var n=this.#e.get(e);n.delete(t),n.size===0&&(this.#e.delete(e),this.#t.unobserve(e))}}#r(){return this.#t??=new ResizeObserver(t=>{for(var n of t){e.entries.set(n.target,n);for(var r of this.#e.get(n.target)||[])r(n)}})}}({box:`border-box`});function ru(e,t){return e===t||e?.[D]===t}function iu(e=R(),t,n,r){var i=we.r,a=wa;return yi(()=>{var o,s;return bi(()=>{o=s,s=r?.()||[],vs(()=>{ru(n(...s),e)||(t(e,...s),o&&ru(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&ru(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}var au=!1;function ou(e,t,n,r){var i=!!(n&8),o=!!(n&16),s=r,c=!0,l=void 0,u=()=>o?(l??=it(r),W(l)):(c&&(c=!1,s=o?vs(r):r),s);let d;if(i){var f=D in e||k in e;d=a(e,t)?.set??(f&&t in e?n=>e[t]=n:void 0)}var p,m=!1;i?[p,m]=function(e){var t=au;try{return au=!1,[e(),au]}finally{au=t}}(()=>e[t]):p=e[t],p===void 0&&r!==void 0&&(p=u(),d&&(function(e){throw Error(`https://svelte.dev/e/props_invalid_value`)}({key:t}),d(p)));var h=()=>{var n=e[t];return n===void 0?u():(c=!0,n)};if(!(n&4))return h;if(d){var g=e.$$legacy;return(function(e,t){return arguments.length>0?((!t||g||m)&&d(t?h():e),e):h()})}var _=(n&1?it:at)(h);i&&W(_);var v=wa;return(function(e,t){if(arguments.length>0){let n=t?W(_):i?ir(e):e;return V(_,n),s!==void 0&&(s=n),e}return v.f&16384?_.v:W(_)})}function su(e){we===null&&function(e){throw Error(`https://svelte.dev/e/lifecycle_outside_component`)}({name:`onMount`}),gi(()=>{let t=vs(e);if(typeof t==`function`)return t})}(function(){if(ar===void 0){ar=window,or=document;var e=Element.prototype,t=Node.prototype,n=Text.prototype;sr=a(t,`firstChild`).get,cr=a(t,`nextSibling`).get,u(e)&&(e[j]=void 0,e[A]=null,e[ee]=void 0,e.__e=void 0),u(n)&&(n[M]=void 0)}})(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`);var cu=class{#e;#t;constructor(e,t){this.#e=e,this.#t=function(e){let t=0,n=Cn(0),r;return()=>{mi()&&(W(n),bi(()=>(t===0&&(r=vs(()=>e(()=>tr(n)))),t+=1,()=>{be(()=>{--t===0&&(r?.(),r=void 0,tr(n))})})))}}(t)}get current(){return this.#t(),this.#e()}};new cu(()=>window.scrollX,e=>Es(window,`scroll`,e)),new cu(()=>window.scrollY,e=>Es(window,`scroll`,e));var lu=new cu(()=>window.innerWidth,e=>Es(window,`resize`,e)),uu=new cu(()=>window.innerHeight,e=>Es(window,`resize`,e));new cu(()=>window.outerWidth,e=>Es(window,`resize`,e)),new cu(()=>window.outerHeight,e=>Es(window,`resize`,e)),new cu(()=>window.screenLeft,e=>{let t=window.screenLeft,n=requestAnimationFrame(function r(){n=requestAnimationFrame(r),t!==(t=window.screenLeft)&&e()});return()=>{cancelAnimationFrame(n)}}),new cu(()=>window.screenTop,e=>{let t=window.screenTop,n=requestAnimationFrame(function r(){n=requestAnimationFrame(r),t!==(t=window.screenTop)&&e()});return()=>{cancelAnimationFrame(n)}}),new cu(()=>navigator.onLine,e=>{let t=Es(window,`online`,e),n=Es(window,`offline`,e);return()=>{t(),n()}});var du=new Map,fu=window.matchMedia(`(prefers-reduced-motion: reduce)`),pu={x:-9999,y:-9999},mu=0,hu=e=>Math.min(1,Math.max(-1,e));function gu(){mu=0;let e=[...du].map(([e,t])=>({element:e,options:t,box:e.getBoundingClientRect()}));for(let{element:t,options:n,box:r}of e){let e=pu.x-(r.left+r.width/2),i=pu.y-(r.top+r.height/2),a=Math.hypot(Math.max(0,Math.abs(e)-r.width/2),Math.max(0,Math.abs(i)-r.height/2)),o=Math.max(0,1-a/n.reach),s=fu.matches?0:o*n.pull;t.style.setProperty(`--near`,o.toFixed(3)),t.style.translate=`${(hu(e/(r.width/2+n.reach))*s).toFixed(2)}px ${(hu(i/(r.height/2+n.reach))*s).toFixed(2)}px`}}function _u(){mu||=requestAnimationFrame(gu)}function vu(e){e.pointerType!==`touch`&&(pu={x:e.clientX,y:e.clientY},_u())}function yu(){pu={x:-9999,y:-9999},_u()}var bu=({reach:e=110,pull:t=9}={})=>n=>(du.size===0&&(window.addEventListener(`pointermove`,vu,{passive:!0}),document.addEventListener(`pointerleave`,yu)),du.set(n,{reach:e,pull:t}),_u(),()=>{du.delete(n),du.size>0||(window.removeEventListener(`pointermove`,vu),document.removeEventListener(`pointerleave`,yu))}),xu={"walk-of-the-day":`iehgnqah8l9lpk8gcfejp9f7e6gjf6gdfglobfbfbhjidfehemschbkdlrqeojmltxgogpfswqhrimmszfpeodstqfnaefox7j5g4kph7k9dfms6g4c4ilg7bbbbbaaabbbbbaecbbbbaa787a8777jcdfkq8g9d7ikiaibfemp9e7i7jqkbkjljrtfjdqfnqohkinjtvfjdpdlqofe9g9ot8a3j4dnn8d9fbnt7c0d0fmk0`,surfing:`n9okap8rbuk8p7kcsr4raneqn5ifa6b3366jann89pqcnfdaolakej7npgq7pgolfo8nftofnaqiqleqcskttdlikjrsajpljspdetjfonfctkfoik8rnco5oarlal4ncsm9p8mcpm574cedbbd8lhqmdgoqhqjefolhrnkjrrgrgpkvomtasesrhrasirpgrcnjwsgpiojzpgqlvourimxqkuqkkzuosth9tnbleg7qpftf`,"space-mtv":`4456444524463444545631458dbc312243488c7c53258b7ce6c8a3b6ecgcc3a3b3b8ecebd5a5c8dbmbgbc3ncfchcjag6e6b8dbohgad7ecfag7d8f6d8c6c9g8e9j7d9e5d9kegfh5b5g6ebkcfdh6a8icgelafbl7c9oehfl9d7l8cakcfdm9d8kaecrehdnaznkchfn9e8nadajcoonbfbmega6555545524352434`,"together-we-are-stronger":`232234566533345144332114632555888aaa863588699998669866778998ebba89abbbefdb76568874589abaad867da8ceaded9acafoljjeckjmkegdzurtjkkigdggiuwnohggtwoggfsokfujnighlkkitojpjinytmlilwvtwwoqlhikjmmuqnlhcuxmc69czsljfdmoggigeuztme96xrgefjtzrjhfbqjkjhgd`,"night-owl":`6454657675555567688767797dag8a8ac9fgebaabcdgfgc9a9gggjhca89bbc8da8899cbf5mjpphvlxpsimomrpsxlqnonrqrwlnjnpqmomsokooeuonhqiopgvkzsojnoorosvjqnonqmpsknhqnninpoqdnq9roronbmndqdull8mkjmjnklpnpnrppvlrirooopwpqioshsorqpflnfrgyrpbnmknlps93041110300`,"day-bird":`f4aja6e8k79ib9e8e5bib6dbh8aicae8h7dmf8gbg9elddgbiaekd9cbkcbecdc8h9bec698k695i448wjsmseppvjsnrkrpwirmsbopxismqjqepggjgbegrkkplkigk9oanalnk7m5l6kmqhrgqgnpofqepdldxirmrdnrxjsrrlppyjtssdorzkutslppj3mil4jlj3k7k2gki6l9k5hli5l9k5hki1k0j0fjh2k8h2k8`,"mells-parade":`lhcafafcgjfa5a487bc863424333221221100433345434h9kaldegdn8idfibkblciefk9idnkjkltklnkqgnhvmjinsgmgpohtnrormfqlsiiie97jed67je94a275bifb5cid6akgf68789ad577996b876887a6b7bvivlyqpoozismuuixksgd6mjd8dnie8imfdieojfbfbebhnge8c9badlgf8b9baclif9997b9e`,"only-instrumental":`343443433333443434433334435433545644534634533534565heltiqakatpdhkaovcrmflsjlcpktq9hj9uremqhgeggegfehgktkyuisknzukggdqpnkgh639bbcdacgaaba9cegljvshmmbeeokigssnpglcfhi743252104105c6iksngij479a8c8aec58655b6gk8qt8ggb49diegehn7fi76b8ghbligegd37a6`,"goldberg-aria":`078eca84poptm7bbc98e4cpomlvg9f8ecni9gkxjgedfhc7dnk7qfmgjb6002445582g8ojpc9c8768e4dkmknkf7958beea9kpegeebbc58ja4hed5bf51nzkusdbjetthb67d8dbbgterjgi78i97ee9glhijpdhfioksonrtsgfr51aeafhe6ee8led67778aa7mligde97ce39cb7efhmljcfeknnpoprqrgcji23000`,"goldberg-variation-1":`diojnelffcipld7ad68daeccgjcgimjiijomflmhlihdbnecghfgqkihql7197efcabb8eedd78c88ebaecdhe9lj88aafbcdbcdccd8h96dbecglbceg4dgggogisnhf7a664557bddjfnef847999b729debcnfghqlkupgvmotvkb428abg6bfged6874289addmbekcjc58a7cb656ddabfkdieshszlznkrvod60000`,"goldberg-variation-2":`546438aedbg776afffhgjiinkbbhiog9399cbgch7aeaffipmtjzidkc885444225a898e35668cdfdjgcdc99dejib599cccbg77bd79jlmjwlkbdh85205bifmgfivniiproa79fkkrwlbchbea8cbijkjjtzlknkvjkjkktkosmjg967665b89afheefmjacgkpjqoqjgofc7577bbkhfqrgjkehdgjjtwgooj8613100`,"goldberg-variation-3":`324763674566587a8cda79eeilgfikkhmkfb7edbhcfssqjhkconzsspc61335873564575576b9fbdb8ccceddffccffea8999gehglhcffahfjiid8309agajjcbcc6elgbb9a8cngjhd9amaajddfcaa988dfelikqgfgblbfiea6212687ca58797fga78677cbahb855ga9gaac8768aacdgjgkqfjbfda8c9a41000`,reverie:`0fsecpqosuhdkjdqsagqomrnfelegnldenqlnrhhoikng7onlrokdgogkogitpmrmfenggnidmzpsogeljenibjmlrppfhhepmfjntqoheqijqoijknsjdgmqqmdfjgghddkhdhhgijjijbdkijlkjohilkignjutijpvwsmgprpymlvrtupkoxrplfmruvneqtsqdbmkonlfgmjkmidnmmif9giegfa8783223311000000`,"passage-of-time":`094433a5333974333b433396579db9753b67a8c9964a9899af8855e9767ddhcddhic8gkgidcfcfddjgfcfhhklfgmjngehkmkgjkiichmnnedffe864a7aaba74339ad9ehgb965dffkkhklkpuvvvluxwwtprvttptutqqsxvultuxwvswzzysuqsupuxvtqquvtrlnlkicejjgfegkpifefc9768432131000221000`,"night-in-venice":`0ldroufaktmpqyuhqiggdkgfdhulpijvgnqpne7cpqztkomqrrupopnkloqqjsitl4cdintjql9c6jdrdptrvignmrhyvjnsfoztkhd6dqksoruokclopqjchmmvrrhnffpqtmin9fjslpjlrlueckputqirolwtxnvuprkmqpybfgo8bappirnibnisqtnlwrssknkzhqmrtohea9jj7niwekf2bizudedmqkncnhjc8000`,"backbay-lounge":`cimcfdsjegfpidihmgnjmhkmpieklfhefddthfhcaehqdednkmnridefnmoldkgplknfehjehpnjlorjinqnilllgekmitmicihjsoujnpgkooqedivqshniliwilmlhnjlmhpfkfjofehiljoocnhnsimnigmjgpmkingdjnkjiqkbehieqpibmifghgokfchsldcgjgeofenbhufecgjhikspghlozlpoloijkkn600000`,"george-street-shuffle":`nknklpmsopknslpmropnonpppknlrsnlprnqqqrqlnosqnmnpmsolpqrsqmqorllmmmormoilqmnpmnnrtqsrnoqspooonkqplroqrpppovmnmqlnumpknqlopoqlrrprsomosqonrmksrlpsosqqnmplloomopmpjmqllplplqqppqonpppplnljorrspjrrpoqsoqsslppjqmmznqptsrvpssyjmprqpsopqopo3100000`,"cool-vibes":`q8nbfdu9qndcufekagbokdnidrake9hme99cdik7nddaabahfepcnh8gbkmdhd8kgaij99mfcif7ljflbbfeed6fbqhcipef9gnkjljgiqebhd6ghox6fgahs7dlfiso9ggbbdddgairbaj9bom78ebai58kada97a9jmrh9fhfn9ie8jmia8bd9geab8ggdbdcaeje4ijaoccbdne8bbhhcjebeffedcl9nzg6310000000`},Su=3,Cu=class{#e=null;#t=null;#n=!1;#r=0;constructor(e,t,n){typeof OffscreenCanvas<`u`&&(this.#e=new OffscreenCanvas(e,t).getContext(`2d`),this.#t=new Worker(new URL(new URL(`readback.worker-BDiDrv7J.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.#t.onmessage=({data:e})=>{this.#n=!1,n(e)},this.#t.onerror=()=>{this.#n=!1,++this.#r>=Su&&this.close()})}order(e,{x:t,y:n,w:r,h:i}={x:0,y:0,w:e.width,h:e.height}){let a=this.#e;if(!a||!this.#t||this.#n)return!1;a.drawImage(e,t,n,r,i,0,0,a.canvas.width,a.canvas.height);let o=a.canvas.transferToImageBitmap();return this.#t.postMessage(o,[o]),this.#n=!0,!0}close(){this.#t?.terminate(),this.#t=null}},wu=Math.PI*2,Tu=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(e=>(e+.5)/16),Eu=(e,t)=>Tu[(t&3)*4+(e&3)],K=(e,t=0,n=1)=>e<t?t:e>n?n:e,q=(e,t,n)=>e+(t-e)*n,J=e=>e*e*(3-2*e),ed=(e,t)=>(e%t+t)%t;function td(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var nd=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)};function rd(e){let t=Math.floor(e);return q(nd(t),nd(t+1),J(e-t))}var id=e=>rd(e)*.55+rd(e*2.1+9)*.3+rd(e*4.3+31)*.15,ad=new Map;function od(e){let t=ad.get(e);if(!t){let n=parseInt(e.slice(1),16);t=[n>>16,n>>8&255,n&255],ad.set(e,t)}return t}var sd=e=>{let[t,n,r]=od(e);return(255<<24|r<<16|n<<8|t)>>>0};function cd(e,t,n){let[r,i,a]=od(e),[o,s,c]=od(t),l=K(n);return`#${(Math.round(q(r,o,l))<<16|Math.round(q(i,s,l))<<8|Math.round(q(a,c,l))).toString(16).padStart(6,`0`)}`}function ld(e,t,n){let r=document.createElement(`canvas`);r.width=Math.max(1,Math.ceil(e)),r.height=Math.max(1,Math.ceil(t));let i=r.getContext(`2d`);if(!i)throw Error(`Canvas 2D is not available`);return i.imageSmoothingEnabled=!1,n(i),r}function ud(e,t,n,r,i,a){e.fillStyle=a,e.fillRect(Math.round(t),Math.round(n),Math.round(r),Math.round(i))}function dd(e,t,n,r,i,a){e.fillStyle=a;let o=Math.round(t),s=Math.round(n),c=Math.round(i);for(let t=-c;t<=c;t++){let n=Math.round(r*Math.sqrt(Math.max(0,1-(t/(i+.35))**2)));n>=0&&e.fillRect(o-n,s+t,n*2+1,1)}}function fd(e,t,n,r,i,a,o=1){e.fillStyle=a;let s=Math.max(1,Math.ceil(Math.max(Math.abs(r-t),Math.abs(i-n)))),c=Math.floor(o/2);for(let a=0;a<=s;a++){let l=a/s;e.fillRect(Math.round(q(t,r,l))-c,Math.round(q(n,i,l))-c,o,o)}}function pd(e,t,n){e.fillStyle=n;let r=t.map(e=>e[1]),i=Math.round(Math.min(...r)),a=Math.round(Math.max(...r));for(let n=i;n<=a;n++){let r=[];for(let e=0;e<t.length;e++){let[i,a]=t[e],[o,s]=t[(e+1)%t.length],c=n+.5;a<=c!=s<=c&&r.push(i+(c-a)/(s-a)*(o-i))}r.sort((e,t)=>e-t);for(let t=0;t+1<r.length;t+=2)e.fillRect(Math.round(r[t]),n,Math.max(1,Math.round(r[t+1])-Math.round(r[t])),1)}}function md(e,t,n,r,i,a){let o=e.createImageData(Math.ceil(r),Math.ceil(i)),s=new Uint32Array(o.data.buffer),c=a.map(sd);for(let e=0;e<o.height;e++){let t=e/Math.max(1,o.height-1)*(a.length-1);for(let n=0;n<o.width;n++)s[e*o.width+n]=c[Math.min(a.length-1,Math.floor(t+Eu(n,e)))]}e.putImageData(o,Math.round(t),Math.round(n))}var hd=new Map;function gd(e,t,n,r,i,a=.7){let o=Math.max(2,Math.round(r)),s=Math.round(a*10),c=`${o}|${i}|${s}`,l=hd.get(c);l||(l=ld(o*2,o*2,e=>{e.fillStyle=i;for(let t=0;t<o*2;t++)for(let n=0;n<o*2;n++)(1-Math.hypot(n-o+.5,t-o+.5)/o)*(s/10)>Eu(n,t)&&e.fillRect(n,t,1,1)}),hd.size>400&&hd.clear(),hd.set(c,l));let u=Math.round(t-o),d=Math.round(n-o);e.drawImage(l,u+(u&1),d+(d&1))}var _d={A:[126,17,17,17,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[70,73,73,73,49],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[7,8,112,8,7],Z:[97,81,73,69,67],3:[33,65,69,75,49]};function vd(e,t,n,r,i,a=1){e.fillStyle=i;let o=Math.round(n);for(let n of t){let t=_d[n];t?(t.forEach((t,n)=>{for(let i=0;i<7;i++)t>>i&1&&e.fillRect(o+n*a,Math.round(r)+i*a,a,a)}),o+=(t.length+1)*a):o+=3*a}return o-Math.round(n)-a}var yd={w:120,h:56},bd=4,xd=.05,Sd=()=>{let e=document.createElement(`canvas`).getContext(`2d`);if(!e)throw Error(`2D canvas is not available`);return e},Cd=class{#e=Sd();#t=Array.from({length:3},Sd);#n=Sd();#r=new Cu(yd.w,yd.h,e=>this.#u(e));#i=``;#a=``;#o=0;#s=0;#c=0;#l(e,t){let n=`${e}x${t}`;if(this.#i===n)return;this.#i=n;for(let n of[this.#e,this.#n])n.canvas.width=e,n.canvas.height=t,n.imageSmoothingQuality=`high`;for(let[n,r]of this.#t.entries())r.canvas.width=Math.ceil(e/2**(n+1)),r.canvas.height=Math.ceil(t/2**(n+1));let r=e>t*1.05,i=this.#n;i.save(),i.translate(0,t*(r?.8:.84)),i.scale(e*(r?.6:1.25),t*(r?.37:.34));let a=i.createRadialGradient(0,0,0,0,0,1);for(let e=0;e<=10;e++){let t=e/10,n=t<.5?1:1-(t-.5)/.5;a.addColorStop(t,`rgb(0 0 0 / ${(n*n*(3-2*n)).toFixed(3)})`)}if(i.fillStyle=a,i.fillRect(0,-1,1,2),i.restore(),!r)return;let o=i.createLinearGradient(0,t*.68,0,t*.9);for(let e=0;e<=6;e++){let t=e/6;o.addColorStop(t,`rgb(0 0 0 / ${(t*t*(3-2*t)).toFixed(3)})`)}i.fillStyle=o,i.fillRect(0,0,e,t)}#u(e){let t=t=>.21*e[t]+.72*e[t+1]+.07*e[t+2],n=0;for(let e=0;e<yd.h;e++)for(let r=1;r<yd.w;r++){let i=(e*yd.w+r)*4;n+=Math.abs(t(i)-t(i-4))}n/=255*yd.h*(yd.w-1),this.#s=K((n-xd)/.03)}draw(e,t,n,r,i,a){if(this.#l(t,n),a!==this.#a&&(this.#a=a,this.#o=.3),this.#o-=r,i?this.#o<=0&&(this.#o=bd,this.#r.order(e.canvas,{x:0,y:Math.round(n*.62),w:yd.w,h:yd.h})):this.#s=0,this.#c+=(this.#s-this.#c)*Math.min(1,r*1.6),this.#c<.02)return;let o=this.#e;o.globalCompositeOperation=`copy`;let s=e.canvas,c=[...this.#t,...this.#t.slice(0,-1).reverse(),o];for(let e of c)e.drawImage(s,0,0,e.canvas.width,e.canvas.height),s=e.canvas;o.globalCompositeOperation=`destination-in`,o.drawImage(this.#n.canvas,0,0),e.save(),e.globalAlpha=this.#c,e.drawImage(o.canvas,0,0),e.restore()}},wd=500,Td=class{#e=[];add(e){this.#e.length>=wd&&this.#e.shift(),this.#e.push({vx:0,vy:0,life:1,color:`#ffffff`,size:1,gravity:0,...e})}burst(e,t,n,r,i=60,a=90){for(let o=0;o<n;o++){let n=Math.random()*Math.PI*2,s=i*(.3+Math.random());this.add({x:e,y:t,gravity:a,vx:Math.cos(n)*s,vy:Math.sin(n)*s,life:.5+Math.random()*.9,size:1+Math.floor(Math.random()*3),color:r[o%r.length]})}}draw(e,t){this.#e=this.#e.filter(e=>(e.life-=t)>0);for(let n of this.#e)n.vy+=n.gravity*t,n.x+=n.vx*t,n.y+=n.vy*t,n.stamp?e.drawImage(n.stamp,Math.round(n.x),Math.round(n.y)):(n.life>.25||Math.floor(n.life*30)%2)&&ud(e,n.x,n.y,n.size,n.size,n.color)}},Ed=240,ef=xu,tf=e=>ef[e]??function(e){let t=[...e].reduce((e,t)=>e*31+t.charCodeAt(0),7)%997;return Array.from({length:Ed},(e,n)=>{let r=rd(t+Math.floor(n/20)*1.7),i=Math.min(1,n/9,(Ed-n)/12);return Math.round(K((.25+r*.45+id(t+n*.45)*.4)*i)*35).toString(36).slice(0,1)}).join(``)}(e),nf={wide:.15,tall:.12},rf=3,af=4,of=190,sf=`#fffaf0`,cf=`#0b1826`,lf=!1,uf=null,df=e=>{lf=e},ff=e=>{uf=e},pf=class{#e=new Float32Array(1);#t=new Float32Array(1);#n=new Float32Array(1);#r=new Float32Array(1);#i=new Float32Array(1);#a=``;#o=0;#s=0;#c=0;#l=0;#u=0;#d=``;#f=new Td;#p=new Cd;#m=window.matchMedia(`(prefers-reduced-motion: reduce)`);hop(){this.#c=1}#h(e,t){if(this.#a===e.id&&this.#o===t)return;this.#a=e.id;let n=tf(e.id),r=e=>parseInt(n[K(e,0,239)]??`a`,36)/35,i=Math.ceil(t/rf);this.#e=Float32Array.from({length:i},(e,t)=>{let n=t/Math.max(1,i-1)*239,a=Math.floor(n),o=q(r(a),r(a+1),n-a);return .05+o*o*(.62+rd(t*3.7)*.38)}),this.#n=new Float32Array(i),this.#l=0,this.#o!==t&&(this.#o=t,this.#t=new Float32Array(i),this.#r=new Float32Array(Math.ceil(t/af)+2),this.#i=new Float32Array(this.#r.length))}#g(e,t,n){let r=this.#r,i=this.#i,a=r.length-1,{mouse:o}=e,s=(e,t)=>{let n=K(Math.round(e/af),1,a-1);i[n]+=t,i[n-1]+=t*.6,n+1<a&&(i[n+1]+=t*.6)};if(this.#c&&s(this.#s,-230),this.#c=0,e.playing){let t=Math.sin(e.t*31)*e.bass*1.5+Math.sin(e.t*53+1)*e.mid;s(this.#s,t*560*e.dt)}let c=o.here&&o.y>t;c&&s(o.x,K(o.vy*.05+Math.abs(o.vx)*.012,-16,16));let l=Math.min(8,Math.ceil(e.dt/.007)||1),u=Math.min(e.dt/l,.007),d=(of/af)**2;for(let e=0;e<l;e++){for(let e=1;e<a;e++){let t=r[e-1]+r[e+1]-2*r[e];i[e]+=(t*d-r[e]*26-i[e]*2.1)*u}if(c&&o.held){let e=K(Math.round(o.x/af),1,a-1);i[e]+=(K(o.y-n,-9,7)-r[e])*420*u}for(let e=1;e<a;e++)r[e]=K(r[e]+i[e]*u,-9,9)}}draw(e,t,n,r,i,a,o){this.#h(r,t);let s=i.looks!==void 0,c=uf?.checkVisibility({visibilityProperty:!0});this.#p.draw(e,t,n,a.dt,c===!0&&!s,r.id);let{mouse:l}=a,u=Math.round(n*(t>n*1.05?nf.wide:nf.tall)),d=n-u,f=Math.round(n-u*.31),p=u*.6,m=Math.min(1,a.dt*9),h=K(a.progress)*(t-1);this.#s+=(h-this.#s)*(Math.abs(h-this.#s)>3?Math.min(1,a.dt*14):1),this.#l+=(1-this.#l)*Math.min(1,a.dt*2.4),this.#m.matches||this.#g(a,d,f);let g=this.#d===r.id?Math.min(1,a.dt*2.6):1;this.#d=r.id,this.#u+=(+!!lf-this.#u)*g;let _=s?cd(i.accent,sf,.3):cd(sf,cf,this.#u),v=s?i.ink:cd(cf,sf,this.#u),y=s?sf:cd(i.accent,_,.35),b=l.here&&l.y>d-6,x=Math.max(14,t*.028);for(let n=0;n<this.#e.length;n++){let r=n*rf,i=(r-l.x)/x,o=b?Math.exp(-i*i):0;this.#t[n]+=(o-this.#t[n])*m;let s=this.#t[n],c=this.#s-r,u=c>=0,d=u?.3+Math.exp(-c/(t*.05))*.7:0;this.#n[n]+=(d-this.#n[n])*m;let h=this.#n[n],g=K(this.#l*1.35-r/t*.35),S=a.spectrum[Math.floor(r/t*31)],C=p*g*Math.min(1.08,this.#e[n]*(1+s*.45)+S*h*.1+s*.06),w=Math.round(f+this.#_(r)),T=Math.max(1,Math.round(C)),E=K(a.flow.at(r,f-C).x*.012,-3,3);e.globalAlpha=u?.3:.12,e.fillStyle=v,e.fillRect(r+1,w-T,1,T),e.globalAlpha=u?1:.55+s*.4,e.fillStyle=h>.62?y:_;for(let t=0;t<T;t+=4){let n=t/T,i=Math.min(4,T-t);e.fillRect(Math.round(r+E*n*n),w-t-i,1,i)}let D=Math.round(T*.4);e.fillStyle=_;for(let t=1;t<D;t+=2)e.globalAlpha=(1-t/D)*(u?.34:.14),e.fillRect(r+(t&2?0:Math.round(S*h)),w+t+1,1,1)}for(let n=0;n<t;n++)e.globalAlpha=n<=this.#s?1:.6,e.fillStyle=_,e.fillRect(n,Math.round(f+this.#_(n)),1,1);for(let i=0;i<r.duration;i+=10){let a=Math.round(i/r.duration*(t-1)),o=i%60==0;e.globalAlpha=(a<=this.#s?1:.7)*(o?1:.7),ud(e,a,n-(o?7:i%30?3:5),1,7,_)}if(e.globalAlpha=1,o!==null){let r=Math.round(o*(t-1));e.globalAlpha=.8;for(let t=d+4;t<n;t+=3)ud(e,r,t,1,1,_);e.globalAlpha=1}this.#v(e,n,d,f,i,a,_)}#_(e){let t=e/af,n=Math.floor(t);return q(this.#r[n],this.#r[n+1]??0,t-n)}#v(e,t,n,r,i,a,o){let s=Math.round(this.#s),c=Math.round(r+this.#_(this.#s));for(let t=26;t>0;t-=2)e.globalAlpha=.012+(1-t/26)*.03,ud(e,s-t,c-t*.5,t*2+1,t,i.accent);for(let r=n+3;r<t;r++)e.globalAlpha=K(1-Math.abs(r-c)/(t-n))**1.5,ud(e,s,r,1,1,o);if(e.globalAlpha=1,ud(e,s-1,c-1,3,3,i.accent),ud(e,s,c-1,1,3,o),a.playing&&Math.random()<a.dt*(1+a.treble*7)){let e=a.flow.at(s,c);this.#f.add({x:s+(Math.random()-.5)*4,y:c-2,vx:e.x*.3-3-Math.random()*7,vy:-5-Math.random()*12,gravity:-2,life:1+Math.random()*1.8,color:Math.random()>.8?i.accent:o})}this.#f.draw(e,a.dt)}};function mf(e){let t=hf[e.albumId];return{...t,...t.looks?.[e.release??e.artist]}}var hf={directionless:{place:`Rain City`,bloom:.8,blooms:{"day-bird":.5,"only-instrumental":.6},accent:`#d0454f`,second:`#8fb6bd`,ink:`#06070b`},poupi:{place:`The Wilds`,bloom:.45,blooms:{"space-mtv":.65},accent:`#c07a45`,second:`#9fb0a8`,ink:`#080a0c`},"macleod-jazz":{place:`The Late Set`,bloom:.6,accent:`#c08a48`,second:`#a3545a`,ink:`#0a0607`},goldberg:{place:`The Orrery`,bloom:.55,accent:`#b8935a`,second:`#8791a8`,ink:`#070609`},buckley:{place:`Slow Strata`,bloom:.75,blooms:{"passage-of-time":.6},accent:`#6fa5a8`,second:`#c08a55`,ink:`#04080c`},barrio:{place:`El Barrio`,looks:{Duki:{accent:`#b96aff`,second:`#ff6f94`,ink:`#160a28`},5202:{accent:`#5cf0ff`,second:`#c86aff`,ink:`#0a1030`},"A veces solo me divierto":{accent:`#ffa03c`,second:`#ff5c96`,ink:`#2a1024`},"Bad Bunny":{accent:`#ff6a8a`,second:`#5ce8f0`,ink:`#2a1040`},Feid:{accent:`#3cff6a`,second:`#d8ff3c`,ink:`#04180f`}},bloom:.55,accent:`#9a6cc4`,second:`#7fae8c`,ink:`#0a0710`}},gf={hover:[{hz:170,length:.09,volume:.05,air:.7}],select:[{hz:82,to:55,length:.32,volume:.13},{hz:900,length:.05,volume:.03,air:1}],back:[{hz:74,to:41,length:.4,volume:.12,air:.25}],like:[{hz:293.7,length:1.1,volume:.035},{hz:440,at:.09,length:1.4,volume:.028}],warp:[{hz:38,to:96,length:1.1,volume:.17},{hz:180,to:2400,length:1,volume:.05,air:1}],start:[{hz:41,length:2.6,volume:.18},{hz:61.7,at:.05,length:2.2,volume:.08},{hz:1200,to:200,length:1.3,volume:.03,air:1}],poke:[{hz:60,to:34,length:.5,volume:.14,air:.15}]},_f=[146.8,174.6,196,220,261.6,293.7,349.2,392],vf=null,yf=null,bf=e=>{let t=_f[e%_f.length];wf([{hz:t,length:1.8,volume:.05},{hz:t*2.76,length:.7,volume:.014}])},xf=e=>wf(gf[e]);function Sf(){try{vf??=new AudioContext,Cf(vf)}catch{}}function Cf(e){if(yf)return yf;yf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let t=yf.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return yf}function wf(e){if(!navigator.userActivation?.hasBeenActive)return;let t=vf??=new AudioContext;t.state===`suspended`&&t.resume();for(let{hz:n,length:r,at:i=0,to:a=n,volume:o=.05,air:s=0}of e){let e=t.currentTime+i,c=e+r,l=n=>{let i=t.createGain();return i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(n,e+Math.min(.02,r/4)),i.gain.exponentialRampToValueAtTime(1e-4,c),i.connect(t.destination),i};if(s<1){let r=t.createOscillator();r.frequency.setValueAtTime(n,e),r.frequency.exponentialRampToValueAtTime(a,c),r.connect(l(o*(1-s))),r.start(e),r.stop(c)}if(s>0){let r=t.createBufferSource(),i=t.createBiquadFilter();r.buffer=Cf(t),r.loop=!0,i.type=`bandpass`,i.Q.value=1.4,i.frequency.setValueAtTime(n*4,e),i.frequency.exponentialRampToValueAtTime(a*4,c),r.connect(i).connect(l(o*s)),r.start(e),r.stop(c)}}}var Tf={name:`CC0 1.0`,url:`https://creativecommons.org/publicdomain/zero/1.0/`},Ef={name:`CC BY 3.0`,url:`https://creativecommons.org/licenses/by/3.0/`},ep={name:`CC BY 4.0`,url:`https://creativecommons.org/licenses/by/4.0/`},tp=e=>`./`+e,np=e=>`https://archive.org/details/${e}`,rp=e=>`https://incompetech.com/music/royalty-free/index.html?isrc=${e}`;function ip({license:e,sourceUrl:t,tracks:n,...r}){return{...r,tracks:n.map(([n,i,a,o=t])=>({id:n,title:i,duration:a,license:e,sourceUrl:o,artist:r.artist,albumId:r.id}))}}var ap=(e,t,n,r)=>n.map(([n,i,a,o,s,c,l])=>({id:n,title:i,duration:a,video:o,bpm:s,groove:c,guests:l,release:r,artist:t,albumId:e,sourceUrl:`https://www.youtube.com/watch?v=${o}`})),op=[ip({id:`directionless`,title:`Directionless EP`,artist:`Broke For Free`,description:`Mellow instrumental beats, released in 2011.`,cover:tp(`covers/directionless.jpg`),thumb:tp(`covers/directionless-thumb.jpg`),coverCredit:`Original album cover, resized`,tint:`#5c2f3f`,license:Ef,sourceUrl:np(`DirectionlessEP`),tracks:[[`night-owl`,`Night Owl`,194],[`day-bird`,`Day Bird`,223],[`mells-parade`,`Mell's Parade`,198],[`only-instrumental`,`Only Instrumental`,159]]}),ip({id:`poupi`,title:`Poupi's incredible adventures!`,artist:`Komiku`,description:`Bouncy video game music about a small dog with a prophecy.`,cover:tp(`covers/komiku.jpg`),thumb:tp(`covers/komiku-thumb.jpg`),coverCredit:`Original album cover, resized`,tint:`#1f4f86`,license:Tf,sourceUrl:np(`Komiku-Poupis_incredible_adventures`),tracks:[[`walk-of-the-day`,`Time for the walk of the day`,110],[`surfing`,`Surfing`,99],[`space-mtv`,`Space MTV`,160],[`together-we-are-stronger`,`Together we are stronger`,192]]}),ip({id:`macleod-jazz`,title:`Late set`,artist:`Kevin MacLeod`,description:`Four jazz pieces from the Incompetech library, collected here.`,cover:tp(`covers/macleod.svg`),thumb:tp(`covers/macleod.svg`),coverCredit:`Cover drawn for Tonada`,tint:`#1f4a4a`,license:ep,sourceUrl:`https://incompetech.com/`,tracks:[[`night-in-venice`,`Night in Venice`,218,rp(`USUAN1900056`)],[`backbay-lounge`,`Backbay Lounge`,267,rp(`USUAN1700068`)],[`george-street-shuffle`,`George Street Shuffle`,268,rp(`USUAN1300035`)],[`cool-vibes`,`Cool Vibes`,218,rp(`USUAN1100863`)]]}),ip({id:`goldberg`,title:`Open Goldberg Variations`,artist:`Kimiko Ishizaka`,description:`The opening of J.S. Bach's Goldberg Variations, BWV 988, on piano.`,cover:tp(`covers/goldberg.jpg`),thumb:tp(`covers/goldberg-thumb.jpg`),coverCredit:`Original album cover, resized`,tint:`#3a4763`,license:Tf,sourceUrl:np(`OpenGoldbergVariations`),tracks:[[`goldberg-aria`,`Aria`,300],[`goldberg-variation-1`,`Variation 1`,115],[`goldberg-variation-2`,`Variation 2`,124],[`goldberg-variation-3`,`Variation 3, canon at the unison`,117]]}),ip({id:`buckley`,title:`Slow strata`,artist:`Scott Buckley`,description:`Two cinematic singles, collected here.`,cover:tp(`covers/buckley.svg`),thumb:tp(`covers/buckley.svg`),coverCredit:`Cover drawn for Tonada`,tint:`#3f5b78`,license:ep,sourceUrl:`https://www.scottbuckley.com.au/`,tracks:[[`reverie`,`Reverie`,224,np(`sb_reverie`)],[`passage-of-time`,`Passage of Time`,271,np(`passage-of-time`)]]}),{id:`barrio`,title:`Trap and reggaeton`,artist:`Duki, Bad Bunny, Feid`,description:`Duki, Bad Bunny and Feid on one block. Streamed from YouTube.`,cover:tp(`covers/barrio.svg`),thumb:tp(`covers/barrio.svg`),coverCredit:`Cover drawn for Tonada`,tint:`#4a1f6b`,tracks:[...ap(`barrio`,`Duki`,[[`no-vendo-trap`,`No Vendo Trap`,188,`S95rkBo4fwc`,140,`trap`],[`she-dont-give-a-fo`,`She Don't Give a FO`,214,`qKUblSAKXtw`,130,`trap`,`Khea`],[`hello-cotto`,`Hello Cotto`,222,`dHRlRl_VQXs`,136,`trap`]]),...ap(`barrio`,`Duki`,[[`5202-type-beat`,`[FREE] 5202 Type Beat`,173,`ZXIWU8GLsAc`,140,`trap`],[`golfista`,`Golfista`,185,`tsNUuGteXVk`,138,`trap`],[`eclipse-solar`,`eCLIPSE sOLAR`,173,`c66imHOBacU`,144,`trap`],[`yo-yo`,`Yo-Yo`,196,`DTy6iSShr3c`,132,`trap`]],`5202`),...ap(`barrio`,`Duki`,[[`super-gotenks`,`Super Gotenks`,208,`pNGHzEsoH34`,140,`trap`,`Khea`],[`diabla`,`Diabla (Soy Tu Fanático)`,211,`nWNq7dAYDmw`,134,`trap`,`Neo Pistea`],[`madara`,`Madara`,154,`HUcLjZIpUG8`,142,`trap`],[`vispera`,`Víspera`,141,`oLC_Zxwx5dg`,136,`trap`,`YSY A`]],`A veces solo me divierto`),...ap(`barrio`,`Bad Bunny`,[[`diles`,`Diles`,286,`UWV41yEiGq0`,128,`trap`,`Ozuna, Farruko, Arcángel, Ñengo Flow`],[`soy-peor`,`Soy Peor`,269,`ws00k_lIQ9U`,124,`trap`],[`tu-no-metes-cabra`,`Tú No Metes Cabra`,173,`9NGgLhEVCUk`,132,`trap`]]),...ap(`barrio`,`Feid`,[[`morena`,`Morena`,198,`4tydK6wxYss`,94,`dembow`],[`que-raro`,`Que Raro`,257,`IJfae5P6a9s`,92,`dembow`,`J Balvin`],[`911`,`911`,234,`ih3HUSXTfwg`,95,`dembow`,`Nacho`],[`50-mil-piex`,`50 MIL PIEX`,248,`2brTzJXlrdw`,94,`dembow`,`Granuja`],[`mentira`,`MENTIRA`,162,`_klBsWm9Uq4`,96,`dembow`,`Ryan Castro`],[`paradixe`,`PARADIXE`,346,`La4g9CSXvus`,98,`dembow`,`El Americano 4KT, Pirlo`]])]}],sp=op.flatMap(e=>e.tracks),cp=new Map(op.map(e=>[e.id,e])),lp=e=>cp.get(e),up=e=>e.normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase(),dp=r(`<audio preload="auto"></audio>`),fp={next:`M5 7L14 16L5 25M17 7L26 16L17 25`,prev:`M27 7L18 16L27 25M15 7L6 16L15 25`,left:`M30 16H4M13 7L4 16L13 25`,right:`M2 16H28M19 7L28 16L19 25`,close:`M6 6L26 26M26 6L6 26`,hide:`M3 11C9 21 23 21 29 11M16 18.5V25M8 16.5L4.5 22M24 16.5L27.5 22`,like:`M16 27L4.5 15.5C1.5 12 3.5 6 8.5 6C12 6 14.5 8 16 11C17.5 8 20 6 23.5 6C28.5 6 30.5 12 27.5 15.5Z`,shuffle:`M3 9H9L21 23H29M3 23H9L21 9H29M25 4.5L29.5 9L25 13.5M25 18.5L29.5 23L25 27.5`,repeat:`M27 11A12.5 12.5 0 1 0 28.5 17M28 3V11.5H19.5`,once:`M27 11A12.5 12.5 0 1 0 28.5 17M28 3V11.5H19.5M14 13L16.5 11.5V21`,sound:`M4 12V20M11 9V23M18 5V27M25 10V22`,muted:`M4 15V17M11 15V17M18 15V17M25 15V17`},pp=fc(`<svg viewBox="0 0 32 32" aria-hidden="true"><path></path></svg>`);function mp(e,t){let n=ou(t,`size`,3,23);var r=pp(),i=mr(r);xi(()=>{gl(r,0,wc(t.name),`svelte-1eqehiz`),Cl(r,`width`,n()),Cl(r,`height`,n()),Cl(i,`d`,fp[t.name])}),G(e,r)}function hp(e){let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}var gp=fc(`<svg class="hill svelte-h5ho4c" viewBox="0 0 1000 200" preserveAspectRatio="none"><path class="svelte-h5ho4c"></path></svg>`),_p=r(`<div class="sky svelte-h5ho4c"></div>`),vp=r(`<small class="svelte-h5ho4c"> </small>`),yp=fc(`<path class="played svelte-h5ho4c"></path>`),bp=r(`<a target="_blank" rel="noreferrer" class="svelte-h5ho4c"> </a> <a target="_blank" rel="noreferrer" class="svelte-h5ho4c">Source</a>`,1),xp=r(`<a class="watch svelte-h5ho4c" target="_blank" rel="noreferrer">YouTube</a>`),Sp=r(`<li><button class="song svelte-h5ho4c"> <!></button> <svg class="wave svelte-h5ho4c" preserveAspectRatio="none" aria-hidden="true"><path class="svelte-h5ho4c"></path><!></svg> <span class="time svelte-h5ho4c"> </span> <!> <button class="key lamp like svelte-h5ho4c"><!></button></li>`),Cp=r(`<article class="svelte-h5ho4c"><h3 class="svelte-h5ho4c"><span class="svelte-h5ho4c"> </span></h3> <div class="stand svelte-h5ho4c"><div class="sleeve svelte-h5ho4c" role="presentation"><div class="shadow svelte-h5ho4c"></div> <div class="object svelte-h5ho4c"><div class="disc svelte-h5ho4c"><i class="svelte-h5ho4c"></i></div> <div class="cover svelte-h5ho4c"><img alt="" width="380" height="380" loading="lazy" class="svelte-h5ho4c"/> <div><img alt="" width="380" height="380" loading="lazy" class="svelte-h5ho4c"/></div> <div class="sheen svelte-h5ho4c"></div></div></div></div> <p class="svelte-h5ho4c"> <br/> </p></div> <ol class="svelte-h5ho4c"></ol></article>`),wp=r(`<p class="none svelte-h5ho4c"> </p>`),Tp=r(`<section class="book svelte-h5ho4c" aria-label="Songbook"><div class="skies svelte-h5ho4c" aria-hidden="true"></div> <header class="svelte-h5ho4c"><h2 class="svelte-h5ho4c">Songbook</h2> <input type="search" placeholder="Find a song" aria-label="Find a song" class="svelte-h5ho4c"/> <button class="key lamp svelte-h5ho4c" aria-label="Liked"><!></button> <button class="key svelte-h5ho4c" aria-label="Close the songbook"><!></button></header> <div><div class="chapters svelte-h5ho4c"></div></div></section>`);n([`click`,`pointermove`]);var Ep={ended:0,playing:1,paused:2,buffering:3},em=null;async function tm(e,t,n){let{Player:r}=await(em??=new Promise((e,t)=>{let n=document.createElement(`script`);window.onYouTubeIframeAPIReady=()=>window.YT&&e(window.YT),n.src=`https://www.youtube.com/iframe_api`,n.onerror=()=>{n.remove(),em=null,t(Error(`YouTube did not load`))},document.head.append(n)})),i=document.createElement(`div`);return e.replaceChildren(i),new Promise((e,a)=>{let o=setTimeout(()=>a(Error(`YouTube did not get ready`)),12e3),s=new r(i,{host:`https://www.youtube-nocookie.com`,width:`100%`,height:`100%`,playerVars:{playsinline:1,rel:0,controls:0,disablekb:1,origin:location.origin},events:{onReady:()=>{clearTimeout(o),e(s)},onStateChange:({data:e})=>t(e),onError:({data:e})=>n(e)}})})}var nm=r(`<div></div>`),rm=3,im={words:.33,above:.5},am=1900,om=new Set,sm=0,cm=()=>{sm=performance.now()+am},lm=Array.from({length:256},(e,t)=>{let n=t/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}),um=(e,t)=>Math.min(1,Math.max(0,e/t));function dm(e,t,n,r){if(t.width===0)return;let i=e.above?t.top-t.height*.3:t.top,a=e.above?t.top+t.height*.7:t.bottom,o=Math.min(95,Math.round(um(t.left,window.innerWidth)*96)),s=Math.max(o+1,Math.round(um(t.right,window.innerWidth)*96)),c=Math.min(95,Math.round(um(i,window.innerHeight)*96)),l=Math.max(c+1,Math.round(um(a,window.innerHeight)*96)),u=[0,0,0],d=(s-o)*(l-c),f=0,p=0;for(let e=c;e<l;e++)for(let t=o;t<s;t++){let r=(e*96+t)*4;for(let e of[0,1,2])u[e]+=n[r+e];let i=.2126*lm[n[r]]+.7152*lm[n[r+1]]+.0722*lm[n[r+2]];f+=i,p+=Math.sqrt(i)}let m=e.mean===null||r<sm,h=m?1:.65,g=e.mean??u,_=u.map((e,t)=>m?e/d:g[t]+(e/d-g[t])*h);e.mean=[_[0],_[1],_[2]],e.light+=(f/d-e.light)*h;let v=Math.sqrt(Math.max(0,f/d-(p/d)**2));e.scatter+=(v-e.scatter)*h;let y=e.scatter>(e.element.classList.contains(`busy`)?.1:.12);e.element.classList.toggle(`busy`,y);let b=e.element.closest(`.neon`)!==null,x=(e.above?im.above:im.words)+(e.ink?-.04:.04),S=!b&&e.light>x;S!==e.ink&&(m||r-e.since>1600)&&(e.ink=S,e.since=r);let C=e.mean.map(t=>Math.round(e.ink?t+(255-t)*.6:t*.35)),{halo:w}=e;(!w||C.some((e,t)=>Math.abs(e-w[t])>14))&&(e.halo=[C[0],C[1],C[2]],e.element.style.setProperty(`--fg`,e.ink?`var(--deep)`:`var(--pale)`),e.element.style.setProperty(`--halo`,`rgb(${C.join(` `)} / 0.85)`),e.element.classList.toggle(`day`,e.ink)),e.onchange?.(e.ink)}function fm(e){let t=0,n=-1200,r=new Cu(96,96,e=>{if(!e.some((e,t)=>t%4!=3&&e>0))return;let t=Array.from(om,e=>[e,e.element.getBoundingClientRect()]);for(let[n,r]of t)dm(n,r,e,performance.now())}),i=a=>{if(t=requestAnimationFrame(i),om.size===0)return;let o=!1;for(let e of om)o||=e.rush>0;let s=o?60:a<sm?220:1200;if(!(a-n<s||!r.order(e))){n=a;for(let e of om)e.rush=Math.max(0,e.rush-1)}};return t=requestAnimationFrame(i),()=>{cancelAnimationFrame(t),r.close()}}var pm=(e={})=>t=>{let n={element:t,above:e.above??!1,onchange:e.onchange,ink:!1,since:0,light:0,scatter:0,mean:null,halo:null,rush:0};om.add(n);let r=!1,i=new ResizeObserver(()=>{let e=t.offsetWidth>0;e&&!r&&(n.rush=rm,n.mean=null),r=e});return i.observe(t),()=>{i.disconnect(),om.delete(n)}};function mm(e,t){return t===1?[[e.join(` `)]]:e.slice(0,e.length-t+1).flatMap((n,r)=>mm(e.slice(r+1),t-1).map(t=>[e.slice(0,r+1).join(` `),...t]))}var hm=.7,gm=e=>`${e}px 'Tonada Wide'`,_m=document.createElement(`canvas`).getContext(`2d`);function vm(e){return _m?(_m.font=gm(100),_m.measureText(e).width/100):e.length}var ym=(e,t)=>{let n=document.createElement(`canvas`);n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));let r=n.getContext(`2d`);if(!r)throw Error(`2D canvas is not available`);return r},bm=class{w;h;#e;#t;#n;#r;#i;#a;#o;constructor(e,t){let{size:n}=e;this.w=Math.ceil((e.w+44)*t),this.h=Math.ceil((e.h+44)*t),this.#a=n*t,this.#o=t,this.#r=ym(this.w,this.h);let r=(r,i,a)=>{r.setTransform(t,0,0,t,0,0),r.font=gm(n),e.lines.forEach((t,o)=>r.fillText(t,22+i,22+a+e.middles[o]+n*hm/2))},i=(e,t)=>{let n=ym(this.w,this.h);return r(n,0,0),n.globalCompositeOperation=`destination-out`,r(n,e,t),n};this.#e=ym(this.w,this.h),r(this.#e,0,0);let a=Math.max(.7,n*.036);this.#t=i(a*.8,a),this.#n=i(-a,-a*1.2),this.#i=ym(this.w,this.h),this.#i.shadowColor=`#000`,this.#i.shadowBlur=Math.min(13.2,n*.3)*t,this.#i.shadowOffsetY=n*.14*t,this.#i.shadowOffsetX=this.w*2,r(this.#i,-this.w*2/t,0)}#s(e,t){let n=this.#r;return n.globalAlpha=1,n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation=`copy`,n.drawImage(e.canvas,0,0),n.globalCompositeOperation=`source-in`,n.fillStyle=t,n.fillRect(0,0,this.w,this.h),n.canvas}draw(e,t,n,r){let{accent:i,second:a,day:o,age:s,turn:c,level:l}=r,{w:u,h:d}=this;e.globalCompositeOperation=`copy`,e.globalAlpha=.62-o*.36,e.drawImage(this.#s(this.#i,cd(a,`#0a0b26`,.82)),0,0),e.globalCompositeOperation=`source-over`,e.globalAlpha=.34+l*.2,e.drawImage(this.#s(this.#i,cd(i,`#ffffff`,.35)),0,this.#a*.2),e.globalAlpha=1;let f=.62+Math.exp(-s*3)*4,p=t.width/t.clientWidth,m=this.#r;m.globalCompositeOperation=`copy`,m.setTransform(1,0,0,-1,0,d);let h=Math.min(t.width,n.width/f*p),g=Math.min(t.height,n.height/f*1.9*p),_=(e,t,n)=>Math.min(n-t,Math.max(0,e*p-t/2)),v=_(n.left+n.width/2+c*40,h,t.width),y=_(n.top+n.height/2,g,t.height);m.drawImage(t,v,y,h,g,0,0,u,d),m.setTransform(1,0,0,1,0,0);let b=(e,t,n)=>{if(t<.01)return;let r=m.createLinearGradient(0,0,u*.25,d);n.forEach((e,t)=>r.addColorStop(t/Math.max(1,n.length-1),e)),m.globalCompositeOperation=e,m.globalAlpha=t,m.fillStyle=r,m.fillRect(0,0,u,d),m.globalAlpha=1};b(`multiply`,o,[`#3560c4`,`#23409a`,`#5a2c86`]),b(`color-dodge`,1-o,[`#8c8c96`,`#74747e`]),b(`screen`,1-o,[`#d2cfe2`,cd(i,`#6c6690`,.7),cd(a,`#332c5c`,.55)]);let x=Math.min(1,Math.max(0,1-this.#a/(24*this.#o))*1.5);b(`multiply`,o*x,[`#4a4f8a`,`#4a3a80`]),b(`screen`,(1-o)*x,[`#f4f2fb`,cd(i,`#e4e0f2`,.7)]);let S=.5+c*.5+Math.sin(s*.5)*.2,C=Math.min(1,s/1.1),w=(C<1?-.2+(S+.2)*(1-(1-C)**3):S)*u,T=m.createLinearGradient(w-d*.9,0,w+d*.5,d),E=Math.min(1,.75-o*.33+l*.25);T.addColorStop(.3,`rgb(255 255 255 / 0)`),T.addColorStop(.46,`rgb(255 255 255 / ${E})`),T.addColorStop(.5,`rgb(255 255 255 / ${E*.3})`),T.addColorStop(.62,`rgb(255 255 255 / 0)`),m.globalCompositeOperation=`screen`,m.fillStyle=T,m.fillRect(0,0,u,d),m.globalCompositeOperation=`destination-in`,m.drawImage(this.#e.canvas,0,0),e.drawImage(m.canvas,0,0),e.globalAlpha=.6*(1-x*(1-o)),e.drawImage(this.#s(this.#n,o>.5?i:a),0,0),e.globalAlpha=.95,e.drawImage(this.#s(this.#t,`#ffffff`),0,0),e.globalAlpha=1}},xm=new Set,Sm=Math.min(2,window.devicePixelRatio||1),Cm=e=>e.closest(`.words`)?.classList.contains(`day`)??!1;function wm(e,t){let n=0,r=0,i=0,a=0,o=e=>{i=e.clientX/window.innerWidth*2-1},s=o=>{n=requestAnimationFrame(s);let c=Math.min(.1,(o-r)/1e3);r=o,a+=(i-a)*Math.min(1,c*3);for(let n of xm){let{ctx:r,canvas:i}=n;if(!r||n.word.closest(`[inert]`))continue;let o=i.getBoundingClientRect();if(o.bottom<0||o.top>window.innerHeight||!i.checkVisibility({visibilityProperty:!0}))continue;let s=n.wanted(),l=Math.min(1,c*(s?9:5));n.power+=(+!!s-n.power)*l,!s&&n.power<.02?n.onclear():(n.glass||(n.glass=new bm(n.setting,n.grows?Sm*1.13:Sm),i.width=n.glass.w,i.height=n.glass.h),n.age+=c,n.day+=(+!!Cm(n.word)-n.day)*Math.min(1,c*6),i.style.opacity=Math.min(1,n.power*2).toFixed(3),n.grows&&(i.style.scale=(1+n.power*.13).toFixed(3)),n.plain.style.opacity=Math.min(1,2-n.power*2).toFixed(3),n.glass.draw(r,e,o,{...n,turn:a,level:t.level}))}};return n=requestAnimationFrame(s),window.addEventListener(`pointermove`,o,{passive:!0}),()=>{cancelAnimationFrame(n),window.removeEventListener(`pointermove`,o)}}var Tm=r(`<span class="line svelte-1nwur58"> </span>`),Em=r(`<canvas aria-hidden="true" class="svelte-1nwur58"></canvas>`),eh=r(`<span class="word svelte-1nwur58"><span class="plain"></span> <!></span>`);function th(e,t){L(t,!0);let n=ou(t,`lines`,19,()=>[t.text]),r=ou(t,`lit`,3,!1),i=ou(t,`cooling`,3,!1),a=B(ir(i())),o=B(!0),s=B(void 0),c=B(0),l=z(()=>r()||W(a));gi(()=>{W(l)&&V(o,!1)});function u(e){let t=e.closest(`button, a`),n=vs(()=>i())?window.setTimeout(()=>V(a,!1),420):0,r=e=>{e instanceof PointerEvent&&e.pointerType===`touch`||(e.type!==`focus`||t?.matches(`:focus-visible`))&&V(a,!0)},o=()=>queueMicrotask(()=>V(a,!1));t?.addEventListener(`pointerenter`,r),t?.addEventListener(`focus`,r),t?.addEventListener(`pointerleave`,o),t?.addEventListener(`blur`,o);let s=e.offsetWidth,l=new ResizeObserver(()=>{Math.abs(e.offsetWidth-s)<1||(s=e.offsetWidth,V(c,W(c)+1))});return l.observe(e),()=>{clearTimeout(n),l.disconnect(),t?.removeEventListener(`pointerenter`,r),t?.removeEventListener(`focus`,r),t?.removeEventListener(`pointerleave`,o),t?.removeEventListener(`blur`,o)}}function d(e){let t=e.parentElement;if(!t||!W(s))return;let c=t.offsetWidth,u=t.offsetHeight,d=n().map(e=>e.toUpperCase()),f=c/Math.max(...d.map(vm)),p=u/n().length;return e.style.width=`${c+44}px`,e.style.height=`${u+44}px`,function(e,t){let n=getComputedStyle(e.word),r={...e,glass:null,ctx:e.canvas.getContext(`2d`),accent:n.getPropertyValue(`--accent`).trim()||`#e07a4a`,second:n.getPropertyValue(`--second`).trim()||`#7a8fd0`,power:+!!t,day:+!!Cm(e.word),age:0};return t&&(e.plain.style.opacity=`0`),xm.add(r),()=>{xm.delete(r),e.plain.style.opacity=``}}({word:t,plain:W(s),canvas:e,setting:{lines:d,size:f,w:c,h:u,middles:n().map((e,t)=>(t+.5)*p)},wanted:()=>W(l),grows:!r(),onclear:()=>V(o,!0)},i()&&W(a))}var f=eh(),p=H(f);ll(p,21,n,nl,(e,t)=>{var n=Tm(),r=mr(n,!0);xi(()=>_c(r,W(t))),G(e,n)}),F(p),iu(p,e=>V(s,e),()=>W(s));var m=U(p,2),h=e=>{var t=mc();Cc(pr(t),()=>`${n().join(`/`)}${W(c)}`,e=>{var t=Em();let n;hl(t,()=>d),xi(()=>n=vl(t,``,n,{margin:`-22px`})),G(e,t)}),G(e,t)};xc(m,e=>{W(o)||e(h)}),F(f),hl(f,()=>u),G(e,f),Ee()}var nh=r(`<button class="set svelte-15gydnd"><!></button>`),rh=r(`<div class="sets words svelte-15gydnd"></div>`),ih=r(`<button class="now svelte-15gydnd" aria-current="true"><!></button>`),ah=r(`<div class="stage words svelte-15gydnd"><!></div>`),oh=r(`<li class="svelte-15gydnd"><button class="row svelte-15gydnd"><!></button></li>`),sh=r(`<a target="_blank" rel="noreferrer" class="svelte-15gydnd"> </a>`),ch=r(`<p class="credit svelte-15gydnd"><a target="_blank" rel="noreferrer" class="svelte-15gydnd"> </a> <!></p>`),lh=r(`<section class="setlist svelte-15gydnd"><!> <!> <!> <div class="rest words svelte-15gydnd"><ol class="svelte-15gydnd"></ol> <!></div></section>`);n([`click`]);var uh=`%23efe7da`,dh=(e,t)=>`url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' fill='none'>${e}</svg>") 16 16, ${t}`,fh=e=>`<path d='${e}' stroke='%23000' stroke-opacity='.55' stroke-width='3'/><path d='${e}' stroke='${uh}'/>`,ph={arrow:dh(fh(`M16.5 7v6M16.5 20v6M7 16.5h6M20 16.5h6`),`crosshair`),hand:dh(`${fh(`M8.5 13V8.5H13M20 8.5h4.5V13M24.5 20v4.5H20M13 24.5H8.5V20`)}<path d='M15 15h3v3h-3z' fill='${uh}'/>`,`pointer`)},mh=[`forEach`,`isDisjointFrom`,`isSubsetOf`,`isSupersetOf`],hh=[`difference`,`intersection`,`symmetricDifference`,`union`],gh=!1,_h=class e extends Set{#e=new Map;#t=B(0);#n=B(0);#r=uo||-1;constructor(e){if(super(),e){for(var t of e)super.add(t);this.#n.v=super.size}gh||this.#a()}#i(e){return uo===this.#r?B(e):Cn(e)}#a(){gh=!0;var t=e.prototype,n=Set.prototype;for(let e of mh)t[e]=function(...t){return W(this.#t),n[e].apply(this,t)};for(let r of hh)t[r]=function(...t){W(this.#t);var i=n[r].apply(this,t);return new e(i)}}has(e){var t=super.has(e),n=this.#e,r=n.get(e);if(r===void 0){if(!t)return W(this.#t),!1;r=this.#i(!0),n.set(e,r)}return W(r),t}add(e){return Tn(this.#t),super.has(e)||(super.add(e),En(this.#n,super.size),nr(this.#t)),this}delete(e){var t=this.#e,n=t.get(e);Tn(this.#t);var r=super.delete(e);return n!==void 0&&(t.delete(e),En(n,!1)),r&&(En(this.#n,super.size),nr(this.#t)),r}clear(){if(Tn(this.#t),super.size!==0){super.clear();var e=this.#e;for(var t of e.values())En(t,!1);e.clear(),En(this.#n,0),nr(this.#t)}}keys(){return this.values()}values(){return W(this.#t),super.values()}entries(){return W(this.#t),super.entries()}[Symbol.iterator](){return this.keys()}get size(){return W(this.#n)}};function vh(e,t,n){try{let r=JSON.parse(localStorage.getItem(e)??`null`);return t(r)?r:n}catch(t){return console.warn(`Ignoring unreadable setting "${e}"`,t),n}}function yh(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.warn(`Could not save setting "${e}"`,t)}}var bh=`tonada:liked`,xh=e=>Array.isArray(e)&&e.every(e=>typeof e==`string`),Sh=class{#e=new _h;constructor(){this.#t(),window.addEventListener(`storage`,e=>{(e.key===bh||e.key===null)&&this.#t()})}has(e){return this.#e.has(e)}toggle(e){this.#t(),this.#e.delete(e)||this.#e.add(e),yh(bh,[...this.#e])}#t(){let e=vh(bh,xh,[]);for(let t of[...this.#e])e.includes(t)||this.#e.delete(t);for(let t of e)this.#e.add(t)}},Ch={off:`all`,all:`one`,one:`off`},wh=3,Th=class{#e=B(!1);get playing(){return W(this.#e)}set playing(e){V(this.#e,e,!0)}#t=B(!1);get buffering(){return W(this.#t)}set buffering(e){V(this.#t,e,!0)}#n=B(null);get error(){return W(this.#n)}set error(e){V(this.#n,e,!0)}#r=B(0);get currentTime(){return W(this.#r)}set currentTime(e){V(this.#r,e,!0)}#i=B(.75);get volume(){return W(this.#i)}set volume(e){V(this.#i,e,!0)}#a=B(!1);get shuffle(){return W(this.#a)}set shuffle(e){V(this.#a,e,!0)}#o=B(`off`);get repeat(){return W(this.#o)}set repeat(e){V(this.#o,e,!0)}#s=B(0);get startCount(){return W(this.#s)}set startCount(e){V(this.#s,e,!0)}#c=B([]);#l=B([]);#u=B(0);#d;#f=z(()=>W(this.#l)[W(this.#u)]);get current(){return W(this.#f)}set current(e){V(this.#f,e)}#p=z(()=>W(this.#u)<W(this.#l).length-1||this.repeat!==`off`);get hasNext(){return W(this.#p)}set hasNext(e){V(this.#p,e)}constructor(e=Math.random){this.#d=e}play(e,t){e.length!==0&&(V(this.#c,e),this.#h(t??e[this.shuffle?Math.floor(this.#d()*e.length):0]),this.#m(W(this.#u)))}resume(){this.current&&(this.error=null,this.playing=!0,this.startCount+=1)}pause(){this.playing=!1}toggle(){this.playing?this.pause():this.resume()}next(){this.hasNext&&this.#m((W(this.#u)+1)%W(this.#l).length)}previous(){this.currentTime>wh||W(this.#u)===0?this.currentTime=0:this.#m(W(this.#u)-1)}finish(){if(this.hasNext)return this.next();this.playing=!1,this.currentTime=0}fail(e){this.playing=!1,this.buffering=!1,this.error=e}toggleShuffle(){this.shuffle=!this.shuffle,this.current&&this.#h(this.current)}cycleRepeat(){this.repeat=Ch[this.repeat]}#m(e){V(this.#u,e,!0),this.currentTime=0,this.resume()}#h(e){if(!this.shuffle){V(this.#l,W(this.#c)),V(this.#u,Math.max(0,W(this.#c).indexOf(e)),!0);return}let t=W(this.#c).filter(t=>t!==e);for(let e=t.length-1;e>0;e--){let n=Math.floor(this.#d()*(e+1));[t[e],t[n]]=[t[n],t[e]]}V(this.#l,[e,...t]),V(this.#u,0)}},Eh=class{value;speed;damping;velocity=0;constructor(e=0,t=12,n=.6){this.value=e,this.speed=t,this.damping=n}to(e,t){let n=Math.ceil(t/.016)||1,r=t/n;for(let t=0;t<n;t++){let t=this.speed*this.speed*(e-this.value);this.velocity+=(t-2*this.damping*this.speed*this.velocity)*r,this.value+=this.velocity*r}return this.value}kick(e){this.velocity+=e}};function eg(e,t,n,r,i=1){let a=t.x-e.x,o=t.y-e.y,s=K(Math.hypot(a,o),Math.abs(n-r)+.01,n+r-.01),c=Math.atan2(o,a),l=(n*n+s*s-r*r)/(2*n*s),u=c-i*Math.acos(K(l,-1,1));return{joint:{x:e.x+Math.cos(u)*n,y:e.y+Math.sin(u)*n},end:{x:e.x+Math.cos(c)*s,y:e.y+Math.sin(c)*s}}}var tg=class{cols;rows;gap;knots=[];constructor(e,t,n,r,i=(e,t)=>t===0){this.cols=e,this.rows=t,this.gap=n;for(let a=0;a<t;a++)for(let t=0;t<e;t++){let e=r.x+t*n,o=r.y+a*n;this.knots.push({x:e,y:o,px:e,py:o,pinned:i(t,a)})}}at(e,t=0){return this.knots[t*this.cols+e]}pin(e,t,n,r){let i=this.at(e,t);i.x=i.px=n,i.y=i.py=r}step(e,t,n={}){let{gravity:r=160,drag:i=.98,wind:a=4}=n,o=Math.min(e,.034);for(let e of this.knots){if(e.pinned)continue;let n=t.at(e.x,e.y),s=(e.x-e.px)*i,c=(e.y-e.py)*i;e.px=e.x,e.py=e.y,e.x+=s+n.x*a*o*o,e.y+=c+(r+n.y*a)*o*o}for(let e=0;e<4;e++)for(let e=0;e<this.rows;e++)for(let t=0;t<this.cols;t++)t+1<this.cols&&this.#e(this.at(t,e),this.at(t+1,e)),e+1<this.rows&&this.#e(this.at(t,e),this.at(t,e+1))}#e(e,t){let n=t.x-e.x,r=t.y-e.y,i=Math.hypot(n,r)||.001,a=e.pinned===t.pinned?.5:1,o=(i-this.gap)/i*a;e.pinned||(e.x+=n*o,e.y+=r*o),t.pinned||(t.x-=n*o,t.y-=r*o)}},ng=4,rg=1,ig=class{cols=2;rows=2;u=new Float32Array(4);v=new Float32Array(4);#e=new Float32Array(4);#t=new Float32Array(4);#n=new Float32Array(4);#r=new Float32Array(4);resize(e,t){this.cols=Math.ceil(e/ng)+1,this.rows=Math.ceil(t/ng)+1;let n=this.cols*this.rows;this.u=new Float32Array(n),this.v=new Float32Array(n),this.#e=new Float32Array(n),this.#t=new Float32Array(n),this.#n=new Float32Array(n),this.#r=new Float32Array(n)}at(e,t){return{x:this.#a(this.u,e/ng,t/ng),y:this.#a(this.v,e/ng,t/ng)}}push(e,t,n,r,i=18){this.#i(e,t,i,(e,t)=>{this.u[e]=K(this.u[e]+n*t,-600,600),this.v[e]=K(this.v[e]+r*t,-600,600)})}blast(e,t,n,r=40,i=0){this.#i(e,t,r,(e,t,r,a)=>{let o=Math.hypot(r,a)||1;this.u[e]+=(r*n-a*i)/o*t,this.v[e]+=(a*n+r*i)/o*t})}step(e){let{cols:t,rows:n,u:r,v:i}=this,a=this.#r,o=this.#n;for(let e=1;e<n-1;e++)for(let n=1,o=e*t+1;n<t-1;n++,o++)a[o]=(r[o+1]-r[o-1]+i[o+t]-i[o-t])*.5;og(o,a,t,n),og(o,a,t,n);let s=Math.exp(-e*.9);for(let e=1;e<n-1;e++)for(let n=1,a=e*t+1;n<t-1;n++,a++)r[a]-=(o[a+1]-o[a-1])*.5,i[a]-=(o[a+t]-o[a-t])*.5;let c=e/ng,l=this.#e,u=this.#t,d=t-1.001,f=n-1.001;for(let e=0,a=0;e<n;e++)for(let n=0;n<t;n++,a++){let o=n-r[a]*c,p=e-i[a]*c,m=o<0?0:o>d?d:o,h=p<0?0:p>f?f:p,g=m|0,_=h|0,v=m-g,y=h-_,b=_*t+g,x=b+t,S=r[b]+(r[b+1]-r[b])*v,C=r[x]+(r[x+1]-r[x])*v,w=i[b]+(i[b+1]-i[b])*v,T=i[x]+(i[x+1]-i[x])*v;l[a]=(S+(C-S)*y)*s,u[a]=(w+(T-w)*y)*s}[this.u,this.#e]=[this.#e,r],[this.v,this.#t]=[this.#t,i]}#i(e,t,n,r){let i=Math.max(1,Math.floor((e-n)/ng)),a=Math.min(this.cols-2,Math.ceil((e+n)/ng)),o=Math.max(1,Math.floor((t-n)/ng)),s=Math.min(this.rows-2,Math.ceil((t+n)/ng));for(let c=o;c<=s;c++)for(let o=i;o<=a;o++){let i=o*ng-e,a=c*ng-t,s=1-(i*i+a*a)/(n*n);s>0&&r(c*this.cols+o,s*s,i,a)}}#a(e,t,n){return sg(e,this.cols,this.rows,t,n)}};function ag(e,t,n,r){let i=e[r*n];for(let a=r*n+1,o=a+n-2;a<o;a++)e[a]=i=Math.fround((i+e[a+1]+e[a-n]+e[a+n]-t[a])*.25)}function og(e,t,n,r){let i=r-2,a=n*2,o=n*3,s=n*4;for(let r=1;r<=i+3;r++){if(r<4||r>i){for(let a=0;a<4;a++)r-a>=1&&r-a<=i&&ag(e,t,n,r-a);continue}let c=r*n,l=e[c],u=e[c-n],d=e[c-a],f=e[c-o];for(let r=c+1,i=r+n-2;r<i;r++){let i=e[r-n],c=e[r-a],p=e[r-o];l=Math.fround((l+e[r+1]+i+e[r+n]-t[r])*.25),u=Math.fround((u+e[r+1-n]+c+l-t[r-n])*.25),d=Math.fround((d+e[r+1-a]+p+u-t[r-a])*.25),f=Math.fround((f+e[r+1-o]+e[r-s]+d-t[r-o])*.25),e[r]=l,e[r-n]=u,e[r-a]=d,e[r-o]=f}}}function sg(e,t,n,r,i){let a=r<0?0:r>t-1.001?t-1.001:r,o=i<0?0:i>n-1.001?n-1.001:i,s=a|0,c=o|0,l=a-s,u=o-c,d=c*t+s,f=e[d]+(e[d+1]-e[d])*l;return f+(e[d+t]+(e[d+t+1]-e[d+t])*l-f)*u}var cg=class{#e;#t;#n;#r;#i=document.createElement(`canvas`);#a;#o;#s;constructor(e,t){this.#e=Math.ceil(e/ng)+1,this.#t=Math.ceil(t/ng)+1,this.#n=new Float32Array(this.#e*this.#t),this.#r=new Float32Array(this.#e*this.#t),this.#i.width=e,this.#i.height=t;let n=this.#i.getContext(`2d`);if(!n)throw Error(`Canvas 2D is not available`);this.#a=n,this.#o=n.createImageData(e,t),this.#s=new Uint32Array(this.#o.data.buffer)}pour(e,t,n,r=8){let i=Math.ceil(r/ng),a=Math.round(e/ng),o=Math.round(t/ng);for(let s=Math.max(0,o-i);s<=Math.min(this.#t-1,o+i);s++)for(let o=Math.max(0,a-i);o<=Math.min(this.#e-1,a+i);o++){let i=1-Math.hypot(o*ng-e,s*ng-t)/(r+ng);if(i<=0)continue;let a=s*this.#e+o;this.#n[a]=Math.min(1.4,this.#n[a]+n*i)}}step(e,t,{rise:n=8,fade:r=.25}={}){let i=Math.exp(-e*r),a=e/ng;for(let e=0,r=0;e<this.#t;e++)for(let o=0;o<this.#e;o++,r++)this.#r[r]=sg(this.#n,this.#e,this.#t,o-t.u[r]*a,e-(t.v[r]-n)*a)*i;[this.#n,this.#r]=[this.#r,this.#n]}draw(e,t){let{width:n,height:r}=this.#i,i=t.length,a=Uint32Array.from(t,sd),o=this.#s,s=this.#n,c=this.#e;o.fill(0);for(let e=0,t=0;e<r;e+=ng,t++)for(let l=0,u=t*c;l<n;l+=ng,u++){let t=s[u],d=s[u+1],f=s[u+c],p=s[u+c+1];if(Math.max(t,d,f,p)*i+rg<1)continue;let m=Math.min(n,l+ng),h=Math.min(r,e+ng);for(let r=e;r<h;r++){let s=(r-e)/ng;for(let e=l;e<m;e++){let c=(e-l)/ng,u=t+(d-t)*c,m=(u+(f+(p-f)*c-u)*s)*i+Eu(e,r)-1;m>=0&&(o[r*n+e]=a[m<i?m|0:i-1])}}}this.#a.putImageData(this.#o,0,0),e.drawImage(this.#i,0,0)}},lg=.62,ug=class{dolly=0;speed=0;x=0;y=0;#e=0;#t=new Eh(0,5.5,.95);#n=1;#r=1;resize(e,t){this.#n=e,this.#r=t}reset(){this.#e=0,this.#t=new Eh(-.16,2.6,1)}scroll(e){this.#e=K(this.#e+e)}step(e,t,n,r,i){this.dolly=this.#t.to(this.#e,e),this.speed=this.#t.velocity,this.x=(n*.045+Math.sin(t*.13)*.012)*this.#n,this.y=(r*.03+Math.sin(t*.17+2)*.008)*this.#r,Math.abs(this.speed)>.05&&i.blast(this.#n/2,this.#r/2,this.speed*260*e,this.#n*.6)}place(e,t,n){let r=this.scale(n),i=this.#n/2,a=this.#r*.55;return{x:i+(e-i-this.x/n)*r,y:a+(t-a-this.y/n)*r,scale:r}}scale(e){return e===1/0?1:e/Math.max(.12,e-this.dolly*lg)}},dg=1e3,fg=1001,pg=1002,mg=1003,hg=1004,gg=1005,_g=1006,vg=1007,yg=1008,bg=1009,xg=1010,Sg=1011,Cg=1012,wg=1013,Tg=1014,Eg=1015,e_=1016,t_=1017,n_=1018,r_=1020,i_=35902,a_=35899,o_=1021,s_=1022,c_=1023,l_=1026,u_=1027,d_=1028,f_=1029,p_=1030,m_=1031,h_=1033,g_=33776,__=33777,v_=33778,y_=33779,b_=35840,x_=35841,S_=35842,C_=35843,w_=36196,T_=37492,E_=37496,e1=37488,t1=37489,n1=37490,r1=37491,i1=37808,a1=37809,o1=37810,s1=37811,c1=37812,l1=37813,u1=37814,d1=37815,f1=37816,p1=37817,m1=37818,h1=37819,g1=37820,_1=37821,v1=36492,y1=36494,b1=36495,x1=36283,S1=36284,C1=36285,w1=36286,T1=2300,E1=2301,e0=2302,t0=2303,n0=2400,r0=2401,i0=2402,a0=3200,o0=`srgb`,s0=`srgb-linear`,c0=`linear`,l0=`srgb`,u0=7680,d0=35044,f0=35048,p0=`300 es`,m0=2e3;function h0(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var g0={};function _0(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function v0(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Y(...e){e=v0(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function X(...e){e=v0(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function y0(...e){let t=e.join(` `);t in g0||(g0[t]=!0,Y(...e))}var b0={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},x0=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},S0=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),C0=Math.PI/180,w0=180/Math.PI;function T0(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(S0[e&255]+S0[e>>8&255]+S0[e>>16&255]+S0[e>>24&255]+`-`+S0[t&255]+S0[t>>8&255]+`-`+S0[t>>16&15|64]+S0[t>>24&255]+`-`+S0[n&63|128]+S0[n>>8&255]+`-`+S0[n>>16&255]+S0[n>>24&255]+S0[r&255]+S0[r>>8&255]+S0[r>>16&255]+S0[r>>24&255]).toLowerCase()}function E0(e,t,n){return Math.max(t,Math.min(n,e))}function ev(e,t,n){return(1-n)*e+n*t}function tv(e){return 2**Math.floor(Math.log2(e))}function nv(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var rv=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=E0(this.x,e.x,t.x),this.y=E0(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=E0(this.x,e,t),this.y=E0(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(E0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(E0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},iv=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Y(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(E0(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ov.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ov.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=E0(this.x,e.x,t.x),this.y=E0(this.y,e.y,t.y),this.z=E0(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=E0(this.x,e,t),this.y=E0(this.y,e,t),this.z=E0(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(E0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return av.copy(this).projectOnVector(e),this.sub(av)}reflect(e){return this.sub(av.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(E0(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},av=new Z,ov=new iv,sv=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return y0(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cv.makeScale(e,t)),this}rotate(e){return y0(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cv.makeRotation(-e)),this}translate(e,t){return y0(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cv.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cv=new sv,lv=new sv().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uv=new sv().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dv=function(){let e={enabled:!0,workingColorSpace:s0,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fv(e.r),e.g=fv(e.g),e.b=fv(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pv(e.r),e.g=pv(e.g),e.b=pv(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?c0:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[s0]:{primaries:t,whitePoint:r,transfer:c0,toXYZ:lv,fromXYZ:uv,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:o0},outputColorSpaceConfig:{drawingBufferColorSpace:o0}},[o0]:{primaries:t,whitePoint:r,transfer:l0,toXYZ:lv,fromXYZ:uv,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:o0}}}),e}();function fv(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pv(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mv,hv=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mv===void 0&&(mv=h0(`canvas`)),mv.width=e.width,mv.height=e.height;let t=mv.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mv}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=h0(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fv(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fv(t[e]/255)*255):t[e]=fv(t[e]);return{data:t,width:e.width,height:e.height}}return Y(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gv=0,_v=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=T0(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vv(r[t].image)):e.push(vv(r[t]))}else e=vv(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vv(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Y(`Texture: Unable to serialize Texture.`),{})}var yv=0,bv=new Z,xv=class e extends x0{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=fg,i=fg,a=_g,o=yg,s=c_,c=bg,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=T0(),this.name=``,this.source=new _v(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new rv(0,0),this.repeat=new rv(1,1),this.center=new rv(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sv,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bv).x}get height(){return this.source.getSize(bv).y}get depth(){return this.source.getSize(bv).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Y(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Y(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dg:e.x-=Math.floor(e.x);break;case fg:e.x=e.x<0?0:1;break;case pg:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case dg:e.y-=Math.floor(e.y);break;case fg:e.y=e.y<0?0:1;break;case pg:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xv.DEFAULT_IMAGE=null,xv.DEFAULT_MAPPING=300,xv.DEFAULT_ANISOTROPY=1;var Sv=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=E0(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=E0(this.x,e.x,t.x),this.y=E0(this.y,e.y,t.y),this.z=E0(this.z,e.z,t.z),this.w=E0(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=E0(this.x,e,t),this.y=E0(this.y,e,t),this.z=E0(this.z,e,t),this.w=E0(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(E0(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cv=class extends x0{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_g,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sv(0,0,e,t),this.scissorTest=!1,this.viewport=new Sv(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xv({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_g,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _v(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wv=class extends Cv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tv=class extends xv{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mg,this.minFilter=mg,this.wrapR=fg,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ev=class extends xv{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mg,this.minFilter=mg,this.wrapR=fg,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ey=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ty.setFromMatrixColumn(e,0).length(),i=1/ty.setFromMatrixColumn(e,1).length(),a=1/ty.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ry,e,iy)}lookAt(e,t,n){let r=this.elements;return sy.subVectors(e,t),sy.lengthSq()===0&&(sy.z=1),sy.normalize(),ay.crossVectors(n,sy),ay.lengthSq()===0&&(Math.abs(n.z)===1?sy.x+=1e-4:sy.z+=1e-4,sy.normalize(),ay.crossVectors(n,sy)),ay.normalize(),oy.crossVectors(sy,ay),r[0]=ay.x,r[4]=oy.x,r[8]=sy.x,r[1]=ay.y,r[5]=oy.y,r[9]=sy.y,r[2]=ay.z,r[6]=oy.z,r[10]=sy.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ty.set(r[0],r[1],r[2]).length(),o=ty.set(r[4],r[5],r[6]).length(),s=ty.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ny.copy(this);let c=1/a,l=1/o,u=1/s;return ny.elements[0]*=c,ny.elements[1]*=c,ny.elements[2]*=c,ny.elements[4]*=l,ny.elements[5]*=l,ny.elements[6]*=l,ny.elements[8]*=u,ny.elements[9]*=u,ny.elements[10]*=u,t.setFromRotationMatrix(ny),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=m0,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=m0,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ty=new Z,ny=new ey,ry=new Z(0,0,0),iy=new Z(1,1,1),ay=new Z,oy=new Z,sy=new Z,cy=new ey,ly=new iv,uy=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(E0(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-E0(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(E0(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-E0(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(E0(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-E0(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Y(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cy,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ly.setFromEuler(this),this.setFromQuaternion(ly,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};uy.DEFAULT_ORDER=`XYZ`;var dy=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fy=0,py=new Z,my=new iv,hy=new ey,gy=new Z,_y=new Z,vy=new Z,yy=new iv,by=new Z(1,0,0),xy=new Z(0,1,0),Sy=new Z(0,0,1),Cy={type:`added`},wy={type:`removed`},Ty={type:`childadded`,child:null},Ey={type:`childremoved`,child:null},e2=!0,t2=!0,n2=class e extends x0{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=T0(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new uy,r=new iv,i=new Z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ey},normalMatrix:{value:new sv}}),this.matrix=new ey,this.matrixWorld=new ey,this.matrixAutoUpdate=e2,this.matrixWorldAutoUpdate=t2,this.matrixWorldNeedsUpdate=!1,this.layers=new dy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return my.setFromAxisAngle(e,t),this.quaternion.multiply(my),this}rotateOnWorldAxis(e,t){return my.setFromAxisAngle(e,t),this.quaternion.premultiply(my),this}rotateX(e){return this.rotateOnAxis(by,e)}rotateY(e){return this.rotateOnAxis(xy,e)}rotateZ(e){return this.rotateOnAxis(Sy,e)}translateOnAxis(e,t){return py.copy(e).applyQuaternion(this.quaternion),this.position.add(py.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(by,e)}translateY(e){return this.translateOnAxis(xy,e)}translateZ(e){return this.translateOnAxis(Sy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hy.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gy.copy(e):gy.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_y.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hy.lookAt(_y,gy,this.up):hy.lookAt(gy,_y,this.up),this.quaternion.setFromRotationMatrix(hy),r&&(hy.extractRotation(r.matrixWorld),my.setFromRotationMatrix(hy),this.quaternion.premultiply(my.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?X(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cy),Ty.child=e,this.dispatchEvent(Ty),Ty.child=null):X(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wy),Ey.child=e,this.dispatchEvent(Ey),Ey.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hy.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hy.multiply(e.parent.matrixWorld)),e.applyMatrix4(hy),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cy),Ty.child=e,this.dispatchEvent(Ty),Ty.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_y,e,vy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_y,yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return y0(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),e2}static set DEFAULT_MATRIX_AUTO_UPDATE(e){y0(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),e2=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return y0(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),t2}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){y0(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),t2=e}};n2.DEFAULT_UP=new Z(0,1,0);var r2=class extends n2{constructor(){super(),this.isGroup=!0,this.type=`Group`}},i2={type:`move`},a2=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new r2,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new r2,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new r2,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(i2)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new r2;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},o2={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},s2={h:0,s:0,l:0},c2={h:0,s:0,l:0};function l2(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=o0){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dv.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dv.workingColorSpace){return this.r=e,this.g=t,this.b=n,dv.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dv.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=E0(t,0,1),n=E0(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=l2(i,r,e+1/3),this.g=l2(i,r,e),this.b=l2(i,r,e-1/3)}return dv.colorSpaceToWorking(this,r),this}setStyle(e,t=o0){function n(t){t!==void 0&&parseFloat(t)<1&&Y(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Y(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Y(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=o0){let n=o2[e.toLowerCase()];return n===void 0?Y(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fv(e.r),this.g=fv(e.g),this.b=fv(e.b),this}copyLinearToSRGB(e){return this.r=pv(e.r),this.g=pv(e.g),this.b=pv(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=o0){return dv.workingToColorSpace(u2.copy(this),e),Math.round(E0(u2.r*255,0,255))*65536+Math.round(E0(u2.g*255,0,255))*256+Math.round(E0(u2.b*255,0,255))}getHexString(e=o0){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dv.workingColorSpace){dv.workingToColorSpace(u2.copy(this),t);let n=u2.r,r=u2.g,i=u2.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dv.workingColorSpace){return dv.workingToColorSpace(u2.copy(this),t),e.r=u2.r,e.g=u2.g,e.b=u2.b,e}getStyle(e=o0){dv.workingToColorSpace(u2.copy(this),e);let t=u2.r,n=u2.g,r=u2.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(s2),this.setHSL(s2.h+e,s2.s+t,s2.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(s2),e.getHSL(c2),s2.s===0&&(s2.h=c2.h),c2.s===0&&(c2.h=s2.h);let n=ev(s2.h,c2.h,t),r=ev(s2.s,c2.s,t),i=ev(s2.l,c2.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},u2=new Q;Q.NAMES=o2;var d2=class extends n2{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new uy,this.environmentIntensity=1,this.environmentRotation=new uy,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},f2=new Z,p2=new Z,m2=new Z,h2=new Z,g2=new Z,_2=new Z,v2=new Z,y2=new Z,b2=new Z,x2=new Z,S2=new Sv,C2=new Sv,w2=new Sv,T2=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),f2.subVectors(e,t),r.cross(f2);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){f2.subVectors(r,t),p2.subVectors(n,t),m2.subVectors(e,t);let a=f2.dot(f2),o=f2.dot(p2),s=f2.dot(m2),c=p2.dot(p2),l=p2.dot(m2),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,h2)!==null&&h2.x>=0&&h2.y>=0&&h2.x+h2.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,h2)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,h2.x),s.addScaledVector(a,h2.y),s.addScaledVector(o,h2.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return S2.setScalar(0),C2.setScalar(0),w2.setScalar(0),S2.fromBufferAttribute(e,t),C2.fromBufferAttribute(e,n),w2.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(S2,i.x),a.addScaledVector(C2,i.y),a.addScaledVector(w2,i.z),a}static isFrontFacing(e,t,n,r){return f2.subVectors(n,t),p2.subVectors(e,t),f2.cross(p2).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return f2.subVectors(this.c,this.b),p2.subVectors(this.a,this.b),f2.cross(p2).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;g2.subVectors(r,n),_2.subVectors(i,n),y2.subVectors(e,n);let s=g2.dot(y2),c=_2.dot(y2);if(s<=0&&c<=0)return t.copy(n);b2.subVectors(e,r);let l=g2.dot(b2),u=_2.dot(b2);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(g2,a);x2.subVectors(e,i);let f=g2.dot(x2),p=_2.dot(x2);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_2,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return v2.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(v2,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(g2,a).addScaledVector(_2,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},E2=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(t4.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(t4.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=t4.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,t4):t4.fromBufferAttribute(r,t),t4.applyMatrix4(e.matrixWorld),this.expandByPoint(t4);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),n4.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),n4.copy(e.boundingBox)),n4.applyMatrix4(e.matrixWorld),this.union(n4)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,t4),t4.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(l4),u4.subVectors(this.max,l4),r4.subVectors(e.a,l4),i4.subVectors(e.b,l4),a4.subVectors(e.c,l4),!m4(p4,r4,i4,a4,u4)))return!1;o4.subVectors(i4,r4),s4.subVectors(a4,i4),c4.subVectors(r4,a4);let t=[0,-o4.z,o4.y,0,-s4.z,s4.y,0,-c4.z,c4.y,o4.z,0,-o4.x,s4.z,0,-s4.x,c4.z,0,-c4.x,-o4.y,o4.x,0,-s4.y,s4.x,0,-c4.y,c4.x,0];return m4(t,r4,i4,a4,u4)?(d4.crossVectors(o4,s4),t=[d4.x,d4.y,d4.z],m4(t,r4,i4,a4,u4)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,t4).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(t4).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(e4[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),e4[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),e4[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),e4[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),e4[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),e4[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),e4[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),e4[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(e4)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},e4=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],t4=new Z,n4=new E2,r4=new Z,i4=new Z,a4=new Z,o4=new Z,s4=new Z,c4=new Z,l4=new Z,u4=new Z,d4=new Z,f4=new Z,p4=[1,0,0,0,1,0,0,0,1];function m4(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){f4.fromArray(e,a);let o=i.x*Math.abs(f4.x)+i.y*Math.abs(f4.y)+i.z*Math.abs(f4.z),s=t.dot(f4),c=n.dot(f4),l=r.dot(f4);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var h4=new Z,g4=new rv,_4=0,v4=class extends x0{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_4++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=d0,this.updateRanges=[],this.gpuType=Eg,this.version=0,this._normalizationScale=e===void 0?void 0:nv(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)g4.fromBufferAttribute(this,t),g4.applyMatrix3(e),this.setXY(t,g4.x,g4.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)h4.fromBufferAttribute(this,t),h4.applyMatrix3(e),this.setXYZ(t,h4.x,h4.y,h4.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)h4.fromBufferAttribute(this,t),h4.applyMatrix4(e),this.setXYZ(t,h4.x,h4.y,h4.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)h4.fromBufferAttribute(this,t),h4.applyNormalMatrix(e),this.setXYZ(t,h4.x,h4.y,h4.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)h4.fromBufferAttribute(this,t),h4.transformDirection(e),this.setXYZ(t,h4.x,h4.y,h4.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=nv(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=nv(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},y4=class extends v4{constructor(e,t,n){super(new Uint16Array(e),t,n)}},b4=class extends v4{constructor(e,t,n){super(new Uint32Array(e),t,n)}},x4=class extends v4{constructor(e,t,n){super(new Float32Array(e),t,n)}},S4=new E2,C4=new Z,w4=new Z,T4=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?S4.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;C4.subVectors(e,this.center);let t=C4.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(C4,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(w4.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(C4.copy(e.center).add(w4)),this.expandByPoint(C4.copy(e.center).sub(w4)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},E4=0,e3=new ey,t3=new n2,n3=new Z,r3=new E2,i3=new E2,a3=new Z,o3=new Z,s3=new Z,c3=class e extends x0{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E4++}),this.uuid=T0(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?b4:y4)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new sv().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return e3.makeRotationFromQuaternion(e),this.applyMatrix4(e3),this}rotateX(e){return e3.makeRotationX(e),this.applyMatrix4(e3),this}rotateY(e){return e3.makeRotationY(e),this.applyMatrix4(e3),this}rotateZ(e){return e3.makeRotationZ(e),this.applyMatrix4(e3),this}translate(e,t,n){return e3.makeTranslation(e,t,n),this.applyMatrix4(e3),this}scale(e,t,n){return e3.makeScale(e,t,n),this.applyMatrix4(e3),this}lookAt(e){return t3.lookAt(e),t3.updateMatrix(),this.applyMatrix4(t3.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(n3).negate(),this.translate(n3.x,n3.y,n3.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new x4(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Y(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new E2);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)X(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];r3.setFromBufferAttribute(n),this.morphTargetsRelative?(o3.addVectors(this.boundingBox.min,r3.min),s3.addVectors(this.boundingBox.max,r3.max),this.boundingBox.expandByPoint(o3),this.boundingBox.expandByPoint(s3)):(this.boundingBox.expandByPoint(r3.min),this.boundingBox.expandByPoint(r3.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&X(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new T4);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)X(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(r3.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];i3.setFromBufferAttribute(n),this.morphTargetsRelative?(o3.addVectors(r3.min,i3.min),s3.addVectors(r3.max,i3.max),r3.expandByPoint(o3),r3.expandByPoint(s3)):(r3.expandByPoint(i3.min),r3.expandByPoint(i3.max))}r3.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)a3.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(a3));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)a3.fromBufferAttribute(a,t),o&&(n3.fromBufferAttribute(e,t),a3.add(n3)),r=Math.max(r,n.distanceToSquared(a3))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&X(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){X(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new v4(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let l=new Z,u=new Z,d=new Z,f=new rv,p=new rv,m=new rv,h=new Z,g=new Z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Z,b=new Z,x=new Z,S=new Z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new v4(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)a3.fromBufferAttribute(e,t),a3.normalize(),e.setXYZ(t,a3.x,a3.y,a3.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new v4(a,r,i)}if(this.index===null)return Y(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},l3=new Z,u3=new Z,d3=new sv,f3=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=l3.subVectors(n,t).cross(u3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(l3),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||d3.getNormalMatrix(e),r=this.coplanarPoint(l3).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},p3=0,m3=class extends x0{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p3++}),this.uuid=T0(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=u0,this.stencilZFail=u0,this.stencilZPass=u0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Y(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Y(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new f3().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new rv().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rv().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},h3=new Z,g3=new Z,_3=new Z,v3=new Z,y3=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,h3)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=h3.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(h3.copy(this.origin).addScaledVector(this.direction,t),h3.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){g3.copy(e).add(t).multiplyScalar(.5),_3.copy(t).sub(e).normalize(),v3.copy(this.origin).sub(g3);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_3),o=v3.dot(this.direction),s=-v3.dot(_3),c=v3.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(g3).addScaledVector(_3,d),f}intersectSphere(e,t){if(e.radius<0)return null;h3.subVectors(e.center,this.origin);let n=h3.dot(this.direction),r=h3.dot(h3)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,h3)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,N=O-te*A,oe=k-ne*A,se=j-te*M,ce=ee-ne*M,P=se*oe-ce*N,le=ie*ce-ae*se,ue=N*ae-oe*ie;if(r){if(P<0||le<0||ue<0)return null}else if((P<0||le<0||ue<0)&&(P>0||le>0||ue>0))return null;let F=P+le+ue;if(F===0)return null;let de=re*(P*D+le*A+ue*M);return(F>0?de<0:de>0)?null:this.at(de/F,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},b3=class extends m3{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new uy,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},x3=new ey,S3=new y3,C3=new T4,w3=new Z,T3=new Z,E3=new Z,e6=new Z,t6=new Z,n6=new Z,r6=new Z,i6=new rv,a6=new rv,o6=new rv,s6=new Sv,c6=new Sv,l6=new Z,u6=new Z,d6=class extends n2{constructor(e=new c3,t=new b3){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){c6.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(s6.fromBufferAttribute(a[e],t),o?c6.addScaledVector(s6,r):c6.addScaledVector(s6.sub(n),r))}n.add(c6)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),C3.copy(n.boundingSphere),C3.applyMatrix4(i),S3.copy(e.ray).recast(e.near),C3.containsPoint(S3.origin)===!1&&(S3.intersectSphere(C3,w3)===null||S3.origin.distanceToSquared(w3)>(e.far-e.near)**2)||(x3.copy(i).invert(),S3.copy(e.ray).applyMatrix4(x3),(n.boundingBox===null||S3.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,S3)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=f6(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=f6(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=f6(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=f6(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function f6(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,T3),e.getVertexAttribute(`position`,c,E3),e.getVertexAttribute(`position`,l,e6);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;u6.copy(s),u6.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(u6);return c<n.near||c>n.far?null:{distance:c,point:u6.clone(),object:e}}(e,t,n,r,T3,E3,e6,l6);if(u){let t=new Z;T2.getBarycoord(l6,T3,E3,e6,t),i&&(e.getVertexAttribute(`uv`,s,i6),e.getVertexAttribute(`uv`,c,a6),e.getVertexAttribute(`uv`,l,o6),u.uv=new rv().addScaledVector(i6,t.x).addScaledVector(a6,t.y).addScaledVector(o6,t.z)),a&&(e.getVertexAttribute(`uv1`,s,i6),e.getVertexAttribute(`uv1`,c,a6),e.getVertexAttribute(`uv1`,l,o6),u.uv1=new rv().addScaledVector(i6,t.x).addScaledVector(a6,t.y).addScaledVector(o6,t.z)),o&&(e.getVertexAttribute(`normal`,s,t6),e.getVertexAttribute(`normal`,c,n6),e.getVertexAttribute(`normal`,l,r6),u.normal=new Z().addScaledVector(t6,t.x).addScaledVector(n6,t.y).addScaledVector(r6,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Z,materialIndex:0};T2.getNormal(T3,E3,e6,n.normal),u.face=n,u.barycoord=t}return u}var p6=class extends xv{constructor(e=null,t=1,n=1,r,i,a,o,s,c=mg,l=mg,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},m6=class extends v4{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},h6=new ey,g6=new ey,_6=[],v6=new E2,y6=new ey,b6=new d6,x6=new T4,S6=class extends d6{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new m6(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,y6)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new E2),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,h6),v6.copy(e.boundingBox).applyMatrix4(h6),this.boundingBox.union(v6)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new T4),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,h6),x6.copy(e.boundingSphere).applyMatrix4(h6),this.boundingSphere.union(x6)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(b6.geometry=this.geometry,b6.material=this.material,b6.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),x6.copy(this.boundingSphere),x6.applyMatrix4(n),e.ray.intersectsSphere(x6)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,h6),g6.multiplyMatrices(n,h6),b6.matrixWorld=g6,b6.raycast(e,_6);for(let e=0,n=_6.length;e<n;e++){let n=_6[e];n.instanceId=i,n.object=this,t.push(n)}_6.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new m6(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new p6(new Float32Array(r*this.count),r,this.count,d_,Eg));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},C6=new T4,w6=new rv(.5,.5),T6=new Z,E6=class{constructor(e=new f3,t=new f3,n=new f3,r=new f3,i=new f3,a=new f3){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=m0,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),C6.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),C6.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(C6)}intersectsSprite(e){return C6.center.set(0,0,0),C6.radius=.7071067811865476+w6.distanceTo(e.center),C6.applyMatrix4(e.matrixWorld),this.intersectsSphere(C6)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(T6.x=r.normal.x>0?e.max.x:e.min.x,T6.y=r.normal.y>0?e.max.y:e.min.y,T6.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(T6)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eb=new ey,tb=class e{constructor(){this.coordinateSystem=m0,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];eb.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new E6),n[e].setFromProjectionMatrix(eb,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new E6),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nb=class extends m3{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rb=new Z,ib=new Z,ab=new ey,ob=new y3,sb=new T4,cb=new Z,lb=new Z,ub=class extends n2{constructor(e=new c3,t=new nb){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)rb.fromBufferAttribute(t,e-1),ib.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=rb.distanceTo(ib);e.setAttribute(`lineDistance`,new x4(n,1))}else Y(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sb.copy(n.boundingSphere),sb.applyMatrix4(r),sb.radius+=i,e.ray.intersectsSphere(sb)===!1)return;ab.copy(r).invert(),ob.copy(e.ray).applyMatrix4(ab);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=db(this,e,ob,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=db(this,e,ob,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=db(this,e,ob,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=db(this,e,ob,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function db(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(rb.fromBufferAttribute(s,i),ib.fromBufferAttribute(s,a),n.distanceSqToSegment(rb,ib,cb,lb)>r)return;cb.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(cb);if(!(c<t.near||c>t.far))return{distance:c,point:lb.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var fb=new Z,pb=new Z,mb=class extends ub{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)fb.fromBufferAttribute(t,e),pb.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+fb.distanceTo(pb);e.setAttribute(`lineDistance`,new x4(n,1))}else Y(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},hb=class extends xv{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gb=class extends xv{constructor(e,t,n=Tg,r,i,a,o=mg,s=mg,c,l=l_,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _v(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_b=class extends gb{constructor(e,t=Tg,n=301,r,i,a=mg,o=mg,s,c=l_){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vb=class extends xv{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yb=class e extends c3{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new x4(c,3)),this.setAttribute(`normal`,new x4(l,3)),this.setAttribute(`uv`,new x4(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bb=class e extends c3{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new Z,_=new Z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new x4(u,3)),this.setAttribute(`normal`,new x4(d,3)),this.setAttribute(`uv`,new x4(f,2));function _(n){let i=p,a=new rv,m=new Z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xb=class e extends bb{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sb=class e extends c3{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new x4(p,3)),this.setAttribute(`normal`,new x4(m,3)),this.setAttribute(`uv`,new x4(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Cb(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tb(i))i.isRenderTargetTexture?(Y(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tb(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wb(e){let t={};for(let n=0;n<e.length;n++){let r=Cb(e[n]);for(let e in r)t[e]=r[e]}return t}function Tb(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Eb(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dv.workingColorSpace}var e8={clone:Cb,merge:wb},t8=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n8=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,r8=class extends m3{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t8,this.fragmentShader=n8,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cb(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new rv().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sv().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new sv().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ey().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},i8=class extends r8{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},a8=class extends m3{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new rv(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new uy,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},o8=class extends m3{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=a0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},s8=class extends m3{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function c8(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function l8(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var u8=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},d8=class extends u8{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:n0,endingEnd:n0}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case r0:i=e,o=2*t-n;break;case i0:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case r0:a=e,s=2*n-t;break;case i0:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},f8=class extends u8{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},p8=class extends u8{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},m8=class extends u8{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=_8(n,t,g,y,r);i[p]=h8(x,o,_,b,m)}return i}};function h8(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function g8(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function _8(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=h8(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=g8(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var v8=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=c8(t,this.TimeBufferType),this.values=c8(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:c8(e.times,Array),values:c8(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),l8(e.settings)&&(n.settings={inTangents:c8(e.settings.inTangents,Array),outTangents:c8(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new p8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new f8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new d8(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new m8(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case T1:t=this.InterpolantFactoryMethodDiscrete;break;case E1:t=this.InterpolantFactoryMethodLinear;break;case e0:t=this.InterpolantFactoryMethodSmooth;break;case t0:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Y(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return T1;case this.InterpolantFactoryMethodLinear:return E1;case this.InterpolantFactoryMethodSmooth:return e0;case this.InterpolantFactoryMethodBezier:return t0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;l8(this.settings)&&(y8(this.settings.inTangents,e),y8(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;l8(this.settings)&&(b8(this.settings.inTangents,e),b8(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(X(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(X(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){X(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){X(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){X(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===e0,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,l8(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function y8(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function b8(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}v8.prototype.ValueTypeName=``,v8.prototype.TimeBufferType=Float32Array,v8.prototype.ValueBufferType=Float32Array,v8.prototype.DefaultInterpolation=E1;var x8=class extends v8{constructor(e,t,n){super(e,t,n)}};x8.prototype.ValueTypeName=`bool`,x8.prototype.ValueBufferType=Array,x8.prototype.DefaultInterpolation=T1,x8.prototype.InterpolantFactoryMethodLinear=void 0,x8.prototype.InterpolantFactoryMethodSmooth=void 0;var S8=class extends v8{constructor(e,t,n,r){super(e,t,n,r)}};S8.prototype.ValueTypeName=`color`;var C8=class extends v8{constructor(e,t,n,r){super(e,t,n,r)}};C8.prototype.ValueTypeName=`number`;var w8=class extends u8{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)iv.slerpFlat(i,0,a,c-o,a,c,s);return i}},T8=class extends v8{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new w8(this.times,this.values,this.getValueSize(),e)}};T8.prototype.ValueTypeName=`quaternion`,T8.prototype.InterpolantFactoryMethodSmooth=void 0;var E8=class extends v8{constructor(e,t,n){super(e,t,n)}};E8.prototype.ValueTypeName=`string`,E8.prototype.ValueBufferType=Array,E8.prototype.DefaultInterpolation=T1,E8.prototype.InterpolantFactoryMethodLinear=void 0,E8.prototype.InterpolantFactoryMethodSmooth=void 0;var ex=class extends v8{constructor(e,t,n,r){super(e,t,n,r)}};ex.prototype.ValueTypeName=`vector`;var tx=class extends n2{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nx=class extends tx{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(n2.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rx=new ey,ix=new Z,ax=new Z,ox=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rv(512,512),this.mapType=bg,this.map=null,this.mapPass=null,this.matrix=new ey,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new E6,this._frameExtents=new rv(1,1),this._viewportCount=1,this._viewports=[new Sv(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ix.setFromMatrixPosition(e.matrixWorld),t.position.copy(ix),ax.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ax),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rx.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rx,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rx)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sx=new Z,cx=new iv,lx=new Z,ux=class extends n2{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ey,this.projectionMatrix=new ey,this.projectionMatrixInverse=new ey,this.coordinateSystem=m0,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sx,cx,lx),lx.x===1&&lx.y===1&&lx.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sx,cx,lx.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(sx,cx,lx),lx.x===1&&lx.y===1&&lx.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sx,cx,lx.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},dx=new Z,fx=new rv,px=new rv,mx=class extends ux{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=w0*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(C0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return w0*2*Math.atan(Math.tan(C0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dx.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dx.x,dx.y).multiplyScalar(-e/dx.z),dx.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dx.x,dx.y).multiplyScalar(-e/dx.z)}getViewSize(e,t){return this.getViewBounds(e,fx,px),t.subVectors(px,fx)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(C0*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hx=class extends ox{constructor(){super(new mx(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=w0*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},gx=class extends tx{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(n2.DEFAULT_UP),this.updateMatrix(),this.target=new n2,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new hx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_x=class extends ux{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vx=class extends ox{constructor(){super(new _x(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yx=class extends tx{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(n2.DEFAULT_UP),this.updateMatrix(),this.target=new n2,this.shadow=new vx}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bx=-90,xx=1,Sx=class extends n2{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mx(bx,xx,e,t);r.layers=this.layers,this.add(r);let i=new mx(bx,xx,e,t);i.layers=this.layers,this.add(i);let a=new mx(bx,xx,e,t);a.layers=this.layers,this.add(a);let o=new mx(bx,xx,e,t);o.layers=this.layers,this.add(o);let s=new mx(bx,xx,e,t);s.layers=this.layers,this.add(s);let c=new mx(bx,xx,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cx=class extends mx{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wx=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tx=`[^\\[\\]\\.:\\/]`,Ex=`((?:WC+[\\/:])*)`.replace(`WC`,Tx),e5=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tx),t5=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tx),n5=RegExp(`^`+Ex+`([^\\[\\]:\\/]+)?`+e5+t5+`$`),r5=[`material`,`materials`,`bones`,`map`],i5=[`__proto__`,`constructor`,`prototype`],a5=class{constructor(e,t,n){let r=n||o5.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},o5=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wx,``)}static parseTrackName(e){let t=n5.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);r5.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Y(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(i5.includes(r)||i5.includes(n.objectIndex)||i5.includes(i)||i5.includes(a)){X(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){X(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){X(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){X(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){X(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){X(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){X(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){X(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){X(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){X(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){X(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){X(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function s5(e,t,n,r){let i=function(e){switch(e){case bg:case xg:return{byteLength:1,components:1};case Cg:case Sg:case e_:return{byteLength:2,components:1};case t_:case n_:return{byteLength:2,components:4};case Tg:case wg:case Eg:return{byteLength:4,components:1};case i_:case a_:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case o_:return e*t;case d_:case f_:return e*t/i.components*i.byteLength;case p_:case m_:return e*t*2/i.components*i.byteLength;case s_:return e*t*3/i.components*i.byteLength;case c_:case h_:return e*t*4/i.components*i.byteLength;case g_:case __:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case v_:case y_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case x_:case C_:return Math.max(e,16)*Math.max(t,8)/4;case b_:case S_:return Math.max(e,8)*Math.max(t,8)/2;case w_:case T_:case e1:case t1:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case E_:case n1:case r1:case i1:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case a1:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case o1:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case s1:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case c1:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case l1:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case u1:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case d1:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case f1:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case p1:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case m1:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case h1:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case g1:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _1:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case v1:case y1:case b1:return Math.ceil(e/4)*Math.ceil(t/4)*16;case x1:case S1:return Math.ceil(e/4)*Math.ceil(t/4)*8;case C1:case w1:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}o5.Composite=a5,o5.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},o5.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},o5.prototype.GetterByBindingType=[o5.prototype._getValue_direct,o5.prototype._getValue_array,o5.prototype._getValue_arrayElement,o5.prototype._getValue_toArray],o5.prototype.SetterByBindingTypeAndVersioning=[[o5.prototype._setValue_direct,o5.prototype._setValue_direct_setNeedsUpdate,o5.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[o5.prototype._setValue_array,o5.prototype._setValue_array_setNeedsUpdate,o5.prototype._setValue_array_setMatrixWorldNeedsUpdate],[o5.prototype._setValue_arrayElement,o5.prototype._setValue_arrayElement_setNeedsUpdate,o5.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[o5.prototype._setValue_fromArray,o5.prototype._setValue_fromArray_setNeedsUpdate,o5.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?Y(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function c5(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function l5(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var u5={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},d5=class extends wv{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hb(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new yb(5,5,5),i=new r8({name:`CubemapFromEquirect`,uniforms:Cb(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new d6(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_g),new Sx(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},f5=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sx(1,10,null),this._boxMesh=new d6(new yb(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=g5(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=h5(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g5(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h5(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function p5(e,t,n){return new d5(e,{minFilter:yg,generateMipmaps:t,type:e_,colorSpace:s0,depthBuffer:n})}function m5(e,t,n){return new r8({name:e,uniforms:t,vertexShader:u5.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function h5(e){return m5(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function g5(e){return m5(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _5=256,v5=256,y5=512,b5=class{constructor(e){this._cubeMapGenerator=new f5(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(tv(6/i),16),_5),o=Math.min(2*a,v5),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=p5(a,!1,!1),n.texture.minFilter=_g);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=m5(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tv(n),v5),y5);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=p5(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},$={common:{diffuse:{value:new Q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new sv},alphaMap:{value:null},alphaMapTransform:{value:new sv},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sv}},envmap:{envMap:{value:null},envMapRotation:{value:new sv},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sv}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sv}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sv},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sv},normalScale:{value:new rv(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sv},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sv}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sv}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sv}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sv},alphaTest:{value:0},uvTransform:{value:new sv}},sprite:{diffuse:{value:new Q(0xffffff)},opacity:{value:1},center:{value:new rv(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sv},alphaMap:{value:null},alphaMapTransform:{value:new sv},alphaTest:{value:0}}},x5={basic:{uniforms:wb([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:u5.meshbasic_vert,fragmentShader:u5.meshbasic_frag},lambert:{uniforms:wb([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Q(0)},envMapIntensity:{value:1}}]),vertexShader:u5.meshlambert_vert,fragmentShader:u5.meshlambert_frag},phong:{uniforms:wb([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:u5.meshphong_vert,fragmentShader:u5.meshphong_frag},standard:{uniforms:wb([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:u5.meshphysical_vert,fragmentShader:u5.meshphysical_frag},toon:{uniforms:wb([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Q(0)}}]),vertexShader:u5.meshtoon_vert,fragmentShader:u5.meshtoon_frag},matcap:{uniforms:wb([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:u5.meshmatcap_vert,fragmentShader:u5.meshmatcap_frag},points:{uniforms:wb([$.points,$.fog]),vertexShader:u5.points_vert,fragmentShader:u5.points_frag},dashed:{uniforms:wb([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:u5.linedashed_vert,fragmentShader:u5.linedashed_frag},depth:{uniforms:wb([$.common,$.displacementmap]),vertexShader:u5.depth_vert,fragmentShader:u5.depth_frag},normal:{uniforms:wb([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:u5.meshnormal_vert,fragmentShader:u5.meshnormal_frag},sprite:{uniforms:wb([$.sprite,$.fog]),vertexShader:u5.sprite_vert,fragmentShader:u5.sprite_frag},background:{uniforms:{uvTransform:{value:new sv},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:u5.background_vert,fragmentShader:u5.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sv}},vertexShader:u5.backgroundCube_vert,fragmentShader:u5.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:u5.cube_vert,fragmentShader:u5.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:u5.equirect_vert,fragmentShader:u5.equirect_frag},distance:{uniforms:wb([$.common,$.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:u5.distance_vert,fragmentShader:u5.distance_frag},shadow:{uniforms:wb([$.lights,$.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:u5.shadow_vert,fragmentShader:u5.shadow_frag}};x5.physical={uniforms:wb([x5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sv},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sv},clearcoatNormalScale:{value:new rv(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sv},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new sv},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sv},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sv},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sv},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sv},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sv},transmissionSamplerSize:{value:new rv},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sv},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sv},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sv},anisotropyVector:{value:new rv},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sv}}]),vertexShader:u5.meshphysical_vert,fragmentShader:u5.meshphysical_frag};var S5={r:0,b:0,g:0},C5=new ey,w5=new sv;w5.set(-1,0,0,0,1,0,0,0,1);function T5(e,t,n,r,i,a){let o=new Q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new b5(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(S5,Eb(e)),n.buffers.color.setClear(S5.r,S5.g,S5.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new d6(new yb(1,1,1),new r8({name:`BackgroundCubeMaterial`,uniforms:Cb(x5.backgroundCube.uniforms),vertexShader:x5.backgroundCube.vertexShader,fragmentShader:x5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(C5.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(w5),l.material.toneMapped=dv.getTransfer(i.colorSpace)!==l0,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new d6(new Sb(2,2),new r8({name:`BackgroundMaterial`,uniforms:Cb(x5.background.uniforms),vertexShader:x5.background.vertexShader,fragmentShader:x5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=dv.getTransfer(i.colorSpace)!==l0,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function E5(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function e7(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function t7(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Y(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Y(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Y(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function n7(e){let t=this,n=null,r=0,i=!1,a=!1,o=new f3,s=new sv,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var r7=256,i7=3,a7=20,o7=256,s7=16,c7=3,l7=new Z,u7=new Q,d7=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new f5(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=l7}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(u7));let h=new Sx(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(r7,tv(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?r7:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=p5(e,!1,!1),n=Math.log2(e)-i7;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=p5(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m5(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o7}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=m5(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s7}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/s7);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-c7)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(o7*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m5(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a7}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function f7(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new d7(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new d7(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new d5(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function p7(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&y0(`WebGLRenderer: `+e+` extension not supported.`),t}}}function m7(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?b4:y4)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function h7(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function g7(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:X(`WebGLInfo: Unknown draw mode:`,r)}}}}function _7(e,t,n){let r=new WeakMap,i=new Sv;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Tv(h,p,m,u);g.type=Eg,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new rv(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function v7(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var y7={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function b7(e,t,n,r,i,a){let o=new wv(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new c3;u.setAttribute(`position`,new x4([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new x4([0,2,0,0,2,0],2));let d=new i8({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new d6(u,d),p=new _x(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new wv(t,n,{type:e_,depthBuffer:!1,stencilBuffer:!1}),c=new wv(t,n,{type:e_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new gb(t,n),a===!0&&(l.format=u_,l.type=r_)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},dv.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=y7[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var x7=new xv,S7=new gb(1,1),C7=new _b(1),w7=new Tv,T7=new Ev,E7=new hb,e9=[],t9=[],n9=new Float32Array(16),r9=new Float32Array(9),i9=new Float32Array(4);function a9(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=e9[i];if(a===void 0&&(a=new Float32Array(i),e9[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function o9(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function s9(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function c9(e,t){let n=t9[t];n===void 0&&(n=new Int32Array(t),t9[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function l9(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function u9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o9(n,t))return;e.uniform2fv(this.addr,t),s9(n,t)}}function d9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(o9(n,t))return;e.uniform3fv(this.addr,t),s9(n,t)}}function f9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o9(n,t))return;e.uniform4fv(this.addr,t),s9(n,t)}}function p9(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o9(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),s9(n,t)}else{if(o9(n,r))return;i9.set(r),e.uniformMatrix2fv(this.addr,!1,i9),s9(n,r)}}function m9(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o9(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),s9(n,t)}else{if(o9(n,r))return;r9.set(r),e.uniformMatrix3fv(this.addr,!1,r9),s9(n,r)}}function h9(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o9(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),s9(n,t)}else{if(o9(n,r))return;n9.set(r),e.uniformMatrix4fv(this.addr,!1,n9),s9(n,r)}}function g9(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o9(n,t))return;e.uniform2iv(this.addr,t),s9(n,t)}}function v9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o9(n,t))return;e.uniform3iv(this.addr,t),s9(n,t)}}function y9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o9(n,t))return;e.uniform4iv(this.addr,t),s9(n,t)}}function b9(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function x9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o9(n,t))return;e.uniform2uiv(this.addr,t),s9(n,t)}}function S9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o9(n,t))return;e.uniform3uiv(this.addr,t),s9(n,t)}}function C9(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o9(n,t))return;e.uniform4uiv(this.addr,t),s9(n,t)}}function w9(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function T9(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?w9(S7):x7,n.setTexture2D(t||a,i)}function E9(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||T7,i)}function eS(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?w9(C7):E7,n.setTextureCube(t||a,i)}function tS(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||w7,i)}function nS(e,t){e.uniform1fv(this.addr,t)}function rS(e,t){let n=a9(t,this.size,2);e.uniform2fv(this.addr,n)}function iS(e,t){let n=a9(t,this.size,3);e.uniform3fv(this.addr,n)}function aS(e,t){let n=a9(t,this.size,4);e.uniform4fv(this.addr,n)}function oS(e,t){let n=a9(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sS(e,t){let n=a9(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cS(e,t){let n=a9(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lS(e,t){e.uniform1iv(this.addr,t)}function uS(e,t){e.uniform2iv(this.addr,t)}function dS(e,t){e.uniform3iv(this.addr,t)}function fS(e,t){e.uniform4iv(this.addr,t)}function pS(e,t){e.uniform1uiv(this.addr,t)}function mS(e,t){e.uniform2uiv(this.addr,t)}function hS(e,t){e.uniform3uiv(this.addr,t)}function gS(e,t){e.uniform4uiv(this.addr,t)}function _S(e,t,n){let r=this.cache,i=t.length,a=c9(n,i),o;o9(r,a)||(e.uniform1iv(this.addr,a),s9(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?w9(S7):x7;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vS(e,t,n){let r=this.cache,i=t.length,a=c9(n,i);o9(r,a)||(e.uniform1iv(this.addr,a),s9(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||T7,a[e])}function yS(e,t,n){let r=this.cache,i=t.length,a=c9(n,i),o;o9(r,a)||(e.uniform1iv(this.addr,a),s9(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?w9(C7):E7;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bS(e,t,n){let r=this.cache,i=t.length,a=c9(n,i);o9(r,a)||(e.uniform1iv(this.addr,a),s9(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||w7,a[e])}var xS=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return l9;case 35664:return u9;case 35665:return d9;case 35666:return f9;case 35674:return p9;case 35675:return m9;case 35676:return h9;case 5124:case 35670:return g9;case 35667:case 35671:return _9;case 35668:case 35672:return v9;case 35669:case 35673:return y9;case 5125:return b9;case 36294:return x9;case 36295:return S9;case 36296:return C9;case 35678:case 36198:case 36298:case 36306:case 35682:return T9;case 35679:case 36299:case 36307:return E9;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return tS}}(t.type)}},SS=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return nS;case 35664:return rS;case 35665:return iS;case 35666:return aS;case 35674:return oS;case 35675:return sS;case 35676:return cS;case 5124:case 35670:return lS;case 35667:case 35671:return uS;case 35668:case 35672:return dS;case 35669:case 35673:return fS;case 5125:return pS;case 36294:return mS;case 36295:return hS;case 36296:return gS;case 35678:case 36198:case 36298:case 36306:case 35682:return _S;case 35679:case 36299:case 36307:return vS;case 35680:case 36300:case 36308:case 36293:return yS;case 36289:case 36303:case 36311:case 36292:return bS}}(t.type)}},CS=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wS=/(\w+)(\])?(\[|\.)?/g;function TS(e,t){e.seq.push(t),e.map[t.id]=t}function ES(e,t,n){let r=e.name,i=r.length;for(wS.lastIndex=0;;){let a=wS.exec(r),o=wS.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){TS(n,l===void 0?new xS(s,e,t):new SS(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new CS(s),TS(n,e)),n=e}}}var eC=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ES(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tC(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nC=37297,rC=0,iC=new sv;function aC(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var oC={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sC=new Z;function cC(e){return e!==``}function lC(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uC(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dC=/^[ \t]*#include +<([\w\d./]+)>/gm;function fC(e){return e.replace(dC,pC)}function pC(e,t){let n=u5[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fC(n)}var mC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hC(e){return e.replace(mC,gC)}function gC(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _C(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vC={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yC={302:`ENVMAP_MODE_REFRACTION`},bC={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xC(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vC[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yC[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bC[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cC).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cC).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cC).join(`
`)).length>0&&(g+=`
`)):(h=[_C(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cC).join(`
`),g=[_C(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:u5.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=oC[t];return n===void 0?(Y(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,u5.colorspace_pars_fragment,function(e,t){let n=function(e){dv._getMatrix(iC,dv.workingColorSpace,e);let t=`mat3( ${iC.elements.map(e=>e.toFixed(4))} )`;switch(dv.getTransfer(e)){case c0:return[t,`LinearTransferOETF`];case l0:return[t,`sRGBTransferOETF`];default:return Y(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dv.getLuminanceCoefficients(sC),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sC.x.toFixed(4)}, ${sC.y.toFixed(4)}, ${sC.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cC).join(`
`)),o=fC(o),o=lC(o,n),o=uC(o,n),s=fC(s),s=lC(s,n),s=uC(s,n),o=hC(o),s=hC(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tC(i,i.VERTEX_SHADER,v),x=tC(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=aC(i,b,`vertex`),n=aC(i,x,`fragment`);X(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Y(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new eC(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nC)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rC++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var SC=0,CC=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wC(e),t.set(e,n)),n}},wC=class{constructor(e){this.id=SC++,this.code=e,this.usedTimes=0}};function TC(e,t,n,r,i,a){let o=new dy,s=new CC,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Y(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=x5[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,N=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,P=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,F=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=ve&&!!i.transmissionMap,nt=ve&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,z=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:dv.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ct.length-1:null,envMapSize:ae?ct[0].width:null,aoMap:N,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:P,emissiveMap:le,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:F,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:R,specularIntensityMap:et,transmission:ve,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:z,alphaHash:at,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:N&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:P&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:F&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&dv.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&dv.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=x5[t];n=e8.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xC(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function EC(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ew(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tw(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nw(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ew),r.length>1&&r.sort(t||tw),i.length>1&&i.sort(t||tw)}}}function rw(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new nw,e.set(t,[i])):n>=r.length?(i=new nw,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function iw(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new Q};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new Q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new Q,groundColor:new Q};break;case`RectAreaLight`:n={color:new Q,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}var aw=0;function ow(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sw(e){let t=new iw,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rv};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rv,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Z,a=new ey,o=new ey;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ow);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=aw++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function cw(e){let t=new sw(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function lw(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cw(e),t.set(n,[a])):r>=i.length?(a=new cw(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var uw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fw=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],pw=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],mw=new ey,hw=new Z,gw=new Z;function _w(e,t,n){let r=new E6,i=new rv,a=new rv,o=new Sv,s=new o8,c=new s8,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new r8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rv},radius:{value:4}},vertexShader:uw,fragmentShader:dw}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new c3;m.setAttribute(`position`,new v4(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new d6(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(Y(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){Y(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){Y(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new wv(i.x,i.y,{format:p_,type:e_,minFilter:_g,magFilter:_g,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new gb(i.x,i.y,Eg),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=l_,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=mg,d.map.depthTexture.magFilter=mg}else l.isPointLight?(d.map=new d5(i.x),d.map.depthTexture=new _b(i.x,Tg)):(d.map=new wv(i.x,i.y),d.map.depthTexture=new gb(i.x,i.y,Tg)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=l_,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=_g,d.map.depthTexture.magFilter=_g):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=mg,d.map.depthTexture.magFilter=mg);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hw.setFromMatrixPosition(l.matrixWorld),e.position.copy(hw),gw.copy(e.position),gw.add(fw[t]),e.up.copy(pw[t]),e.lookAt(gw),e.updateMatrixWorld(),n.makeTranslation(-hw.x,-hw.y,-hw.z),mw.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(mw,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new wv(i.x,i.y,{format:p_,type:e_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vw(e,t){let n=new function(){let t=!1,n=new Sv,r=null,i=new Sv(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=b0[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Sv().fromArray(ne),ae=new Sv().fromArray(re);function N(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=N(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=N(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=N(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=N(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),F(!1),de(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:X(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:X(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:X(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:X(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(P[n],P[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function F(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),F(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){X(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){X(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){X(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){X(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){X(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){X(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){X(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){X(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){X(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){X(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function yw(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rv,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):h0(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Y(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Y(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Y(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Y(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?c0:dv.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Y(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Y(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Y(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=N(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=dv.getPrimaries(dv.workingColorSpace),r=o.colorSpace===``?null:dv.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===u_,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[dg]:e.REPEAT,[fg]:e.CLAMP_TO_EDGE,[pg]:e.MIRRORED_REPEAT},re={[mg]:e.NEAREST,[hg]:e.NEAREST_MIPMAP_NEAREST,[gg]:e.NEAREST_MIPMAP_LINEAR,[_g]:e.LINEAR,[vg]:e.LINEAR_MIPMAP_NEAREST,[yg]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&y0(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=mg,s=s!==1003&&s!==1006&&a.mipmaps.length>0?hg:mg),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function N(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=N(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=dv.getPrimaries(dv.workingColorSpace),r=o.colorSpace===``?null:dv.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===u_,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=s5(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=s5(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function P(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),P(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),P(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let F=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dv.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Y(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):X(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&Y(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),P(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(F.length=0,F.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&F.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,F))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function bw(e,t){return{convert:function(n,r=``){let i,a=dv.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var xw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cw=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vb(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new r8({vertexShader:xw,fragmentShader:Sw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new d6(new Sb(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ww=class extends x0{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Cw,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new rv,C=null,w=null,T=new mx;T.viewport=new Sv;let E=new mx;E.viewport=new Sv;let D=[T,E],O=new Cx,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new a2,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new a2,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new a2,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Y(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Y(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?u_:l_,a=_.stencil?r_:Tg);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new wv(d.textureWidth,d.textureHeight,{format:c_,type:bg,depthTexture:new gb(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wv(f.framebufferWidth,f.framebufferHeight,{format:c_,type:bg,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=w0*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new c5;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new mx,o.layers.enable(n),o.viewport=new Sv,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new vb,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Tw=new ey,Ew=new sv;Ew.set(-1,0,0,0,1,0,0,0,1);function eT(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Tw.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ew),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Eb(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function tT(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Y(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Y(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var nT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rT=null,iT=class{constructor(e={}){let{canvas:t=function(){let e=h0(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bg}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([h_,m_,f_]),g=new Set([bg,Tg,Cg,r_,t_,n_]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=o0;let j=0,ee=0,M=null,te=-1,ne=null,re=new Sv,ie=new Sv,ae=null,N=new Q(0),oe=0,se=t.width,ce=t.height,P=1,le=null,ue=null,F=new Sv(0,0,se,ce),de=new Sv(0,0,se,ce),fe=!1,pe=new E6,me=new tb,he=!1,ge=!1,_e=new ey,ve=new Z,ye=new Sv,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return M===null?P:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,et,tt,nt,rt,it,z,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),X(`WebGLRenderer: `+e.message),e}function _t(){we=new p7(I),we.init(),mt=new bw(I,we),Te=new t7(I,we,e,mt),L=new vw(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new g7(I),R=new EC,et=new yw(I,we,L,R,Te,mt,Ee),tt=new f7(T),nt=new l5(I),ht=new E5(I,nt),rt=new m7(I,nt,Ee,ht),it=new v7(I,rt,nt,ht,Ee),dt=new _7(I,Te,et),ct=new n7(R),z=new TC(T,tt,we,Te,ht,ct),at=new eT(T,R),ot=new rw,st=new lw(we),ut=new T5(T,tt,L,it,p,s),lt=new _w(T,it,Te),gt=new tT(I,Ee,Te,L),ft=new e7(I,we,Ee),pt=new h7(I,we,Ee),Ee.programs=z.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=ot,T.shadowMap=lt,T.state=L,T.info=Ee}m!==1009&&(w=new b7(m,t.width,t.height,o,r,i));let vt=new ww(T,I);function yt(e){e.preventDefault(),_0(`WebGLRenderer: Context Lost.`),E=!0}function bt(){_0(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),Ee.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){X(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){z.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&z.releaseShaderCache(e)})(e),R.remove(e)}(t)}function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.xr=vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(e){e!==void 0&&e!==P&&(P=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){vt.isPresenting?Y(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*P),t.height=Math.floor(n*P),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*P,ce*P).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,P=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)X(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Y(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(F)},this.setViewport=function(e,t,n,r){e.isVector4?F.set(e.x,e.y,e.z,e.w):F.set(e,t,n,r),L.viewport(re.copy(F).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(ie.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),w!==null&&w.dispose(),ut.dispose(),ot.dispose(),st.dispose(),et.dispose(),R.dispose(),tt.dispose(),it.dispose(),rt.dispose(),ht.dispose(),gt.dispose(),z.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,Tt),vt.removeEventListener(`sessionend`,Et),en.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),et.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:dv.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==ne)){let t=e===ne&&r.id===te;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,et),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,et),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,et),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,et)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,et))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,et),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,et),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,et));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(rT===null&&(rT=new p6(nT,16,16,p_,e_),rT.name=`DFG_LUT`,rT.minFilter=_g,rT.magFilter=_g,rT.wrapS=fg,rT.wrapT=fg,rT.generateMipmaps=!1,rT.needsUpdate=!0),rT)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,P,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}eC.upload(I,ln(v),j,et)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(eC.upload(I,ln(v),j,et),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=nt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ct.init(this.clippingPlanes,ge))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new c5;function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=it.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=it.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function nn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(re.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function rn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new wv(1,1,{generateMipmaps:!0,type:e?e_:bg,minFilter:yg,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dv.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(N),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ct.setGlobalState(T.clippingPlanes,r),an(e,n,r),et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,on(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(N,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function an(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=z.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=z.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=z.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=z.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=eC.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,vt.setAnimationLoop(e),e===null?en.stop():en.start()},vt.addEventListener(`sessionstart`,Tt),vt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){X(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=st.get(e,C.length),x.init(t),x.state.textureUnits=et.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,m0,t.reversedDepth),ge=this.localClippingEnabled,he=ct.init(this.clippingPlanes,ge),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,T.sortObjects)}tn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),(xe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),he===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rn(n,r,e,i[t]);xe&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nn(b,e,n,n.viewport)}}else r.length>0&&rn(n,r,e,t),xe&&ut.render(e),nn(b,e,t)}M!==null&&ee===0&&(et.updateMultisampleRenderTarget(M),et.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],et.setTextureUnits(x.state.textureUnits),he===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,L.viewport(re),L.scissor(ie),L.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)et.setupRenderTarget(e);else if(o.__hasExternalTextures)et.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);et.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&et.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(F).multiplyScalar(P).round(),ie.copy(de).multiplyScalar(P).round(),ae=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(re),L.scissor(ie),L.setScissorTest(ae),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){X(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=dn(o);if(u.__formatReadable===!1){X(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){X(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=dn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;et.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(et.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(et.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(et.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&et.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?et.setTextureCube(e,0):e.isData3DTexture?et.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?et.setTexture2DArray(e,0):et.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return m0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dv._getDrawingBufferColorSpace(e),t.unpackColorSpace=dv._getUnpackColorSpace()}},aT={stand:{value:0},time:{value:0},wind:{value:new rv},hole:{value:new Z(0,.4,-1)},cold:{value:new Q(`#16263c`)},hot:{value:new Q(`#8a3414`)},zenith:{value:new Q(`#4fa0d8`)}},oT=`
  vec3 span = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  float rise = position.y + .5;
  if (look.x < 8.5) transformed.xz *= mix(1., look.w, rise);
  if (look.x > 6.5 && look.x < 7.5) {
    float gust = sin(time * 1.7 + instanceMatrix[3].x * .5 + instanceMatrix[3].z * .3) * .35 + .25;
    transformed.x += rise * rise * (gust + wind.x * 2.4) * span.y / max(span.x, .02) * .45;
  }`,sT=new a8({side:2});sT.onBeforeCompile=e=>{Object.assign(e.uniforms,aT),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 look; uniform float time; uniform vec2 wind;
      varying vec4 vLook; varying vec3 vSpot, vSpan, vFace;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>${oT}
      vLook = look; vSpan = span; vFace = normal; vSpot = (position + .5) * span;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform float time, stand; uniform vec3 hole, cold, hot, zenith;
      varying vec4 vLook; varying vec3 vSpot, vSpan, vFace;
      float dice(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float dice3(vec3 p) { p = fract(p * .1031 + 7.); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float lump(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
        return mix(mix(mix(dice3(i), dice3(i + vec3(1,0,0)), f.x), mix(dice3(i + vec3(0,1,0)), dice3(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(dice3(i + vec3(0,0,1)), dice3(i + vec3(1,0,1)), f.x), mix(dice3(i + vec3(0,1,1)), dice3(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
      float crack(vec3 p) {
        vec3 q = p * vec3(.7, .26, .7);
        float warp = lump(p * .5) * 1.6;
        return (1. - abs(lump(q + warp) * 2. - 1.)) * .5 + (1. - abs(lump(q * 3.1 + 9. + warp) * 2. - 1.)) * .34 + lump(p * vec3(.6, 2.6, .6) + warp * 1.5) * .34 + lump(p * vec3(3.2, 1.3, 3.2)) * .14;
      }
      vec3 bump(vec3 n, vec3 at, float dx, float dy) {
        vec3 sx = dFdx(at), sy = dFdy(at), r1 = cross(sy, n), r2 = cross(n, sx);
        float det = dot(sx, r1);
        return normalize(abs(det) * n - sign(det) * (dx * r1 + dy * r2));
      }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      if (vLook.x > 8.5 && vLook.x < 9.5) {
        float relief = crack(vSpot) * .16;
        normal = bump(normal, -vViewPosition, dFdx(relief), dFdy(relief));
      } else if (vLook.x > 10.5 && vLook.x < 11.5) {
        float relief = lump(vec3(vLook.w * 60., vLook.y * 30., 1.)) * .05 + sin(vLook.w * 260.) * .012 * smoothstep(.1, .2, vLook.w) * smoothstep(.42, .3, vLook.w);
        normal = bump(normal, -vViewPosition, dFdx(relief), dFdy(relief));
      } else if (vLook.x > 11.5) {
        float relief = lump(vec3(vLook.w * 26., vLook.y * 5. - time * .5, 1.)) * .3 + lump(vec3(vLook.w * 80. + vLook.y * 9., vLook.y * 9. - time * .9, 4.)) * .12;
        normal = bump(normal, -vViewPosition, dFdx(relief), dFdy(relief));
      } else if (vLook.x > 9.5 || ((vLook.x > 4.5 && vLook.x < 6.5) && vFace.y > .5)) {
        vec3 w = vSpot * vec3(1.1, 0., 2.6) + vec3(time * .35, time * .5, -time * .22);
        float relief = (lump(w) + lump(w * 2.3 + 5.) * .45) * .032;
        normal = bump(normal, -vViewPosition, dFdx(relief), dFdy(relief));
      }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      vec3 face = abs(vFace);
      vec2 wall = face.x > .5 ? vSpot.zy : face.z > .5 ? vSpot.xy : vSpot.xz;
      float seed = vLook.y;
      vec3 tone = diffuseColor.rgb;
      vec3 tone0 = tone;
      if (vLook.x < .5 || (vLook.x > 3.5 && vLook.x < 4.5)) {
        float grain = lump(vSpot * 2.4 + seed * 57.) * .7 + dice(floor(wall * 7.) + seed * 57.) * .3;
        float seam = step(.86, fract(wall.y * .8 + seed)) * step(face.y, .5);
        diffuseColor.rgb *= .72 + grain * .5 - seam * .3;
        if (vLook.x > 3.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .64, .76), smoothstep(.45, .9, face.y + grain * .4 + vSpot.y / vSpan.y * .35 - .2));
      } else if (vLook.x < 1.5) {
        vec2 grid = wall * vec2(3.1, 2.3);
        vec2 room = floor(grid), at = fract(grid);
        float soft = clamp(max(fwidth(grid.x), fwidth(grid.y)) * 1.1 - .35, 0., 1.);
        float side = floor(seed * 91.) + face.x * 17.;
        float life = floor(time * .05 + dice(room + side + 3.) * 9.);
        float awake = max(step(.5, dice(vec2(floor(seed * 911.), 5.))), step(.55, vLook.z));
        float floors = step(1. - vLook.z * 1.2, dice(vec2(room.y * 3., side)));
        float suite = step(.4, dice(vec2(floor(room.x / 3.), room.y * 7. + side)));
        float on = awake * floors * suite * step(.25, dice(room + side + life * 1.7));
        float pane = step(.24, at.x) * step(at.x, .8) * step(.3, at.y) * step(at.y, .8);
        vec3 lamp = mix(vec3(1., .42, .13), vec3(.4, .62, .75), step(.93, dice(room.yx + side)));
        float power = dice(room * 1.7 + side); lamp *= power > .8 ? 1.5 : power > .4 ? .9 : .5;
        float lit = mix(on * pane, on * .3, soft) * step(face.y, .5);
        totalEmissiveRadiance += lamp * lit;
        diffuseColor.rgb *= .75 + .35 * step(.12, at.x) - pane * .1 * (1. - soft);
        diffuseColor.rgb = mix(diffuseColor.rgb, zenith * .55, pane * (1. - soft) * .4 * step(face.y, .5));
      } else if (vLook.x < 2.5) {
        totalEmissiveRadiance += tone * vLook.z;
        diffuseColor.rgb = vec3(0.);
      } else if (vLook.x < 3.5) {
        float sheen = pow(abs(dot(normalize(vNormal), normalize(hole + normalize(vViewPosition)))), 6.);
        diffuseColor.rgb *= .5 + .4 * dice(floor(wall * 3.) + seed * 31.);
        totalEmissiveRadiance += tone * sheen * 1.6 + tone * vLook.z;
      } else if (vLook.x < 6.5) {
        diffuseColor.rgb *= vLook.x < 5.5 ? .8 : .7;
      } else if (vLook.x < 7.5) {
        diffuseColor.rgb *= .75 + .6 * vSpot.y / vSpan.y;
      } else if (vLook.x > 11.5) {
        float froth = lump(vSpot * vec3(2.4, 2.4, 3.) - vec3(0., time, 0.)) * .55 + lump(vSpot * 7. + time) * .45;
        float foam = (1. - smoothstep(.24, .46, froth + (1. - vLook.z) * .5 - .12)) * step(.02, vLook.z);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.92, .96, .95), foam);
        float thin = pow(max(dot(normalize(-vViewPosition), hole), 0.), 5.) * smoothstep(.35, .8, vLook.y);
        totalEmissiveRadiance += (vec3(.05, .26, .24) * thin + vec3(.0, .04, .05) * vLook.y) * (1. - vLook.z);
      } else if (vLook.x > 10.5) {
        float belly = smoothstep(.42, .3, vLook.w) * smoothstep(.08, .2, vLook.w);
        diffuseColor.rgb *= .75 + lump(vec3(vLook.w * 22., vLook.y * 16., 4.)) * .8 + belly * .5;
        vec2 pore = vec2(vLook.w * 46., vLook.y * 90.);
        float spot = step(.93, dice(floor(pore))) * step(length(fract(pore) - .5), .34);
        float run = smoothstep(.75, 1., sin(vLook.y * 22. - time * .9));
        totalEmissiveRadiance += vec3(.05, .16, .2) + vec3(.9, .95, .7) * spot * (.1 + run * .9) * vLook.z;
      } else if (vLook.x > 9.5) {
        diffuseColor.rgb *= .8 + .4 * lump(vSpot * vec3(.4, 1., .9));
      } else if (vLook.x > 8.5) {
        float worn = crack(vSpot);
        vec3 up = normalize((vec4(normal, 0.) * viewMatrix).xyz);
        diffuseColor.rgb *= .62 + worn * .6;
        float field = lump(vSpot * .55 + 3.);
        vec3 grown = mix(vec3(.045, .17, .06), vec3(.2, .3, .07), field);
        grown = mix(grown, mix(vec3(.8, .3, .36), vec3(.9, .6, .3), step(.5, field)), step(.75, up.y) * step(1. - vLook.y * .4, dice(floor(vSpot.xz * 5.))));
        float hang = smoothstep(-13., -1., vSpot.y) * smoothstep(.5, .72, lump(vSpot * vec3(.8, .16, .8) + 11.)) * .85;
        float cover = max(smoothstep(.62, .84, up.y + field * .16), hang * step(up.y, .7)) * smoothstep(17., 9., vSpot.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, grown * (.75 + worn * .4), cover * vLook.w * (vLook.w < .75 ? smoothstep(9.5, 12., length(vSpot.xz) + field * 1.5) : 1.));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .9, .95), vLook.z * smoothstep(.55, .85, up.y + worn * .12));
      } else {
        totalEmissiveRadiance += tone * vLook.z * (.25 + .75 * step(.5, vFace.z));
      }`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
      float far = length(vViewPosition);
      vec3 sight = -vViewPosition / far;
      float toward = pow(max(dot(sight, hole), 0.), 14.);
      if (vLook.x > 9.5 || (vLook.x > 4.5 && vLook.x < 6.5)) {
        vec2 inset = min(vSpot.xz, vSpan.xz - vSpot.xz);
        float rim = vLook.x > 9.5 ? 1. : smoothstep(0., 1.2, min(inset.x, inset.y) + lump(vSpot * 2.) - .4);
        float path = sight.x / sight.z - hole.x / hole.z;
        float column = .12 + .88 * exp(-path * path * 16.);
        vec3 bounce = reflect(sight, normal);
        float gleam = max(dot(bounce, hole), 0.);
        float graze = pow(1. - max(dot(normal, -sight), 0.), 4.);
        gl_FragColor.rgb += vec3(1., .8, .5) * (pow(gleam, 120.) * (.5 + 1.8 * smoothstep(.45, .8, lump(vSpot * vec3(.5, 1., 5.) + vec3(0., 0., time * .4)))) + pow(gleam, 14.) * .05) * rim * column + zenith * (.12 + graze * .8);
        if (vLook.x < 6.5) gl_FragColor.rgb += tone0 * vLook.z * smoothstep(.55, .9, lump(vSpot * vec3(3., 1., .7) + vec3(0., time * .6, 0.))) * step(.5, vFace.y) * rim;
      }
      float reach = pow(max(dot(sight, hole), 0.), 7.);
      if (vLook.x < 1.5 || vLook.x > 2.5) gl_FragColor.rgb *= mix(vec3(.94, .97, 1.), vec3(1.12, 1.02, .92), reach);
      float edge = pow(1. - abs(dot(normal, -sight)), 3.) * 1.;
      gl_FragColor.rgb += hot * edge * toward * (vLook.x < 1.5 || abs(vLook.x - 9.) < .5 ? .7 : 0.);
      float deep = far - stand;
      float mist = 1. - exp(-max(deep - 13., 0.) * .035 - pow(max(deep - 15.5, 0.), 2.) * .006);
      if (abs(vLook.x - 9.) < .5) mist = max(mist, smoothstep(-8., -38., vSpot.y) * .92);
      mist *= .8;
      gl_FragColor.rgb = mix(gl_FragColor.rgb, cold * mix(.28, .4, reach) + hot * toward * .25, mist);`)};var cT=new o8;cT.onBeforeCompile=e=>{Object.assign(e.uniforms,aT),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 look; uniform float time; uniform vec2 wind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>${oT}`)};var lT=new Map,uT=e=>{let t=lT.get(e);return t||lT.set(e,t=new Q(e)),t},dT={},fT=new uy,pT=new iv,mT=new Z,hT=new Z,gT=new ey,_T=new Z,vT=new Z(0,1,0),yT=class{size;mesh;#e;#t;#n;#r;#i=0;#a=0;constructor(e,t=!0,n=!0,r=new yb(1,1,1)){this.size=e;let i=new S6(r,sT,e),a=new m6(new Float32Array(e*3),3);if(this.#r=new m6(new Float32Array(e*4),4),t)for(let e of[i.instanceMatrix,a,this.#r])e.setUsage(f0);i.instanceColor=a,r.setAttribute(`look`,this.#r),i.customDepthMaterial=cT,i.castShadow=i.receiveShadow=n,i.boundingSphere=new T4(new Z,34),i.count=0,this.#e=i.instanceMatrix.array,this.#t=a.array,this.#n=this.#r.array,this.mesh=i}#o(e,t){if(this.#i>=this.size)return;let n=this.#i++;gT.toArray(this.#e,n*16);let r=uT(e);this.#t[n*3]=r.r,this.#t[n*3+1]=r.g,this.#t[n*3+2]=r.b,this.#n[n*4]=t.kind??0,this.#n[n*4+1]=this.#a++*.618%1,this.#n[n*4+2]=t.glow??0,this.#n[n*4+3]=t.taper??1}box(e,t,n,r,i,a,o,s=dT){return pT.setFromEuler(fT.set(s.pitch??0,s.yaw??0,s.roll??0,`YXZ`)),_T.set(0,i/2,0).applyQuaternion(pT),gT.compose(mT.set(e+_T.x,t+_T.y,n+_T.z),pT,hT.set(r,i,a)),this.#o(o,s),this}bone(e,t,n,r,i,a=dT){_T.subVectors(t,e);let o=_T.length();return o<.001||(pT.setFromUnitVectors(vT,_T.divideScalar(o)),gT.compose(mT.addVectors(e,t).multiplyScalar(.5),pT,hT.set(n,o,r)),this.#o(i,a)),this}start(){this.#i=0,this.#a=0}part(e){this.#a=e*1e3}destroy(){this.mesh.geometry.dispose(),this.mesh.dispose()}finish(){let{mesh:e}=this;e.count=this.#i;for(let t of[e.instanceMatrix,e.instanceColor,this.#r])t&&(t.clearUpdateRanges(),t.addUpdateRange(0,this.#i*t.itemSize),t.needsUpdate=!0);return e}},bT=new Z,xT=new Z;function ST(e,t,n,r,i,a){bT.subVectors(t,e);let o=bT.length()||.001;bT.divideScalar(o);let s=(n+r)*.995;o>s&&(o=s,t.copy(e).addScaledVector(bT,o));let c=K((n*n-r*r+o*o)/(2*o),-n,n);return xT.copy(i).addScaledVector(bT,-i.dot(bT)).normalize(),a.copy(e).addScaledVector(bT,c).addScaledVector(xT,Math.sqrt(Math.max(0,n*n-c*c)))}var CT=new Z,wT=class{mass=new yT(420,!0,!1);#e=[];constructor(e,t){let n=td(77);for(;this.#e.length<300;){let r=this.#e.length,i=r<9,a=n()*wu,o=i?4+n()*7:e-22+n()*32,s=new Z(Math.sin(a)*o,i?n()*11-5:(n()-.55)*15,Math.cos(a)*o),c=wu/t,l=Math.round(a/c)*c;if(Math.hypot(s.x-Math.sin(l)*e,s.z-Math.cos(l)*e)<6.4)continue;let u=.05+n()**4*.4;this.#e.push({home:s,at:s.clone(),speed:new Z,size:i?new Z(.7+n()*.8,3.5+n()*6,.3+n()*.4):new Z(u,u*(.5+n()*1.8),u*(.6+n()*.6)),look:{kind:0,taper:i?1:.4+n()*.6},spin:new Z(n()*wu,n()*wu,(n()-.5)*(i?.1:.7)),heavy:i?6:.7+u*3,seam:i&&r%5==0})}}update(e,t,n,r,i,a){let o=Math.min(e.dt,.033);this.mass.start();for(let s of this.#e){let{at:c,speed:l,home:u,heavy:d,spin:f,size:p}=s;CT.subVectors(u,c),l.addScaledVector(CT,o*.7),l.multiplyScalar(Math.exp(-o*.7)),CT.subVectors(c,t),CT.addScaledVector(n,-CT.dot(n));let m=CT.lengthSq();if(m<14){let e=Math.exp(-m*.4)*o/d;l.addScaledVector(r,e*3).addScaledVector(CT,e*6)}if(e.mouse.charge>0||a>0){CT.subVectors(i,c);let t=CT.length()+.6;t<14&&l.addScaledVector(CT,(e.mouse.charge*24*o-a*16)/(t*t*d))}c.addScaledVector(l,o);let h=e.t*f.z+l.length()*.1;s.look.pitch=p.y>3?Math.sin(f.x+h)*.3:f.x+h,s.look.yaw=f.y+h,this.mass.box(c.x,c.y-p.y/2,c.z,p.x,p.y,p.z,`#e8c4b8`,s.look),s.seam&&this.mass.box(c.x,c.y-p.y/2,c.z,.05,p.y*.8,p.z*1.1,`#fff0c0`,{...s.look,kind:2,glow:.9})}this.mass.finish()}},TT=`out vec2 uv0; void main() { uv0 = uv; gl_Position = vec4(position.xy * 2., 0., 1.); }`,ET=`
in vec2 uv0; out vec4 pixel;
uniform sampler2D depth;
uniform vec2 size;
uniform mat4 unproject;
uniform float focal;

vec3 at(vec2 uv) {
  vec4 p = unproject * vec4(vec3(uv, textureLod(depth, uv, 0.).r) * 2. - 1., 1.);
  return p.xyz / p.w;
}
/* The flatter of two neighbours: the other one may belong to something else. */
vec3 slope(vec3 p, vec2 o) {
  vec3 a = at(uv0 + o) - p, b = p - at(uv0 - o);
  return abs(a.z) < abs(b.z) ? a : b;
}
const int TAPS = 9;
float ring(vec3 p, vec3 n, float reach, float angle) {
  float wide = min(reach * focal * size.y * .5 / -p.z, size.y * .12);
  if (wide < 1.) return 0.;
  float sum = 0.;
  for (int i = 0; i < TAPS; i++) {
    float share = (float(i) + .5) / float(TAPS), a = angle + float(i) * 2.399963;
    vec2 uv = uv0 + vec2(cos(a), sin(a)) * max(sqrt(share) * wide, 1.) / size;
    if (uv != clamp(uv, 0., 1.)) continue;
    vec3 v = at(uv) - p;
    float far = dot(v, v);
    float fade = max(1. - far / (reach * reach), 0.);
    sum += fade * fade * max(dot(v, n) - .012 * -p.z * .1, 0.) / sqrt(far + 1e-4);
  }
  return sum / float(TAPS);
}
void main() {
  float z = textureLod(depth, uv0, 0.).r;
  pixel = vec4(0., 0., 0., 1.);
  if (z >= 1.) return;
  vec3 p = at(uv0);
  vec3 n = normalize(cross(slope(p, vec2(1. / size.x, 0.)), slope(p, vec2(0., 1. / size.y))));
  if (n.z < 0.) n = -n;
  ivec2 q = ivec2(gl_FragCoord.xy) & 3;
  float angle = float((q.x * 5 + q.y * 11) & 15) / 16. * 6.28318;
  float tight = ring(p, n, .45, angle), broad = ring(p, n, 1.7, angle + 1.3);
  pixel.r = 1. - (1. - clamp(tight * 6., 0., 1.)) * (1. - clamp(broad * 6.2, 0., 1.));
}`,eE=class{target=new wv(4,4,{minFilter:mg,magFilter:mg,depthBuffer:!1});#e;#t=new d2;#n=new _x(-1,1,1,-1,0,1);constructor(e){this.#e={depth:{value:e},size:{value:new rv},unproject:{value:new ey},focal:{value:1}};let t=new d6(new Sb(1,1),new r8({glslVersion:p0,vertexShader:TT,fragmentShader:ET,uniforms:this.#e,depthTest:!1,depthWrite:!1,blending:0}));t.frustumCulled=!1,this.#t.add(t)}resize(e,t){this.target.setSize(e,t),this.#e.size.value.set(e,t)}render(e,t){this.#e.unproject.value.copy(t.projectionMatrixInverse),this.#e.focal.value=t.projectionMatrix.elements[5],e.setRenderTarget(this.target),e.render(this.#t,this.#n)}destroy(){this.target.dispose()}},tE=`out vec2 uv0; void main() { uv0 = uv; gl_Position = vec4(position.xy * 2., 0., 1.); }`,nE=`
in vec2 uv0; out vec4 pixel;
uniform sampler2D stage, depth, creases;
uniform vec2 size, holeAt, hand;
uniform vec3 eye, centre, tint, high, mid, low;
uniform mat4 lens;
uniform float time, bulk, flow, turn, jet, dive, hold, open, tip, iris, rush, dusk;

float hash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float value(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float cloud(vec3 p) { return value(p) * .52 + value(p * 2.1 + 7.) * .27 + value(p * 4.3 + 19.) * .14 + value(p * 8.7 + 3.) * .07; }
float bayer(vec2 p) {
  ivec2 q = ivec2(p) & 3;
  int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);
  return (float(m[q.y * 4 + q.x]) + .5) / 16.;
}
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

// Billows of lit gas over a sky that runs from one colour at the horizon to another overhead.
vec3 heavens(vec3 d) {
  float up = d.y;
  vec3 sun = normalize(centre - eye);
  vec3 q = d; q.xz = rot(turn) * q.xz;
  vec3 s = sun; s.xz = rot(turn) * s.xz;
  float warp = cloud(q * 1.7 + time * .006);
  float near = cloud(q * 2.6 + warp * 2.2 + 9.);
  float lit = near - cloud((q + s * .16) * 2.6 + warp * 2.2 + 9.);
  float wide = cloud(q * 1.1 + 30.);
  vec3 c = mix(low, mid, smoothstep(-.4, -.06, up + (wide - .5) * .5));
  c = mix(c, high, smoothstep(-.04, .32, up + (warp - .5) * .6));
  float body = smoothstep(.42, .68, near);
  vec3 bloom = mix(mid, low, smoothstep(.4, .65, wide)) * 1.4 + mid * .1;
  c = mix(c, bloom * (1. + lit * 3.), body * .72);
  c += (mid + low) * max(lit, 0.) * body;
  float glow = max(dot(d, sun), 0.);
  c += (low * .3 + mid * .2) * pow(glow, 12.);
  for (int k = 0; k < 2; k++) {
    vec3 g = q * (k == 0 ? 90. : 190.) + 200.;
    vec3 cell = floor(g);
    float h = hash(cell + float(k) * 9.);
    float bright = smoothstep(k == 0 ? .985 : .97, 1., h) * step(length(fract(g) - .5), .3);
    c += bright * vec3(1., .95, .85) * (k == 0 ? .6 : .2) * smoothstep(-.1, .4, up);
  }
  return c;
}

vec4 disk(vec3 p, vec3 ray) {
  float r = length(p.xz);
  if (r < 2.5 || r > 10.5) return vec4(0.);
  float a = atan(p.z, p.x), speed = 2.6 / pow(r, 1.5);
  float grain = 0.;
  for (int k = 0; k < 2; k++) {
    float phase = fract(flow * .05 + float(k) * .5);
    float w = 1. - abs(phase * 2. - 1.);
    float b = a + (phase - .5) * 20. * speed + float(k) * 2.4;
    grain += w * cloud(vec3(cos(b) * r * .8, sin(b) * r * .8, r * 5.5 + float(k) * 11.) + 60.);
  }
  float body = smoothstep(2.5, 3.2, r) * smoothstep(10.5, 5., r);
  float d = body * smoothstep(.32, .72, grain + .14 / r);
  d *= .72 + .28 * smoothstep(-.4, .7, sin(r * 26. + grain * 1.5));
  vec3 way = normalize(vec3(-p.z, 0., p.x));
  float doppler = pow(max(1. + dot(way, -ray) * .62 * sqrt(3. / r), .05), 3.);
  vec3 heat = mix(vec3(1., .3, .24), vec3(1., .72, .36), smoothstep(8., 2.6, r));
  return vec4(heat * d * doppler * 15. / (r * r), d * .85);
}

vec3 abyss(vec3 from, vec3 ray) {
  vec3 ahead = normalize(centre - from), side = normalize(cross(ahead, vec3(0., 1., 0.)));
  mat3 frame = mat3(side, cross(side, ahead), -ahead);
  mat2 lean = rot(.3 + tip), dip = rot(-.17);
  vec3 p = vec3(0., 0., distance(centre, from));
  ray = ray * frame;
  p.xy = lean * p.xy; ray.xy = lean * ray.xy;
  p.yz = dip * p.yz; ray.yz = dip * ray.yz;
  p /= bulk;
  float b = dot(p, ray);
  float gap = b * b - dot(p, p) + 196.;
  vec3 light = vec3(0.); float clear = 1., low0 = 99.;
  if (gap > 0. && b < 0.) {
    p += ray * (-b - sqrt(gap));
    vec3 v = ray, h = cross(p, v); float h2 = dot(h, h);
    p += v * bayer(gl_FragCoord.xy) * .15;
    for (int i = 0; i < 64; i++) {
      float r = length(p);
      low0 = min(low0, r);
      if (r < 1.02) { low0 = 1.; break; }
      if (r > 15.) break;
      float dt = clamp(r * .15, .08, 1.1);
      vec3 q = p + v * dt;
      if (p.y * q.y < 0.) {
        vec4 s = disk(mix(p, q, p.y / (p.y - q.y)), normalize(v));
        light += s.rgb * clear; clear *= 1. - s.a;
      }
      if (jet > .01) {
        float beam = dot(p.xz, p.xz), tall = abs(p.y);
        float plume = exp(-beam / (.05 + tall * .06)) * smoothstep(1., 2.5, tall) * exp(-tall * .22);
        light += mix(vec3(1., .5, .62), vec3(.4, .9, 1.), smoothstep(1., 9., tall)) * plume * jet * dt * clear * (.5 + value(vec3(p.xz * 3., p.y * 1.4 - flow * 5. * sign(p.y)) + 90.));
      }
      v += -1.5 * h2 * p / pow(r, 5.) * dt;
      p = q;
    }
    ray = normalize(v);
  }
  ray.yz = ray.yz * dip; ray.xy = ray.xy * lean;
  // The heart of the ring is light, not a hole: it wells up the closer a ray comes to it.
  float heart = pow(clamp(1. - (low0 - 1.) / 6.5, 0., 1.), 1.6);
  vec3 gold = mix(low * 1.5, vec3(1., .62, .26) * .7, .65) * (.8 + iris * .5);
  return light + mix(low0 <= 1.02 ? gold : heavens(frame * ray), gold, heart) * clear;
}

/* The occlusion here, evened out over its 4 by 4 pattern without leaving the surface. */
float crease() {
  ivec2 here = ivec2(gl_FragCoord.xy), edge = ivec2(size) - 1;
  float z = 1. / (1.0025 - texelFetch(depth, here, 0).r), sum = 0., all = 0.;
  for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) {
    ivec2 there = clamp(here + ivec2(x, y), ivec2(0), edge);
    float w = max(1. - abs(1. / (1.0025 - texelFetch(depth, there, 0).r) / z - 1.) * 14., .001);
    sum += texelFetch(creases, there, 0).r * w; all += w;
  }
  /* Haze lies over whatever is far away, corners and all. */
  float far = 100. / (200. - 199.5 * texelFetch(depth, here, 0).r);
  return sum / all * (1. - .75 * smoothstep(26., 60., far));
}
/* Shade in a corner is the colour of its walls, only deeper: never grey, never on a lamp. */
vec3 deepen(vec3 c, float shut) {
  float most = max(c.r, max(c.g, c.b));
  shut = min(shut * 1.15, 1.) * (1. - smoothstep(1.2, 3., most));
  vec3 own = c / max(most, 1e-4);
  return c * (1. - shut * vec3(.94, 1., .86) * (1. - .3 * own));
}

void main() {
  vec4 distant = lens * vec4(uv0 * 2. - 1., 1., 1.);
  vec3 ray = normalize(distant.xyz / distant.w - eye);
  vec4 near = texture(stage, uv0);
  if (near.a > .5) near.rgb = deepen(near.rgb, crease());
  if (dive > 0.) {
    vec4 smear = vec4(0.);
    for (int i = 0; i < 10; i++)
      smear += texture(stage, .5 + (uv0 - .5) * (1. - (float(i) + bayer(gl_FragCoord.xy)) * .045 * dive * dive));
    near = mix(near, smear / 10., min(dive * 1.6, 1.));
  }
  if (abs(rush) > .02) {
    vec4 smear = vec4(0.);
    for (int i = 0; i < 9; i++)
      smear += texture(stage, clamp(uv0 + vec2((float(i) + bayer(gl_FragCoord.xy) - 4.5) * rush * .009, 0.), 0., 1.));
    near = mix(near, smear / 9., min(abs(rush) * 1.4, .85));
  }
  vec3 c = near.a > .98 ? near.rgb : near.rgb + abyss(eye, ray) * (1. - near.a);
  vec2 aspect = vec2(size.x / size.y, 1.);
  vec2 toHole = holeAt - uv0;
  float shaft = 0.;
  for (int i = 0; i < 22; i++) {
    vec2 s = uv0 + toHole * (float(i) + bayer(gl_FragCoord.xy + 1.)) / 22.;
    vec2 e = (s - holeAt) * aspect;
    shaft += (1. - texture(stage, clamp(s, 0., 1.)).a) * exp(-dot(e, e) * 26.);
  }
  float away = length(toHole * aspect) / min(aspect.x, 1.);
  c += vec3(1., .34, .12) * shaft / 22. * .085 * exp(-away * 2.2) * smoothstep(.02, .22, away);
  vec2 lamp = (uv0 - hand) * aspect;
  c += tint * exp(-dot(lamp, lamp) * 90.) * hold * .22;
  c += (tint * .3 + mid * .3) * dive * dive * exp(-dot(uv0 - .5, uv0 - .5) * 5.);
  // Pale words sit along the top edge everywhere, and grey ones low on the title.
  c *= 1. - .4 * smoothstep(.86, 1., uv0.y) * (1. - dusk);
  c = mix(c, c * vec3(.2, .16, .3) + vec3(.034, .012, .1), dusk * smoothstep(.42, .19, uv0.y));
  c = mix(mix(mid, low, 1. - uv0.y), c, open);
  c = c * (2.51 * c + .06) / (c * (2.43 * c + .59) + .14);
  c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
  float grey = dot(c, vec3(.3, .55, .15));
  float level = floor(grey * 40. + bayer(gl_FragCoord.xy)) / 40.;
  pixel = vec4(c * (grey > .001 ? level / grey : 0.), 1.);
}`,rE=class{#e=new gb(4,4);stage=new wv(4,4,{type:e_,minFilter:mg,magFilter:mg,depthTexture:this.#e});#t=new eE(this.#e);uniforms={stage:{value:this.stage.texture},depth:{value:this.#e},creases:{value:this.#t.target.texture},size:{value:new rv},holeAt:{value:new rv(.5,.6)},hand:{value:new rv(.5,.5)},eye:{value:new Z},centre:{value:new Z},tint:{value:new Q(`#ff8a4a`)},high:{value:new Q(`#3f68c8`)},mid:{value:new Q(`#e08aa8`)},low:{value:new Q(`#ffc078`)},lens:{value:new ey},time:aT.time,bulk:{value:1},flow:{value:0},turn:{value:0},jet:{value:0},dive:{value:0},hold:{value:0},open:{value:0},tip:{value:0},iris:{value:0},rush:{value:0},dusk:{value:1}};#n=new d2;#r=new _x(-1,1,1,-1,0,1);constructor(){let e=new d6(new Sb(1,1),new r8({glslVersion:p0,vertexShader:tE,fragmentShader:nE,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,blending:0}));e.frustumCulled=!1,this.#n.add(e)}resize(e,t){this.stage.setSize(e,t),this.#t.resize(e,t),this.uniforms.size.value.set(e,t)}render(e,t){this.#t.render(e,t),e.setRenderTarget(null),e.render(this.#n,this.#r)}destroy(){this.stage.dispose(),this.#t.destroy()}},iE=256,aE=`
in vec2 uv0; layout(location = 0) out vec4 place; layout(location = 1) out vec4 drift;
uniform sampler2D places, drifts;
uniform float first, time, dt, spin, hold, burst, force;
uniform vec3 eye, look, push, well, sink;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 wave(vec3 p) { return sin(p.yzx * 1.3 + vec3(0., 2., 4.)) + .5 * sin(p.zxy * 2.7 + vec3(1., 5., 3.)); }
vec3 curl(vec3 p) {
  const float e = .15;
  vec3 dx = wave(p + vec3(e,0,0)) - wave(p - vec3(e,0,0));
  vec3 dy = wave(p + vec3(0,e,0)) - wave(p - vec3(0,e,0));
  vec3 dz = wave(p + vec3(0,0,e)) - wave(p - vec3(0,0,e));
  return vec3(dy.z - dz.y, dz.x - dx.z, dx.y - dy.x) / (2. * e);
}
vec2 lane(float a, float id) {
  float n = floor(id * 6.), stray = fract(id * 6.), wild = step(.965, stray);
  float wide = mix(.3, 5., wild), q = fract(stray * 47.3) - .5, w = fract(stray * 931.7) - .5;
  float r = 6.5 + n * 2.1 + sin(a * 2. + n * 1.7 + time * .05) * 1.3;
  return vec2(r + q * wide * 1.8, (n - 2.4) * .95 + sin(a * 3. + n * 2.3 - time * .07) * 1.1 + w * wide);
}
void main() {
  vec4 p = texture(places, uv0), v = texture(drifts, uv0);
  float id = hash(uv0 * 971.);
  p.w -= dt * (.05 + id * .06);
  if (p.w < 0. || dot(p.xyz, p.xyz) > 900.) {
    float a = hash(uv0 * 313. + time) * 6.2832;
    vec2 to = lane(a, id);
    p = vec4(cos(a) * to.x, to.y, sin(a) * to.x, first > .5 ? hash(uv0 * 19.) : 1.);
    v = vec4(0.);
  }
  vec3 axis = normalize(vec3(.22, 1., .12));
  float r = length(p.xz) + .5;
  vec3 want = cross(axis, p.xyz) / r * (1.1 + force * 3.4) * mix(1.6, .7, smoothstep(4., 16., r));
  vec2 path = lane(atan(p.z, p.x), id);
  want += vec3(p.x / r * (path.x - r), path.y - p.y, p.z / r * (path.x - r)) * .55;
  want += curl(p.xyz * .22 + vec3(0., time * .05, 0.)) * (.34 + force * .9);
  want += normalize(sink - p.xyz) * .25;
  want += cross(vec3(0., 1., 0.), p.xyz + vec3(0., 0., 12.)) * spin * .7;
  v.xyz += (want - v.xyz) * min(1., dt * .9);
  vec3 to = p.xyz - eye;
  vec3 off = to - look * dot(to, look);
  float d2 = dot(off, off), near = exp(-d2 * .32);
  v.xyz += push * near * dt * 9.;
  v.xyz += cross(look, off) * near * dt * (3. + length(push) * 2.);
  v.xyz += off * exp(-d2 * .9) * dt * 9. * (1. - hold);
  vec3 pull = well - p.xyz; float pd = length(pull) + .3;
  v.xyz += (pull * 46. + cross(look, pull) * 16.) / (pd * (1. + pd)) * hold * dt;
  v.xyz -= pull / pd * burst * 42. * exp(-pd * .3);
  float s = length(v.xyz); if (s > 26.) v.xyz *= 26. / s;
  p.xyz += v.xyz * dt;
  place = p; drift = v;
}`,oE=`
uniform sampler2D places, drifts; uniform vec3 centre, holeAt, accent, isle; uniform float stretch, settled, calm;
in vec2 cell; in float end; out vec4 tone;
void main() {
  vec4 p = texture(places, cell), v = texture(drifts, cell);
  float speed = length(v.xyz);
  vec4 seen = viewMatrix * vec4(p.xyz + centre - v.xyz * end * stretch * (.6 + 1.6 * exp(-distance(p.xyz + centre, holeAt) * .035)), 1.);
  gl_Position = projectionMatrix * seen;
  float life = smoothstep(0., .12, p.w) * smoothstep(1., .9, p.w);
  float close = smoothstep(1.5, 6., -seen.z) * exp(-max(-seen.z - 14., 0.) * .045);
  float toHole = smoothstep(.75, 1., dot(normalize(seen.xyz), normalize((viewMatrix * vec4(holeAt, 1.)).xyz)));
  vec3 body = (viewMatrix * vec4(isle, 1.)).xyz;
  vec2 across = (seen.xy / -seen.z - body.xy / -body.z) * vec2(1., .72);
  float hidden = (1. - smoothstep(.34, .62, length(across))) * smoothstep(body.z - 7., body.z - 3., seen.z);
  life *= 1. - hidden * settled;
  life *= mix(1., mix(.32, 1., smoothstep(-.3, .3, gl_Position.x / gl_Position.w)), settled);
  vec3 c = mix(vec3(.6, .5, .55), vec3(1., .66, .3), clamp(speed * .11 + toHole * .7, 0., 1.));
  c = mix(c, accent, smoothstep(4., 12., speed) * .6);
  float bright = .05 + .2 * step(.93, fract(cell.x * 917.3 + cell.y * 37.1)) + min(speed * .02, .25) * calm + toHole * .16;
  tone = vec4(c * life * close * bright * (1. - end * .7), 0.);
}`,sE=class{lines;flow={places:{value:null},drifts:{value:null},time:aT.time,first:{value:1},dt:{value:.016},spin:{value:0},hold:{value:0},burst:{value:0},force:{value:0},eye:{value:new Z},look:{value:new Z(0,0,-1)},push:{value:new Z},well:{value:new Z},sink:{value:new Z}};show={places:this.flow.places,drifts:this.flow.drifts,centre:{value:new Z},holeAt:{value:new Z},stretch:{value:.05},accent:{value:new Q},isle:{value:new Z},settled:{value:0},calm:{value:1}};#e;#t=new d2;#n=new _x(-1,1,1,-1,0,1);#r;#i=!0;constructor(e){let t=e.extensions.has(`EXT_color_buffer_float`)?Eg:e_,n=()=>new wv(iE,iE,{count:2,type:t,minFilter:mg,magFilter:mg,depthBuffer:!1});this.#e=[n(),n()];let r=td(41),i=new Float32Array(iE*iE*4).map((e,t)=>t%4==3?-r():0),a=e=>{let t=new p6(e,iE,iE,c_,Eg);return t.needsUpdate=!0,t};this.#r=[a(i),a(new Float32Array(iE*iE*4))];let o=new d6(new Sb(1,1),new r8({glslVersion:p0,vertexShader:tE,fragmentShader:aE,uniforms:this.flow,blending:0,depthTest:!1,depthWrite:!1}));o.frustumCulled=!1,this.#t.add(o);let s=iE*iE*2,c=new Float32Array(s*2),l=new Float32Array(s);for(let e=0;e<s;e++){let t=e>>1;c[e*2]=(t%iE+.5)/iE,c[e*2+1]=(Math.floor(t/iE)+.5)/iE,l[e]=e&1}let u=new c3;u.setAttribute(`position`,new v4(new Float32Array(s*3),3)),u.setAttribute(`cell`,new v4(c,2)),u.setAttribute(`end`,new v4(l,1)),this.lines=new mb(u,new r8({glslVersion:p0,vertexShader:oE,fragmentShader:`in vec4 tone; out vec4 pixel; void main() { pixel = tone; }`,uniforms:this.show,blending:2,premultipliedAlpha:!0,transparent:!0,depthWrite:!1})),this.lines.frustumCulled=!1}step(e){let[t,n]=this.#e,r=this.#i?this.#r:t.textures;this.#i=!1,this.flow.places.value=r[0],this.flow.drifts.value=r[1],e.setRenderTarget(n),e.render(this.#t,this.#n),this.#e=[n,t],this.flow.first.value=0,this.flow.places.value=n.textures[0],this.flow.drifts.value=n.textures[1]}destroy(){for(let e of[...this.#e,...this.#r])e.dispose()}},cE=()=>new Z,[lE,uE,dE,fE,pE,mE,hE,gE,_E,vE,yE,bE,xE]=Array.from({length:13},cE);function SE(e,t,n){let r=t.tall,i=Math.sin(t.yaw),a=Math.cos(t.yaw),o=(e,n,o,s)=>e.set(t.x+(n*a+s*i)*r,t.y+o*r,t.z+(-n*i+s*a)*r),s=(e,t,n,r)=>e.set(t*a+r*i,n,-t*i+r*a),c=t.drop??0,l=t.lean??0,u=t.tilt??0,d=t.twist??0;o(lE,u*-.12,.5-c,-l*.05),o(uE,u*.2,.79-c-Math.abs(l)*.06,l*.26),o(dE,u*.24,.85-c-Math.abs(l)*.08,l*.32),o(fE,u*.3,.985-c-Math.abs(l)*.12,l*.4+(t.nod??0)*.08),e.bone(lE,uE,r*.17,r*.11,n.coat,{taper:1.25}),e.bone(dE,fE,r*.085,r*.1,n.skin),n.hair&&e.box(fE.x,fE.y-r*.045,fE.z,r*.1,r*.06,r*.11,n.hair,{yaw:t.yaw,taper:.7}),n.hat&&(bE.copy(fE),bE.y-=r*.015,e.box(bE.x,bE.y,bE.z,r*.22,r*.014,r*.22,n.hat,{yaw:t.yaw}),e.box(bE.x,bE.y,bE.z,r*.12,r*.07,r*.13,n.hat,{yaw:t.yaw,taper:.8}));for(let i of[0,1]){let a=i?1:-1,f=t.feet[i];o(vE,a*.05+u*-.12,.5-c,-l*.05),o(gE,f[0],f[1]+.02,f[2]),ST(vE,gE,r*.255,r*.255,s(yE,a*.15,.1,1),_E),e.bone(vE,_E,r*.085,r*.085,n.legs,{taper:.75}),e.bone(_E,gE,r*.065,r*.065,n.legs,{taper:.75}),o(bE,f[0],f[1]+.015,f[2]-.03),o(xE,f[0],f[1]+.015-f[1]*.3,f[2]+.1),e.bone(bE,xE,r*.05,r*.035,n.legs);let p=t.hands[i];o(pE,a*.115+u*.2,.79-c-Math.abs(l)*.06,l*.26+a*d*.1),o(mE,p[0],p[1],p[2]),ST(pE,mE,r*.18,r*.18,t.wide?s(yE,a,-.3,-.2):s(yE,a*.4,-.6,-1),hE),e.bone(pE,hE,r*.06,r*.06,n.coat),e.bone(hE,mE,r*.048,r*.048,n.coat,{taper:.8}),e.box(mE.x,mE.y-r*.02,mE.z,r*.04,r*.045,r*.04,n.skin)}let f=n.tails??0;if(f>0){let[t,i,a]=n.trail??[0,0,0];for(let s=0;s<5;s++){let l=s/5*wu+.6,u=Math.sin(l)*.075,d=Math.cos(l)*.055;o(bE,u,.53-c,d),o(xE,u*1.5+t*.5,.53-c-f*.5+i*.4,d*1.5+a*.5),e.bone(bE,xE,r*.1,r*.05,n.coat),o(bE,u*1.8+t*1.2,.53-c-f+i,d*1.8+a*1.2),e.bone(xE,bE,r*.11,r*.035,n.coat)}}}var CE=class{length;tall;reach;at=0;turn=0;steps=0;gait=0;#e=1;#t=0;constructor(e,t,n=.14){this.length=e,this.tall=t,this.reach=n}step(e,t){let n=this.#e>0?this.length-this.at:this.at;n<.02&&(this.#t+=e),this.#t>1.1&&(this.#e*=-1,this.#t=0);let r=this.#t>0?0:K(n/.7,.06,1);this.gait+=(r-this.gait)*Math.min(1,e*5);let i=this.#t>.25?-this.#e:this.#e;this.turn+=((i>0?0:Math.PI)-this.turn)*Math.min(1,e*5);let a=this.#t>0?0:Math.min(n,e*t*this.gait);this.at+=a*this.#e,this.steps+=a*.58/(2*this.reach*this.tall)}get feet(){return function(e,t){let n=(e,n)=>{let r=ed(e,1);if(r<.58)return[n*.05,0,q(t,-t,r/.58)];let i=(r-.58)/.42;return[n*.05,Math.sin(i*Math.PI)*t*.42,q(-t,t,J(i))]};return[n(e,-1),n(e+.5,1)]}(this.steps,this.reach*J(K(this.gait*3)))}},wE=Array.from({length:5},cE),TE=cE(),EE=cE(),eD=cE(),tD=.3,nD=e=>2*e/tD;function rD(e,t,n,r,i,a,o,s,c=0,l=.3){let u=Math.sin(i),d=Math.cos(i),f=(e,i,o,s)=>e.set(t+(i*d+s*u)*a,n+o*a,r+(-i*u+s*d)*a),p=Math.sin(o*wu),m=.09+Math.cos(o*wu*2+.6)*.07,h=.46+p*.12,g=.13-p*.12;f(wE[0],0,.72+m-p*.04,-h),f(wE[1],0,.76+m+g,-h*.2),f(wE[2],0,.73+m+p*.05,h*.72),f(wE[3],c*.1,.93+m+p*.03,h+.24),f(wE[4],c*.24,.89+m,h+.56),e.bone(wE[0],wE[1],a*.17,a*.2,s,{taper:.8}),e.bone(wE[1],wE[2],a*.19,a*.24,s,{taper:1.35}),e.bone(wE[2],wE[3],a*.13,a*.15,s,{taper:.75}),e.bone(wE[3],wE[4],a*.11,a*.12,s,{taper:.45}),f(bE,c*.1+.05,1+m,h+.22),f(xE,.09,1.03+m,h+.04),e.bone(bE,xE,a*.05,a*.03,s,{taper:.3});let _=bE.copy(wE[0]);for(let t=1;t<5;t++){let n=Math.sin(o*wu-t*.7)*.05*t;f(t%2?xE:bE,n*.6,.72+m+t*.02+n,-h-t*.15);let r=t%2?xE:bE;e.bone(_,r,a*.05,a*.05,s,{taper:.8}),_=r}for(let[t,n,r]of[[0,-1,!1],[.09,1,!1],[.46,-1,!0],[.56,1,!0]]){let i=ed(o+t,1),c=r?h*.74:-h*.92,p=i<tD?q(l,-l,i/tD):q(-l,l,J((i-tD)/.7)),g=i<tD?0:Math.sin((i-tD)/.7*Math.PI)*(r?.36:.3);f(vE,n*.08,.68+m,c),f(TE,n*.07,g,c+p),f(yE,0,0,0),yE.set(u*(r?-1:1),.1,d*(r?-1:1)),ST(vE,TE,a*.4,a*.46,yE,eD),EE.copy(TE).lerp(eD,.3),e.bone(vE,eD,a*.13,a*.1,s,{taper:.55}),e.bone(eD,EE,a*.06,a*.06,s,{taper:.7}),e.bone(EE,TE,a*.045,a*.045,s)}}function iD(e,t,n,r){let i=new xb(n,t,14,1,!0);i.translate(0,-t/2,0);let a=new r8({uniforms:{tone:{value:new Q(e)},strength:{value:r}},vertexShader:`varying float along; varying vec3 n, eye;
      void main() { along = uv.y; n = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position, 1.); eye = -p.xyz; gl_Position = projectionMatrix * p; }`,fragmentShader:`uniform vec3 tone; uniform float strength; varying float along; varying vec3 n, eye;
      void main() { float soft = pow(abs(dot(normalize(n), normalize(eye))), 2.6); gl_FragColor = vec4(tone * strength * .6 * soft * pow(along, 3.4), 0.); }`,transparent:!0,premultipliedAlpha:!0,blending:2,depthWrite:!1,side:2});return{mesh:new d6(i,a),strength:a.uniforms.strength}}function aD(e,t,n,r,i,a){e.box(t,0,n,.16,r,.16,`#3c5a78`),e.box(t+i/2,r,n,Math.abs(i)+.16,.12,.14,`#3c5a78`),e.box(t+i,r-.12,n,.6,.14,.32,a,{kind:2,glow:2.2}),e.box(t+i,0,n,3.2,.06,2.2,a,{kind:6,glow:.06})}var oD=class{color;gravity;size;limit;#e=[];constructor(e,t,n=.12,r=70){this.color=e,this.gravity=t,this.size=n,this.limit=r}throw(e,t,n,r,i,a,o=1.4){this.#e.length>=this.limit&&this.#e.shift(),this.#e.push({at:new Z(e,t,n),speed:new Z(r,i,a),life:o})}draw(e,t,n){this.#e=this.#e.filter(e=>(e.life-=t)>0);for(let{at:r,speed:i,life:a}of this.#e)i.y+=this.gravity*t,i.x+=n*26*t,i.multiplyScalar(Math.exp(-t*.8)),r.addScaledVector(i,t),bE.copy(r).addScaledVector(i,-.05),bE.y+=.03,e.bone(bE,r,this.size,this.size,this.color,{kind:2,glow:K(a)*1.6})}},sD=(e,t,n)=>{let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x7fffffff);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296};function cD(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=J(e-r),s=J(t-i),c=J(n-a);return q(q(q(sD(r,i,a),sD(r+1,i,a),o),q(sD(r,i+1,a),sD(r+1,i+1,a),o),s),q(q(sD(r,i,a+1),sD(r+1,i,a+1),o),q(sD(r,i+1,a+1),sD(r+1,i+1,a+1),o),s),c)}function lD(e,t,n,r=4){let i=0,a=.55,o=1;for(let s=0;s<r;s++){let r=(1-Math.abs(cD(e,t,n)*2-1))**2;i+=r*a*o,o=K(r*1.6),a*=.5,e=e*2.1+17,t=t*2.1+5,n=n*2.1+11}return i}var uD=({seed:e,radius:t,ragged:n=.3},r)=>{let i=Math.cos(r)*1.25,a=Math.sin(r)*1.25;return t*(1-n+n*1.5*cD(i+e,a+e*.7,3.3))};function dD(e,t,n,r,i=1,a=[.7,.3]){let o=e.getAttribute(`position`).count,s=new Float32Array(o*4);for(let e=0;e<o;e++)s.set([n,a[1],r,a[0]],e*4);e.setAttribute(`look`,new v4(s,4));let c=new S6(e,sT,i);return c.setMatrixAt(0,new ey),c.setColorAt(0,new Q(t)),c.customDepthMaterial=cT,c.boundingSphere=new T4(new Z(0,-16,0),44),c.castShadow=c.receiveShadow=!0,c}function fD(e){let{seed:t,height:n=()=>0,rough:r=.5,lean:i=[0,0]}=e,a=new Float32Array(55263);for(let o=0;o<=168;o++){let s=o%168/168*wu,c=Math.cos(s),l=Math.sin(s),u=uD(e,s),d=n(c*u,l*u);for(let e=0;e<=108;e++){let s,f,p=0;if(e<=46){let i=(e/46)**.75;s=u*i;let a=c*s,o=l*s;f=n(a,o)+(lD(a*.2+t,1.5,o*.2)-.4)*r-J(K((i-.86)/.14))*.7}else{let n=(e-46)/62,r=n**1.35*46,i=c*u,a=l*u,o=lD(i*.1+t,r*.035,a*.1,5),m=rd(r*.85+o*3+t)*.9+rd(r*.26+t)*1.6;s=u*q(1,.34,n**.8)+((o-.42)*7.5+m-1.1)*J(K(n*7))*q(1,.5,n),s=Math.max(s,.4),f=q(d-.7,0,K(r*.12))-r,p=r/46}let m=(e*169+o)*3;a[m]=c*s+p*i[0],a[m+1]=f,a[m+2]=l*s+p*i[1]}}let o=new Uint32Array(108864);for(let e=0,t=0;e<108;e++)for(let n=0;n<168;n++){let r=e*169+n,i=r+168+1;o.set([r,r+1,i,r+1,i+1,i],t),t+=6}let s=new c3;return s.setAttribute(`position`,new v4(a,3)),s.setIndex(new v4(o,1)),s.computeVertexNormals(),dD(s,e.color??`#d0b098`,9,e.snow??0,1,e.meadow)}function pD(e,t,n,r){let i=0;for(let[n,a,o,s]of r){let r=Math.hypot(e-n,t-a)/s;r<1&&(i=Math.max(i,o*(1-r)**1.25))}return i<=0?0:i*(.55+lD(e*.17+n,2.2,t*.17,5)*.85)}function mD(e,t,n=.97,r=`#1fa4b0`){let i=new Float32Array(507),a=new Float32Array(507);i[1]=t;let o=[];for(let r=0;r<168;r++){let a=r/168*wu,s=uD(e,a)*n;i.set([Math.cos(a)*s,t,Math.sin(a)*s],(r+1)*3),o.push(0,(r+1)%168+1,r+1)}for(let e=0;e<=168;e++)a[e*3+1]=1;let s=new c3;s.setAttribute(`position`,new v4(i,3)),s.setAttribute(`normal`,new v4(a,3)),s.setIndex(o);let c=dD(s,r,10,1);return c.castShadow=!1,c}var hD=class{rows;cols;closed;mesh;#e;#t;#n;constructor(e,t,n,r,i){this.rows=e,this.cols=t,this.closed=n;let a=e*t,o=new c3;this.#e=new v4(new Float32Array(a*3),3).setUsage(f0),this.#n=new v4(new Float32Array(a*3),3).setUsage(f0),this.#t=new v4(new Float32Array(a*4),4).setUsage(f0);for(let n=0;n<a;n++)this.#t.setXYZW(n,r,Math.floor(n/t)/e,0,n%t/t);let s=[];for(let r=0;r<e-1;r++)for(let e=0;e<(n?t:t-1);e++){let n=r*t+e,i=r*t+(e+1)%t;s.push(n,i,n+t,i,i+t,n+t)}o.setAttribute(`position`,this.#e),o.setAttribute(`normal`,this.#n),o.setAttribute(`look`,this.#t),o.setIndex(s),this.mesh=new S6(o,sT,1),this.mesh.setMatrixAt(0,new ey),this.mesh.setColorAt(0,new Q(i)),this.mesh.customDepthMaterial=cT,this.mesh.boundingSphere=new T4(new Z,34),this.mesh.castShadow=this.mesh.receiveShadow=!0}set(e,t,n,r,i,a=0){let o=e*this.cols+t;this.#e.setXYZ(o,n,r,i),this.#t.setZ(o,a)}finish(){let e=this.#e.array,t=this.#n.array,{rows:n,cols:r,closed:i}=this;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let s=i?(o+r-1)%r:Math.max(0,o-1),c=i?(o+1)%r:Math.min(r-1,o+1),l=(a*r+s)*3,u=(a*r+c)*3,d=(Math.max(0,a-1)*r+o)*3,f=(Math.min(n-1,a+1)*r+o)*3,p=e[u]-e[l],m=e[u+1]-e[l+1],h=e[u+2]-e[l+2],g=e[f]-e[d],_=e[f+1]-e[d+1],v=e[f+2]-e[d+2],y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=Math.hypot(y,b,x)||1,C=(a*r+o)*3;t[C]=y/S,t[C+1]=b/S,t[C+2]=x/S}this.#e.needsUpdate=this.#n.needsUpdate=this.#t.needsUpdate=!0}},gD=new Z,_D=new Z;function vD(e,t,...n){let r=new r2;return r.add(e.finish(),t.mesh,...n),r}function yD(e,t,n,r,i,a,o){e.box(n,r-.3,i,a*.07,a*.7,a*.07,`#8a5c40`,{taper:.7});for(let s=0;s<26;s++){let c=s*2.4+t(),l=s/26,u=a*(.18+t()*.12)*Math.sin((.18+l*.8)*Math.PI),d=a*(.1+t()*.09);e.box(n+Math.cos(c)*u,r+a*(.32+l*.5),i+Math.sin(c)*u,d,d*.7,d,o[s%o.length],{taper:.55,yaw:c,roll:(t()-.5)*.7})}}var bD=[`#2c7048`,`#4a8a48`,`#7a9c4c`,`#357a5c`],xD=[`#e09aa4`,`#f0c4bc`,`#cc7484`,`#6a9458`],SD=class{now=0;#e=-1;tick(e,t){let n=this.#e<0?0:K(e.t-this.#e,0,.1);return this.#e=e.t,this.now+=n*(1+e.level*t),n}},CD=(e,t=.04)=>J(K(e/t))*J(K((1-e)/t)),wD={coat:`#e0684a`,legs:`#33457a`,skin:`#a86a48`,hair:`#4a2c20`},TD={directionless:function(){let e=new yT(4200,!1),t=new yT(260),n=td(5),r=[],i=fD({seed:3,radius:17,ragged:.45,rough:.2,lean:[-5,-4],height:(e,t)=>pD(e,t,3,[[-14,-8,19,11],[13,-12,13,9],[-15,5,7,6]]),color:`#c8b0a0`,meadow:[.55,.1]});for(let t=-4;t<=4;t++)for(let i=-4;i<=2;i++){let a=t*3+(n()-.5)*.9,o=i*3+(n()-.5)*.9;if(Math.hypot(a,o)>12.6||Math.abs(a+1)<1.2&&o>-8)continue;let s=Math.exp(-((a-3.5)**2+(o+4)**2)/34),c=i<-2?5:i<0?1.5:0,l=2.6+n()**2*7+s*15+c,u=1.3+n()*1.3,d=cd(`#dba58d`,`#edc1a7`,n()),f={kind:1,glow:.12+n()*.3};if(e.box(a,0,o,u+.4,l*.55,u+.3,d,f),e.box(a,l*.55,o,u,l*.33,u,d,f),e.box(a,l*.55,o,u+.24,.16,u+.24,`#bacae0`),e.box(a,l*.88,o,u*.6,l*.12,u*.6,d,f),n()<.3){let t=1.2+n()*3.4;e.box(a,l,o,.14,t,.14,`#c0cee4`,{taper:.3}),e.box(a,l+t,o,.17,.17,.17,`#ff3a28`,{kind:2,glow:.7})}else e.box(a+.3,l,o,.6,.5,.5,`#99adcd`),e.box(a-.4,l,o+.2,.36,.8,.36,`#acbed8`,{taper:.9});for(let t=0;t<3;t++)e.box(a+(n()-.5)*u,n()*l*.5,o+u/2+.2,.26,.3,.2,`#c1cfe4`);r.push([a,l,o])}for(let[t,n,r,i,a]of[[2.3,3.4,7.3,4.6,`#ff3a30`]]){e.box(t,n,r,.5,i,.12,`#c37c68`);for(let o=0;o<i*1.6;o++)e.box(t,n+.16+o*.6,r+.1,o%3?.28:.38,.34,.06,a,{kind:2,glow:1.5});e.box(t,.02,10,1.1,.05,5,a,{kind:6,glow:.2})}for(let t=-13;t<=13;t+=2.6)e.box(t,0,8.7,.3,3.3,.3,`#d79e87`);e.box(0,3.3,8.7,28,.22,.9,`#aabcd7`).box(0,3.5,9.1,28,.2,.06,`#d8e2f1`),e.box(-8.6,-1,11,2.2,7,2,`#d69b84`,{kind:1,glow:.12}),e.box(-8.6,6,11.2,2.7,.34,2.5,`#e6b69c`).box(-7.2,6.05,12,1.6,.2,.26,`#d2deee`),aD(e,6,11.4,3,-.8,`#ffb070`),aD(e,-2.4,12.4,2.6,.8,`#ffb070`);let a=[{...iD(`#c8a890`,26,2.4,.1),x:6,y:13,z:-5}];for(let e of a)e.mesh.position.set(e.x,e.y,e.z);let o=Array.from({length:90},()=>[n()*30-15,n(),n()*26-11,.8+n()*.5]);for(let t=0;t<r.length;t+=2){let[i,a,o]=r[t];yD(e,n,i-.3,a,o+.3,1.1,bD)}for(let t=0;t<16;t++)yD(e,n,-13+t*1.7,0,9.9+n()*2,1.4+n(),t%5?bD:xD);let s=new SD,c=0,l=0,u=0;return{group:vD(e,t,i,...a.map(e=>e.mesh)),update(e,n){let r=s.tick(e,1.2),i=s.now,d=aT.wind.value.x;t.start();let f=ed(i*.075,1.6)-.05;if(f<1.45)for(let e=0;e<6;e++){let n=q(-15,15,f)-e*2.3,r=Math.max(-14,n-1.05),i=Math.min(14,n+1.05);i-r<.05||(t.box((r+i)/2,3.56,8.7,i-r,.95,.8,`#b0c0da`,{kind:1,glow:1}),!e&&n<12.9&&t.box(n+1.1,3.8,8.7,.1,.3,.6,`#ffe0b0`,{kind:2,glow:2.6}))}a.forEach((t,a)=>{let o=Math.sin(i*.23+a*2.4)*.7;t.mesh.rotation.z+=(Math.PI+o+e.pointerX*-.5*n-t.mesh.rotation.z)*Math.min(1,r*1.2),t.mesh.rotation.x=Math.sin(i*.17+a)*.25-.1}),t.part(1),c+=(d*.35+.1+Math.sin(i*1.3)*.04-c)*Math.min(1,r*2.6),l+=(e.pointerX*.8-l)*Math.min(1,r*1.6),SE(t,{x:-8.4,y:6.34,z:11.7,yaw:.3+l,tall:2.1,lean:.08+Math.sin(i*.5)*.02-Math.abs(d)*.1,nod:Math.sin(i*.31)*.6,hands:[[-.13,.49,.03],[.13,.49,.03]],feet:[[-.06,0,-.03],[.07,0,.06]]},{...wD,hat:`#7892ba`,tails:.27,trail:[c,Math.abs(c)*.5,-.05]}),u+=r*(.34+e.mid*.4);let p=Math.sin(i*.7);if(function(e,t,n,r,i,a,o,s,c,l){let u=Math.sin(i),d=Math.cos(i),f=(e,i,s,c)=>{let l=i*Math.cos(a)-s*Math.sin(a),f=i*Math.sin(a)+s*Math.cos(a);return e.set(t+(l*d+c*u)*o,n+f*o,r+(-l*u+c*d)*o)};e.bone(f(bE,0,0,-.35),f(xE,0,.03,.3),o*.2,o*.18,l,{taper:.8}),e.bone(f(bE,0,.05,.26),f(xE,0,.04,.5),o*.17,o*.17,l,{taper:.6}),e.bone(f(bE,0,0,-.3),f(xE,0,-.02,-.72),o*.16,o*.04,l,{taper:1.9});let p=Math.sin(s)*(1-c),m=Math.sin(s-.9)*(1-c);for(let t of[-1,1]){f(vE,t*.08,.05,.12),f(hE,t*.62,.12+p*.36,.2),f(mE,t*1.3,.1+p*.4+m*.5,.02),e.bone(vE,hE,o*.3,o*.05,l),e.bone(hE,mE,o*.24,o*.035,l,{taper:.4});for(let n=0;n<3;n++)f(xE,t*(1.42-n*.12),.1+p*.42+m*(.62-n*.05),-.14-n*.16),e.bone(mE,xE,o*.05,o*.02,l,{taper:.4})}}(t,Math.cos(u)*9+1,13.5+Math.sin(u*1.7)*2.2-e.pointerY*n,Math.sin(u)*7+4,-u,.45+d*.3,1.7,i*8,J(K(p*2+.5)),`#bfcde3`),t.part(2),n)for(let[e,r,a,s]of o){let o=ed(r-i*s,1);gD.set(e+o*d*-5,o*20,a),_D.set(gD.x-.05-d*.35,gD.y+.95*n,a),t.bone(gD,_D,.045,.045,`#6f8fb4`,{kind:2,glow:.3})}t.part(3);for(let e=0;e<7;e++){let n=ed(i*.05*(1+e%3*.3)+e/7,1),r=e%2==0,a=q(-13,13,r?n:1-n),o=CD(n);t.box(a,.12,r?10:10.9,.9*o,.3*o,.42*o,`#859dc1`),t.box(a+(r?.5:-.5),.2,r?10:10.9,.08*o,.12*o,.36*o,`#fff0d8`,{kind:2,glow:2}),t.box(a-(r?.5:-.5),.2,r?10:10.9,.08*o,.1*o,.36*o,`#ff2818`,{kind:2,glow:1.3})}t.finish()}}},poupi:function(){let e=new yT(4200,!1),t=new yT(420),n=td(8),r=(e,t)=>pD(e,t,9,[[-11,-11,25,14],[-1,-15,15,10],[-16,1,10,8]])+rd(e*.21+t*.13+4)*1.3-J(K((e-1)/6))*3.4,i={seed:9,radius:18,ragged:.42,rough:.9,height:r,lean:[-3,-6],color:`#d0a878`,meadow:[1,.35],snow:0},a=fD(i),o=mD(i,-.5,.985);for(let t=0;t<820;t++){let t=n()*wu,i=Math.sqrt(n())*13.6,a=Math.cos(t)*i-2,o=Math.sin(t)*i;if(r(a,o)<-.2||r(a,o)>4)continue;let s=.5+n()*1.1;e.box(a,r(a,o),o,.16,s,.1,cd(`#c89d68`,`#83c167`,n()**2),{kind:7,taper:.15,yaw:(n()-.5)*.8})}for(let t=0;t<26;t++){let i=-14+n()*13,a=-8+n()*12,o=Math.hypot((i+6)/7,(a-7)/3.4);if(Math.hypot(i,a)>13||o>.65&&o<1.45)continue;let s=1.2+n()*1.9,c=r(i,a);e.box(i,c,a,.2,s,.2,`#bc8f5c`);for(let n=0;n<5;n++)e.box(i,c+s*(.22+n*.16),a,(1.5-n*.25)*(s/4),s*.24,(1.5-n*.25)*(s/4),n%2?`#b88b58`:`#4b9255`,{taper:.1,yaw:n*.7+t})}for(let[t,n,i,a]of[[-7.2,6.4,3.4,.08],[-5.6,7.3,2.5,-.12],[-8.4,7.4,2,.2]])e.box(t,r(t,n)-.3,n,1,i,.7,`#dcb890`,{roll:a,taper:.75,yaw:a*3});let s=new hD(34,44,!1,12,`#0b87a4`),c=new oD(`#f4fbf8`,-7,.09,120),l=new SD,u=0,d=1.2,f=0,p=0;return{group:vD(e,t,a,o,s.mesh),update(e,i){let a=l.tick(e,.7);t.start(),p+=a*.062;let o=ed(p,1),m=J(K(o/.42)),h=J(K((o-.66)/.24)),g=m*(1-h),_=J(K((o-.2)/.5)),v=h*(1-J(K((o-.88)/.12)));for(let e=0;e<s.cols;e++){let t=e/(s.cols-1),r=q(-13,9,t),o=K(g*((1-J(K((t-.42)/.58))*.96)*(.62+rd(t*4.5+3)*.42))*(.9+rd(t*5+p*3)*.2)),l=K(_*1.5-Math.abs(t-.55)*.9),u=q(-1.45,1.15+l*2.3,o),d=7.6*o+.25;for(let f=0;f<s.rows;f++){let m=f/(s.rows-1),g=q(-1.5,u,m),_=d*q(1.16,.6,m*l),y=7.4+Math.cos(g)*_-v*7*m+(1-m)**3*-4*o,b=-.45+(m>.8?(rd(t*60+p*40)-.5)*(m-.8)*9*o:0)+Math.max(0,d+Math.sin(g)*_*1.06)*(1-v*.5),x=rd(t*40+7)*.22,S=K((m-.7+x)*4)*(.4+l*.6)*o+h*.7*o,C=r+Math.sin(t*9+m*2)*.5,w=6+(y-7)*.5+C*.86,T=-1-(y-7)*.86+C*.5;s.set(f,e,w,b,T,S),i&&f===s.rows-1&&o>.5&&l>.3&&n()<a*3&&c.throw(w,b,T,-1-n()*2,n()*3,1.6+n()*3,1.6)}}s.finish(),c.draw(t,a,aT.wind.value.x);let y=a*(.95+e.level*.4+i*e.mouse.speed*.5);u+=y,d+=y*nD(.3)*2.5/Math.hypot(Math.sin(d)*7,Math.cos(d)*3.4),f+=(e.pointerX-f)*Math.min(1,a*2);let b=Math.cos(d)*7-6,x=Math.sin(d)*3.4+7,S=Math.atan2(-Math.sin(d)*7,Math.cos(d)*3.4);t.part(1),rD(t,b,r(b,x)+.1,x,S,2.5,u,`#c8803c`,f*.6),t.finish()}}},"macleod-jazz":function(){let e=new yT(4200,!1),t=new yT(300),n=td(21),r=fD({seed:58,radius:17,ragged:.44,rough:.34,lean:[4,-4],height:(e,t)=>pD(e,t,21,[[-16,-6,21,12],[15,-13,26,13],[15,7,6,6]])-J(K((t-9)/5))*2.4,color:`#d89c80`,meadow:[.7,.2]});for(let[t,n,r,i,a]of[[-10.4,6,12.6,7,`#e7aa89`],[10.8,6,10.4,8,`#e2a081`],[-6.4,4,22,5,`#e09d7e`],[-1,4.4,17,5,`#e2a081`]]){let o=t<-6||t>6?0:-6.5;e.box(t,0,-.6-i/2+o,n,r,i,a,{kind:1,glow:.1});for(let a=2.8;a<r;a+=2.9)e.box(t,a,-.6-i/2+o,n+.3,.14,i+.3,`#94cfbe`);e.box(t,r,-.6-i/2+o,n+.4,.4,i+.4,`#e4a383`),e.box(t+n*.2,r+.4,-.6-i/2+o,.7,1.1,.7,`#65b0a7`)}e.box(0,7,-3.6,14,6.4,6,`#e4a585`,{kind:1,glow:0});for(let t of[-6.6,-3.6,.6,3.1,6.6])e.box(t,7,-.3,.62,6.4,.9,`#94cfbe`);for(let t=0;t<2;t++)e.box(0,9.4+t*2.4,-.54,14.2,.16,.3,`#dd967a`);e.box(3.4,13.8,-3.6,2.4,2.8,2.4,`#d07c64`,{taper:.95}),e.box(3.4,16.6,-3.6,2.6,1,2.6,`#4c9f9a`,{taper:.05}),e.box(0,13.4,-3.6,14.6,.5,6.6,`#dc9477`),e.box(-6.8,0,-3.6,.7,7,6,`#d5866d`).box(6.8,0,-3.6,.7,7,6,`#d5866d`),e.box(0,.05,-6.199999999999999,13,6.9,.3,`#3a0f12`,{kind:2,glow:.16});for(let t=0;t<13;t++)e.box(-6+t,.1,-5.8999999999999995+t%2*.1,.62,6.8,.2,`#8a1c1c`,{kind:2,glow:t%2?.05:.09});e.box(0,.05,-3.4,13,.7,5,`#da8f74`).box(0,.7,-.8999999999999999,13,.06,.1,`#ff9a50`,{kind:2,glow:.3}),e.box(0,6.2,-.6,14,.9,.5,`#cf7b64`).box(0,6.1,0,9,.3,1.6,`#489c98`);for(let t=0;t<12;t++)e.box(-4.2+t*.77,6,.7600000000000001,.16,.12,.16,`#ffd090`,{kind:2,glow:.5});e.box(8,3.4,1.1,.24,9,1.5,`#439996`,{yaw:-.25}),[`J`,`A`,`Z`,`Z`].forEach((t,n)=>{for(let[r,i,a,o,s]of{J:[[.3,0,.14,1.5,0],[0,0,.6,.14,0],[-.3,0,.14,.5,0]],A:[[-.3,0,.14,1.5,-.2],[.3,0,.14,1.5,.2],[0,.55,.5,.14,0]],Z:[[0,1.36,.8,.14,0],[0,0,.8,.14,0],[-.33,.05,.14,1.5,-.45]]}[t])e.box(7.8+r*.24,10.3-n*2.1+i,1.1+r*.96,a,o,.1,`#ff8a48`,{yaw:-1.32,kind:2,glow:n===2?.05:.6,roll:s})}),e.box(8,.03,5,2,.05,7,`#e4a585`,{kind:6,glow:.2}),e.box(0,.03,4,12,.05,6,`#e2a081`,{kind:6,glow:.1}),aD(e,-8.4,7,5.4,1.4,`#ffc890`);for(let t=0;t<3;t++)e.box(-10.6,2.6+t*2.4,-.09999999999999998,3,.1,.9,`#ecb491`),e.box(-10.6,3.1+t*2.4,.30000000000000004,3,.06,.06,`#f6c8a0`),e.box(-10.6+(t%2?.7:-.7),2.7+t*2.4,0,.1,2.6,.3,`#ecb491`,{roll:t%2?.6:-.6});e.box(6,.35,7.6,5,.75,1.9,`#d4846b`).box(5.7,1.1,7.6,2.6,.65,1.6,`#489c98`,{taper:.8}),e.box(8.5,.6,7.6,.06,.2,1.7,`#ff2c1c`,{kind:2,glow:.8});for(let t of[4.3,7.6])e.box(t,0,8.4,.8,.8,.3,`#c66956`);e.box(-3.7,.75,-3,2.6,1.9,1.4,`#409794`).box(-3.7,2.65,-3,2.8,.14,1.6,`#d5856c`),e.box(-3.7,1.65,-2.1,2.4,.12,.6,`#c8b8a0`);for(let t=0;t<40;t++)e.box((n()-.5)*24,0,2+n()*9,.3,.05,.2,`#e4a484`,{yaw:n()*3});let i=iD(`#ffb070`,6.4,2.6,.3);i.mesh.position.set(-7,5.3,7);let a=[3.7].map(e=>{let t=iD(`#ffb070`,6.6,1.5,.6);return t.mesh.position.set(e,6.6,-2.6),t});for(let t=0;t<18;t++)yD(e,n,t<9?-14+n()*5:9.5+n()*5,.1,1+n()*9,1.8+n()*2,t%4?bD:xD);for(let t=0;t<60;t++)e.box(-7+n()*14,12.9-n()**2*3,.20000000000000007,.5,.7+n(),.3,bD[t%4],{roll:n()-.5,taper:.5});let o=new SD,s=new CE(12,2.6),c=0;return{group:vD(e,t,r,i.mesh,...a.map(e=>e.mesh)),update(e,n){let r=o.tick(e,1.6),i=o.now,l=aT.wind.value.x;t.start(),a.forEach((t,r)=>t.mesh.rotation.z=Math.sin(i*.3+r*2)*.12+e.pointerX*.1*n);let u={coat:`#429895`,legs:`#c76a57`,skin:`#a86a48`},d=Math.sin(i*1.1),f=Math.sin(i*5.2);SE(t,{x:.2,y:.75,z:-2.8000000000000003,yaw:.35+d*.12,tall:2.8,lean:.12+d*.05,nod:Math.sin(i*2.6)*.5,tilt:d*.08,hands:[[-.16,.8+Math.sin(i*.9)*.1,.17],[.13,.52+f*.03,.19+f*.02]],feet:[[-.08,0,0],[.08,0,.05]]},{...u,hat:`#c76a57`}),t.box(.75,1,-2.2,1.2,1.9,.5,`#efba95`,{kind:3,taper:.6,roll:.12+d*.04}),t.box(.55,2.8,-2.2,.13,2.1,.13,`#d28068`,{roll:.12+d*.04});let p=Math.sin(i*1.4+1),m={x:3.7,y:.75,z:-2.2,yaw:-.35+p*.18,tall:2.8,lean:-.1+p*.22,nod:p*-.4,tilt:-p*.06,hands:[[-.05,.7+p*.04,.2],[.05,.58+p*.06,.24]],feet:[[-.08,0,.03],[.08,0,-.04]]};SE(t,m,{...u,hat:`#c76a57`});let h=Math.sin(m.yaw),g=Math.cos(m.yaw);gD.set(3.7+h*.45,3.2-p*.15,-2.2+g*.45),_D.set(3.7+h*.9,2.1+p*.35,-2.2+g*.9),t.bone(gD,_D,.07,.07,`#c07a30`,{kind:3,glow:.08,taper:1.6}),gD.set(3.7+h*1.25,2.45+p*.4,-2.2+g*1.25),t.bone(_D,gD,.12,.12,`#e8a040`,{kind:3,glow:.3,taper:1.9});let _=Math.sin(i*.8);SE(t,{x:-3.4,y:.4,z:-1.2999999999999998,yaw:Math.PI+.2,tall:2.8,drop:.2,lean:.14+Math.sin(i*1.7)*.06,nod:Math.sin(i*2.6+1),hands:[[-.16+_*.09,.47+Math.max(0,Math.sin(i*7))*.04,.3],[.16+_*.12,.47+Math.max(0,Math.sin(i*7+2))*.04,.3]],feet:[[-.09,.04,.24],[.09,.04,.2]]},u),c+=(l*.3+Math.sin(i*.8)*.03-c)*Math.min(1,r*3);let v=J(K(Math.sin(i*.45)*3-1.6)),y=q(.52,.9,v);SE(t,{x:-8.2,y:.05,z:7.6,yaw:.5+e.pointerX*.4*n,tall:2.7,lean:-.08,tilt:.12,nod:-v*.5,hands:[[-.14,.5,.04],[q(.15,.04,v),y,q(.06,.13,v)]],feet:[[-.05,0,.02],[.08,0,-.08]]},{...wD,hat:`#489c98`,tails:.24,trail:[c,Math.abs(c)*.4,0]}),s.step(r,.8+e.level*.4),SE(t,{x:5.4-s.at,y:.05,z:4.4,yaw:-Math.PI/2+s.turn,tall:s.tall,lean:.1*s.gait,hands:[[-.12,.5,Math.sin(s.steps*wu)*.12*s.gait],[.12,.72,.08]],feet:s.feet},{...wD,tails:.2,trail:[0,.03,-.12*s.gait]}),t.finish()}}},goldberg:function(){let e=new yT(4200,!1),t=new yT(520),n=td(33),r=fD({seed:33,radius:17,ragged:.42,rough:.5,lean:[2,-6],height:(e,t)=>pD(e,t,33,[[-9,-10,14,13],[9,-13,12,12],[14,0,9,8]]),color:`#d8c8b8`,meadow:[.9,.8],snow:0}),i=`#dcc09c`,a=`#f4e2c4`,o=(t,r,o,s)=>{e.box(t,0,r,o,s*.62,o,i),e.box(t,s*.62,r,o*1.15,.24,o*1.15,a),e.box(t,s*.64,r,o*.9,s*.42,o*.9,`#6f9cb0`,{taper:.03}),e.box(t,s*1.04,r,.08,.8,.08,`#c89a50`,{kind:3,glow:.1});for(let[n,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.box(t+n*o/2,s*.6,r+i*o/2,o*.24,s*.2,o*.24,a,{taper:.05});for(let i=s*.14;i<s*.55;i+=s*.15)for(let a of[-.2,.2])n()<.5||e.box(t+a*o,i,r+o/2,o*.07,s*.1,.08,`#ff9a48`,{kind:2,glow:.7+n()*.5})};e.box(0,0,-6,7,9.5,12,i);for(let t of[-1,1])e.box(t*1.9,9.3,-6,5.2,.4,12.4,`#b3b9d3`,{roll:t*-.86});o(-4.7,.2,2.7,24),o(4.7,.2,2.5,16),o(-1,-9,3.6,29),o(8.4,2.4,1.2,8),o(-8.6,2.6,1.4,10);for(let t of[-8.6,8.6])for(let n=0;n<4;n++)e.box(t,0,-2-n*2.8,.9,5.4,.8,i).box(t,5.4,-2-n*2.8,.7,1.7,.7,a,{taper:.05}),gD.set(t,5,-2-n*2.8),_D.set(Math.sign(t)*3.4,8.2,-2-n*2.8),e.bone(gD,_D,.35,.5,a);e.box(0,9.5,.1,6.4,3.6,.7,i,{taper:.2});for(let t=0;t<48;t++){let n=t/48*wu;e.box(Math.cos(n)*1.75,7.4+Math.sin(n)*1.75,.3,.42,.24,.2,a,{roll:n}),t%2&&e.bone(gD.set(Math.cos(n)*.4,7.4+Math.sin(n)*.4,.2),_D.set(Math.cos(n)*1.5,7.4+Math.sin(n)*1.5,.2),.09,.08,t%4==1?`#ff8a30`:`#c04a20`,{kind:2,glow:.34,taper:1.6})}for(let t=0;t<3;t++)e.box(0,0,.2+t*.12,2.6-t*.5,4.2-t*.4,.3,t===2?`#ff9a40`:t?`#a5acca`:a,t===2?{kind:2,glow:.5}:{});for(let t=0;t<6;t++)e.box(0,-.7+t*.17,5.4-t*.7,8-t*.6,.6,1.4,t%2?`#c5cae0`:`#bcc2da`);for(let t=0;t<34;t++){let r=(t%2?1:-1)*(4.2+n()*5),i=4+n()*6,a=.3+n()*.8;e.box(r,.05,i,.16,a,.16,`#e7d8c2`).box(r,a+.08,i,.08,.16,.08,`#ff9a48`,{kind:2,glow:1.6,taper:.2})}e.box(0,.2,7.4,4.4,1.2,1.6,`#a4aac9`).box(0,1.4,8.1,4.4,.14,.7,`#cabfa8`);for(let t=0;t<13;t++)e.box(-3+t*.5,1.4,6.8,.28,2.4+Math.abs(t-6)*.42,.28,`#eadbc5`,{kind:3,glow:.02});for(let t=0;t<26;t++)yD(e,n,(t%2?1:-1)*(5.5+n()*8),.2,2.5+n()*8,1.3+n()*1.6,t%3?xD:bD);let s=new SD,c=[{r:12.4,n:64,w:.8,y:17.2},{r:10.2,n:56,w:.55,y:19.4},{r:8.4,n:48,w:.42,y:21.4}],l=c.map(e=>Array.from({length:e.n},()=>[n()-.5,n()-.5,n()-.5])),u=[0,1,2],d=iD(`#ff9a48`,9,3.4,.16);return d.mesh.position.set(0,9,1.4),d.mesh.rotation.x=-.75,{group:vD(e,t,r,d.mesh),update(e,n){let r=s.tick(e,1.4),i=s.now;t.start(),c.forEach((a,o)=>{u[o]+=r*(.16+o*.09+e.bass*.5)*(o%2?-1:1);let s=ed(i*.055+o*.33,1),c=J(K((s-.5)*7))*J(K((.94-s)*5)),d=Math.sin(i*.13+o*2)*.1+1.45+n*e.pointerY*.1,f=Math.cos(i*.11+o*1.4)*.09+n*e.pointerX*.08;for(let e=0;e<a.n;e++){let n=e/a.n*wu+u[o],[r,i,s]=l[o][e],p=1+c*(.16+Math.abs(r)*.7),m=(e,t)=>{let n=Math.cos(e)*a.r*p,r=Math.sin(e)*a.r*p,o=r*Math.cos(d)-i*c*4,l=r*Math.sin(d)+s*c*5;return t.set(n*Math.cos(f)-o*Math.sin(f),a.y+n*Math.sin(f)+o*Math.cos(f),-4+l)},h=wu/a.n;m(n,gD),m(n+h*(1.02-c*.25),_D);let g=e%4==0;t.bone(gD,_D,a.w*(g?1.35:.85),a.w*.42,g?`#8a5a3c`:`#dccab5`,{kind:3,glow:.04})}});let a=Math.sin(i*.9)*.42;gD.set(0,-3,11.4),_D.set(Math.sin(a)*8,-3-Math.cos(a)*8,11.4),t.bone(gD,_D,.12,.12,`#a87838`,{kind:3}),t.box(_D.x,_D.y-.8,_D.z,1.6,1.6,.4,`#e0a850`,{kind:3,glow:.12,roll:a+.78});let o=Math.sin(i*.9),d=e=>.49+Math.max(0,Math.sin(i*6+e))*.05;SE(t,{x:0,y:.15,z:9.5,yaw:Math.PI+o*.06,tall:3.5,drop:.17,lean:.2+Math.sin(i*1.3)*.1,nod:Math.sin(i*1.3),tilt:o*.08,hands:[[-.2+o*.14,d(0),.32],[.2+Math.sin(i*.7)*.14,d(2),.32]],feet:[[-.09,0,.18],[.09,0,.12]]},{coat:`#ccb7a3`,legs:`#c1a895`,skin:`#d8ccb0`,hair:`#5a3424`,tails:.3,trail:[aT.wind.value.x*.2,0,-.1]}),t.finish()}}},buckley:function(){let e=new yT(4200,!1),t=new yT(520),n=td(44),r={seed:44,radius:18,rough:1.6,height:(e,t)=>pD(e,t,44,[[-8,-8,24,12],[3,-13,30,12],[13,-7,17,9],[-15,3,11,7]])+q(-1.6,1.2,J(K((Math.hypot(e-1,t-3)-9)/6)))*(t>6?.8:1),lean:[-4,-5],color:`#b2b8bc`,meadow:[.95,.15],snow:.15},i=fD(r),a=mD(r,-.35),o=(t,n,r,i)=>{let a=`#cddbdc`;e.box(t-r*.5,-1,n,r*.2,r*1.1,r*.24,a),e.box(t+r*.5,-1,n,r*.2,r*1.1,r*.24,a);for(let o=0;o<9-i;o++){let i=o/8*Math.PI;e.box(t-Math.cos(i)*r*.5,-1.1+r*1.1+Math.sin(i)*r*.5,n,r*.24,r*.2,r*.26,a,{roll:-i+Math.PI/2})}};o(7.4,5,5,0),o(10.4,1,4,3),o(-9.6,6,3.4,2);for(let t=0;t<13;t++)e.box(-6.5+t*.95,-1,9.6+Math.sin(t*.4)*.6,.9,1.05+(n()-.5)*.16,1.7,`#c7d6d9`,{yaw:(n()-.5)*.2,roll:(n()-.5)*.06});for(let t=0;t<5;t++)e.box(-8+t*3.6,-1,8.2,.44,1.6+n()*2.6,.44,`#cddbdc`,{roll:(n()-.5)*.24});let s=iD(`#ffb060`,3.4,2.2,.2);for(let t=0;t<16;t++){let r=8+n()*6,i=5+n()*6;yD(e,n,t%3?r:-r-1,.7,i,1.3+n()*1.4,t%4?bD:xD)}let c=new SD,l=new hD(80,24,!0,11,`#8fd0ea`),u=new Z,d=new Z,f=new Z,p=Array.from({length:80},()=>new Z),m=0,h=new CE(11.4,2,.13),g=0,_=0,v=(e,t)=>{let n=e*.32;return t.set(Math.cos(n)*(10.5+Math.sin(n*2.3)*1.6)-1,13+Math.sin(n*1.6)*3+Math.sin(e*.9)*.55+_,Math.sin(n)*6+6.5)};return{group:vD(e,t,i,a,l.mesh,s.mesh),update(e,n){let r=c.tick(e,.8),i=c.now,a=aT.wind.value.x;t.start(),_+=(-e.pointerY*1.6*n-_)*Math.min(1,r),m+=r*(1.25+e.bass*1.4+n*e.mouse.charge*2),p.forEach((e,t)=>v(m-t*.098,e));let o=Math.sin(i*.7)*.05;for(let e=0;e<80;e++){let t=e/79,n=p[e];u.subVectors(p[Math.max(0,e-1)],p[Math.min(79,e+1)]).normalize(),d.set(u.z,0,-u.x).normalize(),f.crossVectors(u,d),f.y<0&&f.negate();let r=Math.sin(K(t/.2)*Math.PI*.5)**.6*(1-J(K((t-.22)/.72))*.94),i=J(K((t-.9)/.07))*(1-J(K((t-.975)/.025))*.6),a=2.3*r+i*2.5+.03,s=2*r*(1+o*Math.sin(t*3))+.05,c=Math.exp(-(((t-.62)/.025)**2))*.8;for(let r=0;r<24;r++){let i=r/24*wu,o=Math.cos(i)*a,u=-Math.sin(i),p=u*s*(u<0?.86:1)+(u>.97?c:0);l.set(e,r,n.x+d.x*o+f.x*p,n.y+d.y*o+f.y*p,n.z+d.z*o+f.z*p,+(t>.05&&t<.9))}}l.finish(),d.subVectors(p[3],p[5]).normalize();for(let e of[-1,1])t.box(p[7].x+d.z*e*1.93,p[7].y-.2,p[7].z-d.x*e*1.93,.16,.16,.16,`#d8c8a0`,{kind:2,glow:1.3});for(let[e,n]of[[23,6.4],[56,1.7]]){let r=Math.sin(m*.9-e*.05),i=p[e-3].x-p[e].x,a=p[e-3].z-p[e].z,o=Math.hypot(i,a)||1;for(let s of[-1,1])gD.set(p[e].x+a*s/o*n*.5,p[e].y-.1+r*n*.14,p[e].z-i*s/o*n*.5),_D.set(p[e].x+a*s/o*n-i/o*n*.4,p[e].y-.3+Math.sin(m*.9-e*.05-.8)*n*.2,p[e].z-i*s/o*n-a/o*n*.4),t.bone(p[e],gD,n*.24,.3,`#a7c0c9`,{taper:.9}),t.bone(gD,_D,n*.21,.14,`#adc4cc`,{taper:.2})}h.step(r,.5*(1-n*e.mouse.charge*.8));let y=-6.6+h.at,b=Math.cos(h.turn),x=9.6+Math.sin((y+6.5)*.42)*.6;g+=(a*.4+.12+Math.sin(i*1.1)*.04-g)*Math.min(1,r*2.4),SE(t,{x:y,y:.06,z:x,yaw:Math.PI/2-.25*b+h.turn,tall:2,lean:.16+K(-a)*.25,nod:.3,hands:[[-.1,.5,.05],[.14,.72+Math.sin(i)*.015,.24]],feet:h.feet},{coat:`#c9d8da`,legs:`#a4bdc8`,skin:`#a86a48`,hair:`#3a2820`,tails:.34,trail:[0,Math.abs(g)*.35,-.16+g*.8]}),t.box(y+.5*b,1.2,x+.35,.13,.2,.13,`#ffc070`,{kind:2,glow:2}),s.mesh.position.set(y+.5*b,1.6,x+.35),t.finish()}}},barrio:function(){let e=new yT(4200,!1),t=new yT(520),n=td(17),r=(e,t)=>J(K((-1-t)/13))*13*(.6+rd(e*.16+3)*.7),i=fD({seed:27,radius:17,ragged:.36,rough:.16,lean:[5,-3],height:r,color:`#c88870`,meadow:[.7,.4]});for(let[t,n,r,i,a,o]of[[-11,-6,5,17,4,.22],[-4.4,-11,6,27,4,.2],[5,-11,5.4,22,4,.26],[12,-5,5,14,4.4,.2]]){e.box(t,0,n,r,i,a,`#eb998a`,{kind:1,glow:o});for(let o=2;o<i;o+=1.76)e.box(t,o,n+a/2+.14,r*.94,.26,.34,`#bcbe87`);e.box(t,i,n,r+.3,.3,a+.3,`#ea978a`).box(t+.9,i,n,1.2,1.4,1.2,`#dfa369`),e.box(t-1,i,n,.08,2.4,.08,`#fab18f`)}for(let t=0;t<150;t++){let t=-15+n()*30,i=-12+n()*13;if(Math.abs(t)<2&&i>-6||Math.hypot(t,i)>15)continue;let a=r(t,i)-.6,o=1.3+n()*1.4,s=1.6+n()*2.2,c=(n()-.5)*.3;e.box(t,a,i,o,s,1.6,cd(`#d79367`,`#86a895`,n()),{kind:1,glow:.2,yaw:c}),e.box(t,a+s,i,o+.2,.1,1.8,`#e1a76a`,{roll:(n()-.5)*.12,yaw:c}),n()<.3&&e.box(t+.3,a+s,i,.5,.6,.5,`#db9a68`)}for(let t=0;t<12;t++)e.box(0,0,-.2-t*.42,3.4,.24+t*.32,.46,t%2?`#ea968a`:`#aab78c`);e.box(-1.9,.6,-2.5,.1,4,5,`#dd9e68`,{pitch:0}),aD(e,-6.8,5.4,6,1.5,`#ff9a48`),aD(e,11,5.4,5.4,-1.5,`#ff9a48`);let a=[[-12.4,1,7.4],[-1.9,1.6,8.4],[6.8,1.4,8],[12.6,1,7]];a.forEach(([t,n,r],i)=>{if(e.box(t,0,n,.2,r,.2,`#d38c66`).box(t,r-.7,n,1.6,.12,.14,`#d38c66`),!i)return;let[o,s,c]=a[i-1];for(let i=0;i<3;i++)for(let a=0;a<8;a++){let l=(e,a)=>a.set(q(o,t,e),q(c,r,e)-.6-i*.35-Math.sin(e*Math.PI)*(.9+i*.3),q(s,n,e)+i*.2);e.bone(l(a/8,gD),l((a+1)/8,_D),.05,.05,`#5f979f`)}}),e.box(-10.2,0,7.6,1.1,1.5,1.1,`#dea169`,{taper:1.08}),e.box(8.4,.34,7.4,5.2,.62,2,`#7aa298`).box(8.7,.96,7.4,2.7,.55,1.7,`#5b95a0`,{taper:.78}),e.box(5.76,.52,7.4,.06,.2,1.8,`#ffe8c8`,{kind:2,glow:2.4});for(let t of[6.9,10])e.box(t,0,8.3,.74,.74,.3,`#c06762`).box(t,.22,8.47,.3,.3,.04,`#c0e089`,{kind:3});e.box(1.5,.03,7.6,9,.05,3.4,`#ffd0a0`,{kind:6,glow:.08});let o=[6.8,8].map(e=>{let t=iD(`#ffe0b8`,13,2.1,.3);return t.mesh.position.set(5.6,.65,e),t.mesh.rotation.z=-Math.PI/2+.03,t}),s=iD(`#ff9a48`,6.2,2.8,.26);s.mesh.position.set(-5.3,5.9,5.4);let c=new oD(`#ff7a28`,2.4,.045,60),l=new oD(`#ffd090`,-9,.09,60);for(let t=0;t<26;t++){let i=(t%2?1:-1)*(4+n()*11),a=-9+n()*13;yD(e,n,i,r(i,a),a,1.6+n()*1.8,t%3?bD:xD)}let u=new SD,d=0,f=[[-4.4,7.2,0],[-1.9,8.2,.06],[.9,8.8,.12],[3.4,7.8,.18]],p=[{drop:.03,tilt:0,lean:.05,twist:0,l:[-.16,.5,.05],r:[.16,.5,.05],fl:[-.09,0,0],fr:[.09,0,0]},{drop:.13,tilt:.5,lean:.12,twist:.8,l:[-.12,.72,.26],r:[.36,.84,.02],fl:[-.2,0,.02],fr:[.13,0,-.03]},{drop:.05,tilt:-.6,lean:-.12,twist:-.8,l:[-.34,.98,.04],r:[.1,.66,.22],fl:[-.12,0,0],fr:[.2,.12,.14]},{drop:.2,tilt:.1,lean:.34,twist:.3,l:[-.2,.3,.2],r:[.2,.34,.24],fl:[-.17,0,.1],fr:[.17,0,-.14]},{drop:.02,tilt:.35,lean:-.16,twist:1,l:[-.06,.94,.14],r:[.3,1.08,-.02],fl:[-.07,0,.04],fr:[.16,.05,.1]},{drop:.12,tilt:-.45,lean:.16,twist:-.6,l:[-.38,.72,.02],r:[.06,.7,.28],fl:[-.22,0,0],fr:[.08,0,.05]}],m=(e,t,n)=>q(e,t,n);return{group:vD(e,t,i,s.mesh,...o.map(e=>e.mesh)),update(e,n){let r=u.tick(e,.9),i=u.now,a=aT.wind.value.x;t.start(),f.forEach(([r,a,o],s)=>{let c=i*1.15-o,l=Math.floor(c),u=c-l,d=u<.14?-.12*Math.sin(u/.14*Math.PI):1-(1-K((u-.14)/.4))**3,f=p[ed(l,p.length)],h=p[ed(l+1,p.length)],g=(e,t,n=0)=>{let r=n?1-(1-K((u-.14-n)/.4))**3:d;return[m(e[0],t[0],r),m(e[1],t[1],r)+Math.sin(K(r)*Math.PI)*(n?.05:0),m(e[2],t[2],r)]},_=(e,t,n)=>{let r=J(K((u-n)/.2)),i=Math.min(1,Math.hypot(t[0]-e[0],t[2]-e[2])*8);return[m(e[0],t[0],r),m(e[1],t[1],r)+Math.sin(r*Math.PI)*.07*i,m(e[2],t[2],r)]},v=_(f.fl,h.fl,.12),y=_(f.fr,h.fr,.3);SE(t,{x:r,y:.06,z:a,yaw:e.pointerX*.35*n+Math.sin(i*.2)*.15,tall:2.6,wide:!0,drop:m(f.drop,h.drop,d),tilt:m(f.tilt,h.tilt,d),lean:m(f.lean,h.lean,d),twist:m(f.twist,h.twist,d),nod:m(f.lean,h.lean,d)*2,hands:[g(f.l,h.l,.05),g(f.r,h.r,.09)],feet:[v,y]},{coat:[`#e1a56a`,`#da9868`,`#9bb090`,`#dea269`][s],legs:`#6a9c9c`,skin:`#e0a469`,hair:[`#2c1c18`,`#5a3424`,`#3a2820`,`#7a4a28`][s]})});for(let[e,n,r]of[[-11.6,1.1,0],[-9.1,-.7,2]]){let a=Math.sin(i*3+r)*.02;SE(t,{x:e,y:.05,z:8.4-Math.abs(n)*.3,yaw:n,tall:2.5,lean:.12,nod:.5,tilt:Math.sin(i*.5+r)*.08,hands:[[-.05,.62+a,.22],[.05,.62-a,.24]],feet:[[-.07,0,0],[.07,0,.04]]},{...wD,coat:`#f0c050`})}for(let e=0;e<15;e++){let n=ed(i*(.9+e%4*.17)+e*.37,1),r=e*2.4+i*.8,o=.34*(1-n*.5);t.box(-10.2+Math.sin(r)*o+a*n*.9+rd(i*3+e)*.3*n,1.35+n*1.5,7.6+Math.cos(r)*o,.24*(1-n*.6)*K(n*7),.5*(1-n*.5)*K(n*7),.16,cd(`#ffb060`,`#c0300c`,n),{kind:2,glow:1.1*(1-n),taper:.1,roll:Math.sin(r*1.3)*.7-a*.5,yaw:e})}n&&Math.random()<r*(14+e.treble*40)&&c.throw(-10.2,2.4,7.6,(Math.random()-.5)*1.4,2+Math.random()*2,(Math.random()-.5)*1.2,2.2),t.part(1),d+=r*(.55+e.level*.5);for(let e=0;e<2;e++){let i=ed(d*.22+e*.12,1.6);if(i>1)continue;let a=q(-10.6,10.6,J(i)*.4+i*.6),o=11.6+e*1.1,s=CD(i,.07),c=J(K((i-.3)*8))*J(K((.72-i)*8))*.62,u=Math.cos(c),f=Math.sin(c),p=(e,t,n)=>e.set(a+((t+.9)*u-n*f)*s,(.42+(t+.9)*f+n*u)*s,o);for(let e of[-.9,.95])for(let n of[0,.78]){let r=n-a/.42;p(gD,e,0),t.box(gD.x+Math.sin(r)*.38*s,gD.y-Math.cos(r)*.38*s,gD.z,.76*s,.76*s,.16*s,`#c26b63`,{roll:r})}t.bone(p(gD,-.8,.2),p(_D,.6,.6),.4*s,.3*s,`#d69266`,{taper:.8}),t.bone(p(gD,.6,.7),p(_D,.95,0),.1*s,.1*s,`#ffb890`),t.bone(p(gD,-.35,.75),p(_D,.05,1.7),.36*s,.4*s,`#7fa497`,{taper:1.2}),t.bone(p(gD,.05,1.6),p(_D,.62,.95),.14*s,.5*s,`#7fa497`),t.bone(p(gD,-.3,.7),p(_D,.2,.15),.18*s,.5*s,`#6a9c9c`),t.bone(p(gD,.1,1.72),p(_D,.2,2.1),.3*s,.3*s,`#c06762`),p(_D,.95,.72),t.box(_D.x,_D.y-.1*s,_D.z,.12*s,.22*s,.22*s,`#fff0d8`,{kind:2,glow:2.4}),p(gD,-1,.5),t.box(gD.x,gD.y,gD.z,.08*s,.1*s,.2*s,`#ff2818`,{kind:2,glow:1.4}),n&&c>.3&&Math.random()<r*36&&l.throw(a-.5,.15,o,-4-Math.random()*4,1+Math.random()*2.4,(Math.random()-.5)*2,.6)}t.part(2),c.draw(t,r,a),l.draw(t,r,a*.3),t.finish()}}}},ED=6.4,eO=.34,tO=(e,t,n,r)=>{let i=Math.round(Math.hypot(n-e,r-t)/eO);return Array.from({length:i+1},(a,o)=>[q(e,n,o/i),q(t,r,o/i)])},nO=(e,t,n,r,i=0)=>{let a=Math.round((r-n)*(e+t)/2/eO);return Array.from({length:a+1},(o,s)=>{let c=q(n,r,s/a);return[i+Math.cos(c)*e,Math.sin(c)*t]})},rO=[tO(-2.1,-3.5,0,3.5),tO(0,3.5,2.1,-3.5),tO(-1.3,-1.3,1.3,-1.3)],iO=[[tO(-2.1,3.5,2.1,3.5),tO(0,3.5,0,-3.5)],[nO(2.4,3.5,0,wu)],[tO(-1.9,-3.5,-1.9,3.5),tO(-1.9,3.5,1.9,-3.5),tO(1.9,-3.5,1.9,3.5)],rO,[tO(-1.7,-3.5,-1.7,3.5),nO(3.6,3.5,-Math.PI/2,Math.PI/2,-1.7)],rO],aO=new Z,oO=class{mass;#e=[];#t=0;constructor(){let e=td(90);iO.forEach((t,n)=>{for(let r of t)for(let t=0;t<r.length;t++){let[i,a]=r[t],[o,s]=r[Math.min(t+1,r.length-1)],[c,l]=r[Math.max(t-1,0)],u=e()*wu,d=26+e()*40;this.#e.push({home:new Z((n-2.5)*ED+i,a,0),at:new Z(Math.cos(u)*d,Math.sin(u)*d*.6+12,-30-e()*40),speed:new Z,turn:new Z(e()-.5,e()-.5,e()-.5),depth:.5+e()**2*1.1,angle:Math.atan2(s-l,o-c)-Math.PI/2,color:cd(`#ffd9a0`,`#ffffff`,K((a+4.4)/5+(e()-.5)*.22)),look:{kind:8,glow:1.1,yaw:0,pitch:0,roll:0},letter:n,late:n*.09+e()*.5})}}),this.mass=new yT(this.#e.length)}update(e,t,n,r,i){this.#t+=e.dt;let a=Math.min(e.dt,.033),{mouse:o}=e;this.mass.start();for(let s of this.#e){let{at:c,speed:l,home:u}=s,d=J(K((this.#t-.1-s.late)/1.1)),f=J(K(r*2.4-s.late*1.3)),p=e.spectrum[3+s.letter*4]*1.4+Math.sin(e.t*.6+s.letter*.8)*.22,m=34*d*(1-f);if(aO.set(u.x-c.x,u.y+p-c.y,u.z-c.z),l.addScaledVector(aO,m*a),l.multiplyScalar(Math.exp(-a*(5.2*(1-f)+.4))),f>0){aO.subVectors(n,c);let e=aO.length()+1;l.addScaledVector(aO,f*260*a/e),l.x+=-aO.y/e*f*60*a,l.y+=aO.x/e*f*60*a}let h=c.x-t.x,g=c.y-t.y,_=h*h+g*g;if(o.here&&_<60){let e=Math.exp(-_*.16),t=Math.sqrt(_)+.2,n=(14+o.speed*70)*e*a;l.x+=h/t*n+o.vx*e*a*.16,l.y+=g/t*n-o.vy*e*a*.16,l.z+=e*a*(30+o.speed*90)}if(o.charge>0){let e=Math.sqrt(_)+1.4,t=o.charge*420*a/e;l.x+=-h/e*t-g/e*t*.8,l.y+=-g/e*t+h/e*t*.8,l.z+=o.charge*24*a*Math.exp(-_*.02)}if(i>0){let e=Math.sqrt(_)+1,t=i*60*Math.exp(-e*.12);l.x+=h/e*t,l.y+=g/e*t,l.z+=s.turn.z*t*1.6}c.addScaledVector(l,a);let v=K(c.distanceTo(u)*.35);s.look.yaw=s.turn.y*v*(6+c.z*.2),s.look.pitch=s.turn.x*v*(6+c.x*.2),s.look.roll=s.angle+s.turn.z*v*(6+c.y*.2);let y=1-f*K((r-.55)*2.6);this.mass.box(c.x+Math.sin(s.look.roll)*.21*y,c.y-Math.cos(s.look.roll)*.21*y,c.z,.36*y,.42*y,s.depth*y,s.color,s.look)}this.mass.finish()}},sO=`M39 0 C91 0 91 100 39 100 C-13 100 -13 0 39 0`,cO={caps:{A:[72,`M0 100 L36 0 L72 100`,`M13 65 L59 65`],B:[58,`M0 0 L0 100 L28 100 C70 100 70 48 28 48 L0 48`,`M28 48 C60 48 60 0 28 0 L0 0`],C:[68,`M67 19 C52 -5 0 -14 0 50 C0 114 52 105 67 81`],D:[66,`M0 0 L0 100 L22 100 C81 100 81 0 22 0 L0 0`],E:[54,`M54 0 L0 0 L0 100 L54 100`,`M0 49 L43 49`],F:[52,`M52 0 L0 0 L0 100`,`M0 49 L41 49`],G:[72,`M68 18 C54 -5 0 -14 0 50 C0 115 72 112 72 66 L72 56 L42 56`],H:[64,`M0 0 L0 100`,`M64 0 L64 100`,`M0 49 L64 49`],I:[2,`M1 0 L1 100`],J:[44,`M44 0 L44 70 C44 110 4 110 0 78`],K:[60,`M0 0 L0 100`,`M58 0 L0 60`,`M22 39 L60 100`],L:[50,`M0 0 L0 100 L50 100`],M:[84,`M0 100 L0 0 L42 72 L84 0 L84 100`],N:[66,`M0 100 L0 0 L66 100 L66 0`],O:[78,sO],P:[57,`M0 100 L0 0 L28 0 C67 0 67 55 28 55 L0 55`],Q:[80,sO,`M48 74 L80 104`],R:[60,`M0 100 L0 0 L28 0 C66 0 66 52 28 52 L0 52`,`M30 52 L60 100`],S:[60,`M57 15 C45 -6 2 -7 2 25 C2 55 58 44 58 74 C58 107 12 106 0 84`],T:[70,`M0 0 L70 0`,`M35 0 L35 100`],U:[66,`M0 0 L0 62 C0 113 66 113 66 62 L66 0`],V:[72,`M0 0 L36 100 L72 0`],W:[100,`M0 0 L25 100 L50 24 L75 100 L100 0`],X:[66,`M0 0 L66 100`,`M66 0 L0 100`],Y:[68,`M0 0 L34 50 L68 0`,`M34 50 L34 100`],Z:[62,`M0 0 L62 0 L0 100 L62 100`],Ñ:[66,`M0 100 L0 0 L66 100 L66 0`,`M16 -18 C26 -30 40 -10 52 -22`],0:[62,`M31 0 C72 0 72 100 31 100 C-10 100 -10 0 31 0`],1:[24,`M0 20 L24 0 L24 100`],2:[58,`M2 24 C4 -8 56 -8 56 26 C56 52 18 66 0 100 L58 100`],3:[56,`M2 12 C16 -8 54 -4 53 24 C52 46 30 48 20 48`,`M20 48 C34 47 58 50 57 74 C56 108 10 106 0 84`],4:[62,`M46 100 L46 0 L0 70 L62 70`],5:[56,`M52 0 L8 0 L4 46 C22 32 56 38 56 68 C56 108 12 106 0 86`],6:[58,`M48 0 C16 14 0 44 0 68 C0 112 58 110 58 70 C58 34 8 34 0 68`],7:[54,`M0 0 L54 0 L18 100`],8:[58,`M29 47 C-2 42 0 0 29 0 C58 0 60 42 29 47 C-10 52 -8 100 29 100 C66 100 68 52 29 47`],9:[58,`M10 100 C42 86 58 56 58 32 C58 -12 0 -10 0 30 C0 66 50 66 58 32`]},hand:{T:[80,`M0 7 C20 -4 52 12 82 0`,`M43 5 C38 36 37 70 42 101`],a:[48,`M43 58 C32 42 0 46 0 76 C0 108 38 106 43 62`,`M43 50 C42 72 42 84 45 93 C47 100 52 101 57 97`],b:[44,`M2 4 C0 36 0 70 2 98`,`M2 72 C8 40 46 44 45 75 C44 106 8 108 2 86`],c:[40,`M40 58 C28 42 0 50 0 76 C0 106 30 106 41 90`],d:[48,`M43 62 C34 42 0 46 0 76 C0 108 38 106 43 66`,`M46 2 C43 36 42 70 45 91 C47 100 52 101 57 96`],e:[42,`M2 78 C20 78 42 72 40 60 C36 42 0 46 0 78 C0 108 32 106 43 90`],f:[32,`M40 10 C30 -4 16 4 15 26 C14 52 15 78 14 101`,`M0 52 C10 50 22 50 32 48`],g:[46,`M43 58 C32 42 0 46 0 74 C0 104 38 102 43 62`,`M43 50 C44 86 46 116 36 130 C24 144 4 140 2 126`],h:[44,`M2 2 C0 36 0 70 2 100`,`M2 72 C12 44 42 40 42 68 C42 82 40 92 43 101`],i:[6,`M3 50 C2 68 1 84 4 101`,`M4 28 L5 30`],k:[42,`M2 2 C0 36 0 70 2 100`,`M38 48 C28 60 14 68 4 74 C18 78 28 88 42 101`],l:[10,`M4 1 C1 36 0 70 3 90 C5 100 10 101 15 97`],m:[76,`M1 50 C2 68 2 84 2 100`,`M2 72 C10 44 37 40 38 66 C38 80 38 90 38 100`,`M38 72 C46 44 74 40 75 66 C76 80 74 92 78 101`],n:[44,`M1 50 C2 68 2 84 2 100`,`M2 72 C12 44 42 40 42 68 C42 82 40 92 43 101`],o:[44,`M22 48 C-8 48 -8 102 22 102 C52 102 52 48 22 48`],p:[44,`M2 50 C0 80 1 112 2 138`,`M2 70 C10 42 46 44 45 75 C44 106 8 106 2 84`],r:[28,`M1 50 C2 68 2 84 2 100`,`M2 74 C8 52 18 46 30 52`],s:[36,`M34 56 C24 42 2 48 5 62 C8 76 36 72 35 88 C32 106 8 104 0 92`],t:[32,`M15 18 C13 44 11 74 14 90 C16 102 26 102 33 95`,`M0 50 C10 49 22 49 32 47`],u:[46,`M1 50 C0 74 0 100 20 101 C36 101 43 78 43 50`,`M43 50 C42 72 42 84 45 93 C47 100 52 101 57 97`],v:[42,`M0 50 C8 68 14 86 20 101 C28 86 36 68 42 48`],w:[70,`M0 50 C5 70 10 88 17 101 C24 86 30 72 36 58 C41 74 46 90 53 101 C60 84 66 66 70 47`],x:[42,`M2 50 C14 66 28 86 42 101`,`M40 49 C28 66 14 86 0 101`],y:[44,`M1 50 C2 74 6 92 20 92 C34 92 42 72 43 50`,`M43 50 C44 84 46 114 34 130 C22 142 6 138 2 126`]}},lO=`M-6 6 L10 -12`,uO={Á:`A`,É:`E`,Í:`I`,Ó:`O`,Ú:`U`,á:`a`,é:`e`,í:`i`,ó:`o`,ú:`u`};function dO(e,t){let n=[],r=0,i=0,a=0,o=(e,t,o=!0)=>{o&&(a+=Math.hypot(e-r,t-i)),n.push({x:r=e,y:i=t,at:a})};for(let[,t,n]of e.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)){let e=(n.match(/-?(?:\d+\.?\d*|\.\d+)/g)??[]).map(Number);if(t===`M`||t===`L`)for(let n=0;n<e.length;n+=2)o(e[n],e[n+1],t===`L`||n>0);else if(t===`C`)for(let t=0;t<e.length;t+=6){let[n,a]=[r,i],[s,c,l,u,d,f]=e.slice(t,t+6);for(let e=1;e<=64;e++){let t=e/64,r=1-t,[i,p,m,h]=[r*r*r,3*r*r*t,3*r*t*t,t*t*t];o(i*n+p*s+m*l+h*d,i*a+p*c+m*u+h*f)}}else throw Error(`trace() cannot draw "${t}"`)}let s=Math.max(1,Math.round(a/t)),c=1;return Array.from({length:s+1},(e,t)=>{let r=a*t/s;for(;c<n.length-1&&n[c].at<r;)c++;let[i,o]=[n[c-1],n[c]],l=o.at>i.at?Math.min(1,(r-i.at)/(o.at-i.at)):1;return{x:i.x+(o.x-i.x)*l,y:i.y+(o.y-i.y)*l}})}function fO(e,t,n=1){let r=[],i=-1,a=-1;for(let o of e){let{track:e=20,space:s=46,tall:c=1,arch:l=0}=o,u=cO[o.alphabet],d=e=>{let t=u[e]??u[uO[e]];if(!t)return null;if(!(e in uO)||u[e])return t;let n=lO.replace(/(-?\d+) (-?\d+)/g,(e,n,r)=>`${+n+t[0]/2} ${+r+(o.alphabet===`caps`?-14:32)}`);return[...t,n]},f=-e;for(let t of o.text)f+=t===` `?s:(d(t)?.[0]??0)+e;let p=o.width*t.w/f,m=0,h=!0;for(let u of o.text){if(u===` `){m+=s,h=!0;continue}let g=d(u);if(!g){console.warn(`The ${o.alphabet} alphabet has no "${u}"`);continue}h&&i++,h=!1,a++;let[_,...v]=g;for(let e of v){let s=dO(e,n/p).map(e=>{let n=(m+e.x)/f,r=l*t.h*(1-(n*2-1)**2);return{x:o.x*t.w+(m+e.x)*p,y:o.y*t.h+(e.y-100)*p*c-r,angle:0}});r.push(pO(s,i,a))}m+=_+e}}return r.forEach(e=>e.order=e.letter/Math.max(1,a)),r}function pO(e,t=0,n=0){let r=0;return e.forEach((t,n)=>{let i=e[Math.max(0,n-1)],a=e[Math.min(e.length-1,n+1)];t.angle=Math.atan2(a.y-i.y,a.x-i.x),n&&(r+=Math.hypot(t.x-i.x,t.y-i.y))}),{points:e,length:r,word:t,letter:n,order:0}}function mO(e,t,n){let r=e.reduce((e,t)=>e+t.length,0),i=[],a=0;for(let o of e){let e=Math.ceil(a/r*t);a+=o.length;let s=Math.ceil(a/r*t-1e-6);for(let r=e;r<s;r++){let a=(r+.5-e)/Math.max(1,s-e),c=a*(o.points.length-1),l=o.points[Math.floor(c)],u=o.points[Math.min(o.points.length-1,Math.floor(c)+1)],d=c%1,f={x:l.x+(u.x-l.x)*d,y:l.y+(u.y-l.y)*d,z:0,s:r/t,angle:l.angle,order:o.order,own:a,kind:0};n?.(f,{x:-Math.sin(l.angle),y:Math.cos(l.angle)},r),i.push(f)}}return i}var hO={w:8.8,h:4.3};function gO(e,t){let n=e[e.length-1];return e.slice(0,-1).flatMap((n,r)=>Array.from({length:t},(i,a)=>({x:q(n.x,e[r+1].x,a/t),y:q(n.y,e[r+1].y,a/t)}))).concat({x:n.x,y:n.y})}function _O(e,t,n,r={}){let i={...cO[t],...r},a=[],o=-1;for(let{text:t,x:r,y:s,size:c,track:l=22,space:u=50,wide:d=1}of e){let e=c/100,f=0;for(let p of t){let t=i[p];if(!t){f+=u;continue}o++;let[m,...h]=t;h.forEach((t,i)=>{let l=Math.max(1,Math.floor(.06*c/n)),u=gO(dO(t,n/e*l),l);a.push({letter:o,order:0,part:i,dots:u.map((t,n)=>{let i=u[Math.max(0,n-1)],a=u[Math.min(u.length-1,n+1)];return{x:r+(f+t.x)*e*d,y:s+(100-t.y)*e,angle:Math.atan2(i.y-a.y,(a.x-i.x)*d),s:n/(u.length-1)}})})}),f+=m+l}}return a.forEach(e=>e.order=e.letter/Math.max(1,o)),a}function vO(e,t,n=22,r=50,i={}){let a={...cO[t],...i};return([...e].reduce((e,t)=>e+(a[t]?.[0]??r-n)+n,0)-n)/100}var yO=class{x=0;y=0;z=0;vx=0;vy=0;vz=0;step(e,t,n){let r=Math.ceil(e/.017),i=e/r;for(let e=0;e<r;e++){let e=Math.exp(-n*i);this.vx=(this.vx-this.x*t*i)*e,this.vy=(this.vy-this.y*t*i)*e,this.vz=(this.vz-this.z*t*i)*e,this.x+=this.vx*i,this.y+=this.vy*i,this.z+=this.vz*i}}touch(e,t,n,r,i=1){if(!e.here&&!e.burst)return;let a=t+this.x-e.hand.x,o=n+this.y-e.hand.y,s=a*a+o*o,c=r*r*(1+e.charge*5+(e.burst>0?5:0));if(s>c*6)return;let l=Math.exp(-s/c),u=Math.sqrt(s)+.12,d=l*e.dt*i;this.vx+=(K(e.vx,-30,30)*3.4+a/u*(7-e.charge*60))*d,this.vy+=(K(e.vy,-30,30)*3.4+o/u*(7-e.charge*60))*d,this.vz+=(10+Math.min(30,Math.hypot(e.vx,e.vy))*1.6)*d,e.burst>0&&(this.vx+=a/u*l*e.burst*9*i,this.vy+=o/u*l*e.burst*9*i,this.vz+=l*e.burst*7*i)}},bO={T:[78,`M0 12 C16 -4 50 14 80 0`,`M44 6 C40 40 40 66 38 80 C35 104 14 104 8 90`],L:[66,`M34 0 C12 -4 10 24 13 50 C16 78 16 100 2 96 C14 88 36 108 66 88`],S:[58,`M50 16 C42 -8 6 -4 8 24 C10 50 50 46 50 74 C50 104 12 106 2 86`],h:[48,`M2 0 C-2 40 2 70 2 100`,`M2 74 C10 44 42 42 41 70 C40 90 42 102 56 94`],e:[48,`M4 78 C22 80 44 70 41 58 C36 42 2 46 2 78 C2 108 38 106 52 86`],a:[54,`M44 56 C30 42 0 48 0 76 C0 106 40 104 44 60`,`M44 50 C42 72 42 100 60 94`],t:[42,`M0 50 C12 46 26 52 38 46`,`M18 14 C14 44 10 74 14 90 C18 104 34 102 44 90`]},xO=new Z,SO=new Z,CO=new Z,wO=new Z,TO=new Z,EO=({dots:e,part:t},n)=>e.map(({x:e,y:r,s:i})=>({at:new Z(e,r,t*n*1.5+Math.sin(i*Math.PI)*n*.6),r:n}));function ek(e,t){let n=[],r=[];e.forEach(({at:i,r:a},o)=>{CO.subVectors(e[Math.min(e.length-1,o+1)].at,e[Math.max(0,o-1)].at).normalize(),wO.set(-CO.y,CO.x,0).normalize(),TO.crossVectors(CO,wO);let s=o/(e.length-1),c=t.some(e=>Math.abs(s-e)<.014)?1.36:1;for(let t=0;t<12;t++){let s=t/12*wu;if(xO.copy(i).addScaledVector(wO,Math.cos(s)*a*c).addScaledVector(TO,Math.sin(s)*a*c),n.push(xO.x,xO.y,xO.z),o===e.length-1)continue;let l=o*12,u=(t+1)%12;r.push(l+t,l+12+t,l+u,l+u,l+12+t,l+12+u)}});let i=new c3;return i.setAttribute(`position`,new x4(n,3)),i.setIndex(r),i.computeVertexNormals(),i}var tk=[.05,.42,.79];function nk(e,t,n,r){let i=n[0]-t[0],a=n[1]-t[1],o=Math.hypot(i,a),s=(i*(t[0]+n[0])+a*(t[1]+n[1]))/2-r*o,c=e.map(([e,t])=>e*i+t*a-s),l=[];return e.forEach((t,n)=>{let r=(n+1)%e.length;if(c[n]<=0&&l.push(t),c[n]<=0!=c[r]<=0){let i=c[n]/(c[n]-c[r]);l.push([t[0]+(e[r][0]-t[0])*i,t[1]+(e[r][1]-t[1])*i])}}),l}function rk(e,t,n,r){let i=[[e-n/2,t],[e+n/2,t]],a=t+r-n*.86;for(let t=0;t<=5;t++){let r=t/5*(Math.PI/3);i.push([e-n/2+Math.cos(r)*n,a+Math.sin(r)*n])}for(let t=4;t>=0;t--){let r=t/5*(Math.PI/3);i.push([e+n/2-Math.cos(r)*n,a+Math.sin(r)*n])}return i}var ik=[`#ffd45a`,`#ffe9a8`,`#ffb53a`,`#fff4d6`],ak=[[`#123fae`,`#1a5cc0`,`#0b2a80`,`#2878c4`,`#3a2a98`],[`#a31542`,`#bc2048`,`#7a0f3c`,`#c43a48`,`#5a1450`]],ok={E:[`####`,`#...`,`#...`,`###.`,`#...`,`#...`,`####`],L:[`#...`,`#...`,`#...`,`#...`,`#...`,`#...`,`####`],B:[`####.`,`#...#`,`#...#`,`####.`,`#...#`,`#...#`,`####.`],A:[`.###.`,`#...#`,`#...#`,`#####`,`#...#`,`#...#`,`#...#`],R:[`####.`,`#...#`,`#...#`,`####.`,`#.#..`,`#..#.`,`#...#`],I:[`#`,`#`,`#`,`#`,`#`,`#`,`#`],O:[`.###.`,`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`.###.`]},sk=[`#fff0cc`,`#ffe2a4`,`#fff6e2`,`#ffcf5a`,`#ffe9b8`,`#ffd884`,`#c8f0e4`,`#ffc49a`],ck=[`#fff6e4`,`#ff5a5c`,`#3fb8d0`,`#ffd24a`,`#ffffff`,`#5a78e0`],lk=new Z,uk=new Z,dk=[`#fff2da`,`#ffc890`,`#ffe6bc`,`#ff9a74`,`#fff8ea`,`#f7b46a`,`#ffdcc0`,`#f2785c`,`#ffeccc`],fk=[98,`M0 4 C8 38 16 72 25 100 C34 74 42 50 49 26 C56 52 64 76 73 100 C82 70 91 38 98 2`],pk=new Z,mk=new Z,hk=new Z,gk=()=>new r8({glslVersion:p0,side:2,uniforms:{time:aT.time,zenith:aT.zenith,hot:aT.hot},vertexShader:`
out vec3 vN, vSeen, vCloth; out vec2 vAt; out float vSeed;
void main() {
  mat3 m = mat3(instanceMatrix);
  vec3 size = vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2]));
  vec4 seen = modelViewMatrix * instanceMatrix * vec4(position, 1.);
  vN = normalMatrix * (m * (normal / max(size, vec3(1e-6))));
  vAt = vec2(atan(position.z, position.x) / 6.28318 * 8., .5 - position.y);
  vCloth = instanceColor; vSeed = fract(float(gl_InstanceID) * .618);
  vSeen = seen.xyz;
  gl_Position = projectionMatrix * seen;
}`,fragmentShader:`
in vec3 vN, vSeen, vCloth; in vec2 vAt; in float vSeed; out vec4 pixel;
uniform float time; uniform vec3 zenith, hot;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec3 v = normalize(vSeen), n = normalize(vN);
  if (n.y < 0. && !gl_FrontFacing) n = -n;
  bool under = dot(n, -v) < 0.;
  float sun = max(dot(n, normalize(vec3(.75, .55, .35))), 0.);
  float rib = abs(fract(vAt.x) - .5) * 2.;
  float lane = floor(vAt.x * 5.);
  float drop = fract(vAt.y * 1.2 - time * (.25 + hash(vec2(lane, vSeed)) * .5) + hash(vec2(lane, vSeed + 3.)));
  float run = smoothstep(.75, .95, drop) * step(.62, hash(vec2(lane, vSeed + 7.)));
  vec3 c = vCloth * (.42 + sun * 1.15);
  c *= mix(1.12, .82, smoothstep(.1, .9, rib));
  c = mix(c, vCloth * .3, smoothstep(.84, .95, rib) * .85);
  c = mix(c, vCloth * .35, smoothstep(.87, .93, vAt.y));
  vec3 r = reflect(v, n);
  float gloss = pow(max(dot(r, normalize(vec3(.6, .62, .5))), 0.), 14.);
  c += vec3(1., .74, .6) * gloss * .32;
  c += zenith * pow(1. - abs(dot(n, v)), 3.) * .35 + zenith * max(r.y, 0.) * .05;
  c += vec3(1., .9, .84) * run * (.12 + sun * .3);
  if (under) c = vCloth * .2;
  pixel = vec4(c, 1.);
}`}),_k=[`#a80f2c`,`#8c0f30`,`#b81a30`,`#6a1648`,`#a01230`,`#7c1238`,`#4a1a58`,`#b81a30`,`#8c0f30`,`#d8641a`],vk=new Z,yk=new Z,bk=new Z,xk={directionless:function(){let e=td(12),t=_O([`RAIN`,`CITY`].map((e,t)=>({text:e,x:-4.3,y:t?-2:.34,size:1.6,wide:1.42,track:34})),`caps`,.27).flatMap(({dots:t,order:n},r)=>t.map(({x:t,y:i},a)=>({x:t+(e()-.5)*.05,y:i+(e()-.5)*.05,z:e()*.12-i*.12,order:n,late:e(),turn:e()*wu,size:.46+e()**1.5*.24,cloth:_k[(r*3+a*7)%_k.length],tiltX:(e()-.5)*1.1,tiltY:1.5+e()*.7,open:0,speed:0,give:new yO}))),n=gk(),r=new yT(t.length,!0,!0,function(){let e=[],t=[];for(let n=0;n<=6;n++){let r=n/6,i=r*1.3;for(let a=0;a<=32;a++){let o=Math.sin(a/32*8*Math.PI)**2*r*r,s=.5*Math.sin(i)/Math.sin(1.3),c=a/32*wu,l=.5-(1-Math.cos(i))/(1-Math.cos(1.3))+o*.2;if(e.push(Math.cos(c)*s*(1-o*.12),l,Math.sin(c)*s*(1-o*.12)),n===6||a===32)continue;let u=n*33+a;t.push(u,u+1,u+32+1,u+1,u+32+2,u+32+1)}}let n=new c3;return n.setAttribute(`position`,new x4(e,3)),n.setIndex(t),n.computeVertexNormals(),n}());r.mesh.material=n;let i=new yT(t.length*3+90),a=Array.from({length:80},()=>({on:Math.floor(e()*t.length),at:e(),speed:.7+e()*.6,side:e()-.5})),o=new r2;o.add(r.mesh,i.mesh);let s=0;return{group:o,update(e,n){for(let e of[r,i])e.start();s+=(K(n.vx*.03,-.5,.5)-s)*Math.min(1,n.dt*4);for(let a of t){let t=+(n.show>a.order*.5+a.late*.3);a.speed+=(t-a.open)*190*n.dt,a.speed*=Math.exp(-n.dt*13),a.open=K(a.open+a.speed*n.dt,0,1.25),a.give.touch(n,a.x,a.y,.55),a.give.step(n.dt,90,7);let{give:o,open:c}=a,l=e.spectrum[2+Math.floor(a.order*24)]*.16,u=Math.sin(n.t*1.3+a.turn)*.018+l,d=a.x+o.x,f=a.y+o.y+u+(1-K(c))*-.3,p=a.z+o.z*.5+l,m=a.tiltX*.6+.12+s+o.vx*.09+Math.sin(n.t*.7+a.turn)*.07,h=a.tiltY+o.vy*.09,g=1-K(c),_=a.size*q(.46,.95,g);yk.set(m,h,.85).normalize(),bk.copy(yk),yk.multiplyScalar(_),vk.set(d,f-_*.4,p),yk.add(vk);let v=Math.max(.12,c)*a.size*J(K(n.show*6));r.bone(vk,yk,v,v,a.cloth),vk.copy(yk).addScaledVector(bk,a.size*.14),i.bone(yk,vk,.022,.022,`#ffd9a0`),vk.copy(yk).addScaledVector(bk,-a.size*1.05),i.bone(vk,yk,.02,.02,`#f0c8a0`),i.box(vk.x+.02,vk.y-.02,vk.z,.06,.028,.028,`#f0c8a0`)}i.part(1);for(let e of a){let r=t[e.on],a=ed(e.at+n.t*e.speed,1),o=K(a/.55),s=K((a-.55)/.45),c=r.x+(a>.55?e.side*s*.5:(1-o)*-.35),l=r.y+(a>.55?Math.sin(s*Math.PI)*.2:(1-o)*2.2),u=.028*n.show*(1-s*.6);i.box(c,l,r.z+.24,u,u*(a>.55?1:7),u,`#d4ecff`,{kind:2,glow:.8})}for(let e of[r,i])e.finish()},destroy(){n.dispose();for(let e of[r,i])e.destroy()}}},poupi:function(){let e=td(31),t=_O([{text:`The`,x:-3.9,y:1.15,size:1.5,track:30},{text:`Wilds`,x:-4.2,y:-1.85,size:2.75,track:20}],`hand`,.021,{W:fk}).flatMap(({dots:t,letter:n,order:r})=>t.flatMap(({x:t,y:i,angle:a},o)=>{let s=n<3?.045:.105,c=(e()-.5)*2*s,l=e();return[{x:t-Math.sin(a)*c,y:i+Math.cos(a)*c,z:(l-.5)*.24,long:s*(2.1+e()*2.2)*(o%6?1:1.5),lean:(e()-.5)*.7,color:o%6==0?`#ffe08a`:cd(cd(`#1c6a38`,`#4a9c38`,e()),`#d8ec5c`,l**1.4),grow:r*.45+e()*.3}]})),n=new Map,r=t.map(({x:e,y:t})=>{let r=`${Math.round(e/.22)},${Math.round(t/.22)}`,i=n.get(r);return i||n.set(r,i={x:e,y:t,give:new yO}),i}),i=new yT(t.length*2),a=new yT(40),o=new r2;o.add(i.mesh,a.mesh);let s=0,c=0;return{group:o,update(e,o){i.start(),a.start();let l=o.dt*(.95+e.level*.4);c+=l,s+=l*nD(.3)*.62;let u=ed(s,24)-6,d=aT.wind.value.x;for(let{x:e,y:t,give:r}of n.values()){r.touch(o,e,t,.42,.7);let n=(e-u)**2+(t- -1.92-.4)**2*2;n<1&&(r.vx+=Math.exp(-n*5)*26*o.dt),r.step(o.dt,70,5)}for(let[n,a]of t.entries()){let{give:t}=r[n],s=J(K((o.show*1.05-a.grow)/.26));if(s<=0)continue;let c=Math.sin(o.t*1.5-a.x*.9+a.y*.4)*.16+d*.3+.1,l=e.spectrum[3+Math.floor(K((a.x+4.5)/9)*26)]*.5,u=a.long*s*(1+l),f=K(a.lean+c+t.x*3.4,-1.6,1.6),p=t.z*.7;pk.set(a.x+t.x*.25,a.y-u*.45+t.y*.25,a.z),mk.set(pk.x+f*u*.2,pk.y+u*.52,a.z+p*.4),hk.set(mk.x+f*u*.5,mk.y+u*(.5-Math.abs(f)*.16),a.z+p);let m=.042*q(.5,1,s);i.bone(pk,mk,m,m,a.color),i.bone(mk,hk,m,m,a.color,{taper:.2})}if(Math.abs(u)<5.4){let t=J(K((5.4-Math.abs(u))*1.4))*o.show;t>.02&&rD(a,u,-1.92,-.34,Math.PI/2,.62*t,c,`#d8843a`,e.pointerX*.4)}i.finish(),a.finish()},destroy:()=>[i,a].forEach(e=>e.destroy())}},"macleod-jazz":function(){let e=td(7),t=_O([{text:`The`,x:-4.2,y:.95,size:1.15,track:14},{text:`Late Set`,x:-4.3,y:-1.75,size:1.78,track:12,space:40}],`hand`,.045,bO),n=new r8({glslVersion:p0,side:2,uniforms:{time:aT.time,hot:aT.hot},vertexShader:`
out vec3 vN, vSeen;
void main() {
  vec4 at = vec4(position, 1.); vec3 n = normal;
#ifdef USE_INSTANCING
  mat3 m = mat3(instanceMatrix);
  n = m * (n / max(vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])), vec3(1e-6)));
  at = instanceMatrix * at;
#endif
  vec4 seen = modelViewMatrix * at;
  vN = normalMatrix * n; vSeen = seen.xyz;
  gl_Position = projectionMatrix * seen;
}`,fragmentShader:`
in vec3 vN, vSeen; out vec4 pixel;
uniform float time; uniform vec3 hot;
void main() {
  vec3 v = normalize(vSeen), n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 r = reflect(v, n);
  float up = r.y + r.x * .22 + sin(r.x * 5. + time * .5) * .05;
  vec3 c = mix(vec3(.1, .025, .01), vec3(.5, .15, .02), smoothstep(-.95, -.3, up));
  c = mix(c, vec3(.95, .5, .08), smoothstep(-.3, -.06, up));
  c = mix(c, vec3(.13, .03, .012), smoothstep(-.02, .1, up));
  c = mix(c, vec3(.62, .25, .035), smoothstep(.2, .42, up));
  c = mix(c, vec3(1., .66, .16), smoothstep(.42, .6, up));
  c = mix(c, vec3(1., .94, .72), smoothstep(.74, .84, up));
  c += vec3(1., .9, .7) * pow(max(dot(r, normalize(vec3(.7, .55, .5))), 0.), 40.);
  c += hot * pow(1. - abs(dot(n, v)), 3.) * .5;
  if (!gl_FrontFacing) c = mix(c, vec3(.75, .28, .05), .35) * .85;
  pixel = vec4(c, 1.);
}`}),r=new r2,i=Math.max(...t.map(e=>e.letter))+1,a=Array.from({length:i},(a,o)=>{let s=t.filter(e=>e.letter===o),c=s.flatMap(e=>e.dots.map(e=>e.x)),l=s.flatMap(e=>e.dots.map(e=>e.y)),u=(Math.min(...c)+Math.max(...c))/2,d=(Math.min(...l)+Math.max(...l))/2,f=new r2,p=o<3,m=s.map(e=>{let t=new d6(ek(EO({...e,dots:e.dots.map(e=>({...e,x:e.x-u,y:e.y-d}))},p?.08296:.122),[.02,.3,.34,.72,.97]),n);return f.add(t),t});return r.add(f),{holder:f,meshes:m,cx:u,cy:d,give:new yO,spin:e()*2-1,order:o/i,level:0,small:p}}),o=new yT(80,!0,!0,new bb(.5,.5,1,14)),s=new yT(24,!0,!0,new bb(.5,.5,1,18));s.mesh.material=n;let c=function(){let e=[],t=(t,n,r=0,i=.085)=>e.push({at:new Z(t,n,r),r:i});for(let e=0;e<=12;e++){let n=e/12;t(-1.95+n*.7,1.02+J(n)*.36)}for(let e=1;e<=26;e++)t(-1.25+e/26*3.2,1.38);for(let e=1;e<=30;e++){let n=e/30;t(1.95+Math.sin(n*1.1)*1.75,1.38,(1-Math.cos(n*1.1))*1.5,.085*(1+n*1.3)+.6*n**5.5)}return e}(),l=c[c.length-1].at,u=new r2,d=[new d6(ek(c,[.02,.2,.42,.62]),n),new d6(ek(function(){let e=[];for(let t=0;t<=48;t++){let n=t/48,r=K((n-.35)/.3)*Math.PI,i=n<.35?n/.35:n>.65?(1-n)/.35:1;e.push({at:new Z(.2-i*1.25-Math.sin(r)*.24,.98-Math.cos(r)*.24+.05,.05),r:.06})}return e}(),[.12,.3,.7,.88]),n)];u.add(...d),r.add(u,s.mesh);let f=new yO,p=[0,0,0],m=0,h=new yT(80);r.add(h.mesh,o.mesh);let g=[],_=0,v=-1;return{group:r,update(t,n){h.start(),o.start(),s.start(),_-=n.dt;let r=t.beats!==v;v=t.beats,a.forEach((e,r)=>{let{give:i,holder:a}=e,o=J(K((n.show*1.1-e.order*.45)/.55));i.touch(n,e.cx,e.cy,.75,.55),i.step(n.dt,60,4.2);let s=t.spectrum[3+r*3];e.level+=(s-e.level)*Math.min(1,n.dt*12);let c=Math.sin(n.t*.9+r*.8),l=1-o;a.position.set(e.cx+i.x*.7-l*2.4,e.cy+i.y*.7+c*.025+l*l*3,i.z*.4+l*3),a.rotation.set(-i.y*.9-e.level*.16+l*1.6,i.x*1.1+c*.07+l*3.4*e.spin,-i.x*.35+Math.sin(n.t*.7+r)*.018+l*1.4),a.scale.setScalar(Math.max(.001,o)),a.updateMatrix()});let i=J(K((n.show*1.1-.25)/.6));if(f.touch(n,1.2,1.3,1,.5),f.step(n.dt,70,5),m+=(t.bass-m)*Math.min(1,n.dt*10),u.position.set(f.x*.6+(1-i)*5,f.y*.6+(1-i)*2.4,f.z*.4),u.rotation.set(-f.y*.5,f.x*.6+(1-i)*1.6,Math.sin(n.t*.8)*.012-f.x*.2+m*.03),u.scale.setScalar(Math.max(.001,i)),u.updateMatrix(),i>.01&&tk.forEach((e,r)=>{let a=K(t.spectrum[6+r*7]*1.7+Math.max(0,Math.sin(n.t*1.7+r*2.1))*.25);p[r]+=(a-p[r])*Math.min(1,n.dt*18);let c=1.98-p[r]*.17,l=(t,n,r,a,o)=>{xO.set(e,n,.03).applyMatrix4(u.matrix),SO.set(e,r,.03).applyMatrix4(u.matrix),t.bone(xO,SO,a*i,a*i,o,{kind:8})};l(s,.82,1.66,.3,`#ffffff`),l(s,1.62,1.7,.35,`#ffffff`),l(s,.78,.88,.35,`#ffffff`),l(s,1.7,c,.085,`#ffffff`),l(s,c,c+.05,.25,`#ffffff`),l(o,c+.05,c+.09,.2,`#fff2e0`)}),n.show>.95&&g.length<60&&(r||_<0)){_=.34,xO.copy(l).applyMatrix4(u.matrix);for(let t=0;t<(r?5:2);t++)g.push({at:xO.clone(),speed:new Z(1.2+e(),e()*.9-.2,.8+e()),life:1.5+e()*.7,size:.05*(.7+e()*.7)})}h.part(1);for(let e=g.length-1;e>=0;e--){let t=g[e];if(t.life-=n.dt,t.life<=0){g.splice(e,1);continue}t.speed.multiplyScalar(Math.exp(-n.dt*1.1)),t.speed.y+=n.dt*.35,t.at.addScaledVector(t.speed,n.dt);let r=t.size*J(K(t.life*1.5))*J(K((2.2-t.life)*5+.3));h.box(t.at.x,t.at.y,t.at.z,r,r,r,`#ffe49a`,{kind:2,glow:1.3,roll:t.life*3,yaw:t.life*2})}h.finish(),o.finish(),s.finish()},destroy(){h.destroy(),o.destroy(),s.destroy();for(let e of d)e.geometry.dispose();n.dispose();for(let{meshes:e}of a)for(let t of e)t.geometry.dispose()}}},goldberg:function(){let e=td(64),t=new r2,n=new yT(420),r=[];for(let[e,t]of[...`THE`].entries())r.push({char:t,cx:-3.75+e*.86,y:1.02,w:.74,h:1.18,order:e/9});for(let[e,t]of[...`ORRERY`].entries())r.push({char:t,cx:-3.55+e*1.44,y:-2,w:1.26,h:2.72,order:(e+3)/9});let i=[],a=[],o=[],s=[],c=new Q;r.forEach(({char:t,cx:n,y:r,w:l,h:u,order:d},f)=>{let p=rk(n,r,l,u),m=u*.6,h=_O([{text:t,x:0,y:0,size:1}],`caps`,.02),g=h.flatMap(e=>e.dots.map(e=>e.x)),_=Math.min(...g),v=Math.max(.3,Math.max(...g)-_),y=l*.19,b=l*.62,x=b/v,S=h.map(e=>e.dots.map(e=>((e,t)=>[n-b/2+(e-_)*x,r+u*.1+t*m])(e.x,e.y))),C=S.flat(),w=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),T=e=>Math.min(...C.map(t=>w(e,t))),E=[];for(let e of S){let t=1/0;e.forEach((n,r)=>{(t+=r?w(n,e[r-1]):0)<y*1.25&&r<e.length-1||E.some(e=>e.gold&&w(e.p,n)<y*.62)||(E.push({p:n,gold:!0}),t=0)})}let D=E.slice();for(let{p:e}of D)for(let t=0;t<12;t++){let n=t/12*Math.PI*2,r=[e[0]+Math.cos(n)*y,e[1]+Math.sin(n)*y];T(r)>y*.9&&E.every(e=>e.gold||w(e.p,r)>y*.8)&&E.push({p:r,gold:!1})}for(let t=0;t<160;t++){let t=[n+(e()-.5)*l,r+e()*u];T(t)>y*1.3&&E.every(e=>w(e.p,t)>y*1.35)&&E.push({p:t,gold:!1})}let O=ak[f%ak.length];for(let t of E){let n=p;for(let e of E)e!==t&&n.length&&(n=nk(n,t.p,e.p,t.gold===e.gold?.006:.013));if(n.length<3)continue;let r=n.reduce((e,t)=>e+t[0],0)/n.length,l=n.reduce((e,t)=>e+t[1],0)/n.length,u=t.gold?ik:O;c.set(u[Math.floor(e()*u.length)]);let f=[e(),d,e(),t.gold?1:e()*.99];for(let e=1;e<n.length-1;e++)for(let t of[n[0],n[e],n[e+1]])i.push(t[0],t[1],.06),a.push(r,l,.06),o.push(c.r,c.g,c.b),s.push(...f)}});let l=new c3;l.setAttribute(`position`,new x4(i,3)),l.setAttribute(`middle`,new x4(a,3)),l.setAttribute(`tint`,new x4(o,3)),l.setAttribute(`chance`,new x4(s,4));let u={show:{value:0},blast:{value:0},grip:{value:0},hand:{value:new Z},rush:{value:new rv},level:{value:0},bass:{value:0},sun:{value:new Q(`#fff0d0`)},time:aT.time,hole:aT.hole},d=new r8({glslVersion:p0,vertexShader:`
in vec3 middle, tint; in vec4 chance;
uniform float show, time, blast, grip; uniform vec3 hand; uniform vec2 rush;
out vec3 vTint, vNormal2, vSeen; out vec2 vAt; out float vChance, vGold;
mat3 turn(vec3 a) {
  vec3 c = cos(a), s = sin(a);
  return mat3(c.z, s.z, 0., -s.z, c.z, 0., 0., 0., 1.) * mat3(c.y, 0., -s.y, 0., 1., 0., s.y, 0., c.y) * mat3(1., 0., 0., 0., c.x, s.x, 0., -s.x, c.x);
}
void main() {
  float come = clamp((show * 1.1 - chance.y * .5 - chance.x * .2) / .4, 0., 1.);
  float away = pow(1. - come, 2.2);
  vec2 off = middle.xy - hand.xy;
  float near = exp(-dot(off, off) * 2.6) * hand.z;
  float wide = exp(-dot(off, off) * .7);
  vec3 dir = vec3(normalize(off + .001), .8);
  vec3 spin = vec3(-off.y, off.x, 0.) * near * 2.2 + vec3(-rush.y, rush.x, 0.) * near * .09
    + (chance.zwx - .5) * (away * 9. + wide * blast * 3.)
    + vec3(sin(time * .7 + chance.x * 40.), cos(time * .6 + chance.z * 40.), 0.) * .035;
  vec3 p = turn(spin) * (position - middle) + middle;
  p += dir * wide * blast * .8 + vec3(0., 0., near * (.16 + length(rush) * .012));
  p.xy -= off * wide * grip * .34;
  p += ((chance.zwx - .5) * vec3(5., 4., 3.) + vec3(0., 0., 4.)) * away;
  vec4 seen = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * seen;
  vTint = tint; vNormal2 = normalMatrix * turn(spin) * vec3((chance.xz - .5) * .3, 1.);
  vSeen = seen.xyz; vAt = position.xy; vChance = chance.x; vGold = chance.w > .999 ? 1. : 0.;
}`,fragmentShader:`
in vec3 vTint, vNormal2, vSeen; in vec2 vAt; in float vChance, vGold; out vec4 pixel;
uniform float time, level, bass; uniform vec3 hole, sun;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float lump(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec3 n = normalize(vNormal2), v = normalize(vSeen);
  float seeds = lump(vAt * vec2(9., 5.) + vChance * 40.) * .6 + lump(vAt * 24. + vChance * 9.) * .4;
  // The sun wanders behind the wall: it warms one window after the other.
  float beam = exp(-pow((vAt.x + vAt.y * .35 - sin(time * .16) * 4.6) * .55, 2.));
  float play = .75 + .25 * sin(time * (1. + vChance) + vChance * 50.);
  vec3 c = vTint * (.42 + seeds * .5) * (1. + beam * .9 + bass * .35 + play * level * .8);
  c = mix(c, vTint * 1.5 + .06, vGold * .55);
  c += vTint * vTint * beam * .5;
  float glint = pow(max(dot(reflect(v, n * sign(-dot(v, n))), normalize(vec3(.75, .5, .45))), 0.), 24.);
  c += sun * glint * .7;
  pixel = vec4(c, 1.);
}`,uniforms:u,side:2}),f=new d6(l,d);f.frustumCulled=!1,t.add(f,n.mesh);let p=new Z,m=new Z,h=0;return{group:t,update(e,t){n.start();for(let{cx:e,y:i,w:a,h:o,order:s}of r){let r=K((t.show*1.1-s*.45)/.3),c=rk(e,i,a*1.05,o*1.02),l=c.length;c.forEach((e,t)=>{let a=c[(t+1)%l],s=(Math.min(e[1],a[1])-i)/o,u=K((r*1.3-s)*5);u<=0||(p.set(e[0],e[1],0),m.set(a[0],a[1],0).lerp(p,1-u),n.bone(p,m,.075,.26,`#fbead0`))}),n.box(e,i-.1,.03,a*1.2*r,.1,.36,`#ffe9c8`);let u=i+o*1.02;r>.95&&n.box(e,u,0,.05,.16,.05,`#ffc45a`,{kind:3,glow:.4,taper:.2})}n.finish(),h=Math.max(h*Math.exp(-t.dt*5),t.burst);let i=+!!t.here,{hand:a,rush:o}=u;a.value.x+=(t.hand.x-a.value.x)*Math.min(1,t.dt*14),a.value.y+=(t.hand.y-a.value.y)*Math.min(1,t.dt*14),a.value.z+=(i-a.value.z)*Math.min(1,t.dt*5),o.value.x+=(K(t.vx,-20,20)-o.value.x)*Math.min(1,t.dt*7),o.value.y+=(K(t.vy,-20,20)-o.value.y)*Math.min(1,t.dt*7),u.show.value=t.show,u.blast.value=h,u.grip.value+=(t.charge-u.grip.value)*Math.min(1,t.dt*10),u.level.value=e.level,u.bass.value=e.bass},destroy(){l.dispose(),d.dispose(),n.destroy()}}},buckley:function(){let e=td(19),t=_O([`SLOW`,`STRATA`].map((e,t)=>{let n=t?42:50;return{text:e,x:-4.1,y:t?-1.95:.25,size:1.66,track:n,wide:8.2/(vO(e,`caps`,n)*1.66)}}),`caps`,.02),n=.108,r=[];for(let i of new Set(t.map(e=>e.letter))){let a=t.filter(e=>e.letter===i),o=a.flatMap(e=>e.dots),s=Math.min(...o.map(e=>e.y))-.18,c=Math.max(...o.map(e=>e.y))+.18;for(let t=Math.ceil(s/n-.5);(t+.5)*n<c;t++){let i=(t+.5)*n,s=o.flatMap(e=>{let t=.18**2-(e.y-i)**2;return t>0?[[e.x-Math.sqrt(t)*1.05,e.x+Math.sqrt(t)*1.05]]:[]}).sort((e,t)=>e[0]-t[0]),c=[];for(let e of s){let t=c[c.length-1];t&&e[0]<t[1]+.02?t[1]=Math.max(t[1],e[1]):c.push([...e])}for(let[i,o]of c)o-i<.09||r.push({x:(i+o)/2,y:t*n,w:o-i+(e()-.5)*.035,bed:t+40,depth:.34+e()*.16,z:(e()-.5)*.08,order:a[0].order,from:t%2?1:-1,give:new yO,glow:0})}}let i=new yT(r.length*2),a=new r2;return a.add(i.mesh),{group:a,update(e,t){i.start();for(let a of r){let{give:r}=a;r.touch(t,a.x,a.y,.5,.9),r.y*=.6,r.vy*=.6,r.step(t.dt,46,6.5);let o=a.bed%dk.length,s=J(K((t.show*1.1-(1-(a.y+2)/4.2)*.1-a.order*.3-o%3*.07)/.5)),c=Math.sin(t.t*.34+a.bed*.7)*.05,l=e.spectrum[2+a.bed%22],u=K(Math.abs(r.x)*3+l*.8);a.glow+=(u-a.glow)*Math.min(1,t.dt*6);let d=a.x+r.x+c+(1-s)*a.from*11,f=a.z+r.z*.6+l*.22+Math.sin(t.t*.27+a.bed*.8)*.05,p=dk[o];i.box(d,a.y,f,a.w,n*.9,a.depth,p,{kind:o%4==0?8:0,yaw:r.x*.4}),o%4==3&&i.box(d,a.y+n*.88,f+.02,a.w*.98,n*.16,a.depth,`#2ac8d8`,{kind:2,glow:.35+a.glow*1.6,yaw:r.x*.4})}i.finish()},destroy:()=>i.destroy()}},barrio:function(){let e=td(88),t=[{text:`EL`,x:-4.2,y:.2},{text:`BARRIO`,x:-4.2,y:-2.1}],n=[],r=[],i=0;for(let{text:a,x:o,y:s}of t){let t=o;for(let o of a){let a=ok[o];if(!a){t+=.55;continue}a.forEach((r,o)=>[...r].forEach((r,c)=>{if(r!==`#`)return;let l=6-o;n.push({x:t+(c+.5)*.25,y:s+l*.25,w:.25*(.98+e()*.08),h:.245,d:.25*(.9+e()*.8),z:(e()-.5)*.25*.5,paint:sk[Math.floor(e()*sk.length)],floor:l,top:a[o-1]?.[c]!==`#`,late:e(),awake:0,kind:Math.floor(e()*5),give:new yO,letter:i})}));let c=a[0].length*.25;r.push({left:t,right:t+c,top:s+1.75}),t+=c+.405,i++}}let a=[{x1:r[1].left+.25,y1:r[1].top-.12,x2:.9,y2:r[1].top+.1,n:7,sag:.34},{x1:r[1].right,y1:.62,x2:.9,y2:1.2,n:6,sag:.26}],o=a.map(t=>Array.from({length:t.n},()=>({color:ck[Math.floor(e()*ck.length)],long:.24+e()*.16,wide:.15+e()*.1,give:new yO}))),s=new yT(n.length*9+120),c=new r2;c.add(s.mesh);let l=-1,u=0;return{group:c,update(e,t){s.start(),l!==e.beats&&(u=e.beat),l=e.beats,u*=Math.exp(-t.dt*5);for(let r of n){let{give:n}=r;n.touch(t,r.x,r.y,.5,.75),n.step(t.dt,110,7.5);let a=K((t.show*1.12-r.floor*.055-r.letter/i*.26-r.late*.06)/.34);if(a<=0)continue;let o=(1-a)**2*6+Math.abs(Math.sin(a*Math.PI*2))*(1-a)*.5,c=e.spectrum[2+r.letter*3]*.05*r.floor+u*.02*r.floor,l=r.x+n.x,d=r.y+n.y+o+c,f=r.z+n.z*.7,p=-n.x*.8,m=J(K(a*4)),h=r.w*m,g=f+r.d/2;s.box(l,d,f,h,r.h*m,r.d,r.paint,{roll:p}),s.box(l,d+r.h*.92,f+.02,h*1.1,.03,r.d*1.08,r.top?`#e8643c`:r.paint,{roll:p});let _=Math.hypot(r.x-t.hand.x,r.y-t.hand.y)<.75&&t.here?1:0,v=Math.max(_,r.kind<3?.62:.1,e.spectrum[4+Math.floor(r.late*24)]);r.awake+=(v-r.awake)*Math.min(1,t.dt*5);let y={kind:2,glow:.3+r.awake*.5,roll:p};if(r.kind%2?(s.box(l-h*.22,d+r.h*.36,g,h*.24,r.h*.36,.03,`#c2502c`,y),s.box(l+h*.22,d+r.h*.36,g,h*.24,r.h*.36,.03,`#c2502c`,y)):(s.box(l+h*.16,d+r.h*.34,g,h*.34,r.h*.4,.03,`#c2502c`,y),s.box(l-h*.24,d+r.h*.06,g,h*.22,r.h*.6,.03,`#a04a38`,{roll:p})),r.kind===4&&s.box(l,d+r.h*.1,g+.05,h*.9,r.h*.16,.1,`#3f9c58`,{roll:p}),!r.top||a<1)continue;let b=d+r.h;if(r.kind<2)s.box(l-h*.15,b,f,.115,.11,.115,r.kind?`#5ac0e0`:`#fff6e4`);else if(r.kind===2)s.box(l,b,f,.022,.325,.022,`#fbe6cc`),s.box(l,b+.275,f,.2,.022,.022,`#fbe6cc`);else for(let e=0;e<3;e++)s.box(l+(e-1)*h*.28,b,f,.06,.25*(.3+e%2*.24),.06,e%2?`#4aa85c`:`#f0709a`,{taper:.5})}let r=J(K((t.show-.8)*5)),c=aT.wind.value.x;r>0&&a.forEach((e,n)=>{s.part(2+n);let i=(t,n)=>n.set(e.x1+(e.x2-e.x1)*t*r,e.y1+(e.y2-e.y1)*t-Math.sin(t*Math.PI)*e.sag*r,.1);for(let e=0;e<12;e++)s.bone(i(e/12,lk),i((e+1)/12,uk),.022,.022,`#fff0dc`);o[n].forEach((n,a)=>{i((a+.7)/(e.n+.4),lk),n.give.touch(t,lk.x,lk.y-.2,.5,1.3),n.give.vx+=(Math.sin(t.t*1.4+a*.9)*.6+c*5)*t.dt,n.give.step(t.dt,38,2.4);let o=n.long*r;uk.set(lk.x+K(n.give.x*.8,-.3,.3),lk.y-o,lk.z+.05+n.give.z*.5),s.bone(uk,lk,n.wide,.02,n.color)})}),r>0&&s.box(.9,-.2,.1,.07,2.75*r,.07,`#7a4438`),s.finish()},destroy:()=>s.destroy()}}},Sk=1.15,Ck=.5,wk=new Z,Tk=new Z,Ek=class{warm;#e;#t={dt:0,t:0,hand:new Z,here:!1,vx:0,vy:0,charge:0,burst:0,show:0};constructor(e,t,n,r){this.warm=r,this.#e=e.map((r,i)=>{let a=i/e.length*wu,o=new r2;o.rotation.y=a,o.position.set(Math.sin(a)*n,0,Math.cos(a)*n);let s=new r2;return s.visible=!1,o.add(s),t.add(o),{id:r,stand:s,name:null,show:0}})}#n(e,t){let n=this.#e[e].name?t?this.#e.find(e=>!e.name):void 0:this.#e[e];n&&(n.name=xk[n.id]?.()??null,n.name&&(n.stand.add(n.name.group),this.warm(n.name.group)))}update(e,t,n){let{dt:r,wide:i,away:a,high:o,look:s}=n;if(n.age<1.5)return;this.#n(n.selected,n.age%.45<r);let c=i?1.6:8,l=(a-c)*Math.tan(40*Math.PI/360),u=l*t.aspect;this.#e.forEach((a,d)=>{let{stand:f,name:p}=a,m=d===n.selected&&n.near;if(n.cut&&(a.show=0),a.show=K(a.show+(m?r/Sk:-r/Ck)),f.visible=a.show>0&&p!==null,!f.visible||!p)return;if(i){let e=Math.min(1,u*2*.455/hO.w,l*2*.335/hO.h);f.scale.setScalar(e),f.position.set(-4.4-u*.93+hO.w/2*e,.95+l*.46,c)}else{let e=Math.min(1.4,u*2*.8/hO.w);f.scale.setScalar(e),f.position.set(-.9,1.4+l*.7,c)}f.updateWorldMatrix(!0,!1);let h=this.#t;f.worldToLocal(wk.copy(t.position)),f.worldToLocal(Tk.copy(t.position).add(s)).sub(wk),h.hand.copy(wk).addScaledVector(Tk,-wk.z/Tk.z);let g=l*2/f.scale.x/o;h.dt=r,h.t=e.t,h.here=e.mouse.here&&m,h.vx=e.mouse.vx*g,h.vy=-e.mouse.vy*g,h.charge=e.mouse.charge,h.burst=n.burst,h.show=a.show,p.update(e,h)})}destroy(){this.#e.forEach(({name:e})=>e?.destroy())}},eA=54,tA=e=>e.aspect<1?17:9,nA=new Z,rA=new Z,iA=new Z,aA=new Z,oA=new Z,sA=new Z,cA=class{mass=new yT(260,!0,!1);ship=new Z(-6,2,34);speed=new Z;jet=0;#e=0;#t=!1;#n=new Z(0,0,-1);#r=0;#i=Array.from({length:6},(e,t)=>({at:new Z(4+t*3,0,0),speed:new Z,caught:0,orbit:t}));oncatch=()=>{};update(e,t,n,r,i,a,o,s){let c=this.mass,l=Math.min(e.dt,.033);this.#s=a,c.start(),this.#a(e,t,l,o,a,s,r),c.part(1),this.#o(e,t,l,K((n-.6)*4)*(1-K(a*8)),r),c.part(2),this.#l(e,t,n,i),c.finish()}#a(e,t,n,r,i,a,o){let s=this.mass,c=Math.sin(e.t*.4)*.06;sA.set(r?e.pointerX*.98:-1.7,-e.pointerY*.98-.08+c,.5).unproject(t).sub(t.position).normalize().multiplyScalar(tA(t)*(1+i*2.4)).add(t.position);let{ship:l,speed:u}=this;if(iA.setFromMatrixColumn(t.matrixWorld,0),a||!this.#t){let e=tA(t)*Math.tan(t.fov*Math.PI/360)*t.aspect;l.copy(sA).addScaledVector(iA,-e*2.4),u.set(0,0,0),this.#t=!0}nA.subVectors(sA,l),u.addScaledVector(nA,n*15).multiplyScalar(Math.exp(-n*5)),l.addScaledVector(u,n);let d=u.dot(iA);this.#e+=(K(d*.16,-1.1,1.1)-this.#e)*Math.min(1,n*5),aA.set(0,.12,-1).multiplyScalar(2.6).addScaledVector(u,.5).normalize(),this.#n.lerp(aA,Math.min(1,n*6)).normalize();let f=this.#n;iA.crossVectors(f,oA.set(0,1,0)).normalize(),oA.crossVectors(iA,f);let p=Math.cos(this.#e),m=Math.sin(this.#e);nA.copy(iA).multiplyScalar(p).addScaledVector(oA,-m),oA.multiplyScalar(p).addScaledVector(iA,m),iA.copy(nA);let h=(e,t,n,r)=>e.copy(l).addScaledVector(iA,t).addScaledVector(oA,n).addScaledVector(f,r);s.bone(h(nA,0,0,-.3),h(rA,0,0,.62),.09,.07,`#8a90a4`,{kind:3,taper:.2}),s.bone(h(nA,0,.05,-.28),h(rA,0,.05,.1),.05,.06,`#d8c2a3`,{taper:.3}),s.bone(h(nA,0,.09,-.02),h(rA,0,.075,.1),.025,.02,`#5fd0ff`,{kind:2,glow:1});let g=K(u.length()*.09);for(let e of[-1,1]){let t=q(.55,.36,g),n=q(-.22,-.5,g);s.bone(h(nA,e*.04,0,.12),h(rA,e*t,.1,n),.035,.13,`#fff0d4`,{kind:3,taper:.4}),s.bone(h(nA,e*.04,-.02,-.1),h(rA,e*t*.6,-.12,n-.05),.02,.09,`#e6d2b5`,{taper:.5}),s.bone(h(nA,e*t,.1,n),h(rA,e*t,.1,n+.05),.03,.03,o,{kind:2,glow:1.2})}let _=.2+u.length()*.05+Math.sin(e.t*47)*.03;s.bone(h(nA,0,0,-.3),h(rA,0,0,-.3-_),.06,.06,`#ffb070`,{kind:2,glow:2,taper:.1})}#o(e,t,n,r,i){let a=this.mass,o=tA(t)*Math.tan(t.fov*Math.PI/360),s=o*t.aspect,c=this.#r%8;for(let[c,l]of this.#i.entries()){let{at:u,speed:d}=l;if(!r)continue;nA.copy(u).applyMatrix4(t.matrixWorldInverse),(nA.x<-s*1.15||Math.abs(nA.y)>o*1.6||nA.z>-4||nA.z<-tA(t)*1.6)&&(u.set(s*(1.02+(c*.37+e.t*.13)%.5),(Math.sin(e.t*7+c*2.4)*.62+.12)*o,-tA(t)),u.applyMatrix4(t.matrixWorld),d.set(0,0,0)),sA.set(-.75-c*.09,Math.sin(e.t*.7+c*2.1)*.35,0),d.lerp(sA,Math.min(1,n*.8)),rA.subVectors(this.ship,u);let f=rA.length();if(f<2.4&&(d.addScaledVector(rA,n*34/(f+.3)),d.addScaledVector(iA.crossVectors(rA,this.#n),n*9/(f+.3))),u.addScaledVector(d,n),f<.32){this.#r+=1,this.oncatch(this.#r),u.set(9999,0,0);continue}let p=.75+Math.sin(e.t*2.3+c*1.9)*.25;a.bone(rA.copy(d).multiplyScalar(-.3).clampLength(0,.45).add(u),u,.014*r,.014*r,i,{kind:2,glow:.5}),a.box(u.x,u.y-.02,u.z,.045*r,.045*r,.045*r,`#ffe0b8`,{kind:2,glow:1.6*p,yaw:e.t+c})}for(let t=0;t<c;t++){let n=e.t*2.2+t/8*wu,r=.62+Math.sin(e.t*1.3+t)*.05;a.box(this.ship.x+Math.cos(n)*r,this.ship.y+Math.sin(n)*.24*r+Math.sin(n+1)*.1,this.ship.z+Math.sin(n)*r,.05,.05,.05,`#ffd0a0`,{kind:2,glow:1.1})}}#s=0;#c(e,t,n,r){let i=this.mass,a=J(K(r*1.8)),o=iA.setFromMatrixColumn(t.matrixWorld,0),s=oA.setFromMatrixColumn(t.matrixWorld,1),c=q(1,.7,n),l=(n,r,i)=>n.copy(e).addScaledVector(o,r*c).addScaledVector(s,i*c).lerp(t.position,.12),u=q(12,7.5,a),d=q(9.5,2.6,a);i.bone(l(nA,37,15),l(rA,u,d),.42,.42,`#b99c7c`,{kind:3,glow:.35,taper:.7}),i.bone(l(nA,41,16.2),l(rA,35,14.4),1,1,`#b49776`),i.bone(l(nA,u,d),l(rA,u-2.4,d-1.4),.36,.36,`#bfa383`,{taper:.6}),i.bone(l(nA,u-2.2,d-1.2),l(rA,u-2.5,d-2.4),.12,.12,`#ffb070`,{kind:2,glow:.3+a*2.4})}#l(e,t,n,r){let i=this.mass,a=ed(e.t,eA),o=q(-14,9,n),s=Math.tan(t.fov*Math.PI/360)*t.aspect,c=(t.position.z-o)*s+9,l=(a-8)/((c*2+32)/3.1);if(l>0&&l<1)for(let e=0;e<26;e++){let t=q(c,-c-32,l)+e*1.12,r=q(7.4,1.6,n)+Math.sin(t*.12)*.9+Math.sin(t*.31)*.2,a=Math.cos(t*.12)*.108;i.box(t,r,o,.98,.3,.34,`#b99c7c`,{kind:+!!e,glow:.6,roll:a}),e||i.box(t-.55,r+.1,o,.06,.07,.16,`#ffd8a0`,{kind:2,glow:2.6})}let u=(a-27)/9,d=u>0&&u<1?J(K(u*4))*J(K((1-u)*2)):0;this.jet+=(Math.max(d,K(e.bass*1.2-.55))-this.jet)*Math.min(1,e.dt*1.6),this.#c(r,t,n,this.#s);let f=(a-38)/15;if(f>0&&f<1){let e=1+7/(34*s);i.part(3),sA.set(q(e,-e,f),.5,.5).unproject(t).sub(t.position).normalize(),nA.copy(t.position).addScaledVector(sA,34),i.box(nA.x,nA.y-9,nA.z,3.4,18,1.2,`#b89c7c`,{yaw:f*1.4,roll:.12+f*.2}),i.box(nA.x,nA.y-9,nA.z,.06,16,1.3,`#ff7a3c`,{kind:2,glow:.8,yaw:f*1.4,roll:.12+f*.2})}}},lA=30,uA=.33,dA=70,fA={buckley:.82,barrio:.86},pA={directionless:{accent:`#ff7a5c`,key:`#ffd8b4`,fill:`#8fb0f0`,air:`#98a4e4`,rim:`#f0a088`,high:`#2f55b8`,mid:`#6f86d8`,low:`#f49a88`},poupi:{accent:`#ffb45c`,key:`#fff0c4`,fill:`#a8d4f0`,air:`#f0dcb0`,rim:`#ffd080`,high:`#3f98dc`,mid:`#f2cf96`,low:`#ffb070`},"macleod-jazz":{accent:`#ff9a5c`,key:`#ffe4b8`,fill:`#a0d8d4`,air:`#f0b8a0`,rim:`#ffb080`,high:`#2f9cae`,mid:`#f0ac8c`,low:`#f07a70`},goldberg:{accent:`#ffc46a`,key:`#fff6e0`,fill:`#b4ccec`,air:`#ecd8d8`,rim:`#ffe0a8`,high:`#6fa8e4`,mid:`#f0d4c4`,low:`#ec9cb4`},buckley:{accent:`#5ad8e8`,key:`#f0fff4`,fill:`#90d8e8`,air:`#5cb8c8`,rim:`#d0f4e0`,high:`#5a52c4`,mid:`#3cb0c8`,low:`#8ce4d0`},barrio:{accent:`#ff5a7c`,key:`#ffd4a4`,fill:`#c8a0ec`,air:`#e09cb4`,rim:`#ffb090`,high:`#7c44c0`,mid:`#d8648c`,low:`#ffb060`}},mA={accent:`#ffb070`,key:`#ffe4c0`,fill:`#a8bcf0`,air:`#8468b0`,rim:`#ffd0a0`,high:`#2a58d0`,mid:`#e06090`,low:`#ffa850`},hA=(e,t=.3)=>({accent:new Q(e.accent),key:new Q(e.key),fill:new Q(e.fill),air:new Q(e.air),rim:new Q(e.rim),high:new Q(e.high).multiplyScalar(t),mid:new Q(e.mid).multiplyScalar(t),low:new Q(e.low).multiplyScalar(t)}),gA=class{stage=`title`;oncatch=()=>{};#e;#t=new d2;#n=new mx(40,1,.5,200);#r=new r2;#i;#a=new r2;#o=new oO;#s;#c;#l=new cA;#u;#d=new rE;#f=new yx(`#ffe4c0`,4.4);#p=new yx(`#a8bcf0`,1.1);#m=new gx(`#ffe2c0`,0,26,.55,1,1.4);#h;#g=hA(mA,.22);#_=new nx(`#a8bcf0`,`#c08878`,1.35);#v=new Q(`#ff8a4a`);#y;#b=0;#x=0;#S=!0;#C=0;#w=0;#T=0;#E=0;#D=1;#O=!0;#k=0;#A=0;#j=!1;#M=!1;#N=0;#P;#F;#I=0;#L=0;#R=0;#z=null;constructor(e,t,n){let r=new iT({alpha:!1,antialias:!1,powerPreference:`high-performance`});r.setPixelRatio(1),r.shadowMap.enabled=!0,r.shadowMap.type=1,r.toneMapping=0,r.setClearColor(`#000000`,0),this.#e=r,this.#u=new sE(r);let i=this.#f;i.castShadow=!0,i.shadow.mapSize.set(1536,1536),i.shadow.bias=-.002,i.shadow.normalBias=.05,Object.assign(i.shadow.camera,{left:-8,right:8,top:9,bottom:-7,near:1,far:50});let a=this.#m;a.castShadow=!0,a.shadow.mapSize.set(512,512),a.shadow.bias=-.003,Object.assign(a.shadow.camera,{near:1,far:26});let o=this.#p;this.#s=new wT(lA,e.length),this.#r.add(this.#s.mass.mesh,this.#B(e.length)),this.#a.add(this.#o.mass.mesh),this.#t.add(this.#_,o,o.target,i,i.target,a,a.target,this.#r,this.#a,this.#l.mass.mesh,this.#u.lines),this.#l.oncatch=e=>this.oncatch(e);let s=e.map(e=>pA[e]??pA.directionless);this.#P=e.map(()=>0),this.#F=e.map(()=>0),this.#y=s.map(e=>e.accent),this.#h=s.map(e=>hA(e)),this.#i=e.map((t,n)=>{let r=TD[t](),i=new r2,a=n/e.length*wu;return i.position.set(Math.sin(a)*lA,0,Math.cos(a)*lA),i.rotation.y=a,i.add(r.group),this.#r.add(i),{island:r,group:i,short:fA[t]??1,lean:{x:0,z:0,vx:0,vz:0}}}),this.#c=new Ek(e,this.#r,lA,e=>{r.setRenderTarget(this.#d.stage),r.compile(e,this.#n,this.#t)}),this.resize(t,n)}#B(e){let t=td(61);return function(e){let t=new Float32Array(4185);for(let e=0;e<=44;e++)for(let n=0;n<=30;n++){let r=n%30/30*wu,i=e/44,a=Math.cos(r),o=Math.sin(r),s=Math.max(Math.abs(a),Math.abs(o)),c=lD(a*.9+4,i*3.4,o*.9,5),l=(.62+c*.75)/q(1,s,.55)*(1-i*.42)*(e===44?.2:1),u=(e*31+n)*3;t[u]=a*l,t[u+1]=i*12+(e>41?c*1.4:0),t[u+2]=o*l*.7}let n=[];for(let e=0;e<44;e++)for(let t=0;t<30;t++){let r=e*31+t,i=r+30+1;n.push(r,i,r+1,r+1,i,i+1)}let r=new c3;r.setAttribute(`position`,new v4(t,3)),r.setIndex(n),r.computeVertexNormals();let i=dD(r,`#dcb4a4`,9,.05,e.length);return e.forEach(({x:e,y:t,z:n,tall:r,wide:a,yaw:o,tilt:s},c)=>{i.setMatrixAt(c,new ey().compose(new Z(e,t,n),new iv().setFromEuler(new uy(s,o,s*.7)),new Z(a,r/12,a))),i.setColorAt(c,new Q(`#dcb4a4`))}),i.frustumCulled=!1,i.castShadow=!1,i}(Array.from({length:e*4},(n,r)=>{let i=(Math.floor(r/4)+.41+r%4*.06)/e*wu,a=[41.5,39,42.5,37][r%4]+t(),o=9+t()*11;return{x:Math.sin(i)*a,y:r%4==2?2+t()*2:-o*(.45+t()*.3),z:Math.cos(i)*a,tall:o,wide:.7+t()*.9,yaw:t()*wu,tilt:(t()-.5)*.24}}))}resize(e,t){this.#b=e,this.#x=t,this.#S=e>t*1.05,this.#e.setSize(e,t,!1),this.#d.resize(e,t),this.#n.aspect=e/t;for(let{group:e,short:t}of this.#i)e.scale.setScalar(uA*(this.#S?1:t))}get selected(){return this.#k}set selected(e){let t=this.#i.length;if(e===this.#k)return;let n=ed(e-this.#k+t/2,t)-t/2;Math.abs(n)===t/2&&(n=Math.abs(n)*(this.#w>0?-1:1)),this.#A-=wu/t*n,this.#k=e,this.#E>=1&&(this.#j=!0)}get diving(){return this.#E>=1}plunge(e){let t=this.#E;e!==t&&(this.#O=e>t),t<.02&&this.#O&&(this.#D=1),t>.9&&!this.#O&&(this.#D=0),Math.abs(e-t)>.08&&(this.#j=!0,this.#D=this.#O?0:this.#D),this.#E=K(e)}hit(e,t){let n=new Z,r=null,i=1/0;return this.#i.forEach(({group:a},o)=>{a.getWorldPosition(n);let s=n.distanceTo(this.#n.position);if(n.y+=1,n.project(this.#n),n.z>1)return;let c=5.6/s/Math.tan(this.#n.fov*Math.PI/360)*(this.#x/2);Math.hypot((n.x+1)/2*this.#b-e,(1-n.y)/2*this.#x-t)<c&&s<i&&(i=s,r=o)}),r}sparkle(e,t){this.#z={x:e,y:t}}draw(e,t,n){let{mouse:r}=t,i=Math.min(t.dt,.05);this.#L+=i,aT.time.value=t.t,this.#j&&(this.#T=1,this.#C=this.#A,this.#w=0);let a=this.#O&&this.#E>0?3:1;this.#T=K(this.#T+(this.stage===`choose`?i/1.9*a:-i/1.2)),this.#D+=(+!!this.#O-this.#D)*(1-Math.exp(-i*5)),this.#N+=(r.charge-this.#N)*(1-Math.exp(-i*9));let o=J(this.#T),s=J(this.#E);this.#V(t,i),this.#H(t,o,s);let c=this.#n,l=this.#z?1:r.release,u=this.#z??(r.here?r:{x:this.#b/2,y:this.#x/2});this.#z=null;let d=new Z(u.x/this.#b*2-1,1-u.y/this.#x*2,.5),f=d.clone().unproject(c).sub(c.position).normalize(),p=Math.tan(c.fov*Math.PI/360)/(this.#x/2),m=new Z().setFromMatrixColumn(c.matrixWorld,0),h=new Z().setFromMatrixColumn(c.matrixWorld,1),g=q(24,13,o),_=m.clone().multiplyScalar(r.vx*p*g).addScaledVector(h,-r.vy*p*g).clampLength(0,22),v=c.position.clone().addScaledVector(f,g),y=aT.wind.value;y.x+=(K(r.vx/500,-1.4,1.4)-y.x)*Math.min(1,i*3),y.y+=(K(r.vy/500,-1.4,1.4)-y.y)*Math.min(1,i*3),this.#U(t,i,n,_,l);let b=e=>this.#r.worldToLocal(e.clone()),x=e=>e.clone().applyAxisAngle(new Z(0,1,0),-this.#C);this.#s.update(t,b(c.position),x(f),x(_),b(v),l),this.#c.update(t,c,{dt:i,selected:this.selected,near:this.stage===`choose`&&this.#T>.72&&this.#E<.06&&Math.abs(this.#A-this.#C)<.16,wide:this.#S,away:this.#S?16.5:32,high:this.#x,look:f,burst:l,age:this.#L,cut:this.#j});let S=this.#W(t,o,s);if(this.#a.visible){let e=c.position.clone().addScaledVector(f,(c.position.z-11)/-f.z);this.#o.update(t,this.#a.worldToLocal(e),this.#a.worldToLocal(S.clone()),o,l)}this.#l.update(t,c,o,this.#y[this.selected],S,s,this.#L>1.2,this.#j),this.#G(t,S,f,o,s),this.#K(t,i,o,S,f,_,v,l),this.#q(e,t,i,S,d,s),this.#j=!1}#V(e,t){if(this.stage===`choose`){this.#M||=(this.#A+=Math.round((this.#C-this.#A)/wu)*wu,!0);let e=this.#O?1:1-J(K((this.#E-.25)*4)),n=K(this.#A-this.#C,-2.4,2.4)*e,r=this.#O&&this.#E>0?2:1,i=Math.ceil(t/.017);for(let e=0;e<i;e++)this.#w+=(n*13*r*r-this.#w*6.4*r)*Math.min(t/i,.017)}else this.#w+=(-.07-e.level*.08-this.#w)*Math.min(1,t);this.#C+=this.#w*t,this.#r.rotation.y=this.#C,this.#r.position.y=q(-4.6,0,J(this.#T)),this.#r.updateMatrixWorld()}#H(e,t,n){let r=this.#n,i=this.#S,a=(i?-4.4:-.9)*t,o=i?16.5:32,s=K(this.#w/1.1,-1,1)*t,c=Math.abs(s),l=Math.sin(e.t*.11)*.5-this.#N*1.1,u=q(0,lA,t);aT.stand.value=q(0,o-16.5,t);let d=q(q(24,o,t)+l-c*2.6,4.4,n)+Math.sin(n*Math.PI)*5*(1-this.#D),f=q(n*1.9,n*n*.5,this.#D),p=a*(1-n)+e.pointerX*1.3+Math.sin(e.t*.17)*.35-s*1.6,m=q(.4,i?1.1:2.6,t)+Math.sin(t*Math.PI)*7+Math.sin(e.t*.13)*.2-e.pointerY*.7+c*1.5+Math.sin(n*Math.PI)*q(6,2.4,this.#D);r.position.set(p*Math.cos(f)+Math.sin(f)*d,m,u+Math.cos(f)*d-p*Math.sin(f));let h=(a+e.pointerX*.25)*(1-n)+s*1.2;r.lookAt(h*Math.cos(f),q(q(.4,.9,t),1.2,n),u-h*Math.sin(f)),r.rotation.z+=s*.24+q(-n*.35,n*n*.9,this.#D)+Math.sin(e.t*.09)*.02+e.pointerX*.012,r.fov=q(40+c*13,104,n*n),this.#d.uniforms.rush.value=s,r.updateProjectionMatrix(),r.updateMatrixWorld();let g=i?.228:.103;this.#a.scale.setScalar(g),this.#a.position.set(0,i?-.6:.1,11),this.#a.visible=t<.97,this.#a.updateMatrixWorld()}#U(e,t,n,r,i){this.#i.forEach(({island:a,group:o,lean:s},c)=>{let l=c===this.selected,u=+!!l,d=this.#j?u:q(this.#F[c],u,1-Math.exp(-t*4));this.#F[c]=Math.abs(d-u)<.01?u:d,a.update(e,this.#F[c]),this.#P[c]+=((c===n?.15:0)-this.#P[c])*Math.min(1,t*3);let f=l&&this.stage===`choose`?1:.2;s.vx+=(-s.x*9-s.vx*2.2-r.y*.05*f)*t+i*.3*f,s.vz+=(-s.z*9-s.vz*2.2-r.x*.05*f)*t,s.x+=s.vx*t,s.z+=s.vz*t,o.position.y=-1.9+Math.sin(e.t*.42+c*1.7)*.2+this.#P[c],a.group.rotation.set(K(s.x,-.16,.16),Math.sin(e.t*.12+c)*.3+e.pointerX*.3,K(s.z,-.16,.16))})}#W(e,t,n){let r=this.#n,i=this.#S,a=q(q(0,i?.74:.35,t),0,n)-e.pointerX*.035,o=q(q(i?.36:.32,i?.42:.4,t),.1,n)+e.pointerY*.03;this.#I=e.mouse.speed>.02||e.mouse.held||n>0?0:this.#I+e.dt;let s=this.#d.uniforms.iris;s.value+=(J(K((this.#I-14)/6))-s.value)*Math.min(1,e.dt*1.4);let c=new Z(a+e.pointerX*s.value*.05,o-e.pointerY*s.value*.05,.5).unproject(r).sub(r.position).normalize();return this.#d.uniforms.bulk.value=q(i?2.7:1.35,i?1.9:1.2,t)*(1+n*2)*q(.4,1,J(K(this.#L/3))),aT.hole.value.copy(c).transformDirection(r.matrixWorldInverse),c.multiplyScalar(dA).add(r.position)}#G(e,t,n,r,i){let a=this.#n,o=new Z(0,0,q(0,lA,r)),s=t.clone().sub(o).normalize(),c=new Z(q(s.x,.95,r),.62,q(s.z,.16,r)).normalize();this.#f.position.copy(o).addScaledVector(c,24),this.#f.target.position.copy(o),this.#p.position.set(o.x-14,7,o.z+5),this.#p.target.position.copy(o);let l=this.#m,u=q(24,this.#S?16.5:32,r);l.position.copy(a.position).addScaledVector(n,u*.42),l.position.y+=1.6,l.target.position.copy(a.position).addScaledVector(n,u);let d=e.mouse.here?34+e.mouse.charge*90:0;l.intensity+=(d*(1-i)-l.intensity)*Math.min(1,e.dt*3);let f=this.stage===`title`?this.#g:this.#h[this.selected],p=this.#j?1:1-Math.exp(-e.dt*1.6);this.#v.lerp(f.accent,p),this.#f.color.lerp(f.key,p),this.#f.intensity=q(2.6,4.4,r),this.#_.intensity=q(.8,1.35,r),this.#p.color.lerp(f.fill,p),this.#_.color.lerp(f.fill,p),aT.cold.value.lerp(f.air,p),aT.hot.value.lerp(f.rim,p),aT.zenith.value.lerp(f.high,p);let{high:m,mid:h,low:g,dusk:_}=this.#d.uniforms;_.value=q(_.value,+(this.stage===`title`),p),m.value.lerp(f.high,p),h.value.lerp(f.mid,p),g.value.lerp(f.low,p),l.color.copy(this.#v).lerp(new Q(`#fff0dc`),.6)}#K(e,t,n,r,i,a,o,s){let{flow:c,show:l}=this.#u,u=l.centre.value.set(0,0,q(0,28,n));c.dt.value=Math.min(t,.033),c.spin.value=this.#w*n,c.hold.value=e.mouse.charge,c.burst.value=s,c.force.value+=(e.level+e.bass*.6-c.force.value)*Math.min(1,t*2),c.eye.value.copy(this.#n.position).sub(u),c.look.value.copy(i),c.push.value.copy(a),c.well.value.copy(o).sub(u),c.sink.value.copy(r).sub(u),l.holeAt.value.copy(r),l.isle.value.set(0,-.2,lA),l.settled.value=n,l.calm.value=1-.75*n*K(Math.abs(this.#w)),l.stretch.value=.045+e.mouse.charge*.03+this.#E*.2,l.accent.value.copy(this.#v),this.#u.step(this.#e)}#q(e,t,n,r,i,a){let o=this.#e,s=this.#n,c=this.#d.uniforms;this.#R+=n*(.8+t.level*1.8+t.mouse.charge*2.5+a*4),c.flow.value=this.#R,c.turn.value=this.#C,c.tip.value=this.#w*.12+t.pointerX*.06,c.jet.value=this.#l.jet,c.dive.value=a,c.hold.value=this.#N,c.open.value=J(K(this.#L/1.6)),c.tint.value.copy(this.#v),c.eye.value.copy(s.position),c.centre.value.copy(r),c.lens.value.multiplyMatrices(s.matrixWorld,s.projectionMatrixInverse);let l=r.clone().project(s);c.holeAt.value.set(l.x*.5+.5,l.y*.5+.5),c.hand.value.set(i.x*.5+.5,i.y*.5+.5),o.setRenderTarget(this.#d.stage),o.render(this.#t,s),this.#d.render(o,s),e.drawImage(o.domElement,0,0)}destroy(){this.#c.destroy(),this.#u.destroy(),this.#d.destroy(),this.#e.dispose()}},_A=`modulepreload`,vA={},yA={},bA=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},xA=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return bA(vA,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?yA[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:_A,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete yA[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(yA[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},SA={directionless:()=>xA(()=>import(`./rain-city-DRLr9YV6.js`),__vite__mapDeps([0,1,2,3,4]),import.meta.url),poupi:()=>xA(()=>import(`./wilds-BRwnlS_0.js`),__vite__mapDeps([5,1]),import.meta.url),"macleod-jazz":()=>xA(()=>import(`./late-set-CSEaqvy8.js`),__vite__mapDeps([6,1,7,4]),import.meta.url),goldberg:()=>xA(()=>import(`./orrery-C79pTTOF.js`),__vite__mapDeps([8,1]),import.meta.url),buckley:()=>xA(()=>import(`./slow-strata-D8x8Lhea.js`),__vite__mapDeps([9,2]),import.meta.url),barrio:()=>xA(()=>import(`./barrio-vxzg7S5g.js`),__vite__mapDeps([10,1,7,4,3,2]),import.meta.url)},CA={},wA={},TA=e=>CA[e];function EA(e){return wA[e]??=SA[e]().then(t=>{CA[e]=t},t=>{throw delete wA[e],t}),wA[e]}var ej=`#version 300 es
layout(location = 0) in vec2 p; out vec2 q; uniform float flip;
void main(){ q = p * .5 + .5; if (flip > .5) q.y = 1. - q.y; gl_Position = vec4(p, 0., 1.); }`,tj=`#version 300 es
precision highp float;
in vec2 q; out vec4 color;
`;function nj(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Could not create a shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r)??`Shader error`);return r}var rj=class{#e;#t;#n=new Map;constructor(e,t){if(this.#e=e,this.#t=e.createProgram(),e.attachShader(this.#t,nj(e,e.VERTEX_SHADER,ej)),e.attachShader(this.#t,nj(e,e.FRAGMENT_SHADER,tj+t)),e.linkProgram(this.#t),!e.getProgramParameter(this.#t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(this.#t)??`Shader link error`)}run(e,t,n={}){let r=this.#e;r.useProgram(this.#t),Object.entries(t).forEach(([e,t],n)=>{r.activeTexture(r.TEXTURE0+n),r.bindTexture(r.TEXTURE_2D,t.texture),r.uniform1i(this.#r(e),n)});for(let[e,t]of Object.entries(n))typeof t==`number`?r.uniform1f(this.#r(e),t):t.length===2?r.uniform2f(this.#r(e),t[0],t[1]):r.uniform4f(this.#r(e),t[0],t[1],t[2],t[3]);r.uniform1f(this.#r(`flip`),+!e),r.bindFramebuffer(r.FRAMEBUFFER,e?.frame??null),r.viewport(0,0,e?.w??r.drawingBufferWidth,e?.h??r.drawingBufferHeight),r.drawArrays(r.TRIANGLES,0,3)}#r(e){let t=this.#n.get(e);return t===void 0&&(t=this.#e.getUniformLocation(this.#t,e),this.#n.set(e,t)),t}};function ij(e,{repeat:t=!1,mips:n=!1}={}){let r=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,r);let i=t?e.REPEAT:e.CLAMP_TO_EDGE;return e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_NEAREST:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,i),r}var aj=class{deep;#e;constructor(e){this.#e=e,this.deep=!!(e.getExtension(`EXT_color_buffer_float`)??e.getExtension(`EXT_color_buffer_half_float`))}target(e,t,n=!1){let r=this.#e,i=Math.max(1,Math.ceil(e)),a=Math.max(1,Math.ceil(t)),o=ij(r,{mips:n}),[s,c]=this.deep?[r.RGBA16F,r.HALF_FLOAT]:[r.RGBA8,r.UNSIGNED_BYTE];r.texImage2D(r.TEXTURE_2D,0,s,i,a,0,r.RGBA,c,null);let l=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,l),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),{texture:o,frame:l,w:i,h:a}}pair(e,t){let n=this.#e,r=ij(n);n.texImage2D(n.TEXTURE_2D,0,n.RG16F,e,t,0,n.RG,n.HALF_FLOAT,null);let i=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),{texture:r,frame:i,w:e,h:t}}discard(e){this.#e.deleteFramebuffer(e.frame),this.#e.deleteTexture(e.texture)}},oj=`
vec3 toLight(vec3 c){ return pow(max(c, 0.), vec3(2.2)); }
float peak(vec3 c){ return max(c.r, max(c.g, c.b)); }
float luma(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
`,sj=`
uniform sampler2D noise;
vec4 soft(vec2 p){
  vec2 i = floor(p), f = p - i;
  return textureLod(noise, (i + f * f * f * (f * (f * 6. - 15.) + 10.) + .5) / 256., 0.);
}
`,cj=`
uniform vec4 lettering;
float quiet(vec2 at){
  vec2 a = smoothstep(lettering.xy - .03, lettering.xy + .01, at);
  vec2 b = 1. - smoothstep(lettering.zw - .01, lettering.zw + .03, at);
  return max(a.x * a.y * b.x * b.y, smoothstep(.82, .88, at.y));
}
`,lj=`
uniform sampler2D image;
void main(){ color = textureLod(image, q, 0.); }`,uj=`
uniform sampler2D letters, spill; uniform float typed;
vec3 over(vec3 c, vec4 ink){ return c * (1. - ink.a) + ink.rgb; }
`,dj=`${oj}${uj}
uniform sampler2D image; uniform vec2 texel;
void main(){
  vec2 o = texel * .5;
  color = vec4((toLight(textureLod(image, q + o, 0.).rgb) + toLight(textureLod(image, q - o, 0.).rgb)
    + toLight(textureLod(image, q + vec2(o.x, -o.y), 0.).rgb)
    + toLight(textureLod(image, q + vec2(-o.x, o.y), 0.).rgb)) * .25, 1.);
  if (typed > .5) color.rgb = over(over(color.rgb, textureLod(spill, q, 0.)), textureLod(letters, q, 1.));
}`,fj=`${oj}${cj}
uniform sampler2D image; uniform vec2 texel;
void main(){
  vec4 sum = vec4(0.);
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i & 1, i >> 1) * 2. - 1.;
    vec3 c = textureLod(image, q + o * texel, 0.).rgb;
    sum += vec4(c, 1.) / (1. + peak(c));
  }
  vec3 c = sum.rgb / sum.a;
  float p = peak(c), hush = quiet(q);
  color = vec4(c * smoothstep(.03, .55, p) * (1. - .72 * hush), smoothstep(.3, .85, p) * (1. - .96 * hush));
}`,pj=`
uniform sampler2D image; uniform vec2 texel;
void main(){
  color = (textureLod(image, q, 0.) * 4. + textureLod(image, q + texel, 0.) + textureLod(image, q - texel, 0.)
    + textureLod(image, q + vec2(texel.x, -texel.y), 0.) + textureLod(image, q + vec2(-texel.x, texel.y), 0.)) / 8.;
}`,mj=`
uniform sampler2D image; uniform vec2 texel; uniform float share;
void main(){
  vec2 o = texel * .5;
  color = (textureLod(image, q + vec2(texel.x, 0.), 0.) + textureLod(image, q - vec2(texel.x, 0.), 0.)
    + textureLod(image, q + vec2(0., texel.y), 0.) + textureLod(image, q - vec2(0., texel.y), 0.)
    + (textureLod(image, q + o, 0.) + textureLod(image, q - o, 0.)
    + textureLod(image, q + vec2(o.x, -o.y), 0.) + textureLod(image, q + vec2(-o.x, o.y), 0.)) * 2.) / 12. * share;
}`,hj=`
uniform sampler2D image;
void main(){
  float w = textureLod(image, q, 0.).a; w *= w;
  vec2 at = q - .5;
  color = vec4(at * w, dot(at, at) * w, w);
}`,gj=`
uniform sampler2D image;
void main(){ color = textureLod(image, vec2(.5), 5.); }`,_j=`
uniform sampler2D image, sun; uniform float reach, first;
void main(){
  vec4 m = texelFetch(sun, ivec2(0), 0);
  vec2 centre = m.xy / max(m.w, 1e-5);
  float spread = m.z / max(m.w, 1e-5) - dot(centre, centre);
  float trust = (1. - smoothstep(.008, .05, spread)) * smoothstep(.0002, .002, m.w);
  vec2 way = (centre + .5 - q) * reach / 10.;
  vec3 sum = vec3(0.); float total = 0.;
  for (int i = 0; i < 10; i++) {
    float w = mix(1., 1. - float(i) * .07, first);
    sum += textureLod(image, q + way * float(i), 0.).rgb * w; total += w;
  }
  color = vec4(sum / total * mix(1., trust, first), 1.);
}`,vj=`${oj}${cj}
uniform sampler2D image, sun; uniform vec2 texel;
vec3 hot(vec2 at){
  vec3 c = (textureLod(image, at - vec2(texel.x, 0.), 0.).rgb + textureLod(image, at + vec2(texel.x, 0.), 0.).rgb) * .5;
  return c * smoothstep(.42, 1., peak(c));
}
void main(){
  /* Wide bodies would smear into a band: points keep their light, a moon only its middle line. */
  vec3 body = max(hot(q - vec2(0., texel.y * 6.)), hot(q + vec2(0., texel.y * 6.)));
  vec4 m = texelFetch(sun, ivec2(0), 0);
  float line = (q.y - .5 - m.y / max(m.w, 1e-5)) / texel.y;
  vec3 c = hot(q);
  color = vec4((max(c - body, 0.) + c * exp(-line * line * .8) * .8) * (1. - quiet(q)), 1.);
}`,yj=`
uniform sampler2D image; uniform float stride;
void main(){
  vec3 sum = vec3(0.); float total = 0.;
  for (int i = -7; i < 8; i++) {
    float w = exp(-abs(float(i)) * .34);
    sum += textureLod(image, q + vec2(float(i) * stride, 0.), 0.).rgb * w; total += w;
  }
  color = vec4(sum / total, 1.);
}`,bj=`
uniform sampler2D glow, near, far, shafts; uniform float rays;
void main(){
  float halo = textureLod(near, q, 0.).a * .55 + textureLod(far, q, 0.).a * .45;
  color = vec4(textureLod(glow, q, 0.).rgb * .24 + textureLod(shafts, q, 0.).rgb * rays, halo);
}`,xj=`${oj}${sj}
uniform sampler2D image, before;
uniform vec2 size, seed; uniform float turn, k, t;

float cloud(vec2 p){
  return soft(p).r * .5 + soft(p * 2.1 + 17.).g * .27 + soft(p * 4.3 + 5.).b * .15 + soft(p * 8.7 + 31.).a * .08;
}
vec3 was(vec2 at){ return textureLod(before, at, 0.).rgb; }
vec3 next(vec2 at){ return textureLod(image, at, 0.).rgb; }
/* Past the edge of a picture there is only dark. */
float inside(vec2 at){ vec2 a = abs(at - .5); return 1. - smoothstep(.5, .6, max(a.x, a.y)); }

/* Space folds into a throat that opens on the next world. */
vec3 throat(vec2 p, vec2 wide){
  vec2 centre = (seed - .5) * vec2(.5, .3) * wide * (1. - smoothstep(0., .8, k));
  vec2 d = p - centre;
  float r = length(d);
  vec2 dir = d / max(r, 1e-4);
  float open = 1. - pow(1. - k, 2.2) * (1. + 1.2 * k);
  float mouth = max(1e-3, pow(open, 1.9) * .86 * length(wide));
  float strain = smoothstep(0., .22, k), rest = 1. - smoothstep(.45, .86, k);
  float x = r / mouth;
  float turning = atan(d.y, d.x);
  /* The near side of the ring races towards the eye and burns brighter. */
  float side = .3 + .7 * pow(.5 + .5 * cos(turning + 2.2 - k * 5.), 2.);
  float hair = soft(vec2(dir * 5. + r * 26. - t * 2.)).r * .7 + soft(vec2(dir * 11. + r * 70.)).g * .5;
  vec3 fire = mix(vec3(1.1, .62, .3), vec3(1.25, 1.1, .92), side);
  float gap = abs(r - mouth) / (.35 + side);
  vec3 ring = fire * side * strain * rest * (exp(-gap * 190.) * 1.5 + exp(-gap * 30.) * hair * .55);
  if (x < 1.) {
    float bow = 1. / sqrt(1.0004 - x * x);
    float curve = 1. + (bow - .35) * rest * .85 * min(1., wide.x / wide.y);
    float a = rest * (.35 + .75 * x * x);
    vec2 at = (mat2(cos(a), sin(a), -sin(a), cos(a)) * d * curve + centre) / wide + .5;
    float deep = mix(1., smoothstep(1., .55, x), rest);
    return next(clamp(at, 0., 1.)) * inside(at) * deep * mix(1., .5 + .5 * open, rest) + ring;
  }
  float pull = mouth * mouth / max(r, 1e-3) * .94 * strain;
  float a = -strain * 1.1 * exp(-(r - mouth) * 4.5);
  vec2 at = (mat2(cos(a), sin(a), -sin(a), cos(a)) * dir * (r - pull) + centre) / wide + .5;
  float shade = 1. - .85 * exp(-(r - mouth) * 6.) * strain;
  return was(clamp(at, 0., 1.)) * inside(at) * shade * (1. - .35 * k) + ring;
}

/* The old frame is film stuck in the gate: it browns, blisters and burns through. */
vec3 burn(vec2 p, vec2 wide){
  vec2 hot = (seed - .5) * wide * .7;
  float field = length((p - hot) * vec2(.8, 1.)) - (cloud(p * 3.6 + seed * 90.) - .5) * .7;
  float e = field - (k * k * .4 + k * 1.75 - .28);
  float blister = smoothstep(.2, 0., e) * smoothstep(-.02, .05, e);
  vec2 lump = soft(p * 26. + seed * 40.).rg - .5;
  vec3 old = was(p / wide + .5 + lump * blister * .05);
  float brown = smoothstep(.3, .02, e);
  old = mix(old, luma(old) * vec3(1.15, .62, .3) + vec3(.07, .022, .004), brown * .85);
  old *= 1. + blister * (lump.x + lump.y) * 1.4;
  old *= smoothstep(0., .075, e);
  float lick = .55 + soft(p * 34. + vec2(0., t * 9.)).b * .9;
  float breadth = .35 + 2.2 * soft(p * 9. + seed * 20.).a;
  float edge = exp(-e * e * 16000. / (breadth * breadth)) * lick;
  float ember = exp(-abs(e - .012) * 60.) * smoothstep(.42, .75, soft(p * 60. + vec2(0., t * 3.)).r);
  vec2 heat = (soft(p * 14. + vec2(0., t * 6.)).rg - .5) * exp(min(e, 0.) * 9.) * .03;
  vec3 fresh = next(p / wide + .5 + heat) * smoothstep(0., -.16, e);
  vec3 c = e > 0. ? old : fresh;
  c += edge * mix(vec3(1.3, .34, .06), vec3(1.7, 1.05, .5), smoothstep(.75, 1.3, lick)) + ember * vec3(.95, .27, .04);
  c += vec3(.5, .16, .03) * exp(-max(-e, 0.) * 22.) * step(e, 0.) * .3;
  vec2 cell = floor((p + vec2(sin(t * 3. + p.y * 9.) * .01, t * .16)) * 95.);
  float spark = step(.9935, textureLod(noise, (cell + .5) / 256., 0.).g);
  return c + spark * exp(min(e, 0.) * 7.) * step(e, 0.) * smoothstep(-.4, -.01, e) * vec3(1.4, .55, .12);
}

/* Ink dropped in water: it carries the old picture off, then thins over the new one. */
vec3 ink(vec2 p, vec2 wide){
  vec2 slow = soft(p * 1.7 + seed * 50. + vec2(0., t * .3)).rg - .5;
  vec2 curl = soft((p + slow * .7) * 3.4 + 40. - vec2(t * .4, 0.)).rg - .5;
  vec2 silk = soft((p + slow * .7 + curl * .34) * 6.5 + 80.).rg - .5;
  vec2 w = p + slow * .5 + curl * .24 + silk * .07;
  float near = 9.;
  for (int i = 0; i < 3; i++) {
    vec4 s = texelFetch(noise, ivec2(seed * 200.) + ivec2(i * 7, i * 3), 0);
    vec2 drop = (vec2(float(i) * .36 + .14, s.g * .6 + .1) - .5) * wide;
    near = min(near, length((w - drop) * vec2(1., .8)) + float(i) * .1);
  }
  float e = near - (k * (1.1 + .75 * k) - .12);
  float body = smoothstep(.015, -.04, e);
  float clear = max(smoothstep(-.22, -.8, e + curl.x * .5 + silk.y * .3), smoothstep(.62, .96, k));
  float pull = exp(-max(e, 0.) * 6.) * smoothstep(0., .3, k);
  vec3 old = was(p / wide + .5 - (slow * .05 + curl * .035) * pull) * (1. - .7 * pull);
  vec3 fresh = next(p / wide + .5 + (slow * .05 + curl * .04) * (1. - clear));
  /* Silk folds, lit from the upper left by the colours of the world behind them. */
  vec2 g = p * 1.5 + slow * 1.9 + curl * 1.1 + silk * .3;
  float relief = cloud(g * 3.) - cloud(g * 3. + vec2(.16, .22));
  float vein = pow(1. - min(abs(cloud(g * 3.) - .5) * 9., 1.), 4.);
  vec3 sky = (next(vec2(.25, .3)) + next(vec2(.5, .42)) + next(vec2(.75, .3)) + next(vec2(.62, .6))) * .25;
  sky = sky / max(peak(sky), .12);
  vec3 dye = vec3(.014, .015, .022) + sky * (pow(max(relief, 0.) * 3.2, 1.5) * .5 + vein * .16) + fresh * .1;
  dye += (sky * .5 + .35) * exp(-pow((e + .035) * 38., 2.)) * smoothstep(-.02, .12, relief) * .8;
  return mix(old, mix(dye, fresh, clear * clear * (3. - 2. * clear)), body);
}

void main(){
  vec2 wide = size / min(size.x, size.y);
  vec2 p = (q - .5) * wide;
  vec3 c = turn < .5 ? throat(p, wide) : turn < 1.5 ? burn(p, wide) : ink(p, wide);
  color = vec4(mix(c, next(q), smoothstep(.93, 1., k)), 1.);
}`,Sj=`${oj}${sj}${cj}${uj}
uniform sampler2D image, low, air, streak, wind;
uniform vec2 size, mouse, epicentre, jump;
uniform float scale, unit, bloom, charge, ring, force, light, t, rich, small, rush, gleam;

/* Smooth twice over, since the bend is also the slope that catches light. */
vec2 gust(vec2 at){
  vec2 cells = vec2(textureSize(wind, 0));
  vec2 p = at * size / 4. + .5;
  if (rich < .5) return textureLod(wind, p / cells, 0.).rg;
  vec2 i = floor(p - .5), f = p - .5 - i, g = 1. - f;
  vec2 w0 = g * g * g / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6.;
  vec2 w3 = f * f * f / 6., w2 = 1. - w0 - w1 - w3;
  vec2 s0 = w0 + w1, s1 = w2 + w3;
  vec2 a = (i - .5 + w1 / s0) / cells, b = (i + 1.5 + w3 / s1) / cells;
  return (textureLod(wind, a, 0.).rg * s0.x + textureLod(wind, vec2(b.x, a.y), 0.).rg * s1.x) * s0.y
       + (textureLod(wind, vec2(a.x, b.y), 0.).rg * s0.x + textureLod(wind, b, 0.).rg * s1.x) * s1.y;
}

/* Square pixels with edges one screen pixel wide, however the glass bends them. */
vec3 pixel(vec2 at, float blur){
  vec2 seam = floor(at + .5);
  vec2 d = clamp((at - seam) * mix(scale, 1., blur), -.5, .5);
  return textureLod(image, (seam + d) / size, 0.).rgb;
}

void main(){
  vec2 at = q * size;
  vec2 blow = gust(q);
  float speed = length(blow);
  vec2 bend = blow / (1. + speed) * 13. * unit;
  if (speed > .02) bend += (soft(at / (5. * unit) + vec2(0., t * 4.)).rg - .5) * min(speed, 1.) * 1.8 * unit;

  vec2 d = at - mouse;
  float r = length(d) / (50. * unit);
  float hold = charge * charge * (3. - 2. * charge);
  float well = exp(-r * r) * hold;
  if (well > .002) {
    float a = well * 2.3;
    vec2 s = mat2(cos(a), sin(a), -sin(a), cos(a)) * d * (1. + .5 * well);
    float arm = cos(r * 8. + atan(d.y, d.x) * 2. + t * 4.);
    bend += d - s + d / max(length(d), 1.) * arm * well * smoothstep(0., .5, r) * 2.6 * unit;
  }

  vec2 e = at - epicentre;
  float far = length(e);
  float x = (far - ring) / (15. * unit);
  float wave = force > .001 ? force * exp(-x * x * .4) * cos(x * 1.9) : 0.;
  bend += e / max(far, 1.) * wave * 9. * unit;

  bend *= 1. - .8 * smoothstep(.8, .88, q.y);
  float amount = length(bend) / unit;
  bend *= smoothstep(.1, .8, amount);
  vec2 from = at - bend, f = from / size;

  vec2 away = q - .5;
  float corner = dot(away, away) * 2.;
  float blur = smoothstep(.5, .95, corner);
  float split = rich * smoothstep(8., 26., amount) * 1.7 * unit / max(length(bend), 1.);
  vec3 c = pixel(from, blur);
  if (split > .002) c = vec3(pixel(from + bend * split, blur).r, c.g, pixel(from - bend * split, blur).b);
  c = toLight(c);
  if (typed > .5) {
    vec2 seam = floor(from + .5);
    c = over(c, textureLod(spill, (seam + clamp((from - seam) * scale, -.5, .5)) / size, 0.));
    /* The word gives way with the air, but it never dissolves in the whirl. */
    c = over(c, textureLod(letters, (at - bend * min(1., 9. * unit / max(length(bend), .01))) / size, 0.));
  }
  c = mix(c, textureLod(low, f, 0.).rgb, blur * .55);

  float dash = rush * smoothstep(.02, .55, corner) * (1. - .85 * quiet(q));
  if (abs(dash) > .01) {
    vec3 trail = vec3(0.);
    float start = textureLod(noise, gl_FragCoord.xy / 256., 0.).r;
    for (int i = 0; i < 6; i++) trail += textureLod(low, f - away * dash * .09 * (float(i) + start) / 6., 0.).rgb;
    c = mix(c, trail / 6., min(abs(dash) * 1.4, .8));
  }

  float lamp = light / pow(1. + dot(d, d) / (5200. * unit * unit), 2.);
  if (lamp > .01) {
    float lit = 1.;
    if (rich > .5) {
      vec2 o = 1.5 / size;
      vec2 slope = vec2(luma(textureLod(low, f + vec2(o.x, 0.), 0.).rgb) - luma(textureLod(low, f - vec2(o.x, 0.), 0.).rgb),
        luma(textureLod(low, f + vec2(0., o.y), 0.).rgb) - luma(textureLod(low, f - vec2(0., o.y), 0.).rgb));
      slope /= .02 + luma(c);
      lit += clamp(dot(slope, d) / (length(d) + 14. * unit), -.7, .9);
    }
    c += c * lamp * lit * 1.15 + lamp * lit * .0022;
  }

  float focus = clamp((dFdx(bend.x) - dFdy(bend.y)) * scale, -.7, .9);
  c *= 1. - focus * .42 * smoothstep(.3, 3., amount);
  c *= 1. - .6 * hold * exp(-r * r * 7.);

  vec3 n = normalize(vec3(-bend / (17. * unit), 1.));
  float graze = 1. - n.z;
  vec4 haze = textureLod(air, f, 0.);
  if (graze > .002) {
    vec3 seen = textureLod(air, f + n.xy * .16, 0.).rgb + textureLod(low, f + n.xy * .1, 0.).rgb * .35;
    vec3 l = normalize(vec3(-d, 46. * unit));
    float glint = pow(max(dot(n, normalize(l + vec3(0., 0., 1.))), 0.), 60.);
    c += seen * graze * 1.3 + glint * graze * light * (haze.rgb + .035) * 1.6;
  }

  vec3 whole = textureLod(low, vec2(.5), small).rgb;
  float room = bloom / (1. + luma(whole) * 9.);
  c += haze.rgb * room * 1.05 * (1. - .5 * clamp(luma(c), 0., 1.));
  c += haze.a * vec3(.21, .046, .012) * room * (1. - clamp(peak(c), 0., 1.));
  c += textureLod(streak, f, 0.).rgb * room * gleam;

  c /= pow(1. + corner * corner * .07 * (1. - .8 * smoothstep(.8, .92, q.y)), 2.);

  /* Print: dim scenes are exposed up, colours stay rich, highlights roll off, blacks stay open. */
  c *= clamp(sqrt(.1 / (luma(whole) + .003)), 1., 3.2);
  c = max(mix(vec3(luma(c)), c, 1.14), 0.);
  c = mix(c, .7 + .3 * (1. - exp(-(c - .7) / .3)), step(.7, c));
  vec3 s = pow(max(c, 0.), vec3(1. / 2.2));
  float tone = luma(s);
  vec3 mood = whole + 1e-4;
  mood = mix(vec3(1.), mood / luma(mood), .5);
  s += .035 * mood * (1. - smoothstep(0., .3, tone));
  s *= mix(vec3(1.), pow(mood, vec3(.35)), (1. - smoothstep(0., .45, tone)) * .5);
  s *= mix(vec3(1.), vec3(1.012, 1., .975), smoothstep(.35, .9, tone));

  vec2 speck = gl_FragCoord.xy / max(1., scale * .36) / 256.;
  float grain = textureLod(noise, speck + jump, 0.).r + textureLod(noise, speck + jump.yx + .37, 0.).g - 1.;
  s += grain * (.006 + .022 * smoothstep(0., .16, tone) * pow(1. - min(tone, 1.), 2.5));
  color = vec4(s, 1.);
}`,Cj=`#version 300 es
in vec2 p; out vec2 q;
void main(){ q = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`,wj=e=>`#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D ${e}; uniform float level;
out vec2 q;
void main(){
  int far = int(level), i = gl_VertexID / 6, k = gl_VertexID % 6;
  ivec2 n = textureSize(${e}, far), cell = ivec2(i % n.x, i / n.x);
  float some = 0.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) {
    vec4 c = texelFetch(${e}, clamp(cell + ivec2(x, y), ivec2(0), n - 1), far);
    some += abs(c.r) + abs(c.g) + abs(c.b) + abs(c.a);
  }
  vec2 o = vec2(k == 1 || k == 2 || k == 4 ? 1. : 0., k == 2 || k == 4 || k == 5 ? 1. : 0.);
  q = some > 0. ? (vec2(cell) + o) / vec2(n) : vec2(0.);
  gl_Position = vec4(q * 2. - 1., 0., 1.);
}`,Tj=[`p`,`v`,`home`,`kin`,`seed`,`corner`,`normal`],Ej=1e4,eM=class{#e;#t;#n;#r=new Map;#i=0;settled=!1;primed=!1;broken=null;constructor(e,t,n,r=[]){this.#e=e,this.#t=e.createProgram(),this.#n=[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]].map(([t,n])=>{let r=e.createShader(t);if(!r)throw Error(`Could not create a shader`);return e.shaderSource(r,n),e.compileShader(r),e.attachShader(this.#t,r),r}),Tj.forEach((t,n)=>e.bindAttribLocation(this.#t,n,t)),r.length&&e.transformFeedbackVaryings(this.#t,r,e.INTERLEAVED_ATTRIBS),e.linkProgram(this.#t)}compiled(){let e=this.#e,t=e.getExtension(`KHR_parallel_shader_compile`);return this.#i||=performance.now(),!t||performance.now()-this.#i>Ej||!!e.getProgramParameter(this.#t,t.COMPLETION_STATUS_KHR)}settle(){let e=this.#e;if(this.settled=!0,!e.getProgramParameter(this.#t,e.LINK_STATUS)){let t=this.#n.map(t=>e.getShaderInfoLog(t)).join(`
`);this.broken=Error(t||(e.getProgramInfoLog(this.#t)??`Shader link error`));return}let t=Number(e.getProgramParameter(this.#t,e.ACTIVE_UNIFORMS));for(let n=0;n<t;n++){let t=e.getActiveUniform(this.#t,n)?.name,r=t&&e.getUniformLocation(this.#t,t);r&&this.#r.set(t.replace(`[0]`,``),r)}this.#n.forEach(t=>e.deleteShader(t))}ready(e=!1){if(!this.settled){if(!e&&!this.compiled())return!1;this.settle()}if(this.broken)throw this.broken;return!0}rehearsed(){if(this.broken)throw this.broken;return this.primed}use(e,t={}){let n=this.#e;n.useProgram(this.#t),Object.entries(e).forEach(([e,t],r)=>{n.activeTexture(n.TEXTURE0+r),n.bindTexture(n.TEXTURE_2D,t.texture),n.uniform1i(this.#r.get(e)??null,r)}),this.set(t)}set(e){let t=this.#e;for(let[n,r]of Object.entries(e)){let e=this.#r.get(n);e&&(typeof r==`number`?t.uniform1f(e,r):r instanceof Float32Array?t.uniform4fv(e,r):r.length===2?t.uniform2f(e,r[0],r[1]):t.uniform4f(e,r[0],r[1],r[2],r[3]))}}},tM=new WeakMap;function nM(e,t,n,r=[]){let i=tM.get(e);i||tM.set(e,i=new Map);let a=t+n,o=i.get(a);return o||i.set(a,o=new eM(e,t,n,r)),o}var rM=`#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D path, field, behind, veil, air, wind, noise, matte, pond, sunny, soft_, whole;
uniform vec2 size, epicentre;
uniform float px, t, dt, age, leave, progress, ring, force, beat, playing;
uniform vec4 music, mouse, touch, view, keepOut, key, keyColor;
uniform float unit, layer, kick;

/* music: bass, mid, treble, level. mouse: x, y, vx, vy. touch: presence, charge, speed.
   view: camera x, camera y, dolly, dolly speed. ring and force: the wave let go at epicentre.
   kick: the charge let go of in this frame. key: direction to the light. unit: 1 on a stage 405 high, or 420 wide on phones. */
#define TAU 6.2831853
vec3 toLight(vec3 c){ return pow(max(c, 0.), vec3(2.2)); }
float luma(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
float peak(vec3 c){ return max(c.r, max(c.g, c.b)); }
vec4 soft(vec2 p){
  vec2 i = floor(p), f = p - i;
  return textureLod(noise, (i + f * f * f * (f * (f * 6. - 15.) + 10.) + .5) / 256., 0.);
}
float cloud(vec2 p){ return soft(p).r * .53 + soft(p * 2.1 + 17.).g * .29 + soft(p * 4.3 + 5.).b * .18; }
float sq(float x){ return x * x; }
mat2 spin(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
vec2 snap(vec2 at){
  vec2 seam = floor(at + .5);
  return (seam + clamp((at - seam) * px, -.5, .5)) / size;
}
/* The scene behind the letters, in its own square pixels. */
vec3 scenery(vec2 at){ return toLight(textureLod(behind, snap(at), 0.).rgb); }
/* The finished picture, with what is in front of the letters. */
vec3 finished(vec2 at){ return toLight(textureLod(whole, snap(at), 0.).rgb); }
/* The same scene out of focus: lod 0 is half size, every step doubles the blur. */
vec3 haze(vec2 at, float lod){ return textureLod(veil, at / size, lod).rgb; }
/* Bloom and shafts of the last frame. */
vec3 glow(vec2 at){ return textureLod(air, at / size, 0.).rgb; }
/* Moving air, about 1 for a brisk sweep. */
vec2 gust(vec2 at){ return textureLod(wind, (at / 4. + .5) / vec2(textureSize(wind, 0)), 0.).rg; }
/* Height and slope of a water surface that the pointer has stirred; it keeps rocking. */
vec3 ripple(vec2 at){
  vec2 q = at / size, o = 1. / vec2(textureSize(pond, 0));
  float r = textureLod(pond, q + vec2(o.x, 0.), 0.).r, l = textureLod(pond, q - vec2(o.x, 0.), 0.).r;
  float d = textureLod(pond, q + vec2(0., o.y), 0.).r, u = textureLod(pond, q - vec2(0., o.y), 0.).r;
  return vec3((r + l + d + u) * .25, r - l, d - u);
}
/* 1 where the scene has painted something over its title. */
float front(vec2 at){ return smoothstep(.25, .75, textureLod(matte, snap(at), 0.).r); }
/* Position of the strongest light in the scene, and how sure we are. */
vec3 sunlight(){
  vec4 m = texelFetch(sunny, ivec2(0), 0);
  return vec3((m.xy / max(m.w, 1e-6) + .5) * size, smoothstep(.00002, .0004, m.w));
}
/* The printed letters of the last frame, blurred: use it to throw their light on the scene. */
vec4 printed(vec2 at, float lod){ return textureLod(soft_, at / size, lod); }
/* One bad number would spread through the bloom and black out the picture for good. */
vec4 sane(vec4 c){ return any(isnan(c)) || any(isinf(c)) ? vec4(0.) : clamp(c, 0., 60.); }
/* How far the camera will open for this scene: divide light by it to print it at its own strength. */
float exposure(){
  vec3 all = textureLod(veil, vec2(.5), floor(log2(float(max(textureSize(veil, 0).x, textureSize(veil, 0).y))))).rgb;
  return clamp(sqrt(.1 / (luma(all) + .003)), 1., 3.2);
}
/* A surface where less light arrives: deeper and richer in its own colour, and a grey one takes
   some of the colour of the air. Never black: at most .38 darker. Not for what shines. */
vec3 deepen(vec3 c, vec2 at, float o){
  if (o < .004) return c;
  float top = max(peak(c), 1e-4);
  vec3 air_ = haze(at, 4.); air_ /= max(peak(air_), 1e-3);
  vec3 rich = c * pow(c / top + .02, vec3(.5 * o)) * mix(vec3(1.), air_, .4 * o);
  return rich * (luma(c) * (1. - .38 * o) / max(luma(rich), 1e-5));
}
float allowed(vec2 at){
  vec2 a = step(keepOut.xy - 1.5, at) * step(at, keepOut.zw + 1.5);
  return 1. - a.x * a.y;
}
/* The line of the title: x, y and direction at a share s of its length. */
vec3 along(float s){
  float x = clamp(s, 0., 1.) * float(textureSize(path, 0).x - 1);
  int i = int(x); int j = min(i + 1, textureSize(path, 0).x - 1);
  vec4 a = texelFetch(path, ivec2(i, 0), 0), b = texelFetch(path, ivec2(j, 0), 0);
  vec2 dir = mix(a.zw, b.zw, fract(x));
  return vec3(mix(a.xy, b.xy, fract(x)), atan(dir.y, dir.x));
}
/* Where a point of the title lands on the screen, and its scale there. */
vec3 project(vec3 p){
  float far = layer / max(.12, layer - view.z * .62);
  vec2 c = size * vec2(.5, .55);
  float near = 1.5 * size.y / max(1.5 * size.y - p.z, .2 * size.y);
  float s = far * near;
  return vec3(c + (p.xy - c - view.xy / layer) * s, s);
}
`,iM=`
in vec4 p, v, home, kin, seed;
/* p: position and a free number. v: velocity and a free number.
   home: resting place and share of the way along the title. seed: four random numbers.
   kin: direction of the stroke, order of the letter, share along the stroke, kind. */
mat3 turnX(float a){ float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }
mat3 turnY(float a){ float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
mat3 turnZ(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0., -s, c, 0., 0., 0., 1.); }
`,aM=e=>`${rM}
in vec4 p, v, home, kin, seed;
uniform float fresh;
out vec4 newP, newV;
void spring(vec4 p, inout vec4 v, vec3 to, float stiff, float drag){
  v.xyz += (to - p.xyz) * stiff * dt;
  v.xyz *= exp(-drag * dt);
}
/* The pointer parts what is under it, about one letter wide, and never throws it further than
   its reach: springs of 60 or more bring everything back within a second. */
void handle(vec4 p, inout vec4 v, float grip, float reach){
  vec3 seen = project(p.xyz);
  reach = min(reach, 34. * unit);
  vec2 d = seen.xy - mouse.xy; float r = length(d) + .5 * unit, near = exp(-r * r / (reach * reach)) * touch.x;
  vec2 away = d / r;
  float fast = min(length(mouse.zw) / 700., 1.);
  vec2 drag = mouse.zw / max(1., length(mouse.zw) / (500. * unit));
  v.xy += (away * (50. + 460. * fast) * unit + drag * 1.3) * near * grip * dt;
  v.z += near * grip * dt * (90. + 500. * fast) * unit * (seed.x - .3);
  float hold = touch.y * exp(-r * r / (reach * reach * 1.7));
  v.xy += (vec2(-away.y, away.x) * 800. - away * 420.) * hold * grip * dt * unit;
  vec2 e = seen.xy - epicentre; float q = length(e) + 1.;
  v.xyz += vec3(e / q, (seed.y - .5) * 1.4) * kick * 300. * unit * grip * exp(-q * q / sq(34. * unit));
}
/* Moving air, in art pixels per second. */
vec2 airAt(vec3 q){ return gust(project(q).xy) * 220.; }
${e}
void main(){
  newP = p; newV = v;
  if (fresh > .5) born(newP, newV);
  live(newP, newV);
  newP.xyz += newV.xyz * dt;
  if (any(isnan(newP)) || any(isnan(newV))) { newP = home; newV = vec4(0.); }
  gl_Position = vec4(0., 0., 0., 1.); gl_PointSize = 1.;
}`,oM=`#version 300 es
precision mediump float; out vec4 color; void main(){ color = vec4(0.); }`,sM=`
void put(vec2 at, float z){ gl_Position = vec4(at / size * 2. - 1., clamp(-z / (3. * size.y), -.99, .99), 1.); }
`,cM=e=>`${rM}${iM}${sM}
in vec3 corner, normal;
out vec3 n_, tint_, on; out float glow_; out vec2 at_; flat out vec4 who;
${e}
void main(){
  vec3 a = corner, n = normal;
  form(a, n, tint_, glow_);
  vec3 seen = project(p.xyz + a);
  n_ = n; at_ = seen.xy; on = corner; who = vec4(seed.xyz, kin.w);
  put(seen.xy, p.z + a.z);
}`,lM=`
vec3 finish(vec3 tint, vec3 n, float glow, vec2 at){
  float lit = max(dot(n, key.xyz), 0.);
  shine_ = glow;
  vec3 sky = haze(at, 4.);
  vec3 c = tint * (keyColor.rgb * lit + sky * (.55 + .25 * n.z) + vec3(.05));
  return c + tint * glow / exposure();
}`,uM=(e=lM)=>`${rM}
in vec3 n_, tint_, on; in float glow_; in vec2 at_; flat in vec4 who; out vec4 color;
/* on: the point of the mesh, before it was formed. who: three random numbers and the kind.
   shine_: set it to 1 where the surface is made of light. No corner can darken that. */
float shine_ = 0.;
${e}
void main(){
  vec3 n = normalize(n_);
  vec3 c = finish(tint_, n, glow_, at_);
  color = sane(vec4(c, 1. + clamp(shine_, 0., 1.)));
}`,dM=`${rM}
in vec2 q; out vec4 color; uniform sampler2D plate, shade; uniform float reach;
/* The occlusion of this pixel and of three neighbours at the same height. */
float shaded(ivec2 at){
  if (reach <= 0.) return 0.;
  ivec2 last = textureSize(shade, 0) - 1;
  float z = texelFetch(shade, at, 0).g, sum = 0., all = 0.;
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) {
    vec2 there = texelFetch(shade, min(at + ivec2(x, y), last), 0).rg;
    float w = max(1. - abs(there.g - z) / (reach * .6), 0.);
    sum += there.r * w; all += w;
  }
  return max(sum / all - .02, 0.);
}
void main(){
  vec2 at = q * size, tiles = vec2(textureSize(plate, 0)), u = q * tiles, seam = floor(u + .5);
  float sharp = px * size.x / tiles.x;
  vec2 from = (seam + clamp((u - seam) * sharp, -.5, .5)) / tiles;
  vec4 c = textureLod(plate, from, 0.);
  ivec2 cell = min(ivec2(u), textureSize(plate, 0) - 1);
  float dull = clamp(2. - texelFetch(plate, cell, 0).a, 0., 1.);
  c = vec4(deepen(c.rgb, at, shaded(cell) * dull), min(c.a, 1.));
  color = c * (1. - front(at)) * allowed(at);
}`,fM=`${rM}
in vec2 q; out vec4 color; uniform float contact;
void main(){
  vec2 at = q * size, off = key.xy * -2.5 * unit;
  float lod = max(log2(5. * unit * float(textureSize(soft_, 0).x) / size.x), 0.), near = 0.;
  for (int i = 0; i < 4; i++) near += printed(at - off + (vec2(i & 1, i >> 1) * 2. - 1.) * 3.5 * unit, lod).a;
  float o = smoothstep(.05, .8, near * .25) * contact * (1. - front(at)) * smoothstep(.55, 1.4, age) * (1. - smoothstep(0., .35, leave));
  vec3 c = finished(at), dark = deepen(c, at, o);
  float a = .5 * o;
  color = sane(vec4(max(dark - c * (1. - a), 0.), a)) * allowed(at);
}`,pM=e=>`${rM}${iM}${sM}
out vec2 uv; out vec3 color_; out vec2 at_; out float far_;
${e}
void main(){
  float radius, stretch; vec3 c;
  spark(radius, stretch, c);
  vec2 o = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  vec3 seen = project(p.xyz);
  vec2 dir = length(v.xy) > .01 ? normalize(v.xy) : vec2(1., 0.);
  float r = max(radius * seen.z, .8 / px);
  float reach = r + stretch * seen.z;
  vec2 at = seen.xy + dir * o.x * reach + vec2(-dir.y, dir.x) * o.y * r;
  uv = o; at_ = at; far_ = reach / r;
  color_ = max(c, 0.) * (radius > 0. ? min(1., radius * seen.z * px / .8) : 0.) / exposure();
  put(at, 0.);
}`,mM=`${rM}
in vec2 uv, at_; in vec3 color_; in float far_; out vec4 color;
void main(){
  vec2 a = vec2(max(abs(uv.x) * far_ - (far_ - 1.), 0.), uv.y);
  float r = dot(a, a);
  if (r > 1.) discard;
  float k = (1. - r) * (1. - r);
  color = sane(vec4(color_ * (k * .35 + k * k * k * 1.1), 0.)) * (1. - front(at_)) * allowed(at_);
}`,hM=e=>`${rM}${iM}${sM}
out vec2 uv; out vec4 load; out float depth_;
${e}
void main(){
  vec2 radii; float angle, weight, extra;
  drop(radii, angle, weight, extra);
  vec2 o = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  vec3 seen = project(p.xyz);
  float c = cos(angle), s = sin(angle);
  vec2 at = seen.xy + mat2(c, s, -s, c) * (o * radii) * seen.z;
  uv = o; depth_ = min(radii.x, radii.y) * seen.z;
  load = vec4(weight, extra, v.xy / 200.);
  if (weight <= 0.) at = vec2(-99.);
  put(at, 0.);
}`,gM=e=>`#version 300 es
precision highp float;
in vec2 uv; in vec4 load; in float depth_; out vec4 color;
void main(){
  float r = dot(uv, uv);
  if (r > 1.) discard;
  ${e===`sum`?`float k = (1. - r) * (1. - r) * load.x; color = vec4(k, k * load.yzw);`:`float k = (1. - sqrt(r)) * depth_ * load.x; color = vec4(k, load.y, 0., 0.);`}
}`,_M=e=>`${rM}
in vec2 q; out vec4 color;
/* Sum of the drops here, their extra number and velocity, each times that sum. */
vec4 body(vec2 at){ return textureLod(field, at / size, 0.); }
/* Slope of the body, over a distance of w. */
vec2 slope(vec2 at, float w){
  return vec2(body(at + vec2(w, 0.)).r - body(at - vec2(w, 0.)).r, body(at + vec2(0., w)).r - body(at - vec2(0., w)).r) / (2. * w);
}
/* 0 to 1 where two bodies meet in a groove: use it with deepen, never on things made of light. */
float crease(vec2 at, float reach){
  float h = body(at).r, sum = 0.;
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(cos(float(i) * .7854), sin(float(i) * .7854)) * reach;
    sum += max(min(body(at + o).r, body(at - o).r) - h, 0.);
  }
  return clamp(sum / reach * 1.6, 0., 1.);
}
${e}
void main(){
  vec2 at = q * size;
  color = sane(ink(at)) * (1. - front(at)) * allowed(at);
}`,vM=e=>`${rM}
in vec2 q; out vec4 color;
${e}
void main(){
  vec2 at = q * size;
  /* It fades in once the scene is there and lets go of it before the letters do. */
  float here = smoothstep(.55, 1.4, age) * (1. - smoothstep(0., .35, leave));
  color = sane(spill(at)) * allowed(at) * here;
}`,yM=`#version 300 es
precision highp float;
in vec2 q; out vec4 color;
`,bM=`${yM}
uniform sampler2D image, behind;
float moved(ivec2 c){
  c = clamp(c, ivec2(0), textureSize(image, 0) - 1);
  vec3 d = abs(texelFetch(image, c, 0).rgb - texelFetch(behind, c, 0).rgb);
  return max(d.r, max(d.g, d.b));
}
void main(){
  ivec2 c = ivec2(gl_FragCoord.xy);
  float d = max(moved(c), max(max(moved(c + ivec2(1, 0)), moved(c - ivec2(1, 0))), max(moved(c + ivec2(0, 1)), moved(c - ivec2(0, 1)))));
  color = vec4(smoothstep(.012, .05, d));
}`,xM=`${yM}
uniform sampler2D image;
float m(ivec2 c){ return texelFetch(image, clamp(c, ivec2(0), textureSize(image, 0) - 1), 0).r; }
void main(){
  ivec2 c = ivec2(gl_FragCoord.xy);
  color = vec4(min(m(c), min(min(m(c + ivec2(1, 0)), m(c - ivec2(1, 0))), min(m(c + ivec2(0, 1)), m(c - ivec2(0, 1))))));
}`,SM=`${yM}
uniform sampler2D image;
void main(){ color = vec4(textureLod(image, q, 0.).a); }`,CM=`${yM}
uniform sampler2D image;
void main(){ color = vec4(pow(textureLod(image, q, 0.).rgb, vec3(2.2)), 1.); }`,wM=`${yM}
uniform sampler2D veil;
void main(){
  vec3 c = textureLod(veil, q, 2.).rgb;
  float w = max(dot(c, vec3(.2126, .7152, .0722)) - .5, 0.); w *= w; w *= w * 16.;
  color = vec4((q - .5) * w, 0., w);
}`,TM=`${yM}
uniform sampler2D image;
void main(){ color = textureLod(image, vec2(.5), 5.); }`,EM=`${yM}
uniform sampler2D pond; uniform vec2 size, epicentre; uniform vec4 mouse, touch; uniform float kick, pace;
void main(){
  vec2 o = 1. / vec2(textureSize(pond, 0)), at = q * size;
  vec2 me = textureLod(pond, q, 0.).rg;
  float around = (textureLod(pond, q + vec2(o.x, 0.), 0.).r + textureLod(pond, q - vec2(o.x, 0.), 0.).r
    + textureLod(pond, q + vec2(0., o.y), 0.).r + textureLod(pond, q - vec2(0., o.y), 0.).r) * .25;
  vec2 d = at - mouse.xy; float r = dot(d, d) / 420.;
  float v = me.g + ((around - me.r) * .9 - me.r * .012) * pace;
  /* A finger dragged through water piles it up ahead and leaves a trough behind. */
  v += dot(d, mouse.zw) * .000022 * exp(-r) * touch.x * pace;
  v -= touch.y * .05 * exp(-r * .4) * pace;
  vec2 e = at - epicentre;
  v += kick * 1.6 * exp(-dot(e, e) / 700.);
  v *= 1. - .017 * pace;
  color = vec4(clamp(me.r + v * pace, -3., 3.), v, 0., 1.);
}`,eN=`${yM}
uniform sampler2D image;
void main(){
  vec2 o = 1. / vec2(textureSize(image, 0));
  color = (textureLod(image, q + o * vec2(-1., -1.), 0.) + textureLod(image, q + o * vec2(1., -1.), 0.)
    + textureLod(image, q + o * vec2(-1., 1.), 0.) + textureLod(image, q + o, 0.)) * .25;
}`,tN=`${rM}
in vec2 q; out vec4 color; uniform sampler2D plate; uniform float reach;

uniform sampler2D depth;
/* Height of the solid thing here, in art pixels towards the viewer. */
float high(ivec2 at){
  float d = texelFetch(depth, clamp(at, ivec2(0), textureSize(depth, 0) - 1), 0).r;
  return d > .9999 ? -9e3 : (1. - 2. * d) * 3. * size.y;
}
/* The slope of the face this point lies on, from whichever neighbour shares it. */
float lean(float a, float b){
  float d = abs(a) < abs(b) ? a : b;
  return abs(d) > 24. ? 0. : clamp(d, -6., 6.);
}
void main(){
  ivec2 at = ivec2(gl_FragCoord.xy);
  float z = high(at), s = size.x / float(textureSize(depth, 0).x);
  color = vec4(0., z, 0., 0.);
  if (z < -8e3) return;
  vec3 n = normalize(vec3(
    -lean((z - high(at - ivec2(1, 0))) / s, (high(at + ivec2(1, 0)) - z) / s),
    -lean((z - high(at - ivec2(0, 1))) / s, (high(at + ivec2(0, 1)) - z) / s),
    1.));
  /* Four turns of the same spiral, evened out where the plate is laid. */
  float turn = float((at.x & 1) + 2 * (at.y & 1)) * .25 * TAU, sum = 0.;
  for (int i = 0; i < 11; i++) {
    float a = turn + float(i) * 2.39996, far = reach * pow((float(i) + .6) / 11., .7);
    ivec2 o = ivec2(round(vec2(cos(a), sin(a)) * far / s));
    if (o == ivec2(0)) continue;
    vec3 way = vec3(vec2(o) * s, high(at + o) - z);
    /* Things far in front are another matter: they pass, they do not touch. */
    float k = max(dot(way, n) / length(way) - .1, 0.) * (1. - smoothstep(reach, reach * 3., way.z));
    if (k > 0.) sum += k * clamp(2. - texelFetch(plate, at + o, 0).a, 0., 1.);
  }
  color.r = clamp(sum * .34, 0., 1.);
}`,nN=class{#e;#t;occlude;#n=!1;contact;#r=null;constructor(e,t){this.#e=e,this.#t=t,this.occlude=nM(e,wj(`plate`),tN),this.contact=nM(e,Cj,fM)}ready(){if(this.#n)return!1;try{return this.occlude.rehearsed()&&this.contact.rehearsed()}catch(e){return console.warn(`Titles do without occlusion`,e),this.#n=!0,!1}}of(e,t,n,r,i){let a=this.#e,o=this.#i(e),s={texture:e.depth,w:e.w,h:e.h};return a.bindFramebuffer(a.FRAMEBUFFER,o.frame),a.viewport(0,0,o.w,o.h),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),this.occlude.use({...t,plate:e,depth:s},{...n,reach:r,level:i}),a.drawArrays(a.TRIANGLES,0,6*(e.w>>i)*(e.h>>i)),o}#i({w:e,h:t}){return this.#r?.w===e&&this.#r.h===t||(this.#r&&this.#t.discard(this.#r),this.#r=this.#t.pair(e,t)),this.#r}},rN=1.1,iN=new WeakMap;function aN(e,t){let n=iN.get(e);if(n?.stage===t)return n.swarms;let r=e.swarms(t);return iN.set(e,{stage:t,swarms:r}),r}var oN=class{design;stage;swarms;path;behind=document.createElement(`canvas`);front=null;keepOut;age=0;leave=0;shown=!1;failed=!1;moment=null;#e;constructor(e,t,n,r=0){this.design=e,this.stage=t,this.keepOut=n,this.age=r,this.swarms=aN(e,t),this.path=e.path?.(t)??null,this.behind.width=t.w,this.behind.height=t.h;let i=this.behind.getContext(`2d`,{alpha:!1});if(!i)throw Error(`Canvas 2D is not available`);this.#e=i}draw(e,t,n){this.front=n??null,this.#e.drawImage(e.canvas,0,0),this.shown=!0,this.#t(t)}depart(e){return this.leave=Math.min(1,this.leave+e.dt/(this.design.leaveSeconds??rN)),this.shown=!1,this.#t(e),this.leave<1}#t(e){this.age+=e.dt,this.moment={f:e,stage:this.stage,age:this.age,leave:this.leave}}},sN=2,cN=3,lN=1e3,uN=4,dN=50,fN=class{#e;#t=[];#n=!1;#r=null;#i=[];#a=!1;constructor(e){this.#e=e}add(e,t,n){if(e.primed||this.#i.some(t=>t.program===e))return;let r=this.#t.find(t=>t.program===e);(!r||!r.urgent&&n)&&(r&&this.#t.splice(this.#t.indexOf(r),1),this.#t.push({program:e,draw:t,urgent:n}))}tend(e){let t=this.#e;for(this.#n=e;this.#i.length&&this.#c(this.#i[0].done);){let[{program:e,done:n,at:r}]=this.#i.splice(0,1);this.#a=performance.now()-r>dN,t.deleteSync(n),e.primed=!0}let n=this.#o().filter(({program:e})=>e.settled);if(!n.length||this.#i.length)return;let r=performance.now();for(let e of n.slice(0,n[0].urgent&&!this.#a?uN:1)){this.#t.splice(this.#t.indexOf(e),1);let{program:n,draw:i}=e;if(n.broken)continue;i();let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);this.#i.push({program:n,done:a,at:r})}}rest(){if(this.#r||!this.#s().length)return;let e=this.#e,t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);this.#r={sync:t,since:performance.now()},e.flush(),window.setTimeout(this.#l,cN)}#o(){let e=this.#t.filter(e=>e.urgent);return e.length?e:this.#n?this.#t:[]}#s(){return this.#o().filter(({program:e})=>!e.settled)}#c(e){let t=this.#e;return!e||t.getSyncParameter(e,t.SYNC_STATUS)===t.SIGNALED}#l=()=>{if(!this.#r)return;let{sync:e,since:t}=this.#r,n=performance.now();if(!this.#c(e)&&n-t<lN)window.setTimeout(this.#l,cN);else{this.#e.deleteSync(e),this.#r=null;for(let{program:e}of this.#s())if(e.compiled()&&(e.settle(),performance.now()-n>sN))return}}},pN=4,mN=16,hN=e=>Tj.indexOf(e);function gN(e,t){let n=nM(e,aM(t.live),oM,[`newP`,`newV`]);return t.as===`solid`?[n,nM(e,cM(t.form),uM(t.finish))]:t.as===`light`?[n,nM(e,pM(t.form),mM)]:[n,nM(e,hM(t.form),gM(t.blend??`sum`))]}var _N=class{plan;count;life;look;#e;#t;#n;#r=null;#i;#a;#o;#s=0;#c=!0;constructor(e,t){this.#e=e,this.plan=t,this.count=t.seats.length,[this.life,this.look]=gN(e,t);let n=td(this.count*7+11),r=new Float32Array(this.count*pN*3),i=new Float32Array(this.count*pN*2);t.seats.forEach((e,t)=>{let{x:a,y:o,z:s=0,s:c=0,angle:l=0,order:u=0,own:d=0,kind:f=0}=e;r.set([a,o,s,c,l,u,d,f,n(),n(),n(),n()],t*12),i.set([a,o,s,0],t*8)}),this.#t=this.#l(r,e.STATIC_DRAW),this.#n=[this.#l(i,e.DYNAMIC_COPY),this.#l(i,e.DYNAMIC_COPY)],t.as===`solid`&&(this.#r=this.#l(t.mesh,e.STATIC_DRAW)),this.#i=this.#n.map(e=>this.#u(e,0)),this.#a=this.#n.map(e=>this.#u(e,1)),this.#o=e.createTransformFeedback()}#l(e,t){let n=this.#e,r=n.createBuffer();return n.bindBuffer(n.ARRAY_BUFFER,r),n.bufferData(n.ARRAY_BUFFER,e,t),r}#u(e,t){let n=this.#e,r=n.createVertexArray();n.bindVertexArray(r);let i=(e,t,r,i,a)=>{n.enableVertexAttribArray(hN(e)),n.vertexAttribPointer(hN(e),t,n.FLOAT,!1,r,i),n.vertexAttribDivisor(hN(e),a)};return n.bindBuffer(n.ARRAY_BUFFER,e),i(`p`,4,32,0,t),i(`v`,4,32,mN,t),n.bindBuffer(n.ARRAY_BUFFER,this.#t),i(`home`,4,48,0,t),i(`kin`,4,48,mN,t),i(`seed`,4,48,32,t),this.#r&&t&&(n.bindBuffer(n.ARRAY_BUFFER,this.#r),i(`corner`,3,24,0,0),i(`normal`,3,24,12,0)),n.bindVertexArray(null),r}rehearsed(){return this.life.rehearsed()&&this.look.rehearsed()}move(){let e=this.#e;this.life.set({fresh:+!!this.#c}),this.#c=!1,e.bindVertexArray(this.#i[this.#s]),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,this.#o),e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,0,this.#n[1-this.#s]),e.enable(e.RASTERIZER_DISCARD),e.beginTransformFeedback(e.POINTS),e.drawArrays(e.POINTS,0,this.count),e.endTransformFeedback(),e.disable(e.RASTERIZER_DISCARD),e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,0,null),e.bindTransformFeedback(e.TRANSFORM_FEEDBACK,null),e.bindVertexArray(null),this.#s=1-this.#s}draw(){let e=this.#e;e.bindVertexArray(this.#a[this.#s]),this.plan.as===`solid`?e.drawArraysInstanced(e.TRIANGLES,0,this.plan.mesh.length/6,this.count):e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,this.count),e.bindVertexArray(null)}destroy(){let e=this.#e;[this.#t,...this.#n,this.#r].forEach(t=>e.deleteBuffer(t)),[...this.#i,...this.#a].forEach(t=>e.deleteVertexArray(t)),e.deleteTransformFeedback(this.#o)}},vN=2048,yN=[-9,-9,-8,-8],bN=({wide:e,w:t,h:n})=>e?n/405:t/420,xN=({w:e,h:t})=>Math.max(0,Math.floor(Math.log2(Math.min(e,t)/24))),SN=class{#e;#t;#n;#r=new Map;#i=null;#a=``;#o=!0;#s;#c;#l;#u=null;#d;#f;#p;blank;#m;constructor(e,t){this.#e=e,this.#t=t,this.#m=t.deep?wj(`field`):Cj;let n=t=>nM(e,Cj,t);this.#n={grow:n(bM),shrink:n(xM),veil:n(CM),gauge:n(wM),sum:n(TM),pond:n(EM),small:n(eN),lay:nM(e,t.deep?wj(`plate`):Cj,dM),cover:n(SM)},this.#s={texture:ij(e),w:1,h:1},this.#c={texture:ij(e),w:1,h:1},this.#l=this.#s,this.blank=t.target(1,1),this.#d=new nN(e,t),this.#f=new fN(e),this.#p={plain:t.target(4,4),plate:this.#P(4,4),pair:t.deep?t.pair(4,4):null};let{lay:r,sum:i,...a}=this.#n;Object.values(a).forEach(e=>this.#g(e,`fill`,!0)),this.#g(i,`ease`,!0),this.#g(r,`over`,!0),this.#h(!1)}tend(e){this.#f.tend(e)}rest(){this.#f.rest()}#h(e){let{pair:t}=this.#p;t&&(this.#g(this.#d.occlude,`fill`,e,t),this.#g(this.#d.contact,`over`,e))}#g(e,t,n,r=this.#p.plain){let i=this.#e;this.#f.add(e,()=>{e.use({image:this.blank}),t===`over`?this.#I(r):t===`ease`?this.#F(r,0):this.#V(r),i.bindFramebuffer(i.FRAMEBUFFER,null)},n)}#_(e,t){let n=this.#e,[r,i]=gN(n,e),a=e.seats.slice(0,1),o=()=>new _N(n,e.as===`solid`?{...e,seats:a,mesh:e.mesh.subarray(0,18)}:{...e,seats:a});this.#f.add(r,()=>{let e=o();r.use({path:this.blank}),e.move(),e.destroy()},t),this.#f.add(i,()=>{let t=o(),{plate:r,plain:a}=this.#p,s=e.as===`solid`,c=s?r:a;i.use({path:this.blank}),n.bindFramebuffer(n.FRAMEBUFFER,c.frame),n.viewport(0,0,c.w,c.h),s?n.enable(n.DEPTH_TEST):this.#v(e),t.draw(),n.disable(n.DEPTH_TEST),this.#y(),n.bindFramebuffer(n.FRAMEBUFFER,null),t.destroy()},t)}#v(e){let t=this.#e;t.enable(t.BLEND),t.blendEquation(e.as===`fluid`&&e.blend===`max`?t.MAX:t.FUNC_ADD),t.blendFunc(t.ONE,t.ONE)}#y(){let e=this.#e;e.blendEquation(e.FUNC_ADD),e.disable(e.BLEND)}#b(e){let t=this.#r.get(e);if(t)return t;let{design:n,swarms:r,path:i}=e;this.#x(n,r,!0);let a=r.map(e=>new _N(this.#e,e)),o={swarms:a,inks:new Map(a.flatMap(e=>e.plan.as===`fluid`?[[e,nM(this.#e,this.#m,_M(e.plan.ink))]]:[])),spill:n.spill?nM(this.#e,Cj,vM(n.spill)):null,path:this.#C(i),fresh:!0};return this.#r.set(e,o),o}warm(e,t){this.#x(e,aN(e,t),!1)}#x(e,t,n){let r=this.#e;for(let e of t)this.#_(e,n),e.as===`fluid`&&this.#g(nM(r,this.#m,_M(e.ink)),`over`,n);e.spill&&this.#g(nM(r,Cj,vM(e.spill)),`over`,n),t.some(e=>e.as===`solid`)&&this.#h(n)}#S({swarms:e,inks:t,spill:n}){return[...e,...t.values(),...n?[n]:[]].every(e=>e.rehearsed())}#C(e){let t=this.#e,n=ij(t);t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST);let r=e?.points??[{x:0,y:0,angle:0}],i=new Float32Array(vN*4);for(let e=0;e<vN;e++){let{x:t,y:n,angle:a}=r[Math.round(e/2047*(r.length-1))];i.set([t,n,Math.cos(a),Math.sin(a)],e*4)}return t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,vN,1,0,t.RGBA,t.FLOAT,i),{texture:n,w:vN,h:1}}#w(e){e.swarms.forEach(e=>e.destroy()),this.#e.deleteTexture(e.path.texture)}print(e,t,n,r){let i=e.filter(e=>e!==null&&!e.failed);for(let[e,t]of this.#r)i.includes(e)||(this.#w(t),this.#r.delete(e));if(!i.length)return null;let a=this.#E(r,t,n);try{if(!Object.values(this.#n).every(e=>e.rehearsed()))return null;this.#O(i[0],a,r)}catch(e){return this.#T(i,e),null}this.#o=!0,this.#B(a.spill);for(let e of i)if(e.moment)try{let t=this.#b(e);if(!this.#S(t)){e.age=0;continue}this.#D(e,a,r),this.#k(e,t,a,r)}catch(t){this.#T([e],t)}return this.#L(a.letters),this.#n.small.use({image:a.letters}),this.#V(a.soft),this.#z(a.soft),{letters:a.letters,soft:a.soft,spill:a.spill}}#T(e,t){console.warn(`Lettering failed, its song shows no title`,t),e.forEach(e=>e.failed=!0)}#E({now:e,fine:t},n,r){let i=t?1:.5,a=[e.w,e.h,n,r,i].join();return this.#i&&a===this.#a||(this.#i&&Object.values(this.#i).flat().forEach(e=>this.#t.discard(e)),this.#a=a,this.#i=function(e,t,n,r,i){return{letters:e.target(r,i),fields:[e.target(r/2,i/2,!0)],soft:e.target(r/4,i/4,!0),spill:e.target(t,n),matte:[e.target(t,n),e.target(t,n)],veil:e.target(t/2,n/2,!0),gauge:e.target(32,32,!0),sunny:e.target(1,1),pond:[e.target(t/2,n/2),e.target(t/2,n/2)]}}(this.#t,e.w,e.h,n*i,r*i),this.#z(this.#i.soft)),this.#i}#D(e,t,{now:n,dt:r}){let i=this.#e,{grow:a,shrink:o,veil:s,gauge:c,sum:l}=this.#n,u=n;if(e.shown){let{behind:r,front:s}=e;i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.#s.texture),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,r),u=this.#s={...this.#s,w:r.width,h:r.height},s?(i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.#c.texture),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,s),this.#n.cover.use({image:this.#c})):(a.use({image:n,behind:u}),this.#V(t.matte[1]),o.use({image:t.matte[1]})),this.#V(t.matte[0])}else this.#B(t.matte[0]);s.use({image:u}),this.#V(t.veil),this.#z(t.veil),c.use({veil:t.veil}),this.#V(t.gauge),this.#z(t.gauge),l.use({image:t.gauge}),this.#F(t.sunny,1-Math.exp(-r/.4)),this.#l=u}#O({moment:e},t,{now:n,epicentre:r,dt:i}){if(!e)return;let{mouse:a}=e.f;for(let e=0;e<2;e++){let[o,s]=t.pond;this.#n.pond.use({pond:o},{size:[n.w,n.h],epicentre:r,mouse:[a.x,a.y,a.vx,a.vy],touch:[+!!a.here,a.charge,0,0],kick:e?0:a.release,pace:Math.min(1,i*60)}),this.#V(s),t.pond=[s,o]}}#k(e,t,n,r){let{moment:i,design:a}=e;if(!i)return;let o=this.#e,{now:s,wind:c,noise:l,air:u}=r,d=bN(e.stage),f={...this.#M(e,i,r),px:n.letters.w/s.w},p={path:t.path,field:this.blank,behind:this.#l,veil:n.veil,air:u,wind:c,noise:l,matte:n.matte[0],pond:n.pond[0],sunny:n.sunny,soft_:n.soft,whole:s};for(let n of t.swarms){let i=t.fresh&&e.age>.1?Math.min(e.age,3):0,a=i?Math.ceil(i/.02):Math.min(4,Math.ceil(r.dt/.02)),o=i?.02:Math.min(.02,r.dt/a);n.life.use(p,{...f,layer:n.plan.z??1,dt:o});for(let e=0;e<a;e++)e&&n.life.set({kick:0}),n.move()}t.fresh=!1;let m=r.fine&&this.#t.deep&&this.#d.ready();a.contact&&m&&(this.#d.contact.use(p,{...f,contact:a.contact}),this.#I(n.spill)),t.spill&&(t.spill.use(p,{...f,px:1}),this.#I(n.spill));let h=t.swarms.filter(e=>e.plan.as===`solid`),g=t.swarms.filter(e=>e.plan.as===`fluid`),{w:_,h:v}=n.fields[0];for(;n.fields.length<g.length;)n.fields.push(this.#t.target(_,v,!0));let y=e=>n.fields[g.indexOf(e)];for(let e of g)this.#A(e,y(e),p,f);let b=h.length?this.#j(h,a.grain??1,p,f):null;for(let e of t.swarms){let{plan:r,look:i}=e,s={...f,layer:r.z??1};if(r.as===`solid`){if(e!==h[0]||!b)continue;let t=m?(a.crease??6)*d:0,r=t?this.#d.of(b,p,f,t,xN(b)):this.blank;this.#n.lay.use({...p,plate:b,shade:r},{...f,reach:t}),this.#R(n.letters,b,this.#n.lay)}else if(r.as===`light`)i.use(p,s),this.#L(n.letters),o.viewport(0,0,n.letters.w,n.letters.h),this.#v(r),e.draw(),this.#y();else{let r=t.inks.get(e);if(!r)continue;r.use({...p,field:y(e)},s),this.#R(n.letters,y(e),r)}}}#A(e,t,n,r){let i=this.#e,{plan:a,look:o}=e;this.#B(t),i.viewport(0,0,t.w,t.h),o.use(n,{...r,layer:a.z??1}),this.#v(a),e.draw(),this.#y(),this.#t.deep&&this.#z(t)}#j(e,t,n,r){let i=this.#e,[a,o]=r.size,s=this.#N(a*t,o*t);this.#B(s),i.viewport(0,0,s.w,s.h),i.clear(i.DEPTH_BUFFER_BIT),i.enable(i.DEPTH_TEST);for(let t of e)t.look.use(n,{...r,layer:t.plan.z??1}),t.draw();return i.disable(i.DEPTH_TEST),this.#t.deep&&this.#z(s),s}#M({design:e,keepOut:t,stage:n},r,i){let{f:a,age:o,leave:s}=r,{camera:c,mouse:l}=a,[u,d,f]=e.key?.from??[-.4,-.6,.7],[p,m,h]=e.key?.color??[1,.96,.88],g=Math.hypot(u,d,f);return{size:[i.now.w,i.now.h],epicentre:i.epicentre,ring:i.ring,force:i.force,t:i.t,dt:Math.min(.034,i.dt),age:o,leave:s,unit:bN(n),layer:1,kick:l.release,progress:a.progress,beat:a.beat,playing:+!!a.playing,music:[a.bass,a.mid,a.treble,a.level],mouse:[l.x,l.y,l.vx,l.vy],touch:[+!!l.here,l.charge,l.speed,0],view:[c.x,c.y,c.dolly,c.speed],key:[u/g,d/g,f/g,0],keyColor:[p,m,h,1],keepOut:t?[t.x,t.y,t.x+t.w,t.y+t.h]:yN,...e.tune?.(r)}}#N(e,t){let n=Math.round(e),r=Math.round(t);return this.#u?.w===n&&this.#u.h===r||(this.#u&&(this.#e.deleteTexture(this.#u.depth),this.#t.discard(this.#u)),this.#u=this.#P(n,r)),this.#u}#P(e,t){let n=this.#e,r=this.#t.target(e,t,!0),i=ij(n);n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST);let{DEPTH_COMPONENT24:a,DEPTH_COMPONENT:o,UNSIGNED_INT:s}=n;return n.texImage2D(n.TEXTURE_2D,0,a,e,t,0,o,s,null),n.bindFramebuffer(n.FRAMEBUFFER,r.frame),n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,i,0),{...r,depth:i}}#F(e,t){let n=this.#e;this.#t.deep&&(n.enable(n.BLEND),n.blendColor(0,0,0,t),n.blendFunc(n.CONSTANT_ALPHA,n.ONE_MINUS_CONSTANT_ALPHA)),this.#V(e),n.disable(n.BLEND)}#I(e){let t=this.#e;t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.#V(e),t.disable(t.BLEND)}#L(e){let t=this.#e;this.#o?this.#B(e):t.bindFramebuffer(t.FRAMEBUFFER,e.frame),t.viewport(0,0,e.w,e.h),this.#o=!1}#R(e,t,n){let r=this.#e;if(this.#L(e),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),this.#t.deep){let e=xN(t);n.set({level:e}),r.drawArrays(r.TRIANGLES,0,6*(t.w>>e)*(t.h>>e))}else this.#V(e);r.disable(r.BLEND)}#z(e){let t=this.#e;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e.texture),t.generateMipmap(t.TEXTURE_2D)}#B(e){let t=this.#e;t.bindFramebuffer(t.FRAMEBUFFER,e.frame),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}#V(e){let t=this.#e;t.bindFramebuffer(t.FRAMEBUFFER,e.frame),t.viewport(0,0,e.w,e.h),t.drawArrays(t.TRIANGLES,0,3)}},CN=1.05,wN=3,TN=256;function EN(e,t,n){return{low:e.target(t/2,n/2,!0),glow:[4,8,16,32,64].map(r=>e.target(t/r,n/r)),gauge:e.target(32,32,!0),sun:e.target(1,1),shafts:[e.target(t/4,n/4),e.target(t/4,n/4)],flare:[0,1,2].map(()=>e.target(t/8,n/2)),air:e.target(t/4,n/4),before:e.target(t,n),mixed:e.target(t,n)}}var eP=({w:e,h:t})=>[1/e,1/t],tP=class{canvas;#e;#t;#n;#r;#i;#a=null;#o;#s;#c;#l=new Float32Array;#u=1;#d=-1;#f=[0,0];#p={age:9,force:0,x:0,y:0};#m=0;#h=0;#g=0;#_=0;#v=0;#y=3;#b;constructor(e){this.canvas=e;let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1});if(!t)throw Error(`WebGL 2 is not available`);this.#e=t,t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),this.#t=new aj(t),this.#b=this.#t.deep,this.#n={plain:new rj(t,lj),half:new rj(t,dj),bright:new rj(t,fj),down:new rj(t,pj),up:new rj(t,mj),gauge:new rj(t,hj),sum:new rj(t,gj),shafts:new rj(t,_j),flare:new rj(t,vj),streak:new rj(t,yj),air:new rj(t,bj),crossing:new rj(t,xj),print:new rj(t,Sj)},this.#i=new SN(t,this.#t),this.#r=EN(this.#t,1,1),this.#n.crossing.run(this.#r.mixed,{image:this.#r.before}),this.#o={texture:ij(t),w:1,h:1},this.#s={texture:ij(t),w:1,h:1},this.#c={texture:ij(t,{repeat:!0}),w:TN,h:TN};let n=td(7),r=Uint8Array.from({length:TN**2*4},()=>n()*256);t.texImage2D(t.TEXTURE_2D,0,t.RGBA,TN,TN,0,t.RGBA,t.UNSIGNED_BYTE,r)}warm(e,t){this.#i.warm(e,t)}dissolveFrom(e){let t=this.#r;this.#u<1&&this.#u>0?[t.mixed,t.before]=[t.before,t.mixed]:(this.#S(e),this.#n.plain.run(this.#r.before,{image:this.#o})),this.#u=0,this.#d=(this.#d+1)%wN,this.#f=[Math.random(),Math.random()]}render(e,t){let{dt:n,flow:r,mouse:i,bloom:a,cameraSpeed:o=0}=t;this.#g=(this.#g+n)%600,this.#x(n),this.#i.tend(this.#u===1&&n<.03),this.#S(e),this.#O(r);let{w:s,h:c}=this.#o,l=Math.sqrt(s*c)/360;this.#p.age+=n,i.release&&(this.#p={age:0,force:i.release,x:i.x,y:i.y});let u=330*l*(1-Math.exp(-this.#p.age*1.9)),d=this.#p.age<2?Math.sqrt(this.#p.force)*Math.exp(-this.#p.age*2.6):0,f=this.#C(n);this.#a=this.#i.print(t.titles??[],this.canvas.width,this.canvas.height,{now:this.#o,air:this.#r.air,wind:this.#s,noise:this.#c,dt:n,t:this.#g,epicentre:[this.#p.x,this.#p.y],ring:u,force:d,fine:this.#b}),this.#E(f,n),this.#m+=(+!!i.here-this.#m)*Math.min(1,n*4),this.#h+=(Math.tanh(o)-this.#h)*Math.min(1,n*9);let{x:p,y:m}=this.#p,{letters:h,spill:g}=this.#w(),{low:_,air:v,flare:y}=this.#r,b=Math.floor(this.#g*24);this.#n.print.run(null,{image:f,low:_,air:v,streak:y[2],wind:this.#s,noise:this.#c,letters:h,spill:g},{typed:+!!this.#a,size:[s,c],scale:this.canvas.width/s,unit:l,bloom:a,t:this.#g,mouse:[i.x,i.y],charge:i.charge,epicentre:[p,m],ring:u,force:d,light:this.#m,rush:this.#h,gleam:1-.85*Math.sin(this.#u*Math.PI),lettering:this.#T(),rich:+!!this.#b,small:Math.floor(Math.log2(Math.max(_.w,_.h))),jump:[b*.7548%1,b*.5698%1]}),this.#i.rest()}#x(e){this.#_=Math.max(0,this.#_+(e>.03?e:-e*1.5)),this.#_>1.4&&this.#b&&(this.#b=!1,this.#y=Math.min(60,this.#y*2)),this.#v=e>.03?0:this.#v+e,!this.#b&&this.#t.deep&&this.#v>this.#y&&(this.#b=!0,this.#_=0)}#S(e){let t=this.#e,{width:n,height:r}=e;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.#o.texture),n===this.#o.w&&r===this.#o.h?t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,e):(t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),this.#o={...this.#o,w:n,h:r},Object.values(this.#r).flat().forEach(e=>this.#t.discard(e)),this.#r=EN(this.#t,n,r),this.#u=1)}#C(e){if(this.#u>=1)return this.#o;this.#u=Math.min(1,this.#u+e/CN);let{before:t,mixed:n}=this.#r;return this.#n.crossing.run(n,{image:this.#o,before:t,noise:this.#c},{size:[this.#o.w,this.#o.h],seed:this.#f,turn:this.#d,k:this.#u,t:this.#g}),n}#w(){let{blank:e}=this.#i;return this.#a??{letters:e,soft:e,spill:e}}#T(){return this.#a?[3,3,4,4]:this.#o.w>this.#o.h*1.05?[.03,.1,.53,.48]:[.03,.07,.97,.21]}#E(e,t){let n=this.#e,{half:r,bright:i,down:a,up:o,gauge:s,sum:c,shafts:l,flare:u,streak:d,air:f}=this.#n,p=this.#r,{low:m,glow:h}=p,g=this.#T(),{soft:_,spill:v}=this.#w();r.run(m,{image:e,letters:_,spill:v},{texel:eP(e),typed:+!!this.#a}),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,m.texture),n.generateMipmap(n.TEXTURE_2D),i.run(h[0],{image:m},{texel:eP(m),lettering:g});for(let e=1;e<h.length;e++)a.run(h[e],{image:h[e-1]},{texel:eP(h[e-1])});if(this.#b){s.run(p.gauge,{image:h[1]}),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.gauge.texture),n.generateMipmap(n.TEXTURE_2D),this.#D(t,.5,()=>c.run(p.sun,{image:p.gauge}));let[e,r]=p.shafts;l.run(e,{image:h[0],sun:p.sun},{reach:.85,first:1}),l.run(r,{image:e,sun:p.sun},{reach:.085,first:0});let[i,a,o]=p.flare;u.run(i,{image:m,sun:p.sun},{texel:eP(m),lettering:g}),d.run(a,{image:i},{stride:1/i.w}),this.#D(t,.12,()=>d.run(o,{image:a},{stride:4/i.w}))}n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE,n.ZERO,n.ONE);for(let e=h.length-1;e>0;e--)o.run(h[e-1],{image:h[e]},{texel:eP(h[e]),share:.86});n.disable(n.BLEND),this.#D(t,this.#u<1?.03:.12,()=>f.run(p.air,{glow:h[0],near:h[1],far:h[2],shafts:p.shafts[1]},{rays:this.#b?.32:0}))}#D(e,t,n){let r=this.#e;this.#t.deep&&(r.enable(r.BLEND),r.blendColor(0,0,0,1-Math.exp(-e/t)),r.blendFunc(r.CONSTANT_ALPHA,r.ONE_MINUS_CONSTANT_ALPHA)),n(),r.disable(r.BLEND)}#O({u:e,v:t,cols:n,rows:r}){let i=this.#e;this.#l.length!==e.length*2&&(this.#l=new Float32Array(e.length*2));for(let n=0;n<e.length;n++)this.#l[n*2]=e[n]/220,this.#l[n*2+1]=t[n]/220;i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.#s.texture),i.texImage2D(i.TEXTURE_2D,0,i.RG16F,n,r,0,i.RG,i.FLOAT,this.#l)}destroy(){this.#e.getExtension(`WEBGL_lose_context`)?.loseContext()}};function nP(e,t,n=1){let r=e>t*1.05;return{px:n,w:e,h:t,wide:r,fx:Math.round(e*(r?.68:.5)),ground:Math.round(t*(r?.76:.42))}}var rP={trap:{kick:[0,.75,2.5],snare:[2],hat:.25},dembow:{kick:[0,1,2,3],snare:[.75,1.5,2.75,3.5],hat:.5}},iP=(e,t,n)=>Math.max(...e.map(e=>Math.exp(-ed(t-e,4)*n)));function aP({bpm:e,groove:t,time:n}){let r=rP[t],i=Math.max(0,n*e)/60,a=i%4;return{kick:iP(r.kick,a,2.6),snare:iP(r.snare,a,3.4),hat:Math.exp(-(i%r.hat)*7),kicks:Math.floor(i/4)*r.kick.length+r.kick.filter(e=>e<=a).length}}var oP=32,sP=45,cP=11e3,lP=class{spectrum=new Float32Array(oP);bass=0;mid=0;treble=0;level=0;beat=0;beats=0;pulse=null;#e=null;#t=null;#n=null;#r=new Uint8Array;#i=new Float32Array(oP).fill(.35);#a=0;#o=1;#s=0;attach(e){if(this.#e)return;let t=new AudioContext,n=t.createAnalyser();n.fftSize=4096,n.smoothingTimeConstant=.55,n.minDecibels=-85,n.maxDecibels=-18;let r=t.createGain();t.createMediaElementSource(e).connect(n),n.connect(r).connect(t.destination),this.#e=t,this.#t=n,this.#n=r,this.#r=new Uint8Array(n.frequencyBinCount)}async resume(){this.#e?.state===`suspended`&&await this.#e.resume()}setVolume(e){this.#n&&this.#e&&this.#n.gain.setTargetAtTime(e**1.6,this.#e.currentTime,.03)}update(e,t,n){n&&this.pulse?this.#l(e,t,this.pulse):n&&this.#t?this.#c(e):this.#u(e,t),this.beat=Math.max(0,this.beat-e*3.6),this.#o+=e}#c(e){let t=this.#t;if(!t||!this.#e)return;t.getByteFrequencyData(this.#r);let n=this.#e.sampleRate/t.fftSize,r=0;for(let t=0;t<oP;t++){let i=Math.floor(sP*(cP/sP)**(t/oP)/n),a=Math.max(i+1,Math.floor(sP*(cP/sP)**((t+1)/oP)/n)),o=0;for(let e=i;e<a;e++)o=Math.max(o,this.#r[e]/255);this.#i[t]=Math.max(.3,o,this.#i[t]-e*.03);let s=K((o/this.#i[t])**2.2),c=s>this.spectrum[t]?28:7;this.spectrum[t]+=(s-this.spectrum[t])*Math.min(1,e*c),r+=this.spectrum[t]}this.level+=(r/oP-this.level)*Math.min(1,e*10),this.bass=this.#d(0,7),this.mid=this.#d(8,20),this.treble=this.#d(21,31);let i=0;for(let e=1;e<12;e++)i+=this.#r[e]/255/11;i>this.#a*1.09+.015&&this.#o>.24&&(this.beat=1,this.beats+=1,this.#o=0),this.#a+=(i-this.#a)*Math.min(1,e*6)}#l(e,t,n){let{kick:r,snare:i,hat:a,kicks:o}=aP(n);for(let n=0;n<oP;n++){let o=.72+.28*Math.sin(t*3.1+n*1.9)*Math.sin(t*1.3-n*.8),s=.3+.25*Math.sin(t*2.2+n*.7),c=(n<8?r*(1-n*.06):n<21?Math.max(i*.85,s):a*.75)*o,l=c>this.spectrum[n]?28:8;this.spectrum[n]+=(c-this.spectrum[n])*Math.min(1,e*l)}this.level+=(.3+r*.3-this.level)*Math.min(1,e*10),this.bass=this.#d(0,7),this.mid=this.#d(8,20),this.treble=this.#d(21,31),o!==this.#s&&(this.#s=o,this.beat=1,this.beats+=1)}#u(e,t){for(let n=0;n<oP;n++){let r=.14+.12*Math.sin(t*1.1+n*.55)+.05*Math.sin(t*2.3-n);this.spectrum[n]+=(r-this.spectrum[n])*Math.min(1,e*3)}this.level+=(.16-this.level)*Math.min(1,e*3),this.bass=this.#d(0,7),this.mid=this.#d(8,20),this.treble=this.#d(21,31)}#d(e,t){let n=0;for(let r=e;r<=t;r++)n+=this.spectrum[r];return n/(t-e+1)}},uP=.95,dP=.3,fP=class{#e=B(`title`);get mode(){return W(this.#e)}set mode(e){V(this.#e,e,!0)}#t=B(0);get selected(){return W(this.#t)}set selected(e){V(this.#t,e,!0)}#n=B(!1);get diving(){return W(this.#n)}set diving(e){V(this.#n,e,!0)}#r=B(null);get scrub(){return W(this.#r)}set scrub(e){V(this.#r,e,!0)}#i=B(null);get hover(){return W(this.#i)}set hover(e){V(this.#i,e,!0)}#a=B(!1);get party(){return W(this.#a)}set party(e){V(this.#a,e,!0)}#o=B(null);get screen(){return W(this.#o)}set screen(e){V(this.#o,e)}listener=new lP;#s;#c;#l;#u=document.createElement(`canvas`);#d;#f=nP(1,1);#p=3;#m=null;#h=null;#g=null;#_=document.createElement(`canvas`);#v;#y=new ug;#b=null;#x=null;#S=[];#C=``;#w=0;#T=null;#E=new pf;#D=new Td;#O=0;#k=null;#A=null;#j={x:0,y:0};#M=new ig;#N=new ug;#P={x:0,y:0};#F=0;#I=0;#L=0;#R=0;#z=0;#B=0;#V;constructor(e,t){this.#s=t,this.#c=new tP(e);let n=this.#u.getContext(`2d`),r=this.#_.getContext(`2d`);if(!n||!r)throw Error(`Canvas is not available`);this.#d=n,this.#v=r,this.#l=new gA(op.map(e=>e.id),4,4),this.#l.oncatch=e=>{bf(e-1),e%8==0&&this.celebrate()},this.#V={t:0,dt:0,bass:0,mid:0,treble:0,level:0,beat:0,beats:0,spectrum:this.listener.spectrum,progress:0,playing:!1,pointerX:0,pointerY:0,flow:this.#M,camera:this.#N,mouse:{x:0,y:0,vx:0,vy:0,speed:0,here:!1,held:!1,charge:0,release:0},title:(e,t)=>this.#b?.draw(e,this.#V,t)},this.resize(),e.addEventListener(`wheel`,this.#H,{passive:!0}),e.addEventListener(`pointermove`,this.#U,{passive:!0})}#H=e=>{let t=e.deltaMode===WheelEvent.DOM_DELTA_LINE?16:1;this.mode===`world`&&this.#N.scroll(e.deltaY*t/1400)};#U=e=>{this.mode===`world`&&e.pointerType===`touch`&&this.#N.scroll(-e.movementY/420)};start(){let e=t=>{this.#R=requestAnimationFrame(e),this.#re(Math.min(.05,(t-this.#I)/1e3||0)),this.#I=t};this.#R=requestAnimationFrame(e),this.#W()}async#W(){let e=op.map(({id:e})=>e),t=op[this.selected].id;for(let n of[t,...e.filter(e=>e!==t)])await EA(n).catch(()=>{})}async#G(e){this.#A=e;try{await EA(e.albumId),this.#A===e&&this.visit(e)}catch{this.#A===e&&(this.diving=!1)}}destroy(){this.#A=null,cancelAnimationFrame(this.#R),clearTimeout(this.#z),clearTimeout(this.#B),this.#c.canvas.removeEventListener(`wheel`,this.#H),this.#c.canvas.removeEventListener(`pointermove`,this.#U),this.#l.destroy(),this.#c.destroy()}celebrate(){this.party=!0,xf(`start`),clearTimeout(this.#B),this.#B=window.setTimeout(()=>this.party=!1,6e3)}scheduleResize(){let{style:e}=this.#c.canvas;e.width=`${window.innerWidth}px`,e.height=`${window.innerHeight}px`,clearTimeout(this.#z),this.#z=window.setTimeout(()=>this.resize(),140)}resize(){let e=Math.min(3,window.devicePixelRatio||1),t=window.innerWidth,n=window.innerHeight,r=Math.max(1,Math.min(t/(t>n*1.05?700:380),n/400));this.#p=Math.max(1,Math.round(r*e))/e;let i=Math.ceil(t/this.#p),a=Math.ceil(n/this.#p),o=this.#c.canvas;if(o.style.width=`${i*this.#p}px`,o.style.height=`${a*this.#p}px`,i===this.#u.width&&a===this.#u.height)return;let s=this.mode===`world`?this.#K():null;if(this.#u.width=this.#_.width=i,this.#u.height=this.#_.height=a,o.width=Math.round(i*this.#p*e),o.height=Math.round(a*this.#p*e),this.#f=nP(i,a,this.#p),this.#l.resize(i,a),this.#M.resize(i,a),this.#N.resize(i,a),this.#y.resize(i,a),document.documentElement.style.setProperty(`--px`,`${this.#p}px`),this.mode===`world`&&this.#T){let e=this.#q(this.#T);e&&this.#te(this.#T,e),this.#g=e?.prepare?s:null}this.#h&&this.#J(this.#h.track,this.#h.wanted)}#K(){let e=document.createElement(`canvas`);return e.width=this.#u.width,e.height=this.#u.height,e.getContext(`2d`)?.drawImage(this.#u,0,0),e}press(){this.mode===`title`&&(xf(`start`),this.#l.sparkle(this.#u.width/2,this.#u.height*.38),this.mode=`galaxy`,this.#l.stage=`choose`)}select(e){if(this.diving)return;let t=(e+op.length)%op.length;t!==this.selected&&(this.selected=t,this.#l.selected=t,EA(op[t].id).catch(()=>{}),this.#w=0,xf(`hover`))}enter(e){if(this.mode!==`galaxy`||this.diving)return;xf(`warp`),this.diving=!0,this.#k=e;let t=this.#s.current;t&&this.#J(t,!1)}leave(){if(this.mode!==`world`)return;xf(`back`),this.#A=null,this.#h=null,this.#g=null,this.#c.dissolveFrom(this.#u);let e=op.findIndex(e=>e.id===this.#T?.albumId);this.selected=Math.max(0,e),this.#l.selected=this.selected,this.#l.stage=`choose`,this.#m=null,this.screen=null,this.#T=null,this.#O=1,this.#$(),this.mode=`galaxy`}visit(e){this.mode===`world`&&this.#T===e?(this.#A=null,this.#h=null):TA(e.albumId)?(this.#A=null,this.#h?.track===e?this.#h.wanted=!0:this.#J(e,!0),(this.#h?.ready||document.hidden)&&this.#Y()):this.#G(e)}#q(e){return TA(e.albumId)?.factory(this.#f,e.id)??null}#J(e,t){this.#y.reset();let n=this.#q(e);this.#h=n&&{track:e,scene:n,wanted:t,ready:!n.prepare}}#Y(){if(!this.#h)return;let{track:e,scene:t}=this.#h;this.#h=null,this.#g=null,this.#c.dissolveFrom(this.#u),this.#$(),this.#te(e,t),this.#w=0,this.#N.reset(),this.diving=!1,this.mode=`world`}#X(){let e=this.#h;if(!e)return;let t={...this.#V,camera:this.#y,title:()=>{}};e.ready||=e.scene.prepare?.(this.#v,t)??!0,e.ready&&e.wanted&&this.#Y()}hop(){this.#E.hop()}point(e,t){this.#j.x=e/window.innerWidth*2-1,this.#j.y=t/window.innerHeight*2-1;let n=this.#V.mouse;n.x=e/this.#p,n.y=t/this.#p,n.here||(this.#P={x:n.x,y:n.y}),n.here=!0}hold(){this.#V.mouse.held=!0}letGo(){let e=this.#V.mouse;e.held&&(e.held=!1,this.#F=Math.max(.15,e.charge))}away(){this.#V.mouse.here=!1,this.letGo()}#Z(e){let{mouse:t}=this.#V,n=this.#M;if(e<=0)return;let r=Math.min(1,e*14),i=(t.x-this.#P.x)/e,a=(t.y-this.#P.y)/e;t.vx+=(i-t.vx)*r,t.vy+=(a-t.vy)*r,t.speed=K(Math.hypot(t.vx,t.vy)/700),t.release=this.#F,this.#F=0,t.charge=t.held?K(t.charge+e/1.8):0;let o=Math.min(8,1+Math.floor(Math.hypot(i,a)*e*.12));for(let e=1;e<=o;e++){let r=this.#P.x+(t.x-this.#P.x)*e/o,i=this.#P.y+(t.y-this.#P.y)*e/o;n.push(r,i,t.vx*.3/o,t.vy*.3/o,22)}if(t.charge>.08&&n.blast(t.x,t.y,-260*e*t.charge,70,900*e*t.charge),t.release&&n.blast(t.x,t.y,420*t.release,40+70*t.release),this.party){let{width:t,height:r}=this.#u;n.blast(t/2,r/2,-90*e,t*.5,620*e)}n.step(e),this.#P={x:t.x,y:t.y}}islandAt(e,t){return this.mode===`galaxy`&&!this.diving?this.#l.hit(e/this.#p,t/this.#p):null}poke(e,t){xf(`poke`),this.#m?.poke(e/this.#p,t/this.#p)}#Q(){return this.#T?mf(this.#T):hf[op[this.selected].id]}#$(){this.#b&&(this.#x=this.#b),this.#b=null}#ee(e){let t=this.#b,n=TA(e.albumId)?.designs[e.id];this.#b=n&&!t?.failed?new oN(n,this.#f,this.#m?.screen??null,t?.age??0):null}#te(e,t){this.#T=e,this.#m=t;let n=t.screen,r=this.#p;this.screen=n?{x:n.x*r,y:n.y*r,w:n.w*r,h:n.h*r}:null,this.#ee(e)}expect(e){this.#C=e.id}#ne(e){if(this.mode===`title`||e>.03||(this.#w+=e,this.#w<dP))return;this.#w=.04999999999999999;let t=op.find(({id:e})=>e===this.#T?.albumId)??op[this.selected],n=TA(t.id)?.designs;if(!n)return;let r=e=>e in n&&!this.#S.includes(e),i=r(this.#C)?this.#C:t.tracks.find(({id:e})=>r(e))?.id;i&&(this.#S.push(i),this.#c.warm(n[i],this.#f))}#re(e){let t=this.#V,n=this.#s,r=this.#d,{width:i,height:a}=this.#u,o=n.playing&&!n.buffering;if(this.#ie(e,o),this.listener.update(e,t.t,o),t.t+=e,t.dt=e,t.playing=o,t.bass=this.listener.bass,t.mid=this.listener.mid,t.treble=this.listener.treble,t.level=this.listener.level,t.beat=this.listener.beat,t.beats=this.listener.beats,t.progress=this.scrub??(n.current?K(n.currentTime/n.current.duration):0),t.pointerX+=(this.#j.x-t.pointerX)*Math.min(1,e*5),t.pointerY+=(this.#j.y-t.pointerY)*Math.min(1,e*5),this.#Z(e),this.#N.step(e,t.t,t.pointerX,t.pointerY,this.#M),this.#X(),this.#g&&this.#m?.prepare?.(this.#v,{...t,title:()=>{}})&&(this.#g=null),this.#g)r.drawImage(this.#g,0,0,i,a),t.title(r);else if(this.mode===`world`&&this.#m)this.#m.draw(r,t);else if(this.#O=K(this.#O+(this.diving?e/uP:-e/1.2)),this.#l.plunge(this.#O),this.#l.draw(r,t,op.findIndex(e=>e.id===n.current?.albumId)),this.mode===`title`&&this.#ae(t.t),this.diving&&this.#O>=1){let e=this.#k;this.#k=null,e?.()}n.current&&this.mode!==`title`&&this.#E.draw(r,i,a,n.current,mf(n.current),t,this.hover),this.#D.draw(r,e);let s=this.#Q(),c=this.#b;c?.failed&&this.#T&&this.#ee(this.#T),this.#x&&(this.#x.stage!==this.#f||!this.#x.depart(t))&&(this.#x=null),this.#ne(e);let l=this.mode===`world`&&this.#T?s.blooms?.[this.#T.id]??s.bloom:.4;this.#c.render(this.#u,{dt:e,bloom:l,flow:this.#M,mouse:t.mouse,titles:[this.#x,c],cameraSpeed:this.mode===`world`?this.#N.speed:0})}#ie(e,t){let n=this.#s.current;if(!n?.bpm||!n.groove){this.listener.pulse=null;return}let r=this.#s.currentTime-this.#L;Math.abs(r)>.4?this.#L+=r:this.#L+=(t?e:0)+r*Math.min(1,e*2),this.listener.pulse={bpm:n.bpm,groove:n.groove,time:this.#L}}#ae(e){let t=this.#d,{width:n,height:r}=this.#u,i=Math.round(r*.76),a=(e,r,i,a)=>{let o=n/2-(e.length-1)*a/2-3;[...e].forEach((e,n)=>vd(t,e,Math.round(o+n*a),r,i))};t.globalAlpha=.55+.35*Math.sin(e*1.1),a(`ENTER`,i,`#efe7da`,13),t.globalAlpha=.25,ud(t,n/2-20,i+15,40,1,`#efe7da`),t.globalAlpha=1,a(`THIRTY EIGHT SONGS   SIX PLACES`,i+30,`#8b8e9c`,7)}},pP=e=>{var t=mP();hl(t,pm),G(e,t)},mP=r(`<p class="hint words svelte-1n46o8q" aria-hidden="true"><span class="wheel svelte-1n46o8q">Scroll to walk in</span><span class="swipe svelte-1n46o8q">Swipe up to walk in</span></p>`),hP=r(`<p role="alert"> <button class="key svelte-1n46o8q"><!></button></p>`),gP=r(`<p class="alert plain svelte-1n46o8q">Tonada draws everything with WebGL 2, and this browser has it turned off.</p>`),_P=r(`<div class="words svelte-1n46o8q"><button class="key back svelte-1n46o8q"><!><!></button></div>`),vP=r(`<button class="key svelte-1n46o8q" aria-label="Hide the controls"><!></button>`),yP=r(`<section class="island words svelte-1n46o8q"><!> <p class="album svelte-1n46o8q"><!></p> <p class="facts svelte-1n46o8q"> </p> <button class="enter svelte-1n46o8q"><!><!></button></section>`),bP=r(`<button></button>`),xP=r(`<!> <div class="steer words svelte-1n46o8q"><svg class="path svelte-1n46o8q" viewBox="0 0 264 40" aria-hidden="true"><path d="M0 2Q132 62 264 2" class="svelte-1n46o8q"></path></svg> <button class="key svelte-1n46o8q" aria-label="Previous island"><!></button> <!> <button class="key svelte-1n46o8q" aria-label="Next island"><!></button></div>`,1),SP=fc(`<circle cx="50" cy="50" r="38" pathLength="100"></circle>`),CP=r(`<b class="svelte-1n46o8q"> </b>`),wP=r(` <sup class="svelte-1n46o8q"> </sup>`,1),TP=r(`<!><span class="gap svelte-1n46o8q"></span>`,1),EP=r(`<span class="minute svelte-1n46o8q" aria-hidden="true"></span>`),eF=r(`<output> </output>`),tF=r(`<footer class="svelte-1n46o8q"><div class="deck svelte-1n46o8q"><div class="transport words svelte-1n46o8q"><button class="key svelte-1n46o8q" aria-label="Previous song"><!></button> <button><svg class="ticks svelte-1n46o8q" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength="240" class="svelte-1n46o8q"></circle></svg> <svg class="tilt svelte-1n46o8q" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="50" rx="46" ry="15" class="svelte-1n46o8q"></ellipse></svg> <svg class="lap svelte-1n46o8q" viewBox="0 0 100 100" aria-hidden="true"><!><g class="svelte-1n46o8q"><circle class="aura spot svelte-1n46o8q" cx="50" cy="12" r="8"></circle><circle class="bead svelte-1n46o8q" cx="50" cy="12" r="4.2"></circle></g></svg> <span class="face svelte-1n46o8q"><i class="svelte-1n46o8q"></i><i class="svelte-1n46o8q"></i></span></button> <button class="key svelte-1n46o8q" aria-label="Next song"><!></button> <button><!> <span class="clock svelte-1n46o8q"><!></span></button></div> <span class="gap svelte-1n46o8q"></span> <!> <div class="modes words svelte-1n46o8q"><button class="key lamp svelte-1n46o8q"><!></button> <button class="key lamp svelte-1n46o8q" aria-label="Shuffle"><!></button> <button class="key lamp svelte-1n46o8q"><!></button></div></div> <div class="trail svelte-1n46o8q" role="slider" tabindex="0" aria-label="Position" aria-valuemin="0"><!> <!></div></footer>`),nF=r(`<div><nav class="svelte-1n46o8q"><!> <span class="gap svelte-1n46o8q"></span> <div class="tools words svelte-1n46o8q"><button class="key svelte-1n46o8q"><!></button> <div class="volume key svelte-1n46o8q"><button class="svelte-1n46o8q"><!></button> <input type="range" min="0" max="1" step="0.05" aria-label="Volume" class="svelte-1n46o8q"/></div> <!></div></nav> <!> <!></div> <!> <!>`,1),rF=r(`<!> <!>`,1),iF=r(`<canvas></canvas>  <!> <!>`,1);n([`click`,`pointerdown`,`pointerup`,`pointermove`,`keydown`]),location.hostname===`127.0.0.1`&&location.replace(location.href.replace(`127.0.0.1`,`localhost`));var aF=document.getElementById(`app`);if(!aF)throw Error(`Missing #app mount point`);(function(e,t){return function(e,t){var n=se;ce(!1);try{return vc(e,t)}finally{ce(n)}}(e,t)})(function(e,t){L(t,!0);let n=e=>{var t=hP();let n;var r=H(t),i=U(r);th(H(i),{text:`Try again`}),F(i),F(t),hl(t,pm),xi(()=>{gl(t,1,wc([`alert words`,{raised:W(d),atop:W(ne),neon:W(E).looks&&!W(d)}]),`svelte-1n46o8q`),n=vl(t,``,n,{"--accent":W(E).accent,"--second":W(E).second}),_c(r,`${a.error??``} `)}),tc(`click`,i,()=>a.resume()),G(e,t)},r={off:`Repeat off`,all:`Repeat everything`,one:`Repeat this song`},i=`tonada:walked`,a=new Th,o=new Sh,s,c=B(void 0),l=B(void 0),u=B(!1),d=B(!1),p=B(!1),m=B(!1),h=B(ir(vh(i,e=>typeof e==`boolean`,!1))),g=.8,_=[],v=null,y=0,b=B(!1),x=0,S=z(()=>W(l)?.mode??`title`),C=z(()=>op[W(l)?.selected??0]),w=z(()=>W(S)===`world`&&a.current?lp(a.current.albumId):W(C)),T=z(()=>a.current),E=z(()=>W(S)===`world`&&W(T)?mf(W(T)):hf[W(C).id]),D=z(()=>mf(W(T)??W(C).tracks[0])),O=e=>e.release??e.artist,k=z(()=>[...new Set((W(w)??W(C)).tracks.map(O))]),A=z(()=>W(T)&&W(k).includes(O(W(T)))?O(W(T)):W(k)[0]),j=z(()=>(W(w)??W(C)).tracks.filter(e=>O(e)===W(A))),ee=z(()=>W(l)?.scrub!=null&&W(T)?W(l).scrub*W(T).duration:a.currentTime),M=z(()=>W(T)?Math.round(W(ee)*4)/4/W(T).duration:0),te=z(()=>(lu.current??0)<=Math.max(760,(uu.current??0)*1.05)),ne=z(()=>W(te)&&!W(d)),re=z(()=>W(l)?.screen&&W(l).screen.x>(lu.current??0)*.3?`${W(l).screen.x-28}px`:`100vw`),ie=z(()=>W(T)&&a.playing?`${W(T).title}, ${W(T).artist} | Tonada`:`Tonada`);su(()=>{document.documentElement.style.setProperty(`--cursor`,ph.arrow),document.documentElement.style.setProperty(`--cursor-hand`,ph.hand);let e=!1,t=()=>{},n=()=>{},r=[`Tonada Wide`,`Tonada Wide Text`].map(e=>document.fonts.load(`20px '${e}'`));return Promise.allSettled(r).then(()=>{if(!e)try{V(l,new fP(s,a)),Sf(),W(l).start(),t=fm(s),n=wm(s,W(l).listener);let e=document.getElementById(`boot`);e?.classList.add(`gone`),setTimeout(()=>e?.remove(),900)}catch(e){console.error(e),V(u,!0),document.getElementById(`boot`)?.remove()}}),()=>{e=!0,t(),n(),W(l)?.destroy()}}),gi(()=>{let e=a.current;if(!e)return;let t=()=>{W(l)?.mode===`world`&&W(l).visit(e)};if(document.hidden)return vs(t);let n=requestAnimationFrame(t);return()=>cancelAnimationFrame(n)}),gi(()=>{a.current,W(S),W(C),cm()});function ae(e=W(l)?.selected??0){let t=op[e];W(l)&&W(l).mode===`galaxy`&&!W(l).diving&&(a.current?.albumId===t.id?a.playing||a.resume():a.play(sp,t.tracks[0]),un(),W(l).enter(()=>a.current&&W(l)?.visit(a.current)))}function se(e,t){V(d,!1),xf(`select`),a.play(e,t),W(l)&&W(l).mode!==`world`&&W(l).visit(t)}function ce(e){if(W(l)?.hop(),a.current===e)return a.toggle();xf(`select`),a.play(sp,e)}function ue(){W(l)?.press()}function fe(){a.volume>0?(g=a.volume,a.volume=0):a.volume=g}function pe(){W(h)||W(S)!==`world`||(V(h,!0),yh(i,!0))}let me=e=>Math.min(1,Math.max(0,e.clientX/window.innerWidth));function he(e){W(l)&&(e.currentTarget.setPointerCapture(e.pointerId),W(l).scrub=me(e),W(l).hop())}function ge(){V(b,!0),clearTimeout(x),x=window.setTimeout(()=>V(b,!1),900)}function _e(e){W(l)&&(ge(),W(l).hover=me(e),W(l).scrub!==null&&(W(l).scrub=me(e)))}function ve(){W(l)&&W(l).scrub!==null&&W(T)&&(a.currentTime=W(l).scrub*W(T).duration,W(l).scrub=null,ge())}function ye(e){let t={ArrowRight:5,ArrowLeft:-5}[e.key];t&&W(T)&&(e.preventDefault(),e.stopPropagation(),a.currentTime=Math.min(W(T).duration-1,Math.max(0,a.currentTime+t)))}var be=iF();(function(e,t){let n=null,r=N;var i;if(N){n=P;for(var a=dr(document.head);a!==null&&(br(a)!==8||ei(a)!==e);)a=fr(a);if(a===null)oe(!1);else{var o=fr(a);Er(a),le(o)}}N||(i=wr(document.head,ur()));try{Ci(()=>{var e=Ti(()=>{hi(()=>{var t=e?.nodes;t?.end&&Cr(t.start)&&ia(t.start,t.end)}),t(i)});N||(e.nodes===null?e.nodes={start:i,end:i,a:null,t:null}:e.nodes.end=i)})}finally{r&&(oe(!0),le(n))}})(`1n46o8q`,e=>{Si(()=>{or.title=W(ie)??``})}),ec(`keydown`,ar,function(e){if(e.metaKey||e.ctrlKey||e.altKey||!W(l))return;if(e.key===`Escape`){W(d)?V(d,!1):W(p)?V(p,!1):W(l).leave();return}if(W(d)||e.target instanceof Element&&e.target.closest(`input`))return;if(_=[..._,e.key].slice(-10),_.join(` `)===`ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a`&&W(l).celebrate(),W(S)===`title`){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),ue());return}let t=e.target instanceof Element&&e.target.closest(`button, a`);e.key===`ArrowRight`?W(S)===`galaxy`?W(l).select(W(l).selected+1):a.next():e.key===`ArrowLeft`?W(S)===`galaxy`?W(l).select(W(l).selected-1):a.previous():e.key===`Enter`&&W(S)===`galaxy`&&!t?ae():e.key===` `&&!t?(e.preventDefault(),W(l).hop(),W(T)?a.toggle():ae()):e.key===`c`?V(p,!W(p)):e.key===`m`?fe():e.key===`/`&&(e.preventDefault(),V(d,!0))}),ec(`resize`,ar,()=>W(l)?.scheduleResize()),ec(`pointermove`,ar,function(e){W(l)?.point(e.clientX,e.clientY),e.pointerType===`touch`?v&&Math.abs(e.clientY-v.y)>24&&pe():(W(c)?.style.setProperty(`--lean-x`,String(e.clientX/window.innerWidth*2-1)),W(c)?.style.setProperty(`--lean-y`,String(e.clientY/window.innerHeight*2-1))),W(S)===`galaxy`?(V(m,W(l)?.islandAt(e.clientX,e.clientY)!=null),v&&Math.abs(e.clientX-v.x)>70&&(W(l)?.select(W(l).selected+(e.clientX<v.x?1:-1)),v={x:e.clientX,y:e.clientY,moved:!0})):V(m,!1)}),ec(`pointerup`,ar,()=>W(l)?.letGo()),ec(`pointercancel`,ar,()=>W(l)?.letGo()),ec(`pointerleave`,or,()=>W(l)?.away());var xe=pr(be);iu(xe,e=>s=e,()=>s);var Se=U(xe,2),I=e=>{G(e,gP())},Ce=e=>{var t=nF(),i=pr(t);let s;var u=H(i),m=H(u),g=e=>{var t=_P(),n=H(t),r=H(n);mp(r,{name:`left`}),th(U(r),{text:`Galaxy`}),F(n),hl(n,bu),F(t),hl(t,pm),tc(`click`,n,()=>W(l)?.leave()),G(e,t)};xc(m,e=>{W(S)===`world`&&e(g)});var _=U(m,4),v=H(_);th(H(v),{text:`Songbook`}),F(v),hl(v,bu);var y=U(v,2),x=H(y),te=H(x);{let e=z(()=>a.volume?`sound`:`muted`);mp(te,{get name(){return W(e)}})}F(x);var ie=U(x,2);Sl(ie);let N;F(y),hl(y,()=>bu({pull:5}));var oe=U(y,2),P=e=>{var t=vP();mp(H(t),{name:`hide`}),F(t),hl(t,bu),tc(`click`,t,()=>V(p,!0)),G(e,t)};xc(oe,e=>{W(S)===`world`&&e(P)}),F(_),hl(_,pm),F(u);var le=U(u,2),ue=e=>{var t=xP(),r=pr(t);Cc(r,()=>W(C).id,e=>{var t=yP(),r=H(t),i=e=>{n(e)};xc(r,e=>{W(ne)&&a.error&&e(i)});var o=U(r,2);th(H(o),{get text(){return W(C).title},lit:!0}),F(o);var s=U(o,2),c=mr(s,!0),l=U(s,2),u=H(l);{let e=z(()=>W(T)?.albumId===W(C).id?`Return`:`Land here`);th(u,{get text(){return W(e)}})}mp(U(u),{name:`right`,size:28}),F(l),hl(l,()=>bu({pull:12})),F(t),hl(t,pm),xi(()=>_c(c,W(C).artist)),tc(`click`,l,()=>ae()),G(e,t)});var i=U(r,2),o=U(H(i),2);mp(H(o),{name:`left`}),F(o),hl(o,bu);var s=U(o,2);ll(s,19,()=>op,e=>e.id,(e,t,n)=>{var r=bP();let i;xi(()=>{gl(r,1,wc([`moon`,{on:W(n)===W(l).selected}]),`svelte-1n46o8q`),Cl(r,`aria-label`,hf[W(t).id].place),i=vl(r,``,i,{"--c":hf[W(t).id].accent,"--y":1-((W(n)-(op.length-1)/2)/(op.length/2))**2})}),tc(`click`,r,()=>W(l)?.select(W(n))),G(e,r)});var c=U(s,2);mp(H(c),{name:`right`}),F(c),hl(c,bu),F(i),hl(i,pm),tc(`click`,o,()=>W(l)?.select(W(l).selected-1)),tc(`click`,c,()=>W(l)?.select(W(l).selected+1)),G(e,t)},pe=e=>{var t=mc();Cc(pr(t),()=>W(w).id,e=>{{let t=z(()=>W(T)??null),r=z(()=>W(ne)&&a.error?n:!W(h)&&!W(l).screen?pP:null);(function(e,t){L(t,!0);let n=B(void 0),r=B(0),i=B(void 0),a=z(()=>(lu.current??0)<(uu.current??0)*1.05),o=z(()=>{if(W(a))return{most:29,least:23};let e=Math.min(44,Math.max(27,(lu.current??0)*.0236));return{most:e,least:e*.76}}),s=z(()=>t.song&&W(r)?function(e,t,n,r){let i=e.split(` `),a={size:0,lines:[e]};for(let e=1;e<=i.length;e++){for(let o of mm(i,e)){let e=Math.min(n.most,t/Math.max(...o.map(r)));e>a.size&&(a={size:e,lines:o})}if(a.size>=n.least)return a}return a}(t.song.title,W(r),W(o),e=>vm(e.toUpperCase())):null),c=z(()=>t.setlist.filter(e=>e!==t.song)),l=z(()=>t.song&&t.song.artist+(t.song.guests?` with ${t.song.guests}`:``)),u=()=>[...W(n)?.querySelectorAll(`[data-fly]`)??[]],d=null;(function(e){return fi(`$effect.pre`),pi(0,e)})(()=>{let e=t.song;if(e===d)return;let n=new Map(u().map(e=>[e.dataset.fly,e.getBoundingClientRect()]));V(i,d?.id,!0),d=e,n.size===0||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||ms().then(()=>{for(let e of u()){let t=n.get(e.dataset.fly),r=e.getBoundingClientRect(),i={duration:950,easing:`cubic-bezier(0.3, 0, 0.1, 1)`};if(!t){e.animate([{opacity:0},{opacity:0,offset:.3},{opacity:1}],i);continue}let a=t.left-r.left,o=t.top-r.top,s=Math.min(t.width/r.width,t.height/r.height);Math.abs(a)+Math.abs(o)<1&&Math.abs(s-1)<.02||e.animate([{transform:`translate(${a}px, ${o}px) scale(${s})`},{}],i)}})}),su(()=>(W(n)&&ff(W(n)),()=>ff(null)));var p=lh(),m=H(p);ml(m,()=>t.above??f);var h=U(m,2),g=e=>{var n=rh();ll(n,20,()=>t.sets,e=>e,(e,n)=>{var r=nh();th(H(r),{get text(){return n}}),F(r),hl(r,()=>e=>{n===t.current&&e.scrollIntoView({block:`nearest`,inline:`center`})}),xi(()=>Cl(r,`aria-pressed`,n===t.current)),tc(`click`,r,()=>n!==t.current&&t.pick(n)),G(e,r)}),F(n),hl(n,pm),G(e,n)};xc(h,e=>{t.sets.length>1&&e(g)});var _=U(h,2),v=e=>{var n=ah();Cc(H(n),()=>t.song.id,e=>{var n=ih();let r;th(H(n),{get text(){return t.song.title},get lines(){return W(s).lines},lit:!0}),F(n),xi(()=>{Cl(n,`data-fly`,t.song.id),r=vl(n,``,r,{"font-size":`${W(s).size??``}px`})}),tc(`click`,n,()=>t.song&&t.choose(t.song)),G(e,n)}),F(n),hl(n,pm),G(e,n)};xc(_,e=>{t.song&&W(s)&&e(v)});var y=U(_,2),b=H(y);ll(b,21,()=>W(c),e=>e.id,(e,n)=>{var r=oh(),a=H(r),o=H(a);{let e=z(()=>W(n).id===W(i));th(o,{get text(){return W(n).title},get cooling(){return W(e)}})}F(a),F(r),xi(()=>Cl(r,`data-fly`,W(n).id)),ec(`pointerenter`,a,()=>t.expect(W(n))),ec(`focus`,a,()=>t.expect(W(n))),tc(`click`,a,()=>t.choose(W(n))),G(e,r)}),F(b);var x=U(b,2),S=e=>{var n=ch(),r=H(n),i=mr(r,!0),a=U(r,2),o=e=>{var n=sh(),r=mr(n,!0);xi(()=>{Cl(n,`href`,t.song.license.url),_c(r,t.song.license.name)}),G(e,n)};xc(a,e=>{t.song.license&&e(o)}),F(n),xi(()=>{Cl(r,`href`,t.song.sourceUrl),Cl(r,`aria-label`,t.song.video?`Watch on YouTube`:`Source`),_c(i,W(l))}),G(e,n)};xc(x,e=>{t.song&&e(S)}),F(y),hl(y,pm),F(p),iu(p,e=>V(n,e),()=>W(n)),function(e,t,n){var r=nu.observe(e,()=>n(e[t]));yi(()=>(vs(()=>n(e[t])),r))}(p,`clientWidth`,e=>V(r,e)),G(e,p),Ee()})(e,{get sets(){return W(k)},get current(){return W(A)},get setlist(){return W(j)},get song(){return W(t)},get above(){return W(r)},choose:ce,expect:e=>W(l)?.expect(e),pick:e=>{let t=W(w).tracks.find(t=>O(t)===e);t&&ce(t)}})}}),G(e,t)};xc(le,e=>{W(S)===`galaxy`?e(ue):W(w)&&e(pe,1)});var me=U(le,2),ge=e=>{var t=tF();let n;var i=H(t),s=H(i),c=H(s);mp(H(c),{name:`prev`}),F(c),hl(c,bu);var u=U(c,2),d=U(H(u),4),f=H(d);ll(f,16,()=>[`aura`,`gone`],e=>e,(e,t)=>{var n=SP();xi(()=>{gl(n,0,wc(t),`svelte-1n46o8q`),Cl(n,`stroke-dasharray`,`${W(M)*100} 200`)}),G(e,n)});var p=U(f);F(d),de(2),F(u),hl(u,()=>bu({reach:140,pull:10}));var m=U(u,2);mp(H(m),{name:`next`}),F(m),hl(m,bu);var g=U(m,2),_=H(g);Cc(_,()=>W(T).id,e=>{var t=CP(),n=mr(t,!0);xi(()=>_c(n,W(T).title)),G(e,t)});var v=U(_,2),y=H(v),x=e=>{G(e,pc(`Tuning in`))},C=e=>{var t=wP(),n=pr(t,!0),r=mr(U(n),!0);xi((e,t)=>{_c(n,e),_c(r,t)},[()=>hp(W(ee)),()=>hp(W(T).duration)]),G(e,t)};xc(y,e=>{a.buffering&&a.playing?e(x):e(C,-1)}),F(v),F(g),F(s),hl(s,pm);var w=U(s,4),E=e=>{var t=TP();pP(pr(t)),de(),G(e,t)};xc(w,e=>{!W(h)&&W(S)===`world`&&e(E)});var O=U(w,2),k=H(O);mp(H(k),{name:`like`}),F(k),hl(k,bu);var A=U(k,2);mp(H(A),{name:`shuffle`}),F(A),hl(A,bu);var j=U(A,2),te=H(j);{let e=z(()=>a.repeat===`one`?`once`:`repeat`);mp(te,{get name(){return W(e)}})}F(j),hl(j,bu),F(O),hl(O,pm),F(i);var ne=U(i,2),re=H(ne);ll(re,17,()=>({length:Math.floor((W(T).duration-6)/60)}),nl,(e,t,n)=>{var r=EP();let i;r.textContent=n+1,xi(()=>i=vl(r,``,i,{left:`${(n+1)*6e3/W(T).duration}%`})),G(e,r)});var ie=U(re,2),ae=e=>{var t=eF();let n;var r=mr(t,!0);xi(e=>{gl(t,1,wc({told:!W(b)&&W(l).scrub===null}),`svelte-1n46o8q`),n=vl(t,``,n,{"--x":`${W(l).hover*100}%`}),_c(r,e)},[()=>hp(W(l).hover*W(T).duration)]),G(e,t)};xc(ie,e=>{W(l).hover!==null&&e(ae)}),F(ne),hl(ne,()=>pm({above:!0,onchange:df})),F(t),xi((e,i,o)=>{n=vl(t,``,n,{"--accent":W(D).accent}),gl(u,1,wc([`go`,{sounding:a.playing}]),`svelte-1n46o8q`),Cl(u,`aria-label`,a.playing?`Pause`:`Play`),Cl(p,`transform`,`rotate(${W(M)*360} 50 50)`),m.disabled=!a.hasNext,gl(g,1,wc([`now-playing`,{away:W(S)===`galaxy`}]),`svelte-1n46o8q`),Cl(g,`tabindex`,W(S)===`galaxy`?0:-1),Cl(k,`aria-pressed`,e),Cl(k,`aria-label`,`Like ${W(T).title??``}`),Cl(A,`aria-pressed`,a.shuffle),Cl(j,`aria-pressed`,a.repeat!==`off`),Cl(j,`aria-label`,r[a.repeat]),Cl(ne,`aria-valuemax`,W(T).duration),Cl(ne,`aria-valuenow`,i),Cl(ne,`aria-valuetext`,o)},[()=>o.has(W(T).id),()=>Math.floor(W(ee)),()=>hp(W(ee))]),tc(`click`,c,()=>a.previous()),tc(`click`,u,()=>{a.toggle(),W(l)?.hop()}),tc(`click`,m,()=>a.next()),tc(`click`,g,()=>W(S)===`galaxy`&&W(l)?.visit(W(T))),tc(`click`,k,()=>{o.toggle(W(T).id),xf(o.has(W(T).id)?`like`:`back`)}),tc(`click`,A,()=>a.toggleShuffle()),tc(`click`,j,()=>a.cycleRepeat()),tc(`pointerdown`,ne,he),tc(`pointermove`,ne,_e),tc(`pointerup`,ne,ve),ec(`pointercancel`,ne,()=>W(l)&&(W(l).scrub=null)),ec(`pointerleave`,ne,()=>W(l)&&(W(l).hover=null)),tc(`keydown`,ne,ye),G(e,t)};xc(me,e=>{W(T)&&e(ge)}),F(i),iu(i,e=>V(c,e),()=>W(c));var be=U(i,2),xe=e=>{n(e)};xc(be,e=>{a.error&&!W(ne)&&e(xe)});var Se=U(be,2),I=e=>{(function(e,t){L(t,!0);let n={directionless:[`#9adbe0`,`#fcdcc8`,`#f79a84`],poupi:[`#aad6f4`,`#ffe7b3`,`#f8b4b4`],"macleod-jazz":[`#ffd592`,`#fab37c`,`#86c9c0`],goldberg:[`#f8e6bb`,`#f0c2c8`,`#a6bdea`],buckley:[`#a6e8e0`,`#c9cbf7`,`#f3c4de`],barrio:[`#c39bff`,`#ff9ec6`,`#b994ff`]},r=e=>e*e*(3-2*e),i=B(``),a=B(!1),o=z(()=>W(a)||W(i).trim()!==``),s=z(()=>(W(i).trim()?function(e){let t=up(e).split(/\s+/).filter(Boolean);return t.length===0?[]:sp.filter(e=>{let n=up(`${e.title} ${e.artist} ${e.guests??``} ${e.release??``} ${lp(e.albumId)?.title??``}`);return t.every(e=>n.includes(e))})}(W(i)):sp).filter(e=>!W(a)||t.likes.has(e.id))),c=z(()=>op.map(e=>({album:e,theme:hf[e.id],tracks:W(s).filter(t=>t.albumId===e.id)})).filter(e=>e.tracks.length>0)),l=e=>{let t=tf(e.id);return Array.from({length:60},(e,n)=>{let r=1+parseInt(t[n*4]??`0`,36)/35*23;return`M${n*3+.5} ${(12-r/2).toFixed(1)}v${r.toFixed(1)}`}).join(``)},u=(e,t)=>{let n=tf(e.id);return`M0 220L${Array.from({length:90},(e,r)=>{let i=0;for(let e=-t;e<=t;e++)i+=parseInt(n[Math.min(239,Math.max(0,r*2+20+e*3))]??`0`,36)/35;return`${(r/89*1e3).toFixed(1)} ${(200-(i/(t*2+1))**1.6*190).toFixed(1)}`}).join(`L`)}L1000 220Z`};function d(e){let t=window.matchMedia(`(prefers-reduced-motion: reduce)`),n=0,i=e.scrollTop,a=0,o=0,s=c=>{let l=Math.min(.05,(c-o)/1e3||.016);o=c;let u=e.scrollTop-i,d=t.matches?u:u*(1-Math.exp(-l*9));i+=d,a+=(d/l/2600-a)*Math.min(1,l*8),t.matches&&(a=0);let f=e.clientHeight,p=e.scrollHeight-f;e.style.setProperty(`--v`,Math.min(1,Math.max(-1,a)).toFixed(3)),e.parentElement?.style.setProperty(`--read`,(p>0?Math.min(1,e.scrollTop/p):0).toFixed(4));let m=[...e.querySelectorAll(`article`)].map(e=>({article:e,top:e.offsetTop-i,height:e.offsetHeight})),h=[...e.parentElement?.querySelectorAll(`.sky`)??[]],g=null;for(let[e,{article:n,top:i,height:a}]of m.entries()){let o=Math.max(0,a-f),s=Math.min(0,i+o),c=Math.max(0,i),l=t.matches?0:Math.min(1,Math.max(-1,(s+c)/f));n.style.setProperty(`--p`,l.toFixed(4)),n.classList.toggle(`lit`,Math.abs(l)<.32);let u=e===0?1:r(Math.min(1,Math.max(0,1-i/(f*.85))));h[e]?.style.setProperty(`opacity`,u.toFixed(3)),h[e]?.style.setProperty(`--p`,l.toFixed(4));let d=(n.dataset.sky??`#ffffff`).match(/\w\w/g)?.map(e=>parseInt(e,16));d&&(g=g?g.map((e,t)=>e+(d[t]-e)*u):d)}g&&e.style.setProperty(`--now`,g.map(Math.round).join(` `)),n=Math.abs(e.scrollTop-i)>.3||Math.abs(a)>.002?requestAnimationFrame(s):0},c=()=>{n||=(o=0,requestAnimationFrame(s))},l=new ResizeObserver(c);l.observe(e);for(let t of e.children)l.observe(t);return e.addEventListener(`scroll`,c,{passive:!0}),c(),()=>{cancelAnimationFrame(n),l.disconnect(),e.removeEventListener(`scroll`,c)}}function f(e){let t=new IntersectionObserver(([n])=>{n?.isIntersecting&&(e.classList.add(`seen`),t.disconnect())},{rootMargin:`0px 0px -8% 0px`});return t.observe(e),()=>t.disconnect()}function p(e){if(e.pointerType===`touch`)return;let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*2-1,r=(e.clientY-t.top)/t.height*2-1;e.currentTarget.style.setProperty(`--mx`,n.toFixed(3)),e.currentTarget.style.setProperty(`--my`,r.toFixed(3))}function m(e){e.currentTarget.style.setProperty(`--mx`,`0`),e.currentTarget.style.setProperty(`--my`,`0`)}var h=Tp(),g=H(h);ll(g,21,()=>W(c),({album:e})=>e.id,(e,t)=>{let r=()=>W(t).album;var i=_p();let a;ll(i,21,()=>(e=>[u(e[e.length-1],6),u(e[Math.min(1,e.length-1)],4),u(e[0],2)])(r().tracks),nl,(e,t,n)=>{var r=gp();vl(r,``,{},{"--k":n});var i=mr(r);xi(()=>Cl(i,`d`,W(t))),G(e,r)}),F(i),xi(()=>a=vl(i,``,a,{"--top":n[r().id][0],"--light":n[r().id][1],"--horizon":n[r().id][2],"--tint":r().tint})),G(e,i)}),F(g);var _=U(g,2),v=U(H(_),2);Sl(v),hl(v,()=>e=>e.focus());var y=U(v,2);mp(H(y),{name:`like`}),F(y),hl(y,bu);var b=U(y,2);mp(H(b),{name:`close`}),F(b),hl(b,bu),F(_);var x=U(_,2),S=H(x);ll(S,21,()=>W(c),({album:e,theme:t,tracks:n})=>e.id,(e,r)=>{let i=()=>W(r).album,a=()=>W(r).theme,o=()=>W(r).tracks;var c=Cp();let u;var d=H(c),h=mr(H(d),!0);F(d);var g=U(d,2),_=H(g),v=U(H(_),2),y=U(H(v),2),b=H(y),x=U(b,2),S=mr(x);de(2),F(y),F(v),F(_);var C=U(_,2),w=H(C),T=U(w,2);F(C),F(g);var E=U(g,2);ll(E,23,o,e=>e.id,(e,n,r)=>{var a=Sp();let o;var c=H(a),u=H(c),d=U(u),p=e=>{var t=vp(),r=mr(t);xi(()=>_c(r,`${W(n).artist??``}${W(n).release?`, ${W(n).release}`:``}`)),G(e,t)};xc(d,e=>{W(n).artist!==i().artist&&e(p)}),F(c);var m=U(c,2);Cl(m,`viewBox`,`0 0 180 24`);var h=H(m),g=U(h),_=e=>{var r=yp();let i;xi(e=>{Cl(r,`d`,e),i=vl(r,``,i,{"clip-path":`inset(0 ${100-t.player.currentTime/W(n).duration*100}%
                      0 0)`})},[()=>l(W(n))]),G(e,r)};xc(g,e=>{t.player.current===W(n)&&e(_)}),F(m);var v=U(m,2),y=mr(v,!0),b=U(v,2),x=e=>{var t=bp(),r=pr(t),i=mr(r,!0),a=U(r,2);xi(()=>{Cl(r,`href`,W(n).license.url),_c(i,W(n).license.name),Cl(a,`href`,W(n).sourceUrl)}),G(e,t)},S=e=>{var t=xp();xi(()=>Cl(t,`href`,W(n).sourceUrl)),G(e,t)};xc(b,e=>{W(n).license?e(x):e(S,-1)});var C=U(b,2);mp(H(C),{name:`like`,size:22}),F(C),F(a),hl(a,()=>f),xi((e,i,s)=>{gl(a,1,wc({now:t.player.current===W(n)}),`svelte-h5ho4c`),o=vl(a,``,o,{"--i":W(r)%5}),_c(u,`${W(n).title??``} `),Cl(h,`d`,e),_c(y,i),Cl(C,`aria-pressed`,s),Cl(C,`aria-label`,`Like ${W(n).title??``}`)},[()=>l(W(n)),()=>hp(W(n).duration),()=>t.likes.has(W(n).id)]),ec(`pointerenter`,c,()=>t.expect(W(n))),ec(`focus`,c,()=>t.expect(W(n))),tc(`click`,c,()=>t.onplay(W(s),W(n))),tc(`click`,C,()=>{t.likes.toggle(W(n).id),xf(t.likes.has(W(n).id)?`like`:`back`)}),G(e,a)}),F(E),F(c),xi(e=>{Cl(c,`data-sky`,n[i().id][0]),u=vl(c,``,u,{"--horizon":n[i().id][2],"--light":n[i().id][1],"--accent":a().accent,"--shade":i().tint}),_c(h,a().place),Cl(b,`src`,i().cover),gl(x,1,e,`svelte-h5ho4c`),Cl(S,`src`,i().cover),_c(w,`${i().title??``}, by ${i().artist??``}.`),_c(T,`${i().coverCredit??``}.`)},[()=>wc([`duotone`,{nocturne:i().cover.endsWith(`.svg`)}])]),tc(`pointermove`,_,p),ec(`pointerleave`,_,m),G(e,c)},e=>{var t=wp(),n=mr(t,!0);xi(()=>_c(n,W(a)&&!W(i)?`No liked songs yet. Press the heart beside any song to keep it here.`:`No song matches. Try part of a title or an artist.`)),G(e,t)}),F(S),F(x),hl(x,()=>d),F(h),xi(()=>{Cl(y,`aria-pressed`,W(a)),gl(x,1,wc([`scroll`,{filtered:W(o)}]),`svelte-h5ho4c`)}),Tl(v,()=>W(i),e=>V(i,e)),tc(`click`,y,()=>V(a,!W(a))),tc(`click`,b,function(...e){t.onclose?.apply(this,e)}),G(e,h),Ee()})(e,{get player(){return a},get likes(){return o},onclose:()=>V(d,!1),onplay:se,expect:e=>W(l)?.expect(e)})};xc(Se,e=>{W(d)&&e(I)}),xi(()=>{gl(i,1,wc([`ui`,{quiet:W(p)||W(l).diving,idle:!W(T),neon:W(E).looks}]),`svelte-1n46o8q`),s=vl(i,``,s,{"--accent":W(E).accent,"--second":W(E).second,"--reach":W(re),"--floor":`${W(l).screen?W(l).screen.y+W(l).screen.h:0}px`}),Cl(x,`aria-label`,a.volume?`Mute`:`Unmute`),N=vl(ie,``,N,{"--v":a.volume})}),tc(`click`,v,()=>V(d,!0)),tc(`click`,x,fe),Tl(ie,()=>a.volume,e=>a.volume=e),G(e,t)};xc(Se,e=>{W(u)?e(I):W(l)&&W(S)!==`title`&&e(Ce,1)});var we=U(Se,2),Te=e=>{var t=rF(),n=pr(t);(function(e,t){L(t,!0);let n=ou(t,`player`,7),r=B(void 0),i=z(()=>n().current?.video?void 0:n().current),a=z(()=>W(i)&&(e=>tp(`audio/${e.id}.mp3`))(W(i)));gi(()=>{if(n().startCount,W(r)){if(!W(a)||!n().playing)W(r).pause();else{if(W(r).error){let e=vs(()=>n().currentTime);W(r).load(),W(r).currentTime=e}t.listener.attach(W(r)),t.listener.resume(),W(r).play().catch(o)}}}),gi(()=>{n().startCount,t.listener.setVolume(n().volume)}),gi(()=>{if(!(`mediaSession`in navigator))return;let e=n().current,t=e&&lp(e.albumId);navigator.mediaSession.metadata=e&&t?new MediaMetadata({title:e.title,artist:e.artist,album:t.title,artwork:[{src:t.cover}]}):null}),gi(()=>{if(!(`mediaSession`in navigator))return;let e=[[`play`,()=>n().resume()],[`pause`,()=>n().pause()],[`nexttrack`,()=>n().next()],[`previoustrack`,()=>n().previous()]];for(let[t,n]of e)navigator.mediaSession.setActionHandler(t,n);return()=>{for(let[t]of e)navigator.mediaSession.setActionHandler(t,null)}});function o(e){let t=e instanceof DOMException?e.name:``;if(t!==`AbortError`&&t!==`NotSupportedError`){if(t===`NotAllowedError`)return n().fail(`Your browser blocked playback. Try again.`);throw e}}var s=dp();iu(s,e=>V(r,e),()=>W(r)),xi(()=>{Cl(s,`src`,W(a)),s.loop=n().repeat===`one`}),ec(`pause`,s,function(){W(i)&&W(r)?.paused&&!W(r).ended&&!W(r).error&&n().pause()}),ec(`playing`,s,()=>W(i)&&(n().buffering=!1)),ec(`waiting`,s,()=>W(i)&&(n().buffering=!0)),ec(`ended`,s,()=>W(i)&&n().finish()),ec(`error`,s,function(){W(i)&&n().fail(`Couldn't load “${n().current?.title}”. Check your connection and try again.`)}),tu(s,()=>W(i)?n().currentTime:0,e=>W(i)&&(n().currentTime=e)),G(e,s),Ee()})(n,{get player(){return a},get listener(){return W(l).listener}});var r=U(n,2);{let e=z(()=>W(d)?null:W(l).screen);(function(e,t){L(t,!0);let n=ou(t,`player`,7),r=B(void 0),i=B(void 0),a=!1,o=``,s=0,c=!1,l=0,u=0,d=0,f=z(()=>n().current?.video);gi(()=>{n().startCount,!W(f)||t.waiting||!W(r)||W(i)||a||(a=!0,n().buffering=!0,tm(W(r),p,m).then(e=>V(i,e)).catch(()=>n().fail(`Couldn't reach YouTube. Check your connection and try again.`)).finally(()=>a=!1))}),gi(()=>{n().startCount;let e=n().playing;W(i)&&(W(f)?t.waiting||(e?o===W(f)?W(i).playVideo():(d=vs(()=>n().currentTime),o=W(f),s=performance.now(),c=!1,n().buffering=!0,W(i).loadVideoById(W(f),d)):(l=performance.now(),o===W(f)&&W(i).pauseVideo())):(o&&W(i).stopVideo(),o=``))}),gi(()=>{let e=n().currentTime;W(i)&&e!==d&&o===vs(()=>W(f))&&(d=e,u=performance.now(),W(i).seekTo(e,!0),vs(()=>n().playing)||W(i).pauseVideo())}),gi(()=>W(i)?.setVolume(Math.round(n().volume*100))),su(()=>{let e=setInterval(()=>{W(i)&&o&&o===W(f)&&(performance.now()-Math.max(u,s)<700||W(i).getPlayerState()===Ep.playing&&(d=W(i).getCurrentTime(),n().currentTime=d))},120);return()=>{clearInterval(e),W(i)?.destroy()}});function p(e){if(!W(f)||o!==W(f))return;let t=performance.now();if(e===Ep.playing){if(c=!0,n().buffering=!1,n().playing)return;t-l<700?W(i)?.pauseVideo():n().resume()}else if(e===Ep.buffering)n().buffering=!0;else if(e===Ep.paused&&c&&t-u>700)n().pause();else if(e===Ep.ended){if(n().repeat!==`one`)return n().finish();W(i)?.seekTo(0,!0),W(i)?.playVideo()}}function m(e){W(f)&&o===W(f)&&(o=``,n().fail(((e,t)=>e===100?`“${t}” is no longer on YouTube.`:e===101||e===150||e===153?`YouTube won't play “${t}” inside this page.`:`YouTube couldn't play “${t}”.`)(e,n().current?.title??``)))}var h=nm();ec(`blur`,ar,function(){setTimeout(()=>{document.activeElement instanceof HTMLIFrameElement&&document.activeElement.blur()})});let g;iu(h,e=>V(r,e),()=>W(r)),xi(()=>{gl(h,1,wc([`tv`,{off:!W(f)||t.waiting,corner:!t.spot,low:t.low}]),`svelte-1j71253`),g=vl(h,``,g,{left:t.spot&&`${t.spot.x}px`,top:t.spot&&`${t.spot.y}px`,width:t.spot&&`${t.spot.w}px`,height:t.spot&&`${t.spot.h}px`})}),G(e,h),Ee()})(r,{get player(){return a},get waiting(){return W(l).diving},get spot(){return W(e)},get low(){return W(d)}})}G(e,t)};xc(we,e=>{W(l)&&e(Te)}),xi(()=>gl(xe,1,wc({hand:W(m)||W(S)===`title`}),`svelte-1n46o8q`)),tc(`pointerdown`,xe,e=>{v={x:e.clientX,y:e.clientY,moved:!1},W(l)?.point(e.clientX,e.clientY),W(l)?.hold()}),tc(`pointerup`,xe,function(e){let t=v?.moved;if(v=null,!W(l)||t)return;if(W(S)===`title`)return ue();if(W(S)===`world`){W(p)?V(p,!1):W(l).poke(e.clientX,e.clientY);return}let n=W(l).islandAt(e.clientX,e.clientY);n!==null&&(n===W(l).selected?ae(n):W(l).select(n))}),ec(`pointercancel`,xe,()=>v=null),ec(`wheel`,xe,function(e){if(pe(),W(S)!==`galaxy`||W(d)||!W(l))return;let t=performance.now(),n=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;Math.abs(n)<12||t-y<480||(y=t,W(l).select(W(l).selected+Math.sign(n)))}),G(e,be),Ee()},{target:aF});export{sd as A,md as C,cd as D,fd as E,td as F,J as I,pd as M,ud as N,ed as O,od as P,gd as S,q as T,wu as _,pO as a,dd as b,ug as c,cg as d,Eh as f,_d as g,Tu as h,mO as i,vd as j,rd as k,tg as l,Td as m,eM as n,dO as o,eg as p,ij as r,fO as s,nP as t,ig as u,Eu as v,ld as w,id as x,K as y};