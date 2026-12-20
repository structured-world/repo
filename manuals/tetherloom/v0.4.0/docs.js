(function(){function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var t={},n=[],r=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),S=e=>x(e).slice(8,-1),C=e=>x(e)===`[object Object]`,w=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,T=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),ee=1e4,E=e=>{let t=Object.create(null),n=0;return(r=>{let i=t[r];return i===void 0?(++n>ee&&(t=Object.create(null),n=1),t[r]=e(r)):i})},te=/-\w/g,D=E(e=>e.replace(te,e=>e.slice(1).toUpperCase())),ne=/\B([A-Z])/g,O=E(e=>e.replace(ne,`-$1`).toLowerCase()),re=E(e=>e.charAt(0).toUpperCase()+e.slice(1)),ie=E(e=>e?`on${re(e)}`:``),k=(e,t)=>!Object.is(e,t),A=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},ae=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},oe=e=>{let t=parseFloat(e);return isNaN(t)?e:t},se,ce=()=>se||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function le(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?pe(r):le(r);if(i)for(let e in i)t[e]=i[e]}return t}if(g(e)||v(e))return e}var ue=/;(?![^(]*\))/g,de=/:([^]+)/,fe=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function pe(e){let t={};return e.replace(fe,e=>e.startsWith(`/*`)?``:e).split(ue).forEach(e=>{if(e){let n=e.split(de);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function me(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=me(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var he=`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,ge=e(he);he+``;function _e(e){return!!e||e===``}function ve(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=Se(e[i],t[i],n);return r}function ye(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&Se(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function be(e,t,n){let r=f(e),i=f(t);if(r||i||(r=p(e),i=p(t),r||i))return r&&i?ye(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=u(e,r),a=u(t,r);if(i&&!a||!i&&a||!Se(e[r],t[r],n))return!1}return Ce(e)===Ce(t)}function xe(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function Se(e,t,n){if(e===t)return!0;let r=m(e),i=m(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=_(e),i=_(t),r||i?e===t:(r=d(e),i=d(t),r||i?r&&i?xe(e,t,n,ve):!1:(r=v(e),i=v(t),r||i?!r||!i?!1:xe(e,t,n,be):String(e)===String(t))))}function Ce(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!=`function`&&typeof e.valueOf!=`function`?x(e):String(e)}var we=e=>!!(e&&e.__v_isRef===!0),Te=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?we(e)?Te(e.value):JSON.stringify(e,Ee,2):String(e),Ee=(e,t)=>we(t)?Ee(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[De(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>De(e))}:_(t)?De(t):v(t)&&!d(t)&&!C(t)?String(t):t,De=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,j,Oe=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&j&&(j.active?(this.parent=j,this.index=(j.scopes||(j.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=j;try{return j=this,e()}finally{j=t}}}on(){++this._on===1&&(this.prevScope=j,j=this)}off(){if(this._on>0&&--this._on===0){if(j===this)j=this.prevScope;else{let e=j;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function ke(){return j}function Ae(e,t=!1){j&&(j.active?j.cleanups.push(e):e())}var M,je=new WeakSet,Me=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,j&&(j.active?j.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,je.has(this)&&(je.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ie(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ye(this),ze(this);let e=M,t=Ge;M=this,Ge=!0;try{return this.fn()}finally{Be(this),M=e,Ge=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ue(e);this.deps=this.depsTail=void 0,Ye(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?je.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ve(this)&&this.run()}get dirty(){return Ve(this)}},Ne=0,Pe,Fe;function Ie(e,t=!1){e.flags|=8,t?(e.next=Fe,Fe=e):(e.next=Pe,Pe=e)}function Le(){Ne++}function Re(){if(--Ne>0)return;if(Fe){let e=Fe;for(Fe=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Pe;){let t=Pe;for(Pe=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function ze(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Be(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Ue(r),We(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Ve(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(He(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function He(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Xe)||(e.globalVersion=Xe,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ve(e))))return;e.flags|=2;let t=e.dep,n=M,r=Ge;M=e,Ge=!0;try{ze(e);let n=e.fn(e._value);(t.version===0||k(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{M=n,Ge=r,Be(e),e.flags&=-3}}function Ue(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Ue(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function We(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Ge=!0,Ke=[];function qe(){Ke.push(Ge),Ge=!1}function Je(){let e=Ke.pop();Ge=e===void 0||e}function Ye(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=M;M=void 0;try{t()}finally{M=e}}}var Xe=0,Ze=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Qe=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!M||!Ge||M===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==M)t=this.activeLink=new Ze(M,this),M.deps?(t.prevDep=M.depsTail,M.depsTail.nextDep=t,M.depsTail=t):M.deps=M.depsTail=t,$e(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=M.depsTail,t.nextDep=void 0,M.depsTail.nextDep=t,M.depsTail=t,M.deps===t&&(M.deps=e)}return t}trigger(e){this.version++,Xe++,this.notify(e)}notify(e){Le();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Re()}}};function $e(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)$e(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var et=new WeakMap,tt=Symbol(``),nt=Symbol(``),rt=Symbol(``);function N(e,t,n){if(Ge&&M){let t=et.get(e);t||et.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new Qe),r.map=t,r.key=n),r.track()}}function it(e,t,n,r,i,a){let o=et.get(e);if(!o){Xe++;return}let s=e=>{e&&e.trigger()};if(Le(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&w(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===rt||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(rt)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(tt)),f(e)&&s(o.get(nt)));break;case`delete`:i||(s(o.get(tt)),f(e)&&s(o.get(nt)));break;case`set`:f(e)&&s(o.get(tt))}}Re()}function at(e){let t=F(e);return t===e||(N(t,`iterate`,rt),P(e))?t:Gt(e)?Wt(e)?t.map(e=>Jt(I(e))):t.map(Jt):t.map(I)}function ot(e){return N(e=F(e),`iterate`,rt),e}var st=e=>Jt(I(e));function ct(e){return Gt(e)?Wt(e)?st:Jt:I}var lt={__proto__:null,[Symbol.iterator](){return ut(this,Symbol.iterator,ct(this))},concat(...e){return at(this).concat(...e.map(e=>d(e)?at(e):e))},entries(){let e=ct(this);return ut(this,`entries`,t=>(t[1]=e(t[1]),t))},every(e,t){return pt(this,`every`,e,t,void 0,arguments)},filter(e,t){return pt(this,`filter`,e,t,e=>e.map(ct(this)),arguments)},find(e,t){return pt(this,`find`,e,t,e=>ct(this)(e),arguments)},findIndex(e,t){return pt(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return pt(this,`findLast`,e,t,e=>ct(this)(e),arguments)},findLastIndex(e,t){return pt(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return pt(this,`forEach`,e,t,void 0,arguments)},includes(...e){return ht(this,`includes`,e)},indexOf(...e){return ht(this,`indexOf`,e)},join(e){return at(this).join(e)},lastIndexOf(...e){return ht(this,`lastIndexOf`,e)},map(e,t){return pt(this,`map`,e,t,void 0,arguments)},pop(){return gt(this,`pop`)},push(...e){return gt(this,`push`,e)},reduce(e,...t){return mt(this,`reduce`,e,t)},reduceRight(e,...t){return mt(this,`reduceRight`,e,t)},shift(){return gt(this,`shift`)},some(e,t){return pt(this,`some`,e,t,void 0,arguments)},splice(...e){return gt(this,`splice`,e)},toReversed(){return at(this).toReversed()},toSorted(e){return at(this).toSorted(e)},toSpliced(...e){return at(this).toSpliced(...e)},unshift(...e){return gt(this,`unshift`,e)},values(){return ut(this,`values`,ct(this))}};function ut(e,t,n){let r=ot(e),i=r[t],a=i.call(r);if(r!==e&&!P(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>dt(a.next(),n),i!==ft[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>dt(a._next(),n)}return a}function dt(e,t){return e.done||(e.value=t(e.value)),e}var ft=Array.prototype;function pt(e,t,n,r,i,a){let o=ot(e),s=o!==e&&!P(e),c=o[t];if(c!==ft[t]){let t=c.apply(e,a);return s?I(t):t}let l=n;if(o!==e){if(s){let t=ct(e);l=function(r,i){return n.call(this,t(r),i,e)}}else n.length>2&&(l=function(t,r){return n.call(this,t,r,e)})}let u=c.call(o,l,r);return s&&i?i(u):u}function mt(e,t,n,r){let i=ot(e),a=i!==e&&!P(e),o=n,s=!1;if(i!==e){if(a){let t=ct(e);s=r.length===0,o=function(r,i,a){return s&&(s=!1,r=t(r)),n.call(this,r,t(i),a,e)}}else n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)})}let c=i[t](o,...r);return s?ct(e)(c):c}function ht(e,t,n){let r=F(e);N(r,`iterate`,rt);let i=r[t](...n);return(i===-1||i===!1)&&Kt(n[0])?(n[0]=F(n[0]),r[t](...n)):i}function gt(e,t,n=[]){qe(),Le();let r=F(e)[t].apply(e,n);return Re(),Je(),r}var _t=e(`__proto__,__v_isRef,__isVue`),vt=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function yt(e){_(e)||(e=String(e));let t=F(this);return N(t,`has`,e),t.hasOwnProperty(e)}var bt=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Rt:Lt:i?It:Ft).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=lt[t]))return e;if(t===`hasOwnProperty`)return yt}let o=Reflect.get(e,t,L(e)?e:n);if((_(t)?vt.has(t):_t(t))||(r||N(e,`get`,t),i))return o;if(L(o)){let e=a&&w(t)?o:o.value;return r&&v(e)?Ht(e):e}return v(o)?r?Ht(o):Bt(o):o}},xt=class extends bt{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&w(t);if(!this._isShallow){let e=Gt(i);if(!P(n)&&!Gt(n)&&(i=F(i),n=F(n)),!a&&L(i)&&!L(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,L(e)?e:r);return e===F(r)&&s&&(o?k(n,i)&&it(e,`set`,t,n,i):it(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&it(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return _(t)&&vt.has(t)||N(e,`has`,t),n}ownKeys(e){return N(e,`iterate`,d(e)?`length`:tt),Reflect.ownKeys(e)}},St=class extends bt{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},Ct=new xt,wt=new St,Tt=new xt(!0),Et=e=>e,Dt=e=>Reflect.getPrototypeOf(e);function Ot(e,t,n){return function(...r){let i=this.__v_raw,a=F(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?Et:t?Jt:I;return!t&&N(a,`iterate`,l?nt:tt),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function kt(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function At(e,t){let n={get(n){let r=this.__v_raw,i=F(r),a=F(n);e||(k(n,a)&&N(i,`get`,n),N(i,`get`,a));let{has:o}=Dt(i),s=t?Et:e?Jt:I;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&N(F(t),`iterate`,tt),t.size},has(t){let n=this.__v_raw,r=F(n),i=F(t);return e||(k(t,i)&&N(r,`has`,t),N(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=F(a),s=t?Et:e?Jt:I;return!e&&N(o,`iterate`,tt),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:kt(`add`),set:kt(`set`),delete:kt(`delete`),clear:kt(`clear`)}:{add(e){let n=F(this),r=Dt(n),i=F(e),a=!t&&!P(e)&&!Gt(e)?i:e;return r.has.call(n,a)||k(e,a)&&r.has.call(n,e)||k(i,a)&&r.has.call(n,i)||(n.add(a),it(n,`add`,a,a)),this},set(e,n){t||P(n)||Gt(n)||(n=F(n));let r=F(this),{has:i,get:a}=Dt(r),o=i.call(r,e);o||=(e=F(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?k(n,s)&&it(r,`set`,e,n,s):it(r,`add`,e,n),this},delete(e){let t=F(this),{has:n,get:r}=Dt(t),i=n.call(t,e);i||=(e=F(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&it(t,`delete`,e,void 0,a),o},clear(){let e=F(this),t=e.size!==0,n=e.clear();return t&&it(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Ot(r,e,t)}),n}function jt(e,t){let n=At(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(u(n,i)&&i in r?n:r,i,a)}var Mt={get:jt(!1,!1)},Nt={get:jt(!1,!0)},Pt={get:jt(!0,!1)},Ft=new WeakMap,It=new WeakMap,Lt=new WeakMap,Rt=new WeakMap;function zt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function Bt(e){return Gt(e)?e:Ut(e,!1,Ct,Mt,Ft)}function Vt(e){return Ut(e,!1,Tt,Nt,It)}function Ht(e){return Ut(e,!0,wt,Pt,Lt)}function Ut(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=zt(S(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function Wt(e){return Gt(e)?Wt(e.__v_raw):!!(e&&e.__v_isReactive)}function Gt(e){return!!(e&&e.__v_isReadonly)}function P(e){return!!(e&&e.__v_isShallow)}function Kt(e){return e?!!e.__v_raw:!1}function F(e){let t=e&&e.__v_raw;return t?F(t):e}function qt(e){return!u(e,`__v_skip`)&&Object.isExtensible(e)&&ae(e,`__v_skip`,!0),e}var I=e=>v(e)?Bt(e):e,Jt=e=>v(e)?Ht(e):e;function L(e){return e?e.__v_isRef===!0:!1}function R(e){return Xt(e,!1)}function Yt(e){return Xt(e,!0)}function Xt(e,t){return L(e)?e:new Zt(e,t)}var Zt=class{constructor(e,t){this.dep=new Qe,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:F(e),this._value=t?e:I(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||P(e)||Gt(e);e=n?e:F(e),k(e,t)&&(this._rawValue=e,this._value=n?e:I(e),this.dep.trigger())}};function z(e){return L(e)?e.value:e}var Qt={get:(e,t,n)=>t===`__v_raw`?e:z(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return L(i)&&!L(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function $t(e){return Wt(e)?e:new Proxy(e,Qt)}var en=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Qe(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Xe-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&M!==this)return Ie(this,!0),!0}get value(){let e=this.dep.track();return He(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function tn(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new en(r,i,n)}var nn={},rn=new WeakMap,an=void 0;function on(e,t=!1,n=an){if(n){let t=rn.get(n);t||rn.set(n,t=[]),t.push(e)}}function sn(e,n,i=t){let{immediate:a,deep:o,once:s,scheduler:l,augmentJob:u,call:f,onStop:p}=i,m=e=>o?e:P(e)||o===!1||o===0?cn(e,1):cn(e),g,_,v,y,b=!1,x=!1;if(L(e)?(_=()=>e.value,b=P(e)):Wt(e)?(_=()=>m(e),b=!0):d(e)?(x=!0,b=e.some(e=>Wt(e)||P(e)),_=()=>e.map(e=>{if(L(e))return e.value;if(Wt(e))return m(e);if(h(e))return f?f(e,2):e()})):_=h(e)?n?f?()=>f(e,2):e:()=>{if(v){qe();try{v()}finally{Je()}}let t=an;an=g;try{return f?f(e,3,[y]):e(y)}finally{an=t}}:r,n&&o){let e=_,t=o===!0?1/0:o;_=()=>cn(e(),x?t+1:t)}let S=ke(),C=()=>{g.stop(),S&&S.active&&c(S.effects,g)},w=!1;if(s&&n){let e=n;n=(...t)=>{w=!0;try{return e(...t)}finally{C()}}}let T=x?Array(e.length).fill(nn):nn,ee=e=>{if(!w&&g.flags&1&&(g.dirty||e)){if(n){let t=g.run();if(e||o||b||(x?t.some((e,t)=>k(e,T[t])):k(t,T))){let e=an;qe();try{v&&v(),an=g;let e=[t,T===nn?void 0:x&&T[0]===nn?[]:T,y];T=t,f?f(n,3,e):n(...e)}finally{an=e,Je()}}}else g.run()}};return u&&u(ee),g=new Me(_),g.scheduler=l?()=>l(ee,!1):ee,y=e=>on(e,!1,g),v=g.onStop=()=>{let e=rn.get(g);if(e){if(f)f(e,4);else for(let t of e)t();rn.delete(g)}},p&&(g.onStop=()=>{v(),p()}),n?a?ee(!0):T=g.run():l?l(ee.bind(null,!0),!0):g.run(),C.pause=g.pause.bind(g),C.resume=g.resume.bind(g),C.stop=C,C}function cn(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,L(e))cn(e.value,t,n);else if(d(e)){if(Wt(e)&&!Gt(e)&&!P(e)){let r=F(e);N(r,`iterate`,rt);for(let e=0;e<r.length;e++){let i=r[e];cn(L(i)?i:I(i),t,n)}}else for(let r=0;r<e.length;r++)cn(e[r],t,n)}else if(p(e)||f(e))e.forEach(e=>{cn(e,t,n)});else if(C(e)){for(let r in e)cn(e[r],t,n);let r=F(e);for(let i of Object.getOwnPropertySymbols(r))Object.prototype.propertyIsEnumerable.call(r,i)&&cn(e[i],t,n)}return e}function ln(e,t,n,r){try{return r?e(...r):e()}catch(e){dn(e,t,n)}}function un(e,t,n,r){if(h(e)){let i=ln(e,t,n,r);return i&&y(i)&&i.catch(e=>{dn(e,t,n,void 0,!0)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(un(e[a],t,n,r));return i}}function dn(e,n,r,i=!0,a=!1){let o=n?n.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:c}=n&&n.appContext.config||t;if(n){let t=n.parent,i=n.proxy,o=`https://vuejs.org/error-reference/#runtime-${r}`;for(;t;){let n=t.ec;if(n&&!t.isUnmounted&&(!a||t.scope.active)){for(let t=0;t<n.length;t++)if(n[t](e,i,o)===!1)return}t=t.parent}if(s){qe(),ln(s,null,10,[e,i,o]),Je();return}}fn(e,r,o,i,c)}function fn(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var B=[],pn=-1,mn=[],hn=null,gn=0,_n=Promise.resolve(),vn=null;function yn(e){let t=vn||_n;return e?t.then(this?e.bind(this):e):t}function bn(e){let t=pn+1,n=B.length;for(;t<n;){let r=t+n>>>1,i=B[r],a=On(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function xn(e){if(!(e.flags&1)){let t=On(e),n=B[B.length-1];!n||!(e.flags&2)&&t>=On(n)?B.push(e):B.splice(bn(t),0,e),e.flags|=1,Sn()}}function Sn(){vn||=_n.then(kn)}function Cn(e){if(!d(e))hn&&e.id===-1?hn.splice(gn+1,0,e):e.flags&1||(mn.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)mn.push(e[t]);Sn()}function wn(e,t,n,r=pn+1){for(;r<B.length;r++){let n=B[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;B.splice(r,1),r=e?r-1:pn,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function Tn(e,t,n=0){if(mn.length){let e=mn,r=0;if(t){e=[];for(let i=0;i<mn.length;i++){let a=mn[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?mn[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>On(e)-On(t));if(mn.length=r,hn){for(let e=0;e<i.length;e++)hn.push(i[e]);return}for(hn=i,gn=0;gn<hn.length;gn++){let e=hn[gn];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}hn=null,gn=0}}var En=!1;function Dn(e,t){if(En){e();return}let n=t===void 0?void 0:new Set(mn);e(),En=!0;try{wn(void 0,t),Tn(void 0,n,t)}finally{En=!1}}var On=e=>e.id==null?e.flags&2?-1:1/0:e.id;function kn(e){try{for(pn=0;pn<B.length;pn++){let e=B[pn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ln(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;pn<B.length;pn++){let e=B[pn];e&&(e.flags&=-2)}pn=-1,B.length=0,Tn(e),vn=null,(B.length||mn.length)&&kn(e)}}var An=null,jn=null;function Mn(e){let t=An;return An=e,jn=e&&e.type.__scopeId||null,t}function Nn(e,t=An,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&Vi(-1);let i=Mn(t),a=Li.length,o;try{o=e(...n)}finally{for(let e=Li.length;e>a;e--)zi();Mn(i),r._d&&Vi(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Pn(e,t,n,r){let i=e;if(r===`beforeMount`)e._mount=e;else if(r===`beforeUpdate`){let n=t&&t._mount;n&&(n._latest=e,e._mount=n)}else if(r===`mounted`){let t=e._latest;e._mount=e._latest=void 0,t&&(i=t,t._mount=void 0)}let a=i.dirs,o=t&&t.dirs;for(let c=0;c<a.length;c++){let l=a[c];o?l.oldValue=o[c].value:r===`mounted`&&l.oldValue!==void 0&&(l=s({},l,{oldValue:void 0}));let u=l.dir[r];u&&(qe(),un(u,n,8,[e.el,l,i,t]),Je())}}function Fn(e,t){if(Y){let n=Y.provides,r=Y.parent&&Y.parent.provides;r===n&&(n=Y.provides=Object.create(r)),n[e]=t}}function In(e,t,n=!1){let r=ca();if(r||Ur){let i=Ur?Ur._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}var Ln=Symbol.for(`v-scx`),Rn=()=>In(Ln);function V(e,t,n){return zn(e,t,n)}function zn(e,n,i=t){let{immediate:a,deep:o,flush:c,once:l}=i,u=s({},i),d=n&&a||!n&&c!==`post`,f;if(ma){if(c===`sync`){let e=Rn();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=r,e.resume=r,e.pause=r,e}}let p=Y,m;if(p&&ke()!==p.scope){if(p.scope.active){let e=p.scope.run(()=>new Oe);e.run(()=>Ae(()=>Promise.resolve().then(()=>{p=null,m&&(m.i=null)}))),u.onStop=()=>e.stop()}else p=null}u.call=(e,t,n)=>un(e,p,t,n);let h=!1;c===`post`?u.scheduler=e=>{e.i=p,U(e,p&&p.suspense)}:c!==`sync`&&(h=!0,u.scheduler=(e,t)=>{t?e():xn(e)}),u.augmentJob=e=>{m=e,n&&(e.flags|=4),h&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let g=sn(e,n,u);return ma&&(f?f.push(g):d&&g()),g}function Bn(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?Vn(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=da(this),s=zn(i,a.bind(r),n);return o(),s}function Vn(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var Hn=Symbol(`_vte`),Un=e=>e.__isTeleport,Wn=Symbol(`_leaveCb`);function Gn(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==Fi){t=n;break}}return t}function Kn(e){if(!nr(e))return Un(e.type)&&e.children?Gn(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&h(n.default))return n.default()}}function qn(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;qn(Un(n.type)&&Kn(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&qn(e,t.clone(e))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===W&&d(e.children)){let n=Xr(e.children,!1);n&&qn(n,t)}}function Jn(e){if(e.component)return Jn(e.component.subTree);if(e.type===W){let t=d(e.children)&&Xr(e.children,!1);return t?Jn(t):void 0}if(e.type!==Fi)return e}function Yn(e,t){return h(e)?s({name:e.name},t,{setup:e}):e}function Xn(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function Zn(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var Qn=new WeakMap;function $n(e,n,r,a,o=!1){if(d(e)){e.forEach((e,t)=>$n(e,n&&(d(n)?n[t]:n),r,a,o));return}if(tr(a)&&!o){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&$n(e,n,r,a.component.subTree);return}let s=a.shapeFlag&4?wa(a.component):a.el,l=o?null:s,{i:f,r:p}=e,m=n&&n.r,_=f.refs===t?f.refs={}:f.refs,v=f.setupState,y=F(v),b=v===t?i:e=>!Zn(_,e)&&u(y,e),x=(e,t)=>!(t&&Zn(_,t));if(m!=null&&m!==p){if(er(n),g(m))_[m]=null,b(m)&&(v[m]=null);else if(L(m)){let e=n;x(m,e.k)&&(m.value=null),e.k&&(_[e.k]=null)}}if(h(p))ln(p,f,12,[l,_]);else{let t=g(p),n=L(p);if(t||n){let i=()=>{if(e.f){let n=t?b(p)?v[p]:_[p]:x(p)||!e.k?p.value:_[e.k];if(o)d(n)&&c(n,s);else if(d(n))n.includes(s)||n.push(s);else if(t)_[p]=[s],b(p)&&(v[p]=_[p]);else{let t=[s];x(p,e.k)&&(p.value=t),e.k&&(_[e.k]=t)}}else t?(_[p]=l,b(p)&&(v[p]=l)):n&&(x(p,e.k)&&(p.value=l),e.k&&(_[e.k]=l))};if(l){let t=()=>{i(),Qn.delete(e)};t.id=-1,Qn.set(e,t),U(t,r)}else er(e),i()}}}function er(e){let t=Qn.get(e);t&&(t.flags|=8,Qn.delete(e))}ce().requestIdleCallback,ce().cancelIdleCallback;var tr=e=>!!e.type.__asyncLoader,nr=e=>e.type.__isKeepAlive;function rr(e,t){ar(e,`a`,t)}function ir(e,t){ar(e,`da`,t)}function ar(e,t,n=Y){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(sr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)nr(e.parent.vnode)&&or(r,t,n,e),e=e.parent}}function or(e,t,n,r){let i=sr(t,e,r,!0),a=sr(`um`,()=>c(r[t],i),n);a.flags=16}function sr(e,t,n=Y,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{qe();let i=da(n),a=un(t,n,e,r);return i(),Je(),a};return r?i.unshift(a):i.push(a),a}}var cr=e=>(t,n=Y)=>{ma&&e!==`sp`||sr(e,(...e)=>t(...e),n)},lr=cr(`bm`),ur=cr(`m`),dr=cr(`bu`),fr=cr(`u`),pr=cr(`bum`),mr=cr(`um`),hr=cr(`sp`),gr=cr(`rtg`),_r=cr(`rtc`);function vr(e,t=Y){sr(`ec`,e,t)}var yr=Symbol.for(`v-ndc`);function br(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&Wt(e),r=!1,s=!1;n&&(r=!P(e),s=Gt(e),e=ot(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?Jt(I(e[n])):I(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(v(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}var xr=e=>e?pa(e)?wa(e):xr(e.parent):null,Sr=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>xr(e.parent),$root:e=>xr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>jr(e),$forceUpdate:e=>e.f||=()=>{xn(e.update)},$nextTick:e=>e.n||=yn.bind(e.proxy),$watch:e=>Bn.bind(e)}),Cr=(e,n)=>e!==t&&!e.__isScriptSetup&&u(e,n),wr={get({_:e},n){if(n===`__v_skip`)return!0;let{ctx:r,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(n[0]!==`$`){let e=s[n];if(e!==void 0)switch(e){case 1:return i[n];case 2:return a[n];case 4:return r[n];case 3:return o[n]}else if(Cr(i,n))return s[n]=1,i[n];else if(a!==t&&u(a,n))return s[n]=2,a[n];else if(u(o,n))return s[n]=3,o[n];else if(r!==t&&u(r,n))return s[n]=4,r[n];else Er&&(s[n]=0)}let d=Sr[n],f,p;if(d)return n===`$attrs`&&N(e.attrs,`get`,``),d(e);if((f=c.__cssModules)&&(f=f[n]))return f;if(r!==t&&u(r,n))return s[n]=4,r[n];if(p=l.config.globalProperties,u(p,n))return p[n]},set({_:e},n,r){let{data:i,setupState:a,ctx:o}=e;return Cr(a,n)?(a[n]=r,!0):i!==t&&u(i,n)?(i[n]=r,!0):u(e.props,n)||n[0]===`$`&&n.slice(1)in e?!1:(o[n]=r,!0)},has({_:{data:e,setupState:n,accessCache:r,ctx:i,appContext:a,props:o,type:s}},c){let l;return!!(r[c]||e!==t&&c[0]!==`$`&&u(e,c)||Cr(n,c)||u(o,c)||u(i,c)||u(Sr,c)||u(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function Tr(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var Er=!0;function Dr(e){let t=jr(e),n=e.proxy,i=e.ctx;Er=!1,t.beforeCreate&&kr(t.beforeCreate,e,`bc`);let{data:a,computed:o,methods:s,watch:c,provide:l,inject:u,created:f,beforeMount:p,mounted:m,beforeUpdate:g,updated:_,activated:y,deactivated:b,beforeDestroy:x,beforeUnmount:S,destroyed:C,unmounted:w,render:T,renderTracked:ee,renderTriggered:E,errorCaptured:te,serverPrefetch:D,expose:ne,inheritAttrs:O,components:re,directives:ie,filters:k}=t;if(u&&Or(u,i,null),s)for(let e in s){let t=s[e];h(t)&&(i[e]=t.bind(n))}if(a){let t=a.call(n,n);v(t)&&(e.data=Bt(t))}if(Er=!0,o)for(let e in o){let t=o[e],a=X({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):r,set:!h(t)&&h(t.set)?t.set.bind(n):r});Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:()=>a.value,set:e=>a.value=e})}if(c)for(let e in c)Ar(c[e],i,n,e);if(l){let e=h(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{Fn(t,e[t])})}f&&kr(f,e,`c`);function A(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(A(lr,p),A(ur,m),A(dr,g),A(fr,_),A(rr,y),A(ir,b),A(vr,te),A(_r,ee),A(gr,E),A(pr,S),A(mr,w),A(hr,D),d(ne)){if(ne.length){let t=e.exposed||={};ne.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}T&&e.render===r&&(e.render=T),O!=null&&(e.inheritAttrs=O),re&&(e.components=re),ie&&(e.directives=ie),D&&Xn(e)}function Or(e,t,n=r){d(e)&&(e=Ir(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?In(r.from||n,r.default,!0):In(r.from||n):In(r),L(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function kr(e,t,n){un(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function Ar(e,t,n,r){let i=r.includes(`.`)?Vn(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&V(i,n)}else if(h(e))V(i,e.bind(n));else if(v(e)){if(d(e))e.forEach(e=>Ar(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&V(i,r,e)}}}function jr(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Mr(c,e,o,!0)),Mr(c,t,o)),v(t)&&a.set(t,c),c}function Mr(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Mr(e,a,n,!0),i&&i.forEach(t=>Mr(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=Nr[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var Nr={data:Pr,props:Rr,emits:Rr,methods:Lr,computed:Lr,beforeCreate:H,created:H,beforeMount:H,mounted:H,beforeUpdate:H,updated:H,beforeDestroy:H,beforeUnmount:H,destroyed:H,unmounted:H,activated:H,deactivated:H,errorCaptured:H,serverPrefetch:H,components:Lr,directives:Lr,watch:zr,provide:Pr,inject:Fr};function Pr(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function Fr(e,t){return Lr(Ir(e),Ir(t))}function Ir(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function H(e,t){return e?[...new Set([].concat(e,t))]:t}function Lr(e,t){return e?s(Object.create(null),e,t):t}function Rr(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),Tr(e),Tr(t??{})):t}function zr(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=H(e[r],t[r]);return n}function Br(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Vr=0;function Hr(e,t){return function(n,r=null){h(n)||(n=s({},n)),r!=null&&!v(r)&&(r=null);let i=Br(),a=new WeakSet,o=[],c=!1,l=i.app={_uid:Vr++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:Ea,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&h(e.install)?(a.add(e),e.install(l,...t)):h(e)&&(a.add(e),e(l,...t))),l},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),l},component(e,t){return t?(i.components[e]=t,l):i.components[e]},directive(e,t){return t?(i.directives[e]=t,l):i.directives[e]},mount(a,o,s){if(!c){let u=l._ceVNode||J(n,r);return u.appContext=i,s===!0?s=`svg`:s===!1&&(s=void 0),o&&t?t(u,a):e(u,a,s),c=!0,l._container=a,a.__vue_app__=l,wa(u.component)}},onUnmount(e){o.push(e)},unmount(){c&&(un(o,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(e,t){return i.provides[e]=t,l},runWithContext(e){let t=Ur;Ur=l;try{return e()}finally{Ur=t}}};return l}}var Ur=null,Wr=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${D(t)}Modifiers`]||e[`${O(t)}Modifiers`];function Gr(e,n,...r){if(e.isUnmounted)return;let i=e.vnode.props||t,a=r,o=n.startsWith(`update:`),s=o&&Wr(i,n.slice(7));s&&(s.trim&&(a=r.map(e=>g(e)?e.trim():e)),s.number&&(a=a.map(oe)));let c,l=i[c=ie(n)]||i[c=ie(D(n))];!l&&o&&(l=i[c=ie(O(n))]),l&&un(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,un(u,e,6,a)}}var Kr=new WeakMap;function qr(e,t,n=!1){let r=n?Kr:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=qr(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function Jr(e,t){return!e||!a(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,O(t))||u(e,t))}function Yr(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=Mn(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=$i(u.call(t,e,d,f,m,p,h)),y=c}else{let e=t;v=$i(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:Zr(c)}}catch(t){Li.length=0,dn(t,e,1),v=J(Fi)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=Qr(y,a)),b=Xi(b,y,!1,!0))}return n.dirs&&(b=Xi(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&qn(Un(b.type)&&Kn(b)||b,n.transition),v=b,Mn(_),v}function Xr(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(Wi(r)){if(r.type!==Fi||r.children===`v-if`){if(n)return;n=r}}else return}return n}var Zr=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||={})[n]=e[n]);return t},Qr=(e,t)=>{let n={};for(let r in e)o(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function $r(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?ei(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(ti(o,r,n)&&!Jr(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||ei(r,o,l):!!o;return!1}function ei(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!u(e,a)||ti(t,e,a)&&!Jr(n,a))return!0}return!1}function ti(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!Se(r,i):r!==i}function ni({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var ri={},ii=()=>Object.create(ri),ai=e=>Object.getPrototypeOf(e)===ri;function oi(e,t,n,r=!1){let i={},a=ii();e.propsDefaults=Object.create(null),ci(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:Vt(i):e.type.props?i:a,e.attrs=a}function si(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=F(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(Jr(e.emitsOptions,o))continue;let d=t[o];if(c){if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=D(o);i[t]=li(c,s,t,d,e,!1)}}else d!==a[o]&&(a[o]=d,l=!0)}}}else{ci(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(u(t,a)||(r=O(a))!==a&&u(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=li(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&u(t,e)||(delete a[e],l=!0)}l&&it(e.attrs,`set`,``)}function ci(e,n,r,i){let[a,o]=e.propsOptions,s=!1,c;if(n)for(let t in n){if(T(t))continue;let l=n[t],d;a&&u(a,d=D(t))?!o||!o.includes(d)?r[d]=l:(c||={})[d]=l:Jr(e.emitsOptions,t)||t in i&&l===i[t]||(i[t]=l,s=!0)}if(o){let n=F(r),i=c||t;for(let t=0;t<o.length;t++){let s=o[t];r[s]=li(a,n,s,i[s],e,!u(i,s))}}return s}function li(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=da(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===O(n))&&(r=!0))}return r}var ui=new WeakMap;function di(e,r,i=!1){let a=i?ui:r.propsCache,o=a.get(e);if(o)return o;let c=e.props,l={},f=[],p=!1;if(!h(e)){let t=e=>{p=!0;let[t,n]=di(e,r,!0);s(l,t),n&&f.push(...n)};!i&&r.mixins.length&&r.mixins.forEach(t),e.extends&&t(e.extends),e.mixins&&e.mixins.forEach(t)}if(!c&&!p)return v(e)&&a.set(e,n),n;if(d(c))for(let e=0;e<c.length;e++){let n=D(c[e]);fi(n)&&(l[n]=t)}else if(c)for(let e in c){let t=D(e);if(fi(t)){let n=c[e],r=l[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,a=!1,o=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){a=!0;break}n===`String`&&(o=!1)}else a=h(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||u(r,`default`))&&f.push(t)}}let m=[l,f];return v(e)&&a.set(e,m),m}function fi(e){return e[0]!==`$`&&!T(e)}var pi=e=>e===`_`||e===`_ctx`||e===`$stable`,mi=e=>d(e)?e.map($i):[$i(e)],hi=(e,t,n)=>{if(t._n)return t;let r=Nn((...e)=>mi(t(...e)),n);return r._c=!1,r},gi=(e,t,n)=>{let r=e._ctx;for(let n in e){if(pi(n))continue;let i=e[n];if(h(i))t[n]=hi(n,i,r);else if(i!=null){let e=mi(i);t[n]=()=>e}}},_i=(e,t)=>{let n=mi(t);e.slots.default=()=>n},vi=(e,t,n)=>{for(let r in t)(n||!pi(r))&&(e[r]=t[r])},yi=(e,t,n)=>{let r=e.slots=ii();if(e.vnode.shapeFlag&32){let e=t._;e?(vi(r,t,n),n&&ae(r,`_`,e,!0)):gi(t,r)}else t&&_i(e,t)},bi=(e,n,r)=>{let{vnode:i,slots:a}=e,o=!0,s=t;if(i.shapeFlag&32){let e=n._;e?r&&e===1?o=!1:vi(a,n,r):(o=!n.$stable,gi(n,a)),s=n}else n&&(_i(e,n),s={default:1});if(o)for(let e in a)!pi(e)&&s[e]==null&&delete a[e]},U=Ni;function xi(e){return Si(e)}function Si(e,i){let a=ce();a.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=r,insertStaticContent:_}=e,v=(e,t,r,i=null,a=null,o=null,s=void 0,c=null,l=!!t.dynamicChildren)=>{if(e===t)return;e&&!Gi(e,t)&&(i=ve(e),pe(e,a,o,!0),e=null),t.patchFlag===-2&&(l=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===n&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:u,ref:d,shapeFlag:f}=t;switch(u){case Pi:y(e,t,r,i);break;case Fi:b(e,t,r,i);break;case Ii:e??x(t,r,i,s);break;case W:re(e,t,r,i,a,o,s,c,l);break;default:f&1?w(e,t,r,i,a,o,s,c,l):f&6?ie(e,t,r,i,a,o,s,c,l):(f&64||f&128)&&u.process(e,t,r,i,a,o,s,c,l,be)}d!=null&&a?$n(d,e&&e.ref,o,t||e,!t):d==null&&e&&e.ref!=null&&$n(e.ref,null,o,e,!0)},y=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=h(e),o(e,n,r),e=i;o(t,n,r)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)ee(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),D(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},ee=(e,t,n,r,i,a,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,m&&m.is,m),h&8?p(d,e.children):h&16&&te(e.children,d,null,r,i,Ci(e,a),s,u),_&&Pn(e,null,r,`created`),E(d,e,e.scopeId,s,r),m){for(let e in m)e!==`value`&&!T(e)&&c(d,e,null,m[e],a,r);`value`in m&&c(d,`value`,null,m.value,a),(f=m.onVnodeBeforeMount)&&ra(f,r,e)}_&&Pn(e,null,r,`beforeMount`);let v=Ti(i,g);v?g.beforeEnter(d):g&&!g.persisted&&(d[Mi]=!0),o(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&U(()=>{try{f&&ra(f,r,e),v&&g.enter(d),_&&Pn(e,null,r,`mounted`)}finally{}},i)},E=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||ji(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;E(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},te=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?ea(e[l]):$i(e[l]);v(null,c,t,n,r,i,a,o,s)}},D=(e,n,r,i,a,o,s)=>{let l=n.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=n;u|=e.patchFlag&16;let m=e.props||t,h=n.props||t,g;if(r&&wi(r,!1),(g=h.onVnodeBeforeUpdate)&&ra(g,r,n,e),f&&Pn(n,e,r,`beforeUpdate`),r&&wi(r,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(u=0,s=!1,d=null),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?ne(e.dynamicChildren,d,l,r,i,Ci(n,a),o):s||le(e,n,l,null,r,i,Ci(n,a),o,!1),u>0){if(u&16)O(l,m,h,r,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=n.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t],i=m[n],o=h[n];(o!==i||n===`value`)&&c(l,n,i,o,a,r)}}u&1&&e.children!==n.children&&p(l,n.children)}else!s&&d==null&&O(l,m,h,r,a);((g=h.onVnodeUpdated)||f)&&U(()=>{g&&ra(g,r,n,e),f&&Pn(n,e,r,`updated`)},i)},ne=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||Ai(c),d=u&&(c.type===W||!Gi(c,l)||c.shapeFlag&198)?m(u):n;v(c,l,d,null,r,i,a,o,!0)}},O=(e,n,r,i,a)=>{if(n!==r){if(n!==t)for(let t in n)!T(t)&&!(t in r)&&c(e,t,n[t],null,a,i);for(let t in r){if(T(t))continue;let o=r[t],s=n[t];o!==s&&t!==`value`&&c(e,t,s,o,a,i)}`value`in r&&c(e,`value`,n.value,r.value,a)}},re=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),te(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(ne(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&Ei(e,t,!0)):le(e,t,n,f,i,a,s,c,l)},ie=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):k(t,n,r,i,a,o,c):ae(e,t,c)},k=(e,t,n,r,i,a,o)=>{let s=e.component=sa(e,r,i);if(nr(e)&&(s.ctx.renderer=be),ha(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,oe,o,a),!e.el){let r=s.subTree=J(Fi);b(null,r,t,n),e.placeholder=r.el}}else oe(s,e,t,n,i,a,o)},ae=(e,t,n)=>{let r=t.component=e.component;if($r(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,se(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},oe=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=Oi(e);if(n){t&&(t.el=c.el,se(e,t,o)),n.asyncDep.then(()=>{let t=()=>{e.job.flags&8||(i&&i.pendingBranch?U(t,i):l())};t.flags=48,U(t,i)});return}}let u=t,d;wi(e,!1),t?(t.el=c.el,se(e,t,o)):t=c,n&&A(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&ra(d,s,t,c),wi(e,!0);let f=Yr(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el||Ai(p)),ve(p),e,i,a),t.el=f.el,u===null&&ni(e,f.el),r&&U(r,i),(d=t.props&&t.props.onVnodeUpdated)&&U(()=>ra(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=tr(t);if(wi(e,!1),l&&A(l),!m&&(o=c&&c.onVnodeBeforeMount)&&ra(o,d,t),wi(e,!0),s&&Se){let t=()=>{e.subTree=Yr(e),Se(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=Yr(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&U(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;U(()=>ra(o,d,e),i)}(t.shapeFlag&256||d&&tr(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&U(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Me(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>xn(u),wi(e,!0),l()},se=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,si(e,t.props,r,n),bi(e,t.children,n),qe(),wn(e),Je()},le=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){de(l,d,n,r,i,a,o,s,c);return}if(f&256){ue(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&_e(l,i,a),d!==l&&p(n,d)):u&16?m&16?de(l,d,n,r,i,a,o,s,c):_e(l,i,a,!0):(u&8&&p(n,``),m&16&&te(d,n,r,i,a,o,s,c))},ue=(e,t,r,i,a,o,s,c,l)=>{e||=n,t||=n;let u=e.length,d=t.length,f=Math.min(u,d),p=0;for(;p<f;p++){let n=t[p]=l?ea(t[p]):$i(t[p]);v(e[p],n,r,null,a,o,s,c,l)}u>d?_e(e,a,o,!0,!1,f):te(t,r,i,a,o,s,c,l,f)},de=(e,t,r,i,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let n=e[u],i=t[u]=l?ea(t[u]):$i(t[u]);if(Gi(n,i))v(n,i,r,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let n=e[f],i=t[p]=l?ea(t[p]):$i(t[p]);if(Gi(n,i))v(n,i,r,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,n=e<d?t[e].el:i;for(;u<=p;)v(null,t[u]=l?ea(t[u]):$i(t[u]),r,n,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)pe(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?ea(t[u]):$i(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let n=e[u];if(y>=b){pe(n,a,o,!0);continue}let i;if(n.key!=null)i=g.get(n.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&Gi(n,t[_])){i=_;break}i===void 0?pe(n,a,o,!0):(C[i-h]=u+1,i>=S?S=i:x=!0,v(n,t[i],r,null,a,o,s,c,l),y++)}let w=x?Di(C):n;for(_=w.length-1,u=b-1;u>=0;u--){let e=h+u,n=t[e],f=t[e+1],p=e+1<d?f.el||Ai(f):i;C[u]===0?v(null,n,r,p,a,o,s,c,l):x&&(_<0||u!==w[_]?fe(n,r,p,2):_--)}}},fe=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)fe(e.component.subTree,t,n,r);else if(d&128)e.suspense.move(t,n,r);else if(d&64)c.move(e,t,n,be);else if(c===W){o(a,t,n);for(let e=0;e<u.length;e++)fe(u[e],t,n,r);o(e.anchor,t,n)}else if(c===Ii)S(e,t,n);else if(r!==2&&d&1&&l){if(r===0)l.persisted&&!a[Wn]?o(a,t,n):(l.beforeEnter(a),o(a,t,n),U(()=>l.enter(a),i));else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{let e=a._isLeaving||!!a[Wn];a._isLeaving&&a[Wn](!0),l.persisted&&!e?u():r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}}else o(a,t,n)},pe=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(qe(),$n(s,null,n,e,!0),Je()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256&&t.ctx.deactivate(e))return;let h=u&1&&f,g=!tr(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&ra(_,t,e),u&6)ge(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&Pn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,be,r):l&&!l.hasOnce&&(a!==W||d>0&&d&64)?_e(l,t,n,!1,!0):(a===W&&d&384||!i&&u&16)&&_e(c,t,n),r&&me(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&U(()=>{_&&ra(_,t,e),h&&Pn(e,null,t,`unmounted`),v&&(e.el=null)},n)},me=e=>{let{type:t,el:n,anchor:r,transition:i}=e,a=t===W;if(a&&!i){he(n,r);return}if(t===Ii){C(e),i&&!i.persisted&&i.afterLeave&&i.afterLeave();return}let o=a?Jn(e):e,c=()=>{a?m(n)&&he(n,r):s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(o&&o.shapeFlag&1&&i&&!i.persisted){let{leave:e,delayLeave:t}=i,n=o.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},he=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},ge=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;ki(c),ki(l),r&&A(r),i.stop(),a?(a.flags|=8,pe(o,e,t,n)):o&&(o.transition=e.vnode.transition,pe(o,e,t,n)),s&&U(s,t);let u=()=>{e.isUnmounted=!0};u.flags=16,U(u,t)},_e=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)pe(e[o],t,n,r,i)},ve=e=>{if(e.shapeFlag&6)return ve(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[Hn];return n?h(n):t},ye=(e,t,n)=>{Dn(()=>{e==null?t._vnode&&pe(t._vnode,null,null,!0):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:oa())},be={p:v,um:pe,m:fe,r:me,mt:k,mc:te,pc:le,pbc:ne,n:ve,o:e},xe,Se;return i&&([xe,Se]=i(be)),{render:ye,hydrate:xe,createApp:Hr(ye,xe)}}function Ci({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function wi({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Ti(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Ei(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=ea(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Ei(t,a)),a.type===Pi&&(a.patchFlag===-1&&(a=i[e]=ea(a)),a.el=t.el),a.type===Fi&&!a.el&&(a.el=t.el)}}function Di(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function Oi(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Oi(t)}function ki(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ai(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return Ai(t.subTree);let n=e.suspense;return n&&n.activeBranch?Ai(n.activeBranch):null}var ji=e=>e.__isSuspense,Mi=Symbol(`_deferredEnter`);function Ni(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):Cn(e)}var W=Symbol.for(`v-fgt`),Pi=Symbol.for(`v-txt`),Fi=Symbol.for(`v-cmt`),Ii=Symbol.for(`v-stc`),Li=[],Ri=null;function G(e=!1){Li.push(Ri=e?null:[])}function zi(){Li.pop(),Ri=Li[Li.length-1]||null}var Bi=1;function Vi(e,t=!1){Bi+=e,e<0&&Ri&&t&&(Ri.hasOnce=!0)}function Hi(e){return e.dynamicChildren=Bi>0?Ri||n:null,zi(),Bi>0&&Ri&&Ri.push(e),e}function K(e,t,n,r,i,a){return Hi(q(e,t,n,r,i,a,!0))}function Ui(e,t,n,r,i){return Hi(J(e,t,n,r,i,!0))}function Wi(e){return e?e.__v_isVNode===!0:!1}function Gi(e,t){return e.type===t.type&&e.key===t.key}var Ki=({key:e})=>e??null,qi=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||L(e)||h(e)?{i:An,r:e,k:t,f:!!n}:e);function q(e,t=null,n=null,r=0,i=null,a=e===W?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Ki(t),ref:t&&qi(t),scopeId:jn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:An};return s?(ta(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),Bi>0&&!o&&Ri&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&Ri.push(c),c}var J=Ji;function Ji(e,t=null,n=null,r=0,i=null,a=!1){if(e&&e!==yr||(e=Fi),Wi(e)){let r=Xi(e,t,!0);return n&&ta(r,n),Bi>0&&!a&&Ri&&(r.shapeFlag&6?Ri[Ri.indexOf(e)]=r:Ri.push(r)),r.patchFlag=-2,r}if(Ta(e)&&(e=e.__vccOpts),t){t=Yi(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=me(e)),v(n)&&(Kt(n)&&!d(n)&&(n=s({},n)),t.style=le(n))}let o=g(e)?1:ji(e)?128:Un(e)?64:v(e)?4:h(e)?2:0;return q(e,t,n,r,i,o,a,!0)}function Yi(e){return e?Kt(e)?s({},e):ai(e)?s({},e[xa]||e):e:null}function Xi(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?na(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&Ki(l),ref:t&&t.ref?n&&a?d(a)?a.concat(qi(t)):[a,qi(t)]:qi(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==W?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Xi(e.ssContent),ssFallback:e.ssFallback&&Xi(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&qn(u,c.clone(u)),u}function Zi(e=` `,t=0){return J(Pi,null,e,t)}function Qi(e=``,t=!1){return t?(G(),Ui(Fi,null,e)):J(Fi,null,e)}function $i(e){return e==null||typeof e==`boolean`?J(Fi):d(e)?J(W,null,e.slice()):Wi(e)?ea(e):J(Pi,null,String(e))}function ea(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Xi(e)}function ta(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),ta(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!ai(t)?t._ctx=An:r===3&&An&&(An.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(h(t)){if(r&65){ta(e,{default:t});return}t={default:t,_ctx:An},n=32}else t=String(t),r&64?(n=16,t=[Zi(t)]):n=8;e.children=t,e.shapeFlag|=n}function na(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=me([t.class,r.class]));else if(e===`style`)t.style=le([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!o(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function ra(e,t,n,r=null){un(e,t,7,[n,r])}var ia=Br(),aa=0;function oa(){return aa}function sa(e,n,r){let i=e.type,a=(n?n.appContext:e.appContext)||ia,o={uid:aa++,vnode:e,type:i,parent:n,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Oe(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(a.provides),ids:n?n.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:di(i,a),emitsOptions:qr(i,a),emit:null,emitted:null,propsDefaults:t,inheritAttrs:i.inheritAttrs,ctx:t,data:t,props:t,attrs:t,slots:t,refs:t,setupState:t,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=n?n.root:o,o.emit=Gr.bind(null,o),e.ce&&e.ce(o),o}var Y=null,ca=()=>Y||An,la,ua;{let e=ce(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};la=t(`__VUE_INSTANCE_SETTERS__`,e=>Y=e),ua=t(`__VUE_SSR_SETTERS__`,e=>ma=e)}var da=e=>{let t=Y;return la(e),e.scope.on(),()=>{e.scope.off(),la(t)}},fa=()=>{Y&&Y.scope.off(),la(null)};function pa(e){return e.vnode.shapeFlag&4}var ma=!1;function ha(e,t=!1,n=!1){t&&ua(t);let{props:r,children:i}=e.vnode,a=pa(e);oi(e,r,a,t),yi(e,i,n||t);let o=a?ga(e,t):void 0;return t&&ua(!1),o}function ga(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,wr);let{setup:r}=n;if(r){qe();let n=e.setupContext=r.length>1?Ca(e):null,i=da(e),a=ln(r,e,0,[e.props,n]),o=y(a);if(Je(),i(),(o||e.sp)&&!tr(e)&&Xn(e),o){if(a.then(fa,fa),t)return a.then(n=>{ua(!0);try{_a(e,n,t)}finally{ua(!1)}}).catch(t=>{dn(t,e,0,void 0,!0),e.ssrRender=(e,t)=>t(`<!---->`)});e.asyncDep=a}else _a(e,a,t)}else ba(e,t)}function _a(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=$t(t)),ba(e,n)}var va,ya;function ba(e,t,n){let i=e.type;if(!e.render){if(!t&&va&&!i.render){let t=i.template||jr(e).template;if(t){let{isCustomElement:n,compilerOptions:r}=e.appContext.config,{delimiters:a,compilerOptions:o}=i;i.render=va(t,s(s({isCustomElement:n,delimiters:a},r),o))}}e.render=i.render||r,ya&&ya(e)}{let t=da(e);qe();try{Dr(e)}finally{Je(),t()}}}var xa=Symbol(),Sa={get(e,t){return N(e,`get`,``),t===xa?e:e[t]}};function Ca(e){return{attrs:new Proxy(e.attrs,Sa),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function wa(e){return e.exposed?e.exposeProxy||=new Proxy($t(qt(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Sr)return Sr[n](e)},has(e,t){return t in e||t in Sr}}):e.proxy}function Ta(e){return h(e)&&`__vccOpts`in e}var X=(e,t)=>tn(e,t,ma);function Z(e,t,n){try{Vi(-1);let r=arguments.length;return r===2?v(t)&&!d(t)?Wi(t)?J(e,null,[t]):J(e,t):J(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Wi(n)&&(n=[n]),J(e,t,n))}finally{Vi(1)}}var Ea=`3.5.47`,Da=void 0,Oa=typeof window<`u`&&window.trustedTypes;if(Oa)try{Da=Oa.createPolicy(`vue`,{createHTML:e=>e})}catch{}var ka=Da?e=>Da.createHTML(e):e=>e,Aa=`http://www.w3.org/2000/svg`,ja=`http://www.w3.org/1998/Math/MathML`,Ma=typeof document<`u`?document:null,Na=Ma&&Ma.createElement(`template`),Pa={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?Ma.createElementNS(Aa,e):t===`mathml`?Ma.createElementNS(ja,e):n?Ma.createElement(e,{is:n}):Ma.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>Ma.createTextNode(e),createComment:e=>Ma.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ma.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{Na.innerHTML=ka(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=Na.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Fa=Symbol(`_vtc`);function Ia(e,t,n){let r=e[Fa];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var La=Symbol(`_vod`),Ra=Symbol(`_vsh`),za=Symbol(``),Ba=/(?:^|;)\s*display\s*:/;function Va(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t){if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??Ua(r,t,``)}else for(let e in t)n[e]??Ua(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?Ua(r,i,``):qa(e,i,!g(t)&&t?t[i]:void 0,o)||Ua(r,i,o)}}else if(i){if(t!==n){let e=r[za];e&&(n+=`;`+e),r.cssText=n,a=Ba.test(n)}}else t&&e.removeAttribute(`style`);La in e&&(i&&t===n||(e[La]=a?r.display:``),e[Ra]&&(r.display=`none`))}var Ha=/\s*!important$/;function Ua(e,t,n){if(d(n))n.forEach(n=>Ua(e,t,n));else if(n??=``,t.startsWith(`--`))Ha.test(n)?e.setProperty(t,n.replace(Ha,``),`important`):e.setProperty(t,n);else{let r=Ka(e,t);Ha.test(n)?e.setProperty(O(r),n.replace(Ha,``),`important`):e[r]=n}}var Wa=[`Webkit`,`Moz`,`ms`],Ga={};function Ka(e,t){let n=Ga[t];if(n)return n;let r=D(t);if(r!==`filter`&&r in e)return Ga[t]=r;r=re(r);for(let n=0;n<Wa.length;n++){let i=Wa[n]+r;if(i in e)return Ga[t]=i}return t}function qa(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&g(r)&&n===r}var Ja=`http://www.w3.org/1999/xlink`;function Ya(e,t,n,r,i,a=ge(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(Ja,t.slice(6,t.length)):e.setAttributeNS(Ja,t,n):n==null||a&&!_e(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function Xa(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?ka(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=_e(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function Za(e,t,n,r){e.addEventListener(t,n,r)}function Qa(e,t,n,r){e.removeEventListener(t,n,r)}var $a=Symbol(`_vei`);function eo(e,t,n,r,i=null){let a=e[$a]||(e[$a]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=ro(t);r?Za(e,n,a[t]=so(r,i),s):o&&(Qa(e,n,o,s),a[t]=void 0)}}var to=/(Once|Passive|Capture)$/,no=/^on:?(?:Once|Passive|Capture)$/;function ro(e){let t,n;for(;(n=e.match(to))&&!no.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):O(e.slice(2)),t]}var io=0,ao=Promise.resolve(),oo=()=>io||=(ao.then(()=>io=0),Date.now());function so(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(d(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&un(e,t,5,a)}}else un(r,t,5,[e])};return n.value=e,n.attached=oo(),n}var co=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,lo=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?Ia(e,r,c):t===`style`?Va(e,n,r):a(t)?o(t)||eo(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):uo(e,t,r,c))?(Xa(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||Ya(e,t,r,c,s,t!==`value`)):e._isVueCE&&(fo(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?Xa(e,D(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),Ya(e,t,r,c))};function uo(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&co(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return co(t)&&g(n)?!1:t in e}function fo(e,t){let n=e._def.props;if(!n)return!1;let r=D(t);return Array.isArray(n)?n.some(e=>D(e)===r):Object.keys(n).some(e=>D(e)===r)}var po=[`ctrl`,`shift`,`alt`,`meta`],mo={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>po.some(n=>e[`${n}Key`]&&!t.includes(n))},ho=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=mo[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},go=s({patchProp:lo},Pa),_o;function vo(){return _o||=xi(go)}var yo=((...e)=>{let t=vo().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=xo(e);if(!r)return;let i=t._component;h(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,bo(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function bo(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function xo(e){return g(e)?document.querySelector(e):e}function So(e,t,n,r){return Object.defineProperty(e,t,{get:n,set:r,enumerable:!0}),e}var Co=Symbol(`scopeOwner`);function wo(e,t,n){return Object.defineProperty(e,Co,{value:t}),Object.defineProperties(e,n)}var To=R(!1),Eo,Do=512;function Oo(e){return typeof e==`string`?e.slice(0,Do).toLowerCase():``}var ko=/(?:^|\s)version\/([\w.]+)/,Ao=/(?:^|\s)applewebkit\/[\w.]+/,jo=/(?:^|\s)safari\/[\w.]+/;function Mo(e){let t=ko.exec(e);return t!==null&&Ao.test(e)&&jo.test(e)?{browser:`safari`,version:t[1]}:null}var No=/(edg|edga|edgios)\/([\w.]+)/,Po=/(opr)[\/]([\w.]+)/,Fo=/(vivaldi)[\/]([\w.]+)/,Io=/(chrome|crios)[\/]([\w.]+)/,Lo=/(firefox|fxios)[\/]([\w.]+)/,Ro=/(webkit)[\/]([\w.]+)/;function zo(e,t){let n=No.exec(e)||Po.exec(e)||Fo.exec(e)||Io.exec(e);if(n===null){let r=Mo(e);if(r!==null)return{...r,platform:t[0]||``};n=Lo.exec(e)||Ro.exec(e)||[]}return{browser:n[5]||n[3]||n[1]||``,version:n[4]||n[2]||`0`,platform:t[0]||``}}var Bo=/(ipad)/,Vo=/(ipod)/,Ho=/(iphone)/,Uo=/(android)/,Wo=/(win)/,Go=/(mac)/,Ko=/(linux)/,qo=/(cros)/;function Jo(e){return Bo.exec(e)||Vo.exec(e)||Ho.exec(e)||Uo.exec(e)||Wo.exec(e)||Go.exec(e)||Ko.exec(e)||qo.exec(e)||[]}var Yo=`ontouchstart`in window||window.navigator.maxTouchPoints>0;function Xo(e){let t=window[e];if(t!=null&&!(t instanceof Node)&&!(t instanceof HTMLCollection)&&t.window!==t)return t}function Zo(e){let t=Oo(e),n=zo(t,Jo(t)),r={mobile:!1,desktop:!1,cordova:!1,capacitor:!1,nativeMobile:!1,electron:!1,bex:!1,linux:!1,mac:!1,win:!1,cros:!1,chrome:!1,firefox:!1,opera:!1,safari:!1,vivaldi:!1,edge:!1,webkit:!1,android:!1,ios:!1,ipad:!1,iphone:!1,ipod:!1};n.browser&&(r[n.browser]=!0,r.version=n.version,r.versionNumber=Number.parseInt(n.version,10)),n.platform&&(r[n.platform]=!0);let i=r.android||r.ios||r.ipad||r.iphone||r.ipod;if(i===!0||t.includes(`mobile`)?r.mobile=!0:r.desktop=!0,r.edga||r.edgios||r.edg?(r.edge=!0,n.browser=`edge`):r.crios?(r.chrome=!0,n.browser=`chrome`):r.fxios&&(r.firefox=!0,n.browser=`firefox`),(r.ipod||r.ipad||r.iphone)&&(r.ios=!0),r.vivaldi&&=(n.browser=`vivaldi`,!0),(r.chrome||r.opr||r.safari||r.vivaldi||r.mobile&&!r.ios&&!i)&&(r.webkit=!0),r.opr&&(n.browser=`opera`,r.opera=!0),r.name=n.browser,r.platform=n.platform,t.includes(`electron`))r.electron=!0;else if(document.location.href.includes(`-extension://`))r.bex=!0;else{if(Xo(`Capacitor`)===void 0?(Xo(`_cordovaNative`)!==void 0||Xo(`cordova`)!==void 0)&&(r.cordova=!0,r.nativeMobile=!0,r.nativeMobileWrapper=`cordova`):(r.capacitor=!0,r.nativeMobile=!0,r.nativeMobileWrapper=`capacitor`),To.value&&(Eo={is:{...r}}),Yo&&r.mac&&(r.desktop&&r.safari||r.nativeMobile&&!r.android&&!r.ios&&!r.ipad)){delete r.mac,delete r.desktop;let e=Math.min(window.innerHeight,window.innerWidth)>414?`ipad`:`iphone`;Object.assign(r,{mobile:!0,ios:!0,platform:e,[e]:!0})}!r.mobile&&window.navigator.userAgentData&&window.navigator.userAgentData.mobile&&(delete r.desktop,r.mobile=!0)}return r}var Qo=navigator.userAgent,$o={has:{touch:!1,webStorage:!1},within:{iframe:!1}},es={userAgent:Qo,is:Zo(Qo),has:{touch:Yo},within:{iframe:window.self!==window.top}},ts={install(e){let{$q:t}=e;To.value?(e.onSSRHydrated.push(()=>{Object.assign(t.platform,es),To.value=!1}),t.platform=Bt(this)):t.platform=this}};{let e;So(es.has,`webStorage`,()=>{if(e!==void 0)return e;try{if(window.localStorage)return e=!0,!0}catch{}return e=!1,!1}),Object.assign(ts,es),To.value&&(Object.assign(ts,Eo,$o),Eo=null)}function ns(e){return qt(Yn(e))}var rs=(e,t)=>{let n=Bt(e);for(let r in e)So(t,r,()=>n[r],e=>{n[r]=e});return t},is={hasPassive:!0,passive:{passive:!0},notPassive:{passive:!1},passiveCapture:{passive:!0,capture:!0},notPassiveCapture:{passive:!1,capture:!0}};function as(){}function os(e){e.stopPropagation()}function ss(e){e.cancelable!==!1&&e.preventDefault()}function cs(e){e.cancelable!==!1&&e.preventDefault(),e.stopPropagation()}function ls(e){if(Object(e)===e){let t=e.trailing??!0;return{leading:e.leading,trailing:t,maxWait:t&&typeof e.maxWait==`number`?e.maxWait:void 0}}return e?{leading:!0,trailing:!1}:{leading:!1,trailing:!0}}function us(e,t=250,n){let{leading:r,trailing:i,maxWait:a}=ls(n),o=null,s=null,c,l=null;function u(){let t=c,n=l;c=void 0,l=null,h.isPending=!1,e.apply(t,n)}function d(){o!==null&&(clearTimeout(o),o=null)}function f(){s!==null&&(clearTimeout(s),s=null)}function p(){o=null,f(),l!==null&&u()}function m(){s=null,d(),l!==null&&u()}function h(...n){let u=o===null;d(),o=setTimeout(p,t),u&&(a!==void 0&&(s=setTimeout(m,a)),r)?e.apply(this,n):i&&(c=this,l=n,h.isPending=!0)}return h.isPending=!1,h.cancel=()=>{d(),f(),c=void 0,l=null,h.isPending=!1},h.flush=()=>{l!==null&&(d(),f(),u())},h}var ds=[`sm`,`md`,`lg`,`xl`],{passive:fs}=is,ps=rs({width:0,height:0,name:`xs`,sizes:{sm:600,md:1024,lg:1440,xl:1920},lt:{sm:!0,md:!0,lg:!0,xl:!0},gt:{xs:!1,sm:!1,md:!1,lg:!1},xs:!0,sm:!1,md:!1,lg:!1,xl:!1,orientation:{type:`portrait-primary`,angle:0,portrait:!0,landscape:!1}},{setSizes:as,setDebounce:as,install({$q:e,onSSRHydrated:t}){if(e.screen=this,this.__installed){e.config.screen!==void 0&&(e.config.screen.bodyClasses?this.__update(!0):document.body.classList.remove(`screen--${this.name}`));return}let{visualViewport:n}=window,r=n||window,i=document.scrollingElement||document.documentElement,a=n===void 0||es.is.mobile?()=>[Math.max(window.innerWidth,i.clientWidth),Math.max(window.innerHeight,i.clientHeight)]:()=>[n.width*n.scale+window.innerWidth-i.clientWidth,n.height*n.scale+window.innerHeight-i.clientHeight],o=e.config.screen?.bodyClasses===!0;this.__update=e=>{let[t,n]=a();if(n!==this.height&&(this.height=n),t!==this.width)this.width=t;else if(e!==!0)return;let r=this.sizes;this.gt.xs=t>=r.sm,this.gt.sm=t>=r.md,this.gt.md=t>=r.lg,this.gt.lg=t>=r.xl,this.lt.sm=t<r.sm,this.lt.md=t<r.md,this.lt.lg=t<r.lg,this.lt.xl=t<r.xl,this.xs=this.lt.sm,this.sm=this.gt.xs&&this.lt.md,this.md=this.gt.sm&&this.lt.lg,this.lg=this.gt.md&&this.lt.xl,this.xl=this.gt.lg,r=this.xs&&`xs`||this.sm&&`sm`||this.md&&`md`||this.lg&&`lg`||`xl`,r!==this.name&&(o&&(document.body.classList.remove(`screen--${this.name}`),document.body.classList.add(`screen--${r}`)),this.name=r)};let s,c={},l=16;this.setSizes=e=>{ds.forEach(t=>{e[t]!==void 0&&(c[t]=e[t])})},this.setDebounce=e=>{l=e};let u=()=>{let e=getComputedStyle(document.body);e.getPropertyValue(`--q-size-sm`)&&ds.forEach(t=>{this.sizes[t]=Number.parseInt(e.getPropertyValue(`--q-size-${t}`),10)}),this.setSizes=e=>{ds.forEach(t=>{e[t]&&(this.sizes[t]=e[t])}),this.__update(!0)},this.setDebounce=e=>{s!==void 0&&(s.flush?.(),r.removeEventListener(`resize`,s,fs)),s=e>0?us(this.__update,e):this.__update,r.addEventListener(`resize`,s,fs)},this.setDebounce(l),Object.keys(c).length===0?this.__update():(this.setSizes(c),c=void 0),o&&this.name===`xs`&&document.body.classList.add(`screen--xs`);let{orientation:t}=window.screen;if(t!==void 0){let e=()=>{let{type:e,angle:n}=t,r=e.startsWith(`portrait`);Object.assign(this.orientation,{type:e,angle:n,portrait:r,landscape:!r})};e(),t.addEventListener(`change`,e,fs)}};To.value?t.push(u):u()}}),ms=`data-dark-auto`,Q=rs({isActive:!1,mode:!1},{__media:void 0,set(e){Q.mode=e,e===`auto`?(Q.__media===void 0&&(Q.__media=window.matchMedia(`(prefers-color-scheme: dark)`),Q.__updateMedia=()=>{Q.set(`auto`)},Q.__media.addListener(Q.__updateMedia)),e=Q.__media.matches):Q.__media!==void 0&&(Q.__media.removeListener(Q.__updateMedia),Q.__media=void 0),Q.isActive=e===!0,document.body.classList.remove(`body--${e===!0?`light`:`dark`}`),document.body.classList.add(`body--${e===!0?`dark`:`light`}`)},toggle(){Q.set(!Q.isActive)},install({$q:e,ssrContext:t,onSSRHydrated:n}){if(e.dark=this,!this.__installed){if(To.value){if(document.body.hasAttribute(ms)){this.mode=`auto`,n.push(()=>{document.body.removeAttribute(ms),this.mode===`auto`&&this.set(`auto`)});return}this.set(document.body.classList.contains(`body--dark`))}else this.set(e.config.dark??!1)}}});function hs(e,t,n=document.body){if(typeof e!=`string`)throw TypeError(`Expected a string as propName`);if(typeof t!=`string`)throw TypeError(`Expected a string as value`);if(!(n instanceof Element))throw TypeError(`Expected a DOM element`);n.style.setProperty(`--q-${e}`,t)}var gs=!1;function _s(e){gs=e.isComposing===!0}function vs(e){return gs||e!==Object(e)||e.isComposing||e.qKeyEvent}function ys(e){if(e.ios)return`ios`;if(e.android)return`android`}function bs({is:e,has:t,within:n},r){let i=[e.desktop?`desktop`:`mobile`,`${t.touch?``:`no-`}touch`];if(e.mobile){let t=ys(e);t!==void 0&&i.push(`platform-`+t)}if(e.nativeMobile){let t=e.nativeMobileWrapper,n=r[t];i.push(t,`native-mobile`),e.ios&&(n===void 0||n.iosStatusBarPadding)?i.push(`q-ios-padding`):e.android&&(n===void 0||n.androidStatusBarPadding!==!1)&&i.push(`q-safe-area-padding`)}else e.electron?i.push(`electron`):e.bex&&i.push(`bex`);return n.iframe&&i.push(`within-iframe`),i}function xs(){let{is:e}=es,t=document.body.className,n=new Set(t.replaceAll(/ {2}/g,` `).split(` `));if(!e.nativeMobile&&!e.electron&&!e.bex){if(e.desktop)n.delete(`mobile`),n.delete(`platform-ios`),n.delete(`platform-android`),n.add(`desktop`);else if(e.mobile){n.delete(`desktop`),n.add(`mobile`),n.delete(`platform-ios`),n.delete(`platform-android`);let t=ys(e);t!==void 0&&n.add(`platform-${t}`)}}es.has.touch&&(n.delete(`no-touch`),n.add(`touch`)),es.within.iframe&&n.add(`within-iframe`);let r=[...n].join(` `);t!==r&&(document.body.className=r)}function Ss(e){for(let t in e)hs(t,e[t])}var Cs={install(e){if(!this.__installed){if(To.value)xs();else{let{$q:t}=e;t.config.brand!==void 0&&Ss(t.config.brand),document.body.classList.add(...bs(es,t.config))}es.is.ios&&document.body.addEventListener(`touchstart`,as),window.addEventListener(`keydown`,_s,!0)}}},ws=()=>!0;function Ts(e){return typeof e==`string`&&e!==``&&e!==`/`&&e!==`#/`}function Es(e){return e.startsWith(`#`)&&(e=e.slice(1)),e.startsWith(`/`)||(e=`/`+e),e.endsWith(`/`)&&(e=e.slice(0,-1)),`#`+e}function Ds(e){if(e.backButtonExit===!1)return()=>!1;if(e.backButtonExit===`*`)return ws;let t=[`#/`];return Array.isArray(e.backButtonExit)&&t.push(...e.backButtonExit.filter(Ts).map(Es)),()=>t.includes(window.location.hash)}var Os={__history:[],add:as,remove:as,install({$q:e}){if(this.__installed)return;let{cordova:t,capacitor:n}=es.is;if(!t&&!n)return;let r=e.config[t?`cordova`:`capacitor`];if(r?.backButton===!1||n&&typeof Xo(`Capacitor`)?.Plugins?.App?.addListener!=`function`)return;this.add=e=>{e.condition===void 0&&(e.condition=ws),this.__history.push(e)},this.remove=e=>{let t=this.__history.indexOf(e);t!==-1&&this.__history.splice(t,1)};let i=Ds({backButtonExit:!0,...r}),a=()=>{if(this.__history.length!==0){let e=this.__history.at(-1);e.condition()&&(this.__history.pop(),e.handler())}else i()?navigator.app.exitApp():window.history.back()};t?document.addEventListener(`deviceready`,()=>{document.addEventListener(`backbutton`,a,!1)}):window.Capacitor.Plugins.App.addListener(`backButton`,a)}},ks={isoName:`en-US`,nativeName:`English (US)`,label:{clear:`Clear`,ok:`OK`,cancel:`Cancel`,close:`Close`,set:`Set`,select:`Select`,reset:`Reset`,remove:`Remove`,update:`Update`,create:`Create`,search:`Search`,filter:`Filter`,refresh:`Refresh`,minimum:`Minimum`,maximum:`Maximum`,range:`Range`,noValue:`No value`,resize:`Resize`,expand:e=>e?`Expand "${e}"`:`Expand`,collapse:e=>e?`Collapse "${e}"`:`Collapse`},date:{days:`Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday`.split(`_`),daysShort:`Sun_Mon_Tue_Wed_Thu_Fri_Sat`.split(`_`),months:`January_February_March_April_May_June_July_August_September_October_November_December`.split(`_`),monthsShort:`Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec`.split(`_`),firstDayOfWeek:0,format24h:!1,pluralDay:`days`,prevMonth:`Previous month`,nextMonth:`Next month`,prevYear:`Previous year`,nextYear:`Next year`,today:`Today`,prevRangeYears:e=>`Previous ${e} years`,nextRangeYears:e=>`Next ${e} years`,hour:`Hour`,minute:`Minute`,second:`Second`,now:`Current time`},table:{noData:`No data available`,noResults:`No matching records found`,loading:`Loading...`,selectedRecords:e=>e===1?`1 record selected.`:(e===0?`No`:e)+` records selected.`,recordsPerPage:`Records per page:`,allRows:`All`,pagination:(e,t,n)=>e+`–`+t+` of `+n,columns:`Columns`,selectAllRows:`Select all rows`,selectRow:`Select row`},pagination:{label:`Pagination`,first:`First page`,prev:`Previous page`,next:`Next page`,last:`Last page`},carousel:{prevSlide:`Previous slide`,nextSlide:`Next slide`},colorPicker:{spectrum:`Spectrum`,tune:`Tune`,palette:`Palette`,value:`Color value`,hue:`Hue`,alpha:`Opacity`,saturation:`Saturation`,brightness:`Brightness`},uploader:{addFiles:`Pick files`,upload:`Upload files`,abort:`Abort upload`,removeQueued:`Remove queued files`,removeUploaded:`Remove uploaded files`,removeFile:`Remove file`},editor:{toolbar:`Editor toolbar`,url:`URL`,bold:`Bold`,italic:`Italic`,strikethrough:`Strikethrough`,underline:`Underline`,unorderedList:`Unordered List`,orderedList:`Ordered List`,subscript:`Subscript`,superscript:`Superscript`,hyperlink:`Hyperlink`,toggleFullscreen:`Toggle Fullscreen`,quote:`Quote`,left:`Left align`,center:`Center align`,right:`Right align`,justify:`Justify align`,print:`Print`,outdent:`Decrease indentation`,indent:`Increase indentation`,removeFormat:`Remove formatting`,formatting:`Formatting`,fontSize:`Font Size`,align:`Align`,hr:`Insert Horizontal Rule`,undo:`Undo`,redo:`Redo`,heading1:`Heading 1`,heading2:`Heading 2`,heading3:`Heading 3`,heading4:`Heading 4`,heading5:`Heading 5`,heading6:`Heading 6`,paragraph:`Paragraph`,code:`Code`,size1:`Very small`,size2:`A bit small`,size3:`Normal`,size4:`Medium-large`,size5:`Big`,size6:`Very big`,size7:`Maximum`,defaultFont:`Default Font`,viewSource:`View Source`},tree:{noNodes:`No nodes available`,noResults:`No matching nodes found`}};function As(e){return e.split(/[-_]/).map((e,t)=>t===0?e.toLowerCase():t>1||e.length<4?e.toUpperCase():e[0].toUpperCase()+e.slice(1).toLowerCase())}var js=/^[a-z\d]{1,8}(?:-[a-z\d]{1,8})*$/i;function Ms(e){return typeof e==`string`&&js.test(e)}function Ns(){let e=Array.isArray(navigator.languages)&&navigator.languages.length!==0?navigator.languages[0]:navigator.language;if(typeof e==`string`)return As(e).join(`-`)}function Ps(e){try{let{language:t,script:n,region:r}=new Intl.Locale(e).maximize();return{language:t,script:n,region:r}}catch{}}function Fs(e,t){if(typeof e!=`string`||!Array.isArray(t))return;let n=new Map;for(let e of t){if(typeof e!=`string`)continue;let t=e.toLowerCase().replaceAll(`_`,`-`);n.has(t)||n.set(t,e)}if(n.size===0)return;let r=As(e),i=[];for(let e=r.length;e>1;e--)i.push(r.slice(0,e).join(`-`));if(r.length>2&&r[1].length===4){let e=[r[0],...r.slice(2)];for(let t=e.length;t>1;t--)i.push(e.slice(0,t).join(`-`))}i.push(r[0]);for(let e of i){let t=n.get(e.toLowerCase());if(t!==void 0)return t}let a=Ps(r.join(`-`));if(a===void 0)return;let o=Ps(a.language).region,s;for(let[e,t]of n){let n=Ps(e);if(n===void 0||n.language!==a.language)continue;let r=(n.script===a.script?4:0)+(n.region===a.region?2:0)+ +(n.region===o),i=e.split(`-`).length;(s===void 0||r>s.score||r===s.score&&i<s.depth)&&(s={tag:t,score:r,depth:i})}return s?.tag}var Is=rs({__qLang:{}},{getLocale:Ns,getClosestIsoName:Fs,set(e=ks,t){let n={...e,rtl:e.rtl===!0,getLocale:Ns,getClosestIsoName:Fs};if(n.set=Is.set,Is.__langConfig===void 0||!Is.__langConfig.noHtmlAttrs){let e=document.documentElement;e.setAttribute(`dir`,n.rtl?`rtl`:`ltr`),Ms(n.isoName)?e.setAttribute(`lang`,n.isoName):e.removeAttribute(`lang`)}for(let e of Object.keys(Is.__qLang))e in n||delete Is.__qLang[e];Object.assign(Is.__qLang,n)},install({$q:e,lang:t,ssrContext:n}){e.lang=Is.__qLang,Is.__langConfig=e.config.lang,this.__installed?t!==void 0&&this.set(t):(this.props=new Proxy(this.__qLang,{get:Reflect.get,ownKeys(e){return Reflect.ownKeys(e).filter(e=>e!==`set`&&e!==`getLocale`&&e!==`getClosestIsoName`)}}),this.set(t||ks))}}),Ls={name:`material-icons`,type:{positive:`check_circle`,negative:`warning`,info:`info`,warning:`priority_high`},arrow:{up:`arrow_upward`,right:`arrow_forward`,down:`arrow_downward`,left:`arrow_back`,dropdown:`arrow_drop_down`},chevron:{left:`chevron_left`,right:`chevron_right`},colorPicker:{spectrum:`gradient`,tune:`tune`,palette:`style`},pullToRefresh:{icon:`refresh`},carousel:{left:`chevron_left`,right:`chevron_right`,up:`keyboard_arrow_up`,down:`keyboard_arrow_down`,navigationIcon:`lens`},chip:{remove:`cancel`,selected:`check`},datetime:{arrowLeft:`chevron_left`,arrowRight:`chevron_right`,now:`access_time`,today:`today`},editor:{bold:`format_bold`,italic:`format_italic`,strikethrough:`strikethrough_s`,underline:`format_underlined`,unorderedList:`format_list_bulleted`,orderedList:`format_list_numbered`,subscript:`vertical_align_bottom`,superscript:`vertical_align_top`,hyperlink:`link`,toggleFullscreen:`fullscreen`,quote:`format_quote`,left:`format_align_left`,center:`format_align_center`,right:`format_align_right`,justify:`format_align_justify`,print:`print`,outdent:`format_indent_decrease`,indent:`format_indent_increase`,removeFormat:`format_clear`,formatting:`text_format`,fontSize:`format_size`,align:`format_align_left`,hr:`remove`,undo:`undo`,redo:`redo`,heading:`format_size`,code:`code`,size:`format_size`,font:`font_download`,viewSource:`code`},expansionItem:{icon:`keyboard_arrow_down`,denseIcon:`arrow_drop_down`},fab:{icon:`add`,activeIcon:`close`},field:{clear:`cancel`,error:`error`},pagination:{first:`first_page`,prev:`keyboard_arrow_left`,next:`keyboard_arrow_right`,last:`last_page`},rating:{icon:`grade`},stepper:{done:`check`,active:`edit`,error:`warning`},tabs:{left:`chevron_left`,right:`chevron_right`,up:`keyboard_arrow_up`,down:`keyboard_arrow_down`},table:{arrowUp:`arrow_upward`,warning:`warning`,firstPage:`first_page`,prevPage:`chevron_left`,nextPage:`chevron_right`,lastPage:`last_page`},tree:{icon:`play_arrow`},uploader:{done:`done`,clear:`clear`,add:`add_box`,upload:`cloud_upload`,removeQueue:`clear_all`,removeUploaded:`done_all`}},Rs=rs({iconMapFn:null,__qIconSet:{}},{set(e,t){let n={...e};n.set=Rs.set,Object.assign(Rs.__qIconSet,n)},install({$q:e,iconSet:t,ssrContext:n}){e.config.iconMapFn!==void 0&&(this.iconMapFn=e.config.iconMapFn),e.iconSet=this.__qIconSet,So(e,`iconMapFn`,()=>this.iconMapFn,e=>{this.iconMapFn=e}),this.__installed?t!==void 0&&this.set(t):(this.props=new Proxy(this.__qIconSet,{get:Reflect.get,ownKeys(e){return Reflect.ownKeys(e).filter(e=>e!==`set`)}}),this.set(t||Ls))}}),zs=`_q_fo_`;function Bs(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var Vs={},Hs=!1;function Us(){Hs=!0}var Ws=[ts,Cs,Q,ps,Os,Is,Rs];function Gs(e,t){t.forEach(t=>{t.install(e),t.__installed=!0})}function Ks(e,t,n){e.config.globalProperties.$q=n.$q,e.provide(`_q_`,n.$q),Gs(n,Ws),t.components!==void 0&&Object.values(t.components).forEach(t=>{Bs(t)&&t.name!==void 0&&e.component(t.name,t)}),t.directives!==void 0&&Object.values(t.directives).forEach(t=>{Bs(t)&&t.name!==void 0&&e.directive(t.name,t)}),t.plugins!==void 0&&Gs(n,Object.values(t.plugins).filter(e=>typeof e.install==`function`&&!Ws.includes(e))),To.value&&(n.$q.onSSRHydrated=()=>{n.onSSRHydrated.forEach(e=>{e()}),n.$q.onSSRHydrated=()=>{}})}var qs={name:`Quasar`,version:`2.36.0`,install:function(e,t={}){let n={version:`2.36.0`};Hs?n.config=t.config||{}:(t.config!==void 0&&Object.assign(Vs,t.config),n.config={...Vs},Us()),Ks(e,t,{parentApp:e,$q:n,lang:t.lang,iconSet:t.iconSet,onSSRHydrated:[]})},lang:Is,iconSet:Rs},Js=`M13 14H11V9H13M13 18H11V16H13M1 21H23L12 2L1 21Z`,Ys=`M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z`,Xs=`M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z`,Zs=`M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z`,Qs=`M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z`,$s=`M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z`,ec=`M7,10H12V15H7M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z`,tc=`M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z`,nc=`M0.41,13.41L6,19L7.41,17.58L1.83,12M22.24,5.58L11.66,16.17L7.5,12L6.07,13.41L11.66,19L23.66,7M18,7L16.59,5.58L10.24,11.93L11.66,13.34L18,7Z`,rc=`M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z`,ic=`M18.41,7.41L17,6L11,12L17,18L18.41,16.59L13.83,12L18.41,7.41M12.41,7.41L11,6L5,12L11,18L12.41,16.59L7.83,12L12.41,7.41Z`,ac=`M5.59,7.41L7,6L13,12L7,18L5.59,16.59L10.17,12L5.59,7.41M11.59,7.41L13,6L19,12L13,18L11.59,16.59L16.17,12L11.59,7.41Z`,oc=`M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z`,sc=`M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z`,cc=`M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z`,lc=`M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z`,uc=`M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z`,dc=`M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z`,fc=`M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z`,pc=`M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z`,mc=`M11 20H6.5Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20H13V12.85L14.6 14.4L16 13L12 9L8 13L9.4 14.4L11 12.85Z`,hc=`M14.6,16.6L19.2,12L14.6,7.4L16,6L22,12L16,18L14.6,16.6M9.4,16.6L4.8,12L9.4,7.4L8,6L2,12L8,18L9.4,16.6Z`,gc=`M 11,4L 13,4L 13,15L 11,15L 11,4 Z M 13,18L 13,20L 11,20L 11,18L 13,18 Z`,_c=`M3,3H21V5H3V3M7,7H17V9H7V7M3,11H21V13H3V11M7,15H17V17H7V15M3,19H21V21H3V19Z`,vc=`M3,3H21V5H3V3M3,7H21V9H3V7M3,11H21V13H3V11M3,15H21V17H3V15M3,19H21V21H3V19Z`,yc=`M3,3H21V5H3V3M3,7H15V9H3V7M3,11H21V13H3V11M3,15H15V17H3V15M3,19H21V21H3V19Z`,bc=`M3,3H21V5H3V3M9,7H21V9H9V7M3,11H21V13H3V11M9,15H21V17H9V15M3,19H21V21H3V19Z`,xc=`M13.5,15.5H10V12.5H13.5A1.5,1.5 0 0,1 15,14A1.5,1.5 0 0,1 13.5,15.5M10,6.5H13A1.5,1.5 0 0,1 14.5,8A1.5,1.5 0 0,1 13,9.5H10M15.6,10.79C16.57,10.11 17.25,9 17.25,8C17.25,5.74 15.5,4 13.25,4H7V18H14.04C16.14,18 17.75,16.3 17.75,14.21C17.75,12.69 16.89,11.39 15.6,10.79Z`,Sc=`M6,5V5.18L8.82,8H11.22L10.5,9.68L12.6,11.78L14.21,8H20V5H6M3.27,5L2,6.27L8.97,13.24L6.5,19H9.5L11.07,15.34L16.73,21L18,19.73L3.55,5.27L3.27,5Z`,Cc=`M9.62,12L12,5.67L14.37,12M11,3L5.5,17H7.75L8.87,14H15.12L16.25,17H18.5L13,3H11Z`,wc=`M17,8H20V20H21V21H17V20H18V17H14L12.5,20H14V21H10V20H11L17,8M18,9L14.5,16H18V9M5,3H10C11.11,3 12,3.89 12,5V16H9V11H6V16H3V5C3,3.89 3.89,3 5,3M6,5V9H9V5H6Z`,Tc=`M3,4H5V10H9V4H11V18H9V12H5V18H3V4M14,18V16H16V6.31L13.5,7.75V5.44L16,4H18V16H20V18H14Z`,Ec=`M3,4H5V10H9V4H11V18H9V12H5V18H3V4M21,18H15A2,2 0 0,1 13,16C13,15.47 13.2,15 13.54,14.64L18.41,9.41C18.78,9.05 19,8.55 19,8A2,2 0 0,0 17,6A2,2 0 0,0 15,8H13A4,4 0 0,1 17,4A4,4 0 0,1 21,8C21,9.1 20.55,10.1 19.83,10.83L15,16H21V18Z`,Dc=`M3,4H5V10H9V4H11V18H9V12H5V18H3V4M15,4H19A2,2 0 0,1 21,6V16A2,2 0 0,1 19,18H15A2,2 0 0,1 13,16V15H15V16H19V12H15V10H19V6H15V7H13V6A2,2 0 0,1 15,4Z`,Oc=`M3,4H5V10H9V4H11V18H9V12H5V18H3V4M18,18V13H13V11L18,4H20V11H21V13H20V18H18M18,11V7.42L15.45,11H18Z`,kc=`M3,4H5V10H9V4H11V18H9V12H5V18H3V4M15,4H20V6H15V10H17A4,4 0 0,1 21,14A4,4 0 0,1 17,18H15A2,2 0 0,1 13,16V15H15V16H17A2,2 0 0,0 19,14A2,2 0 0,0 17,12H15A2,2 0 0,1 13,10V6A2,2 0 0,1 15,4Z`,Ac=`M3,4H5V10H9V4H11V18H9V12H5V18H3V4M15,4H19A2,2 0 0,1 21,6V7H19V6H15V10H19A2,2 0 0,1 21,12V16A2,2 0 0,1 19,18H15A2,2 0 0,1 13,16V6A2,2 0 0,1 15,4M15,12V16H19V12H15Z`,jc=`M11,13H21V11H11M11,9H21V7H11M3,3V5H21V3M3,21H21V19H3M3,12L7,16V8M11,17H21V15H11V17Z`,Mc=`M11,13H21V11H11M11,9H21V7H11M3,3V5H21V3M11,17H21V15H11M3,8V16L7,12M3,21H21V19H3V21Z`,Nc=`M10,4V7H12.21L8.79,15H6V18H14V15H11.79L15.21,7H18V4H10Z`,Pc=`M7,5H21V7H7V5M7,13V11H21V13H7M4,4.5A1.5,1.5 0 0,1 5.5,6A1.5,1.5 0 0,1 4,7.5A1.5,1.5 0 0,1 2.5,6A1.5,1.5 0 0,1 4,4.5M4,10.5A1.5,1.5 0 0,1 5.5,12A1.5,1.5 0 0,1 4,13.5A1.5,1.5 0 0,1 2.5,12A1.5,1.5 0 0,1 4,10.5M7,19V17H21V19H7M4,16.5A1.5,1.5 0 0,1 5.5,18A1.5,1.5 0 0,1 4,19.5A1.5,1.5 0 0,1 2.5,18A1.5,1.5 0 0,1 4,16.5Z`,Fc=`M7,13V11H21V13H7M7,19V17H21V19H7M7,7V5H21V7H7M3,8V5H2V4H4V8H3M2,17V16H5V20H2V19H4V18.5H3V17.5H4V17H2M4.25,10A0.75,0.75 0 0,1 5,10.75C5,10.95 4.92,11.14 4.79,11.27L3.12,13H5V14H2V13.08L4,11H2V10H4.25Z`,Ic=`M14,17H17L19,13V7H13V13H16M6,17H9L11,13V7H5V13H8L6,17Z`,Lc=`M2 4V7H7V19H10V7H15V4H2M21 9H12V12H15V19H18V12H21V9Z`,Rc=`M7.2 9.8C6 7.5 7.7 4.8 10.1 4.3C13.2 3.3 17.7 4.7 17.6 8.5H14.6C14.6 8.2 14.5 7.9 14.5 7.7C14.3 7.1 13.9 6.8 13.3 6.6C12.5 6.3 11.2 6.4 10.5 6.9C9 8.2 10.4 9.5 12 10H7.4C7.3 9.9 7.3 9.8 7.2 9.8M21 13V11H3V13H12.6C12.8 13.1 13 13.1 13.2 13.2C13.8 13.5 14.3 13.7 14.5 14.3C14.6 14.7 14.7 15.2 14.5 15.6C14.3 16.1 13.9 16.3 13.4 16.5C11.6 17 9.4 16.3 9.5 14.1H6.5C6.4 16.7 8.6 18.5 11 18.8C14.8 19.6 19.3 17.2 17.3 12.9L21 13Z`,zc=`M16,7.41L11.41,12L16,16.59L14.59,18L10,13.41L5.41,18L4,16.59L8.59,12L4,7.41L5.41,6L10,10.59L14.59,6L16,7.41M21.85,21.03H16.97V20.03L17.86,19.23C18.62,18.58 19.18,18.04 19.56,17.6C19.93,17.16 20.12,16.75 20.13,16.36C20.14,16.08 20.05,15.85 19.86,15.66C19.68,15.5 19.39,15.38 19,15.38C18.69,15.38 18.42,15.44 18.16,15.56L17.5,15.94L17.05,14.77C17.32,14.56 17.64,14.38 18.03,14.24C18.42,14.1 18.85,14 19.32,14C20.1,14.04 20.7,14.25 21.1,14.66C21.5,15.07 21.72,15.59 21.72,16.23C21.71,16.79 21.53,17.31 21.18,17.78C20.84,18.25 20.42,18.7 19.91,19.14L19.27,19.66V19.68H21.85V21.03Z`,Bc=`M16,7.41L11.41,12L16,16.59L14.59,18L10,13.41L5.41,18L4,16.59L8.59,12L4,7.41L5.41,6L10,10.59L14.59,6L16,7.41M21.85,9H16.97V8L17.86,7.18C18.62,6.54 19.18,6 19.56,5.55C19.93,5.11 20.12,4.7 20.13,4.32C20.14,4.04 20.05,3.8 19.86,3.62C19.68,3.43 19.39,3.34 19,3.33C18.69,3.34 18.42,3.4 18.16,3.5L17.5,3.89L17.05,2.72C17.32,2.5 17.64,2.33 18.03,2.19C18.42,2.05 18.85,2 19.32,2C20.1,2 20.7,2.2 21.1,2.61C21.5,3 21.72,3.54 21.72,4.18C21.71,4.74 21.53,5.26 21.18,5.73C20.84,6.21 20.42,6.66 19.91,7.09L19.27,7.61V7.63H21.85V9Z`,Vc=`M5,21H19V19H5V21M12,17A6,6 0 0,0 18,11V3H15.5V11A3.5,3.5 0 0,1 12,14.5A3.5,3.5 0 0,1 8.5,11V3H6V11A6,6 0 0,0 12,17Z`,Hc=`M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z`,Uc=`M11,9H13V11H11V9M9,11H11V13H9V11M13,11H15V13H13V11M15,9H17V11H15V9M7,9H9V11H7V9M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M9,18H7V16H9V18M13,18H11V16H13V18M17,18H15V16H17V18M19,11H17V13H19V15H17V13H15V15H13V13H11V15H9V13H7V15H5V13H7V11H5V5H19V11Z`,Wc=`M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z`,Gc=`M3.9,12C3.9,10.29 5.29,8.9 7,8.9H11V7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H11V15.1H7C5.29,15.1 3.9,13.71 3.9,12M8,13H16V11H8V13M17,7H13V8.9H17C18.71,8.9 20.1,10.29 20.1,12C20.1,13.71 18.71,15.1 17,15.1H13V17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7Z`,Kc=`M7,10L12,15L17,10H7Z`,qc={name:`svg-mdi-v7`,type:{positive:rc,negative:Js,info:Wc,warning:gc},arrow:{up:$s,right:Qs,down:Xs,left:Zs,dropdown:Kc},chevron:{left:sc,right:cc},colorPicker:{spectrum:Uc,tune:`M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z`,palette:`M2.53,19.65L3.87,20.21V11.18L1.44,17.04C1.03,18.06 1.5,19.23 2.53,19.65M22.03,15.95L17.07,4C16.76,3.23 16.03,2.77 15.26,2.75C15,2.75 14.73,2.79 14.47,2.9L7.1,5.95C6.35,6.26 5.89,7 5.87,7.75C5.86,8 5.91,8.29 6,8.55L11,20.5C11.29,21.28 12.03,21.74 12.81,21.75C13.07,21.75 13.33,21.7 13.58,21.6L20.94,18.55C21.96,18.13 22.45,16.96 22.03,15.95M7.88,8.75A1,1 0 0,1 6.88,7.75A1,1 0 0,1 7.88,6.75C8.43,6.75 8.88,7.2 8.88,7.75C8.88,8.3 8.43,8.75 7.88,8.75M5.88,19.75A2,2 0 0,0 7.88,21.75H9.33L5.88,13.41V19.75Z`},pullToRefresh:{icon:`M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z`},carousel:{left:sc,right:cc,up:lc,down:oc,navigationIcon:uc},chip:{remove:pc,selected:tc},datetime:{arrowLeft:sc,arrowRight:cc,now:dc,today:ec},editor:{bold:xc,italic:Nc,strikethrough:Rc,underline:Vc,unorderedList:Pc,orderedList:Fc,subscript:zc,superscript:Bc,hyperlink:Gc,toggleFullscreen:Hc,quote:Ic,left:yc,center:_c,right:bc,justify:vc,print:`M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z`,outdent:jc,indent:Mc,removeFormat:Sc,formatting:Cc,fontSize:Lc,align:yc,hr:`M19,13H5V11H19V13Z`,undo:`M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z`,redo:`M18.4,10.6C16.55,9 14.15,8 11.5,8C6.85,8 2.92,11.03 1.54,15.22L3.9,16C4.95,12.81 7.95,10.5 11.5,10.5C13.45,10.5 15.23,11.22 16.62,12.38L13,16H22V7L18.4,10.6Z`,heading:Lc,heading1:Tc,heading2:Ec,heading3:Dc,heading4:Oc,heading5:kc,heading6:Ac,code:hc,size:Lc,size1:`M14,17H12V9H10V7H14M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z`,size2:`M15,11C15,12.11 14.1,13 13,13H11V15H15V17H9V13C9,11.89 9.9,11 11,11H13V9H9V7H13A2,2 0 0,1 15,9M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z`,size3:`M15,10.5A1.5,1.5 0 0,1 13.5,12C14.34,12 15,12.67 15,13.5V15C15,16.11 14.11,17 13,17H9V15H13V13H11V11H13V9H9V7H13C14.11,7 15,7.89 15,9M19,3H5C3.91,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19C20.11,21 21,20.1 21,19V5A2,2 0 0,0 19,3Z`,size4:`M15,17H13V13H9V7H11V11H13V7H15M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z`,size5:`M15,9H11V11H13A2,2 0 0,1 15,13V15C15,16.11 14.1,17 13,17H9V15H13V13H9V7H15M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z`,size6:`M15,9H11V11H13A2,2 0 0,1 15,13V15C15,16.11 14.1,17 13,17H11A2,2 0 0,1 9,15V9C9,7.89 9.9,7 11,7H15M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M11,15H13V13H11V15Z`,size7:`M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H19M11,17L15,9V7H9V9H13L9,17H11Z`,font:wc,viewSource:hc},expansionItem:{icon:oc,denseIcon:Kc},fab:{icon:`M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z`,activeIcon:fc},field:{clear:pc,error:Ys},pagination:{first:ic,prev:sc,next:cc,last:ac},rating:{icon:`M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z`},stepper:{done:tc,active:`M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z`,error:Js},tabs:{left:sc,right:cc,up:lc,down:oc},table:{arrowUp:$s,warning:Js,firstPage:ic,prevPage:sc,nextPage:cc,lastPage:ac},tree:{icon:`M8,5.14V19.14L19,12.14L8,5.14Z`},uploader:{done:tc,clear:fc,add:`M17,13H13V17H11V13H7V11H11V7H13V11H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z`,upload:mc,removeQueue:`M5,13H19V11H5M3,17H17V15H3M7,7V9H21V7`,removeUploaded:nc}};function Jc(){return ca()?.appContext.config.globalProperties.$q??In(`_q_`)}var Yc={xs:18,sm:24,md:32,lg:38,xl:46},Xc={size:String};function Zc(e){let t=new Map;return n=>{if(n===void 0)return null;let r=t.get(n);return r===void 0&&(t.size>500&&t.clear(),r={fontSize:n in e?`${e[n]}px`:n},t.set(n,r)),r}}var Qc=Zc(Yc);function $c(e,t){return e===void 0?t:e()||t}function el(e,t){return e===void 0?t:t.concat(e())}var tl=`0 0 24 24`,nl={"mdi-":`mdi `,"icon-":``,"fa-":``,"bt-":`bt `,"eva-":`eva `,"iconfont ":``,"ti-":`themify-icon `,"bi-":`bootstrap-icons `,"i-":``},rl=Object.keys(nl),il={o_:`-outlined`,r_:`-round`,s_:`-sharp`},al={sym_o_:`-outlined`,sym_r_:`-rounded`,sym_s_:`-sharp`};function ol(e){let t=e.codePointAt(0);if(t!==102&&t!==108||e.codePointAt(1)!==97)return!1;let n=e.codePointAt(2);return n===32||e.codePointAt(3)===32&&(n===115||n===114||n===108||n===98||n===100||n===107)}function sl(e){return e===32||e>=9&&e<=13||e===160||e===5760||e>=8192&&e<=8202||e===8232||e===8233||e===8239||e===8287||e===12288||e===65279}function cl(e){let t=e.codePointAt(0);if(t!==77&&t!==109)return!1;let n=1,r=e.codePointAt(n);return sl(r)&&(r=e.codePointAt(++n)),(r===43||r===45)&&(r=e.codePointAt(++n)),r===46&&(r=e.codePointAt(++n)),r>=48&&r<=57}var ll={cls:``},ul={"aria-hidden":`true`};function dl(e,t){if(e.startsWith(`img:`))return{cls:``,img:!0,src:e.slice(4)};if(e.startsWith(`svguse:`)){let[t,n]=e.split(`|`);return{cls:``,svguse:!0,src:t.slice(7),viewBox:n||tl}}if(e.startsWith(`ion-`))return{cls:` ionicons `+(e.startsWith(`ion-md`)||e.startsWith(`ion-ios`)||e.startsWith(`ion-logo`)?e:`ion-${t?`ios`:`md`}${e.slice(3)}`)};if(e.startsWith(`sym_`)){let t=al[e.slice(0,6)];if(t!==void 0)return{cls:` notranslate material-symbols`+t,content:e.slice(6),ligature:!0}}for(let t of rl)if(e.startsWith(t))return{cls:` ${nl[t]}${e}`};if(ol(e))return{cls:` `+e};if(cl(e)){let[t,n]=e.split(`|`);return{cls:``,svg:!0,viewBox:n||tl,nodes:t.split(`&&`).map(e=>{let[t,n,r]=e.split(`@@`);return{d:t,style:n,transform:r}})}}let n=` notranslate material-icons`,r=il[e.slice(0,2)];return r===void 0?{cls:n,content:e,ligature:!0}:{cls:n+r,content:e.slice(2),ligature:!0}}var fl=new Map,pl=new Map;function ml(e,t){let n=t?pl:fl,r=n.get(e);return r===void 0&&(n.size>1e3&&n.clear(),r=dl(e,t),n.set(e,r)),r}var hl=new WeakMap;function gl(e,t,n){let r=hl.get(e);r===void 0&&(r=new Map,hl.set(e,r));let i=(n===!0?`ios;`:`md;`)+t,a=r.get(i);if(a===void 0){r.size>1e3&&r.clear();let o=e(t);if(o===void 0)a=ml(t,n);else if(o.icon!==void 0)a=o.icon===`none`||!o.icon?ll:ml(o.icon,n);else{let{cls:e,content:t}=o;a={cls:e===void 0?``:` `+e,content:t,ligature:t!==void 0&&t.trim().length!==0}}r.set(i,a)}return a}var _l=ns({name:`QIcon`,props:{...Xc,tag:{type:String,default:`i`},name:String,color:String,left:Boolean,right:Boolean},setup(e,{slots:t}){let n=Jc(),r=n.platform.is.ios,i=null,a=ll,o=null;return()=>{let s=e.name;(s!==i||n.iconMapFn!==o)&&(i=s,o=n.iconMapFn,a=s===`none`||!s?ll:o===null?ml(s,r):gl(o,s,r));let c=a,l={"aria-hidden":`true`,class:`q-icon`+(e.left?` on-left`:``)+(e.right?` on-right`:``)+(e.color===void 0?``:` text-${e.color}`)+c.cls};return e.size!==void 0&&(l.style=Qc(e.size)),c.content===void 0?c.img?Z(e.tag,l,el(t.default,[Z(`img`,{src:c.src})])):c.svg?Z(e.tag,l,el(t.default,[Z(`svg`,{viewBox:c.viewBox},c.nodes.map(e=>Z(`path`,e)))])):c.svguse?Z(e.tag,l,el(t.default,[Z(`svg`,{viewBox:c.viewBox},[Z(`use`,{"xlink:href":c.src})])])):Z(e.tag,l,$c(t.default)):Z(e.tag,l,el(t.default,[c.ligature?Z(`span`,ul,c.content):c.content]))}}}),vl={size:{type:[String,Number],default:`1em`},color:String};function yl(e){return e in Yc?`${Yc[e]}px`:e}function bl(e,t){return`q-spinner`+(t?` q-spinner-${t}`:``)+(e?` text-${e}`:``)}var xl=ns({name:`QSpinner`,props:{...vl,thickness:{type:Number,default:5}},setup(e){return()=>{let t=yl(e.size);return Z(`svg`,{class:bl(e.color,`mat`),width:t,height:t,viewBox:`0 0 50 50`},[Z(`circle`,{class:`path`,cx:`25`,cy:`25`,r:`20`,fill:`none`,stroke:`currentColor`,"stroke-width":e.thickness,"stroke-miterlimit":`10`})])}}});function Sl(){if(typeof crypto>`u`)return()=>{throw Error(`[Quasar uid()] Secure RNG not available. Cannot generate collision-resistant UUID.`)};if(crypto.randomUUID)return()=>crypto.randomUUID();let e=Array.from({length:256},(e,t)=>(t+256).toString(16).slice(1)),t,n;return()=>{(t===void 0||n+16>4096)&&(n=0,t=new Uint8Array(4096),crypto.getRandomValues(t));let r=n;return n+=16,t[r+6]=t[r+6]&15|64,t[r+8]=t[r+8]&63|128,e[t[r]]+e[t[r+1]]+e[t[r+2]]+e[t[r+3]]+`-`+e[t[r+4]]+e[t[r+5]]+`-`+e[t[r+6]]+e[t[r+7]]+`-`+e[t[r+8]]+e[t[r+9]]+`-`+e[t[r+10]]+e[t[r+11]]+e[t[r+12]]+e[t[r+13]]+e[t[r+14]]+e[t[r+15]]}}var Cl=Sl();function wl(e){return e??null}function Tl(e,t){return e??(t?`f_${Cl()}`:null)}function El({getValue:e,required:t=!0}={}){if(To.value){let n=R(e===void 0?null:wl(e()));return t&&n.value===null&&ur(()=>{n.value=`f_${Cl()}`}),e!==void 0&&V(e,e=>{n.value=Tl(e,t)}),n}return e===void 0?R(`f_${Cl()}`):X(()=>Tl(e(),t))}function Dl(e){if(e.codePointAt(0)!==111||e.codePointAt(1)!==110)return!1;let t=e.codePointAt(2);return t>=65&&t<=90}function Ol(e,t){let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!0;for(let r of n)if(e[r]!==t[r]||!(r in t))return!0;return!1}function kl(){let e=ca(),{attrs:t}=e,n={listeners:R({}),attributes:R({})};function r(){let r={},i={};for(let e in t)e!==`class`&&e!==`style`&&!Dl(e)&&(r[e]=t[e]);for(let t in e.vnode.props)Dl(t)&&(i[t]=e.vnode.props[t]);Ol(r,n.attributes.value)&&(n.attributes.value=r),Ol(i,n.listeners.value)&&(n.listeners.value=i)}return dr(r),r(),n}var Al={dark:{type:Boolean,default:null}};function jl(e,t){return()=>e.dark===null?t.dark.isActive:e.dark}function Ml({validate:e,resetValidation:t,requiresQForm:n}){let r=In(zs,!1);if(r!==!1){let{props:n,proxy:i}=ca();Object.assign(i,{validate:e,resetValidation:t}),V(()=>n.disable,e=>{e?(typeof t==`function`&&t(),r.unbindComponent(i)):r.bindComponent(i)}),ur(()=>{n.disable||r.bindComponent(i)}),pr(()=>{n.disable||r.unbindComponent(i)})}else n&&console.error(`Parent QForm not found on useFormChild()!`)}var Nl=/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/,Pl=/^#[0-9a-fA-F]{4}([0-9a-fA-F]{4})?$/,Fl=/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/,Il=/^rgb\(((0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5]),){2}(0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5])\)$/,Ll=/^rgba\(((0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5]),){2}(0|[1-9][\d]?|1[\d]{0,2}|2[\d]?|2[0-4][\d]|25[0-5]),(0(\.[\d]+)?|1(\.0+)?)\)$/,Rl=/^-?[\d]+\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])$/,zl=/^([0-1]?\d|2[0-3]):[0-5]\d$/,Bl=/^([0-1]?\d|2[0-3]):[0-5]\d:[0-5]\d$/,Vl=/^([0-1]?\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/,Hl=/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,Ul={date:e=>Rl.test(e),time:e=>zl.test(e),fulltime:e=>Bl.test(e),timeOrFulltime:e=>Vl.test(e),email:e=>Hl.test(e),hexColor:e=>Nl.test(e),hexaColor:e=>Pl.test(e),hexOrHexaColor:e=>Fl.test(e),rgbColor:e=>Il.test(e),rgbaColor:e=>Ll.test(e),rgbOrRgbaColor:e=>Il.test(e)||Ll.test(e),hexOrRgbColor:e=>Nl.test(e)||Il.test(e),hexaOrRgbaColor:e=>Pl.test(e)||Ll.test(e),anyColor:e=>Fl.test(e)||Il.test(e)||Ll.test(e)},Wl=[!0,!1,`ondemand`],Gl={modelValue:{},error:{type:Boolean,default:null},errorMessage:String,noErrorIcon:Boolean,rules:Array,reactiveRules:Boolean,lazyRules:{type:[Boolean,String],default:!1,validator:e=>Wl.includes(e)}};function Kl(e,t){let{props:n,proxy:r}=ca(),i=R(!1),a=R(null),o=R(!1);Ml({validate:_,resetValidation:g});let s=0,c,l=!1,u=!1,d=X(()=>n.rules!==void 0&&n.rules!==null&&n.rules.length!==0),f=X(()=>!n.disable&&d.value&&!t.value),p=X(()=>n.error===!0||i.value),m=X(()=>typeof n.errorMessage==`string`&&n.errorMessage.length!==0?n.errorMessage:a.value);V(()=>n.modelValue,()=>{o.value=!0,f.value&&(n.lazyRules===!1||n.lazyRules===!0&&i.value)&&v()});function h(){n.lazyRules!==`ondemand`&&f.value&&o.value&&v()}V(()=>n.reactiveRules,e=>{e?c===void 0&&(c=V(()=>n.rules,h,{immediate:!0,deep:!0})):c!==void 0&&(c(),c=void 0)},{immediate:!0}),V(()=>n.lazyRules,h),V(e,e=>{e?o.value=!0:n.lazyRules!==`ondemand`&&(f.value?v():!n.disable&&d.value&&t.value&&(u=!0))});function g(){s++,t.value=!1,o.value=!1,i.value=!1,a.value=null,u=!1,v.cancel()}function _(e=n.modelValue){if(n.disable||!d.value)return!0;let r=++s,c=n.modelValue;u=!1;let p=()=>{let e=u;u=!1,!l&&n.modelValue!==c&&f.value&&n.lazyRules!==`ondemand`&&(n.lazyRules===!1||i.value||e)&&v()},m=t.value?()=>{}:()=>{o.value=!0},h=(e,n)=>{e&&m(),i.value=e,a.value=n||null,t.value=!1},g=[];for(let t=0;t<n.rules.length;t++){let r=n.rules[t],i;if(typeof r==`function`?i=r(e,Ul):typeof r==`string`&&(Ul[r]===void 0?(console.error(`Unknown validation pattern rule: "${r}"`),i=!1):i=Ul[r](e)),i===!1||typeof i==`string`)return h(!0,i),!1;i!==!0&&i!==void 0&&g.push(i)}return g.length===0?(h(!1),!0):(t.value=!0,Promise.all(g).then(e=>{if(e===void 0||!Array.isArray(e)||e.length===0)return r===s&&(h(!1),p()),!0;let t=e.find(e=>e===!1||typeof e==`string`);return r===s&&(h(t!==void 0,t),p()),t===void 0},e=>(r===s&&(console.error(e),h(!0),p()),!1)))}let v=us(_,0);return pr(()=>{l=!0,c?.(),v.cancel()}),Object.assign(r,{resetValidation:g,validate:_}),So(r,`hasError`,()=>p.value),{isDirtyModel:o,hasRules:d,hasError:p,errorMessage:m,validate:_,resetValidation:g}}var ql=[],Jl=[];function Yl(e){Jl.length===0?e():ql.push(e)}function Xl(e){ql=ql.filter(t=>t!==e)}function Zl(e){return e!=null&&String(e).length!==0}var Ql={...Al,...Gl,label:String,stackLabel:Boolean,hint:String,hideHint:Boolean,prefix:String,suffix:String,labelColor:String,color:String,bgColor:String,filled:Boolean,outlined:Boolean,borderless:Boolean,standout:[Boolean,String],square:Boolean,loading:Boolean,labelSlot:Boolean,bottomSlots:Boolean,hideBottomSpace:Boolean,rounded:Boolean,dense:Boolean,itemAligned:Boolean,counter:Boolean,clearable:Boolean,clearIcon:String,disable:Boolean,readonly:Boolean,autofocus:Boolean,for:String,maxlength:[Number,String]},$l=[`update:modelValue`,`clear`,`focus`,`blur`];function eu({requiredForAttr:e=!0,tagProp:t,changeEvent:n=!1}={}){let{props:r}=ca(),i=jl(r,Jc()),a=El({required:e,getValue:()=>r.for});return{requiredForAttr:e,changeEvent:n,tag:t?{get value(){return r.tag}}:{value:`label`},isDark:i,editable:X(()=>!r.disable&&!r.readonly),innerLoading:R(!1),focused:R(!1),hasPopupOpen:!1,splitAttrs:kl(),targetUid:a,rootRef:Yt(null),targetRef:Yt(null),controlRef:Yt(null)}}var tu={class:`q-field__prepend q-field__marginal row no-wrap items-center`,key:`prepend`,onClick:ss},nu={class:`q-field__append q-field__marginal row no-wrap items-center`,key:`append`,onClick:ss},ru=`input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([disabled]), [contenteditable]:not([contenteditable="false"])`,iu={class:`q-field__control-container col relative-position row no-wrap q-anchor--skip`},au={class:`q-field__prefix no-pointer-events row items-center`},ou={class:`q-field__suffix no-pointer-events row items-center`},su={class:`q-field__inner relative-position col self-stretch`},cu={class:`q-field__before q-field__marginal row no-wrap items-center`,onClick:ss},lu={class:`q-field__after q-field__marginal row no-wrap items-center`,onClick:ss},uu={};function du(e,t){return t.focused.value&&typeof e.standout==`string`&&e.standout.length!==0}function fu(e,t){return t===null?null:Z(`div`,{key:e,class:`q-field__append q-field__marginal row no-wrap items-center q-anchor--skip`},t)}var pu={field:{enumerable:!0,get(){return this[Co].rootRef.value}}};function mu(e){let{props:t,emit:n,slots:r,attrs:i,proxy:a}=ca(),o=Jc(),s=null;e.hasValue===void 0&&(e.hasValue=X(()=>Zl(t.modelValue))),e.emitValue===void 0&&(e.emitValue=e=>{n(`update:modelValue`,e)}),e.controlEvents===void 0&&(e.controlEvents={onFocusin:E,onFocusout:te,onPopupShow:D,onPopupHide:ne}),Object.assign(e,{clearValue:O,onControlFocusin:E,onControlFocusout:te,focus:w}),e.computedCounter===void 0&&(e.computedCounter=X(()=>{if(t.counter){let e=typeof t.modelValue==`string`||typeof t.modelValue==`number`?String(t.modelValue).length:Array.isArray(t.modelValue)?t.modelValue.length:0,n=t.maxlength===void 0?t.maxValues:t.maxlength;return e+(n===void 0?``:` / `+n)}}));let{isDirtyModel:c,hasRules:l,hasError:u,errorMessage:d,resetValidation:f}=Kl(e.focused,e.innerLoading),p=X(()=>u.value&&e.targetUid.value?`${e.targetUid.value}_error`:void 0);function m(e){if(u.value!==!0)return uu;let n={"aria-invalid":`true`};return p.value!==void 0&&(!t.hideBottomSpace||t.counter||r.counter!==void 0||d.value!==null||r.error!==void 0)&&(n[`aria-errormessage`]=e?.[`aria-errormessage`]===void 0?p.value:e[`aria-errormessage`],n[`aria-describedby`]=e?.[`aria-describedby`]===void 0?p.value:`${e[`aria-describedby`]} ${p.value}`),n}Object.assign(e,{hasError:u,errorMessage:d,errorMessageId:p,getErrorAriaAttrs:m});let h=e.floatingLabel===void 0?X(()=>t.stackLabel||e.focused.value||e.hasValue.value):X(()=>t.stackLabel||e.focused.value||e.floatingLabel.value),g=X(()=>t.bottomSlots||t.hint!==void 0||l.value||t.counter||t.error!==null),_=X(()=>`q-field row no-wrap items-start q-field--`+(t.filled?`filled`:t.outlined?`outlined`:t.borderless?`borderless`:t.standout?`standout`:`standard`)+(e.fieldClass===void 0?``:` ${e.fieldClass.value}`)+(t.rounded?` q-field--rounded`:``)+(t.square?` q-field--square`:``)+(h.value?` q-field--float`:``)+(y.value?` q-field--labeled`:``)+(t.dense?` q-field--dense`:``)+(t.itemAligned?` q-field--item-aligned q-item-type`:``)+(e.isDark()?` q-field--dark`:``)+(e.getControl===void 0?` q-field--auto-height`:``)+(e.focused.value?` q-field--focused`:``)+(u.value?` q-field--error`:du(t,e)?` q-field--standout-custom`:``)+(u.value||e.focused.value?` q-field--highlighted`:``)+(!t.hideBottomSpace&&g.value?` q-field--with-bottom`:``)+(t.disable?` q-field--disabled`:t.readonly?` q-field--readonly`:``)),v=X(()=>`q-field__control relative-position row no-wrap`+(t.bgColor===void 0?``:` bg-${t.bgColor}`)+(u.value?` text-negative`:du(t,e)?` ${t.standout}`:t.color===void 0?``:` text-${t.color}`)),y=X(()=>t.labelSlot||t.label!==void 0),b=X(()=>`q-field__label no-pointer-events absolute ellipsis`+(t.labelColor!==void 0&&!u.value?` text-${t.labelColor}`:``)),x=X(()=>wo({id:e.targetUid.value,editable:e.editable.value,focused:e.focused.value,floatingLabel:h.value,modelValue:t.modelValue,emitValue:e.emitValue,ariaInvalid:u.value===!0?`true`:void 0,ariaDescribedby:p.value,ariaErrormessage:p.value},e,pu)),S=X(()=>{let n={};return e.targetUid.value&&(n.for=e.targetUid.value),t.disable&&(n[`aria-disabled`]=`true`),n});function C(){let t=document.activeElement,n=e.targetRef?.value;n&&(t===null||t.id!==e.targetUid.value)&&(n.hasAttribute(`tabindex`)||(n=n.querySelector(`[tabindex]`)),n!==t&&n?.focus({preventScroll:!0}))}function w(){Yl(C)}function T(t){let n=t.target,r=e.targetUid.value===null?null:document.getElementById(e.targetUid.value);if(!(r!==null&&n.contains(r)&&(r.focus({preventScroll:!0}),document.activeElement===r))){for(let e of n.querySelectorAll(ru))if(e.focus({preventScroll:!0}),document.activeElement===e)return}}function ee(){Xl(C);let t=document.activeElement;t!==null&&e.rootRef.value.contains(t)&&t.blur()}function E(r){s!==null&&(clearTimeout(s),s=null),!t.disable&&!e.focused.value&&(e.focused.value=!0,n(`focus`,r))}function te(t,r){s!==null&&clearTimeout(s),s=setTimeout(()=>{s=null,document.hasFocus()&&(e.hasPopupOpen||e.controlRef===void 0||e.controlRef.value===null||e.controlRef.value.contains(document.activeElement))||(e.focused.value&&(e.focused.value=!1,n(`blur`,t)),r?.())},0)}function D(t){e.hasPopupOpen=!0,E(t)}function ne(t){e.hasPopupOpen=!1,te(t)}function O(r){cs(r),o.platform.is.mobile?e.rootRef.value.contains(document.activeElement)&&document.activeElement.blur():(e.targetRef?.value||e.rootRef.value).focus(),t.type===`file`&&(e.inputRef.value.value=null),e.onClear?.(),n(`update:modelValue`,null),e.changeEvent&&n(`change`,null),n(`clear`,t.modelValue),yn(()=>{let e=c.value;f(),c.value=e})}function re(e){[13,32].includes(e.keyCode)&&O(e)}function ie(){let n=[];r.prepend!==void 0&&n.push(Z(`div`,tu,r.prepend())),n.push(Z(`div`,iu,k())),u.value&&!t.noErrorIcon&&n.push(fu(`error`,[Z(_l,{name:o.iconSet.field.error,color:`negative`})]));let i=t.loading||e.innerLoading.value?r.loading===void 0?e.shouldHideLoadingIndicator?.()?null:[Z(xl,{color:t.color})]:r.loading():null;return i===null?t.clearable&&e.hasValue.value&&e.editable.value&&n.push(fu(`inner-clearable-append`,[Z(_l,{class:`q-field__focusable-action`,name:t.clearIcon||o.iconSet.field.clear,tabindex:0,role:`button`,"aria-hidden":`false`,"aria-label":o.lang.label.clear,onKeyup:re,onClick:O})])):n.push(fu(`inner-loading-append`,i)),r.append!==void 0&&n.push(Z(`div`,nu,r.append())),e.getInnerAppend!==void 0&&n.push(fu(`inner-append`,e.getInnerAppend())),e.getControlChild!==void 0&&n.push(e.getControlChild()),n}function k(){let n=[];return t.prefix!==void 0&&t.prefix!==null&&n.push(Z(`div`,au,t.prefix)),e.getShadowControl!==void 0&&e.hasShadow.value&&n.push(e.getShadowControl()),y.value&&n.push(Z(`div`,{class:b.value},$c(r.label,t.label))),e.getControl===void 0?r.rawControl===void 0?r.control!==void 0&&n.push(Z(`div`,{ref:e.targetRef,class:`q-field__native row`,tabindex:-1,...e.splitAttrs.attributes.value,"data-autofocus":t.autofocus||void 0,onFocus:T},r.control(x.value))):n.push(r.rawControl()):n.push(e.getControl()),t.suffix!==void 0&&t.suffix!==null&&n.push(Z(`div`,ou,t.suffix)),n.concat($c(r.default))}let A=null,ae=!1;function oe(){let n,i;u.value?d.value===null?(n=$c(r.error),i=`q--slot-error`):(n=[Z(`div`,{role:`alert`},d.value)],i=`q--slot-error-${d.value}`):(!t.hideHint||e.focused.value)&&(t.hint===void 0?(n=$c(r.hint),i=`q--slot-hint`):(n=[Z(`div`,t.hint)],i=`q--slot-hint-${t.hint}`));let a=t.counter||r.counter!==void 0;if(!t.hideBottomSpace||a||n!==void 0)return i!==A&&(ae=A!==null,A=i),Z(`div`,{class:`q-field__bottom row items-start q-field__bottom--`+(t.hideBottomSpace?`stale`:`animated`),onClick:ss},[Z(`div`,{key:i,id:u.value===!0?p.value:void 0,class:`q-field__messages col`+(ae&&!t.hideBottomSpace?` q-field__messages--animated`:``)},n),a?Z(`div`,{class:`q-field__counter`},r.counter===void 0?e.computedCounter.value:r.counter()):null])}let se=!1;return ir(()=>{se=!0}),rr(()=>{se&&t.autofocus&&a.focus()}),t.autofocus&&ur(()=>{a.focus()}),pr(()=>{s!==null&&clearTimeout(s)}),Object.assign(a,{focus:w,blur:ee}),function(){let n=e.getControl===void 0&&r.control===void 0?{...e.splitAttrs.attributes.value,"data-autofocus":t.autofocus||void 0,...S.value}:S.value;return Z(e.tag.value,{ref:e.rootRef,class:[_.value,i.class],style:i.style,...n},[r.before===void 0?null:Z(`div`,cu,r.before()),Z(`div`,su,[Z(`div`,{ref:e.controlRef,class:v.value,tabindex:-1,...e.controlEvents},ie()),g.value?oe():null]),r.after===void 0?null:Z(`div`,lu,r.after())])}}var hu={date:`####/##/##`,datetime:`####/##/## ##:##`,time:`##:##`,fulltime:`##:##:##`,phone:`(###) ### - ####`,card:`#### #### #### ####`},gu={"[\\d]":e=>{let t=e.codePointAt(0);return t>47&&t<58},"[a-zA-Z]":e=>{let t=e.codePointAt(0);return t>64&&t<91||t>96&&t<123},"[0-9a-zA-Z]":e=>{let t=e.codePointAt(0);return t>47&&t<58||t>64&&t<91||t>96&&t<123}},{tokenMap:_u,tokenKeys:vu}=yu({"#":{pattern:String.raw`[\d]`,negate:String.raw`[^\d]`},S:{pattern:`[a-zA-Z]`,negate:`[^a-zA-Z]`},N:{pattern:`[0-9a-zA-Z]`,negate:`[^0-9a-zA-Z]`},A:{pattern:`[a-zA-Z]`,negate:`[^a-zA-Z]`,transform:e=>e.toLocaleUpperCase()},a:{pattern:`[a-zA-Z]`,negate:`[^a-zA-Z]`,transform:e=>e.toLocaleLowerCase()},X:{pattern:`[0-9a-zA-Z]`,negate:`[^0-9a-zA-Z]`,transform:e=>e.toLocaleUpperCase()},x:{pattern:`[0-9a-zA-Z]`,negate:`[^0-9a-zA-Z]`,transform:e=>e.toLocaleLowerCase()}});function yu(e){let t=Object.keys(e),n={};return t.forEach(t=>{let r=e[t],i;if(Object.hasOwn(gu,r.pattern))i=gu[r.pattern];else{let e=new RegExp(r.pattern);i=t=>e.test(t)}n[t]={...r,test:i}}),{tokenMap:n,tokenKeys:t}}function bu(e){return RegExp("\\\\([^.*+?^${}()|([\\]])|([.*+?^${}()|[\\]])|(["+e.join(``)+`])|(.)`,`g`)}var xu=[`insertText`,`deleteContentBackward`,`deleteContentForward`,`deleteWordBackward`,`deleteWordForward`,`deleteByCut`],Su=/[.*+?^${}()|[\]\\]/g,Cu=bu(vu),$=String.fromCodePoint(1),wu={mask:String,reverseFillMask:Boolean,fillMask:[Boolean,String],unmaskedValue:Boolean,maskTokens:Object};function Tu(e,t,n,r,i){let a,o,s,c,l,u,d,f=X(()=>{if(e.maskTokens===void 0||e.maskTokens===null)return{tokenMap:_u,tokenRegexMask:Cu};let{tokenMap:t}=yu(e.maskTokens),n={..._u,...t};return{tokenMap:n,tokenRegexMask:bu(Object.keys(n))}}),p=R(null),m=R(g());function h(){return e.autogrow||[`textarea`,`text`,`search`,`url`,`tel`,`password`].includes(e.type)}V(()=>e.type+e.autogrow,v),V(()=>e.mask,n=>{if(n!==void 0)x(m.value,!0);else{let n=D(p.value?ne(m.value,d):m.value);v(),e.modelValue!==n&&t(`update:modelValue`,n)}}),V(()=>e.fillMask+e.reverseFillMask,()=>{p.value&&x(m.value,!0)}),V(()=>e.unmaskedValue,()=>{p.value&&x(m.value)}),V(()=>e.maskTokens,()=>{p.value&&x(m.value,!0)},{deep:!0});function g(){if(v(),p.value){let t=ee(D(e.modelValue));return d=t.length,e.fillMask===!1?t:O(t)}return d=0,e.modelValue}function _(e){if(e<a.length)return a.slice(-e);let t=``,n=a,r=n.indexOf($);if(r!==-1){for(let r=e-n.length;r>0;r--)t+=$;n=n.slice(0,r)+t+n.slice(r)}return n}function v(){if(p.value=e.mask!==void 0&&e.mask.length!==0&&h(),!p.value){c=void 0,a=``,o=``;return}let t=hu[e.mask]===void 0?e.mask:hu[e.mask],n=typeof e.fillMask==`string`&&e.fillMask.length!==0?e.fillMask.slice(0,1):`_`,r=n.replaceAll(Su,String.raw`\$&`),i=[],l=[],u=[],d=e.reverseFillMask,m=``,g=``;t.replace(f.value.tokenRegexMask,(e,t,n,r,a)=>{if(r!==void 0){let e=f.value.tokenMap[r];u.push(e),g=e.negate,d&&=(l.push({c:e,overflow:!0}),!1),l.push({c:e})}else{if(n!==void 0)m=`\\`+(n===`\\`?``:n),u.push(n);else{let e=t===void 0?a:t;m=e===`\\`?String.raw`\\\\`:e.replaceAll(Su,String.raw`\\$&`),u.push(e)}i.push(`([^`+m+`]+)?`+m+`?`)}});let _=[...new Set(u.filter(e=>typeof e!=`string`).map(({pattern:e})=>e))],v=RegExp(`^`+i.join(``)+`(`+(m===``?`.`:`[^`+m+`]`)+`+)?`+(m===``?``:`[`+m+`]*`)+`$`),y=l.length-1,b=_.length===1?g:`(?:`+_.map(e=>`(?!`+e+`)`).join(``)+String.raw`[\s\S])`,x=({c:e,overflow:t})=>t===!0?`(?:`+b+`+)?(`+e.pattern+`+)?(?:`+b+`+)?(`+e.pattern+`+)?`:`(?:`+b+`+)?(`+e.pattern+`)?`,S=l.map((t,n)=>{let i=x(t);return n===0&&e.reverseFillMask?RegExp(`^`+r+`*`+i):RegExp(n===y?`^`+i+`(`+(g===``?`.`:g)+`+)?`+(e.reverseFillMask?`$`:r+`*`):`^`+i)});s=u,c=t=>{let n=v.exec(e.reverseFillMask?t:t.slice(0,u.length+1));n!==null&&(t=n.slice(1).join(``));let r=[],i=S.length;for(let e=0,n=t;e<i;e++){let t=S[e].exec(n);if(t===null)break;n=n.slice(t.shift().length),r.push(...t)}return r.length===0?t:r.join(``)},a=u.map(e=>typeof e==`string`?e:$).join(``),o=a.split($).join(n)}function y(t,n){let r=t.length,i=e.reverseFillMask?_(r):a,o=e.reverseFillMask?s.length-r:0,c=e.reverseFillMask?0:Math.min(n,r),l=e.reverseFillMask?r-n:r;return e=>{if(i[e]!==$||e>=c&&e<l)return!1;let n=s[o+e];return n===void 0||typeof n==`string`||n.test(t[e])}}function b(e,t,n){let r=y(e,n),i=0;for(let e=0;e<t;e++)r(e)&&i++;return i}function x(t,s,c){let u=r.value,f=u?.selectionEnd??0,p=u===null?0:u.value.length-f,h=s!==!0&&typeof m.value==`string`&&xu.includes(c)?te(m.value,d,t,c):D(t),g;s===!0&&u!==null&&a.length!==0&&(g=b(u.value,f,d)),s===!0&&v();let _=ee(h,s),y=e.fillMask===!1?_:O(_),x=_.length,S=m.value!==y,w=S||x!==d;d=x;let T=e.fillMask!==!1&&x===0;u!==null&&u.value!==y&&(u.value=y),S&&(m.value=y),u!==null&&document.activeElement===u&&yn(()=>{if(T){let t=e.reverseFillMask?o.length:0;u.setSelectionRange(t,t,`forward`)}else if(g!==void 0){let e=0,t=0;for(;e<y.length&&t<g;)t=b(y,e+1,x),e++;u.setSelectionRange(e,e,`forward`)}else if(c===`insertFromPaste`&&!e.reverseFillMask){let e=u.selectionEnd,t=f-1;for(let n=l;n<=t&&n<e;n++)a[n]!==$&&t++;C.right(u,t)}else if([`deleteContentBackward`,`deleteContentForward`].includes(c)){let t=e.reverseFillMask?f===0?+(y.length>_.length):Math.max(0,y.length-(T?0:Math.min(_.length,p)+1))+1:f;u.setSelectionRange(t,t,`forward`)}else if(e.reverseFillMask){if(w){let e=Math.max(0,y.length-(T?0:Math.min(_.length,p+1)));e===1&&f===1?u.setSelectionRange(e,e,`forward`):C.rightReverse(u,e)}else{let e=y.length-p;u.setSelectionRange(e,e,`backward`)}}else if(w){let e=Math.max(0,a.indexOf($),Math.min(_.length,f)-1);C.right(u,e)}else{let e=f-1;C.right(u,e)}});let E=e.unmaskedValue?D(_):y;String(e.modelValue)!==E&&(e.modelValue!==null||E!==``)?n(E,!0):i!==void 0&&i()}function S(e,t,n){let r=ee(D(e.value));t=Math.max(0,a.indexOf($),Math.min(r.length,t)),l=t,e.setSelectionRange(t,n,`forward`)}let C={left(e,t){let n=!a.slice(t-1).includes($),r=Math.max(0,t-1);for(;r>=0;r--)if(a[r]===$){t=r,n&&t++;break}if(r<0&&a[t]!==void 0&&a[t]!==$)return C.right(e,0);t>=0&&e.setSelectionRange(t,t,`backward`)},right(e,t){let n=e.value.length,r=Math.min(n,t+1);for(;r<=n;r++)if(a[r]===$){t=r;break}else a[r-1]===$&&(t=r);if(r>n&&a[t-1]!==void 0&&a[t-1]!==$)return C.left(e,n);e.setSelectionRange(t,t,`forward`)},leftReverse(e,t){let n=_(e.value.length),r=Math.max(0,t-1);for(;r>=0;r--)if(n[r-1]===$){t=r;break}else if(n[r]===$&&(t=r,r===0))break;if(r<0&&n[t]!==void 0&&n[t]!==$)return C.rightReverse(e,0);t>=0&&e.setSelectionRange(t,t,`backward`)},rightReverse(e,t){let n=e.value.length,r=_(n),i=!r.slice(0,t+1).includes($),a=Math.min(n,t+1);for(;a<=n;a++)if(r[a-1]===$){t=a,t>0&&i&&t--;break}if(a>n&&r[t-1]!==void 0&&r[t-1]!==$)return C.leftReverse(e,n);e.setSelectionRange(t,t,`forward`)}};function w(e){t(`click`,e),u=void 0}function T(n){if(t(`keydown`,n),n.defaultPrevented||n.altKey||vs(n))return;let i=r.value,a=i.selectionStart,o=i.selectionEnd;if(n.shiftKey||(u=void 0),n.keyCode===37||n.keyCode===39){n.shiftKey&&u===void 0&&(u=i.selectionDirection===`forward`?a:o);let t=C[(n.keyCode===39?`right`:`left`)+(e.reverseFillMask?`Reverse`:``)];if(n.preventDefault(),t(i,u===a?o:a),n.shiftKey){let e=i.selectionStart;i.setSelectionRange(Math.min(u,e),Math.max(u,e),`forward`)}}else n.keyCode===8&&!e.reverseFillMask&&a===o?(C.left(i,a),i.setSelectionRange(i.selectionStart,o,`backward`)):n.keyCode===46&&e.reverseFillMask&&a===o&&(C.rightReverse(i,o),i.setSelectionRange(a,i.selectionEnd,`forward`))}function ee(t,n){if(t==null||t===``)return``;if(e.reverseFillMask)return E(t,n);let r=s,i=0,a=``;for(let e=0;e<r.length;e++){let o=t[i],s=r[e];if(typeof s==`string`)a+=s,n===!0&&o===s&&i++;else if(o!==void 0&&s.test(o))a+=s.transform===void 0?o:s.transform(o),i++;else return a}return a}function E(e,t){let n=s,r=a.indexOf($),i=e.length-1,o=``,c=``;for(let a=n.length-1;a>=0&&i!==-1;a--){let s=n[a],l=e[i];if(typeof s==`string`)c=s+c,t===!0&&l===s&&i--;else if(l!==void 0&&s.test(l)){o=c+o,c=``;do o=(s.transform===void 0?l:s.transform(l))+o,i--,l=e[i];while(r===a&&l!==void 0&&s.test(l))}else return o}return o}function te(t,n,r,i){let a=t.length,o=r.length,c=Math.min(a,o),l=0;for(;l<c&&t[l]===r[l];)l++;let u=0;for(;u<c-l&&t[a-1-u]===r[o-1-u];)u++;let d=y(t,n),f=``,p=``;for(let e=0;e<l;e++)d(e)&&(f+=t[e]);for(let e=a-u;e<a;e++)d(e)&&(p+=t[e]);let m=``,h=r.slice(l,o-u);if(h.length!==0){if(e.reverseFillMask)for(let e of h)s.some(t=>typeof t!=`string`&&t.test(e))&&(m+=e);else{let e=s.filter(e=>typeof e!=`string`),t=f.length;for(let n of h)e[t]!==void 0&&e[t].test(n)&&(m+=n,t++)}}else if(!e.reverseFillMask&&l+u<a){let e=!1;for(let t=l;t<a-u;t++)if(d(t)){e=!0;break}e||(i===`deleteContentForward`?p=p.slice(1):f=f.slice(0,-1))}return f+m+p}function D(e){return typeof e!=`string`||c===void 0?typeof e==`number`?c(String(e)):e:c(e)}function ne(t,n){return n>=t.length?t:e.reverseFillMask?t.slice(t.length-n):t.slice(0,n)}function O(t){return o.length-t.length<=0?t:e.reverseFillMask&&t.length!==0?o.slice(0,-t.length)+t:t+o.slice(t.length)}return{innerValue:m,hasMask:p,moveCursorForPaste:S,updateMaskValue:x,onMaskedKeydown:T,onMaskedClick:w}}var Eu=typeof CSS>`u`||CSS.supports(`field-sizing`,`content`)?void 0:Du;function Du(e,t,n,r){let i=null;function a(){i!==null&&(cancelAnimationFrame(i),i=null)}function o(){i===null&&(i=requestAnimationFrame(()=>{i=null;let e=n.value;if(e!==null){let t=e.parentNode.style,{scrollTop:n}=e,{overflowY:i,maxHeight:a}=r.platform.is.firefox?{}:window.getComputedStyle(e),o=i!==void 0&&i!==`scroll`;o&&(e.style.overflowY=`hidden`),t.marginBottom=e.scrollHeight-1+`px`,e.style.height=`1px`,e.style.height=e.scrollHeight+`px`,o&&(e.style.overflowY=Number.parseInt(a,10)<e.scrollHeight?`auto`:`hidden`),t.marginBottom=``,e.scrollTop=n}}))}return V(()=>e.autogrow,e=>{if(e)yn(o);else if(n.value!==null){a();let{style:e}=n.value;e.overflowY=``,e.height=t.rows>0?`auto`:``}}),V(()=>e.dense,()=>{e.autogrow&&yn(o)}),ur(()=>{e.autogrow&&o()}),pr(a),o}var Ou={name:String};function ku(e){return()=>e.name||e.for}function Au(e,t){function n(){let t=e.modelValue;try{let e=new DataTransfer;return Object(t)===t&&(`length`in t?[...t]:[t]).forEach(t=>{e.items.add(t)}),{files:e.files}}catch{return{files:void 0}}}return X(t?()=>{if(e.type===`file`)return n()}:n)}var ju=/[\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\uFF00-\uFF9F\u4E00-\u9FAF\u3400-\u4DBF]/,Mu=/[\u4E00-\u9FFF\u3400-\u4DBF\u{20000}-\u{2A6DF}\u{2A700}-\u{2B73F}\u{2B740}-\u{2B81F}\u{2B820}-\u{2CEAF}\uF900-\uFAFF\u3300-\u33FF\uFE30-\uFE4F\uF900-\uFAFF\u{2F800}-\u{2FA1F}]/u,Nu=/[\u3131-\u314E\u314F-\u3163\uAC00-\uD7A3]/,Pu=/[a-z0-9_ -]$/i;function Fu(e){return function(t){if(t.type===`compositionend`||t.type===`change`){if(!t.target.qComposing)return;t.target.qComposing=!1,e(t)}else t.type===`compositionupdate`&&!t.target.qComposing&&typeof t.data==`string`&&(es.is.firefox?!Pu.test(t.data):ju.test(t.data)||Mu.test(t.data)||Nu.test(t.data))&&(t.target.qComposing=!0)}}var Iu=ns({name:`QInput`,inheritAttrs:!1,props:{...Ql,...wu,...Ou,modelValue:[String,Number,FileList],modelModifiers:Object,shadowText:String,type:{type:String,default:`text`},debounce:[String,Number],autogrow:Boolean,inputClass:[Array,String,Object],inputStyle:[Array,String,Object]},emits:[...$l,`paste`,`change`,`keydown`,`click`,`animationend`],setup(e,{emit:t,attrs:n}){let{proxy:r}=ca(),i=Jc(),a={},o=NaN,s=!1,c=!1,l=null,u,d=Yt(null),f=ku(e),{innerValue:p,hasMask:m,moveCursorForPaste:h,updateMaskValue:g,onMaskedKeydown:_,onMaskedClick:v}=Tu(e,t,ae,d,()=>{oe(),delete a.value}),y=Au(e,!0),b=X(()=>Zl(p.value)),x=Fu(k);function S(e){m.value&&e.type===`compositionstart`?e.target.qComposing=!0:x(e)}let C=eu({changeEvent:!0}),w=X(()=>e.type===`textarea`||e.autogrow),T=Eu?.(e,n,d,i),ee=X(()=>w.value||[`text`,`search`,`url`,`tel`,`password`].includes(e.type)),E=X(()=>{let t={...C.splitAttrs.listeners.value,onInput:k,onPaste:ie,onChange:ce,onBlur:le,onFocus:os};return t.onCompositionstart=t.onCompositionupdate=t.onCompositionend=S,m.value&&(t.onKeydown=_,t.onClick=v),T&&e.autogrow&&(t.onAnimationend=A),t}),te=X(()=>{let t={tabindex:0,"data-autofocus":e.autofocus||void 0,rows:e.type===`textarea`?6:void 0,"aria-label":e.label,name:f(),...C.splitAttrs.attributes.value,id:C.targetUid.value,maxlength:e.maxlength,disabled:e.disable,readonly:e.readonly};return w.value||(t.type=e.type),e.autogrow&&(t.rows=1),t});V(()=>e.type,()=>{d.value&&(d.value.value=e.modelValue)}),V(()=>e.modelValue,t=>{if(u!==void 0&&(oe(),s=!1,c=!1,delete a.value),m.value){if(c&&(c=!1,String(t)===o))return;g(t)}else p.value!==t&&(p.value=t,e.type===`number`&&Object.hasOwn(a,`value`)&&(s?s=!1:delete a.value),e.modelModifiers?.trim===!0&&Object.hasOwn(a,`value`)&&(typeof a.value!=`string`||a.value.trim()!==t)&&delete a.value);T&&e.autogrow&&yn(T)});function D(){let e=document.activeElement;d.value!==null&&d.value!==e&&(e===null||e.id!==C.targetUid.value)&&d.value.focus({preventScroll:!0})}function ne(){Yl(D)}function O(){Xl(D);let e=document.activeElement;e!==null&&C.rootRef.value.contains(e)&&e.blur()}function re(){d.value?.select()}function ie(n){if(m.value&&e.reverseFillMask!==!0){let e=n.target;h(e,e.selectionStart,e.selectionEnd)}t(`paste`,n)}function k(n){if(!n||!n.target)return;if(e.type===`file`){t(`update:modelValue`,n.target.files);return}let r=n.target.value;if(n.target.qComposing)a.value=r;else{if(m.value)g(r,!1,n.inputType);else if(e.modelModifiers?.trim===!0&&(a.value=r),ae(r),ee.value&&n.target===document.activeElement){let{selectionStart:e,selectionEnd:t}=n.target;e!==void 0&&t!==void 0&&yn(()=>{n.target===document.activeElement&&r.indexOf(n.target.value)===0&&n.target.setSelectionRange(e,t)})}T&&e.autogrow&&T()}}function A(e){t(`animationend`,e),T()}function ae(n,r){u=()=>{l=null,e.type!==`number`&&(e.modelModifiers?.trim!==!0||m.value)&&Object.hasOwn(a,`value`)&&delete a.value,e.modelValue!==n&&o!==n&&(o=n,r===!0&&(c=!0),t(`update:modelValue`,n),yn(()=>{o===n&&(o=NaN)})),u=void 0},e.type===`number`&&(s=!0,a.value=n);let i=()=>{m.value?delete a.value:a.value=n};e.modelModifiers?.lazy===!0?i():e.debounce===void 0?u():(l!==null&&clearTimeout(l),i(),l=setTimeout(u,e.debounce))}function oe(){l!==null&&(clearTimeout(l),l=null),u=void 0}function se(){oe(),s=!1,c=!1,delete a.value}function ce(e){S(e),l!==null&&(clearTimeout(l),l=null),u?.(),t(`change`,e.target.value)}function le(t){t!==void 0&&os(t),l!==null&&(clearTimeout(l),l=null),u?.(),s=!1,c=!1,delete a.value,e.type!==`file`&&setTimeout(()=>{d.value!==null&&(d.value.value=p.value===void 0?``:p.value)},0)}function ue(){return Object.hasOwn(a,`value`)?a.value:p.value===void 0?``:p.value}pr(()=>{le()}),Object.assign(C,{innerValue:p,fieldClass:X(()=>`q-${w.value?`textarea`:`input`}`+(e.autogrow?` q-textarea--autogrow`:``)),hasShadow:X(()=>e.type!==`file`&&typeof e.shadowText==`string`&&e.shadowText.length!==0),inputRef:d,emitValue:ae,onClear:se,hasValue:b,floatingLabel:X(()=>b.value&&(e.type!==`number`||Number.isFinite(Number(p.value)))||Zl(e.displayValue)),getControl:()=>{let t=te.value;return Z(w.value?`textarea`:`input`,{ref:d,class:[`q-field__native q-placeholder`,e.inputClass],style:e.inputStyle,...t,...C.getErrorAriaAttrs(t),...E.value,...e.type===`file`?y.value:{value:ue()}})},getShadowControl:()=>Z(`div`,{class:`q-field__native q-field__shadow absolute-bottom no-pointer-events`+(w.value?``:` text-no-wrap`)},[Z(`span`,{class:`invisible`},ue()),Z(`span`,e.shadowText)])});let de=mu(C);return Object.assign(r,{focus:ne,blur:O,select:re,getNativeElement:()=>d.value}),So(r,`nativeEl`,()=>d.value),de}}),Lu=`0.4.0`,Ru=[{id:`docs/agent-configuration.md`,title:`Agent configuration and discovery publications`,html:`<h1 id="agent-configuration-and-discovery-publications">Agent configuration and discovery publications</h1>
<p>The <a href="#guide/proto%2Ftetherloom%2Fmanagement%2Fv1%2Fagent.proto">Agent service</a> uses the
management HTTPS endpoint. It delivers each enrolled peer a signed directory of
its own identity, the correspondents needed by its resource grants, and the
independent capability and attachment advertisements of those peers.</p>
<h2 id="channel-lifecycle">Channel lifecycle</h2>
<p>The peer obtains a generation-bound operation window and generates a new channel
signing key. <code>AdmitChannel</code> commits a nonzero channel epoch and binds it to the
publisher's public key and current enrolled generation. The enrolled identity
signs the admission commitment, including that public key. If the response is
lost, the peer retries the identical operation with its original window and
publisher key. A committed result can be recovered after the submission window
expires; an expired handle with no result requires a new admission. A new
admission fences the previous publisher.</p>
<p><code>PublishState</code> takes the encoded capability advertisement and whole attachment
set from <a href="#guide/proto%2Ftetherloom%2Fv1%2Fcontract.proto">the agent wire contract</a>. The
admitted channel key signs both messages. The publisher allocates the attachment
sequence before it gathers the observations. An exact repeated publication
returns the original management receipt time. Earlier sequences, conflicting
content at the same sequence and an epoch used by another publisher are refused.</p>
<p>Published candidate hints and independently authenticated paths have separate
lifetimes. A finite hint expires from its original management receipt, including
when a snapshot arrives late or is restored offline. A valid path can retain its
independent connectivity evidence while the associated hint expires, subject to
current membership and resource authority. Publication receipts do not renew
connectivity evidence.</p>
<h2 id="delivery-and-application">Delivery and application</h2>
<p><code>FetchConfiguration</code> returns an addressed signed snapshot, an exact-base delta,
or the existing revision when unchanged. An unchanged fetch reads the current
configuration without advancing the Network revision or consuming mutation
history. <code>WatchConfiguration</code> streams updates
over native gRPC and its HTTP-compatible binding. Every update is authorized
against the current admitted channel. A client with a missing or inconsistent
base requests a complete snapshot. The signature authenticates the resulting
content hash, policy epoch, revision, recipient identity and absolute expiry.</p>
<p>The client validates the decoded directory and its source generations before
installation. <code>ReportConfigurationReceipt</code> distinguishes <code>RECEIVED</code>, which
records verified configuration, from <code>APPLIED</code>, which reports actual local
application. The management response preserves both positions independently.
Already-satisfied receipts read the existing positions without consuming mutation
history. Stream renewal deadlines are independent of notifications from other Networks.
An authenticated Network owner can use <code>GetConfigurationStatus</code> to inspect the
issued revision, its deadline, and the peer's received and applied positions.
Receiving the bytes, storing them on disk or acknowledging them does not by
itself establish that a local network plan was applied.</p>
<table>
<thead>
<tr>
<th>Outcome</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>peer_refused</code></td>
<td>The current identity or its proof is unauthorized</td>
</tr>
<tr>
<td><code>stale_channel</code></td>
<td>A different channel owns the publication epoch</td>
</tr>
<tr>
<td><code>publisher_key_reused</code></td>
<td>A new admission requires a new publisher key</td>
</tr>
<tr>
<td><code>stale_publication</code></td>
<td>The source sequence is earlier than the accepted set</td>
</tr>
<tr>
<td><code>conflicting_publication</code></td>
<td>The same source generation has different content</td>
</tr>
<tr>
<td><code>wireguard_key_already_bound</code></td>
<td>The static key belongs to a different enrolled peer in this Network</td>
</tr>
<tr>
<td><code>stale_configuration</code></td>
<td>The receipt does not identify a retained issued revision</td>
</tr>
<tr>
<td><code>resync_required</code></td>
<td>Fetch a full snapshot with a fresh authenticated operation</td>
</tr>
</tbody>
</table>
<h2 id="recover-a-validated-configuration-on-linux">Recover a validated configuration on Linux</h2>
<p>After <a href="#guide/docs%2Fpeer-enrollment.md">enrolling an identity</a>, the unprivileged CLI can
validate and durably cache its configuration.</p>
<pre><code class="language-sh">tetherloom-enroll sync-configuration --endpoint &quot;$endpoint&quot; --key peer.key
tetherloom-enroll cached-configuration --key peer.key
</code></pre>
<p>Add <code>--wireguard</code> to the synchronization command to generate or reuse the
profile's distinct WireGuard static key and publish the explicitly enabled
classical WireGuard v1 capability. The signed directory includes the public
keys of authorized correspondents. See <a href="#guide/docs%2Fwireguard-sessions.md">WireGuard sessions</a>.</p>
<p>The one-shot synchronization command does not keep a UDP transport open.
The live transport supplies its current whole-set candidate snapshot to the
same signed publication operation. See <a href="#guide/docs%2Fdiscovery.md">direct peer discovery</a>
for path gathering, maintenance, connectivity evidence and router mappings.</p>
<p>Use the same CA bundle as enrollment if the server uses a private CA. The CLI
reports the configuration revision, deadline, peer IDs, public WireGuard keys
and resource count. It
reports a received receipt to management. Actual packet and network-plan
application belongs to the peer runtime and its network helper.</p>
<p>The protected identity file retains the management key, accepted revision,
hash and time context. The configuration sidecar contains the exact signed
delivery and reconstructed content. The accepted floor is committed before the
sidecar is replaced, so an interrupted update cannot revive an earlier revision.
The final target hash authenticates reconstructed delta content independently of
any earlier delta chain.</p>
<p>On Linux, process restart advances the authenticated time using the boot clock,
which includes suspend. A reboot requires a synchronized platform wall clock
that respects the persisted time floor. If either the time context or the cache
cannot be verified, the CLI requires management resynchronization. See
<a href="#guide/docs%2Foffline-authority.md">offline authority</a> for the finite validity and revocation
contract.</p>
<p>A restored backup of the entire identity directory requires online admission
before it can establish fresh authority. The local comparison floor protects
against an older sidecar, while rollback of all protected profile files cannot
be detected from those same files alone.</p>
<p>To clear cached authority while keeping the enrollment identity:</p>
<pre><code class="language-sh">tetherloom-enroll logout --key peer.key
</code></pre>
<p>After logout, an old sidecar alone cannot establish authority. Successful key
rotation invalidates the previous generation's cache.</p>
`,text:`# Agent configuration and discovery publications

The [Agent service](../proto/tetherloom/management/v1/agent.proto) uses the
management HTTPS endpoint. It delivers each enrolled peer a signed directory of
its own identity, the correspondents needed by its resource grants, and the
independent capability and attachment advertisements of those peers.

## Channel lifecycle

The peer obtains a generation-bound operation window and generates a new channel
signing key. \`AdmitChannel\` commits a nonzero channel epoch and binds it to the
publisher's public key and current enrolled generation. The enrolled identity
signs the admission commitment, including that public key. If the response is
lost, the peer retries the identical operation with its original window and
publisher key. A committed result can be recovered after the submission window
expires; an expired handle with no result requires a new admission. A new
admission fences the previous publisher.

\`PublishState\` takes the encoded capability advertisement and whole attachment
set from [the agent wire contract](../proto/tetherloom/v1/contract.proto). The
admitted channel key signs both messages. The publisher allocates the attachment
sequence before it gathers the observations. An exact repeated publication
returns the original management receipt time. Earlier sequences, conflicting
content at the same sequence and an epoch used by another publisher are refused.

Published candidate hints and independently authenticated paths have separate
lifetimes. A finite hint expires from its original management receipt, including
when a snapshot arrives late or is restored offline. A valid path can retain its
independent connectivity evidence while the associated hint expires, subject to
current membership and resource authority. Publication receipts do not renew
connectivity evidence.

## Delivery and application

\`FetchConfiguration\` returns an addressed signed snapshot, an exact-base delta,
or the existing revision when unchanged. An unchanged fetch reads the current
configuration without advancing the Network revision or consuming mutation
history. \`WatchConfiguration\` streams updates
over native gRPC and its HTTP-compatible binding. Every update is authorized
against the current admitted channel. A client with a missing or inconsistent
base requests a complete snapshot. The signature authenticates the resulting
content hash, policy epoch, revision, recipient identity and absolute expiry.

The client validates the decoded directory and its source generations before
installation. \`ReportConfigurationReceipt\` distinguishes \`RECEIVED\`, which
records verified configuration, from \`APPLIED\`, which reports actual local
application. The management response preserves both positions independently.
Already-satisfied receipts read the existing positions without consuming mutation
history. Stream renewal deadlines are independent of notifications from other Networks.
An authenticated Network owner can use \`GetConfigurationStatus\` to inspect the
issued revision, its deadline, and the peer's received and applied positions.
Receiving the bytes, storing them on disk or acknowledging them does not by
itself establish that a local network plan was applied.

| Outcome | Meaning |
|---|---|
| \`peer_refused\` | The current identity or its proof is unauthorized |
| \`stale_channel\` | A different channel owns the publication epoch |
| \`publisher_key_reused\` | A new admission requires a new publisher key |
| \`stale_publication\` | The source sequence is earlier than the accepted set |
| \`conflicting_publication\` | The same source generation has different content |
| \`wireguard_key_already_bound\` | The static key belongs to a different enrolled peer in this Network |
| \`stale_configuration\` | The receipt does not identify a retained issued revision |
| \`resync_required\` | Fetch a full snapshot with a fresh authenticated operation |

## Recover a validated configuration on Linux

After [enrolling an identity](peer-enrollment.md), the unprivileged CLI can
validate and durably cache its configuration.

\`\`\`sh
tetherloom-enroll sync-configuration --endpoint "$endpoint" --key peer.key
tetherloom-enroll cached-configuration --key peer.key
\`\`\`

Add \`--wireguard\` to the synchronization command to generate or reuse the
profile's distinct WireGuard static key and publish the explicitly enabled
classical WireGuard v1 capability. The signed directory includes the public
keys of authorized correspondents. See [WireGuard sessions](wireguard-sessions.md).

The one-shot synchronization command does not keep a UDP transport open.
The live transport supplies its current whole-set candidate snapshot to the
same signed publication operation. See [direct peer discovery](discovery.md)
for path gathering, maintenance, connectivity evidence and router mappings.

Use the same CA bundle as enrollment if the server uses a private CA. The CLI
reports the configuration revision, deadline, peer IDs, public WireGuard keys
and resource count. It
reports a received receipt to management. Actual packet and network-plan
application belongs to the peer runtime and its network helper.

The protected identity file retains the management key, accepted revision,
hash and time context. The configuration sidecar contains the exact signed
delivery and reconstructed content. The accepted floor is committed before the
sidecar is replaced, so an interrupted update cannot revive an earlier revision.
The final target hash authenticates reconstructed delta content independently of
any earlier delta chain.

On Linux, process restart advances the authenticated time using the boot clock,
which includes suspend. A reboot requires a synchronized platform wall clock
that respects the persisted time floor. If either the time context or the cache
cannot be verified, the CLI requires management resynchronization. See
[offline authority](offline-authority.md) for the finite validity and revocation
contract.

A restored backup of the entire identity directory requires online admission
before it can establish fresh authority. The local comparison floor protects
against an older sidecar, while rollback of all protected profile files cannot
be detected from those same files alone.

To clear cached authority while keeping the enrollment identity:

\`\`\`sh
tetherloom-enroll logout --key peer.key
\`\`\`

After logout, an old sidecar alone cannot establish authority. Successful key
rotation invalidates the previous generation's cache.
`,sections:[{id:`agent-configuration-and-discovery-publications`,title:`Agent configuration and discovery publications`},{id:`channel-lifecycle`,title:`Channel lifecycle`},{id:`delivery-and-application`,title:`Delivery and application`},{id:`recover-a-validated-configuration-on-linux`,title:`Recover a validated configuration on Linux`}]},{id:`docs/discovery.md`,title:`Direct peer discovery`,html:`<h1 id="direct-peer-discovery">Direct peer discovery</h1>
<p>The peer transport gathers host and server-reflexive candidates on the UDP
sockets that will carry its packets. A server-reflexive address is a hint
about one mapping observed by a STUN server. It is not proof of connectivity,
consent, or a remaining NAT lifetime (RFC 8489 section 4).</p>
<h2 id="gathering-and-maintenance">Gathering and maintenance</h2>
<p>The caller supplies the current local source addresses, actual egress routes,
and explicitly permitted STUN destinations to <code>tetherloom-discovery</code>. The
same source-bound socket can use different egresses for different destinations.
Each transaction retains its initiating generation and progresses independently.
A fast response is usable while other requests are delayed or silent. A host
candidate can also be gathered without enabling STUN.</p>
<p>Drive maintenance at its returned monotonic deadline while processing traffic.
Each result retains its own observation and expiry. A refresh starts a new
transaction without extending the previous result. A failed renewal does not
erase another path's mapping. A topology change withdraws the affected source
and creates a new gathering generation; packets from the previous transaction
cannot revive the candidate. A publication captures all current observations
under a new sequence on the admitted management channel.</p>
<p>Candidate selection follows local IPv4 subnet topology and IPv6 address
privacy rules (RFC 8445 section 5.1.1.1). For IPv6 link-local destinations the
receiver selects its own interface zone (RFC 4007 section 11.2). A <code>.255</code>
suffix is a valid unicast address when the actual local prefix permits it,
including the host addresses of a point-to-point <code>/31</code> (RFC 3021 section 2.1).
The data/discovery UDP socket does not enable broadcast.</p>
<h2 id="authenticated-connectivity">Authenticated connectivity</h2>
<p>The native peer check protocol uses separately domain-scoped Ed25519 signatures
over the network, both peer identities and their current key generations, the
sender's path generation, and a fresh challenge. Checks share the data socket
and use ICE candidate-pair priorities, role conflict handling, triggered checks
and nomination. The signed native control packet format is versioned independently
of STUN Binding used for server-reflexive gathering. Neither a mapping response
nor an incoming peer request alone establishes a usable direct path.</p>
<p>Each peer checklist has bounded candidate pairs and a paced attempt budget.
Replies are correlated to a live local socket, egress, expected source and
challenge. The reply is the same size as the authenticated request. A new
peer-reflexive endpoint is check-only until a fresh response validates it. The
controlling side nominates a validated pair, and the controlled side requires
its own validation. Revalidation uses independently paced fresh challenges;
application traffic and incoming requests cannot postpone their deadlines.</p>
<p>During a management outage, an existing permitted authenticated rendezvous
carrier can exchange signed whole-set candidate hints using fresh recipient
challenges. This is separate from the management publication channel. It gives
the transport new destinations to check within its current finite authority.
It cannot issue a management epoch, extend a peer lease or authorize payload.
If both endpoints move and no permitted rendezvous path remains, recovery is
not assured. An unavailable direct path leaves the separately negotiated
relay carrier eligible.</p>
<h2 id="optional-router-mappings">Optional router mappings</h2>
<p>Router configuration changes are explicit opt-in operations on a selected
local gateway. PCP and NAT-PMP use the live source socket, the actual locally
selected egress and the chosen protocol. They renew on the allocator's
granted lifetime and reject responses from other gateways or transactions.
PCP uses a random mapping nonce and randomized renewal timing (RFC 6887
sections 8.1.1 and 11.2.1). NAT-PMP re-observes the external address before
renewal and invalidates obsolete mappings if the router restarts.</p>
<p>UPnP IGD sends SSDP only over the explicitly selected local interface,
accepts a description from the configured gateway, and binds its control
requests to an address on that interface. The live UDP socket may have a
source address on another interface; its address remains the mapping target.
Finite leases and explicitly selected
permanent mappings are distinct options. The latter requires a durable,
exclusive ownership journal before <code>AddPortMapping</code>. Recovery or shutdown
queries the exact port, local destination and owner token before deleting a
mapping. An unknown outcome retains the ownership record. The router's
permanent mapping has finite observation freshness in the peer directory.</p>
<p>An allocator lease can contribute a candidate to the same current set as
STUN observations. It never renews peer connectivity evidence. Withdrawing
the candidate is local and immediate; a failed router deletion is reported
and must not be interpreted as confirmation of cleanup.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<p>The gathering diagnostics expose each path's source, target, egress,
current attempt state, next scheduled attempt, and current observation age
and expiry. Missing observations, refusal, send failure, timeout and
withdrawal have different meanings. A slow or unreachable STUN target is
not a startup barrier for another usable target.</p>
<p>Direct-check diagnostics expose the local base and egress, remote endpoint,
pending attempt count/deadline, failure or fresh authenticated evidence, and
the nominated pair. The evidence's monotonic freshness is independent of
the absolute management authority deadline. A stale, denied or incompatible
peer must not carry application packets on the strength of a candidate.</p>
<h2 id="path-recovery">Path recovery</h2>
<p><code>tetherloom-path</code> owns the peer's selected transport. Its caller supplies
the bound sockets, resolved egress, usable datagram MTU and an authorized
relay association. Drive <code>PathManager::poll</code> at its returned deadline while
receiving protected traffic and discovery messages. Independent round-robin
budgets pace direct checks, rendezvous requests and announcement fragments.
Inbound traffic does not defer a pending check or another peer's turn.</p>
<p>During a management outage, an addressed, signed request and matching signed
announcement establish current peer reachability through a permitted relay.
An announcement is bounded and reassembled only for an outstanding challenge.
It supplies candidates for direct checks without extending membership or the
management publication. The relay can carry protected packets while direct
checks run. A newly nominated direct path must survive the configured hold
and dwell times before replacing a healthy relay. An independently validated
alternative direct path needs a measured RTT improvement before renomination.
If the selected path is lost, a currently validated permitted alternative can
take over immediately.</p>
<p>Path status exposes the scoped path identity, source attachment, path
generation, datagram ceiling, observed RTT, probe health, pending recovery
age and selection reason. Unchanged paths retain their identity and evidence
across a new configuration generation. Withdrawal, expired consent or peer
authority prevents further transmission. The backend supplies the protected
datagrams and retains ownership of its session, so switching carriers requires
no change to the peer's inner cryptographic identity.</p>
<p><code>SelectedPath::datagram_capacity</code> is the maximum protected datagram carried
by the current path. WireGuard's <code>send_on_path</code> subtracts its data framing
and caps padding at the resulting inner MTU without restarting the session.
It refuses a carrier that cannot carry the IPv6 minimum link MTU of 1280
bytes (RFC 8200 section 5). A packet exceeding the current inner MTU is
refused before encapsulation. For local, policy-admitted traffic, the packet
owner can use <code>local_mtu_feedback</code> to produce the IPv4 fragmentation-needed
signal (RFC 1191 section 4) or IPv6 Packet Too Big (RFC 4443 section 3.2).
The peer rejects unsupported fragments at packet-policy admission and does
not perform unchecked IP fragmentation. Oversized IPv4 packets without DF
are explicitly refused rather than generating a misleading DF error.</p>
<p>For optional mappings, inspect the selected protocol, last allocation
result and remaining lifetime. <code>Unavailable</code> contains the reason for the
last failure, even if a previously granted finite lease has time remaining.
The UPnP ownership journal survives a lost response and should be retained
until recovery confirms that the owned mapping no longer exists.</p>
<p>The isolated Linux discovery scenarios drive real UDP on source-bound sockets,
including destination-selected tunnel egresses, IPv6 privacy filtering,
authenticated path checks, changed mappings and independently paced activity.
The NAT fixtures read and inject actual IP packets at separate tunnel egresses.
They exercise full-cone, address-restricted and port-restricted hole punching
with encrypted WireGuard payload, and endpoint-dependent and outer CGNAT
mapping failures with bounded direct-check retries. These fixtures model the
translator behavior locally; deployment qualification on physical routers is
a separate observation.
The mapping tests use protocol fixtures and local gateway responses. No test
requires access to a user's router or a public STUN server.</p>
`,text:`# Direct peer discovery

The peer transport gathers host and server-reflexive candidates on the UDP
sockets that will carry its packets. A server-reflexive address is a hint
about one mapping observed by a STUN server. It is not proof of connectivity,
consent, or a remaining NAT lifetime (RFC 8489 section 4).

## Gathering and maintenance

The caller supplies the current local source addresses, actual egress routes,
and explicitly permitted STUN destinations to \`tetherloom-discovery\`. The
same source-bound socket can use different egresses for different destinations.
Each transaction retains its initiating generation and progresses independently.
A fast response is usable while other requests are delayed or silent. A host
candidate can also be gathered without enabling STUN.

Drive maintenance at its returned monotonic deadline while processing traffic.
Each result retains its own observation and expiry. A refresh starts a new
transaction without extending the previous result. A failed renewal does not
erase another path's mapping. A topology change withdraws the affected source
and creates a new gathering generation; packets from the previous transaction
cannot revive the candidate. A publication captures all current observations
under a new sequence on the admitted management channel.

Candidate selection follows local IPv4 subnet topology and IPv6 address
privacy rules (RFC 8445 section 5.1.1.1). For IPv6 link-local destinations the
receiver selects its own interface zone (RFC 4007 section 11.2). A \`.255\`
suffix is a valid unicast address when the actual local prefix permits it,
including the host addresses of a point-to-point \`/31\` (RFC 3021 section 2.1).
The data/discovery UDP socket does not enable broadcast.

## Authenticated connectivity

The native peer check protocol uses separately domain-scoped Ed25519 signatures
over the network, both peer identities and their current key generations, the
sender's path generation, and a fresh challenge. Checks share the data socket
and use ICE candidate-pair priorities, role conflict handling, triggered checks
and nomination. The signed native control packet format is versioned independently
of STUN Binding used for server-reflexive gathering. Neither a mapping response
nor an incoming peer request alone establishes a usable direct path.

Each peer checklist has bounded candidate pairs and a paced attempt budget.
Replies are correlated to a live local socket, egress, expected source and
challenge. The reply is the same size as the authenticated request. A new
peer-reflexive endpoint is check-only until a fresh response validates it. The
controlling side nominates a validated pair, and the controlled side requires
its own validation. Revalidation uses independently paced fresh challenges;
application traffic and incoming requests cannot postpone their deadlines.

During a management outage, an existing permitted authenticated rendezvous
carrier can exchange signed whole-set candidate hints using fresh recipient
challenges. This is separate from the management publication channel. It gives
the transport new destinations to check within its current finite authority.
It cannot issue a management epoch, extend a peer lease or authorize payload.
If both endpoints move and no permitted rendezvous path remains, recovery is
not assured. An unavailable direct path leaves the separately negotiated
relay carrier eligible.

## Optional router mappings

Router configuration changes are explicit opt-in operations on a selected
local gateway. PCP and NAT-PMP use the live source socket, the actual locally
selected egress and the chosen protocol. They renew on the allocator's
granted lifetime and reject responses from other gateways or transactions.
PCP uses a random mapping nonce and randomized renewal timing (RFC 6887
sections 8.1.1 and 11.2.1). NAT-PMP re-observes the external address before
renewal and invalidates obsolete mappings if the router restarts.

UPnP IGD sends SSDP only over the explicitly selected local interface,
accepts a description from the configured gateway, and binds its control
requests to an address on that interface. The live UDP socket may have a
source address on another interface; its address remains the mapping target.
Finite leases and explicitly selected
permanent mappings are distinct options. The latter requires a durable,
exclusive ownership journal before \`AddPortMapping\`. Recovery or shutdown
queries the exact port, local destination and owner token before deleting a
mapping. An unknown outcome retains the ownership record. The router's
permanent mapping has finite observation freshness in the peer directory.

An allocator lease can contribute a candidate to the same current set as
STUN observations. It never renews peer connectivity evidence. Withdrawing
the candidate is local and immediate; a failed router deletion is reported
and must not be interpreted as confirmation of cleanup.

## Troubleshooting

The gathering diagnostics expose each path's source, target, egress,
current attempt state, next scheduled attempt, and current observation age
and expiry. Missing observations, refusal, send failure, timeout and
withdrawal have different meanings. A slow or unreachable STUN target is
not a startup barrier for another usable target.

Direct-check diagnostics expose the local base and egress, remote endpoint,
pending attempt count/deadline, failure or fresh authenticated evidence, and
the nominated pair. The evidence's monotonic freshness is independent of
the absolute management authority deadline. A stale, denied or incompatible
peer must not carry application packets on the strength of a candidate.

## Path recovery

\`tetherloom-path\` owns the peer's selected transport. Its caller supplies
the bound sockets, resolved egress, usable datagram MTU and an authorized
relay association. Drive \`PathManager::poll\` at its returned deadline while
receiving protected traffic and discovery messages. Independent round-robin
budgets pace direct checks, rendezvous requests and announcement fragments.
Inbound traffic does not defer a pending check or another peer's turn.

During a management outage, an addressed, signed request and matching signed
announcement establish current peer reachability through a permitted relay.
An announcement is bounded and reassembled only for an outstanding challenge.
It supplies candidates for direct checks without extending membership or the
management publication. The relay can carry protected packets while direct
checks run. A newly nominated direct path must survive the configured hold
and dwell times before replacing a healthy relay. An independently validated
alternative direct path needs a measured RTT improvement before renomination.
If the selected path is lost, a currently validated permitted alternative can
take over immediately.

Path status exposes the scoped path identity, source attachment, path
generation, datagram ceiling, observed RTT, probe health, pending recovery
age and selection reason. Unchanged paths retain their identity and evidence
across a new configuration generation. Withdrawal, expired consent or peer
authority prevents further transmission. The backend supplies the protected
datagrams and retains ownership of its session, so switching carriers requires
no change to the peer's inner cryptographic identity.

\`SelectedPath::datagram_capacity\` is the maximum protected datagram carried
by the current path. WireGuard's \`send_on_path\` subtracts its data framing
and caps padding at the resulting inner MTU without restarting the session.
It refuses a carrier that cannot carry the IPv6 minimum link MTU of 1280
bytes (RFC 8200 section 5). A packet exceeding the current inner MTU is
refused before encapsulation. For local, policy-admitted traffic, the packet
owner can use \`local_mtu_feedback\` to produce the IPv4 fragmentation-needed
signal (RFC 1191 section 4) or IPv6 Packet Too Big (RFC 4443 section 3.2).
The peer rejects unsupported fragments at packet-policy admission and does
not perform unchecked IP fragmentation. Oversized IPv4 packets without DF
are explicitly refused rather than generating a misleading DF error.

For optional mappings, inspect the selected protocol, last allocation
result and remaining lifetime. \`Unavailable\` contains the reason for the
last failure, even if a previously granted finite lease has time remaining.
The UPnP ownership journal survives a lost response and should be retained
until recovery confirms that the owned mapping no longer exists.

The isolated Linux discovery scenarios drive real UDP on source-bound sockets,
including destination-selected tunnel egresses, IPv6 privacy filtering,
authenticated path checks, changed mappings and independently paced activity.
The NAT fixtures read and inject actual IP packets at separate tunnel egresses.
They exercise full-cone, address-restricted and port-restricted hole punching
with encrypted WireGuard payload, and endpoint-dependent and outer CGNAT
mapping failures with bounded direct-check retries. These fixtures model the
translator behavior locally; deployment qualification on physical routers is
a separate observation.
The mapping tests use protocol fixtures and local gateway responses. No test
requires access to a user's router or a public STUN server.
`,sections:[{id:`direct-peer-discovery`,title:`Direct peer discovery`},{id:`gathering-and-maintenance`,title:`Gathering and maintenance`},{id:`authenticated-connectivity`,title:`Authenticated connectivity`},{id:`optional-router-mappings`,title:`Optional router mappings`},{id:`troubleshooting`,title:`Troubleshooting`},{id:`path-recovery`,title:`Path recovery`}]},{id:`docs/linux-peer.md`,title:`Linux endpoint installation`,html:`<h1 id="linux-endpoint-installation">Linux endpoint installation</h1>
<p>Install the <code>tetherloom</code> package from the signed repository described in
<a href="#guide/docs%2Fserver-installation.md">server installation</a>. It requires the matching
<code>tetherloom-netd</code> package. Management installation is independent of these
packages. The services are installed disabled.</p>
<p>The peer client and network helper are licensed under
<a href="#guide/LICENSE-APACHE">Apache-2.0</a>.</p>
<pre><code class="language-sh">sudo dnf install tetherloom
# On Ubuntu:
sudo apt install tetherloom
</code></pre>
<p>Create the peer's state directory under its dedicated system account and
enroll using the <a href="#guide/docs%2Fpeer-enrollment.md">headless enrollment instructions</a>.
The installed executable is <code>tetherloom-peer</code>; run its commands as the peer
account so the private identity remains readable by that account alone.</p>
<pre><code class="language-sh">sudo install -d -m 0700 -o tetherloom-peer -g tetherloom-peer /var/lib/tetherloom-peer
sudo -u tetherloom-peer tetherloom-peer keygen --key /var/lib/tetherloom-peer/identity
</code></pre>
<p>Use the same identity path for <code>begin</code> and <code>finish</code>. Supply the setup key
through standard input, and keep the enrollment handle in the state directory.
The owner configures endpoint resources and grants in management before traffic
can pass.</p>
<p>Edit <code>/etc/tetherloom/peer.toml</code> to specify the HTTPS management origin, the
actual local underlay interface and address, and the UDP port for direct
connectivity checks and WireGuard. For a private CA, set <code>ca_bundle</code> to its PEM
certificate bundle. The tunnel MTU defaults to 1280 when omitted. Set <code>mtu</code>
explicitly to override it. The runtime reports known carrier limits to the
local network stack without changing the configured interface MTU. Choose <code>direct</code>,
<code>relay</code>, or <code>direct_and_relay</code> for <code>carrier</code>. Relay use requires an explicitly
configured relay endpoint and trust root. With both carriers enabled, a
validated direct path takes priority immediately, independent of MTU. Relay
carries traffic only while no permitted direct path is validated. For example:</p>
<pre><code class="language-toml">carrier = &quot;relay&quot;
routes = &quot;all_granted&quot;

[relay]
address = &quot;192.0.2.20:4433&quot;
server_name = &quot;relay.example.com&quot;
ca_bundle = &quot;/etc/ssl/certs/relay-ca.pem&quot;
</code></pre>
<p><code>routes = &quot;all_granted&quot;</code> selects the currently granted endpoint resources,
choosing a live authorized provider by stable peer ID. To select individual
providers explicitly, use an array of tables containing <code>resource</code> and
<code>provider</code> UUIDs instead. A withdrawn or expired selection is no longer
admitted, and its previously protected destination stays inside the profile.</p>
<p>For direct connectivity across NAT, supply the operator's STUN endpoints in
<code>stun_servers</code>, an array of socket addresses. The runtime probes from its
actual transport socket, refreshes observations, and publishes changed or
renewed candidates through the authenticated channel. An empty array keeps
host candidates and any explicitly enabled relay carrier.</p>
<p>When management is unreachable, peers with still-valid authority can exchange
current check-only candidates through their authenticated relay. The receiving
peer validates the replacement path before carrying traffic over it. Discovery
and path recovery do not renew the cached authorization deadline.</p>
<p>The relay must admit the enrolled identities under its own authority, as
described in <a href="#guide/docs%2Frelay.md">relay operation</a>. For private DNS aliases, set
<code>private_dns</code> to the corresponding private zones and <code>dns_port</code> to an
unprivileged local listener port. The helper supplies these split zones to
systemd-resolved with the actual listener endpoint.
<code>dns_services</code> can explicitly assign private names to selected resources, as
an array of tables containing <code>name</code> and <code>resource</code> (the resource UUID).</p>
<pre><code class="language-sh">sudo systemctl enable --now tetherloom-peer
sudo -u tetherloom-peer tetherloom-peer runtime-status --socket /run/tetherloom-peer/peer.sock
sudo journalctl -u tetherloom-peer -u tetherloom-netd
</code></pre>
<p>The helper starts before host networking to recover the last leak guard. The
peer connects to management, installs verified snapshots, and carries packets
through the permitted authenticated WireGuard path. Its local process has no
network administration capability. A peer service restart preserves the
helper's guard. An offline peer may use its previously verified configuration
only until its lease expires. Withdrawn grants stop admitting packets.</p>
<p>The runtime status reports whether the management configuration channel is
<code>connecting</code>, <code>connected</code>, or <code>disconnected</code>, independently of whether a
finite configuration is applied. It also includes the selected carrier, path generation, selection
reason, pending discovery age and time until the next eligible discovery attempt.
The two durations are in milliseconds. A missing duration is reported as <code>null</code>;
zero time until the next attempt means it is already eligible.</p>
<p>Status also contains a local observation context with Network, observer, process
instance, configuration generation and authority/monotonic time. Selected paths
carry the actual attachment and path generation, underlay endpoints, evidence
age and remaining validity. Direct connectivity samples count the most recent
32 transmissions and responses within the observed window. An unanswered
transmission may still be in flight. Only an unambiguous response contributes
RTT, and older RTT samples retain their measurement age. Relay peer announcement
RTT measures the exchange via the relay, including its framing and processing.</p>
<p>The protection section reports a negotiated WireGuard key awaiting activation
separately from the current data key. Missing or expired evidence yields a null
key. Reading status does not start a handshake or send additional probes.</p>
<p>Traffic counts cover successfully admitted inner IP packets and their protected
datagrams, in each direction and within one path generation. The counters exclude
diagnostic traffic, handshake traffic and rejected application packets. Physical
wire bytes, remote application delivery and video results remain unknown; these
cannot be inferred from local packet acceptance. A path or configuration change
starts a new observation window. Data received without a current attributable
path is reported separately. The projection retains at most 128 direct check
and 128 admitted flow samples, with explicit truncation flags, and a 4 MiB output
ceiling. No packet-level disk writes or periodic telemetry probing occur.</p>
<h2 id="active-peer-mtu-diagnostics">Active peer MTU diagnostics</h2>
<p>To enable an on-demand measurement, configure a dedicated local socket and
the enrolled peer IDs permitted to participate. Both endpoints must explicitly
permit each other and have an authenticated, authorized path.</p>
<pre><code class="language-toml">[diagnostics]
socket = &quot;/run/tetherloom-peer/diagnostic.sock&quot;
peers = [&quot;00000000-0000-0000-0000-000000000001&quot;]
</code></pre>
<p>Replace the example UUID with the actual remote peer ID. Run the measurement
as the peer account, choosing the packet sizes and workload to compare.</p>
<pre><code class="language-sh">sudo -u tetherloom-peer tetherloom-peer diagnose-mtu \\
  --socket /run/tetherloom-peer/diagnostic.sock --peer PEER_ID \\
  --mtu 1280 --mtu 1400 --workload both --bytes 262144 --seconds 2
</code></pre>
<p>The JSON report includes directional positive size evidence, unanswered probes,
round-trip timing, TCP and UDP synthetic echo goodput and echo RTT, and packet
delivery in each direction during each workload. Packets missing at the
receiver cutoff may be lost or late; an absent receiver summary leaves the
corresponding count unknown. UDP additionally reports unmatched echoes. The
confirmed inner MTU is a measured lower bound, with the corresponding outer
IP packet size for direct paths. Repeated large-packet failures
alongside successful smaller probes suggest a size limit without establishing
an exact path MTU. The workload uses an isolated IP stack inside the encrypted
diagnostic envelope, so its payload capacity includes that envelope's overhead.
The recommendation compares the selected workloads at bidirectionally confirmed
sizes. A changed path invalidates the measurement. Cancel with Ctrl-C.</p>
<p>Measurements never change the interface MTU, select another carrier, or run
automatically at connection establishment. Apply a recommended MTU explicitly
in the peer configuration if appropriate for the intended workload.</p>
<h2 id="local-doctor-and-support-bundle">Local doctor and support bundle</h2>
<p>Inspect the selected peer profile even when the management connection is down.
Run the command as the peer account, using the same configuration as the service.</p>
<pre><code class="language-sh">sudo -u tetherloom-peer tetherloom-peer doctor --config /etc/tetherloom/peer.toml
</code></pre>
<p>The report distinguishes the local runtime and management connection, the
helper's observed route and DNS configuration, and current path and key
evidence. A disconnected management channel can coexist with valid local
authority. A diverted route, fail-closed guard or unavailable resolver has a
separate result. Missing evidence is reported as unknown or unavailable.</p>
<p>For an active check, select the UUID of an endpoint resource in the current
applied plan. The doctor checks at most two address families, uses the selected
provider and exact configured service port, and binds TCP to the profile's
tunnel. It queries only the profile's local private resolver for an existing
name of that resource. Each active check has a two-second deadline. A successful
TCP connection establishes listener reachability without sending application
data. UDP service health requires an application-specific response and is
reported as not applicable here. A timeout does not establish a policy denial
or remote service failure. Cancellation with Ctrl-C stops pending checks.</p>
<pre><code class="language-sh">sudo -u tetherloom-peer tetherloom-peer doctor \\
  --config /etc/tetherloom/peer.toml --resource RESOURCE_ID \\
  --output /var/lib/tetherloom-peer/support.json
</code></pre>
<p>The optional output is a new, owner-readable redacted JSON file. It contains
the observed generation, time, coverage, bounded check results and aggregate
path state. It excludes peer and Network identifiers, endpoint addresses,
private names, credentials, raw logs and packet payloads. The file is never
uploaded automatically, and an existing destination is refused before probing.
Review the file before sharing it. The local doctor leaves network configuration
and unrelated profiles alone. Packet capture is a separate explicit capability.</p>
<p>To deliberately disconnect and release the network plan, stop the peer,
inspect the helper status as the peer account, and tear down the reported
generation before disabling the helper.</p>
<pre><code class="language-sh">sudo systemctl stop tetherloom-peer
sudo -u tetherloom-peer tetherloom-netd status --socket /run/tetherloom-netd/netd.sock
sudo -u tetherloom-peer tetherloom-netd teardown --socket /run/tetherloom-netd/netd.sock --generation GENERATION
sudo systemctl disable --now tetherloom-peer tetherloom-netd
</code></pre>
<p><code>tetherloom-netd release --socket /run/tetherloom-netd/netd.sock</code> obtains the
current generation and releases that plan. The native package removal hook
uses it after stopping the peer and before removing the helper executable.</p>
<p>Keep the state directory when upgrading or reinstalling. The identity belongs
to the enrolled device. Removing it is an explicit enrollment lifecycle action.</p>
`,text:`# Linux endpoint installation

Install the \`tetherloom\` package from the signed repository described in
[server installation](server-installation.md). It requires the matching
\`tetherloom-netd\` package. Management installation is independent of these
packages. The services are installed disabled.

The peer client and network helper are licensed under
[Apache-2.0](../LICENSE-APACHE).

\`\`\`sh
sudo dnf install tetherloom
# On Ubuntu:
sudo apt install tetherloom
\`\`\`

Create the peer's state directory under its dedicated system account and
enroll using the [headless enrollment instructions](peer-enrollment.md).
The installed executable is \`tetherloom-peer\`; run its commands as the peer
account so the private identity remains readable by that account alone.

\`\`\`sh
sudo install -d -m 0700 -o tetherloom-peer -g tetherloom-peer /var/lib/tetherloom-peer
sudo -u tetherloom-peer tetherloom-peer keygen --key /var/lib/tetherloom-peer/identity
\`\`\`

Use the same identity path for \`begin\` and \`finish\`. Supply the setup key
through standard input, and keep the enrollment handle in the state directory.
The owner configures endpoint resources and grants in management before traffic
can pass.

Edit \`/etc/tetherloom/peer.toml\` to specify the HTTPS management origin, the
actual local underlay interface and address, and the UDP port for direct
connectivity checks and WireGuard. For a private CA, set \`ca_bundle\` to its PEM
certificate bundle. The tunnel MTU defaults to 1280 when omitted. Set \`mtu\`
explicitly to override it. The runtime reports known carrier limits to the
local network stack without changing the configured interface MTU. Choose \`direct\`,
\`relay\`, or \`direct_and_relay\` for \`carrier\`. Relay use requires an explicitly
configured relay endpoint and trust root. With both carriers enabled, a
validated direct path takes priority immediately, independent of MTU. Relay
carries traffic only while no permitted direct path is validated. For example:

\`\`\`toml
carrier = "relay"
routes = "all_granted"

[relay]
address = "192.0.2.20:4433"
server_name = "relay.example.com"
ca_bundle = "/etc/ssl/certs/relay-ca.pem"
\`\`\`

\`routes = "all_granted"\` selects the currently granted endpoint resources,
choosing a live authorized provider by stable peer ID. To select individual
providers explicitly, use an array of tables containing \`resource\` and
\`provider\` UUIDs instead. A withdrawn or expired selection is no longer
admitted, and its previously protected destination stays inside the profile.

For direct connectivity across NAT, supply the operator's STUN endpoints in
\`stun_servers\`, an array of socket addresses. The runtime probes from its
actual transport socket, refreshes observations, and publishes changed or
renewed candidates through the authenticated channel. An empty array keeps
host candidates and any explicitly enabled relay carrier.

When management is unreachable, peers with still-valid authority can exchange
current check-only candidates through their authenticated relay. The receiving
peer validates the replacement path before carrying traffic over it. Discovery
and path recovery do not renew the cached authorization deadline.

The relay must admit the enrolled identities under its own authority, as
described in [relay operation](relay.md). For private DNS aliases, set
\`private_dns\` to the corresponding private zones and \`dns_port\` to an
unprivileged local listener port. The helper supplies these split zones to
systemd-resolved with the actual listener endpoint.
\`dns_services\` can explicitly assign private names to selected resources, as
an array of tables containing \`name\` and \`resource\` (the resource UUID).

\`\`\`sh
sudo systemctl enable --now tetherloom-peer
sudo -u tetherloom-peer tetherloom-peer runtime-status --socket /run/tetherloom-peer/peer.sock
sudo journalctl -u tetherloom-peer -u tetherloom-netd
\`\`\`

The helper starts before host networking to recover the last leak guard. The
peer connects to management, installs verified snapshots, and carries packets
through the permitted authenticated WireGuard path. Its local process has no
network administration capability. A peer service restart preserves the
helper's guard. An offline peer may use its previously verified configuration
only until its lease expires. Withdrawn grants stop admitting packets.

The runtime status reports whether the management configuration channel is
\`connecting\`, \`connected\`, or \`disconnected\`, independently of whether a
finite configuration is applied. It also includes the selected carrier, path generation, selection
reason, pending discovery age and time until the next eligible discovery attempt.
The two durations are in milliseconds. A missing duration is reported as \`null\`;
zero time until the next attempt means it is already eligible.

Status also contains a local observation context with Network, observer, process
instance, configuration generation and authority/monotonic time. Selected paths
carry the actual attachment and path generation, underlay endpoints, evidence
age and remaining validity. Direct connectivity samples count the most recent
32 transmissions and responses within the observed window. An unanswered
transmission may still be in flight. Only an unambiguous response contributes
RTT, and older RTT samples retain their measurement age. Relay peer announcement
RTT measures the exchange via the relay, including its framing and processing.

The protection section reports a negotiated WireGuard key awaiting activation
separately from the current data key. Missing or expired evidence yields a null
key. Reading status does not start a handshake or send additional probes.

Traffic counts cover successfully admitted inner IP packets and their protected
datagrams, in each direction and within one path generation. The counters exclude
diagnostic traffic, handshake traffic and rejected application packets. Physical
wire bytes, remote application delivery and video results remain unknown; these
cannot be inferred from local packet acceptance. A path or configuration change
starts a new observation window. Data received without a current attributable
path is reported separately. The projection retains at most 128 direct check
and 128 admitted flow samples, with explicit truncation flags, and a 4 MiB output
ceiling. No packet-level disk writes or periodic telemetry probing occur.

## Active peer MTU diagnostics

To enable an on-demand measurement, configure a dedicated local socket and
the enrolled peer IDs permitted to participate. Both endpoints must explicitly
permit each other and have an authenticated, authorized path.

\`\`\`toml
[diagnostics]
socket = "/run/tetherloom-peer/diagnostic.sock"
peers = ["00000000-0000-0000-0000-000000000001"]
\`\`\`

Replace the example UUID with the actual remote peer ID. Run the measurement
as the peer account, choosing the packet sizes and workload to compare.

\`\`\`sh
sudo -u tetherloom-peer tetherloom-peer diagnose-mtu \\
  --socket /run/tetherloom-peer/diagnostic.sock --peer PEER_ID \\
  --mtu 1280 --mtu 1400 --workload both --bytes 262144 --seconds 2
\`\`\`

The JSON report includes directional positive size evidence, unanswered probes,
round-trip timing, TCP and UDP synthetic echo goodput and echo RTT, and packet
delivery in each direction during each workload. Packets missing at the
receiver cutoff may be lost or late; an absent receiver summary leaves the
corresponding count unknown. UDP additionally reports unmatched echoes. The
confirmed inner MTU is a measured lower bound, with the corresponding outer
IP packet size for direct paths. Repeated large-packet failures
alongside successful smaller probes suggest a size limit without establishing
an exact path MTU. The workload uses an isolated IP stack inside the encrypted
diagnostic envelope, so its payload capacity includes that envelope's overhead.
The recommendation compares the selected workloads at bidirectionally confirmed
sizes. A changed path invalidates the measurement. Cancel with Ctrl-C.

Measurements never change the interface MTU, select another carrier, or run
automatically at connection establishment. Apply a recommended MTU explicitly
in the peer configuration if appropriate for the intended workload.

## Local doctor and support bundle

Inspect the selected peer profile even when the management connection is down.
Run the command as the peer account, using the same configuration as the service.

\`\`\`sh
sudo -u tetherloom-peer tetherloom-peer doctor --config /etc/tetherloom/peer.toml
\`\`\`

The report distinguishes the local runtime and management connection, the
helper's observed route and DNS configuration, and current path and key
evidence. A disconnected management channel can coexist with valid local
authority. A diverted route, fail-closed guard or unavailable resolver has a
separate result. Missing evidence is reported as unknown or unavailable.

For an active check, select the UUID of an endpoint resource in the current
applied plan. The doctor checks at most two address families, uses the selected
provider and exact configured service port, and binds TCP to the profile's
tunnel. It queries only the profile's local private resolver for an existing
name of that resource. Each active check has a two-second deadline. A successful
TCP connection establishes listener reachability without sending application
data. UDP service health requires an application-specific response and is
reported as not applicable here. A timeout does not establish a policy denial
or remote service failure. Cancellation with Ctrl-C stops pending checks.

\`\`\`sh
sudo -u tetherloom-peer tetherloom-peer doctor \\
  --config /etc/tetherloom/peer.toml --resource RESOURCE_ID \\
  --output /var/lib/tetherloom-peer/support.json
\`\`\`

The optional output is a new, owner-readable redacted JSON file. It contains
the observed generation, time, coverage, bounded check results and aggregate
path state. It excludes peer and Network identifiers, endpoint addresses,
private names, credentials, raw logs and packet payloads. The file is never
uploaded automatically, and an existing destination is refused before probing.
Review the file before sharing it. The local doctor leaves network configuration
and unrelated profiles alone. Packet capture is a separate explicit capability.

To deliberately disconnect and release the network plan, stop the peer,
inspect the helper status as the peer account, and tear down the reported
generation before disabling the helper.

\`\`\`sh
sudo systemctl stop tetherloom-peer
sudo -u tetherloom-peer tetherloom-netd status --socket /run/tetherloom-netd/netd.sock
sudo -u tetherloom-peer tetherloom-netd teardown --socket /run/tetherloom-netd/netd.sock --generation GENERATION
sudo systemctl disable --now tetherloom-peer tetherloom-netd
\`\`\`

\`tetherloom-netd release --socket /run/tetherloom-netd/netd.sock\` obtains the
current generation and releases that plan. The native package removal hook
uses it after stopping the peer and before removing the helper executable.

Keep the state directory when upgrading or reinstalling. The identity belongs
to the enrolled device. Removing it is an explicit enrollment lifecycle action.
`,sections:[{id:`linux-endpoint-installation`,title:`Linux endpoint installation`},{id:`active-peer-mtu-diagnostics`,title:`Active peer MTU diagnostics`},{id:`local-doctor-and-support-bundle`,title:`Local doctor and support bundle`}]},{id:`docs/network-helper.md`,title:`Network helper of a peer`,html:`<h1 id="network-helper-of-a-peer">Network helper of a peer</h1>
<p><code>tetherloom-netd</code> is the only part of a Linux peer that may change the host's
network. It holds <code>CAP_NET_ADMIN</code> and nothing else, parses nothing from the
network, and applies the host network plan a peer runtime sends over a Unix
socket: a tunnel interface, its addresses and MTU, routes through it,
per-link DNS through systemd-resolved, and a leak guard. The runtime receives
the tunnel's file descriptor and holds no privilege.</p>
<pre><code class="language-sh">tetherloom-netd run --config /etc/tetherloom/netd.toml
tetherloom-netd status --socket /run/tetherloom-netd/netd.sock
tetherloom-netd apply --socket /run/tetherloom-netd/netd.sock --plan plan.json
tetherloom-netd teardown --socket /run/tetherloom-netd/netd.sock --generation 3
</code></pre>
<p><code>apply</code> holds the tunnel it receives until its standard input closes; each
line read meanwhile names a newer plan, sent with the tunnel's descriptor.</p>
<h2 id="runtime-plan-application">Runtime plan application</h2>
<p><code>tetherloom-plan::ProfilePlan::compile</code> consumes the current addressed peer
configuration, its verified lease, and explicit local resource/provider
selections. It derives host addresses from membership and route destinations
from the selected grants, keeping resource and provider provenance alongside
the semantic <code>Plan</code>. An expired lease or provider, an ungranted resource,
ambiguous equal-prefix providers and an exit resource in a split plan are
refused before host changes. Multiple services using the same provider and
prefix share the kernel route. The runtime still evaluates packet and service
grants in the data plane. Local DNS servers must be reachable through the
resulting plan; the private DNS consumer supplies its selected zones and
resolvers.</p>
<p><code>ProfilePlan::compile_with_dns</code> prepares a host plan and its <code>ProfileDns</code>
resolver from one verified configuration. The resolver handles the profile's private
peer aliases and explicitly named service resources from the same verified
configuration and plan. Local answers have a zero TTL so an external cache
cannot retain a withdrawn alias. Each profile supplies its own private and
forwarded zones, ordered search domains, resolver views, optional default
upstream and bounded cache policy. The longest matching DNS label suffix
selects a zone. An unavailable private upstream returns SERVFAIL and keeps its
zone assignment; the default upstream handles only unmatched names.</p>
<p>The runtime binds each upstream exchange to its selected network or connector
view, supplies an unpredictable DNS transaction ID and verifies the response
source. It uses the same view for UDP and TCP, including truncated replies.
<code>ProfileDns::complete</code> checks the current plan generation, authority and view
before accepting the reply. Positive TTL and SOA-based negative cache lifetime
are capped by policy and remaining authority. Replacing the plan or resolver
view discards its cache and fences outstanding replies. <code>encode_response</code>
respects the caller's UDP payload or TCP frame limit. The DNS core is independent
of the host resolver and the operating-system network adapter.</p>
<p>For packet routing, <code>ProfilePlan::select_route</code> considers only the destinations
of selected resources in the packet's address family. The caller supplies
resource eligibility and explicit priority. The most specific eligible prefix
wins; equal priorities use stable resource/provider identity. An absent
eligible route has no implicit direct-uplink destination. An IPv4-only
selection does not supply an IPv6 route.</p>
<p>The unprivileged runtime uses <code>tetherloom_netplan::protocol::unix::Client</code>
with the <code>unix</code> feature to submit checked plans over the helper's socket.
It receives a TUN descriptor on a newly applied plan, or retains the existing
descriptor when the helper confirms an in-place update. Responses whose
generation or descriptor does not match the request are errors. An expired
configuration must be revalidated before compiling and submitting a new plan.
<code>ProfilePlan::current_plan</code> compares the prepared plan with the current
verified lease and checks its earliest authority deadline at activation.
The helper's journal and guard remain responsible for owned-object recovery.</p>
<p>The semantic plan and protocol types support <code>no_std</code> with <code>alloc</code>. The Unix
transport supplies descriptor transfer, while the Linux helper composes a
route/firewall implementation with the systemd-resolved adapter. Resolver
changes use the same validated DNS plan and ownership journal.</p>
<ul>
<li>The helper's socket must sit in a directory only root or the helper's
account can change, and its journal directory (<code>state_directory</code>) must be
a directory (not a symlink) of the helper's own account that others
cannot write in. Above either, every directory must belong to root or the
helper's account and must not let others rename things in it (a
world-writable one only with the sticky bit, like <code>/tmp</code>), so no other
account can take their place; a socket another process still listens on
is never replaced. Symlinks on the way count too, both as written and
where they lead. The shipped unit's <code>RuntimeDirectory</code> and
<code>StateDirectory</code> meet this. A path that fails is refused at start with the path and the
owner it needs; the helper never recovers from a journal it reached
through such a path.</li>
<li>Inside a user namespace, root means root of that namespace. A directory
owned by an account the namespace does not map (the host's root
included) shows as the overflow uid (<code>/proc/sys/kernel/overflowuid</code>,
usually 65534) and is refused, since any unmapped account looks the same;
so is a <code>client_uid</code> equal to it, and a namespace <code>/proc</code> does not
describe. To run the helper in a container or another user namespace,
give it a socket and state path whose every directory is owned by root of
the namespace or by the helper's account (the state directory itself by
the helper's account): a private mount namespace with its own tmpfs root,
or volumes created and owned inside the namespace.
Making a directory world-writable does not help, and there is no option
that trusts the overflow uid.</li>
<li>The helper answers only the configured account (<code>client_user</code> or <code>client_uid</code>), as the
kernel reports the caller, and checks a plan whole before acting: no
default route, nothing in loopback, link-local or multicast space, bounded
lists.</li>
<li>It changes only its own objects. A route, interface or nftables table of
another program where the plan needs one is refused as a conflict, and so
is what the routing rules reach before the main table: a route in the
local table or a policy table that takes part of a plan network (a
<code>throw</code> route does not), or a rule that drops it. The rules are followed
as the kernel evaluates them: in order, with <code>goto</code> and each rule's own
destination selector. The helper's routes carry their own routing
protocol number (116) and its journal's tag as their metric, its table and
rules the same tag, so removal never touches anything else, even another
program using protocol 116.</li>
<li>The leak guard (an nftables table <code>inet tetherloom_&lt;interface&gt;</code>) drops
traffic for the plan's networks that would leave by any other interface,
and traffic to them that arrives by one. It goes in before the tunnel and
comes out after it. When the runtime exits, when a change fails part way,
when the helper restarts and after a reboot, the guard stays and the
plan's networks are dropped rather than sent by the host's default route,
until the runtime applies a plan again or tears it down. While no tunnel
carries the plan, the routing rules below stand beside the guard as well,
so a whole-ruleset flush (<code>nft flush ruleset</code>, a stop or reload of the
stock nftables service) never opens the networks; they come out when a
plan is applied.</li>
<li>On kernels 6.9 and later the guard table is owned by the helper's
netlink socket and kept when the helper exits: a ruleset flush leaves it,
and no other program can delete or change it. To remove it by hand, stop
the helper first (<code>teardown</code> removes it as well). On older kernels the
helper subscribes to nftables changes and puts a guard another program
removed or changed back at once (up to ten times in a row, then once
every few seconds).</li>
<li>If the guard cannot be put in place (no nftables in the kernel, the
<code>nf_tables</code> module blocked, or another program's table under its name),
the helper prohibits the plan's networks by routing rules instead
(<code>ip rule</code> priority 1, protocol 116, action <code>prohibit</code>): senders on this
host get &quot;Permission denied&quot;, forwarded packets an ICMP &quot;administratively
prohibited&quot;, and the rest of the host's traffic is untouched. While they
stand the tunnel cannot carry those networks either, so no plan is
applied until nftables works; then the guard goes in beside the rules,
which come out once a plan is applied. Recovery needs nothing from the operator beyond making nftables
usable (or removing the foreign table); the helper retries on every
request and never changes another program's table or rules.</li>
<li>The rules hold only if nothing is evaluated before them: any other
routing rule at priority 0 or 1 (besides the standard <code>local</code> lookup and
rules that only drop), or a route in the <code>local</code> table that sends part of
a plan network out of an interface, is a conflict. The helper then
reports the plan unguarded and leaves those objects alone; move the other
rule to a later priority to resolve it.</li>
<li>The guard drops only what would leave the host: traffic to an address of
this host (the tunnel's own included) is delivered locally, as usual.</li>
<li>A plan's DNS servers must lie in its routes or its address networks: the
servers are set for the tunnel's link alone, and one reached another way
is refused. When a newer plan drops DNS, the helper clears the servers and
domains it set and leaves the link's other resolver settings alone. What
it set belongs to one run of systemd-resolved: after a restart of the
resolver the helper sets what is missing again, and an equal entry
another program set first stays that program's.</li>
<li><code>status</code> reports <code>idle</code>, <code>active</code>, <code>diverted</code> (the plan is in place, but
routes or routing rules another program added since send part of its
networks elsewhere, where the guard drops that traffic; they are listed,
and the state clears once they are gone), <code>fail_closed</code> (the guard holds the
networks, with the routing rules beside it), <code>blocked</code> (routing rules
alone hold them), <code>releasing</code> (they are
closed, but the tunnel, routes or DNS of a failed plan are not all removed
yet) or <code>unguarded</code> (nothing could close them: they may leave by other
routes). A status the helper cannot back with a fresh check (the routing
check, or DNS the resolver lost and will not take back) is refused
rather than answered from older state. The helper serves in every state, so status and teardown are
always answered, and checks the host against its journal every few
seconds on its own: a guard a firewall reload removed is put back, and
networks that become closable are closed, without waiting for the
runtime. It reads the host's whole routing (rules and the tables they
reach) only when the kernel reports a route or rule change that may
concern the plan, so a host carrying a full Internet table is not read
every few seconds.</li>
<li>Every object is recorded in a journal before it is created, so after a
crash the helper removes exactly what it made.</li>
<li>Each plan has a generation, from 1 to 2^64 - 2 (the largest value would
leave no successor); a plan not newer than the newest accepted (a
torn-down one included) or a teardown of another generation is refused.
<code>status</code> reports that generation.</li>
</ul>
<p>A commented configuration is in <a href="#guide/deploy%2Fnetd.toml"><code>deploy/netd.toml</code></a>, the
unit in
<a href="#guide/deploy%2Fsystemd%2Ftetherloom-netd.service"><code>deploy/systemd/tetherloom-netd.service</code></a>,
the account in
<a href="#guide/deploy%2Fsysusers.d%2Ftetherloom-netd.conf"><code>deploy/sysusers.d/tetherloom-netd.conf</code></a>
and the polkit rule that lets it program systemd-resolved in
<a href="#guide/deploy%2Fpolkit%2F50-tetherloom-netd.rules"><code>deploy/polkit/50-tetherloom-netd.rules</code></a>.
A plan with DNS needs systemd-resolved; without it such a plan is refused as
unsupported.</p>
`,text:`# Network helper of a peer

\`tetherloom-netd\` is the only part of a Linux peer that may change the host's
network. It holds \`CAP_NET_ADMIN\` and nothing else, parses nothing from the
network, and applies the host network plan a peer runtime sends over a Unix
socket: a tunnel interface, its addresses and MTU, routes through it,
per-link DNS through systemd-resolved, and a leak guard. The runtime receives
the tunnel's file descriptor and holds no privilege.

\`\`\`sh
tetherloom-netd run --config /etc/tetherloom/netd.toml
tetherloom-netd status --socket /run/tetherloom-netd/netd.sock
tetherloom-netd apply --socket /run/tetherloom-netd/netd.sock --plan plan.json
tetherloom-netd teardown --socket /run/tetherloom-netd/netd.sock --generation 3
\`\`\`

\`apply\` holds the tunnel it receives until its standard input closes; each
line read meanwhile names a newer plan, sent with the tunnel's descriptor.

## Runtime plan application

\`tetherloom-plan::ProfilePlan::compile\` consumes the current addressed peer
configuration, its verified lease, and explicit local resource/provider
selections. It derives host addresses from membership and route destinations
from the selected grants, keeping resource and provider provenance alongside
the semantic \`Plan\`. An expired lease or provider, an ungranted resource,
ambiguous equal-prefix providers and an exit resource in a split plan are
refused before host changes. Multiple services using the same provider and
prefix share the kernel route. The runtime still evaluates packet and service
grants in the data plane. Local DNS servers must be reachable through the
resulting plan; the private DNS consumer supplies its selected zones and
resolvers.

\`ProfilePlan::compile_with_dns\` prepares a host plan and its \`ProfileDns\`
resolver from one verified configuration. The resolver handles the profile's private
peer aliases and explicitly named service resources from the same verified
configuration and plan. Local answers have a zero TTL so an external cache
cannot retain a withdrawn alias. Each profile supplies its own private and
forwarded zones, ordered search domains, resolver views, optional default
upstream and bounded cache policy. The longest matching DNS label suffix
selects a zone. An unavailable private upstream returns SERVFAIL and keeps its
zone assignment; the default upstream handles only unmatched names.

The runtime binds each upstream exchange to its selected network or connector
view, supplies an unpredictable DNS transaction ID and verifies the response
source. It uses the same view for UDP and TCP, including truncated replies.
\`ProfileDns::complete\` checks the current plan generation, authority and view
before accepting the reply. Positive TTL and SOA-based negative cache lifetime
are capped by policy and remaining authority. Replacing the plan or resolver
view discards its cache and fences outstanding replies. \`encode_response\`
respects the caller's UDP payload or TCP frame limit. The DNS core is independent
of the host resolver and the operating-system network adapter.

For packet routing, \`ProfilePlan::select_route\` considers only the destinations
of selected resources in the packet's address family. The caller supplies
resource eligibility and explicit priority. The most specific eligible prefix
wins; equal priorities use stable resource/provider identity. An absent
eligible route has no implicit direct-uplink destination. An IPv4-only
selection does not supply an IPv6 route.

The unprivileged runtime uses \`tetherloom_netplan::protocol::unix::Client\`
with the \`unix\` feature to submit checked plans over the helper's socket.
It receives a TUN descriptor on a newly applied plan, or retains the existing
descriptor when the helper confirms an in-place update. Responses whose
generation or descriptor does not match the request are errors. An expired
configuration must be revalidated before compiling and submitting a new plan.
\`ProfilePlan::current_plan\` compares the prepared plan with the current
verified lease and checks its earliest authority deadline at activation.
The helper's journal and guard remain responsible for owned-object recovery.

The semantic plan and protocol types support \`no_std\` with \`alloc\`. The Unix
transport supplies descriptor transfer, while the Linux helper composes a
route/firewall implementation with the systemd-resolved adapter. Resolver
changes use the same validated DNS plan and ownership journal.

- The helper's socket must sit in a directory only root or the helper's
  account can change, and its journal directory (\`state_directory\`) must be
  a directory (not a symlink) of the helper's own account that others
  cannot write in. Above either, every directory must belong to root or the
  helper's account and must not let others rename things in it (a
  world-writable one only with the sticky bit, like \`/tmp\`), so no other
  account can take their place; a socket another process still listens on
  is never replaced. Symlinks on the way count too, both as written and
  where they lead. The shipped unit's \`RuntimeDirectory\` and
  \`StateDirectory\` meet this. A path that fails is refused at start with the path and the
  owner it needs; the helper never recovers from a journal it reached
  through such a path.
- Inside a user namespace, root means root of that namespace. A directory
  owned by an account the namespace does not map (the host's root
  included) shows as the overflow uid (\`/proc/sys/kernel/overflowuid\`,
  usually 65534) and is refused, since any unmapped account looks the same;
  so is a \`client_uid\` equal to it, and a namespace \`/proc\` does not
  describe. To run the helper in a container or another user namespace,
  give it a socket and state path whose every directory is owned by root of
  the namespace or by the helper's account (the state directory itself by
  the helper's account): a private mount namespace with its own tmpfs root,
  or volumes created and owned inside the namespace.
  Making a directory world-writable does not help, and there is no option
  that trusts the overflow uid.
- The helper answers only the configured account (\`client_user\` or \`client_uid\`), as the
  kernel reports the caller, and checks a plan whole before acting: no
  default route, nothing in loopback, link-local or multicast space, bounded
  lists.
- It changes only its own objects. A route, interface or nftables table of
  another program where the plan needs one is refused as a conflict, and so
  is what the routing rules reach before the main table: a route in the
  local table or a policy table that takes part of a plan network (a
  \`throw\` route does not), or a rule that drops it. The rules are followed
  as the kernel evaluates them: in order, with \`goto\` and each rule's own
  destination selector. The helper's routes carry their own routing
  protocol number (116) and its journal's tag as their metric, its table and
  rules the same tag, so removal never touches anything else, even another
  program using protocol 116.
- The leak guard (an nftables table \`inet tetherloom_<interface>\`) drops
  traffic for the plan's networks that would leave by any other interface,
  and traffic to them that arrives by one. It goes in before the tunnel and
  comes out after it. When the runtime exits, when a change fails part way,
  when the helper restarts and after a reboot, the guard stays and the
  plan's networks are dropped rather than sent by the host's default route,
  until the runtime applies a plan again or tears it down. While no tunnel
  carries the plan, the routing rules below stand beside the guard as well,
  so a whole-ruleset flush (\`nft flush ruleset\`, a stop or reload of the
  stock nftables service) never opens the networks; they come out when a
  plan is applied.
- On kernels 6.9 and later the guard table is owned by the helper's
  netlink socket and kept when the helper exits: a ruleset flush leaves it,
  and no other program can delete or change it. To remove it by hand, stop
  the helper first (\`teardown\` removes it as well). On older kernels the
  helper subscribes to nftables changes and puts a guard another program
  removed or changed back at once (up to ten times in a row, then once
  every few seconds).
- If the guard cannot be put in place (no nftables in the kernel, the
  \`nf_tables\` module blocked, or another program's table under its name),
  the helper prohibits the plan's networks by routing rules instead
  (\`ip rule\` priority 1, protocol 116, action \`prohibit\`): senders on this
  host get "Permission denied", forwarded packets an ICMP "administratively
  prohibited", and the rest of the host's traffic is untouched. While they
  stand the tunnel cannot carry those networks either, so no plan is
  applied until nftables works; then the guard goes in beside the rules,
  which come out once a plan is applied. Recovery needs nothing from the operator beyond making nftables
  usable (or removing the foreign table); the helper retries on every
  request and never changes another program's table or rules.
- The rules hold only if nothing is evaluated before them: any other
  routing rule at priority 0 or 1 (besides the standard \`local\` lookup and
  rules that only drop), or a route in the \`local\` table that sends part of
  a plan network out of an interface, is a conflict. The helper then
  reports the plan unguarded and leaves those objects alone; move the other
  rule to a later priority to resolve it.
- The guard drops only what would leave the host: traffic to an address of
  this host (the tunnel's own included) is delivered locally, as usual.
- A plan's DNS servers must lie in its routes or its address networks: the
  servers are set for the tunnel's link alone, and one reached another way
  is refused. When a newer plan drops DNS, the helper clears the servers and
  domains it set and leaves the link's other resolver settings alone. What
  it set belongs to one run of systemd-resolved: after a restart of the
  resolver the helper sets what is missing again, and an equal entry
  another program set first stays that program's.
- \`status\` reports \`idle\`, \`active\`, \`diverted\` (the plan is in place, but
  routes or routing rules another program added since send part of its
  networks elsewhere, where the guard drops that traffic; they are listed,
  and the state clears once they are gone), \`fail_closed\` (the guard holds the
  networks, with the routing rules beside it), \`blocked\` (routing rules
  alone hold them), \`releasing\` (they are
  closed, but the tunnel, routes or DNS of a failed plan are not all removed
  yet) or \`unguarded\` (nothing could close them: they may leave by other
  routes). A status the helper cannot back with a fresh check (the routing
  check, or DNS the resolver lost and will not take back) is refused
  rather than answered from older state. The helper serves in every state, so status and teardown are
  always answered, and checks the host against its journal every few
  seconds on its own: a guard a firewall reload removed is put back, and
  networks that become closable are closed, without waiting for the
  runtime. It reads the host's whole routing (rules and the tables they
  reach) only when the kernel reports a route or rule change that may
  concern the plan, so a host carrying a full Internet table is not read
  every few seconds.
- Every object is recorded in a journal before it is created, so after a
  crash the helper removes exactly what it made.
- Each plan has a generation, from 1 to 2^64 - 2 (the largest value would
  leave no successor); a plan not newer than the newest accepted (a
  torn-down one included) or a teardown of another generation is refused.
  \`status\` reports that generation.

A commented configuration is in [\`deploy/netd.toml\`](../deploy/netd.toml), the
unit in
[\`deploy/systemd/tetherloom-netd.service\`](../deploy/systemd/tetherloom-netd.service),
the account in
[\`deploy/sysusers.d/tetherloom-netd.conf\`](../deploy/sysusers.d/tetherloom-netd.conf)
and the polkit rule that lets it program systemd-resolved in
[\`deploy/polkit/50-tetherloom-netd.rules\`](../deploy/polkit/50-tetherloom-netd.rules).
A plan with DNS needs systemd-resolved; without it such a plan is refused as
unsupported.
`,sections:[{id:`network-helper-of-a-peer`,title:`Network helper of a peer`},{id:`runtime-plan-application`,title:`Runtime plan application`}]},{id:`docs/network-management.md`,title:`Network management API and CLI`,html:`<h1 id="network-management-api-and-cli">Network management API and CLI</h1>
<p>The <a href="#guide/proto%2Ftetherloom%2Fmanagement%2Fv1%2Fnetwork.proto">Network service contract</a>
defines the API on the same configured HTTPS listener. Use an authenticated
owner session. The listener serves the generated OpenAPI schema at
<code>/openapi.json</code>. The first Network created during setup has no address pools
until its owner configures them. Creation and update require an explicit name
and nonoverlapping canonical IP prefixes. For example, an isolated Network
can use <code>100.64.10.0/24</code> and <code>fd12:3456:789a::/64</code>.</p>
<p>The <code>tetherloom-server network</code> CLI accepts the current authenticated session
from standard input as JSON with <code>cookie</code> (the HTTP Cookie header value)
and <code>csrf_token</code> (returned by <code>GET /v1/session</code>). Supply it from a trusted
authenticated client through a protected channel. Keep any local session file
private and remove it when finished. The CLI verifies the endpoint's TLS
certificate; use <code>--ca-bundle</code> for an explicitly trusted private CA.</p>
<pre><code class="language-sh">endpoint=https://setup.example.org

tetherloom-server network --endpoint &quot;$endpoint&quot; window &lt; session.json &gt; create.json
tetherloom-server network --endpoint &quot;$endpoint&quot; create \\
    --handle create.json --name office --address-pool 100.64.10.0/24 \\
    --address-pool fd12:3456:789a::/64 &lt; session.json

tetherloom-server network --endpoint &quot;$endpoint&quot; list --page-size 100 &lt; session.json
tetherloom-server network --endpoint &quot;$endpoint&quot; outcome --handle create.json &lt; session.json
</code></pre>
<p>Use the returned <code>network_id</code> to read a Network (<code>get NETWORK_ID</code>) or request
a Network-scoped handle (<code>window --network-id NETWORK_ID</code>). Submit <code>update</code>
with that handle and the complete replacement configuration. <code>delete --handle</code>
closes the Network's authority and preserves its recorded operation outcome.
A new operation requires a new handle; do not reuse a handle for a changed
request. Save it before submission. A lost response can be recovered with
<code>outcome</code> or by retrying the original mutation within its seven-day window.
An expired window cannot be submitted again; a retained outcome remains
readable. A revision mismatch requires reading the current state and forming
a new request explicitly. Completed API responses are JSON on stdout. A submitted
mutation with an interrupted or unavailable response reports
<code>{&quot;error&quot;:&quot;unavailable&quot;,&quot;reason&quot;:&quot;operation_outcome_unknown&quot;}</code> on stdout and
returns exit status 1. Keep the original handle and use its read-only outcome
command; an unavailable response is not evidence that the mutation failed.
Successful commands return status 0. Local input errors are reported on stderr
with a nonzero exit status before the mutation is sent.</p>
<p>Listing returns an opaque <code>next_cursor</code> when there is another page. Pass it
unchanged with <code>list --cursor</code>. The cursor is valid for up to ten minutes,
subject to the configured storage history retention. Pages use the original
snapshot. A collected snapshot requires a fresh list (<code>invalid_cursor</code>), and
changed current read authority also refuses continuation. A Network configuration
commit records the management intent and does
not establish traffic forwarding.</p>
<p>For adding devices to a configured Network, see <a href="#guide/docs%2Fpeer-enrollment.md">headless peer enrollment</a>.</p>
`,text:`# Network management API and CLI

The [Network service contract](../proto/tetherloom/management/v1/network.proto)
defines the API on the same configured HTTPS listener. Use an authenticated
owner session. The listener serves the generated OpenAPI schema at
\`/openapi.json\`. The first Network created during setup has no address pools
until its owner configures them. Creation and update require an explicit name
and nonoverlapping canonical IP prefixes. For example, an isolated Network
can use \`100.64.10.0/24\` and \`fd12:3456:789a::/64\`.

The \`tetherloom-server network\` CLI accepts the current authenticated session
from standard input as JSON with \`cookie\` (the HTTP Cookie header value)
and \`csrf_token\` (returned by \`GET /v1/session\`). Supply it from a trusted
authenticated client through a protected channel. Keep any local session file
private and remove it when finished. The CLI verifies the endpoint's TLS
certificate; use \`--ca-bundle\` for an explicitly trusted private CA.

\`\`\`sh
endpoint=https://setup.example.org

tetherloom-server network --endpoint "$endpoint" window < session.json > create.json
tetherloom-server network --endpoint "$endpoint" create \\
    --handle create.json --name office --address-pool 100.64.10.0/24 \\
    --address-pool fd12:3456:789a::/64 < session.json

tetherloom-server network --endpoint "$endpoint" list --page-size 100 < session.json
tetherloom-server network --endpoint "$endpoint" outcome --handle create.json < session.json
\`\`\`

Use the returned \`network_id\` to read a Network (\`get NETWORK_ID\`) or request
a Network-scoped handle (\`window --network-id NETWORK_ID\`). Submit \`update\`
with that handle and the complete replacement configuration. \`delete --handle\`
closes the Network's authority and preserves its recorded operation outcome.
A new operation requires a new handle; do not reuse a handle for a changed
request. Save it before submission. A lost response can be recovered with
\`outcome\` or by retrying the original mutation within its seven-day window.
An expired window cannot be submitted again; a retained outcome remains
readable. A revision mismatch requires reading the current state and forming
a new request explicitly. Completed API responses are JSON on stdout. A submitted
mutation with an interrupted or unavailable response reports
\`{"error":"unavailable","reason":"operation_outcome_unknown"}\` on stdout and
returns exit status 1. Keep the original handle and use its read-only outcome
command; an unavailable response is not evidence that the mutation failed.
Successful commands return status 0. Local input errors are reported on stderr
with a nonzero exit status before the mutation is sent.

Listing returns an opaque \`next_cursor\` when there is another page. Pass it
unchanged with \`list --cursor\`. The cursor is valid for up to ten minutes,
subject to the configured storage history retention. Pages use the original
snapshot. A collected snapshot requires a fresh list (\`invalid_cursor\`), and
changed current read authority also refuses continuation. A Network configuration
commit records the management intent and does
not establish traffic forwarding.

For adding devices to a configured Network, see [headless peer enrollment](peer-enrollment.md).
`,sections:[{id:`network-management-api-and-cli`,title:`Network management API and CLI`}]},{id:`docs/offline-authority.md`,title:`Offline authority and revocation`,html:`<h1 id="offline-authority-and-revocation">Offline authority and revocation</h1>
<p>An admitted peer can use only the authority previously issued to its identity
and key generation. Management's exclusive configuration deadline caps all
traffic, even when individual memberships or resource rules remain valid longer.
The earliest applicable membership, resource or required assurance deadline
can terminate access sooner.</p>
<p>The management lease policy provides configurable maximum ordinary and
privileged durations, initially two hours and five minutes respectively.
An issued deadline is absolute; it is limited further by all applicable
authority bounds. Receiving or replaying a configuration does not start a new
duration.</p>
<h2 id="signed-configuration-and-packet-enforcement">Signed configuration and packet enforcement</h2>
<p>Peer configuration deliveries carry the Network, recipient peer ID, recipient
key generation, policy epoch, configuration generation and expiry. The key
generation capability is mandatory for a peer delivery. A configuration signed
for a previous key cannot be prepared by a receiver admitted with a replacement
key. Application-instance audiences follow their separate binding contract.</p>
<p>The verified configuration installer receives a finite <code>PeerLease</code>. The
enforcement component checks its recipient and local generation before
admission, intersects its deadline with the current policy and refuses expired
configuration even without a new management message. Policy updates revoke
affected existing flows synchronously before the installer reports success.
Independent valid flows can continue. A replay of an applied configuration
cannot grant a later expiry without a new signed revision.</p>
<h2 id="time-and-restart">Time and restart</h2>
<p><code>LeaseClock</code> anchors authority time to a trustworthy wall reading and advances
it using elapsed runtime time that includes suspend. A backward or frozen wall
clock cannot extend the authority interval. An elapsed-clock reset makes it
unusable until recovery with trustworthy time. A persisted clock checkpoint
is a lower bound, not proof of elapsed time across reboot.</p>
<p>Restoring previously accepted configuration requires verified authority time,
the validated identity and key, and the persisted accepted revision and time
floor. A same-boot restart can use the authenticated elapsed-clock anchor. A
freshly created enforcement instance never restores old connection
state. Known peers may create new permitted flows within their existing
authority; an unknown peer requires new management admission. Expiry closes
both existing and new access without waiting for management.</p>
<p>An offline peer has no immediate evidence of a newly committed remote revoke.
The previously issued deadline bounds its authority; management can report
the revoke as applied only after the receiving enforcement point actually
applies it. See <a href="#guide/docs%2Fagent-configuration.md">agent configuration</a> for durable signed
snapshot recovery and delivery acknowledgements.</p>
<h2 id="restart-and-expiry-on-a-linux-endpoint">Restart and expiry on a Linux endpoint</h2>
<p>Start with an enrolled endpoint and an applied configuration. Record the
runtime status and its authority deadline before a planned maintenance
period on management:</p>
<pre><code class="language-sh">sudo -u tetherloom-peer tetherloom-peer runtime-status --socket /run/tetherloom-peer/peer.sock
sudo systemctl restart tetherloom-peer
sudo -u tetherloom-peer tetherloom-peer runtime-status --socket /run/tetherloom-peer/peer.sock
</code></pre>
<p>Keep the protected identity directory, accepted configuration and clock
state together. If management is unreachable, the same-boot restart can
accept the existing signed configuration only while its validated authority
is current. Reconnect to an already authorized peer and verify fresh
application traffic. A surviving connection and a successful new connection
are different observations.</p>
<p>When a previously unknown peer is needed, restore connectivity to management
and follow the <a href="#guide/docs%2Fpeer-enrollment.md">enrollment procedure</a>. Enrollment and
approval are independent of whether existing peers can still exchange traffic.
Never copy another endpoint's private identity or change the system clock
to extend an offline session.</p>
<p>After the issued deadline, the runtime closes the affected access. Inspect
the local status and <a href="#guide/docs%2Flinux-peer.md/local-doctor-and-support-bundle">doctor</a>
for the missing or expired authority, recover independently trusted time
where necessary, and reconnect to management for a current configuration.
A revoked peer or grant requires a current explicit authorization decision
by its owner. Do not recover it from an older client cache or server backup.</p>
`,text:`# Offline authority and revocation

An admitted peer can use only the authority previously issued to its identity
and key generation. Management's exclusive configuration deadline caps all
traffic, even when individual memberships or resource rules remain valid longer.
The earliest applicable membership, resource or required assurance deadline
can terminate access sooner.

The management lease policy provides configurable maximum ordinary and
privileged durations, initially two hours and five minutes respectively.
An issued deadline is absolute; it is limited further by all applicable
authority bounds. Receiving or replaying a configuration does not start a new
duration.

## Signed configuration and packet enforcement

Peer configuration deliveries carry the Network, recipient peer ID, recipient
key generation, policy epoch, configuration generation and expiry. The key
generation capability is mandatory for a peer delivery. A configuration signed
for a previous key cannot be prepared by a receiver admitted with a replacement
key. Application-instance audiences follow their separate binding contract.

The verified configuration installer receives a finite \`PeerLease\`. The
enforcement component checks its recipient and local generation before
admission, intersects its deadline with the current policy and refuses expired
configuration even without a new management message. Policy updates revoke
affected existing flows synchronously before the installer reports success.
Independent valid flows can continue. A replay of an applied configuration
cannot grant a later expiry without a new signed revision.

## Time and restart

\`LeaseClock\` anchors authority time to a trustworthy wall reading and advances
it using elapsed runtime time that includes suspend. A backward or frozen wall
clock cannot extend the authority interval. An elapsed-clock reset makes it
unusable until recovery with trustworthy time. A persisted clock checkpoint
is a lower bound, not proof of elapsed time across reboot.

Restoring previously accepted configuration requires verified authority time,
the validated identity and key, and the persisted accepted revision and time
floor. A same-boot restart can use the authenticated elapsed-clock anchor. A
freshly created enforcement instance never restores old connection
state. Known peers may create new permitted flows within their existing
authority; an unknown peer requires new management admission. Expiry closes
both existing and new access without waiting for management.

An offline peer has no immediate evidence of a newly committed remote revoke.
The previously issued deadline bounds its authority; management can report
the revoke as applied only after the receiving enforcement point actually
applies it. See [agent configuration](agent-configuration.md) for durable signed
snapshot recovery and delivery acknowledgements.

## Restart and expiry on a Linux endpoint

Start with an enrolled endpoint and an applied configuration. Record the
runtime status and its authority deadline before a planned maintenance
period on management:

\`\`\`sh
sudo -u tetherloom-peer tetherloom-peer runtime-status --socket /run/tetherloom-peer/peer.sock
sudo systemctl restart tetherloom-peer
sudo -u tetherloom-peer tetherloom-peer runtime-status --socket /run/tetherloom-peer/peer.sock
\`\`\`

Keep the protected identity directory, accepted configuration and clock
state together. If management is unreachable, the same-boot restart can
accept the existing signed configuration only while its validated authority
is current. Reconnect to an already authorized peer and verify fresh
application traffic. A surviving connection and a successful new connection
are different observations.

When a previously unknown peer is needed, restore connectivity to management
and follow the [enrollment procedure](peer-enrollment.md). Enrollment and
approval are independent of whether existing peers can still exchange traffic.
Never copy another endpoint's private identity or change the system clock
to extend an offline session.

After the issued deadline, the runtime closes the affected access. Inspect
the local status and [doctor](linux-peer.md#local-doctor-and-support-bundle)
for the missing or expired authority, recover independently trusted time
where necessary, and reconnect to management for a current configuration.
A revoked peer or grant requires a current explicit authorization decision
by its owner. Do not recover it from an older client cache or server backup.
`,sections:[{id:`offline-authority-and-revocation`,title:`Offline authority and revocation`},{id:`signed-configuration-and-packet-enforcement`,title:`Signed configuration and packet enforcement`},{id:`time-and-restart`,title:`Time and restart`},{id:`restart-and-expiry-on-a-linux-endpoint`,title:`Restart and expiry on a Linux endpoint`}]},{id:`docs/peer-enrollment.md`,title:`Headless peer enrollment`,html:`<h1 id="headless-peer-enrollment">Headless peer enrollment</h1>
<p>The <a href="#guide/proto%2Ftetherloom%2Fmanagement%2Fv1%2Fenrollment.proto">Enrollment service</a>
admits peer identity keys through an explicitly configured Network. An owner
can authorize a finite number of unattended admissions or a one-use invitation
for a specific authenticated principal. The principal ID is available through
<code>tetherloom-server network --endpoint &quot;$endpoint&quot; enrollment-principal</code> with
the same authenticated session input. Account and directory administration are
separate from enrollment: an invitation confirms a peer key for the named
principal and does not create an administrative account or a policy grant.</p>
<p>Generate a private credential file before submitting the management operation.
Choose an absolute expiration in Unix microseconds, and save the original
handle before issuance so retry does not change the secret or its limits.</p>
<pre><code class="language-sh">tetherloom-server network --endpoint &quot;$endpoint&quot; generate-enrollment-credential --file setup.key
tetherloom-server network --endpoint &quot;$endpoint&quot; window --network-id &quot;$network&quot; &lt; session.json &gt; issue.json
tetherloom-server network --endpoint &quot;$endpoint&quot; issue-setup-key --handle issue.json \\
  --credential-file setup.key --expires-at-micros &quot;$expiry&quot; --max-uses 10 &lt; session.json
</code></pre>
<p>Use <code>issue-invitation</code> with <code>--recipient PRINCIPAL_ID</code> instead of <code>issue-setup-key</code>
for a one-use invitation. The recipient signs in to the management page,
opens <strong>Approve a peer invitation</strong>, and confirms the Network, credential
and public key. Save the returned enrollment handle on the invited device.
<code>revoke-enrollment-credential</code> requires a fresh Network operation handle and
the public credential ID. It closes future admission without revoking peers
that already enrolled. <code>enrollment-credential-outcome --handle issue.json</code>
reads the committed credential operation result without reissuing it.</p>
<p>For application installations, register an application class in the Network
catalog and pass its management-issued ID as <code>--app-id APP_ID</code> when issuing a
setup key or invitation. Each admitted installation uses a separate peer key.
See <a href="#guide/docs%2Fresources.md/application-installations">Application installations</a>.</p>
<p>The unprivileged <code>tetherloom-enroll</code> client generates and keeps the private
peer identity key locally. It verifies the management HTTPS endpoint, holds
no management session, and contains no management database. Build it on a
supported Unix host with <code>cargo build --locked -p tetherloom-enroll</code>.
The installed Linux <code>tetherloom-peer</code> executable provides these same
enrollment commands. See <a href="#guide/docs%2Flinux-peer.md">Linux peer installation</a>.</p>
<pre><code class="language-sh">tetherloom-enroll keygen --key peer.key
tetherloom-enroll begin --endpoint &quot;$endpoint&quot; --network &quot;$network&quot; \\
  --key peer.key --handle enrollment.json &lt; setup.key
tetherloom-enroll finish --endpoint &quot;$endpoint&quot; --key peer.key \\
  --handle enrollment.json &lt; setup.key
tetherloom-enroll outcome --endpoint &quot;$endpoint&quot; --key peer.key --handle enrollment.json
</code></pre>
<p>For an invitation, use its browser-approved handle in <code>finish</code> rather than
the setup-key <code>begin</code>. An optional <code>--ca-bundle</code> on HTTPS commands selects a
private CA. Do not copy the same private peer key to independent devices.
The returned peer ID and addresses belong to the authorized Network. A lost
response can be resolved by reusing the original handle and credential until
expiry, or by reading <code>outcome</code> with the original handle and key. The lookup
returns <code>applied</code> for a currently authorized enrolled peer or a recorded
<code>refused</code> result even if the setup credential has expired or been revoked.
The server verifies
key possession and atomically consumes a credential use and allocates one
address per configured family. A capacity refusal leaves the use unconsumed.</p>
<p>An optional <code>--peer-lifetime-secs</code> on setup-key issuance creates ephemeral
peers with an absolute admission-derived expiry. At the end of an invocation,
<code>begin-termination --network NETWORK_ID --peer PEER_ID --handle termination.json</code>
followed by <code>terminate --key peer.key --handle termination.json</code> (both with
the same HTTPS endpoint) closes peer authority and releases its addresses.
Expiration also closes enrollment authority and makes the address available
for a new key. Old keys cannot re-enroll through an existing credential.
For owner approval, identity recovery, rotation, names and inventory, see
<a href="#guide/docs%2Fpeer-membership.md">Peer membership</a>.</p>
<p>The peer's enrollment proves identity and allocation only. Traffic and local
network configuration are established by the peer runtime and policy delivery.</p>
<p>For authenticated management session input and Network operation handles, see <a href="#guide/docs%2Fnetwork-management.md">Network management</a>.</p>
`,text:`# Headless peer enrollment

The [Enrollment service](../proto/tetherloom/management/v1/enrollment.proto)
admits peer identity keys through an explicitly configured Network. An owner
can authorize a finite number of unattended admissions or a one-use invitation
for a specific authenticated principal. The principal ID is available through
\`tetherloom-server network --endpoint "$endpoint" enrollment-principal\` with
the same authenticated session input. Account and directory administration are
separate from enrollment: an invitation confirms a peer key for the named
principal and does not create an administrative account or a policy grant.

Generate a private credential file before submitting the management operation.
Choose an absolute expiration in Unix microseconds, and save the original
handle before issuance so retry does not change the secret or its limits.

\`\`\`sh
tetherloom-server network --endpoint "$endpoint" generate-enrollment-credential --file setup.key
tetherloom-server network --endpoint "$endpoint" window --network-id "$network" < session.json > issue.json
tetherloom-server network --endpoint "$endpoint" issue-setup-key --handle issue.json \\
  --credential-file setup.key --expires-at-micros "$expiry" --max-uses 10 < session.json
\`\`\`

Use \`issue-invitation\` with \`--recipient PRINCIPAL_ID\` instead of \`issue-setup-key\`
for a one-use invitation. The recipient signs in to the management page,
opens **Approve a peer invitation**, and confirms the Network, credential
and public key. Save the returned enrollment handle on the invited device.
\`revoke-enrollment-credential\` requires a fresh Network operation handle and
the public credential ID. It closes future admission without revoking peers
that already enrolled. \`enrollment-credential-outcome --handle issue.json\`
reads the committed credential operation result without reissuing it.

For application installations, register an application class in the Network
catalog and pass its management-issued ID as \`--app-id APP_ID\` when issuing a
setup key or invitation. Each admitted installation uses a separate peer key.
See [Application installations](resources.md#application-installations).

The unprivileged \`tetherloom-enroll\` client generates and keeps the private
peer identity key locally. It verifies the management HTTPS endpoint, holds
no management session, and contains no management database. Build it on a
supported Unix host with \`cargo build --locked -p tetherloom-enroll\`.
The installed Linux \`tetherloom-peer\` executable provides these same
enrollment commands. See [Linux peer installation](linux-peer.md).

\`\`\`sh
tetherloom-enroll keygen --key peer.key
tetherloom-enroll begin --endpoint "$endpoint" --network "$network" \\
  --key peer.key --handle enrollment.json < setup.key
tetherloom-enroll finish --endpoint "$endpoint" --key peer.key \\
  --handle enrollment.json < setup.key
tetherloom-enroll outcome --endpoint "$endpoint" --key peer.key --handle enrollment.json
\`\`\`

For an invitation, use its browser-approved handle in \`finish\` rather than
the setup-key \`begin\`. An optional \`--ca-bundle\` on HTTPS commands selects a
private CA. Do not copy the same private peer key to independent devices.
The returned peer ID and addresses belong to the authorized Network. A lost
response can be resolved by reusing the original handle and credential until
expiry, or by reading \`outcome\` with the original handle and key. The lookup
returns \`applied\` for a currently authorized enrolled peer or a recorded
\`refused\` result even if the setup credential has expired or been revoked.
The server verifies
key possession and atomically consumes a credential use and allocates one
address per configured family. A capacity refusal leaves the use unconsumed.

An optional \`--peer-lifetime-secs\` on setup-key issuance creates ephemeral
peers with an absolute admission-derived expiry. At the end of an invocation,
\`begin-termination --network NETWORK_ID --peer PEER_ID --handle termination.json\`
followed by \`terminate --key peer.key --handle termination.json\` (both with
the same HTTPS endpoint) closes peer authority and releases its addresses.
Expiration also closes enrollment authority and makes the address available
for a new key. Old keys cannot re-enroll through an existing credential.
For owner approval, identity recovery, rotation, names and inventory, see
[Peer membership](peer-membership.md).

The peer's enrollment proves identity and allocation only. Traffic and local
network configuration are established by the peer runtime and policy delivery.

For authenticated management session input and Network operation handles, see [Network management](network-management.md).
`,sections:[{id:`headless-peer-enrollment`,title:`Headless peer enrollment`}]},{id:`docs/peer-membership.md`,title:`Peer membership`,html:`<h1 id="peer-membership">Peer membership</h1>
<p>The <a href="#guide/proto%2Ftetherloom%2Fmanagement%2Fv1%2Fmembership.proto">Peer Membership service</a>
manages the stable peer identity within its Network. An enrollment credential
issued with <code>--require-owner-approval</code> admits a peer into pending approval.
Only explicit approval authorizes its membership for subsequent policy delivery.
Successful enrollment returns the peer ID, allocated addresses, membership
state and initial key generation.</p>
<h2 id="owner-operations">Owner operations</h2>
<p>Use the authenticated management session described in
<a href="#guide/docs%2Fnetwork-management.md">Network management</a>. Obtain a new Network operation
handle before each mutation and retain the handle to recover its result.</p>
<pre><code class="language-sh">tetherloom-server network --endpoint &quot;$endpoint&quot; peer-get &quot;$network&quot; &quot;$peer&quot; &lt; session.json
tetherloom-server network --endpoint &quot;$endpoint&quot; window --network-id &quot;$network&quot; &lt; session.json &gt; approval.json
tetherloom-server network --endpoint &quot;$endpoint&quot; peer-approve --handle approval.json &quot;$peer&quot; &lt; session.json
tetherloom-server network --endpoint &quot;$endpoint&quot; peer-outcome --handle approval.json &lt; session.json
</code></pre>
<p><code>peer-revoke</code> with a fresh handle closes membership, increments the key
generation and releases allocated addresses. An obsolete key cannot re-enroll
using an existing credential. Network-level authorization and identity are
distinct from traffic grants and the delivery of a revocation to an offline peer.</p>
<h2 id="local-key-and-rotation">Local key and rotation</h2>
<p>Keep the identity file on the enrolled device, in a directory controlled by its
account. The client uses a protected local file and does not require the setup
credential for subsequent proof of identity. This file-based storage has lower
assurance than hardware-backed storage. Avoid copying or restoring obsolete
identity files across devices.</p>
<pre><code class="language-sh">tetherloom-enroll status --endpoint &quot;$endpoint&quot; --key peer.key
tetherloom-enroll rotate --endpoint &quot;$endpoint&quot; --key peer.key
</code></pre>
<p>Rotation preserves the peer ID and addresses and proves possession of both
the existing and replacement keys. Before submission the client stores the
replacement key and original operation handle in one durable identity file.
If the process stops or its response is lost, run the same <code>rotate</code> command
again. It reads the original outcome and only resubmits that operation when
the server confirms it has no recorded outcome. Damaged, missing or obsolete
local state requires explicit recovery with the Network owner.</p>
<p>For an identity created with the earlier raw-key format, run <code>tetherloom-enroll outcome --endpoint &quot;$endpoint&quot; --key peer.key --handle enrollment.json</code> using
its original enrollment handle. The client writes the bound identity format
only after management confirms the original admission.</p>
<h2 id="names-and-inventory">Names and inventory</h2>
<p>Set <code>--display-name</code> and <code>--dns-alias</code> during <code>finish</code>. A display name can be
shared by distinct peers. A DNS alias must use canonical lowercase DNS labels
without a trailing dot, and only one live peer reserves it in a Network. An
alias collision is reported explicitly without consuming an enrollment use.</p>
<p>The owner may replace both fields with <code>peer-rename --handle rename.json PEER_ID --display-name NAME --dns-alias ALIAS</code>; omitted fields are cleared.
Renaming does not change the peer identity or existing address allocation.</p>
<pre><code class="language-sh">tetherloom-enroll report-inventory --endpoint &quot;$endpoint&quot; --key peer.key \\
  --mac 02:00:00:00:00:01
</code></pre>
<p>The optional report contains at most 32 distinct MAC addresses supplied by the
caller. Management records the current generation and receipt time. Rotation and
revocation clear obsolete observations. A MAC address is an inventory detail,
and establishes neither identity nor access authority.</p>
`,text:`# Peer membership

The [Peer Membership service](../proto/tetherloom/management/v1/membership.proto)
manages the stable peer identity within its Network. An enrollment credential
issued with \`--require-owner-approval\` admits a peer into pending approval.
Only explicit approval authorizes its membership for subsequent policy delivery.
Successful enrollment returns the peer ID, allocated addresses, membership
state and initial key generation.

## Owner operations

Use the authenticated management session described in
[Network management](network-management.md). Obtain a new Network operation
handle before each mutation and retain the handle to recover its result.

\`\`\`sh
tetherloom-server network --endpoint "$endpoint" peer-get "$network" "$peer" < session.json
tetherloom-server network --endpoint "$endpoint" window --network-id "$network" < session.json > approval.json
tetherloom-server network --endpoint "$endpoint" peer-approve --handle approval.json "$peer" < session.json
tetherloom-server network --endpoint "$endpoint" peer-outcome --handle approval.json < session.json
\`\`\`

\`peer-revoke\` with a fresh handle closes membership, increments the key
generation and releases allocated addresses. An obsolete key cannot re-enroll
using an existing credential. Network-level authorization and identity are
distinct from traffic grants and the delivery of a revocation to an offline peer.

## Local key and rotation

Keep the identity file on the enrolled device, in a directory controlled by its
account. The client uses a protected local file and does not require the setup
credential for subsequent proof of identity. This file-based storage has lower
assurance than hardware-backed storage. Avoid copying or restoring obsolete
identity files across devices.

\`\`\`sh
tetherloom-enroll status --endpoint "$endpoint" --key peer.key
tetherloom-enroll rotate --endpoint "$endpoint" --key peer.key
\`\`\`

Rotation preserves the peer ID and addresses and proves possession of both
the existing and replacement keys. Before submission the client stores the
replacement key and original operation handle in one durable identity file.
If the process stops or its response is lost, run the same \`rotate\` command
again. It reads the original outcome and only resubmits that operation when
the server confirms it has no recorded outcome. Damaged, missing or obsolete
local state requires explicit recovery with the Network owner.

For an identity created with the earlier raw-key format, run \`tetherloom-enroll
outcome --endpoint "$endpoint" --key peer.key --handle enrollment.json\` using
its original enrollment handle. The client writes the bound identity format
only after management confirms the original admission.

## Names and inventory

Set \`--display-name\` and \`--dns-alias\` during \`finish\`. A display name can be
shared by distinct peers. A DNS alias must use canonical lowercase DNS labels
without a trailing dot, and only one live peer reserves it in a Network. An
alias collision is reported explicitly without consuming an enrollment use.

The owner may replace both fields with \`peer-rename --handle rename.json
PEER_ID --display-name NAME --dns-alias ALIAS\`; omitted fields are cleared.
Renaming does not change the peer identity or existing address allocation.

\`\`\`sh
tetherloom-enroll report-inventory --endpoint "$endpoint" --key peer.key \\
  --mac 02:00:00:00:00:01
\`\`\`

The optional report contains at most 32 distinct MAC addresses supplied by the
caller. Management records the current generation and receipt time. Rotation and
revocation clear obsolete observations. A MAC address is an inventory detail,
and establishes neither identity nor access authority.
`,sections:[{id:`peer-membership`,title:`Peer membership`},{id:`owner-operations`,title:`Owner operations`},{id:`local-key-and-rotation`,title:`Local key and rotation`},{id:`names-and-inventory`,title:`Names and inventory`}]},{id:`docs/relay.md`,title:`Blind datagram relay`,html:`<h1 id="blind-datagram-relay">Blind datagram relay</h1>
<p>The relay forwards opaque inner-session packets using QUIC DATAGRAM (RFC 9221).
The outer TLS connection identifies the selected relay endpoint. It never gives
the relay the WireGuard private keys or the inner session's application rights.
Only the destination's inner backend authenticates and decrypts peer packets.
Forwarding hints from the relay are not peer identity evidence.</p>
<h2 id="standalone-deployment">Standalone deployment</h2>
<p>Build the relay with <code>cargo build --locked --release -p tetherloom-relay</code>.
Run the resulting <code>tetherloom-relay --config /etc/tetherloom/relay.toml</code> as an
unprivileged service account. It needs a UDP listener and read access to that
configuration and its TLS certificate and private key. Store the key in an
account-private directory. Use a certificate whose name the clients verify and
give clients the corresponding trusted root certificate.</p>
<p>The operator explicitly authorizes each enrolled Network and peer key for relay
use, with an absolute expiry. For example, replace the example IDs, key and paths
with the actual authorized values before starting the process:</p>
<pre><code class="language-toml">listen = &quot;0.0.0.0:51821&quot;
certificate = &quot;/etc/tetherloom/relay-cert.pem&quot;
private_key = &quot;/etc/tetherloom/relay-key.pem&quot;
associations = 128
bytes_per_second_per_peer = 2000000
bytes_per_second_total = 16000000
burst_bytes = 65536

[[peers]]
network = &quot;86e1eee0-fb1b-47fb-84ab-f46999cf5c34&quot;
peer = &quot;8e21c33b-f143-4874-ac03-1b273d7eae3a&quot;
identity_key = &quot;BASE64_ENCODED_ENROLLED_ED25519_PUBLIC_KEY&quot;
key_generation = 1
expires_at = &quot;2027-01-01T00:00:00Z&quot;
</code></pre>
<p>Every client that uses the relay needs its own entry. The rate settings count
relayed protected datagram bytes, including routing headers. Association and
queue sizes are bounded. A slow destination loses datagrams under congestion;
the relay does not create an unbounded reliable queue or retry application bytes.</p>
<p>On Unix, replace the configuration atomically and send SIGHUP to apply a complete
replacement of the peer permissions. A removed, changed or expired permission
terminates its association. A listener, certificate or capacity change requires
a restart. On other platforms restart the process to replace the configuration.
Restart always requires a fresh authenticated association; the original absolute
permission deadline still applies.</p>
<p>An enrolled peer hosting a relay uses the same server with permissions derived
from its applied configuration and explicit relay-use projection. Relay hosting
does not grant access to another peer's resources or require a management database.</p>
<h2 id="client-transport-and-troubleshooting">Client transport and troubleshooting</h2>
<p>The client negotiates the QUIC carrier in its inner backend's capability set
before connecting to the explicitly configured relay endpoint. Both peers need
current membership and separate relay-use permission. The relay binds each
association to the enrolled Ed25519 key through a TLS exporter (RFC 8446 section
7.5); old association proofs cannot authenticate a new connection. QUIC address
validation precedes application admission (RFC 9000 section 8.1).</p>
<p>When direct connectivity is unavailable, the <a href="#guide/docs%2Fdiscovery.md/path-recovery">path manager</a>
can choose an authorized relay after a signed peer challenge exchange. The inner session still has to
authenticate its correspondent and enforce its applicable grants. Direct path
validation remains independent. The connection's current datagram capacity is
available to the caller, which must account for inner encapsulation overhead.
Unsendable datagrams produce an MTU error instead of being converted into a
reliable stream.</p>
<p>Check the selected relay address and certificate identity first. A carrier
refusal indicates the enabled, permitted and remote capabilities have no common
relay carrier for the selected backend. An admission refusal indicates an invalid
enrollment proof or missing, expired or changed relay permission. A budget
refusal indicates association or byte capacity exhaustion. Transport errors or
timeouts indicate the connection or its path is unavailable. Successful relay
admission alone does not establish that the remote peer is reachable.</p>
`,text:`# Blind datagram relay

The relay forwards opaque inner-session packets using QUIC DATAGRAM (RFC 9221).
The outer TLS connection identifies the selected relay endpoint. It never gives
the relay the WireGuard private keys or the inner session's application rights.
Only the destination's inner backend authenticates and decrypts peer packets.
Forwarding hints from the relay are not peer identity evidence.

## Standalone deployment

Build the relay with \`cargo build --locked --release -p tetherloom-relay\`.
Run the resulting \`tetherloom-relay --config /etc/tetherloom/relay.toml\` as an
unprivileged service account. It needs a UDP listener and read access to that
configuration and its TLS certificate and private key. Store the key in an
account-private directory. Use a certificate whose name the clients verify and
give clients the corresponding trusted root certificate.

The operator explicitly authorizes each enrolled Network and peer key for relay
use, with an absolute expiry. For example, replace the example IDs, key and paths
with the actual authorized values before starting the process:

\`\`\`toml
listen = "0.0.0.0:51821"
certificate = "/etc/tetherloom/relay-cert.pem"
private_key = "/etc/tetherloom/relay-key.pem"
associations = 128
bytes_per_second_per_peer = 2000000
bytes_per_second_total = 16000000
burst_bytes = 65536

[[peers]]
network = "86e1eee0-fb1b-47fb-84ab-f46999cf5c34"
peer = "8e21c33b-f143-4874-ac03-1b273d7eae3a"
identity_key = "BASE64_ENCODED_ENROLLED_ED25519_PUBLIC_KEY"
key_generation = 1
expires_at = "2027-01-01T00:00:00Z"
\`\`\`

Every client that uses the relay needs its own entry. The rate settings count
relayed protected datagram bytes, including routing headers. Association and
queue sizes are bounded. A slow destination loses datagrams under congestion;
the relay does not create an unbounded reliable queue or retry application bytes.

On Unix, replace the configuration atomically and send SIGHUP to apply a complete
replacement of the peer permissions. A removed, changed or expired permission
terminates its association. A listener, certificate or capacity change requires
a restart. On other platforms restart the process to replace the configuration.
Restart always requires a fresh authenticated association; the original absolute
permission deadline still applies.

An enrolled peer hosting a relay uses the same server with permissions derived
from its applied configuration and explicit relay-use projection. Relay hosting
does not grant access to another peer's resources or require a management database.

## Client transport and troubleshooting

The client negotiates the QUIC carrier in its inner backend's capability set
before connecting to the explicitly configured relay endpoint. Both peers need
current membership and separate relay-use permission. The relay binds each
association to the enrolled Ed25519 key through a TLS exporter (RFC 8446 section
7.5); old association proofs cannot authenticate a new connection. QUIC address
validation precedes application admission (RFC 9000 section 8.1).

When direct connectivity is unavailable, the [path manager](discovery.md#path-recovery)
can choose an authorized relay after a signed peer challenge exchange. The inner session still has to
authenticate its correspondent and enforce its applicable grants. Direct path
validation remains independent. The connection's current datagram capacity is
available to the caller, which must account for inner encapsulation overhead.
Unsendable datagrams produce an MTU error instead of being converted into a
reliable stream.

Check the selected relay address and certificate identity first. A carrier
refusal indicates the enabled, permitted and remote capabilities have no common
relay carrier for the selected backend. An admission refusal indicates an invalid
enrollment proof or missing, expired or changed relay permission. A budget
refusal indicates association or byte capacity exhaustion. Transport errors or
timeouts indicate the connection or its path is unavailable. Successful relay
admission alone does not establish that the remote peer is reachable.
`,sections:[{id:`blind-datagram-relay`,title:`Blind datagram relay`},{id:`standalone-deployment`,title:`Standalone deployment`},{id:`client-transport-and-troubleshooting`,title:`Client transport and troubleshooting`}]},{id:`docs/resources.md`,title:`Network resources and groups`,html:`<h1 id="network-resources-and-groups">Network resources and groups</h1>
<p>An enrolled peer may provide multiple independent resources. Each resource has
a stable management-assigned identity, an owner-approved provider set and its
own access grants. Resource definitions and the reporting peer's service
inventory have independent lifecycles.</p>
<p>The <a href="#guide/proto%2Ftetherloom%2Fmanagement%2Fv1%2Fresource.proto">Resource service</a> exposes
the catalog and the addressed peer resource projection. Use the authenticated
owner session described in <a href="#guide/docs%2Fnetwork-management.md">Network management</a> and an
enrolled provider from <a href="#guide/docs%2Fpeer-membership.md">Peer membership</a>.</p>
<h2 id="approve-a-resource">Approve a resource</h2>
<p>Write a complete specification to <code>resource.json</code>. All references include the
Network they belong to. Replace <code>NETWORK_ID</code> and <code>PROVIDER_ID</code> with the actual
identifiers.</p>
<pre><code class="language-json">{
  &quot;resource&quot;: {
    &quot;name&quot;: &quot;SSH&quot;,
    &quot;providers&quot;: [{ &quot;network_id&quot;: &quot;NETWORK_ID&quot;, &quot;object_id&quot;: &quot;PROVIDER_ID&quot; }],
    &quot;endpoint&quot;: { &quot;transport&quot;: &quot;SERVICE_TRANSPORT_TCP&quot;, &quot;port&quot;: 22 }
  }
}
</code></pre>
<pre><code class="language-sh">tetherloom-server network --endpoint &quot;$endpoint&quot; window --network-id &quot;$network&quot; &lt; session.json &gt; resource-op.json
tetherloom-server network --endpoint &quot;$endpoint&quot; catalog-create --handle resource-op.json --spec resource.json &lt; session.json
tetherloom-server network --endpoint &quot;$endpoint&quot; catalog-outcome --handle resource-op.json &lt; session.json
</code></pre>
<p>An endpoint uses the provider's Network-assigned address and its explicit
TCP or UDP port. A routed subnet uses <code>&quot;subnet&quot;: &quot;192.168.10.0/24&quot;</code> in place
of <code>endpoint</code>. An Internet exit uses <code>&quot;exit&quot;: &quot;RESOURCE_EXIT_FAMILIES_IPV4&quot;</code>,
<code>RESOURCE_EXIT_FAMILIES_IPV6</code> or <code>RESOURCE_EXIT_FAMILIES_DUAL_STACK</code>.
Create separate resources for independently granted services, even when they
use the same provider.</p>
<p>The owner can inspect <code>catalog-list NETWORK_ID</code> or <code>catalog-get NETWORK_ID resource RESOURCE_ID</code>, replace a full specification with <code>catalog-replace --handle HANDLE ENTRY_ID --spec SPEC</code>, or revoke it with <code>catalog-revoke --handle HANDLE resource ENTRY_ID</code>. Each mutation uses a fresh guarded handle.
Retain the original handle for retries and outcome recovery. Oversized catalog
reads return a resource exhaustion error; individual entries remain readable.</p>
<h2 id="grouped-access">Grouped access</h2>
<p>Create a peer group by submitting a specification with the <code>peer_group</code> key:</p>
<pre><code class="language-json">{
  &quot;peer_group&quot;: {
    &quot;name&quot;: &quot;Operators&quot;,
    &quot;members&quot;: [{ &quot;network_id&quot;: &quot;NETWORK_ID&quot;, &quot;object_id&quot;: &quot;CONSUMER_ID&quot; }]
  }
}
</code></pre>
<p>Create a resource group analogously using <code>resource_group</code> and resource IDs.
Both groups explicitly enumerate their members. To grant the peer group access
to the resource group, create a separate entry:</p>
<pre><code class="language-json">{
  &quot;grant&quot;: {
    &quot;peer_group&quot;: { &quot;network_id&quot;: &quot;NETWORK_ID&quot;, &quot;object_id&quot;: &quot;PEER_GROUP_ID&quot; },
    &quot;resource_group&quot;: { &quot;network_id&quot;: &quot;NETWORK_ID&quot;, &quot;object_id&quot;: &quot;RESOURCE_GROUP_ID&quot; }
  }
}
</code></pre>
<p>The direct selectors <code>peer</code> and <code>resource</code> select individual IDs. Group updates
recompute access from the explicit current members. Empty or revoked groups
select no objects. Grant and group entry kinds for inspection and revocation are
<code>grant</code>, <code>peer-group</code> and <code>resource-group</code>.</p>
<p>The peer can read its authenticated resource projection:</p>
<pre><code class="language-sh">tetherloom-enroll resources --endpoint &quot;$endpoint&quot; --key peer.key
</code></pre>
<p><code>provider_only</code> identifies configuration for a resource the peer provides;
<code>granted</code> identifies an explicit current access selection. The resource
projection is an input to subsequent authenticated policy delivery and flow
admission.</p>
<h2 id="application-installations">Application installations</h2>
<p>Register an application class by creating a catalog entry such as
<code>{&quot;application&quot;:{&quot;name&quot;:&quot;Build worker&quot;}}</code>. Management assigns its application
ID. The Network owner selects that ID when issuing an enrollment credential
with <code>--app-id APP_ID</code>. Each admitted installation gets its own peer identity
key and management-issued instance ID. <code>peer-get NETWORK_ID PEER_ID</code> reports
the installation binding, including its registration authority.</p>
<p>Use the <code>application</code> consumer selector in a grant to select all approved
installations of that class:</p>
<pre><code class="language-json">{
  &quot;grant&quot;: {
    &quot;application&quot;: { &quot;network_id&quot;: &quot;NETWORK_ID&quot;, &quot;object_id&quot;: &quot;APP_ID&quot; },
    &quot;resource&quot;: { &quot;network_id&quot;: &quot;NETWORK_ID&quot;, &quot;object_id&quot;: &quot;RESOURCE_ID&quot; }
  }
}
</code></pre>
<p>Use <code>app_instance</code> for a single installation or <code>approved_app_owner</code> for all
approved installations owned by the selected principal. Ordinary host peers
have no application binding. Application names and identifiers presented by a
peer do not confer access. A revoked registration, expired or revoked peer,
or pending approval cannot satisfy an application selector. Rotation retains
the installation ID and updates its authenticated key generation. To revoke
the class, use <code>catalog-revoke --handle HANDLE application APP_ID</code>.</p>
<h2 id="report-service-inventory">Report service inventory</h2>
<pre><code class="language-sh">tetherloom-enroll report-services --endpoint &quot;$endpoint&quot; --key peer.key \\
  --fresh-for-secs 60 --service tcp/22 --service udp/53
tetherloom-server network --endpoint &quot;$endpoint&quot; peer-services &quot;$network&quot; &quot;$peer&quot; &lt; session.json
</code></pre>
<p>The report contains at most 128 distinct explicitly supplied endpoints. It is
signed by the current peer generation and has a caller-selected finite freshness
duration measured from the original server receipt. Owner inspection exposes
fresh, stale or unknown observations; key rotation and revocation withdraw
observations from superseded generations. Resource approval and access remain
explicit owner operations.</p>
`,text:`# Network resources and groups

An enrolled peer may provide multiple independent resources. Each resource has
a stable management-assigned identity, an owner-approved provider set and its
own access grants. Resource definitions and the reporting peer's service
inventory have independent lifecycles.

The [Resource service](../proto/tetherloom/management/v1/resource.proto) exposes
the catalog and the addressed peer resource projection. Use the authenticated
owner session described in [Network management](network-management.md) and an
enrolled provider from [Peer membership](peer-membership.md).

## Approve a resource

Write a complete specification to \`resource.json\`. All references include the
Network they belong to. Replace \`NETWORK_ID\` and \`PROVIDER_ID\` with the actual
identifiers.

\`\`\`json
{
  "resource": {
    "name": "SSH",
    "providers": [{ "network_id": "NETWORK_ID", "object_id": "PROVIDER_ID" }],
    "endpoint": { "transport": "SERVICE_TRANSPORT_TCP", "port": 22 }
  }
}
\`\`\`

\`\`\`sh
tetherloom-server network --endpoint "$endpoint" window --network-id "$network" < session.json > resource-op.json
tetherloom-server network --endpoint "$endpoint" catalog-create --handle resource-op.json --spec resource.json < session.json
tetherloom-server network --endpoint "$endpoint" catalog-outcome --handle resource-op.json < session.json
\`\`\`

An endpoint uses the provider's Network-assigned address and its explicit
TCP or UDP port. A routed subnet uses \`"subnet": "192.168.10.0/24"\` in place
of \`endpoint\`. An Internet exit uses \`"exit": "RESOURCE_EXIT_FAMILIES_IPV4"\`,
\`RESOURCE_EXIT_FAMILIES_IPV6\` or \`RESOURCE_EXIT_FAMILIES_DUAL_STACK\`.
Create separate resources for independently granted services, even when they
use the same provider.

The owner can inspect \`catalog-list NETWORK_ID\` or \`catalog-get NETWORK_ID
resource RESOURCE_ID\`, replace a full specification with \`catalog-replace
--handle HANDLE ENTRY_ID --spec SPEC\`, or revoke it with \`catalog-revoke
--handle HANDLE resource ENTRY_ID\`. Each mutation uses a fresh guarded handle.
Retain the original handle for retries and outcome recovery. Oversized catalog
reads return a resource exhaustion error; individual entries remain readable.

## Grouped access

Create a peer group by submitting a specification with the \`peer_group\` key:

\`\`\`json
{
  "peer_group": {
    "name": "Operators",
    "members": [{ "network_id": "NETWORK_ID", "object_id": "CONSUMER_ID" }]
  }
}
\`\`\`

Create a resource group analogously using \`resource_group\` and resource IDs.
Both groups explicitly enumerate their members. To grant the peer group access
to the resource group, create a separate entry:

\`\`\`json
{
  "grant": {
    "peer_group": { "network_id": "NETWORK_ID", "object_id": "PEER_GROUP_ID" },
    "resource_group": { "network_id": "NETWORK_ID", "object_id": "RESOURCE_GROUP_ID" }
  }
}
\`\`\`

The direct selectors \`peer\` and \`resource\` select individual IDs. Group updates
recompute access from the explicit current members. Empty or revoked groups
select no objects. Grant and group entry kinds for inspection and revocation are
\`grant\`, \`peer-group\` and \`resource-group\`.

The peer can read its authenticated resource projection:

\`\`\`sh
tetherloom-enroll resources --endpoint "$endpoint" --key peer.key
\`\`\`

\`provider_only\` identifies configuration for a resource the peer provides;
\`granted\` identifies an explicit current access selection. The resource
projection is an input to subsequent authenticated policy delivery and flow
admission.

## Application installations

Register an application class by creating a catalog entry such as
\`{"application":{"name":"Build worker"}}\`. Management assigns its application
ID. The Network owner selects that ID when issuing an enrollment credential
with \`--app-id APP_ID\`. Each admitted installation gets its own peer identity
key and management-issued instance ID. \`peer-get NETWORK_ID PEER_ID\` reports
the installation binding, including its registration authority.

Use the \`application\` consumer selector in a grant to select all approved
installations of that class:

\`\`\`json
{
  "grant": {
    "application": { "network_id": "NETWORK_ID", "object_id": "APP_ID" },
    "resource": { "network_id": "NETWORK_ID", "object_id": "RESOURCE_ID" }
  }
}
\`\`\`

Use \`app_instance\` for a single installation or \`approved_app_owner\` for all
approved installations owned by the selected principal. Ordinary host peers
have no application binding. Application names and identifiers presented by a
peer do not confer access. A revoked registration, expired or revoked peer,
or pending approval cannot satisfy an application selector. Rotation retains
the installation ID and updates its authenticated key generation. To revoke
the class, use \`catalog-revoke --handle HANDLE application APP_ID\`.

## Report service inventory

\`\`\`sh
tetherloom-enroll report-services --endpoint "$endpoint" --key peer.key \\
  --fresh-for-secs 60 --service tcp/22 --service udp/53
tetherloom-server network --endpoint "$endpoint" peer-services "$network" "$peer" < session.json
\`\`\`

The report contains at most 128 distinct explicitly supplied endpoints. It is
signed by the current peer generation and has a caller-selected finite freshness
duration measured from the original server receipt. Owner inspection exposes
fresh, stale or unknown observations; key rotation and revocation withdraw
observations from superseded generations. Resource approval and access remain
explicit owner operations.
`,sections:[{id:`network-resources-and-groups`,title:`Network resources and groups`},{id:`approve-a-resource`,title:`Approve a resource`},{id:`grouped-access`,title:`Grouped access`},{id:`application-installations`,title:`Application installations`},{id:`report-service-inventory`,title:`Report service inventory`}]},{id:`docs/server-https.md`,title:`HTTPS and certificates`,html:`<h1 id="https-and-certificates">HTTPS and certificates</h1>
<p>Without an <code>[https]</code> section and without <code>acme.http01_listen</code> the server
opens no network port at all; only the control socket exists. The HTTP-01
challenge responder is a setting of its own: once configured it listens
whether or not HTTPS is, so the built-in ACME client can obtain a
certificate before the HTTPS endpoint is turned on, and it answers nothing
but the challenges of an order in progress. A certificate validated with
TLS-ALPN-01 opens the HTTPS port before its first certificate, for the CA's
validation handshake alone: every other handshake fails until a certificate
is served.</p>
<p>With an <code>[https]</code> section the server listens for HTTPS, but only once a
verified certificate is in place; before that it opens no HTTPS port. The
certificate comes from the trusted local operator, through the control
socket (each command run as the server's account, as shown in <a href="#guide/docs%2Fserver-operation.md/local-commands">local commands</a>):</p>
<pre><code class="language-sh"># The state, with the ownership epoch the next command is built on (0
# before any certificate).
tetherloom-server certificate status --config ...

# An existing certificate: the chain, its key (here from standard input),
# and the anchors it must lead to when not a public CA.
tetherloom-server certificate import --config ... --name setup.example.org \\
    --chain chain.pem --key - --anchors private-root.pem --owner-epoch 0 &lt; key.pem

# Or the built-in ACME client (RFC 8555) obtains and renews it, answering
# HTTP-01 on acme.http01_listen, TLS-ALPN-01 (RFC 8737) on the HTTPS
# listener, or DNS-01 through a DNS provider.
tetherloom-server certificate acme --config ... --name setup.example.org \\
    --issuer letsencrypt --contact mailto:ops@example.org --agree-terms \\
    --challenge http-01 --owner-epoch 1

# DNS-01, here with dynamic updates (RFC 2136) signed by a TSIG key whose
# base64 secret comes from standard input; --dns-provider cloudflare takes
# --dns-zone-id and an API token instead, --dns-provider route53 the hosted
# zone id and an access key (its id and secret), --dns-provider google
# --dns-project, --dns-managed-zone and a service account's JSON key.
tetherloom-server certificate acme --config ... --name '*.example.org' \\
    --issuer letsencrypt --agree-terms \\
    --challenge dns-01 --dns-provider rfc2136 --dns-server 192.0.2.53:53 \\
    --dns-zone example.org --dns-key-name acme-key --dns-credential - \\
    --owner-epoch 1 &lt; tsig.secret

tetherloom-server certificate revoke --config ... --generation 3

# After the CA disabled the ACME account (status shows account_refused):
# a new account key and account, registered with the current settings.
tetherloom-server certificate reset-account --config ... --owner-epoch 2
</code></pre>
<p><code>--issuer</code> names the CA. For the public ones (<code>letsencrypt</code>, <code>zerossl</code>,
<code>google-public-ca</code>) the directory is built in, <code>--staging</code> picks the staging
service where the CA runs one (its certificates chain to no trusted root),
and issued chains are judged against the public roots; ZeroSSL and Google
Public CA register accounts only with an external account binding, which the
command then requires. <code>step-ca</code> and <code>vault</code> are the operator's own CA:
<code>--directory</code> and <code>--anchors</code> name it and the roots its certificates lead
to. <code>custom</code> reaches any other ACME server by <code>--directory</code>; it speaks the
same protocol but is not a tested preset, which <code>status</code> shows
(<code>acme.tested_preset</code>).</p>
<p><code>--agree-terms</code> agrees to the terms of service the CA's directory advertises
when the command runs; <code>status</code> shows them (<code>acme.terms</code>). The agreement is
sent to the CA for those terms only: when the directory later advertises
other terms, <code>status</code> says so and renewal goes on, but the old agreement is
never sent for them. A CA that requires agreement to its new terms answers
<code>userActionRequired</code> (RFC 8555 7.3.3); renewal then stops, <code>status</code> shows
the terms and the page the CA names, and running <code>acme --agree-terms</code> again
agrees to them.</p>
<p>When the CA deactivates or revokes the ACME account, it accepts no request
signed by that key again (RFC 8555 7.3.6), and registering the same key
finds the same account. Renewal then stops and <code>status</code> says why; applying
the same ACME settings again keeps the key, and only <code>reset-account</code> (or
settings for another directory or binding) replaces it. The served
certificate stays until it expires.</p>
<p>An import or ACME configuration names the ownership epoch it was decided on
and is refused if another one changed the certificate since. Each command
prints its operation id; repeated with <code>--operation-id</code> and the same
arguments after a lost answer, it is answered from its record instead of
applied again.</p>
<p>Every bundle, imported or issued, passes one verification before it is
stored and again before it is served: the key belongs to the certificate,
the chain leads to the chosen anchors for server authentication, every name
is in its subject alternative names, and it stays valid beyond the
configured clock uncertainty. A bundle is applied to the listener whole,
never an older generation over a newer one, and an expired or revoked one
is withdrawn rather than served, as is one that new names or anchors no
longer accept. <code>status</code> shows the listener's receipt: when a generation was
last applied, and whether it is served now (<code>serving</code>), which a withdrawal
and every restart end until it is applied again. For the served certificate
<code>status</code> also reports whether it covers the host of <code>https.origin</code>
(<code>origin_covered</code>) and whether its issuer is publicly trusted
(<code>public_issuer</code>), and a mismatch is logged; neither stops it from being
served. <code>https.verify_origin = false</code> turns the first check off where a
frontend terminates TLS for the origin, <code>https.verify_issuer = false</code> the
second for a private CA or a self-signed certificate. The server encrypts
private keys and authenticates operation windows with the installation's
<code>sealing.key</code>. Reopening a database requires that key even on installations
that have never stored a certificate. The embedded identity engine encrypts
its secrets with <code>identity.key</code>. Back up the entire installation data
directory, including the database and both keys, and restore them together.
Storage layout 7 uses the embedded identity engine for accounts and sessions.
The server refuses older layouts and leaves their credentials in place. To
start a new installation, use a separate data directory and retain the original
installation backup.</p>
<p>The ACME client records every step before the request it enables, so a
crash or a lost answer never multiplies orders: a lost answer to a new-order
request is an unknown outcome, counted and bounded, and an order in
progress continues after a restart. Renewal follows the CA's renewal
information (RFC 9773) when offered, and otherwise
<code>certificates.renew_when_remaining_percent</code> of the lifetime. External
account binding (<code>--eab-kid</code>, <code>--eab-key</code>, and <code>--eab-alg</code> when the CA
issued the key for HS384 or HS512) and private CAs
(<code>--directory-anchors</code>) are supported. Each certificate is validated with
the one challenge its settings name; a name that challenge cannot validate
is refused when the settings are given (a wildcard needs DNS-01, an IP
address cannot use it). DNS-01 follows the challenge name's CNAME to where
the record is written, so validation can be delegated to a zone of its own;
every written value is journaled before the provider is asked, the CA is
asked to validate only once every authoritative server of the zone answers
with it, and each value is removed once its order no longer needs it,
whatever became of the order. Only this server's own values are written and
removed; other values at the name stay. <code>status</code> lists values not removed
yet (<code>dns_values</code>), including any written through a provider the
settings no longer name or left by a native order before an import
replaced the settings, which the operator removes by hand and then
confirms with <code>certificate forget-dns-values --owner-epoch N</code>; until then
they count against the journal's bound. New contacts for the same CA update the existing
account. A generation is revoked at the CA that issued it, and only once:
signed by its account while that is still the configured one, otherwise
(the CA refused the account, it was reset, or the settings moved to
another account or CA) with the certificate's own key, which RFC 8555 7.6
accepts too. <code>certificate revoke</code> refuses an imported certificate, since
the server knows no CA for it: revoke it with its issuing CA, outside
Tetherloom, then import or issue a replacement. A revocation the CA
reports as already done is recorded with
<code>&quot;already_revoked&quot;: true</code>: the reason it gave was not necessarily applied.
A revocation takes its generation out of service when it is asked for,
before the CA is, and a replacement is due at once: a CA that fails the
request, or a crash before its answer is recorded, never puts the
certificate back. Until the answer is recorded <code>status</code> shows the generation
as <code>revoking_generation</code>; repeating the command with its <code>--operation-id</code>
learns and records it. A CA that refuses the revocation for good (such as
<code>unauthorized</code>) has its refusal recorded as the command's outcome and shown
as <code>revocation_refused</code>; the generation stays out of service.</p>
`,text:`# HTTPS and certificates

Without an \`[https]\` section and without \`acme.http01_listen\` the server
opens no network port at all; only the control socket exists. The HTTP-01
challenge responder is a setting of its own: once configured it listens
whether or not HTTPS is, so the built-in ACME client can obtain a
certificate before the HTTPS endpoint is turned on, and it answers nothing
but the challenges of an order in progress. A certificate validated with
TLS-ALPN-01 opens the HTTPS port before its first certificate, for the CA's
validation handshake alone: every other handshake fails until a certificate
is served.

With an \`[https]\` section the server listens for HTTPS, but only once a
verified certificate is in place; before that it opens no HTTPS port. The
certificate comes from the trusted local operator, through the control
socket (each command run as the server's account, as shown in [local commands](server-operation.md#local-commands)):

\`\`\`sh
# The state, with the ownership epoch the next command is built on (0
# before any certificate).
tetherloom-server certificate status --config ...

# An existing certificate: the chain, its key (here from standard input),
# and the anchors it must lead to when not a public CA.
tetherloom-server certificate import --config ... --name setup.example.org \\
    --chain chain.pem --key - --anchors private-root.pem --owner-epoch 0 < key.pem

# Or the built-in ACME client (RFC 8555) obtains and renews it, answering
# HTTP-01 on acme.http01_listen, TLS-ALPN-01 (RFC 8737) on the HTTPS
# listener, or DNS-01 through a DNS provider.
tetherloom-server certificate acme --config ... --name setup.example.org \\
    --issuer letsencrypt --contact mailto:ops@example.org --agree-terms \\
    --challenge http-01 --owner-epoch 1

# DNS-01, here with dynamic updates (RFC 2136) signed by a TSIG key whose
# base64 secret comes from standard input; --dns-provider cloudflare takes
# --dns-zone-id and an API token instead, --dns-provider route53 the hosted
# zone id and an access key (its id and secret), --dns-provider google
# --dns-project, --dns-managed-zone and a service account's JSON key.
tetherloom-server certificate acme --config ... --name '*.example.org' \\
    --issuer letsencrypt --agree-terms \\
    --challenge dns-01 --dns-provider rfc2136 --dns-server 192.0.2.53:53 \\
    --dns-zone example.org --dns-key-name acme-key --dns-credential - \\
    --owner-epoch 1 < tsig.secret

tetherloom-server certificate revoke --config ... --generation 3

# After the CA disabled the ACME account (status shows account_refused):
# a new account key and account, registered with the current settings.
tetherloom-server certificate reset-account --config ... --owner-epoch 2
\`\`\`

\`--issuer\` names the CA. For the public ones (\`letsencrypt\`, \`zerossl\`,
\`google-public-ca\`) the directory is built in, \`--staging\` picks the staging
service where the CA runs one (its certificates chain to no trusted root),
and issued chains are judged against the public roots; ZeroSSL and Google
Public CA register accounts only with an external account binding, which the
command then requires. \`step-ca\` and \`vault\` are the operator's own CA:
\`--directory\` and \`--anchors\` name it and the roots its certificates lead
to. \`custom\` reaches any other ACME server by \`--directory\`; it speaks the
same protocol but is not a tested preset, which \`status\` shows
(\`acme.tested_preset\`).

\`--agree-terms\` agrees to the terms of service the CA's directory advertises
when the command runs; \`status\` shows them (\`acme.terms\`). The agreement is
sent to the CA for those terms only: when the directory later advertises
other terms, \`status\` says so and renewal goes on, but the old agreement is
never sent for them. A CA that requires agreement to its new terms answers
\`userActionRequired\` (RFC 8555 7.3.3); renewal then stops, \`status\` shows
the terms and the page the CA names, and running \`acme --agree-terms\` again
agrees to them.

When the CA deactivates or revokes the ACME account, it accepts no request
signed by that key again (RFC 8555 7.3.6), and registering the same key
finds the same account. Renewal then stops and \`status\` says why; applying
the same ACME settings again keeps the key, and only \`reset-account\` (or
settings for another directory or binding) replaces it. The served
certificate stays until it expires.

An import or ACME configuration names the ownership epoch it was decided on
and is refused if another one changed the certificate since. Each command
prints its operation id; repeated with \`--operation-id\` and the same
arguments after a lost answer, it is answered from its record instead of
applied again.

Every bundle, imported or issued, passes one verification before it is
stored and again before it is served: the key belongs to the certificate,
the chain leads to the chosen anchors for server authentication, every name
is in its subject alternative names, and it stays valid beyond the
configured clock uncertainty. A bundle is applied to the listener whole,
never an older generation over a newer one, and an expired or revoked one
is withdrawn rather than served, as is one that new names or anchors no
longer accept. \`status\` shows the listener's receipt: when a generation was
last applied, and whether it is served now (\`serving\`), which a withdrawal
and every restart end until it is applied again. For the served certificate
\`status\` also reports whether it covers the host of \`https.origin\`
(\`origin_covered\`) and whether its issuer is publicly trusted
(\`public_issuer\`), and a mismatch is logged; neither stops it from being
served. \`https.verify_origin = false\` turns the first check off where a
frontend terminates TLS for the origin, \`https.verify_issuer = false\` the
second for a private CA or a self-signed certificate. The server encrypts
private keys and authenticates operation windows with the installation's
\`sealing.key\`. Reopening a database requires that key even on installations
that have never stored a certificate. The embedded identity engine encrypts
its secrets with \`identity.key\`. Back up the entire installation data
directory, including the database and both keys, and restore them together.
Storage layout 7 uses the embedded identity engine for accounts and sessions.
The server refuses older layouts and leaves their credentials in place. To
start a new installation, use a separate data directory and retain the original
installation backup.

The ACME client records every step before the request it enables, so a
crash or a lost answer never multiplies orders: a lost answer to a new-order
request is an unknown outcome, counted and bounded, and an order in
progress continues after a restart. Renewal follows the CA's renewal
information (RFC 9773) when offered, and otherwise
\`certificates.renew_when_remaining_percent\` of the lifetime. External
account binding (\`--eab-kid\`, \`--eab-key\`, and \`--eab-alg\` when the CA
issued the key for HS384 or HS512) and private CAs
(\`--directory-anchors\`) are supported. Each certificate is validated with
the one challenge its settings name; a name that challenge cannot validate
is refused when the settings are given (a wildcard needs DNS-01, an IP
address cannot use it). DNS-01 follows the challenge name's CNAME to where
the record is written, so validation can be delegated to a zone of its own;
every written value is journaled before the provider is asked, the CA is
asked to validate only once every authoritative server of the zone answers
with it, and each value is removed once its order no longer needs it,
whatever became of the order. Only this server's own values are written and
removed; other values at the name stay. \`status\` lists values not removed
yet (\`dns_values\`), including any written through a provider the
settings no longer name or left by a native order before an import
replaced the settings, which the operator removes by hand and then
confirms with \`certificate forget-dns-values --owner-epoch N\`; until then
they count against the journal's bound. New contacts for the same CA update the existing
account. A generation is revoked at the CA that issued it, and only once:
signed by its account while that is still the configured one, otherwise
(the CA refused the account, it was reset, or the settings moved to
another account or CA) with the certificate's own key, which RFC 8555 7.6
accepts too. \`certificate revoke\` refuses an imported certificate, since
the server knows no CA for it: revoke it with its issuing CA, outside
Tetherloom, then import or issue a replacement. A revocation the CA
reports as already done is recorded with
\`"already_revoked": true\`: the reason it gave was not necessarily applied.
A revocation takes its generation out of service when it is asked for,
before the CA is, and a replacement is due at once: a CA that fails the
request, or a crash before its answer is recorded, never puts the
certificate back. Until the answer is recorded \`status\` shows the generation
as \`revoking_generation\`; repeating the command with its \`--operation-id\`
learns and records it. A CA that refuses the revocation for good (such as
\`unauthorized\`) has its refusal recorded as the command's outcome and shown
as \`revocation_refused\`; the generation stays out of service.
`,sections:[{id:`https-and-certificates`,title:`HTTPS and certificates`}]},{id:`docs/server-identity.md`,title:`First owner and sign-in`,html:`<h1 id="first-owner-and-sign-in">First owner and sign-in</h1>
<p>With an <code>[https]</code> section configured, the server serves one HTTPS endpoint
for both first-time setup and every later sign-in, from the moment a
certificate is installed (<code>certificate import</code> or <code>certificate acme</code>); until
then it opens no HTTPS port. Local setup asks for the installation claim
token and a user name and password. Claim creates the owner and the first
network in one commit and consumes the token. After setup the owner can
sign in across restarts. If the setup response was lost, sign in and read
<code>GET /v1/setup/claim/outcome</code> with that session to retrieve the committed
owner and initial network identifiers. A missing retained result is reported
as <code>claim_outcome_unknown</code>; the lookup never repeats setup. Browser writes
must come from the configured origin
and use JSON when the route takes a body. The embedded identity engine owns
local accounts and sessions. The
password never reaches the server (OPAQUE, RFC 9807), its policy is proven at registration,
and the engine counts failed sign-ins and keeps the session, whose cookie is
<code>Secure</code>, <code>HttpOnly</code> and host-only. Failed claims lock after a configured
count. A signed-in owner changes the password by proving the current one
and the new one's policy; a change made in a session also echoes that
session's CSRF token. The change ends every earlier session of the account,
the changing browser's included, and the browser continues in a new one.</p>
<p>To use an external OpenID Provider, configure <code>[https.oidc]</code> in
<a href="#guide/deploy%2Fserver.toml"><code>deploy/server.toml</code></a>. Register a confidential client for
Authorization Code with PKCE S256 and set its redirect URI to the
<code>[https]</code> origin followed by <code>/oidc/callback</code>. Supply the client secret through
<code>TETHERLOOM_OIDC_CLIENT_SECRET</code> and configure the token authentication method
registered for the client. A private issuer can provide a PEM CA bundle.</p>
<p>Enter the installation claim token and choose <strong>Set up with OpenID Connect</strong>.
The provider authenticates the user and Tetherloom binds the verified issuer
and subject to the owner. The owner can then use <strong>Sign in with OpenID
Connect</strong> after sign-out or restart. The external account's credentials and
account lifecycle remain with the provider.</p>
<p>The <a href="#guide/proto%2Ftetherloom%2Fmanagement%2Fv1%2Fidentity.proto">identity service contract</a>
defines the gRPC methods and their HTTP bindings on this listener. Building the
management server requires the Protobuf compiler for the embedded identity
engine's build. The compiler and its well-known protobuf definitions are
build dependencies of the RPM.</p>
<p>See <a href="#guide/docs%2Fserver-https.md">HTTPS setup</a> for installing a certificate before creating the first owner.</p>
`,text:`# First owner and sign-in

With an \`[https]\` section configured, the server serves one HTTPS endpoint
for both first-time setup and every later sign-in, from the moment a
certificate is installed (\`certificate import\` or \`certificate acme\`); until
then it opens no HTTPS port. Local setup asks for the installation claim
token and a user name and password. Claim creates the owner and the first
network in one commit and consumes the token. After setup the owner can
sign in across restarts. If the setup response was lost, sign in and read
\`GET /v1/setup/claim/outcome\` with that session to retrieve the committed
owner and initial network identifiers. A missing retained result is reported
as \`claim_outcome_unknown\`; the lookup never repeats setup. Browser writes
must come from the configured origin
and use JSON when the route takes a body. The embedded identity engine owns
local accounts and sessions. The
password never reaches the server (OPAQUE, RFC 9807), its policy is proven at registration,
and the engine counts failed sign-ins and keeps the session, whose cookie is
\`Secure\`, \`HttpOnly\` and host-only. Failed claims lock after a configured
count. A signed-in owner changes the password by proving the current one
and the new one's policy; a change made in a session also echoes that
session's CSRF token. The change ends every earlier session of the account,
the changing browser's included, and the browser continues in a new one.

To use an external OpenID Provider, configure \`[https.oidc]\` in
[\`deploy/server.toml\`](../deploy/server.toml). Register a confidential client for
Authorization Code with PKCE S256 and set its redirect URI to the
\`[https]\` origin followed by \`/oidc/callback\`. Supply the client secret through
\`TETHERLOOM_OIDC_CLIENT_SECRET\` and configure the token authentication method
registered for the client. A private issuer can provide a PEM CA bundle.

Enter the installation claim token and choose **Set up with OpenID Connect**.
The provider authenticates the user and Tetherloom binds the verified issuer
and subject to the owner. The owner can then use **Sign in with OpenID
Connect** after sign-out or restart. The external account's credentials and
account lifecycle remain with the provider.

The [identity service contract](../proto/tetherloom/management/v1/identity.proto)
defines the gRPC methods and their HTTP bindings on this listener. Building the
management server requires the Protobuf compiler for the embedded identity
engine's build. The compiler and its well-known protobuf definitions are
build dependencies of the RPM.

See [HTTPS setup](server-https.md) for installing a certificate before creating the first owner.
`,sections:[{id:`first-owner-and-sign-in`,title:`First owner and sign-in`}]},{id:`docs/server-installation.md`,title:`Install the management server`,html:`<h1 id="install-the-management-server">Install the management server</h1>
<p>Signed packages for Fedora 43, 44 and 45 and Ubuntu 22.04, 24.04 and 26.04
(x86_64 and aarch64) come from the sw.foundation repository. Its signing key
is trusted only after its fingerprint matches the one published here:</p>
<pre><code class="language-text">25AA 5A83 B9CB D25E BE18  3BAA 8CFB 0BFC 7D9D F4A0
</code></pre>
<p>The repository configuration is written locally rather than downloaded, so
the repository's own server cannot change which key or checks apply.</p>
<p>Fedora:</p>
<pre><code class="language-sh">curl -fsSL -o sw-foundation.asc https://repo.sw.foundation/keys/sw.asc
gpg --show-keys --with-fingerprint sw-foundation.asc   # one key, the fingerprint above
sudo install -m 644 sw-foundation.asc /etc/pki/rpm-gpg/RPM-GPG-KEY-sw-foundation
sudo rpm --import /etc/pki/rpm-gpg/RPM-GPG-KEY-sw-foundation
sudo tee /etc/yum.repos.d/sw-foundation.repo &lt;&lt;'EOF'
[sw-foundation]
name=sw.foundation packages
baseurl=https://repo.sw.foundation/rpm/fc$releasever/
enabled=1
gpgcheck=1
repo_gpgcheck=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-sw-foundation
EOF
sudo dnf install tetherloom-server
</code></pre>
<p>Ubuntu:</p>
<pre><code class="language-sh">curl -fsSL -o sw-foundation.asc https://repo.sw.foundation/keys/sw.asc
gpg --show-keys --with-fingerprint sw-foundation.asc   # one key, the fingerprint above
sudo install -D -m 644 sw-foundation.asc /etc/apt/keyrings/sw-foundation.asc
sudo tee /etc/apt/sources.list.d/sw-foundation.sources &lt;&lt;EOF
Types: deb
URIs: https://repo.sw.foundation/deb
Suites: $(. /etc/os-release &amp;&amp; echo &quot;$VERSION_CODENAME&quot;)
Components: main
Signed-By: /etc/apt/keyrings/sw-foundation.asc
EOF
sudo apt-get update
sudo apt-get install tetherloom-server
</code></pre>
<p>Ubuntu's automatic updates do not opt into a third-party repository merely
because it was added. To opt into the sw.foundation publisher explicitly,
install <code>unattended-upgrades</code> and the supplied additive origin drop-in:</p>
<pre><code class="language-sh">sudo apt-get install unattended-upgrades
sudo install -m 644 deploy/apt/52tetherloom /etc/apt/apt.conf.d/52tetherloom
sudo unattended-upgrade --dry-run --debug
</code></pre>
<p>Run the <code>install</code> command from this source tree. The drop-in appends to
Ubuntu's existing security-update origins; it opts in <strong>all installed
packages from sw.foundation</strong>, not only this server. Review that scope and
the machine's existing automatic-update policy before installing it. The
server package does not install this opt-in itself. Remove this drop-in to
withdraw it. See Ubuntu's <a href="https://ubuntu.com/server/docs/how-to/software/automatic-updates/">automatic-update documentation</a>.</p>
<p>The service is installed disabled: review <code>/etc/tetherloom/server.toml</code>, then
<code>sudo systemctl enable --now tetherloom-server</code>. On Fedora the SELinux policy
package comes with it. Removing the package stops the service and leaves the
database in <code>/var/lib/tetherloom</code>; installing again opens the same
installation.</p>
<p>Release builds produce Fedora source packages for publication in the
<a href="https://repo.sw.foundation/rpm/SRPMS/">source RPM repository</a> and the
matching <a href="https://github.com/structured-world/tetherloom/releases">GitHub release</a>.
Version 0.1.1 predates this source-package pipeline. For releases with source
packages, each Fedora binary RPM is rebuilt from the same distribution-neutral source RPM. The source
package holds the release's sources, vendored Rust sources with their source
mappings and notices, and the UI package archives needed to build them,
so <code>rpmbuild --rebuild tetherloom-server-&lt;version&gt;-1.src.rpm</code> builds
the package on that Fedora release without network access. First install
<code>rpm-build</code> and <code>selinux-policy-devel</code>, then run <code>sudo dnf builddep</code> on that
same file to install its native build requirements.</p>
<p>The source package contains no Cargo home, registry index, Git database or
generated dependency patches. The build creates fresh working caches from
the bundled sources and regenerates Yarn's patches without network access.
Preparing source bundles and running the Linux source-export regression tests
requires Python 3.11 or newer, Git and Cargo. Rebuilding a published source RPM
uses its already exported inputs and does not require the Python exporter.</p>
<p>The server executable carries no static function-symbol table. Matching symbols
are available separately: <code>tetherloom-server-debuginfo</code> on Fedora and
<code>tetherloom-server-dbgsym</code> on Ubuntu. Install the matching version when debugging
or symbolizing profiles. Its sidecar is <code>/usr/lib/debug/usr/bin/tetherloom-server.debug</code>;
the executable's GNU debug link identifies the matching file. Unwind support is
retained in the server.</p>
<p>Standalone release executables and their matching symbol sidecars are compressed
as <code>tetherloom-server-v&lt;version&gt;-linux-&lt;arch&gt;.xz</code> and
<code>tetherloom-server-v&lt;version&gt;-linux-&lt;arch&gt;.debug.xz</code> (<code>x86_64</code> or <code>aarch64</code>).
Decompress the executable with <code>xz -d</code> and make it executable before running it.
For external debugging, decompress the matching sidecar and place it beside
the executable with the debug-link name <code>tetherloom-server.debug</code>.</p>
<p>For package recovery, reinstall the installed version with <code>sudo dnf reinstall tetherloom-server tetherloom-server-selinux</code> or <code>sudo apt-get install --reinstall tetherloom-server</code>. Keep the operator's configuration
when the package manager asks. Reinstallation is not a database rollback:
do not delete <code>/var/lib/tetherloom</code> or <code>/var/lib/private/tetherloom</code>. After
correcting an invalid configuration, use <code>sudo systemctl reset-failed tetherloom-server</code> and start the service again. On Fedora, native relabeling
uses the contexts supplied by the policy package (<code>restorecon -RF</code> of the
server binary, configuration and state paths). State-directory ancestors
must not be writable by another account or group; an unsafe ancestor is an
explicit refusal, not a reason to reset the installation. See
<a href="#guide/tests%2FREADME.md">package qualification</a> for the isolated recovery tests.</p>
<p>Before 1.0, storage formats may change incompatibly. This version uses embedded
database packages 0.14 (engine format 5 with record revisions). It refuses
v0.2.0 (engine format 4), v0.1.x and earlier format-5 directories that lack
record revisions. It leaves those directories intact. Preserve the old data
and matching executable for recovery. To use this
version, explicitly configure a new <code>data_dir</code> and set up a new installation;
its identity, accounts and keys are separate. Reinstalling a package does not
convert storage, and an older executable cannot open a newer format.</p>
<p>The package managers refuse a package or repository metadata that was
changed, is unsigned or is signed by another key. They do not tell an old
copy of the metadata from the current one: the repository's metadata
carries no signed expiry, so a server that keeps serving an old copy can
withhold newer releases from you.</p>
<p>After installation, follow <a href="#guide/docs%2Fserver-operation.md">server operation</a> and <a href="#guide/docs%2Fserver-identity.md">first owner setup</a>.</p>
<h2 id="license-and-corresponding-source">License and corresponding source</h2>
<p>The management server is distributed under <a href="#guide/server%2FLICENSE">AGPL-3.0-only</a>,
with a separate commercial licensing option available from its rights holder.
The peer and network helper are distributed under <a href="#guide/LICENSE-APACHE">Apache-2.0</a>.
The source for the installed version is available through the public
<a href="https://repo.sw.foundation/rpm/SRPMS/">source RPM repository</a>, including
the source RPM and its dependencies for Fedora. Preserve that version when
rebuilding or recovering a management installation. Users interacting with
the management server over a network can obtain the corresponding source
for the version they are using from the operator's source offer.</p>
`,text:`# Install the management server

Signed packages for Fedora 43, 44 and 45 and Ubuntu 22.04, 24.04 and 26.04
(x86_64 and aarch64) come from the sw.foundation repository. Its signing key
is trusted only after its fingerprint matches the one published here:

\`\`\`text
25AA 5A83 B9CB D25E BE18  3BAA 8CFB 0BFC 7D9D F4A0
\`\`\`

The repository configuration is written locally rather than downloaded, so
the repository's own server cannot change which key or checks apply.

Fedora:

\`\`\`sh
curl -fsSL -o sw-foundation.asc https://repo.sw.foundation/keys/sw.asc
gpg --show-keys --with-fingerprint sw-foundation.asc   # one key, the fingerprint above
sudo install -m 644 sw-foundation.asc /etc/pki/rpm-gpg/RPM-GPG-KEY-sw-foundation
sudo rpm --import /etc/pki/rpm-gpg/RPM-GPG-KEY-sw-foundation
sudo tee /etc/yum.repos.d/sw-foundation.repo <<'EOF'
[sw-foundation]
name=sw.foundation packages
baseurl=https://repo.sw.foundation/rpm/fc$releasever/
enabled=1
gpgcheck=1
repo_gpgcheck=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-sw-foundation
EOF
sudo dnf install tetherloom-server
\`\`\`

Ubuntu:

\`\`\`sh
curl -fsSL -o sw-foundation.asc https://repo.sw.foundation/keys/sw.asc
gpg --show-keys --with-fingerprint sw-foundation.asc   # one key, the fingerprint above
sudo install -D -m 644 sw-foundation.asc /etc/apt/keyrings/sw-foundation.asc
sudo tee /etc/apt/sources.list.d/sw-foundation.sources <<EOF
Types: deb
URIs: https://repo.sw.foundation/deb
Suites: $(. /etc/os-release && echo "$VERSION_CODENAME")
Components: main
Signed-By: /etc/apt/keyrings/sw-foundation.asc
EOF
sudo apt-get update
sudo apt-get install tetherloom-server
\`\`\`

Ubuntu's automatic updates do not opt into a third-party repository merely
because it was added. To opt into the sw.foundation publisher explicitly,
install \`unattended-upgrades\` and the supplied additive origin drop-in:

\`\`\`sh
sudo apt-get install unattended-upgrades
sudo install -m 644 deploy/apt/52tetherloom /etc/apt/apt.conf.d/52tetherloom
sudo unattended-upgrade --dry-run --debug
\`\`\`

Run the \`install\` command from this source tree. The drop-in appends to
Ubuntu's existing security-update origins; it opts in **all installed
packages from sw.foundation**, not only this server. Review that scope and
the machine's existing automatic-update policy before installing it. The
server package does not install this opt-in itself. Remove this drop-in to
withdraw it. See Ubuntu's [automatic-update documentation](https://ubuntu.com/server/docs/how-to/software/automatic-updates/).

The service is installed disabled: review \`/etc/tetherloom/server.toml\`, then
\`sudo systemctl enable --now tetherloom-server\`. On Fedora the SELinux policy
package comes with it. Removing the package stops the service and leaves the
database in \`/var/lib/tetherloom\`; installing again opens the same
installation.

Release builds produce Fedora source packages for publication in the
[source RPM repository](https://repo.sw.foundation/rpm/SRPMS/) and the
matching [GitHub release](https://github.com/structured-world/tetherloom/releases).
Version 0.1.1 predates this source-package pipeline. For releases with source
packages, each Fedora binary RPM is rebuilt from the same distribution-neutral source RPM. The source
package holds the release's sources, vendored Rust sources with their source
mappings and notices, and the UI package archives needed to build them,
so \`rpmbuild --rebuild tetherloom-server-<version>-1.src.rpm\` builds
the package on that Fedora release without network access. First install
\`rpm-build\` and \`selinux-policy-devel\`, then run \`sudo dnf builddep\` on that
same file to install its native build requirements.

The source package contains no Cargo home, registry index, Git database or
generated dependency patches. The build creates fresh working caches from
the bundled sources and regenerates Yarn's patches without network access.
Preparing source bundles and running the Linux source-export regression tests
requires Python 3.11 or newer, Git and Cargo. Rebuilding a published source RPM
uses its already exported inputs and does not require the Python exporter.

The server executable carries no static function-symbol table. Matching symbols
are available separately: \`tetherloom-server-debuginfo\` on Fedora and
\`tetherloom-server-dbgsym\` on Ubuntu. Install the matching version when debugging
or symbolizing profiles. Its sidecar is \`/usr/lib/debug/usr/bin/tetherloom-server.debug\`;
the executable's GNU debug link identifies the matching file. Unwind support is
retained in the server.

Standalone release executables and their matching symbol sidecars are compressed
as \`tetherloom-server-v<version>-linux-<arch>.xz\` and
\`tetherloom-server-v<version>-linux-<arch>.debug.xz\` (\`x86_64\` or \`aarch64\`).
Decompress the executable with \`xz -d\` and make it executable before running it.
For external debugging, decompress the matching sidecar and place it beside
the executable with the debug-link name \`tetherloom-server.debug\`.

For package recovery, reinstall the installed version with \`sudo dnf
reinstall tetherloom-server tetherloom-server-selinux\` or \`sudo apt-get
install --reinstall tetherloom-server\`. Keep the operator's configuration
when the package manager asks. Reinstallation is not a database rollback:
do not delete \`/var/lib/tetherloom\` or \`/var/lib/private/tetherloom\`. After
correcting an invalid configuration, use \`sudo systemctl reset-failed
tetherloom-server\` and start the service again. On Fedora, native relabeling
uses the contexts supplied by the policy package (\`restorecon -RF\` of the
server binary, configuration and state paths). State-directory ancestors
must not be writable by another account or group; an unsafe ancestor is an
explicit refusal, not a reason to reset the installation. See
[package qualification](../tests/README.md) for the isolated recovery tests.

Before 1.0, storage formats may change incompatibly. This version uses embedded
database packages 0.14 (engine format 5 with record revisions). It refuses
v0.2.0 (engine format 4), v0.1.x and earlier format-5 directories that lack
record revisions. It leaves those directories intact. Preserve the old data
and matching executable for recovery. To use this
version, explicitly configure a new \`data_dir\` and set up a new installation;
its identity, accounts and keys are separate. Reinstalling a package does not
convert storage, and an older executable cannot open a newer format.

The package managers refuse a package or repository metadata that was
changed, is unsigned or is signed by another key. They do not tell an old
copy of the metadata from the current one: the repository's metadata
carries no signed expiry, so a server that keeps serving an old copy can
withhold newer releases from you.

After installation, follow [server operation](server-operation.md) and [first owner setup](server-identity.md).

## License and corresponding source

The management server is distributed under [AGPL-3.0-only](../server/LICENSE),
with a separate commercial licensing option available from its rights holder.
The peer and network helper are distributed under [Apache-2.0](../LICENSE-APACHE).
The source for the installed version is available through the public
[source RPM repository](https://repo.sw.foundation/rpm/SRPMS/), including
the source RPM and its dependencies for Fedora. Preserve that version when
rebuilding or recovering a management installation. Users interacting with
the management server over a network can obtain the corresponding source
for the version they are using from the operator's source offer.
`,sections:[{id:`install-the-management-server`,title:`Install the management server`},{id:`license-and-corresponding-source`,title:`License and corresponding source`}]},{id:`docs/server-operation.md`,title:`Management server operation`,html:`<h1 id="management-server-operation">Management server operation</h1>
<p><code>tetherloom-server</code> is one process with its database embedded: no external
database, broker or cache. It runs on Linux (and macOS for development).</p>
<pre><code class="language-sh">tetherloom-server run --config /etc/tetherloom/server.toml
tetherloom-server health --config /etc/tetherloom/server.toml
tetherloom-server claim-token --config /etc/tetherloom/server.toml
</code></pre>
<ul>
<li><code>run</code> validates the whole configuration first and exits with status 78 on
any error, naming the field. It opens (or creates, on first start) the
installation in <code>storage.data_dir</code>, serves the local control socket and stops
cleanly on SIGTERM or SIGINT.</li>
<li><code>health</code> asks the running server over its control socket and prints the
answer: <code>serving</code> with the installation id after a real read of storage, or
<code>unavailable</code>. Exit status 0 only for <code>serving</code>.</li>
<li><code>claim-token</code> issues the one-time installation claim token and shows it on
the console, never in the log. Only until the installation has its owner;
issuing a new token ends the previous one.</li>
</ul>
<h2 id="local-commands">Local commands</h2>
<p>The control socket answers only the account the server runs as, so the
commands that talk to the server (<code>health</code>, <code>claim-token</code>, <code>certificate</code>) run
as that account too, root included. Under the shipped systemd unit, whose
account is dynamic, that is:</p>
<pre><code class="language-sh">systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    /usr/bin/tetherloom-server health --config /etc/tetherloom/server.toml
</code></pre>
<p>Files a command reads (a certificate chain, anchors) must be readable by that
account; a private key is better given on standard input (<code>--key -</code>), which
<code>--pipe</code> passes through.</p>
<p>The data
directory must belong to that account, and both it
and the socket directory must be closed to other accounts, as must every
directory above them (root's directories, and sticky ones like <code>/tmp</code>, are
fine). A second server on the same data directory or the same control socket
is refused, and so is any socket at that path the server did not leave
itself. A lock file beside the socket (its name plus <code>.lock</code>) marks the socket
as held and records which socket the server bound, so the socket of a killed
server is replaced on the next start and nothing else ever is. The data
directory records which installation it belongs to (<code>installation.id</code>), so a
database that lost its installation record is refused instead of silently
starting over as a new installation.</p>
<h2 id="backup-and-recovery">Backup and recovery</h2>
<p>Run the backup command as the management service account. The shipped unit
provides <code>/var/lib/tetherloom-backups</code>, an owner-only persistent directory
outside the live data directory. Each checkpoint uses a new directory within
it. The running service captures a consistent database checkpoint and its storage and
identity keys. Keep the backup, server configuration, and any independently
managed TLS keys or credentials together in protected storage. Treat the
backup as sensitive as the live data directory.</p>
<pre><code class="language-sh">systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    /usr/bin/tetherloom-server recovery --config /etc/tetherloom/server.toml \\
    backup --destination /var/lib/tetherloom-backups/checkpoint
systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    -p StateDirectory=tetherloom-backups -p StateDirectoryMode=0700 \\
    /usr/bin/tetherloom-server recovery --config /etc/tetherloom/server.toml \\
    inspect --source /var/lib/tetherloom-backups/checkpoint
</code></pre>
<p>Restoration requires a new data directory in the replacement configuration.
For the shipped systemd unit, set <code>storage.data_dir</code> to a new child of
<code>/var/lib/tetherloom</code>, for example <code>/var/lib/tetherloom/recovered</code>. The unit
manages the parent state directory, and the recovery command creates the
child. Run offline commands using the same account and persistent directory
mounts as the service, with the original service stopped.
Stop and isolate the former management authority before activating the
replacement. Inspect the recovered installation and check its owner and
policy against independently trusted records. If that confirmation cannot
be made, keep the restored copy in quarantine.</p>
<pre><code class="language-sh">systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    -p 'StateDirectory=tetherloom tetherloom-backups' -p StateDirectoryMode=0700 \\
    /usr/bin/tetherloom-server recovery --config /etc/tetherloom/server.toml \\
    restore --source /var/lib/tetherloom-backups/checkpoint
systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    -p 'StateDirectory=tetherloom tetherloom-backups' -p StateDirectoryMode=0700 \\
    /usr/bin/tetherloom-server recovery --config /etc/tetherloom/server.toml status
systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    -p 'StateDirectory=tetherloom tetherloom-backups' -p StateDirectoryMode=0700 \\
    /usr/bin/tetherloom-server recovery --config /etc/tetherloom/server.toml activate \\
    --confirm-installation INSTALLATION_UUID --confirm-owner PRINCIPAL_UUID \\
    --confirm-source-stopped --confirm-policy-reviewed
</code></pre>
<p>Use <code>unclaimed</code> as the owner only for an independently confirmed unclaimed
installation. Activation invalidates recovered sessions and enrollment
credentials, advances the trust context, and requires renewed approval of
recovered peers. Reconcile current peer identities, grants, certificate
ownership and any unresolved external effects before permitting access.
Previously issued peer configurations may survive until their signed expiry,
so verify the current authority of every participant before re-enrollment.
An operator must explicitly configure or import an eligible certificate
before the recovered management service can serve HTTPS.</p>
<p>An interrupted activation can be retried with the same confirmations. An
incomplete restore must be investigated and retried into a new directory.
Keep the original protected checkpoint until the replacement has been
verified. Recovery does not reinstall or update the server package.</p>
<h2 id="process-crash-image-protection">Process crash-image protection</h2>
<p>By default the server, certificate commands and recovery commands refuse to
read keys if process crash-image protection could not be established. On
Linux they mark their process non-dumpable; on other supported Unix systems
they set the soft and hard core size limit to zero. A Linux core size limit
alone does not protect against a core handler that receives piped images.</p>
<p>If the operating system denies this protection, fix the deployment's
seccomp or security policy first. The explicit local exception is:</p>
<pre><code class="language-toml">[lifecycle]
core_dump_protection = &quot;best_effort&quot;
</code></pre>
<p>This setting allows the process to continue after a failed protection
attempt and records a warning. A crash image may then contain storage or
TLS keys. Use it only on a host where crash images are known to stay
protected locally. Never include crash images in support bundles.</p>
<h2 id="versioned-documentation">Versioned documentation</h2>
<p>The management HTTPS endpoint serves the searchable, read-only documentation
at <code>/docs/</code> without authentication. Its OpenAPI reference is generated from
the services in that installation. To read the same release's documentation
offline, export it into a new directory and open <code>index.html</code> in a browser:</p>
<pre><code class="language-sh">tetherloom-server documentation --destination ./tetherloom-docs
</code></pre>
<p>The bundle contains a manifest with the release version, OpenAPI SHA-256
and hashes of its files. The release's documentation archive also includes
the help of the matching peer and network helper binaries. Use the reference
for the installed release, including when a newer public release exists.
Published versions are available from the <a href="https://repo.sw.foundation/manuals/tetherloom/">release documentation directory</a>.
Documentation reading and search require no credentials or API execution.</p>
<h2 id="configuration-and-source-builds">Configuration and source builds</h2>
<p>A commented configuration is in <a href="#guide/deploy%2Fserver.toml"><code>deploy/server.toml</code></a> and
a hardened systemd unit in
<a href="#guide/deploy%2Fsystemd%2Ftetherloom-server.service"><code>deploy/systemd/tetherloom-server.service</code></a>.</p>
<p>The setup page is a Vue 3 and Quasar application in <code>ui/setup</code>, embedded in
the server binary. It is built from the sources, never committed: run
<code>scripts/ui-build.sh</code> before building the server on a Unix system (it needs
the Node version in <code>ui/.node-version</code>; Yarn and the packages come pinned
through corepack and <code>ui/yarn.lock</code>). A server build without it stops and
says so.</p>
`,text:`# Management server operation

\`tetherloom-server\` is one process with its database embedded: no external
database, broker or cache. It runs on Linux (and macOS for development).

\`\`\`sh
tetherloom-server run --config /etc/tetherloom/server.toml
tetherloom-server health --config /etc/tetherloom/server.toml
tetherloom-server claim-token --config /etc/tetherloom/server.toml
\`\`\`

- \`run\` validates the whole configuration first and exits with status 78 on
  any error, naming the field. It opens (or creates, on first start) the
  installation in \`storage.data_dir\`, serves the local control socket and stops
  cleanly on SIGTERM or SIGINT.
- \`health\` asks the running server over its control socket and prints the
  answer: \`serving\` with the installation id after a real read of storage, or
  \`unavailable\`. Exit status 0 only for \`serving\`.
- \`claim-token\` issues the one-time installation claim token and shows it on
  the console, never in the log. Only until the installation has its owner;
  issuing a new token ends the previous one.

## Local commands

The control socket answers only the account the server runs as, so the
commands that talk to the server (\`health\`, \`claim-token\`, \`certificate\`) run
as that account too, root included. Under the shipped systemd unit, whose
account is dynamic, that is:

\`\`\`sh
systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    /usr/bin/tetherloom-server health --config /etc/tetherloom/server.toml
\`\`\`

Files a command reads (a certificate chain, anchors) must be readable by that
account; a private key is better given on standard input (\`--key -\`), which
\`--pipe\` passes through.

The data
directory must belong to that account, and both it
and the socket directory must be closed to other accounts, as must every
directory above them (root's directories, and sticky ones like \`/tmp\`, are
fine). A second server on the same data directory or the same control socket
is refused, and so is any socket at that path the server did not leave
itself. A lock file beside the socket (its name plus \`.lock\`) marks the socket
as held and records which socket the server bound, so the socket of a killed
server is replaced on the next start and nothing else ever is. The data
directory records which installation it belongs to (\`installation.id\`), so a
database that lost its installation record is refused instead of silently
starting over as a new installation.

## Backup and recovery

Run the backup command as the management service account. The shipped unit
provides \`/var/lib/tetherloom-backups\`, an owner-only persistent directory
outside the live data directory. Each checkpoint uses a new directory within
it. The running service captures a consistent database checkpoint and its storage and
identity keys. Keep the backup, server configuration, and any independently
managed TLS keys or credentials together in protected storage. Treat the
backup as sensitive as the live data directory.

\`\`\`sh
systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    /usr/bin/tetherloom-server recovery --config /etc/tetherloom/server.toml \\
    backup --destination /var/lib/tetherloom-backups/checkpoint
systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    -p StateDirectory=tetherloom-backups -p StateDirectoryMode=0700 \\
    /usr/bin/tetherloom-server recovery --config /etc/tetherloom/server.toml \\
    inspect --source /var/lib/tetherloom-backups/checkpoint
\`\`\`

Restoration requires a new data directory in the replacement configuration.
For the shipped systemd unit, set \`storage.data_dir\` to a new child of
\`/var/lib/tetherloom\`, for example \`/var/lib/tetherloom/recovered\`. The unit
manages the parent state directory, and the recovery command creates the
child. Run offline commands using the same account and persistent directory
mounts as the service, with the original service stopped.
Stop and isolate the former management authority before activating the
replacement. Inspect the recovered installation and check its owner and
policy against independently trusted records. If that confirmation cannot
be made, keep the restored copy in quarantine.

\`\`\`sh
systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    -p 'StateDirectory=tetherloom tetherloom-backups' -p StateDirectoryMode=0700 \\
    /usr/bin/tetherloom-server recovery --config /etc/tetherloom/server.toml \\
    restore --source /var/lib/tetherloom-backups/checkpoint
systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    -p 'StateDirectory=tetherloom tetherloom-backups' -p StateDirectoryMode=0700 \\
    /usr/bin/tetherloom-server recovery --config /etc/tetherloom/server.toml status
systemd-run --quiet --pipe --wait --collect \\
    -p DynamicUser=yes -p User=tetherloom -p Group=tetherloom \\
    -p 'StateDirectory=tetherloom tetherloom-backups' -p StateDirectoryMode=0700 \\
    /usr/bin/tetherloom-server recovery --config /etc/tetherloom/server.toml activate \\
    --confirm-installation INSTALLATION_UUID --confirm-owner PRINCIPAL_UUID \\
    --confirm-source-stopped --confirm-policy-reviewed
\`\`\`

Use \`unclaimed\` as the owner only for an independently confirmed unclaimed
installation. Activation invalidates recovered sessions and enrollment
credentials, advances the trust context, and requires renewed approval of
recovered peers. Reconcile current peer identities, grants, certificate
ownership and any unresolved external effects before permitting access.
Previously issued peer configurations may survive until their signed expiry,
so verify the current authority of every participant before re-enrollment.
An operator must explicitly configure or import an eligible certificate
before the recovered management service can serve HTTPS.

An interrupted activation can be retried with the same confirmations. An
incomplete restore must be investigated and retried into a new directory.
Keep the original protected checkpoint until the replacement has been
verified. Recovery does not reinstall or update the server package.

## Process crash-image protection

By default the server, certificate commands and recovery commands refuse to
read keys if process crash-image protection could not be established. On
Linux they mark their process non-dumpable; on other supported Unix systems
they set the soft and hard core size limit to zero. A Linux core size limit
alone does not protect against a core handler that receives piped images.

If the operating system denies this protection, fix the deployment's
seccomp or security policy first. The explicit local exception is:

\`\`\`toml
[lifecycle]
core_dump_protection = "best_effort"
\`\`\`

This setting allows the process to continue after a failed protection
attempt and records a warning. A crash image may then contain storage or
TLS keys. Use it only on a host where crash images are known to stay
protected locally. Never include crash images in support bundles.

## Versioned documentation

The management HTTPS endpoint serves the searchable, read-only documentation
at \`/docs/\` without authentication. Its OpenAPI reference is generated from
the services in that installation. To read the same release's documentation
offline, export it into a new directory and open \`index.html\` in a browser:

\`\`\`sh
tetherloom-server documentation --destination ./tetherloom-docs
\`\`\`

The bundle contains a manifest with the release version, OpenAPI SHA-256
and hashes of its files. The release's documentation archive also includes
the help of the matching peer and network helper binaries. Use the reference
for the installed release, including when a newer public release exists.
Published versions are available from the [release documentation directory](https://repo.sw.foundation/manuals/tetherloom/).
Documentation reading and search require no credentials or API execution.

## Configuration and source builds

A commented configuration is in [\`deploy/server.toml\`](../deploy/server.toml) and
a hardened systemd unit in
[\`deploy/systemd/tetherloom-server.service\`](../deploy/systemd/tetherloom-server.service).

The setup page is a Vue 3 and Quasar application in \`ui/setup\`, embedded in
the server binary. It is built from the sources, never committed: run
\`scripts/ui-build.sh\` before building the server on a Unix system (it needs
the Node version in \`ui/.node-version\`; Yarn and the packages come pinned
through corepack and \`ui/yarn.lock\`). A server build without it stops and
says so.
`,sections:[{id:`management-server-operation`,title:`Management server operation`},{id:`local-commands`,title:`Local commands`},{id:`backup-and-recovery`,title:`Backup and recovery`},{id:`process-crash-image-protection`,title:`Process crash-image protection`},{id:`versioned-documentation`,title:`Versioned documentation`},{id:`configuration-and-source-builds`,title:`Configuration and source builds`}]},{id:`docs/traffic-policy.md`,title:`Stateful traffic enforcement`,html:`<h1 id="stateful-traffic-enforcement">Stateful traffic enforcement</h1>
<p>The shared <code>tetherloom-policy</code> crate provides the Network-scoped enforcement
component used at the boundary between authenticated peer traffic and delivery.
It uses the same immutable policy compiler as resource access selection.</p>
<p>An enforcement instance belongs to one local peer in one Network. Its
configuration contains the current peer keys and generations, principal and
group memberships, assigned source prefixes, resource/provider bindings and
compiled rules. The backend supplies the authenticated remote key, session
security and chosen resource/provider context. Packet addresses never identify
the principal or choose the resource's provider.</p>
<p><code>Enforcement::forward</code> inspects the complete IPv4 or IPv6 datagram and invokes
the supplied synchronous delivery operation only if permitted. New TCP flows
require a SYN and an allowed original direction. UDP and ICMP echo state is
bound to the actual endpoints and, for echo, to its identifier and sequence.
Related ICMP errors must quote an admitted flow. An unsuccessful delivery
does not create or advance return-flow state.</p>
<p>Replies use the exact original authorization and are checked against the
current membership and resource binding. Inbound blocking prevents new
remote flows while permitted outbound connections can receive replies.
Endpoint grants additionally constrain the provider address, protocol and
port. Subnet and exit resources constrain their approved destination prefixes.</p>
<p><code>Enforcement::apply</code> installs a newer validated configuration and removes
affected flow records synchronously. An effective deny, expired permission,
removed resource or withdrawn key cannot survive as cached authority. Flows
whose current authorization remains valid survive a policy revision change.
The cached authorization interval ends at the first gap, deny or unmet
requirement, including a future rule transition without a new configuration.
The owner supplies a nondecreasing trusted clock, a finite state capacity and
TCP/datagram idle lifetimes, and invokes <code>expire</code> to reclaim idle or no longer
authorized records. A restart starts with no return-flow state.</p>
<p>The caller supplies complete, reassembled IP datagrams. Malformed lengths,
unreassembled fragments and headers that could rewrite the source or redirect
traffic after authorization are refused. Protocols without implemented return-flow
tracking require an explicit policy decision for new traffic; they do not earn
an implicit reply exception. The packet boundary operates without a database.</p>
<p>The native peer runtime owns transport authentication, configuration signature
verification, reassembly and OS delivery. The management server and enrollment
CLI alone do not provide a running VPN.</p>
`,text:`# Stateful traffic enforcement

The shared \`tetherloom-policy\` crate provides the Network-scoped enforcement
component used at the boundary between authenticated peer traffic and delivery.
It uses the same immutable policy compiler as resource access selection.

An enforcement instance belongs to one local peer in one Network. Its
configuration contains the current peer keys and generations, principal and
group memberships, assigned source prefixes, resource/provider bindings and
compiled rules. The backend supplies the authenticated remote key, session
security and chosen resource/provider context. Packet addresses never identify
the principal or choose the resource's provider.

\`Enforcement::forward\` inspects the complete IPv4 or IPv6 datagram and invokes
the supplied synchronous delivery operation only if permitted. New TCP flows
require a SYN and an allowed original direction. UDP and ICMP echo state is
bound to the actual endpoints and, for echo, to its identifier and sequence.
Related ICMP errors must quote an admitted flow. An unsuccessful delivery
does not create or advance return-flow state.

Replies use the exact original authorization and are checked against the
current membership and resource binding. Inbound blocking prevents new
remote flows while permitted outbound connections can receive replies.
Endpoint grants additionally constrain the provider address, protocol and
port. Subnet and exit resources constrain their approved destination prefixes.

\`Enforcement::apply\` installs a newer validated configuration and removes
affected flow records synchronously. An effective deny, expired permission,
removed resource or withdrawn key cannot survive as cached authority. Flows
whose current authorization remains valid survive a policy revision change.
The cached authorization interval ends at the first gap, deny or unmet
requirement, including a future rule transition without a new configuration.
The owner supplies a nondecreasing trusted clock, a finite state capacity and
TCP/datagram idle lifetimes, and invokes \`expire\` to reclaim idle or no longer
authorized records. A restart starts with no return-flow state.

The caller supplies complete, reassembled IP datagrams. Malformed lengths,
unreassembled fragments and headers that could rewrite the source or redirect
traffic after authorization are refused. Protocols without implemented return-flow
tracking require an explicit policy decision for new traffic; they do not earn
an implicit reply exception. The packet boundary operates without a database.

The native peer runtime owns transport authentication, configuration signature
verification, reassembly and OS delivery. The management server and enrollment
CLI alone do not provide a running VPN.
`,sections:[{id:`stateful-traffic-enforcement`,title:`Stateful traffic enforcement`}]},{id:`docs/wireguard-sessions.md`,title:`WireGuard peer sessions`,html:`<h1 id="wireguard-peer-sessions">WireGuard peer sessions</h1>
<p><code>tetherloom-wireguard</code> implements the WireGuard v1 session protocol using
RustCrypto's X25519, BLAKE2s, HMAC and ChaCha20-Poly1305. The library builds
with <code>no_std</code> and <code>alloc</code>; the transport owner supplies entropy, clocks,
UDP datagrams and output buffers. It never opens a database or modifies the host
network. The Linux kernel implementation is an independent interoperability peer.</p>
<h2 id="driving-a-session">Driving a session</h2>
<p>An enrolled endpoint can publish its classical WireGuard v1 profile through
the existing authenticated management channel:</p>
<pre><code class="language-sh">tetherloom-enroll sync-configuration --endpoint &quot;$endpoint&quot; --key peer.key --wireguard
</code></pre>
<p>This explicitly enables the classical-compatible profile and generates a
distinct static X25519 key in the protected peer identity file if needed.
Only its public key is published. Management binds keys to scoped peer
identities and includes them in addressed signed configurations. A previous
key stays associated with its original peer even after rotation, because an
offline correspondent can still hold an earlier valid configuration. The
configuration report includes the visible peer IDs and public WireGuard keys.</p>
<p>The managed transport entry point is <code>ManagedSession::new</code>, using a verified
<code>PeerLease</code> and decoded <code>PeerConfiguration</code> from the configuration receiver,
the local private key, the selected remote peer, enabled and permitted
capabilities, minimum protection and path MTU. <code>SessionPolicy</code> must permit the
classical profile, and both peers must advertise it with compatible versions
and assigned addresses. Each <code>ManagedReceived::Packet</code> carries its authenticated
<code>PeerKey</code> and observed session security to the resource-policy enforcement
point. <code>bound_peer</code> describes the expected directory binding. <code>apply</code> installs a newer verified
configuration, preserving an unchanged key association while applying address
and MTU changes, and dropping associations whose key, membership or permitted
protection changes. <code>expire</code>
enforces authority expiry even without traffic. The transport must schedule
that deadline independently of the WireGuard protocol's <code>next_deadline()</code>.</p>
<p>The standalone interoperability entry point remains available for explicitly
configured peers.</p>
<p>Construct a <code>PeerSession</code> with the local static key, the remote public key,
explicit pre-shared key mode, the remote peer's allowed IP prefixes and MTU.
<code>PresharedKey::none()</code> selects the ordinary WireGuard handshake. A shared key
must be supplied by an authorized external key agreement or configuration.</p>
<p>Allocate a reusable output buffer of <code>buffer_size(mtu)</code> bytes. Call <code>send</code>
with a complete IP datagram. The outgoing destination must be in the configured
peer prefixes. <code>Send::Datagram</code> consumes the packet. <code>Send::Handshake</code> emits a
control datagram and leaves that packet with the caller; <code>WaitingForHandshake</code>
leaves it with the caller without emitting anything. A transport owner may retain
pending outbound packets within its own bounded queue and retry them after key
confirmation. <code>receive</code> returns authenticated plaintext, a protocol reply or a
control event; it rejects packets with a source outside the peer prefixes.
Cryptokey routing does not replace the application's resource policy.</p>
<p>Feed <code>poll</code> after traffic and at <code>next_deadline()</code> to drive retransmission,
rekey and passive keepalives. The clock sample uses local monotonic time for
session deadlines and wall time only for the encrypted initiation timestamp.
An expired session is removed and a restarted engine creates fresh handshake
entropy and counters. A new responder session cannot send until an encrypted
confirmation arrives; previous session keys remain usable only within their
original protocol lifetime.</p>
<p>The transport selects the currently admitted peer and supplies <code>HandshakeLoad</code>
from its ingress work budget. Under load a valid first MAC is required before
the engine issues a cookie challenge bound to the datagram's source endpoint.
The transport owns peer index dispatch, endpoint validation, interface-wide
rate limits and authorized destination selection across multiple peers. Keep
the library's single-peer session state under one owner.</p>
<h2 id="verification">Verification</h2>
<p>Unit tests exercise packet exchange, authentication failure, replay, source
prefix filtering, cookie challenges, key rotation and managed authority expiry.
The management store tests enroll two independent peers, publish their keys,
verify the addressed signed snapshots and exchange ciphertext over UDP sockets.
Linux kernel tests run
in isolated user and network namespaces and configure a real WireGuard interface
through typed netlink messages. They observe bidirectional UDP payloads over IPv4
and IPv6, a rejected source in either direction, a new session after rekey and
a TCP listener accepting data from a managed userspace peer.</p>
<pre><code class="language-sh">cargo nextest run --locked -p tetherloom-wireguard
cargo nextest run --locked -p tetherloom-netd --test kernel -E 'test(/^wireguard::/)'
</code></pre>
<p>Path selection, host network plan application and service lifecycle compose
the session interface in the peer runtime. Resource policy governs plaintext
delivery. Post-quantum protection requires its own negotiated backend profile.</p>
`,text:`# WireGuard peer sessions

\`tetherloom-wireguard\` implements the WireGuard v1 session protocol using
RustCrypto's X25519, BLAKE2s, HMAC and ChaCha20-Poly1305. The library builds
with \`no_std\` and \`alloc\`; the transport owner supplies entropy, clocks,
UDP datagrams and output buffers. It never opens a database or modifies the host
network. The Linux kernel implementation is an independent interoperability peer.

## Driving a session

An enrolled endpoint can publish its classical WireGuard v1 profile through
the existing authenticated management channel:

\`\`\`sh
tetherloom-enroll sync-configuration --endpoint "$endpoint" --key peer.key --wireguard
\`\`\`

This explicitly enables the classical-compatible profile and generates a
distinct static X25519 key in the protected peer identity file if needed.
Only its public key is published. Management binds keys to scoped peer
identities and includes them in addressed signed configurations. A previous
key stays associated with its original peer even after rotation, because an
offline correspondent can still hold an earlier valid configuration. The
configuration report includes the visible peer IDs and public WireGuard keys.

The managed transport entry point is \`ManagedSession::new\`, using a verified
\`PeerLease\` and decoded \`PeerConfiguration\` from the configuration receiver,
the local private key, the selected remote peer, enabled and permitted
capabilities, minimum protection and path MTU. \`SessionPolicy\` must permit the
classical profile, and both peers must advertise it with compatible versions
and assigned addresses. Each \`ManagedReceived::Packet\` carries its authenticated
\`PeerKey\` and observed session security to the resource-policy enforcement
point. \`bound_peer\` describes the expected directory binding. \`apply\` installs a newer verified
configuration, preserving an unchanged key association while applying address
and MTU changes, and dropping associations whose key, membership or permitted
protection changes. \`expire\`
enforces authority expiry even without traffic. The transport must schedule
that deadline independently of the WireGuard protocol's \`next_deadline()\`.

The standalone interoperability entry point remains available for explicitly
configured peers.

Construct a \`PeerSession\` with the local static key, the remote public key,
explicit pre-shared key mode, the remote peer's allowed IP prefixes and MTU.
\`PresharedKey::none()\` selects the ordinary WireGuard handshake. A shared key
must be supplied by an authorized external key agreement or configuration.

Allocate a reusable output buffer of \`buffer_size(mtu)\` bytes. Call \`send\`
with a complete IP datagram. The outgoing destination must be in the configured
peer prefixes. \`Send::Datagram\` consumes the packet. \`Send::Handshake\` emits a
control datagram and leaves that packet with the caller; \`WaitingForHandshake\`
leaves it with the caller without emitting anything. A transport owner may retain
pending outbound packets within its own bounded queue and retry them after key
confirmation. \`receive\` returns authenticated plaintext, a protocol reply or a
control event; it rejects packets with a source outside the peer prefixes.
Cryptokey routing does not replace the application's resource policy.

Feed \`poll\` after traffic and at \`next_deadline()\` to drive retransmission,
rekey and passive keepalives. The clock sample uses local monotonic time for
session deadlines and wall time only for the encrypted initiation timestamp.
An expired session is removed and a restarted engine creates fresh handshake
entropy and counters. A new responder session cannot send until an encrypted
confirmation arrives; previous session keys remain usable only within their
original protocol lifetime.

The transport selects the currently admitted peer and supplies \`HandshakeLoad\`
from its ingress work budget. Under load a valid first MAC is required before
the engine issues a cookie challenge bound to the datagram's source endpoint.
The transport owns peer index dispatch, endpoint validation, interface-wide
rate limits and authorized destination selection across multiple peers. Keep
the library's single-peer session state under one owner.

## Verification

Unit tests exercise packet exchange, authentication failure, replay, source
prefix filtering, cookie challenges, key rotation and managed authority expiry.
The management store tests enroll two independent peers, publish their keys,
verify the addressed signed snapshots and exchange ciphertext over UDP sockets.
Linux kernel tests run
in isolated user and network namespaces and configure a real WireGuard interface
through typed netlink messages. They observe bidirectional UDP payloads over IPv4
and IPv6, a rejected source in either direction, a new session after rekey and
a TCP listener accepting data from a managed userspace peer.

\`\`\`sh
cargo nextest run --locked -p tetherloom-wireguard
cargo nextest run --locked -p tetherloom-netd --test kernel -E 'test(/^wireguard::/)'
\`\`\`

Path selection, host network plan application and service lifecycle compose
the session interface in the peer runtime. Resource policy governs plaintext
delivery. Post-quantum protection requires its own negotiated backend profile.
`,sections:[{id:`wireguard-peer-sessions`,title:`WireGuard peer sessions`},{id:`driving-a-session`,title:`Driving a session`},{id:`verification`,title:`Verification`}]},{id:`proto/tetherloom/management/v1/agent.proto`,title:`proto/tetherloom/management/v1/agent.proto`,text:`syntax = "proto3";

package tetherloom.management.v1;

import "google/api/annotations.proto";
import "tetherloom/management/v1/membership.proto";

// Authenticated admission and publications of an enrolled agent.
service AgentService {
  rpc AdmitChannel(AdmitAgentChannelRequest) returns (AgentChannelAdmission) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/agent/admit" body: "*"};
  }
  rpc PublishState(PublishAgentStateRequest) returns (AgentPublicationReceipt) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/agent/publish" body: "*"};
  }
  rpc FetchConfiguration(FetchAgentConfigurationRequest) returns (AgentConfigurationReply) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/agent/configuration" body: "*"};
  }
  rpc WatchConfiguration(FetchAgentConfigurationRequest) returns (stream AgentConfigurationReply) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/agent/watch" body: "*"};
  }
  rpc ReportConfigurationReceipt(ReportAgentConfigurationReceiptRequest) returns (AgentConfigurationReceipts) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/agent/receipt" body: "*"};
  }
  rpc GetConfigurationStatus(GetPeerRequest) returns (AgentConfigurationDeliveryStatus) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/networks/{network_id}/peers/{peer_id}/agent/configuration/status"};
  }
}

message AdmitAgentChannelRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = "network_id"];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = "peer_id"];
  // Enrolled identity's signature with purpose 8, including publisher_key.
  // Retry with this exact operation to recover a lost admission response.
  PeerProof proof = 3;
  // Fresh 32-byte Ed25519 public key generated by this channel's publisher.
  bytes publisher_key = 4 [json_name = "publisher_key"];
}

message AgentChannelAdmission {
  // Monotonic, nonzero server-issued epoch of this particular admission.
  uint64 epoch = 1;
  // Management signing key authenticated by this admission's HTTPS or gRPC
  // connection, used to verify addressed configurations offline.
  bytes management_key = 2 [json_name = "management_key"];
  // Current management trust epoch, authenticated by the admission response.
  uint64 policy_epoch = 3 [json_name = "policy_epoch"];
  // Management's current authenticated Unix time in seconds, for anchoring
  // finite offline authority to the peer's elapsed-time clock.
  uint64 server_time = 4 [json_name = "server_time"];
}

message PublishAgentStateRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = "network_id"];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = "peer_id"];
  // Current generation's operation window and signature by the admitted
  // channel key. The signature authenticates the exact two encoded messages.
  PeerProof proof = 3;
  // Encoded tetherloom.v1.PeerCapabilities identifying this peer's own offers.
  bytes capabilities = 4;
  // Encoded tetherloom.v1.PeerAttachments, including the channel epoch and
  // sequence allocated before gathering the observations.
  bytes attachments = 5;
}

message AgentPublicationReceipt {
  // Admitted channel epoch of the committed whole-set publication.
  uint64 epoch = 1;
  // Source sequence of the committed whole-set publication.
  uint64 sequence = 2;
  // Original server receipt instant in Unix microseconds, unchanged on retry.
  int64 received_at_micros = 3 [json_name = "received_at_micros"];
}

message AgentConfigurationBase {
  // Policy epoch of the last locally applied configuration.
  uint64 policy_epoch = 1 [json_name = "policy_epoch"];
  // Positive management generation of that revision.
  uint64 generation = 2;
  // Exact SHA-256 digest of its canonical content.
  bytes content_hash = 3 [json_name = "content_hash"];
}

message FetchAgentConfigurationRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = "network_id"];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = "peer_id"];
  // Current generation's window and channel signature over this fetch.
  PeerProof proof = 3;
  // Epoch of the admitted publisher that signs the request.
  uint64 channel_epoch = 4 [json_name = "channel_epoch"];
  // Exact installed base for delta delivery, absent to request a full snapshot.
  AgentConfigurationBase base = 5;
}

message ConfigurationResyncRequired {}

message AgentConfigurationReply {
  oneof result {
    // Encoded tetherloom.v1.SignedConfiguration, containing a full snapshot
    // or a delta from the exact base supplied by the recipient.
    bytes delivery = 1;
    // The requested base is already current; its authority is unchanged.
    AgentConfigurationBase unchanged = 2;
    // The original requested revision is no longer retained. Fetch again
    // with a fresh authenticated operation and without a base.
    ConfigurationResyncRequired resync_required = 3 [json_name = "resync_required"];
  }
}

enum AgentReceiptStage {
  AGENT_RECEIPT_STAGE_UNSPECIFIED = 0;
  // The peer has authenticated and validated the complete configuration.
  AGENT_RECEIPT_STAGE_RECEIVED = 1;
  // The peer has actually applied the configuration locally.
  AGENT_RECEIPT_STAGE_APPLIED = 2;
}

message ReportAgentConfigurationReceiptRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = "network_id"];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = "peer_id"];
  // Current generation's window and channel signature over this receipt.
  PeerProof proof = 3;
  // Epoch of the admitted publisher that signs the receipt.
  uint64 channel_epoch = 4 [json_name = "channel_epoch"];
  // Exact configuration validated or applied by the peer.
  AgentConfigurationBase revision = 5;
  // Stage actually reached on the peer, distinct from server issuance.
  AgentReceiptStage stage = 6;
}

message AgentConfigurationReceipts {
  // Most recent validated revision reported by the current identity generation.
  AgentConfigurationBase received = 1;
  // Most recent locally applied revision, absent until application is reported.
  AgentConfigurationBase applied = 2;
}

message AgentConfigurationDeliveryStatus {
  // Latest configuration issued for the current identity and trust epoch.
  AgentConfigurationBase issued = 1;
  // Absolute exclusive authority deadline of the issued configuration, if present.
  optional uint64 expires_at = 2 [json_name = "expires_at"];
  // Independently reported validation and application positions for the peer.
  AgentConfigurationReceipts receipts = 3;
}
`,html:`<pre><code>syntax = &quot;proto3&quot;;

package tetherloom.management.v1;

import &quot;google/api/annotations.proto&quot;;
import &quot;tetherloom/management/v1/membership.proto&quot;;

// Authenticated admission and publications of an enrolled agent.
service AgentService {
  rpc AdmitChannel(AdmitAgentChannelRequest) returns (AgentChannelAdmission) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/agent/admit&quot; body: &quot;*&quot;};
  }
  rpc PublishState(PublishAgentStateRequest) returns (AgentPublicationReceipt) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/agent/publish&quot; body: &quot;*&quot;};
  }
  rpc FetchConfiguration(FetchAgentConfigurationRequest) returns (AgentConfigurationReply) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/agent/configuration&quot; body: &quot;*&quot;};
  }
  rpc WatchConfiguration(FetchAgentConfigurationRequest) returns (stream AgentConfigurationReply) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/agent/watch&quot; body: &quot;*&quot;};
  }
  rpc ReportConfigurationReceipt(ReportAgentConfigurationReceiptRequest) returns (AgentConfigurationReceipts) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/agent/receipt&quot; body: &quot;*&quot;};
  }
  rpc GetConfigurationStatus(GetPeerRequest) returns (AgentConfigurationDeliveryStatus) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/networks/{network_id}/peers/{peer_id}/agent/configuration/status&quot;};
  }
}

message AdmitAgentChannelRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Enrolled identity's signature with purpose 8, including publisher_key.
  // Retry with this exact operation to recover a lost admission response.
  PeerProof proof = 3;
  // Fresh 32-byte Ed25519 public key generated by this channel's publisher.
  bytes publisher_key = 4 [json_name = &quot;publisher_key&quot;];
}

message AgentChannelAdmission {
  // Monotonic, nonzero server-issued epoch of this particular admission.
  uint64 epoch = 1;
  // Management signing key authenticated by this admission's HTTPS or gRPC
  // connection, used to verify addressed configurations offline.
  bytes management_key = 2 [json_name = &quot;management_key&quot;];
  // Current management trust epoch, authenticated by the admission response.
  uint64 policy_epoch = 3 [json_name = &quot;policy_epoch&quot;];
  // Management's current authenticated Unix time in seconds, for anchoring
  // finite offline authority to the peer's elapsed-time clock.
  uint64 server_time = 4 [json_name = &quot;server_time&quot;];
}

message PublishAgentStateRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Current generation's operation window and signature by the admitted
  // channel key. The signature authenticates the exact two encoded messages.
  PeerProof proof = 3;
  // Encoded tetherloom.v1.PeerCapabilities identifying this peer's own offers.
  bytes capabilities = 4;
  // Encoded tetherloom.v1.PeerAttachments, including the channel epoch and
  // sequence allocated before gathering the observations.
  bytes attachments = 5;
}

message AgentPublicationReceipt {
  // Admitted channel epoch of the committed whole-set publication.
  uint64 epoch = 1;
  // Source sequence of the committed whole-set publication.
  uint64 sequence = 2;
  // Original server receipt instant in Unix microseconds, unchanged on retry.
  int64 received_at_micros = 3 [json_name = &quot;received_at_micros&quot;];
}

message AgentConfigurationBase {
  // Policy epoch of the last locally applied configuration.
  uint64 policy_epoch = 1 [json_name = &quot;policy_epoch&quot;];
  // Positive management generation of that revision.
  uint64 generation = 2;
  // Exact SHA-256 digest of its canonical content.
  bytes content_hash = 3 [json_name = &quot;content_hash&quot;];
}

message FetchAgentConfigurationRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Current generation's window and channel signature over this fetch.
  PeerProof proof = 3;
  // Epoch of the admitted publisher that signs the request.
  uint64 channel_epoch = 4 [json_name = &quot;channel_epoch&quot;];
  // Exact installed base for delta delivery, absent to request a full snapshot.
  AgentConfigurationBase base = 5;
}

message ConfigurationResyncRequired {}

message AgentConfigurationReply {
  oneof result {
    // Encoded tetherloom.v1.SignedConfiguration, containing a full snapshot
    // or a delta from the exact base supplied by the recipient.
    bytes delivery = 1;
    // The requested base is already current; its authority is unchanged.
    AgentConfigurationBase unchanged = 2;
    // The original requested revision is no longer retained. Fetch again
    // with a fresh authenticated operation and without a base.
    ConfigurationResyncRequired resync_required = 3 [json_name = &quot;resync_required&quot;];
  }
}

enum AgentReceiptStage {
  AGENT_RECEIPT_STAGE_UNSPECIFIED = 0;
  // The peer has authenticated and validated the complete configuration.
  AGENT_RECEIPT_STAGE_RECEIVED = 1;
  // The peer has actually applied the configuration locally.
  AGENT_RECEIPT_STAGE_APPLIED = 2;
}

message ReportAgentConfigurationReceiptRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Current generation's window and channel signature over this receipt.
  PeerProof proof = 3;
  // Epoch of the admitted publisher that signs the receipt.
  uint64 channel_epoch = 4 [json_name = &quot;channel_epoch&quot;];
  // Exact configuration validated or applied by the peer.
  AgentConfigurationBase revision = 5;
  // Stage actually reached on the peer, distinct from server issuance.
  AgentReceiptStage stage = 6;
}

message AgentConfigurationReceipts {
  // Most recent validated revision reported by the current identity generation.
  AgentConfigurationBase received = 1;
  // Most recent locally applied revision, absent until application is reported.
  AgentConfigurationBase applied = 2;
}

message AgentConfigurationDeliveryStatus {
  // Latest configuration issued for the current identity and trust epoch.
  AgentConfigurationBase issued = 1;
  // Absolute exclusive authority deadline of the issued configuration, if present.
  optional uint64 expires_at = 2 [json_name = &quot;expires_at&quot;];
  // Independently reported validation and application positions for the peer.
  AgentConfigurationReceipts receipts = 3;
}
</code></pre>`,sections:[]},{id:`proto/tetherloom/v1/contract.proto`,title:`proto/tetherloom/v1/contract.proto`,text:`// Agent-channel wire contract, version 1.
//
// A field is added under a new number and the number of a removed field is
// never reused; an incompatible change is a new package, not a new meaning for
// an old number.
syntax = "proto3";

package tetherloom.v1;

// A random (version 4) UUID as its high and low 64 bits in big-endian order.
// Fixed-width halves decode without an allocation per identifier.
message Id {
  fixed64 high = 1;
  fixed64 low = 2;
}

// A reference to an object of a network. The network travels with every
// reference so the receiver can refuse one that points outside the network of
// the message.
message ObjectRef {
  Id network = 1;
  Id object = 2;
}

// Features a receiver must understand to process a message. A field that an
// older receiver must not skip (a security condition, a restriction) is only
// introduced together with a new value here; any field not tied to a listed
// feature is optional and an older receiver ignores it.
enum RequiredFeature {
  // Never listed; its presence marks a malformed header.
  REQUIRED_FEATURE_UNSPECIFIED = 0;
  // The message carries \`minimum_crypto_tier\`: a receiver that skipped it
  // would accept a session weaker than the sender allows.
  REQUIRED_FEATURE_MINIMUM_CRYPTO_TIER = 1;
  // The receiving peer must interpret the exact resource access projection.
  REQUIRED_FEATURE_RESOURCE_ACCESS = 2;
  // The receiving peer must verify its current identity key generation.
  REQUIRED_FEATURE_PEER_KEY_GENERATION = 3;
  // The receiving peer must understand authority-issued application bindings.
  REQUIRED_FEATURE_APP_INSTANCE_IDENTITY = 4;
}

// A tunnel backend family. Userspace and kernel implementations of one
// family speak the same wire and are one family.
enum BackendFamily {
  BACKEND_FAMILY_UNSPECIFIED = 0;
  BACKEND_FAMILY_WIREGUARD = 1;
  BACKEND_FAMILY_AMNEZIA_WG = 2;
  // Native application QUIC: streams and datagrams without a full TCP/IP
  // stack.
  BACKEND_FAMILY_QUIC = 3;
}

// What carries a backend's packets between two peers.
enum Carrier {
  CARRIER_UNSPECIFIED = 0;
  CARRIER_UDP = 1;
  CARRIER_HTTPS = 2;
  CARRIER_QUIC = 3;
}

// Cryptographic protection of a session, weakest first.
enum CryptoTier {
  CRYPTO_TIER_UNSPECIFIED = 0;
  // Classical key exchange, allowed explicitly for compatibility.
  CRYPTO_TIER_CLASSICAL_COMPATIBLE = 1;
  // A fresh hybrid post-quantum secret; authentication may be classical.
  CRYPTO_TIER_PQ_CONFIDENTIAL = 2;
  // Also a post-quantum capable proof chain, fresh binding proofs and no
  // downgrade.
  CRYPTO_TIER_PQ_STRICT = 3;
}

// What a peer does for the network.
enum PeerRole {
  PEER_ROLE_UNSPECIFIED = 0;
  PEER_ROLE_ENDPOINT = 1;
  PEER_ROLE_SUBNET_ROUTER = 2;
  PEER_ROLE_EXIT = 3;
  PEER_ROLE_RELAY = 4;
  PEER_ROLE_GATEWAY = 5;
}

enum AddressFamily {
  ADDRESS_FAMILY_UNSPECIFIED = 0;
  ADDRESS_FAMILY_IPV4 = 1;
  ADDRESS_FAMILY_IPV6 = 2;
}

// An entry of the versioned algorithm registry (key exchanges, signatures).
// The registry assigns the identifiers; an algorithm changed in any way that
// matters on the wire gets a new version, never the old one.
message AlgorithmRef {
  uint32 id = 1;
  uint32 version = 2;
}

// A versioned backend profile (an AmneziaWG obfuscation profile): its
// registry identifier and the SHA-256 of its canonical parameters, so two
// peers agree on the same parameters, not on a name.
message ProfileRef {
  uint32 id = 1;
  bytes digest = 2;
}

// What a peer offers for one backend family.
message BackendOffer {
  BackendFamily family = 1;
  // The family's wire protocol version; never 0.
  uint32 wire_version = 2;
  repeated Carrier carriers = 3;
  repeated PeerRole roles = 4;
  repeated AlgorithmRef key_exchanges = 5;
  repeated ProfileRef profiles = 6;
}

// The capabilities a peer advertises for itself: what it supports and has
// enabled. Values a receiver does not know are ignored; the minimum tier is
// a security condition and is honoured only by a receiver that lists
// REQUIRED_FEATURE_MINIMUM_CRYPTO_TIER among the features it knows.
message PeerCapabilities {
  Header header = 1;
  ObjectRef peer = 2;
  repeated BackendOffer backends = 3;
  repeated AddressFamily address_families = 4;
  repeated AlgorithmRef signatures = 5;
  // The weakest protection the peer accepts; listed in the header's
  // required features whenever set.
  CryptoTier minimum_crypto_tier = 6;
  // The protection levels the peer can establish.
  repeated CryptoTier crypto_tiers = 7;
  // The peer's distinct X25519 WireGuard static public key (32 canonical
  // little-endian octets), generated locally and bound to its identity by
  // the authenticated publication. Absent when no WireGuard key is published.
  optional bytes wireguard_public_key = 8;
}

// The opening field of every agent-channel message.
message Header {
  // The network the whole message belongs to.
  Id network = 1;
  // Features the message relies on; a receiver that does not know one of them
  // refuses the message as a whole.
  repeated RequiredFeature required_features = 2;
}

// An IPv6 address as its high and low 64 bits in big-endian order.
message Ipv6Address {
  fixed64 high = 1;
  fixed64 low = 2;
}

// A unicast address and port. The family follows from the address; zone and
// flow label are local to the sender and do not travel: the receiver of an
// IPv6 link-local address selects the zone among its own interfaces.
message Endpoint {
  oneof address {
    // An IPv4 address in big-endian order.
    fixed32 ipv4 = 1;
    Ipv6Address ipv6 = 2;
  }
  // 1 to 65535.
  uint32 port = 3;
}

// How a candidate address was learned (RFC 8445 5.1.1). A new kind is
// introduced only together with a required feature.
enum CandidateKind {
  // Never sent; its presence marks a malformed candidate.
  CANDIDATE_KIND_UNSPECIFIED = 0;
  CANDIDATE_KIND_HOST = 1;
  CANDIDATE_KIND_SERVER_REFLEXIVE = 2;
  CANDIDATE_KIND_RELAYED = 3;
}

// One underlay attachment of a peer: an interface, socket or uplink. Not an
// identity: the peer's keys and grants do not depend on it.
message Attachment {
  ObjectRef id = 1;
  // Attachments with the same value fail together (one modem, one ISP line).
  // A label among this peer's attachments only; an unset value is a label
  // too, so a sender that sets none claims shared fate, not independence.
  uint32 failure_domain = 2;
}

// An endpoint a peer is reachable at through one of its attachments over one
// carrier.
message Candidate {
  // One of the attachments listed in the same message.
  ObjectRef attachment = 1;
  Endpoint endpoint = 2;
  CandidateKind kind = 3;
  // RFC 8445 5.1.2.1: 1 to 2^31-1, unique among the peer's candidates.
  uint32 priority = 4;
  // Server-reflexive and relayed candidates: how long the observation may be
  // reused as a discovery hint, at least 1 ms, counted by the receiver from
  // its own receipt. Not a remaining NAT mapping or allocation lifetime, and
  // no permission to send traffic. A host candidate leaves it unset: it
  // stays fresh until a newer set withdraws it.
  uint32 fresh_for_ms = 5;
  // What carries packets to the endpoint; part of the candidate's identity,
  // since a port does not tell UDP from HTTPS.
  Carrier carrier = 6;
  // RFC 8445 5.1.1.3: equal for candidates of the same kind, base address,
  // server and carrier; an opaque non-zero value.
  fixed64 foundation = 7;
  // Server-reflexive candidates only: the endpoint of the host candidate of
  // the same attachment and carrier the mapping was learned from. A host or
  // relayed candidate is its own base and leaves it unset.
  Endpoint base = 8;
}

// The generation of a whole set, ordered by epoch, then sequence. Both are
// non-zero.
message AttachmentsGeneration {
  // Issued by management when it admits the authenticated channel the peer
  // publishes over.
  uint64 epoch = 1;
  // Allocated by the peer within the epoch before it gathers the set.
  uint64 sequence = 2;
}

// The attachments of a peer and the candidates it is reachable at, as a
// whole: a set of a newer generation, received over the channel admitted
// with its epoch, replaces the earlier one.
message PeerAttachments {
  Header header = 1;
  ObjectRef peer = 2;
  repeated Attachment attachments = 3;
  repeated Candidate candidates = 4;
  AttachmentsGeneration generation = 5;
}

// An addressed configuration delivery signed by the management authority
// already trusted by the peer.
message SignedConfiguration {
  // Exact serialized ConfigurationDelivery bytes from management.
  bytes delivery = 1;
  // Management's 64-byte Ed25519 signature over ASCII
  // "tetherloom.v1.ConfigurationDelivery", a zero byte, and the 32-byte
  // SHA-256 digest of delivery, in that order.
  bytes signature = 2;
}

message ConfigurationDelivery {
  // Management's Network scope and required agent-channel capabilities.
  Header header = 1;
  oneof audience {
    // Peer identity assigned by management during enrollment.
    Id peer = 2;
    // Individual application instance identity assigned by management.
    Id app_instance = 3;
  }
  // Management's positive configuration revision in the policy epoch.
  uint64 generation = 4;
  // Positive management policy epoch. Receivers reject earlier epochs.
  uint64 policy_epoch = 5;
  // Exclusive authority deadline, set by management in POSIX seconds.
  uint64 expires_at = 6;
  // Positive schema version of the canonical configuration bytes.
  uint32 schema_version = 7;
  // SHA-256 of the completed canonical configuration bytes, computed by management.
  bytes content_hash = 8;
  oneof update {
    // Complete canonical configuration for the addressed recipient.
    bytes snapshot = 9;
    // Management's update to an exact previously applied configuration.
    ConfigurationDelta delta = 10;
  }
  // Management's current enrolled identity key generation for a peer audience.
  // Required for peers with the peer key generation feature; absent for app audiences.
  uint64 peer_key_generation = 11;
}

message ConfigurationDelta {
  // Generation of the configuration management used to compute this delta.
  uint64 base_generation = 1;
  // SHA-256 of those exact base configuration bytes.
  bytes base_hash = 2;
  // Number of bytes management retains from the start of the base.
  uint32 prefix_bytes = 3;
  // Number of immediately following base bytes that management removes.
  uint32 remove_bytes = 4;
  // Replacement bytes inserted between that prefix and the remaining suffix.
  bytes replacement = 5;
}

// Transport of a service endpoint, independent of the underlying mesh carrier.
enum ServiceTransport {
  SERVICE_TRANSPORT_UNSPECIFIED = 0;
  SERVICE_TRANSPORT_TCP = 1;
  SERVICE_TRANSPORT_UDP = 2;
}

message ServiceEndpoint {
  // Explicit service transport selected by the Network owner.
  ServiceTransport transport = 1;
  // Owner-selected destination port on the provider's Network addresses, 1..65535.
  uint32 port = 2;
}

message ResourcePrefix {
  oneof address {
    // Canonical IPv4 network address, in big-endian order.
    fixed32 ipv4 = 1;
    // Canonical IPv6 network address, in big-endian order.
    Ipv6Address ipv6 = 2;
  }
  // Nonzero prefix length within the selected address family's width.
  uint32 length = 3;
}

enum ExitFamilySet {
  EXIT_FAMILY_SET_UNSPECIFIED = 0;
  EXIT_FAMILY_SET_IPV4 = 1;
  EXIT_FAMILY_SET_IPV6 = 2;
  EXIT_FAMILY_SET_DUAL_STACK = 3;
}

message ExitFamilies {
  // Explicit nonempty set of address families approved by the owner for the exit.
  ExitFamilySet families = 1;
}

message ResourceDefinition {
  // Stable server-assigned Network-scoped resource ID.
  ObjectRef resource = 1;
  // Positive management generation of this definition.
  uint64 generation = 2;
  // Owner-selected display name, independent of identity and grants.
  string name = 3;
  // Distinct Network-scoped peers approved as providers by the owner.
  repeated ObjectRef providers = 4;
  oneof target {
    // Host service on provider addresses assigned by management.
    ServiceEndpoint endpoint = 5;
    // Explicit approved nondefault routed subnet.
    ResourcePrefix subnet = 6;
    // Explicit Internet exit families.
    ExitFamilies exit = 7;
  }
}

enum ResourceAccessState {
  RESOURCE_ACCESS_STATE_UNSPECIFIED = 0;
  RESOURCE_ACCESS_STATE_PROVIDER_ONLY = 1;
  RESOURCE_ACCESS_STATE_GRANTED = 2;
}

message ResourceView {
  // Current management-approved resource definition.
  ResourceDefinition definition = 1;
  // The management-derived access decision for the addressed peer. Local
  // policy and finite authenticated membership still govern each flow.
  ResourceAccessState access = 2;
}

message PeerResourceProjection {
  // Network and required resource access feature.
  Header header = 1;
  // Exact enrolled peer addressed by this projection.
  ObjectRef peer = 2;
  // Independent visible resources, without unrelated resources or secret targets.
  repeated ResourceView resources = 3;
}

// Canonical configuration content, schema version 1.
message PeerConfiguration {
  // Network of the addressed recipient and every nested reference.
  Header header = 1;
  // Exact enrolled peer addressed by this configuration.
  ObjectRef recipient = 2;
  // Management-approved visible resources and provider assignments.
  PeerResourceProjection resources = 3;
  // Current identities of the recipient and its authorized correspondents.
  repeated PeerDirectoryEntry peers = 4;
  // Expanded scoped grants involving the recipient as requester or provider.
  repeated PeerResourceGrant grants = 5;
}

message PeerAddress {
  oneof address {
    // IPv4 host address, encoded in network byte order.
    fixed32 ipv4 = 1;
    // IPv6 host address, encoded in network byte order.
    Ipv6Address ipv6 = 2;
  }
}

message PeerDirectoryEntry {
  // Stable scoped identity assigned by management.
  ObjectRef peer = 1;
  // Current enrolled 32-byte Ed25519 identity public key, from management.
  bytes identity_key = 2;
  // Current management-issued key generation.
  uint64 key_generation = 3;
  // Host addresses currently allocated by management to this identity.
  repeated PeerAddress addresses = 4;
  // Exclusive ephemeral membership deadline in Unix microseconds, if any.
  optional uint64 expires_at_micros = 5;
  // Last accepted advertisement by this identity, if it has published.
  PeerPublication publication = 6;
  // Canonical reserved private DNS alias of this peer in this Network, if assigned.
  // Management withdraws it in subsequent configurations on rename or revocation.
  optional string dns_alias = 7;
  // Present only for an approved independently enrolled application. Its
  // peer and key generation come from this same signed directory entry.
  AppInstanceBinding app_instance = 8;
}

message AppInstanceBinding {
  // Network-scoped application class issued by the registration authority.
  ObjectRef app = 1;
  // Stable installation ID issued by management at enrollment.
  ObjectRef instance = 2;
  // Principal that owns the enrolled installation in this Network.
  ObjectRef owner = 3;
  // Registration authority that authorized the application's enrollment.
  ObjectRef registration_authority = 4;
}

message PeerPublication {
  // Original capability offers of the source peer.
  PeerCapabilities capabilities = 1;
  // Original whole-set observations and source generation of the peer.
  PeerAttachments attachments = 2;
  // Management receipt instant in Unix microseconds, unchanged on replay.
  // A finite hint expires from this instant even when delivered later.
  uint64 received_at_micros = 3;
}

message PeerResourceGrant {
  // Management-authorized requester of the resource.
  ObjectRef requester = 1;
  // Management-defined resource this requester may access.
  ObjectRef resource = 2;
}
`,html:`<pre><code>// Agent-channel wire contract, version 1.
//
// A field is added under a new number and the number of a removed field is
// never reused; an incompatible change is a new package, not a new meaning for
// an old number.
syntax = &quot;proto3&quot;;

package tetherloom.v1;

// A random (version 4) UUID as its high and low 64 bits in big-endian order.
// Fixed-width halves decode without an allocation per identifier.
message Id {
  fixed64 high = 1;
  fixed64 low = 2;
}

// A reference to an object of a network. The network travels with every
// reference so the receiver can refuse one that points outside the network of
// the message.
message ObjectRef {
  Id network = 1;
  Id object = 2;
}

// Features a receiver must understand to process a message. A field that an
// older receiver must not skip (a security condition, a restriction) is only
// introduced together with a new value here; any field not tied to a listed
// feature is optional and an older receiver ignores it.
enum RequiredFeature {
  // Never listed; its presence marks a malformed header.
  REQUIRED_FEATURE_UNSPECIFIED = 0;
  // The message carries \`minimum_crypto_tier\`: a receiver that skipped it
  // would accept a session weaker than the sender allows.
  REQUIRED_FEATURE_MINIMUM_CRYPTO_TIER = 1;
  // The receiving peer must interpret the exact resource access projection.
  REQUIRED_FEATURE_RESOURCE_ACCESS = 2;
  // The receiving peer must verify its current identity key generation.
  REQUIRED_FEATURE_PEER_KEY_GENERATION = 3;
  // The receiving peer must understand authority-issued application bindings.
  REQUIRED_FEATURE_APP_INSTANCE_IDENTITY = 4;
}

// A tunnel backend family. Userspace and kernel implementations of one
// family speak the same wire and are one family.
enum BackendFamily {
  BACKEND_FAMILY_UNSPECIFIED = 0;
  BACKEND_FAMILY_WIREGUARD = 1;
  BACKEND_FAMILY_AMNEZIA_WG = 2;
  // Native application QUIC: streams and datagrams without a full TCP/IP
  // stack.
  BACKEND_FAMILY_QUIC = 3;
}

// What carries a backend's packets between two peers.
enum Carrier {
  CARRIER_UNSPECIFIED = 0;
  CARRIER_UDP = 1;
  CARRIER_HTTPS = 2;
  CARRIER_QUIC = 3;
}

// Cryptographic protection of a session, weakest first.
enum CryptoTier {
  CRYPTO_TIER_UNSPECIFIED = 0;
  // Classical key exchange, allowed explicitly for compatibility.
  CRYPTO_TIER_CLASSICAL_COMPATIBLE = 1;
  // A fresh hybrid post-quantum secret; authentication may be classical.
  CRYPTO_TIER_PQ_CONFIDENTIAL = 2;
  // Also a post-quantum capable proof chain, fresh binding proofs and no
  // downgrade.
  CRYPTO_TIER_PQ_STRICT = 3;
}

// What a peer does for the network.
enum PeerRole {
  PEER_ROLE_UNSPECIFIED = 0;
  PEER_ROLE_ENDPOINT = 1;
  PEER_ROLE_SUBNET_ROUTER = 2;
  PEER_ROLE_EXIT = 3;
  PEER_ROLE_RELAY = 4;
  PEER_ROLE_GATEWAY = 5;
}

enum AddressFamily {
  ADDRESS_FAMILY_UNSPECIFIED = 0;
  ADDRESS_FAMILY_IPV4 = 1;
  ADDRESS_FAMILY_IPV6 = 2;
}

// An entry of the versioned algorithm registry (key exchanges, signatures).
// The registry assigns the identifiers; an algorithm changed in any way that
// matters on the wire gets a new version, never the old one.
message AlgorithmRef {
  uint32 id = 1;
  uint32 version = 2;
}

// A versioned backend profile (an AmneziaWG obfuscation profile): its
// registry identifier and the SHA-256 of its canonical parameters, so two
// peers agree on the same parameters, not on a name.
message ProfileRef {
  uint32 id = 1;
  bytes digest = 2;
}

// What a peer offers for one backend family.
message BackendOffer {
  BackendFamily family = 1;
  // The family's wire protocol version; never 0.
  uint32 wire_version = 2;
  repeated Carrier carriers = 3;
  repeated PeerRole roles = 4;
  repeated AlgorithmRef key_exchanges = 5;
  repeated ProfileRef profiles = 6;
}

// The capabilities a peer advertises for itself: what it supports and has
// enabled. Values a receiver does not know are ignored; the minimum tier is
// a security condition and is honoured only by a receiver that lists
// REQUIRED_FEATURE_MINIMUM_CRYPTO_TIER among the features it knows.
message PeerCapabilities {
  Header header = 1;
  ObjectRef peer = 2;
  repeated BackendOffer backends = 3;
  repeated AddressFamily address_families = 4;
  repeated AlgorithmRef signatures = 5;
  // The weakest protection the peer accepts; listed in the header's
  // required features whenever set.
  CryptoTier minimum_crypto_tier = 6;
  // The protection levels the peer can establish.
  repeated CryptoTier crypto_tiers = 7;
  // The peer's distinct X25519 WireGuard static public key (32 canonical
  // little-endian octets), generated locally and bound to its identity by
  // the authenticated publication. Absent when no WireGuard key is published.
  optional bytes wireguard_public_key = 8;
}

// The opening field of every agent-channel message.
message Header {
  // The network the whole message belongs to.
  Id network = 1;
  // Features the message relies on; a receiver that does not know one of them
  // refuses the message as a whole.
  repeated RequiredFeature required_features = 2;
}

// An IPv6 address as its high and low 64 bits in big-endian order.
message Ipv6Address {
  fixed64 high = 1;
  fixed64 low = 2;
}

// A unicast address and port. The family follows from the address; zone and
// flow label are local to the sender and do not travel: the receiver of an
// IPv6 link-local address selects the zone among its own interfaces.
message Endpoint {
  oneof address {
    // An IPv4 address in big-endian order.
    fixed32 ipv4 = 1;
    Ipv6Address ipv6 = 2;
  }
  // 1 to 65535.
  uint32 port = 3;
}

// How a candidate address was learned (RFC 8445 5.1.1). A new kind is
// introduced only together with a required feature.
enum CandidateKind {
  // Never sent; its presence marks a malformed candidate.
  CANDIDATE_KIND_UNSPECIFIED = 0;
  CANDIDATE_KIND_HOST = 1;
  CANDIDATE_KIND_SERVER_REFLEXIVE = 2;
  CANDIDATE_KIND_RELAYED = 3;
}

// One underlay attachment of a peer: an interface, socket or uplink. Not an
// identity: the peer's keys and grants do not depend on it.
message Attachment {
  ObjectRef id = 1;
  // Attachments with the same value fail together (one modem, one ISP line).
  // A label among this peer's attachments only; an unset value is a label
  // too, so a sender that sets none claims shared fate, not independence.
  uint32 failure_domain = 2;
}

// An endpoint a peer is reachable at through one of its attachments over one
// carrier.
message Candidate {
  // One of the attachments listed in the same message.
  ObjectRef attachment = 1;
  Endpoint endpoint = 2;
  CandidateKind kind = 3;
  // RFC 8445 5.1.2.1: 1 to 2^31-1, unique among the peer's candidates.
  uint32 priority = 4;
  // Server-reflexive and relayed candidates: how long the observation may be
  // reused as a discovery hint, at least 1 ms, counted by the receiver from
  // its own receipt. Not a remaining NAT mapping or allocation lifetime, and
  // no permission to send traffic. A host candidate leaves it unset: it
  // stays fresh until a newer set withdraws it.
  uint32 fresh_for_ms = 5;
  // What carries packets to the endpoint; part of the candidate's identity,
  // since a port does not tell UDP from HTTPS.
  Carrier carrier = 6;
  // RFC 8445 5.1.1.3: equal for candidates of the same kind, base address,
  // server and carrier; an opaque non-zero value.
  fixed64 foundation = 7;
  // Server-reflexive candidates only: the endpoint of the host candidate of
  // the same attachment and carrier the mapping was learned from. A host or
  // relayed candidate is its own base and leaves it unset.
  Endpoint base = 8;
}

// The generation of a whole set, ordered by epoch, then sequence. Both are
// non-zero.
message AttachmentsGeneration {
  // Issued by management when it admits the authenticated channel the peer
  // publishes over.
  uint64 epoch = 1;
  // Allocated by the peer within the epoch before it gathers the set.
  uint64 sequence = 2;
}

// The attachments of a peer and the candidates it is reachable at, as a
// whole: a set of a newer generation, received over the channel admitted
// with its epoch, replaces the earlier one.
message PeerAttachments {
  Header header = 1;
  ObjectRef peer = 2;
  repeated Attachment attachments = 3;
  repeated Candidate candidates = 4;
  AttachmentsGeneration generation = 5;
}

// An addressed configuration delivery signed by the management authority
// already trusted by the peer.
message SignedConfiguration {
  // Exact serialized ConfigurationDelivery bytes from management.
  bytes delivery = 1;
  // Management's 64-byte Ed25519 signature over ASCII
  // &quot;tetherloom.v1.ConfigurationDelivery&quot;, a zero byte, and the 32-byte
  // SHA-256 digest of delivery, in that order.
  bytes signature = 2;
}

message ConfigurationDelivery {
  // Management's Network scope and required agent-channel capabilities.
  Header header = 1;
  oneof audience {
    // Peer identity assigned by management during enrollment.
    Id peer = 2;
    // Individual application instance identity assigned by management.
    Id app_instance = 3;
  }
  // Management's positive configuration revision in the policy epoch.
  uint64 generation = 4;
  // Positive management policy epoch. Receivers reject earlier epochs.
  uint64 policy_epoch = 5;
  // Exclusive authority deadline, set by management in POSIX seconds.
  uint64 expires_at = 6;
  // Positive schema version of the canonical configuration bytes.
  uint32 schema_version = 7;
  // SHA-256 of the completed canonical configuration bytes, computed by management.
  bytes content_hash = 8;
  oneof update {
    // Complete canonical configuration for the addressed recipient.
    bytes snapshot = 9;
    // Management's update to an exact previously applied configuration.
    ConfigurationDelta delta = 10;
  }
  // Management's current enrolled identity key generation for a peer audience.
  // Required for peers with the peer key generation feature; absent for app audiences.
  uint64 peer_key_generation = 11;
}

message ConfigurationDelta {
  // Generation of the configuration management used to compute this delta.
  uint64 base_generation = 1;
  // SHA-256 of those exact base configuration bytes.
  bytes base_hash = 2;
  // Number of bytes management retains from the start of the base.
  uint32 prefix_bytes = 3;
  // Number of immediately following base bytes that management removes.
  uint32 remove_bytes = 4;
  // Replacement bytes inserted between that prefix and the remaining suffix.
  bytes replacement = 5;
}

// Transport of a service endpoint, independent of the underlying mesh carrier.
enum ServiceTransport {
  SERVICE_TRANSPORT_UNSPECIFIED = 0;
  SERVICE_TRANSPORT_TCP = 1;
  SERVICE_TRANSPORT_UDP = 2;
}

message ServiceEndpoint {
  // Explicit service transport selected by the Network owner.
  ServiceTransport transport = 1;
  // Owner-selected destination port on the provider's Network addresses, 1..65535.
  uint32 port = 2;
}

message ResourcePrefix {
  oneof address {
    // Canonical IPv4 network address, in big-endian order.
    fixed32 ipv4 = 1;
    // Canonical IPv6 network address, in big-endian order.
    Ipv6Address ipv6 = 2;
  }
  // Nonzero prefix length within the selected address family's width.
  uint32 length = 3;
}

enum ExitFamilySet {
  EXIT_FAMILY_SET_UNSPECIFIED = 0;
  EXIT_FAMILY_SET_IPV4 = 1;
  EXIT_FAMILY_SET_IPV6 = 2;
  EXIT_FAMILY_SET_DUAL_STACK = 3;
}

message ExitFamilies {
  // Explicit nonempty set of address families approved by the owner for the exit.
  ExitFamilySet families = 1;
}

message ResourceDefinition {
  // Stable server-assigned Network-scoped resource ID.
  ObjectRef resource = 1;
  // Positive management generation of this definition.
  uint64 generation = 2;
  // Owner-selected display name, independent of identity and grants.
  string name = 3;
  // Distinct Network-scoped peers approved as providers by the owner.
  repeated ObjectRef providers = 4;
  oneof target {
    // Host service on provider addresses assigned by management.
    ServiceEndpoint endpoint = 5;
    // Explicit approved nondefault routed subnet.
    ResourcePrefix subnet = 6;
    // Explicit Internet exit families.
    ExitFamilies exit = 7;
  }
}

enum ResourceAccessState {
  RESOURCE_ACCESS_STATE_UNSPECIFIED = 0;
  RESOURCE_ACCESS_STATE_PROVIDER_ONLY = 1;
  RESOURCE_ACCESS_STATE_GRANTED = 2;
}

message ResourceView {
  // Current management-approved resource definition.
  ResourceDefinition definition = 1;
  // The management-derived access decision for the addressed peer. Local
  // policy and finite authenticated membership still govern each flow.
  ResourceAccessState access = 2;
}

message PeerResourceProjection {
  // Network and required resource access feature.
  Header header = 1;
  // Exact enrolled peer addressed by this projection.
  ObjectRef peer = 2;
  // Independent visible resources, without unrelated resources or secret targets.
  repeated ResourceView resources = 3;
}

// Canonical configuration content, schema version 1.
message PeerConfiguration {
  // Network of the addressed recipient and every nested reference.
  Header header = 1;
  // Exact enrolled peer addressed by this configuration.
  ObjectRef recipient = 2;
  // Management-approved visible resources and provider assignments.
  PeerResourceProjection resources = 3;
  // Current identities of the recipient and its authorized correspondents.
  repeated PeerDirectoryEntry peers = 4;
  // Expanded scoped grants involving the recipient as requester or provider.
  repeated PeerResourceGrant grants = 5;
}

message PeerAddress {
  oneof address {
    // IPv4 host address, encoded in network byte order.
    fixed32 ipv4 = 1;
    // IPv6 host address, encoded in network byte order.
    Ipv6Address ipv6 = 2;
  }
}

message PeerDirectoryEntry {
  // Stable scoped identity assigned by management.
  ObjectRef peer = 1;
  // Current enrolled 32-byte Ed25519 identity public key, from management.
  bytes identity_key = 2;
  // Current management-issued key generation.
  uint64 key_generation = 3;
  // Host addresses currently allocated by management to this identity.
  repeated PeerAddress addresses = 4;
  // Exclusive ephemeral membership deadline in Unix microseconds, if any.
  optional uint64 expires_at_micros = 5;
  // Last accepted advertisement by this identity, if it has published.
  PeerPublication publication = 6;
  // Canonical reserved private DNS alias of this peer in this Network, if assigned.
  // Management withdraws it in subsequent configurations on rename or revocation.
  optional string dns_alias = 7;
  // Present only for an approved independently enrolled application. Its
  // peer and key generation come from this same signed directory entry.
  AppInstanceBinding app_instance = 8;
}

message AppInstanceBinding {
  // Network-scoped application class issued by the registration authority.
  ObjectRef app = 1;
  // Stable installation ID issued by management at enrollment.
  ObjectRef instance = 2;
  // Principal that owns the enrolled installation in this Network.
  ObjectRef owner = 3;
  // Registration authority that authorized the application's enrollment.
  ObjectRef registration_authority = 4;
}

message PeerPublication {
  // Original capability offers of the source peer.
  PeerCapabilities capabilities = 1;
  // Original whole-set observations and source generation of the peer.
  PeerAttachments attachments = 2;
  // Management receipt instant in Unix microseconds, unchanged on replay.
  // A finite hint expires from this instant even when delivered later.
  uint64 received_at_micros = 3;
}

message PeerResourceGrant {
  // Management-authorized requester of the resource.
  ObjectRef requester = 1;
  // Management-defined resource this requester may access.
  ObjectRef resource = 2;
}
</code></pre>`,sections:[]},{id:`LICENSE-APACHE`,title:`LICENSE-APACHE`,text:`                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright 2026 Dmitry Prudnikov

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
`,html:`<pre><code>                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      &quot;License&quot; shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      &quot;Licensor&quot; shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      &quot;Legal Entity&quot; shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      &quot;control&quot; means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      &quot;You&quot; (or &quot;Your&quot;) shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      &quot;Source&quot; form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      &quot;Object&quot; form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      &quot;Work&quot; shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      &quot;Derivative Works&quot; shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      &quot;Contribution&quot; shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, &quot;submitted&quot;
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as &quot;Not a Contribution.&quot;

      &quot;Contributor&quot; shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a &quot;NOTICE&quot; text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an &quot;AS IS&quot; BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets &quot;[]&quot;
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same &quot;printed page&quot; as the copyright notice for easier
      identification within third-party archives.

   Copyright 2026 Dmitry Prudnikov

   Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
</code></pre>`,sections:[]},{id:`deploy/netd.toml`,title:`deploy/netd.toml`,text:`# Configuration of the Tetherloom network helper (tetherloom-netd).
# Every key is required; an unknown key stops the start (exit 78).

# The Unix socket the peer runtime connects to. The unit's RuntimeDirectory
# creates its directory.
socket = "/run/tetherloom-netd/netd.sock"

# The journal of what the helper created, read again after a crash or a
# restart. Must belong to the helper's account and be closed to others; the
# unit's StateDirectory creates it so.
state_directory = "/var/lib/tetherloom-netd"

# The installed unprivileged peer account. The helper accepts only its
# kernel-reported UID. A standalone laboratory can choose client_uid instead.
client_user = "tetherloom-peer"
`,html:`<pre><code># Configuration of the Tetherloom network helper (tetherloom-netd).
# Every key is required; an unknown key stops the start (exit 78).

# The Unix socket the peer runtime connects to. The unit's RuntimeDirectory
# creates its directory.
socket = &quot;/run/tetherloom-netd/netd.sock&quot;

# The journal of what the helper created, read again after a crash or a
# restart. Must belong to the helper's account and be closed to others; the
# unit's StateDirectory creates it so.
state_directory = &quot;/var/lib/tetherloom-netd&quot;

# The installed unprivileged peer account. The helper accepts only its
# kernel-reported UID. A standalone laboratory can choose client_uid instead.
client_user = &quot;tetherloom-peer&quot;
</code></pre>`,sections:[]},{id:`deploy/systemd/tetherloom-netd.service`,title:`deploy/systemd/tetherloom-netd.service`,text:`# Tetherloom network helper of a peer as one system service.
#
# Install: the binary at /usr/bin/tetherloom-netd, this unit in
# /etc/systemd/system/, the configuration at /etc/tetherloom/netd.toml (see
# deploy/netd.toml), the account from deploy/sysusers.d/tetherloom-netd.conf
# (systemd-sysusers) and, where the plan carries DNS, the polkit rule
# deploy/polkit/50-tetherloom-netd.rules in /etc/polkit-1/rules.d/.
#
# The helper holds CAP_NET_ADMIN and nothing else. It starts before the
# network so that the networks of the previous boot's plan are closed before
# any interface comes up: by the leak guard, or, when nftables cannot take it,
# by routing rules that prohibit them. systemd does not hold the network back
# for a failed firewall (network-pre.target orders, it does not require), so
# the helper closes the networks itself before it reports started; stopping
# or restarting it leaves the network as it is (the peer runtime tears its
# plan down).
#
# This unit, its ordering at boot and the polkit rule are exercised on a
# disposable machine by peer/tetherloom-netd/tests/system.rs; a change here
# is checked there.
[Unit]
Description=Tetherloom network helper
Documentation=https://github.com/structured-world/tetherloom
DefaultDependencies=no
After=local-fs.target systemd-sysusers.service
Before=network-pre.target shutdown.target
Wants=network-pre.target
Conflicts=shutdown.target
# A start that fails (a journal it cannot read, a socket it cannot bind) is
# retried for as long as it fails, not given up after the default burst.
StartLimitIntervalSec=0

[Service]
# Started once it says so (sd_notify), after closing the recorded networks:
# network-pre.target, and every network unit after it, waits for that.
Type=notify
ExecStart=/usr/bin/tetherloom-netd run --config /etc/tetherloom/netd.toml
Restart=on-failure
RestartSec=1s
# An invalid configuration (exit 78) is not fixed by restarting.
RestartPreventExitStatus=78

# A static account, so polkit can name it and the journal directory keeps
# its owner across restarts.
User=tetherloom-netd
Group=tetherloom-netd
# /var/lib/tetherloom-netd holds the journal, owner-only. /run/tetherloom-netd
# holds the socket; the peer runtime runs as another account and must reach
# it, and the helper answers only the configured account.
StateDirectory=tetherloom-netd
StateDirectoryMode=0700
RuntimeDirectory=tetherloom-netd
RuntimeDirectoryMode=0755
UMask=0077

# The right to change the host's network, and no other.
AmbientCapabilities=CAP_NET_ADMIN
CapabilityBoundingSet=CAP_NET_ADMIN
NoNewPrivileges=yes

# The tunnel device is the only device it opens.
DevicePolicy=closed
DeviceAllow=/dev/net/tun rw
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectKernelLogs=yes
ProtectControlGroups=yes
ProtectClock=yes
ProtectHostname=yes
RestrictSUIDSGID=yes
RestrictRealtime=yes
RestrictNamespaces=yes
LockPersonality=yes
MemoryDenyWriteExecute=yes
# Unix for its socket and the system bus, netlink for the kernel's network
# configuration. It opens no IP socket.
RestrictAddressFamilies=AF_UNIX AF_NETLINK
SystemCallArchitectures=native
SystemCallFilter=@system-service
SystemCallFilter=~@privileged @resources

[Install]
WantedBy=multi-user.target
`,html:`<pre><code># Tetherloom network helper of a peer as one system service.
#
# Install: the binary at /usr/bin/tetherloom-netd, this unit in
# /etc/systemd/system/, the configuration at /etc/tetherloom/netd.toml (see
# deploy/netd.toml), the account from deploy/sysusers.d/tetherloom-netd.conf
# (systemd-sysusers) and, where the plan carries DNS, the polkit rule
# deploy/polkit/50-tetherloom-netd.rules in /etc/polkit-1/rules.d/.
#
# The helper holds CAP_NET_ADMIN and nothing else. It starts before the
# network so that the networks of the previous boot's plan are closed before
# any interface comes up: by the leak guard, or, when nftables cannot take it,
# by routing rules that prohibit them. systemd does not hold the network back
# for a failed firewall (network-pre.target orders, it does not require), so
# the helper closes the networks itself before it reports started; stopping
# or restarting it leaves the network as it is (the peer runtime tears its
# plan down).
#
# This unit, its ordering at boot and the polkit rule are exercised on a
# disposable machine by peer/tetherloom-netd/tests/system.rs; a change here
# is checked there.
[Unit]
Description=Tetherloom network helper
Documentation=https://github.com/structured-world/tetherloom
DefaultDependencies=no
After=local-fs.target systemd-sysusers.service
Before=network-pre.target shutdown.target
Wants=network-pre.target
Conflicts=shutdown.target
# A start that fails (a journal it cannot read, a socket it cannot bind) is
# retried for as long as it fails, not given up after the default burst.
StartLimitIntervalSec=0

[Service]
# Started once it says so (sd_notify), after closing the recorded networks:
# network-pre.target, and every network unit after it, waits for that.
Type=notify
ExecStart=/usr/bin/tetherloom-netd run --config /etc/tetherloom/netd.toml
Restart=on-failure
RestartSec=1s
# An invalid configuration (exit 78) is not fixed by restarting.
RestartPreventExitStatus=78

# A static account, so polkit can name it and the journal directory keeps
# its owner across restarts.
User=tetherloom-netd
Group=tetherloom-netd
# /var/lib/tetherloom-netd holds the journal, owner-only. /run/tetherloom-netd
# holds the socket; the peer runtime runs as another account and must reach
# it, and the helper answers only the configured account.
StateDirectory=tetherloom-netd
StateDirectoryMode=0700
RuntimeDirectory=tetherloom-netd
RuntimeDirectoryMode=0755
UMask=0077

# The right to change the host's network, and no other.
AmbientCapabilities=CAP_NET_ADMIN
CapabilityBoundingSet=CAP_NET_ADMIN
NoNewPrivileges=yes

# The tunnel device is the only device it opens.
DevicePolicy=closed
DeviceAllow=/dev/net/tun rw
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectKernelLogs=yes
ProtectControlGroups=yes
ProtectClock=yes
ProtectHostname=yes
RestrictSUIDSGID=yes
RestrictRealtime=yes
RestrictNamespaces=yes
LockPersonality=yes
MemoryDenyWriteExecute=yes
# Unix for its socket and the system bus, netlink for the kernel's network
# configuration. It opens no IP socket.
RestrictAddressFamilies=AF_UNIX AF_NETLINK
SystemCallArchitectures=native
SystemCallFilter=@system-service
SystemCallFilter=~@privileged @resources

[Install]
WantedBy=multi-user.target
</code></pre>`,sections:[]},{id:`deploy/sysusers.d/tetherloom-netd.conf`,title:`deploy/sysusers.d/tetherloom-netd.conf`,text:`# The account of the Tetherloom network helper (sysusers.d(5)): a system
# user with its own group, no login and no home.
u tetherloom-netd - "Tetherloom network helper" - -
`,html:`<pre><code># The account of the Tetherloom network helper (sysusers.d(5)): a system
# user with its own group, no login and no home.
u tetherloom-netd - &quot;Tetherloom network helper&quot; - -
</code></pre>`,sections:[]},{id:`deploy/polkit/50-tetherloom-netd.rules`,title:`deploy/polkit/50-tetherloom-netd.rules`,text:`// The Tetherloom network helper sets the DNS servers and domains of its own
// tunnel interface in systemd-resolved (and clears them), and keeps that
// interface from becoming the default DNS route. systemd-resolved asks
// polkit for each of these when the caller is not root; this grants exactly
// them to the helper's account and nothing to anyone else.
polkit.addRule(function (action, subject) {
    if (subject.user !== "tetherloom-netd") {
        return polkit.Result.NOT_HANDLED;
    }
    switch (action.id) {
        case "org.freedesktop.resolve1.set-dns-servers":
        case "org.freedesktop.resolve1.set-domains":
        case "org.freedesktop.resolve1.set-default-route":
            return polkit.Result.YES;
        default:
            return polkit.Result.NOT_HANDLED;
    }
});
`,html:`<pre><code>// The Tetherloom network helper sets the DNS servers and domains of its own
// tunnel interface in systemd-resolved (and clears them), and keeps that
// interface from becoming the default DNS route. systemd-resolved asks
// polkit for each of these when the caller is not root; this grants exactly
// them to the helper's account and nothing to anyone else.
polkit.addRule(function (action, subject) {
    if (subject.user !== &quot;tetherloom-netd&quot;) {
        return polkit.Result.NOT_HANDLED;
    }
    switch (action.id) {
        case &quot;org.freedesktop.resolve1.set-dns-servers&quot;:
        case &quot;org.freedesktop.resolve1.set-domains&quot;:
        case &quot;org.freedesktop.resolve1.set-default-route&quot;:
            return polkit.Result.YES;
        default:
            return polkit.Result.NOT_HANDLED;
    }
});
</code></pre>`,sections:[]},{id:`proto/tetherloom/management/v1/network.proto`,title:`proto/tetherloom/management/v1/network.proto`,text:`syntax = "proto3";

package tetherloom.management.v1;

import "google/api/annotations.proto";

// Administration of Networks owned by the authenticated principal.
service NetworkService {
  // Obtain the current revision and a time-limited operation window for an owned scope.
  rpc OpenOperationWindow(OpenOperationWindowRequest) returns (OpenedOperationWindow) {
    option (google.api.http) = {post: "/v1/operations/window" body: "*"};
  }
  // Create a configured Network under the installation owner's authority.
  rpc CreateNetwork(CreateNetworkRequest) returns (NetworkMutationResult) {
    option (google.api.http) = {post: "/v1/networks" body: "*"};
  }
  // Read a currently owned Network and its mutation revision.
  rpc GetNetwork(GetNetworkRequest) returns (NetworkDetails) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/networks/{network_id}"};
  }
  // List the authenticated principal's Networks with bounded snapshot pagination.
  rpc ListNetworks(ListNetworksRequest) returns (NetworkList) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/networks"};
  }
  // Replace the explicit configuration of an owned Network.
  rpc UpdateNetwork(UpdateNetworkRequest) returns (NetworkMutationResult) {
    option (google.api.http) = {patch: "/v1/networks/{network_id}" body: "*"};
  }
  // Close the Network's authority while retaining its operation history.
  rpc DeleteNetwork(DeleteNetworkRequest) returns (NetworkMutationResult) {
    option (google.api.http) = {delete: "/v1/networks/{network_id}"};
  }
  // Look up an operation without executing or renewing it.
  rpc GetNetworkOperation(GetNetworkOperationRequest) returns (NetworkOperationOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/operations/{operation_id}"};
  }
}

message OpenOperationWindowRequest {
  // UUID v4 of the owned Network; absent for installation-scoped creation.
  optional string network_id = 1 [json_name = "network_id"];
}

message OpenedOperationWindow {
  // Opaque integrity-protected server window, echoed unchanged on each retry.
  bytes window = 1;
  // Absolute exclusive expiry in Unix microseconds, supplied by the server.
  int64 expires_at_micros = 2 [json_name = "expires_at_micros"];
  // Current scope guard revision, used as the next mutation's precondition.
  uint64 revision = 3;
}

message NetworkConfiguration {
  // User-selected display name, nonempty, at most 253 UTF-8 bytes.
  string name = 1;
  // Explicit, nonoverlapping canonical IPv4/IPv6 CIDR pools for peer allocation.
  repeated string address_pools = 2 [json_name = "address_pools"];
}

message NetworkMutation {
  // Random UUID v4 generated by the client once per logical mutation.
  string operation_id = 1 [json_name = "operation_id"];
  // Opaque server-issued window bound to the actor and scope.
  bytes window = 2;
  // Revision from the prior scope read; required even when its value is zero.
  optional uint64 expected_revision = 3 [json_name = "expected_revision"];
}

message CreateNetworkRequest {
  // Client's immutable installation-scoped operation handle and precondition.
  NetworkMutation mutation = 1;
  // The explicit configuration the owner wishes to create.
  NetworkConfiguration configuration = 2;
}

message GetNetworkRequest {
  // UUID v4 of the Network whose current configuration is requested.
  string network_id = 1 [json_name = "network_id"];
}

message UpdateNetworkRequest {
  // UUID v4 of the Network selected by the caller.
  string network_id = 1 [json_name = "network_id"];
  // Immutable Network-scoped operation handle and precondition.
  NetworkMutation mutation = 2;
  // Complete replacement configuration selected by the owner.
  NetworkConfiguration configuration = 3;
}

message DeleteNetworkRequest {
  // UUID v4 of the Network selected by the caller for deletion.
  string network_id = 1 [json_name = "network_id"];
  // Immutable Network-scoped operation handle and precondition.
  NetworkMutation mutation = 2;
}

message NetworkSummary {
  // Stable Network UUID v4 issued by the server.
  string network_id = 1 [json_name = "network_id"];
  // Current or snapshot configuration; absent on the first unconfigured Network.
  NetworkConfiguration configuration = 2;
  // Security revision of this Network's configuration, issued by management.
  uint64 security_revision = 3 [json_name = "security_revision"];
}

message NetworkDetails {
  // The Network's current state and configuration.
  NetworkSummary network = 1;
  // Current Network guard revision, required to submit a modification.
  uint64 revision = 2;
}

message ListNetworksRequest {
  // Maximum number of records returned per page, between 1 and 100 inclusive.
  uint32 page_size = 1 [json_name = "page_size"];
  // Opaque continuation from the previous page; absent for a fresh snapshot.
  optional bytes cursor = 2;
}

message NetworkList {
  // This page of the caller's authorized Network summaries.
  repeated NetworkSummary networks = 1;
  // Continuation bound to the caller and snapshot; absent when exhausted.
  // The cursor expires after ten minutes or when storage history is collected,
  // whichever occurs first. An expired cursor requires a fresh list.
  optional bytes next_cursor = 2 [json_name = "next_cursor"];
}

message NetworkMutationResult {
  // Stable Network UUID v4 selected by management; unchanged on replay.
  string network_id = 1 [json_name = "network_id"];
  // Scope guard revision at the recorded commit, not a rollout receipt.
  uint64 revision = 2;
}

message GetNetworkOperationRequest {
  // Original UUID v4 generated by the client before sending the mutation.
  string operation_id = 1 [json_name = "operation_id"];
  // Exact original server-issued window; a window cannot be renewed by lookup.
  bytes window = 2;
  // Original Network scope, absent for an installation-scoped creation.
  optional string network_id = 3 [json_name = "network_id"];
}

message RecordedNetworkRefusal {
  // Stable server-defined reason code for the recorded refusal.
  string reason = 1;
  // Guard revision reached with the recorded refusal.
  uint64 revision = 2;
}

message NetworkOperationOutcome {
  // The retained terminal outcome obtained by read-only lookup.
  oneof result {
    // The operation committed this result.
    NetworkMutationResult applied = 1;
    // The operation was durably refused before applying the requested change.
    RecordedNetworkRefusal refused = 2;
  }
}
`,html:`<pre><code>syntax = &quot;proto3&quot;;

package tetherloom.management.v1;

import &quot;google/api/annotations.proto&quot;;

// Administration of Networks owned by the authenticated principal.
service NetworkService {
  // Obtain the current revision and a time-limited operation window for an owned scope.
  rpc OpenOperationWindow(OpenOperationWindowRequest) returns (OpenedOperationWindow) {
    option (google.api.http) = {post: &quot;/v1/operations/window&quot; body: &quot;*&quot;};
  }
  // Create a configured Network under the installation owner's authority.
  rpc CreateNetwork(CreateNetworkRequest) returns (NetworkMutationResult) {
    option (google.api.http) = {post: &quot;/v1/networks&quot; body: &quot;*&quot;};
  }
  // Read a currently owned Network and its mutation revision.
  rpc GetNetwork(GetNetworkRequest) returns (NetworkDetails) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/networks/{network_id}&quot;};
  }
  // List the authenticated principal's Networks with bounded snapshot pagination.
  rpc ListNetworks(ListNetworksRequest) returns (NetworkList) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/networks&quot;};
  }
  // Replace the explicit configuration of an owned Network.
  rpc UpdateNetwork(UpdateNetworkRequest) returns (NetworkMutationResult) {
    option (google.api.http) = {patch: &quot;/v1/networks/{network_id}&quot; body: &quot;*&quot;};
  }
  // Close the Network's authority while retaining its operation history.
  rpc DeleteNetwork(DeleteNetworkRequest) returns (NetworkMutationResult) {
    option (google.api.http) = {delete: &quot;/v1/networks/{network_id}&quot;};
  }
  // Look up an operation without executing or renewing it.
  rpc GetNetworkOperation(GetNetworkOperationRequest) returns (NetworkOperationOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/operations/{operation_id}&quot;};
  }
}

message OpenOperationWindowRequest {
  // UUID v4 of the owned Network; absent for installation-scoped creation.
  optional string network_id = 1 [json_name = &quot;network_id&quot;];
}

message OpenedOperationWindow {
  // Opaque integrity-protected server window, echoed unchanged on each retry.
  bytes window = 1;
  // Absolute exclusive expiry in Unix microseconds, supplied by the server.
  int64 expires_at_micros = 2 [json_name = &quot;expires_at_micros&quot;];
  // Current scope guard revision, used as the next mutation's precondition.
  uint64 revision = 3;
}

message NetworkConfiguration {
  // User-selected display name, nonempty, at most 253 UTF-8 bytes.
  string name = 1;
  // Explicit, nonoverlapping canonical IPv4/IPv6 CIDR pools for peer allocation.
  repeated string address_pools = 2 [json_name = &quot;address_pools&quot;];
}

message NetworkMutation {
  // Random UUID v4 generated by the client once per logical mutation.
  string operation_id = 1 [json_name = &quot;operation_id&quot;];
  // Opaque server-issued window bound to the actor and scope.
  bytes window = 2;
  // Revision from the prior scope read; required even when its value is zero.
  optional uint64 expected_revision = 3 [json_name = &quot;expected_revision&quot;];
}

message CreateNetworkRequest {
  // Client's immutable installation-scoped operation handle and precondition.
  NetworkMutation mutation = 1;
  // The explicit configuration the owner wishes to create.
  NetworkConfiguration configuration = 2;
}

message GetNetworkRequest {
  // UUID v4 of the Network whose current configuration is requested.
  string network_id = 1 [json_name = &quot;network_id&quot;];
}

message UpdateNetworkRequest {
  // UUID v4 of the Network selected by the caller.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Immutable Network-scoped operation handle and precondition.
  NetworkMutation mutation = 2;
  // Complete replacement configuration selected by the owner.
  NetworkConfiguration configuration = 3;
}

message DeleteNetworkRequest {
  // UUID v4 of the Network selected by the caller for deletion.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Immutable Network-scoped operation handle and precondition.
  NetworkMutation mutation = 2;
}

message NetworkSummary {
  // Stable Network UUID v4 issued by the server.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Current or snapshot configuration; absent on the first unconfigured Network.
  NetworkConfiguration configuration = 2;
  // Security revision of this Network's configuration, issued by management.
  uint64 security_revision = 3 [json_name = &quot;security_revision&quot;];
}

message NetworkDetails {
  // The Network's current state and configuration.
  NetworkSummary network = 1;
  // Current Network guard revision, required to submit a modification.
  uint64 revision = 2;
}

message ListNetworksRequest {
  // Maximum number of records returned per page, between 1 and 100 inclusive.
  uint32 page_size = 1 [json_name = &quot;page_size&quot;];
  // Opaque continuation from the previous page; absent for a fresh snapshot.
  optional bytes cursor = 2;
}

message NetworkList {
  // This page of the caller's authorized Network summaries.
  repeated NetworkSummary networks = 1;
  // Continuation bound to the caller and snapshot; absent when exhausted.
  // The cursor expires after ten minutes or when storage history is collected,
  // whichever occurs first. An expired cursor requires a fresh list.
  optional bytes next_cursor = 2 [json_name = &quot;next_cursor&quot;];
}

message NetworkMutationResult {
  // Stable Network UUID v4 selected by management; unchanged on replay.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Scope guard revision at the recorded commit, not a rollout receipt.
  uint64 revision = 2;
}

message GetNetworkOperationRequest {
  // Original UUID v4 generated by the client before sending the mutation.
  string operation_id = 1 [json_name = &quot;operation_id&quot;];
  // Exact original server-issued window; a window cannot be renewed by lookup.
  bytes window = 2;
  // Original Network scope, absent for an installation-scoped creation.
  optional string network_id = 3 [json_name = &quot;network_id&quot;];
}

message RecordedNetworkRefusal {
  // Stable server-defined reason code for the recorded refusal.
  string reason = 1;
  // Guard revision reached with the recorded refusal.
  uint64 revision = 2;
}

message NetworkOperationOutcome {
  // The retained terminal outcome obtained by read-only lookup.
  oneof result {
    // The operation committed this result.
    NetworkMutationResult applied = 1;
    // The operation was durably refused before applying the requested change.
    RecordedNetworkRefusal refused = 2;
  }
}
</code></pre>`,sections:[]},{id:`proto/tetherloom/management/v1/enrollment.proto`,title:`proto/tetherloom/management/v1/enrollment.proto`,text:`syntax = "proto3";

package tetherloom.management.v1;

import "google/api/annotations.proto";
import "google/protobuf/empty.proto";
import "tetherloom/management/v1/network.proto";

// Administration of enrollment credentials and admission of individual peer keys.
service EnrollmentService {
  // Read the authenticated principal's stable ID for recipient selection.
  rpc GetEnrollmentPrincipal(google.protobuf.Empty) returns (EnrollmentPrincipal) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/enrollment/principal"};
  }
  rpc IssueEnrollmentCredential(IssueEnrollmentCredentialRequest) returns (EnrollmentCredentialResult) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/enrollment/credentials" body: "*"};
  }
  rpc RevokeEnrollmentCredential(RevokeEnrollmentCredentialRequest) returns (EnrollmentCredentialResult) {
    option (google.api.http) = {delete: "/v1/networks/{network_id}/enrollment/credentials/{credential_id}"};
  }
  rpc GetEnrollmentCredentialOperation(GetEnrollmentCredentialOperationRequest) returns (EnrollmentCredentialOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/networks/{network_id}/enrollment/operations/{operation_id}"};
  }
  // Headless admission using a setup key; invitations require recipient approval.
  rpc BeginSetupEnrollment(BeginPeerEnrollmentRequest) returns (PeerEnrollmentChallenge) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/enrollment/setup" body: "*"};
  }
  // The authenticated invitation recipient confirms the proposed peer key.
  rpc ApproveInvitation(BeginPeerEnrollmentRequest) returns (PeerEnrollmentChallenge) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/enrollment/invitation" body: "*"};
  }
  rpc FinishPeerEnrollment(FinishPeerEnrollmentRequest) returns (PeerEnrollmentResult) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/enrollment/finish" body: "*"};
  }
  // Recover the recorded admission or refusal with the original key, even
  // after the credential expires. Successful admission results require current
  // peer authority. This operation never admits a new peer.
  rpc GetPeerEnrollmentOutcome(GetPeerEnrollmentOutcomeRequest) returns (PeerEnrollmentOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {post: "/v1/networks/{network_id}/enrollment/outcome" body: "*"};
  }
  rpc BeginEphemeralTermination(BeginEphemeralTerminationRequest) returns (EphemeralTerminationChallenge) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/termination/window" body: "*"};
  }
  rpc TerminateEphemeralPeer(TerminateEphemeralPeerRequest) returns (EphemeralTerminationResult) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/termination" body: "*"};
  }
}

message EnrollmentPrincipal {
  // UUID v4 assigned to the currently authenticated local principal.
  string principal_id = 1 [json_name = "principal_id"];
}

message IssueEnrollmentCredentialRequest {
  // UUID v4 of the owned configured Network.
  string network_id = 1 [json_name = "network_id"];
  // Immutable Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 2;
  // Client-generated random 256-bit bearer secret, RFC 4648 base32. It is
  // submitted over TLS and stored only as a verifier; preserve it securely.
  string credential = 3;
  // Absolute exclusive expiry, chosen by the owner in Unix microseconds.
  int64 expires_at_micros = 4 [json_name = "expires_at_micros"];
  oneof purpose {
    // The existing principal who must authenticate and confirm the invitation.
    string invitation_recipient = 5 [json_name = "invitation_recipient"];
    // Owner-authorized unattended enrollment limits.
    SetupCredentialLimits setup = 6;
  }
  // When true, admission creates a peer awaiting explicit Network owner approval.
  bool require_owner_approval = 7 [json_name = "require_owner_approval"];
  // Owner-selected registered application UUID v4 in this Network. Omission
  // authorizes ordinary peer enrollment without application identity.
  optional string app_id = 8 [json_name = "app_id"];
}

message SetupCredentialLimits {
  // Positive number of successful admissions this credential can authorize.
  uint32 max_uses = 1 [json_name = "max_uses"];
  // Optional finite ephemeral peer lifetime, in seconds from admission.
  // Absence creates an ordinary persistent peer identity.
  optional uint64 peer_lifetime_secs = 2 [json_name = "peer_lifetime_secs"];
}

message RevokeEnrollmentCredentialRequest {
  // UUID v4 of the Network whose credential is being revoked.
  string network_id = 1 [json_name = "network_id"];
  // UUID v4 of the issued credential; not its bearer secret.
  string credential_id = 2 [json_name = "credential_id"];
  // Immutable Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 3;
}

message EnrollmentCredentialResult {
  // UUID v4 of the credential selected by the operation, unchanged on replay.
  string credential_id = 1 [json_name = "credential_id"];
  // Network guard revision at the recorded commit.
  uint64 revision = 2;
}

message GetEnrollmentCredentialOperationRequest {
  // UUID v4 of the original Network scope.
  string network_id = 1 [json_name = "network_id"];
  // UUID v4 of the original client-assigned operation ID.
  string operation_id = 2 [json_name = "operation_id"];
  // Exact original integrity-protected operation window.
  bytes window = 3;
}

message EnrollmentCredentialOutcome {
  oneof result {
    // Original successful issuance or revocation result, excluding secrets.
    EnrollmentCredentialResult applied = 1;
    // Stable recorded refusal reason and its guard revision.
    RecordedNetworkRefusal refused = 2;
  }
}

message BeginPeerEnrollmentRequest {
  // Network UUID v4 scoped to the credential.
  string network_id = 1 [json_name = "network_id"];
  // Secret enrollment credential supplied over TLS, never in the URL.
  string credential = 2;
  // Exactly 32 bytes of client-generated Ed25519 public identity key.
  bytes public_key = 3 [json_name = "public_key"];
}

message PeerEnrollmentChallenge {
  // Public identifier of the credential, assigned by the server.
  string credential_id = 1 [json_name = "credential_id"];
  // Opaque 72-byte operation window bound to the credential and proposed key.
  bytes window = 2;
}

message FinishPeerEnrollmentRequest {
  // UUID v4 of the same Network as the challenge.
  string network_id = 1 [json_name = "network_id"];
  // The original secret enrollment credential, presented again over TLS.
  string credential = 2;
  // Client-generated random UUID v4 for this admission, retained for retries.
  string operation_id = 3 [json_name = "operation_id"];
  // Exact server-issued challenge window, retained for retries.
  bytes window = 4;
  // The 32-byte Ed25519 public key bound to the challenge.
  bytes public_key = 5 [json_name = "public_key"];
  // 64-byte Ed25519 signature over the enrollment proof message: ASCII domain
  // "tetherloom enrollment proof", byte 1, UUID bytes, then the window bytes.
  bytes proof = 6;
  // Optional user-selected, nonunique human-readable peer name.
  optional string display_name = 7 [json_name = "display_name"];
  // Optional user-selected DNS alias, unique within this Network.
  optional string dns_alias = 8 [json_name = "dns_alias"];
}

enum PeerMembershipState {
  PEER_MEMBERSHIP_STATE_UNSPECIFIED = 0;
  PEER_MEMBERSHIP_STATE_PENDING_APPROVAL = 1;
  PEER_MEMBERSHIP_STATE_ENROLLED = 2;
  PEER_MEMBERSHIP_STATE_REVOKED = 3;
  PEER_MEMBERSHIP_STATE_TERMINATED = 4;
  PEER_MEMBERSHIP_STATE_EXPIRED = 5;
}

message PeerEnrollmentResult {
  // Peer UUID v4 allocated by management, unchanged on idempotent retry.
  string peer_id = 1 [json_name = "peer_id"];
  // The peer's allocated canonical IPv4 and/or IPv6 addresses.
  repeated string addresses = 2;
  // Exclusive ephemeral expiry in Unix microseconds, absent for ordinary peers.
  optional int64 expires_at_micros = 3 [json_name = "expires_at_micros"];
  // The guard revision at the recorded peer admission commit.
  uint64 revision = 4;
  // Server-assigned identity key generation, initially one.
  uint64 generation = 5;
  // Whether membership is admitted or awaiting owner approval.
  PeerMembershipState membership = 6;
}

message PeerEnrollmentOutcome {
  oneof result {
    // Recorded successful enrollment of the currently authorized peer key.
    PeerEnrollmentResult applied = 1;
    // Recorded refusal of the original authenticated enrollment request.
    RecordedNetworkRefusal refused = 2;
  }
}

message BeginEphemeralTerminationRequest {
  // UUID v4 of the Network containing the ephemeral peer.
  string network_id = 1 [json_name = "network_id"];
  // UUID v4 of the ephemeral peer whose key will authorize termination.
  string peer_id = 2 [json_name = "peer_id"];
}

message GetPeerEnrollmentOutcomeRequest {
  // Original Network UUID v4.
  string network_id = 1 [json_name = "network_id"];
  // Public credential UUID v4 returned with the enrollment challenge.
  string credential_id = 2 [json_name = "credential_id"];
  // Original client-generated operation UUID v4.
  string operation_id = 3 [json_name = "operation_id"];
  // Exact original operation window, even if expired.
  bytes window = 4;
  // The original proposed 32-byte Ed25519 public key.
  bytes public_key = 5 [json_name = "public_key"];
  // Signature over the original admission proof message, as for finish.
  bytes proof = 6;
}

message EphemeralTerminationChallenge {
  // Opaque 72-byte server window bound to the peer and Network.
  bytes window = 1;
  // Current server-assigned key generation bound to the window.
  uint64 generation = 2;
}

message TerminateEphemeralPeerRequest {
  // UUID v4 of the Network containing the ephemeral peer.
  string network_id = 1 [json_name = "network_id"];
  // UUID v4 of the ephemeral peer requesting termination.
  string peer_id = 2 [json_name = "peer_id"];
  // Random UUID v4 chosen once by the peer for the termination operation.
  string operation_id = 3 [json_name = "operation_id"];
  // Exact server-issued termination challenge window.
  bytes window = 4;
  // 64-byte Ed25519 signature over the enrollment proof message with purpose
  // byte 2, the operation UUID bytes and window; signed by the enrolled key.
  bytes proof = 5;
  // Exact key generation returned with the termination challenge.
  uint64 generation = 6;
}

message EphemeralTerminationResult {
  // UUID v4 of the peer whose enrollment authority is closed.
  string peer_id = 1 [json_name = "peer_id"];
  // Guard revision at the recorded termination commit.
  uint64 revision = 2;
}
`,html:`<pre><code>syntax = &quot;proto3&quot;;

package tetherloom.management.v1;

import &quot;google/api/annotations.proto&quot;;
import &quot;google/protobuf/empty.proto&quot;;
import &quot;tetherloom/management/v1/network.proto&quot;;

// Administration of enrollment credentials and admission of individual peer keys.
service EnrollmentService {
  // Read the authenticated principal's stable ID for recipient selection.
  rpc GetEnrollmentPrincipal(google.protobuf.Empty) returns (EnrollmentPrincipal) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/enrollment/principal&quot;};
  }
  rpc IssueEnrollmentCredential(IssueEnrollmentCredentialRequest) returns (EnrollmentCredentialResult) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/enrollment/credentials&quot; body: &quot;*&quot;};
  }
  rpc RevokeEnrollmentCredential(RevokeEnrollmentCredentialRequest) returns (EnrollmentCredentialResult) {
    option (google.api.http) = {delete: &quot;/v1/networks/{network_id}/enrollment/credentials/{credential_id}&quot;};
  }
  rpc GetEnrollmentCredentialOperation(GetEnrollmentCredentialOperationRequest) returns (EnrollmentCredentialOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/networks/{network_id}/enrollment/operations/{operation_id}&quot;};
  }
  // Headless admission using a setup key; invitations require recipient approval.
  rpc BeginSetupEnrollment(BeginPeerEnrollmentRequest) returns (PeerEnrollmentChallenge) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/enrollment/setup&quot; body: &quot;*&quot;};
  }
  // The authenticated invitation recipient confirms the proposed peer key.
  rpc ApproveInvitation(BeginPeerEnrollmentRequest) returns (PeerEnrollmentChallenge) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/enrollment/invitation&quot; body: &quot;*&quot;};
  }
  rpc FinishPeerEnrollment(FinishPeerEnrollmentRequest) returns (PeerEnrollmentResult) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/enrollment/finish&quot; body: &quot;*&quot;};
  }
  // Recover the recorded admission or refusal with the original key, even
  // after the credential expires. Successful admission results require current
  // peer authority. This operation never admits a new peer.
  rpc GetPeerEnrollmentOutcome(GetPeerEnrollmentOutcomeRequest) returns (PeerEnrollmentOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/enrollment/outcome&quot; body: &quot;*&quot;};
  }
  rpc BeginEphemeralTermination(BeginEphemeralTerminationRequest) returns (EphemeralTerminationChallenge) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/termination/window&quot; body: &quot;*&quot;};
  }
  rpc TerminateEphemeralPeer(TerminateEphemeralPeerRequest) returns (EphemeralTerminationResult) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/termination&quot; body: &quot;*&quot;};
  }
}

message EnrollmentPrincipal {
  // UUID v4 assigned to the currently authenticated local principal.
  string principal_id = 1 [json_name = &quot;principal_id&quot;];
}

message IssueEnrollmentCredentialRequest {
  // UUID v4 of the owned configured Network.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Immutable Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 2;
  // Client-generated random 256-bit bearer secret, RFC 4648 base32. It is
  // submitted over TLS and stored only as a verifier; preserve it securely.
  string credential = 3;
  // Absolute exclusive expiry, chosen by the owner in Unix microseconds.
  int64 expires_at_micros = 4 [json_name = &quot;expires_at_micros&quot;];
  oneof purpose {
    // The existing principal who must authenticate and confirm the invitation.
    string invitation_recipient = 5 [json_name = &quot;invitation_recipient&quot;];
    // Owner-authorized unattended enrollment limits.
    SetupCredentialLimits setup = 6;
  }
  // When true, admission creates a peer awaiting explicit Network owner approval.
  bool require_owner_approval = 7 [json_name = &quot;require_owner_approval&quot;];
  // Owner-selected registered application UUID v4 in this Network. Omission
  // authorizes ordinary peer enrollment without application identity.
  optional string app_id = 8 [json_name = &quot;app_id&quot;];
}

message SetupCredentialLimits {
  // Positive number of successful admissions this credential can authorize.
  uint32 max_uses = 1 [json_name = &quot;max_uses&quot;];
  // Optional finite ephemeral peer lifetime, in seconds from admission.
  // Absence creates an ordinary persistent peer identity.
  optional uint64 peer_lifetime_secs = 2 [json_name = &quot;peer_lifetime_secs&quot;];
}

message RevokeEnrollmentCredentialRequest {
  // UUID v4 of the Network whose credential is being revoked.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // UUID v4 of the issued credential; not its bearer secret.
  string credential_id = 2 [json_name = &quot;credential_id&quot;];
  // Immutable Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 3;
}

message EnrollmentCredentialResult {
  // UUID v4 of the credential selected by the operation, unchanged on replay.
  string credential_id = 1 [json_name = &quot;credential_id&quot;];
  // Network guard revision at the recorded commit.
  uint64 revision = 2;
}

message GetEnrollmentCredentialOperationRequest {
  // UUID v4 of the original Network scope.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // UUID v4 of the original client-assigned operation ID.
  string operation_id = 2 [json_name = &quot;operation_id&quot;];
  // Exact original integrity-protected operation window.
  bytes window = 3;
}

message EnrollmentCredentialOutcome {
  oneof result {
    // Original successful issuance or revocation result, excluding secrets.
    EnrollmentCredentialResult applied = 1;
    // Stable recorded refusal reason and its guard revision.
    RecordedNetworkRefusal refused = 2;
  }
}

message BeginPeerEnrollmentRequest {
  // Network UUID v4 scoped to the credential.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Secret enrollment credential supplied over TLS, never in the URL.
  string credential = 2;
  // Exactly 32 bytes of client-generated Ed25519 public identity key.
  bytes public_key = 3 [json_name = &quot;public_key&quot;];
}

message PeerEnrollmentChallenge {
  // Public identifier of the credential, assigned by the server.
  string credential_id = 1 [json_name = &quot;credential_id&quot;];
  // Opaque 72-byte operation window bound to the credential and proposed key.
  bytes window = 2;
}

message FinishPeerEnrollmentRequest {
  // UUID v4 of the same Network as the challenge.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // The original secret enrollment credential, presented again over TLS.
  string credential = 2;
  // Client-generated random UUID v4 for this admission, retained for retries.
  string operation_id = 3 [json_name = &quot;operation_id&quot;];
  // Exact server-issued challenge window, retained for retries.
  bytes window = 4;
  // The 32-byte Ed25519 public key bound to the challenge.
  bytes public_key = 5 [json_name = &quot;public_key&quot;];
  // 64-byte Ed25519 signature over the enrollment proof message: ASCII domain
  // &quot;tetherloom enrollment proof&quot;, byte 1, UUID bytes, then the window bytes.
  bytes proof = 6;
  // Optional user-selected, nonunique human-readable peer name.
  optional string display_name = 7 [json_name = &quot;display_name&quot;];
  // Optional user-selected DNS alias, unique within this Network.
  optional string dns_alias = 8 [json_name = &quot;dns_alias&quot;];
}

enum PeerMembershipState {
  PEER_MEMBERSHIP_STATE_UNSPECIFIED = 0;
  PEER_MEMBERSHIP_STATE_PENDING_APPROVAL = 1;
  PEER_MEMBERSHIP_STATE_ENROLLED = 2;
  PEER_MEMBERSHIP_STATE_REVOKED = 3;
  PEER_MEMBERSHIP_STATE_TERMINATED = 4;
  PEER_MEMBERSHIP_STATE_EXPIRED = 5;
}

message PeerEnrollmentResult {
  // Peer UUID v4 allocated by management, unchanged on idempotent retry.
  string peer_id = 1 [json_name = &quot;peer_id&quot;];
  // The peer's allocated canonical IPv4 and/or IPv6 addresses.
  repeated string addresses = 2;
  // Exclusive ephemeral expiry in Unix microseconds, absent for ordinary peers.
  optional int64 expires_at_micros = 3 [json_name = &quot;expires_at_micros&quot;];
  // The guard revision at the recorded peer admission commit.
  uint64 revision = 4;
  // Server-assigned identity key generation, initially one.
  uint64 generation = 5;
  // Whether membership is admitted or awaiting owner approval.
  PeerMembershipState membership = 6;
}

message PeerEnrollmentOutcome {
  oneof result {
    // Recorded successful enrollment of the currently authorized peer key.
    PeerEnrollmentResult applied = 1;
    // Recorded refusal of the original authenticated enrollment request.
    RecordedNetworkRefusal refused = 2;
  }
}

message BeginEphemeralTerminationRequest {
  // UUID v4 of the Network containing the ephemeral peer.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // UUID v4 of the ephemeral peer whose key will authorize termination.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
}

message GetPeerEnrollmentOutcomeRequest {
  // Original Network UUID v4.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Public credential UUID v4 returned with the enrollment challenge.
  string credential_id = 2 [json_name = &quot;credential_id&quot;];
  // Original client-generated operation UUID v4.
  string operation_id = 3 [json_name = &quot;operation_id&quot;];
  // Exact original operation window, even if expired.
  bytes window = 4;
  // The original proposed 32-byte Ed25519 public key.
  bytes public_key = 5 [json_name = &quot;public_key&quot;];
  // Signature over the original admission proof message, as for finish.
  bytes proof = 6;
}

message EphemeralTerminationChallenge {
  // Opaque 72-byte server window bound to the peer and Network.
  bytes window = 1;
  // Current server-assigned key generation bound to the window.
  uint64 generation = 2;
}

message TerminateEphemeralPeerRequest {
  // UUID v4 of the Network containing the ephemeral peer.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // UUID v4 of the ephemeral peer requesting termination.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Random UUID v4 chosen once by the peer for the termination operation.
  string operation_id = 3 [json_name = &quot;operation_id&quot;];
  // Exact server-issued termination challenge window.
  bytes window = 4;
  // 64-byte Ed25519 signature over the enrollment proof message with purpose
  // byte 2, the operation UUID bytes and window; signed by the enrolled key.
  bytes proof = 5;
  // Exact key generation returned with the termination challenge.
  uint64 generation = 6;
}

message EphemeralTerminationResult {
  // UUID v4 of the peer whose enrollment authority is closed.
  string peer_id = 1 [json_name = &quot;peer_id&quot;];
  // Guard revision at the recorded termination commit.
  uint64 revision = 2;
}
</code></pre>`,sections:[]},{id:`proto/tetherloom/management/v1/membership.proto`,title:`proto/tetherloom/management/v1/membership.proto`,text:`syntax = "proto3";

package tetherloom.management.v1;

import "google/api/annotations.proto";
import "tetherloom/management/v1/enrollment.proto";
import "tetherloom/management/v1/network.proto";

// Administration and generation-bound self-service of peer membership.
service PeerMembershipService {
  rpc GetPeer(GetPeerRequest) returns (PeerMembership) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/networks/{network_id}/peers/{peer_id}"};
  }
  rpc ManagePeer(ManagePeerRequest) returns (PeerMutationResult) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/manage" body: "*"};
  }
  rpc GetPeerOperation(GetPeerOperationRequest) returns (PeerMutationOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/networks/{network_id}/peers/operations/{operation_id}"};
  }
  rpc BeginPeerOperation(BeginPeerOperationRequest) returns (PeerOperationChallenge) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/window" body: "*"};
  }
  rpc ReadPeerMembership(SignedPeerRequest) returns (PeerMembership) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/membership" body: "*"};
  }
  rpc RotatePeerKey(RotatePeerKeyRequest) returns (PeerMutationResult) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/rotate" body: "*"};
  }
  rpc GetRotationOutcome(RotatePeerKeyRequest) returns (PeerMutationOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/rotate/outcome" body: "*"};
  }
  rpc ReportPeerInventory(ReportPeerInventoryRequest) returns (PeerMutationResult) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/inventory" body: "*"};
  }
}

message GetPeerRequest {
  // Network UUID v4 scoped to the authenticated owner.
  string network_id = 1 [json_name = "network_id"];
  // UUID v4 of the peer to inspect.
  string peer_id = 2 [json_name = "peer_id"];
}

message PeerNaming {
  // User-selected nonunique human-readable name. Absence clears the name.
  optional string display_name = 1 [json_name = "display_name"];
  // User-selected canonical lowercase DNS alias. Absence clears the alias.
  optional string dns_alias = 2 [json_name = "dns_alias"];
}

message PeerMembership {
  // Stable server-assigned peer UUID v4.
  string peer_id = 1 [json_name = "peer_id"];
  // UUID v4 of the principal owning this peer.
  string owner_principal_id = 2 [json_name = "owner_principal_id"];
  // Current 32-byte Ed25519 public key.
  bytes public_key = 3 [json_name = "public_key"];
  // Current server-assigned key generation.
  uint64 generation = 4;
  // Authoritative current membership state.
  PeerMembershipState membership = 5;
  // Exclusive ephemeral expiry in Unix microseconds, if any.
  optional int64 expires_at_micros = 6 [json_name = "expires_at_micros"];
  // Current user-selected names.
  PeerNaming naming = 7;
  // Current addresses allocated by management.
  repeated string addresses = 8;
  // Canonical MAC observations reported by the current generation.
  repeated string macs = 9;
  // Server receipt time of the last report in Unix microseconds, if any.
  optional int64 mac_observed_at_micros = 10 [json_name = "mac_observed_at_micros"];
  // Recorded application installation, if issued during admission. Effective
  // access also requires active membership and an active class registration.
  AppInstanceInfo app_instance = 11 [json_name = "app_instance"];
}

message AppInstanceInfo {
  // Management-issued application class UUID v4 in this Network.
  string app_id = 1 [json_name = "app_id"];
  // Management-issued installation UUID v4, stable across peer key rotation.
  string instance_id = 2 [json_name = "instance_id"];
  // Principal UUID v4 of the authority that approved the installation.
  string registration_authority = 3 [json_name = "registration_authority"];
}

enum PeerOwnerAction {
  PEER_OWNER_ACTION_UNSPECIFIED = 0;
  PEER_OWNER_ACTION_APPROVE = 1;
  PEER_OWNER_ACTION_REVOKE = 2;
}

message ManagePeerRequest {
  // Network UUID v4 scoped to the authenticated owner.
  string network_id = 1 [json_name = "network_id"];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = "peer_id"];
  // Original Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 3;
  oneof action {
    // Explicit owner decision to approve or revoke membership.
    PeerOwnerAction membership = 4;
    // Replace both user-selected name fields atomically.
    PeerNaming rename = 5;
  }
}

message PeerMutationResult {
  // Stable UUID v4 of the affected peer.
  string peer_id = 1 [json_name = "peer_id"];
  // Key generation at the recorded commit.
  uint64 generation = 2;
  // Membership state at the recorded commit.
  PeerMembershipState membership = 3;
  // Network guard revision at the recorded commit.
  uint64 revision = 4;
}

message PeerMutationOutcome {
  oneof result {
    // Original successful result.
    PeerMutationResult applied = 1;
    // Original recorded refusal.
    RecordedNetworkRefusal refused = 2;
  }
}

message GetPeerOperationRequest {
  // Original Network UUID v4 scoped to the authenticated owner.
  string network_id = 1 [json_name = "network_id"];
  // Original client-generated operation UUID v4.
  string operation_id = 2 [json_name = "operation_id"];
  // Exact original integrity-protected operation window.
  bytes window = 3;
}

message BeginPeerOperationRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = "network_id"];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = "peer_id"];
  // Locally persisted key generation expected by the peer.
  uint64 generation = 3;
}

message PeerOperationChallenge {
  // Opaque 72-byte operation window bound to the peer and generation.
  bytes window = 1;
}

message PeerProof {
  // Original client-generated operation UUID v4.
  string operation_id = 1 [json_name = "operation_id"];
  // Exact server-issued challenge window.
  bytes window = 2;
  // Locally persisted generation of the signing key.
  uint64 generation = 3;
  // 64-byte Ed25519 signature over the operation-specific commitment.
  bytes signature = 4;
}

message SignedPeerRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = "network_id"];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = "peer_id"];
  // Current key proof with purpose byte 3.
  PeerProof proof = 3;
}

message RotatePeerKeyRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = "network_id"];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = "peer_id"];
  // Current key proof with purpose byte 4 and replacement public key appended.
  PeerProof proof = 3;
  // Newly generated 32-byte Ed25519 public key.
  bytes replacement_key = 4 [json_name = "replacement_key"];
  // Replacement key signature over the same commitment.
  bytes replacement_signature = 5 [json_name = "replacement_signature"];
}

message ReportPeerInventoryRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = "network_id"];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = "peer_id"];
  // Current key signature over purpose byte 5, followed by canonical MAC list.
  PeerProof proof = 3;
  // At most 32 distinct six-octet addresses sorted by octet value.
  repeated string macs = 4;
}
`,html:`<pre><code>syntax = &quot;proto3&quot;;

package tetherloom.management.v1;

import &quot;google/api/annotations.proto&quot;;
import &quot;tetherloom/management/v1/enrollment.proto&quot;;
import &quot;tetherloom/management/v1/network.proto&quot;;

// Administration and generation-bound self-service of peer membership.
service PeerMembershipService {
  rpc GetPeer(GetPeerRequest) returns (PeerMembership) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/networks/{network_id}/peers/{peer_id}&quot;};
  }
  rpc ManagePeer(ManagePeerRequest) returns (PeerMutationResult) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/manage&quot; body: &quot;*&quot;};
  }
  rpc GetPeerOperation(GetPeerOperationRequest) returns (PeerMutationOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/networks/{network_id}/peers/operations/{operation_id}&quot;};
  }
  rpc BeginPeerOperation(BeginPeerOperationRequest) returns (PeerOperationChallenge) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/window&quot; body: &quot;*&quot;};
  }
  rpc ReadPeerMembership(SignedPeerRequest) returns (PeerMembership) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/membership&quot; body: &quot;*&quot;};
  }
  rpc RotatePeerKey(RotatePeerKeyRequest) returns (PeerMutationResult) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/rotate&quot; body: &quot;*&quot;};
  }
  rpc GetRotationOutcome(RotatePeerKeyRequest) returns (PeerMutationOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/rotate/outcome&quot; body: &quot;*&quot;};
  }
  rpc ReportPeerInventory(ReportPeerInventoryRequest) returns (PeerMutationResult) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/inventory&quot; body: &quot;*&quot;};
  }
}

message GetPeerRequest {
  // Network UUID v4 scoped to the authenticated owner.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // UUID v4 of the peer to inspect.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
}

message PeerNaming {
  // User-selected nonunique human-readable name. Absence clears the name.
  optional string display_name = 1 [json_name = &quot;display_name&quot;];
  // User-selected canonical lowercase DNS alias. Absence clears the alias.
  optional string dns_alias = 2 [json_name = &quot;dns_alias&quot;];
}

message PeerMembership {
  // Stable server-assigned peer UUID v4.
  string peer_id = 1 [json_name = &quot;peer_id&quot;];
  // UUID v4 of the principal owning this peer.
  string owner_principal_id = 2 [json_name = &quot;owner_principal_id&quot;];
  // Current 32-byte Ed25519 public key.
  bytes public_key = 3 [json_name = &quot;public_key&quot;];
  // Current server-assigned key generation.
  uint64 generation = 4;
  // Authoritative current membership state.
  PeerMembershipState membership = 5;
  // Exclusive ephemeral expiry in Unix microseconds, if any.
  optional int64 expires_at_micros = 6 [json_name = &quot;expires_at_micros&quot;];
  // Current user-selected names.
  PeerNaming naming = 7;
  // Current addresses allocated by management.
  repeated string addresses = 8;
  // Canonical MAC observations reported by the current generation.
  repeated string macs = 9;
  // Server receipt time of the last report in Unix microseconds, if any.
  optional int64 mac_observed_at_micros = 10 [json_name = &quot;mac_observed_at_micros&quot;];
  // Recorded application installation, if issued during admission. Effective
  // access also requires active membership and an active class registration.
  AppInstanceInfo app_instance = 11 [json_name = &quot;app_instance&quot;];
}

message AppInstanceInfo {
  // Management-issued application class UUID v4 in this Network.
  string app_id = 1 [json_name = &quot;app_id&quot;];
  // Management-issued installation UUID v4, stable across peer key rotation.
  string instance_id = 2 [json_name = &quot;instance_id&quot;];
  // Principal UUID v4 of the authority that approved the installation.
  string registration_authority = 3 [json_name = &quot;registration_authority&quot;];
}

enum PeerOwnerAction {
  PEER_OWNER_ACTION_UNSPECIFIED = 0;
  PEER_OWNER_ACTION_APPROVE = 1;
  PEER_OWNER_ACTION_REVOKE = 2;
}

message ManagePeerRequest {
  // Network UUID v4 scoped to the authenticated owner.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Original Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 3;
  oneof action {
    // Explicit owner decision to approve or revoke membership.
    PeerOwnerAction membership = 4;
    // Replace both user-selected name fields atomically.
    PeerNaming rename = 5;
  }
}

message PeerMutationResult {
  // Stable UUID v4 of the affected peer.
  string peer_id = 1 [json_name = &quot;peer_id&quot;];
  // Key generation at the recorded commit.
  uint64 generation = 2;
  // Membership state at the recorded commit.
  PeerMembershipState membership = 3;
  // Network guard revision at the recorded commit.
  uint64 revision = 4;
}

message PeerMutationOutcome {
  oneof result {
    // Original successful result.
    PeerMutationResult applied = 1;
    // Original recorded refusal.
    RecordedNetworkRefusal refused = 2;
  }
}

message GetPeerOperationRequest {
  // Original Network UUID v4 scoped to the authenticated owner.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Original client-generated operation UUID v4.
  string operation_id = 2 [json_name = &quot;operation_id&quot;];
  // Exact original integrity-protected operation window.
  bytes window = 3;
}

message BeginPeerOperationRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Locally persisted key generation expected by the peer.
  uint64 generation = 3;
}

message PeerOperationChallenge {
  // Opaque 72-byte operation window bound to the peer and generation.
  bytes window = 1;
}

message PeerProof {
  // Original client-generated operation UUID v4.
  string operation_id = 1 [json_name = &quot;operation_id&quot;];
  // Exact server-issued challenge window.
  bytes window = 2;
  // Locally persisted generation of the signing key.
  uint64 generation = 3;
  // 64-byte Ed25519 signature over the operation-specific commitment.
  bytes signature = 4;
}

message SignedPeerRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Current key proof with purpose byte 3.
  PeerProof proof = 3;
}

message RotatePeerKeyRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Current key proof with purpose byte 4 and replacement public key appended.
  PeerProof proof = 3;
  // Newly generated 32-byte Ed25519 public key.
  bytes replacement_key = 4 [json_name = &quot;replacement_key&quot;];
  // Replacement key signature over the same commitment.
  bytes replacement_signature = 5 [json_name = &quot;replacement_signature&quot;];
}

message ReportPeerInventoryRequest {
  // Network UUID v4 of the enrolled peer.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable peer UUID v4.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Current key signature over purpose byte 5, followed by canonical MAC list.
  PeerProof proof = 3;
  // At most 32 distinct six-octet addresses sorted by octet value.
  repeated string macs = 4;
}
</code></pre>`,sections:[]},{id:`proto/tetherloom/management/v1/resource.proto`,title:`proto/tetherloom/management/v1/resource.proto`,text:`syntax = "proto3";

package tetherloom.management.v1;

import "google/api/annotations.proto";
import "tetherloom/management/v1/network.proto";
import "tetherloom/management/v1/membership.proto";

service ResourceService {
  rpc CreateCatalogEntry(CreateCatalogEntryRequest) returns (CatalogMutationResult) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/catalog" body: "*"};
  }
  rpc ReplaceCatalogEntry(ReplaceCatalogEntryRequest) returns (CatalogMutationResult) {
    option (google.api.http) = {patch: "/v1/networks/{network_id}/catalog/{entry_id}" body: "*"};
  }
  rpc RevokeCatalogEntry(RevokeCatalogEntryRequest) returns (CatalogMutationResult) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/catalog/{entry_id}/revoke" body: "*"};
  }
  rpc GetCatalogEntry(GetCatalogEntryRequest) returns (CatalogEntry) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/networks/{network_id}/catalog/{entry_id}"};
  }
  rpc ReadCatalog(ReadCatalogRequest) returns (Catalog) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/networks/{network_id}/catalog"};
  }
  rpc GetCatalogOperation(GetCatalogOperationRequest) returns (CatalogOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/networks/{network_id}/catalog/operations/{operation_id}"};
  }
  rpc GetPeerResources(SignedPeerRequest) returns (PeerResourceProjectionReply) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/resources" body: "*"};
  }
  rpc ReportPeerServices(ReportPeerServicesRequest) returns (PeerMutationResult) {
    option (google.api.http) = {post: "/v1/networks/{network_id}/peers/{peer_id}/services" body: "*"};
  }
  rpc GetPeerServices(GetPeerRequest) returns (PeerServices) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/networks/{network_id}/peers/{peer_id}/services"};
  }
}

enum CatalogEntryKind {
  CATALOG_ENTRY_KIND_UNSPECIFIED = 0;
  CATALOG_ENTRY_KIND_RESOURCE = 1;
  CATALOG_ENTRY_KIND_PEER_GROUP = 2;
  CATALOG_ENTRY_KIND_RESOURCE_GROUP = 3;
  CATALOG_ENTRY_KIND_GRANT = 4;
  CATALOG_ENTRY_KIND_APPLICATION = 5;
}

message CatalogReference {
  // UUID v4 of the referenced object's Network; must match request scope.
  string network_id = 1 [json_name = "network_id"];
  // UUID v4 assigned by management to the object of the type selected by its field.
  string object_id = 2 [json_name = "object_id"];
}

enum ServiceTransport {
  SERVICE_TRANSPORT_UNSPECIFIED = 0;
  SERVICE_TRANSPORT_TCP = 1;
  SERVICE_TRANSPORT_UDP = 2;
}

message ServiceEndpoint {
  // Explicit transport of the service, independent of the mesh carrier.
  ServiceTransport transport = 1;
  // Endpoint destination port, 1..65535.
  uint32 port = 2;
}

enum ResourceExitFamilies {
  RESOURCE_EXIT_FAMILIES_UNSPECIFIED = 0;
  RESOURCE_EXIT_FAMILIES_IPV4 = 1;
  RESOURCE_EXIT_FAMILIES_IPV6 = 2;
  RESOURCE_EXIT_FAMILIES_DUAL_STACK = 3;
}

message ResourceSpec {
  // User-selected display name; stable identity is the resource UUID.
  string name = 1;
  // Explicit owner-approved enrolled provider references, distinct and nonempty.
  repeated CatalogReference providers = 2;
  oneof target {
    // Host service on provider addresses assigned by management.
    ServiceEndpoint endpoint = 3;
    // Owner-approved canonical nondefault IP prefix, including its length.
    string subnet = 4;
    // Explicit address families approved for an Internet exit.
    ResourceExitFamilies exit = 5;
  }
}

message GroupSpec {
  // User-selected display name of the Network group.
  string name = 1;
  // Distinct explicitly selected members; empty means no members. The enclosing
  // catalog variant distinguishes resource members from peer members.
  repeated CatalogReference members = 2;
}

message ApplicationSpec {
  // Owner-selected display name of the registered application class.
  string name = 1;
}

message GrantSpec {
  oneof consumers {
    // Exact peer selected by the owner; pending peers still require approval.
    CatalogReference peer = 1;
    // Explicit owner-managed group of consumer peers.
    CatalogReference peer_group = 2 [json_name = "peer_group"];
    // Principal whose currently approved application instances receive access.
    CatalogReference approved_app_owner = 5 [json_name = "approved_app_owner"];
    // Management-issued application class whose approved instances receive access.
    CatalogReference application = 6;
    // Management-issued installation identity selected by the owner.
    CatalogReference app_instance = 7 [json_name = "app_instance"];
  }
  oneof targets {
    // Exact approved resource granted to the selected consumers.
    CatalogReference resource = 3;
    // Explicit owner-managed resource group granted to the selected consumers.
    CatalogReference resource_group = 4 [json_name = "resource_group"];
  }
}

message CatalogSpec {
  oneof value {
    // Independent resource configuration approved by the owner.
    ResourceSpec resource = 1;
    // Explicit peer group definition.
    GroupSpec peer_group = 2 [json_name = "peer_group"];
    // Explicit resource group definition.
    GroupSpec resource_group = 3 [json_name = "resource_group"];
    // Explicit resource access grant.
    GrantSpec grant = 4;
    // Application class registration approved by the Network owner.
    ApplicationSpec application = 5;
  }
}

message CreateCatalogEntryRequest {
  // UUID v4 of the authenticated owner's Network.
  string network_id = 1 [json_name = "network_id"];
  // Immutable Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 2;
  // Complete desired specification selected by the owner.
  CatalogSpec spec = 3;
}

message ReplaceCatalogEntryRequest {
  // UUID v4 of the authenticated owner's Network.
  string network_id = 1 [json_name = "network_id"];
  // Stable UUID v4 assigned by management to the entry being changed.
  string entry_id = 2 [json_name = "entry_id"];
  // Immutable Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 3;
  // Complete replacement specification; its kind must match the existing entry.
  CatalogSpec spec = 4;
}

message RevokeCatalogEntryRequest {
  // UUID v4 of the authenticated owner's Network.
  string network_id = 1 [json_name = "network_id"];
  // Stable UUID v4 of the entry to revoke.
  string entry_id = 2 [json_name = "entry_id"];
  // Identifier type selected by the owner.
  CatalogEntryKind kind = 3;
  // Immutable Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 4;
}

message CatalogMutationResult {
  // Stable management-assigned UUID v4 of the affected entry.
  string entry_id = 1 [json_name = "entry_id"];
  // Type of the affected entry, including when reading a retained result.
  CatalogEntryKind kind = 2;
  // Positive management generation committed by this operation.
  uint64 generation = 3;
  // Guard revision at the recorded commit.
  uint64 revision = 4;
}

message GetCatalogEntryRequest {
  // UUID v4 of the authenticated owner's Network.
  string network_id = 1 [json_name = "network_id"];
  // Stable UUID v4 of the entry to inspect.
  string entry_id = 2 [json_name = "entry_id"];
  // Identifier type selected by the owner.
  CatalogEntryKind kind = 3;
}

message CatalogEntry {
  // Stable UUID v4 assigned by management to this entry.
  string entry_id = 1 [json_name = "entry_id"];
  // Current positive management generation.
  uint64 generation = 2;
  // Current owner-approved specification.
  CatalogSpec spec = 3;
}

message ReadCatalogRequest {
  // UUID v4 of the authenticated owner's Network.
  string network_id = 1 [json_name = "network_id"];
}

message Catalog {
  // Current nondeleted entries read in one consistent bounded projection.
  repeated CatalogEntry entries = 1;
}

message GetCatalogOperationRequest {
  // Original authenticated Network UUID v4.
  string network_id = 1 [json_name = "network_id"];
  // Original client-generated operation UUID v4.
  string operation_id = 2 [json_name = "operation_id"];
  // Exact original integrity-protected operation window.
  bytes window = 3;
}

message CatalogOutcome {
  oneof result {
    // Original successful catalog mutation result.
    CatalogMutationResult applied = 1;
    // Original recorded refusal and guard revision.
    RecordedNetworkRefusal refused = 2;
  }
}

message PeerResourceProjectionReply {
  // Encoded tetherloom.v1.PeerResourceProjection, checked by the agent codec.
  bytes projection = 1;
}

message ReportPeerServicesRequest {
  // UUID v4 of the reporting peer's Network.
  string network_id = 1 [json_name = "network_id"];
  // UUID v4 of the reporting peer.
  string peer_id = 2 [json_name = "peer_id"];
  // Current key signature over purpose byte 7, freshness and canonical endpoints.
  PeerProof proof = 3;
  // Explicit positive freshness duration in seconds from the original server receipt.
  uint32 fresh_for_secs = 4 [json_name = "fresh_for_secs"];
  // At most 128 explicitly reported endpoints, in transport and port order.
  repeated ServiceEndpoint endpoints = 5;
}

enum ServiceFreshness {
  SERVICE_FRESHNESS_UNSPECIFIED = 0;
  SERVICE_FRESHNESS_UNKNOWN = 1;
  SERVICE_FRESHNESS_FRESH = 2;
  SERVICE_FRESHNESS_STALE = 3;
}

message PeerServices {
  // Whether management has a fresh report from the current peer generation.
  ServiceFreshness freshness = 1;
  // The key generation from which this observation was accepted, if any.
  optional uint64 generation = 2;
  // Explicit reported observations; an empty fresh report means no endpoints reported.
  repeated ServiceEndpoint endpoints = 3;
  // Original receipt time in Unix microseconds, if a report exists.
  optional int64 observed_at_micros = 4 [json_name = "observed_at_micros"];
  // Exclusive freshness deadline in Unix microseconds, if a report exists.
  optional int64 valid_until_micros = 5 [json_name = "valid_until_micros"];
}
`,html:`<pre><code>syntax = &quot;proto3&quot;;

package tetherloom.management.v1;

import &quot;google/api/annotations.proto&quot;;
import &quot;tetherloom/management/v1/network.proto&quot;;
import &quot;tetherloom/management/v1/membership.proto&quot;;

service ResourceService {
  rpc CreateCatalogEntry(CreateCatalogEntryRequest) returns (CatalogMutationResult) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/catalog&quot; body: &quot;*&quot;};
  }
  rpc ReplaceCatalogEntry(ReplaceCatalogEntryRequest) returns (CatalogMutationResult) {
    option (google.api.http) = {patch: &quot;/v1/networks/{network_id}/catalog/{entry_id}&quot; body: &quot;*&quot;};
  }
  rpc RevokeCatalogEntry(RevokeCatalogEntryRequest) returns (CatalogMutationResult) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/catalog/{entry_id}/revoke&quot; body: &quot;*&quot;};
  }
  rpc GetCatalogEntry(GetCatalogEntryRequest) returns (CatalogEntry) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/networks/{network_id}/catalog/{entry_id}&quot;};
  }
  rpc ReadCatalog(ReadCatalogRequest) returns (Catalog) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/networks/{network_id}/catalog&quot;};
  }
  rpc GetCatalogOperation(GetCatalogOperationRequest) returns (CatalogOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/networks/{network_id}/catalog/operations/{operation_id}&quot;};
  }
  rpc GetPeerResources(SignedPeerRequest) returns (PeerResourceProjectionReply) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/resources&quot; body: &quot;*&quot;};
  }
  rpc ReportPeerServices(ReportPeerServicesRequest) returns (PeerMutationResult) {
    option (google.api.http) = {post: &quot;/v1/networks/{network_id}/peers/{peer_id}/services&quot; body: &quot;*&quot;};
  }
  rpc GetPeerServices(GetPeerRequest) returns (PeerServices) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/networks/{network_id}/peers/{peer_id}/services&quot;};
  }
}

enum CatalogEntryKind {
  CATALOG_ENTRY_KIND_UNSPECIFIED = 0;
  CATALOG_ENTRY_KIND_RESOURCE = 1;
  CATALOG_ENTRY_KIND_PEER_GROUP = 2;
  CATALOG_ENTRY_KIND_RESOURCE_GROUP = 3;
  CATALOG_ENTRY_KIND_GRANT = 4;
  CATALOG_ENTRY_KIND_APPLICATION = 5;
}

message CatalogReference {
  // UUID v4 of the referenced object's Network; must match request scope.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // UUID v4 assigned by management to the object of the type selected by its field.
  string object_id = 2 [json_name = &quot;object_id&quot;];
}

enum ServiceTransport {
  SERVICE_TRANSPORT_UNSPECIFIED = 0;
  SERVICE_TRANSPORT_TCP = 1;
  SERVICE_TRANSPORT_UDP = 2;
}

message ServiceEndpoint {
  // Explicit transport of the service, independent of the mesh carrier.
  ServiceTransport transport = 1;
  // Endpoint destination port, 1..65535.
  uint32 port = 2;
}

enum ResourceExitFamilies {
  RESOURCE_EXIT_FAMILIES_UNSPECIFIED = 0;
  RESOURCE_EXIT_FAMILIES_IPV4 = 1;
  RESOURCE_EXIT_FAMILIES_IPV6 = 2;
  RESOURCE_EXIT_FAMILIES_DUAL_STACK = 3;
}

message ResourceSpec {
  // User-selected display name; stable identity is the resource UUID.
  string name = 1;
  // Explicit owner-approved enrolled provider references, distinct and nonempty.
  repeated CatalogReference providers = 2;
  oneof target {
    // Host service on provider addresses assigned by management.
    ServiceEndpoint endpoint = 3;
    // Owner-approved canonical nondefault IP prefix, including its length.
    string subnet = 4;
    // Explicit address families approved for an Internet exit.
    ResourceExitFamilies exit = 5;
  }
}

message GroupSpec {
  // User-selected display name of the Network group.
  string name = 1;
  // Distinct explicitly selected members; empty means no members. The enclosing
  // catalog variant distinguishes resource members from peer members.
  repeated CatalogReference members = 2;
}

message ApplicationSpec {
  // Owner-selected display name of the registered application class.
  string name = 1;
}

message GrantSpec {
  oneof consumers {
    // Exact peer selected by the owner; pending peers still require approval.
    CatalogReference peer = 1;
    // Explicit owner-managed group of consumer peers.
    CatalogReference peer_group = 2 [json_name = &quot;peer_group&quot;];
    // Principal whose currently approved application instances receive access.
    CatalogReference approved_app_owner = 5 [json_name = &quot;approved_app_owner&quot;];
    // Management-issued application class whose approved instances receive access.
    CatalogReference application = 6;
    // Management-issued installation identity selected by the owner.
    CatalogReference app_instance = 7 [json_name = &quot;app_instance&quot;];
  }
  oneof targets {
    // Exact approved resource granted to the selected consumers.
    CatalogReference resource = 3;
    // Explicit owner-managed resource group granted to the selected consumers.
    CatalogReference resource_group = 4 [json_name = &quot;resource_group&quot;];
  }
}

message CatalogSpec {
  oneof value {
    // Independent resource configuration approved by the owner.
    ResourceSpec resource = 1;
    // Explicit peer group definition.
    GroupSpec peer_group = 2 [json_name = &quot;peer_group&quot;];
    // Explicit resource group definition.
    GroupSpec resource_group = 3 [json_name = &quot;resource_group&quot;];
    // Explicit resource access grant.
    GrantSpec grant = 4;
    // Application class registration approved by the Network owner.
    ApplicationSpec application = 5;
  }
}

message CreateCatalogEntryRequest {
  // UUID v4 of the authenticated owner's Network.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Immutable Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 2;
  // Complete desired specification selected by the owner.
  CatalogSpec spec = 3;
}

message ReplaceCatalogEntryRequest {
  // UUID v4 of the authenticated owner's Network.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable UUID v4 assigned by management to the entry being changed.
  string entry_id = 2 [json_name = &quot;entry_id&quot;];
  // Immutable Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 3;
  // Complete replacement specification; its kind must match the existing entry.
  CatalogSpec spec = 4;
}

message RevokeCatalogEntryRequest {
  // UUID v4 of the authenticated owner's Network.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable UUID v4 of the entry to revoke.
  string entry_id = 2 [json_name = &quot;entry_id&quot;];
  // Identifier type selected by the owner.
  CatalogEntryKind kind = 3;
  // Immutable Network-scoped operation handle and expected revision.
  NetworkMutation mutation = 4;
}

message CatalogMutationResult {
  // Stable management-assigned UUID v4 of the affected entry.
  string entry_id = 1 [json_name = &quot;entry_id&quot;];
  // Type of the affected entry, including when reading a retained result.
  CatalogEntryKind kind = 2;
  // Positive management generation committed by this operation.
  uint64 generation = 3;
  // Guard revision at the recorded commit.
  uint64 revision = 4;
}

message GetCatalogEntryRequest {
  // UUID v4 of the authenticated owner's Network.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Stable UUID v4 of the entry to inspect.
  string entry_id = 2 [json_name = &quot;entry_id&quot;];
  // Identifier type selected by the owner.
  CatalogEntryKind kind = 3;
}

message CatalogEntry {
  // Stable UUID v4 assigned by management to this entry.
  string entry_id = 1 [json_name = &quot;entry_id&quot;];
  // Current positive management generation.
  uint64 generation = 2;
  // Current owner-approved specification.
  CatalogSpec spec = 3;
}

message ReadCatalogRequest {
  // UUID v4 of the authenticated owner's Network.
  string network_id = 1 [json_name = &quot;network_id&quot;];
}

message Catalog {
  // Current nondeleted entries read in one consistent bounded projection.
  repeated CatalogEntry entries = 1;
}

message GetCatalogOperationRequest {
  // Original authenticated Network UUID v4.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // Original client-generated operation UUID v4.
  string operation_id = 2 [json_name = &quot;operation_id&quot;];
  // Exact original integrity-protected operation window.
  bytes window = 3;
}

message CatalogOutcome {
  oneof result {
    // Original successful catalog mutation result.
    CatalogMutationResult applied = 1;
    // Original recorded refusal and guard revision.
    RecordedNetworkRefusal refused = 2;
  }
}

message PeerResourceProjectionReply {
  // Encoded tetherloom.v1.PeerResourceProjection, checked by the agent codec.
  bytes projection = 1;
}

message ReportPeerServicesRequest {
  // UUID v4 of the reporting peer's Network.
  string network_id = 1 [json_name = &quot;network_id&quot;];
  // UUID v4 of the reporting peer.
  string peer_id = 2 [json_name = &quot;peer_id&quot;];
  // Current key signature over purpose byte 7, freshness and canonical endpoints.
  PeerProof proof = 3;
  // Explicit positive freshness duration in seconds from the original server receipt.
  uint32 fresh_for_secs = 4 [json_name = &quot;fresh_for_secs&quot;];
  // At most 128 explicitly reported endpoints, in transport and port order.
  repeated ServiceEndpoint endpoints = 5;
}

enum ServiceFreshness {
  SERVICE_FRESHNESS_UNSPECIFIED = 0;
  SERVICE_FRESHNESS_UNKNOWN = 1;
  SERVICE_FRESHNESS_FRESH = 2;
  SERVICE_FRESHNESS_STALE = 3;
}

message PeerServices {
  // Whether management has a fresh report from the current peer generation.
  ServiceFreshness freshness = 1;
  // The key generation from which this observation was accepted, if any.
  optional uint64 generation = 2;
  // Explicit reported observations; an empty fresh report means no endpoints reported.
  repeated ServiceEndpoint endpoints = 3;
  // Original receipt time in Unix microseconds, if a report exists.
  optional int64 observed_at_micros = 4 [json_name = &quot;observed_at_micros&quot;];
  // Exclusive freshness deadline in Unix microseconds, if a report exists.
  optional int64 valid_until_micros = 5 [json_name = &quot;valid_until_micros&quot;];
}
</code></pre>`,sections:[]},{id:`deploy/server.toml`,title:`deploy/server.toml`,text:`# Tetherloom management server configuration, as installed with the systemd
# unit in deploy/systemd/. Unknown keys are refused, so a misspelt setting
# stops the start instead of being ignored.

[storage]
# Database directory. Created owner-only when absent; refused if another
# account owns it or other accounts can read it, or if a directory above it
# lets other accounts replace it. Matches StateDirectory= of the unit.
data_dir = "/var/lib/tetherloom"
# The service also provides /var/lib/tetherloom-backups for persistent,
# owner-only checkpoints outside storage.data_dir.
# What is under data_dir: "hdd", "ssd" or "nvme". Informs placement only.
media = "ssd"
# "durable" for redundant storage (RAID, a replicated volume), "degraded" for
# a single device without redundancy (adds per-block error correction).
# A volatile medium is not accepted for the installation's authority.
durability = "durable"
# How long superseded versions stay readable for reads at a past moment,
# 0 to 31622400 (a year). The space held grows with the writes inside the
# window. Security audit is kept separately and does not depend on it.
history_retention_secs = 604800

[control]
# Unix socket of the local control surface, answered only to the account the
# server runs as. Its directory, and every directory above it, must be closed
# to other accounts; the directory itself must be owned by that account.
# Matches RuntimeDirectory= of the unit. The server also keeps a lock file
# beside it (control.sock.lock) so a second server cannot take it over; the
# file records the socket the server bound, and a socket at this path that it
# does not name (another program's, live or not) is never replaced. The socket
# is first bound under a name of its own recorded there (control.sock.<eight
# hex digits>) and then moved into place, so the path is at most 94 bytes.
socket = "/run/tetherloom/control.sock"

# The HTTPS endpoint for first-owner setup and later sign-in, one and the
# same. Without this section (and without acme.http01_listen below) the
# server opens no network port at all and only the control socket exists.
# With it, the HTTPS port is opened only once a
# verified certificate is in place: until then only the control socket
# serves, and no temporary or self-signed endpoint ever answers. Give it a
# certificate with
#   tetherloom-server certificate import --config ... --name <host> \\
#       --chain chain.pem --key - --owner-epoch <from status> < key.pem
# or have the built-in ACME client obtain and renew one (uncomment
# http01_listen below too) with
#   tetherloom-server certificate acme --config ... --name <host> \\
#       --directory <CA directory URL> --contact mailto:<address> --agree-terms \\
#       --owner-epoch <from status>
# (\`certificate status\` shows the ownership epoch, 0 before any certificate.)
#[https]
# An IP address and a port other than 0 ("[::]:443" for every IPv6 and IPv4
# address on systems that map them). With SELinux enforcing, the packaged
# policy lets the server bind the web ports (http_port_t: 80, 443, 8443 and
# a few more); label another port as one first, the way any web server's is
# (-m instead of -a for a port that already has another service's label):
#   semanage port -a -t http_port_t -p tcp 18443
#listen = "0.0.0.0:443"
# The origin browsers reach the endpoint under, exactly as they send it:
# https, the host in lower case, a port only when it is not 443, no path.
# Requests that change state from any other origin are refused.
#origin = "https://vpn.example.org"
# Connections served at once, 1 to 65536; more are closed on accept.
#max_connections = 256
# Time a connection has for its TLS handshake, then for each request head,
# then for each request body, 1 to 60 seconds; a slow or silent client holds
# it no longer.
# HTTP/2 admits new streams for one header timeout after its first request,
# then drains accepted streams. The connection is probed for dead peers.
#handshake_timeout_secs = 10
#header_timeout_secs = 10
#body_timeout_secs = 10
# Time the storage work of one request may take, 1 to 60 seconds, and how
# many such calls run at once, 1 to 1024. A request that gets no place in
# time, or whose storage does not answer in time, is answered "try again";
# a sign-in is not let through before earlier failed attempts are counted.
#storage_timeout_secs = 10
#max_concurrent_storage_calls = 16
# What \`certificate status\` reports about the served certificate; both only
# report and log a mismatch, the certificate is served either way. Turn
# verify_origin off when a frontend terminates TLS for the origin and this
# listener's certificate names the backend; turn verify_issuer off for a
# private CA or a self-signed certificate the clients trust.
#verify_origin = true
#verify_issuer = true

# Optional direct sign-in on the HTTPS management endpoint. Register a
# confidential authorization-code client with S256 PKCE at the issuer.
# Register exactly the configured HTTPS origin followed by /oidc/callback
# as its redirect URI. Supply TETHERLOOM_OIDC_CLIENT_SECRET in the server's
# protected environment. Use the same token authentication method here
# and at the provider (client_secret_basic or client_secret_post).
#[https.oidc]
#issuer = "https://id.example.org"
#client_id = "tetherloom"
#token_endpoint_auth_method = "client_secret_basic"
# An optional PEM CA bundle for a private issuer, in addition to system trust.
#ca_bundle = "/etc/tetherloom/oidc-ca.pem"

[certificates]
# How far the clock may be behind, 0 to 86400 seconds: a certificate is
# applied only if it stays valid at least this long, and one that comes
# within this distance of its end is withdrawn, so a slow clock never serves
# an expired certificate.
clock_uncertainty_secs = 300
# Without renewal information from the CA (RFC 9773), renew once this share
# of the certificate's lifetime remains, 5 to 80 percent; with it, the CA's
# suggested window decides.
renew_when_remaining_percent = 33

[acme]
# The challenge each certificate is validated with is chosen with
# \`certificate acme --challenge\`: http-01 needs the responder below,
# tls-alpn-01 the [https] listener reachable on port 443 of the name (it
# opens for the validation even before a certificate exists, and shows the
# challenge certificate only to the CA's validation handshake), dns-01 a DNS
# provider given with the command.
#
# The HTTP-01 challenge responder: the CA validates over plain HTTP on port
# 80 of the certificate's name, so that port must reach this address. It
# answers only challenges of an order in progress and nothing else. It is a
# setting of its own: once set it binds at start whether or not [https] is
# configured, so a certificate can be obtained before the HTTPS endpoint is
# turned on. Another port than the web ports needs the same SELinux label
# as [https] listen above.
#http01_listen = "0.0.0.0:80"
# Time one request to the CA or a DNS provider may take, connection
# included, 1 to 300 seconds.
request_timeout_secs = 30
# DNS-01 reads delegations and checks written values on the zone's
# authoritative servers; it finds them through this recursive resolver, the
# first nameserver of /etc/resolv.conf when unset.
#dns_resolver = "192.0.2.53:53"
# The port authoritative servers answer on; 53 unless a lab network serves
# its zones elsewhere. With SELinux enforcing, label another port as a DNS
# port first, for both protocols (-m instead of -a for a port that already
# has another service's label):
#   semanage port -a -t dns_port_t -p tcp 10053
#   semanage port -a -t dns_port_t -p udp 10053
#dns_port = 53

# The claim of the first owner. Every key is optional; the values shown are
# the defaults. Sign-in, its lockout and the sessions it opens follow the
# embedded identity engine's policy.
[accounts]
# Lifetime of the one-time claim token \`claim-token\` issues, 60 to 604800
# seconds. Only one token is valid at a time; issuing one ends the last.
claim_token_ttl_secs = 86400
# Wrong claim tokens, 1 to 100, before the claim locks until a new token is
# issued from the console.
claim_max_failures = 10

[lifecycle]
# Time requests (or a storage open still in progress) get to finish after
# SIGTERM, 1 to 300 seconds. Removing the socket and closing storage then get
# at most as long again;
# the process exits either way, which loses nothing committed.
shutdown_timeout_secs = 30
# Before reading any key the server and the certificate commands keep their
# process out of crash images (Linux: not dumpable, prctl(2); elsewhere a
# zero core size limit), so a crash handler that ships core files cannot
# carry the keys off the host. "required": if that is denied (a seccomp or
# LSM policy), refuse to run. "best_effort": warn and run anyway; only for a
# host whose crash images are known to stay on it.
#core_dump_protection = "required"

[log]
# A tracing filter: "info", "debug", or per module, such as
# "info,tetherloom_store=debug".
level = "info"
# "text" for people, "json" for a collector that parses fields.
format = "text"
`,html:`<pre><code># Tetherloom management server configuration, as installed with the systemd
# unit in deploy/systemd/. Unknown keys are refused, so a misspelt setting
# stops the start instead of being ignored.

[storage]
# Database directory. Created owner-only when absent; refused if another
# account owns it or other accounts can read it, or if a directory above it
# lets other accounts replace it. Matches StateDirectory= of the unit.
data_dir = &quot;/var/lib/tetherloom&quot;
# The service also provides /var/lib/tetherloom-backups for persistent,
# owner-only checkpoints outside storage.data_dir.
# What is under data_dir: &quot;hdd&quot;, &quot;ssd&quot; or &quot;nvme&quot;. Informs placement only.
media = &quot;ssd&quot;
# &quot;durable&quot; for redundant storage (RAID, a replicated volume), &quot;degraded&quot; for
# a single device without redundancy (adds per-block error correction).
# A volatile medium is not accepted for the installation's authority.
durability = &quot;durable&quot;
# How long superseded versions stay readable for reads at a past moment,
# 0 to 31622400 (a year). The space held grows with the writes inside the
# window. Security audit is kept separately and does not depend on it.
history_retention_secs = 604800

[control]
# Unix socket of the local control surface, answered only to the account the
# server runs as. Its directory, and every directory above it, must be closed
# to other accounts; the directory itself must be owned by that account.
# Matches RuntimeDirectory= of the unit. The server also keeps a lock file
# beside it (control.sock.lock) so a second server cannot take it over; the
# file records the socket the server bound, and a socket at this path that it
# does not name (another program's, live or not) is never replaced. The socket
# is first bound under a name of its own recorded there (control.sock.&lt;eight
# hex digits&gt;) and then moved into place, so the path is at most 94 bytes.
socket = &quot;/run/tetherloom/control.sock&quot;

# The HTTPS endpoint for first-owner setup and later sign-in, one and the
# same. Without this section (and without acme.http01_listen below) the
# server opens no network port at all and only the control socket exists.
# With it, the HTTPS port is opened only once a
# verified certificate is in place: until then only the control socket
# serves, and no temporary or self-signed endpoint ever answers. Give it a
# certificate with
#   tetherloom-server certificate import --config ... --name &lt;host&gt; \\
#       --chain chain.pem --key - --owner-epoch &lt;from status&gt; &lt; key.pem
# or have the built-in ACME client obtain and renew one (uncomment
# http01_listen below too) with
#   tetherloom-server certificate acme --config ... --name &lt;host&gt; \\
#       --directory &lt;CA directory URL&gt; --contact mailto:&lt;address&gt; --agree-terms \\
#       --owner-epoch &lt;from status&gt;
# (\`certificate status\` shows the ownership epoch, 0 before any certificate.)
#[https]
# An IP address and a port other than 0 (&quot;[::]:443&quot; for every IPv6 and IPv4
# address on systems that map them). With SELinux enforcing, the packaged
# policy lets the server bind the web ports (http_port_t: 80, 443, 8443 and
# a few more); label another port as one first, the way any web server's is
# (-m instead of -a for a port that already has another service's label):
#   semanage port -a -t http_port_t -p tcp 18443
#listen = &quot;0.0.0.0:443&quot;
# The origin browsers reach the endpoint under, exactly as they send it:
# https, the host in lower case, a port only when it is not 443, no path.
# Requests that change state from any other origin are refused.
#origin = &quot;https://vpn.example.org&quot;
# Connections served at once, 1 to 65536; more are closed on accept.
#max_connections = 256
# Time a connection has for its TLS handshake, then for each request head,
# then for each request body, 1 to 60 seconds; a slow or silent client holds
# it no longer.
# HTTP/2 admits new streams for one header timeout after its first request,
# then drains accepted streams. The connection is probed for dead peers.
#handshake_timeout_secs = 10
#header_timeout_secs = 10
#body_timeout_secs = 10
# Time the storage work of one request may take, 1 to 60 seconds, and how
# many such calls run at once, 1 to 1024. A request that gets no place in
# time, or whose storage does not answer in time, is answered &quot;try again&quot;;
# a sign-in is not let through before earlier failed attempts are counted.
#storage_timeout_secs = 10
#max_concurrent_storage_calls = 16
# What \`certificate status\` reports about the served certificate; both only
# report and log a mismatch, the certificate is served either way. Turn
# verify_origin off when a frontend terminates TLS for the origin and this
# listener's certificate names the backend; turn verify_issuer off for a
# private CA or a self-signed certificate the clients trust.
#verify_origin = true
#verify_issuer = true

# Optional direct sign-in on the HTTPS management endpoint. Register a
# confidential authorization-code client with S256 PKCE at the issuer.
# Register exactly the configured HTTPS origin followed by /oidc/callback
# as its redirect URI. Supply TETHERLOOM_OIDC_CLIENT_SECRET in the server's
# protected environment. Use the same token authentication method here
# and at the provider (client_secret_basic or client_secret_post).
#[https.oidc]
#issuer = &quot;https://id.example.org&quot;
#client_id = &quot;tetherloom&quot;
#token_endpoint_auth_method = &quot;client_secret_basic&quot;
# An optional PEM CA bundle for a private issuer, in addition to system trust.
#ca_bundle = &quot;/etc/tetherloom/oidc-ca.pem&quot;

[certificates]
# How far the clock may be behind, 0 to 86400 seconds: a certificate is
# applied only if it stays valid at least this long, and one that comes
# within this distance of its end is withdrawn, so a slow clock never serves
# an expired certificate.
clock_uncertainty_secs = 300
# Without renewal information from the CA (RFC 9773), renew once this share
# of the certificate's lifetime remains, 5 to 80 percent; with it, the CA's
# suggested window decides.
renew_when_remaining_percent = 33

[acme]
# The challenge each certificate is validated with is chosen with
# \`certificate acme --challenge\`: http-01 needs the responder below,
# tls-alpn-01 the [https] listener reachable on port 443 of the name (it
# opens for the validation even before a certificate exists, and shows the
# challenge certificate only to the CA's validation handshake), dns-01 a DNS
# provider given with the command.
#
# The HTTP-01 challenge responder: the CA validates over plain HTTP on port
# 80 of the certificate's name, so that port must reach this address. It
# answers only challenges of an order in progress and nothing else. It is a
# setting of its own: once set it binds at start whether or not [https] is
# configured, so a certificate can be obtained before the HTTPS endpoint is
# turned on. Another port than the web ports needs the same SELinux label
# as [https] listen above.
#http01_listen = &quot;0.0.0.0:80&quot;
# Time one request to the CA or a DNS provider may take, connection
# included, 1 to 300 seconds.
request_timeout_secs = 30
# DNS-01 reads delegations and checks written values on the zone's
# authoritative servers; it finds them through this recursive resolver, the
# first nameserver of /etc/resolv.conf when unset.
#dns_resolver = &quot;192.0.2.53:53&quot;
# The port authoritative servers answer on; 53 unless a lab network serves
# its zones elsewhere. With SELinux enforcing, label another port as a DNS
# port first, for both protocols (-m instead of -a for a port that already
# has another service's label):
#   semanage port -a -t dns_port_t -p tcp 10053
#   semanage port -a -t dns_port_t -p udp 10053
#dns_port = 53

# The claim of the first owner. Every key is optional; the values shown are
# the defaults. Sign-in, its lockout and the sessions it opens follow the
# embedded identity engine's policy.
[accounts]
# Lifetime of the one-time claim token \`claim-token\` issues, 60 to 604800
# seconds. Only one token is valid at a time; issuing one ends the last.
claim_token_ttl_secs = 86400
# Wrong claim tokens, 1 to 100, before the claim locks until a new token is
# issued from the console.
claim_max_failures = 10

[lifecycle]
# Time requests (or a storage open still in progress) get to finish after
# SIGTERM, 1 to 300 seconds. Removing the socket and closing storage then get
# at most as long again;
# the process exits either way, which loses nothing committed.
shutdown_timeout_secs = 30
# Before reading any key the server and the certificate commands keep their
# process out of crash images (Linux: not dumpable, prctl(2); elsewhere a
# zero core size limit), so a crash handler that ships core files cannot
# carry the keys off the host. &quot;required&quot;: if that is denied (a seccomp or
# LSM policy), refuse to run. &quot;best_effort&quot;: warn and run anyway; only for a
# host whose crash images are known to stay on it.
#core_dump_protection = &quot;required&quot;

[log]
# A tracing filter: &quot;info&quot;, &quot;debug&quot;, or per module, such as
# &quot;info,tetherloom_store=debug&quot;.
level = &quot;info&quot;
# &quot;text&quot; for people, &quot;json&quot; for a collector that parses fields.
format = &quot;text&quot;
</code></pre>`,sections:[]},{id:`proto/tetherloom/management/v1/identity.proto`,title:`proto/tetherloom/management/v1/identity.proto`,text:`syntax = "proto3";

package tetherloom.management.v1;

import "google/api/annotations.proto";
import "google/protobuf/empty.proto";

// Account ceremonies and browser sessions on the management endpoint.
service LocalIdentityService {
  // Read whether this installation can still admit its first owner.
  rpc GetSetupState(google.protobuf.Empty) returns (SetupState) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/setup"};
  }

  // Check the installation claim token and begin the owner's registration.
  rpc StartOwnerRegistration(StartOwnerRegistrationRequest) returns (OwnerRegistrationChallenge) {
    option (google.api.http) = {post: "/v1/setup/registration/start" body: "*"};
  }

  // Evaluate the blinded password history input for a started registration.
  rpc EvaluateOwnerPasswordHistory(EvaluatePasswordHistoryRequest) returns (PasswordHistoryEvaluations) {
    option (google.api.http) = {post: "/v1/setup/registration/history" body: "*"};
  }

  // Atomically consume the claim and create the owner and first network.
  rpc FinishOwnerRegistration(FinishOwnerRegistrationRequest) returns (RegisteredOwner) {
    option (google.api.http) = {post: "/v1/setup/registration/finish" body: "*"};
  }

  // Read the original installation claim result under the owner's live session.
  rpc GetOwnerClaimOutcome(google.protobuf.Empty) returns (OwnerClaimOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/setup/claim/outcome"};
  }

  // Start OPAQUE sign-in with the account identifier supplied by the caller.
  rpc StartSignIn(StartSignInRequest) returns (SignInChallenge) {
    option (google.api.http) = {post: "/v1/session/start" body: "*"};
  }

  // Verify OPAQUE finalization and issue a session cookie in response metadata.
  rpc FinishSignIn(FinishSignInRequest) returns (SessionAccount) {
    option (google.api.http) = {post: "/v1/session/finish" body: "*"};
  }

  // Start authentication using the installation's configured OIDC provider.
  rpc StartOidcSignIn(StartOidcSignInRequest) returns (OidcAuthorization) {
    option (google.api.http) = {post: "/v1/session/oidc/start" body: "*"};
  }

  // Consume the browser's OIDC attempt and exchange the authorization code.
  rpc FinishOidcSignIn(FinishOidcSignInRequest) returns (SessionAccount) {
    option (google.api.http) = {post: "/v1/session/oidc/finish" body: "*"};
  }

  // Read the caller's live session identified by its cookie metadata.
  rpc GetSession(google.protobuf.Empty) returns (SessionAccount) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: "/v1/session"};
  }

  // Revoke the session identified by its cookie and clear the cookie.
  rpc EndSession(google.protobuf.Empty) returns (google.protobuf.Empty) {
    option idempotency_level = IDEMPOTENT;
    option (google.api.http) = {delete: "/v1/session"};
  }

  // Start changing the signed-in account's password.
  rpc StartPasswordChange(StartPasswordChangeRequest) returns (PasswordChangeChallenge) {
    option (google.api.http) = {post: "/v1/account/password/challenge" body: "*"};
  }

  // Evaluate the blinded password history input for a started change.
  rpc EvaluateChangedPasswordHistory(EvaluatePasswordHistoryRequest) returns (PasswordHistoryEvaluations) {
    option (google.api.http) = {post: "/v1/account/password/history" body: "*"};
  }

  // Verify the current password's proof and return the new password's challenge.
  rpc VerifyCurrentPassword(VerifyCurrentPasswordRequest) returns (PasswordRegistrationChallenge) {
    option (google.api.http) = {post: "/v1/account/password/execute" body: "*"};
  }

  // Install the verified password, revoke the earlier sessions, and continue
  // the caller in a new session.
  rpc FinishPasswordChange(FinishPasswordChangeRequest) returns (SessionAccount) {
    option (google.api.http) = {post: "/v1/account/password/finish" body: "*"};
  }
}

message SetupState {
  // Server's installation state: awaiting_owner or owned.
  string state = 1;
  // Whether the operator configured an external OIDC sign-in method.
  bool oidc_configured = 2 [json_name = "oidc_configured"];
}

message StartOidcSignInRequest {
  // The token from the trusted installation console, entered by the operator
  // to claim a fresh installation. Omit for repeat sign-in after setup.
  optional string claim_token = 1 [json_name = "claim_token"];
}

message OidcAuthorization {
  // Server-built HTTPS authorization URL for the configured provider, with
  // the per-attempt state, nonce and public S256 challenge.
  string authorization_url = 1 [json_name = "authorization_url"];
}

message FinishOidcSignInRequest {
  // The short-lived authorization code returned by the provider to the
  // registered callback URL (OpenID Connect Core 1.0 §3.1.2.5).
  string code = 1;
  // The state from the authorization request, echoed by the provider to
  // the browser and bound to the server's cookie for the attempt.
  string state = 2;
  // The provider's authorization response issuer where supported (RFC 9207).
  optional string issuer = 3;
}

message StartOwnerRegistrationRequest {
  // Installation claim secret issued by the server and entered by the operator.
  string claim_token = 1 [json_name = "claim_token"];
  // Account name chosen by the first owner.
  string username = 2;
  // OPAQUE RegistrationRequest bytes generated by the client (RFC 9807).
  bytes registration_request = 3 [json_name = "registration_request"];
}

message OwnerRegistrationChallenge {
  // OPAQUE RegistrationResponse bytes generated by the engine (RFC 9807).
  bytes registration_response = 1 [json_name = "registration_response"];
  // Engine-selected inputs to the password history proof.
  PasswordHistoryContext context = 2;
  // Opaque operation handle issued by this installation after checking the
  // claim token. Return the exact bytes at finish. It carries no login right.
  bytes claim_operation = 3 [json_name = "claim_operation"];
}

message OwnerClaimOutcome {
  // Installation owner identity committed by the original setup operation.
  string principal_id = 1 [json_name = "principal_id"];
  // The initial Network identity committed alongside the owner.
  string network_id = 2 [json_name = "network_id"];
}

message PasswordHistoryContext {
  // Engine-issued ceremony identifier. The client echoes the exact bytes.
  bytes operation_id = 1 [json_name = "operation_id"];
  // Domain of the credential being created, as supplied by the engine.
  bytes owner_domain = 2 [json_name = "owner_domain"];
  // Engine-selected domains and public keys against which the client proves history.
  repeated PasswordHistoryDomain domains = 3;
  // Engine's active password proof policy version for the ceremony.
  uint32 policy_version = 4 [json_name = "policy_version"];
}

message PasswordHistoryDomain {
  // Comparison domain selected by the engine.
  bytes comparison_domain = 1 [json_name = "comparison_domain"];
  // The evaluator's public key for this comparison domain.
  bytes evaluator_public_key = 2 [json_name = "evaluator_public_key"];
}

message EvaluatePasswordHistoryRequest {
  // Exact ceremony identifier from the engine's password history context.
  bytes operation_id = 1 [json_name = "operation_id"];
  // Password history input blinded by the client before sending it.
  bytes blinded_input = 2 [json_name = "blinded_input"];
}

message PasswordHistoryEvaluations {
  // Engine's evaluations in the same order as the ceremony's domains.
  repeated PasswordHistoryEvaluation evaluations = 1;
}

message PasswordHistoryEvaluation {
  // Engine's evaluation of the blinded input for one comparison domain.
  bytes evaluated_element = 1 [json_name = "evaluated_element"];
  // Engine's proof that the evaluation used the domain's public key.
  PasswordHistoryEvaluationProof proof = 2;
}

message PasswordHistoryEvaluationProof {
  // Proof challenge produced by the engine's evaluator.
  bytes challenge = 1;
  // Proof response produced by the engine's evaluator.
  bytes response = 2;
}

message PasswordRegistrationProof {
  // Client's proof that the submitted registration satisfies the engine's policy.
  bytes proof = 1;
  // The client-generated public instances of the proof.
  repeated bytes instances = 2;
  // The evaluator's proofs returned by the history step, forwarded by the client.
  repeated PasswordHistoryEvaluationProof evaluation_proofs = 3 [json_name = "evaluation_proofs"];
}

message FinishOwnerRegistrationRequest {
  // Exact server-issued handle from the start response. This is separate
  // from the identity engine's proof ceremony and carries no login right.
  bytes claim_operation = 5 [json_name = "claim_operation"];
  // The claim secret the operator used to start the registration.
  string claim_token = 1 [json_name = "claim_token"];
  // Exact ceremony identifier from the engine's password history context.
  bytes operation_id = 2 [json_name = "operation_id"];
  // OPAQUE RegistrationRecord computed by the client (RFC 9807).
  bytes registration_record = 3 [json_name = "registration_record"];
  // The policy proof the client computed for this registration.
  PasswordRegistrationProof proof = 4;
}

message RegisteredOwner {
  // Registered account name returned by the identity engine.
  string username = 1;
}

message StartSignInRequest {
  // Account name entered by the caller.
  string username = 1;
  // First OPAQUE login message (KE1), produced by the client (RFC 9807).
  bytes credential_request = 2 [json_name = "credential_request"];
}

message SignInChallenge {
  // Opaque handle issued by management for the engine's challenge in the
  // current installation trust context. Echo it to finish sign-in.
  string login_id = 1 [json_name = "login_id"];
  // Second OPAQUE login message (KE2), produced by the engine (RFC 9807).
  bytes credential_response = 2 [json_name = "credential_response"];
}

message FinishSignInRequest {
  // The opaque handle from the sign-in challenge, unchanged by the client.
  optional string login_id = 1 [json_name = "login_id"];
  // Final OPAQUE login message (KE3), produced by the client (RFC 9807).
  // An empty value reports that the client could not produce a proof.
  optional bytes credential_finalization = 2 [json_name = "credential_finalization"];
}

message SessionAccount {
  // The username the local identity engine resolved. Empty for OIDC sessions.
  string username = 1;
  // Seconds until the current session expires, calculated by the server.
  int64 session_expires_in = 2 [json_name = "session_expires_in"];
  // Session-specific token issued by the engine for the X-CSRF-Token metadata.
  optional string csrf_token = 3 [json_name = "csrf_token"];
  // The verified binding of an externally authenticated session. Absent for
  // a session authenticated by the embedded password engine.
  OidcAccount oidc_account = 4 [json_name = "oidc_account"];
}

message OidcAccount {
  // Exact issuer from the verified ID token and the operator's configuration.
  string issuer = 1;
  // The issuer's case-sensitive subject, taken from the verified ID token.
  string subject = 2;
}

message StartPasswordChangeRequest {
  // OPAQUE RegistrationRequest for the new password, generated by the client.
  bytes registration_request = 1 [json_name = "registration_request"];
  // OPAQUE KE1 for proving the current password, when required by policy.
  bytes credential_request = 2 [json_name = "credential_request"];
}

message PasswordChangeChallenge {
  // Engine-selected inputs to the new password's history proof.
  PasswordHistoryContext context = 1;
  // Engine's OPAQUE KE2 for the current password, if it must be proved.
  bytes credential_response = 2 [json_name = "credential_response"];
}

message VerifyCurrentPasswordRequest {
  // Exact ceremony identifier from the engine's password history context.
  bytes operation_id = 1 [json_name = "operation_id"];
  // Client's OPAQUE KE3 for the current password, when challenged.
  bytes credential_finalization = 2 [json_name = "credential_finalization"];
}

message PasswordRegistrationChallenge {
  // Engine's OPAQUE RegistrationResponse for the replacement password.
  bytes registration_response = 1 [json_name = "registration_response"];
}

message FinishPasswordChangeRequest {
  // Exact ceremony identifier from the engine's password history context.
  bytes operation_id = 1 [json_name = "operation_id"];
  // OPAQUE RegistrationRecord for the new password, computed by the client.
  bytes registration_record = 2 [json_name = "registration_record"];
  // The policy proof the client computed for the new password.
  PasswordRegistrationProof proof = 3;
}
`,html:`<pre><code>syntax = &quot;proto3&quot;;

package tetherloom.management.v1;

import &quot;google/api/annotations.proto&quot;;
import &quot;google/protobuf/empty.proto&quot;;

// Account ceremonies and browser sessions on the management endpoint.
service LocalIdentityService {
  // Read whether this installation can still admit its first owner.
  rpc GetSetupState(google.protobuf.Empty) returns (SetupState) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/setup&quot;};
  }

  // Check the installation claim token and begin the owner's registration.
  rpc StartOwnerRegistration(StartOwnerRegistrationRequest) returns (OwnerRegistrationChallenge) {
    option (google.api.http) = {post: &quot;/v1/setup/registration/start&quot; body: &quot;*&quot;};
  }

  // Evaluate the blinded password history input for a started registration.
  rpc EvaluateOwnerPasswordHistory(EvaluatePasswordHistoryRequest) returns (PasswordHistoryEvaluations) {
    option (google.api.http) = {post: &quot;/v1/setup/registration/history&quot; body: &quot;*&quot;};
  }

  // Atomically consume the claim and create the owner and first network.
  rpc FinishOwnerRegistration(FinishOwnerRegistrationRequest) returns (RegisteredOwner) {
    option (google.api.http) = {post: &quot;/v1/setup/registration/finish&quot; body: &quot;*&quot;};
  }

  // Read the original installation claim result under the owner's live session.
  rpc GetOwnerClaimOutcome(google.protobuf.Empty) returns (OwnerClaimOutcome) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/setup/claim/outcome&quot;};
  }

  // Start OPAQUE sign-in with the account identifier supplied by the caller.
  rpc StartSignIn(StartSignInRequest) returns (SignInChallenge) {
    option (google.api.http) = {post: &quot;/v1/session/start&quot; body: &quot;*&quot;};
  }

  // Verify OPAQUE finalization and issue a session cookie in response metadata.
  rpc FinishSignIn(FinishSignInRequest) returns (SessionAccount) {
    option (google.api.http) = {post: &quot;/v1/session/finish&quot; body: &quot;*&quot;};
  }

  // Start authentication using the installation's configured OIDC provider.
  rpc StartOidcSignIn(StartOidcSignInRequest) returns (OidcAuthorization) {
    option (google.api.http) = {post: &quot;/v1/session/oidc/start&quot; body: &quot;*&quot;};
  }

  // Consume the browser's OIDC attempt and exchange the authorization code.
  rpc FinishOidcSignIn(FinishOidcSignInRequest) returns (SessionAccount) {
    option (google.api.http) = {post: &quot;/v1/session/oidc/finish&quot; body: &quot;*&quot;};
  }

  // Read the caller's live session identified by its cookie metadata.
  rpc GetSession(google.protobuf.Empty) returns (SessionAccount) {
    option idempotency_level = NO_SIDE_EFFECTS;
    option (google.api.http) = {get: &quot;/v1/session&quot;};
  }

  // Revoke the session identified by its cookie and clear the cookie.
  rpc EndSession(google.protobuf.Empty) returns (google.protobuf.Empty) {
    option idempotency_level = IDEMPOTENT;
    option (google.api.http) = {delete: &quot;/v1/session&quot;};
  }

  // Start changing the signed-in account's password.
  rpc StartPasswordChange(StartPasswordChangeRequest) returns (PasswordChangeChallenge) {
    option (google.api.http) = {post: &quot;/v1/account/password/challenge&quot; body: &quot;*&quot;};
  }

  // Evaluate the blinded password history input for a started change.
  rpc EvaluateChangedPasswordHistory(EvaluatePasswordHistoryRequest) returns (PasswordHistoryEvaluations) {
    option (google.api.http) = {post: &quot;/v1/account/password/history&quot; body: &quot;*&quot;};
  }

  // Verify the current password's proof and return the new password's challenge.
  rpc VerifyCurrentPassword(VerifyCurrentPasswordRequest) returns (PasswordRegistrationChallenge) {
    option (google.api.http) = {post: &quot;/v1/account/password/execute&quot; body: &quot;*&quot;};
  }

  // Install the verified password, revoke the earlier sessions, and continue
  // the caller in a new session.
  rpc FinishPasswordChange(FinishPasswordChangeRequest) returns (SessionAccount) {
    option (google.api.http) = {post: &quot;/v1/account/password/finish&quot; body: &quot;*&quot;};
  }
}

message SetupState {
  // Server's installation state: awaiting_owner or owned.
  string state = 1;
  // Whether the operator configured an external OIDC sign-in method.
  bool oidc_configured = 2 [json_name = &quot;oidc_configured&quot;];
}

message StartOidcSignInRequest {
  // The token from the trusted installation console, entered by the operator
  // to claim a fresh installation. Omit for repeat sign-in after setup.
  optional string claim_token = 1 [json_name = &quot;claim_token&quot;];
}

message OidcAuthorization {
  // Server-built HTTPS authorization URL for the configured provider, with
  // the per-attempt state, nonce and public S256 challenge.
  string authorization_url = 1 [json_name = &quot;authorization_url&quot;];
}

message FinishOidcSignInRequest {
  // The short-lived authorization code returned by the provider to the
  // registered callback URL (OpenID Connect Core 1.0 §3.1.2.5).
  string code = 1;
  // The state from the authorization request, echoed by the provider to
  // the browser and bound to the server's cookie for the attempt.
  string state = 2;
  // The provider's authorization response issuer where supported (RFC 9207).
  optional string issuer = 3;
}

message StartOwnerRegistrationRequest {
  // Installation claim secret issued by the server and entered by the operator.
  string claim_token = 1 [json_name = &quot;claim_token&quot;];
  // Account name chosen by the first owner.
  string username = 2;
  // OPAQUE RegistrationRequest bytes generated by the client (RFC 9807).
  bytes registration_request = 3 [json_name = &quot;registration_request&quot;];
}

message OwnerRegistrationChallenge {
  // OPAQUE RegistrationResponse bytes generated by the engine (RFC 9807).
  bytes registration_response = 1 [json_name = &quot;registration_response&quot;];
  // Engine-selected inputs to the password history proof.
  PasswordHistoryContext context = 2;
  // Opaque operation handle issued by this installation after checking the
  // claim token. Return the exact bytes at finish. It carries no login right.
  bytes claim_operation = 3 [json_name = &quot;claim_operation&quot;];
}

message OwnerClaimOutcome {
  // Installation owner identity committed by the original setup operation.
  string principal_id = 1 [json_name = &quot;principal_id&quot;];
  // The initial Network identity committed alongside the owner.
  string network_id = 2 [json_name = &quot;network_id&quot;];
}

message PasswordHistoryContext {
  // Engine-issued ceremony identifier. The client echoes the exact bytes.
  bytes operation_id = 1 [json_name = &quot;operation_id&quot;];
  // Domain of the credential being created, as supplied by the engine.
  bytes owner_domain = 2 [json_name = &quot;owner_domain&quot;];
  // Engine-selected domains and public keys against which the client proves history.
  repeated PasswordHistoryDomain domains = 3;
  // Engine's active password proof policy version for the ceremony.
  uint32 policy_version = 4 [json_name = &quot;policy_version&quot;];
}

message PasswordHistoryDomain {
  // Comparison domain selected by the engine.
  bytes comparison_domain = 1 [json_name = &quot;comparison_domain&quot;];
  // The evaluator's public key for this comparison domain.
  bytes evaluator_public_key = 2 [json_name = &quot;evaluator_public_key&quot;];
}

message EvaluatePasswordHistoryRequest {
  // Exact ceremony identifier from the engine's password history context.
  bytes operation_id = 1 [json_name = &quot;operation_id&quot;];
  // Password history input blinded by the client before sending it.
  bytes blinded_input = 2 [json_name = &quot;blinded_input&quot;];
}

message PasswordHistoryEvaluations {
  // Engine's evaluations in the same order as the ceremony's domains.
  repeated PasswordHistoryEvaluation evaluations = 1;
}

message PasswordHistoryEvaluation {
  // Engine's evaluation of the blinded input for one comparison domain.
  bytes evaluated_element = 1 [json_name = &quot;evaluated_element&quot;];
  // Engine's proof that the evaluation used the domain's public key.
  PasswordHistoryEvaluationProof proof = 2;
}

message PasswordHistoryEvaluationProof {
  // Proof challenge produced by the engine's evaluator.
  bytes challenge = 1;
  // Proof response produced by the engine's evaluator.
  bytes response = 2;
}

message PasswordRegistrationProof {
  // Client's proof that the submitted registration satisfies the engine's policy.
  bytes proof = 1;
  // The client-generated public instances of the proof.
  repeated bytes instances = 2;
  // The evaluator's proofs returned by the history step, forwarded by the client.
  repeated PasswordHistoryEvaluationProof evaluation_proofs = 3 [json_name = &quot;evaluation_proofs&quot;];
}

message FinishOwnerRegistrationRequest {
  // Exact server-issued handle from the start response. This is separate
  // from the identity engine's proof ceremony and carries no login right.
  bytes claim_operation = 5 [json_name = &quot;claim_operation&quot;];
  // The claim secret the operator used to start the registration.
  string claim_token = 1 [json_name = &quot;claim_token&quot;];
  // Exact ceremony identifier from the engine's password history context.
  bytes operation_id = 2 [json_name = &quot;operation_id&quot;];
  // OPAQUE RegistrationRecord computed by the client (RFC 9807).
  bytes registration_record = 3 [json_name = &quot;registration_record&quot;];
  // The policy proof the client computed for this registration.
  PasswordRegistrationProof proof = 4;
}

message RegisteredOwner {
  // Registered account name returned by the identity engine.
  string username = 1;
}

message StartSignInRequest {
  // Account name entered by the caller.
  string username = 1;
  // First OPAQUE login message (KE1), produced by the client (RFC 9807).
  bytes credential_request = 2 [json_name = &quot;credential_request&quot;];
}

message SignInChallenge {
  // Opaque handle issued by management for the engine's challenge in the
  // current installation trust context. Echo it to finish sign-in.
  string login_id = 1 [json_name = &quot;login_id&quot;];
  // Second OPAQUE login message (KE2), produced by the engine (RFC 9807).
  bytes credential_response = 2 [json_name = &quot;credential_response&quot;];
}

message FinishSignInRequest {
  // The opaque handle from the sign-in challenge, unchanged by the client.
  optional string login_id = 1 [json_name = &quot;login_id&quot;];
  // Final OPAQUE login message (KE3), produced by the client (RFC 9807).
  // An empty value reports that the client could not produce a proof.
  optional bytes credential_finalization = 2 [json_name = &quot;credential_finalization&quot;];
}

message SessionAccount {
  // The username the local identity engine resolved. Empty for OIDC sessions.
  string username = 1;
  // Seconds until the current session expires, calculated by the server.
  int64 session_expires_in = 2 [json_name = &quot;session_expires_in&quot;];
  // Session-specific token issued by the engine for the X-CSRF-Token metadata.
  optional string csrf_token = 3 [json_name = &quot;csrf_token&quot;];
  // The verified binding of an externally authenticated session. Absent for
  // a session authenticated by the embedded password engine.
  OidcAccount oidc_account = 4 [json_name = &quot;oidc_account&quot;];
}

message OidcAccount {
  // Exact issuer from the verified ID token and the operator's configuration.
  string issuer = 1;
  // The issuer's case-sensitive subject, taken from the verified ID token.
  string subject = 2;
}

message StartPasswordChangeRequest {
  // OPAQUE RegistrationRequest for the new password, generated by the client.
  bytes registration_request = 1 [json_name = &quot;registration_request&quot;];
  // OPAQUE KE1 for proving the current password, when required by policy.
  bytes credential_request = 2 [json_name = &quot;credential_request&quot;];
}

message PasswordChangeChallenge {
  // Engine-selected inputs to the new password's history proof.
  PasswordHistoryContext context = 1;
  // Engine's OPAQUE KE2 for the current password, if it must be proved.
  bytes credential_response = 2 [json_name = &quot;credential_response&quot;];
}

message VerifyCurrentPasswordRequest {
  // Exact ceremony identifier from the engine's password history context.
  bytes operation_id = 1 [json_name = &quot;operation_id&quot;];
  // Client's OPAQUE KE3 for the current password, when challenged.
  bytes credential_finalization = 2 [json_name = &quot;credential_finalization&quot;];
}

message PasswordRegistrationChallenge {
  // Engine's OPAQUE RegistrationResponse for the replacement password.
  bytes registration_response = 1 [json_name = &quot;registration_response&quot;];
}

message FinishPasswordChangeRequest {
  // Exact ceremony identifier from the engine's password history context.
  bytes operation_id = 1 [json_name = &quot;operation_id&quot;];
  // OPAQUE RegistrationRecord for the new password, computed by the client.
  bytes registration_record = 2 [json_name = &quot;registration_record&quot;];
  // The policy proof the client computed for the new password.
  PasswordRegistrationProof proof = 3;
}
</code></pre>`,sections:[]},{id:`tests/README.md`,title:`tests/README.md`,text:`# Native package qualification

\`packages.rs\` drives real Fedora/Ubuntu package managers, systemd, HTTPS and
SELinux over SSH. **The named guest is disposable:** each scenario removes
the server package, its configuration and its installation data before and
after testing. Never point it at a used installation or a shared machine.

The **System tests** GitHub Actions workflow runs separately from pull request
CI on the repository's self-hosted Linux runners. Dispatch \`installed-packages\`
or \`source-rpm\` against the ref matching the published package version. The
\`system-tests\` environment supplies \`TETHERLOOM_PACKAGE_VM\` or
\`TETHERLOOM_PACKAGE_SOURCE_VM\` as a secret for the selected suite. Optional
environment variables \`TETHERLOOM_PACKAGE_SSH_CONFIG\` and
\`TETHERLOOM_PACKAGE_REPOSITORY\` select the runner's SSH configuration and the
package repository. The runners need SSH access to the disposable guests.

The same workflow has a \`network-helper\` suite. It builds the helper and probe
from the selected ref and uses the \`TETHERLOOM_SYSTEM_VM\` and
\`TETHERLOOM_SYSTEM_PEER\` secrets and the \`TETHERLOOM_SYSTEM_LAB_LINK\` variable.
Only one workflow run uses the lab at a time.

The \`peer-reboot\` system suite uses \`TETHERLOOM_SYSTEM_VM\` to boot an isolated
two-peer topology from the selected build, enroll both peers, exercise TCP
and UDP, stop management, and reboot the disposable guest. It recreates the
private network namespaces from persisted peer and helper state, then checks
new traffic and unchanged authority deadlines. It requires a synchronized
guest clock and runs separately from pull request CI. Without a configured
guest the reboot scenario is unverified.

\`\`\`sh
TETHERLOOM_PACKAGE_VM=root@disposable-guest \\
  cargo nextest run -p tetherloom --test packages --no-capture
\`\`\`

The guest needs the native package tools, curl, GnuPG, Python 3, tar, systemd
and, on Fedora, enforcing SELinux with audit/restorecon/matchpathcon. Account
fixtures install the OpenSSL console tool through the package manager; it
is not a server dependency. Tests use a guest-local CA, owner-only keys and
cookies, the installed console API and real HTTPS login. They never modify
the host's routes, firewall or DNS.

The default repository is \`https://repo.sw.foundation\`; set
\`TETHERLOOM_PACKAGE_REPOSITORY\` for a controlled repository with the same
publisher key. The refusal scenarios mirror its authentic metadata and
packages on the guest, alter one property and ask the native package manager
to install. They do not replace that manager's verification policy.

For native-architecture local guests, Lima can compose its installed OS
images with \`vm/package.yaml\`. The profiles disable host mounts, containerd
and application-port forwarding, prepare private-state ancestry and grant
the harness root SSH access inside that guest only. Image versions/digests
come from the installed Lima templates or explicit profile pins; record those and the observed guest
OS/CPU in qualification evidence. Select an architecture/VM driver explicitly
when using full-system emulation and report that distinction.

\`\`\`sh
limactl create --tty=false --name=tl-packages-fc43 tests/vm/fedora-43.yaml
# Continue only after creation succeeded.
limactl start --tty=false tl-packages-fc43
TETHERLOOM_PACKAGE_VM=root@lima-tl-packages-fc43 \\
TETHERLOOM_PACKAGE_SSH_CONFIG="$HOME/.lima/tl-packages-fc43/ssh.config" \\
  cargo nextest run -p tetherloom --test packages --no-capture
limactl stop --tty=false tl-packages-fc43
limactl delete --tty=false tl-packages-fc43
\`\`\`

The provider-generated SSH configuration stays local; the harness does not
edit the user's SSH configuration and does not reuse a non-root multiplexed
connection for a root target. Ubuntu profiles cover 22.04, 24.04 and 26.04;
Fedora profiles cover their named releases. A failed or unsupported guest
is not a passing matrix cell.

Each test is one independently selectable scenario. The stopped-copy
recovery test restores a known-current isolated fixture, including its keys
and revoked session, and proves the old cookie stays denied. It is not a
general stale-backup/quarantine recovery procedure. The Ubuntu origin test
checks the actual unattended-upgrades selector before/after the documented
opt-in and runs a dry run; an actual version upgrade still needs two
published versions. With one version it explicitly reports \`not run\`.
Fedora-only scenarios likewise report their scope on Ubuntu, and vice versa.
Without a configured guest system tests report \`not run\`; a green ordinary
unit-test run is not evidence that the OS/CPU matrix was qualified.

The published source RPM has a separate consumer test. Select a disposable
Fedora build guest with \`TETHERLOOM_PACKAGE_SOURCE_VM\`; it needs enough memory
and disk for a complete Rust and UI build, rather than only the installed
server. It uses the same repository and optional SSH configuration settings.

\`\`\`sh
TETHERLOOM_PACKAGE_SOURCE_VM=root@disposable-build-guest \\
  cargo nextest run -p tetherloom --test packages --no-capture \\
  -E 'test(published_source_rebuilds_without_network)'
\`\`\`

This test fetches the published source RPM and verifies its native signature,
installs its declared build requirements, then runs \`rpmbuild --rebuild\` in a
private network namespace. The build cannot fetch missing dependencies. The
test checks the resulting package's identity, installs it with its rebuilt
SELinux policy, and verifies the actual management service serves in its
SELinux domain without denials. It then removes its build outputs.
Its build service has a one-hour deadline within a ninety-minute test deadline.
Without the separately configured build guest it reports \`not run\`.
`,html:`<pre><code># Native package qualification

\`packages.rs\` drives real Fedora/Ubuntu package managers, systemd, HTTPS and
SELinux over SSH. **The named guest is disposable:** each scenario removes
the server package, its configuration and its installation data before and
after testing. Never point it at a used installation or a shared machine.

The **System tests** GitHub Actions workflow runs separately from pull request
CI on the repository's self-hosted Linux runners. Dispatch \`installed-packages\`
or \`source-rpm\` against the ref matching the published package version. The
\`system-tests\` environment supplies \`TETHERLOOM_PACKAGE_VM\` or
\`TETHERLOOM_PACKAGE_SOURCE_VM\` as a secret for the selected suite. Optional
environment variables \`TETHERLOOM_PACKAGE_SSH_CONFIG\` and
\`TETHERLOOM_PACKAGE_REPOSITORY\` select the runner's SSH configuration and the
package repository. The runners need SSH access to the disposable guests.

The same workflow has a \`network-helper\` suite. It builds the helper and probe
from the selected ref and uses the \`TETHERLOOM_SYSTEM_VM\` and
\`TETHERLOOM_SYSTEM_PEER\` secrets and the \`TETHERLOOM_SYSTEM_LAB_LINK\` variable.
Only one workflow run uses the lab at a time.

The \`peer-reboot\` system suite uses \`TETHERLOOM_SYSTEM_VM\` to boot an isolated
two-peer topology from the selected build, enroll both peers, exercise TCP
and UDP, stop management, and reboot the disposable guest. It recreates the
private network namespaces from persisted peer and helper state, then checks
new traffic and unchanged authority deadlines. It requires a synchronized
guest clock and runs separately from pull request CI. Without a configured
guest the reboot scenario is unverified.

\`\`\`sh
TETHERLOOM_PACKAGE_VM=root@disposable-guest \\
  cargo nextest run -p tetherloom --test packages --no-capture
\`\`\`

The guest needs the native package tools, curl, GnuPG, Python 3, tar, systemd
and, on Fedora, enforcing SELinux with audit/restorecon/matchpathcon. Account
fixtures install the OpenSSL console tool through the package manager; it
is not a server dependency. Tests use a guest-local CA, owner-only keys and
cookies, the installed console API and real HTTPS login. They never modify
the host's routes, firewall or DNS.

The default repository is \`https://repo.sw.foundation\`; set
\`TETHERLOOM_PACKAGE_REPOSITORY\` for a controlled repository with the same
publisher key. The refusal scenarios mirror its authentic metadata and
packages on the guest, alter one property and ask the native package manager
to install. They do not replace that manager's verification policy.

For native-architecture local guests, Lima can compose its installed OS
images with \`vm/package.yaml\`. The profiles disable host mounts, containerd
and application-port forwarding, prepare private-state ancestry and grant
the harness root SSH access inside that guest only. Image versions/digests
come from the installed Lima templates or explicit profile pins; record those and the observed guest
OS/CPU in qualification evidence. Select an architecture/VM driver explicitly
when using full-system emulation and report that distinction.

\`\`\`sh
limactl create --tty=false --name=tl-packages-fc43 tests/vm/fedora-43.yaml
# Continue only after creation succeeded.
limactl start --tty=false tl-packages-fc43
TETHERLOOM_PACKAGE_VM=root@lima-tl-packages-fc43 \\
TETHERLOOM_PACKAGE_SSH_CONFIG=&quot;$HOME/.lima/tl-packages-fc43/ssh.config&quot; \\
  cargo nextest run -p tetherloom --test packages --no-capture
limactl stop --tty=false tl-packages-fc43
limactl delete --tty=false tl-packages-fc43
\`\`\`

The provider-generated SSH configuration stays local; the harness does not
edit the user's SSH configuration and does not reuse a non-root multiplexed
connection for a root target. Ubuntu profiles cover 22.04, 24.04 and 26.04;
Fedora profiles cover their named releases. A failed or unsupported guest
is not a passing matrix cell.

Each test is one independently selectable scenario. The stopped-copy
recovery test restores a known-current isolated fixture, including its keys
and revoked session, and proves the old cookie stays denied. It is not a
general stale-backup/quarantine recovery procedure. The Ubuntu origin test
checks the actual unattended-upgrades selector before/after the documented
opt-in and runs a dry run; an actual version upgrade still needs two
published versions. With one version it explicitly reports \`not run\`.
Fedora-only scenarios likewise report their scope on Ubuntu, and vice versa.
Without a configured guest system tests report \`not run\`; a green ordinary
unit-test run is not evidence that the OS/CPU matrix was qualified.

The published source RPM has a separate consumer test. Select a disposable
Fedora build guest with \`TETHERLOOM_PACKAGE_SOURCE_VM\`; it needs enough memory
and disk for a complete Rust and UI build, rather than only the installed
server. It uses the same repository and optional SSH configuration settings.

\`\`\`sh
TETHERLOOM_PACKAGE_SOURCE_VM=root@disposable-build-guest \\
  cargo nextest run -p tetherloom --test packages --no-capture \\
  -E 'test(published_source_rebuilds_without_network)'
\`\`\`

This test fetches the published source RPM and verifies its native signature,
installs its declared build requirements, then runs \`rpmbuild --rebuild\` in a
private network namespace. The build cannot fetch missing dependencies. The
test checks the resulting package's identity, installs it with its rebuilt
SELinux policy, and verifies the actual management service serves in its
SELinux domain without denials. It then removes its build outputs.
Its build service has a one-hour deadline within a ninety-minute test deadline.
Without the separately configured build guest it reports \`not run\`.
</code></pre>`,sections:[]},{id:`server/LICENSE`,title:`server/LICENSE`,text:`                    GNU AFFERO GENERAL PUBLIC LICENSE
                       Version 3, 19 November 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU Affero General Public License is a free, copyleft license for
software and other kinds of works, specifically designed to ensure
cooperation with the community in the case of network server software.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
our General Public Licenses are intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  Developers that use our General Public Licenses protect your rights
with two steps: (1) assert copyright on the software, and (2) offer
you this License which gives you legal permission to copy, distribute
and/or modify the software.

  A secondary benefit of defending all users' freedom is that
improvements made in alternate versions of the program, if they
receive widespread use, become available for other developers to
incorporate.  Many developers of free software are heartened and
encouraged by the resulting cooperation.  However, in the case of
software used on network servers, this result may fail to come about.
The GNU General Public License permits making a modified version and
letting the public access it on a server without ever releasing its
source code to the public.

  The GNU Affero General Public License is designed specifically to
ensure that, in such cases, the modified source code becomes available
to the community.  It requires the operator of a network server to
provide the source code of the modified version running there to the
users of that server.  Therefore, public use of a modified version, on
a publicly accessible server, gives the public access to the source
code of the modified version.

  An older license, called the Affero General Public License and
published by Affero, was designed to accomplish similar goals.  This is
a different license, not a version of the Affero GPL, but Affero has
released a new version of the Affero GPL which permits relicensing under
this license.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU Affero General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Remote Network Interaction; Use with the GNU General Public License.

  Notwithstanding any other provision of this License, if you modify the
Program, your modified version must prominently offer all users
interacting with it remotely through a computer network (if your version
supports such interaction) an opportunity to receive the Corresponding
Source of your version by providing access to the Corresponding Source
from a network server at no charge, through some standard or customary
means of facilitating copying of software.  This Corresponding Source
shall include the Corresponding Source for any work covered by version 3
of the GNU General Public License that is incorporated pursuant to the
following paragraph.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the work with which it is combined will remain governed by version
3 of the GNU General Public License.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU Affero General Public License from time to time.  Such new versions
will be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU Affero General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU Affero General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU Affero General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

Also add information on how to contact you by electronic and paper mail.

  If your software can interact with users remotely through a computer
network, you should also make sure that it provides a way for users to
get its source.  For example, if your program is a web application, its
interface could display a "Source" link that leads users to an archive
of the code.  There are many ways you could offer source, and different
solutions will be better for different programs; see section 13 for the
specific requirements.

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU AGPL, see
<https://www.gnu.org/licenses/>.
`,html:`<pre><code>                    GNU AFFERO GENERAL PUBLIC LICENSE
                       Version 3, 19 November 2007

 Copyright (C) 2007 Free Software Foundation, Inc. &lt;https://fsf.org/&gt;
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU Affero General Public License is a free, copyleft license for
software and other kinds of works, specifically designed to ensure
cooperation with the community in the case of network server software.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
our General Public Licenses are intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  Developers that use our General Public Licenses protect your rights
with two steps: (1) assert copyright on the software, and (2) offer
you this License which gives you legal permission to copy, distribute
and/or modify the software.

  A secondary benefit of defending all users' freedom is that
improvements made in alternate versions of the program, if they
receive widespread use, become available for other developers to
incorporate.  Many developers of free software are heartened and
encouraged by the resulting cooperation.  However, in the case of
software used on network servers, this result may fail to come about.
The GNU General Public License permits making a modified version and
letting the public access it on a server without ever releasing its
source code to the public.

  The GNU Affero General Public License is designed specifically to
ensure that, in such cases, the modified source code becomes available
to the community.  It requires the operator of a network server to
provide the source code of the modified version running there to the
users of that server.  Therefore, public use of a modified version, on
a publicly accessible server, gives the public access to the source
code of the modified version.

  An older license, called the Affero General Public License and
published by Affero, was designed to accomplish similar goals.  This is
a different license, not a version of the Affero GPL, but Affero has
released a new version of the Affero GPL which permits relicensing under
this license.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  &quot;This License&quot; refers to version 3 of the GNU Affero General Public License.

  &quot;Copyright&quot; also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  &quot;The Program&quot; refers to any copyrightable work licensed under this
License.  Each licensee is addressed as &quot;you&quot;.  &quot;Licensees&quot; and
&quot;recipients&quot; may be individuals or organizations.

  To &quot;modify&quot; a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a &quot;modified version&quot; of the
earlier work or a work &quot;based on&quot; the earlier work.

  A &quot;covered work&quot; means either the unmodified Program or a work based
on the Program.

  To &quot;propagate&quot; a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To &quot;convey&quot; a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays &quot;Appropriate Legal Notices&quot;
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The &quot;source code&quot; for a work means the preferred form of the work
for making modifications to it.  &quot;Object code&quot; means any non-source
form of a work.

  A &quot;Standard Interface&quot; means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The &quot;System Libraries&quot; of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
&quot;Major Component&quot;, in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The &quot;Corresponding Source&quot; for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    &quot;keep intact all notices&quot;.

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
&quot;aggregate&quot; if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A &quot;User Product&quot; is either (1) a &quot;consumer product&quot;, which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, &quot;normally used&quot; refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  &quot;Installation Information&quot; for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  &quot;Additional permissions&quot; are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered &quot;further
restrictions&quot; within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An &quot;entity transaction&quot; is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A &quot;contributor&quot; is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's &quot;contributor version&quot;.

  A contributor's &quot;essential patent claims&quot; are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, &quot;control&quot; includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a &quot;patent license&quot; is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To &quot;grant&quot; such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  &quot;Knowingly relying&quot; means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is &quot;discriminatory&quot; if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Remote Network Interaction; Use with the GNU General Public License.

  Notwithstanding any other provision of this License, if you modify the
Program, your modified version must prominently offer all users
interacting with it remotely through a computer network (if your version
supports such interaction) an opportunity to receive the Corresponding
Source of your version by providing access to the Corresponding Source
from a network server at no charge, through some standard or customary
means of facilitating copying of software.  This Corresponding Source
shall include the Corresponding Source for any work covered by version 3
of the GNU General Public License that is incorporated pursuant to the
following paragraph.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the work with which it is combined will remain governed by version
3 of the GNU General Public License.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU Affero General Public License from time to time.  Such new versions
will be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU Affero General
Public License &quot;or any later version&quot; applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU Affero General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU Affero General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM &quot;AS IS&quot; WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the &quot;copyright&quot; line and a pointer to where the full notice is found.

    &lt;one line to give the program's name and a brief idea of what it does.&gt;
    Copyright (C) &lt;year&gt;  &lt;name of author&gt;

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see &lt;https://www.gnu.org/licenses/&gt;.

Also add information on how to contact you by electronic and paper mail.

  If your software can interact with users remotely through a computer
network, you should also make sure that it provides a way for users to
get its source.  For example, if your program is a web application, its
interface could display a &quot;Source&quot; link that leads users to an archive
of the code.  There are many ways you could offer source, and different
solutions will be better for different programs; see section 13 for the
specific requirements.

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a &quot;copyright disclaimer&quot; for the program, if necessary.
For more information on this, and how to apply and follow the GNU AGPL, see
&lt;https://www.gnu.org/licenses/&gt;.
</code></pre>`,sections:[]},{id:`deploy/systemd/tetherloom-server.service`,title:`deploy/systemd/tetherloom-server.service`,text:`# Tetherloom management server as one system service.
#
# The Fedora and Ubuntu packages (packaging/) install the binary at
# /usr/bin/tetherloom-server, this unit and the configuration at
# /etc/tetherloom/server.toml (deploy/server.toml), on Fedora with the SELinux
# policy the service runs under. By hand: the same paths, this unit in
# /etc/systemd/system/. systemd creates the service account and both
# directories, owner-only, so the server's own checks on them pass.
#
# The control socket answers only the service account, so console commands
# (health, claim-token, certificate) run as that account, for example:
#   systemd-run --quiet --pipe --wait --collect -p DynamicUser=yes \\
#     -p User=tetherloom -p Group=tetherloom \\
#     /usr/bin/tetherloom-server claim-token --config /etc/tetherloom/server.toml
# --pipe shows the output on this console; nothing goes to the journal.
# Under the packaged SELinux policy the commands read files only under
# /etc/tetherloom and /etc/pki: keep chains and anchors there and give keys
# and credentials on standard input through a pipe (cat key.pem | ...).
[Unit]
Description=Tetherloom management server
Documentation=https://github.com/structured-world/tetherloom
After=network-online.target
Wants=network-online.target

[Service]
Type=exec
ExecStart=/usr/bin/tetherloom-server run --config /etc/tetherloom/server.toml
# SIGTERM starts a graceful stop; the server gives requests and its
# certificate tasks together (or a storage open still in progress) at most
# lifecycle.shutdown_timeout_secs (up to 300), then gives removing its socket
# and closing storage at most as long again, and exits either way.
KillSignal=SIGTERM
TimeoutStopSec=630
Restart=on-failure
RestartSec=5s
# An invalid configuration (exit 78) is not fixed by restarting.
RestartPreventExitStatus=78

# A dedicated account created on start; no login, no home.
DynamicUser=yes
User=tetherloom
Group=tetherloom
# /var/lib/tetherloom holds the database (storage.data_dir), and the separate
# /var/lib/tetherloom-backups holds protected recovery checkpoints. Both
# persist across service stops; /run/tetherloom holds the control socket.
StateDirectory=tetherloom tetherloom-backups
StateDirectoryMode=0700
RuntimeDirectory=tetherloom
RuntimeDirectoryMode=0700
UMask=0077
# No core dumps: the process memory holds the private keys in clear, and a
# dump would put them on disk, where backups and anyone with offline access
# to it could read them. A crash leaves its log and backtrace instead. The
# server also makes itself non-dumpable, which holds when core_pattern pipes
# dumps to a handler that ignores this limit.
LimitCORE=0

# The server's state, backup and runtime directories are writable.
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
NoNewPrivileges=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectKernelLogs=yes
ProtectControlGroups=yes
ProtectClock=yes
ProtectHostname=yes
RestrictSUIDSGID=yes
RestrictRealtime=yes
RestrictNamespaces=yes
LockPersonality=yes
MemoryDenyWriteExecute=yes
# The control socket (AF_UNIX); the HTTPS listener, the ACME client reaching
# its CA and the HTTP-01 challenge responder (AF_INET, AF_INET6).
RestrictAddressFamilies=AF_UNIX AF_INET AF_INET6
# Only to listen on ports below 1024 (443 for HTTPS, 80 for HTTP-01).
AmbientCapabilities=CAP_NET_BIND_SERVICE
CapabilityBoundingSet=CAP_NET_BIND_SERVICE
SystemCallArchitectures=native
SystemCallFilter=@system-service
SystemCallFilter=~@privileged @resources

[Install]
WantedBy=multi-user.target
`,html:`<pre><code># Tetherloom management server as one system service.
#
# The Fedora and Ubuntu packages (packaging/) install the binary at
# /usr/bin/tetherloom-server, this unit and the configuration at
# /etc/tetherloom/server.toml (deploy/server.toml), on Fedora with the SELinux
# policy the service runs under. By hand: the same paths, this unit in
# /etc/systemd/system/. systemd creates the service account and both
# directories, owner-only, so the server's own checks on them pass.
#
# The control socket answers only the service account, so console commands
# (health, claim-token, certificate) run as that account, for example:
#   systemd-run --quiet --pipe --wait --collect -p DynamicUser=yes \\
#     -p User=tetherloom -p Group=tetherloom \\
#     /usr/bin/tetherloom-server claim-token --config /etc/tetherloom/server.toml
# --pipe shows the output on this console; nothing goes to the journal.
# Under the packaged SELinux policy the commands read files only under
# /etc/tetherloom and /etc/pki: keep chains and anchors there and give keys
# and credentials on standard input through a pipe (cat key.pem | ...).
[Unit]
Description=Tetherloom management server
Documentation=https://github.com/structured-world/tetherloom
After=network-online.target
Wants=network-online.target

[Service]
Type=exec
ExecStart=/usr/bin/tetherloom-server run --config /etc/tetherloom/server.toml
# SIGTERM starts a graceful stop; the server gives requests and its
# certificate tasks together (or a storage open still in progress) at most
# lifecycle.shutdown_timeout_secs (up to 300), then gives removing its socket
# and closing storage at most as long again, and exits either way.
KillSignal=SIGTERM
TimeoutStopSec=630
Restart=on-failure
RestartSec=5s
# An invalid configuration (exit 78) is not fixed by restarting.
RestartPreventExitStatus=78

# A dedicated account created on start; no login, no home.
DynamicUser=yes
User=tetherloom
Group=tetherloom
# /var/lib/tetherloom holds the database (storage.data_dir), and the separate
# /var/lib/tetherloom-backups holds protected recovery checkpoints. Both
# persist across service stops; /run/tetherloom holds the control socket.
StateDirectory=tetherloom tetherloom-backups
StateDirectoryMode=0700
RuntimeDirectory=tetherloom
RuntimeDirectoryMode=0700
UMask=0077
# No core dumps: the process memory holds the private keys in clear, and a
# dump would put them on disk, where backups and anyone with offline access
# to it could read them. A crash leaves its log and backtrace instead. The
# server also makes itself non-dumpable, which holds when core_pattern pipes
# dumps to a handler that ignores this limit.
LimitCORE=0

# The server's state, backup and runtime directories are writable.
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
NoNewPrivileges=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectKernelLogs=yes
ProtectControlGroups=yes
ProtectClock=yes
ProtectHostname=yes
RestrictSUIDSGID=yes
RestrictRealtime=yes
RestrictNamespaces=yes
LockPersonality=yes
MemoryDenyWriteExecute=yes
# The control socket (AF_UNIX); the HTTPS listener, the ACME client reaching
# its CA and the HTTP-01 challenge responder (AF_INET, AF_INET6).
RestrictAddressFamilies=AF_UNIX AF_INET AF_INET6
# Only to listen on ports below 1024 (443 for HTTPS, 80 for HTTP-01).
AmbientCapabilities=CAP_NET_BIND_SERVICE
CapabilityBoundingSet=CAP_NET_BIND_SERVICE
SystemCallArchitectures=native
SystemCallFilter=@system-service
SystemCallFilter=~@privileged @resources

[Install]
WantedBy=multi-user.target
</code></pre>`,sections:[]}];function zu(e,t=``){return`#guide/${encodeURIComponent(e)}${t?`/${encodeURIComponent(t)}`:``}`}var Bu={class:`top`},Vu=[`href`],Hu={class:`version`},Uu={key:0,class:`warning`,role:`status`},Wu={class:`layout`},Gu={"aria-label":`Documentation`},Ku={key:0},qu=[`href`,`aria-current`],Ju={key:1},Yu=[`aria-current`],Xu=[`href`],Zu={key:2},Qu={key:3},$u=[`href`],ed={id:`content`,tabindex:`-1`},td={key:0,"aria-label":`On this page`,class:`outline`},nd=[`href`],rd=[`innerHTML`],id={key:0},ad={key:1},od=[`href`];yo(Yn({__name:`App`,setup(e){let t=window.tetherloomReference,n=t!==void 0&&t.version===`0.4.0`&&t.openapi.info.version===`0.4.0`,r=R(``),i=R(window.location.hash||`#guide/docs%2Fserver-installation.md`),a=X(()=>{let[,e]=i.value.slice(1).split(`/`);if(i.value.startsWith(`#guide/`)&&e)try{return Ru.find(t=>t.id===decodeURIComponent(e))}catch{return}}),o=X(()=>{let e=r.value.toLowerCase().trim().split(/\s+/u).filter(Boolean);return Ru.filter(t=>{if(!e.length)return t.id.startsWith(`docs/`);let n=`${t.title} ${t.text}`.toLowerCase();return e.every(e=>n.includes(e))})}),s=X(()=>Object.entries(t?.openapi.paths??{}).flatMap(([e,t])=>Object.entries(t).filter(([e])=>[`get`,`post`,`put`,`patch`,`delete`,`head`,`options`,`trace`].includes(e)).map(([t,n])=>({path:e,method:t,details:n,id:`${t.toUpperCase()} ${e}`})))),c=X(()=>s.value.filter(e=>!r.value||`${e.id} ${JSON.stringify(e.details)}`.toLowerCase().includes(r.value.toLowerCase()))),l=X(()=>{if(i.value.startsWith(`#api/`))try{return s.value.find(e=>e.id===decodeURIComponent(i.value.slice(5)))}catch{return}}),u=X(()=>{if(i.value.startsWith(`#cli/`))try{return t?.cli[decodeURIComponent(i.value.slice(5))]}catch{return}});function d(){document.getElementById(`content`)?.focus()}async function f(){i.value=window.location.hash||`#guide/docs%2Fserver-installation.md`,await yn();let e=i.value.startsWith(`#guide/`)?i.value.split(`/`)[2]:void 0;if(e)try{document.getElementById(decodeURIComponent(e))?.scrollIntoView()}catch{}else d(),window.scrollTo({top:0})}return ur(()=>{window.addEventListener(`hashchange`,f),f()}),mr(()=>window.removeEventListener(`hashchange`,f)),(e,s)=>(G(),K(W,null,[q(`a`,{class:`skip`,href:`#content`,onClick:ho(d,[`prevent`])},`Skip to content`),q(`header`,Bu,[q(`a`,{class:`brand`,href:z(zu)(`docs/server-installation.md`)},`Tetherloom`,8,Vu),q(`span`,Hu,`Documentation `+Te(z(Lu)),1),z(n)?Qi(``,!0):(G(),K(`span`,Uu,`Matching API reference unavailable`))]),q(`div`,Wu,[q(`nav`,Gu,[J(z(Iu),{modelValue:r.value,"onUpdate:modelValue":s[0]||=e=>r.value=e,dense:``,outlined:``,label:`Search documentation`},null,8,[`modelValue`]),s[1]||=q(`h2`,null,`Guides`,-1),o.value.length===0?(G(),K(`p`,Ku,`No matching guide`)):Qi(``,!0),q(`ul`,null,[(G(!0),K(W,null,br(o.value,e=>(G(),K(`li`,{key:e.id},[q(`a`,{href:z(zu)(e.id),"aria-current":a.value?.id===e.id?`page`:void 0},Te(e.title),9,qu)]))),128))]),s[2]||=q(`h2`,null,`Reference`,-1),z(n)&&z(t)?(G(),K(`ul`,Ju,[q(`li`,null,[q(`a`,{href:`#api`,"aria-current":i.value===`#api`?`page`:void 0},`Management API`,8,Yu)]),(G(!0),K(W,null,br(Object.keys(z(t).cli),e=>(G(),K(`li`,{key:e},[q(`a`,{href:`#cli/${encodeURIComponent(e)}`},Te(e),9,Xu)]))),128))])):(G(),K(`p`,Zu,`Matching reference data is unavailable.`)),r.value&&z(n)?(G(),K(`ul`,Qu,[(G(!0),K(W,null,br(c.value,e=>(G(),K(`li`,{key:e.id},[q(`a`,{href:`#api/${encodeURIComponent(e.id)}`},Te(e.id),9,$u)]))),128))])):Qi(``,!0)]),q(`main`,ed,[a.value?(G(),K(W,{key:0},[a.value.sections.length>1?(G(),K(`aside`,td,[(G(!0),K(W,null,br(a.value.sections.slice(1),e=>(G(),K(`a`,{key:e.id,href:z(zu)(a.value.id,e.id)},Te(e.title),9,nd))),128))])):Qi(``,!0),q(`article`,{class:`prose`,innerHTML:a.value.html},null,8,rd)],64)):z(n)&&z(t)&&i.value.startsWith(`#api`)?(G(),K(W,{key:1},[s[5]||=q(`h1`,null,`Management API`,-1),s[6]||=q(`p`,null,`Read-only reference for this release. Requests require the permissions of your management installation.`,-1),q(`p`,null,[s[3]||=q(`a`,{href:`openapi.json`,download:``},`Download OpenAPI`,-1),s[4]||=Zi(` · Schema SHA-256 `,-1),q(`code`,null,Te(z(t).schema_digest),1)]),l.value?(G(),K(`section`,id,[q(`h2`,null,Te(l.value.id),1),q(`pre`,null,Te(JSON.stringify(l.value.details,null,2)),1)])):(G(),K(`ul`,ad,[(G(!0),K(W,null,br(c.value,e=>(G(),K(`li`,{key:e.id},[q(`a`,{href:`#api/${encodeURIComponent(e.id)}`},Te(e.id),9,od)]))),128))]))],64)):z(n)&&u.value?(G(),K(W,{key:2},[s[7]||=q(`h1`,null,`Command reference`,-1),q(`pre`,null,Te(u.value),1)],64)):(G(),K(W,{key:3},[s[8]||=q(`h1`,null,`Documentation unavailable`,-1),s[9]||=q(`p`,null,`Select a guide or an available reference for this version.`,-1)],64))])])],64))}})).use(qs,{iconSet:qc}).mount(`#app`)})();