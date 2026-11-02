(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Ah={exports:{}},Wo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hv;function Ib(){if(hv)return Wo;hv=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:s,type:r,key:f,ref:l!==void 0?l:null,props:c}}return Wo.Fragment=e,Wo.jsx=i,Wo.jsxs=i,Wo}var dv;function Hb(){return dv||(dv=1,Ah.exports=Ib()),Ah.exports}var ce=Hb(),Rh={exports:{}},St={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pv;function kb(){if(pv)return St;pv=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.iterator;function b(N){return N===null||typeof N!="object"?null:(N=v&&N[v]||N["@@iterator"],typeof N=="function"?N:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,S={};function x(N,J,pe){this.props=N,this.context=J,this.refs=S,this.updater=pe||M}x.prototype.isReactComponent={},x.prototype.setState=function(N,J){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,J,"setState")},x.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function P(){}P.prototype=x.prototype;function D(N,J,pe){this.props=N,this.context=J,this.refs=S,this.updater=pe||M}var L=D.prototype=new P;L.constructor=D,E(L,x.prototype),L.isPureReactComponent=!0;var k=Array.isArray;function H(){}var B={H:null,A:null,T:null,S:null},Y=Object.prototype.hasOwnProperty;function C(N,J,pe){var V=pe.ref;return{$$typeof:s,type:N,key:J,ref:V!==void 0?V:null,props:pe}}function T(N,J){return C(N.type,J,N.props)}function F(N){return typeof N=="object"&&N!==null&&N.$$typeof===s}function ae(N){var J={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(pe){return J[pe]})}var Q=/\/+/g;function ie(N,J){return typeof N=="object"&&N!==null&&N.key!=null?ae(""+N.key):J.toString(36)}function te(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(H,H):(N.status="pending",N.then(function(J){N.status==="pending"&&(N.status="fulfilled",N.value=J)},function(J){N.status==="pending"&&(N.status="rejected",N.reason=J)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function U(N,J,pe,V,q){var me=typeof N;(me==="undefined"||me==="boolean")&&(N=null);var ve=!1;if(N===null)ve=!0;else switch(me){case"bigint":case"string":case"number":ve=!0;break;case"object":switch(N.$$typeof){case s:case e:ve=!0;break;case g:return ve=N._init,U(ve(N._payload),J,pe,V,q)}}if(ve)return q=q(N),ve=V===""?"."+ie(N,0):V,k(q)?(pe="",ve!=null&&(pe=ve.replace(Q,"$&/")+"/"),U(q,J,pe,"",function(Ge){return Ge})):q!=null&&(F(q)&&(q=T(q,pe+(q.key==null||N&&N.key===q.key?"":(""+q.key).replace(Q,"$&/")+"/")+ve)),J.push(q)),1;ve=0;var Ae=V===""?".":V+":";if(k(N))for(var Re=0;Re<N.length;Re++)V=N[Re],me=Ae+ie(V,Re),ve+=U(V,J,pe,me,q);else if(Re=b(N),typeof Re=="function")for(N=Re.call(N),Re=0;!(V=N.next()).done;)V=V.value,me=Ae+ie(V,Re++),ve+=U(V,J,pe,me,q);else if(me==="object"){if(typeof N.then=="function")return U(te(N),J,pe,V,q);throw J=String(N),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return ve}function z(N,J,pe){if(N==null)return N;var V=[],q=0;return U(N,V,"","",function(me){return J.call(pe,me,q++)}),V}function W(N){if(N._status===-1){var J=N._result;J=J(),J.then(function(pe){(N._status===0||N._status===-1)&&(N._status=1,N._result=pe)},function(pe){(N._status===0||N._status===-1)&&(N._status=2,N._result=pe)}),N._status===-1&&(N._status=0,N._result=J)}if(N._status===1)return N._result.default;throw N._result}var ge=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)},de={map:z,forEach:function(N,J,pe){z(N,function(){J.apply(this,arguments)},pe)},count:function(N){var J=0;return z(N,function(){J++}),J},toArray:function(N){return z(N,function(J){return J})||[]},only:function(N){if(!F(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return St.Activity=_,St.Children=de,St.Component=x,St.Fragment=i,St.Profiler=l,St.PureComponent=D,St.StrictMode=r,St.Suspense=p,St.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,St.__COMPILER_RUNTIME={__proto__:null,c:function(N){return B.H.useMemoCache(N)}},St.cache=function(N){return function(){return N.apply(null,arguments)}},St.cacheSignal=function(){return null},St.cloneElement=function(N,J,pe){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var V=E({},N.props),q=N.key;if(J!=null)for(me in J.key!==void 0&&(q=""+J.key),J)!Y.call(J,me)||me==="key"||me==="__self"||me==="__source"||me==="ref"&&J.ref===void 0||(V[me]=J[me]);var me=arguments.length-2;if(me===1)V.children=pe;else if(1<me){for(var ve=Array(me),Ae=0;Ae<me;Ae++)ve[Ae]=arguments[Ae+2];V.children=ve}return C(N.type,q,V)},St.createContext=function(N){return N={$$typeof:f,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:c,_context:N},N},St.createElement=function(N,J,pe){var V,q={},me=null;if(J!=null)for(V in J.key!==void 0&&(me=""+J.key),J)Y.call(J,V)&&V!=="key"&&V!=="__self"&&V!=="__source"&&(q[V]=J[V]);var ve=arguments.length-2;if(ve===1)q.children=pe;else if(1<ve){for(var Ae=Array(ve),Re=0;Re<ve;Re++)Ae[Re]=arguments[Re+2];q.children=Ae}if(N&&N.defaultProps)for(V in ve=N.defaultProps,ve)q[V]===void 0&&(q[V]=ve[V]);return C(N,me,q)},St.createRef=function(){return{current:null}},St.forwardRef=function(N){return{$$typeof:h,render:N}},St.isValidElement=F,St.lazy=function(N){return{$$typeof:g,_payload:{_status:-1,_result:N},_init:W}},St.memo=function(N,J){return{$$typeof:m,type:N,compare:J===void 0?null:J}},St.startTransition=function(N){var J=B.T,pe={};B.T=pe;try{var V=N(),q=B.S;q!==null&&q(pe,V),typeof V=="object"&&V!==null&&typeof V.then=="function"&&V.then(H,ge)}catch(me){ge(me)}finally{J!==null&&pe.types!==null&&(J.types=pe.types),B.T=J}},St.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},St.use=function(N){return B.H.use(N)},St.useActionState=function(N,J,pe){return B.H.useActionState(N,J,pe)},St.useCallback=function(N,J){return B.H.useCallback(N,J)},St.useContext=function(N){return B.H.useContext(N)},St.useDebugValue=function(){},St.useDeferredValue=function(N,J){return B.H.useDeferredValue(N,J)},St.useEffect=function(N,J){return B.H.useEffect(N,J)},St.useEffectEvent=function(N){return B.H.useEffectEvent(N)},St.useId=function(){return B.H.useId()},St.useImperativeHandle=function(N,J,pe){return B.H.useImperativeHandle(N,J,pe)},St.useInsertionEffect=function(N,J){return B.H.useInsertionEffect(N,J)},St.useLayoutEffect=function(N,J){return B.H.useLayoutEffect(N,J)},St.useMemo=function(N,J){return B.H.useMemo(N,J)},St.useOptimistic=function(N,J){return B.H.useOptimistic(N,J)},St.useReducer=function(N,J,pe){return B.H.useReducer(N,J,pe)},St.useRef=function(N){return B.H.useRef(N)},St.useState=function(N){return B.H.useState(N)},St.useSyncExternalStore=function(N,J,pe){return B.H.useSyncExternalStore(N,J,pe)},St.useTransition=function(){return B.H.useTransition()},St.version="19.2.7",St}var mv;function dp(){return mv||(mv=1,Rh.exports=kb()),Rh.exports}var Xe=dp(),Ch={exports:{}},qo={},Dh={exports:{}},Uh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gv;function Gb(){return gv||(gv=1,(function(s){function e(U,z){var W=U.length;U.push(z);e:for(;0<W;){var ge=W-1>>>1,de=U[ge];if(0<l(de,z))U[ge]=z,U[W]=de,W=ge;else break e}}function i(U){return U.length===0?null:U[0]}function r(U){if(U.length===0)return null;var z=U[0],W=U.pop();if(W!==z){U[0]=W;e:for(var ge=0,de=U.length,N=de>>>1;ge<N;){var J=2*(ge+1)-1,pe=U[J],V=J+1,q=U[V];if(0>l(pe,W))V<de&&0>l(q,pe)?(U[ge]=q,U[V]=W,ge=V):(U[ge]=pe,U[J]=W,ge=J);else if(V<de&&0>l(q,W))U[ge]=q,U[V]=W,ge=V;else break e}}return z}function l(U,z){var W=U.sortIndex-z.sortIndex;return W!==0?W:U.id-z.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();s.unstable_now=function(){return f.now()-h}}var p=[],m=[],g=1,_=null,v=3,b=!1,M=!1,E=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function L(U){for(var z=i(m);z!==null;){if(z.callback===null)r(m);else if(z.startTime<=U)r(m),z.sortIndex=z.expirationTime,e(p,z);else break;z=i(m)}}function k(U){if(E=!1,L(U),!M)if(i(p)!==null)M=!0,H||(H=!0,ae());else{var z=i(m);z!==null&&te(k,z.startTime-U)}}var H=!1,B=-1,Y=5,C=-1;function T(){return S?!0:!(s.unstable_now()-C<Y)}function F(){if(S=!1,H){var U=s.unstable_now();C=U;var z=!0;try{e:{M=!1,E&&(E=!1,P(B),B=-1),b=!0;var W=v;try{t:{for(L(U),_=i(p);_!==null&&!(_.expirationTime>U&&T());){var ge=_.callback;if(typeof ge=="function"){_.callback=null,v=_.priorityLevel;var de=ge(_.expirationTime<=U);if(U=s.unstable_now(),typeof de=="function"){_.callback=de,L(U),z=!0;break t}_===i(p)&&r(p),L(U)}else r(p);_=i(p)}if(_!==null)z=!0;else{var N=i(m);N!==null&&te(k,N.startTime-U),z=!1}}break e}finally{_=null,v=W,b=!1}z=void 0}}finally{z?ae():H=!1}}}var ae;if(typeof D=="function")ae=function(){D(F)};else if(typeof MessageChannel<"u"){var Q=new MessageChannel,ie=Q.port2;Q.port1.onmessage=F,ae=function(){ie.postMessage(null)}}else ae=function(){x(F,0)};function te(U,z){B=x(function(){U(s.unstable_now())},z)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(U){U.callback=null},s.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<U?Math.floor(1e3/U):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_next=function(U){switch(v){case 1:case 2:case 3:var z=3;break;default:z=v}var W=v;v=z;try{return U()}finally{v=W}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(U,z){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var W=v;v=U;try{return z()}finally{v=W}},s.unstable_scheduleCallback=function(U,z,W){var ge=s.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?ge+W:ge):W=ge,U){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=W+de,U={id:g++,callback:z,priorityLevel:U,startTime:W,expirationTime:de,sortIndex:-1},W>ge?(U.sortIndex=W,e(m,U),i(p)===null&&U===i(m)&&(E?(P(B),B=-1):E=!0,te(k,W-ge))):(U.sortIndex=de,e(p,U),M||b||(M=!0,H||(H=!0,ae()))),U},s.unstable_shouldYield=T,s.unstable_wrapCallback=function(U){var z=v;return function(){var W=v;v=z;try{return U.apply(this,arguments)}finally{v=W}}}})(Uh)),Uh}var vv;function Vb(){return vv||(vv=1,Dh.exports=Gb()),Dh.exports}var Lh={exports:{}},In={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _v;function Wb(){if(_v)return In;_v=1;var s=dp();function e(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:p,containerInfo:m,implementation:g}}var f=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return In.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,In.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return c(p,m,null,g)},In.flushSync=function(p){var m=f.T,g=r.p;try{if(f.T=null,r.p=2,p)return p()}finally{f.T=m,r.p=g,r.d.f()}},In.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(p,m))},In.prefetchDNS=function(p){typeof p=="string"&&r.d.D(p)},In.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,_=h(g,m.crossOrigin),v=typeof m.integrity=="string"?m.integrity:void 0,b=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?r.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:_,integrity:v,fetchPriority:b}):g==="script"&&r.d.X(p,{crossOrigin:_,integrity:v,fetchPriority:b,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},In.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=h(m.as,m.crossOrigin);r.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&r.d.M(p)},In.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,_=h(g,m.crossOrigin);r.d.L(p,g,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},In.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=h(m.as,m.crossOrigin);r.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else r.d.m(p)},In.requestFormReset=function(p){r.d.r(p)},In.unstable_batchedUpdates=function(p,m){return p(m)},In.useFormState=function(p,m,g){return f.H.useFormState(p,m,g)},In.useFormStatus=function(){return f.H.useHostTransitionStatus()},In.version="19.2.7",In}var xv;function qb(){if(xv)return Lh.exports;xv=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Lh.exports=Wb(),Lh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yv;function Xb(){if(yv)return qo;yv=1;var s=Vb(),e=dp(),i=qb();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===a)return p(u),t;if(d===o)return p(u),n;d=d.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=d;else{for(var y=!1,A=u.child;A;){if(A===a){y=!0,a=u,o=d;break}if(A===o){y=!0,o=u,a=d;break}A=A.sibling}if(!y){for(A=d.child;A;){if(A===a){y=!0,a=d,o=u;break}if(A===o){y=!0,o=d,a=u;break}A=A.sibling}if(!y)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,v=Symbol.for("react.element"),b=Symbol.for("react.transitional.element"),M=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),P=Symbol.for("react.consumer"),D=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),Y=Symbol.for("react.lazy"),C=Symbol.for("react.activity"),T=Symbol.for("react.memo_cache_sentinel"),F=Symbol.iterator;function ae(t){return t===null||typeof t!="object"?null:(t=F&&t[F]||t["@@iterator"],typeof t=="function"?t:null)}var Q=Symbol.for("react.client.reference");function ie(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Q?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case E:return"Fragment";case x:return"Profiler";case S:return"StrictMode";case k:return"Suspense";case H:return"SuspenseList";case C:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case M:return"Portal";case D:return t.displayName||"Context";case P:return(t._context.displayName||"Context")+".Consumer";case L:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case B:return n=t.displayName||null,n!==null?n:ie(t.type)||"Memo";case Y:n=t._payload,t=t._init;try{return ie(t(n))}catch{}}return null}var te=Array.isArray,U=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W={pending:!1,data:null,method:null,action:null},ge=[],de=-1;function N(t){return{current:t}}function J(t){0>de||(t.current=ge[de],ge[de]=null,de--)}function pe(t,n){de++,ge[de]=t.current,t.current=n}var V=N(null),q=N(null),me=N(null),ve=N(null);function Ae(t,n){switch(pe(me,n),pe(q,t),pe(V,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Og(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Og(n),t=Bg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}J(V),pe(V,t)}function Re(){J(V),J(q),J(me)}function Ge(t){t.memoizedState!==null&&pe(ve,t);var n=V.current,a=Bg(n,t.type);n!==a&&(pe(q,t),pe(V,a))}function xt(t){q.current===t&&(J(V),J(q)),ve.current===t&&(J(ve),Ho._currentValue=W)}var dt,tt;function I(t){if(dt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);dt=n&&n[1]||"",tt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+dt+t+tt}var Tt=!1;function nt(t,n){if(!t||Tt)return"";Tt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Ee=function(){throw Error()};if(Object.defineProperty(Ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Ee,[])}catch(ye){var he=ye}Reflect.construct(t,[],Ee)}else{try{Ee.call()}catch(ye){he=ye}t.call(Ee.prototype)}}else{try{throw Error()}catch(ye){he=ye}(Ee=t())&&typeof Ee.catch=="function"&&Ee.catch(function(){})}}catch(ye){if(ye&&he&&typeof ye.stack=="string")return[ye.stack,he.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),y=d[0],A=d[1];if(y&&A){var G=y.split(`
`),le=A.split(`
`);for(u=o=0;o<G.length&&!G[o].includes("DetermineComponentFrameRoot");)o++;for(;u<le.length&&!le[u].includes("DetermineComponentFrameRoot");)u++;if(o===G.length||u===le.length)for(o=G.length-1,u=le.length-1;1<=o&&0<=u&&G[o]!==le[u];)u--;for(;1<=o&&0<=u;o--,u--)if(G[o]!==le[u]){if(o!==1||u!==1)do if(o--,u--,0>u||G[o]!==le[u]){var be=`
`+G[o].replace(" at new "," at ");return t.displayName&&be.includes("<anonymous>")&&(be=be.replace("<anonymous>",t.displayName)),be}while(1<=o&&0<=u);break}}}finally{Tt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?I(a):""}function rt(t,n){switch(t.tag){case 26:case 27:case 5:return I(t.type);case 16:return I("Lazy");case 13:return t.child!==n&&n!==null?I("Suspense Fallback"):I("Suspense");case 19:return I("SuspenseList");case 0:case 15:return nt(t.type,!1);case 11:return nt(t.type.render,!1);case 1:return nt(t.type,!0);case 31:return I("Activity");default:return""}}function je(t){try{var n="",a=null;do n+=rt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var _t=Object.prototype.hasOwnProperty,Ze=s.unstable_scheduleCallback,O=s.unstable_cancelCallback,w=s.unstable_shouldYield,X=s.unstable_requestPaint,re=s.unstable_now,ue=s.unstable_getCurrentPriorityLevel,_e=s.unstable_ImmediatePriority,Ne=s.unstable_UserBlockingPriority,Ue=s.unstable_NormalPriority,Fe=s.unstable_LowPriority,ut=s.unstable_IdlePriority,we=s.log,Oe=s.unstable_setDisableYieldValue,Ve=null,ze=null;function Pe(t){if(typeof we=="function"&&Oe(t),ze&&typeof ze.setStrictMode=="function")try{ze.setStrictMode(Ve,t)}catch{}}var Ke=Math.clz32?Math.clz32:Z,gt=Math.log,yt=Math.LN2;function Z(t){return t>>>=0,t===0?32:31-(gt(t)/yt|0)|0}var Be=256,xe=262144,Se=4194304;function Le(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ie(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,d=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var A=o&134217727;return A!==0?(o=A&~d,o!==0?u=Le(o):(y&=A,y!==0?u=Le(y):a||(a=A&~t,a!==0&&(u=Le(a))))):(A=o&~d,A!==0?u=Le(A):y!==0?u=Le(y):a||(a=o&~t,a!==0&&(u=Le(a)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,a=n&-n,d>=a||d===32&&(a&4194048)!==0)?n:u}function De(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function st(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ot(){var t=Se;return Se<<=1,(Se&62914560)===0&&(Se=4194304),t}function Ye(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function it(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ct(t,n,a,o,u,d){var y=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,G=t.expirationTimes,le=t.hiddenUpdates;for(a=y&~a;0<a;){var be=31-Ke(a),Ee=1<<be;A[be]=0,G[be]=-1;var he=le[be];if(he!==null)for(le[be]=null,be=0;be<he.length;be++){var ye=he[be];ye!==null&&(ye.lane&=-536870913)}a&=~Ee}o!==0&&nn(t,o,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(y&~n))}function nn(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Ke(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function hn(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Ke(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function Un(t,n){var a=n&-n;return a=(a&42)!==0?1:Qi(a),(a&(t.suspendedLanes|n))!==0?0:a}function Qi(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ji(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Da(){var t=z.p;return t!==0?t:(t=window.event,t===void 0?32:rv(t.type))}function Te(t,n){var a=z.p;try{return z.p=t,n()}finally{z.p=a}}var Je=Math.random().toString(36).slice(2),at="__reactFiber$"+Je,vt="__reactProps$"+Je,Dt="__reactContainer$"+Je,$e="__reactEvents$"+Je,ei="__reactListeners$"+Je,ti="__reactHandles$"+Je,zn="__reactResources$"+Je,di="__reactMarker$"+Je;function ni(t){delete t[at],delete t[vt],delete t[$e],delete t[ei],delete t[ti]}function R(t){var n=t[at];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Dt]||a[at]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Vg(t);t!==null;){if(a=t[at])return a;t=Vg(t)}return n}t=a,a=t.parentNode}return null}function $(t){if(t=t[at]||t[Dt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function fe(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function se(t){var n=t[zn];return n||(n=t[zn]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function K(t){t[di]=!0}var Ce=new Set,He={};function ke(t,n){We(t,n),We(t+"Capture",n)}function We(t,n){for(He[t]=n,t=0;t<n.length;t++)Ce.add(n[t])}var ht=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),pt={},lt={};function zt(t){return _t.call(lt,t)?!0:_t.call(pt,t)?!1:ht.test(t)?lt[t]=!0:(pt[t]=!0,!1)}function Ft(t,n,a){if(zt(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function an(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function Gt(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function bt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ft(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Sn(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(y){a=""+y,d.call(this,y)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(y){a=""+y},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ht(t){if(!t._valueTracker){var n=ft(t)?"checked":"value";t._valueTracker=Sn(t,n,""+t[n])}}function ii(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=ft(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function Oi(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var qn=/[\n"\\]/g;function Tn(t){return t.replace(qn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Zt(t,n,a,o,u,d,y,A){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),n!=null?y==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+bt(n)):t.value!==""+bt(n)&&(t.value=""+bt(n)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),n!=null?Fn(t,y,bt(n)):a!=null?Fn(t,y,bt(a)):o!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+bt(A):t.removeAttribute("name")}function Xn(t,n,a,o,u,d,y,A){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){Ht(t);return}a=a!=null?""+bt(a):"",n=n!=null?""+bt(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=A?t.checked:!!o,t.defaultChecked=!!o,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),Ht(t)}function Fn(t,n,a){n==="number"&&Oi(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function ln(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+bt(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Ln(t,n,a){if(n!=null&&(n=""+bt(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+bt(a):""}function Xr(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(te(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=bt(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),Ht(t)}function ai(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Px=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Lp(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||Px.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Np(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&Lp(t,u,o)}else for(var d in n)n.hasOwnProperty(d)&&Lp(t,d,n[d])}function Su(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ox=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Bx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gl(t){return Bx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function $i(){}var Mu=null;function Eu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Yr=null,jr=null;function Pp(t){var n=$(t);if(n&&(t=n.stateNode)){var a=t[vt]||null;e:switch(t=n.stateNode,n.type){case"input":if(Zt(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Tn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[vt]||null;if(!u)throw Error(r(90));Zt(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&ii(o)}break e;case"textarea":Ln(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&ln(t,!!a.multiple,n,!1)}}}var wu=!1;function Op(t,n,a){if(wu)return t(n,a);wu=!0;try{var o=t(n);return o}finally{if(wu=!1,(Yr!==null||jr!==null)&&(ic(),Yr&&(n=Yr,t=jr,jr=Yr=null,Pp(n),t)))for(n=0;n<t.length;n++)Pp(t[n])}}function no(t,n){var a=t.stateNode;if(a===null)return null;var o=a[vt]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Tu=!1;if(ea)try{var io={};Object.defineProperty(io,"passive",{get:function(){Tu=!0}}),window.addEventListener("test",io,io),window.removeEventListener("test",io,io)}catch{Tu=!1}var Ua=null,Au=null,vl=null;function Bp(){if(vl)return vl;var t,n=Au,a=n.length,o,u="value"in Ua?Ua.value:Ua.textContent,d=u.length;for(t=0;t<a&&n[t]===u[t];t++);var y=a-t;for(o=1;o<=y&&n[a-o]===u[d-o];o++);return vl=u.slice(t,1<o?1-o:void 0)}function _l(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function xl(){return!0}function zp(){return!1}function ri(t){function n(a,o,u,d,y){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=y,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(d):d[A]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?xl:zp,this.isPropagationStopped=zp,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=xl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=xl)},persist:function(){},isPersistent:xl}),n}var pr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yl=ri(pr),ao=_({},pr,{view:0,detail:0}),zx=ri(ao),Ru,Cu,ro,bl=_({},ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Uu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ro&&(ro&&t.type==="mousemove"?(Ru=t.screenX-ro.screenX,Cu=t.screenY-ro.screenY):Cu=Ru=0,ro=t),Ru)},movementY:function(t){return"movementY"in t?t.movementY:Cu}}),Fp=ri(bl),Fx=_({},bl,{dataTransfer:0}),Ix=ri(Fx),Hx=_({},ao,{relatedTarget:0}),Du=ri(Hx),kx=_({},pr,{animationName:0,elapsedTime:0,pseudoElement:0}),Gx=ri(kx),Vx=_({},pr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Wx=ri(Vx),qx=_({},pr,{data:0}),Ip=ri(qx),Xx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Yx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=jx[t])?!!n[t]:!1}function Uu(){return Kx}var Zx=_({},ao,{key:function(t){if(t.key){var n=Xx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=_l(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Yx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Uu,charCode:function(t){return t.type==="keypress"?_l(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?_l(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Qx=ri(Zx),Jx=_({},bl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hp=ri(Jx),$x=_({},ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Uu}),ey=ri($x),ty=_({},pr,{propertyName:0,elapsedTime:0,pseudoElement:0}),ny=ri(ty),iy=_({},bl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ay=ri(iy),ry=_({},pr,{newState:0,oldState:0}),sy=ri(ry),oy=[9,13,27,32],Lu=ea&&"CompositionEvent"in window,so=null;ea&&"documentMode"in document&&(so=document.documentMode);var ly=ea&&"TextEvent"in window&&!so,kp=ea&&(!Lu||so&&8<so&&11>=so),Gp=" ",Vp=!1;function Wp(t,n){switch(t){case"keyup":return oy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Kr=!1;function cy(t,n){switch(t){case"compositionend":return qp(n);case"keypress":return n.which!==32?null:(Vp=!0,Gp);case"textInput":return t=n.data,t===Gp&&Vp?null:t;default:return null}}function uy(t,n){if(Kr)return t==="compositionend"||!Lu&&Wp(t,n)?(t=Bp(),vl=Au=Ua=null,Kr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return kp&&n.locale!=="ko"?null:n.data;default:return null}}var fy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!fy[t.type]:n==="textarea"}function Yp(t,n,a,o){Yr?jr?jr.push(o):jr=[o]:Yr=o,n=uc(n,"onChange"),0<n.length&&(a=new yl("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var oo=null,lo=null;function hy(t){Cg(t,0)}function Sl(t){var n=fe(t);if(ii(n))return t}function jp(t,n){if(t==="change")return n}var Kp=!1;if(ea){var Nu;if(ea){var Pu="oninput"in document;if(!Pu){var Zp=document.createElement("div");Zp.setAttribute("oninput","return;"),Pu=typeof Zp.oninput=="function"}Nu=Pu}else Nu=!1;Kp=Nu&&(!document.documentMode||9<document.documentMode)}function Qp(){oo&&(oo.detachEvent("onpropertychange",Jp),lo=oo=null)}function Jp(t){if(t.propertyName==="value"&&Sl(lo)){var n=[];Yp(n,lo,t,Eu(t)),Op(hy,n)}}function dy(t,n,a){t==="focusin"?(Qp(),oo=n,lo=a,oo.attachEvent("onpropertychange",Jp)):t==="focusout"&&Qp()}function py(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Sl(lo)}function my(t,n){if(t==="click")return Sl(n)}function gy(t,n){if(t==="input"||t==="change")return Sl(n)}function vy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var pi=typeof Object.is=="function"?Object.is:vy;function co(t,n){if(pi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!_t.call(n,u)||!pi(t[u],n[u]))return!1}return!0}function $p(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function em(t,n){var a=$p(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=$p(a)}}function tm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?tm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function nm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Oi(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Oi(t.document)}return n}function Ou(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var _y=ea&&"documentMode"in document&&11>=document.documentMode,Zr=null,Bu=null,uo=null,zu=!1;function im(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;zu||Zr==null||Zr!==Oi(o)||(o=Zr,"selectionStart"in o&&Ou(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),uo&&co(uo,o)||(uo=o,o=uc(Bu,"onSelect"),0<o.length&&(n=new yl("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Zr)))}function mr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Qr={animationend:mr("Animation","AnimationEnd"),animationiteration:mr("Animation","AnimationIteration"),animationstart:mr("Animation","AnimationStart"),transitionrun:mr("Transition","TransitionRun"),transitionstart:mr("Transition","TransitionStart"),transitioncancel:mr("Transition","TransitionCancel"),transitionend:mr("Transition","TransitionEnd")},Fu={},am={};ea&&(am=document.createElement("div").style,"AnimationEvent"in window||(delete Qr.animationend.animation,delete Qr.animationiteration.animation,delete Qr.animationstart.animation),"TransitionEvent"in window||delete Qr.transitionend.transition);function gr(t){if(Fu[t])return Fu[t];if(!Qr[t])return t;var n=Qr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in am)return Fu[t]=n[a];return t}var rm=gr("animationend"),sm=gr("animationiteration"),om=gr("animationstart"),xy=gr("transitionrun"),yy=gr("transitionstart"),by=gr("transitioncancel"),lm=gr("transitionend"),cm=new Map,Iu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Iu.push("scrollEnd");function Bi(t,n){cm.set(t,n),ke(n,[t])}var Ml=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},wi=[],Jr=0,Hu=0;function El(){for(var t=Jr,n=Hu=Jr=0;n<t;){var a=wi[n];wi[n++]=null;var o=wi[n];wi[n++]=null;var u=wi[n];wi[n++]=null;var d=wi[n];if(wi[n++]=null,o!==null&&u!==null){var y=o.pending;y===null?u.next=u:(u.next=y.next,y.next=u),o.pending=u}d!==0&&um(a,u,d)}}function wl(t,n,a,o){wi[Jr++]=t,wi[Jr++]=n,wi[Jr++]=a,wi[Jr++]=o,Hu|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function ku(t,n,a,o){return wl(t,n,a,o),Tl(t)}function vr(t,n){return wl(t,null,null,n),Tl(t)}function um(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,d=t.return;d!==null;)d.childLanes|=a,o=d.alternate,o!==null&&(o.childLanes|=a),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-Ke(a),t=d.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),d):null}function Tl(t){if(50<No)throw No=0,Qf=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var $r={};function Sy(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(t,n,a,o){return new Sy(t,n,a,o)}function Gu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ta(t,n){var a=t.alternate;return a===null?(a=mi(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function fm(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Al(t,n,a,o,u,d){var y=0;if(o=t,typeof t=="function")Gu(t)&&(y=1);else if(typeof t=="string")y=Ab(t,a,V.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case C:return t=mi(31,a,n,u),t.elementType=C,t.lanes=d,t;case E:return _r(a.children,u,d,n);case S:y=8,u|=24;break;case x:return t=mi(12,a,n,u|2),t.elementType=x,t.lanes=d,t;case k:return t=mi(13,a,n,u),t.elementType=k,t.lanes=d,t;case H:return t=mi(19,a,n,u),t.elementType=H,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case D:y=10;break e;case P:y=9;break e;case L:y=11;break e;case B:y=14;break e;case Y:y=16,o=null;break e}y=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=mi(y,a,n,u),n.elementType=t,n.type=o,n.lanes=d,n}function _r(t,n,a,o){return t=mi(7,t,o,n),t.lanes=a,t}function Vu(t,n,a){return t=mi(6,t,null,n),t.lanes=a,t}function hm(t){var n=mi(18,null,null,0);return n.stateNode=t,n}function Wu(t,n,a){return n=mi(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var dm=new WeakMap;function Ti(t,n){if(typeof t=="object"&&t!==null){var a=dm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:je(n)},dm.set(t,n),n)}return{value:t,source:n,stack:je(n)}}var es=[],ts=0,Rl=null,fo=0,Ai=[],Ri=0,La=null,Vi=1,Wi="";function na(t,n){es[ts++]=fo,es[ts++]=Rl,Rl=t,fo=n}function pm(t,n,a){Ai[Ri++]=Vi,Ai[Ri++]=Wi,Ai[Ri++]=La,La=t;var o=Vi;t=Wi;var u=32-Ke(o)-1;o&=~(1<<u),a+=1;var d=32-Ke(n)+u;if(30<d){var y=u-u%5;d=(o&(1<<y)-1).toString(32),o>>=y,u-=y,Vi=1<<32-Ke(n)+u|a<<u|o,Wi=d+t}else Vi=1<<d|a<<u|o,Wi=t}function qu(t){t.return!==null&&(na(t,1),pm(t,1,0))}function Xu(t){for(;t===Rl;)Rl=es[--ts],es[ts]=null,fo=es[--ts],es[ts]=null;for(;t===La;)La=Ai[--Ri],Ai[Ri]=null,Wi=Ai[--Ri],Ai[Ri]=null,Vi=Ai[--Ri],Ai[Ri]=null}function mm(t,n){Ai[Ri++]=Vi,Ai[Ri++]=Wi,Ai[Ri++]=La,Vi=n.id,Wi=n.overflow,La=t}var Nn=null,rn=null,It=!1,Na=null,Ci=!1,Yu=Error(r(519));function Pa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ho(Ti(n,t)),Yu}function gm(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[at]=t,n[vt]=o,a){case"dialog":Lt("cancel",n),Lt("close",n);break;case"iframe":case"object":case"embed":Lt("load",n);break;case"video":case"audio":for(a=0;a<Oo.length;a++)Lt(Oo[a],n);break;case"source":Lt("error",n);break;case"img":case"image":case"link":Lt("error",n),Lt("load",n);break;case"details":Lt("toggle",n);break;case"input":Lt("invalid",n),Xn(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Lt("invalid",n);break;case"textarea":Lt("invalid",n),Xr(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Ng(n.textContent,a)?(o.popover!=null&&(Lt("beforetoggle",n),Lt("toggle",n)),o.onScroll!=null&&Lt("scroll",n),o.onScrollEnd!=null&&Lt("scrollend",n),o.onClick!=null&&(n.onclick=$i),n=!0):n=!1,n||Pa(t,!0)}function vm(t){for(Nn=t.return;Nn;)switch(Nn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:Nn=Nn.return}}function ns(t){if(t!==Nn)return!1;if(!It)return vm(t),It=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||hh(t.type,t.memoizedProps)),a=!a),a&&rn&&Pa(t),vm(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));rn=Gg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));rn=Gg(t)}else n===27?(n=rn,ja(t.type)?(t=vh,vh=null,rn=t):rn=n):rn=Nn?Ui(t.stateNode.nextSibling):null;return!0}function xr(){rn=Nn=null,It=!1}function ju(){var t=Na;return t!==null&&(ci===null?ci=t:ci.push.apply(ci,t),Na=null),t}function ho(t){Na===null?Na=[t]:Na.push(t)}var Ku=N(null),yr=null,ia=null;function Oa(t,n,a){pe(Ku,n._currentValue),n._currentValue=a}function aa(t){t._currentValue=Ku.current,J(Ku)}function Zu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Qu(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var y=u.child;d=d.firstContext;e:for(;d!==null;){var A=d;d=u;for(var G=0;G<n.length;G++)if(A.context===n[G]){d.lanes|=a,A=d.alternate,A!==null&&(A.lanes|=a),Zu(d.return,a,t),o||(y=null);break e}d=A.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(r(341));y.lanes|=a,d=y.alternate,d!==null&&(d.lanes|=a),Zu(y,a,t),y=null}else y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===t){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function is(t,n,a,o){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(r(387));if(y=y.memoizedProps,y!==null){var A=u.type;pi(u.pendingProps.value,y.value)||(t!==null?t.push(A):t=[A])}}else if(u===ve.current){if(y=u.alternate,y===null)throw Error(r(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Ho):t=[Ho])}u=u.return}t!==null&&Qu(n,t,a,o),n.flags|=262144}function Cl(t){for(t=t.firstContext;t!==null;){if(!pi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function br(t){yr=t,ia=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Pn(t){return _m(yr,t)}function Dl(t,n){return yr===null&&br(t),_m(t,n)}function _m(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ia===null){if(t===null)throw Error(r(308));ia=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ia=ia.next=n;return a}var My=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Ey=s.unstable_scheduleCallback,wy=s.unstable_NormalPriority,mn={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ju(){return{controller:new My,data:new Map,refCount:0}}function po(t){t.refCount--,t.refCount===0&&Ey(wy,function(){t.controller.abort()})}var mo=null,$u=0,as=0,rs=null;function Ty(t,n){if(mo===null){var a=mo=[];$u=0,as=ih(),rs={status:"pending",value:void 0,then:function(o){a.push(o)}}}return $u++,n.then(xm,xm),n}function xm(){if(--$u===0&&mo!==null){rs!==null&&(rs.status="fulfilled");var t=mo;mo=null,as=0,rs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ay(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var ym=U.S;U.S=function(t,n){ig=re(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ty(t,n),ym!==null&&ym(t,n)};var Sr=N(null);function ef(){var t=Sr.current;return t!==null?t:tn.pooledCache}function Ul(t,n){n===null?pe(Sr,Sr.current):pe(Sr,n.pool)}function bm(){var t=ef();return t===null?null:{parent:mn._currentValue,pool:t}}var ss=Error(r(460)),tf=Error(r(474)),Ll=Error(r(542)),Nl={then:function(){}};function Sm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Mm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then($i,$i),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,wm(t),t;default:if(typeof n.status=="string")n.then($i,$i);else{if(t=tn,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,wm(t),t}throw Er=n,ss}}function Mr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Er=a,ss):a}}var Er=null;function Em(){if(Er===null)throw Error(r(459));var t=Er;return Er=null,t}function wm(t){if(t===ss||t===Ll)throw Error(r(483))}var os=null,go=0;function Pl(t){var n=go;return go+=1,os===null&&(os=[]),Mm(os,t,n)}function vo(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Ol(t,n){throw n.$$typeof===v?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Tm(t){function n(ee,j){if(t){var oe=ee.deletions;oe===null?(ee.deletions=[j],ee.flags|=16):oe.push(j)}}function a(ee,j){if(!t)return null;for(;j!==null;)n(ee,j),j=j.sibling;return null}function o(ee){for(var j=new Map;ee!==null;)ee.key!==null?j.set(ee.key,ee):j.set(ee.index,ee),ee=ee.sibling;return j}function u(ee,j){return ee=ta(ee,j),ee.index=0,ee.sibling=null,ee}function d(ee,j,oe){return ee.index=oe,t?(oe=ee.alternate,oe!==null?(oe=oe.index,oe<j?(ee.flags|=67108866,j):oe):(ee.flags|=67108866,j)):(ee.flags|=1048576,j)}function y(ee){return t&&ee.alternate===null&&(ee.flags|=67108866),ee}function A(ee,j,oe,Me){return j===null||j.tag!==6?(j=Vu(oe,ee.mode,Me),j.return=ee,j):(j=u(j,oe),j.return=ee,j)}function G(ee,j,oe,Me){var ct=oe.type;return ct===E?be(ee,j,oe.props.children,Me,oe.key):j!==null&&(j.elementType===ct||typeof ct=="object"&&ct!==null&&ct.$$typeof===Y&&Mr(ct)===j.type)?(j=u(j,oe.props),vo(j,oe),j.return=ee,j):(j=Al(oe.type,oe.key,oe.props,null,ee.mode,Me),vo(j,oe),j.return=ee,j)}function le(ee,j,oe,Me){return j===null||j.tag!==4||j.stateNode.containerInfo!==oe.containerInfo||j.stateNode.implementation!==oe.implementation?(j=Wu(oe,ee.mode,Me),j.return=ee,j):(j=u(j,oe.children||[]),j.return=ee,j)}function be(ee,j,oe,Me,ct){return j===null||j.tag!==7?(j=_r(oe,ee.mode,Me,ct),j.return=ee,j):(j=u(j,oe),j.return=ee,j)}function Ee(ee,j,oe){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Vu(""+j,ee.mode,oe),j.return=ee,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case b:return oe=Al(j.type,j.key,j.props,null,ee.mode,oe),vo(oe,j),oe.return=ee,oe;case M:return j=Wu(j,ee.mode,oe),j.return=ee,j;case Y:return j=Mr(j),Ee(ee,j,oe)}if(te(j)||ae(j))return j=_r(j,ee.mode,oe,null),j.return=ee,j;if(typeof j.then=="function")return Ee(ee,Pl(j),oe);if(j.$$typeof===D)return Ee(ee,Dl(ee,j),oe);Ol(ee,j)}return null}function he(ee,j,oe,Me){var ct=j!==null?j.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number"||typeof oe=="bigint")return ct!==null?null:A(ee,j,""+oe,Me);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case b:return oe.key===ct?G(ee,j,oe,Me):null;case M:return oe.key===ct?le(ee,j,oe,Me):null;case Y:return oe=Mr(oe),he(ee,j,oe,Me)}if(te(oe)||ae(oe))return ct!==null?null:be(ee,j,oe,Me,null);if(typeof oe.then=="function")return he(ee,j,Pl(oe),Me);if(oe.$$typeof===D)return he(ee,j,Dl(ee,oe),Me);Ol(ee,oe)}return null}function ye(ee,j,oe,Me,ct){if(typeof Me=="string"&&Me!==""||typeof Me=="number"||typeof Me=="bigint")return ee=ee.get(oe)||null,A(j,ee,""+Me,ct);if(typeof Me=="object"&&Me!==null){switch(Me.$$typeof){case b:return ee=ee.get(Me.key===null?oe:Me.key)||null,G(j,ee,Me,ct);case M:return ee=ee.get(Me.key===null?oe:Me.key)||null,le(j,ee,Me,ct);case Y:return Me=Mr(Me),ye(ee,j,oe,Me,ct)}if(te(Me)||ae(Me))return ee=ee.get(oe)||null,be(j,ee,Me,ct,null);if(typeof Me.then=="function")return ye(ee,j,oe,Pl(Me),ct);if(Me.$$typeof===D)return ye(ee,j,oe,Dl(j,Me),ct);Ol(j,Me)}return null}function Qe(ee,j,oe,Me){for(var ct=null,Vt=null,et=j,Et=j=0,Pt=null;et!==null&&Et<oe.length;Et++){et.index>Et?(Pt=et,et=null):Pt=et.sibling;var Wt=he(ee,et,oe[Et],Me);if(Wt===null){et===null&&(et=Pt);break}t&&et&&Wt.alternate===null&&n(ee,et),j=d(Wt,j,Et),Vt===null?ct=Wt:Vt.sibling=Wt,Vt=Wt,et=Pt}if(Et===oe.length)return a(ee,et),It&&na(ee,Et),ct;if(et===null){for(;Et<oe.length;Et++)et=Ee(ee,oe[Et],Me),et!==null&&(j=d(et,j,Et),Vt===null?ct=et:Vt.sibling=et,Vt=et);return It&&na(ee,Et),ct}for(et=o(et);Et<oe.length;Et++)Pt=ye(et,ee,Et,oe[Et],Me),Pt!==null&&(t&&Pt.alternate!==null&&et.delete(Pt.key===null?Et:Pt.key),j=d(Pt,j,Et),Vt===null?ct=Pt:Vt.sibling=Pt,Vt=Pt);return t&&et.forEach(function($a){return n(ee,$a)}),It&&na(ee,Et),ct}function mt(ee,j,oe,Me){if(oe==null)throw Error(r(151));for(var ct=null,Vt=null,et=j,Et=j=0,Pt=null,Wt=oe.next();et!==null&&!Wt.done;Et++,Wt=oe.next()){et.index>Et?(Pt=et,et=null):Pt=et.sibling;var $a=he(ee,et,Wt.value,Me);if($a===null){et===null&&(et=Pt);break}t&&et&&$a.alternate===null&&n(ee,et),j=d($a,j,Et),Vt===null?ct=$a:Vt.sibling=$a,Vt=$a,et=Pt}if(Wt.done)return a(ee,et),It&&na(ee,Et),ct;if(et===null){for(;!Wt.done;Et++,Wt=oe.next())Wt=Ee(ee,Wt.value,Me),Wt!==null&&(j=d(Wt,j,Et),Vt===null?ct=Wt:Vt.sibling=Wt,Vt=Wt);return It&&na(ee,Et),ct}for(et=o(et);!Wt.done;Et++,Wt=oe.next())Wt=ye(et,ee,Et,Wt.value,Me),Wt!==null&&(t&&Wt.alternate!==null&&et.delete(Wt.key===null?Et:Wt.key),j=d(Wt,j,Et),Vt===null?ct=Wt:Vt.sibling=Wt,Vt=Wt);return t&&et.forEach(function(Fb){return n(ee,Fb)}),It&&na(ee,Et),ct}function $t(ee,j,oe,Me){if(typeof oe=="object"&&oe!==null&&oe.type===E&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case b:e:{for(var ct=oe.key;j!==null;){if(j.key===ct){if(ct=oe.type,ct===E){if(j.tag===7){a(ee,j.sibling),Me=u(j,oe.props.children),Me.return=ee,ee=Me;break e}}else if(j.elementType===ct||typeof ct=="object"&&ct!==null&&ct.$$typeof===Y&&Mr(ct)===j.type){a(ee,j.sibling),Me=u(j,oe.props),vo(Me,oe),Me.return=ee,ee=Me;break e}a(ee,j);break}else n(ee,j);j=j.sibling}oe.type===E?(Me=_r(oe.props.children,ee.mode,Me,oe.key),Me.return=ee,ee=Me):(Me=Al(oe.type,oe.key,oe.props,null,ee.mode,Me),vo(Me,oe),Me.return=ee,ee=Me)}return y(ee);case M:e:{for(ct=oe.key;j!==null;){if(j.key===ct)if(j.tag===4&&j.stateNode.containerInfo===oe.containerInfo&&j.stateNode.implementation===oe.implementation){a(ee,j.sibling),Me=u(j,oe.children||[]),Me.return=ee,ee=Me;break e}else{a(ee,j);break}else n(ee,j);j=j.sibling}Me=Wu(oe,ee.mode,Me),Me.return=ee,ee=Me}return y(ee);case Y:return oe=Mr(oe),$t(ee,j,oe,Me)}if(te(oe))return Qe(ee,j,oe,Me);if(ae(oe)){if(ct=ae(oe),typeof ct!="function")throw Error(r(150));return oe=ct.call(oe),mt(ee,j,oe,Me)}if(typeof oe.then=="function")return $t(ee,j,Pl(oe),Me);if(oe.$$typeof===D)return $t(ee,j,Dl(ee,oe),Me);Ol(ee,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"||typeof oe=="bigint"?(oe=""+oe,j!==null&&j.tag===6?(a(ee,j.sibling),Me=u(j,oe),Me.return=ee,ee=Me):(a(ee,j),Me=Vu(oe,ee.mode,Me),Me.return=ee,ee=Me),y(ee)):a(ee,j)}return function(ee,j,oe,Me){try{go=0;var ct=$t(ee,j,oe,Me);return os=null,ct}catch(et){if(et===ss||et===Ll)throw et;var Vt=mi(29,et,null,ee.mode);return Vt.lanes=Me,Vt.return=ee,Vt}finally{}}}var wr=Tm(!0),Am=Tm(!1),Ba=!1;function nf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fa(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Yt&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Tl(t),um(t,null,a),n}return wl(t,o,n,a),Tl(t)}function _o(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,hn(t,a)}}function rf(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var y={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?u=d=y:d=d.next=y,a=a.next}while(a!==null);d===null?u=d=n:d=d.next=n}else u=d=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var sf=!1;function xo(){if(sf){var t=rs;if(t!==null)throw t}}function yo(t,n,a,o){sf=!1;var u=t.updateQueue;Ba=!1;var d=u.firstBaseUpdate,y=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var G=A,le=G.next;G.next=null,y===null?d=le:y.next=le,y=G;var be=t.alternate;be!==null&&(be=be.updateQueue,A=be.lastBaseUpdate,A!==y&&(A===null?be.firstBaseUpdate=le:A.next=le,be.lastBaseUpdate=G))}if(d!==null){var Ee=u.baseState;y=0,be=le=G=null,A=d;do{var he=A.lane&-536870913,ye=he!==A.lane;if(ye?(Nt&he)===he:(o&he)===he){he!==0&&he===as&&(sf=!0),be!==null&&(be=be.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var Qe=t,mt=A;he=n;var $t=a;switch(mt.tag){case 1:if(Qe=mt.payload,typeof Qe=="function"){Ee=Qe.call($t,Ee,he);break e}Ee=Qe;break e;case 3:Qe.flags=Qe.flags&-65537|128;case 0:if(Qe=mt.payload,he=typeof Qe=="function"?Qe.call($t,Ee,he):Qe,he==null)break e;Ee=_({},Ee,he);break e;case 2:Ba=!0}}he=A.callback,he!==null&&(t.flags|=64,ye&&(t.flags|=8192),ye=u.callbacks,ye===null?u.callbacks=[he]:ye.push(he))}else ye={lane:he,tag:A.tag,payload:A.payload,callback:A.callback,next:null},be===null?(le=be=ye,G=Ee):be=be.next=ye,y|=he;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;ye=A,A=ye.next,ye.next=null,u.lastBaseUpdate=ye,u.shared.pending=null}}while(!0);be===null&&(G=Ee),u.baseState=G,u.firstBaseUpdate=le,u.lastBaseUpdate=be,d===null&&(u.shared.lanes=0),Va|=y,t.lanes=y,t.memoizedState=Ee}}function Rm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Cm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Rm(a[t],n)}var ls=N(null),Bl=N(0);function Dm(t,n){t=da,pe(Bl,t),pe(ls,n),da=t|n.baseLanes}function of(){pe(Bl,da),pe(ls,ls.current)}function lf(){da=Bl.current,J(ls),J(Bl)}var gi=N(null),Di=null;function Ia(t){var n=t.alternate;pe(dn,dn.current&1),pe(gi,t),Di===null&&(n===null||ls.current!==null||n.memoizedState!==null)&&(Di=t)}function cf(t){pe(dn,dn.current),pe(gi,t),Di===null&&(Di=t)}function Um(t){t.tag===22?(pe(dn,dn.current),pe(gi,t),Di===null&&(Di=t)):Ha()}function Ha(){pe(dn,dn.current),pe(gi,gi.current)}function vi(t){J(gi),Di===t&&(Di=null),J(dn)}var dn=N(0);function zl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||mh(a)||gh(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ra=0,Mt=null,Qt=null,gn=null,Fl=!1,cs=!1,Tr=!1,Il=0,bo=0,us=null,Ry=0;function cn(){throw Error(r(321))}function uf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!pi(t[a],n[a]))return!1;return!0}function ff(t,n,a,o,u,d){return ra=d,Mt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,U.H=t===null||t.memoizedState===null?p0:Tf,Tr=!1,d=a(o,u),Tr=!1,cs&&(d=Nm(n,a,o,u)),Lm(t),d}function Lm(t){U.H=Eo;var n=Qt!==null&&Qt.next!==null;if(ra=0,gn=Qt=Mt=null,Fl=!1,bo=0,us=null,n)throw Error(r(300));t===null||vn||(t=t.dependencies,t!==null&&Cl(t)&&(vn=!0))}function Nm(t,n,a,o){Mt=t;var u=0;do{if(cs&&(us=null),bo=0,cs=!1,25<=u)throw Error(r(301));if(u+=1,gn=Qt=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}U.H=m0,d=n(a,o)}while(cs);return d}function Cy(){var t=U.H,n=t.useState()[0];return n=typeof n.then=="function"?So(n):n,t=t.useState()[0],(Qt!==null?Qt.memoizedState:null)!==t&&(Mt.flags|=1024),n}function hf(){var t=Il!==0;return Il=0,t}function df(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function pf(t){if(Fl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Fl=!1}ra=0,gn=Qt=Mt=null,cs=!1,bo=Il=0,us=null}function Yn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Mt.memoizedState=gn=t:gn=gn.next=t,gn}function pn(){if(Qt===null){var t=Mt.alternate;t=t!==null?t.memoizedState:null}else t=Qt.next;var n=gn===null?Mt.memoizedState:gn.next;if(n!==null)gn=n,Qt=t;else{if(t===null)throw Mt.alternate===null?Error(r(467)):Error(r(310));Qt=t,t={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},gn===null?Mt.memoizedState=gn=t:gn=gn.next=t}return gn}function Hl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function So(t){var n=bo;return bo+=1,us===null&&(us=[]),t=Mm(us,t,n),n=Mt,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,U.H=n===null||n.memoizedState===null?p0:Tf),t}function kl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return So(t);if(t.$$typeof===D)return Pn(t)}throw Error(r(438,String(t)))}function mf(t){var n=null,a=Mt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=Mt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Hl(),Mt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=T;return n.index++,a}function sa(t,n){return typeof n=="function"?n(t):n}function Gl(t){var n=pn();return gf(n,Qt,t)}function gf(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=t.baseQueue,d=o.pending;if(d!==null){if(u!==null){var y=u.next;u.next=d.next,d.next=y}n.baseQueue=u=d,o.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var A=y=null,G=null,le=n,be=!1;do{var Ee=le.lane&-536870913;if(Ee!==le.lane?(Nt&Ee)===Ee:(ra&Ee)===Ee){var he=le.revertLane;if(he===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null}),Ee===as&&(be=!0);else if((ra&he)===he){le=le.next,he===as&&(be=!0);continue}else Ee={lane:0,revertLane:le.revertLane,gesture:null,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null},G===null?(A=G=Ee,y=d):G=G.next=Ee,Mt.lanes|=he,Va|=he;Ee=le.action,Tr&&a(d,Ee),d=le.hasEagerState?le.eagerState:a(d,Ee)}else he={lane:Ee,revertLane:le.revertLane,gesture:le.gesture,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null},G===null?(A=G=he,y=d):G=G.next=he,Mt.lanes|=Ee,Va|=Ee;le=le.next}while(le!==null&&le!==n);if(G===null?y=d:G.next=A,!pi(d,t.memoizedState)&&(vn=!0,be&&(a=rs,a!==null)))throw a;t.memoizedState=d,t.baseState=y,t.baseQueue=G,o.lastRenderedState=d}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function vf(t){var n=pn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,d=n.memoizedState;if(u!==null){a.pending=null;var y=u=u.next;do d=t(d,y.action),y=y.next;while(y!==u);pi(d,n.memoizedState)||(vn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),a.lastRenderedState=d}return[d,o]}function Pm(t,n,a){var o=Mt,u=pn(),d=It;if(d){if(a===void 0)throw Error(r(407));a=a()}else a=n();var y=!pi((Qt||u).memoizedState,a);if(y&&(u.memoizedState=a,vn=!0),u=u.queue,yf(zm.bind(null,o,u,t),[t]),u.getSnapshot!==n||y||gn!==null&&gn.memoizedState.tag&1){if(o.flags|=2048,fs(9,{destroy:void 0},Bm.bind(null,o,u,a,n),null),tn===null)throw Error(r(349));d||(ra&127)!==0||Om(o,n,a)}return a}function Om(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=Mt.updateQueue,n===null?(n=Hl(),Mt.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Bm(t,n,a,o){n.value=a,n.getSnapshot=o,Fm(n)&&Im(t)}function zm(t,n,a){return a(function(){Fm(n)&&Im(t)})}function Fm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!pi(t,a)}catch{return!0}}function Im(t){var n=vr(t,2);n!==null&&ui(n,t,2)}function _f(t){var n=Yn();if(typeof t=="function"){var a=t;if(t=a(),Tr){Pe(!0);try{a()}finally{Pe(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:t},n}function Hm(t,n,a,o){return t.baseState=a,gf(t,Qt,typeof o=="function"?o:sa)}function Dy(t,n,a,o,u){if(ql(t))throw Error(r(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){d.listeners.push(y)}};U.T!==null?a(!0):d.isTransition=!1,o(d),a=n.pending,a===null?(d.next=n.pending=d,km(n,d)):(d.next=a.next,n.pending=a.next=d)}}function km(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var d=U.T,y={};U.T=y;try{var A=a(u,o),G=U.S;G!==null&&G(y,A),Gm(t,n,A)}catch(le){xf(t,n,le)}finally{d!==null&&y.types!==null&&(d.types=y.types),U.T=d}}else try{d=a(u,o),Gm(t,n,d)}catch(le){xf(t,n,le)}}function Gm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Vm(t,n,o)},function(o){return xf(t,n,o)}):Vm(t,n,a)}function Vm(t,n,a){n.status="fulfilled",n.value=a,Wm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,km(t,a)))}function xf(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Wm(n),n=n.next;while(n!==o)}t.action=null}function Wm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function qm(t,n){return n}function Xm(t,n){if(It){var a=tn.formState;if(a!==null){e:{var o=Mt;if(It){if(rn){t:{for(var u=rn,d=Ci;u.nodeType!==8;){if(!d){u=null;break t}if(u=Ui(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){rn=Ui(u.nextSibling),o=u.data==="F!";break e}}Pa(o)}o=!1}o&&(n=a[0])}}return a=Yn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qm,lastRenderedState:n},a.queue=o,a=f0.bind(null,Mt,o),o.dispatch=a,o=_f(!1),d=wf.bind(null,Mt,!1,o.queue),o=Yn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=Dy.bind(null,Mt,u,d,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function Ym(t){var n=pn();return jm(n,Qt,t)}function jm(t,n,a){if(n=gf(t,n,qm)[0],t=Gl(sa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=So(n)}catch(y){throw y===ss?Ll:y}else o=n;n=pn();var u=n.queue,d=u.dispatch;return a!==n.memoizedState&&(Mt.flags|=2048,fs(9,{destroy:void 0},Uy.bind(null,u,a),null)),[o,d,t]}function Uy(t,n){t.action=n}function Km(t){var n=pn(),a=Qt;if(a!==null)return jm(n,a,t);pn(),n=n.memoizedState,a=pn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function fs(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=Mt.updateQueue,n===null&&(n=Hl(),Mt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Zm(){return pn().memoizedState}function Vl(t,n,a,o){var u=Yn();Mt.flags|=t,u.memoizedState=fs(1|n,{destroy:void 0},a,o===void 0?null:o)}function Wl(t,n,a,o){var u=pn();o=o===void 0?null:o;var d=u.memoizedState.inst;Qt!==null&&o!==null&&uf(o,Qt.memoizedState.deps)?u.memoizedState=fs(n,d,a,o):(Mt.flags|=t,u.memoizedState=fs(1|n,d,a,o))}function Qm(t,n){Vl(8390656,8,t,n)}function yf(t,n){Wl(2048,8,t,n)}function Ly(t){Mt.flags|=4;var n=Mt.updateQueue;if(n===null)n=Hl(),Mt.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Jm(t){var n=pn().memoizedState;return Ly({ref:n,nextImpl:t}),function(){if((Yt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function $m(t,n){return Wl(4,2,t,n)}function e0(t,n){return Wl(4,4,t,n)}function t0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function n0(t,n,a){a=a!=null?a.concat([t]):null,Wl(4,4,t0.bind(null,n,t),a)}function bf(){}function i0(t,n){var a=pn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&uf(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function a0(t,n){var a=pn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&uf(n,o[1]))return o[0];if(o=t(),Tr){Pe(!0);try{t()}finally{Pe(!1)}}return a.memoizedState=[o,n],o}function Sf(t,n,a){return a===void 0||(ra&1073741824)!==0&&(Nt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=rg(),Mt.lanes|=t,Va|=t,a)}function r0(t,n,a,o){return pi(a,n)?a:ls.current!==null?(t=Sf(t,a,o),pi(t,n)||(vn=!0),t):(ra&42)===0||(ra&1073741824)!==0&&(Nt&261930)===0?(vn=!0,t.memoizedState=a):(t=rg(),Mt.lanes|=t,Va|=t,n)}function s0(t,n,a,o,u){var d=z.p;z.p=d!==0&&8>d?d:8;var y=U.T,A={};U.T=A,wf(t,!1,n,a);try{var G=u(),le=U.S;if(le!==null&&le(A,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var be=Ay(G,o);Mo(t,n,be,yi(t))}else Mo(t,n,o,yi(t))}catch(Ee){Mo(t,n,{then:function(){},status:"rejected",reason:Ee},yi())}finally{z.p=d,y!==null&&A.types!==null&&(y.types=A.types),U.T=y}}function Ny(){}function Mf(t,n,a,o){if(t.tag!==5)throw Error(r(476));var u=o0(t).queue;s0(t,u,n,W,a===null?Ny:function(){return l0(t),a(o)})}function o0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:W,baseState:W,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:W},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function l0(t){var n=o0(t);n.next===null&&(n=t.alternate.memoizedState),Mo(t,n.next.queue,{},yi())}function Ef(){return Pn(Ho)}function c0(){return pn().memoizedState}function u0(){return pn().memoizedState}function Py(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=yi();t=za(a);var o=Fa(n,t,a);o!==null&&(ui(o,n,a),_o(o,n,a)),n={cache:Ju()},t.payload=n;return}n=n.return}}function Oy(t,n,a){var o=yi();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ql(t)?h0(n,a):(a=ku(t,n,a,o),a!==null&&(ui(a,t,o),d0(a,n,o)))}function f0(t,n,a){var o=yi();Mo(t,n,a,o)}function Mo(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ql(t))h0(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var y=n.lastRenderedState,A=d(y,a);if(u.hasEagerState=!0,u.eagerState=A,pi(A,y))return wl(t,n,u,0),tn===null&&El(),!1}catch{}finally{}if(a=ku(t,n,u,o),a!==null)return ui(a,t,o),d0(a,n,o),!0}return!1}function wf(t,n,a,o){if(o={lane:2,revertLane:ih(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},ql(t)){if(n)throw Error(r(479))}else n=ku(t,a,o,2),n!==null&&ui(n,t,2)}function ql(t){var n=t.alternate;return t===Mt||n!==null&&n===Mt}function h0(t,n){cs=Fl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function d0(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,hn(t,a)}}var Eo={readContext:Pn,use:kl,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useLayoutEffect:cn,useInsertionEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useSyncExternalStore:cn,useId:cn,useHostTransitionStatus:cn,useFormState:cn,useActionState:cn,useOptimistic:cn,useMemoCache:cn,useCacheRefresh:cn};Eo.useEffectEvent=cn;var p0={readContext:Pn,use:kl,useCallback:function(t,n){return Yn().memoizedState=[t,n===void 0?null:n],t},useContext:Pn,useEffect:Qm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Vl(4194308,4,t0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Vl(4194308,4,t,n)},useInsertionEffect:function(t,n){Vl(4,2,t,n)},useMemo:function(t,n){var a=Yn();n=n===void 0?null:n;var o=t();if(Tr){Pe(!0);try{t()}finally{Pe(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=Yn();if(a!==void 0){var u=a(n);if(Tr){Pe(!0);try{a(n)}finally{Pe(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=Oy.bind(null,Mt,t),[o.memoizedState,t]},useRef:function(t){var n=Yn();return t={current:t},n.memoizedState=t},useState:function(t){t=_f(t);var n=t.queue,a=f0.bind(null,Mt,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:bf,useDeferredValue:function(t,n){var a=Yn();return Sf(a,t,n)},useTransition:function(){var t=_f(!1);return t=s0.bind(null,Mt,t.queue,!0,!1),Yn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=Mt,u=Yn();if(It){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),tn===null)throw Error(r(349));(Nt&127)!==0||Om(o,n,a)}u.memoizedState=a;var d={value:a,getSnapshot:n};return u.queue=d,Qm(zm.bind(null,o,d,t),[t]),o.flags|=2048,fs(9,{destroy:void 0},Bm.bind(null,o,d,a,n),null),a},useId:function(){var t=Yn(),n=tn.identifierPrefix;if(It){var a=Wi,o=Vi;a=(o&~(1<<32-Ke(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Il++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Ry++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Ef,useFormState:Xm,useActionState:Xm,useOptimistic:function(t){var n=Yn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=wf.bind(null,Mt,!0,a),a.dispatch=n,[t,n]},useMemoCache:mf,useCacheRefresh:function(){return Yn().memoizedState=Py.bind(null,Mt)},useEffectEvent:function(t){var n=Yn(),a={impl:t};return n.memoizedState=a,function(){if((Yt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Tf={readContext:Pn,use:kl,useCallback:i0,useContext:Pn,useEffect:yf,useImperativeHandle:n0,useInsertionEffect:$m,useLayoutEffect:e0,useMemo:a0,useReducer:Gl,useRef:Zm,useState:function(){return Gl(sa)},useDebugValue:bf,useDeferredValue:function(t,n){var a=pn();return r0(a,Qt.memoizedState,t,n)},useTransition:function(){var t=Gl(sa)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:So(t),n]},useSyncExternalStore:Pm,useId:c0,useHostTransitionStatus:Ef,useFormState:Ym,useActionState:Ym,useOptimistic:function(t,n){var a=pn();return Hm(a,Qt,t,n)},useMemoCache:mf,useCacheRefresh:u0};Tf.useEffectEvent=Jm;var m0={readContext:Pn,use:kl,useCallback:i0,useContext:Pn,useEffect:yf,useImperativeHandle:n0,useInsertionEffect:$m,useLayoutEffect:e0,useMemo:a0,useReducer:vf,useRef:Zm,useState:function(){return vf(sa)},useDebugValue:bf,useDeferredValue:function(t,n){var a=pn();return Qt===null?Sf(a,t,n):r0(a,Qt.memoizedState,t,n)},useTransition:function(){var t=vf(sa)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:So(t),n]},useSyncExternalStore:Pm,useId:c0,useHostTransitionStatus:Ef,useFormState:Km,useActionState:Km,useOptimistic:function(t,n){var a=pn();return Qt!==null?Hm(a,Qt,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:mf,useCacheRefresh:u0};m0.useEffectEvent=Jm;function Af(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:_({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Rf={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=yi(),u=za(o);u.payload=n,a!=null&&(u.callback=a),n=Fa(t,u,o),n!==null&&(ui(n,t,o),_o(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=yi(),u=za(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Fa(t,u,o),n!==null&&(ui(n,t,o),_o(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=yi(),o=za(a);o.tag=2,n!=null&&(o.callback=n),n=Fa(t,o,a),n!==null&&(ui(n,t,a),_o(n,t,a))}};function g0(t,n,a,o,u,d,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,y):n.prototype&&n.prototype.isPureReactComponent?!co(a,o)||!co(u,d):!0}function v0(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&Rf.enqueueReplaceState(n,n.state,null)}function Ar(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=_({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function _0(t){Ml(t)}function x0(t){console.error(t)}function y0(t){Ml(t)}function Xl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function b0(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Cf(t,n,a){return a=za(a),a.tag=3,a.payload={element:null},a.callback=function(){Xl(t,n)},a}function S0(t){return t=za(t),t.tag=3,t}function M0(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;t.payload=function(){return u(d)},t.callback=function(){b0(n,a,o)}}var y=a.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){b0(n,a,o),typeof u!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function By(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&is(n,a,u,!0),a=gi.current,a!==null){switch(a.tag){case 31:case 13:return Di===null?ac():a.alternate===null&&un===0&&(un=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===Nl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),eh(t,o,u)),!1;case 22:return a.flags|=65536,o===Nl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),eh(t,o,u)),!1}throw Error(r(435,a.tag))}return eh(t,o,u),ac(),!1}if(It)return n=gi.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Yu&&(t=Error(r(422),{cause:o}),ho(Ti(t,a)))):(o!==Yu&&(n=Error(r(423),{cause:o}),ho(Ti(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=Ti(o,a),u=Cf(t.stateNode,o,u),rf(t,u),un!==4&&(un=2)),!1;var d=Error(r(520),{cause:o});if(d=Ti(d,a),Lo===null?Lo=[d]:Lo.push(d),un!==4&&(un=2),n===null)return!0;o=Ti(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Cf(a.stateNode,o,t),rf(a,t),!1;case 1:if(n=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Wa===null||!Wa.has(d))))return a.flags|=65536,u&=-u,a.lanes|=u,u=S0(u),M0(u,t,a,o),rf(a,u),!1}a=a.return}while(a!==null);return!1}var Df=Error(r(461)),vn=!1;function On(t,n,a,o){n.child=t===null?Am(n,null,a,o):wr(n,t.child,a,o)}function E0(t,n,a,o,u){a=a.render;var d=n.ref;if("ref"in o){var y={};for(var A in o)A!=="ref"&&(y[A]=o[A])}else y=o;return br(n),o=ff(t,n,a,y,d,u),A=hf(),t!==null&&!vn?(df(t,n,u),oa(t,n,u)):(It&&A&&qu(n),n.flags|=1,On(t,n,o,u),n.child)}function w0(t,n,a,o,u){if(t===null){var d=a.type;return typeof d=="function"&&!Gu(d)&&d.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=d,T0(t,n,d,o,u)):(t=Al(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!Ff(t,u)){var y=d.memoizedProps;if(a=a.compare,a=a!==null?a:co,a(y,o)&&t.ref===n.ref)return oa(t,n,u)}return n.flags|=1,t=ta(d,o),t.ref=n.ref,t.return=n,n.child=t}function T0(t,n,a,o,u){if(t!==null){var d=t.memoizedProps;if(co(d,o)&&t.ref===n.ref)if(vn=!1,n.pendingProps=o=d,Ff(t,u))(t.flags&131072)!==0&&(vn=!0);else return n.lanes=t.lanes,oa(t,n,u)}return Uf(t,n,a,o,u)}function A0(t,n,a,o){var u=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return R0(t,n,d,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ul(n,d!==null?d.cachePool:null),d!==null?Dm(n,d):of(),Um(n);else return o=n.lanes=536870912,R0(t,n,d!==null?d.baseLanes|a:a,a,o)}else d!==null?(Ul(n,d.cachePool),Dm(n,d),Ha(),n.memoizedState=null):(t!==null&&Ul(n,null),of(),Ha());return On(t,n,u,a),n.child}function wo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function R0(t,n,a,o,u){var d=ef();return d=d===null?null:{parent:mn._currentValue,pool:d},n.memoizedState={baseLanes:a,cachePool:d},t!==null&&Ul(n,null),of(),Um(n),t!==null&&is(t,n,o,!0),n.childLanes=u,null}function Yl(t,n){return n=Kl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function C0(t,n,a){return wr(n,t.child,null,a),t=Yl(n,n.pendingProps),t.flags|=2,vi(n),n.memoizedState=null,t}function zy(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(It){if(o.mode==="hidden")return t=Yl(n,o),n.lanes=536870912,wo(null,t);if(cf(n),(t=rn)?(t=kg(t,Ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Vi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=hm(t),a.return=n,n.child=a,Nn=n,rn=null)):t=null,t===null)throw Pa(n);return n.lanes=536870912,null}return Yl(n,o)}var d=t.memoizedState;if(d!==null){var y=d.dehydrated;if(cf(n),u)if(n.flags&256)n.flags&=-257,n=C0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(vn||is(t,n,a,!1),u=(a&t.childLanes)!==0,vn||u){if(o=tn,o!==null&&(y=Un(o,a),y!==0&&y!==d.retryLane))throw d.retryLane=y,vr(t,y),ui(o,t,y),Df;ac(),n=C0(t,n,a)}else t=d.treeContext,rn=Ui(y.nextSibling),Nn=n,It=!0,Na=null,Ci=!1,t!==null&&mm(n,t),n=Yl(n,o),n.flags|=4096;return n}return t=ta(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function jl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Uf(t,n,a,o,u){return br(n),a=ff(t,n,a,o,void 0,u),o=hf(),t!==null&&!vn?(df(t,n,u),oa(t,n,u)):(It&&o&&qu(n),n.flags|=1,On(t,n,a,u),n.child)}function D0(t,n,a,o,u,d){return br(n),n.updateQueue=null,a=Nm(n,o,a,u),Lm(t),o=hf(),t!==null&&!vn?(df(t,n,d),oa(t,n,d)):(It&&o&&qu(n),n.flags|=1,On(t,n,a,d),n.child)}function U0(t,n,a,o,u){if(br(n),n.stateNode===null){var d=$r,y=a.contextType;typeof y=="object"&&y!==null&&(d=Pn(y)),d=new a(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Rf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},nf(n),y=a.contextType,d.context=typeof y=="object"&&y!==null?Pn(y):$r,d.state=n.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(Af(n,a,y,o),d.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(y=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),y!==d.state&&Rf.enqueueReplaceState(d,d.state,null),yo(n,o,d,u),xo(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var A=n.memoizedProps,G=Ar(a,A);d.props=G;var le=d.context,be=a.contextType;y=$r,typeof be=="object"&&be!==null&&(y=Pn(be));var Ee=a.getDerivedStateFromProps;be=typeof Ee=="function"||typeof d.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,be||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(A||le!==y)&&v0(n,d,o,y),Ba=!1;var he=n.memoizedState;d.state=he,yo(n,o,d,u),xo(),le=n.memoizedState,A||he!==le||Ba?(typeof Ee=="function"&&(Af(n,a,Ee,o),le=n.memoizedState),(G=Ba||g0(n,a,G,o,he,le,y))?(be||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=le),d.props=o,d.state=le,d.context=y,o=G):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,af(t,n),y=n.memoizedProps,be=Ar(a,y),d.props=be,Ee=n.pendingProps,he=d.context,le=a.contextType,G=$r,typeof le=="object"&&le!==null&&(G=Pn(le)),A=a.getDerivedStateFromProps,(le=typeof A=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==Ee||he!==G)&&v0(n,d,o,G),Ba=!1,he=n.memoizedState,d.state=he,yo(n,o,d,u),xo();var ye=n.memoizedState;y!==Ee||he!==ye||Ba||t!==null&&t.dependencies!==null&&Cl(t.dependencies)?(typeof A=="function"&&(Af(n,a,A,o),ye=n.memoizedState),(be=Ba||g0(n,a,be,o,he,ye,G)||t!==null&&t.dependencies!==null&&Cl(t.dependencies))?(le||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,ye,G),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,ye,G)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||y===t.memoizedProps&&he===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&he===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ye),d.props=o,d.state=ye,d.context=G,o=be):(typeof d.componentDidUpdate!="function"||y===t.memoizedProps&&he===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&he===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,jl(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=wr(n,t.child,null,u),n.child=wr(n,null,a,u)):On(t,n,a,u),n.memoizedState=d.state,t=n.child):t=oa(t,n,u),t}function L0(t,n,a,o){return xr(),n.flags|=256,On(t,n,a,o),n.child}var Lf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Nf(t){return{baseLanes:t,cachePool:bm()}}function Pf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=xi),t}function N0(t,n,a){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,y;if((y=d)||(y=t!==null&&t.memoizedState===null?!1:(dn.current&2)!==0),y&&(u=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,t===null){if(It){if(u?Ia(n):Ha(),(t=rn)?(t=kg(t,Ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Vi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=hm(t),a.return=n,n.child=a,Nn=n,rn=null)):t=null,t===null)throw Pa(n);return gh(t)?n.lanes=32:n.lanes=536870912,null}var A=o.children;return o=o.fallback,u?(Ha(),u=n.mode,A=Kl({mode:"hidden",children:A},u),o=_r(o,u,a,null),A.return=n,o.return=n,A.sibling=o,n.child=A,o=n.child,o.memoizedState=Nf(a),o.childLanes=Pf(t,y,a),n.memoizedState=Lf,wo(null,o)):(Ia(n),Of(n,A))}var G=t.memoizedState;if(G!==null&&(A=G.dehydrated,A!==null)){if(d)n.flags&256?(Ia(n),n.flags&=-257,n=Bf(t,n,a)):n.memoizedState!==null?(Ha(),n.child=t.child,n.flags|=128,n=null):(Ha(),A=o.fallback,u=n.mode,o=Kl({mode:"visible",children:o.children},u),A=_r(A,u,a,null),A.flags|=2,o.return=n,A.return=n,o.sibling=A,n.child=o,wr(n,t.child,null,a),o=n.child,o.memoizedState=Nf(a),o.childLanes=Pf(t,y,a),n.memoizedState=Lf,n=wo(null,o));else if(Ia(n),gh(A)){if(y=A.nextSibling&&A.nextSibling.dataset,y)var le=y.dgst;y=le,o=Error(r(419)),o.stack="",o.digest=y,ho({value:o,source:null,stack:null}),n=Bf(t,n,a)}else if(vn||is(t,n,a,!1),y=(a&t.childLanes)!==0,vn||y){if(y=tn,y!==null&&(o=Un(y,a),o!==0&&o!==G.retryLane))throw G.retryLane=o,vr(t,o),ui(y,t,o),Df;mh(A)||ac(),n=Bf(t,n,a)}else mh(A)?(n.flags|=192,n.child=t.child,n=null):(t=G.treeContext,rn=Ui(A.nextSibling),Nn=n,It=!0,Na=null,Ci=!1,t!==null&&mm(n,t),n=Of(n,o.children),n.flags|=4096);return n}return u?(Ha(),A=o.fallback,u=n.mode,G=t.child,le=G.sibling,o=ta(G,{mode:"hidden",children:o.children}),o.subtreeFlags=G.subtreeFlags&65011712,le!==null?A=ta(le,A):(A=_r(A,u,a,null),A.flags|=2),A.return=n,o.return=n,o.sibling=A,n.child=o,wo(null,o),o=n.child,A=t.child.memoizedState,A===null?A=Nf(a):(u=A.cachePool,u!==null?(G=mn._currentValue,u=u.parent!==G?{parent:G,pool:G}:u):u=bm(),A={baseLanes:A.baseLanes|a,cachePool:u}),o.memoizedState=A,o.childLanes=Pf(t,y,a),n.memoizedState=Lf,wo(t.child,o)):(Ia(n),a=t.child,t=a.sibling,a=ta(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(y=n.deletions,y===null?(n.deletions=[t],n.flags|=16):y.push(t)),n.child=a,n.memoizedState=null,a)}function Of(t,n){return n=Kl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Kl(t,n){return t=mi(22,t,null,n),t.lanes=0,t}function Bf(t,n,a){return wr(n,t.child,null,a),t=Of(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function P0(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Zu(t.return,n,a)}function zf(t,n,a,o,u,d){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:d}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=a,y.tailMode=u,y.treeForkCount=d)}function O0(t,n,a){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var y=dn.current,A=(y&2)!==0;if(A?(y=y&1|2,n.flags|=128):y&=1,pe(dn,y),On(t,n,o,a),o=It?fo:0,!A&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&P0(t,a,n);else if(t.tag===19)P0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&zl(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),zf(n,!1,u,a,d,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&zl(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}zf(n,!0,a,null,d,o);break;case"together":zf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function oa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Va|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(is(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ta(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ta(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Ff(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Cl(t)))}function Fy(t,n,a){switch(n.tag){case 3:Ae(n,n.stateNode.containerInfo),Oa(n,mn,t.memoizedState.cache),xr();break;case 27:case 5:Ge(n);break;case 4:Ae(n,n.stateNode.containerInfo);break;case 10:Oa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,cf(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ia(n),n.flags|=128,null):(a&n.child.childLanes)!==0?N0(t,n,a):(Ia(n),t=oa(t,n,a),t!==null?t.sibling:null);Ia(n);break;case 19:var u=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(is(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return O0(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),pe(dn,dn.current),o)break;return null;case 22:return n.lanes=0,A0(t,n,a,n.pendingProps);case 24:Oa(n,mn,t.memoizedState.cache)}return oa(t,n,a)}function B0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)vn=!0;else{if(!Ff(t,a)&&(n.flags&128)===0)return vn=!1,Fy(t,n,a);vn=(t.flags&131072)!==0}else vn=!1,It&&(n.flags&1048576)!==0&&pm(n,fo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=Mr(n.elementType),n.type=t,typeof t=="function")Gu(t)?(o=Ar(t,o),n.tag=1,n=U0(null,n,t,o,a)):(n.tag=0,n=Uf(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===L){n.tag=11,n=E0(null,n,t,o,a);break e}else if(u===B){n.tag=14,n=w0(null,n,t,o,a);break e}}throw n=ie(t)||t,Error(r(306,n,""))}}return n;case 0:return Uf(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Ar(o,n.pendingProps),U0(t,n,o,u,a);case 3:e:{if(Ae(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,af(t,n),yo(n,o,null,a);var y=n.memoizedState;if(o=y.cache,Oa(n,mn,o),o!==d.cache&&Qu(n,[mn],a,!0),xo(),o=y.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=L0(t,n,o,a);break e}else if(o!==u){u=Ti(Error(r(424)),n),ho(u),n=L0(t,n,o,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(rn=Ui(t.firstChild),Nn=n,It=!0,Na=null,Ci=!0,a=Am(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(xr(),o===u){n=oa(t,n,a);break e}On(t,n,o,a)}n=n.child}return n;case 26:return jl(t,n),t===null?(a=Yg(n.type,null,n.pendingProps,null))?n.memoizedState=a:It||(a=n.type,t=n.pendingProps,o=fc(me.current).createElement(a),o[at]=n,o[vt]=t,Bn(o,a,t),K(o),n.stateNode=o):n.memoizedState=Yg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Ge(n),t===null&&It&&(o=n.stateNode=Wg(n.type,n.pendingProps,me.current),Nn=n,Ci=!0,u=rn,ja(n.type)?(vh=u,rn=Ui(o.firstChild)):rn=u),On(t,n,n.pendingProps.children,a),jl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&It&&((u=o=rn)&&(o=pb(o,n.type,n.pendingProps,Ci),o!==null?(n.stateNode=o,Nn=n,rn=Ui(o.firstChild),Ci=!1,u=!0):u=!1),u||Pa(n)),Ge(n),u=n.type,d=n.pendingProps,y=t!==null?t.memoizedProps:null,o=d.children,hh(u,d)?o=null:y!==null&&hh(u,y)&&(n.flags|=32),n.memoizedState!==null&&(u=ff(t,n,Cy,null,null,a),Ho._currentValue=u),jl(t,n),On(t,n,o,a),n.child;case 6:return t===null&&It&&((t=a=rn)&&(a=mb(a,n.pendingProps,Ci),a!==null?(n.stateNode=a,Nn=n,rn=null,t=!0):t=!1),t||Pa(n)),null;case 13:return N0(t,n,a);case 4:return Ae(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=wr(n,null,o,a):On(t,n,o,a),n.child;case 11:return E0(t,n,n.type,n.pendingProps,a);case 7:return On(t,n,n.pendingProps,a),n.child;case 8:return On(t,n,n.pendingProps.children,a),n.child;case 12:return On(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Oa(n,n.type,o.value),On(t,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,br(n),u=Pn(u),o=o(u),n.flags|=1,On(t,n,o,a),n.child;case 14:return w0(t,n,n.type,n.pendingProps,a);case 15:return T0(t,n,n.type,n.pendingProps,a);case 19:return O0(t,n,a);case 31:return zy(t,n,a);case 22:return A0(t,n,a,n.pendingProps);case 24:return br(n),o=Pn(mn),t===null?(u=ef(),u===null&&(u=tn,d=Ju(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=a),u=d),n.memoizedState={parent:o,cache:u},nf(n),Oa(n,mn,u)):((t.lanes&a)!==0&&(af(t,n),yo(n,null,null,a),xo()),u=t.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Oa(n,mn,o)):(o=d.cache,Oa(n,mn,o),o!==u.cache&&Qu(n,[mn],a,!0))),On(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function la(t){t.flags|=4}function If(t,n,a,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(cg())t.flags|=8192;else throw Er=Nl,tf}else t.flags&=-16777217}function z0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Jg(n))if(cg())t.flags|=8192;else throw Er=Nl,tf}function Zl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?ot():536870912,t.lanes|=n,ms|=n)}function To(t,n){if(!It)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function sn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function Iy(t,n,a){var o=n.pendingProps;switch(Xu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(n),null;case 1:return sn(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),aa(mn),Re(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ns(n)?la(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ju())),sn(n),null;case 26:var u=n.type,d=n.memoizedState;return t===null?(la(n),d!==null?(sn(n),z0(n,d)):(sn(n),If(n,u,null,o,a))):d?d!==t.memoizedState?(la(n),sn(n),z0(n,d)):(sn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&la(n),sn(n),If(n,u,t,o,a)),null;case 27:if(xt(n),a=me.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&la(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return sn(n),null}t=V.current,ns(n)?gm(n):(t=Wg(u,o,a),n.stateNode=t,la(n))}return sn(n),null;case 5:if(xt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&la(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return sn(n),null}if(d=V.current,ns(n))gm(n);else{var y=fc(me.current);switch(d){case 1:d=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=y.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?y.createElement("select",{is:o.is}):y.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?y.createElement(u,{is:o.is}):y.createElement(u)}}d[at]=n,d[vt]=o;e:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)d.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break e;for(;y.sibling===null;){if(y.return===null||y.return===n)break e;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=d;e:switch(Bn(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&la(n)}}return sn(n),If(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&la(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=me.current,ns(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=Nn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[at]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Ng(t.nodeValue,a)),t||Pa(n,!0)}else t=fc(t).createTextNode(o),t[at]=n,n.stateNode=t}return sn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=ns(n),a!==null){if(t===null){if(!o)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[at]=n}else xr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),t=!1}else a=ju(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(vi(n),n):(vi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return sn(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=ns(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[at]=n}else xr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;sn(n),u=!1}else u=ju(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(vi(n),n):(vi(n),null)}return vi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Zl(n,n.updateQueue),sn(n),null);case 4:return Re(),t===null&&oh(n.stateNode.containerInfo),sn(n),null;case 10:return aa(n.type),sn(n),null;case 19:if(J(dn),o=n.memoizedState,o===null)return sn(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)To(o,!1);else{if(un!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=zl(t),d!==null){for(n.flags|=128,To(o,!1),t=d.updateQueue,n.updateQueue=t,Zl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)fm(a,t),a=a.sibling;return pe(dn,dn.current&1|2),It&&na(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&re()>tc&&(n.flags|=128,u=!0,To(o,!1),n.lanes=4194304)}else{if(!u)if(t=zl(d),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Zl(n,t),To(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!It)return sn(n),null}else 2*re()-o.renderingStartTime>tc&&a!==536870912&&(n.flags|=128,u=!0,To(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=re(),t.sibling=null,a=dn.current,pe(dn,u?a&1|2:a&1),It&&na(n,o.treeForkCount),t):(sn(n),null);case 22:case 23:return vi(n),lf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(sn(n),n.subtreeFlags&6&&(n.flags|=8192)):sn(n),a=n.updateQueue,a!==null&&Zl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&J(Sr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),aa(mn),sn(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function Hy(t,n){switch(Xu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return aa(mn),Re(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return xt(n),null;case 31:if(n.memoizedState!==null){if(vi(n),n.alternate===null)throw Error(r(340));xr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(vi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));xr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return J(dn),null;case 4:return Re(),null;case 10:return aa(n.type),null;case 22:case 23:return vi(n),lf(),t!==null&&J(Sr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return aa(mn),null;case 25:return null;default:return null}}function F0(t,n){switch(Xu(n),n.tag){case 3:aa(mn),Re();break;case 26:case 27:case 5:xt(n);break;case 4:Re();break;case 31:n.memoizedState!==null&&vi(n);break;case 13:vi(n);break;case 19:J(dn);break;case 10:aa(n.type);break;case 22:case 23:vi(n),lf(),t!==null&&J(Sr);break;case 24:aa(mn)}}function Ao(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var d=a.create,y=a.inst;o=d(),y.destroy=o}a=a.next}while(a!==u)}}catch(A){Kt(n,n.return,A)}}function ka(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&t)===t){var y=o.inst,A=y.destroy;if(A!==void 0){y.destroy=void 0,u=n;var G=a,le=A;try{le()}catch(be){Kt(u,G,be)}}}o=o.next}while(o!==d)}}catch(be){Kt(n,n.return,be)}}function I0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Cm(n,a)}catch(o){Kt(t,t.return,o)}}}function H0(t,n,a){a.props=Ar(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Kt(t,n,o)}}function Ro(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(u){Kt(t,n,u)}}function qi(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Kt(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Kt(t,n,u)}else a.current=null}function k0(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Kt(t,t.return,u)}}function Hf(t,n,a){try{var o=t.stateNode;lb(o,t.type,a,n),o[vt]=n}catch(u){Kt(t,t.return,u)}}function G0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ja(t.type)||t.tag===4}function kf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||G0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Gf(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=$i));else if(o!==4&&(o===27&&ja(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(Gf(t,n,a),t=t.sibling;t!==null;)Gf(t,n,a),t=t.sibling}function Ql(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&ja(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Ql(t,n,a),t=t.sibling;t!==null;)Ql(t,n,a),t=t.sibling}function V0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Bn(n,o,a),n[at]=t,n[vt]=a}catch(d){Kt(t,t.return,d)}}var ca=!1,_n=!1,Vf=!1,W0=typeof WeakSet=="function"?WeakSet:Set,An=null;function ky(t,n){if(t=t.containerInfo,uh=_c,t=nm(t),Ou(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{a.nodeType,d.nodeType}catch{a=null;break e}var y=0,A=-1,G=-1,le=0,be=0,Ee=t,he=null;t:for(;;){for(var ye;Ee!==a||u!==0&&Ee.nodeType!==3||(A=y+u),Ee!==d||o!==0&&Ee.nodeType!==3||(G=y+o),Ee.nodeType===3&&(y+=Ee.nodeValue.length),(ye=Ee.firstChild)!==null;)he=Ee,Ee=ye;for(;;){if(Ee===t)break t;if(he===a&&++le===u&&(A=y),he===d&&++be===o&&(G=y),(ye=Ee.nextSibling)!==null)break;Ee=he,he=Ee.parentNode}Ee=ye}a=A===-1||G===-1?null:{start:A,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(fh={focusedElem:t,selectionRange:a},_c=!1,An=n;An!==null;)if(n=An,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,An=t;else for(;An!==null;){switch(n=An,d=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,a=n,u=d.memoizedProps,d=d.memoizedState,o=a.stateNode;try{var Qe=Ar(a.type,u);t=o.getSnapshotBeforeUpdate(Qe,d),o.__reactInternalSnapshotBeforeUpdate=t}catch(mt){Kt(a,a.return,mt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)ph(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":ph(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=n.sibling,t!==null){t.return=n.return,An=t;break}An=n.return}}function q0(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:fa(t,a),o&4&&Ao(5,a);break;case 1:if(fa(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(y){Kt(a,a.return,y)}else{var u=Ar(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(y){Kt(a,a.return,y)}}o&64&&I0(a),o&512&&Ro(a,a.return);break;case 3:if(fa(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Cm(t,n)}catch(y){Kt(a,a.return,y)}}break;case 27:n===null&&o&4&&V0(a);case 26:case 5:fa(t,a),n===null&&o&4&&k0(a),o&512&&Ro(a,a.return);break;case 12:fa(t,a);break;case 31:fa(t,a),o&4&&j0(t,a);break;case 13:fa(t,a),o&4&&K0(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Zy.bind(null,a),gb(t,a))));break;case 22:if(o=a.memoizedState!==null||ca,!o){n=n!==null&&n.memoizedState!==null||_n,u=ca;var d=_n;ca=o,(_n=n)&&!d?ha(t,a,(a.subtreeFlags&8772)!==0):fa(t,a),ca=u,_n=d}break;case 30:break;default:fa(t,a)}}function X0(t){var n=t.alternate;n!==null&&(t.alternate=null,X0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ni(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var on=null,si=!1;function ua(t,n,a){for(a=a.child;a!==null;)Y0(t,n,a),a=a.sibling}function Y0(t,n,a){if(ze&&typeof ze.onCommitFiberUnmount=="function")try{ze.onCommitFiberUnmount(Ve,a)}catch{}switch(a.tag){case 26:_n||qi(a,n),ua(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:_n||qi(a,n);var o=on,u=si;ja(a.type)&&(on=a.stateNode,si=!1),ua(t,n,a),zo(a.stateNode),on=o,si=u;break;case 5:_n||qi(a,n);case 6:if(o=on,u=si,on=null,ua(t,n,a),on=o,si=u,on!==null)if(si)try{(on.nodeType===9?on.body:on.nodeName==="HTML"?on.ownerDocument.body:on).removeChild(a.stateNode)}catch(d){Kt(a,n,d)}else try{on.removeChild(a.stateNode)}catch(d){Kt(a,n,d)}break;case 18:on!==null&&(si?(t=on,Ig(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ms(t)):Ig(on,a.stateNode));break;case 4:o=on,u=si,on=a.stateNode.containerInfo,si=!0,ua(t,n,a),on=o,si=u;break;case 0:case 11:case 14:case 15:ka(2,a,n),_n||ka(4,a,n),ua(t,n,a);break;case 1:_n||(qi(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&H0(a,n,o)),ua(t,n,a);break;case 21:ua(t,n,a);break;case 22:_n=(o=_n)||a.memoizedState!==null,ua(t,n,a),_n=o;break;default:ua(t,n,a)}}function j0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ms(t)}catch(a){Kt(n,n.return,a)}}}function K0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ms(t)}catch(a){Kt(n,n.return,a)}}function Gy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new W0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new W0),n;default:throw Error(r(435,t.tag))}}function Jl(t,n){var a=Gy(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=Qy.bind(null,t,o);o.then(u,u)}})}function oi(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],d=t,y=n,A=y;e:for(;A!==null;){switch(A.tag){case 27:if(ja(A.type)){on=A.stateNode,si=!1;break e}break;case 5:on=A.stateNode,si=!1;break e;case 3:case 4:on=A.stateNode.containerInfo,si=!0;break e}A=A.return}if(on===null)throw Error(r(160));Y0(d,y,u),on=null,si=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Z0(n,t),n=n.sibling}var zi=null;function Z0(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:oi(n,t),li(t),o&4&&(ka(3,t,t.return),Ao(3,t),ka(5,t,t.return));break;case 1:oi(n,t),li(t),o&512&&(_n||a===null||qi(a,a.return)),o&64&&ca&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=zi;if(oi(n,t),li(t),o&512&&(_n||a===null||qi(a,a.return)),o&4){var d=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":d=u.getElementsByTagName("title")[0],(!d||d[di]||d[at]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(o),u.head.insertBefore(d,u.querySelector("head > title"))),Bn(d,o,a),d[at]=t,K(d),o=d;break e;case"link":var y=Zg("link","href",u).get(o+(a.href||""));if(y){for(var A=0;A<y.length;A++)if(d=y[A],d.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&d.getAttribute("rel")===(a.rel==null?null:a.rel)&&d.getAttribute("title")===(a.title==null?null:a.title)&&d.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){y.splice(A,1);break t}}d=u.createElement(o),Bn(d,o,a),u.head.appendChild(d);break;case"meta":if(y=Zg("meta","content",u).get(o+(a.content||""))){for(A=0;A<y.length;A++)if(d=y[A],d.getAttribute("content")===(a.content==null?null:""+a.content)&&d.getAttribute("name")===(a.name==null?null:a.name)&&d.getAttribute("property")===(a.property==null?null:a.property)&&d.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&d.getAttribute("charset")===(a.charSet==null?null:a.charSet)){y.splice(A,1);break t}}d=u.createElement(o),Bn(d,o,a),u.head.appendChild(d);break;default:throw Error(r(468,o))}d[at]=t,K(d),o=d}t.stateNode=o}else Qg(u,t.type,t.stateNode);else t.stateNode=Kg(u,o,t.memoizedProps);else d!==o?(d===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):d.count--,o===null?Qg(u,t.type,t.stateNode):Kg(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&Hf(t,t.memoizedProps,a.memoizedProps)}break;case 27:oi(n,t),li(t),o&512&&(_n||a===null||qi(a,a.return)),a!==null&&o&4&&Hf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(oi(n,t),li(t),o&512&&(_n||a===null||qi(a,a.return)),t.flags&32){u=t.stateNode;try{ai(u,"")}catch(Qe){Kt(t,t.return,Qe)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,Hf(t,u,a!==null?a.memoizedProps:u)),o&1024&&(Vf=!0);break;case 6:if(oi(n,t),li(t),o&4){if(t.stateNode===null)throw Error(r(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(Qe){Kt(t,t.return,Qe)}}break;case 3:if(pc=null,u=zi,zi=hc(n.containerInfo),oi(n,t),zi=u,li(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{Ms(n.containerInfo)}catch(Qe){Kt(t,t.return,Qe)}Vf&&(Vf=!1,Q0(t));break;case 4:o=zi,zi=hc(t.stateNode.containerInfo),oi(n,t),li(t),zi=o;break;case 12:oi(n,t),li(t);break;case 31:oi(n,t),li(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Jl(t,o)));break;case 13:oi(n,t),li(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ec=re()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Jl(t,o)));break;case 22:u=t.memoizedState!==null;var G=a!==null&&a.memoizedState!==null,le=ca,be=_n;if(ca=le||u,_n=be||G,oi(n,t),_n=be,ca=le,li(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||G||ca||_n||Rr(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){G=a=n;try{if(d=G.stateNode,u)y=d.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{A=G.stateNode;var Ee=G.memoizedProps.style,he=Ee!=null&&Ee.hasOwnProperty("display")?Ee.display:null;A.style.display=he==null||typeof he=="boolean"?"":(""+he).trim()}}catch(Qe){Kt(G,G.return,Qe)}}}else if(n.tag===6){if(a===null){G=n;try{G.stateNode.nodeValue=u?"":G.memoizedProps}catch(Qe){Kt(G,G.return,Qe)}}}else if(n.tag===18){if(a===null){G=n;try{var ye=G.stateNode;u?Hg(ye,!0):Hg(G.stateNode,!1)}catch(Qe){Kt(G,G.return,Qe)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Jl(t,a))));break;case 19:oi(n,t),li(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Jl(t,o)));break;case 30:break;case 21:break;default:oi(n,t),li(t)}}function li(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(G0(o)){a=o;break}o=o.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,d=kf(t);Ql(t,d,u);break;case 5:var y=a.stateNode;a.flags&32&&(ai(y,""),a.flags&=-33);var A=kf(t);Ql(t,A,y);break;case 3:case 4:var G=a.stateNode.containerInfo,le=kf(t);Gf(t,le,G);break;default:throw Error(r(161))}}catch(be){Kt(t,t.return,be)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Q0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Q0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function fa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)q0(t,n.alternate,n),n=n.sibling}function Rr(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:ka(4,n,n.return),Rr(n);break;case 1:qi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&H0(n,n.return,a),Rr(n);break;case 27:zo(n.stateNode);case 26:case 5:qi(n,n.return),Rr(n);break;case 22:n.memoizedState===null&&Rr(n);break;case 30:Rr(n);break;default:Rr(n)}t=t.sibling}}function ha(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,d=n,y=d.flags;switch(d.tag){case 0:case 11:case 15:ha(u,d,a),Ao(4,d);break;case 1:if(ha(u,d,a),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(le){Kt(o,o.return,le)}if(o=d,u=o.updateQueue,u!==null){var A=o.stateNode;try{var G=u.shared.hiddenCallbacks;if(G!==null)for(u.shared.hiddenCallbacks=null,u=0;u<G.length;u++)Rm(G[u],A)}catch(le){Kt(o,o.return,le)}}a&&y&64&&I0(d),Ro(d,d.return);break;case 27:V0(d);case 26:case 5:ha(u,d,a),a&&o===null&&y&4&&k0(d),Ro(d,d.return);break;case 12:ha(u,d,a);break;case 31:ha(u,d,a),a&&y&4&&j0(u,d);break;case 13:ha(u,d,a),a&&y&4&&K0(u,d);break;case 22:d.memoizedState===null&&ha(u,d,a),Ro(d,d.return);break;case 30:break;default:ha(u,d,a)}n=n.sibling}}function Wf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&po(a))}function qf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&po(t))}function Fi(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)J0(t,n,a,o),n=n.sibling}function J0(t,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Fi(t,n,a,o),u&2048&&Ao(9,n);break;case 1:Fi(t,n,a,o);break;case 3:Fi(t,n,a,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&po(t)));break;case 12:if(u&2048){Fi(t,n,a,o),t=n.stateNode;try{var d=n.memoizedProps,y=d.id,A=d.onPostCommit;typeof A=="function"&&A(y,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(G){Kt(n,n.return,G)}}else Fi(t,n,a,o);break;case 31:Fi(t,n,a,o);break;case 13:Fi(t,n,a,o);break;case 23:break;case 22:d=n.stateNode,y=n.alternate,n.memoizedState!==null?d._visibility&2?Fi(t,n,a,o):Co(t,n):d._visibility&2?Fi(t,n,a,o):(d._visibility|=2,hs(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Wf(y,n);break;case 24:Fi(t,n,a,o),u&2048&&qf(n.alternate,n);break;default:Fi(t,n,a,o)}}function hs(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,y=n,A=a,G=o,le=y.flags;switch(y.tag){case 0:case 11:case 15:hs(d,y,A,G,u),Ao(8,y);break;case 23:break;case 22:var be=y.stateNode;y.memoizedState!==null?be._visibility&2?hs(d,y,A,G,u):Co(d,y):(be._visibility|=2,hs(d,y,A,G,u)),u&&le&2048&&Wf(y.alternate,y);break;case 24:hs(d,y,A,G,u),u&&le&2048&&qf(y.alternate,y);break;default:hs(d,y,A,G,u)}n=n.sibling}}function Co(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:Co(a,o),u&2048&&Wf(o.alternate,o);break;case 24:Co(a,o),u&2048&&qf(o.alternate,o);break;default:Co(a,o)}n=n.sibling}}var Do=8192;function ds(t,n,a){if(t.subtreeFlags&Do)for(t=t.child;t!==null;)$0(t,n,a),t=t.sibling}function $0(t,n,a){switch(t.tag){case 26:ds(t,n,a),t.flags&Do&&t.memoizedState!==null&&Rb(a,zi,t.memoizedState,t.memoizedProps);break;case 5:ds(t,n,a);break;case 3:case 4:var o=zi;zi=hc(t.stateNode.containerInfo),ds(t,n,a),zi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Do,Do=16777216,ds(t,n,a),Do=o):ds(t,n,a));break;default:ds(t,n,a)}}function eg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Uo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];An=o,ng(o,t)}eg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)tg(t),t=t.sibling}function tg(t){switch(t.tag){case 0:case 11:case 15:Uo(t),t.flags&2048&&ka(9,t,t.return);break;case 3:Uo(t);break;case 12:Uo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,$l(t)):Uo(t);break;default:Uo(t)}}function $l(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];An=o,ng(o,t)}eg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ka(8,n,n.return),$l(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,$l(n));break;default:$l(n)}t=t.sibling}}function ng(t,n){for(;An!==null;){var a=An;switch(a.tag){case 0:case 11:case 15:ka(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:po(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,An=o;else e:for(a=t;An!==null;){o=An;var u=o.sibling,d=o.return;if(X0(o),o===a){An=null;break e}if(u!==null){u.return=d,An=u;break e}An=d}}}var Vy={getCacheForType:function(t){var n=Pn(mn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Pn(mn).controller.signal}},Wy=typeof WeakMap=="function"?WeakMap:Map,Yt=0,tn=null,Ut=null,Nt=0,jt=0,_i=null,Ga=!1,ps=!1,Xf=!1,da=0,un=0,Va=0,Cr=0,Yf=0,xi=0,ms=0,Lo=null,ci=null,jf=!1,ec=0,ig=0,tc=1/0,nc=null,Wa=null,Mn=0,qa=null,gs=null,pa=0,Kf=0,Zf=null,ag=null,No=0,Qf=null;function yi(){return(Yt&2)!==0&&Nt!==0?Nt&-Nt:U.T!==null?ih():Da()}function rg(){if(xi===0)if((Nt&536870912)===0||It){var t=xe;xe<<=1,(xe&3932160)===0&&(xe=262144),xi=t}else xi=536870912;return t=gi.current,t!==null&&(t.flags|=32),xi}function ui(t,n,a){(t===tn&&(jt===2||jt===9)||t.cancelPendingCommit!==null)&&(vs(t,0),Xa(t,Nt,xi,!1)),it(t,a),((Yt&2)===0||t!==tn)&&(t===tn&&((Yt&2)===0&&(Cr|=a),un===4&&Xa(t,Nt,xi,!1)),Xi(t))}function sg(t,n,a){if((Yt&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||De(t,n),u=o?Yy(t,n):$f(t,n,!0),d=o;do{if(u===0){ps&&!o&&Xa(t,n,0,!1);break}else{if(a=t.current.alternate,d&&!qy(a)){u=$f(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;e:{var A=t;u=Lo;var G=A.current.memoizedState.isDehydrated;if(G&&(vs(A,y).flags|=256),y=$f(A,y,!1),y!==2){if(Xf&&!G){A.errorRecoveryDisabledLanes|=d,Cr|=d,u=4;break e}d=ci,ci=u,d!==null&&(ci===null?ci=d:ci.push.apply(ci,d))}u=y}if(d=!1,u!==2)continue}}if(u===1){vs(t,0),Xa(t,n,0,!0);break}e:{switch(o=t,d=u,d){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Xa(o,n,xi,!Ga);break e;case 2:ci=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=ec+300-re(),10<u)){if(Xa(o,n,xi,!Ga),Ie(o,0,!0)!==0)break e;pa=n,o.timeoutHandle=zg(og.bind(null,o,a,ci,nc,jf,n,xi,Cr,ms,Ga,d,"Throttled",-0,0),u);break e}og(o,a,ci,nc,jf,n,xi,Cr,ms,Ga,d,null,-0,0)}}break}while(!0);Xi(t)}function og(t,n,a,o,u,d,y,A,G,le,be,Ee,he,ye){if(t.timeoutHandle=-1,Ee=n.subtreeFlags,Ee&8192||(Ee&16785408)===16785408){Ee={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$i},$0(n,d,Ee);var Qe=(d&62914560)===d?ec-re():(d&4194048)===d?ig-re():0;if(Qe=Cb(Ee,Qe),Qe!==null){pa=d,t.cancelPendingCommit=Qe(mg.bind(null,t,n,d,a,o,u,y,A,G,be,Ee,null,he,ye)),Xa(t,d,y,!le);return}}mg(t,n,d,a,o,u,y,A,G)}function qy(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],d=u.getSnapshot;u=u.value;try{if(!pi(d(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Xa(t,n,a,o){n&=~Yf,n&=~Cr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var d=31-Ke(u),y=1<<d;o[d]=-1,u&=~y}a!==0&&nn(t,a,n)}function ic(){return(Yt&6)===0?(Po(0),!1):!0}function Jf(){if(Ut!==null){if(jt===0)var t=Ut.return;else t=Ut,ia=yr=null,pf(t),os=null,go=0,t=Ut;for(;t!==null;)F0(t.alternate,t),t=t.return;Ut=null}}function vs(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,fb(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),pa=0,Jf(),tn=t,Ut=a=ta(t.current,null),Nt=n,jt=0,_i=null,Ga=!1,ps=De(t,n),Xf=!1,ms=xi=Yf=Cr=Va=un=0,ci=Lo=null,jf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-Ke(o),d=1<<u;n|=t[u],o&=~d}return da=n,El(),a}function lg(t,n){Mt=null,U.H=Eo,n===ss||n===Ll?(n=Em(),jt=3):n===tf?(n=Em(),jt=4):jt=n===Df?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,_i=n,Ut===null&&(un=1,Xl(t,Ti(n,t.current)))}function cg(){var t=gi.current;return t===null?!0:(Nt&4194048)===Nt?Di===null:(Nt&62914560)===Nt||(Nt&536870912)!==0?t===Di:!1}function ug(){var t=U.H;return U.H=Eo,t===null?Eo:t}function fg(){var t=U.A;return U.A=Vy,t}function ac(){un=4,Ga||(Nt&4194048)!==Nt&&gi.current!==null||(ps=!0),(Va&134217727)===0&&(Cr&134217727)===0||tn===null||Xa(tn,Nt,xi,!1)}function $f(t,n,a){var o=Yt;Yt|=2;var u=ug(),d=fg();(tn!==t||Nt!==n)&&(nc=null,vs(t,n)),n=!1;var y=un;e:do try{if(jt!==0&&Ut!==null){var A=Ut,G=_i;switch(jt){case 8:Jf(),y=6;break e;case 3:case 2:case 9:case 6:gi.current===null&&(n=!0);var le=jt;if(jt=0,_i=null,_s(t,A,G,le),a&&ps){y=0;break e}break;default:le=jt,jt=0,_i=null,_s(t,A,G,le)}}Xy(),y=un;break}catch(be){lg(t,be)}while(!0);return n&&t.shellSuspendCounter++,ia=yr=null,Yt=o,U.H=u,U.A=d,Ut===null&&(tn=null,Nt=0,El()),y}function Xy(){for(;Ut!==null;)hg(Ut)}function Yy(t,n){var a=Yt;Yt|=2;var o=ug(),u=fg();tn!==t||Nt!==n?(nc=null,tc=re()+500,vs(t,n)):ps=De(t,n);e:do try{if(jt!==0&&Ut!==null){n=Ut;var d=_i;t:switch(jt){case 1:jt=0,_i=null,_s(t,n,d,1);break;case 2:case 9:if(Sm(d)){jt=0,_i=null,dg(n);break}n=function(){jt!==2&&jt!==9||tn!==t||(jt=7),Xi(t)},d.then(n,n);break e;case 3:jt=7;break e;case 4:jt=5;break e;case 7:Sm(d)?(jt=0,_i=null,dg(n)):(jt=0,_i=null,_s(t,n,d,7));break;case 5:var y=null;switch(Ut.tag){case 26:y=Ut.memoizedState;case 5:case 27:var A=Ut;if(y?Jg(y):A.stateNode.complete){jt=0,_i=null;var G=A.sibling;if(G!==null)Ut=G;else{var le=A.return;le!==null?(Ut=le,rc(le)):Ut=null}break t}}jt=0,_i=null,_s(t,n,d,5);break;case 6:jt=0,_i=null,_s(t,n,d,6);break;case 8:Jf(),un=6;break e;default:throw Error(r(462))}}jy();break}catch(be){lg(t,be)}while(!0);return ia=yr=null,U.H=o,U.A=u,Yt=a,Ut!==null?0:(tn=null,Nt=0,El(),un)}function jy(){for(;Ut!==null&&!w();)hg(Ut)}function hg(t){var n=B0(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?rc(t):Ut=n}function dg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=D0(a,n,n.pendingProps,n.type,void 0,Nt);break;case 11:n=D0(a,n,n.pendingProps,n.type.render,n.ref,Nt);break;case 5:pf(n);default:F0(a,n),n=Ut=fm(n,da),n=B0(a,n,da)}t.memoizedProps=t.pendingProps,n===null?rc(t):Ut=n}function _s(t,n,a,o){ia=yr=null,pf(n),os=null,go=0;var u=n.return;try{if(By(t,u,n,a,Nt)){un=1,Xl(t,Ti(a,t.current)),Ut=null;return}}catch(d){if(u!==null)throw Ut=u,d;un=1,Xl(t,Ti(a,t.current)),Ut=null;return}n.flags&32768?(It||o===1?t=!0:ps||(Nt&536870912)!==0?t=!1:(Ga=t=!0,(o===2||o===9||o===3||o===6)&&(o=gi.current,o!==null&&o.tag===13&&(o.flags|=16384))),pg(n,t)):rc(n)}function rc(t){var n=t;do{if((n.flags&32768)!==0){pg(n,Ga);return}t=n.return;var a=Iy(n.alternate,n,da);if(a!==null){Ut=a;return}if(n=n.sibling,n!==null){Ut=n;return}Ut=n=t}while(n!==null);un===0&&(un=5)}function pg(t,n){do{var a=Hy(t.alternate,t);if(a!==null){a.flags&=32767,Ut=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ut=t;return}Ut=t=a}while(t!==null);un=6,Ut=null}function mg(t,n,a,o,u,d,y,A,G){t.cancelPendingCommit=null;do sc();while(Mn!==0);if((Yt&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));if(d=n.lanes|n.childLanes,d|=Hu,Ct(t,a,d,y,A,G),t===tn&&(Ut=tn=null,Nt=0),gs=n,qa=t,pa=a,Kf=d,Zf=u,ag=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Jy(Ue,function(){return yg(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=U.T,U.T=null,u=z.p,z.p=2,y=Yt,Yt|=4;try{ky(t,n,a)}finally{Yt=y,z.p=u,U.T=o}}Mn=1,gg(),vg(),_g()}}function gg(){if(Mn===1){Mn=0;var t=qa,n=gs,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=U.T,U.T=null;var o=z.p;z.p=2;var u=Yt;Yt|=4;try{Z0(n,t);var d=fh,y=nm(t.containerInfo),A=d.focusedElem,G=d.selectionRange;if(y!==A&&A&&A.ownerDocument&&tm(A.ownerDocument.documentElement,A)){if(G!==null&&Ou(A)){var le=G.start,be=G.end;if(be===void 0&&(be=le),"selectionStart"in A)A.selectionStart=le,A.selectionEnd=Math.min(be,A.value.length);else{var Ee=A.ownerDocument||document,he=Ee&&Ee.defaultView||window;if(he.getSelection){var ye=he.getSelection(),Qe=A.textContent.length,mt=Math.min(G.start,Qe),$t=G.end===void 0?mt:Math.min(G.end,Qe);!ye.extend&&mt>$t&&(y=$t,$t=mt,mt=y);var ee=em(A,mt),j=em(A,$t);if(ee&&j&&(ye.rangeCount!==1||ye.anchorNode!==ee.node||ye.anchorOffset!==ee.offset||ye.focusNode!==j.node||ye.focusOffset!==j.offset)){var oe=Ee.createRange();oe.setStart(ee.node,ee.offset),ye.removeAllRanges(),mt>$t?(ye.addRange(oe),ye.extend(j.node,j.offset)):(oe.setEnd(j.node,j.offset),ye.addRange(oe))}}}}for(Ee=[],ye=A;ye=ye.parentNode;)ye.nodeType===1&&Ee.push({element:ye,left:ye.scrollLeft,top:ye.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<Ee.length;A++){var Me=Ee[A];Me.element.scrollLeft=Me.left,Me.element.scrollTop=Me.top}}_c=!!uh,fh=uh=null}finally{Yt=u,z.p=o,U.T=a}}t.current=n,Mn=2}}function vg(){if(Mn===2){Mn=0;var t=qa,n=gs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=U.T,U.T=null;var o=z.p;z.p=2;var u=Yt;Yt|=4;try{q0(t,n.alternate,n)}finally{Yt=u,z.p=o,U.T=a}}Mn=3}}function _g(){if(Mn===4||Mn===3){Mn=0,X();var t=qa,n=gs,a=pa,o=ag;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?Mn=5:(Mn=0,gs=qa=null,xg(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Wa=null),Ji(a),n=n.stateNode,ze&&typeof ze.onCommitFiberRoot=="function")try{ze.onCommitFiberRoot(Ve,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=U.T,u=z.p,z.p=2,U.T=null;try{for(var d=t.onRecoverableError,y=0;y<o.length;y++){var A=o[y];d(A.value,{componentStack:A.stack})}}finally{U.T=n,z.p=u}}(pa&3)!==0&&sc(),Xi(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===Qf?No++:(No=0,Qf=t):No=0,Po(0)}}function xg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,po(n)))}function sc(){return gg(),vg(),_g(),yg()}function yg(){if(Mn!==5)return!1;var t=qa,n=Kf;Kf=0;var a=Ji(pa),o=U.T,u=z.p;try{z.p=32>a?32:a,U.T=null,a=Zf,Zf=null;var d=qa,y=pa;if(Mn=0,gs=qa=null,pa=0,(Yt&6)!==0)throw Error(r(331));var A=Yt;if(Yt|=4,tg(d.current),J0(d,d.current,y,a),Yt=A,Po(0,!1),ze&&typeof ze.onPostCommitFiberRoot=="function")try{ze.onPostCommitFiberRoot(Ve,d)}catch{}return!0}finally{z.p=u,U.T=o,xg(t,n)}}function bg(t,n,a){n=Ti(a,n),n=Cf(t.stateNode,n,2),t=Fa(t,n,2),t!==null&&(it(t,2),Xi(t))}function Kt(t,n,a){if(t.tag===3)bg(t,t,a);else for(;n!==null;){if(n.tag===3){bg(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Wa===null||!Wa.has(o))){t=Ti(a,t),a=S0(2),o=Fa(n,a,2),o!==null&&(M0(a,o,n,t),it(o,2),Xi(o));break}}n=n.return}}function eh(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Wy;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Xf=!0,u.add(a),t=Ky.bind(null,t,n,a),n.then(t,t))}function Ky(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,tn===t&&(Nt&a)===a&&(un===4||un===3&&(Nt&62914560)===Nt&&300>re()-ec?(Yt&2)===0&&vs(t,0):Yf|=a,ms===Nt&&(ms=0)),Xi(t)}function Sg(t,n){n===0&&(n=ot()),t=vr(t,n),t!==null&&(it(t,n),Xi(t))}function Zy(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Sg(t,a)}function Qy(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),Sg(t,a)}function Jy(t,n){return Ze(t,n)}var oc=null,xs=null,th=!1,lc=!1,nh=!1,Ya=0;function Xi(t){t!==xs&&t.next===null&&(xs===null?oc=xs=t:xs=xs.next=t),lc=!0,th||(th=!0,eb())}function Po(t,n){if(!nh&&lc){nh=!0;do for(var a=!1,o=oc;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var y=o.suspendedLanes,A=o.pingedLanes;d=(1<<31-Ke(42|t)+1)-1,d&=u&~(y&~A),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,Tg(o,d))}else d=Nt,d=Ie(o,o===tn?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||De(o,d)||(a=!0,Tg(o,d));o=o.next}while(a);nh=!1}}function $y(){Mg()}function Mg(){lc=th=!1;var t=0;Ya!==0&&ub()&&(t=Ya);for(var n=re(),a=null,o=oc;o!==null;){var u=o.next,d=Eg(o,n);d===0?(o.next=null,a===null?oc=u:a.next=u,u===null&&(xs=a)):(a=o,(t!==0||(d&3)!==0)&&(lc=!0)),o=u}Mn!==0&&Mn!==5||Po(t),Ya!==0&&(Ya=0)}function Eg(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var y=31-Ke(d),A=1<<y,G=u[y];G===-1?((A&a)===0||(A&o)!==0)&&(u[y]=st(A,n)):G<=n&&(t.expiredLanes|=A),d&=~A}if(n=tn,a=Nt,a=Ie(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(jt===2||jt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&O(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||De(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&O(o),Ji(a)){case 2:case 8:a=Ne;break;case 32:a=Ue;break;case 268435456:a=ut;break;default:a=Ue}return o=wg.bind(null,t),a=Ze(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&O(o),t.callbackPriority=2,t.callbackNode=null,2}function wg(t,n){if(Mn!==0&&Mn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(sc()&&t.callbackNode!==a)return null;var o=Nt;return o=Ie(t,t===tn?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(sg(t,o,n),Eg(t,re()),t.callbackNode!=null&&t.callbackNode===a?wg.bind(null,t):null)}function Tg(t,n){if(sc())return null;sg(t,n,!0)}function eb(){hb(function(){(Yt&6)!==0?Ze(_e,$y):Mg()})}function ih(){if(Ya===0){var t=as;t===0&&(t=Be,Be<<=1,(Be&261888)===0&&(Be=256)),Ya=t}return Ya}function Ag(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:gl(""+t)}function Rg(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function tb(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var d=Ag((u[vt]||null).action),y=o.submitter;y&&(n=(n=y[vt]||null)?Ag(n.formAction):y.getAttribute("formAction"),n!==null&&(d=n,y=null));var A=new yl("action","action",null,o,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ya!==0){var G=y?Rg(u,y):new FormData(u);Mf(a,{pending:!0,data:G,method:u.method,action:d},null,G)}}else typeof d=="function"&&(A.preventDefault(),G=y?Rg(u,y):new FormData(u),Mf(a,{pending:!0,data:G,method:u.method,action:d},d,G))},currentTarget:u}]})}}for(var ah=0;ah<Iu.length;ah++){var rh=Iu[ah],nb=rh.toLowerCase(),ib=rh[0].toUpperCase()+rh.slice(1);Bi(nb,"on"+ib)}Bi(rm,"onAnimationEnd"),Bi(sm,"onAnimationIteration"),Bi(om,"onAnimationStart"),Bi("dblclick","onDoubleClick"),Bi("focusin","onFocus"),Bi("focusout","onBlur"),Bi(xy,"onTransitionRun"),Bi(yy,"onTransitionStart"),Bi(by,"onTransitionCancel"),Bi(lm,"onTransitionEnd"),We("onMouseEnter",["mouseout","mouseover"]),We("onMouseLeave",["mouseout","mouseover"]),We("onPointerEnter",["pointerout","pointerover"]),We("onPointerLeave",["pointerout","pointerover"]),ke("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ke("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ke("onBeforeInput",["compositionend","keypress","textInput","paste"]),ke("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ke("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ke("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ab=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Oo));function Cg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var y=o.length-1;0<=y;y--){var A=o[y],G=A.instance,le=A.currentTarget;if(A=A.listener,G!==d&&u.isPropagationStopped())break e;d=A,u.currentTarget=le;try{d(u)}catch(be){Ml(be)}u.currentTarget=null,d=G}else for(y=0;y<o.length;y++){if(A=o[y],G=A.instance,le=A.currentTarget,A=A.listener,G!==d&&u.isPropagationStopped())break e;d=A,u.currentTarget=le;try{d(u)}catch(be){Ml(be)}u.currentTarget=null,d=G}}}}function Lt(t,n){var a=n[$e];a===void 0&&(a=n[$e]=new Set);var o=t+"__bubble";a.has(o)||(Dg(n,t,2,!1),a.add(o))}function sh(t,n,a){var o=0;n&&(o|=4),Dg(a,t,o,n)}var cc="_reactListening"+Math.random().toString(36).slice(2);function oh(t){if(!t[cc]){t[cc]=!0,Ce.forEach(function(a){a!=="selectionchange"&&(ab.has(a)||sh(a,!1,t),sh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[cc]||(n[cc]=!0,sh("selectionchange",!1,n))}}function Dg(t,n,a,o){switch(rv(n)){case 2:var u=Lb;break;case 8:u=Nb;break;default:u=Sh}a=u.bind(null,n,a,t),u=void 0,!Tu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function lh(t,n,a,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var A=o.stateNode.containerInfo;if(A===u)break;if(y===4)for(y=o.return;y!==null;){var G=y.tag;if((G===3||G===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;A!==null;){if(y=R(A),y===null)return;if(G=y.tag,G===5||G===6||G===26||G===27){o=d=y;continue e}A=A.parentNode}}o=o.return}Op(function(){var le=d,be=Eu(a),Ee=[];e:{var he=cm.get(t);if(he!==void 0){var ye=yl,Qe=t;switch(t){case"keypress":if(_l(a)===0)break e;case"keydown":case"keyup":ye=Qx;break;case"focusin":Qe="focus",ye=Du;break;case"focusout":Qe="blur",ye=Du;break;case"beforeblur":case"afterblur":ye=Du;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ye=Fp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ye=Ix;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ye=ey;break;case rm:case sm:case om:ye=Gx;break;case lm:ye=ny;break;case"scroll":case"scrollend":ye=zx;break;case"wheel":ye=ay;break;case"copy":case"cut":case"paste":ye=Wx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ye=Hp;break;case"toggle":case"beforetoggle":ye=sy}var mt=(n&4)!==0,$t=!mt&&(t==="scroll"||t==="scrollend"),ee=mt?he!==null?he+"Capture":null:he;mt=[];for(var j=le,oe;j!==null;){var Me=j;if(oe=Me.stateNode,Me=Me.tag,Me!==5&&Me!==26&&Me!==27||oe===null||ee===null||(Me=no(j,ee),Me!=null&&mt.push(Bo(j,Me,oe))),$t)break;j=j.return}0<mt.length&&(he=new ye(he,Qe,null,a,be),Ee.push({event:he,listeners:mt}))}}if((n&7)===0){e:{if(he=t==="mouseover"||t==="pointerover",ye=t==="mouseout"||t==="pointerout",he&&a!==Mu&&(Qe=a.relatedTarget||a.fromElement)&&(R(Qe)||Qe[Dt]))break e;if((ye||he)&&(he=be.window===be?be:(he=be.ownerDocument)?he.defaultView||he.parentWindow:window,ye?(Qe=a.relatedTarget||a.toElement,ye=le,Qe=Qe?R(Qe):null,Qe!==null&&($t=c(Qe),mt=Qe.tag,Qe!==$t||mt!==5&&mt!==27&&mt!==6)&&(Qe=null)):(ye=null,Qe=le),ye!==Qe)){if(mt=Fp,Me="onMouseLeave",ee="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(mt=Hp,Me="onPointerLeave",ee="onPointerEnter",j="pointer"),$t=ye==null?he:fe(ye),oe=Qe==null?he:fe(Qe),he=new mt(Me,j+"leave",ye,a,be),he.target=$t,he.relatedTarget=oe,Me=null,R(be)===le&&(mt=new mt(ee,j+"enter",Qe,a,be),mt.target=oe,mt.relatedTarget=$t,Me=mt),$t=Me,ye&&Qe)t:{for(mt=rb,ee=ye,j=Qe,oe=0,Me=ee;Me;Me=mt(Me))oe++;Me=0;for(var ct=j;ct;ct=mt(ct))Me++;for(;0<oe-Me;)ee=mt(ee),oe--;for(;0<Me-oe;)j=mt(j),Me--;for(;oe--;){if(ee===j||j!==null&&ee===j.alternate){mt=ee;break t}ee=mt(ee),j=mt(j)}mt=null}else mt=null;ye!==null&&Ug(Ee,he,ye,mt,!1),Qe!==null&&$t!==null&&Ug(Ee,$t,Qe,mt,!0)}}e:{if(he=le?fe(le):window,ye=he.nodeName&&he.nodeName.toLowerCase(),ye==="select"||ye==="input"&&he.type==="file")var Vt=jp;else if(Xp(he))if(Kp)Vt=gy;else{Vt=py;var et=dy}else ye=he.nodeName,!ye||ye.toLowerCase()!=="input"||he.type!=="checkbox"&&he.type!=="radio"?le&&Su(le.elementType)&&(Vt=jp):Vt=my;if(Vt&&(Vt=Vt(t,le))){Yp(Ee,Vt,a,be);break e}et&&et(t,he,le),t==="focusout"&&le&&he.type==="number"&&le.memoizedProps.value!=null&&Fn(he,"number",he.value)}switch(et=le?fe(le):window,t){case"focusin":(Xp(et)||et.contentEditable==="true")&&(Zr=et,Bu=le,uo=null);break;case"focusout":uo=Bu=Zr=null;break;case"mousedown":zu=!0;break;case"contextmenu":case"mouseup":case"dragend":zu=!1,im(Ee,a,be);break;case"selectionchange":if(_y)break;case"keydown":case"keyup":im(Ee,a,be)}var Et;if(Lu)e:{switch(t){case"compositionstart":var Pt="onCompositionStart";break e;case"compositionend":Pt="onCompositionEnd";break e;case"compositionupdate":Pt="onCompositionUpdate";break e}Pt=void 0}else Kr?Wp(t,a)&&(Pt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(Pt="onCompositionStart");Pt&&(kp&&a.locale!=="ko"&&(Kr||Pt!=="onCompositionStart"?Pt==="onCompositionEnd"&&Kr&&(Et=Bp()):(Ua=be,Au="value"in Ua?Ua.value:Ua.textContent,Kr=!0)),et=uc(le,Pt),0<et.length&&(Pt=new Ip(Pt,t,null,a,be),Ee.push({event:Pt,listeners:et}),Et?Pt.data=Et:(Et=qp(a),Et!==null&&(Pt.data=Et)))),(Et=ly?cy(t,a):uy(t,a))&&(Pt=uc(le,"onBeforeInput"),0<Pt.length&&(et=new Ip("onBeforeInput","beforeinput",null,a,be),Ee.push({event:et,listeners:Pt}),et.data=Et)),tb(Ee,t,le,a,be)}Cg(Ee,n)})}function Bo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function uc(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=no(t,a),u!=null&&o.unshift(Bo(t,u,d)),u=no(t,n),u!=null&&o.push(Bo(t,u,d))),t.tag===3)return o;t=t.return}return[]}function rb(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ug(t,n,a,o,u){for(var d=n._reactName,y=[];a!==null&&a!==o;){var A=a,G=A.alternate,le=A.stateNode;if(A=A.tag,G!==null&&G===o)break;A!==5&&A!==26&&A!==27||le===null||(G=le,u?(le=no(a,d),le!=null&&y.unshift(Bo(a,le,G))):u||(le=no(a,d),le!=null&&y.push(Bo(a,le,G)))),a=a.return}y.length!==0&&t.push({event:n,listeners:y})}var sb=/\r\n?/g,ob=/\u0000|\uFFFD/g;function Lg(t){return(typeof t=="string"?t:""+t).replace(sb,`
`).replace(ob,"")}function Ng(t,n){return n=Lg(n),Lg(t)===n}function Jt(t,n,a,o,u,d){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||ai(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&ai(t,""+o);break;case"className":an(t,"class",o);break;case"tabIndex":an(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":an(t,a,o);break;case"style":Np(t,o,d);break;case"data":if(n!=="object"){an(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=gl(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(n!=="input"&&Jt(t,n,"name",u.name,u,null),Jt(t,n,"formEncType",u.formEncType,u,null),Jt(t,n,"formMethod",u.formMethod,u,null),Jt(t,n,"formTarget",u.formTarget,u,null)):(Jt(t,n,"encType",u.encType,u,null),Jt(t,n,"method",u.method,u,null),Jt(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=gl(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=$i);break;case"onScroll":o!=null&&Lt("scroll",t);break;case"onScrollEnd":o!=null&&Lt("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=gl(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":Lt("beforetoggle",t),Lt("toggle",t),Ft(t,"popover",o);break;case"xlinkActuate":Gt(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Gt(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Gt(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Gt(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Gt(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Gt(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Gt(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Gt(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Gt(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Ft(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Ox.get(a)||a,Ft(t,a,o))}}function ch(t,n,a,o,u,d){switch(a){case"style":Np(t,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"children":typeof o=="string"?ai(t,o):(typeof o=="number"||typeof o=="bigint")&&ai(t,""+o);break;case"onScroll":o!=null&&Lt("scroll",t);break;case"onScrollEnd":o!=null&&Lt("scrollend",t);break;case"onClick":o!=null&&(t.onclick=$i);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!He.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),d=t[vt]||null,d=d!=null?d[a]:null,typeof d=="function"&&t.removeEventListener(n,d,u),typeof o=="function")){typeof d!="function"&&d!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,u);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):Ft(t,a,o)}}}function Bn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Lt("error",t),Lt("load",t);var o=!1,u=!1,d;for(d in a)if(a.hasOwnProperty(d)){var y=a[d];if(y!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Jt(t,n,d,y,a,null)}}u&&Jt(t,n,"srcSet",a.srcSet,a,null),o&&Jt(t,n,"src",a.src,a,null);return;case"input":Lt("invalid",t);var A=d=y=u=null,G=null,le=null;for(o in a)if(a.hasOwnProperty(o)){var be=a[o];if(be!=null)switch(o){case"name":u=be;break;case"type":y=be;break;case"checked":G=be;break;case"defaultChecked":le=be;break;case"value":d=be;break;case"defaultValue":A=be;break;case"children":case"dangerouslySetInnerHTML":if(be!=null)throw Error(r(137,n));break;default:Jt(t,n,o,be,a,null)}}Xn(t,d,A,G,le,y,u,!1);return;case"select":Lt("invalid",t),o=y=d=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":d=A;break;case"defaultValue":y=A;break;case"multiple":o=A;default:Jt(t,n,u,A,a,null)}n=d,a=y,t.multiple=!!o,n!=null?ln(t,!!o,n,!1):a!=null&&ln(t,!!o,a,!0);return;case"textarea":Lt("invalid",t),d=u=o=null;for(y in a)if(a.hasOwnProperty(y)&&(A=a[y],A!=null))switch(y){case"value":o=A;break;case"defaultValue":u=A;break;case"children":d=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:Jt(t,n,y,A,a,null)}Xr(t,o,u,d);return;case"option":for(G in a)if(a.hasOwnProperty(G)&&(o=a[G],o!=null))switch(G){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Jt(t,n,G,o,a,null)}return;case"dialog":Lt("beforetoggle",t),Lt("toggle",t),Lt("cancel",t),Lt("close",t);break;case"iframe":case"object":Lt("load",t);break;case"video":case"audio":for(o=0;o<Oo.length;o++)Lt(Oo[o],t);break;case"image":Lt("error",t),Lt("load",t);break;case"details":Lt("toggle",t);break;case"embed":case"source":case"link":Lt("error",t),Lt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(le in a)if(a.hasOwnProperty(le)&&(o=a[le],o!=null))switch(le){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Jt(t,n,le,o,a,null)}return;default:if(Su(n)){for(be in a)a.hasOwnProperty(be)&&(o=a[be],o!==void 0&&ch(t,n,be,o,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(o=a[A],o!=null&&Jt(t,n,A,o,a,null))}function lb(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,y=null,A=null,G=null,le=null,be=null;for(ye in a){var Ee=a[ye];if(a.hasOwnProperty(ye)&&Ee!=null)switch(ye){case"checked":break;case"value":break;case"defaultValue":G=Ee;default:o.hasOwnProperty(ye)||Jt(t,n,ye,null,o,Ee)}}for(var he in o){var ye=o[he];if(Ee=a[he],o.hasOwnProperty(he)&&(ye!=null||Ee!=null))switch(he){case"type":d=ye;break;case"name":u=ye;break;case"checked":le=ye;break;case"defaultChecked":be=ye;break;case"value":y=ye;break;case"defaultValue":A=ye;break;case"children":case"dangerouslySetInnerHTML":if(ye!=null)throw Error(r(137,n));break;default:ye!==Ee&&Jt(t,n,he,ye,o,Ee)}}Zt(t,y,A,G,le,be,d,u);return;case"select":ye=y=A=he=null;for(d in a)if(G=a[d],a.hasOwnProperty(d)&&G!=null)switch(d){case"value":break;case"multiple":ye=G;default:o.hasOwnProperty(d)||Jt(t,n,d,null,o,G)}for(u in o)if(d=o[u],G=a[u],o.hasOwnProperty(u)&&(d!=null||G!=null))switch(u){case"value":he=d;break;case"defaultValue":A=d;break;case"multiple":y=d;default:d!==G&&Jt(t,n,u,d,o,G)}n=A,a=y,o=ye,he!=null?ln(t,!!a,he,!1):!!o!=!!a&&(n!=null?ln(t,!!a,n,!0):ln(t,!!a,a?[]:"",!1));return;case"textarea":ye=he=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Jt(t,n,A,null,o,u)}for(y in o)if(u=o[y],d=a[y],o.hasOwnProperty(y)&&(u!=null||d!=null))switch(y){case"value":he=u;break;case"defaultValue":ye=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==d&&Jt(t,n,y,u,o,d)}Ln(t,he,ye);return;case"option":for(var Qe in a)if(he=a[Qe],a.hasOwnProperty(Qe)&&he!=null&&!o.hasOwnProperty(Qe))switch(Qe){case"selected":t.selected=!1;break;default:Jt(t,n,Qe,null,o,he)}for(G in o)if(he=o[G],ye=a[G],o.hasOwnProperty(G)&&he!==ye&&(he!=null||ye!=null))switch(G){case"selected":t.selected=he&&typeof he!="function"&&typeof he!="symbol";break;default:Jt(t,n,G,he,o,ye)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var mt in a)he=a[mt],a.hasOwnProperty(mt)&&he!=null&&!o.hasOwnProperty(mt)&&Jt(t,n,mt,null,o,he);for(le in o)if(he=o[le],ye=a[le],o.hasOwnProperty(le)&&he!==ye&&(he!=null||ye!=null))switch(le){case"children":case"dangerouslySetInnerHTML":if(he!=null)throw Error(r(137,n));break;default:Jt(t,n,le,he,o,ye)}return;default:if(Su(n)){for(var $t in a)he=a[$t],a.hasOwnProperty($t)&&he!==void 0&&!o.hasOwnProperty($t)&&ch(t,n,$t,void 0,o,he);for(be in o)he=o[be],ye=a[be],!o.hasOwnProperty(be)||he===ye||he===void 0&&ye===void 0||ch(t,n,be,he,o,ye);return}}for(var ee in a)he=a[ee],a.hasOwnProperty(ee)&&he!=null&&!o.hasOwnProperty(ee)&&Jt(t,n,ee,null,o,he);for(Ee in o)he=o[Ee],ye=a[Ee],!o.hasOwnProperty(Ee)||he===ye||he==null&&ye==null||Jt(t,n,Ee,he,o,ye)}function Pg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function cb(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],d=u.transferSize,y=u.initiatorType,A=u.duration;if(d&&A&&Pg(y)){for(y=0,A=u.responseEnd,o+=1;o<a.length;o++){var G=a[o],le=G.startTime;if(le>A)break;var be=G.transferSize,Ee=G.initiatorType;be&&Pg(Ee)&&(G=G.responseEnd,y+=be*(G<A?1:(A-le)/(G-le)))}if(--o,n+=8*(d+y)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var uh=null,fh=null;function fc(t){return t.nodeType===9?t:t.ownerDocument}function Og(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Bg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function hh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var dh=null;function ub(){var t=window.event;return t&&t.type==="popstate"?t===dh?!1:(dh=t,!0):(dh=null,!1)}var zg=typeof setTimeout=="function"?setTimeout:void 0,fb=typeof clearTimeout=="function"?clearTimeout:void 0,Fg=typeof Promise=="function"?Promise:void 0,hb=typeof queueMicrotask=="function"?queueMicrotask:typeof Fg<"u"?function(t){return Fg.resolve(null).then(t).catch(db)}:zg;function db(t){setTimeout(function(){throw t})}function ja(t){return t==="head"}function Ig(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),Ms(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")zo(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,zo(a);for(var d=a.firstChild;d;){var y=d.nextSibling,A=d.nodeName;d[di]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=y}}else a==="body"&&zo(t.ownerDocument.body);a=u}while(a);Ms(n)}function Hg(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function ph(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ph(a),ni(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function pb(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[di])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=Ui(t.nextSibling),t===null)break}return null}function mb(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ui(t.nextSibling),t===null))return null;return t}function kg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ui(t.nextSibling),t===null))return null;return t}function mh(t){return t.data==="$?"||t.data==="$~"}function gh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function gb(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Ui(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var vh=null;function Gg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ui(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Vg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Wg(t,n,a){switch(n=fc(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function zo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ni(t)}var Li=new Map,qg=new Set;function hc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ma=z.d;z.d={f:vb,r:_b,D:xb,C:yb,L:bb,m:Sb,X:Eb,S:Mb,M:wb};function vb(){var t=ma.f(),n=ic();return t||n}function _b(t){var n=$(t);n!==null&&n.tag===5&&n.type==="form"?l0(n):ma.r(t)}var ys=typeof document>"u"?null:document;function Xg(t,n,a){var o=ys;if(o&&typeof n=="string"&&n){var u=Tn(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),qg.has(u)||(qg.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Bn(n,"link",t),K(n),o.head.appendChild(n)))}}function xb(t){ma.D(t),Xg("dns-prefetch",t,null)}function yb(t,n){ma.C(t,n),Xg("preconnect",t,n)}function bb(t,n,a){ma.L(t,n,a);var o=ys;if(o&&t&&n){var u='link[rel="preload"][as="'+Tn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Tn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Tn(a.imageSizes)+'"]')):u+='[href="'+Tn(t)+'"]';var d=u;switch(n){case"style":d=bs(t);break;case"script":d=Ss(t)}Li.has(d)||(t=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Li.set(d,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(Fo(d))||n==="script"&&o.querySelector(Io(d))||(n=o.createElement("link"),Bn(n,"link",t),K(n),o.head.appendChild(n)))}}function Sb(t,n){ma.m(t,n);var a=ys;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Tn(o)+'"][href="'+Tn(t)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Ss(t)}if(!Li.has(d)&&(t=_({rel:"modulepreload",href:t},n),Li.set(d,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Io(d)))return}o=a.createElement("link"),Bn(o,"link",t),K(o),a.head.appendChild(o)}}}function Mb(t,n,a){ma.S(t,n,a);var o=ys;if(o&&t){var u=se(o).hoistableStyles,d=bs(t);n=n||"default";var y=u.get(d);if(!y){var A={loading:0,preload:null};if(y=o.querySelector(Fo(d)))A.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Li.get(d))&&_h(t,a);var G=y=o.createElement("link");K(G),Bn(G,"link",t),G._p=new Promise(function(le,be){G.onload=le,G.onerror=be}),G.addEventListener("load",function(){A.loading|=1}),G.addEventListener("error",function(){A.loading|=2}),A.loading|=4,dc(y,n,o)}y={type:"stylesheet",instance:y,count:1,state:A},u.set(d,y)}}}function Eb(t,n){ma.X(t,n);var a=ys;if(a&&t){var o=se(a).hoistableScripts,u=Ss(t),d=o.get(u);d||(d=a.querySelector(Io(u)),d||(t=_({src:t,async:!0},n),(n=Li.get(u))&&xh(t,n),d=a.createElement("script"),K(d),Bn(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function wb(t,n){ma.M(t,n);var a=ys;if(a&&t){var o=se(a).hoistableScripts,u=Ss(t),d=o.get(u);d||(d=a.querySelector(Io(u)),d||(t=_({src:t,async:!0,type:"module"},n),(n=Li.get(u))&&xh(t,n),d=a.createElement("script"),K(d),Bn(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function Yg(t,n,a,o){var u=(u=me.current)?hc(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=bs(a.href),a=se(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=bs(a.href);var d=se(u).hoistableStyles,y=d.get(t);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,y),(d=u.querySelector(Fo(t)))&&!d._p&&(y.instance=d,y.state.loading=5),Li.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Li.set(t,a),d||Tb(u,t,a,y.state))),n&&o===null)throw Error(r(528,""));return y}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Ss(a),a=se(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function bs(t){return'href="'+Tn(t)+'"'}function Fo(t){return'link[rel="stylesheet"]['+t+"]"}function jg(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function Tb(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Bn(n,"link",a),K(n),t.head.appendChild(n))}function Ss(t){return'[src="'+Tn(t)+'"]'}function Io(t){return"script[async]"+t}function Kg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Tn(a.href)+'"]');if(o)return n.instance=o,K(o),o;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),K(o),Bn(o,"style",u),dc(o,a.precedence,t),n.instance=o;case"stylesheet":u=bs(a.href);var d=t.querySelector(Fo(u));if(d)return n.state.loading|=4,n.instance=d,K(d),d;o=jg(a),(u=Li.get(u))&&_h(o,u),d=(t.ownerDocument||t).createElement("link"),K(d);var y=d;return y._p=new Promise(function(A,G){y.onload=A,y.onerror=G}),Bn(d,"link",o),n.state.loading|=4,dc(d,a.precedence,t),n.instance=d;case"script":return d=Ss(a.src),(u=t.querySelector(Io(d)))?(n.instance=u,K(u),u):(o=a,(u=Li.get(d))&&(o=_({},a),xh(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),K(u),Bn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,dc(o,a.precedence,t));return n.instance}function dc(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,y=0;y<o.length;y++){var A=o[y];if(A.dataset.precedence===n)d=A;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function _h(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function xh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var pc=null;function Zg(t,n,a){if(pc===null){var o=new Map,u=pc=new Map;u.set(a,o)}else u=pc,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var d=a[u];if(!(d[di]||d[at]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var y=d.getAttribute(n)||"";y=t+y;var A=o.get(y);A?A.push(d):o.set(y,[d])}}return o}function Qg(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Ab(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Jg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Rb(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=bs(o.href),d=n.querySelector(Fo(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=mc.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=d,K(d);return}d=n.ownerDocument||n,o=jg(o),(u=Li.get(u))&&_h(o,u),d=d.createElement("link"),K(d);var y=d;y._p=new Promise(function(A,G){y.onload=A,y.onerror=G}),Bn(d,"link",o),a.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=mc.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var yh=0;function Cb(t,n){return t.stylesheets&&t.count===0&&vc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&vc(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&yh===0&&(yh=62500*cb());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&vc(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>yh?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function mc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)vc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var gc=null;function vc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,gc=new Map,n.forEach(Db,t),gc=null,mc.call(t))}function Db(t,n){if(!(n.state.loading&4)){var a=gc.get(t);if(a)var o=a.get(null);else{a=new Map,gc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var y=u[d];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),o=y)}o&&a.set(null,o)}u=n.instance,y=u.getAttribute("data-precedence"),d=a.get(y)||o,d===o&&a.set(null,u),a.set(y,u),this.count++,o=mc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Ho={$$typeof:D,Provider:null,Consumer:null,_currentValue:W,_currentValue2:W,_threadCount:0};function Ub(t,n,a,o,u,d,y,A,G){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ye(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ye(0),this.hiddenUpdates=Ye(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.incompleteTransitions=new Map}function $g(t,n,a,o,u,d,y,A,G,le,be,Ee){return t=new Ub(t,n,a,y,G,le,be,Ee,A),n=1,d===!0&&(n|=24),d=mi(3,null,null,n),t.current=d,d.stateNode=t,n=Ju(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:a,cache:n},nf(d),t}function ev(t){return t?(t=$r,t):$r}function tv(t,n,a,o,u,d){u=ev(u),o.context===null?o.context=u:o.pendingContext=u,o=za(n),o.payload={element:a},d=d===void 0?null:d,d!==null&&(o.callback=d),a=Fa(t,o,n),a!==null&&(ui(a,t,n),_o(a,t,n))}function nv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function bh(t,n){nv(t,n),(t=t.alternate)&&nv(t,n)}function iv(t){if(t.tag===13||t.tag===31){var n=vr(t,67108864);n!==null&&ui(n,t,67108864),bh(t,67108864)}}function av(t){if(t.tag===13||t.tag===31){var n=yi();n=Qi(n);var a=vr(t,n);a!==null&&ui(a,t,n),bh(t,n)}}var _c=!0;function Lb(t,n,a,o){var u=U.T;U.T=null;var d=z.p;try{z.p=2,Sh(t,n,a,o)}finally{z.p=d,U.T=u}}function Nb(t,n,a,o){var u=U.T;U.T=null;var d=z.p;try{z.p=8,Sh(t,n,a,o)}finally{z.p=d,U.T=u}}function Sh(t,n,a,o){if(_c){var u=Mh(o);if(u===null)lh(t,n,o,xc,a),sv(t,o);else if(Ob(u,t,n,a,o))o.stopPropagation();else if(sv(t,o),n&4&&-1<Pb.indexOf(t)){for(;u!==null;){var d=$(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var y=Le(d.pendingLanes);if(y!==0){var A=d;for(A.pendingLanes|=2,A.entangledLanes|=2;y;){var G=1<<31-Ke(y);A.entanglements[1]|=G,y&=~G}Xi(d),(Yt&6)===0&&(tc=re()+500,Po(0))}}break;case 31:case 13:A=vr(d,2),A!==null&&ui(A,d,2),ic(),bh(d,2)}if(d=Mh(o),d===null&&lh(t,n,o,xc,a),d===u)break;u=d}u!==null&&o.stopPropagation()}else lh(t,n,o,null,a)}}function Mh(t){return t=Eu(t),Eh(t)}var xc=null;function Eh(t){if(xc=null,t=R(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=f(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return xc=t,null}function rv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ue()){case _e:return 2;case Ne:return 8;case Ue:case Fe:return 32;case ut:return 268435456;default:return 32}default:return 32}}var wh=!1,Ka=null,Za=null,Qa=null,ko=new Map,Go=new Map,Ja=[],Pb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function sv(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Za=null;break;case"mouseover":case"mouseout":Qa=null;break;case"pointerover":case"pointerout":ko.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Go.delete(n.pointerId)}}function Vo(t,n,a,o,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=$(n),n!==null&&iv(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function Ob(t,n,a,o,u){switch(n){case"focusin":return Ka=Vo(Ka,t,n,a,o,u),!0;case"dragenter":return Za=Vo(Za,t,n,a,o,u),!0;case"mouseover":return Qa=Vo(Qa,t,n,a,o,u),!0;case"pointerover":var d=u.pointerId;return ko.set(d,Vo(ko.get(d)||null,t,n,a,o,u)),!0;case"gotpointercapture":return d=u.pointerId,Go.set(d,Vo(Go.get(d)||null,t,n,a,o,u)),!0}return!1}function ov(t){var n=R(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){t.blockedOn=n,Te(t.priority,function(){av(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Te(t.priority,function(){av(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function yc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Mh(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);Mu=o,a.target.dispatchEvent(o),Mu=null}else return n=$(a),n!==null&&iv(n),t.blockedOn=a,!1;n.shift()}return!0}function lv(t,n,a){yc(t)&&a.delete(n)}function Bb(){wh=!1,Ka!==null&&yc(Ka)&&(Ka=null),Za!==null&&yc(Za)&&(Za=null),Qa!==null&&yc(Qa)&&(Qa=null),ko.forEach(lv),Go.forEach(lv)}function bc(t,n){t.blockedOn===n&&(t.blockedOn=null,wh||(wh=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,Bb)))}var Sc=null;function cv(t){Sc!==t&&(Sc=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Sc===t&&(Sc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(Eh(o||a)===null)continue;break}var d=$(a);d!==null&&(t.splice(n,3),n-=3,Mf(d,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Ms(t){function n(G){return bc(G,t)}Ka!==null&&bc(Ka,t),Za!==null&&bc(Za,t),Qa!==null&&bc(Qa,t),ko.forEach(n),Go.forEach(n);for(var a=0;a<Ja.length;a++){var o=Ja[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Ja.length&&(a=Ja[0],a.blockedOn===null);)ov(a),a.blockedOn===null&&Ja.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],d=a[o+1],y=u[vt]||null;if(typeof d=="function")y||cv(a);else if(y){var A=null;if(d&&d.hasAttribute("formAction")){if(u=d,y=d[vt]||null)A=y.formAction;else if(Eh(u)!==null)continue}else A=y.action;typeof A=="function"?a[o+1]=A:(a.splice(o,3),o-=3),cv(a)}}}function uv(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Th(t){this._internalRoot=t}Mc.prototype.render=Th.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=yi();tv(a,o,t,n,null,null)},Mc.prototype.unmount=Th.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;tv(t.current,2,null,t,null,null),ic(),n[Dt]=null}};function Mc(t){this._internalRoot=t}Mc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Da();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ja.length&&n!==0&&n<Ja[a].priority;a++);Ja.splice(a,0,t),a===0&&ov(t)}};var fv=e.version;if(fv!=="19.2.7")throw Error(r(527,fv,"19.2.7"));z.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var zb={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:U,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ec=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ec.isDisabled&&Ec.supportsFiber)try{Ve=Ec.inject(zb),ze=Ec}catch{}}return qo.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",u=_0,d=x0,y=y0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=$g(t,1,!1,null,null,a,o,null,u,d,y,uv),t[Dt]=n.current,oh(t),new Th(n)},qo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,u="",d=_0,y=x0,A=y0,G=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(G=a.formState)),n=$g(t,1,!0,n,a??null,o,u,G,d,y,A,uv),n.context=ev(null),a=n.current,o=yi(),o=Qi(o),u=za(o),u.callback=null,Fa(a,u,o),a=o,n.current.lanes=a,it(n,a),Xi(n),t[Dt]=n.current,oh(t),new Mc(n)},qo.version="19.2.7",qo}var bv;function Yb(){if(bv)return Ch.exports;bv=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Ch.exports=Xb(),Ch.exports}var jb=Yb();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pp="175",Kb=0,Sv=1,Zb=2,G_=1,Qb=2,ba=3,hr=0,Jn=1,Ma=2,cr=0,Vr=1,qs=2,Mv=3,Ev=4,Jb=5,Ir=100,$b=101,eS=102,tS=103,nS=104,iS=200,aS=201,rS=202,sS=203,Ed=204,wd=205,oS=206,lS=207,cS=208,uS=209,fS=210,hS=211,dS=212,pS=213,mS=214,Td=0,Ad=1,Rd=2,Xs=3,Cd=4,Dd=5,Ud=6,Ld=7,V_=0,gS=1,vS=2,ur=0,_S=1,xS=2,yS=3,bS=4,SS=5,MS=6,ES=7,W_=300,Ys=301,js=302,Nd=303,Pd=304,_u=306,fr=1e3,Ki=1001,Od=1002,Ei=1003,wS=1004,wc=1005,bn=1006,Nh=1007,kr=1008,hi=1009,q_=1010,X_=1011,il=1012,mp=1013,qr=1014,Ta=1015,dr=1016,gp=1017,vp=1018,al=1020,Y_=35902,j_=1021,K_=1022,Zn=1023,Z_=1024,Q_=1025,rl=1026,sl=1027,J_=1028,_p=1029,$_=1030,xp=1031,yp=1033,eu=33776,tu=33777,nu=33778,iu=33779,Bd=35840,zd=35841,Fd=35842,Id=35843,Hd=36196,kd=37492,Gd=37496,Vd=37808,Wd=37809,qd=37810,Xd=37811,Yd=37812,jd=37813,Kd=37814,Zd=37815,Qd=37816,Jd=37817,$d=37818,ep=37819,tp=37820,np=37821,au=36492,ip=36494,ap=36495,ex=36283,rp=36284,sp=36285,op=36286,TS=3200,AS=3201,RS=0,CS=1,or="",Mi="srgb",Ks="srgb-linear",uu="linear",en="srgb",Es=7680,wv=519,DS=512,US=513,LS=514,tx=515,NS=516,PS=517,OS=518,BS=519,Tv=35044,Ph=35048,Av="300 es",Aa=2e3,fu=2001;class Js{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oh=Math.PI/180,lp=180/Math.PI;function cl(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[i&63|128]+Hn[i>>8&255]+"-"+Hn[i>>16&255]+Hn[i>>24&255]+Hn[r&255]+Hn[r>>8&255]+Hn[r>>16&255]+Hn[r>>24&255]).toLowerCase()}function Bt(s,e,i){return Math.max(e,Math.min(i,s))}function zS(s,e){return(s%e+e)%e}function Bh(s,e,i){return(1-i)*s+i*e}function Xo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function fi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Rt{constructor(e=0,i=0){Rt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Bt(this.x,e.x,i.x),this.y=Bt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Bt(this.x,e,i),this.y=Bt(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Bt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Bt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*r-f*l+e.x,this.y=c*l+f*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wt{constructor(e,i,r,l,c,f,h,p,m){wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,f,h,p,m)}set(e,i,r,l,c,f,h,p,m){const g=this.elements;return g[0]=e,g[1]=l,g[2]=h,g[3]=i,g[4]=c,g[5]=p,g[6]=r,g[7]=f,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,f=r[0],h=r[3],p=r[6],m=r[1],g=r[4],_=r[7],v=r[2],b=r[5],M=r[8],E=l[0],S=l[3],x=l[6],P=l[1],D=l[4],L=l[7],k=l[2],H=l[5],B=l[8];return c[0]=f*E+h*P+p*k,c[3]=f*S+h*D+p*H,c[6]=f*x+h*L+p*B,c[1]=m*E+g*P+_*k,c[4]=m*S+g*D+_*H,c[7]=m*x+g*L+_*B,c[2]=v*E+b*P+M*k,c[5]=v*S+b*D+M*H,c[8]=v*x+b*L+M*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],m=e[7],g=e[8];return i*f*g-i*h*m-r*c*g+r*h*p+l*c*m-l*f*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],m=e[7],g=e[8],_=g*f-h*m,v=h*p-g*c,b=m*c-f*p,M=i*_+r*v+l*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=_*E,e[1]=(l*m-g*r)*E,e[2]=(h*r-l*f)*E,e[3]=v*E,e[4]=(g*i-l*p)*E,e[5]=(l*c-h*i)*E,e[6]=b*E,e[7]=(r*p-m*i)*E,e[8]=(f*i-r*c)*E,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,f,h){const p=Math.cos(c),m=Math.sin(c);return this.set(r*p,r*m,-r*(p*f+m*h)+f+e,-l*m,l*p,-l*(-m*f+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(zh.makeScale(e,i)),this}rotate(e){return this.premultiply(zh.makeRotation(-e)),this}translate(e,i){return this.premultiply(zh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zh=new wt;function nx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ol(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function FS(){const s=ol("canvas");return s.style.display="block",s}const Rv={};function ru(s){s in Rv||(Rv[s]=!0,console.warn(s))}function IS(s,e,i){return new Promise(function(r,l){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function HS(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kS(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Cv=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dv=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function GS(){const s={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===en&&(l.r=Ra(l.r),l.g=Ra(l.g),l.b=Ra(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===en&&(l.r=Ws(l.r),l.g=Ws(l.g),l.b=Ws(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===or?uu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Ks]:{primaries:e,whitePoint:r,transfer:uu,toXYZ:Cv,fromXYZ:Dv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:r,transfer:en,toXYZ:Cv,fromXYZ:Dv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),s}const qt=GS();function Ra(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ws;class VS{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ws===void 0&&(ws=ol("canvas")),ws.width=e.width,ws.height=e.height;const l=ws.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=ws}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=ol("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=Ra(c[f]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ra(i[r]/255)*255):i[r]=Ra(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let WS=0;class bp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:WS++}),this.uuid=cl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,h=l.length;f<h;f++)l[f].isDataTexture?c.push(Fh(l[f].image)):c.push(Fh(l[f]))}else c=Fh(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Fh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?VS.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qS=0;class Vn extends Js{constructor(e=Vn.DEFAULT_IMAGE,i=Vn.DEFAULT_MAPPING,r=Ki,l=Ki,c=bn,f=kr,h=Zn,p=hi,m=Vn.DEFAULT_ANISOTROPY,g=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qS++}),this.uuid=cl(),this.name="",this.source=new bp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==W_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fr:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case Od:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fr:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case Od:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=W_;Vn.DEFAULT_ANISOTROPY=1;class Ot{constructor(e=0,i=0,r=0,l=1){Ot.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*r+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*r+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*r+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const p=e.elements,m=p[0],g=p[4],_=p[8],v=p[1],b=p[5],M=p[9],E=p[2],S=p[6],x=p[10];if(Math.abs(g-v)<.01&&Math.abs(_-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(g+v)<.1&&Math.abs(_+E)<.1&&Math.abs(M+S)<.1&&Math.abs(m+b+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const D=(m+1)/2,L=(b+1)/2,k=(x+1)/2,H=(g+v)/4,B=(_+E)/4,Y=(M+S)/4;return D>L&&D>k?D<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(D),l=H/r,c=B/r):L>k?L<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(L),r=H/l,c=Y/l):k<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(k),r=B/c,l=Y/c),this.set(r,l,c,i),this}let P=Math.sqrt((S-M)*(S-M)+(_-E)*(_-E)+(v-g)*(v-g));return Math.abs(P)<.001&&(P=1),this.x=(S-M)/P,this.y=(_-E)/P,this.z=(v-g)/P,this.w=Math.acos((m+b+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Bt(this.x,e.x,i.x),this.y=Bt(this.y,e.y,i.y),this.z=Bt(this.z,e.z,i.z),this.w=Bt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Bt(this.x,e,i),this.y=Bt(this.y,e,i),this.z=Bt(this.z,e,i),this.w=Bt(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Bt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class XS extends Js{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Ot(0,0,e,i),this.scissorTest=!1,this.viewport=new Ot(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new Vn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const f=r.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new bp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends XS{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class ix extends Vn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class YS extends Vn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ul{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,f,h){let p=r[l+0],m=r[l+1],g=r[l+2],_=r[l+3];const v=c[f+0],b=c[f+1],M=c[f+2],E=c[f+3];if(h===0){e[i+0]=p,e[i+1]=m,e[i+2]=g,e[i+3]=_;return}if(h===1){e[i+0]=v,e[i+1]=b,e[i+2]=M,e[i+3]=E;return}if(_!==E||p!==v||m!==b||g!==M){let S=1-h;const x=p*v+m*b+g*M+_*E,P=x>=0?1:-1,D=1-x*x;if(D>Number.EPSILON){const k=Math.sqrt(D),H=Math.atan2(k,x*P);S=Math.sin(S*H)/k,h=Math.sin(h*H)/k}const L=h*P;if(p=p*S+v*L,m=m*S+b*L,g=g*S+M*L,_=_*S+E*L,S===1-h){const k=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=k,m*=k,g*=k,_*=k}}e[i]=p,e[i+1]=m,e[i+2]=g,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,l,c,f){const h=r[l],p=r[l+1],m=r[l+2],g=r[l+3],_=c[f],v=c[f+1],b=c[f+2],M=c[f+3];return e[i]=h*M+g*_+p*b-m*v,e[i+1]=p*M+g*v+m*_-h*b,e[i+2]=m*M+g*b+h*v-p*_,e[i+3]=g*M-h*_-p*v-m*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,f=e._order,h=Math.cos,p=Math.sin,m=h(r/2),g=h(l/2),_=h(c/2),v=p(r/2),b=p(l/2),M=p(c/2);switch(f){case"XYZ":this._x=v*g*_+m*b*M,this._y=m*b*_-v*g*M,this._z=m*g*M+v*b*_,this._w=m*g*_-v*b*M;break;case"YXZ":this._x=v*g*_+m*b*M,this._y=m*b*_-v*g*M,this._z=m*g*M-v*b*_,this._w=m*g*_+v*b*M;break;case"ZXY":this._x=v*g*_-m*b*M,this._y=m*b*_+v*g*M,this._z=m*g*M+v*b*_,this._w=m*g*_-v*b*M;break;case"ZYX":this._x=v*g*_-m*b*M,this._y=m*b*_+v*g*M,this._z=m*g*M-v*b*_,this._w=m*g*_+v*b*M;break;case"YZX":this._x=v*g*_+m*b*M,this._y=m*b*_+v*g*M,this._z=m*g*M-v*b*_,this._w=m*g*_-v*b*M;break;case"XZY":this._x=v*g*_-m*b*M,this._y=m*b*_-v*g*M,this._z=m*g*M+v*b*_,this._w=m*g*_+v*b*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],f=i[1],h=i[5],p=i[9],m=i[2],g=i[6],_=i[10],v=r+h+_;if(v>0){const b=.5/Math.sqrt(v+1);this._w=.25/b,this._x=(g-p)*b,this._y=(c-m)*b,this._z=(f-l)*b}else if(r>h&&r>_){const b=2*Math.sqrt(1+r-h-_);this._w=(g-p)/b,this._x=.25*b,this._y=(l+f)/b,this._z=(c+m)/b}else if(h>_){const b=2*Math.sqrt(1+h-r-_);this._w=(c-m)/b,this._x=(l+f)/b,this._y=.25*b,this._z=(p+g)/b}else{const b=2*Math.sqrt(1+_-r-h);this._w=(f-l)/b,this._x=(c+m)/b,this._y=(p+g)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,f=e._w,h=i._x,p=i._y,m=i._z,g=i._w;return this._x=r*g+f*h+l*m-c*p,this._y=l*g+f*p+c*h-r*m,this._z=c*g+f*m+r*p-l*h,this._w=f*g-r*h-l*p-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,f=this._w;let h=f*e._w+r*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=f,this._x=r,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const b=1-i;return this._w=b*f+i*this._w,this._x=b*r+i*this._x,this._y=b*l+i*this._y,this._z=b*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),_=Math.sin((1-i)*g)/m,v=Math.sin(i*g)/m;return this._w=f*_+this._w*v,this._x=r*_+this._x*v,this._y=l*_+this._y*v,this._z=c*_+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,i=0,r=0){ne.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Uv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Uv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,f=e.y,h=e.z,p=e.w,m=2*(f*l-h*r),g=2*(h*i-c*l),_=2*(c*r-f*i);return this.x=i+p*m+f*_-h*g,this.y=r+p*g+h*m-c*_,this.z=l+p*_+c*g-f*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Bt(this.x,e.x,i.x),this.y=Bt(this.y,e.y,i.y),this.z=Bt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Bt(this.x,e,i),this.y=Bt(this.y,e,i),this.z=Bt(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Bt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,f=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*f-r*p,this.z=r*h-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ih.copy(this).projectOnVector(e),this.sub(Ih)}reflect(e){return this.sub(Ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Bt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ih=new ne,Uv=new ul;class fl{constructor(e=new ne(1/0,1/0,1/0),i=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ii.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ii.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ii.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)e.isMesh===!0?e.getVertexPosition(f,Ii):Ii.fromBufferAttribute(c,f),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Tc.copy(r.boundingBox)),Tc.applyMatrix4(e.matrixWorld),this.union(Tc)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),Ac.subVectors(this.max,Yo),Ts.subVectors(e.a,Yo),As.subVectors(e.b,Yo),Rs.subVectors(e.c,Yo),er.subVectors(As,Ts),tr.subVectors(Rs,As),Dr.subVectors(Ts,Rs);let i=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Dr.z,Dr.y,er.z,0,-er.x,tr.z,0,-tr.x,Dr.z,0,-Dr.x,-er.y,er.x,0,-tr.y,tr.x,0,-Dr.y,Dr.x,0];return!Hh(i,Ts,As,Rs,Ac)||(i=[1,0,0,0,1,0,0,0,1],!Hh(i,Ts,As,Rs,Ac))?!1:(Rc.crossVectors(er,tr),i=[Rc.x,Rc.y,Rc.z],Hh(i,Ts,As,Rs,Ac))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ga=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Ii=new ne,Tc=new fl,Ts=new ne,As=new ne,Rs=new ne,er=new ne,tr=new ne,Dr=new ne,Yo=new ne,Ac=new ne,Rc=new ne,Ur=new ne;function Hh(s,e,i,r,l){for(let c=0,f=s.length-3;c<=f;c+=3){Ur.fromArray(s,c);const h=l.x*Math.abs(Ur.x)+l.y*Math.abs(Ur.y)+l.z*Math.abs(Ur.z),p=e.dot(Ur),m=i.dot(Ur),g=r.dot(Ur);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const jS=new fl,jo=new ne,kh=new ne;class hl{constructor(e=new ne,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):jS.setFromPoints(e).getCenter(r);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);const i=jo.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(jo,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(kh)),this.expandByPoint(jo.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const va=new ne,Gh=new ne,Cc=new ne,nr=new ne,Vh=new ne,Dc=new ne,Wh=new ne;class Sp{constructor(e=new ne,i=new ne(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,va)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=va.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(va.copy(this.origin).addScaledVector(this.direction,i),va.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Gh.copy(e).add(i).multiplyScalar(.5),Cc.copy(i).sub(e).normalize(),nr.copy(this.origin).sub(Gh);const c=e.distanceTo(i)*.5,f=-this.direction.dot(Cc),h=nr.dot(this.direction),p=-nr.dot(Cc),m=nr.lengthSq(),g=Math.abs(1-f*f);let _,v,b,M;if(g>0)if(_=f*p-h,v=f*h-p,M=c*g,_>=0)if(v>=-M)if(v<=M){const E=1/g;_*=E,v*=E,b=_*(_+f*v+2*h)+v*(f*_+v+2*p)+m}else v=c,_=Math.max(0,-(f*v+h)),b=-_*_+v*(v+2*p)+m;else v=-c,_=Math.max(0,-(f*v+h)),b=-_*_+v*(v+2*p)+m;else v<=-M?(_=Math.max(0,-(-f*c+h)),v=_>0?-c:Math.min(Math.max(-c,-p),c),b=-_*_+v*(v+2*p)+m):v<=M?(_=0,v=Math.min(Math.max(-c,-p),c),b=v*(v+2*p)+m):(_=Math.max(0,-(f*c+h)),v=_>0?c:Math.min(Math.max(-c,-p),c),b=-_*_+v*(v+2*p)+m);else v=f>0?-c:c,_=Math.max(0,-(f*v+h)),b=-_*_+v*(v+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Gh).addScaledVector(Cc,v),b}intersectSphere(e,i){va.subVectors(e.center,this.origin);const r=va.dot(this.direction),l=va.dot(va)-r*r,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),h=r-f,p=r+f;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,f,h,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(r=(e.min.x-v.x)*m,l=(e.max.x-v.x)*m):(r=(e.max.x-v.x)*m,l=(e.min.x-v.x)*m),g>=0?(c=(e.min.y-v.y)*g,f=(e.max.y-v.y)*g):(c=(e.max.y-v.y)*g,f=(e.min.y-v.y)*g),r>f||c>l||((c>r||isNaN(r))&&(r=c),(f<l||isNaN(l))&&(l=f),_>=0?(h=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),r>p||h>l)||((h>r||r!==r)&&(r=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,va)!==null}intersectTriangle(e,i,r,l,c){Vh.subVectors(i,e),Dc.subVectors(r,e),Wh.crossVectors(Vh,Dc);let f=this.direction.dot(Wh),h;if(f>0){if(l)return null;h=1}else if(f<0)h=-1,f=-f;else return null;nr.subVectors(this.origin,e);const p=h*this.direction.dot(Dc.crossVectors(nr,Dc));if(p<0)return null;const m=h*this.direction.dot(Vh.cross(nr));if(m<0||p+m>f)return null;const g=-h*nr.dot(Wh);return g<0?null:this.at(g/f,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fn{constructor(e,i,r,l,c,f,h,p,m,g,_,v,b,M,E,S){fn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,f,h,p,m,g,_,v,b,M,E,S)}set(e,i,r,l,c,f,h,p,m,g,_,v,b,M,E,S){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=l,x[1]=c,x[5]=f,x[9]=h,x[13]=p,x[2]=m,x[6]=g,x[10]=_,x[14]=v,x[3]=b,x[7]=M,x[11]=E,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/Cs.setFromMatrixColumn(e,0).length(),c=1/Cs.setFromMatrixColumn(e,1).length(),f=1/Cs.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*f,i[9]=r[9]*f,i[10]=r[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,f=Math.cos(r),h=Math.sin(r),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const v=f*g,b=f*_,M=h*g,E=h*_;i[0]=p*g,i[4]=-p*_,i[8]=m,i[1]=b+M*m,i[5]=v-E*m,i[9]=-h*p,i[2]=E-v*m,i[6]=M+b*m,i[10]=f*p}else if(e.order==="YXZ"){const v=p*g,b=p*_,M=m*g,E=m*_;i[0]=v+E*h,i[4]=M*h-b,i[8]=f*m,i[1]=f*_,i[5]=f*g,i[9]=-h,i[2]=b*h-M,i[6]=E+v*h,i[10]=f*p}else if(e.order==="ZXY"){const v=p*g,b=p*_,M=m*g,E=m*_;i[0]=v-E*h,i[4]=-f*_,i[8]=M+b*h,i[1]=b+M*h,i[5]=f*g,i[9]=E-v*h,i[2]=-f*m,i[6]=h,i[10]=f*p}else if(e.order==="ZYX"){const v=f*g,b=f*_,M=h*g,E=h*_;i[0]=p*g,i[4]=M*m-b,i[8]=v*m+E,i[1]=p*_,i[5]=E*m+v,i[9]=b*m-M,i[2]=-m,i[6]=h*p,i[10]=f*p}else if(e.order==="YZX"){const v=f*p,b=f*m,M=h*p,E=h*m;i[0]=p*g,i[4]=E-v*_,i[8]=M*_+b,i[1]=_,i[5]=f*g,i[9]=-h*g,i[2]=-m*g,i[6]=b*_+M,i[10]=v-E*_}else if(e.order==="XZY"){const v=f*p,b=f*m,M=h*p,E=h*m;i[0]=p*g,i[4]=-_,i[8]=m*g,i[1]=v*_+E,i[5]=f*g,i[9]=b*_-M,i[2]=M*_-b,i[6]=h*g,i[10]=E*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(KS,e,ZS)}lookAt(e,i,r){const l=this.elements;return bi.subVectors(e,i),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),ir.crossVectors(r,bi),ir.lengthSq()===0&&(Math.abs(r.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),ir.crossVectors(r,bi)),ir.normalize(),Uc.crossVectors(bi,ir),l[0]=ir.x,l[4]=Uc.x,l[8]=bi.x,l[1]=ir.y,l[5]=Uc.y,l[9]=bi.y,l[2]=ir.z,l[6]=Uc.z,l[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,f=r[0],h=r[4],p=r[8],m=r[12],g=r[1],_=r[5],v=r[9],b=r[13],M=r[2],E=r[6],S=r[10],x=r[14],P=r[3],D=r[7],L=r[11],k=r[15],H=l[0],B=l[4],Y=l[8],C=l[12],T=l[1],F=l[5],ae=l[9],Q=l[13],ie=l[2],te=l[6],U=l[10],z=l[14],W=l[3],ge=l[7],de=l[11],N=l[15];return c[0]=f*H+h*T+p*ie+m*W,c[4]=f*B+h*F+p*te+m*ge,c[8]=f*Y+h*ae+p*U+m*de,c[12]=f*C+h*Q+p*z+m*N,c[1]=g*H+_*T+v*ie+b*W,c[5]=g*B+_*F+v*te+b*ge,c[9]=g*Y+_*ae+v*U+b*de,c[13]=g*C+_*Q+v*z+b*N,c[2]=M*H+E*T+S*ie+x*W,c[6]=M*B+E*F+S*te+x*ge,c[10]=M*Y+E*ae+S*U+x*de,c[14]=M*C+E*Q+S*z+x*N,c[3]=P*H+D*T+L*ie+k*W,c[7]=P*B+D*F+L*te+k*ge,c[11]=P*Y+D*ae+L*U+k*de,c[15]=P*C+D*Q+L*z+k*N,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],f=e[1],h=e[5],p=e[9],m=e[13],g=e[2],_=e[6],v=e[10],b=e[14],M=e[3],E=e[7],S=e[11],x=e[15];return M*(+c*p*_-l*m*_-c*h*v+r*m*v+l*h*b-r*p*b)+E*(+i*p*b-i*m*v+c*f*v-l*f*b+l*m*g-c*p*g)+S*(+i*m*_-i*h*b-c*f*_+r*f*b+c*h*g-r*m*g)+x*(-l*h*g-i*p*_+i*h*v+l*f*_-r*f*v+r*p*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],m=e[7],g=e[8],_=e[9],v=e[10],b=e[11],M=e[12],E=e[13],S=e[14],x=e[15],P=_*S*m-E*v*m+E*p*b-h*S*b-_*p*x+h*v*x,D=M*v*m-g*S*m-M*p*b+f*S*b+g*p*x-f*v*x,L=g*E*m-M*_*m+M*h*b-f*E*b-g*h*x+f*_*x,k=M*_*p-g*E*p-M*h*v+f*E*v+g*h*S-f*_*S,H=i*P+r*D+l*L+c*k;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/H;return e[0]=P*B,e[1]=(E*v*c-_*S*c-E*l*b+r*S*b+_*l*x-r*v*x)*B,e[2]=(h*S*c-E*p*c+E*l*m-r*S*m-h*l*x+r*p*x)*B,e[3]=(_*p*c-h*v*c-_*l*m+r*v*m+h*l*b-r*p*b)*B,e[4]=D*B,e[5]=(g*S*c-M*v*c+M*l*b-i*S*b-g*l*x+i*v*x)*B,e[6]=(M*p*c-f*S*c-M*l*m+i*S*m+f*l*x-i*p*x)*B,e[7]=(f*v*c-g*p*c+g*l*m-i*v*m-f*l*b+i*p*b)*B,e[8]=L*B,e[9]=(M*_*c-g*E*c-M*r*b+i*E*b+g*r*x-i*_*x)*B,e[10]=(f*E*c-M*h*c+M*r*m-i*E*m-f*r*x+i*h*x)*B,e[11]=(g*h*c-f*_*c-g*r*m+i*_*m+f*r*b-i*h*b)*B,e[12]=k*B,e[13]=(g*E*l-M*_*l+M*r*v-i*E*v-g*r*S+i*_*S)*B,e[14]=(M*h*l-f*E*l-M*r*p+i*E*p+f*r*S-i*h*S)*B,e[15]=(f*_*l-g*h*l+g*r*p-i*_*p-f*r*v+i*h*v)*B,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,f=e.x,h=e.y,p=e.z,m=c*f,g=c*h;return this.set(m*f+r,m*h-l*p,m*p+l*h,0,m*h+l*p,g*h+r,g*p-l*f,0,m*p-l*h,g*p+l*f,c*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,f){return this.set(1,r,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,f=i._y,h=i._z,p=i._w,m=c+c,g=f+f,_=h+h,v=c*m,b=c*g,M=c*_,E=f*g,S=f*_,x=h*_,P=p*m,D=p*g,L=p*_,k=r.x,H=r.y,B=r.z;return l[0]=(1-(E+x))*k,l[1]=(b+L)*k,l[2]=(M-D)*k,l[3]=0,l[4]=(b-L)*H,l[5]=(1-(v+x))*H,l[6]=(S+P)*H,l[7]=0,l[8]=(M+D)*B,l[9]=(S-P)*B,l[10]=(1-(v+E))*B,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=Cs.set(l[0],l[1],l[2]).length();const f=Cs.set(l[4],l[5],l[6]).length(),h=Cs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Hi.copy(this);const m=1/c,g=1/f,_=1/h;return Hi.elements[0]*=m,Hi.elements[1]*=m,Hi.elements[2]*=m,Hi.elements[4]*=g,Hi.elements[5]*=g,Hi.elements[6]*=g,Hi.elements[8]*=_,Hi.elements[9]*=_,Hi.elements[10]*=_,i.setFromRotationMatrix(Hi),r.x=c,r.y=f,r.z=h,this}makePerspective(e,i,r,l,c,f,h=Aa){const p=this.elements,m=2*c/(i-e),g=2*c/(r-l),_=(i+e)/(i-e),v=(r+l)/(r-l);let b,M;if(h===Aa)b=-(f+c)/(f-c),M=-2*f*c/(f-c);else if(h===fu)b=-f/(f-c),M=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=g,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=M,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,c,f,h=Aa){const p=this.elements,m=1/(i-e),g=1/(r-l),_=1/(f-c),v=(i+e)*m,b=(r+l)*g;let M,E;if(h===Aa)M=(f+c)*_,E=-2*_;else if(h===fu)M=c*_,E=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-b,p[2]=0,p[6]=0,p[10]=E,p[14]=-M,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Cs=new ne,Hi=new fn,KS=new ne(0,0,0),ZS=new ne(1,1,1),ir=new ne,Uc=new ne,bi=new ne,Lv=new fn,Nv=new ul;class Ca{constructor(e=0,i=0,r=0,l=Ca.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],f=l[4],h=l[8],p=l[1],m=l[5],g=l[9],_=l[2],v=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,b),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,b),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Bt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,b),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(Bt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-Bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Lv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Nv.setFromEuler(this),this.setFromQuaternion(Nv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ca.DEFAULT_ORDER="XYZ";class ax{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let QS=0;const Pv=new ne,Ds=new ul,_a=new fn,Lc=new ne,Ko=new ne,JS=new ne,$S=new ul,Ov=new ne(1,0,0),Bv=new ne(0,1,0),zv=new ne(0,0,1),Fv={type:"added"},eM={type:"removed"},Us={type:"childadded",child:null},qh={type:"childremoved",child:null};class $n extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:QS++}),this.uuid=cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$n.DEFAULT_UP.clone();const e=new ne,i=new Ca,r=new ul,l=new ne(1,1,1);function c(){r.setFromEuler(i,!1)}function f(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new fn},normalMatrix:{value:new wt}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=$n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ax,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Ds.setFromAxisAngle(e,i),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,i){return Ds.setFromAxisAngle(e,i),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Ov,e)}rotateY(e){return this.rotateOnAxis(Bv,e)}rotateZ(e){return this.rotateOnAxis(zv,e)}translateOnAxis(e,i){return Pv.copy(e).applyQuaternion(this.quaternion),this.position.add(Pv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Ov,e)}translateY(e){return this.translateOnAxis(Bv,e)}translateZ(e){return this.translateOnAxis(zv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Lc.copy(e):Lc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(Ko,Lc,this.up):_a.lookAt(Lc,Ko,this.up),this.quaternion.setFromRotationMatrix(_a),l&&(_a.extractRotation(l.matrixWorld),Ds.setFromRotationMatrix(_a),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fv),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(eM),qh.child=e,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_a.multiply(e.parent.matrixWorld)),e.applyMatrix4(_a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fv),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const f=this.children[r].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,JS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,$S,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];c(e.shapes,_)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(i){const h=f(e.geometries),p=f(e.materials),m=f(e.textures),g=f(e.images),_=f(e.shapes),v=f(e.skeletons),b=f(e.animations),M=f(e.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),b.length>0&&(r.animations=b),M.length>0&&(r.nodes=M)}return r.object=l,r;function f(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}$n.DEFAULT_UP=new ne(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ki=new ne,xa=new ne,Xh=new ne,ya=new ne,Ls=new ne,Ns=new ne,Iv=new ne,Yh=new ne,jh=new ne,Kh=new ne,Zh=new Ot,Qh=new Ot,Jh=new Ot;class Gi{constructor(e=new ne,i=new ne,r=new ne){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),ki.subVectors(e,i),l.cross(ki);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){ki.subVectors(l,i),xa.subVectors(r,i),Xh.subVectors(e,i);const f=ki.dot(ki),h=ki.dot(xa),p=ki.dot(Xh),m=xa.dot(xa),g=xa.dot(Xh),_=f*m-h*h;if(_===0)return c.set(0,0,0),null;const v=1/_,b=(m*p-h*g)*v,M=(f*g-h*p)*v;return c.set(1-b-M,M,b)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,i,r,l,c,f,h,p){return this.getBarycoord(e,i,r,l,ya)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ya.x),p.addScaledVector(f,ya.y),p.addScaledVector(h,ya.z),p)}static getInterpolatedAttribute(e,i,r,l,c,f){return Zh.setScalar(0),Qh.setScalar(0),Jh.setScalar(0),Zh.fromBufferAttribute(e,i),Qh.fromBufferAttribute(e,r),Jh.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(Zh,c.x),f.addScaledVector(Qh,c.y),f.addScaledVector(Jh,c.z),f}static isFrontFacing(e,i,r,l){return ki.subVectors(r,i),xa.subVectors(e,i),ki.cross(xa).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),xa.subVectors(this.a,this.b),ki.cross(xa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Gi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Gi.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let f,h;Ls.subVectors(l,r),Ns.subVectors(c,r),Yh.subVectors(e,r);const p=Ls.dot(Yh),m=Ns.dot(Yh);if(p<=0&&m<=0)return i.copy(r);jh.subVectors(e,l);const g=Ls.dot(jh),_=Ns.dot(jh);if(g>=0&&_<=g)return i.copy(l);const v=p*_-g*m;if(v<=0&&p>=0&&g<=0)return f=p/(p-g),i.copy(r).addScaledVector(Ls,f);Kh.subVectors(e,c);const b=Ls.dot(Kh),M=Ns.dot(Kh);if(M>=0&&b<=M)return i.copy(c);const E=b*m-p*M;if(E<=0&&m>=0&&M<=0)return h=m/(m-M),i.copy(r).addScaledVector(Ns,h);const S=g*M-b*_;if(S<=0&&_-g>=0&&b-M>=0)return Iv.subVectors(c,l),h=(_-g)/(_-g+(b-M)),i.copy(l).addScaledVector(Iv,h);const x=1/(S+E+v);return f=E*x,h=v*x,i.copy(r).addScaledVector(Ls,f).addScaledVector(Ns,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Nc={h:0,s:0,l:0};function $h(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class Xt{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=qt.workingColorSpace){return this.r=e,this.g=i,this.b=r,qt.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=qt.workingColorSpace){if(e=zS(e,1),i=Bt(i,0,1),r=Bt(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,f=2*r-c;this.r=$h(f,c,e+1/3),this.g=$h(f,c,e),this.b=$h(f,c,e-1/3)}return qt.toWorkingColorSpace(this,l),this}setStyle(e,i=Mi){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],h=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Mi){const r=rx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return qt.fromWorkingColorSpace(kn.copy(this),e),Math.round(Bt(kn.r*255,0,255))*65536+Math.round(Bt(kn.g*255,0,255))*256+Math.round(Bt(kn.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=qt.workingColorSpace){qt.fromWorkingColorSpace(kn.copy(this),i);const r=kn.r,l=kn.g,c=kn.b,f=Math.max(r,l,c),h=Math.min(r,l,c);let p,m;const g=(h+f)/2;if(h===f)p=0,m=0;else{const _=f-h;switch(m=g<=.5?_/(f+h):_/(2-f-h),f){case r:p=(l-c)/_+(l<c?6:0);break;case l:p=(c-r)/_+2;break;case c:p=(r-l)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,i=qt.workingColorSpace){return qt.fromWorkingColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Mi){qt.fromWorkingColorSpace(kn.copy(this),e);const i=kn.r,r=kn.g,l=kn.b;return e!==Mi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+i,ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ar),e.getHSL(Nc);const r=Bh(ar.h,Nc.h,i),l=Bh(ar.s,Nc.s,i),c=Bh(ar.l,Nc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Xt;Xt.NAMES=rx;let tM=0;class $s extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=cl(),this.name="",this.type="Material",this.blending=Vr,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ed,this.blendDst=wd,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(r.blending=this.blending),this.side!==hr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ed&&(r.blendSrc=this.blendSrc),this.blendDst!==wd&&(r.blendDst=this.blendDst),this.blendEquation!==Ir&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const f=[];for(const h in c){const p=c[h];delete p.metadata,f.push(p)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(r.textures=c),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mp extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ca,this.combine=V_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ea=nM();function nM(){const s=new ArrayBuffer(4),e=new Float32Array(s),i=new Uint32Array(s),r=new Uint32Array(512),l=new Uint32Array(512);for(let p=0;p<256;++p){const m=p-127;m<-27?(r[p]=0,r[p|256]=32768,l[p]=24,l[p|256]=24):m<-14?(r[p]=1024>>-m-14,r[p|256]=1024>>-m-14|32768,l[p]=-m-1,l[p|256]=-m-1):m<=15?(r[p]=m+15<<10,r[p|256]=m+15<<10|32768,l[p]=13,l[p|256]=13):m<128?(r[p]=31744,r[p|256]=64512,l[p]=24,l[p|256]=24):(r[p]=31744,r[p|256]=64512,l[p]=13,l[p|256]=13)}const c=new Uint32Array(2048),f=new Uint32Array(64),h=new Uint32Array(64);for(let p=1;p<1024;++p){let m=p<<13,g=0;for(;(m&8388608)===0;)m<<=1,g-=8388608;m&=-8388609,g+=947912704,c[p]=m|g}for(let p=1024;p<2048;++p)c[p]=939524096+(p-1024<<13);for(let p=1;p<31;++p)f[p]=p<<23;f[31]=1199570944,f[32]=2147483648;for(let p=33;p<63;++p)f[p]=2147483648+(p-32<<23);f[63]=3347054592;for(let p=1;p<64;++p)p!==32&&(h[p]=1024);return{floatView:e,uint32View:i,baseTable:r,shiftTable:l,mantissaTable:c,exponentTable:f,offsetTable:h}}function iM(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Bt(s,-65504,65504),Ea.floatView[0]=s;const e=Ea.uint32View[0],i=e>>23&511;return Ea.baseTable[i]+((e&8388607)>>Ea.shiftTable[i])}function aM(s){const e=s>>10;return Ea.uint32View[0]=Ea.mantissaTable[Ea.offsetTable[e]+(s&1023)]+Ea.exponentTable[e],Ea.floatView[0]}class rM{static toHalfFloat(e){return iM(e)}static fromHalfFloat(e){return aM(e)}}const xn=new ne,Pc=new Rt;let sM=0;class kt{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=Tv,this.updateRanges=[],this.gpuType=Ta,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Pc.fromBufferAttribute(this,i),Pc.applyMatrix3(e),this.setXY(i,Pc.x,Pc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Xo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=fi(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Xo(i,this.array)),i}setX(e,i){return this.normalized&&(i=fi(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Xo(i,this.array)),i}setY(e,i){return this.normalized&&(i=fi(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Xo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=fi(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Xo(i,this.array)),i}setW(e,i){return this.normalized&&(i=fi(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=fi(i,this.array),r=fi(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=fi(i,this.array),r=fi(r,this.array),l=fi(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=fi(i,this.array),r=fi(r,this.array),l=fi(l,this.array),c=fi(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tv&&(e.usage=this.usage),e}}class sx extends kt{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class ox extends kt{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Cn extends kt{constructor(e,i,r){super(new Float32Array(e),i,r)}}let oM=0;const Ni=new fn,ed=new $n,Ps=new ne,Si=new fl,Zo=new fl,Rn=new ne;class Dn extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nx(e)?ox:sx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new wt().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,i,r){return Ni.makeTranslation(e,i,r),this.applyMatrix4(Ni),this}scale(e,i,r){return Ni.makeScale(e,i,r),this.applyMatrix4(Ni),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Cn(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];Si.setFromBufferAttribute(c),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const r=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const h=i[c];Zo.setFromBufferAttribute(h),this.morphTargetsRelative?(Rn.addVectors(Si.min,Zo.min),Si.expandByPoint(Rn),Rn.addVectors(Si.max,Zo.max),Si.expandByPoint(Rn)):(Si.expandByPoint(Zo.min),Si.expandByPoint(Zo.max))}Si.getCenter(r);let l=0;for(let c=0,f=e.count;c<f;c++)Rn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(Rn));if(i)for(let c=0,f=i.length;c<f;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)Rn.fromBufferAttribute(h,m),p&&(Ps.fromBufferAttribute(e,m),Rn.add(Ps)),l=Math.max(l,r.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),h=[],p=[];for(let Y=0;Y<r.count;Y++)h[Y]=new ne,p[Y]=new ne;const m=new ne,g=new ne,_=new ne,v=new Rt,b=new Rt,M=new Rt,E=new ne,S=new ne;function x(Y,C,T){m.fromBufferAttribute(r,Y),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,T),v.fromBufferAttribute(c,Y),b.fromBufferAttribute(c,C),M.fromBufferAttribute(c,T),g.sub(m),_.sub(m),b.sub(v),M.sub(v);const F=1/(b.x*M.y-M.x*b.y);isFinite(F)&&(E.copy(g).multiplyScalar(M.y).addScaledVector(_,-b.y).multiplyScalar(F),S.copy(_).multiplyScalar(b.x).addScaledVector(g,-M.x).multiplyScalar(F),h[Y].add(E),h[C].add(E),h[T].add(E),p[Y].add(S),p[C].add(S),p[T].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let Y=0,C=P.length;Y<C;++Y){const T=P[Y],F=T.start,ae=T.count;for(let Q=F,ie=F+ae;Q<ie;Q+=3)x(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const D=new ne,L=new ne,k=new ne,H=new ne;function B(Y){k.fromBufferAttribute(l,Y),H.copy(k);const C=h[Y];D.copy(C),D.sub(k.multiplyScalar(k.dot(C))).normalize(),L.crossVectors(H,C);const F=L.dot(p[Y])<0?-1:1;f.setXYZW(Y,D.x,D.y,D.z,F)}for(let Y=0,C=P.length;Y<C;++Y){const T=P[Y],F=T.start,ae=T.count;for(let Q=F,ie=F+ae;Q<ie;Q+=3)B(e.getX(Q+0)),B(e.getX(Q+1)),B(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new kt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let v=0,b=r.count;v<b;v++)r.setXYZ(v,0,0,0);const l=new ne,c=new ne,f=new ne,h=new ne,p=new ne,m=new ne,g=new ne,_=new ne;if(e)for(let v=0,b=e.count;v<b;v+=3){const M=e.getX(v+0),E=e.getX(v+1),S=e.getX(v+2);l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,E),f.fromBufferAttribute(i,S),g.subVectors(f,c),_.subVectors(l,c),g.cross(_),h.fromBufferAttribute(r,M),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),h.add(g),p.add(g),m.add(g),r.setXYZ(M,h.x,h.y,h.z),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(S,m.x,m.y,m.z)}else for(let v=0,b=i.count;v<b;v+=3)l.fromBufferAttribute(i,v+0),c.fromBufferAttribute(i,v+1),f.fromBufferAttribute(i,v+2),g.subVectors(f,c),_.subVectors(l,c),g.cross(_),r.setXYZ(v+0,g.x,g.y,g.z),r.setXYZ(v+1,g.x,g.y,g.z),r.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Rn.fromBufferAttribute(e,i),Rn.normalize(),e.setXYZ(i,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(h,p){const m=h.array,g=h.itemSize,_=h.normalized,v=new m.constructor(p.length*g);let b=0,M=0;for(let E=0,S=p.length;E<S;E++){h.isInterleavedBufferAttribute?b=p[E]*h.data.stride+h.offset:b=p[E]*g;for(let x=0;x<g;x++)v[M++]=m[b++]}return new kt(v,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Dn,r=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=e(p,r);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,_=m.length;g<_;g++){const v=m[g],b=e(v,r);p.push(b)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,p=f.length;h<p;h++){const m=f[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,v=m.length;_<v;_++){const b=m[_];g.push(b.toJSON(e.data))}g.length>0&&(l[p]=g,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=e.morphAttributes;for(const m in c){const g=[],_=c[m];for(let v=0,b=_.length;v<b;v++)g.push(_[v].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let m=0,g=f.length;m<g;m++){const _=f[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hv=new fn,Lr=new Sp,Oc=new hl,kv=new ne,Bc=new ne,zc=new ne,Fc=new ne,td=new ne,Ic=new ne,Gv=new ne,Hc=new ne;class Kn extends $n{constructor(e=new Dn,i=new Mp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,f=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){Ic.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],_=c[p];g!==0&&(td.fromBufferAttribute(_,e),f?Ic.addScaledVector(td,g):Ic.addScaledVector(td.sub(i),g))}i.add(Ic)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Oc.copy(r.boundingSphere),Oc.applyMatrix4(c),Lr.copy(e.ray).recast(e.near),!(Oc.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Oc,kv)===null||Lr.origin.distanceToSquared(kv)>(e.far-e.near)**2))&&(Hv.copy(c).invert(),Lr.copy(e.ray).applyMatrix4(Hv),!(r.boundingBox!==null&&Lr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Lr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,f=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,_=c.attributes.normal,v=c.groups,b=c.drawRange;if(h!==null)if(Array.isArray(f))for(let M=0,E=v.length;M<E;M++){const S=v[M],x=f[S.materialIndex],P=Math.max(S.start,b.start),D=Math.min(h.count,Math.min(S.start+S.count,b.start+b.count));for(let L=P,k=D;L<k;L+=3){const H=h.getX(L),B=h.getX(L+1),Y=h.getX(L+2);l=kc(this,x,e,r,m,g,_,H,B,Y),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const M=Math.max(0,b.start),E=Math.min(h.count,b.start+b.count);for(let S=M,x=E;S<x;S+=3){const P=h.getX(S),D=h.getX(S+1),L=h.getX(S+2);l=kc(this,f,e,r,m,g,_,P,D,L),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let M=0,E=v.length;M<E;M++){const S=v[M],x=f[S.materialIndex],P=Math.max(S.start,b.start),D=Math.min(p.count,Math.min(S.start+S.count,b.start+b.count));for(let L=P,k=D;L<k;L+=3){const H=L,B=L+1,Y=L+2;l=kc(this,x,e,r,m,g,_,H,B,Y),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const M=Math.max(0,b.start),E=Math.min(p.count,b.start+b.count);for(let S=M,x=E;S<x;S+=3){const P=S,D=S+1,L=S+2;l=kc(this,f,e,r,m,g,_,P,D,L),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function lM(s,e,i,r,l,c,f,h){let p;if(e.side===Jn?p=r.intersectTriangle(f,c,l,!0,h):p=r.intersectTriangle(l,c,f,e.side===hr,h),p===null)return null;Hc.copy(h),Hc.applyMatrix4(s.matrixWorld);const m=i.ray.origin.distanceTo(Hc);return m<i.near||m>i.far?null:{distance:m,point:Hc.clone(),object:s}}function kc(s,e,i,r,l,c,f,h,p,m){s.getVertexPosition(h,Bc),s.getVertexPosition(p,zc),s.getVertexPosition(m,Fc);const g=lM(s,e,i,r,Bc,zc,Fc,Gv);if(g){const _=new ne;Gi.getBarycoord(Gv,Bc,zc,Fc,_),l&&(g.uv=Gi.getInterpolatedAttribute(l,h,p,m,_,new Rt)),c&&(g.uv1=Gi.getInterpolatedAttribute(c,h,p,m,_,new Rt)),f&&(g.normal=Gi.getInterpolatedAttribute(f,h,p,m,_,new ne),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const v={a:h,b:p,c:m,normal:new ne,materialIndex:0};Gi.getNormal(Bc,zc,Fc,v.normal),g.face=v,g.barycoord=_}return g}class dl extends Dn{constructor(e=1,i=1,r=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:f};const h=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const p=[],m=[],g=[],_=[];let v=0,b=0;M("z","y","x",-1,-1,r,i,e,f,c,0),M("z","y","x",1,-1,r,i,-e,f,c,1),M("x","z","y",1,1,e,r,i,l,f,2),M("x","z","y",1,-1,e,r,-i,l,f,3),M("x","y","z",1,-1,e,i,r,l,c,4),M("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new Cn(m,3)),this.setAttribute("normal",new Cn(g,3)),this.setAttribute("uv",new Cn(_,2));function M(E,S,x,P,D,L,k,H,B,Y,C){const T=L/B,F=k/Y,ae=L/2,Q=k/2,ie=H/2,te=B+1,U=Y+1;let z=0,W=0;const ge=new ne;for(let de=0;de<U;de++){const N=de*F-Q;for(let J=0;J<te;J++){const pe=J*T-ae;ge[E]=pe*P,ge[S]=N*D,ge[x]=ie,m.push(ge.x,ge.y,ge.z),ge[E]=0,ge[S]=0,ge[x]=H>0?1:-1,g.push(ge.x,ge.y,ge.z),_.push(J/B),_.push(1-de/Y),z+=1}}for(let de=0;de<Y;de++)for(let N=0;N<B;N++){const J=v+N+te*de,pe=v+N+te*(de+1),V=v+(N+1)+te*(de+1),q=v+(N+1)+te*de;p.push(J,pe,q),p.push(pe,V,q),W+=6}h.addGroup(b,W,C),b+=W,v+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function jn(s){const e={};for(let i=0;i<s.length;i++){const r=Zs(s[i]);for(const l in r)e[l]=r[l]}return e}function cM(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function lx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qt.workingColorSpace}const uM={clone:Zs,merge:jn};var fM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fM,this.fragmentShader=hM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=cM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class cx extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=Aa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rr=new ne,Vv=new Rt,Wv=new Rt;class Pi extends cx{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=lp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lp*2*Math.atan(Math.tan(Oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,i){return this.getViewBounds(e,Vv,Wv),i.subVectors(Wv,Vv)}setViewOffset(e,i,r,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Oh*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;c+=f.offsetX*l/p,i-=f.offsetY*r/m,l*=f.width/p,r*=f.height/m}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Os=-90,Bs=1;class dM extends $n{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Pi(Os,Bs,e,i);l.layers=this.layers,this.add(l);const c=new Pi(Os,Bs,e,i);c.layers=this.layers,this.add(c);const f=new Pi(Os,Bs,e,i);f.layers=this.layers,this.add(f);const h=new Pi(Os,Bs,e,i);h.layers=this.layers,this.add(h);const p=new Pi(Os,Bs,e,i);p.layers=this.layers,this.add(p);const m=new Pi(Os,Bs,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,f,h,p]=i;for(const m of i)this.remove(m);if(e===Aa)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===fu)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,p,m,g]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,f),e.setRenderTarget(r,2,l),e.render(i,h),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,m),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,l),e.render(i,g),e.setRenderTarget(_,v,b),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class ux extends Vn{constructor(e=[],i=Ys,r,l,c,f,h,p,m,g){super(e,i,r,l,c,f,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pM extends Zi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new ux(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:bn}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new dl(5,5,5),c=new Qn({name:"CubemapFromEquirect",uniforms:Zs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Jn,blending:cr});c.uniforms.tEquirect.value=i;const f=new Kn(l,c),h=i.minFilter;return i.minFilter===kr&&(i.minFilter=bn),new dM(1,10,this).update(e,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,r,l);e.setRenderTarget(c)}}class lr extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mM={type:"move"};class nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,f=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){f=!0;for(const E of e.hand.values()){const S=i.getJointPose(E,r),x=this._getHandJoint(m,E);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=g.position.distanceTo(_.position),b=.02,M=.005;m.inputState.pinching&&v>b+M?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=b-M&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(mM)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new lr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class Gr extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ca,this.environmentIntensity=1,this.environmentRotation=new Ca,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Ep extends Vn{constructor(e=null,i=1,r=1,l,c,f,h,p,m=Ei,g=Ei,_,v){super(null,f,h,p,m,g,l,c,_,v),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const id=new ne,gM=new ne,vM=new wt;class Br{constructor(e=new ne(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=id.subVectors(r,i).cross(gM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(id),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||vM.getNormalMatrix(e),l=this.coplanarPoint(id).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Nr=new hl,Gc=new ne;class fx{constructor(e=new Br,i=new Br,r=new Br,l=new Br,c=new Br,f=new Br){this.planes=[e,i,r,l,c,f]}set(e,i,r,l,c,f){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(c),h[5].copy(f),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Aa){const r=this.planes,l=e.elements,c=l[0],f=l[1],h=l[2],p=l[3],m=l[4],g=l[5],_=l[6],v=l[7],b=l[8],M=l[9],E=l[10],S=l[11],x=l[12],P=l[13],D=l[14],L=l[15];if(r[0].setComponents(p-c,v-m,S-b,L-x).normalize(),r[1].setComponents(p+c,v+m,S+b,L+x).normalize(),r[2].setComponents(p+f,v+g,S+M,L+P).normalize(),r[3].setComponents(p-f,v-g,S-M,L-P).normalize(),r[4].setComponents(p-h,v-_,S-E,L-D).normalize(),i===Aa)r[5].setComponents(p+h,v+_,S+E,L+D).normalize();else if(i===fu)r[5].setComponents(h,_,E,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Nr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){return Nr.center.set(0,0,0),Nr.radius=.7071067811865476,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Gc.x=l.normal.x>0?e.max.x:e.min.x,Gc.y=l.normal.y>0?e.max.y:e.min.y,Gc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hx extends $s{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const hu=new ne,du=new ne,qv=new fn,Qo=new Sp,Vc=new hl,ad=new ne,Xv=new ne;class _M extends $n{constructor(e=new Dn,i=new hx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,c=i.count;l<c;l++)hu.fromBufferAttribute(i,l-1),du.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=hu.distanceTo(du);e.setAttribute("lineDistance",new Cn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Vc.copy(r.boundingSphere),Vc.applyMatrix4(l),Vc.radius+=c,e.ray.intersectsSphere(Vc)===!1)return;qv.copy(l).invert(),Qo.copy(e.ray).applyMatrix4(qv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=r.index,v=r.attributes.position;if(g!==null){const b=Math.max(0,f.start),M=Math.min(g.count,f.start+f.count);for(let E=b,S=M-1;E<S;E+=m){const x=g.getX(E),P=g.getX(E+1),D=Wc(this,e,Qo,p,x,P,E);D&&i.push(D)}if(this.isLineLoop){const E=g.getX(M-1),S=g.getX(b),x=Wc(this,e,Qo,p,E,S,M-1);x&&i.push(x)}}else{const b=Math.max(0,f.start),M=Math.min(v.count,f.start+f.count);for(let E=b,S=M-1;E<S;E+=m){const x=Wc(this,e,Qo,p,E,E+1,E);x&&i.push(x)}if(this.isLineLoop){const E=Wc(this,e,Qo,p,M-1,b,M-1);E&&i.push(E)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Wc(s,e,i,r,l,c,f){const h=s.geometry.attributes.position;if(hu.fromBufferAttribute(h,l),du.fromBufferAttribute(h,c),i.distanceSqToSegment(hu,du,ad,Xv)>r)return;ad.applyMatrix4(s.matrixWorld);const m=e.ray.origin.distanceTo(ad);if(!(m<e.near||m>e.far))return{distance:m,point:Xv.clone().applyMatrix4(s.matrixWorld),index:f,face:null,faceIndex:null,barycoord:null,object:s}}class xM extends $s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yv=new fn,cp=new Sp,qc=new hl,Xc=new ne;class su extends $n{constructor(e=new Dn,i=new xM){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),qc.copy(r.boundingSphere),qc.applyMatrix4(l),qc.radius+=c,e.ray.intersectsSphere(qc)===!1)return;Yv.copy(l).invert(),cp.copy(e.ray).applyMatrix4(Yv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=r.index,_=r.attributes.position;if(m!==null){const v=Math.max(0,f.start),b=Math.min(m.count,f.start+f.count);for(let M=v,E=b;M<E;M++){const S=m.getX(M);Xc.fromBufferAttribute(_,S),jv(Xc,S,p,l,e,i,this)}}else{const v=Math.max(0,f.start),b=Math.min(_.count,f.start+f.count);for(let M=v,E=b;M<E;M++)Xc.fromBufferAttribute(_,M),jv(Xc,M,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function jv(s,e,i,r,l,c,f){const h=cp.distanceSqToPoint(s);if(h<i){const p=new ne;cp.closestPointToPoint(s,p),p.applyMatrix4(r);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:f})}}class dx extends Vn{constructor(e,i,r=qr,l,c,f,h=Ei,p=Ei,m,g=rl){if(g!==rl&&g!==sl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,c,f,h,p,g,r,m),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class xu extends Dn{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,f=i/2,h=Math.floor(r),p=Math.floor(l),m=h+1,g=p+1,_=e/h,v=i/p,b=[],M=[],E=[],S=[];for(let x=0;x<g;x++){const P=x*v-f;for(let D=0;D<m;D++){const L=D*_-c;M.push(L,-P,0),E.push(0,0,1),S.push(D/h),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let P=0;P<h;P++){const D=P+m*x,L=P+m*(x+1),k=P+1+m*(x+1),H=P+1+m*x;b.push(D,L,H),b.push(L,k,H)}this.setIndex(b),this.setAttribute("position",new Cn(M,3)),this.setAttribute("normal",new Cn(E,3)),this.setAttribute("uv",new Cn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xu(e.width,e.height,e.widthSegments,e.heightSegments)}}class wp extends Dn{constructor(e=1,i=32,r=16,l=0,c=Math.PI*2,f=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:f,thetaLength:h},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(f+h,Math.PI);let m=0;const g=[],_=new ne,v=new ne,b=[],M=[],E=[],S=[];for(let x=0;x<=r;x++){const P=[],D=x/r;let L=0;x===0&&f===0?L=.5/i:x===r&&p===Math.PI&&(L=-.5/i);for(let k=0;k<=i;k++){const H=k/i;_.x=-e*Math.cos(l+H*c)*Math.sin(f+D*h),_.y=e*Math.cos(f+D*h),_.z=e*Math.sin(l+H*c)*Math.sin(f+D*h),M.push(_.x,_.y,_.z),v.copy(_).normalize(),E.push(v.x,v.y,v.z),S.push(H+L,1-D),P.push(m++)}g.push(P)}for(let x=0;x<r;x++)for(let P=0;P<i;P++){const D=g[x][P+1],L=g[x][P],k=g[x+1][P],H=g[x+1][P+1];(x!==0||f>0)&&b.push(D,L,H),(x!==r-1||p<Math.PI)&&b.push(L,k,H)}this.setIndex(b),this.setAttribute("position",new Cn(M,3)),this.setAttribute("normal",new Cn(E,3)),this.setAttribute("uv",new Cn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yM extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=TS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bM extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Kv={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class SM{constructor(e,i,r){const l=this;let c=!1,f=0,h=0,p;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=r,this.itemStart=function(g){h++,c===!1&&l.onStart!==void 0&&l.onStart(g,f,h),c=!0},this.itemEnd=function(g){f++,l.onProgress!==void 0&&l.onProgress(g,f,h),f===h&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(g){l.onError!==void 0&&l.onError(g)},this.resolveURL=function(g){return p?p(g):g},this.setURLModifier=function(g){return p=g,this},this.addHandler=function(g,_){return m.push(g,_),this},this.removeHandler=function(g){const _=m.indexOf(g);return _!==-1&&m.splice(_,2),this},this.getHandler=function(g){for(let _=0,v=m.length;_<v;_+=2){const b=m[_],M=m[_+1];if(b.global&&(b.lastIndex=0),b.test(g))return M}return null}}}const MM=new SM;class Tp{constructor(e){this.manager=e!==void 0?e:MM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const r=this;return new Promise(function(l,c){r.load(e,l,i,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Tp.DEFAULT_MATERIAL_NAME="__DEFAULT";class EM extends Tp{constructor(e){super(e)}load(e,i,r,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,f=Kv.get(e);if(f!==void 0)return c.manager.itemStart(e),setTimeout(function(){i&&i(f),c.manager.itemEnd(e)},0),f;const h=ol("img");function p(){g(),Kv.add(e,this),i&&i(this),c.manager.itemEnd(e)}function m(_){g(),l&&l(_),c.manager.itemError(e),c.manager.itemEnd(e)}function g(){h.removeEventListener("load",p,!1),h.removeEventListener("error",m,!1)}return h.addEventListener("load",p,!1),h.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),c.manager.itemStart(e),h.src=e,h}}class wM extends Tp{constructor(e){super(e)}load(e,i,r,l){const c=new Vn,f=new EM(this.manager);return f.setCrossOrigin(this.crossOrigin),f.setPath(this.path),f.load(e,function(h){c.image=h,c.needsUpdate=!0,i!==void 0&&i(c)},r,l),c}}class pu extends cx{constructor(e=-1,i=1,r=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,f=r+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,f=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class TM extends Pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class AM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=Zv();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function Zv(){return performance.now()}function Qv(s,e,i,r){const l=RM(r);switch(i){case j_:return s*e;case Z_:return s*e;case Q_:return s*e*2;case J_:return s*e/l.components*l.byteLength;case _p:return s*e/l.components*l.byteLength;case $_:return s*e*2/l.components*l.byteLength;case xp:return s*e*2/l.components*l.byteLength;case K_:return s*e*3/l.components*l.byteLength;case Zn:return s*e*4/l.components*l.byteLength;case yp:return s*e*4/l.components*l.byteLength;case eu:case tu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nu:case iu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zd:case Id:return Math.max(s,16)*Math.max(e,8)/4;case Bd:case Fd:return Math.max(s,8)*Math.max(e,8)/2;case Hd:case kd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Gd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case qd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Qd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $d:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ep:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case tp:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case np:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case au:case ip:case ap:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ex:case rp:return Math.ceil(s/4)*Math.ceil(e/4)*8;case sp:case op:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function RM(s){switch(s){case hi:case q_:return{byteLength:1,components:1};case il:case X_:case dr:return{byteLength:2,components:1};case gp:case vp:return{byteLength:2,components:4};case qr:case mp:case Ta:return{byteLength:4,components:1};case Y_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function px(){let s=null,e=!1,i=null,r=null;function l(c,f){i(c,f),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function CM(s){const e=new WeakMap;function i(h,p){const m=h.array,g=h.usage,_=m.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,m,g),h.onUploadCallback();let b;if(m instanceof Float32Array)b=s.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?b=s.HALF_FLOAT:b=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)b=s.SHORT;else if(m instanceof Uint32Array)b=s.UNSIGNED_INT;else if(m instanceof Int32Array)b=s.INT;else if(m instanceof Int8Array)b=s.BYTE;else if(m instanceof Uint8Array)b=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)b=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:b,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,p,m){const g=p.array,_=p.updateRanges;if(s.bindBuffer(m,h),_.length===0)s.bufferSubData(m,0,g);else{_.sort((b,M)=>b.start-M.start);let v=0;for(let b=1;b<_.length;b++){const M=_[v],E=_[b];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++v,_[v]=E)}_.length=v+1;for(let b=0,M=_.length;b<M;b++){const E=_[b];s.bufferSubData(m,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(s.deleteBuffer(p.buffer),e.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:f}}var DM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UM=`#ifdef USE_ALPHAHASH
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
#endif`,LM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,BM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FM=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,IM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VM=`#ifdef USE_IRIDESCENCE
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
#endif`,WM=`#ifdef USE_BUMPMAP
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
#endif`,qM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ZM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,QM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,JM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$M=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,e1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,t1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,S1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,R1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,C1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`#ifdef USE_MORPHTARGETS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J1=`#ifdef USE_NORMALMAP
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
#endif`,$1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,dE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,pE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,mE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gE=`#ifdef USE_SKINNING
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
#endif`,vE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_E=`#ifdef USE_SKINNING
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
#endif`,xE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ME=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,EE=`#ifdef USE_TRANSMISSION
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
#endif`,wE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,DE=`uniform sampler2D t2D;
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
}`,UE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OE=`#include <common>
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
}`,BE=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zE=`#define DISTANCE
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
}`,FE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,IE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kE=`uniform float scale;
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
}`,GE=`uniform vec3 diffuse;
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
}`,VE=`#include <common>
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
}`,WE=`uniform vec3 diffuse;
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
}`,qE=`#define LAMBERT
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
}`,XE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,YE=`#define MATCAP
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
}`,jE=`#define MATCAP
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
}`,KE=`#define NORMAL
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
}`,ZE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QE=`#define PHONG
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
}`,JE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$E=`#define STANDARD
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
}`,ew=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,tw=`#define TOON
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
}`,nw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,iw=`uniform float size;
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
}`,aw=`uniform vec3 diffuse;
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
}`,rw=`#include <common>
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
}`,sw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ow=`uniform float rotation;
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
}`,lw=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:DM,alphahash_pars_fragment:UM,alphamap_fragment:LM,alphamap_pars_fragment:NM,alphatest_fragment:PM,alphatest_pars_fragment:OM,aomap_fragment:BM,aomap_pars_fragment:zM,batching_pars_vertex:FM,batching_vertex:IM,begin_vertex:HM,beginnormal_vertex:kM,bsdfs:GM,iridescence_fragment:VM,bumpmap_pars_fragment:WM,clipping_planes_fragment:qM,clipping_planes_pars_fragment:XM,clipping_planes_pars_vertex:YM,clipping_planes_vertex:jM,color_fragment:KM,color_pars_fragment:ZM,color_pars_vertex:QM,color_vertex:JM,common:$M,cube_uv_reflection_fragment:e1,defaultnormal_vertex:t1,displacementmap_pars_vertex:n1,displacementmap_vertex:i1,emissivemap_fragment:a1,emissivemap_pars_fragment:r1,colorspace_fragment:s1,colorspace_pars_fragment:o1,envmap_fragment:l1,envmap_common_pars_fragment:c1,envmap_pars_fragment:u1,envmap_pars_vertex:f1,envmap_physical_pars_fragment:S1,envmap_vertex:h1,fog_vertex:d1,fog_pars_vertex:p1,fog_fragment:m1,fog_pars_fragment:g1,gradientmap_pars_fragment:v1,lightmap_pars_fragment:_1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:y1,lights_pars_begin:b1,lights_toon_fragment:M1,lights_toon_pars_fragment:E1,lights_phong_fragment:w1,lights_phong_pars_fragment:T1,lights_physical_fragment:A1,lights_physical_pars_fragment:R1,lights_fragment_begin:C1,lights_fragment_maps:D1,lights_fragment_end:U1,logdepthbuf_fragment:L1,logdepthbuf_pars_fragment:N1,logdepthbuf_pars_vertex:P1,logdepthbuf_vertex:O1,map_fragment:B1,map_pars_fragment:z1,map_particle_fragment:F1,map_particle_pars_fragment:I1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:k1,morphinstance_vertex:G1,morphcolor_vertex:V1,morphnormal_vertex:W1,morphtarget_pars_vertex:q1,morphtarget_vertex:X1,normal_fragment_begin:Y1,normal_fragment_maps:j1,normal_pars_fragment:K1,normal_pars_vertex:Z1,normal_vertex:Q1,normalmap_pars_fragment:J1,clearcoat_normal_fragment_begin:$1,clearcoat_normal_fragment_maps:eE,clearcoat_pars_fragment:tE,iridescence_pars_fragment:nE,opaque_fragment:iE,packing:aE,premultiplied_alpha_fragment:rE,project_vertex:sE,dithering_fragment:oE,dithering_pars_fragment:lE,roughnessmap_fragment:cE,roughnessmap_pars_fragment:uE,shadowmap_pars_fragment:fE,shadowmap_pars_vertex:hE,shadowmap_vertex:dE,shadowmask_pars_fragment:pE,skinbase_vertex:mE,skinning_pars_vertex:gE,skinning_vertex:vE,skinnormal_vertex:_E,specularmap_fragment:xE,specularmap_pars_fragment:yE,tonemapping_fragment:bE,tonemapping_pars_fragment:SE,transmission_fragment:ME,transmission_pars_fragment:EE,uv_pars_fragment:wE,uv_pars_vertex:TE,uv_vertex:AE,worldpos_vertex:RE,background_vert:CE,background_frag:DE,backgroundCube_vert:UE,backgroundCube_frag:LE,cube_vert:NE,cube_frag:PE,depth_vert:OE,depth_frag:BE,distanceRGBA_vert:zE,distanceRGBA_frag:FE,equirect_vert:IE,equirect_frag:HE,linedashed_vert:kE,linedashed_frag:GE,meshbasic_vert:VE,meshbasic_frag:WE,meshlambert_vert:qE,meshlambert_frag:XE,meshmatcap_vert:YE,meshmatcap_frag:jE,meshnormal_vert:KE,meshnormal_frag:ZE,meshphong_vert:QE,meshphong_frag:JE,meshphysical_vert:$E,meshphysical_frag:ew,meshtoon_vert:tw,meshtoon_frag:nw,points_vert:iw,points_frag:aw,shadow_vert:rw,shadow_frag:sw,sprite_vert:ow,sprite_frag:lw},qe={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},ji={basic:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xt(0)}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:jn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:jn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Xt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:jn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:jn([qe.points,qe.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:jn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:jn([qe.common,qe.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:jn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:jn([qe.sprite,qe.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distanceRGBA:{uniforms:jn([qe.common,qe.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distanceRGBA_vert,fragmentShader:At.distanceRGBA_frag},shadow:{uniforms:jn([qe.lights,qe.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};ji.physical={uniforms:jn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};const Yc={r:0,b:0,g:0},Pr=new Ca,cw=new fn;function uw(s,e,i,r,l,c,f){const h=new Xt(0);let p=c===!0?0:1,m,g,_=null,v=0,b=null;function M(D){let L=D.isScene===!0?D.background:null;return L&&L.isTexture&&(L=(D.backgroundBlurriness>0?i:e).get(L)),L}function E(D){let L=!1;const k=M(D);k===null?x(h,p):k&&k.isColor&&(x(k,1),L=!0);const H=s.xr.getEnvironmentBlendMode();H==="additive"?r.buffers.color.setClear(0,0,0,1,f):H==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,f),(s.autoClear||L)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(D,L){const k=M(L);k&&(k.isCubeTexture||k.mapping===_u)?(g===void 0&&(g=new Kn(new dl(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Zs(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(H,B,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),Pr.copy(L.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),g.material.uniforms.envMap.value=k,g.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(cw.makeRotationFromEuler(Pr)),g.material.toneMapped=qt.getTransfer(k.colorSpace)!==en,(_!==k||v!==k.version||b!==s.toneMapping)&&(g.material.needsUpdate=!0,_=k,v=k.version,b=s.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null)):k&&k.isTexture&&(m===void 0&&(m=new Kn(new xu(2,2),new Qn({name:"BackgroundMaterial",uniforms:Zs(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=k,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=qt.getTransfer(k.colorSpace)!==en,k.matrixAutoUpdate===!0&&k.updateMatrix(),m.material.uniforms.uvTransform.value.copy(k.matrix),(_!==k||v!==k.version||b!==s.toneMapping)&&(m.material.needsUpdate=!0,_=k,v=k.version,b=s.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null))}function x(D,L){D.getRGB(Yc,lx(s)),r.buffers.color.setClear(Yc.r,Yc.g,Yc.b,L,f)}function P(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(D,L=1){h.set(D),p=L,x(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(D){p=D,x(h,p)},render:E,addToRenderList:S,dispose:P}}function fw(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=v(null);let c=l,f=!1;function h(T,F,ae,Q,ie){let te=!1;const U=_(Q,ae,F);c!==U&&(c=U,m(c.object)),te=b(T,Q,ae,ie),te&&M(T,Q,ae,ie),ie!==null&&e.update(ie,s.ELEMENT_ARRAY_BUFFER),(te||f)&&(f=!1,L(T,F,ae,Q),ie!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function p(){return s.createVertexArray()}function m(T){return s.bindVertexArray(T)}function g(T){return s.deleteVertexArray(T)}function _(T,F,ae){const Q=ae.wireframe===!0;let ie=r[T.id];ie===void 0&&(ie={},r[T.id]=ie);let te=ie[F.id];te===void 0&&(te={},ie[F.id]=te);let U=te[Q];return U===void 0&&(U=v(p()),te[Q]=U),U}function v(T){const F=[],ae=[],Q=[];for(let ie=0;ie<i;ie++)F[ie]=0,ae[ie]=0,Q[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ae,attributeDivisors:Q,object:T,attributes:{},index:null}}function b(T,F,ae,Q){const ie=c.attributes,te=F.attributes;let U=0;const z=ae.getAttributes();for(const W in z)if(z[W].location>=0){const de=ie[W];let N=te[W];if(N===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(N=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(N=T.instanceColor)),de===void 0||de.attribute!==N||N&&de.data!==N.data)return!0;U++}return c.attributesNum!==U||c.index!==Q}function M(T,F,ae,Q){const ie={},te=F.attributes;let U=0;const z=ae.getAttributes();for(const W in z)if(z[W].location>=0){let de=te[W];de===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(de=T.instanceColor));const N={};N.attribute=de,de&&de.data&&(N.data=de.data),ie[W]=N,U++}c.attributes=ie,c.attributesNum=U,c.index=Q}function E(){const T=c.newAttributes;for(let F=0,ae=T.length;F<ae;F++)T[F]=0}function S(T){x(T,0)}function x(T,F){const ae=c.newAttributes,Q=c.enabledAttributes,ie=c.attributeDivisors;ae[T]=1,Q[T]===0&&(s.enableVertexAttribArray(T),Q[T]=1),ie[T]!==F&&(s.vertexAttribDivisor(T,F),ie[T]=F)}function P(){const T=c.newAttributes,F=c.enabledAttributes;for(let ae=0,Q=F.length;ae<Q;ae++)F[ae]!==T[ae]&&(s.disableVertexAttribArray(ae),F[ae]=0)}function D(T,F,ae,Q,ie,te,U){U===!0?s.vertexAttribIPointer(T,F,ae,ie,te):s.vertexAttribPointer(T,F,ae,Q,ie,te)}function L(T,F,ae,Q){E();const ie=Q.attributes,te=ae.getAttributes(),U=F.defaultAttributeValues;for(const z in te){const W=te[z];if(W.location>=0){let ge=ie[z];if(ge===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(ge=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(ge=T.instanceColor)),ge!==void 0){const de=ge.normalized,N=ge.itemSize,J=e.get(ge);if(J===void 0)continue;const pe=J.buffer,V=J.type,q=J.bytesPerElement,me=V===s.INT||V===s.UNSIGNED_INT||ge.gpuType===mp;if(ge.isInterleavedBufferAttribute){const ve=ge.data,Ae=ve.stride,Re=ge.offset;if(ve.isInstancedInterleavedBuffer){for(let Ge=0;Ge<W.locationSize;Ge++)x(W.location+Ge,ve.meshPerAttribute);T.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ge=0;Ge<W.locationSize;Ge++)S(W.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,pe);for(let Ge=0;Ge<W.locationSize;Ge++)D(W.location+Ge,N/W.locationSize,V,de,Ae*q,(Re+N/W.locationSize*Ge)*q,me)}else{if(ge.isInstancedBufferAttribute){for(let ve=0;ve<W.locationSize;ve++)x(W.location+ve,ge.meshPerAttribute);T.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ve=0;ve<W.locationSize;ve++)S(W.location+ve);s.bindBuffer(s.ARRAY_BUFFER,pe);for(let ve=0;ve<W.locationSize;ve++)D(W.location+ve,N/W.locationSize,V,de,N*q,N/W.locationSize*ve*q,me)}}else if(U!==void 0){const de=U[z];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(W.location,de);break;case 3:s.vertexAttrib3fv(W.location,de);break;case 4:s.vertexAttrib4fv(W.location,de);break;default:s.vertexAttrib1fv(W.location,de)}}}}P()}function k(){Y();for(const T in r){const F=r[T];for(const ae in F){const Q=F[ae];for(const ie in Q)g(Q[ie].object),delete Q[ie];delete F[ae]}delete r[T]}}function H(T){if(r[T.id]===void 0)return;const F=r[T.id];for(const ae in F){const Q=F[ae];for(const ie in Q)g(Q[ie].object),delete Q[ie];delete F[ae]}delete r[T.id]}function B(T){for(const F in r){const ae=r[F];if(ae[T.id]===void 0)continue;const Q=ae[T.id];for(const ie in Q)g(Q[ie].object),delete Q[ie];delete ae[T.id]}}function Y(){C(),f=!0,c!==l&&(c=l,m(c.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:C,dispose:k,releaseStatesOfGeometry:H,releaseStatesOfProgram:B,initAttributes:E,enableAttribute:S,disableUnusedAttributes:P}}function hw(s,e,i){let r;function l(m){r=m}function c(m,g){s.drawArrays(r,m,g),i.update(g,r,1)}function f(m,g,_){_!==0&&(s.drawArraysInstanced(r,m,g,_),i.update(g,r,_))}function h(m,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,g,0,_);let b=0;for(let M=0;M<_;M++)b+=g[M];i.update(b,r,1)}function p(m,g,_,v){if(_===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let M=0;M<m.length;M++)f(m[M],g[M],v[M]);else{b.multiDrawArraysInstancedWEBGL(r,m,0,g,0,v,0,_);let M=0;for(let E=0;E<_;E++)M+=g[E]*v[E];i.update(M,r,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function dw(s,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(B){return!(B!==Zn&&r.convert(B)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(B){const Y=B===dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==hi&&r.convert(B)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Ta&&!Y)}function p(B){if(B==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=i.logarithmicDepthBuffer===!0,v=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),b=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=M>0,H=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:v,maxTextures:b,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:P,maxVaryings:D,maxFragmentUniforms:L,vertexTextures:k,maxSamples:H}}function pw(s){const e=this;let i=null,r=0,l=!1,c=!1;const f=new Br,h=new wt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const b=_.length!==0||v||r!==0||l;return l=v,r=_.length,b},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,v){i=g(_,v,0)},this.setState=function(_,v,b){const M=_.clippingPlanes,E=_.clipIntersection,S=_.clipShadows,x=s.get(_);if(!l||M===null||M.length===0||c&&!S)c?g(null):m();else{const P=c?0:r,D=P*4;let L=x.clippingState||null;p.value=L,L=g(M,v,D,b);for(let k=0;k!==D;++k)L[k]=i[k];x.clippingState=L,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=P}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(_,v,b,M){const E=_!==null?_.length:0;let S=null;if(E!==0){if(S=p.value,M!==!0||S===null){const x=b+E*4,P=v.matrixWorldInverse;h.getNormalMatrix(P),(S===null||S.length<x)&&(S=new Float32Array(x));for(let D=0,L=b;D!==E;++D,L+=4)f.copy(_[D]).applyMatrix4(P,h),f.normal.toArray(S,L),S[L+3]=f.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function mw(s){let e=new WeakMap;function i(f,h){return h===Nd?f.mapping=Ys:h===Pd&&(f.mapping=js),f}function r(f){if(f&&f.isTexture){const h=f.mapping;if(h===Nd||h===Pd)if(e.has(f)){const p=e.get(f).texture;return i(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new pM(p.height);return m.fromEquirectangularTexture(s,f),e.set(f,m),f.addEventListener("dispose",l),i(m.texture,f.mapping)}else return null}}return f}function l(f){const h=f.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}const Gs=4,Jv=[.125,.215,.35,.446,.526,.582],Hr=20,rd=new pu,$v=new Xt;let sd=null,od=0,ld=0,cd=!1;const zr=(1+Math.sqrt(5))/2,zs=1/zr,e_=[new ne(-zr,zs,0),new ne(zr,zs,0),new ne(-zs,0,zr),new ne(zs,0,zr),new ne(0,zr,-zs),new ne(0,zr,zs),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)],gw=new ne;class t_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,c={}){const{size:f=256,position:h=gw}=c;sd=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,l,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sd,od,ld),this._renderer.xr.enabled=cd,e.scissorTest=!1,jc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Ys||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sd=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:dr,format:Zn,colorSpace:Ks,depthBuffer:!1},l=n_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=n_(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vw(c)),this._blurMaterial=_w(c,e,i)}return l}_compileMaterial(e){const i=new Kn(this._lodPlanes[0],e);this._renderer.compile(i,rd)}_sceneToCubeUV(e,i,r,l,c){const p=new Pi(90,1,i,r),m=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],_=this._renderer,v=_.autoClear,b=_.toneMapping;_.getClearColor($v),_.toneMapping=ur,_.autoClear=!1;const M=new Mp({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),E=new Kn(new dl,M);let S=!1;const x=e.background;x?x.isColor&&(M.color.copy(x),e.background=null,S=!0):(M.color.copy($v),S=!0);for(let P=0;P<6;P++){const D=P%3;D===0?(p.up.set(0,m[P],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+g[P],c.y,c.z)):D===1?(p.up.set(0,0,m[P]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+g[P],c.z)):(p.up.set(0,m[P],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+g[P]));const L=this._cubeSize;jc(l,D*L,P>2?L:0,L,L),_.setRenderTarget(l),S&&_.render(E,p),_.render(e,p)}E.geometry.dispose(),E.material.dispose(),_.toneMapping=b,_.autoClear=v,e.background=x}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===Ys||e.mapping===js;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=a_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=i_());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new Kn(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;jc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(f,rd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=e_[(l-c-1)%e_.length];this._blur(e,c-1,c,f,h)}i.autoClear=r}_blur(e,i,r,l,c){const f=this._pingPongRenderTarget;this._halfBlur(e,f,i,r,l,"latitudinal",c),this._halfBlur(f,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,f,h){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new Kn(this._lodPlanes[l],m),v=m.uniforms,b=this._sizeLods[r]-1,M=isFinite(c)?Math.PI/(2*b):2*Math.PI/(2*Hr-1),E=c/M,S=isFinite(c)?1+Math.floor(g*E):Hr;S>Hr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Hr}`);const x=[];let P=0;for(let B=0;B<Hr;++B){const Y=B/E,C=Math.exp(-Y*Y/2);x.push(C),B===0?P+=C:B<S&&(P+=2*C)}for(let B=0;B<x.length;B++)x[B]=x[B]/P;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=x,v.latitudinal.value=f==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:D}=this;v.dTheta.value=M,v.mipInt.value=D-r;const L=this._sizeLods[l],k=3*L*(l>D-Gs?l-D+Gs:0),H=4*(this._cubeSize-L);jc(i,k,H,3*L,2*L),p.setRenderTarget(i),p.render(_,rd)}}function vw(s){const e=[],i=[],r=[];let l=s;const c=s-Gs+1+Jv.length;for(let f=0;f<c;f++){const h=Math.pow(2,l);i.push(h);let p=1/h;f>s-Gs?p=Jv[f-s+Gs-1]:f===0&&(p=0),r.push(p);const m=1/(h-2),g=-m,_=1+m,v=[g,g,_,g,_,_,g,g,_,_,g,_],b=6,M=6,E=3,S=2,x=1,P=new Float32Array(E*M*b),D=new Float32Array(S*M*b),L=new Float32Array(x*M*b);for(let H=0;H<b;H++){const B=H%3*2/3-1,Y=H>2?0:-1,C=[B,Y,0,B+2/3,Y,0,B+2/3,Y+1,0,B,Y,0,B+2/3,Y+1,0,B,Y+1,0];P.set(C,E*M*H),D.set(v,S*M*H);const T=[H,H,H,H,H,H];L.set(T,x*M*H)}const k=new Dn;k.setAttribute("position",new kt(P,E)),k.setAttribute("uv",new kt(D,S)),k.setAttribute("faceIndex",new kt(L,x)),e.push(k),l>Gs&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function n_(s,e,i){const r=new Zi(s,e,i);return r.texture.mapping=_u,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function jc(s,e,i,r,l){s.viewport.set(e,i,r,l),s.scissor.set(e,i,r,l)}function _w(s,e,i){const r=new Float32Array(Hr),l=new ne(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function i_(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function a_(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ap(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Ap(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xw(s){let e=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const p=h.mapping,m=p===Nd||p===Pd,g=p===Ys||p===js;if(m||g){let _=e.get(h);const v=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return i===null&&(i=new t_(s)),_=m?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const b=h.image;return m&&b&&b.height>0||g&&b&&l(b)?(i===null&&(i=new t_(s)),_=m?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function l(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function yw(s){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&ru("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function bw(s,e,i,r){const l={},c=new WeakMap;function f(_){const v=_.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);v.removeEventListener("dispose",f),delete l[v.id];const b=c.get(v);b&&(e.remove(b),c.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(_,v){return l[v.id]===!0||(v.addEventListener("dispose",f),l[v.id]=!0,i.memory.geometries++),v}function p(_){const v=_.attributes;for(const b in v)e.update(v[b],s.ARRAY_BUFFER)}function m(_){const v=[],b=_.index,M=_.attributes.position;let E=0;if(b!==null){const P=b.array;E=b.version;for(let D=0,L=P.length;D<L;D+=3){const k=P[D+0],H=P[D+1],B=P[D+2];v.push(k,H,H,B,B,k)}}else if(M!==void 0){const P=M.array;E=M.version;for(let D=0,L=P.length/3-1;D<L;D+=3){const k=D+0,H=D+1,B=D+2;v.push(k,H,H,B,B,k)}}else return;const S=new(nx(v)?ox:sx)(v,1);S.version=E;const x=c.get(_);x&&e.remove(x),c.set(_,S)}function g(_){const v=c.get(_);if(v){const b=_.index;b!==null&&v.version<b.version&&m(_)}else m(_);return c.get(_)}return{get:h,update:p,getWireframeAttribute:g}}function Sw(s,e,i){let r;function l(v){r=v}let c,f;function h(v){c=v.type,f=v.bytesPerElement}function p(v,b){s.drawElements(r,b,c,v*f),i.update(b,r,1)}function m(v,b,M){M!==0&&(s.drawElementsInstanced(r,b,c,v*f,M),i.update(b,r,M))}function g(v,b,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,b,0,c,v,0,M);let S=0;for(let x=0;x<M;x++)S+=b[x];i.update(S,r,1)}function _(v,b,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<v.length;x++)m(v[x]/f,b[x],E[x]);else{S.multiDrawElementsInstancedWEBGL(r,b,0,c,v,0,E,0,M);let x=0;for(let P=0;P<M;P++)x+=b[P]*E[P];i.update(x,r,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function Mw(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,f,h){switch(i.calls++,f){case s.TRIANGLES:i.triangles+=h*(c/3);break;case s.LINES:i.lines+=h*(c/2);break;case s.LINE_STRIP:i.lines+=h*(c-1);break;case s.LINE_LOOP:i.lines+=h*c;break;case s.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function Ew(s,e,i){const r=new WeakMap,l=new Ot;function c(f,h,p){const m=f.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let v=r.get(h);if(v===void 0||v.count!==_){let T=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",T)};var b=T;v!==void 0&&v.texture.dispose();const M=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let L=0;M===!0&&(L=1),E===!0&&(L=2),S===!0&&(L=3);let k=h.attributes.position.count*L,H=1;k>e.maxTextureSize&&(H=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const B=new Float32Array(k*H*4*_),Y=new ix(B,k,H,_);Y.type=Ta,Y.needsUpdate=!0;const C=L*4;for(let F=0;F<_;F++){const ae=x[F],Q=P[F],ie=D[F],te=k*H*4*F;for(let U=0;U<ae.count;U++){const z=U*C;M===!0&&(l.fromBufferAttribute(ae,U),B[te+z+0]=l.x,B[te+z+1]=l.y,B[te+z+2]=l.z,B[te+z+3]=0),E===!0&&(l.fromBufferAttribute(Q,U),B[te+z+4]=l.x,B[te+z+5]=l.y,B[te+z+6]=l.z,B[te+z+7]=0),S===!0&&(l.fromBufferAttribute(ie,U),B[te+z+8]=l.x,B[te+z+9]=l.y,B[te+z+10]=l.z,B[te+z+11]=ie.itemSize===4?l.w:1)}}v={count:_,texture:Y,size:new Rt(k,H)},r.set(h,v),h.addEventListener("dispose",T)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",f.morphTexture,i);else{let M=0;for(let S=0;S<m.length;S++)M+=m[S];const E=h.morphTargetsRelative?1:1-M;p.getUniforms().setValue(s,"morphTargetBaseInfluence",E),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:c}}function ww(s,e,i,r){let l=new WeakMap;function c(p){const m=r.render.frame,g=p.geometry,_=e.get(p,g);if(l.get(_)!==m&&(e.update(_),l.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(i.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const v=p.skeleton;l.get(v)!==m&&(v.update(),l.set(v,m))}return _}function f(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:f}}const mx=new Vn,r_=new dx(1,1),gx=new ix,vx=new YS,_x=new ux,s_=[],o_=[],l_=new Float32Array(16),c_=new Float32Array(9),u_=new Float32Array(4);function eo(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let c=s_[l];if(c===void 0&&(c=new Float32Array(l),s_[l]=c),e!==0){r.toArray(c,0);for(let f=1,h=0;f!==e;++f)h+=i,s[f].toArray(c,h)}return c}function En(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function wn(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function yu(s,e){let i=o_[e];i===void 0&&(i=new Int32Array(e),o_[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function Tw(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function Aw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;s.uniform2fv(this.addr,e),wn(i,e)}}function Rw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(En(i,e))return;s.uniform3fv(this.addr,e),wn(i,e)}}function Cw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;s.uniform4fv(this.addr,e),wn(i,e)}}function Dw(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),wn(i,e)}else{if(En(i,r))return;u_.set(r),s.uniformMatrix2fv(this.addr,!1,u_),wn(i,r)}}function Uw(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),wn(i,e)}else{if(En(i,r))return;c_.set(r),s.uniformMatrix3fv(this.addr,!1,c_),wn(i,r)}}function Lw(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(En(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),wn(i,e)}else{if(En(i,r))return;l_.set(r),s.uniformMatrix4fv(this.addr,!1,l_),wn(i,r)}}function Nw(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function Pw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;s.uniform2iv(this.addr,e),wn(i,e)}}function Ow(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;s.uniform3iv(this.addr,e),wn(i,e)}}function Bw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;s.uniform4iv(this.addr,e),wn(i,e)}}function zw(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function Fw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(En(i,e))return;s.uniform2uiv(this.addr,e),wn(i,e)}}function Iw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(En(i,e))return;s.uniform3uiv(this.addr,e),wn(i,e)}}function Hw(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(En(i,e))return;s.uniform4uiv(this.addr,e),wn(i,e)}}function kw(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?(r_.compareFunction=tx,c=r_):c=mx,i.setTexture2D(e||c,l)}function Gw(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||vx,l)}function Vw(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||_x,l)}function Ww(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||gx,l)}function qw(s){switch(s){case 5126:return Tw;case 35664:return Aw;case 35665:return Rw;case 35666:return Cw;case 35674:return Dw;case 35675:return Uw;case 35676:return Lw;case 5124:case 35670:return Nw;case 35667:case 35671:return Pw;case 35668:case 35672:return Ow;case 35669:case 35673:return Bw;case 5125:return zw;case 36294:return Fw;case 36295:return Iw;case 36296:return Hw;case 35678:case 36198:case 36298:case 36306:case 35682:return kw;case 35679:case 36299:case 36307:return Gw;case 35680:case 36300:case 36308:case 36293:return Vw;case 36289:case 36303:case 36311:case 36292:return Ww}}function Xw(s,e){s.uniform1fv(this.addr,e)}function Yw(s,e){const i=eo(e,this.size,2);s.uniform2fv(this.addr,i)}function jw(s,e){const i=eo(e,this.size,3);s.uniform3fv(this.addr,i)}function Kw(s,e){const i=eo(e,this.size,4);s.uniform4fv(this.addr,i)}function Zw(s,e){const i=eo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function Qw(s,e){const i=eo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function Jw(s,e){const i=eo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function $w(s,e){s.uniform1iv(this.addr,e)}function eT(s,e){s.uniform2iv(this.addr,e)}function tT(s,e){s.uniform3iv(this.addr,e)}function nT(s,e){s.uniform4iv(this.addr,e)}function iT(s,e){s.uniform1uiv(this.addr,e)}function aT(s,e){s.uniform2uiv(this.addr,e)}function rT(s,e){s.uniform3uiv(this.addr,e)}function sT(s,e){s.uniform4uiv(this.addr,e)}function oT(s,e,i){const r=this.cache,l=e.length,c=yu(i,l);En(r,c)||(s.uniform1iv(this.addr,c),wn(r,c));for(let f=0;f!==l;++f)i.setTexture2D(e[f]||mx,c[f])}function lT(s,e,i){const r=this.cache,l=e.length,c=yu(i,l);En(r,c)||(s.uniform1iv(this.addr,c),wn(r,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||vx,c[f])}function cT(s,e,i){const r=this.cache,l=e.length,c=yu(i,l);En(r,c)||(s.uniform1iv(this.addr,c),wn(r,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||_x,c[f])}function uT(s,e,i){const r=this.cache,l=e.length,c=yu(i,l);En(r,c)||(s.uniform1iv(this.addr,c),wn(r,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||gx,c[f])}function fT(s){switch(s){case 5126:return Xw;case 35664:return Yw;case 35665:return jw;case 35666:return Kw;case 35674:return Zw;case 35675:return Qw;case 35676:return Jw;case 5124:case 35670:return $w;case 35667:case 35671:return eT;case 35668:case 35672:return tT;case 35669:case 35673:return nT;case 5125:return iT;case 36294:return aT;case 36295:return rT;case 36296:return sT;case 35678:case 36198:case 36298:case 36306:case 35682:return oT;case 35679:case 36299:case 36307:return lT;case 35680:case 36300:case 36308:case 36293:return cT;case 36289:case 36303:case 36311:case 36292:return uT}}class hT{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=qw(i.type)}}class dT{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=fT(i.type)}}class pT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const h=l[c];h.setValue(e,i[h.id],r)}}}const ud=/(\w+)(\])?(\[|\.)?/g;function f_(s,e){s.seq.push(e),s.map[e.id]=e}function mT(s,e,i){const r=s.name,l=r.length;for(ud.lastIndex=0;;){const c=ud.exec(r),f=ud.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&f+2===l){f_(i,m===void 0?new hT(h,s,e):new dT(h,s,e));break}else{let _=i.map[h];_===void 0&&(_=new pT(h),f_(i,_)),i=_}}}class ou{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),f=e.getUniformLocation(i,c.name);mT(c,f,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,f=i.length;c!==f;++c){const h=i[c],p=r[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&r.push(f)}return r}}function h_(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const gT=37297;let vT=0;function _T(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const h=f+1;r.push(`${h===e?">":" "} ${h}: ${i[f]}`)}return r.join(`
`)}const d_=new wt;function xT(s){qt._getMatrix(d_,qt.workingColorSpace,s);const e=`mat3( ${d_.elements.map(i=>i.toFixed(4))} )`;switch(qt.getTransfer(s)){case uu:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function p_(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=s.getShaderInfoLog(e).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+_T(s.getShaderSource(e),f)}else return l}function yT(s,e){const i=xT(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function bT(s,e){let i;switch(e){case _S:i="Linear";break;case xS:i="Reinhard";break;case yS:i="Cineon";break;case bS:i="ACESFilmic";break;case MS:i="AgX";break;case ES:i="Neutral";break;case SS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Kc=new ne;function ST(){qt.getLuminanceCoefficients(Kc);const s=Kc.x.toFixed(4),e=Kc.y.toFixed(4),i=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function ET(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function wT(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=s.getActiveAttrib(e,l),f=c.name;let h=1;c.type===s.FLOAT_MAT2&&(h=2),c.type===s.FLOAT_MAT3&&(h=3),c.type===s.FLOAT_MAT4&&(h=4),i[f]={type:c.type,location:s.getAttribLocation(e,f),locationSize:h}}return i}function tl(s){return s!==""}function m_(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function g_(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TT=/^[ \t]*#include +<([\w\d./]+)>/gm;function up(s){return s.replace(TT,RT)}const AT=new Map;function RT(s,e){let i=At[e];if(i===void 0){const r=AT.get(e);if(r!==void 0)i=At[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return up(i)}const CT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v_(s){return s.replace(CT,DT)}function DT(s,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function __(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function UT(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===G_?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qb?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ba&&(e="SHADOWMAP_TYPE_VSM"),e}function LT(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ys:case js:e="ENVMAP_TYPE_CUBE";break;case _u:e="ENVMAP_TYPE_CUBE_UV";break}return e}function NT(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function PT(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case V_:e="ENVMAP_BLENDING_MULTIPLY";break;case gS:e="ENVMAP_BLENDING_MIX";break;case vS:e="ENVMAP_BLENDING_ADD";break}return e}function OT(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function BT(s,e,i,r){const l=s.getContext(),c=i.defines;let f=i.vertexShader,h=i.fragmentShader;const p=UT(i),m=LT(i),g=NT(i),_=PT(i),v=OT(i),b=MT(i),M=ET(c),E=l.createProgram();let S,x,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(tl).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(tl).join(`
`),x.length>0&&(x+=`
`)):(S=[__(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),x=[__(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ur?"#define TONE_MAPPING":"",i.toneMapping!==ur?At.tonemapping_pars_fragment:"",i.toneMapping!==ur?bT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,yT("linearToOutputTexel",i.outputColorSpace),ST(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(tl).join(`
`)),f=up(f),f=m_(f,i),f=g_(f,i),h=up(h),h=m_(h,i),h=g_(h,i),f=v_(f),h=v_(h),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===Av?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Av?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const D=P+S+f,L=P+x+h,k=h_(l,l.VERTEX_SHADER,D),H=h_(l,l.FRAGMENT_SHADER,L);l.attachShader(E,k),l.attachShader(E,H),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function B(F){if(s.debug.checkShaderErrors){const ae=l.getProgramInfoLog(E).trim(),Q=l.getShaderInfoLog(k).trim(),ie=l.getShaderInfoLog(H).trim();let te=!0,U=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(te=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,E,k,H);else{const z=p_(l,k,"vertex"),W=p_(l,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ae+`
`+z+`
`+W)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(Q===""||ie==="")&&(U=!1);U&&(F.diagnostics={runnable:te,programLog:ae,vertexShader:{log:Q,prefix:S},fragmentShader:{log:ie,prefix:x}})}l.deleteShader(k),l.deleteShader(H),Y=new ou(l,E),C=wT(l,E)}let Y;this.getUniforms=function(){return Y===void 0&&B(this),Y};let C;this.getAttributes=function(){return C===void 0&&B(this),C};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=l.getProgramParameter(E,gT)),T},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=vT++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=k,this.fragmentShader=H,this}let zT=0;class FT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),f=this._getShaderCacheForMaterial(e);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new IT(e),i.set(e,r)),r}}class IT{constructor(e){this.id=zT++,this.code=e,this.usedTimes=0}}function HT(s,e,i,r,l,c,f){const h=new ax,p=new FT,m=new Set,g=[],_=l.logarithmicDepthBuffer,v=l.vertexTextures;let b=l.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(C){return m.add(C),C===0?"uv":`uv${C}`}function S(C,T,F,ae,Q){const ie=ae.fog,te=Q.geometry,U=C.isMeshStandardMaterial?ae.environment:null,z=(C.isMeshStandardMaterial?i:e).get(C.envMap||U),W=z&&z.mapping===_u?z.image.height:null,ge=M[C.type];C.precision!==null&&(b=l.getMaxPrecision(C.precision),b!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",b,"instead."));const de=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,N=de!==void 0?de.length:0;let J=0;te.morphAttributes.position!==void 0&&(J=1),te.morphAttributes.normal!==void 0&&(J=2),te.morphAttributes.color!==void 0&&(J=3);let pe,V,q,me;if(ge){const Ye=ji[ge];pe=Ye.vertexShader,V=Ye.fragmentShader}else pe=C.vertexShader,V=C.fragmentShader,p.update(C),q=p.getVertexShaderID(C),me=p.getFragmentShaderID(C);const ve=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),Re=Q.isInstancedMesh===!0,Ge=Q.isBatchedMesh===!0,xt=!!C.map,dt=!!C.matcap,tt=!!z,I=!!C.aoMap,Tt=!!C.lightMap,nt=!!C.bumpMap,rt=!!C.normalMap,je=!!C.displacementMap,_t=!!C.emissiveMap,Ze=!!C.metalnessMap,O=!!C.roughnessMap,w=C.anisotropy>0,X=C.clearcoat>0,re=C.dispersion>0,ue=C.iridescence>0,_e=C.sheen>0,Ne=C.transmission>0,Ue=w&&!!C.anisotropyMap,Fe=X&&!!C.clearcoatMap,ut=X&&!!C.clearcoatNormalMap,we=X&&!!C.clearcoatRoughnessMap,Oe=ue&&!!C.iridescenceMap,Ve=ue&&!!C.iridescenceThicknessMap,ze=_e&&!!C.sheenColorMap,Pe=_e&&!!C.sheenRoughnessMap,Ke=!!C.specularMap,gt=!!C.specularColorMap,yt=!!C.specularIntensityMap,Z=Ne&&!!C.transmissionMap,Be=Ne&&!!C.thicknessMap,xe=!!C.gradientMap,Se=!!C.alphaMap,Le=C.alphaTest>0,Ie=!!C.alphaHash,De=!!C.extensions;let st=ur;C.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(st=s.toneMapping);const ot={shaderID:ge,shaderType:C.type,shaderName:C.name,vertexShader:pe,fragmentShader:V,defines:C.defines,customVertexShaderID:q,customFragmentShaderID:me,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:b,batching:Ge,batchingColor:Ge&&Q._colorsTexture!==null,instancing:Re,instancingColor:Re&&Q.instanceColor!==null,instancingMorph:Re&&Q.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ve===null?s.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Ks,alphaToCoverage:!!C.alphaToCoverage,map:xt,matcap:dt,envMap:tt,envMapMode:tt&&z.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Tt,bumpMap:nt,normalMap:rt,displacementMap:v&&je,emissiveMap:_t,normalMapObjectSpace:rt&&C.normalMapType===CS,normalMapTangentSpace:rt&&C.normalMapType===RS,metalnessMap:Ze,roughnessMap:O,anisotropy:w,anisotropyMap:Ue,clearcoat:X,clearcoatMap:Fe,clearcoatNormalMap:ut,clearcoatRoughnessMap:we,dispersion:re,iridescence:ue,iridescenceMap:Oe,iridescenceThicknessMap:Ve,sheen:_e,sheenColorMap:ze,sheenRoughnessMap:Pe,specularMap:Ke,specularColorMap:gt,specularIntensityMap:yt,transmission:Ne,transmissionMap:Z,thicknessMap:Be,gradientMap:xe,opaque:C.transparent===!1&&C.blending===Vr&&C.alphaToCoverage===!1,alphaMap:Se,alphaTest:Le,alphaHash:Ie,combine:C.combine,mapUv:xt&&E(C.map.channel),aoMapUv:I&&E(C.aoMap.channel),lightMapUv:Tt&&E(C.lightMap.channel),bumpMapUv:nt&&E(C.bumpMap.channel),normalMapUv:rt&&E(C.normalMap.channel),displacementMapUv:je&&E(C.displacementMap.channel),emissiveMapUv:_t&&E(C.emissiveMap.channel),metalnessMapUv:Ze&&E(C.metalnessMap.channel),roughnessMapUv:O&&E(C.roughnessMap.channel),anisotropyMapUv:Ue&&E(C.anisotropyMap.channel),clearcoatMapUv:Fe&&E(C.clearcoatMap.channel),clearcoatNormalMapUv:ut&&E(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&E(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&E(C.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&E(C.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&E(C.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&E(C.sheenRoughnessMap.channel),specularMapUv:Ke&&E(C.specularMap.channel),specularColorMapUv:gt&&E(C.specularColorMap.channel),specularIntensityMapUv:yt&&E(C.specularIntensityMap.channel),transmissionMapUv:Z&&E(C.transmissionMap.channel),thicknessMapUv:Be&&E(C.thicknessMap.channel),alphaMapUv:Se&&E(C.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(rt||w),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!te.attributes.uv&&(xt||Se),fog:!!ie,useFog:C.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Ae,skinning:Q.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:J,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:xt&&C.map.isVideoTexture===!0&&qt.getTransfer(C.map.colorSpace)===en,decodeVideoTextureEmissive:_t&&C.emissiveMap.isVideoTexture===!0&&qt.getTransfer(C.emissiveMap.colorSpace)===en,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ma,flipSided:C.side===Jn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:De&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&C.extensions.multiDraw===!0||Ge)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return ot.vertexUv1s=m.has(1),ot.vertexUv2s=m.has(2),ot.vertexUv3s=m.has(3),m.clear(),ot}function x(C){const T=[];if(C.shaderID?T.push(C.shaderID):(T.push(C.customVertexShaderID),T.push(C.customFragmentShaderID)),C.defines!==void 0)for(const F in C.defines)T.push(F),T.push(C.defines[F]);return C.isRawShaderMaterial===!1&&(P(T,C),D(T,C),T.push(s.outputColorSpace)),T.push(C.customProgramCacheKey),T.join()}function P(C,T){C.push(T.precision),C.push(T.outputColorSpace),C.push(T.envMapMode),C.push(T.envMapCubeUVHeight),C.push(T.mapUv),C.push(T.alphaMapUv),C.push(T.lightMapUv),C.push(T.aoMapUv),C.push(T.bumpMapUv),C.push(T.normalMapUv),C.push(T.displacementMapUv),C.push(T.emissiveMapUv),C.push(T.metalnessMapUv),C.push(T.roughnessMapUv),C.push(T.anisotropyMapUv),C.push(T.clearcoatMapUv),C.push(T.clearcoatNormalMapUv),C.push(T.clearcoatRoughnessMapUv),C.push(T.iridescenceMapUv),C.push(T.iridescenceThicknessMapUv),C.push(T.sheenColorMapUv),C.push(T.sheenRoughnessMapUv),C.push(T.specularMapUv),C.push(T.specularColorMapUv),C.push(T.specularIntensityMapUv),C.push(T.transmissionMapUv),C.push(T.thicknessMapUv),C.push(T.combine),C.push(T.fogExp2),C.push(T.sizeAttenuation),C.push(T.morphTargetsCount),C.push(T.morphAttributeCount),C.push(T.numDirLights),C.push(T.numPointLights),C.push(T.numSpotLights),C.push(T.numSpotLightMaps),C.push(T.numHemiLights),C.push(T.numRectAreaLights),C.push(T.numDirLightShadows),C.push(T.numPointLightShadows),C.push(T.numSpotLightShadows),C.push(T.numSpotLightShadowsWithMaps),C.push(T.numLightProbes),C.push(T.shadowMapType),C.push(T.toneMapping),C.push(T.numClippingPlanes),C.push(T.numClipIntersection),C.push(T.depthPacking)}function D(C,T){h.disableAll(),T.supportsVertexTextures&&h.enable(0),T.instancing&&h.enable(1),T.instancingColor&&h.enable(2),T.instancingMorph&&h.enable(3),T.matcap&&h.enable(4),T.envMap&&h.enable(5),T.normalMapObjectSpace&&h.enable(6),T.normalMapTangentSpace&&h.enable(7),T.clearcoat&&h.enable(8),T.iridescence&&h.enable(9),T.alphaTest&&h.enable(10),T.vertexColors&&h.enable(11),T.vertexAlphas&&h.enable(12),T.vertexUv1s&&h.enable(13),T.vertexUv2s&&h.enable(14),T.vertexUv3s&&h.enable(15),T.vertexTangents&&h.enable(16),T.anisotropy&&h.enable(17),T.alphaHash&&h.enable(18),T.batching&&h.enable(19),T.dispersion&&h.enable(20),T.batchingColor&&h.enable(21),C.push(h.mask),h.disableAll(),T.fog&&h.enable(0),T.useFog&&h.enable(1),T.flatShading&&h.enable(2),T.logarithmicDepthBuffer&&h.enable(3),T.reverseDepthBuffer&&h.enable(4),T.skinning&&h.enable(5),T.morphTargets&&h.enable(6),T.morphNormals&&h.enable(7),T.morphColors&&h.enable(8),T.premultipliedAlpha&&h.enable(9),T.shadowMapEnabled&&h.enable(10),T.doubleSided&&h.enable(11),T.flipSided&&h.enable(12),T.useDepthPacking&&h.enable(13),T.dithering&&h.enable(14),T.transmission&&h.enable(15),T.sheen&&h.enable(16),T.opaque&&h.enable(17),T.pointsUvs&&h.enable(18),T.decodeVideoTexture&&h.enable(19),T.decodeVideoTextureEmissive&&h.enable(20),T.alphaToCoverage&&h.enable(21),C.push(h.mask)}function L(C){const T=M[C.type];let F;if(T){const ae=ji[T];F=uM.clone(ae.uniforms)}else F=C.uniforms;return F}function k(C,T){let F;for(let ae=0,Q=g.length;ae<Q;ae++){const ie=g[ae];if(ie.cacheKey===T){F=ie,++F.usedTimes;break}}return F===void 0&&(F=new BT(s,T,C,c),g.push(F)),F}function H(C){if(--C.usedTimes===0){const T=g.indexOf(C);g[T]=g[g.length-1],g.pop(),C.destroy()}}function B(C){p.remove(C)}function Y(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:L,acquireProgram:k,releaseProgram:H,releaseShaderCache:B,programs:g,dispose:Y}}function kT(){let s=new WeakMap;function e(f){return s.has(f)}function i(f){let h=s.get(f);return h===void 0&&(h={},s.set(f,h)),h}function r(f){s.delete(f)}function l(f,h,p){s.get(f)[h]=p}function c(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function GT(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function x_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function y_(){const s=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function f(_,v,b,M,E,S){let x=s[e];return x===void 0?(x={id:_.id,object:_,geometry:v,material:b,groupOrder:M,renderOrder:_.renderOrder,z:E,group:S},s[e]=x):(x.id=_.id,x.object=_,x.geometry=v,x.material=b,x.groupOrder=M,x.renderOrder=_.renderOrder,x.z=E,x.group=S),e++,x}function h(_,v,b,M,E,S){const x=f(_,v,b,M,E,S);b.transmission>0?r.push(x):b.transparent===!0?l.push(x):i.push(x)}function p(_,v,b,M,E,S){const x=f(_,v,b,M,E,S);b.transmission>0?r.unshift(x):b.transparent===!0?l.unshift(x):i.unshift(x)}function m(_,v){i.length>1&&i.sort(_||GT),r.length>1&&r.sort(v||x_),l.length>1&&l.sort(v||x_)}function g(){for(let _=e,v=s.length;_<v;_++){const b=s[_];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:h,unshift:p,finish:g,sort:m}}function VT(){let s=new WeakMap;function e(r,l){const c=s.get(r);let f;return c===void 0?(f=new y_,s.set(r,[f])):l>=c.length?(f=new y_,c.push(f)):f=c[l],f}function i(){s=new WeakMap}return{get:e,dispose:i}}function WT(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ne,color:new Xt};break;case"SpotLight":i={position:new ne,direction:new ne,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ne,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ne,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":i={color:new Xt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return s[e.id]=i,i}}}function qT(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let XT=0;function YT(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function jT(s){const e=new WT,i=qT(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new ne);const l=new ne,c=new fn,f=new fn;function h(m){let g=0,_=0,v=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let b=0,M=0,E=0,S=0,x=0,P=0,D=0,L=0,k=0,H=0,B=0;m.sort(YT);for(let C=0,T=m.length;C<T;C++){const F=m[C],ae=F.color,Q=F.intensity,ie=F.distance,te=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)g+=ae.r*Q,_+=ae.g*Q,v+=ae.b*Q;else if(F.isLightProbe){for(let U=0;U<9;U++)r.probe[U].addScaledVector(F.sh.coefficients[U],Q);B++}else if(F.isDirectionalLight){const U=e.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const z=F.shadow,W=i.get(F);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,r.directionalShadow[b]=W,r.directionalShadowMap[b]=te,r.directionalShadowMatrix[b]=F.shadow.matrix,P++}r.directional[b]=U,b++}else if(F.isSpotLight){const U=e.get(F);U.position.setFromMatrixPosition(F.matrixWorld),U.color.copy(ae).multiplyScalar(Q),U.distance=ie,U.coneCos=Math.cos(F.angle),U.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),U.decay=F.decay,r.spot[E]=U;const z=F.shadow;if(F.map&&(r.spotLightMap[k]=F.map,k++,z.updateMatrices(F),F.castShadow&&H++),r.spotLightMatrix[E]=z.matrix,F.castShadow){const W=i.get(F);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,r.spotShadow[E]=W,r.spotShadowMap[E]=te,L++}E++}else if(F.isRectAreaLight){const U=e.get(F);U.color.copy(ae).multiplyScalar(Q),U.halfWidth.set(F.width*.5,0,0),U.halfHeight.set(0,F.height*.5,0),r.rectArea[S]=U,S++}else if(F.isPointLight){const U=e.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),U.distance=F.distance,U.decay=F.decay,F.castShadow){const z=F.shadow,W=i.get(F);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,W.shadowCameraNear=z.camera.near,W.shadowCameraFar=z.camera.far,r.pointShadow[M]=W,r.pointShadowMap[M]=te,r.pointShadowMatrix[M]=F.shadow.matrix,D++}r.point[M]=U,M++}else if(F.isHemisphereLight){const U=e.get(F);U.skyColor.copy(F.color).multiplyScalar(Q),U.groundColor.copy(F.groundColor).multiplyScalar(Q),r.hemi[x]=U,x++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=qe.LTC_FLOAT_1,r.rectAreaLTC2=qe.LTC_FLOAT_2):(r.rectAreaLTC1=qe.LTC_HALF_1,r.rectAreaLTC2=qe.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=_,r.ambient[2]=v;const Y=r.hash;(Y.directionalLength!==b||Y.pointLength!==M||Y.spotLength!==E||Y.rectAreaLength!==S||Y.hemiLength!==x||Y.numDirectionalShadows!==P||Y.numPointShadows!==D||Y.numSpotShadows!==L||Y.numSpotMaps!==k||Y.numLightProbes!==B)&&(r.directional.length=b,r.spot.length=E,r.rectArea.length=S,r.point.length=M,r.hemi.length=x,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=L,r.spotShadowMap.length=L,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=L+k-H,r.spotLightMap.length=k,r.numSpotLightShadowsWithMaps=H,r.numLightProbes=B,Y.directionalLength=b,Y.pointLength=M,Y.spotLength=E,Y.rectAreaLength=S,Y.hemiLength=x,Y.numDirectionalShadows=P,Y.numPointShadows=D,Y.numSpotShadows=L,Y.numSpotMaps=k,Y.numLightProbes=B,r.version=XT++)}function p(m,g){let _=0,v=0,b=0,M=0,E=0;const S=g.matrixWorldInverse;for(let x=0,P=m.length;x<P;x++){const D=m[x];if(D.isDirectionalLight){const L=r.directional[_];L.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(S),_++}else if(D.isSpotLight){const L=r.spot[b];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(S),L.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(S),b++}else if(D.isRectAreaLight){const L=r.rectArea[M];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(S),f.identity(),c.copy(D.matrixWorld),c.premultiply(S),f.extractRotation(c),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),L.halfWidth.applyMatrix4(f),L.halfHeight.applyMatrix4(f),M++}else if(D.isPointLight){const L=r.point[v];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(S),v++}else if(D.isHemisphereLight){const L=r.hemi[E];L.direction.setFromMatrixPosition(D.matrixWorld),L.direction.transformDirection(S),E++}}}return{setup:h,setupView:p,state:r}}function b_(s){const e=new jT(s),i=[],r=[];function l(g){m.camera=g,i.length=0,r.length=0}function c(g){i.push(g)}function f(g){r.push(g)}function h(){e.setup(i)}function p(g){e.setupView(i,g)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:f}}function KT(s){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let h;return f===void 0?(h=new b_(s),e.set(l,[h])):c>=f.length?(h=new b_(s),f.push(h)):h=f[c],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const ZT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function JT(s,e,i){let r=new fx;const l=new Rt,c=new Rt,f=new Ot,h=new yM({depthPacking:AS}),p=new bM,m={},g=i.maxTextureSize,_={[hr]:Jn,[Jn]:hr,[Ma]:Ma},v=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:ZT,fragmentShader:QT}),b=v.clone();b.defines.HORIZONTAL_PASS=1;const M=new Dn;M.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Kn(M,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=G_;let x=this.type;this.render=function(H,B,Y){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||H.length===0)return;const C=s.getRenderTarget(),T=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),ae=s.state;ae.setBlending(cr),ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);const Q=x!==ba&&this.type===ba,ie=x===ba&&this.type!==ba;for(let te=0,U=H.length;te<U;te++){const z=H[te],W=z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;l.copy(W.mapSize);const ge=W.getFrameExtents();if(l.multiply(ge),c.copy(W.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/ge.x),l.x=c.x*ge.x,W.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/ge.y),l.y=c.y*ge.y,W.mapSize.y=c.y)),W.map===null||Q===!0||ie===!0){const N=this.type!==ba?{minFilter:Ei,magFilter:Ei}:{};W.map!==null&&W.map.dispose(),W.map=new Zi(l.x,l.y,N),W.map.texture.name=z.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const de=W.getViewportCount();for(let N=0;N<de;N++){const J=W.getViewport(N);f.set(c.x*J.x,c.y*J.y,c.x*J.z,c.y*J.w),ae.viewport(f),W.updateMatrices(z,N),r=W.getFrustum(),L(B,Y,W.camera,z,this.type)}W.isPointLightShadow!==!0&&this.type===ba&&P(W,Y),W.needsUpdate=!1}x=this.type,S.needsUpdate=!1,s.setRenderTarget(C,T,F)};function P(H,B){const Y=e.update(E);v.defines.VSM_SAMPLES!==H.blurSamples&&(v.defines.VSM_SAMPLES=H.blurSamples,b.defines.VSM_SAMPLES=H.blurSamples,v.needsUpdate=!0,b.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Zi(l.x,l.y)),v.uniforms.shadow_pass.value=H.map.texture,v.uniforms.resolution.value=H.mapSize,v.uniforms.radius.value=H.radius,s.setRenderTarget(H.mapPass),s.clear(),s.renderBufferDirect(B,null,Y,v,E,null),b.uniforms.shadow_pass.value=H.mapPass.texture,b.uniforms.resolution.value=H.mapSize,b.uniforms.radius.value=H.radius,s.setRenderTarget(H.map),s.clear(),s.renderBufferDirect(B,null,Y,b,E,null)}function D(H,B,Y,C){let T=null;const F=Y.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(F!==void 0)T=F;else if(T=Y.isPointLight===!0?p:h,s.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const ae=T.uuid,Q=B.uuid;let ie=m[ae];ie===void 0&&(ie={},m[ae]=ie);let te=ie[Q];te===void 0&&(te=T.clone(),ie[Q]=te,B.addEventListener("dispose",k)),T=te}if(T.visible=B.visible,T.wireframe=B.wireframe,C===ba?T.side=B.shadowSide!==null?B.shadowSide:B.side:T.side=B.shadowSide!==null?B.shadowSide:_[B.side],T.alphaMap=B.alphaMap,T.alphaTest=B.alphaTest,T.map=B.map,T.clipShadows=B.clipShadows,T.clippingPlanes=B.clippingPlanes,T.clipIntersection=B.clipIntersection,T.displacementMap=B.displacementMap,T.displacementScale=B.displacementScale,T.displacementBias=B.displacementBias,T.wireframeLinewidth=B.wireframeLinewidth,T.linewidth=B.linewidth,Y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const ae=s.properties.get(T);ae.light=Y}return T}function L(H,B,Y,C,T){if(H.visible===!1)return;if(H.layers.test(B.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&T===ba)&&(!H.frustumCulled||r.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,H.matrixWorld);const Q=e.update(H),ie=H.material;if(Array.isArray(ie)){const te=Q.groups;for(let U=0,z=te.length;U<z;U++){const W=te[U],ge=ie[W.materialIndex];if(ge&&ge.visible){const de=D(H,ge,C,T);H.onBeforeShadow(s,H,B,Y,Q,de,W),s.renderBufferDirect(Y,null,Q,de,H,W),H.onAfterShadow(s,H,B,Y,Q,de,W)}}}else if(ie.visible){const te=D(H,ie,C,T);H.onBeforeShadow(s,H,B,Y,Q,te,null),s.renderBufferDirect(Y,null,Q,te,H,null),H.onAfterShadow(s,H,B,Y,Q,te,null)}}const ae=H.children;for(let Q=0,ie=ae.length;Q<ie;Q++)L(ae[Q],B,Y,C,T)}function k(H){H.target.removeEventListener("dispose",k);for(const Y in m){const C=m[Y],T=H.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}const $T={[Td]:Ad,[Rd]:Ud,[Cd]:Ld,[Xs]:Dd,[Ad]:Td,[Ud]:Rd,[Ld]:Cd,[Dd]:Xs};function eA(s,e){function i(){let Z=!1;const Be=new Ot;let xe=null;const Se=new Ot(0,0,0,0);return{setMask:function(Le){xe!==Le&&!Z&&(s.colorMask(Le,Le,Le,Le),xe=Le)},setLocked:function(Le){Z=Le},setClear:function(Le,Ie,De,st,ot){ot===!0&&(Le*=st,Ie*=st,De*=st),Be.set(Le,Ie,De,st),Se.equals(Be)===!1&&(s.clearColor(Le,Ie,De,st),Se.copy(Be))},reset:function(){Z=!1,xe=null,Se.set(-1,0,0,0)}}}function r(){let Z=!1,Be=!1,xe=null,Se=null,Le=null;return{setReversed:function(Ie){if(Be!==Ie){const De=e.get("EXT_clip_control");Ie?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Be=Ie;const st=Le;Le=null,this.setClear(st)}},getReversed:function(){return Be},setTest:function(Ie){Ie?ve(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(Ie){xe!==Ie&&!Z&&(s.depthMask(Ie),xe=Ie)},setFunc:function(Ie){if(Be&&(Ie=$T[Ie]),Se!==Ie){switch(Ie){case Td:s.depthFunc(s.NEVER);break;case Ad:s.depthFunc(s.ALWAYS);break;case Rd:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case Cd:s.depthFunc(s.EQUAL);break;case Dd:s.depthFunc(s.GEQUAL);break;case Ud:s.depthFunc(s.GREATER);break;case Ld:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Se=Ie}},setLocked:function(Ie){Z=Ie},setClear:function(Ie){Le!==Ie&&(Be&&(Ie=1-Ie),s.clearDepth(Ie),Le=Ie)},reset:function(){Z=!1,xe=null,Se=null,Le=null,Be=!1}}}function l(){let Z=!1,Be=null,xe=null,Se=null,Le=null,Ie=null,De=null,st=null,ot=null;return{setTest:function(Ye){Z||(Ye?ve(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(Ye){Be!==Ye&&!Z&&(s.stencilMask(Ye),Be=Ye)},setFunc:function(Ye,it,Ct){(xe!==Ye||Se!==it||Le!==Ct)&&(s.stencilFunc(Ye,it,Ct),xe=Ye,Se=it,Le=Ct)},setOp:function(Ye,it,Ct){(Ie!==Ye||De!==it||st!==Ct)&&(s.stencilOp(Ye,it,Ct),Ie=Ye,De=it,st=Ct)},setLocked:function(Ye){Z=Ye},setClear:function(Ye){ot!==Ye&&(s.clearStencil(Ye),ot=Ye)},reset:function(){Z=!1,Be=null,xe=null,Se=null,Le=null,Ie=null,De=null,st=null,ot=null}}}const c=new i,f=new r,h=new l,p=new WeakMap,m=new WeakMap;let g={},_={},v=new WeakMap,b=[],M=null,E=!1,S=null,x=null,P=null,D=null,L=null,k=null,H=null,B=new Xt(0,0,0),Y=0,C=!1,T=null,F=null,ae=null,Q=null,ie=null;const te=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,z=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=z>=1):W.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=z>=2);let ge=null,de={};const N=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),pe=new Ot().fromArray(N),V=new Ot().fromArray(J);function q(Z,Be,xe,Se){const Le=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(Z,Ie),s.texParameteri(Z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<xe;De++)Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?s.texImage3D(Be,0,s.RGBA,1,1,Se,0,s.RGBA,s.UNSIGNED_BYTE,Le):s.texImage2D(Be+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Le);return Ie}const me={};me[s.TEXTURE_2D]=q(s.TEXTURE_2D,s.TEXTURE_2D,1),me[s.TEXTURE_CUBE_MAP]=q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[s.TEXTURE_2D_ARRAY]=q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),me[s.TEXTURE_3D]=q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),ve(s.DEPTH_TEST),f.setFunc(Xs),nt(!1),rt(Sv),ve(s.CULL_FACE),I(cr);function ve(Z){g[Z]!==!0&&(s.enable(Z),g[Z]=!0)}function Ae(Z){g[Z]!==!1&&(s.disable(Z),g[Z]=!1)}function Re(Z,Be){return _[Z]!==Be?(s.bindFramebuffer(Z,Be),_[Z]=Be,Z===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=Be),Z===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=Be),!0):!1}function Ge(Z,Be){let xe=b,Se=!1;if(Z){xe=v.get(Be),xe===void 0&&(xe=[],v.set(Be,xe));const Le=Z.textures;if(xe.length!==Le.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,De=Le.length;Ie<De;Ie++)xe[Ie]=s.COLOR_ATTACHMENT0+Ie;xe.length=Le.length,Se=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,Se=!0);Se&&s.drawBuffers(xe)}function xt(Z){return M!==Z?(s.useProgram(Z),M=Z,!0):!1}const dt={[Ir]:s.FUNC_ADD,[$b]:s.FUNC_SUBTRACT,[eS]:s.FUNC_REVERSE_SUBTRACT};dt[tS]=s.MIN,dt[nS]=s.MAX;const tt={[iS]:s.ZERO,[aS]:s.ONE,[rS]:s.SRC_COLOR,[Ed]:s.SRC_ALPHA,[fS]:s.SRC_ALPHA_SATURATE,[cS]:s.DST_COLOR,[oS]:s.DST_ALPHA,[sS]:s.ONE_MINUS_SRC_COLOR,[wd]:s.ONE_MINUS_SRC_ALPHA,[uS]:s.ONE_MINUS_DST_COLOR,[lS]:s.ONE_MINUS_DST_ALPHA,[hS]:s.CONSTANT_COLOR,[dS]:s.ONE_MINUS_CONSTANT_COLOR,[pS]:s.CONSTANT_ALPHA,[mS]:s.ONE_MINUS_CONSTANT_ALPHA};function I(Z,Be,xe,Se,Le,Ie,De,st,ot,Ye){if(Z===cr){E===!0&&(Ae(s.BLEND),E=!1);return}if(E===!1&&(ve(s.BLEND),E=!0),Z!==Jb){if(Z!==S||Ye!==C){if((x!==Ir||L!==Ir)&&(s.blendEquation(s.FUNC_ADD),x=Ir,L=Ir),Ye)switch(Z){case Vr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qs:s.blendFunc(s.ONE,s.ONE);break;case Mv:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ev:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Vr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mv:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ev:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}P=null,D=null,k=null,H=null,B.set(0,0,0),Y=0,S=Z,C=Ye}return}Le=Le||Be,Ie=Ie||xe,De=De||Se,(Be!==x||Le!==L)&&(s.blendEquationSeparate(dt[Be],dt[Le]),x=Be,L=Le),(xe!==P||Se!==D||Ie!==k||De!==H)&&(s.blendFuncSeparate(tt[xe],tt[Se],tt[Ie],tt[De]),P=xe,D=Se,k=Ie,H=De),(st.equals(B)===!1||ot!==Y)&&(s.blendColor(st.r,st.g,st.b,ot),B.copy(st),Y=ot),S=Z,C=!1}function Tt(Z,Be){Z.side===Ma?Ae(s.CULL_FACE):ve(s.CULL_FACE);let xe=Z.side===Jn;Be&&(xe=!xe),nt(xe),Z.blending===Vr&&Z.transparent===!1?I(cr):I(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),f.setFunc(Z.depthFunc),f.setTest(Z.depthTest),f.setMask(Z.depthWrite),c.setMask(Z.colorWrite);const Se=Z.stencilWrite;h.setTest(Se),Se&&(h.setMask(Z.stencilWriteMask),h.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),h.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),_t(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function nt(Z){T!==Z&&(Z?s.frontFace(s.CW):s.frontFace(s.CCW),T=Z)}function rt(Z){Z!==Kb?(ve(s.CULL_FACE),Z!==F&&(Z===Sv?s.cullFace(s.BACK):Z===Zb?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),F=Z}function je(Z){Z!==ae&&(U&&s.lineWidth(Z),ae=Z)}function _t(Z,Be,xe){Z?(ve(s.POLYGON_OFFSET_FILL),(Q!==Be||ie!==xe)&&(s.polygonOffset(Be,xe),Q=Be,ie=xe)):Ae(s.POLYGON_OFFSET_FILL)}function Ze(Z){Z?ve(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function O(Z){Z===void 0&&(Z=s.TEXTURE0+te-1),ge!==Z&&(s.activeTexture(Z),ge=Z)}function w(Z,Be,xe){xe===void 0&&(ge===null?xe=s.TEXTURE0+te-1:xe=ge);let Se=de[xe];Se===void 0&&(Se={type:void 0,texture:void 0},de[xe]=Se),(Se.type!==Z||Se.texture!==Be)&&(ge!==xe&&(s.activeTexture(xe),ge=xe),s.bindTexture(Z,Be||me[Z]),Se.type=Z,Se.texture=Be)}function X(){const Z=de[ge];Z!==void 0&&Z.type!==void 0&&(s.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _e(){try{s.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ue(){try{s.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Fe(){try{s.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ut(){try{s.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function we(){try{s.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Oe(){try{s.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ve(){try{s.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ze(Z){pe.equals(Z)===!1&&(s.scissor(Z.x,Z.y,Z.z,Z.w),pe.copy(Z))}function Pe(Z){V.equals(Z)===!1&&(s.viewport(Z.x,Z.y,Z.z,Z.w),V.copy(Z))}function Ke(Z,Be){let xe=m.get(Be);xe===void 0&&(xe=new WeakMap,m.set(Be,xe));let Se=xe.get(Z);Se===void 0&&(Se=s.getUniformBlockIndex(Be,Z.name),xe.set(Z,Se))}function gt(Z,Be){const Se=m.get(Be).get(Z);p.get(Be)!==Se&&(s.uniformBlockBinding(Be,Se,Z.__bindingPointIndex),p.set(Be,Se))}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),f.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},ge=null,de={},_={},v=new WeakMap,b=[],M=null,E=!1,S=null,x=null,P=null,D=null,L=null,k=null,H=null,B=new Xt(0,0,0),Y=0,C=!1,T=null,F=null,ae=null,Q=null,ie=null,pe.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:ve,disable:Ae,bindFramebuffer:Re,drawBuffers:Ge,useProgram:xt,setBlending:I,setMaterial:Tt,setFlipSided:nt,setCullFace:rt,setLineWidth:je,setPolygonOffset:_t,setScissorTest:Ze,activeTexture:O,bindTexture:w,unbindTexture:X,compressedTexImage2D:re,compressedTexImage3D:ue,texImage2D:Oe,texImage3D:Ve,updateUBOMapping:Ke,uniformBlockBinding:gt,texStorage2D:ut,texStorage3D:we,texSubImage2D:_e,texSubImage3D:Ne,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Fe,scissor:ze,viewport:Pe,reset:yt}}function tA(s,e,i,r,l,c,f){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Rt,g=new WeakMap;let _;const v=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(O,w){return b?new OffscreenCanvas(O,w):ol("canvas")}function E(O,w,X){let re=1;const ue=Ze(O);if((ue.width>X||ue.height>X)&&(re=X/Math.max(ue.width,ue.height)),re<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const _e=Math.floor(re*ue.width),Ne=Math.floor(re*ue.height);_===void 0&&(_=M(_e,Ne));const Ue=w?M(_e,Ne):_;return Ue.width=_e,Ue.height=Ne,Ue.getContext("2d").drawImage(O,0,0,_e,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+_e+"x"+Ne+")."),Ue}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),O;return O}function S(O){return O.generateMipmaps}function x(O){s.generateMipmap(O)}function P(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(O,w,X,re,ue=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let _e=w;if(w===s.RED&&(X===s.FLOAT&&(_e=s.R32F),X===s.HALF_FLOAT&&(_e=s.R16F),X===s.UNSIGNED_BYTE&&(_e=s.R8)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(_e=s.R8UI),X===s.UNSIGNED_SHORT&&(_e=s.R16UI),X===s.UNSIGNED_INT&&(_e=s.R32UI),X===s.BYTE&&(_e=s.R8I),X===s.SHORT&&(_e=s.R16I),X===s.INT&&(_e=s.R32I)),w===s.RG&&(X===s.FLOAT&&(_e=s.RG32F),X===s.HALF_FLOAT&&(_e=s.RG16F),X===s.UNSIGNED_BYTE&&(_e=s.RG8)),w===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(_e=s.RG8UI),X===s.UNSIGNED_SHORT&&(_e=s.RG16UI),X===s.UNSIGNED_INT&&(_e=s.RG32UI),X===s.BYTE&&(_e=s.RG8I),X===s.SHORT&&(_e=s.RG16I),X===s.INT&&(_e=s.RG32I)),w===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(_e=s.RGB8UI),X===s.UNSIGNED_SHORT&&(_e=s.RGB16UI),X===s.UNSIGNED_INT&&(_e=s.RGB32UI),X===s.BYTE&&(_e=s.RGB8I),X===s.SHORT&&(_e=s.RGB16I),X===s.INT&&(_e=s.RGB32I)),w===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(_e=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(_e=s.RGBA16UI),X===s.UNSIGNED_INT&&(_e=s.RGBA32UI),X===s.BYTE&&(_e=s.RGBA8I),X===s.SHORT&&(_e=s.RGBA16I),X===s.INT&&(_e=s.RGBA32I)),w===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(_e=s.RGB9_E5),w===s.RGBA){const Ne=ue?uu:qt.getTransfer(re);X===s.FLOAT&&(_e=s.RGBA32F),X===s.HALF_FLOAT&&(_e=s.RGBA16F),X===s.UNSIGNED_BYTE&&(_e=Ne===en?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(_e=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(_e=s.RGB5_A1)}return(_e===s.R16F||_e===s.R32F||_e===s.RG16F||_e===s.RG32F||_e===s.RGBA16F||_e===s.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function L(O,w){let X;return O?w===null||w===qr||w===al?X=s.DEPTH24_STENCIL8:w===Ta?X=s.DEPTH32F_STENCIL8:w===il&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qr||w===al?X=s.DEPTH_COMPONENT24:w===Ta?X=s.DEPTH_COMPONENT32F:w===il&&(X=s.DEPTH_COMPONENT16),X}function k(O,w){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ei&&O.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?w.mipmaps.length:1}function H(O){const w=O.target;w.removeEventListener("dispose",H),Y(w),w.isVideoTexture&&g.delete(w)}function B(O){const w=O.target;w.removeEventListener("dispose",B),T(w)}function Y(O){const w=r.get(O);if(w.__webglInit===void 0)return;const X=O.source,re=v.get(X);if(re){const ue=re[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&C(O),Object.keys(re).length===0&&v.delete(X)}r.remove(O)}function C(O){const w=r.get(O);s.deleteTexture(w.__webglTexture);const X=O.source,re=v.get(X);delete re[w.__cacheKey],f.memory.textures--}function T(O){const w=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let ue=0;ue<w.__webglFramebuffer[re].length;ue++)s.deleteFramebuffer(w.__webglFramebuffer[re][ue]);else s.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)s.deleteFramebuffer(w.__webglFramebuffer[re]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=O.textures;for(let re=0,ue=X.length;re<ue;re++){const _e=r.get(X[re]);_e.__webglTexture&&(s.deleteTexture(_e.__webglTexture),f.memory.textures--),r.remove(X[re])}r.remove(O)}let F=0;function ae(){F=0}function Q(){const O=F;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),F+=1,O}function ie(O){const w=[];return w.push(O.wrapS),w.push(O.wrapT),w.push(O.wrapR||0),w.push(O.magFilter),w.push(O.minFilter),w.push(O.anisotropy),w.push(O.internalFormat),w.push(O.format),w.push(O.type),w.push(O.generateMipmaps),w.push(O.premultiplyAlpha),w.push(O.flipY),w.push(O.unpackAlignment),w.push(O.colorSpace),w.join()}function te(O,w){const X=r.get(O);if(O.isVideoTexture&&je(O),O.isRenderTargetTexture===!1&&O.version>0&&X.__version!==O.version){const re=O.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(X,O,w);return}}i.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function U(O,w){const X=r.get(O);if(O.version>0&&X.__version!==O.version){V(X,O,w);return}i.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function z(O,w){const X=r.get(O);if(O.version>0&&X.__version!==O.version){V(X,O,w);return}i.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function W(O,w){const X=r.get(O);if(O.version>0&&X.__version!==O.version){q(X,O,w);return}i.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}const ge={[fr]:s.REPEAT,[Ki]:s.CLAMP_TO_EDGE,[Od]:s.MIRRORED_REPEAT},de={[Ei]:s.NEAREST,[wS]:s.NEAREST_MIPMAP_NEAREST,[wc]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[Nh]:s.LINEAR_MIPMAP_NEAREST,[kr]:s.LINEAR_MIPMAP_LINEAR},N={[DS]:s.NEVER,[BS]:s.ALWAYS,[US]:s.LESS,[tx]:s.LEQUAL,[LS]:s.EQUAL,[OS]:s.GEQUAL,[NS]:s.GREATER,[PS]:s.NOTEQUAL};function J(O,w){if(w.type===Ta&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===bn||w.magFilter===Nh||w.magFilter===wc||w.magFilter===kr||w.minFilter===bn||w.minFilter===Nh||w.minFilter===wc||w.minFilter===kr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,ge[w.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,ge[w.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,ge[w.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,de[w.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,de[w.minFilter]),w.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,N[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ei||w.minFilter!==wc&&w.minFilter!==kr||w.type===Ta&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function pe(O,w){let X=!1;O.__webglInit===void 0&&(O.__webglInit=!0,w.addEventListener("dispose",H));const re=w.source;let ue=v.get(re);ue===void 0&&(ue={},v.set(re,ue));const _e=ie(w);if(_e!==O.__cacheKey){ue[_e]===void 0&&(ue[_e]={texture:s.createTexture(),usedTimes:0},f.memory.textures++,X=!0),ue[_e].usedTimes++;const Ne=ue[O.__cacheKey];Ne!==void 0&&(ue[O.__cacheKey].usedTimes--,Ne.usedTimes===0&&C(w)),O.__cacheKey=_e,O.__webglTexture=ue[_e].texture}return X}function V(O,w,X){let re=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=s.TEXTURE_3D);const ue=pe(O,w),_e=w.source;i.bindTexture(re,O.__webglTexture,s.TEXTURE0+X);const Ne=r.get(_e);if(_e.version!==Ne.__version||ue===!0){i.activeTexture(s.TEXTURE0+X);const Ue=qt.getPrimaries(qt.workingColorSpace),Fe=w.colorSpace===or?null:qt.getPrimaries(w.colorSpace),ut=w.colorSpace===or||Ue===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let we=E(w.image,!1,l.maxTextureSize);we=_t(w,we);const Oe=c.convert(w.format,w.colorSpace),Ve=c.convert(w.type);let ze=D(w.internalFormat,Oe,Ve,w.colorSpace,w.isVideoTexture);J(re,w);let Pe;const Ke=w.mipmaps,gt=w.isVideoTexture!==!0,yt=Ne.__version===void 0||ue===!0,Z=_e.dataReady,Be=k(w,we);if(w.isDepthTexture)ze=L(w.format===sl,w.type),yt&&(gt?i.texStorage2D(s.TEXTURE_2D,1,ze,we.width,we.height):i.texImage2D(s.TEXTURE_2D,0,ze,we.width,we.height,0,Oe,Ve,null));else if(w.isDataTexture)if(Ke.length>0){gt&&yt&&i.texStorage2D(s.TEXTURE_2D,Be,ze,Ke[0].width,Ke[0].height);for(let xe=0,Se=Ke.length;xe<Se;xe++)Pe=Ke[xe],gt?Z&&i.texSubImage2D(s.TEXTURE_2D,xe,0,0,Pe.width,Pe.height,Oe,Ve,Pe.data):i.texImage2D(s.TEXTURE_2D,xe,ze,Pe.width,Pe.height,0,Oe,Ve,Pe.data);w.generateMipmaps=!1}else gt?(yt&&i.texStorage2D(s.TEXTURE_2D,Be,ze,we.width,we.height),Z&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,Oe,Ve,we.data)):i.texImage2D(s.TEXTURE_2D,0,ze,we.width,we.height,0,Oe,Ve,we.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){gt&&yt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Be,ze,Ke[0].width,Ke[0].height,we.depth);for(let xe=0,Se=Ke.length;xe<Se;xe++)if(Pe=Ke[xe],w.format!==Zn)if(Oe!==null)if(gt){if(Z)if(w.layerUpdates.size>0){const Le=Qv(Pe.width,Pe.height,w.format,w.type);for(const Ie of w.layerUpdates){const De=Pe.data.subarray(Ie*Le/Pe.data.BYTES_PER_ELEMENT,(Ie+1)*Le/Pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,Ie,Pe.width,Pe.height,1,Oe,De)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,Pe.width,Pe.height,we.depth,Oe,Pe.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xe,ze,Pe.width,Pe.height,we.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Z&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,Pe.width,Pe.height,we.depth,Oe,Ve,Pe.data):i.texImage3D(s.TEXTURE_2D_ARRAY,xe,ze,Pe.width,Pe.height,we.depth,0,Oe,Ve,Pe.data)}else{gt&&yt&&i.texStorage2D(s.TEXTURE_2D,Be,ze,Ke[0].width,Ke[0].height);for(let xe=0,Se=Ke.length;xe<Se;xe++)Pe=Ke[xe],w.format!==Zn?Oe!==null?gt?Z&&i.compressedTexSubImage2D(s.TEXTURE_2D,xe,0,0,Pe.width,Pe.height,Oe,Pe.data):i.compressedTexImage2D(s.TEXTURE_2D,xe,ze,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Z&&i.texSubImage2D(s.TEXTURE_2D,xe,0,0,Pe.width,Pe.height,Oe,Ve,Pe.data):i.texImage2D(s.TEXTURE_2D,xe,ze,Pe.width,Pe.height,0,Oe,Ve,Pe.data)}else if(w.isDataArrayTexture)if(gt){if(yt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Be,ze,we.width,we.height,we.depth),Z)if(w.layerUpdates.size>0){const xe=Qv(we.width,we.height,w.format,w.type);for(const Se of w.layerUpdates){const Le=we.data.subarray(Se*xe/we.data.BYTES_PER_ELEMENT,(Se+1)*xe/we.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Se,we.width,we.height,1,Oe,Ve,Le)}w.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Oe,Ve,we.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,ze,we.width,we.height,we.depth,0,Oe,Ve,we.data);else if(w.isData3DTexture)gt?(yt&&i.texStorage3D(s.TEXTURE_3D,Be,ze,we.width,we.height,we.depth),Z&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Oe,Ve,we.data)):i.texImage3D(s.TEXTURE_3D,0,ze,we.width,we.height,we.depth,0,Oe,Ve,we.data);else if(w.isFramebufferTexture){if(yt)if(gt)i.texStorage2D(s.TEXTURE_2D,Be,ze,we.width,we.height);else{let xe=we.width,Se=we.height;for(let Le=0;Le<Be;Le++)i.texImage2D(s.TEXTURE_2D,Le,ze,xe,Se,0,Oe,Ve,null),xe>>=1,Se>>=1}}else if(Ke.length>0){if(gt&&yt){const xe=Ze(Ke[0]);i.texStorage2D(s.TEXTURE_2D,Be,ze,xe.width,xe.height)}for(let xe=0,Se=Ke.length;xe<Se;xe++)Pe=Ke[xe],gt?Z&&i.texSubImage2D(s.TEXTURE_2D,xe,0,0,Oe,Ve,Pe):i.texImage2D(s.TEXTURE_2D,xe,ze,Oe,Ve,Pe);w.generateMipmaps=!1}else if(gt){if(yt){const xe=Ze(we);i.texStorage2D(s.TEXTURE_2D,Be,ze,xe.width,xe.height)}Z&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Oe,Ve,we)}else i.texImage2D(s.TEXTURE_2D,0,ze,Oe,Ve,we);S(w)&&x(re),Ne.__version=_e.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function q(O,w,X){if(w.image.length!==6)return;const re=pe(O,w),ue=w.source;i.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+X);const _e=r.get(ue);if(ue.version!==_e.__version||re===!0){i.activeTexture(s.TEXTURE0+X);const Ne=qt.getPrimaries(qt.workingColorSpace),Ue=w.colorSpace===or?null:qt.getPrimaries(w.colorSpace),Fe=w.colorSpace===or||Ne===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ut=w.isCompressedTexture||w.image[0].isCompressedTexture,we=w.image[0]&&w.image[0].isDataTexture,Oe=[];for(let Se=0;Se<6;Se++)!ut&&!we?Oe[Se]=E(w.image[Se],!0,l.maxCubemapSize):Oe[Se]=we?w.image[Se].image:w.image[Se],Oe[Se]=_t(w,Oe[Se]);const Ve=Oe[0],ze=c.convert(w.format,w.colorSpace),Pe=c.convert(w.type),Ke=D(w.internalFormat,ze,Pe,w.colorSpace),gt=w.isVideoTexture!==!0,yt=_e.__version===void 0||re===!0,Z=ue.dataReady;let Be=k(w,Ve);J(s.TEXTURE_CUBE_MAP,w);let xe;if(ut){gt&&yt&&i.texStorage2D(s.TEXTURE_CUBE_MAP,Be,Ke,Ve.width,Ve.height);for(let Se=0;Se<6;Se++){xe=Oe[Se].mipmaps;for(let Le=0;Le<xe.length;Le++){const Ie=xe[Le];w.format!==Zn?ze!==null?gt?Z&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,0,0,Ie.width,Ie.height,ze,Ie.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,Ke,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?Z&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,0,0,Ie.width,Ie.height,ze,Pe,Ie.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,Ke,Ie.width,Ie.height,0,ze,Pe,Ie.data)}}}else{if(xe=w.mipmaps,gt&&yt){xe.length>0&&Be++;const Se=Ze(Oe[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,Be,Ke,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(we){gt?Z&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Oe[Se].width,Oe[Se].height,ze,Pe,Oe[Se].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ke,Oe[Se].width,Oe[Se].height,0,ze,Pe,Oe[Se].data);for(let Le=0;Le<xe.length;Le++){const De=xe[Le].image[Se].image;gt?Z&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,0,0,De.width,De.height,ze,Pe,De.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,Ke,De.width,De.height,0,ze,Pe,De.data)}}else{gt?Z&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ze,Pe,Oe[Se]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ke,ze,Pe,Oe[Se]);for(let Le=0;Le<xe.length;Le++){const Ie=xe[Le];gt?Z&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,0,0,ze,Pe,Ie.image[Se]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,Ke,ze,Pe,Ie.image[Se])}}}S(w)&&x(s.TEXTURE_CUBE_MAP),_e.__version=ue.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function me(O,w,X,re,ue,_e){const Ne=c.convert(X.format,X.colorSpace),Ue=c.convert(X.type),Fe=D(X.internalFormat,Ne,Ue,X.colorSpace),ut=r.get(w),we=r.get(X);if(we.__renderTarget=w,!ut.__hasExternalTextures){const Oe=Math.max(1,w.width>>_e),Ve=Math.max(1,w.height>>_e);ue===s.TEXTURE_3D||ue===s.TEXTURE_2D_ARRAY?i.texImage3D(ue,_e,Fe,Oe,Ve,w.depth,0,Ne,Ue,null):i.texImage2D(ue,_e,Fe,Oe,Ve,0,Ne,Ue,null)}i.bindFramebuffer(s.FRAMEBUFFER,O),rt(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,ue,we.__webglTexture,0,nt(w)):(ue===s.TEXTURE_2D||ue>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,ue,we.__webglTexture,_e),i.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(O,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,O),w.depthBuffer){const re=w.depthTexture,ue=re&&re.isDepthTexture?re.type:null,_e=L(w.stencilBuffer,ue),Ne=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=nt(w);rt(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue,_e,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,_e,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,_e,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,O)}else{const re=w.textures;for(let ue=0;ue<re.length;ue++){const _e=re[ue],Ne=c.convert(_e.format,_e.colorSpace),Ue=c.convert(_e.type),Fe=D(_e.internalFormat,Ne,Ue,_e.colorSpace),ut=nt(w);X&&rt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Fe,w.width,w.height):rt(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,Fe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(O,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(s.FRAMEBUFFER,O),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=r.get(w.depthTexture);re.__renderTarget=w,(!re.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),te(w.depthTexture,0);const ue=re.__webglTexture,_e=nt(w);if(w.depthTexture.format===rl)rt(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0);else if(w.depthTexture.format===sl)rt(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Re(O){const w=r.get(O),X=O.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==O.depthTexture){const re=O.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),re){const ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,re.removeEventListener("dispose",ue)};re.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=re}if(O.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ae(w.__webglFramebuffer,O)}else if(X){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]===void 0)w.__webglDepthbuffer[re]=s.createRenderbuffer(),ve(w.__webglDepthbuffer[re],O,!1);else{const ue=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,_e)}}else if(i.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ve(w.__webglDepthbuffer,O,!1);else{const re=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ue)}i.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(O,w,X){const re=r.get(O);w!==void 0&&me(re.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Re(O)}function xt(O){const w=O.texture,X=r.get(O),re=r.get(w);O.addEventListener("dispose",B);const ue=O.textures,_e=O.isWebGLCubeRenderTarget===!0,Ne=ue.length>1;if(Ne||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=w.version,f.memory.textures++),_e){X.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[Ue]=[];for(let Fe=0;Fe<w.mipmaps.length;Fe++)X.__webglFramebuffer[Ue][Fe]=s.createFramebuffer()}else X.__webglFramebuffer[Ue]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let Ue=0;Ue<w.mipmaps.length;Ue++)X.__webglFramebuffer[Ue]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let Ue=0,Fe=ue.length;Ue<Fe;Ue++){const ut=r.get(ue[Ue]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),f.memory.textures++)}if(O.samples>0&&rt(O)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Ue=0;Ue<ue.length;Ue++){const Fe=ue[Ue];X.__webglColorRenderbuffer[Ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Ue]);const ut=c.convert(Fe.format,Fe.colorSpace),we=c.convert(Fe.type),Oe=D(Fe.internalFormat,ut,we,Fe.colorSpace,O.isXRRenderTarget===!0),Ve=nt(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve,Oe,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,X.__webglColorRenderbuffer[Ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ve(X.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){i.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),J(s.TEXTURE_CUBE_MAP,w);for(let Ue=0;Ue<6;Ue++)if(w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)me(X.__webglFramebuffer[Ue][Fe],O,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Fe);else me(X.__webglFramebuffer[Ue],O,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);S(w)&&x(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ne){for(let Ue=0,Fe=ue.length;Ue<Fe;Ue++){const ut=ue[Ue],we=r.get(ut);i.bindTexture(s.TEXTURE_2D,we.__webglTexture),J(s.TEXTURE_2D,ut),me(X.__webglFramebuffer,O,ut,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,0),S(ut)&&x(s.TEXTURE_2D)}i.unbindTexture()}else{let Ue=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ue=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Ue,re.__webglTexture),J(Ue,w),w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)me(X.__webglFramebuffer[Fe],O,w,s.COLOR_ATTACHMENT0,Ue,Fe);else me(X.__webglFramebuffer,O,w,s.COLOR_ATTACHMENT0,Ue,0);S(w)&&x(Ue),i.unbindTexture()}O.depthBuffer&&Re(O)}function dt(O){const w=O.textures;for(let X=0,re=w.length;X<re;X++){const ue=w[X];if(S(ue)){const _e=P(O),Ne=r.get(ue).__webglTexture;i.bindTexture(_e,Ne),x(_e),i.unbindTexture()}}}const tt=[],I=[];function Tt(O){if(O.samples>0){if(rt(O)===!1){const w=O.textures,X=O.width,re=O.height;let ue=s.COLOR_BUFFER_BIT;const _e=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=r.get(O),Ue=w.length>1;if(Ue)for(let Fe=0;Fe<w.length;Fe++)i.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ue|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ue|=s.STENCIL_BUFFER_BIT)),Ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Fe]);const ut=r.get(w[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,X,re,0,0,X,re,ue,s.NEAREST),p===!0&&(tt.length=0,I.length=0,tt.push(s.COLOR_ATTACHMENT0+Fe),O.depthBuffer&&O.resolveDepthBuffer===!1&&(tt.push(_e),I.push(_e),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ue)for(let Fe=0;Fe<w.length;Fe++){i.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Fe]);const ut=r.get(w[Fe]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,ut,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const w=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function nt(O){return Math.min(l.maxSamples,O.samples)}function rt(O){const w=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function je(O){const w=f.render.frame;g.get(O)!==w&&(g.set(O,w),O.update())}function _t(O,w){const X=O.colorSpace,re=O.format,ue=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||X!==Ks&&X!==or&&(qt.getTransfer(X)===en?(re!==Zn||ue!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Ze(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=Q,this.resetTextureUnits=ae,this.setTexture2D=te,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=W,this.rebindTextures=Ge,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=me,this.useMultisampledRTT=rt}function nA(s,e){function i(r,l=or){let c;const f=qt.getTransfer(l);if(r===hi)return s.UNSIGNED_BYTE;if(r===gp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===vp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Y_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===q_)return s.BYTE;if(r===X_)return s.SHORT;if(r===il)return s.UNSIGNED_SHORT;if(r===mp)return s.INT;if(r===qr)return s.UNSIGNED_INT;if(r===Ta)return s.FLOAT;if(r===dr)return s.HALF_FLOAT;if(r===j_)return s.ALPHA;if(r===K_)return s.RGB;if(r===Zn)return s.RGBA;if(r===Z_)return s.LUMINANCE;if(r===Q_)return s.LUMINANCE_ALPHA;if(r===rl)return s.DEPTH_COMPONENT;if(r===sl)return s.DEPTH_STENCIL;if(r===J_)return s.RED;if(r===_p)return s.RED_INTEGER;if(r===$_)return s.RG;if(r===xp)return s.RG_INTEGER;if(r===yp)return s.RGBA_INTEGER;if(r===eu||r===tu||r===nu||r===iu)if(f===en)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===eu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===tu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===nu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===iu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===eu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===tu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===nu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===iu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bd||r===zd||r===Fd||r===Id)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Bd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Fd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Id)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Hd||r===kd||r===Gd)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Hd||r===kd)return f===en?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Gd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Vd||r===Wd||r===qd||r===Xd||r===Yd||r===jd||r===Kd||r===Zd||r===Qd||r===Jd||r===$d||r===ep||r===tp||r===np)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Vd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Kd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jd)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$d)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ep)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===tp)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===np)return f===en?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===au||r===ip||r===ap)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===au)return f===en?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ip)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ap)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ex||r===rp||r===sp||r===op)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===au)return c.COMPRESSED_RED_RGTC1_EXT;if(r===rp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===sp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===op)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===al?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const iA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aA=`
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

}`;class rA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new Vn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Qn({vertexShader:iA,fragmentShader:aA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Kn(new xu(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sA extends Js{constructor(e,i){super();const r=this;let l=null,c=1,f=null,h="local-floor",p=1,m=null,g=null,_=null,v=null,b=null,M=null;const E=new rA,S=i.getContextAttributes();let x=null,P=null;const D=[],L=[],k=new Rt;let H=null;const B=new Pi;B.viewport=new Ot;const Y=new Pi;Y.viewport=new Ot;const C=[B,Y],T=new TM;let F=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let q=D[V];return q===void 0&&(q=new nd,D[V]=q),q.getTargetRaySpace()},this.getControllerGrip=function(V){let q=D[V];return q===void 0&&(q=new nd,D[V]=q),q.getGripSpace()},this.getHand=function(V){let q=D[V];return q===void 0&&(q=new nd,D[V]=q),q.getHandSpace()};function Q(V){const q=L.indexOf(V.inputSource);if(q===-1)return;const me=D[q];me!==void 0&&(me.update(V.inputSource,V.frame,m||f),me.dispatchEvent({type:V.type,data:V.inputSource}))}function ie(){l.removeEventListener("select",Q),l.removeEventListener("selectstart",Q),l.removeEventListener("selectend",Q),l.removeEventListener("squeeze",Q),l.removeEventListener("squeezestart",Q),l.removeEventListener("squeezeend",Q),l.removeEventListener("end",ie),l.removeEventListener("inputsourceschange",te);for(let V=0;V<D.length;V++){const q=L[V];q!==null&&(L[V]=null,D[V].disconnect(q))}F=null,ae=null,E.reset(),e.setRenderTarget(x),b=null,v=null,_=null,l=null,P=null,pe.stop(),r.isPresenting=!1,e.setPixelRatio(H),e.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){c=V,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){h=V,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(V){m=V},this.getBaseLayer=function(){return v!==null?v:b},this.getBinding=function(){return _},this.getFrame=function(){return M},this.getSession=function(){return l},this.setSession=async function(V){if(l=V,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",Q),l.addEventListener("selectstart",Q),l.addEventListener("selectend",Q),l.addEventListener("squeeze",Q),l.addEventListener("squeezestart",Q),l.addEventListener("squeezeend",Q),l.addEventListener("end",ie),l.addEventListener("inputsourceschange",te),S.xrCompatible!==!0&&await i.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(k),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ve=null,Ae=null;S.depth&&(Ae=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,me=S.stencil?sl:rl,ve=S.stencil?al:qr);const Re={colorFormat:i.RGBA8,depthFormat:Ae,scaleFactor:c};_=new XRWebGLBinding(l,i),v=_.createProjectionLayer(Re),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),P=new Zi(v.textureWidth,v.textureHeight,{format:Zn,type:hi,depthTexture:new dx(v.textureWidth,v.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};b=new XRWebGLLayer(l,i,me),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),P=new Zi(b.framebufferWidth,b.framebufferHeight,{format:Zn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await l.requestReferenceSpace(h),pe.setContext(l),pe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function te(V){for(let q=0;q<V.removed.length;q++){const me=V.removed[q],ve=L.indexOf(me);ve>=0&&(L[ve]=null,D[ve].disconnect(me))}for(let q=0;q<V.added.length;q++){const me=V.added[q];let ve=L.indexOf(me);if(ve===-1){for(let Re=0;Re<D.length;Re++)if(Re>=L.length){L.push(me),ve=Re;break}else if(L[Re]===null){L[Re]=me,ve=Re;break}if(ve===-1)break}const Ae=D[ve];Ae&&Ae.connect(me)}}const U=new ne,z=new ne;function W(V,q,me){U.setFromMatrixPosition(q.matrixWorld),z.setFromMatrixPosition(me.matrixWorld);const ve=U.distanceTo(z),Ae=q.projectionMatrix.elements,Re=me.projectionMatrix.elements,Ge=Ae[14]/(Ae[10]-1),xt=Ae[14]/(Ae[10]+1),dt=(Ae[9]+1)/Ae[5],tt=(Ae[9]-1)/Ae[5],I=(Ae[8]-1)/Ae[0],Tt=(Re[8]+1)/Re[0],nt=Ge*I,rt=Ge*Tt,je=ve/(-I+Tt),_t=je*-I;if(q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(_t),V.translateZ(je),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ae[10]===-1)V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Ze=Ge+je,O=xt+je,w=nt-_t,X=rt+(ve-_t),re=dt*xt/O*Ze,ue=tt*xt/O*Ze;V.projectionMatrix.makePerspective(w,X,re,ue,Ze,O),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ge(V,q){q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(l===null)return;let q=V.near,me=V.far;E.texture!==null&&(E.depthNear>0&&(q=E.depthNear),E.depthFar>0&&(me=E.depthFar)),T.near=Y.near=B.near=q,T.far=Y.far=B.far=me,(F!==T.near||ae!==T.far)&&(l.updateRenderState({depthNear:T.near,depthFar:T.far}),F=T.near,ae=T.far),B.layers.mask=V.layers.mask|2,Y.layers.mask=V.layers.mask|4,T.layers.mask=B.layers.mask|Y.layers.mask;const ve=V.parent,Ae=T.cameras;ge(T,ve);for(let Re=0;Re<Ae.length;Re++)ge(Ae[Re],ve);Ae.length===2?W(T,B,Y):T.projectionMatrix.copy(B.projectionMatrix),de(V,T,ve)};function de(V,q,me){me===null?V.matrix.copy(q.matrixWorld):(V.matrix.copy(me.matrixWorld),V.matrix.invert(),V.matrix.multiply(q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=lp*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(v===null&&b===null))return p},this.setFoveation=function(V){p=V,v!==null&&(v.fixedFoveation=V),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=V)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(T)};let N=null;function J(V,q){if(g=q.getViewerPose(m||f),M=q,g!==null){const me=g.views;b!==null&&(e.setRenderTargetFramebuffer(P,b.framebuffer),e.setRenderTarget(P));let ve=!1;me.length!==T.cameras.length&&(T.cameras.length=0,ve=!0);for(let Ge=0;Ge<me.length;Ge++){const xt=me[Ge];let dt=null;if(b!==null)dt=b.getViewport(xt);else{const I=_.getViewSubImage(v,xt);dt=I.viewport,Ge===0&&(e.setRenderTargetTextures(P,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(P))}let tt=C[Ge];tt===void 0&&(tt=new Pi,tt.layers.enable(Ge),tt.viewport=new Ot,C[Ge]=tt),tt.matrix.fromArray(xt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(xt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(dt.x,dt.y,dt.width,dt.height),Ge===0&&(T.matrix.copy(tt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ve===!0&&T.cameras.push(tt)}const Ae=l.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&_){const Ge=_.getDepthInformation(me[0]);Ge&&Ge.isValid&&Ge.texture&&E.init(e,Ge,l.renderState)}}for(let me=0;me<D.length;me++){const ve=L[me],Ae=D[me];ve!==null&&Ae!==void 0&&Ae.update(ve,q,m||f)}N&&N(V,q),q.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:q}),M=null}const pe=new px;pe.setAnimationLoop(J),this.setAnimationLoop=function(V){N=V},this.dispose=function(){}}}const Or=new Ca,oA=new fn;function lA(s,e){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function r(S,x){x.color.getRGB(S.fogColor.value,lx(s)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function l(S,x,P,D,L){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(S,x):x.isMeshToonMaterial?(c(S,x),_(S,x)):x.isMeshPhongMaterial?(c(S,x),g(S,x)):x.isMeshStandardMaterial?(c(S,x),v(S,x),x.isMeshPhysicalMaterial&&b(S,x,L)):x.isMeshMatcapMaterial?(c(S,x),M(S,x)):x.isMeshDepthMaterial?c(S,x):x.isMeshDistanceMaterial?(c(S,x),E(S,x)):x.isMeshNormalMaterial?c(S,x):x.isLineBasicMaterial?(f(S,x),x.isLineDashedMaterial&&h(S,x)):x.isPointsMaterial?p(S,x,P,D):x.isSpriteMaterial?m(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===Jn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===Jn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const P=e.get(x),D=P.envMap,L=P.envMapRotation;D&&(S.envMap.value=D,Or.copy(L),Or.x*=-1,Or.y*=-1,Or.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),S.envMapRotation.value.setFromMatrix4(oA.makeRotationFromEuler(Or)),S.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function f(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function h(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,P,D){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*P,S.scale.value=D*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function m(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function g(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function _(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function v(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function b(S,x,P){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Jn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,x){x.matcap&&(S.matcap.value=x.matcap)}function E(S,x){const P=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function cA(s,e,i,r){let l={},c={},f=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,D){const L=D.program;r.uniformBlockBinding(P,L)}function m(P,D){let L=l[P.id];L===void 0&&(M(P),L=g(P),l[P.id]=L,P.addEventListener("dispose",S));const k=D.program;r.updateUBOMapping(P,k);const H=e.render.frame;c[P.id]!==H&&(v(P),c[P.id]=H)}function g(P){const D=_();P.__bindingPointIndex=D;const L=s.createBuffer(),k=P.__size,H=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,L),s.bufferData(s.UNIFORM_BUFFER,k,H),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,L),L}function _(){for(let P=0;P<h;P++)if(f.indexOf(P)===-1)return f.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(P){const D=l[P.id],L=P.uniforms,k=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let H=0,B=L.length;H<B;H++){const Y=Array.isArray(L[H])?L[H]:[L[H]];for(let C=0,T=Y.length;C<T;C++){const F=Y[C];if(b(F,H,C,k)===!0){const ae=F.__offset,Q=Array.isArray(F.value)?F.value:[F.value];let ie=0;for(let te=0;te<Q.length;te++){const U=Q[te],z=E(U);typeof U=="number"||typeof U=="boolean"?(F.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,ae+ie,F.__data)):U.isMatrix3?(F.__data[0]=U.elements[0],F.__data[1]=U.elements[1],F.__data[2]=U.elements[2],F.__data[3]=0,F.__data[4]=U.elements[3],F.__data[5]=U.elements[4],F.__data[6]=U.elements[5],F.__data[7]=0,F.__data[8]=U.elements[6],F.__data[9]=U.elements[7],F.__data[10]=U.elements[8],F.__data[11]=0):(U.toArray(F.__data,ie),ie+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ae,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function b(P,D,L,k){const H=P.value,B=D+"_"+L;if(k[B]===void 0)return typeof H=="number"||typeof H=="boolean"?k[B]=H:k[B]=H.clone(),!0;{const Y=k[B];if(typeof H=="number"||typeof H=="boolean"){if(Y!==H)return k[B]=H,!0}else if(Y.equals(H)===!1)return Y.copy(H),!0}return!1}function M(P){const D=P.uniforms;let L=0;const k=16;for(let B=0,Y=D.length;B<Y;B++){const C=Array.isArray(D[B])?D[B]:[D[B]];for(let T=0,F=C.length;T<F;T++){const ae=C[T],Q=Array.isArray(ae.value)?ae.value:[ae.value];for(let ie=0,te=Q.length;ie<te;ie++){const U=Q[ie],z=E(U),W=L%k,ge=W%z.boundary,de=W+ge;L+=ge,de!==0&&k-de<z.storage&&(L+=k-de),ae.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),ae.__offset=L,L+=z.storage}}}const H=L%k;return H>0&&(L+=k-H),P.__size=L,P.__cache={},this}function E(P){const D={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(D.boundary=4,D.storage=4):P.isVector2?(D.boundary=8,D.storage=8):P.isVector3||P.isColor?(D.boundary=16,D.storage=12):P.isVector4?(D.boundary=16,D.storage=16):P.isMatrix3?(D.boundary=48,D.storage=48):P.isMatrix4?(D.boundary=64,D.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),D}function S(P){const D=P.target;D.removeEventListener("dispose",S);const L=f.indexOf(D.__bindingPointIndex);f.splice(L,1),s.deleteBuffer(l[D.id]),delete l[D.id],delete c[D.id]}function x(){for(const P in l)s.deleteBuffer(l[P]);f=[],l={},c={}}return{bind:p,update:m,dispose:x}}class uA{constructor(e={}){const{canvas:i=FS(),context:r=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=f;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,x=null;const P=[],D=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let k=!1;this._outputColorSpace=Mi;let H=0,B=0,Y=null,C=-1,T=null;const F=new Ot,ae=new Ot;let Q=null;const ie=new Xt(0);let te=0,U=i.width,z=i.height,W=1,ge=null,de=null;const N=new Ot(0,0,U,z),J=new Ot(0,0,U,z);let pe=!1;const V=new fx;let q=!1,me=!1;const ve=new fn,Ae=new fn,Re=new ne,Ge=new Ot,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function tt(){return Y===null?W:1}let I=r;function Tt(R,$){return i.getContext(R,$)}try{const R={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${pp}`),i.addEventListener("webglcontextlost",Se,!1),i.addEventListener("webglcontextrestored",Le,!1),i.addEventListener("webglcontextcreationerror",Ie,!1),I===null){const $="webgl2";if(I=Tt($,R),I===null)throw Tt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let nt,rt,je,_t,Ze,O,w,X,re,ue,_e,Ne,Ue,Fe,ut,we,Oe,Ve,ze,Pe,Ke,gt,yt,Z;function Be(){nt=new yw(I),nt.init(),gt=new nA(I,nt),rt=new dw(I,nt,e,gt),je=new eA(I,nt),rt.reverseDepthBuffer&&v&&je.buffers.depth.setReversed(!0),_t=new Mw(I),Ze=new kT,O=new tA(I,nt,je,Ze,rt,gt,_t),w=new mw(L),X=new xw(L),re=new CM(I),yt=new fw(I,re),ue=new bw(I,re,_t,yt),_e=new ww(I,ue,re,_t),ze=new Ew(I,rt,O),we=new pw(Ze),Ne=new HT(L,w,X,nt,rt,yt,we),Ue=new lA(L,Ze),Fe=new VT,ut=new KT(nt),Ve=new uw(L,w,X,je,_e,b,p),Oe=new JT(L,_e,rt),Z=new cA(I,_t,rt,je),Pe=new hw(I,nt,_t),Ke=new Sw(I,nt,_t),_t.programs=Ne.programs,L.capabilities=rt,L.extensions=nt,L.properties=Ze,L.renderLists=Fe,L.shadowMap=Oe,L.state=je,L.info=_t}Be();const xe=new sA(L,I);this.xr=xe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=nt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=nt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(U,z,!1))},this.getSize=function(R){return R.set(U,z)},this.setSize=function(R,$,fe=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,z=$,i.width=Math.floor(R*W),i.height=Math.floor($*W),fe===!0&&(i.style.width=R+"px",i.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(U*W,z*W).floor()},this.setDrawingBufferSize=function(R,$,fe){U=R,z=$,W=fe,i.width=Math.floor(R*fe),i.height=Math.floor($*fe),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(N)},this.setViewport=function(R,$,fe,se){R.isVector4?N.set(R.x,R.y,R.z,R.w):N.set(R,$,fe,se),je.viewport(F.copy(N).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(J)},this.setScissor=function(R,$,fe,se){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,$,fe,se),je.scissor(ae.copy(J).multiplyScalar(W).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(R){je.setScissorTest(pe=R)},this.setOpaqueSort=function(R){ge=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,fe=!0){let se=0;if(R){let K=!1;if(Y!==null){const Ce=Y.texture.format;K=Ce===yp||Ce===xp||Ce===_p}if(K){const Ce=Y.texture.type,He=Ce===hi||Ce===qr||Ce===il||Ce===al||Ce===gp||Ce===vp,ke=Ve.getClearColor(),We=Ve.getClearAlpha(),ht=ke.r,pt=ke.g,lt=ke.b;He?(M[0]=ht,M[1]=pt,M[2]=lt,M[3]=We,I.clearBufferuiv(I.COLOR,0,M)):(E[0]=ht,E[1]=pt,E[2]=lt,E[3]=We,I.clearBufferiv(I.COLOR,0,E))}else se|=I.COLOR_BUFFER_BIT}$&&(se|=I.DEPTH_BUFFER_BIT),fe&&(se|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Se,!1),i.removeEventListener("webglcontextrestored",Le,!1),i.removeEventListener("webglcontextcreationerror",Ie,!1),Ve.dispose(),Fe.dispose(),ut.dispose(),Ze.dispose(),w.dispose(),X.dispose(),_e.dispose(),yt.dispose(),Z.dispose(),Ne.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",nn),xe.removeEventListener("sessionend",hn),Un.stop()};function Se(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const R=_t.autoReset,$=Oe.enabled,fe=Oe.autoUpdate,se=Oe.needsUpdate,K=Oe.type;Be(),_t.autoReset=R,Oe.enabled=$,Oe.autoUpdate=fe,Oe.needsUpdate=se,Oe.type=K}function Ie(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function De(R){const $=R.target;$.removeEventListener("dispose",De),st($)}function st(R){ot(R),Ze.remove(R)}function ot(R){const $=Ze.get(R).programs;$!==void 0&&($.forEach(function(fe){Ne.releaseProgram(fe)}),R.isShaderMaterial&&Ne.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,fe,se,K,Ce){$===null&&($=xt);const He=K.isMesh&&K.matrixWorld.determinant()<0,ke=$e(R,$,fe,se,K);je.setMaterial(se,He);let We=fe.index,ht=1;if(se.wireframe===!0){if(We=ue.getWireframeAttribute(fe),We===void 0)return;ht=2}const pt=fe.drawRange,lt=fe.attributes.position;let zt=pt.start*ht,Ft=(pt.start+pt.count)*ht;Ce!==null&&(zt=Math.max(zt,Ce.start*ht),Ft=Math.min(Ft,(Ce.start+Ce.count)*ht)),We!==null?(zt=Math.max(zt,0),Ft=Math.min(Ft,We.count)):lt!=null&&(zt=Math.max(zt,0),Ft=Math.min(Ft,lt.count));const an=Ft-zt;if(an<0||an===1/0)return;yt.setup(K,se,ke,fe,We);let Gt,bt=Pe;if(We!==null&&(Gt=re.get(We),bt=Ke,bt.setIndex(Gt)),K.isMesh)se.wireframe===!0?(je.setLineWidth(se.wireframeLinewidth*tt()),bt.setMode(I.LINES)):bt.setMode(I.TRIANGLES);else if(K.isLine){let ft=se.linewidth;ft===void 0&&(ft=1),je.setLineWidth(ft*tt()),K.isLineSegments?bt.setMode(I.LINES):K.isLineLoop?bt.setMode(I.LINE_LOOP):bt.setMode(I.LINE_STRIP)}else K.isPoints?bt.setMode(I.POINTS):K.isSprite&&bt.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ru("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))bt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const ft=K._multiDrawStarts,Sn=K._multiDrawCounts,Ht=K._multiDrawCount,ii=We?re.get(We).bytesPerElement:1,Oi=Ze.get(se).currentProgram.getUniforms();for(let qn=0;qn<Ht;qn++)Oi.setValue(I,"_gl_DrawID",qn),bt.render(ft[qn]/ii,Sn[qn])}else if(K.isInstancedMesh)bt.renderInstances(zt,an,K.count);else if(fe.isInstancedBufferGeometry){const ft=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Sn=Math.min(fe.instanceCount,ft);bt.renderInstances(zt,an,Sn)}else bt.render(zt,an)};function Ye(R,$,fe){R.transparent===!0&&R.side===Ma&&R.forceSinglePass===!1?(R.side=Jn,R.needsUpdate=!0,at(R,$,fe),R.side=hr,R.needsUpdate=!0,at(R,$,fe),R.side=Ma):at(R,$,fe)}this.compile=function(R,$,fe=null){fe===null&&(fe=R),x=ut.get(fe),x.init($),D.push(x),fe.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),R!==fe&&R.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights();const se=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let He=0;He<Ce.length;He++){const ke=Ce[He];Ye(ke,fe,K),se.add(ke)}else Ye(Ce,fe,K),se.add(Ce)}),x=D.pop(),se},this.compileAsync=function(R,$,fe=null){const se=this.compile(R,$,fe);return new Promise(K=>{function Ce(){if(se.forEach(function(He){Ze.get(He).currentProgram.isReady()&&se.delete(He)}),se.size===0){K(R);return}setTimeout(Ce,10)}nt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let it=null;function Ct(R){it&&it(R)}function nn(){Un.stop()}function hn(){Un.start()}const Un=new px;Un.setAnimationLoop(Ct),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(R){it=R,xe.setAnimationLoop(R),R===null?Un.stop():Un.start()},xe.addEventListener("sessionstart",nn),xe.addEventListener("sessionend",hn),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera($),$=xe.getCamera()),R.isScene===!0&&R.onBeforeRender(L,R,$,Y),x=ut.get(R,D.length),x.init($),D.push(x),Ae.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V.setFromProjectionMatrix(Ae),me=this.localClippingEnabled,q=we.init(this.clippingPlanes,me),S=Fe.get(R,P.length),S.init(),P.push(S),xe.enabled===!0&&xe.isPresenting===!0){const Ce=L.xr.getDepthSensingMesh();Ce!==null&&Qi(Ce,$,-1/0,L.sortObjects)}Qi(R,$,0,L.sortObjects),S.finish(),L.sortObjects===!0&&S.sort(ge,de),dt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,dt&&Ve.addToRenderList(S,R),this.info.render.frame++,q===!0&&we.beginShadows();const fe=x.state.shadowsArray;Oe.render(fe,R,$),q===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=S.opaque,K=S.transmissive;if(x.setupLights(),$.isArrayCamera){const Ce=$.cameras;if(K.length>0)for(let He=0,ke=Ce.length;He<ke;He++){const We=Ce[He];Da(se,K,R,We)}dt&&Ve.render(R);for(let He=0,ke=Ce.length;He<ke;He++){const We=Ce[He];Ji(S,R,We,We.viewport)}}else K.length>0&&Da(se,K,R,$),dt&&Ve.render(R),Ji(S,R,$);Y!==null&&B===0&&(O.updateMultisampleRenderTarget(Y),O.updateRenderTargetMipmap(Y)),R.isScene===!0&&R.onAfterRender(L,R,$),yt.resetDefaultState(),C=-1,T=null,D.pop(),D.length>0?(x=D[D.length-1],q===!0&&we.setGlobalState(L.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function Qi(R,$,fe,se){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){se&&Ge.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ae);const He=_e.update(R),ke=R.material;ke.visible&&S.push(R,He,ke,fe,Ge.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){const He=_e.update(R),ke=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ge.copy(R.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Ge.copy(He.boundingSphere.center)),Ge.applyMatrix4(R.matrixWorld).applyMatrix4(Ae)),Array.isArray(ke)){const We=He.groups;for(let ht=0,pt=We.length;ht<pt;ht++){const lt=We[ht],zt=ke[lt.materialIndex];zt&&zt.visible&&S.push(R,He,zt,fe,Ge.z,lt)}}else ke.visible&&S.push(R,He,ke,fe,Ge.z,null)}}const Ce=R.children;for(let He=0,ke=Ce.length;He<ke;He++)Qi(Ce[He],$,fe,se)}function Ji(R,$,fe,se){const K=R.opaque,Ce=R.transmissive,He=R.transparent;x.setupLightsView(fe),q===!0&&we.setGlobalState(L.clippingPlanes,fe),se&&je.viewport(F.copy(se)),K.length>0&&Te(K,$,fe),Ce.length>0&&Te(Ce,$,fe),He.length>0&&Te(He,$,fe),je.buffers.depth.setTest(!0),je.buffers.depth.setMask(!0),je.buffers.color.setMask(!0),je.setPolygonOffset(!1)}function Da(R,$,fe,se){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[se.id]===void 0&&(x.state.transmissionRenderTarget[se.id]=new Zi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?dr:hi,minFilter:kr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const Ce=x.state.transmissionRenderTarget[se.id],He=se.viewport||F;Ce.setSize(He.z*L.transmissionResolutionScale,He.w*L.transmissionResolutionScale);const ke=L.getRenderTarget();L.setRenderTarget(Ce),L.getClearColor(ie),te=L.getClearAlpha(),te<1&&L.setClearColor(16777215,.5),L.clear(),dt&&Ve.render(fe);const We=L.toneMapping;L.toneMapping=ur;const ht=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),x.setupLightsView(se),q===!0&&we.setGlobalState(L.clippingPlanes,se),Te(R,fe,se),O.updateMultisampleRenderTarget(Ce),O.updateRenderTargetMipmap(Ce),nt.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let lt=0,zt=$.length;lt<zt;lt++){const Ft=$[lt],an=Ft.object,Gt=Ft.geometry,bt=Ft.material,ft=Ft.group;if(bt.side===Ma&&an.layers.test(se.layers)){const Sn=bt.side;bt.side=Jn,bt.needsUpdate=!0,Je(an,fe,se,Gt,bt,ft),bt.side=Sn,bt.needsUpdate=!0,pt=!0}}pt===!0&&(O.updateMultisampleRenderTarget(Ce),O.updateRenderTargetMipmap(Ce))}L.setRenderTarget(ke),L.setClearColor(ie,te),ht!==void 0&&(se.viewport=ht),L.toneMapping=We}function Te(R,$,fe){const se=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Ce=R.length;K<Ce;K++){const He=R[K],ke=He.object,We=He.geometry,ht=He.group;let pt=He.material;pt.allowOverride===!0&&se!==null&&(pt=se),ke.layers.test(fe.layers)&&Je(ke,$,fe,We,pt,ht)}}function Je(R,$,fe,se,K,Ce){R.onBeforeRender(L,$,fe,se,K,Ce),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(L,$,fe,se,R,Ce),K.transparent===!0&&K.side===Ma&&K.forceSinglePass===!1?(K.side=Jn,K.needsUpdate=!0,L.renderBufferDirect(fe,$,se,K,R,Ce),K.side=hr,K.needsUpdate=!0,L.renderBufferDirect(fe,$,se,K,R,Ce),K.side=Ma):L.renderBufferDirect(fe,$,se,K,R,Ce),R.onAfterRender(L,$,fe,se,K,Ce)}function at(R,$,fe){$.isScene!==!0&&($=xt);const se=Ze.get(R),K=x.state.lights,Ce=x.state.shadowsArray,He=K.state.version,ke=Ne.getParameters(R,K.state,Ce,$,fe),We=Ne.getProgramCacheKey(ke);let ht=se.programs;se.environment=R.isMeshStandardMaterial?$.environment:null,se.fog=$.fog,se.envMap=(R.isMeshStandardMaterial?X:w).get(R.envMap||se.environment),se.envMapRotation=se.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,ht===void 0&&(R.addEventListener("dispose",De),ht=new Map,se.programs=ht);let pt=ht.get(We);if(pt!==void 0){if(se.currentProgram===pt&&se.lightsStateVersion===He)return Dt(R,ke),pt}else ke.uniforms=Ne.getUniforms(R),R.onBeforeCompile(ke,L),pt=Ne.acquireProgram(ke,We),ht.set(We,pt),se.uniforms=ke.uniforms;const lt=se.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(lt.clippingPlanes=we.uniform),Dt(R,ke),se.needsLights=ti(R),se.lightsStateVersion=He,se.needsLights&&(lt.ambientLightColor.value=K.state.ambient,lt.lightProbe.value=K.state.probe,lt.directionalLights.value=K.state.directional,lt.directionalLightShadows.value=K.state.directionalShadow,lt.spotLights.value=K.state.spot,lt.spotLightShadows.value=K.state.spotShadow,lt.rectAreaLights.value=K.state.rectArea,lt.ltc_1.value=K.state.rectAreaLTC1,lt.ltc_2.value=K.state.rectAreaLTC2,lt.pointLights.value=K.state.point,lt.pointLightShadows.value=K.state.pointShadow,lt.hemisphereLights.value=K.state.hemi,lt.directionalShadowMap.value=K.state.directionalShadowMap,lt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,lt.spotShadowMap.value=K.state.spotShadowMap,lt.spotLightMatrix.value=K.state.spotLightMatrix,lt.spotLightMap.value=K.state.spotLightMap,lt.pointShadowMap.value=K.state.pointShadowMap,lt.pointShadowMatrix.value=K.state.pointShadowMatrix),se.currentProgram=pt,se.uniformsList=null,pt}function vt(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=ou.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Dt(R,$){const fe=Ze.get(R);fe.outputColorSpace=$.outputColorSpace,fe.batching=$.batching,fe.batchingColor=$.batchingColor,fe.instancing=$.instancing,fe.instancingColor=$.instancingColor,fe.instancingMorph=$.instancingMorph,fe.skinning=$.skinning,fe.morphTargets=$.morphTargets,fe.morphNormals=$.morphNormals,fe.morphColors=$.morphColors,fe.morphTargetsCount=$.morphTargetsCount,fe.numClippingPlanes=$.numClippingPlanes,fe.numIntersection=$.numClipIntersection,fe.vertexAlphas=$.vertexAlphas,fe.vertexTangents=$.vertexTangents,fe.toneMapping=$.toneMapping}function $e(R,$,fe,se,K){$.isScene!==!0&&($=xt),O.resetTextureUnits();const Ce=$.fog,He=se.isMeshStandardMaterial?$.environment:null,ke=Y===null?L.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ks,We=(se.isMeshStandardMaterial?X:w).get(se.envMap||He),ht=se.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pt=!!fe.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),lt=!!fe.morphAttributes.position,zt=!!fe.morphAttributes.normal,Ft=!!fe.morphAttributes.color;let an=ur;se.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(an=L.toneMapping);const Gt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,bt=Gt!==void 0?Gt.length:0,ft=Ze.get(se),Sn=x.state.lights;if(q===!0&&(me===!0||R!==T)){const ln=R===T&&se.id===C;we.setState(se,R,ln)}let Ht=!1;se.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Sn.state.version||ft.outputColorSpace!==ke||K.isBatchedMesh&&ft.batching===!1||!K.isBatchedMesh&&ft.batching===!0||K.isBatchedMesh&&ft.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&ft.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&ft.instancing===!1||!K.isInstancedMesh&&ft.instancing===!0||K.isSkinnedMesh&&ft.skinning===!1||!K.isSkinnedMesh&&ft.skinning===!0||K.isInstancedMesh&&ft.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ft.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ft.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ft.instancingMorph===!1&&K.morphTexture!==null||ft.envMap!==We||se.fog===!0&&ft.fog!==Ce||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==we.numPlanes||ft.numIntersection!==we.numIntersection)||ft.vertexAlphas!==ht||ft.vertexTangents!==pt||ft.morphTargets!==lt||ft.morphNormals!==zt||ft.morphColors!==Ft||ft.toneMapping!==an||ft.morphTargetsCount!==bt)&&(Ht=!0):(Ht=!0,ft.__version=se.version);let ii=ft.currentProgram;Ht===!0&&(ii=at(se,$,K));let Oi=!1,qn=!1,Tn=!1;const Zt=ii.getUniforms(),Xn=ft.uniforms;if(je.useProgram(ii.program)&&(Oi=!0,qn=!0,Tn=!0),se.id!==C&&(C=se.id,qn=!0),Oi||T!==R){je.buffers.depth.getReversed()?(ve.copy(R.projectionMatrix),HS(ve),kS(ve),Zt.setValue(I,"projectionMatrix",ve)):Zt.setValue(I,"projectionMatrix",R.projectionMatrix),Zt.setValue(I,"viewMatrix",R.matrixWorldInverse);const Ln=Zt.map.cameraPosition;Ln!==void 0&&Ln.setValue(I,Re.setFromMatrixPosition(R.matrixWorld)),rt.logarithmicDepthBuffer&&Zt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Zt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),T!==R&&(T=R,qn=!0,Tn=!0)}if(K.isSkinnedMesh){Zt.setOptional(I,K,"bindMatrix"),Zt.setOptional(I,K,"bindMatrixInverse");const ln=K.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Zt.setValue(I,"boneTexture",ln.boneTexture,O))}K.isBatchedMesh&&(Zt.setOptional(I,K,"batchingTexture"),Zt.setValue(I,"batchingTexture",K._matricesTexture,O),Zt.setOptional(I,K,"batchingIdTexture"),Zt.setValue(I,"batchingIdTexture",K._indirectTexture,O),Zt.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&Zt.setValue(I,"batchingColorTexture",K._colorsTexture,O));const Fn=fe.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ze.update(K,fe,ii),(qn||ft.receiveShadow!==K.receiveShadow)&&(ft.receiveShadow=K.receiveShadow,Zt.setValue(I,"receiveShadow",K.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Xn.envMap.value=We,Xn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&$.environment!==null&&(Xn.envMapIntensity.value=$.environmentIntensity),qn&&(Zt.setValue(I,"toneMappingExposure",L.toneMappingExposure),ft.needsLights&&ei(Xn,Tn),Ce&&se.fog===!0&&Ue.refreshFogUniforms(Xn,Ce),Ue.refreshMaterialUniforms(Xn,se,W,z,x.state.transmissionRenderTarget[R.id]),ou.upload(I,vt(ft),Xn,O)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(ou.upload(I,vt(ft),Xn,O),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Zt.setValue(I,"center",K.center),Zt.setValue(I,"modelViewMatrix",K.modelViewMatrix),Zt.setValue(I,"normalMatrix",K.normalMatrix),Zt.setValue(I,"modelMatrix",K.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const ln=se.uniformsGroups;for(let Ln=0,Xr=ln.length;Ln<Xr;Ln++){const ai=ln[Ln];Z.update(ai,ii),Z.bind(ai,ii)}}return ii}function ei(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function ti(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,$,fe){const se=Ze.get(R);se.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ze.get(R.texture).__webglTexture=$,Ze.get(R.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:fe,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){const fe=Ze.get(R);fe.__webglFramebuffer=$,fe.__useDefaultFramebuffer=$===void 0};const zn=I.createFramebuffer();this.setRenderTarget=function(R,$=0,fe=0){Y=R,H=$,B=fe;let se=!0,K=null,Ce=!1,He=!1;if(R){const We=Ze.get(R);if(We.__useDefaultFramebuffer!==void 0)je.bindFramebuffer(I.FRAMEBUFFER,null),se=!1;else if(We.__webglFramebuffer===void 0)O.setupRenderTarget(R);else if(We.__hasExternalTextures)O.rebindTextures(R,Ze.get(R.texture).__webglTexture,Ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const lt=R.depthTexture;if(We.__boundDepthTexture!==lt){if(lt!==null&&Ze.has(lt)&&(R.width!==lt.image.width||R.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(R)}}const ht=R.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(He=!0);const pt=Ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(pt[$])?K=pt[$][fe]:K=pt[$],Ce=!0):R.samples>0&&O.useMultisampledRTT(R)===!1?K=Ze.get(R).__webglMultisampledFramebuffer:Array.isArray(pt)?K=pt[fe]:K=pt,F.copy(R.viewport),ae.copy(R.scissor),Q=R.scissorTest}else F.copy(N).multiplyScalar(W).floor(),ae.copy(J).multiplyScalar(W).floor(),Q=pe;if(fe!==0&&(K=zn),je.bindFramebuffer(I.FRAMEBUFFER,K)&&se&&je.drawBuffers(R,K),je.viewport(F),je.scissor(ae),je.setScissorTest(Q),Ce){const We=Ze.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+$,We.__webglTexture,fe)}else if(He){const We=Ze.get(R.texture),ht=$;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,We.__webglTexture,fe,ht)}else if(R!==null&&fe!==0){const We=Ze.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,We.__webglTexture,fe)}C=-1},this.readRenderTargetPixels=function(R,$,fe,se,K,Ce,He){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(ke=ke[He]),ke){je.bindFramebuffer(I.FRAMEBUFFER,ke);try{const We=R.texture,ht=We.format,pt=We.type;if(!rt.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-se&&fe>=0&&fe<=R.height-K&&I.readPixels($,fe,se,K,gt.convert(ht),gt.convert(pt),Ce)}finally{const We=Y!==null?Ze.get(Y).__webglFramebuffer:null;je.bindFramebuffer(I.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,$,fe,se,K,Ce,He){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(ke=ke[He]),ke)if($>=0&&$<=R.width-se&&fe>=0&&fe<=R.height-K){je.bindFramebuffer(I.FRAMEBUFFER,ke);const We=R.texture,ht=We.format,pt=We.type;if(!rt.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,lt),I.bufferData(I.PIXEL_PACK_BUFFER,Ce.byteLength,I.STREAM_READ),I.readPixels($,fe,se,K,gt.convert(ht),gt.convert(pt),0);const zt=Y!==null?Ze.get(Y).__webglFramebuffer:null;je.bindFramebuffer(I.FRAMEBUFFER,zt);const Ft=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await IS(I,Ft,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ce),I.deleteBuffer(lt),I.deleteSync(Ft),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,fe=0){const se=Math.pow(2,-fe),K=Math.floor(R.image.width*se),Ce=Math.floor(R.image.height*se),He=$!==null?$.x:0,ke=$!==null?$.y:0;O.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,fe,0,0,He,ke,K,Ce),je.unbindTexture()};const di=I.createFramebuffer(),ni=I.createFramebuffer();this.copyTextureToTexture=function(R,$,fe=null,se=null,K=0,Ce=null){Ce===null&&(K!==0?(ru("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=K,K=0):Ce=0);let He,ke,We,ht,pt,lt,zt,Ft,an;const Gt=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(fe!==null)He=fe.max.x-fe.min.x,ke=fe.max.y-fe.min.y,We=fe.isBox3?fe.max.z-fe.min.z:1,ht=fe.min.x,pt=fe.min.y,lt=fe.isBox3?fe.min.z:0;else{const Fn=Math.pow(2,-K);He=Math.floor(Gt.width*Fn),ke=Math.floor(Gt.height*Fn),R.isDataArrayTexture?We=Gt.depth:R.isData3DTexture?We=Math.floor(Gt.depth*Fn):We=1,ht=0,pt=0,lt=0}se!==null?(zt=se.x,Ft=se.y,an=se.z):(zt=0,Ft=0,an=0);const bt=gt.convert($.format),ft=gt.convert($.type);let Sn;$.isData3DTexture?(O.setTexture3D($,0),Sn=I.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(O.setTexture2DArray($,0),Sn=I.TEXTURE_2D_ARRAY):(O.setTexture2D($,0),Sn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,$.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,$.unpackAlignment);const Ht=I.getParameter(I.UNPACK_ROW_LENGTH),ii=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Oi=I.getParameter(I.UNPACK_SKIP_PIXELS),qn=I.getParameter(I.UNPACK_SKIP_ROWS),Tn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Gt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Gt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ht),I.pixelStorei(I.UNPACK_SKIP_ROWS,pt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,lt);const Zt=R.isDataArrayTexture||R.isData3DTexture,Xn=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){const Fn=Ze.get(R),ln=Ze.get($),Ln=Ze.get(Fn.__renderTarget),Xr=Ze.get(ln.__renderTarget);je.bindFramebuffer(I.READ_FRAMEBUFFER,Ln.__webglFramebuffer),je.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xr.__webglFramebuffer);for(let ai=0;ai<We;ai++)Zt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ze.get(R).__webglTexture,K,lt+ai),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ze.get($).__webglTexture,Ce,an+ai)),I.blitFramebuffer(ht,pt,He,ke,zt,Ft,He,ke,I.DEPTH_BUFFER_BIT,I.NEAREST);je.bindFramebuffer(I.READ_FRAMEBUFFER,null),je.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Ze.has(R)){const Fn=Ze.get(R),ln=Ze.get($);je.bindFramebuffer(I.READ_FRAMEBUFFER,di),je.bindFramebuffer(I.DRAW_FRAMEBUFFER,ni);for(let Ln=0;Ln<We;Ln++)Zt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fn.__webglTexture,K,lt+Ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fn.__webglTexture,K),Xn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ln.__webglTexture,Ce,an+Ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ln.__webglTexture,Ce),K!==0?I.blitFramebuffer(ht,pt,He,ke,zt,Ft,He,ke,I.COLOR_BUFFER_BIT,I.NEAREST):Xn?I.copyTexSubImage3D(Sn,Ce,zt,Ft,an+Ln,ht,pt,He,ke):I.copyTexSubImage2D(Sn,Ce,zt,Ft,ht,pt,He,ke);je.bindFramebuffer(I.READ_FRAMEBUFFER,null),je.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Xn?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Sn,Ce,zt,Ft,an,He,ke,We,bt,ft,Gt.data):$.isCompressedArrayTexture?I.compressedTexSubImage3D(Sn,Ce,zt,Ft,an,He,ke,We,bt,Gt.data):I.texSubImage3D(Sn,Ce,zt,Ft,an,He,ke,We,bt,ft,Gt):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ce,zt,Ft,He,ke,bt,ft,Gt.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ce,zt,Ft,Gt.width,Gt.height,bt,Gt.data):I.texSubImage2D(I.TEXTURE_2D,Ce,zt,Ft,He,ke,bt,ft,Gt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ht),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ii),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Oi),I.pixelStorei(I.UNPACK_SKIP_ROWS,qn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tn),Ce===0&&$.generateMipmaps&&I.generateMipmap(Sn),je.unbindTexture()},this.copyTextureToTexture3D=function(R,$,fe=null,se=null,K=0){return ru('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,$,fe,se,K)},this.initRenderTarget=function(R){Ze.get(R).__webglFramebuffer===void 0&&O.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?O.setTextureCube(R,0):R.isData3DTexture?O.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?O.setTexture2DArray(R,0):O.setTexture2D(R,0),je.unbindTexture()},this.resetState=function(){H=0,B=0,Y=null,je.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(e),i.unpackColorSpace=qt._getUnpackColorSpace()}}function bu(s){let e=s>>>0;return function(){e=e+1831565813|0;let r=Math.imul(e^e>>>15,1|e);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}function ll(s){let e=2166136261;for(let i=0;i<s.length;i++)e^=s.charCodeAt(i),e=Math.imul(e,16777619);return e>>>0}function Gn(s,e,i){return e+(i-e)*s()}function fA(s){let e=s();for(;e<=1e-12;)e=s();const i=s();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*i)}function hA(s,e,i){if(e.length===0)throw new Error("pickWeighted: items must not be empty");if(e.length!==i.length)throw new Error("pickWeighted: items and weights must have the same length");let r=0;for(const c of i)r+=Math.max(0,c);if(r<=0)return e[0];let l=s()*r;for(let c=0;c<e.length;c++)if(l-=Math.max(0,i[c]),l<=0)return e[c];return e[e.length-1]}const yn={seed:"alex-min-sky-v1",loop:{periodSec:180},device:{tiers:{low:{skyScale:.5,skyDprCap:.5,bakeScale:.5,powerPreference:"default"},mid:{skyScale:.6,skyDprCap:.75,bakeScale:.75,powerPreference:"default"},high:{skyScale:.75,skyDprCap:1,bakeScale:1,powerPreference:"high-performance"}},gpuProbeFloorOpsPerSec:4e10},bake:{placeholderDiv:4,frameBudgetMs:12,bandTexels:48e3},exposure:.95,photo:{url:"textures/milkyway-eso-3072.webp",yaw:60,mix:1,normal:[.01160298,.99990139,-.00791046],timeoutMs:2e3,detailGain:1.5,grade:{black:.009,gamma:1.26,gain:4,shoulder:1.35,tint:[1.21,.975,.8],warm:.75,glow:1.18},dustWarm:.7},bandNormal:[.35,.72,-.55],bandSigma:.16,dustSigma:.09,dustStrength:2.2,starBrightness:1,emissionStrength:1.25,reflectionStrength:4.2,purpleVeil:.2,galacticCoreBoost:.3,warmDust:.22,nebulae:{enabled:!0,amp:1.25,ceiling:.33,shape:{silFreq:1.5,silAmp:.32,silFreq2:4,silAmp2:.18,tendrilAmp:.36,clumpScale:1.5,clumpAmp:.32,ridge2Scale:2.6,ridge2Amp:.16,lumpScale:.5,lumpAmp:.02,texFloor:.18,dustFreq:2.5,arcRimR:.78,arcRimW:.26,arcWVar:.34,arcRVar:.16,arcBreakDeg:90,arcBreakSoftDeg:9,arcBreakCenterDeg:200},embedded:{perFeature:2,offsetFrac:.42,coreOffsetFrac:.1,coreSizePx:5,coreAlpha:1,starSizePx:3.2,starAlpha:.85,tempK:[5200,22e3],coreTempK:26e3,twinkleAmp:0,corePx:.6,sat:.45,whiteMix:.6,haloAmp:.1,energy:.75},features:[{name:"knot",type:0,hue:"crimson",glon:-81.3,glat:14.2,radius:4.6,gain:1.5,fil:26,aspect:1.8,rot:null,asym:.45,asymPhase:25,dust:0,tex:{filMul:1,clumpMul:1,ridge2Mul:1,smooth:0},edge:{amp:0,dirDeg:0,softDeg:2},note:"screen (0.665, 0.475) — MOVED 88 px up-left into the dark gap, hue blue->crimson, gain 1.0->1.5 to repay the aMod the darker sky takes away"},{name:"patch",type:3,hue:"crimson",glon:-74,glat:27,radius:7.5,gain:1.25,fil:22,aspect:1.85,rot:null,asym:.4,asymPhase:-35,dust:.55,tex:{filMul:1,clumpMul:1,ridge2Mul:1,smooth:0},edge:{amp:0,dirDeg:0,softDeg:2},note:"screen (0.65, 0.28) — tight H-alpha patch, now elliptical with dust lanes"},{name:"arc",type:1,hue:"blue",glon:-82,glat:-6,radius:5,gain:.8,fil:18,aspect:1.75,rot:null,asym:.5,asymPhase:0,dust:0,tex:{filMul:1,clumpMul:1,ridge2Mul:1,smooth:0},edge:{amp:0,dirDeg:0,softDeg:2},note:"screen (0.62, 0.73) — the bubble; iter16 pops an 84deg wedge out of the rim and varies the remaining rim width x2 (shape.arc*)"},{name:"globule",type:2,hue:"brown",glon:-92,glat:30,radius:4.5,gain:.9,fil:20,aspect:1.65,rot:null,asym:.35,asymPhase:-60,dust:0,tex:{filMul:1,clumpMul:1,ridge2Mul:1,smooth:0},edge:{amp:0,dirDeg:0,softDeg:2},note:"screen (0.81, 0.28) — the amber ring; kept, only mildly elongated"},{name:"sparkA",type:3,hue:"blue",glon:-95.63,glat:-9.13,radius:2.1,gain:1,fil:26,aspect:1.8,rot:null,asym:.45,asymPhase:15,dust:0,tex:{filMul:.6,clumpMul:.55,ridge2Mul:1.1,smooth:.1},edge:{amp:0,dirDeg:0,softDeg:2},sat:.8,note:"screen (0.729, 0.867) — MOVED off the band into the dark cavity below the arc (field luma 13.3); iter17: dimmed (gain 1.00, M 0.526 -> ~0.45), chroma x0.8, hard-broken internal texture"},{name:"sparkB",type:0,hue:"crimson",glon:-20.96,glat:13.29,radius:2.1,gain:1.75,fil:26,aspect:1.7,rot:null,asym:.45,asymPhase:30,dust:0,tex:{filMul:.55,clumpMul:.4,ridge2Mul:.3,smooth:.45},edge:{amp:0,dirDeg:0,softDeg:2},note:"screen (0.174, 0.133) — MOVED into the dark upper-left blue field (field luma 14.2), clear of the nav and the h1 box"},{name:"sparkC",type:3,hue:"brown",glon:-27.72,glat:-11.94,radius:2.2,gain:1.8,fil:26,aspect:1.9,rot:null,asym:.4,asymPhase:-20,dust:0,tex:{filMul:.55,clumpMul:.35,ridge2Mul:.28,smooth:.5},edge:{amp:.92,dirDeg:90,softDeg:2},note:"screen (0.142, 0.556) — MOVED to the dark lower edge of the band (field luma 11.6) with the hard dust-shadowed edge (edge.amp 0.92); iter17 D1: absolute peak luma lifted 37 -> ~58 by gain 0.85 -> 1.80"}]},accent:{crimson:[.95,.05,.07],blue:[.06,.2,.92],purple:[.34,.1,.78],brown:[.64,.31,.06],regionNarrow:{crimson:[.52,.7],blue:[.47,.64],purple:[.45,.68],brown:[.46,.7]},regionWide:{crimson:[.4,.62],blue:[.4,.62],purple:[.38,.64],brown:[.4,.66]},spread:{sigma:1.15,power:1.8,centreFloor:.55,patchFloor:.08,patchLo:.4,patchHi:.78,patchFreq:2.6},cores:{red:{total:3,onBand:1,latSigma:.3,radiusBand:[.05,.14],radiusField:[.07,.18]},blue:{total:5,onBand:2,latSigma:.28,radiusBand:[.16,.28],radiusField:[.1,.22]}},ceiling:.33,chromaBoost:.28,chromaKnee:.42,gain:1.35,structure:.85,structureFloor:{gain:.12,lo:.0018,hi:.015}},nearCirrus:.065,nearWarm:.62,nearGrain:.72,fieldStarCount:12e3,brightStarCount:150,galaxyProbability:.55,galaxyLatSigma:.22,magnitude:{min:-1,max:6.5},fieldMagCut:1,magnitudeSkew:2.7,starSizePx:{min:1.6,max:6},brightSizeBoost:2.2,sizeFluxGamma:.5,star:{brightness:1,coreEdge:.42,brightCoreEdge:.3,sprite:{minQuadPx:5,fill:1,sigmaFrac:.2,minSigmaPx:.62,maxSigmaPx:1.15,energy:.41},alphaFloor:.5,lumaTarget:1,satBoost:1.2,channelJitter:{r:[.9,1.1],g:[.93,1.07],b:[.88,1.12]},temps:{cool:[2400,4600],solar:[4800,7200],hot:[8e3,2e4],jitterK:500},tempWeights:{field:[.6,.3,.1],bright:[.3,.4,.3]}},spikeFraction:.04,haloFraction:.1,twinkle:{steadyFraction:.55,minAmp:.1,maxAmp:.25,minHz:.3,maxHz:2},sway:{ampDeg:.15,yawPeriodSec:45,pitchPeriodSec:60},cameraDrift:{ampX:11,ampY:8,periodXSec:60,periodYSec:45},meteor:{minGapSec:15,maxGapSec:35,minDurSec:.6,maxDurSec:1,minArcDeg:10,maxArcDeg:20,trailFraction:.4,headPx:3.4,brightness:.85,tintChance:.25},baseTilt:.55,baseYaw:0,maxPixelRatio:1.5,skyScale:.75,skyDprCap:1,starRadius:800,starFieldRadius:1150,starBrightRadius:700,wisp:{params:{mode:"domainwarp",scale:2.7,oct:4,rot:0,lac:2,gain:.5,ridge:0,evolve:.02,warp:1,lo:.35,hi:.91},amp:.012,brightAmp:.12,dampKnee:.12,dampRange:.18,scale:3,loopWalkTiles:[2,1],shear:[.0096,.0058],shellAmp:{far:.45,mid:1,near:.9,deepA:.3,deepB:.3,neb:0},atlas:{width:128,height:128,cells:3,oct:2,seed:1},aniso:[.55,.55,2.3],directOct:2},deep:{enabled:!0,ceiling:.02,layers:[{name:"deepA",radius:1750,bake:{w:768,h:384},spin:{harm:1,ampRad:.0075},driftAmp:{u:.004,v:.0022},driftHarmU:[2,1,3],driftHarmV:[1,1,2],driftWeights:[.5,.3,.2],hue:[.62,.16,.36],strength:.55,scale:2.1,aniso:[.42,.42,1.9],maskLo:.004,maskHi:.05,grain:.15},{name:"deepB",radius:1950,bake:{w:768,h:384},spin:{harm:1,ampRad:.0106},driftAmp:{u:.006,v:.0034},driftHarmU:[2,1,3],driftHarmV:[2,1,2],driftWeights:[.5,.3,.2],hue:[.14,.3,.88],strength:.42,scale:1.7,aniso:[.38,.38,1.7],maskLo:.004,maskHi:.05,grain:.2}]},occlusion:{enabled:!0,layer:"near",gain:.06,lo:4e-4,hi:.007,power:1,bandSigma:.3,offBand:.25},shells:{far:{radius:1300,bake:{w:3072,h:1536},spin:{harm:1,ampRad:0},driftAmp:{u:0,v:0},driftHarmU:[3,4,2],driftHarmV:[2,2,1],driftWeights:[.5,.3,.2]},mid:{radius:900,bake:{w:2048,h:1024},spin:{harm:1,ampRad:.0333},driftAmp:{u:.012,v:.007},driftHarmU:[3,4,2],driftHarmV:[2,2,1],driftWeights:[.5,.3,.2]},near:{radius:520,bake:{w:1536,h:768},spin:{harm:1,ampRad:.0693},driftAmp:{u:.03,v:.017},driftHarmU:[3,2,4],driftHarmV:[2,1,2],driftWeights:[.5,.3,.2]},neb:{radius:1300,bake:{w:2048,h:1024},spin:{harm:1,ampRad:0},driftAmp:{u:0,v:0},driftHarmU:[3,4,2],driftHarmV:[2,2,1],driftWeights:[.5,.3,.2]}}},dA=["fbm","warprot","domainwarp","ridged","curl","worley"],pA={fbm:0,warprot:1,domainwarp:2,ridged:3,curl:4,worley:5};function mA(s){return{uWispMode:pA[s.mode],uWispScale:s.scale,uWispOct:s.oct,uWispRot:s.rot,uWispLac:s.lac,uWispGain:s.gain,uWispRidge:s.ridge,uWispEvolve:s.evolve,uWispWarp:s.warp,uWispLo:s.lo,uWispHi:s.hi}}const gA=`
#define WISP_FBM 0
#define WISP_WARPROT 1
#define WISP_DOMAINWARP 2
#define WISP_RIDGED 3
#define WISP_CURL 4
#define WISP_WORLEY 5

struct WispParams {
  int mode;      // WISP_*
  float scale;   // base frequency, cycles per unit domain
  int oct;       // octaves, 1..8
  float rot;     // per-octave domain rotation, radians
  float lac;     // lacunarity
  float gain;    // per-octave amplitude gain
  float ridge;   // 0 = fbm .. 1 = ridged
  float evolve;  // generator time axis, domain units per second
  float warp;    // domain-warp strength
  float lo;      // output window override; < 0 = this mode's measured window
  float hi;      // (see wispWindow)
};

WispParams wispParamsDefault() {
  // The shipped shape: exactly the constants the pre-iteration-12 bake used,
  // plus "use this mode's own measured window".
  return WispParams(WISP_DOMAINWARP, 2.7, 4, 0.0, 2.0, 0.5, 0.0, 0.02, 1.0,
                    -1.0, -1.0);
}

WispParams wispParamsFrom(
  float mode, float scale, float oct, float rot,
  float lac, float gain, float ridge, float evolve, float warp,
  float lo, float hi
) {
  return WispParams(int(mode + 0.5), scale, int(oct + 0.5), rot, lac, gain,
                    ridge, evolve, warp, lo, hi);
}

// One fixed, irrational-ish axis. Rotating the *domain* once per octave is
// enough to destroy the axis-aligned lattice structure value noise has (the
// "warprot" mode), which is otherwise visible as grid streaks in filaments.
const vec3 WISP_AXIS = vec3(0.4121, 1.0, 0.7367);

vec3 wispRot(vec3 v, float a) {
  vec3 k = normalize(WISP_AXIS);
  float c = cos(a);
  float s = sin(a);
  return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
}

// The generator's time axis: a fixed diagonal through the noise domain. Not a
// rigid "scroll" of the output because every mode re-derives *its* shape from
// this coordinate (a warp, a curl, a ridge), so the field rearranges rather
// than slides. This is the mechanism a text shader can use directly, with
// t = its own animation clock.
vec3 wispTimeAxis(float t, float evolve) {
  return vec3(0.37, 0.11, 0.29) * (t * evolve);
}

// Fractal sum with per-octave rotation / lacunarity / gain and a ridge switch.
// Normalised by the total amplitude, so the range stays ~[0,1] for every knob
// combination and one mode's output is comparable with another's.
float wispFbm(vec3 p, WispParams P) {
#ifdef WISP_FIXED_DOMAINWARP
  // Shipped domainwarp defaults: oct=4, rot=0, lac=2, gain=0.5, ridge=0.
  // Sum of amplitudes for 4 octaves with amp0=1, gain=0.5 is 1.875, and fbm4
  // starts at amp0=0.5 (half of wispFbm's amp0=1.0), so wispFbm = fbm4 / 0.9375.
  return fbm4(p) * (1.0 / 0.9375);
#else
  float v = 0.0;
  float amp = 1.0;
  float norm = 0.0;
  float freq = 1.0;
  vec3 q = p;
  for (int i = 0; i < 8; i++) {
    if (i >= P.oct) break;
    float n = noise3D(q * freq);
    n = mix(n, 1.0 - abs(2.0 * n - 1.0), P.ridge);
    v += amp * n;
    norm += amp;
    freq *= P.lac;
    amp *= P.gain;
    q = wispRot(q, P.rot);
  }
  return v / max(norm, 1e-5);
#endif
}

// Worley / cellular F1, distance to the nearest jittered feature point in the
// 3x3x3 neighbourhood, clamped to [0,1]. Cheap-ish (27 cells) but only ever
// evaluated in the one-time bake, never per frame. This is the "clumpy knots
// and voids" generator, and it is what produces the tiny bright patches:
// the F1 field's own *cells* isolate small, compact clouds instead of
// continuous sheets.
float worley3D(vec3 p) {
  vec3 ip = floor(p);
  vec3 fp = fract(p);
  float d = 1e9;
  for (int z = -1; z <= 1; z++) {
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec3 g = vec3(float(x), float(y), float(z));
        vec3 o = vec3(hash(ip + g + 0.5),
                      hash(ip + g + 7.3),
                      hash(ip + g + 19.7));
        d = min(d, length(g + o - fp));
      }
    }
  }
  return clamp(d, 0.0, 1.0);
}

// Anisotropic domain: the galactic (along-band, cross-band, normal) frame with
// the cross-band and normal axes foreshortened, so filaments are ~4x finer
// across the band than along it. Real cirrus and dust lanes are anisotropic
// exactly this way, and the anisotropy is what stops the wisps reading as
// round blobs. 'aniso' is (along, across, normal) frequency multipliers.
vec3 wispDomain(vec3 p, vec3 U, vec3 V, vec3 N, vec3 aniso) {
  return vec3(dot(p, U), dot(p, V), dot(p, N)) * aniso;
}

// Three independent channels of one fractal sum. Used as the vector warp
// (domainwarp/curl/worley/fbm-style modes) — a vector warp is what turns
// locally-straight analytic contour lines into lacy filaments.
vec3 wispFbm3(vec3 p, WispParams P) {
  return vec3(
    wispFbm(p, P),
    wispFbm(p + vec3(19.0, 5.0, 11.0), P),
    wispFbm(p + vec3(37.0, 23.0, 3.0), P)
  ) - 0.5;
}

// Measured mean of each mode's vector warp (this module's JS mirror, 20k
// uniform directions). Subtracting it keeps a mode a *shape* change instead of
// a constant domain offset: 'ridged''s 1-|2n-1| has a mean of ~0.7, so without
// this its warp sits +0.21 up in the domain and slides every region mask, which
// is a colour/brightness change rather than a different cloud shape (measured:
// the ridged frame came back 4.8/255 brighter and far cooler than the shipped
// mode before this term existed). fbm / warprot / domainwarp are already
// centred by the -0.5 in their own return (measured residual mean < 0.012,
// i.e. 1/40 of the warp's range).
vec3 wispWarpMean(int mode) {
  if (mode == WISP_RIDGED) return vec3(0.207, 0.209, 0.211);
  if (mode == WISP_WORLEY) return vec3(-0.028, -0.024, -0.014);
  if (mode == WISP_CURL) return vec3(-0.010, 0.015, 0.002);
  return vec3(0.0);
}

/**
 * The vector warp field. Returns roughly [-0.5, 0.5] per channel, i.e. the
 * same units the pre-iteration-12 bake used, so 'warp' can be added to a
 * domain coordinate directly.
 */
vec3 wispWarp(vec3 p, float t, WispParams P) {
  vec3 q = p + wispTimeAxis(t, P.evolve);
#ifdef WISP_FIXED_DOMAINWARP
  return vec3(
    fbm4(q * P.scale),
    fbm4(q * P.scale + 19.0),
    fbm4(q * P.scale + 37.0)
  ) - 0.5;
#else
  if (P.mode == WISP_DOMAINWARP) {
    // The shipped warp: three plain fbm channels of the same domain. At the
    // defaults (scale 2.7, oct 4, evolve 0) this is bit-for-bit the old
    // 'vec3(fbm(p * 2.7, 4), fbm(p * 2.7 + 19.0, 4), fbm(p * 2.7 + 37.0, 4)) - 0.5'.
    return vec3(
      fbm(q * P.scale, P.oct),
      fbm(q * P.scale + 19.0, P.oct),
      fbm(q * P.scale + 37.0, P.oct)
    ) - 0.5;
  }

  if (P.mode == WISP_CURL) {
    // Divergence-free swirl: the curl of a 3-channel fbm potential, by central
    // differences. A divergence-free field never compresses or rarefies the
    // cloud (no blobby "puffing"), it only advects it — which is what makes it
    // the most convincing motion of the six.
    float e = 0.35;
    vec3 v = q * P.scale;
    vec3 px1 = wispFbm3(v + vec3(e, 0.0, 0.0), P);
    vec3 px0 = wispFbm3(v - vec3(e, 0.0, 0.0), P);
    vec3 py1 = wispFbm3(v + vec3(0.0, e, 0.0), P);
    vec3 py0 = wispFbm3(v - vec3(0.0, e, 0.0), P);
    vec3 pz1 = wispFbm3(v + vec3(0.0, 0.0, e), P);
    vec3 pz0 = wispFbm3(v - vec3(0.0, 0.0, e), P);
    vec3 dpdx = (px1 - px0) / (2.0 * e);
    vec3 dpdy = (py1 - py0) / (2.0 * e);
    vec3 dpdz = (pz1 - pz0) / (2.0 * e);
    vec3 c = vec3(dpdy.z - dpdz.y, dpdz.x - dpdx.z, dpdx.y - dpdy.x);
    // Normalise the magnitude: the curl's scale is arbitrary and the mode must
    // drop into the same [0,1] output contract as every other mode.
    float m = length(c);
    return c / (1.0 + m) - wispWarpMean(P.mode);
  }

  if (P.mode == WISP_WORLEY) {
    return vec3(
      worley3D(q * P.scale),
      worley3D(q * P.scale + 31.0),
      worley3D(q * P.scale + 71.0)
    ) - 0.5 - wispWarpMean(P.mode);
  }

  // fbm / warprot / ridged: the same fractal sum, differing in rotation and
  // ridge. 'warprot' forces a rotation on (its whole point) and 'ridged' forces
  // the ridge on, so the mode name alone selects the shape; the knobs then
  // adjust it.
  WispParams Q = P;
  if (P.mode == WISP_WARPROT && Q.rot < 0.5) Q.rot = 1.1;
  if (P.mode == WISP_RIDGED) {
    Q.ridge = 1.0;
    if (Q.rot < 0.5) Q.rot = 0.6;
  }
  return wispFbm3(q * P.scale, Q) - wispWarpMean(P.mode);
#endif
}

/**
 * Per-mode output window [lo, hi]. 'smoothstep(lo, hi, raw)' normalises each
 * mode to a comparable contrast so the downstream masks (which add +-0.5 and
 * thresholds at fixed values) mean the same thing for every mode, and the
 * contact sheet compares generators rather than gains. Measured with
 * 'node scripts/wisp-stats.mjs' — the module's own JS mirror of the GLSL, over
 * 128k points on the sphere — see the numbers in the iteration-12 notes.
 */
vec3 wispWindow(int mode, float lo, float hi) {
  // An explicit window (config, or a ?wispLo=/?wispHi= experiment) overrides
  // the mode's own measured window; the shipped sky passes -1 and therefore
  // uses the table below.
  if (lo >= 0.0 && hi > lo) return vec3(lo, hi, 0.0);
  if (mode == WISP_FBM) return vec3(0.26, 0.70, 0.0);
  if (mode == WISP_WARPROT) return vec3(0.26, 0.70, 0.0);
  if (mode == WISP_RIDGED) return vec3(0.435, 0.964, 0.0);
  if (mode == WISP_CURL) return vec3(0.20, 0.72, 0.0);
  if (mode == WISP_WORLEY) return vec3(0.18, 0.78, 0.0);
  return vec3(0.10, 0.92, 0.0);
}

/**
 * The scalar wisp field in [0,1] — "how much cloud is here" — together with
 * the generator's *fine* band (its smallest-scale term). They are returned
 * together because both come out of the same band sum in the shipped mode, and
 * a caller that wants the fine band as a mask (the sky's near cirrus does)
 * must not pay for the band sum twice.
 */
vec2 wispField2WithWarp(vec3 p, vec3 q, vec3 warp, WispParams P) {
#ifdef WISP_FIXED_DOMAINWARP
  float fCoarse = 1.0 - abs(2.0 * fbm3(q * 1.6 + warp * 1.4) - 1.0);
  float fMid = 1.0 - abs(2.0 * fbm4(q * 4.2 + warp * 2.2) - 1.0);
  float fFine = 1.0 - abs(2.0 * fbm4(q * 9.0 + warp * 3.2) - 1.0);
  return vec2(
    smoothstep(0.10, 0.92, 0.45 * fCoarse + 0.35 * fMid + 0.20 * fFine),
    fFine);
#else
  if (P.mode == WISP_DOMAINWARP) {
    // The shipped look: three ridged bands at different scales, interleaved by
    // the domain warp. 'smoothstep(0.10, 0.92, ...)' of the weighted sum is the
    // old line verbatim, and '.y' is the old 'fFine' verbatim.
    float fCoarse = 1.0 - abs(2.0 * fbm(q * 1.6 + warp * 1.4, 3) - 1.0);
    float fMid = 1.0 - abs(2.0 * fbm(q * 4.2 + warp * 2.2, 4) - 1.0);
    float fFine = 1.0 - abs(2.0 * fbm(q * 9.0 + warp * 3.2, 4) - 1.0);
    return vec2(
      smoothstep(0.10, 0.92, 0.45 * fCoarse + 0.35 * fMid + 0.20 * fFine),
      fFine);
  }

  float raw;
  if (P.mode == WISP_WORLEY) {
    // Cellular knots blended with a fractal background: the knots give compact
    // clumps (the tiny bright patches), the fbm stops the gaps reading empty.
    float cells = 1.0 - worley3D(q * P.scale * 0.55);
    raw = 0.45 * cells + 0.55 * wispFbm(q * P.scale * 0.8, P);
  } else if (P.mode == WISP_CURL) {
    // Advect the domain by the divergence-free warp, then read the shape off
    // the advected coordinate: pieces of the sheet swirl into each other.
    raw = wispFbm(q * P.scale + warp * 2.0, P);
  } else {
    raw = wispFbm(q * P.scale, P);
  }
  vec3 w = wispWindow(P.mode, P.lo, P.hi);
  // The fine band: the same generator one scale up, so a mode's "smallest
  // structure" keeps the same character as its main field.
  float fineRaw = wispFbm(q * P.scale * 2.4, P);
  return vec2(smoothstep(w.x, w.y, raw), smoothstep(w.x, w.y, fineRaw));
#endif
}

vec2 wispField2(vec3 p, vec3 q, float t, WispParams P) {
  return wispField2WithWarp(p, q, wispWarp(p, t, P) * P.warp, P);
}

/** Convenience: just the main scalar field. */
float wispField(vec3 p, vec3 q, float t, WispParams P) {
  return wispField2(p, q, t, P).x;
}

/**
 * Per-mode affine rescale of the patch field (a, b) such that a * raw + b has
 * the shipped fbm's distribution. Measured with the module's JS mirror.
 */
vec2 wispPatchNorm(int mode) {
  if (mode == WISP_RIDGED) return vec2(0.847, -0.107);
  return vec2(1.0, 0.0);
}

/**
 * The patchiness field in [0,1]: where a *bright* patch is allowed to open.
 * Same generator family as 'wispField' but evaluated on the raw domain at a
 * low frequency, so it varies over regions rather than filaments. On the
 * shipped mode this is 'smoothstep(patchLo, patchHi, fbm(p * patchFreq, 4))'
 * exactly (the iteration-11 "bright patches stay reachable but rarer far from
 * the centre" distribution).
 */
float wispPatch(vec3 p, vec3 q, float t, WispParams P) {
#ifdef WISP_FIXED_DOMAINWARP
  return fbm4(p * P.scale);
#else
  if (P.mode == WISP_DOMAINWARP) return fbm(p * P.scale, P.oct);
  float raw;
  if (P.mode == WISP_WORLEY) raw = 1.0 - worley3D(p * P.scale * 0.5);
  else if (P.mode == WISP_RIDGED) {
    WispParams Q = P;
    Q.ridge = 1.0;
    raw = wispFbm(p * P.scale, Q);
  } else raw = wispFbm(p * P.scale, P);
  // Rescale each mode's raw distribution onto the shipped one's (the plain
  // fbm's, measured p10/p50/p90 = 0.37/0.51/0.65) so a mode changes the
  // *texture* of the patches and not how much of the sky they cover. Measured
  // before this term: 'ridged''s raw patch field has a mean of 0.73, so
  // smoothstep(patchLo 0.4, patchHi 0.78) saturated to ~0.9 everywhere, the
  // spread term opened the whole sky and the ridged frame came back 5.5/255
  // brighter with 3.4x the cool-pixel share — a palette change, not a shape one.
  vec2 n = wispPatchNorm(P.mode);
  return clamp(raw * n.x + n.y, 0.0, 1.0);
#endif
}

`,vA=`
// Local to this chunk: the host shader is documented as "paste after a noise
// library", and its own PI/TAU (sky.ts declares them AFTER this chunk) may not
// exist yet, so this carries its own constant rather than relying on the host.
#define WISP_TAU 6.283185307

/**
 * The motion damper (perf1): a soft-knee compressor on the displacement.
 *
 * The owner's complaint, after watching the page for a while, is that the
 * distortion gets "too hard". The mechanism is visible in the displacement's
 * own distribution: the two atlas samples are '|walk * t + shear * env * rate|'
 * apart, so as the loop runs the *difference* between them widens from exactly
 * 0 at t = 0 to a decorrelated pair, and |off| goes from 0 to a median of
 * 0.0071 uv (2.5 degrees of longitude) with a 99th percentile of 0.0157 and a
 * maximum of 0.0177 (6.4 degrees) — the loud part of the sky is not moving
 * more, it is moving at a wavelength finer than the filaments it deforms, and
 * that reads as tearing rather than as a swell.
 *
 * The compressor maps a displacement magnitude 'm' through
 *
 *     m' = knee + (m - knee) / (1 + (m - knee) / range)      for m > knee
 *     m' = m                                                for m <= knee
 *
 * which is the identity below the knee, C1 at it (its slope is 1 there), and
 * bounded by 'knee + range' as m -> infinity. The knee is set at the field's
 * own p10 displacement, so:
 *
 *   * everything at or below p10 — the quiet two thirds of the field, which is
 *     where the filamentary lace lives — moves exactly as far as it does today.
 *     The FIELD is not dimmed; the damping is in the motion only;
 *   * the overshoot's brightest, fastest-moving parts are pushed far less, but
 *     never below the knee: 'm' >= knee' for every m, so they keep a presence
 *     above the field's p10 level instead of being flattened out;
 *   * the result is a slow continuous swell: the bulk of the field keeps its
 *     amplitude while the tail that grows over the loop is bounded.
 *
 * Every invariant the motion model depends on survives, because the map is a
 * pure function of the displacement with 'f(0) = 0': 'wispOffset' is still
 * EXACTLY zero at t = 0 (the evolved sample equals the base sample
 * bit-for-bit, so the branch that computes it is skipped entirely), still
 * exactly zero at t = period, and the t = T frame is still bit-identical to
 * t = 0. There is no time term in it at all, so there is no ramp to see: this
 * is not the rejected "fade in at 1.0 s" hack, which was a linear envelope on
 * the whole amplitude and showed.
 *
 * '?wispDamp=0' (debug only) disables it and restores the raw displacement;
 * '?wispDampKnee=' / '?wispDampRange=' retune the two numbers. The shipped
 * values are measured, not chosen by eye — see 'SPACE.wisp.dampKnee'.
 */
float wispDampGain(vec2 rawOff, float knee, float range) {
  float m = length(rawOff);
  if (m <= knee) return 1.0;
  float over = m - knee;
  return (knee + over / (1.0 + over / range)) / m;
}

/** Apply the damper to an already-scaled displacement. */
vec2 wispDamp(vec2 off, vec2 rawOff, float knee, float range) {
  return off * wispDampGain(rawOff, knee, range);
}

/**
 * uv-space displacement of the wisp field, now minus at t = 0.
 *
 * atlas  : a tileable RGBA noise atlas (see buildWispAtlas() in distort.ts);
 *          wrapS/T must be Repeat, filtering Linear, no mipmaps.
 * p      : position in the caller's own domain (for the sky, equirect uv).
 * t      : seconds.
 * scale  : atlas tiles across the caller's p domain (frequency).
 * walk   : tiles/second along each axis for the constant part of the walk.
 *          walk * period MUST be a whole number of tiles — that is the
 *          periodicity contract.
 * shear  : tiles/second amplitude of the rate-modulated (non-rigid) part, on
 *          a sine envelope of exactly period seconds.
 * period : the loop period, seconds. sin(2*PI*t/period) is 0 at t = 0 and
 *          at t = period, and the whole field is back where it started.
 * amp    : peak displacement in p units. 0.004 equirect-uv = 1.4 degrees of
 *          longitude on the sky — measured as the largest value that reads as
 *          "the clouds are rearranging" rather than "the clouds slid".
 * dampKnee / dampRange : the motion damper's soft knee and compression range,
 *          in the same atlas units as 'ev.rg - base.rg' (see wispDampGain).
 *          'knee = 0, range = 0' disables damping (then the divisor below is
 *          guarded so it cannot divide by zero).
 */
vec3 wispSample(sampler2D atlas, vec2 p, float t, float scale,
                 vec2 walk, vec2 shear, float period, float amp,
                 float dampKnee, float dampRange) {
  vec2 q = p * scale;
  vec4 base = texture2D(atlas, q);
  // Non-rigid evolution: the local rate is modulated by the atlas' own
  // low-frequency activity channel, so one part of the sky is rearranging
  // while another holds — a rigid translate of the whole field would read as
  // a scroll, not as a change of shape.
  float rate = 0.30 + 0.70 * base.a;
  // The two-part walk: a constant translation that crosses a whole number of
  // atlas tiles per loop (so it is invisible modulo the tiling atlas) plus the
  // rate-modulated shear on a sine envelope that closes at t = period.
  float env = sin(WISP_TAU * t / period);
  vec4 ev = texture2D(atlas, q + walk * t + shear * (env * rate));
  // .xy is the displacement (zero at t = 0 by construction, and at t = period
  // because the envelope is zero there and the walk has crossed whole tiles).
  vec2 raw = ev.rg - base.rg;
  vec2 off = raw * (2.0 * amp);
  // .z is the *brightness response* to the same deformation (iteration 13,
  // deliverable 4): the change in the atlas' own grain channel over the same
  // interval, weighted by the activity channel, i.e. zero exactly where the
  // shape is not moving and largest where it is. It is a difference of two
  // samples that are already fetched, so coupling luminance to the shape costs
  // no extra tap and no extra noise field — and it is identically zero at
  // t = 0 for the same reason 'off' is: it is 'now minus then' of one field.
  //
  // It is the *generator's* own field rather than the divergence of 'off'
  // (which would cost two more taps to difference): what it delivers is the
  // owner's ask — as the cloud reshapes it brightens and dims a little — with
  // the guarantees the motion model needs (exact zero at t = 0 and at t =
  // period, frozen under reduced motion, and the same walk/rate as the
  // geometric warp, so the brightness pattern travels with the shape).
  //
  // perf1: the damper's scalar multiplies BOTH terms, so the brightness
  // response stays coupled to the shape exactly as iteration 13 promised —
  // damping the geometry while leaving the luminance response at full strength
  // would make the sky brighten where its shape is barely moving.
  float gain = (ev.b - base.b) * (0.35 + 0.65 * base.a);
  if (dampKnee > 0.0 && dampRange > 0.0) {
    float s = wispDampGain(raw, dampKnee, dampRange);
    off *= s;
    gain *= s;
  }
  return vec3(off, gain);
}

/** Displacement only — the documented single-purpose entry point. */
vec2 wispOffset(sampler2D atlas, vec2 p, float t, float scale,
                vec2 walk, vec2 shear, float period, float amp,
                float dampKnee, float dampRange) {
  return wispSample(atlas, p, t, scale, walk, shear, period, amp,
                    dampKnee, dampRange).xy;
}

`;function Zc(s,e,i){let r=Math.imul(s|0,374761393)^Math.imul(e|0,668265263)^Math.imul(i|0,2246822519);return r=Math.imul(r^r>>>13,1274126177),r^=r>>>16,(r>>>0)/4294967295}function _A(s,e,i,r){const l=Math.floor(s),c=Math.floor(e),f=s-l,h=e-c,p=f*f*(3-2*f),m=h*h*(3-2*h),g=k=>(k%i+i)%i,_=g(l),v=g(l+1),b=g(c),M=g(c+1),E=Zc(_,b,r),S=Zc(v,b,r),x=Zc(_,M,r),P=Zc(v,M,r),D=E+(S-E)*p,L=x+(P-x)*p;return D+(L-D)*m}function fd(s,e,i,r,l){let c=0,f=.5,h=0,p=i;for(let m=0;m<r;m++)c+=f*_A(s*p,e*p,p,l),h+=f,p*=2,f*=.5,l+=101;return c/h}function xA(s={}){const e=s.width??128,i=s.height??128,r=s.cells??4,l=s.oct??3,c=s.seed??1,f=new Float32Array(e*i),h=new Float32Array(e*i),p=new Float32Array(e*i);for(let M=0;M<i;M++){const E=(M+.5)/i;for(let S=0;S<e;S++){const x=(S+.5)/e,P=M*e+S;f[P]=fd(x,E,r,l,c),h[P]=fd(x,E,r*2,l,c+4177),p[P]=fd(x,E,r,2,c+9137)}}const m=new Float32Array(e*i),g=new Float32Array(e*i);let _=1e-6;for(let M=0;M<i;M++){const E=(M-1+i)%i,S=(M+1)%i;for(let x=0;x<e;x++){const P=(x-1+e)%e,D=(x+1)%e,L=M*e+x,k=(f[S*e+x]-f[E*e+x])*(i/2),H=(f[M*e+D]-f[M*e+P])*(e/2),B=k,Y=-H;m[L]=B,g[L]=Y,_=Math.max(_,Math.abs(B),Math.abs(Y))}}const v=new Uint8Array(e*i*4),b=.5/_;for(let M=0;M<e*i;M++)v[M*4]=Math.round(255*Qc(.5+m[M]*b)),v[M*4+1]=Math.round(255*Qc(.5+g[M]*b)),v[M*4+2]=Math.round(255*Qc(h[M])),v[M*4+3]=Math.round(255*Qc(p[M]));return{data:v,width:e,height:i}}function Qc(s){return s<0?0:s>1?1:s}const yA=["skyYaw","skyT","skyDebug","skyRegion","skySeed","skyProbe","skyTier","wispDamp","wispDampKnee","wispDampRange","wispMode","wispWarp","wispScale","wispOct","wispRot","wispLac","wispGain","wispRidge","wispEvolve","wispLo","wispHi","wispAmp","wispDrift","wispSource","deep","skyNoPhoto","skyNoDither","skyNoFx","skyDprCap","nebulae","nebAmp","wispBright","skyOnly"];let hd=null;function Wn(){if(hd===null){const s=new URLSearchParams(window.location.search);hd=yA.some(e=>s.has(e))}return hd}function bA(){if(!Wn())return{yawDeg:null,tSec:null};const s=new URLSearchParams(window.location.search),e=s.get("skyYaw"),i=s.get("skyT"),r=e===null?Number.NaN:Number(e),l=i===null?Number.NaN:Number(i);return{yawDeg:Number.isFinite(r)?r:null,tSec:Number.isFinite(l)?l:null}}function SA(s){Wn()&&(window.__skyDebug=s)}function MA(){return Wn()?new URLSearchParams(window.location.search).has("skyProbe"):!1}function EA(){if(!Wn())return null;const s=new URLSearchParams(window.location.search).get("skyRegion");return s==="current"||s==="0"?0:s==="off"||s==="1"?1:s==="wide"||s==="2"?2:null}function xx(){return Wn()?new URLSearchParams(window.location.search).get("skySeed"):null}function yx(){if(!Wn())return{photo:!1,dither:!1,fx:!1};const s=new URLSearchParams(window.location.search);return{photo:s.has("skyNoPhoto"),dither:s.has("skyNoDither"),fx:s.has("skyNoFx")}}function wA(){if(!Wn())return null;const s=new URLSearchParams(window.location.search).get("skyDprCap");if(s===null)return null;const e=Number(s);return Number.isFinite(e)&&e>0?Math.min(4,e):null}function TA(){if(!Wn())return null;const s=new URLSearchParams(window.location.search).get("skyOnly");if(s===null)return null;const e=s.split(",").map(i=>i.trim()).filter(i=>i.length>0);return e.length?e:null}function AA(){if(!Wn())return{on:!0,amp:null};const s=new URLSearchParams(window.location.search),e=s.get("nebulae"),i=s.get("nebAmp"),r=i===null?Number.NaN:Number(i);return{on:e===null?!0:e!=="0"&&e!=="false",amp:Number.isFinite(r)?Math.min(8,Math.max(0,r)):null}}function RA(){if(!Wn())return null;const s=new URLSearchParams(window.location.search).get("wispBright");if(s===null)return null;const e=Number(s);return Number.isFinite(e)?Math.min(2,Math.max(0,e)):null}function CA(){if(!Wn())return{knee:null,range:null,off:!1};const s=new URLSearchParams(window.location.search),e=s.get("wispDamp")==="0"||s.get("wispDamp")==="false",i=s.get("wispDampKnee"),r=s.get("wispDampRange"),l=c=>{if(c===null)return null;const f=Number(c);return Number.isFinite(f)&&f>=0?Math.min(4,f):null};return{knee:l(i),range:l(r),off:e}}function DA(){if(!Wn())return null;const s=new URLSearchParams(window.location.search).get("deep");return s===null?null:s!=="0"&&s!=="false"}function UA(){return Wn()&&new URLSearchParams(window.location.search).get("wispSource")==="direct"?"direct":"texture"}function LA(s){if(!Wn())return s;const e=new URLSearchParams(window.location.search),i={...s},r=e.get("wispMode");r&&dA.includes(r)&&(i.mode=r);const l=(h,p,m,g)=>{const _=e.get(h);if(_===null)return;const v=Number(_);Number.isFinite(v)&&(i[p]=Math.min(g,Math.max(m,v)))};l("wispWarp","warp",0,8),l("wispScale","scale",.05,80),l("wispOct","oct",1,8),l("wispRot","rot",-12.566,12.566),l("wispLac","lac",1.05,4),l("wispGain","gain",.05,.95),l("wispRidge","ridge",0,1),l("wispEvolve","evolve",0,2);const c=e.get("wispLo"),f=e.get("wispHi");if(c!==null&&f!==null){const h=Number(c),p=Number(f);Number.isFinite(h)&&Number.isFinite(p)&&p>h&&(i.lo=Math.min(1,Math.max(0,h)),i.hi=Math.min(1,Math.max(0,p)))}return i}function NA(){const s={amp:null,drift:null};if(!Wn())return s;const e=new URLSearchParams(window.location.search),i={amp:null,drift:null},r=e.get("wispAmp");if(r!==null){const c=Number(r);Number.isFinite(c)&&(i.amp=Math.min(.05,Math.max(0,c)))}const l=e.get("wispDrift");if(l!==null){const[c,f]=l.split(",").map(Number);Number.isFinite(c)&&Number.isFinite(f)&&(i.drift=[c,f])}return i}function Rp(s){const e=new ne(s[0],s[1],s[2]);e.lengthSq()<1e-9&&e.set(0,1,0),e.normalize();const i=new ne(0,1,0),r=new ne().crossVectors(i,e);r.lengthSq()<1e-6&&r.set(1,0,0),r.normalize();const l=new ne().crossVectors(e,r).normalize();return{n:e,u:r,v:l}}function Cp(s,e,i){const r=Math.cos(e),l=Math.sin(e),c=Math.cos(i),f=Math.sin(i);return new ne(s.u.x*r*c+s.v.x*r*f+s.n.x*l,s.u.y*r*c+s.v.y*r*f+s.n.y*l,s.u.z*r*c+s.v.z*r*f+s.n.z*l).normalize()}function Dp(s,e,i){const r=fA(s)*i,l=s()*Math.PI*2;return Cp(e,r,l)}function mu(s){const e=1-2*s(),i=s()*Math.PI*2,r=Math.sqrt(Math.max(0,1-e*e));return new ne(r*Math.cos(i),r*Math.sin(i),e)}const PA=`
uniform float uSize;
uniform float uPR;
void main() {
  gl_PointSize = uSize * uPR;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,OA=`
uniform vec3 uColor;
uniform float uAlpha;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float d = length(q);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(uColor, a * a * uAlpha);
}
`;function BA(s,e){const i=bu(ll(`${s.seed}:meteors`)),r=Rp(s.bandNormal),l=s.starRadius*.98,c=[],f=new lr;f.frustumCulled=!1;for(let v=0;v<2;v++){const b=new Dn,M=new kt(new Float32Array(6),3),E=new kt(new Float32Array(6),3);M.setUsage(Ph),E.setUsage(Ph),b.setAttribute("position",M),b.setAttribute("color",E);const S=new hx({vertexColors:!0,transparent:!0,depthWrite:!1,blending:qs}),x=new _M(b,S);x.frustumCulled=!1,x.visible=!1;const P=new Dn,D=new kt(new Float32Array(3),3);D.setUsage(Ph),P.setAttribute("position",D);const L=new Qn({uniforms:{uSize:{value:s.meteor.headPx},uPR:{value:e},uColor:{value:new Xt(1,1,1)},uAlpha:{value:0}},vertexShader:PA,fragmentShader:OA,transparent:!0,depthWrite:!1,blending:qs}),k=new su(P,L);k.frustumCulled=!1,k.visible=!1,f.add(x,k),c.push({line:x,head:k,linePos:M,headPos:D,lineMaterial:S,headMaterial:L,active:!1,startedAt:0,duration:1,from:new ne(1,0,0),tangent:new ne(0,0,1),arc:.2,color:new Xt(1,1,1)})}const h=new ne;let p=-1;function m(v){v.active=!1,v.line.visible=!1,v.head.visible=!1}function g(v,b){const M=s.meteor,E=i()<.65?Dp(i,r,.45):mu(i);v.from.copy(E);do h.copy(mu(i));while(Math.abs(h.dot(v.from))>.95);v.tangent.crossVectors(v.from,h).normalize(),v.arc=Gn(i,M.minArcDeg,M.maxArcDeg)*Math.PI/180,v.duration=Gn(i,M.minDurSec,M.maxDurSec),v.startedAt=b,i()<M.tintChance?i()<.5?v.color.setRGB(1,.78,.58):v.color.setRGB(.72,.85,1):v.color.setRGB(1,.97,.92),v.headMaterial.uniforms.uColor.value.copy(v.color);const S=M.brightness,x=v.line.geometry.getAttribute("color");x.setXYZ(0,v.color.r*S,v.color.g*S,v.color.b*S),x.setXYZ(1,v.color.r*.02,v.color.g*.02,v.color.b*.02),x.needsUpdate=!0,console.log(`[meteor-verify] spawn arcDeg=${(v.arc*180/Math.PI).toFixed(1)} durSec=${v.duration.toFixed(2)} t=${b.toFixed(2)} tint=${v.color.getHexString()}`),v.active=!0,v.line.visible=!0,v.head.visible=!0,v.lineMaterial.opacity=0,v.headMaterial.uniforms.uAlpha.value=0}function _(v,b,M,E){const S=b*v.arc,x=Math.cos(S),P=Math.sin(S);M.setXYZ(E,(v.from.x*x+v.tangent.x*P)*l,(v.from.y*x+v.tangent.y*P)*l,(v.from.z*x+v.tangent.z*P)*l)}return{group:f,update(v,b){const M=s.meteor;if(!b){for(const E of c)m(E);return}p<0&&(p=v+Gn(i,M.minGapSec,M.maxGapSec));for(const E of c){if(!E.active)continue;const S=(v-E.startedAt)/E.duration;if(S>=1){m(E);continue}const x=Math.sin(Math.PI*Math.max(0,Math.min(1,S)));_(E,S,E.linePos,0),_(E,Math.max(0,S-M.trailFraction),E.linePos,1),E.linePos.needsUpdate=!0,E.lineMaterial.opacity=x*M.brightness,E.headPos.setXYZ(0,E.linePos.getX(0),E.linePos.getY(0),E.linePos.getZ(0)),E.headPos.needsUpdate=!0,E.headMaterial.uniforms.uAlpha.value=x*M.brightness}if(v>=p){p=v+Gn(i,M.minGapSec,M.maxGapSec);const E=c.find(S=>!S.active);E&&g(E,v)}},setPixelRatio(v){for(const b of c)b.headMaterial.uniforms.uPR.value=v},dispose(){for(const v of c)v.line.geometry.dispose(),v.lineMaterial.dispose(),v.head.geometry.dispose(),v.headMaterial.dispose()}}}const Qs=yn.loop.periodSec;function S_(s){const e=Qs;return s-e*Math.floor(s/e)}function zA(s,e){const i=Qs,r=e.driftHarmU,l=e.driftHarmV,c=e.driftWeights,f=r.length;let h=0,p=0;for(let m=0;m<f;m++)h+=c[m]*Math.sin(2*Math.PI*r[m]*s/i),p+=c[(m+1)%f]*Math.sin(2*Math.PI*l[m]*s/i);return{u:h*e.driftAmp.u,v:p*e.driftAmp.v}}function FA(s,e){const i=Qs;return e.spin.ampRad*Math.sin(2*Math.PI*e.spin.harm*s/i)}function M_(s,e){const i=e.cameraDrift;return{x:i.ampX*Math.sin(2*Math.PI*s/i.periodXSec),y:i.ampY*Math.sin(2*Math.PI*s/i.periodYSec)}}function IA(s,e){const i=Math.PI/180;return{yaw:Math.sin(2*Math.PI*s/e.sway.yawPeriodSec)*e.sway.ampDeg*i,pitch:Math.sin(2*Math.PI*s/e.sway.pitchPeriodSec)*e.sway.ampDeg*i}}function HA(s){return Math.sin(2*Math.PI*s/Qs)*.012}const bx=yn.device.tiers;function kA(){return navigator}function GA(){var i,r;const s=l=>typeof window.matchMedia=="function"?window.matchMedia(l).matches:!1,e=kA();return{cores:typeof e.hardwareConcurrency=="number"?e.hardwareConcurrency:null,memoryGiB:typeof e.deviceMemory=="number"?e.deviceMemory:null,coarsePointer:s("(pointer: coarse)")||s("(hover: none)"),dpr:window.devicePixelRatio||1,minCssPx:Math.min(((i=window.screen)==null?void 0:i.width)??0,((r=window.screen)==null?void 0:r.height)??0)||0,gpuOpsPerSec:null}}function VA(s){if(s.coarsePointer&&s.minCssPx>0&&s.minCssPx<=900)return"low";const e=s.cores,i=s.memoryGiB;return e!==null&&e<=2||e!==null&&e<=4&&i!==null&&i<=4?"low":e!==null&&e<=4||i!==null&&i<=4||i!==null&&i<=8&&(e===null||e<=6)||e===null?"mid":"high"}function WA(){try{const s=new URLSearchParams(window.location.search).get("skyTier");if(s==="low"||s==="mid"||s==="high")return s}catch{}return null}function Sx(){const s=GA(),e=WA(),i=e??VA(s);return{tier:i,forced:e!==null,signals:s,...bx[i]}}function qA(s){const e=`
    precision highp float;
    uniform float uK;
    void main() {
      float s = 0.0;
      for (int i = 0; i < 32; i++) {
        float x = float(i) * 0.017 + uK;
        s += sin(x) * cos(x * 1.7) + pow(abs(sin(x * 0.31)), 3.0) + log(abs(x) + 1.0);
      }
      gl_FragColor = vec4(vec3(fract(s * 0.00390625)), 1.0);
    }
  `,i=`
    void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
  `;let c=null,f=null,h=null;try{c=new Zi(128,128,{type:hi,format:Zn,depthBuffer:!1,stencilBuffer:!1}),h=new Dn,h.setAttribute("position",new Cn([-1,-1,0,3,-1,0,-1,3,0],3)),f=new Qn({uniforms:{uK:{value:0}},vertexShader:i,fragmentShader:e,depthTest:!1,depthWrite:!1});const p=new Kn(h,f);p.frustumCulled=!1;const m=new Gr;m.add(p);const g=new pu(-1,1,1,-1,0,1),_=s.getContext();s.setRenderTarget(c),s.render(m,g),_.finish();const v=performance.now();for(let E=0;E<4;E++)f.uniforms.uK.value=E*.37,s.render(m,g);_.finish();const b=performance.now()-v;return s.setRenderTarget(null),b>0?16384*32*12*4/(b/1e3):0}catch{return 0}finally{h==null||h.dispose(),f==null||f.dispose(),c==null||c.dispose()}}function XA(s){try{const e=s.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),r=i?e.getParameter(i.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER);if(typeof r!="string")return null;const l=r.trim();return l.length===0||/^(webkit webgl|mozilla|generic|unknown)/i.test(l)?null:/swiftshader|llvmpipe|lavapipe|softpipe|swrast|software|basic render|microsoft basic|mesa offscreen/i.test(l)}catch{return null}}function YA(s,e){if(s.forced)return s;const i=XA(e);let r=null,l;i===!0?l=!0:i===!1?l=!1:(r=qA(e),l=r>0&&r<yn.device.gpuProbeFloorOpsPerSec);const c={...s.signals,gpuOpsPerSec:r};let f=s.tier;return i===!0?f="low":l&&(f=f==="high"?"mid":f==="mid"?"low":f),{...bx[f],tier:f,forced:!1,signals:c}}const Mx=`
// Cheap 3D hash → [0, 1). Deterministic: no seed uniform needed.
float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

// Trilinear value noise with a smoothstep interpolant.
float noise3D(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i + vec3(0.0, 0.0, 0.0));
  float b = hash(i + vec3(1.0, 0.0, 0.0));
  float c = hash(i + vec3(0.0, 1.0, 0.0));
  float d = hash(i + vec3(1.0, 1.0, 0.0));
  float e = hash(i + vec3(0.0, 0.0, 1.0));
  float g = hash(i + vec3(1.0, 0.0, 1.0));
  float h = hash(i + vec3(0.0, 1.0, 1.0));
  float k = hash(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(a, b, f.x), mix(c, d, f.x), f.y),
    mix(mix(e, g, f.x), mix(h, k, f.x), f.y),
    f.z
  );
}

// Fractal sum. The loop bound is constant and broken early so the shader
// stays portable; 'octaves' is expected to be in [1, 8].
float fbm(vec3 p, int octaves) {
  float v = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    v += amp * noise3D(p * freq);
    freq *= 2.0;
    amp *= 0.5;
  }
  return v;
}

// Ridged fractal sum: 1 - |2n - 1| gives thin filaments and creases,
// which is what dust lanes and H-alpha filaments actually look like.
float ridged(vec3 p, int octaves) {
  float v = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    float n = noise3D(p * freq);
    v += amp * (1.0 - abs(2.0 * n - 1.0));
    freq *= 2.0;
    amp *= 0.5;
  }
  return v;
}

// Fixed-octave specializations for compile-time constant octave counts.
// Calling fbm(p, 3) forces the GLSL compiler to unroll all 8 iterations (64
// hash evaluations) at every call site before constant-folding the break;
// exact loop bounds shrink the NIR intermediate representation ~2x and cut
// shader link time in half while producing bit-identical arithmetic.
// Note: GLSL ES 3.00 does not support preprocessor token-pasting (##), so
// each fixed-octave helper is written out explicitly.
float fbm2(vec3 p) { float v = 0.0; float amp = 0.5; float freq = 1.0; for (int i = 0; i < 2; i++) { v += amp * noise3D(p * freq); freq *= 2.0; amp *= 0.5; } return v; }
float fbm3(vec3 p) { float v = 0.0; float amp = 0.5; float freq = 1.0; for (int i = 0; i < 3; i++) { v += amp * noise3D(p * freq); freq *= 2.0; amp *= 0.5; } return v; }
float fbm4(vec3 p) { float v = 0.0; float amp = 0.5; float freq = 1.0; for (int i = 0; i < 4; i++) { v += amp * noise3D(p * freq); freq *= 2.0; amp *= 0.5; } return v; }
float fbm5(vec3 p) { float v = 0.0; float amp = 0.5; float freq = 1.0; for (int i = 0; i < 5; i++) { v += amp * noise3D(p * freq); freq *= 2.0; amp *= 0.5; } return v; }
float fbm6(vec3 p) { float v = 0.0; float amp = 0.5; float freq = 1.0; for (int i = 0; i < 6; i++) { v += amp * noise3D(p * freq); freq *= 2.0; amp *= 0.5; } return v; }

float ridged3(vec3 p) { float v = 0.0; float amp = 0.5; float freq = 1.0; for (int i = 0; i < 3; i++) { float n = noise3D(p * freq); v += amp * (1.0 - abs(2.0 * n - 1.0)); freq *= 2.0; amp *= 0.5; } return v; }
float ridged4(vec3 p) { float v = 0.0; float amp = 0.5; float freq = 1.0; for (int i = 0; i < 4; i++) { float n = noise3D(p * freq); v += amp * (1.0 - abs(2.0 * n - 1.0)); freq *= 2.0; amp *= 0.5; } return v; }
`,Ex=`
// Narkowicz ACES approximation.
vec3 aces(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Local hash so TONEMAP_GLSL can be used without NOISE_GLSL.
float tmHash(vec2 p) {
  p = fract(p * vec2(443.897, 441.423));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x);
}

// Sub-LSB noise: hides 8-bit banding in the dark parts of the sky.
vec3 dither(vec2 uv, float t) {
  float n = tmHash(uv * 1024.0 + vec2(t * 13.7, t * 7.3));
  return vec3((n - 0.5) / 255.0);
}
`,lu=256,cu=128,Yi=4,Is=2,jA=`
uniform vec4 uProbeRect;
uniform vec4 uProbeUv;
varying vec2 vUv;
void main() {
  vec2 t = position.xy * 0.5 + 0.5;
  vUv = mix(uProbeUv.xy, uProbeUv.zw, t);
  gl_Position = vec4(mix(uProbeRect.xy, uProbeRect.zw, t), 0.0, 1.0);
}
`,gu=[{name:"midAll",layer:1,overrides:{}},{name:"midBlue",layer:1,overrides:{uEmissionStrength:0,uPurpleVeil:0,uWarmDust:0}},{name:"midCrimson",layer:1,overrides:{uReflectionStrength:0,uPurpleVeil:0,uWarmDust:0}},{name:"midPurple",layer:1,overrides:{uEmissionStrength:0,uReflectionStrength:0,uWarmDust:0}},{name:"midBrown",layer:1,overrides:{uEmissionStrength:0,uReflectionStrength:0,uPurpleVeil:0}},{name:"far",layer:0,overrides:{}},{name:"farNoDustWarm",layer:0,overrides:{uDustWarm:0}},{name:"near",layer:2,overrides:{}}],KA=.01,ZA=.002,QA=.25,Jo=s=>Math.round(s*1e3)/1e3,dd=s=>Math.round(s*100)/100;function JA(s){const e=s.n||1;return{meanRGB:[Jo(s.r/e),Jo(s.g/e),Jo(s.b/e)],meanLuma:Jo(s.l/e),peakLuma:Jo(s.peak),covPct:dd(100*s.cov/e),covPctLo:dd(100*s.covLo/e),covPctRel:dd(100*s.covRel/e)}}function $A(s,e){const i=Yi*lu,r=Is*cu,l=gu.map(()=>({r:0,g:0,b:0,l:0,n:0,cov:0,covLo:0,covRel:0,peak:0}));for(let f=0;f<r;f++){const h=f/cu|0;for(let p=0;p<i;p++){const m=h*Yi+(p/lu|0),g=(f*i+p)*4,_=s[g]/255,v=s[g+1]/255,b=s[g+2]/255,M=.2126*_+.7152*v+.0722*b,E=l[m];E.r+=_,E.g+=v,E.b+=b,E.l+=M,E.n++,M>KA&&E.cov++,M>ZA&&E.covLo++,M>E.peak&&(E.peak=M)}}for(let f=0;f<r;f++){const h=f/cu|0;for(let p=0;p<i;p++){const m=h*Yi+(p/lu|0),g=(f*i+p)*4;(.2126*s[g]+.7152*s[g+1]+.0722*s[g+2])/255>QA*l[m].peak&&l[m].covRel++}}const c={};return gu.forEach((f,h)=>{c[f.name]=JA(l[h])}),{cells:c}}const e2=256/255;async function E_(s){const e=await fetch(s);if(!e.ok)throw new Error(`precomputed sky: ${s} -> HTTP ${e.status}`);const i=await e.blob(),r=await createImageBitmap(i),c=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(r.width,r.height):Object.assign(document.createElement("canvas"),{width:r.width,height:r.height})).getContext("2d",{willReadFrequently:!0});if(!c)throw new Error("precomputed sky: no 2d context");c.drawImage(r,0,0);const f=r.width,h=r.height,p=c.getImageData(0,0,f,h);return r.close(),{data:p.data,w:f,h}}async function t2(s,e){const[i,r]=await Promise.all([E_(`${s}/${e.mant}`),E_(`${s}/${e.exp}`)]),l=i.w,c=i.h,f=Math.max(1,l>>3),h=Math.max(1,c>>3);if(r.w!==f||r.h!==h)throw new Error(`precomputed sky: ${e.name} exponent plane is ${r.w}x${r.h}, expected ${f}x${h}`);const p=new Uint16Array(l*c*4),m=rM.toHalfFloat,g=new Float32Array(256);for(let b=0;b<256;b++)g[b]=Math.pow(2,b-128)*e2;for(let b=0;b<c;b++){const M=(b>>3)*f;for(let E=0;E<l;E++){const S=r.data[(M+(E>>3))*4],x=g[S],P=(b*l+E)*4,D=(b*l+E)*4;p[D]=m(i.data[P]*x),p[D+1]=m(i.data[P+1]*x),p[D+2]=m(i.data[P+2]*x),p[D+3]=m(1)}}const _=new Uint16Array(p.length);{const b=l*4;for(let M=0;M<c;M++)_.set(p.subarray(M*b,M*b+b),(c-1-M)*b)}const v=new Ep(_,l,c,Zn,dr);return v.name=`sky-precomputed-${e.name}`,v.wrapS=fr,v.wrapT=Ki,v.minFilter=bn,v.magFilter=bn,v.generateMipmaps=!1,v.flipY=!1,v.needsUpdate=!0,v}async function n2(s,e){let i;try{const l=await fetch(`${s}/layers.json`);if(!l.ok)return new Map;i=await l.json()}catch{return new Map}const r=new Map;for(const l of i)r.set(l.name,await t2(s,l));return r}const i2=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,w_=`
varying vec2 vUv;

/** 0 = far (photo base), 1 = mid (all colour), 2 = near (cirrus). */
uniform int uLayer;

uniform vec3 uBandN;
uniform vec3 uBandU;
uniform vec3 uBandV;
uniform vec3 uBlueDirs[5];
uniform float uBlueRad[5];
uniform vec3 uRedDirs[3];
uniform float uRedRad[3];
uniform vec3 uNoiseOffset;

uniform sampler2D uPhoto;
uniform vec3 uPhotoN;
uniform float uPhotoYaw;
uniform float uPhotoMix;
uniform vec3 uPhotoTint;
/** One photo texel in uv units — step for the star-suppression blur. */
uniform vec2 uPhotoTexel;
/** black point, gamma, gain, shoulder */
uniform vec4 uPhotoGrade;
uniform float uPhotoWarm;
uniform float uPhotoGlow;
uniform float uDetailGain;

uniform float uBandSigma;
uniform float uDustSigma;
uniform float uDustStrength;
uniform float uStarBrightness;
uniform float uEmissionStrength;
uniform float uReflectionStrength;
uniform float uPurpleVeil;
uniform float uCoreBoost;
uniform float uWarmDust;
uniform float uNearCirrus;
uniform float uNearWarm;
uniform float uNearGrain;

// ---- the cloud generator (iteration 12, see distort.ts) ----
// The shape of a cloud is produced by *this* module, not by constants inlined
// here, so the same code can drive the animated text later. Every knob is a
// uniform so '?wisp*=...' can investigate without a rebuild (debug-gated).
uniform float uWispMode;
uniform float uWispScale;
uniform float uWispOct;
uniform float uWispRot;
uniform float uWispLac;
uniform float uWispGain;
uniform float uWispRidge;
uniform float uWispEvolve;
uniform float uWispWarp;
/** Output-window override (< 0 = the mode's own measured window). */
uniform float uWispLo;
uniform float uWispHi;
uniform vec3 uWispAniso;
// Patchiness distribution (the "occasional bright patches") keeps the
// iteration-11 frequency and octave count whatever the shape knobs say, so a
// '?wispScale=' experiment does not also move where the patches are.
uniform float uWispPatchScale;
uniform float uWispPatchOct;

// ---- discrete seeded nebulae (iteration 13, deliverable 3) ----
// Four *named* structures on the mid shell: a compact bright knot, a tight
// emission patch, a ring/arc and a bright-rimmed dark globule. Each is a
// seeded direction + angular radius + type + palette hue, placed by solving the
// frozen-clock frame algebra for a screen position clear of the hero text and
// the nav (see SPACE.nebulae for the solved coordinates).
// NOTE: the array size below must be a LITERAL, not the #define: three.js parses
// uniform declarations with a numeric literal for the size and otherwise treats
// the array as a single vector (which then fails at upload). NEB_MAX is only the
// loop bound. Raised 6 -> 8 in iteration 15 for the three new left-third
// objects (4 original + 3 new = 7 entries used).
#define NEB_MAX 8
uniform vec3 uNebDir[8];
/** (radius_rad, type, gain, filament frequency) */
uniform vec4 uNebGeom[8];
uniform vec3 uNebHue[8];
/**
 * Iteration 15 shape data per feature: (aspect, rotRad, asymAmp, asymPhaseRad).
 * rotRad rotates the feature's own tangent frame so the ellipse's long axis
 * follows the galactic plane's flow (computed in JS with the SAME tangent basis
 * this shader uses, see buildNebAux in sky.ts), and asymPhaseRad is the
 * direction of the bright quadrant.
 */
uniform vec4 uNebAux[8];
/** Per feature: (dust lane depth, dust frequency in cycles per feature radius, 0, 0). */
uniform vec4 uNebDust[8];
/**
 * Iteration 16 per-feature internal texture: (filMul, clumpMul, ridge2Mul,
 * smooth). See SPACE.nebulae.features[].tex — the three multipliers coarsen /
 * quieten the octave that produced the "clumpy bokeh" the reviewer saw, and
 * smooth blends the whole multiplier toward 1.0 (a clean lobe).
 */
uniform vec4 uNebTex[8];
/**
 * Iteration 16 per-feature hard edge: (amp, dirRad, softRad, 0). The shape is
 * multiplied by smoothstep(-soft, +soft, proj) on the dirRad axis, so the
 * feature has a straight dust-shadowed boundary instead of a radial fade.
 */
uniform vec4 uNebEdge[8];
uniform float uNebCount;
uniform float uNebAmp;
/** Hard linear-luma ceiling on the nebula layer (see SPACE.nebulae.ceiling). */
uniform float uNebCeil;
// ---- iteration 15 shape block (see SPACE.nebulae.shape) ----
uniform float uNebSilFreq;
uniform float uNebSilAmp;
uniform float uNebSilFreq2;
uniform float uNebSilAmp2;
uniform float uNebTendrilAmp;
uniform float uNebClumpScale;
uniform float uNebClumpAmp;
uniform float uNebRidge2Scale;
uniform float uNebRidge2Amp;
uniform float uNebLumpScale;
uniform float uNebLumpAmp;
uniform float uNebTexFloor;
// ---- iteration 16 type-1 (ring/arc) rim (see SPACE.nebulae.shape.arc*) ----
// (rimR, rimW, breakHalfRad, breakCenterRad); arcWVar is global because only
// type 1 (the arc) reads the rim terms.
uniform vec4 uNebRim[8];
uniform float uNebArcWVar;
uniform float uNebArcRVar;
uniform float uNebArcBreakSoft;

// ---- extra depth layers (iteration 12, deliverable 4: layers 3 and 4) ----
uniform vec3 uDeepHue;
uniform float uDeepStrength;
uniform float uDeepScale;
uniform vec3 uDeepAniso;
uniform float uDeepMaskLo;
uniform float uDeepMaskHi;
uniform float uDeepGrain;
uniform float uDeepCeiling;
uniform float uDustWarm;
uniform float uStructFloorGain;
uniform float uStructFloorLo;
uniform float uStructFloorHi;
uniform float uExposure;
uniform float uTonemapped;

// ---- accent palette (iteration 8) ----
uniform vec3 uAccentCrimson;
uniform vec3 uAccentBlue;
uniform vec3 uAccentPurple;
uniform vec3 uAccentBrown;
uniform float uAccentCeil;
uniform float uChromaBoost;
uniform float uChromaKnee;
uniform float uAccentStruct;
uniform float uAccentGain;

// ---- region-mask A/B + centre-decay spread (iteration 11) ----
// uRegionMode: 0 = current narrow windows (variant A), 1 = masks off (variant
// B), 2 = wide windows + spread (variant C, shipped). uSpreadOn is 0 in variant
// A so the old presence x band gate is reproduced exactly. The narrow/wide
// window pairs are uniform (not shader constants) so the comparison is a
// rebuild-free capture and every number still lives in config.ts.
uniform float uRegionMode;
uniform float uSpreadOn;
uniform vec2 uRegNrCrimson;
uniform vec2 uRegNrBlue;
uniform vec2 uRegNrPurple;
uniform vec2 uRegNrBrown;
uniform vec2 uRegWdCrimson;
uniform vec2 uRegWdBlue;
uniform vec2 uRegWdPurple;
uniform vec2 uRegWdBrown;
uniform float uSpreadSigma;
uniform float uSpreadPower;
uniform float uCentreFloor;
uniform float uPatchFloor;
uniform float uPatchLo;
uniform float uPatchHi;
uniform float uPatchFreq;

const float PI = 3.14159265359;
const float TAU = 6.28318530718;
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

// Point-source despeckle of the panorama's own star field (see the note at the
// top of the photo block below). A texel counts as a point source when it
// stands STAR_STANDOUT_LO local floors above the darkest texel of its own
// neighbourhood, and is fully replaced at STAR_STANDOUT_HI.
//
// The test is a *ratio* on purpose. This one photo spans 0.0005 (dark sky) to
// 1.0 (the galactic core) in linear luma, so a fixed threshold cannot serve
// both ends: 0.085 is seven floors in the dark field (a real star) and a third
// of a floor in the core (a dust lane). STAR_FLOOR_MIN is the floor the ratio
// is taken against where the sky is black — at LO = 3 the test then switches
// on at 6e-3, exactly the grade's black point, so anything the grade can still
// lift off a dark floor is a point source by construction.
const float STAR_STANDOUT_LO = 3.0;
const float STAR_STANDOUT_HI = 8.0;
const float STAR_FLOOR_MIN = 2e-3;

${Mx}
${Ex}
${gA}

// Rodrigues rotation of v about a unit axis by a (right-handed).
vec3 rotAxis(vec3 v, vec3 axis, float a) {
  float c = cos(a);
  float s = sin(a);
  return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
}

// Shortest-arc rotation that takes 'from' onto 'to', applied to v.
vec3 alignAxis(vec3 v, vec3 from, vec3 to) {
  float d = clamp(dot(from, to), -1.0, 1.0);
  if (d > 0.99999) return v;
  return rotAxis(v, normalize(cross(from, to)), acos(d));
}

// Hue-safe chroma shaping (finding 2). Pull a colour away from white by
// uChromaBoost through the mid energy range, then *ease that pull back to
// 1.0* above uChromaKnee (the upper energy quintile). The old look let the
// chroma peak where the accent was brightest, which is exactly where the
// additive sum with the warm photo crossed crimson into pink; now the
// brightest cores keep the pure hue they started with. e is the accent's own
// 0..1 energy.
vec3 chromaShape(vec3 c, float e) {
  float l = dot(c, LUMA);
  float boost = 1.0 + uChromaBoost * (1.0 - smoothstep(uChromaKnee, 1.0, e));
  return vec3(l) + (c - l) * boost;
}

/**
 * One discrete nebula at 'p' (the seeded noise domain) around 'dir'.
 *
 * 'type' picks the *shape* the eye can name: 0 a compact knot, 1 a ring/arc,
 * 2 a bright-rimmed dark globule (dim core, bright rim), 3 a tight emission
 * patch. The shape is then multiplied by ridged filaments at a frequency
 * relative to the FEATURE's own scale, not the sky's, so the structure inside a
 * feature is finer than the feature — which is what stops it reading as a
 * pasted glow. The filament frequencies are kept low on purpose: the mid shell
 * bakes at 326 texels/rad, so anything above ~50 cycles/rad would alias into
 * the bake's texel grid (the defect iteration 13 fixed).
 *
 * Iteration 15 (deliverable 1) adds the four things the visual review named,
 * all of them shape and none of them brightness:
 *   2. the mask edge is multiplied by 1-2 octaves of FEATURE-SCALE noise
 *      (uNebSilAmp of the radius) and the radial coordinate is measured in an
 *      ELLIPSE (uNebAux.x aspect) whose long axis follows the band's flow;
 *   3. the shape is multiplied by a quadrant asymmetry, normalised so the peak
 *      is preserved (uNebAux.z);
 *   4. the texture octaves are spread over the 12-33 px band the brief names
 *      (tendril / clump / ridge2), with only a trace of a 60-70 px term to break
 *      the envelope, at the pre-change total amplitude;
 *   5. dust carves subtractive, organic, non-radial lanes through the feature.
 */
#if !defined(BAKE_LAYER) || BAKE_LAYER == 4
vec3 nebulaFeature(vec3 dir, vec3 p, int i) {
  vec4 g = uNebGeom[i];
  vec4 ax = uNebAux[i];
  vec4 du = uNebDust[i];
  vec4 tx = uNebTex[i];
  vec4 ed = uNebEdge[i];
  vec4 rm = uNebRim[i];
  vec3 nd = normalize(uNebDir[i]);
  float R = max(g.x, 1e-4);
  float ang = acos(clamp(dot(dir, nd), -1.0, 1.0));
  // Bound the early-out on the LONGEST extent the ellipse + silhouette noise
  // can reach: sqrt(aspect) * (1/(1-silAmp)) ~ 1.9 R at the shipped values.
  if (ang > 2.6 * R) return vec3(0.0);

  // ---- tangent-plane coordinates (iteration 15) ----
  // The ellipse, the asymmetry and the dust lanes all need a 2-D frame around
  // the feature. The basis is t1 = cross(nd, up), t2 = cross(nd, t1) and the
  // JS that fills uNebAux uses the SAME construction, so a rotation angle in
  // the config means what it says.
  vec3 up = abs(nd.y) > 0.99 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  vec3 t1 = normalize(cross(nd, up));
  vec3 t2 = cross(nd, t1);
  vec3 v = dir - nd * dot(dir, nd);
  float ct = cos(ax.y);
  float st = sin(ax.y);
  float xr = ct * dot(v, t1) - st * dot(v, t2);
  float yr = st * dot(v, t1) + ct * dot(v, t2);

  // ---- 2. the silhouette is not a circle ----
  // 1-2 octaves of feature-scale noise multiplied into the radial coordinate,
  // so the mask edge moves by about +/-25-30% of the radius. Measured on the
  // pre-change build the per-ray half-max radius sigma/mean was 0.052-0.106.
  // Two octaves, because one is not enough for the metric OR the eye: the first
  // (1.5 cycles per radius = 60-70 px) moves the outline, the second (4 cycles
  // per radius = 15-25 px) is what lands inside the brief's 10-40 px band and
  // what takes the per-ray sigma/mean from 0.05-0.11 toward the 0.25 target.
  float sil = 1.0 + uNebSilAmp * 2.0 *
      (fbm2(p * (uNebSilFreq / R) + vec3(float(i) * 5.1)) - 0.5)
    + uNebSilAmp2 * 2.0 *
      (fbm2(p * (uNebSilFreq2 / R) + vec3(float(i) * 23.3)) - 0.5);
  // Elliptical radius: the r = 1 contour is an ellipse with semi-axes
  // R*sqrt(aspect) and R/sqrt(aspect), i.e. area-preserving, so elongating a
  // feature does not also brighten or dim it.
  float sa = sqrt(max(ax.x, 1e-3));
  float r = sqrt(pow(xr / (R * sa), 2.0) + pow(yr * sa / R, 2.0)) /
    max(sil, 0.35);
  if (r > 2.2) return vec3(0.0);
  // The angular coordinate around the feature, in the SAME rotated frame the
  // ellipse uses (0 = the long axis, +x). Iteration 16 needs it BEFORE the
  // shape: the type-1 rim's width and its erased wedge are both functions of
  // theta, not just the quadrant asymmetry below.
  float th = atan(yr, xr);
  int t = int(g.y + 0.5);
  float shape;
  if (t == 0) {
    // Iteration 15: a SUPER-gaussian, not exp(-r^2). A gaussian's envelope is
    // almost all low-frequency energy, which is why the 10-40 px band can never
    // dominate it; a flatter core with a faster fall at the rim (r^2.4) is both
    // what a real emission knot looks like and where the mid-scale energy the
    // brief asks for comes from. The peak at r = 0 is unchanged.
    shape = exp(-pow(r, 2.4) * 1.5);                 // compact knot
  } else if (t == 1) {
    // Iteration 16, deliverable 2: the ring was a perfect annulus — constant
    // radius, constant width — so the eye completed the circle even where the
    // quadrant asymmetry had faded it. Two changes, both from SPACE.nebulae
    // .shape.arc*: the width is modulated by (1 + arcWVar*cos(theta - break)),
    // which is a factor (1+a)/(1-a) = 2.03 at a = 0.34 (the brief's "x2"), and
    // an angular wedge of the rim is erased ENTIRELY (open = 0 inside it), so
    // the bubble is visibly popped instead of merely uneven.
    float thb = th - rm.w;
    // Wrap the angle difference into (-PI, PI]. Without this the wedge is
    // split by the atan branch cut at +/-PI: an 84 deg erase centred at 200 deg
    // removed only the 22 deg that fell inside the branch, leaving the ring
    // essentially intact (measured: sigma/mean 0.183 vs 0.162 before, when the
    // whole point was a 60-90 deg pop).
    thb = mod(thb + PI, TAU) - PI;
    float wv = rm.y * (1.0 + uNebArcWVar * cos(thb));
    float r0 = rm.x + uNebArcRVar * cos(thb);
    shape = exp(-pow((r - r0) / max(wv, 0.05), 2.0));
    shape *= smoothstep(0.0, uNebArcBreakSoft, abs(thb) - rm.z);
  } else if (t == 2) {
    // Bright rim, dark interior: the rim term peaks at r = 0.66 and the
    // floor keeps a little light inside so the core is dust, not a hole.
    shape = exp(-pow((r - 0.66) / 0.22, 2.0)) * (0.18 + 0.82 * smoothstep(0.1, 0.6, r));
  } else {
    shape = exp(-pow(r, 2.5) * 1.15);                // tight emission patch
  }
  if (shape < 0.003) return vec3(0.0);

  // ---- 3. asymmetric rim / hotspot ----
  // (1 + asym*cos(theta - phase)): the bright quadrant is up to (1+asym)
  // brighter and the opposite one fades toward (1-asym), so the rim has a
  // hotspot instead of being a uniform annulus. The factor's mean is exactly 1
  // (the mean of cos is 0), so the feature's total energy is unchanged; the
  // peak rises by (1+asym), which the layer's 3.4x of headroom under uNebCeil
  // absorbs without renormalising the other features.
  shape *= 1.0 + ax.z * cos(th - ax.w);

  // ---- iteration 16: the hard, dust-shadowed edge ----
  // A straight boundary through the feature (in feature-radius units), applied
  // as smoothstep(-soft, +soft, proj): with soft ~2 deg the cut is a couple of
  // pixels wide, so the object ends in a line instead of fading out radially.
  // amp mixes it in, so amp 1 keeps only the positive half.
  if (ed.x > 0.001) {
    float proj = (xr * cos(ed.y) + yr * sin(ed.y)) / R;
    shape *= mix(1.0, smoothstep(-ed.z, ed.z, proj), ed.x);
  }

  // ---- 5. dust lanes: subtractive, organic, non-radial ----
  if (du.x > 0.001) {
    float dn = fbm2(p * (du.y / R) + vec3(float(i) * 11.7));
    shape *= 1.0 - du.x * smoothstep(0.42, 0.86, dn);
  }

  // ---- 4. mid-scale structure, not fizz ----
  // Two ridged octaves (tendril at the feature's own fil, ridge2 at 2.6x) plus
  // a clump octave at 1.5x put the texture energy in the 12-33 px band the
  // brief asks for, and only a trace of the 0.5x octave sits outside it. The
  // coefficients are scaled so the multiplier's mean is 0.61 (the pre-change
  // term's was 0.67) with twice its modulation depth and a maximum of 1.04.
  //
  // Iteration 16: the three octave amplitudes are per-feature (tx), and
  // tx.w blends the whole multiplier toward 1.0. The three small objects set
  // filMul ~0.55 (coarser filaments) and cut the clump/ridge2 octaves hard, so
  // the object is one smooth lobe with ragged silhouette noise instead of the
  // ~20 dim grain dots the reviewer read as band mottling.
  float filMul = max(tx.x, 0.05);
  float fil = 1.0 - abs(2.0 * fbm3(p * (g.w * filMul) + vec3(float(i) * 7.3)) - 1.0);
  float clump = fbm2(p * (g.w * uNebClumpScale * filMul) + vec3(float(i) * 13.1));
  float ridge2 = 1.0 - abs(2.0 * fbm2(p * (g.w * uNebRidge2Scale * filMul) + vec3(float(i) * 21.7)) - 1.0);
  float lump = fbm2(p * (g.w * uNebLumpScale * filMul) + vec3(float(i) * 17.9));
  float texMult = uNebTexFloor + uNebTendrilAmp * fil +
    uNebClumpAmp * tx.y * clump + uNebRidge2Amp * tx.z * ridge2 +
    uNebLumpAmp * lump;
  shape *= mix(texMult, 1.0, tx.w);
  return uNebHue[i] * (shape * g.z);
}
#endif

void main() {
  // ---- equirectangular uv -> unit direction ----
  float lon = (vUv.x - 0.5) * TAU;
  float lat = (0.5 - vUv.y) * PI;
  vec3 dir = vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon));

  vec3 n = normalize(uBandN);
  // Galactic latitude: 0 on the plane, ±PI/2 at the poles.
  float b = asin(clamp(dot(dir, n), -1.0, 1.0));

  // Noise is evaluated in a 3D domain, so the field is seamless in u.
  vec3 p = dir + uNoiseOffset;

  // Break the mathematically perfect great circle. Every envelope below is a
  // function of galactic latitude alone — band envelope, dust extinction,
  // cirrus — and a function of latitude alone is a set of exact small circles:
  // under the projective dome the bright ones read as a ruler-straight
  // diagonal slicing the band. Low-frequency latitude noise makes those
  // contours wander the way real dust does; it moves the *edge*, not the band.
  //
  // The coefficient is 0.30, not the 0.06 in the brief. 3-octave fbm only
  // swings about ±0.2 about its 0.46 mean, so 0.06 yields barely ±0.7° of
  // latitude — invisible against a dust envelope that is itself ~5° wide.
  // 0.30 gives the intended order of excursion (p10–p90 ≈ -3°..+1.6°,
  // p1–p99 ≈ -5°..+3°), which is what actually breaks the contour. The band
  // itself is carried by the photo (a function of dir, not of latitude), so
  // this only loosens the envelopes' edges — it cannot move the band.
  // (Octave count is an int: GLSL ES 1.00 will not narrow 3.0.)
  b += (fbm3(p * 2.2) - 0.5) * 0.30;

  float bp = exp(-pow(abs(b) / uBandSigma, 2.0));
  // Galactic longitude 0 is our "galactic centre" — brighter, like the real one.
  float glon = atan(dot(dir, uBandV), dot(dir, uBandU));
  float coreBoost = 1.0 + uCoreBoost * exp(-pow(abs(glon) / 0.45, 2.0));

  // ---- 0. the real panorama, as the base layer ----
  // The ESO 360° panorama is in galactic coordinates, so its band lies on the
  // texture's own equator. Spin it about the galactic pole (uPhotoYaw) to pick
  // which stretch of real sky faces the hero, then rotate our band normal onto
  // the panorama's fitted band normal: our galactic plane and the photo's are
  // then the *same* plane, which is what lets every procedural overlay below
  // be masked by the photo's real structure instead of landing beside it.
  vec3 pd = alignAxis(rotAxis(dir, n, uPhotoYaw), n, normalize(uPhotoN));
  vec2 pUv = vec2(
    atan(pd.z, pd.x) / TAU + 0.5,
    0.5 - asin(clamp(pd.y, -1.0, 1.0)) / PI
  );
  // The equirect pole is a singularity: a few image texels stretch across a
  // large area, so the panorama's own point stars smear into radial dashes
  // there. Widening the neighbourhood in u by 1/cos(latitude) keeps it a
  // constant *physical* width, so those dashes are treated like every other
  // point source: isotropic on the sphere, not on the texture.
  float cosPhotoLat = sqrt(max(0.0, 1.0 - pd.y * pd.y));
  vec2 starTexel = vec2(uPhotoTexel.x / max(cosPhotoLat, 0.03), uPhotoTexel.y);

  // ---- despeckle the photo's own star field, before averaging it ----
  // The panorama's 1–2 texel points are the low-quality layer the owner
  // spotted. Averaging is the wrong tool: a 5×5 average dims a point ~25×, but
  // it spreads that energy over a 5×5 texel square rather than removing it,
  // and the grade's black point then takes the dark sky to zero while leaving
  // the square standing — the carpet of soft blocks.
  //
  // So remove the points from the samples themselves, *before* they are
  // averaged and before the band-pass below can re-amplify anything. A sample
  // that stands far above the local morphological floor is a point source and
  // is replaced by that floor; a mask, not a blanket blur, so extended
  // structure — which varies by well under the standout factor across its own
  // neighbourhood — passes through untouched. With no star energy left in the
  // samples there is nothing for the average to spread and nothing for the
  // band-pass to amplify.
  //
  // The floor is the darkest texel of the same 5×5 neighbourhood the average
  // uses, read on a 3×3 grid (a cheap erosion, one extra tap pass). A star is
  // a *positive* spike, so the minimum ignores it — even on a star's own texel
  // the floor is the sky behind it.
  float floorLum = 1e9;
  vec3 floorCol = vec3(0.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec3 s = texture2D(uPhoto, pUv + vec2(float(i), float(j)) * 2.0 * starTexel).rgb;
      float l = dot(s, LUMA);
      if (l < floorLum) {
        floorLum = l;
        floorCol = s;
      }
    }
  }
  float floorRef = max(floorLum, STAR_FLOOR_MIN);

  vec3 photoSum = vec3(0.0);
  vec3 photoMid = vec3(0.0);
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec3 s = texture2D(uPhoto, pUv + vec2(float(i), float(j)) * starTexel).rgb;
      float stand = (dot(s, LUMA) - floorLum) / floorRef;
      s = mix(s, floorCol, smoothstep(STAR_STANDOUT_LO, STAR_STANDOUT_HI, stand));
      photoSum += s;
      // The central 3×3 is the less-blurred sample the band-pass needs.
      if (abs(float(i)) <= 1.0 && abs(float(j)) <= 1.0) photoMid += s;
    }
  }
  // What is left is the photo base: star-free, and still a small local average
  // (one-time bake cost — mipmaps would be cheaper, but the mip pyramid is not
  // wrap-aware and shows a bright dashed seam at u = 0, so this replaces the
  // LOD bias).
  vec3 photo = photoSum * (1.0 / 25.0);
  vec3 photoDetail = photoMid * (1.0 / 9.0);

  // ---- 1. colour grade: grey-brown panorama -> our vivid palette ----
  vec3 g = max(photo - uPhotoGrade.x, vec3(0.0));
  g = pow(g, vec3(uPhotoGrade.y)) * uPhotoGrade.z;
  g *= uPhotoTint;
  g = 1.0 - exp(-g * uPhotoGrade.w);
  g *= mix(vec3(1.0), uPhotoTint * (0.85 + uPhotoGlow * bp), uPhotoWarm);

  // ---- 2. wispy filaments: the generator (iteration 12) ----
  // This block used to hold the shape generator inline (three ridged bands of
  // a domain-warped fbm, plus the vector warp every colour term below reuses).
  // It is now a call into 'distort.ts', which is a standalone module with six
  // generator modes and a documented reuse path for the animated text. The
  // refactor is an *extraction*: mode 'domainwarp' at the config defaults
  // evaluates exactly the same expressions with the same constants as the old
  // inline code ('wispField''s DOMAINWARP branch and 'wispWarp''s DOMAINWARP
  // branch name the old line in their comments), so the shipped look is
  // reproducible and A/B-able rather than redrawn.
  #ifdef WISP_FIXED_DOMAINWARP
  WispParams WP = wispParamsFrom(
    2.0, uWispScale, 4.0, 0.0, 2.0, 0.5,
    0.0, uWispEvolve, uWispWarp, -1.0, -1.0);
  #else
  WispParams WP = wispParamsFrom(
    uWispMode, uWispScale, uWispOct, uWispRot, uWispLac, uWispGain,
    uWispRidge, uWispEvolve, uWispWarp, uWispLo, uWispHi);
  #endif
  vec3 wq = wispDomain(p, uBandU, uBandV, n, uWispAniso);
  // The vector warp scales with the same knob 'wispField' applies internally,
  // so the colour terms below stay consistent with the field itself.
  vec3 warp = wispWarp(p, 0.0, WP) * WP.warp;
  // Two warps, on purpose. 'warp' above follows the selected generator and
  // shapes the *filaments* (which is what "cloud generator" means). The region
  // masks that decide *where each hue is allowed to live* keep the shipped warp
  // (wispParamsDefault() = the old inline constants), so switching generator
  // mode changes the shape of the clouds and not the colour layout. Without
  // this split a mode switch mostly just slides every region window: measured,
  // 'warprot' opened a large crimson patch and 'ridged' a whole blue sheet,
  // which is a palette change wearing a shape change's clothes. At the shipped
  // mode the two warps are the same expression, so the shipped sky is unchanged.
  // (Uniform branch: at the shipped mode the two are the same expression, so
  // the second evaluation — 3 extra fbm(4) per texel over the 4.7 M-texel far
  // bake, measured +2 s of swiftshader bake time — is skipped entirely and only
  // the *other* modes pay for it.)
  #if !defined(BAKE_LAYER) || BAKE_LAYER == 1
  vec3 warpShipped = warp;
  #ifndef WISP_FIXED_DOMAINWARP
  if (WP.mode != WISP_DOMAINWARP) {
    WispParams WPSHIP = wispParamsDefault();
    warpShipped = wispWarp(p, 0.0, WPSHIP) * WPSHIP.warp;
  }
  #endif
  #endif
  // (main field, fine band): the fine band is the smallest-scale term of the
  // same generator, returned together so it is not evaluated twice (it is the
  // old 'fFine', which the near shell uses as a mask).
  vec2 wispBands = wispField2WithWarp(p, wq, warp, WP);
  float wisp = wispBands.x;
  float fFine = wispBands.y;

  // ---- 3. dust extinction ----
  // The photo already carries the real dust lanes, so this is deliberately
  // lighter than before: it roughens the photo's lane boundaries rather than
  // painting new ones over them.
  float dn = 0.55 * ridged4(p * 5.0) + 0.30 * ridged4(p * 11.0) + 0.15 * ridged3(p * 22.0);
  float dust = smoothstep(0.42, 0.80, dn + 0.22 * (wisp - 0.5)) *
    exp(-pow(abs(b) / uDustSigma, 1.3)) * uDustStrength;
  // Blue is extincted hardest, so the lanes read brown/red instead of grey.
  vec3 tau = dust * vec3(0.8, 1.05, 1.5);
  g *= exp(-tau * 0.22);

  #if !defined(BAKE_LAYER) || BAKE_LAYER == 0
  if (uLayer == 0) {
    // ---- far shell: the photo base + dust extinction (+ procedural fallback) ----
    vec3 base = g;
    if (uPhotoMix < 0.5) {
      // Fallback: no texture (missing / timed out / blocked) — the original
      // fully-procedural band, unchanged.
      float clump = 0.30 * fbm6(p * 5.0) + 0.40 * fbm5(p * 14.0) + 0.30 * fbm3(p * 34.0);
      vec3 starCol = mix(vec3(0.50, 0.40, 0.28), vec3(0.98, 0.88, 0.72), bp);
      base = starCol * bp * (0.18 + 0.82 * clump) * uStarBrightness * coreBoost;
      base *= 0.6 + 0.8 * fbm3(p * 45.0);
      base *= exp(-tau);
    }
    // ---- warm dust left in the lanes (iteration 9, finding B5) ----
    // The owner's "a little brown" was only reaching the frame through the
    // photo grade, and too weakly to register. This adds the brown *on the
    // dust mask that produced the extinction above*, so it brightens the dark
    // side of the lanes the photo actually has instead of painting a separate
    // colour layer over them. Gated on three things so it can never become an
    // overall cast or lift the black floor (which iteration 8 protected):
    //   * "lane" — only where the dust mask is actually strong;
    //   * "bp"  — only near the galactic plane, i.e. where dust really is;
    //   * "laneLuma" — only where the graded photo has something there, so
    //     empty dark sky is untouched and the depth cue survives.
    float lane = clamp(dust * 0.6, 0.0, 1.0);
    float laneLuma = smoothstep(0.008, 0.06, dot(g, LUMA));
    base += vec3(1.0, 0.58, 0.26) * lane * laneLuma * uDustWarm *
      (0.25 + 0.75 * bp) * 0.07;
    // Faint blue-white airglow keeps the dark floor from reading as black.
    // Halved in iteration 8 (finding 5): at 0.004/0.006/0.011 the floor sat a
    // visible haze above zero once tone-mapped and weakened the depth cue that
    // the near-black cards depend on. The star field is orders of magnitude
    // brighter than this, so nothing else moves.
    vec3 color = base + vec3(0.0016, 0.0024, 0.0044);
    if (uTonemapped > 0.5) color = pow(aces(color * uExposure), vec3(1.0 / 2.2));
    gl_FragColor = vec4(color, 1.0);
    return;
  }
  #endif

  #if !defined(BAKE_LAYER) || BAKE_LAYER != 0
  // Photo structure drives every mask below: the photo says where the band
  // actually is and how bright it is, the noise only decides the shape.
  float pLum = dot(g, LUMA);
  #if !defined(BAKE_LAYER) || BAKE_LAYER != 3
  // Band-pass residual: the difference between a lightly blurred and a heavily
  // blurred photo sample is the photo's own detail, so colour driven by it
  // shares the photo's spatial spectrum instead of reading as a pasted blob.
  float lumBlur = dot(photo, LUMA);
  float lumDetail = dot(photoDetail, LUMA);
  float relDetail = abs(lumDetail - lumBlur) / max(lumBlur, 0.005);
  float detail = clamp(relDetail * uDetailGain, 0.0, 1.0);

  // ---- photo-driven accent structure (finding 1) ----
  // Real emission is built up *through* the dust lanes and star field, so it
  // inherits their structure and its brightest parts are still textured. The
  // accent therefore rides the photo underneath it:
  //   * structHi multiplies in the band-pass detail signal the bake already
  //     computes, so on a scale finer than the photo the accent can never be
  //     smoother than its surroundings;
  //   * photoScreen is a gentle screen against the photo's local luma — the
  //     band takes more accent than empty sky, but the curve saturates well
  //     before unity, so the accent is *shaped by* the photo instead of laid
  //     over it as flat light.
  float structHi = mix(1.0 - uAccentStruct, 1.0, detail);
  // Iteration 10: the dark-sky floor of this screen term went 0.35 -> 0.45. The
  // same probe that measured the accent blue at a whole-sky peak of 0.047 also
  // showed where it lives: the accents peak where the photo is bright, and at
  // yaw 0 most of the frame is dim (darkPct 78), so this floor is multiplied
  // into almost every accent pixel the owner actually sees. It is a floor, not
  // a boost — the band's screen curve (which saturates toward 1) is unchanged,
  // and the 0.004 lower knee still keeps empty sky at the floor rather than at
  // 1. See the structure floor below for the other half of this pair.
  float photoScreen = mix(0.45, 1.0, smoothstep(0.004, 0.25, pLum));
  // ---- structure floor (iteration 9, finding B3) ----
  // "structHi" guarantees the accent is never smoother *than the photo*, but
  // it bottoms out at 1 - uAccentStruct and cannot help where the photo is
  // itself smooth: the large crimson ellipse at yaw 90 sat on empty dark sky
  // with no internal texture at all and read as a pasted glow, because there
  // was no photo structure for the accent to inherit in the first place. This
  // is that last gap closed: the whole accent is additionally multiplied by a
  // smoothstep of the bake's own band-pass detail, so a region with no local
  // photo structure shows stars only and every structured region (the band,
  // the dust lanes) is untouched.
  float structFloor =
    mix(uStructFloorGain, 1.0, smoothstep(uStructFloorLo, uStructFloorHi, abs(lumDetail - lumBlur)));
  float aMod = structHi * photoScreen * structFloor;

  // Broad presence: colour is no longer starved out of the bright band
  // structure, and a small floor lets some of it sit off the band, so several
  // distinct regions at different longitudes carry colour — without washing
  // the whole sky.
  float presence = 0.12 + 0.88 * smoothstep(0.008, 0.12, pLum);
  float bandBias = 0.30 + 0.70 * bp;
  #endif

  #if !defined(BAKE_LAYER) || BAKE_LAYER == 1
  // ---- the new distribution: falloff from the galactic centre (iter 11) ----
  // Deliverable 2. uBandU is the galactic-centre direction (galactic
  // longitude 0 on the plane — the same axis the coreBoost term uses), so
  // angC is the TRUE angular distance from the centre point, not longitude
  // alone (longitude-only peaks at the poles, which is wrong for a global
  // falloff). patch is low-frequency noise, so far from the centre the mean
  // is low but not zero and occasional bright patches still open — "patches of
  // light areas in the edges, just more infrequent".
  float angC = acos(clamp(dot(dir, uBandU), -1.0, 1.0));
  float centreDecay = exp(-pow(angC / uSpreadSigma, uSpreadPower));
  // Patch texture follows the selected generator, but its frequency/octaves are
  // pinned (see the uWispPatchScale comment): switching mode changes the
  // *texture* of the patches, not where they are allowed to be.
  WispParams WPP = WP;
  WPP.scale = uWispPatchScale;
  WPP.oct = int(uWispPatchOct + 0.5);
  float patchN = smoothstep(uPatchLo, uPatchHi, wispPatch(p, wq, 0.0, WPP));
  float spread = mix(uPatchFloor, 1.0, patchN) *
    (uCentreFloor + (1.0 - uCentreFloor) * centreDecay);

  if (uLayer == 1) {
    // ---- mid shell: all the colour ----
    //
    // Each colour = a low-frequency *region* mask (which longitudes it lives
    // at) × its own thin ridged *filament* texture. The per-colour warp
    // offsets make red, blue and purple interleave and overlap instead of
    // stacking in one place.
    //
    // Iteration 8 raised every mask's base frequency and octave count and
    // narrowed every region window (finding 3): the 2× zoom was already wispy,
    // but the eye reads the *largest* envelope first, and three broad smooth
    // clouds were setting the perceptual signature. The region window now has
    // a sharper knee and the envelope itself is filamentary, so no single-
    // colour cloud grows past the size of the photo's own features and the
    // colours overlap at several scales rather than one shape per hue.
    //
    // Every accent is also multiplied by aMod (photo luma x photo detail)
    // and by the hard luma ceiling below — findings 1 and 5.

    // ---- crimson H-alpha emission (deep red, low blue: see config) ----
    vec3 pR = p * 3.0 + warpShipped * 1.5;
    // Region window: variant A uses the iteration-10 narrow window, variant B
    // removes the mask entirely, variant C (shipped) uses the wide window.
    float rR = fbm5(pR);
    float regionR = 1.0;
    if (uRegionMode < 0.5) regionR = smoothstep(uRegNrCrimson.x, uRegNrCrimson.y, rR);
    else if (uRegionMode > 1.5) regionR = smoothstep(uRegWdCrimson.x, uRegWdCrimson.y, rR);
    float filR = 1.0 - abs(2.0 * fbm5(wq * 3.2 + warp * 2.4) - 1.0);
    float filRf = 1.0 - abs(2.0 * fbm4(wq * 11.0 + warp * 3.4) - 1.0);
    float emR = regionR * (0.20 + 0.52 * filR + 0.28 * filRf);
    // Gate: the old presence x band term in variant A, the new spread in B/C.
    float gateR = mix(presence * (0.4 + 0.6 * bandBias), spread, uSpreadOn);
    float eR = emR * gateR;
    vec3 emission = chromaShape(uAccentCrimson, clamp(eR, 0.0, 1.0)) * eR *
      uEmissionStrength * 1.8 * aMod;
    // A few compact seeded cores give the eye something to land on.
    for (int i = 0; i < 3; i++) {
      float ang = acos(clamp(dot(dir, normalize(uRedDirs[i])), -1.0, 1.0));
      float gg = exp(-pow(ang / uRedRad[i], 2.0)) * (0.1 + 0.9 * wisp);
      emission += chromaShape(uAccentCrimson, gg) * gg * uEmissionStrength *
        1.2 * (0.45 + 0.55 * bandBias) * aMod;
    }
    emission *= exp(-tau * 0.4);

    // ---- blue reflection knots: deeper target hue, its own region domain ----
    // Iteration 10: the region window went 0.54/0.72 -> 0.47/0.64. Blue's
    // whole-sky peak was 0.047 against crimson's 0.74, and the probe showed the
    // cause is not the coefficient but *where* blue is allowed to be: with the
    // old window the mask only opened over ~2% of the sphere, so blue existed
    // as a few isolated specks — invisible in a frame the owner has to read it
    // in. The window is only *opened*, not removed: it still gates blue onto a
    // minority of the sky, the filament terms still cut it into strands, and the
    // per-channel coefficient is left nearly as it was, so this raises coverage
    // rather than laying a wash over the frame.
    vec3 pB = p * 3.2 + vec3(11.0, 5.0, 17.0) + warpShipped.yzx * 1.9;
    float rB = fbm5(pB);
    float regionB = 1.0;
    if (uRegionMode < 0.5) regionB = smoothstep(uRegNrBlue.x, uRegNrBlue.y, rB);
    else if (uRegionMode > 1.5) regionB = smoothstep(uRegWdBlue.x, uRegWdBlue.y, rB);
    float filB = 1.0 - abs(2.0 * fbm5(wq * 3.6 + warp.yzx * 2.8 + 5.0) - 1.0);
    float filBf = 1.0 - abs(2.0 * fbm4(wq * 12.0 + warp.yzx * 3.6 + 2.0) - 1.0);
    // Iteration 10: the filament weights moved from (0.20, 0.52, 0.28) to
    // (0.10, 0.38, 0.52) — i.e. blue's own texture now carries most of its
    // energy *in the fine band*. The first attempt at this rebalance raised
    // blue's strength with the old weights and the frame read pink rather than
    // blue: a broad, smooth blue added on top of the warm band sums to magenta
    // in the overlap, and the measured hue histogram at yaw 0 came back ~36%
    // rose/magenta/purple against 49% warm. Pushing blue's energy into the
    // fine filaments keeps it vivid where it appears (small, textured knots —
    // what a reflection nebula actually looks like) while leaving the broad
    // brush strokes to the red, so the two colours stop summing to pink over
    // whole regions.
    float emB = regionB * (0.10 + 0.38 * filB + 0.52 * filBf);
    float gateB = mix(presence * (0.5 + 0.5 * bandBias), spread, uSpreadOn);
    float eB = emB * gateB;
    vec3 blue = chromaShape(uAccentBlue, clamp(eB, 0.0, 1.0)) * eB *
      uReflectionStrength * 2.2 * aMod;
    for (int i = 0; i < 5; i++) {
      float ang = acos(clamp(dot(dir, normalize(uBlueDirs[i])), -1.0, 1.0));
      float gg = exp(-pow(ang / uBlueRad[i], 2.0)) * (0.15 + 0.85 * wisp);
      blue += chromaShape(uAccentBlue, gg) * gg * uReflectionStrength * 0.9 *
        (0.4 + 0.6 * bandBias) * aMod;
    }
    // Iteration 10: blue is quenched out of the brightest H-alpha cores.
    // Measured before this term existed: with blue and purple raised to be
    // visible at yaw 0, the vivid pixels at yaw 270 came back ~82%
    // rose/magenta/pink and the frame read as a violet sheet over the band --
    // the "bubblegum" read the chromaKnee was written to prevent, in a place
    // the sky did not previously have it. The cause is arithmetic, not taste:
    // blue added on top of a bright warm base sums to magenta, and that is
    // where the brightest base is. Physically a reflection nebula is *not*
    // seen through the brightest H-alpha core either (the emission swamps it),
    // so fading blue out of the core is also the honest picture: blue keeps
    // full strength in the dim and mid energy range (where yaw 0's dark sky
    // needs it to cross the visibility gate at all) and yields the core to the
    // red. Purple still reads where red and blue meet at mid brightness.
    float coreQuench = mix(1.0, 0.30, smoothstep(0.15, 0.55, pLum));
    blue *= exp(-tau * 0.25) * coreQuench;

    // ---- purple veil (a third region + coarse filaments) ----
    // Iteration 10: region window 0.50/0.74 -> 0.45/0.68, for the same reason
    // as blue's (purple's whole-sky peak was 0.10) and with the same restraint:
    // a wider minority region plus the raised purpleVeil, still riding coarse
    // filaments so it reads as haze in the red/blue overlap rather than as a
    // flat violet sheet.
    //
    // Iteration 11: purple and brown keep their iteration-10 band gate and only
    // take the spread where it is *larger* (max), because replacing their gate
    // with the bare spread collapsed them (measured: purple's whole-sphere
    // coverage above 0.002 fell 1.89% -> 0.02%, brown 0.13% -> 0.03%). Those
    // two were never the clustered pair — their old gates already floored at
    // 0.45/0.41 against crimson's 0.07 and blue's 0.078 — so the new
    // distribution is added to them rather than substituted for them.
    vec3 pP = p * 2.4 + vec3(-7.0, 13.0, 3.0) + warpShipped.zxy * 2.2;
    float rP = fbm4(pP);
    float regionP = 1.0;
    if (uRegionMode < 0.5) regionP = smoothstep(uRegNrPurple.x, uRegNrPurple.y, rP);
    else if (uRegionMode > 1.5) regionP = smoothstep(uRegWdPurple.x, uRegWdPurple.y, rP);
    float filP = 1.0 - abs(2.0 * fbm4(wq * 2.2 + warp.zxy * 2.2 - 4.0) - 1.0);
    float emP = regionP * (0.30 + 0.70 * filP);
    float gateP = mix(0.45 + 0.55 * bp, max(0.45 + 0.55 * bp, spread), uSpreadOn);
    vec3 purple = chromaShape(uAccentPurple, emP) * emP * uPurpleVeil * 2.0 *
      gateP * aMod;

    // ---- warm brown dust tint: its own region domain (finding 2) ----
    // Brown used to survive only as speckles on the dust mask. It now has a
    // real coarse region like the other colours, still biased onto the dust
    // lanes so dark dust reads brown rather than grey-violet, which is what
    // earns brown its place in the palette.
    vec3 pW = p * 2.0 + vec3(23.0, -9.0, 31.0) + warpShipped.zxy * 1.6;
    float rW = fbm4(pW);
    float regionW = 1.0;
    if (uRegionMode < 0.5) regionW = smoothstep(uRegNrBrown.x, uRegNrBrown.y, rW);
    else if (uRegionMode > 1.5) regionW = smoothstep(uRegWdBrown.x, uRegWdBrown.y, rW);
    float filW = 1.0 - abs(2.0 * fbm4(wq * 1.9 + warp.zxy * 2.0 + 9.0) - 1.0);
    float gateW = mix(0.4 + 0.6 * bandBias, max(0.4 + 0.6 * bandBias, spread), uSpreadOn);
    vec3 warmBrown = chromaShape(uAccentBrown, regionW) * regionW *
      (0.35 + 0.65 * filW) * uWarmDust * smoothstep(0.30, 0.85, dn) *
      gateW * aMod;

    vec3 color = emission + blue + purple + warmBrown;

    // NOTE (iteration 14): the discrete seeded nebulae are NO LONGER added
    // here. They are not clouds — they are fixed celestial objects — so they
    // are baked into their own layer (uLayer == 4, the 'neb' shell) with no
    // drift, no spin, no wisp warp and no D4 brightness coupling. See the
    // uLayer == 4 branch and SPACE.nebulae. Keeping them in this additive sum
    // was also silently erasing them: where the cloud accent is already at the
    // ceiling the shared min(1, ceil/|color|) renormalises the sum, so an
    // added nebula parallel to the cloud colour cancels to first order — which
    // is exactly the "no contrast on the bright band" the owner reported.

    // A2/B1 energy, before the clamp below: see accent.gain in config.ts.
    color *= uAccentGain;

    // ---- hard ceiling (finding 1) ----
    // A min on the linear luminance, not a tuned coefficient: no combination
    // of strengths, region masks or chroma boosts can push the accent layer
    // toward clip, and the photo's own galactic core — which bakes far above
    // uAccentCeil — always stays the brightest thing in its region.
    float accentLuma = dot(color, LUMA);
    color *= min(1.0, uAccentCeil / max(accentLuma, 1e-5));

    if (uTonemapped > 0.5) color = pow(aces(color * uExposure), vec3(1.0 / 2.2));
    gl_FragColor = vec4(color, 1.0);
    return;
  }
  #endif

  // ---- discrete seeded nebulae: the CELESTIAL layer (iteration 14) ----
  // The owner's correction: the wispy drifting/deforming colour structures are
  // ATMOSPHERIC CLOUDS; the nebulae are CELESTIAL OBJECTS fixed in the sky.
  // Iteration 13 baked them into the mid (colour) shell, so they inherited that
  // shell's drift, its wisp warp and the D4 brightness coupling — they moved
  // with the clouds. They now bake into their own 'neb' shell, whose spec has
  // zero drift and effectively no spin, whose dome runs with uWispAmp 0 and
  // uWispBright 0 (SPACE.wisp.shellAmp.neb = 0), and which sits at the far
  // shell's radius so it shares the photo band's camera-translation parallax.
  // Fixed relative to the stars and the band; it still shares the global rig
  // rotation and the observer's camera sway, which is the observer moving.
  //
  // The aMod gate is kept (photo luma x photo detail x structure floor): it is
  // what stops a feature reading as a pasted glow over smooth photo, exactly as
  // for the clouds. There is no cloud term in this layer, so the shared ceiling
  // no longer renormalises the nebula against a saturated cloud accent — an
  // isolated object keeps its own brightness on the bright band.
  #if !defined(BAKE_LAYER) || BAKE_LAYER == 4
  if (uLayer == 4) {
    vec3 neb = vec3(0.0);
    for (int i = 0; i < NEB_MAX; i++) {
      if (float(i) >= uNebCount) break;
      neb += nebulaFeature(dir, p, i) * aMod;
    }
    neb *= uNebAmp * uAccentGain;
    // Same hard min-on-luma ceiling as the accent: a nebula can never outshine
    // the photo's galactic core or clip.
    float nebLuma = dot(neb, LUMA);
    neb *= min(1.0, uNebCeil / max(nebLuma, 1e-5));
    vec3 color = neb;
    if (uTonemapped > 0.5) color = pow(aces(color * uExposure), vec3(1.0 / 2.2));
    gl_FragColor = vec4(color, 1.0);
    return;
  }
  #endif

  // ---- deep shells: dim, farther sheets *behind* the far (photo) layer ----
  // Iteration 12, deliverable 4 — the owner's "there could be more layers
  // behind it for variation in colour". Layers 3 and 4 are those sheets.
  // Three rules make them read as *behind* rather than as more foreground:
  //   * each is baked at a much lower frequency than the mid layer's filaments
  //     (uDeepScale), so the sheet is larger than anything in front of it — a
  //     nearer cloud is smaller, never larger;
  //   * it is dim and low-contrast with a hard *linear* ceiling (uDeepCeiling),
  //     which keeps it under the far shell's own peaks by construction;
  //   * it is gated by the graded photo's luma where it sits (uDeepMaskLo/Hi),
  //     so it exists only where the sky already has light. That gate is what
  //     protects the black floor: empty dark sky is multiplied to zero.
  #if !defined(BAKE_LAYER) || BAKE_LAYER == 3
  if (uLayer >= 3) {
    vec3 qD = wispDomain(p, uBandU, uBandV, n, uDeepAniso);
    float sheet = wispField(p, qD, 0.0, WP);
    // A coarse second term keeps the sheet off "one smooth pasted blob": same
    // filamentary-lace rule as the front layers, at the deep scale.
    float lace = wispFbm(p * uDeepScale * 2.3 + warp * 0.6, WP);
    float deepMask = smoothstep(uDeepMaskLo, uDeepMaskHi, pLum);
    vec3 deep = uDeepHue * (uDeepGrain + (1.0 - uDeepGrain) * sheet) *
      mix(0.55, 1.0, lace) * deepMask * uDeepStrength;
    // Hard ceiling as a min on linear luminance: no combination of knobs can
    // make a deep sheet outshine the band or lift the floor.
    float dl = dot(deep, LUMA);
    deep *= min(1.0, uDeepCeiling / max(dl, 1e-5));
    vec3 color = deep;
    if (uTonemapped > 0.5) color = pow(aces(color * uExposure), vec3(1.0 / 2.2));
    gl_FragColor = vec4(color, 1.0);
    return;
  }
  #endif

  // ---- near shell: sparse foreground cirrus / filament wisps (iterator 9) ----
  // This is the closest layer, so the owner's own model of depth applies here
  // and *only* here: a nearer cloud is bigger, more spread out, darker and
  // more transparent than the far colour, never a brighter grey. (A2/B2)
  // Three changes against the old achromatic "smoke" sheet:
  //   * the hue mix is pushed to the warm end, so the layer is amber at every
  //     blend point and cannot read grey;
  //   * the same photo band-pass the accents ride now modulates its
  //     brightness, so it inherits the photo's grain instead of sitting on
  //     top of it as smooth low-frequency smoke — this was the one layer that
  //     never got the photo-structure treatment the accents got;
  //   * its strength is cut and its cell size raised (p * 5.0, from 6.0), so
  //     each veil is larger, fainter and reads as *in front of* the band
  //     rather than as another band feature.
  #if !defined(BAKE_LAYER) || BAKE_LAYER == 2
  vec3 pN = p * 5.0 + warp * 2.6;
  float cN = smoothstep(0.60, 0.96, fbm4(pN)) * (0.35 + 0.65 * fFine);
  // "detail" is the photo's relative band-pass, so 0 means "smooth photo
  // here" — exactly where the old sheet read as pasted-on procedural smoke.
  float nGrain = mix(1.0 - uNearGrain, 1.0, detail);
  vec3 cirrus = mix(vec3(0.60, 0.72, 1.0), vec3(1.0, 0.82, 0.62), uNearWarm) *
    cN * uNearCirrus * (0.35 + 0.65 * bandBias) * nGrain;
  vec3 color = cirrus;
  if (uTonemapped > 0.5) color = pow(aces(color * uExposure), vec3(1.0 / 2.2));
  gl_FragColor = vec4(color, 1.0);
  #endif
  #endif
}
`,a2=`
varying vec3 vDir;
void main() {
  // Object space, so rotating the mesh rotates the sampled sky.
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,r2=`
varying vec3 vDir;

uniform sampler2D uSky;
/** Per-shell uv drift, in equirect uv units (one texture fetch per pixel). */
uniform vec2 uOffset;

// ---- foreground dust extinction (iteration 19, deliverable D1) ----
// Every other shell is purely additive, so nothing can ever be *in front of* the
// band: an additive layer is a wash over it. This term is the one exception —
// the shell named by SPACE.occlusion.layer subtracts a density of its own cloud
// field from the linear sum already in the target, which is what lets dark dust
// cross the band the way it does in a real wide-field photo.
// uOcclGain is 0 for every other shell (and for SPACE.occlusion.enabled =
// false), and 's - 0.0 * ...' is exactly 's', so a disabled occluder is the
// pre-change frame bit-for-bit.
uniform float uOcclGain;
uniform float uOcclLo;
uniform float uOcclHi;
uniform float uOcclPower;
uniform float uOcclBandSigma;
uniform float uOcclOffBand;
/** The band's own normal, for the crossed-band envelope below. */
uniform vec3 uBandN;

// ---- motion in the SHAPE (iteration 12, see distort.ts) ----
// The sky is baked once and its noise has no time term, so the shape can only
// deform if the *sampling coordinate* moves. These uniforms drive that: a small
// precomputed noise atlas (uWisp) gives the displacement, two taps per pixel,
// and 'uWispTime' advances the clock. 'uWispAmp' 0 disables the whole block, so
// reduced motion costs nothing and is provably frozen.
uniform sampler2D uWisp;
uniform float uWispAmp;
// The perf1 motion damper (see wispDampGain in distort.ts): the deformation's
// displacement magnitude is compressed above 'uWispDampKnee', bounded by
// knee + uWispDampRange. The FIELD is untouched and the quiet part of it moves
// exactly as far as before — this bounds the fast tail that reads as tearing.
// 0 for either value skips the whole thing, so a param-less load with the
// shipped values is the only path that pays for it (one length() per shell).
uniform float uWispDampKnee;
uniform float uWispDampRange;
uniform float uWispAtlasScale;
// The two parts of the sampling-coordinate walk (iteration 18): walk * loop
// is a whole number of atlas tiles, shear is the rate-modulated part's
// amplitude. See WISP_SAMPLE_GLSL for why the split is what makes the loop
// exact while keeping the per-pixel activity rate.
uniform vec2 uWispWalk;
uniform vec2 uWispShear;
uniform float uWispTime;
/** Loop period T, seconds: the envelope of the non-rigid part closes on it. */
uniform float uWispPeriod;
// Luminance response to the shape deformation (iteration 13, deliverable 4).
// 0 disables it, so reduced motion ('uWispAmp' 0 and this 0) is provably frozen.
uniform float uWispBright;
/** 0 = atlas (shipped, 2 taps); 1 = per-fragment fbm (the measured alternative). */
uniform float uWispSource;
uniform float uWispDirectOct;

${Mx}
${vA}

const float PI = 3.14159265359;
const float TAU = 6.28318530718;

void main() {
  vec3 dir = normalize(vDir);
  float lon = atan(dir.z, dir.x);
  float lat = asin(clamp(dir.y, -1.0, 1.0));

  // Luminance response to the deformation (1 = unchanged). Stays 1 whenever the
  // shape is static, so a frozen frame is the undistorted *and* unmodulated
  // sample bit-for-bit.
  float bright = 1.0;

  // The band's galactic-latitude envelope, the same analytic Gaussian the bake
  // uses for 'bp' (see BAKE_FRAG). Evaluated on the *incoming* direction, before
  // this shell's own warp and drift, so it tracks where the band actually is
  // instead of where this shell's sample of it has been shifted to. It is only
  // ever used to weight the extinction, so its exact phase does not matter.
  float occBand = exp(
    -pow(abs(asin(clamp(dot(dir, normalize(uBandN)), -1.0, 1.0))) /
           uOcclBandSigma, 2.0));

  // 'uWispTime > 0.0' is not an optimisation detail, it is the *guarantee*: the
  // distortion is defined as "now minus t = 0", so at t = 0 it is exactly the
  // unwarped sample and the block is skipped — a '?skyT=0' frame is then
  // byte-identical to the pre-iteration-12 bake instead of differing in the last
  // bit of a re-normalised direction vector. Reduced motion (amp 0) skips it
  // too, so the frozen frame costs nothing.
  if (uWispAmp > 0.0 && uWispTime > 0.0) {
    // The distortion is computed in the shell's own equirect uv, which is the
    // same parametrisation a text plane uses — one operation, two callers.
    vec2 uv0 = vec2(lon / TAU + 0.5, 0.5 - lat / PI);
    vec2 off;
    float gain = 0.0;
    if (uWispSource < 0.5) {
      vec3 og = wispSample(uWisp, uv0, uWispTime, uWispAtlasScale, uWispWalk,
                           uWispShear, uWispPeriod, uWispAmp,
                           uWispDampKnee, uWispDampRange);
      off = og.xy;
      gain = og.z;
    } else {
      // ?wispSource=direct: the same displacement contract, evaluated as
      // fbm(now) - fbm(at t = 0) per fragment instead of read from the atlas.
      // Kept in the build so the "texture vs evaluate" decision is a
      // measurement on one build, not a claim (see the report's frame times).
      //
      // The perf1 damper is NOT applied here: it is calibrated in the atlas'
      // own 'raw' units (knee 0.12 = the field's p10), and this path's
      // displacement comes from an fbm difference with a different magnitude,
      // so the same knee would mean something else. This path is debug-only
      // ('?wispSource=direct'); the shipped mode is 'domainwarp' on the atlas,
      // which is damped. Retuning the damper against this field would need its
      // own measurement, not a borrowed number.
      int oct = int(uWispDirectOct + 0.5);
      vec3 q = vec3(uv0, 0.0) * uWispAtlasScale * 6.0;
      vec3 axis = vec3(0.37, 0.11, 0.29) * (uWispTime * 0.02);
      off = vec2(fbm(q + axis, oct) - fbm(q, oct),
                 fbm(q + axis + 5.0, oct) - fbm(q + 5.0, oct)) *
        (2.0 * uWispAmp);
      gain = (fbm(q + axis + 9.0, oct) - fbm(q + 9.0, oct)) * 2.0;
    }
    // uv offset -> direction offset. du is a longitude move (full TAU of
    // longitude) and dv a latitude move (PI), so the angular displacement is
    // isotropic on the sphere rather than stretched at high latitude.
    vec3 east = normalize(vec3(-dir.z, 0.0, dir.x));
    vec3 north = cross(east, dir);
    dir = normalize(dir + east * (off.x * TAU * cos(lat)) +
                          north * (-off.y * PI));
    lon = atan(dir.z, dir.x);
    lat = asin(clamp(dir.y, -1.0, 1.0));
    bright = 1.0 + uWispBright * gain;
  }

  vec2 uv = vec2(lon / TAU + 0.5, 0.5 - lat / PI) + uOffset;

  // Pure linear sample. Exposure / ACES / dither happen once, in the sky
  // compositor, so the three shells are summed in linear space before being
  // tone-mapped — exactly the single-bake look, not three tone-mapped layers
  // added together (which blows out every bright region).
  vec3 s = texture2D(uSky, uv).rgb * bright;

  // ---- foreground dust extinction (iteration 19, deliverable D1) ----
  // The shell's own cloud density, windowed out of its baked luma, subtracts
  // from what is already under it (the photo band, the deep sheets, the mid
  // colour). See SPACE.occlusion for why the window sits far below the
  // field's display floor and why the crossing is weighted by the band
  // envelope. The compositor clamps the summed radiance at zero, so this can
  // darken the band towards black but never past it.
  float occDens = smoothstep(uOcclLo, uOcclHi, dot(s, vec3(0.2126, 0.7152, 0.0722)));
  occDens = pow(occDens, uOcclPower);
  float occ = uOcclGain * occDens * mix(uOcclOffBand, 1.0, occBand);
  gl_FragColor = vec4(s - occ, 1.0);
}
`,s2=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,o2=`
varying vec2 vUv;

uniform sampler2D uSky;
uniform float uExposure;
uniform float uTonemapped;
uniform float uDitherTime;
// 0 = no dither (iteration-13 attribution switch '?skyNoDither').
uniform float uDitherOn;

${Ex}

void main() {
  // 'max(c, 0.0)': the foreground-dust shell (deliverable D1) is the only term
  // in the sum that can subtract, and ACES maps a *negative* radiance to a
  // bright value, so the sum is clamped before the tone-map. For every
  // non-negative sum (i.e. every frame without the occluder) this is exactly
  // the previous value.
  vec3 c = max(texture2D(uSky, vUv).rgb, 0.0);
  if (uTonemapped < 0.5) {
    c = pow(aces(c * uExposure), vec3(1.0 / 2.2));
  }
  c += dither(vUv, uDitherTime) * uDitherOn;
  gl_FragColor = vec4(c, 1.0);
}
`;let Jc=null,pd=null;function l2(s){return new Promise(e=>{let i=!1;const r=c=>{if(i){c==null||c.dispose();return}if(i=!0,clearTimeout(l),!c){e(null);return}c.colorSpace=Mi,c.wrapS=fr,c.wrapT=Ki,c.minFilter=bn,c.magFilter=bn,c.generateMipmaps=!1,c.needsUpdate=!0,e(c)},l=setTimeout(()=>r(null),s.photo.timeoutMs);new wM().load(s.photo.url,c=>r(c),void 0,()=>r(null))})}function wx(s){return pd?Promise.resolve(pd):(Jc||(Jc=l2(s).then(e=>(e?pd=e:Jc=null,e))),Jc)}function T_(){const s=new Ep(new Uint8Array([0,0,0,255]),1,1);return s.needsUpdate=!0,s}function c2(s){const e={};for(const[i,r]of Object.entries(mA(s)))e[i]={value:r};return e}async function u2(s,e){var Ji,Da;const i=xx()??e.seed,r=yx(),l=bu(ll(i)),c=Rp(e.bandNormal),f=EA()??2,h=LA({...e.wisp.params}),p=NA(),m=UA(),g=e.loop.periodSec,_=p.drift??[e.wisp.loopWalkTiles[0]/g,e.wisp.loopWalkTiles[1]/g],v=e.wisp.shear,b=p.amp??e.wisp.amp,M=RA()??e.wisp.brightAmp,E=CA(),S=E.off?0:E.knee??e.wisp.dampKnee,x=E.off?0:E.range??e.wisp.dampRange,P=AA(),D=P.amp??e.nebulae.amp,L=Sx(),k=YA(L,s),H=performance.now(),B=xA(e.wisp.atlas),Y=performance.now()-H,C=new Ep(B.data,B.width,B.height);C.wrapS=fr,C.wrapT=fr,C.minFilter=bn,C.magFilter=bn,C.generateMipmaps=!1,C.needsUpdate=!0;const T=[],F=[],ae=(Te,Je,at)=>{for(let vt=0;vt<Te.total;vt++){const Dt=vt<Te.onBand;Je.push(Dt?Dp(l,c,Te.latSigma):mu(l));const $e=Dt?Te.radiusBand:Te.radiusField;at.push(Gn(l,$e[0],$e[1]))}};ae(e.accent.cores.blue,T,F);const Q=[],ie=[];ae(e.accent.cores.red,Q,ie);const te=ll(i),U=new ne(te%512*.137,(te>>>9)%512*.211,(te>>>18)%512*.173),z=[],W=[],ge=[],de=[],N=[],J=[],pe=[],V=[],q=e.nebulae.shape;for(const Te of e.nebulae.features){const Je=Te.glat*Math.PI/180,at=Te.glon*Math.PI/180,vt=Cp(c,Je,at);z.push(vt),W.push(new Ot(Te.radius*Math.PI/180,Te.type,Te.gain,Te.fil));const Dt=e.accent[Te.hue];if("sat"in Te){const ni=Te.sat,R=.2126*Dt[0]+.7152*Dt[1]+.0722*Dt[2];ge.push(new ne(R+(Dt[0]-R)*ni,R+(Dt[1]-R)*ni,R+(Dt[2]-R)*ni))}else ge.push(new ne(Dt[0],Dt[1],Dt[2]));const $e=Math.abs(vt.y)>.99?new ne(1,0,0):new ne(0,1,0),ei=new ne().crossVectors(vt,$e).normalize(),ti=new ne().crossVectors(vt,ei),zn=new ne().copy(c.u).multiplyScalar(-Math.sin(at)).addScaledVector(c.v,Math.cos(at)),di=Te.rot===null?Math.atan2(zn.dot(ti),zn.dot(ei)):Te.rot*Math.PI/180;de.push(new Ot(Te.aspect,di,Te.asym,Te.asymPhase*Math.PI/180)),N.push(new Ot(Te.dust,q.dustFreq,0,0)),J.push(new Ot(Te.tex.filMul,Te.tex.clumpMul,Te.tex.ridge2Mul,Te.tex.smooth)),pe.push(new Ot(Te.edge.amp,Te.edge.dirDeg*Math.PI/180,Te.edge.softDeg*Math.PI/180,0)),V.push(new Ot(q.arcRimR,q.arcRimW,q.arcBreakDeg*Math.PI/360,q.arcBreakCenterDeg*Math.PI/180))}const me=8;for(;z.length<me;)z.push(z[z.length-1].clone()),W.push(new Ot(.01,0,0,1)),ge.push(new ne(0,0,0)),de.push(new Ot(1,0,0,0)),N.push(new Ot(0,0,0,0)),J.push(new Ot(1,1,1,0)),pe.push(new Ot(0,0,0,0)),V.push(new Ot(.78,.26,0,0));const ve=await wx(e),Ae=ve?null:T_(),Re={uLayer:{value:0},uBandN:{value:c.n.clone()},uBandU:{value:c.u.clone()},uBandV:{value:c.v.clone()},uBlueDirs:{value:T},uBlueRad:{value:F},uRedDirs:{value:Q},uRedRad:{value:ie},uNoiseOffset:{value:U},uNebDir:{value:z},uNebGeom:{value:W},uNebHue:{value:ge},uNebAux:{value:de},uNebDust:{value:N},uNebTex:{value:J},uNebEdge:{value:pe},uNebRim:{value:V},uNebArcWVar:{value:q.arcWVar},uNebArcRVar:{value:q.arcRVar},uNebArcBreakSoft:{value:q.arcBreakSoftDeg*Math.PI/180},uNebSilFreq:{value:q.silFreq},uNebSilAmp:{value:q.silAmp},uNebSilFreq2:{value:q.silFreq2},uNebSilAmp2:{value:q.silAmp2},uNebTendrilAmp:{value:q.tendrilAmp},uNebClumpScale:{value:q.clumpScale},uNebClumpAmp:{value:q.clumpAmp},uNebRidge2Scale:{value:q.ridge2Scale},uNebRidge2Amp:{value:q.ridge2Amp},uNebLumpScale:{value:q.lumpScale},uNebLumpAmp:{value:q.lumpAmp},uNebTexFloor:{value:q.texFloor},uNebCount:{value:P.on?Math.min(e.nebulae.features.length,me):0},uNebAmp:{value:P.on?D:0},uNebCeil:{value:e.nebulae.ceiling},uBandSigma:{value:e.bandSigma},uDustSigma:{value:e.dustSigma},uDustStrength:{value:e.dustStrength},uStarBrightness:{value:e.starBrightness},uEmissionStrength:{value:e.emissionStrength},uReflectionStrength:{value:e.reflectionStrength},uPurpleVeil:{value:e.purpleVeil},uCoreBoost:{value:e.galacticCoreBoost},uWarmDust:{value:e.warmDust},uAccentCrimson:{value:new ne(...e.accent.crimson)},uAccentBlue:{value:new ne(...e.accent.blue)},uAccentPurple:{value:new ne(...e.accent.purple)},uAccentBrown:{value:new ne(...e.accent.brown)},uAccentCeil:{value:e.accent.ceiling},uChromaBoost:{value:e.accent.chromaBoost},uChromaKnee:{value:e.accent.chromaKnee},uAccentStruct:{value:e.accent.structure},uAccentGain:{value:e.accent.gain},uRegionMode:{value:f},uSpreadOn:{value:f===0?0:1},uRegNrCrimson:{value:new Rt(...e.accent.regionNarrow.crimson)},uRegNrBlue:{value:new Rt(...e.accent.regionNarrow.blue)},uRegNrPurple:{value:new Rt(...e.accent.regionNarrow.purple)},uRegNrBrown:{value:new Rt(...e.accent.regionNarrow.brown)},uRegWdCrimson:{value:new Rt(...e.accent.regionWide.crimson)},uRegWdBlue:{value:new Rt(...e.accent.regionWide.blue)},uRegWdPurple:{value:new Rt(...e.accent.regionWide.purple)},uRegWdBrown:{value:new Rt(...e.accent.regionWide.brown)},uSpreadSigma:{value:e.accent.spread.sigma},uSpreadPower:{value:e.accent.spread.power},uCentreFloor:{value:e.accent.spread.centreFloor},uPatchFloor:{value:e.accent.spread.patchFloor},uPatchLo:{value:e.accent.spread.patchLo},uPatchHi:{value:e.accent.spread.patchHi},uPatchFreq:{value:e.accent.spread.patchFreq},uNearCirrus:{value:e.nearCirrus},uNearWarm:{value:e.nearWarm},uNearGrain:{value:e.nearGrain},uDustWarm:{value:e.photo.dustWarm},uStructFloorGain:{value:e.accent.structureFloor.gain},uStructFloorLo:{value:e.accent.structureFloor.lo},uStructFloorHi:{value:e.accent.structureFloor.hi},uExposure:{value:e.exposure},uTonemapped:{value:0},uPhoto:{value:ve??Ae},uPhotoN:{value:new ne(e.photo.normal[0],e.photo.normal[1],e.photo.normal[2]).normalize()},uPhotoYaw:{value:e.photo.yaw*Math.PI/180},uPhotoMix:{value:ve&&!r.photo?e.photo.mix:0},uPhotoTint:{value:new ne(e.photo.grade.tint[0],e.photo.grade.tint[1],e.photo.grade.tint[2])},uPhotoGrade:{value:new Ot(e.photo.grade.black,e.photo.grade.gamma,e.photo.grade.gain,e.photo.grade.shoulder)},uPhotoWarm:{value:e.photo.grade.warm},uPhotoGlow:{value:e.photo.grade.glow},uPhotoTexel:{value:new Rt(1/(((Ji=ve==null?void 0:ve.image)==null?void 0:Ji.width)??3072),1/(((Da=ve==null?void 0:ve.image)==null?void 0:Da.height)??1536))},uDetailGain:{value:e.photo.detailGain},...c2(h),uWispAniso:{value:new ne(...e.wisp.aniso)},uWispPatchScale:{value:e.accent.spread.patchFreq},uWispPatchOct:{value:4},uDeepHue:{value:new ne(0,0,0)},uDeepStrength:{value:0},uDeepScale:{value:1},uDeepAniso:{value:new ne(1,1,1)},uDeepMaskLo:{value:0},uDeepMaskHi:{value:1},uDeepGrain:{value:0},uDeepCeiling:{value:e.deep.ceiling}},Ge=new Dn;Ge.setAttribute("position",new Cn([-1,-1,0,3,-1,0,-1,3,0],3)),Ge.setAttribute("uv",new Cn([0,0,2,0,0,2],2));const xt=h.mode==="domainwarp"&&h.oct===4,dt=[null,null,null,null,null],tt=Te=>{const Je=Te===0?0:Te===1?1:Te===4?4:Te>=3?3:2;let at=dt[Je];if(!at){const vt=`#define BAKE_LAYER ${Je}
`+(xt?`#define WISP_FIXED_DOMAINWARP 1
`:"");at=new Qn({uniforms:Re,vertexShader:i2,fragmentShader:vt+w_,depthTest:!1,depthWrite:!1}),dt[Je]=at}return at},I=new Kn(Ge,new Mp);I.frustumCulled=!1;const Tt=new Gr;Tt.add(I);const nt=new pu(-1,1,1,-1,0,1),rt=(Te,Je,at)=>new Zi(Te,Je,{type:at,format:Zn,minFilter:bn,magFilter:bn,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1}),je=Te=>{Te&&(Re.uDeepHue.value.set(...Te.hue),Re.uDeepStrength.value=Te.strength,Re.uDeepScale.value=Te.scale,Re.uDeepAniso.value.set(...Te.aniso),Re.uDeepMaskLo.value=Te.maskLo,Re.uDeepMaskHi.value=Te.maskHi,Re.uDeepGrain.value=Te.grain)},_t=(Te,Je,at,vt,Dt=null)=>{Re.uLayer.value=Te,je(Dt),I.material=tt(Te);const $e=rt(Je,at,vt);return s.setRenderTarget($e),s.render(Tt,nt),s.setRenderTarget(null),$e.texture.wrapS=fr,$e.texture.wrapT=Ki,$e},Ze=DA()??e.deep.enabled,O=[{name:"far",spec:e.shells.far,layer:0,deep:null},...(Ze?e.deep.layers:[]).map((Te,Je)=>({name:Te.name,spec:Te,layer:3+Je,deep:Te})),{name:"mid",spec:e.shells.mid,layer:1,deep:null},{name:"near",spec:e.shells.near,layer:2,deep:null},{name:"neb",spec:e.shells.neb,layer:4,deep:null}],w=s.getContext();for(;w.getError()!==w.NO_ERROR;);const X=Te=>Math.max(8,2*Math.round(Te*k.bakeScale/2)),re=performance.now();let ue=!1,_e=dr;const Ne=O[0],Ue=Math.max(8,Math.round(X(Ne.spec.bake.w)/yn.bake.placeholderDiv)),Fe=Math.max(8,Math.round(X(Ne.spec.bake.h)/yn.bake.placeholderDiv));let ut;for(;ut=_t(Ne.layer,Ue,Fe,_e,Ne.deep),w.getError()!==w.NO_ERROR;){if(ut.dispose(),ue)throw new Error("sky bake failed: no usable render target");ue=!0,_e=hi,Re.uTonemapped.value=1}ut.texture.name="sky-bake-far-placeholder";const we=performance.now()-re,Oe=T_();let Ve=-1,ze=-1,Pe=null;if(MA()&&!ue){const Te=se=>{Re.uLayer.value=se,I.material=tt(se);const He=rt(512,256,hi);s.setRenderTarget(He),s.render(Tt,nt),s.setRenderTarget(null);const ke=new Uint8Array(512*256*4);s.readRenderTargetPixels(He,0,0,512,256,ke),He.dispose();let We=0;for(let ht=0;ht<ke.length;ht+=4){const pt=(.2126*ke[ht]+.7152*ke[ht+1]+.0722*ke[ht+2])/255;pt>We&&(We=pt)}return We};Ve=Te(1),ze=Te(0),Re.uLayer.value=0;const Je=Yi*lu,at=Is*cu,vt={...Re,uProbeRect:{value:new Ot(-1,-1,1,1)},uProbeUv:{value:new Ot(0,0,1,1)}},Dt=new Qn({uniforms:vt,vertexShader:jA,fragmentShader:w_,depthTest:!1,depthWrite:!1}),$e=new Dn;$e.setAttribute("position",new Cn([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),$e.setAttribute("uv",new Cn([0,0,1,0,1,1,0,1],2)),$e.setIndex([0,1,2,0,2,3]);const ei=new Kn($e,Dt);ei.frustumCulled=!1;const ti=new Gr;ti.add(ei);const zn=vt.uProbeRect.value,di=vt.uProbeUv.value,ni={uEmissionStrength:e.emissionStrength,uReflectionStrength:e.reflectionStrength,uPurpleVeil:e.purpleVeil,uWarmDust:e.warmDust},R=rt(Je,at,hi),$=s.autoClear;s.autoClear=!1;for(let se=0;se<gu.length;se++){const K=gu[se],Ce=se%Yi,He=Math.floor(se/Yi);zn.set(2*Ce/Yi-1,2*He/Is-1,2*(Ce+1)/Yi-1,2*(He+1)/Is-1),di.set(Ce/Yi,He/Is,(Ce+1)/Yi,(He+1)/Is);for(const[ke,We]of Object.entries(ni))Re[ke].value=We;for(const[ke,We]of Object.entries(K.overrides))Re[ke].value=We;Re.uLayer.value=K.layer,s.setRenderTarget(R),s.render(ti,nt)}s.autoClear=$,s.setRenderTarget(null);for(const[se,K]of Object.entries(ni))Re[se].value=K;Re.uDustWarm.value=e.photo.dustWarm;const fe=new Uint8Array(Je*at*4);if(s.readRenderTargetPixels(R,0,0,Je,at,fe),R.dispose(),new URLSearchParams(window.location.search).has("skyDump")){let se="";for(let K=0;K<fe.length;K+=8192)se+=String.fromCharCode.apply(null,Array.from(fe.subarray(K,K+8192)));window.__skyProbeAtlas={w:Je,h:at,data:btoa(se)}}$e.dispose(),Dt.dispose(),Pe=$A(fe),Re.uLayer.value=0}w.finish();const Ke=O.map((Te,Je)=>{const at=new wp(Te.spec.radius,48,32),vt=Te.name!=="far",Dt=b*e.wisp.shellAmp[Te.name],$e=e.occlusion,ei=$e.enabled&&Te.name===$e.layer?$e.gain:0,ti=new Qn({uniforms:{uSky:{value:Je===0?ut.texture:Oe},uOffset:{value:new Rt(0,0)},uOcclGain:{value:ei},uOcclLo:{value:$e.lo},uOcclHi:{value:$e.hi},uOcclPower:{value:$e.power},uOcclBandSigma:{value:$e.bandSigma},uOcclOffBand:{value:$e.offBand},uBandN:Re.uBandN,uWisp:{value:C},uWispAmp:{value:Dt},uWispBrightBase:{value:M*e.wisp.shellAmp[Te.name]},uWispAtlasScale:{value:e.wisp.scale},uWispWalk:{value:new Rt(_[0],_[1])},uWispShear:{value:new Rt(v[0],v[1])},uWispTime:{value:0},uWispPeriod:{value:g},uWispBright:{value:0},uWispDampKnee:{value:S},uWispDampRange:{value:x},uWispSource:{value:m==="direct"?1:0},uWispDirectOct:{value:e.wisp.directOct}},vertexShader:a2,fragmentShader:r2,side:Jn,depthWrite:!1,depthTest:!1,transparent:vt,blending:vt?qs:Vr}),zn=new Kn(at,ti);return zn.renderOrder=Je,{name:Te.name,mesh:zn,spec:Te.spec}}),gt=TA();if(gt)for(const Te of Ke)Te.mesh.visible=gt.includes(Te.name);const yt=new Dn;yt.setAttribute("position",new Cn([-1,-1,0,3,-1,0,-1,3,0],3)),yt.setAttribute("uv",new Cn([0,0,2,0,0,2],2));const Z=new Qn({uniforms:{uSky:{value:null},uExposure:{value:e.exposure},uTonemapped:{value:ue?1:0},uDitherTime:{value:0},uDitherOn:{value:r.dither?0:1}},vertexShader:s2,fragmentShader:o2,depthTest:!1,depthWrite:!1}),Be=new Kn(yt,Z);Be.frustumCulled=!1;const xe=new Gr;xe.add(Be);const Se=new pu(-1,1,1,-1,0,1),Le=new Zi(1,1,{type:ue?hi:dr,format:Zn,minFilter:bn,magFilter:bn,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1});Le.texture.name="sky-composite",Z.uniforms.uSky.value=Le.texture;let Ie=k.skyScale,De=1;const st={scene:xe,camera:Se,target:Le,setSize(Te,Je,at){const vt=wA()??k.skyDprCap,Dt=Math.min(k.skyScale*De,vt/Math.max(at,.001));Ie=Dt,Le.setSize(Math.max(1,Math.round(Te*Dt)),Math.max(1,Math.round(Je*Dt)))},get skyScaleUsed(){return Ie},setQuality(Te){De=Math.min(1,Math.max(.25,Te))},dispose(){yt.dispose(),Z.dispose(),Le.dispose()}},ot=O.map((Te,Je)=>{const at=X(Te.spec.bake.w),vt=X(Te.spec.bake.h),Dt=Ke[Je].mesh.material.uniforms.uSky;return{name:Te.name,layer:Te.layer,deep:Te.deep,w:at,h:vt,tex:null,uSky:Dt,rowsDone:0,bandRows:Math.max(2,Math.floor(yn.bake.bandTexels/Math.max(1,at)))}});let Ye=0;if(new URLSearchParams(location.search).get("skyPrecomputed")!=="0")try{const Te=await n2("sky");for(let Je=ot.length-1;Je>=0;Je--){const at=Te.get(ot[Je].name);at&&(ot[Je].uSky.value=at,ot.splice(Je,1),Ye++)}}catch(Te){console.warn("[sky] precomputed sky unavailable; using the procedural bake",Te)}if(ot.length>0){const Te=new Set;for(const at of ot)Te.add(at.layer);const Je=new Gr;for(const at of Te){const vt=new Kn(Ge,tt(at));vt.frustumCulled=!1,Je.add(vt)}s.compileAsync(Je,nt)}let it=0,Ct=0,nn=0,hn=!1;const Un=2,Qi=(Te=yn.bake.frameBudgetMs)=>{if(ot.length===0)return 0;const Je=Math.max(0,Te),at=performance.now();let vt=0;const Dt=s.autoClear;s.autoClear=!1;try{for(;ot.length>0&&vt<Un&&performance.now()-at<Je;){const $e=ot[0],ei=performance.now();nn===0&&(nn=ei),$e.tex||($e.tex=rt($e.w,$e.h,_e),$e.tex.texture.name=`sky-bake-${$e.name}`,s.setRenderTarget($e.tex),s.clear(!0,!1,!1));const ti=Math.min($e.bandRows,$e.h-$e.rowsDone);$e.tex.scissor.set(0,$e.h-$e.rowsDone-ti,$e.w,ti),$e.tex.scissorTest=!0,Re.uLayer.value=$e.layer,je($e.deep),I.material=tt($e.layer),s.setRenderTarget($e.tex),s.render(Tt,nt),$e.tex.scissorTest=!1,vt+=1,$e.rowsDone+=ti;const zn=performance.now()-ei;if(it+=zn,$e.rowsDone>=$e.h)$e.uSky.value=$e.tex.texture,$e.name==="far"&&(hn=!0,ut.dispose()),ot.shift(),ot.length===0&&(Ct=performance.now()-nn);else if(zn>.01){const di=Math.max(1,Je*.5),ni=Math.round($e.bandRows*di/zn);$e.bandRows=Math.max(2,Math.min($e.h,Math.min(ni,$e.bandRows*2)))}}}finally{s.autoClear=Dt,s.setRenderTarget(null)}return vt};return{shells:Ke,compositor:st,bakeMs:we,accentPeakLuma:Ve,photoPeakLuma:ze,photoMix:Re.uPhotoMix.value,tonemapped:ue,probe:Pe,wisp:h,wispAmp:b,wispDampKnee:S,wispDampRange:x,wispBrightAmp:M,shellNames:O.map(Te=>Te.name),device:k,pumpBake:Qi,get pendingBakes(){return ot.length},get farBaked(){return hn},get bakeGpuMs(){return it},get bakeWallMs(){return Ct},wispAtlasMs:Y,wispUniforms:Ke.map(Te=>{const Je=Te.mesh.material.uniforms;return{name:Te.name,amp:Je.uWispAmp,time:Je.uWispTime,baseAmp:Je.uWispAmp.value,bright:Je.uWispBright,baseBright:Je.uWispBrightBase.value}}),dispose(){var Te;for(const Je of Ke)Je.mesh.geometry.dispose(),Je.mesh.material.dispose();C.dispose();for(const Je of ot)(Te=Je.tex)==null||Te.dispose();ut.dispose(),Oe.dispose(),st.dispose(),Ge.dispose();for(const Je of dt)Je==null||Je.dispose();Ae==null||Ae.dispose()}}}const f2=1e3,h2=4e4;function md(s){return Math.min(255,Math.max(0,s))/255}function d2(s){if(!Number.isFinite(s)||s<=0)return[0,0,0];const i=Math.min(h2,Math.max(f2,s))/100,r=i<=66?255:329.698727446*Math.pow(i-60,-.1332047592),l=i<=66?99.4708025861*Math.log(i)-161.1195681661:288.1221695283*Math.pow(i-60,-.0755148492),c=i>=66?255:i<=19?0:138.5177312231*Math.log(i-10)-305.0447927307;return[md(r),md(l),md(c)]}function Tx(s){const[e,i,r]=d2(s),l=.2126*e+.7152*i+.0722*r;return l<=0?[1,1,1]:[e/l,i/l,r/l]}function gd(s){return Math.pow(10,-.4*s)}const Sa=[.2126,.7152,.0722];function Ax(s,e){const i=Math.max(1,Math.round(s*e));return 2*Math.PI*i/e}const p2=`
attribute float size;
attribute float phase;
attribute float speed;
attribute float amp;
attribute float alpha;
attribute vec3 color;

uniform float uTime;
uniform float uPR;
uniform float uBrightness;
/** Minimum point-sprite QUAD size in device px (see FIELD_FRAG). */
uniform float uMinQuadPx;

varying vec3 vColor;
varying float vAlpha;
/** Baked brightness without twinkle — gates the halo so it never flickers. */
varying float vBase;
/** The sprite quad actually rasterised, device px (fragment-side profile unit). */
varying float vQuadPx;
/** The *wanted* sprite diameter, device px (the disc the fragment draws). */
varying float vWantPx;

void main() {
  vColor = color;

  // Scintillation: amplitude is baked per star (most stars are steady, a
  // subset shimmers). Symmetric around 1.0, so twinkling never dims the
  // field as a whole — it reads as motion, not as a dimmer switch.
  float tw = 1.0 + amp * sin(uTime * speed + phase);
  vBase = alpha;
  vAlpha = uBrightness * alpha * tw;

  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  // Constant screen size — every star sits on the same sphere. 'want' is the
  // size the star is *meant* to have; 'quad' is the quad we rasterise, and it
  // is never allowed below uMinQuadPx device px so that the fragment's radial
  // profile has enough samples to come out round (iteration 13, see
  // FIELD_FRAG).
  float want = size * uPR;
  float quad = max(want, uMinQuadPx);
  gl_PointSize = quad;
  vWantPx = want;
  vQuadPx = quad;
  gl_Position = projectionMatrix * mv;
}
`,m2=`
varying vec3 vColor;
varying float vAlpha;
varying float vBase;
varying float vQuadPx;
varying float vWantPx;

uniform float uCoreEdge;
/** Drawn-disc radius as a fraction of the wanted diameter (0.5 = inscribed). */
uniform float uSpriteFill;
/** Radial-profile sigma, px: 'clamp(uSigmaFrac * want, uMinSigmaPx, uMaxSigmaPx)'. */
uniform float uSigmaFrac;
uniform float uMinSigmaPx;
uniform float uMaxSigmaPx;
/** Alpha scale that keeps the layer's total energy where it measured before. */
uniform float uSpriteEnergy;

void main() {
  vec2 q = gl_PointCoord - 0.5;
  // ---- iteration 13: the square-sprite fix ----
  // The sprite used to be 'if (length(q) > 0.5) discard;' with the radial
  // profile evaluated in QUAD units. A point sprite whose quad rasterises to
  // 2x2 px is *always* a uniform 2x2 block — the four gl_PointCoord samples
  // are equidistant from the centre, so no radial function can tell them apart
  // — and the field's faint stars sit at starSizePx.min 1.6 CSS px, i.e.
  // exactly there. Measured on the shipped build: 78% of the frame's field
  // sprites rasterised to <= 2x2 px and 262 of 2469 were axis-aligned blocks
  // filling their whole bbox (a disc fills pi/4 = 0.785 of its bbox). That is
  // the carpet of squares the owner sees.
  //
  // So the profile is now evaluated in DEVICE PIXELS against a disc whose
  // radius is decoupled from the quad (the quad is only the sampling window,
  // kept >= uMinQuadPx px), and the sprite's alpha is the *coverage* of that
  // disc over the pixel — a 1-px-wide box filter. The quad's silhouette is
  // gone: the drawn shape is a disc of radius R with a real antialiased edge,
  // and a 1.6 px star is a soft round dot instead of a hard 2x2 square.
  // The radial profile is a GAUSSIAN in device pixels, not a radial function
  // of the quad's [0,1) coordinates. That distinction is the whole fix: a
  // profile evaluated on gl_PointCoord is quantised by the sprite's own square
  // sample grid (4-6 samples across its diameter), which turns every ring of
  // that profile into a SQUARE ring of pixels -- a hard 2x2 core, a square
  // silhouette, a lattice of identical tiles across the field. A Gaussian
  // centred in pixel space decays smoothly, so no pixel ring ever carries the
  // same value as its neighbour along the axis: the drawn shape is a soft round
  // dot whose size is set by sigma, at every magnitude.
  float dpx = length(q) * vQuadPx;
  float Rq = 0.5 * vQuadPx;                       // inscribed radius of the quad
  float cov = clamp(Rq - dpx + 0.5, 0.0, 1.0);    // AA truncation of the tail
  if (cov <= 0.003) discard;
  float sigma = clamp(uSigmaFrac * vWantPx, uMinSigmaPx, uMaxSigmaPx);
  float g = exp(-(dpx * dpx) / (2.0 * sigma * sigma));
  // Additive halo only on the brighter field stars; faint ones stay points.
  float hs = 2.6 * sigma;
  float halo = exp(-(dpx * dpx) / (2.0 * hs * hs)) * 0.24 *
    smoothstep(0.55, 0.95, vBase);
  float a = (g * 0.95 + halo) * cov * vAlpha * uSpriteEnergy;
  if (a < 0.003) discard;

  gl_FragColor = vec4(vColor, a);
}
`,g2=`
varying vec3 vColor;
varying float vAlpha;
varying float vBase;
varying float vQuadPx;
varying float vWantPx;

uniform float uSpriteEnergy;
/** Exponential core scale, device px. Visible core is ~2x this. */
uniform float uEmbedCorePx;
/** Mix of the sprite's hue toward its own luma (1 = achromatic/white). */
uniform float uEmbedSat;
/** Fraction of the core forced to white (the hot pinpoint). */
uniform float uEmbedWhite;
/** Alpha of the wide halo that attaches the pinpoint to its nebula. */
uniform float uEmbedHalo;

void main() {
  vec2 q = gl_PointCoord - 0.5;
  float dpx = length(q) * vQuadPx;
  float Rq = 0.5 * vQuadPx;
  float cov = clamp(Rq - dpx + 0.5, 0.0, 1.0);
  if (cov <= 0.003) discard;
  float corePx = clamp(uEmbedCorePx, 0.3, 2.0);
  float core = exp(-dpx / corePx);
  float halo = exp(-dpx / (corePx * 7.0)) * uEmbedHalo *
    smoothstep(0.45, 0.95, vBase);
  float a = min(1.0, core + halo) * cov * vAlpha * uSpriteEnergy;
  if (a < 0.003) discard;
  float l = dot(vColor, vec3(0.2126, 0.7152, 0.0722));
  vec3 col = mix(vec3(l), vColor, uEmbedSat);
  col = mix(col, vec3(1.0), uEmbedWhite * core);
  gl_FragColor = vec4(col, a);
}
`,v2=`
attribute float size;
attribute float phase;
attribute float speed;
attribute float amp;
attribute float alpha;
attribute float spike;
attribute float halo;
attribute float angle;
attribute vec3 color;

uniform float uTime;
uniform float uPR;
uniform float uBrightness;
uniform float uMinQuadPx;

varying vec3 vColor;
varying float vAlpha;
varying float vSpike;
varying float vHalo;
varying float vAngle;
varying float vQuadPx;
varying float vWantPx;

void main() {
  vColor = color;
  vSpike = spike;
  vHalo = halo;
  vAngle = angle;
  float tw = 1.0 + amp * sin(uTime * speed + phase);
  vAlpha = uBrightness * alpha * tw;

  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  // Same decoupling as the field layer (see FIELD_FRAG): the quad is only the
  // sampling window, the fragment decides the disc.
  float want = size * uPR;
  float quad = max(want, uMinQuadPx);
  gl_PointSize = quad;
  vWantPx = want;
  vQuadPx = quad;
  gl_Position = projectionMatrix * mv;
}
`,_2=`
varying vec3 vColor;
varying float vAlpha;
varying float vSpike;
varying float vHalo;
varying float vAngle;
varying float vQuadPx;
varying float vWantPx;

uniform float uCoreEdge;
uniform float uSpriteFill;
uniform float uSigmaFrac;
uniform float uMinSigmaPx;
uniform float uMaxSigmaPx;
uniform float uSpriteEnergy;

void main() {
  vec2 q = gl_PointCoord - 0.5;
  // Same pixel-space profile as the field layer (see FIELD_FRAG for why the
  // profile must not be evaluated on gl_PointCoord's square sample grid). The
  // AA truncation also removes the quad's square silhouette from the outer
  // halo, which used to be cut off abruptly at the sprite's edge.
  float dpx = length(q) * vQuadPx;
  float Rq = 0.5 * vQuadPx;
  float cov = clamp(Rq - dpx + 0.5, 0.0, 1.0);
  if (cov <= 0.003) discard;
  float sigma = clamp(uSigmaFrac * vWantPx, uMinSigmaPx, uMaxSigmaPx);
  float core = exp(-(dpx * dpx) / (2.0 * sigma * sigma));
  // The spikes are defined on the quad's own coordinates (rotated per star), so
  // they keep the geometry they were tuned for; only the scale changes with the
  // sprite, as before.
  vec2 qr = q / max(uSpriteFill, 0.05);

  // Four diffraction rays, rotated per star so no two crosses line up.
  // Only the handful of brightest stars carry them (vSpike = 0 elsewhere).
  float ca = cos(vAngle);
  float sa = sin(vAngle);
  vec2 r = vec2(ca * qr.x - sa * qr.y, sa * qr.x + ca * qr.y);
  float len = mix(1.6, 2.4, vSpike);
  float sx = pow(max(0.0, 1.0 - abs(r.y) * 17.0), 3.0) *
             pow(max(0.0, 1.0 - abs(r.x) * len), 1.3);
  float sy = pow(max(0.0, 1.0 - abs(r.x) * 17.0), 3.0) *
             pow(max(0.0, 1.0 - abs(r.y) * len), 1.3);
  float spikes = (sx + sy) * vSpike * 0.7;

  // Soft halo, only on the top ~10% of bright stars (wider gaussian, px units).
  float hs = 3.2 * sigma;
  float halo = exp(-(dpx * dpx) / (2.0 * hs * hs)) * 0.3 * vHalo;

  float a = (core * 0.95 + spikes + halo) * cov * vAlpha * uSpriteEnergy;
  gl_FragColor = vec4(vColor, a);
}
`;function A_(s,e,i,r,l){const{count:c,magMin:f,magMax:h,sizeBoost:p}=r,m=new Float32Array(c*3),g=new Float32Array(c*3),_=new Float32Array(c),v=new Float32Array(c),b=new Float32Array(c),M=new Float32Array(c),E=new Float32Array(c),S=new Float32Array(c),x=new Float32Array(c),P=new Float32Array(c),D=gd(f),L=gd(h),k=Math.max(1e-6,D-L),H=i.starSizePx.min,B=i.starSizePx.max,Y=i.twinkle,C=i.star,T=[C.temps.cool,C.temps.solar,C.temps.hot];for(let ae=0;ae<c;ae++){const Q=s()<i.galaxyProbability?Dp(s,e,i.galaxyLatSigma):mu(s);m[ae*3]=Q.x*l,m[ae*3+1]=Q.y*l,m[ae*3+2]=Q.z*l;const ie=s(),te=h-(h-f)*Math.pow(ie,i.magnitudeSkew),U=gd(te),z=Math.min(1,Math.max(0,(U-L)/k)),W=Math.pow(z,i.sizeFluxGamma);_[ae]=(H+(B-H)*W)*p,E[ae]=C.alphaFloor+(1-C.alphaFloor)*W;const ge=hA(s,T,r.tempWeights),de=Gn(s,ge[0],ge[1])+Gn(s,-C.temps.jitterK,C.temps.jitterK),[N,J,pe]=Tx(de),V=C.channelJitter;let q=N*Gn(s,V.r[0],V.r[1]),me=J*Gn(s,V.g[0],V.g[1]),ve=pe*Gn(s,V.b[0],V.b[1]);const Ae=Sa[0]*q+Sa[1]*me+Sa[2]*ve;q=Ae+(q-Ae)*C.satBoost,me=Ae+(me-Ae)*C.satBoost,ve=Ae+(ve-Ae)*C.satBoost;const Re=Math.max(1e-4,Sa[0]*q+Sa[1]*me+Sa[2]*ve),Ge=C.lumaTarget/Re;g[ae*3]=q*Ge,g[ae*3+1]=me*Ge,g[ae*3+2]=ve*Ge,v[ae]=s()*Math.PI*2,b[ae]=Ax(Gn(s,Y.minHz,Y.maxHz),i.loop.periodSec),M[ae]=s()<Y.steadyFraction?0:Gn(s,Y.minAmp,Y.maxAmp);const xt=r.bright&&ie>1-i.spikeFraction;S[ae]=xt?.55+.45*Math.min(1,(ie-(1-i.spikeFraction))/i.spikeFraction):0,x[ae]=r.bright&&ie>1-i.haloFraction?1:0,P[ae]=s()*Math.PI}const F=new Dn;return F.setAttribute("position",new kt(m,3)),F.setAttribute("color",new kt(g,3)),F.setAttribute("size",new kt(_,1)),F.setAttribute("phase",new kt(v,1)),F.setAttribute("speed",new kt(b,1)),F.setAttribute("amp",new kt(M,1)),F.setAttribute("alpha",new kt(E,1)),F.setAttribute("spike",new kt(S,1)),F.setAttribute("halo",new kt(x,1)),F.setAttribute("angle",new kt(P,1)),F}function x2(s,e,i){const r=s.nebulae.embedded,l=bu(ll(`${i}:nebstars`)),c=s.nebulae.features,f=c.length*r.perFeature,h=s.shells.neb.radius,p=new Float32Array(f*3),m=new Float32Array(f*3),g=new Float32Array(f),_=new Float32Array(f),v=new Float32Array(f),b=new Float32Array(f),M=new Float32Array(f),E=new Float32Array(f),S=new Float32Array(f),x=new Float32Array(f);let P=0;for(const L of c){const k=Cp(e,L.glat*Math.PI/180,L.glon*Math.PI/180),H=Math.abs(k.y)>.99?new ne(1,0,0):new ne(0,1,0),B=new ne().crossVectors(k,H).normalize(),Y=new ne().crossVectors(k,B),C=L.radius*Math.PI/180;for(let T=0;T<r.perFeature;T++){const F=T===0,ae=(F?r.coreOffsetFrac:r.offsetFrac)*C,Q=Math.sqrt(l())*ae,ie=l()*Math.PI*2,te=k.clone().addScaledVector(B,Math.sin(Q)*Math.cos(ie)).addScaledVector(Y,Math.sin(Q)*Math.sin(ie)).normalize();p[P*3]=te.x*h,p[P*3+1]=te.y*h,p[P*3+2]=te.z*h;const U=F?r.coreTempK:Gn(l,r.tempK[0],r.tempK[1]),[z,W,ge]=Tx(U),de=Math.max(1e-4,Sa[0]*z+Sa[1]*W+Sa[2]*ge),N=s.star.lumaTarget/de;m[P*3]=z*N,m[P*3+1]=W*N,m[P*3+2]=ge*N,g[P]=F?r.coreSizePx:r.starSizePx*Gn(l,.85,1.15),M[P]=F?r.coreAlpha:r.starAlpha*Gn(l,.7,1),_[P]=l()*Math.PI*2,v[P]=Ax(Gn(l,.4,1.1),s.loop.periodSec),b[P]=r.twinkleAmp,E[P]=0,S[P]=0,x[P]=0,P++}}const D=new Dn;return D.setAttribute("position",new kt(p,3)),D.setAttribute("color",new kt(m,3)),D.setAttribute("size",new kt(g,1)),D.setAttribute("phase",new kt(_,1)),D.setAttribute("speed",new kt(v,1)),D.setAttribute("amp",new kt(b,1)),D.setAttribute("alpha",new kt(M,1)),D.setAttribute("spike",new kt(E,1)),D.setAttribute("halo",new kt(S,1)),D.setAttribute("angle",new kt(x,1)),D}function vd(s,e,i,r=!1,l=i.star.sprite.energy){return new Qn({uniforms:{uTime:{value:0},uPR:{value:e},uBrightness:{value:i.star.brightness},uCoreEdge:{value:r?i.star.brightCoreEdge:i.star.coreEdge},uMinQuadPx:{value:i.star.sprite.minQuadPx},uSpriteFill:{value:i.star.sprite.fill},uSigmaFrac:{value:i.star.sprite.sigmaFrac},uMinSigmaPx:{value:i.star.sprite.minSigmaPx},uMaxSigmaPx:{value:i.star.sprite.maxSigmaPx},uSpriteEnergy:{value:l},uEmbedCorePx:{value:i.nebulae.embedded.corePx},uEmbedSat:{value:i.nebulae.embedded.sat},uEmbedWhite:{value:i.nebulae.embedded.whiteMix},uEmbedHalo:{value:i.nebulae.embedded.haloAmp}},vertexShader:r?v2:p2,fragmentShader:s,transparent:!0,depthWrite:!1,blending:qs})}function y2(s,e){const i=xx()??s.seed,r=bu(ll(`${i}:stars`)),l=Rp(s.bandNormal),c=A_(r,l,s,{count:s.fieldStarCount,magMin:s.fieldMagCut,magMax:s.magnitude.max,tempWeights:s.star.tempWeights.field,sizeBoost:1,bright:!1},s.starFieldRadius),f=A_(r,l,s,{count:s.brightStarCount,magMin:s.magnitude.min,magMax:s.fieldMagCut,tempWeights:s.star.tempWeights.bright,sizeBoost:s.brightSizeBoost,bright:!0},s.starBrightRadius),h=vd(m2,e,s),p=vd(_2,e,s,!0),m=x2(s,l,i),g=vd(g2,e,s,!1,s.nebulae.embedded.energy),_=new lr;return _.add(new su(c,h)),_.add(new su(f,p)),_.add(new su(m,g)),{group:_,update(v){h.uniforms.uTime.value=v,p.uniforms.uTime.value=v,g.uniforms.uTime.value=v},setPixelRatio(v){h.uniforms.uPR.value=v,p.uniforms.uPR.value=v,g.uniforms.uPR.value=v},dispose(){c.dispose(),f.dispose(),m.dispose(),h.dispose(),p.dispose(),g.dispose()}}}function pl(s){if(typeof window>"u")return!1;try{return new URLSearchParams(window.location.search).has(s)}catch{return!1}}const b2=Math.PI/180;async function S2(s,e){let i=null;try{i=await u2(s,yn);const r=y2(yn,e),l=BA(yn,e);return{sky:i,stars:r,meteors:l}}catch(r){return console.warn("[space] could not build the sky",r),i==null||i.dispose(),null}}function R_({onProgress:s,onReady:e,veiled:i=!1}={}){const r=Xe.useRef(null),[l,c]=Xe.useState(!1),f=Xe.useRef(s),h=Xe.useRef(e);f.current=s,h.current=e;const p=Xe.useRef(i);return p.current=i,Xe.useEffect(()=>{var Y;const m=r.current;if(!m)return;wx(yn);const g=bA(),_=Wn(),v=yx().fx,b=performance.now();let M=-1,E=-1,S=!1,x=-1,P=0,D;const L=Sx();try{D=new uA({antialias:!1,powerPreference:L.powerPreference})}catch{c(!0),(Y=h.current)==null||Y.call(h);return}D.debug.checkShaderErrors=!1;const k=Math.min(window.devicePixelRatio||1,yn.maxPixelRatio);D.setPixelRatio(k),D.setSize(window.innerWidth,window.innerHeight),D.setClearColor(0,1),D.domElement.style.display="block",m.appendChild(D.domElement);let H=!1,B=null;return S2(D,k).then(C=>{if(H){C==null||C.sky.dispose(),C==null||C.stars.dispose(),C==null||C.meteors.dispose(),D.dispose(),D.domElement.remove();return}if(!C){D.dispose(),D.domElement.remove(),c(!0);return}const{sky:T,stars:F,meteors:ae}=C,Q=new Pi(70,window.innerWidth/window.innerHeight,.1,2e3);Q.position.set(0,0,0);const ie=new Gr,te=new Gr,U=new lr;for(const De of T.shells)U.add(De.mesh);ie.add(U);const z=new lr;z.add(F.group),te.add(z),te.add(ae.group),D.compileAsync(ie,Q),D.compileAsync(te,Q),D.autoClear=!1;const W=new Rt;D.getDrawingBufferSize(W),T.compositor.setSize(W.x,W.y,k);const ge=window.matchMedia("(prefers-reduced-motion: reduce)");let de=ge.matches;const N=(g.yawDeg??yn.baseYaw)*b2,J=g.tSec!==null;let pe=g.tSec??0,V=0;const q=new AM;let me=!document.hidden,ve=!0,Ae=!1;const Re=()=>me?ve?null:"offscreen":"hidden";function Ge(){V&&(cancelAnimationFrame(V),V=0)}let xt=!1;const dt=()=>T.pendingBakes>0||!xt;function tt(){(de||J||Ae)&&!dt()||V||(q.getDelta(),Z())}function I(){Ae=Re()!==null,Ae?Ge():tt(),we(pe)}const Tt=T.shells.map(De=>({name:De.name,spec:De.spec,mesh:De.mesh,uOffset:De.mesh.material.uniforms.uOffset.value})),nt=[];let rt=-1;const je=De=>{const st=[...De].sort((ot,Ye)=>ot-Ye);return st[st.length>>1]};let _t=1,Ze=0;const O=.45,w=.8,X=1.04,re=24,ue=17.5,_e=40;function Ne(){T.compositor.setQuality(_t),D.getDrawingBufferSize(W),T.compositor.setSize(W.x,W.y,Math.min(window.devicePixelRatio||1,yn.maxPixelRatio))}function Ue(){if(rt<0||(Ze+=1,Ze<_e))return;const De=_t;rt>re&&_t>O?_t=Math.max(O,_t*w):rt<ue&&_t<1&&(_t=Math.min(1,_t*X)),_t!==De&&(Ze=0,Ne())}_&&(window.__stepProf={worstMs:()=>Math.round(ze*100)/100,worst:()=>Ve});const Fe=Tt.map(De=>({name:De.name,radius:De.spec.radius,rotationRate:De.spec.spin.ampRad*2*Math.PI*De.spec.spin.harm/Qs,driftAmp:{u:De.spec.driftAmp.u,v:De.spec.driftAmp.v},offset:{u:0,v:0}}));function ut(De){const st=S_(De),ot=HA(st);U.rotation.set(yn.baseTilt,N,ot),z.rotation.set(yn.baseTilt,N,ot);for(let Ct=0;Ct<Tt.length;Ct++){const nn=Tt[Ct];nn.mesh.rotation.y=FA(st,nn.spec);const hn=zA(st,nn.spec);nn.uOffset.set(hn.u,hn.v),_&&(Fe[Ct].offset.u=hn.u,Fe[Ct].offset.v=hn.v)}const Ye=M_(st,yn),it=IA(st,yn);Q.position.set(Ye.x,Ye.y,0),Q.rotation.set(it.pitch,it.yaw,0);for(const Ct of T.wispUniforms)Ct.time.value=st,Ct.amp.value=de?0:Ct.baseAmp,Ct.bright.value=de?0:Ct.baseBright;F.update(de?0:st),ae.update(de?0:De,!de&&!document.hidden)}function we(De){if(!_)return;const st=de?0:S_(De),ot=M_(st,yn);SA({yawDeg:N*180/Math.PI,time:De,motionTime:st,reduced:de,bakeMs:T.bakeMs,wispDampKnee:T.wispDampKnee,wispDampRange:T.wispDampRange,deviceTier:T.device.tier,deviceForced:T.device.forced,deviceSignals:T.device.signals,firstSkyMs:M,skyReadyMs:E,pendingBakes:T.pendingBakes,farBaked:T.farBaked,bakeGpuMs:Math.round(T.bakeGpuMs*100)/100,bakeWallMs:Math.round(T.bakeWallMs*100)/100,accentPeakLuma:T.accentPeakLuma,photoPeakLuma:T.photoPeakLuma,skyScale:T.compositor.skyScaleUsed,qualityMul:_t,photoMix:T.photoMix,tonemapped:T.tonemapped,probe:T.probe,camera:{x:ot.x,y:ot.y,z:0},shells:Fe,wisp:T.wisp,wispAmp:de?0:T.wispAmp,frameMs:rt<0?-1:Math.round(rt*100)/100,loopPeriodSec:Qs,paused:Ae,pausedReason:Re(),visible:me,inView:ve,raf:V!==0})}let Oe={},Ve={},ze=0,Pe=0;function Ke(De,st){if(!_){st();return}const ot=performance.now();st();const Ye=performance.now()-ot;Ye>1&&(Oe[De]=(Oe[De]??0)+Ye)}function gt(){var De,st,ot,Ye;if(T.pendingBakes>0&&Ke("pumpBake",()=>T.pumpBake()),p.current){if(S||T.pendingBakes>0)return;S=!0,(st=(De=window.__perfLog)==null?void 0:De.mark)==null||st.call(De,"sky:warm-render")}else x<0&&(x=performance.now(),(Ye=(ot=window.__perfLog)==null?void 0:ot.mark)==null||Ye.call(ot,"sky:unveil"));!p.current&&T.pendingBakes===0&&(xt=!0),Ke("shells",()=>{D.setRenderTarget(T.compositor.target),D.clear(!0,!1,!1),D.render(ie,Q)}),Ke("composite",()=>{D.setRenderTarget(null),D.clear(!0,!1,!1),D.render(T.compositor.scene,T.compositor.camera)}),v||Ke("fx",()=>D.render(te,Q))}function yt(De){var ot,Ye,it;const st=_?performance.now():0;Ke("updateMotion",()=>ut(De)),gt(),M<0&&(M=performance.now()-b),T.pendingBakes>P&&(P=T.pendingBakes),P>0&&((ot=f.current)==null||ot.call(f,1-T.pendingBakes/P)),E<0&&T.pendingBakes===0&&(E=performance.now()-b,(Ye=f.current)==null||Ye.call(f,1),(it=h.current)==null||it.call(h)),we(De),_&&(Pe=performance.now()-st,Pe>ze&&(ze=Pe,Ve={...Oe,__total:Pe}),Oe={})}function Z(){if((de||J||Ae)&&!dt()){V=0;return}V=requestAnimationFrame(Z);const De=q.getDelta();if(de||J||Ae){yt(de?0:pe);return}pe+=Math.min(De,.1),yt(pe),nt.push(De*1e3),nt.length>60&&nt.shift(),nt.length>=12&&(rt=je(nt),Ue())}function Be(){const De=performance.now(),st=window.innerWidth,ot=window.innerHeight;Q.aspect=st/ot,Q.updateProjectionMatrix(),D.setSize(st,ot);const Ye=Math.min(window.devicePixelRatio||1,yn.maxPixelRatio);D.setPixelRatio(Ye),F.setPixelRatio(Ye),ae.setPixelRatio(Ye),D.getDrawingBufferSize(W),T.compositor.setSize(W.x,W.y,Ye);const it=window;(it.__resizes??(it.__resizes=[])).push({t:Math.round(De),dt:Math.round(performance.now()-De),css:[st,ot],dpr:Ye,draw:[W.x,W.y]}),(de||J||Ae)&&yt(de?0:pe)}function xe(){de=ge.matches,de?(Ge(),yt(0)):I()}function Se(){me=!document.hidden,I()}let Le=null;const Ie=document.querySelector("main section")??document.querySelector("section")??document.body;typeof IntersectionObserver=="function"&&(Le=new IntersectionObserver(De=>{ve=De.some(st=>st.isIntersecting),I()},{threshold:0}),Le.observe(Ie)),window.addEventListener("resize",Be),ge.addEventListener("change",xe),document.addEventListener("visibilitychange",Se),de||J?(yt(de?0:pe),dt()&&tt()):(I(),Ae&&(yt(pe),dt()&&tt())),B=()=>{V&&cancelAnimationFrame(V),window.removeEventListener("resize",Be),ge.removeEventListener("change",xe),document.removeEventListener("visibilitychange",Se),Le==null||Le.disconnect(),T.dispose(),F.dispose(),ae.dispose(),D.dispose(),D.domElement.remove()}}),()=>{H=!0,B==null||B()}},[]),l?ce.jsx("div",{className:"fixed inset-0 z-0",style:{pointerEvents:"none",backgroundColor:"#05050a",backgroundImage:"radial-gradient(120% 80% at 30% 100%, rgba(88,58,26,0.55) 0%, rgba(5,5,10,0) 62%),radial-gradient(70% 55% at 18% 34%, rgba(122,36,58,0.35) 0%, rgba(5,5,10,0) 70%),radial-gradient(80% 65% at 82% 22%, rgba(56,78,158,0.30) 0%, rgba(5,5,10,0) 72%)"}}):ce.jsx("div",{ref:r,className:"fixed inset-0 z-0",style:{pointerEvents:"none",visibility:pl("noSky")?"hidden":void 0},children:ce.jsx("div",{"aria-hidden":!0,style:{position:"absolute",top:0,left:0,bottom:0,width:"min(56vw, 720px)",pointerEvents:"none",background:"linear-gradient(90deg, rgba(5,5,10,0.40) 0%, rgba(5,5,10,0.34) 24%, rgba(5,5,10,0.22) 44%, rgba(5,5,10,0.11) 64%, rgba(5,5,10,0.03) 84%, rgba(5,5,10,0) 100%)"}})})}const M2=1200,$o=.92,E2=230,w2=84;function T2({progress:s,done:e}){const[i,r]=Xe.useState(0),l=Xe.useRef(0),c=Xe.useRef(performance.now());return Xe.useEffect(()=>{var g;if((g=window.matchMedia)==null?void 0:g.call(window,"(prefers-reduced-motion: reduce)").matches){const _=e?1:Math.min($o,s);l.current=_,r(_);return}let h=0,p=performance.now();const m=()=>{const _=performance.now(),v=Math.min(100,_-p);p=_;const b=_-c.current,M=Math.min($o,b/M2*$o),E=Math.min($o,Math.max(0,s)*$o),S=e?1:Math.max(M,E),x=S-l.current,P=e?w2:E2,D=1-Math.exp(-v/P);Math.abs(x)<5e-4?l.current=S:l.current+=x*D,r(l.current),h=requestAnimationFrame(m)};return h=requestAnimationFrame(m),()=>cancelAnimationFrame(h)},[s,e]),i}function A2(s){Xe.useEffect(()=>{var e;if(s)return document.documentElement.dataset.loading="",(e=document.getElementById("boot-loader"))==null||e.remove(),()=>{pl("keepLock")||delete document.documentElement.dataset.loading}},[s])}const Rx={handle:"Alex Min"},$c={name:"Alex Min",line2:"So glad to have found you in this vast universe!",subtitle:"third-year computer science & business student @ uoft — aspiring machine learning researcher"},R2=[{label:"GitHub",href:"https://github.com/freq1062",icon:"github"},{label:"LinkedIn",href:"https://linkedin.com/in/alex-min-479554281",icon:"linkedin"},{label:"Devpost",href:"https://devpost.com/freq1062",icon:"devpost"},{label:"Email",href:"mailto:alexminth@gmail.com",icon:"mail"},{label:"Resume",href:"/resume.pdf",icon:"file"}],C_={paragraphs:["Hello! Welcome to my personal website. I love working on all sorts of projects, especially anything involving machine learning or backend development, and some day I hope to investigate continuous learning and embodied AI.","I believe machine learning is the best way forward to understanding how humanity works, because I've always been one to understand something by building it myself. I also believe the progress and knowledge gained from studying AI should stay public and accessible to all."],interests:["graph neural networks","transformers","inference & training optimization","3D reconstruction","world models","diffusion models","genetic algorithms","mechanistic interpretability","models with memory","shared latent representations"]},C2=[{label:"Languages",items:["Python","TypeScript","JavaScript","Java","C++","C","SQL","Bash","Kotlin"]},{label:"ML",items:["PyTorch","TensorFlow","Keras","JAX","scikit-learn","XGBoost","LightGBM","Hugging Face","PEFT/LoRA","LangChain","OpenCV","YOLO","PyG"]},{label:"Data",items:["pandas","NumPy","Spark","PostgreSQL","MongoDB","Redis","Snowflake","Elasticsearch","FAISS","Pinecone","pgvector","Chroma","spaCy","NLTK","GLiNER"]},{label:"Web",items:["React","Next.js","Vue","Tailwind","Node","FastAPI","Flask","Django","Express","REST","WebSockets"]},{label:"Cloud",items:["AWS","Azure","GCP","Docker","Terraform","GitHub Actions","Nginx","Vercel","Supabase","Firebase","SageMaker"]},{label:"Tools",items:["Git","Linux","Vim","Postman","Figma","LaTeX","Streamlit","Gradio"]},{label:"Research",items:["scientific writing","experiment design","ablation studies","statistical analysis","qualitative coding","literature review","ResearchRabbit","Zotero"]}],D2=[{heading:"AI/ML Engineering Intern",org:"Guhuza / TorontoJobs.ca",period:"Jun 2026 — Sep 2026",bullets:["Researched and built a resume-to-posting matching system from scratch, replacing a third-party vendor with an in-house approach.","Iterated through several retrieval and reranking architectures, settling on a two-stage design, and built a synthetic data pipeline to work around scarce labelled recruitment data.","Added fairness testing and deployed the service behind a documented API with infrastructure-as-code and CI/CD."],tags:["rerankers","synthetic data","Azure","Terraform"]},{heading:"AI Engineering Intern",org:"Hausq.ca",period:"Jul 2026 — Oct 2026",bullets:["Built document-ingestion and verification flows for a property-management platform, working within strict privacy constraints.","Designed a deterministic query-routing layer over a set of domain tools, keeping model calls to a minimum.","Wrote the PDF and image extraction pipeline that feeds it, including redaction client-side before anything leaves the browser."],tags:["document extraction","tool routing","React"]}],U2=[{heading:"Undergraduate Researcher — Computing Ethics",org:"University of Toronto · Prof. Rutwa Engineer",period:"Jun 2026 — Sep 2026",bullets:["First-authored a paper accepted at TOK-CSES on an embedded-ethics module, presenting it in Kelowna — wrote the introduction, discussion and limitations.","Built the coding scheme for the qualitative analysis and ran a mixed-methods evaluation combining statistical analysis of survey data with validated qualitative coding."],tags:["research","ethics","mixed-methods","first author"]},{heading:"Engineering Developer — Scene3",org:"University of Toronto · Project-based research team",period:"Oct 2026 — present",bullets:["Engineering developer on Scene3, a pipeline that reconstructs a Unity scene from a single 2D image — 2D input to point cloud, 3D recognition over the point cloud, then scene assembly.","Working on the machine learning side: image-recognition model architectures for the reconstruction stage, with GPU compute for training and inference."],tags:["3D reconstruction","PyTorch","CUDA","Unity"]},{heading:"Undergraduate Researcher — Phytolith Identification",org:"University of Toronto · Prof. Monica Ramsey",period:"Sep 2026 — present",bullets:["Working on the single-cell team, applying CNNs to identify phytoliths recovered from archaeological sites.","Focusing on a synthetic data pipeline and on decomposing multi-cell identification into single cells plus a composition mapping, to work around the small labelled dataset."],tags:["computer vision","synthetic data","archaeology"]}],L2=[{title:"Project Aegis - Semi-Supervised Fraud Detection",period:"Dec 2025 - Apr 2026",description:"A graph pipeline built for the case where labels are the bottleneck: a transaction autoencoder scores reconstruction risk, a heterogeneous GraphSAGE encoder is pre-trained with no labels at all, and pseudo-labels from a Gaussian mixture train the final ranker. Inference is inductive, so a brand-new customer is scored without rebuilding the graph. Top 5 of 100+ teams at IMI Big Data & AI.",status:"completed",tags:["Python","PyTorch","PyTorch Geometric","GraphSAGE","LightGBM","SHAP","Streamlit"]},{title:"Ascension - Server-Side Ability Engine",period:"Jan 2026 - May 2026",description:"An 18k-line, server-only Fabric mod: seven elemental orders with three equippable ability slots, a persistent influence economy, and a trial ritual for usurping a reigning god. All visual effects are built from vanilla display entities and keyframed procedurally, so there is no client-side code in the project at all.",status:"in progress",tags:["Java 21","Fabric","Mixins","SavedData","Procedural geometry"]},{title:"Immortals SMP - Two-Faction PvP Ruleset",period:"Apr 2025 - Sep 2025",description:"A client+server Fabric mod turning a private survival server into a two-faction war: a lifesteal economy where each death permanently costs max health, a corruption track that unlocks spells, and a custom dimension with data-driven biomes and runtime mob spawning that vanilla spawn rules cannot express.",status:"completed",tags:["Java 21","Fabric","Mixins","Custom worldgen","Server-authoritative VFX"]},{title:"Music Transformer - Symbolic Music Generation",period:"2024 - 2026",description:"A decoder-only transformer for MIDI written from scratch rather than assembled from a library, to understand attention properly: relative self-attention with the Shaw skewing trick, a custom MIDI tokenizer, and top-k sampling, trained on sharded Maestro data at up to 1024-token sequences.",status:"in progress",tags:["PyTorch","Relative attention","MIDI tokenization","Maestro","CUDA"]},{title:"Zed - Voice-Driven Computer-Use Agent",period:"Oct 2025",description:"A voice assistant that drives a real browser: a computer-use loop over Playwright that dispatches click, type, scroll and drag from model coordinates, feeds screenshots back each turn and accepts new goals mid-run. I wrote the ~1,000-line Python backend. EmberHacks winner.",status:"completed",tags:["Python","Flask","Gemini Computer Use","Playwright","Docker"]},{title:"SolNet - Peer-Verified Device Integrity Mesh",period:"Feb - Mar 2026",description:"A three-tier IoT integrity network where devices sign every reading and independent peer nodes re-run the analysis, so a compromised node cannot quietly suppress a result: a peer whose claims contradict a locally computed frame is convicted and shunned. Evidence is anchored as SPL Memo transactions on Solana devnet.",status:"completed",tags:["Python","Node.js","OpenCV","HMAC-SHA256","Solana devnet"]},{title:"SyntheSpace - Product Photo to Placeable 3D",period:"Mar 2026",description:"Turns a product photo into a 3D object you can place in a real room through WebXR hit-testing. The interesting part is the determinism layer: a seed derived from the image hash plus a model-weight receipt, so a re-hydration request whose weights have drifted is rejected rather than silently returning a different mesh.",status:"completed",tags:["TypeScript","Three.js","WebXR","FastAPI","Hunyuan3D-2"]},{title:"Agent-Memory Retrieval Benchmark",period:"Jun 2026",description:"A 3,200-line harness measuring agent-memory retrieval across seven backends. Each system and dataset implements a Protocol and is discovered at import time, so adding a backend is a subclass plus one import line. Built for the Moorcheh AI open-source bounty.",status:"completed",tags:["Python","Protocol typing","Plugin discovery","Benchmarking"]},{title:"Homelab - 4-Node Proxmox Cluster",period:"2025 - present",description:"A four-node Proxmox VE cluster on repurposed laptops. Two mutually exclusive university VPNs cannot share a host, so each is bound to its own VM with chained SSH proxy jumps, keeping lab machines and my workstation reachable at once. Services run as LXC containers with automated document intake to a NAS.",status:"in progress",tags:["Proxmox VE","LXC","Docker","Nginx Proxy Manager","Pi-hole"]},{title:"LGT Chatbot - Support Assistant for a Nonprofit",period:"Jan - Feb 2025",description:"A zero-infrastructure support chatbot delivered as a Google Apps Script web app: sentence-embedding retrieval over a staff-maintained FAQ sheet, with a language model consulted only when nothing clears the confidence threshold, and a least-used-key scheduler that keeps the whole thing inside free tiers with no hosted backend.",status:"completed",tags:["Apps Script","Embeddings","Cosine retrieval","JavaScript"]},{title:"DeerHacks IV - Campus Exploration Game",period:"Feb 2025",description:"An exploration game that tracks where you have actually walked on campus. I built the mapping engine: reconstructed the walkable path network from rendered vector tiles, deduplicated it into a vertex-to-path index, and marked segments explored via haversine proximity to live geolocation.",status:"completed",tags:["React","MapTiler","GeoJSON","Geolocation"]}],D_={heading:"Blog",text:"Sorry, still a work in progress. When it's done, my posts will appear as stars in the sky above and you'll be able to navigate through my whole timeline in detail."},_d={blurb:"I would prefer an email, but I'm also always open to connecting on LinkedIn.",resume:"/resume.pdf",resumeLabel:"Resume (PDF)"};function ml({className:s,children:e}){return ce.jsx("svg",{viewBox:"0 0 24 24",width:"20",height:"20",fill:"currentColor","aria-hidden":"true",focusable:"false",className:s,children:e})}function N2({className:s}){return ce.jsx(ml,{className:s,children:ce.jsx("path",{d:"M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.05.14 3.01.4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.7.83.58C20.57 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z"})})}function P2({className:s}){return ce.jsx(ml,{className:s,children:ce.jsx("path",{d:"M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"})})}function O2({className:s}){return ce.jsx(ml,{className:s,children:ce.jsx("path",{d:"M3 4h7.2c4.6 0 7.8 3.1 7.8 8s-3.2 8-7.8 8H3V4zm3.4 3v10h3.5c2.9 0 4.7-1.9 4.7-5s-1.8-5-4.7-5H6.4z"})})}function B2({className:s}){return ce.jsx(ml,{className:s,children:ce.jsx("path",{d:"M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"})})}function z2({className:s}){return ce.jsx(ml,{className:s,children:ce.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2.5L17.5 8H14V4.5zM7 12h10v1.6H7V12zm0 3.2h10v1.6H7v-1.6zm0-6.4h4v1.6H7V8.8z"})})}const F2={github:N2,linkedin:P2,devpost:O2,mail:B2,file:z2};function Up({links:s=R2,size:e="md",variant:i="boxed",className:r=""}){const l=e==="lg";return ce.jsx("div",{className:`flex flex-wrap items-center gap-2 ${r}`,children:s.map(c=>{const f=F2[c.icon],h=/^https?:/.test(c.href)||c.href.endsWith(".pdf"),p=i==="bare"?"inline-flex items-center justify-center text-white/55 hover:text-cosmic-purple transition-colors":`icon-btn ${l?"icon-btn-lg":""}`;return ce.jsx("a",{href:c.href,"aria-label":c.label,title:c.label,target:h?"_blank":void 0,rel:h?"noopener noreferrer":void 0,className:p,children:ce.jsx(f,{className:l?"h-6 w-6":"h-5 w-5"})},c.label)})})}const U_=[{label:"About",id:"about"},{label:"Experience",id:"experience"},{label:"Research",id:"research"},{label:"Projects",id:"projects"},{label:"Blog",id:"blog"},{label:"Contact",id:"contact"}];function I2({visible:s=!0}){const[e,i]=Xe.useState(!1),[r,l]=Xe.useState(null);Xe.useEffect(()=>{const p=()=>i(window.scrollY>40);return p(),window.addEventListener("scroll",p,{passive:!0}),()=>window.removeEventListener("scroll",p)},[]),Xe.useEffect(()=>{const p=Array.from(document.querySelectorAll("section[id]"));if(p.length===0)return;const m=new IntersectionObserver(g=>{for(const _ of g)_.isIntersecting&&l(_.target.id)},{rootMargin:"-45% 0px -50% 0px",threshold:0});return p.forEach(g=>m.observe(g)),()=>m.disconnect()},[]);const c=p=>{var m;(m=document.getElementById(p))==null||m.scrollIntoView({behavior:"smooth"})},f=p=>["t-nav relative py-1 transition-colors whitespace-nowrap",r===p?"text-white":"text-white/55 hover:text-white"].join(" "),h=p=>ce.jsx("span",{"aria-hidden":"true",className:`absolute left-1/2 -translate-x-1/2 -bottom-1 h-px bg-cosmic-purple transition-all duration-300 ${r===p?"w-full opacity-100":"w-0 opacity-0"}`});return ce.jsxs("nav",{"aria-hidden":!s,className:`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${s?"opacity-100 translate-y-0":"opacity-0 -translate-y-2 pointer-events-none"} ${e?"bg-black/40 backdrop-blur-md border-b border-white/[0.08]":"bg-transparent border-b border-transparent"}`,children:[ce.jsxs("div",{className:"w-full px-6 lg:px-10 h-16 flex items-center justify-between gap-4",children:[ce.jsx("button",{onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),className:"t-nav font-[600] text-white/75 hover:text-white transition-colors shrink-0",children:Rx.handle}),ce.jsx("div",{className:"hidden md:flex flex-1 items-center justify-center gap-9",children:U_.map(p=>ce.jsxs("button",{onClick:()=>c(p.id),"aria-current":r===p.id?"true":void 0,className:f(p.id),children:[p.label,h(p.id)]},p.id))}),ce.jsxs("div",{className:"flex items-center gap-5 shrink-0",children:[ce.jsx("span",{className:"hidden md:block h-4 w-px bg-white/10","aria-hidden":"true"}),ce.jsx(Up,{variant:"bare"})]})]}),ce.jsx("div",{className:`md:hidden overflow-x-auto border-t ${e?"border-white/[0.06]":"border-transparent"}`,children:ce.jsx("div",{className:"flex items-center gap-6 px-6 h-10 w-max",children:U_.map(p=>ce.jsxs("button",{onClick:()=>c(p.id),"aria-current":r===p.id?"true":void 0,className:f(p.id),children:[p.label,h(p.id)]},p.id))})})]})}function H2(){let s=0,e=0;for(;s===0;)s=Math.random();for(;e===0;)e=Math.random();return Math.sqrt(-2*Math.log(s))*Math.cos(2*Math.PI*e)}function k2(){const s=Math.random()-.5;return-Math.sign(s)*Math.log(1-2*Math.abs(s))}function L_(s){return s==="uniform"?()=>Math.random()*2-1:s==="laplace"?()=>k2()*.7:()=>H2()*.5}function G2(s,e,i){const r=new Map,l=(p,m,g,_)=>{const v=p+","+m;r.has(v)||r.set(v,[]),r.get(v).push(g+","+_)},c=(p,m)=>p>=0&&m>=0&&p<e&&m<i&&s(p,m);for(let p=0;p<i;p++)for(let m=0;m<e;m++)c(m,p)&&(c(m,p-1)||l(m+1,p,m,p),c(m,p+1)||l(m,p+1,m+1,p+1),c(m-1,p)||l(m,p,m,p+1),c(m+1,p)||l(m+1,p+1,m+1,p));const f=new Set,h=[];for(const p of r.keys())for(const m of r.get(p)){if(f.has(p+"|"+m))continue;let g=p,_=m;const v=[];for(;;){f.add(g+"|"+_),v.push(g);const b=r.get(_)||[];let M=null;for(const E of b)if(!f.has(_+"|"+E)){M=E;break}if(!M||(g=_,_=M,g===p&&_===m)||v.length>5e5)break}v.length>8&&h.push(v.map(b=>b.split(",").map(Number)))}return h}function V2(s,e){const i=s.length,r=[];let l=0;for(let p=0;p<i;p++){const m=s[p],g=s[(p+1)%i],_=Math.hypot(g[0]-m[0],g[1]-m[1]);r.push(_),l+=_}if(!(l>0))return null;const c=[];let f=0,h=0;for(let p=0;p<e;p++){const m=p/e*l;for(;h<i-1&&f+r[h]<m;)f+=r[h],h++;const g=s[h%i],_=s[(h+1)%i],v=r[h]>0?(m-f)/r[h]:0;c.push([g[0]+(_[0]-g[0])*v,g[1]+(_[1]-g[1])*v])}return c}function Cx(s,e){const i=Object.assign({text:"Alex Min",family:"Inter, system-ui, sans-serif",weight:800,points:90,kick:.4,kickRate:.01,relax:.02,smooth:.04,maxDisp:8,distribution:"gaussian",stepMs:40,fill:"#F4E4C3",wave:.8,waveFreq:3,texture:"flat",textureInk:"#1a1020",topoReach:.16,drain:0,drainWidth:10,outline:"#F2E4CE",outlineWidth:1.6},e||{}),r=Math.min(2,window.devicePixelRatio||1);let l=0,c=0,f=[],h,p=L_(i.distribution||"gaussian"),m=null,g=null,_=0,v=Math.max(16,i.stepMs||16),b=0,M=!0,E=!1,S=0;function x(){const Q=s.getBoundingClientRect();l=Math.max(64,Math.round(Q.width)),c=Math.max(64,Math.round(Q.height)),s.width=Math.round(l*r),s.height=Math.round(c*r),h=s.getContext("2d"),h.setTransform(r,0,0,r,0,0);const ie=document.createElement("canvas");ie.width=l,ie.height=c;const te=ie.getContext("2d",{willReadFrequently:!0});te.textAlign=i.align==="left"?"left":"center",te.textBaseline="middle",te.fillStyle="#fff";let U=200;te.font=i.weight+" "+U+"px "+i.family;const z=te.measureText(i.text).width||1;U=Math.floor(U*(l*.9)/z),U*.8>c*.72&&(U=Math.floor(c*.72/.8)),te.font=i.weight+" "+U+"px "+i.family;const W=i.align==="left"?i.maxDisp+2:0;te.fillText(i.text,i.align==="left"?W:l/2,c/2);const ge=te.getImageData(0,0,l,c).data,de=(w,X)=>ge[(X*l+w)*4+3]>127,N=new Uint8Array(l*c);for(let w=0;w<l*c;w++)N[w]=ge[w*4+3]>127?1:0;const J=G2(de,l,c);f=[];for(const w of J){const X=V2(w,i.points);if(!X)continue;const re=X.length,ue=[];for(let Ne=0;Ne<re;Ne++){const Ue=X[(Ne-1+re)%re],Fe=X[(Ne+1)%re];let ut=Fe[0]-Ue[0],we=Fe[1]-Ue[1];const Oe=Math.hypot(ut,we)||1;ut/=Oe,we/=Oe;let Ve=we,ze=-ut;de(Math.round(X[Ne][0]+Ve*2.5),Math.round(X[Ne][1]+ze*2.5))&&(Ve=-Ve,ze=-ze),ue.push([Ve,ze])}const _e=new Float32Array(re);for(let Ne=0;Ne<re;Ne++){const Ue=X[Ne][0],Fe=X[Ne][1],ut=-ue[Ne][0],we=-ue[Ne][1];let Oe=0;for(let Ve=1;Ve<=80;Ve++){const ze=Math.round(Ue+ut*Ve),Pe=Math.round(Fe+we*Ve);if(ze<0||Pe<0||ze>=l||Pe>=c||!de(ze,Pe))break;Oe=Ve}_e[Ne]=Oe}f.push({pts:X,nrm:ue,d:new Float32Array(re),hw:_e})}const pe=1e9,V=1,q=Math.SQRT2,me=new Float32Array(l*c);for(let w=0;w<l*c;w++)me[w]=N[w]?pe:0;for(let w=0;w<c;w++)for(let X=0;X<l;X++){const re=w*l+X;if(!N[re])continue;let ue=me[re];X>0&&(ue=Math.min(ue,me[re-1]+V)),w>0&&(ue=Math.min(ue,me[re-l]+V)),X>0&&w>0&&(ue=Math.min(ue,me[re-l-1]+q)),X<l-1&&w>0&&(ue=Math.min(ue,me[re-l+1]+q)),me[re]=ue}for(let w=c-1;w>=0;w--)for(let X=l-1;X>=0;X--){const re=w*l+X;if(!N[re])continue;let ue=me[re];X<l-1&&(ue=Math.min(ue,me[re+1]+V)),w<c-1&&(ue=Math.min(ue,me[re+l]+V)),X<l-1&&w<c-1&&(ue=Math.min(ue,me[re+l+1]+q)),X>0&&w<c-1&&(ue=Math.min(ue,me[re+l-1]+q)),me[re]=ue}const ve=Math.max(2,Math.round(Math.min(l,c)*(i.topoReach||.16))),Ae=new Float32Array(l*c),Re=new Float32Array(l*c);for(let w=0;w<c;w++)for(let X=0;X<l;X++){let re=0;for(let ue=-ve;ue<=ve;ue++){const _e=X+ue;if(_e<0||_e>=l)continue;const Ne=me[w*l+_e];Ne>re&&(re=Ne)}Ae[w*l+X]=re}for(let w=0;w<c;w++)for(let X=0;X<l;X++){let re=0;for(let ue=-ve;ue<=ve;ue++){const _e=w+ue;if(_e<0||_e>=c)continue;const Ne=Ae[_e*l+X];Ne>re&&(re=Ne)}Re[w*l+X]=re}const Ge=i.topoSteps||[1,.9,.8],xt=Ge.length,dt=document.createElement("canvas");dt.width=l,dt.height=c;const tt=dt.getContext("2d"),I=tt.createImageData(l,c),Tt=I.data,nt=(i.topoInk||"#4f4a58").replace("#",""),rt=parseInt(nt.slice(0,2),16)||0,je=parseInt(nt.slice(2,4),16)||0,_t=parseInt(nt.slice(4,6),16)||0,Ze=1.15,O=i.topoSpread===void 0?.5:i.topoSpread;if(i.topoRamp){const w=i.topoRampFalloff===void 0?.55:i.topoRampFalloff;for(let X=0;X<l*c;X++){if(!N[X])continue;const re=me[X],ue=Re[X];if(ue<3)continue;const _e=Math.min(1,re/(ue*w)),Ue=1-_e*_e*(3-2*_e);if(Ue<=.002)continue;const Fe=X*4;Tt[Fe]=rt,Tt[Fe+1]=je,Tt[Fe+2]=_t,Tt[Fe+3]=Math.round(Ue*255)}}else for(let w=0;w<l*c;w++){if(!N[w])continue;const X=me[w],re=Re[w];if(!(re<4)){for(let ue=0;ue<xt;ue++)if(Math.abs(X-ue/xt*re*O)<=Ze){const _e=w*4;Tt[_e]=rt,Tt[_e+1]=je,Tt[_e+2]=_t,Tt[_e+3]=Math.round(Ge[ue]*255);break}}}tt.putImageData(I,0,0),m=dt}function P(){for(const Q of f){const ie=Q.d,te=ie.length,U=ie.slice();for(let z=0;z<te;z++){const W=U[(z-1+te)%te],ge=U[(z+1)%te];ie[z]=U[z]+i.smooth*((W+ge)/2-U[z])}for(let z=0;z<te;z++)ie[z]*=1-i.relax;for(let z=0;z<te;z++)Math.random()<i.kickRate&&(ie[z]+=p()*i.kick);for(let z=0;z<te;z++)ie[z]>i.maxDisp?ie[z]=i.maxDisp:ie[z]<-i.maxDisp&&(ie[z]=-i.maxDisp)}S+=.05}function D(Q,ie,te,U){const z=Q.pts.length,W=(J,pe)=>[(J[0]+pe[0])/2,(J[1]+pe[1])/2],ge=new Array(z),de=new Array(z);for(let J=0;J<z;J++){const pe=Q.pts[J],V=Q.nrm[J],q=ie?ie[J]:0;let me=Q.d[J]+q-(te||0);me>i.maxDisp?me=i.maxDisp:me<-i.maxDisp&&(me=-i.maxDisp),ge[J]=[pe[0]+V[0]*me,pe[1]+V[1]*me],de[J]=!0}const N=new Path2D;{const J=W(ge[z-1],ge[0]);N.moveTo(J[0],J[1]);for(let pe=0;pe<z;pe++){const V=ge[pe],q=W(V,ge[(pe+1)%z]);N.quadraticCurveTo(V[0],V[1],q[0],q[1])}return N.closePath(),N}}function L(Q){if(!(i.wave>0))return null;const ie=new Float32Array(Q);for(let te=0;te<Q;te++)ie[te]=i.wave*Math.sin(te/Q*Math.PI*2*i.waveFreq+S);return ie}function k(Q){const ie=i.texture;if(!ie||ie==="flat")return;h.save();const te=i.textureInk||"#1a1020";if(ie==="topoBand"){const U=Math.min(l,c)*(i.topoReach||.16),z=i.topoSteps||[1,.9,.8],W=z.length,ge=[];for(let de=0;de<=W;de++){const N=new Path2D;for(const J of Q)N.addPath(D(J.L,J.wv,de/W*U));ge.push(N)}for(let de=1;de<=W;de++){const N=new Path2D;N.addPath(ge[de-1]),N.addPath(ge[de]),h.globalAlpha=z[de-1],h.fillStyle=te,h.fill(N,"evenodd")}}else if(ie==="topo")m&&h.drawImage(m,0,0,l,c);else if(ie==="white")h.fillStyle="#ffffff",h.fillRect(0,0,l,c);else if(ie==="grain")for(let U=0;U<2800;U++)h.globalAlpha=.04+Math.random()*.16,h.fillStyle=Math.random()<.5?"#000":"#fff",h.fillRect(Math.random()*l,Math.random()*c,1+Math.random()*1.7,1+Math.random()*1.7);else if(ie==="stipple"){h.globalAlpha=.5,h.fillStyle=te;for(let U=0;U<c;U+=7)for(let z=U/7%2*3.5;z<l;z+=7)h.beginPath(),h.arc(z,U,1.45,0,6.2832),h.fill()}else if(ie==="scanline"){h.globalAlpha=.3,h.fillStyle=te;for(let U=0;U<c;U+=5)h.fillRect(0,U,l,2)}else if(ie==="hatch"){h.globalAlpha=.3,h.strokeStyle=te,h.lineWidth=1.5;for(let U=-c;U<l;U+=8)h.beginPath(),h.moveTo(U,0),h.lineTo(U+c,c),h.stroke()}else if(ie==="cosmic"){const U=h.createLinearGradient(0,0,l,c);U.addColorStop(0,"#F472B6"),U.addColorStop(.38,"#A78BFA"),U.addColorStop(.7,"#818CF8"),U.addColorStop(1,"#EBA7A0"),h.globalAlpha=.92,h.fillStyle=U,h.fillRect(0,0,l,c)}else if(ie==="gradient"){const U=h.createLinearGradient(0,0,0,c);U.addColorStop(0,te),U.addColorStop(1,i.fill),h.globalAlpha=.9,h.fillStyle=U,h.fillRect(0,0,l,c)}h.restore()}function H(){if(!h)return;h.clearRect(0,0,l,c);const Q=Math.max(0,Math.min(1,i.drain)),ie=[],te=new Path2D;for(const U of f){const z=L(U.pts.length),W=D(U,z,0);ie.push({L:U,wv:z,path:W}),te.addPath(W)}if(h.save(),h.clip(te,"evenodd"),h.globalAlpha=1-Q,h.fillStyle=i.fill,h.fill(te,"evenodd"),k(ie),h.restore(),Q>.01){h.save(),h.globalAlpha=Q,h.lineJoin="round",h.lineWidth=i.outlineWidth,h.strokeStyle=i.outline||i.fill;for(const U of ie)h.stroke(U.path);h.restore()}}const B=()=>Math.max(16,i.stepMs||16);function Y(Q){if(g=requestAnimationFrame(Y),E||!M||Q-_<v)return;_=Q;const ie=performance.now();P(),H();const te=performance.now()-ie;b=b===0?te:b*.8+te*.2,window.__wobble={costMs:Math.round(te*100)/100,costAvgMs:Math.round(b*100)/100,intervalMs:v,running:M,frozen:E};const U=B();b>v*.5?v=Math.min(1e3,v*1.25):v>U&&b<v*.25&&(v=Math.max(U,v*.9))}function C(){T(),M=!0,_=0,g=requestAnimationFrame(Y)}function T(){g!==null&&cancelAnimationFrame(g),g=null,M=!1}function F(){const Q=window;Q.__rebuilds=(Q.__rebuilds??0)+1,x(),C(),H()}const ae={rebuild:F,redraw:H,stop:T,get intervalMs(){return v},get costAvg(){return b},set(Q){const ie=i.distribution;Object.assign(i,Q),i.distribution!==ie&&(p=L_(i.distribution)),Q.points!==void 0?F():(C(),H())},options:i,loops:()=>f,advance(Q){for(let ie=0;ie<Q;ie++)P();H()},hold(Q){E=!!Q},get running(){return M}};return F(),ae}function Dx(s){let e=-1,i=-1,r=!1,l=0;return{onResize:f=>{var g;const h=(g=f[f.length-1])==null?void 0:g.contentRect;if(!h)return;const p=Math.round(h.width),m=Math.round(h.height);if(!r){r=!0,e=p,i=m;return}p===e&&m===i||(e=p,i=m,l&&cancelAnimationFrame(l),l=requestAnimationFrame(()=>{l=0,s()}))},dispose(){l&&cancelAnimationFrame(l),l=0}}}const vu={hero:{texture:"topo",topoRamp:!0,topoRampFalloff:.55,topoInk:"#4f4a58",fill:"#ffffff",points:260,drain:1},title:{texture:"topo",topoRamp:!0,topoRampFalloff:.55,topoInk:"#4f4a58",fill:"#ffffff",points:160,drain:1}},W2=320;function Ux({text:s,options:e,className:i,style:r,family:l="Inter, system-ui, sans-serif",weight:c=800,as:f="h1",hoverDrain:h=1,hoverFill:p=!1}){const m=Xe.useRef(null),g=Xe.useRef(null),_=Xe.useRef(null),v=Xe.useRef(null),b=Xe.useMemo(()=>JSON.stringify(e??{}),[e]);Xe.useEffect(()=>{const k=g.current,H=m.current;if(!k||!H)return;const B=Cx(k,{...e??{},text:s,family:l,weight:c});_.current=B;const Y=Dx(()=>B.rebuild());pl("noHeroB")&&B.stop();const C=new ResizeObserver(Y.onResize);return C.observe(H),()=>{C.disconnect(),Y.dispose(),v.current!==null&&cancelAnimationFrame(v.current),_.current=null,B.stop()}},[s,l,c,b]);const M=Xe.useCallback(k=>{const H=_.current;if(!H)return;v.current!==null&&cancelAnimationFrame(v.current);const B=typeof H.options.drain=="number"?H.options.drain:0,Y=performance.now(),C=T=>{const F=Math.min(1,(T-Y)/W2),ae=1-Math.pow(1-F,3);H.set({drain:F>=1?k:B+(k-B)*ae}),v.current=F>=1?null:requestAnimationFrame(C)};v.current=requestAnimationFrame(C)},[]),E=h!==null,S=(e==null?void 0:e.texture)??"topo",x=Xe.useCallback(()=>{var k;p&&((k=_.current)==null||k.set({texture:"white"})),h!==null&&M(h)},[p,h,M]),P=typeof(e==null?void 0:e.drain)=="number"?e.drain:0,D=Xe.useCallback(()=>{var k;p&&((k=_.current)==null||k.set({texture:S})),M(P)},[p,S,P,M]),L=f;return ce.jsxs("div",{ref:m,className:i,style:{position:"relative",...r},onPointerEnter:E?x:void 0,onPointerLeave:E?D:void 0,children:[ce.jsx("canvas",{ref:g,"aria-hidden":"true",style:{display:"block",width:"100%",height:"100%"}}),ce.jsx(L,{style:{position:"absolute",width:1,height:1,padding:0,margin:-1,overflow:"hidden",clip:"rect(0 0 0 0)",whiteSpace:"nowrap",border:0},children:s})]})}const xd=-Math.PI/2,N_=s=>s<0?0:s>1?1:s,P_=s=>s*s*(3-2*s);function yd(s){const e=s.loops();if(!e||e.length===0)return null;const i=[],r=[];let l=0,c=1/0,f=1/0,h=-1/0,p=-1/0;for(const m of e){const g=m.pts;if(!g||g.length===0)return null;i.push(l);let _=0,v=0;for(let b=0;b<g.length;b++){const M=g[b][0],E=g[b][1];M<c&&(c=M),E<f&&(f=E),M>h&&(h=M),E>p&&(p=E),_+=M,v+=E}r.push([_/g.length,v/g.length]),l+=g.length}return!(l>0)||!isFinite(c)?null:{loops:e,starts:i,gcent:r,total:l,minX:c,minY:f,maxX:h,maxY:p}}function q2(){const[s,e]=Xe.useState(!1);return Xe.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const i=window.matchMedia("(prefers-reduced-motion: reduce)"),r=()=>e(i.matches);return r(),i.addEventListener("change",r),()=>i.removeEventListener("change",r)},[]),s}function X2({text:s,phase:e,progress:i,onDone:r,onPhaseChange:l,className:c,style:f,options:h,family:p="Inter, system-ui, sans-serif",weight:m=800,as:g="h1",ringWidth:_,ringScale:v=1,durations:b,runKey:M=0,frozen:E=!1,frozenSteps:S=0}){const x=Xe.useRef(null),P=Xe.useRef(null),D=Xe.useRef(null),L=Xe.useRef(null),k=Xe.useRef(()=>{}),H=q2(),B=e!==void 0,Y=Xe.useMemo(()=>JSON.stringify(h??{}),[h]),C=Xe.useMemo(()=>({...vu.hero,align:"left",...h??{}}),[Y]),T=(b==null?void 0:b.ring)??900,F=(b==null?void 0:b.morph)??1100,[ae,Q]=Xe.useState({phase:"ring",progress:0}),ie=Xe.useRef(E);ie.current=E;const te=Xe.useRef(r);te.current=r;const U=Xe.useRef(l);U.current=l;const z=Xe.useRef(!1),W=Xe.useRef(null),ge=H?"name":B?e:ae.phase,de=H?1:B?i??(e==="name"?1:0):ae.progress;Xe.useEffect(()=>{var ve;if(B)return;if(H){Q({phase:"name",progress:1}),z.current||(z.current=!0,(ve=te.current)==null||ve.call(te));return}z.current=!1,Q({phase:"ring",progress:0});let pe=0,V=performance.now(),q=0;const me=Ae=>{var xt;ie.current||(q+=Ae-V),V=Ae;let Re,Ge;if(q<T?(Re="ring",Ge=q/T):q<T+F?(Re="morph",Ge=(q-T)/F):(Re="name",Ge=1),Q(dt=>dt.phase===Re&&Math.abs(dt.progress-Ge)<1e-4?dt:{phase:Re,progress:Ge}),Re==="name"){z.current||(z.current=!0,(xt=te.current)==null||xt.call(te));return}pe=requestAnimationFrame(me)};return pe=requestAnimationFrame(me),()=>cancelAnimationFrame(pe)},[B,H,T,F,M]),Xe.useEffect(()=>{var pe;W.current!==ge&&(W.current=ge,(pe=U.current)==null||pe.call(U,ge))},[ge]);const N=Xe.useCallback(()=>{const pe=P.current,V=D.current;if(!pe||!V)return;if(ge==="name"){E?(V.hold(!0),S>0?V.advance(S):V.redraw()):(V.hold(!1),V.redraw());return}V.hold(!0);const q=pe.getContext("2d");if(!q)return;const me=pe.getBoundingClientRect(),ve=Math.max(64,Math.round(me.width)),Ae=Math.max(64,Math.round(me.height)),Re=Math.min(2,window.devicePixelRatio||1);q.setTransform(Re,0,0,Re,0,0),q.clearRect(0,0,ve,Ae);const Ge=typeof C.outline=="string"&&C.outline||typeof C.fill=="string"&&C.fill||"#F2E4CE",xt=typeof C.outlineWidth=="number"?C.outlineWidth:1.6,dt=N_(de),tt=L.current;if(!tt){const Oe=_??Math.max(2,xt*1.5),Ve=ge==="ring"?dt:1,ze=ve/2,Pe=Ae/2,Ke=Math.min(ve,Ae)*.3;q.lineWidth=Oe,q.strokeStyle=Ge,q.lineCap="round",q.beginPath(),q.arc(ze,Pe,Ke,xd,xd+Math.PI*2*Ve),q.stroke();return}const{minX:I,minY:Tt,maxX:nt,maxY:rt,total:je}=tt,_t=(I+nt)/2,Ze=(Tt+rt)/2,O=nt-I,w=rt-Tt,X=Math.max(8,.5*Math.min(w*1.15,O*.45)*v),re=ge==="ring"?0:P_(dt),ue=ge==="ring",_e=ue?dt*je:je,Ne=tt.loops,Ue=Ne.length,Fe=.25,ut=_??Math.max(2,xt*1.5);q.lineJoin="round",q.lineCap="round",q.lineWidth=ut+(xt-ut)*re,q.strokeStyle=Ge,q.fillStyle=Ge;let we=null;for(let Oe=0;Oe<Ue;Oe++){const Ve=Ne[Oe].pts,ze=Ve.length,Pe=tt.starts[Oe],Ke=tt.gcent[Oe],gt=Ue>1?Oe/(Ue-1)*Fe:0,yt=ue?0:P_(N_((dt-gt)/(1-gt))),Z=Math.max(0,Math.min(ze,Math.round(_e-Pe)));if(Z<=0)continue;const Be=new Array(ze);let xe=0,Se=0;for(let it=0;it<ze;it++){const Ct=xd+(Pe+it)/je*Math.PI*2,nn=_t+Math.cos(Ct)*X,hn=Ze+Math.sin(Ct)*X;Be[it]=[nn,hn],xe+=nn,Se+=hn}xe/=ze,Se/=ze;let Le=0,Ie=0;for(let it=0;it<ze;it++){const Ct=Be[it][0]-xe,nn=Be[it][1]-Se,hn=Ve[it][0]-Ke[0],Un=Ve[it][1]-Ke[1];Le+=Ct*Ct+nn*nn,Ie+=hn*hn+Un*Un}const De=1+(Math.sqrt(Ie/ze)/Math.max(1e-6,Math.sqrt(Le/ze))-1)*yt,st=xe+(Ke[0]-xe)*yt,ot=Se+(Ke[1]-Se)*yt,Ye=new Array(Z);for(let it=0;it<Z;it++){const Ct=(Be[it][0]-xe)*De,nn=(Be[it][1]-Se)*De,hn=Ve[it][0]-Ke[0],Un=Ve[it][1]-Ke[1];Ye[it]=[st+Ct+(hn-Ct)*yt,ot+nn+(Un-nn)*yt]}if(q.beginPath(),q.moveTo(Ye[0][0],Ye[0][1]),Z===1)q.arc(Ye[0][0],Ye[0][1],q.lineWidth*.5,0,Math.PI*2),q.fill();else{for(let it=1;it<Z-1;it++){const Ct=(Ye[it][0]+Ye[it+1][0])/2,nn=(Ye[it][1]+Ye[it+1][1])/2;q.quadraticCurveTo(Ye[it][0],Ye[it][1],Ct,nn)}q.lineTo(Ye[Z-1][0],Ye[Z-1][1]),q.stroke()}we=Ye[Z-1]}we&&_e<je-.5&&!pl("noShadow")&&(q.save(),q.shadowColor=Ge,q.shadowBlur=q.lineWidth*3,q.beginPath(),q.arc(we[0],we[1],q.lineWidth*1.05,0,Math.PI*2),q.fill(),q.restore())},[ge,de,E,S,C,v,_]);k.current=N,Xe.useEffect(()=>{const pe=P.current,V=x.current;if(!pe||!V)return;const q=Cx(pe,{...C,text:s,family:p,weight:m});D.current=q,L.current=yd(q);const me=Dx(()=>{D.current===q&&(q.rebuild(),L.current=yd(q),k.current())}),ve=new ResizeObserver(me.onResize);return ve.observe(V),typeof document<"u"&&document.fonts&&document.fonts.ready.then(()=>{D.current===q&&(q.rebuild(),L.current=yd(q),k.current())}).catch(()=>{}),k.current(),()=>{ve.disconnect(),me.dispose(),D.current=null,q.stop()}},[s,p,m,Y]),Xe.useEffect(()=>{k.current()},[ge,de,E,S,v,_]);const J=g;return ce.jsxs("div",{ref:x,className:c,style:{position:"relative",...f},children:[ce.jsx("canvas",{ref:P,"aria-hidden":"true",style:{display:"block",width:"100%",height:"100%"}}),ce.jsx(J,{style:{position:"absolute",width:1,height:1,padding:0,margin:-1,overflow:"hidden",clip:"rect(0 0 0 0)",whiteSpace:"nowrap",border:0},children:s})]})}const bd=500,Y2=900,j2=1100;function K2({ringProgress:s=0,introReady:e=!0,onNamed:i}){const[r,l]=Xe.useState(!1),[c,f]=Xe.useState(!1),[h,p]=Xe.useState(!1),[m,g]=Xe.useState(0);Xe.useEffect(()=>{if(!e)return;let v=0;const b=performance.now(),M=()=>{const E=Math.min(1,(performance.now()-b)/j2);g(E),E<1?v=requestAnimationFrame(M):(l(!0),i==null||i())};return v=requestAnimationFrame(M),()=>cancelAnimationFrame(v)},[e,i]),Xe.useEffect(()=>{if(!r)return;i==null||i();const v=window.setTimeout(()=>p(!0),bd),b=window.setTimeout(()=>f(!0),Y2);return()=>{window.clearTimeout(v),window.clearTimeout(b)}},[r,i]);const _=r&&c;return ce.jsx("section",{className:"hero-veil relative min-h-screen flex flex-col justify-center md:justify-start px-6 pt-14 md:pt-0",children:ce.jsxs("div",{className:"relative w-full max-w-[1180px] mx-auto pt-10 pb-10 md:pt-36 md:pb-0 lg:pt-44",children:[ce.jsx("div",{className:"hero-glow","aria-hidden":"true"}),ce.jsxs("div",{className:"relative over-sky",children:[ce.jsxs("div",{className:"relative w-full h-[30vh] min-h-[110px]",children:[ce.jsx("div",{className:"absolute inset-0 transition-opacity ease-out",style:{opacity:r?1:0,transitionDuration:`${bd}ms`,pointerEvents:r?"auto":"none"},children:ce.jsx(Ux,{text:$c.name,as:"h1",hoverFill:!0,hoverDrain:0,options:{...vu.hero,align:"left"},className:"w-full h-full font-[800] tracking-[-0.05em] text-white"})}),!h&&ce.jsx("div",{className:"absolute inset-0 transition-opacity ease-out",style:{opacity:r?0:1,transitionDuration:`${bd}ms`,pointerEvents:r?"none":"auto"},children:ce.jsx(X2,{text:$c.name,as:"h1",phase:r?"name":e?"morph":"ring",progress:e?m:s,options:{...vu.hero,align:"left"},className:"w-full h-full font-[800] tracking-[-0.05em] text-white"})})]}),ce.jsxs("div",{className:"transition-opacity duration-700 ease-out",style:{opacity:_?1:0,pointerEvents:_?"auto":"none"},children:[ce.jsx("p",{className:"hero-sub t-lead mt-6 max-w-[760px]",children:$c.line2}),ce.jsx("div",{className:"rule-sweep mt-8 w-full max-w-[440px]","aria-hidden":"true"}),ce.jsx("p",{className:"hero-sub t-body mt-6 max-w-[560px]",children:$c.subtitle}),ce.jsx("div",{className:"mt-10",children:ce.jsx(Up,{})})]})]}),ce.jsxs("div",{className:"mt-16 md:mt-20 lg:mt-24 flex flex-col items-start gap-3 transition-opacity duration-700 ease-out",style:{opacity:_?1:0},children:[ce.jsx("span",{className:"t-label",children:"scroll"}),ce.jsx("span",{className:"scroll-line","aria-hidden":"true"})]})]})})}function to({id:s,kicker:e,title:i,children:r,className:l=""}){return ce.jsx("section",{id:s,className:`relative ${l}`,children:ce.jsxs("div",{className:"max-w-[1180px] mx-auto px-6 sm:px-8 lg:px-10 py-[54px] lg:py-[76px]",children:[ce.jsxs("header",{className:"mb-10 lg:mb-14",children:[e&&ce.jsx("div",{className:"t-label mb-4",children:e}),ce.jsx(Ux,{text:i,as:"h2",family:"Noto Sans, sans-serif",weight:800,options:{...vu.title,align:"left"},className:"w-full h-[56px] sm:h-[72px] lg:h-[92px]"})]}),r]})})}const O_="border-t border-white/[0.08] pt-10",B_="t-label text-cosmic-purple mb-4";function Z2(){return ce.jsx(to,{id:"about",kicker:"About",title:"Who I Am",children:ce.jsxs("div",{className:"space-y-10",children:[ce.jsx("div",{className:"t-body space-y-5",children:C_.paragraphs.map(s=>ce.jsx("p",{children:s},s))}),ce.jsxs("div",{className:O_,children:[ce.jsx("div",{className:B_,children:"Currently interested in"}),ce.jsx("div",{className:"flex flex-wrap gap-2",children:C_.interests.map(s=>ce.jsx("span",{className:"badge",children:s},s))})]}),ce.jsxs("div",{className:O_,children:[ce.jsx("div",{className:B_,children:"Toolkit"}),ce.jsx("div",{className:"space-y-3",children:C2.map(s=>ce.jsxs("div",{className:"grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-5 items-baseline",children:[ce.jsx("div",{className:"t-meta text-white/40",children:s.label}),ce.jsx("div",{className:"t-meta leading-relaxed",children:s.items.join("  ·  ")})]},s.label))})]})]})})}function Lx({heading:s,org:e,period:i,bullets:r,tags:l=[]}){return ce.jsxs("div",{className:"py-8",children:[ce.jsxs("div",{className:"flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",children:[ce.jsx("h3",{className:"t-body font-semibold leading-snug",children:s}),ce.jsx("span",{className:"t-meta shrink-0",children:i})]}),ce.jsx("div",{className:"t-meta mt-2",children:e}),ce.jsx("ul",{className:"mt-5 space-y-3",children:r.map(c=>ce.jsxs("li",{className:"t-body flex gap-3",children:[ce.jsx("span",{className:"mt-[11px] h-[3px] w-[3px] shrink-0 bg-white/40","aria-hidden":"true"}),ce.jsx("span",{children:c})]},c))}),l.length>0&&ce.jsx("div",{className:"flex flex-wrap gap-2 mt-5",children:l.map(c=>ce.jsx("span",{className:"badge",children:c},c))})]})}function Q2(){return ce.jsxs(to,{id:"experience",kicker:"Industry",title:"Experience",children:[ce.jsx("p",{className:"t-body mb-10",children:"I'm still a student, so I'm actively looking for opportunities!"}),ce.jsx("div",{className:"divide-y divide-white/[0.08]",children:D2.map(s=>ce.jsx(Lx,{heading:s.heading,org:s.org,period:s.period,bullets:s.bullets,tags:s.tags},s.heading+s.org))})]})}function J2(){return ce.jsx(to,{id:"research",kicker:"Research",title:"Research",children:ce.jsx("div",{className:"divide-y divide-white/[0.08]",children:U2.map(s=>ce.jsx(Lx,{heading:s.heading,org:s.org,period:s.period,bullets:s.bullets,tags:s.tags},s.heading+s.org))})})}const $2="min-h-[340px] sm:min-h-[300px]";function z_({dir:s}){return ce.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",className:"h-4 w-4",fill:"none",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",children:s==="prev"?ce.jsx("path",{d:"M15 5l-7 7 7 7"}):ce.jsx("path",{d:"M9 5l7 7-7 7"})})}function eR({projects:s}){const e=s.length,[i,r]=Xe.useState(0),l=Xe.useRef(null),c=Xe.useCallback(m=>r(g=>Math.min(e-1,Math.max(0,g+m))),[e]);Xe.useEffect(()=>{r(m=>Math.min(m,Math.max(0,e-1)))},[e]);const f=m=>{m.key==="ArrowLeft"?(m.preventDefault(),c(-1)):m.key==="ArrowRight"&&(m.preventDefault(),c(1))};if(e===0)return null;const h=i===0,p=i===e-1;return ce.jsxs("div",{ref:l,role:"region","aria-roledescription":"carousel","aria-label":"Projects",tabIndex:0,onKeyDown:f,className:"outline-none focus-visible:ring-1 focus-visible:ring-white/30 rounded-2xl",children:[ce.jsx("div",{className:"overflow-hidden","aria-live":"polite",children:ce.jsx("div",{className:"flex transition-transform duration-500 ease-out motion-reduce:transition-none",style:{transform:`translateX(-${i*100}%)`},children:s.map((m,g)=>ce.jsx("div",{className:"w-full shrink-0 px-0.5","aria-hidden":g!==i,role:"group","aria-roledescription":"slide","aria-label":`${g+1} of ${e}`,children:ce.jsxs("article",{className:`${$2} h-full flex flex-col rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-[2px] p-6 sm:p-7`,children:[ce.jsxs("div",{className:"flex items-start justify-between gap-4",children:[ce.jsxs("div",{children:[ce.jsx("h3",{className:"t-body font-semibold leading-snug",children:m.title}),m.period&&ce.jsx("div",{className:"t-meta mt-2",children:m.period})]}),ce.jsx("span",{className:"badge uppercase tracking-widest shrink-0",children:m.status})]}),ce.jsx("p",{className:"t-body mt-4 mb-5",children:m.description}),ce.jsx("div",{className:"mt-auto flex flex-wrap gap-2",children:m.tags.map(_=>ce.jsx("span",{className:"badge",children:_},_))})]})},m.title))})}),ce.jsxs("div",{className:"mt-5 flex items-center justify-between",children:[ce.jsxs("div",{className:"t-meta tabular-nums","aria-hidden":"true",children:[String(i+1).padStart(2,"0"),ce.jsxs("span",{className:"opacity-40",children:[" / ",String(e).padStart(2,"0")]})]}),ce.jsxs("div",{className:"flex items-center gap-2",children:[ce.jsx("button",{type:"button",onClick:()=>c(-1),disabled:h,"aria-label":"Previous project",className:"grid h-9 w-9 place-items-center rounded-full border border-white/12 text-white/80 transition hover:border-white/30 hover:text-white disabled:cursor-default disabled:opacity-25 disabled:hover:border-white/12 disabled:hover:text-white/80",children:ce.jsx(z_,{dir:"prev"})}),ce.jsx("button",{type:"button",onClick:()=>c(1),disabled:p,"aria-label":"Next project",className:"grid h-9 w-9 place-items-center rounded-full border border-white/12 text-white/80 transition hover:border-white/30 hover:text-white disabled:cursor-default disabled:opacity-25 disabled:hover:border-white/12 disabled:hover:text-white/80",children:ce.jsx(z_,{dir:"next"})})]})]})]})}function tR(){return ce.jsx(to,{id:"projects",kicker:"Projects",title:"What I'm Building",children:ce.jsx(eR,{projects:L2})})}function nR(){return ce.jsxs(to,{id:"blog",kicker:"Writing",title:D_.heading,className:"min-h-0",children:[ce.jsx("p",{className:"t-body mb-8",children:D_.text}),ce.jsx("span",{className:"badge uppercase tracking-widest",children:"coming soon"})]})}function iR(){return ce.jsxs(to,{id:"contact",kicker:"Contact",title:"Get in Touch",children:[ce.jsx("p",{className:"t-body mb-8",children:_d.blurb}),ce.jsx(Up,{size:"lg"}),ce.jsx("a",{href:_d.resume,target:"_blank",rel:"noopener noreferrer",className:"card t-meta inline-flex items-center gap-3 mt-8 !px-5 !py-3 hover:border-cosmic-purple/40 transition-colors group",children:ce.jsxs("span",{className:"t-body group-hover:text-cosmic-purple transition-colors",children:[_d.resumeLabel," →"]})})]})}const Fr=(1+Math.sqrt(5))/2,Sd=1/Fr;function sr(s){const[e,i,r]=s,l=new Set,c=[];for(const f of[1,-1])for(const h of[1,-1])for(const p of[1,-1]){const m=[f*e+0,h*i+0,p*r+0],g=m.join(",");l.has(g)||(l.add(g),c.push(m))}return c}const F_=[{name:"tetrahedron",vertices:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]]},{name:"cube",vertices:sr([1,1,1])},{name:"octahedron",vertices:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]},{name:"dodecahedron",vertices:[...sr([1,1,1]),...sr([0,Sd,Fr]),...sr([Sd,Fr,0]),...sr([Fr,0,Sd])]},{name:"icosahedron",vertices:[...sr([0,1,Fr]),...sr([1,Fr,0]),...sr([Fr,0,1])]}];function aR(s){const e=(c,f)=>Math.hypot(c[0]-f[0],c[1]-f[1],c[2]-f[2]);let i=1/0;for(let c=0;c<s.length;c++)for(let f=c+1;f<s.length;f++){const h=e(s[c],s[f]);h>1e-6&&h<i&&(i=h)}if(!Number.isFinite(i))return[];const r=i*1.02,l=[];for(let c=0;c<s.length;c++)for(let f=c+1;f<s.length;f++)e(s[c],s[f])<=r&&l.push([c,f]);return l}function el({index:s,className:e=""}){const i=Xe.useRef(null),r=F_[s%F_.length];return Xe.useEffect(()=>{const l=i.current;if(!l)return;const c=l.getContext("2d");if(!c)return;const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches,h=aR(r.vertices),p=Math.max(...r.vertices.map(U=>Math.hypot(...U)));let m=0,g=0,_=1,v=-.5,b=.6,M=f?0:.012,E=f?0:.042,S=!1,x=!1,P=0,D=0;const L=()=>{const U=l.getBoundingClientRect();_=Math.min(window.devicePixelRatio||1,2),m=U.width,g=U.height,l.width=Math.round(m*_),l.height=Math.round(g*_),c.setTransform(_,0,0,_,0,0)},k=new ResizeObserver(L);k.observe(l),L();const H=(U,z)=>Math.sin(U*6.1+z)*.6+Math.sin(U*13.7+z*1.7)*.3+Math.sin(U*3.3+z*2.3)*.1,B=U=>{const[z,W,ge]=U,de=Math.cos(b),N=Math.sin(b),J=Math.cos(v),pe=Math.sin(v),V=z*de+ge*N,q=-z*N+ge*de,me=W*J-q*pe,ve=W*pe+q*J,Ae=1/(1+ve*.22),Re=Math.min(m,g)*.34/p;return{x:m/2+V*Re*Ae,y:g/2+me*Re*Ae,z:ve}};let Y=0,C=!1,T=0;const F=U=>{T||(T=U);const z=(U-T)/1e3;S||(v+=M,b+=E,x?(M*=.9,E*=.9,Math.abs(M)<1e-4&&(M=0),Math.abs(E)<1e-4&&(E=0)):(M+=(.012-M)*.04,E+=(.042-E)*.04)),c.clearRect(0,0,m,g);const W=r.vertices.map(B),ge=h.map(([de,N])=>({i:de,j:N,z:(W[de].z+W[N].z)/2})).sort((de,N)=>N.z-de.z);for(const{i:de,j:N}of ge){const J=W[de],pe=W[N],V=(J.z+pe.z)/2,q=.58-Math.max(-1,Math.min(1,V))*.16,me=pe.x-J.x,ve=pe.y-J.y,Ae=Math.hypot(me,ve)||1,Re=-ve/Ae,Ge=me/Ae,xt=5,dt=1.5;c.beginPath();for(let tt=0;tt<=xt;tt++){const I=tt/xt,Tt=H(I*3.2+de*1.7+N*.9,z*.6)*dt,nt=J.x+me*I+Re*Tt,rt=J.y+ve*I+Ge*Tt;tt===0?c.moveTo(nt,rt):c.lineTo(nt,rt)}c.strokeStyle=`rgba(255,255,255,${q.toFixed(3)})`,c.lineWidth=2,c.lineJoin="round",c.lineCap="round",c.stroke()}C&&(Y=requestAnimationFrame(F))},ae=new IntersectionObserver(([U])=>{const z=U.isIntersecting;z&&!C?(C=!0,Y=requestAnimationFrame(F)):!z&&C&&(C=!1,cancelAnimationFrame(Y))},{rootMargin:"120px"});ae.observe(l);const Q=U=>{S=!0,P=U.clientX,D=U.clientY,l.setPointerCapture(U.pointerId)},ie=U=>{if(!S)return;x=!0;const z=U.clientX-P,W=U.clientY-D;P=U.clientX,D=U.clientY,b+=z*.008,v+=W*.008,E=z*.008,M=W*.008},te=()=>{S=!1};return l.addEventListener("pointerdown",Q),l.addEventListener("pointermove",ie),l.addEventListener("pointerup",te),l.addEventListener("pointercancel",te),()=>{cancelAnimationFrame(Y),ae.disconnect(),k.disconnect(),l.removeEventListener("pointerdown",Q),l.removeEventListener("pointermove",ie),l.removeEventListener("pointerup",te),l.removeEventListener("pointercancel",te)}},[r]),ce.jsx("div",{className:`flex items-center justify-center py-1 ${e}`,"aria-hidden":"true",children:ce.jsx("canvas",{ref:i,className:"w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] cursor-grab active:cursor-grabbing touch-none"})})}function rR(){return ce.jsx("footer",{className:"border-t border-white/[0.08] py-6",children:ce.jsxs("div",{className:"max-w-[1180px] mx-auto px-6 sm:px-8 lg:px-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1",children:[ce.jsx("span",{className:"t-meta",children:Rx.handle}),ce.jsx("span",{className:"t-meta text-white/35",children:"Milky Way texture: ESO/S. Brunier (CC BY 4.0)"}),ce.jsx("span",{className:"t-meta text-white/35",children:new Date().getFullYear()})]})})}function sR(){const[s,e]=Xe.useState(0),[i,r]=Xe.useState(!1),[l,c]=Xe.useState(!1),[f,h]=Xe.useState(!1),[p,m]=Xe.useState(!1);Xe.useEffect(()=>{if(p)return;const D=window.setTimeout(()=>m(!0),2500);return()=>window.clearTimeout(D)},[p]),Xe.useEffect(()=>{if(p)return;const D=()=>m(!0),L=["keydown","pointerdown","wheel","touchstart"];for(const k of L)window.addEventListener(k,D,{passive:!0});return()=>{for(const k of L)window.removeEventListener(k,D)}},[p]);const _=T2({progress:s,done:p||i&&l}),v=_>=.999;A2(!v);const b=Xe.useRef({introReady:!1,named:!1});b.current={introReady:v,named:f};const M=Xe.useRef(-1);Xe.useEffect(()=>{var L;let D=!1;return(L=document.fonts)==null||L.ready.then(()=>{D||c(!0)}),()=>{D=!0}},[]);const E=Xe.useCallback(D=>e(D),[]),S=Xe.useCallback(()=>{r(!0)},[]),x=Xe.useCallback(()=>{M.current=performance.now(),h(!0)},[]);Xe.useEffect(()=>{},[]);const P=typeof window<"u"&&new URLSearchParams(window.location.search).has("skyOnly");return Xe.useEffect(()=>{var D;P&&((D=document.getElementById("boot-loader"))==null||D.remove(),document.documentElement.removeAttribute("data-loading"))},[P]),P?ce.jsx("div",{className:"relative min-h-screen bg-black",children:ce.jsx(R_,{onProgress:E,onReady:S,veiled:!1})}):ce.jsxs("div",{className:"relative min-h-screen bg-black",children:[ce.jsx(R_,{onProgress:E,onReady:S,veiled:!f}),ce.jsx("div",{"aria-hidden":"true",className:"fixed inset-0 z-10 bg-black pointer-events-none transition-opacity ease-out",style:{opacity:f?0:1,transitionDuration:pl("noVeilFade")?"0ms":"900ms"}}),ce.jsx("div",{className:"fixed inset-0 z-30 bg-gradient-to-b from-black/20 via-transparent to-black/50 pointer-events-none"}),ce.jsxs("div",{className:"relative z-20",children:[ce.jsx(I2,{visible:f}),ce.jsxs("main",{children:[ce.jsx(K2,{ringProgress:_,introReady:v,onNamed:x}),ce.jsx(Z2,{}),ce.jsx(el,{index:0}),ce.jsx(Q2,{}),ce.jsx(el,{index:1}),ce.jsx(J2,{}),ce.jsx(el,{index:2}),ce.jsx(tR,{}),ce.jsx(el,{index:3}),ce.jsx(nR,{}),ce.jsx(el,{index:4}),ce.jsx(iR,{})]}),ce.jsx(rR,{})]})]})}const I_=6e3,Wr=performance.now(),wa=[],Vs=[],Hs=[],ks=[],Fs=[],Md=50;let H_,fp=null,nl=0,hp=Wr;function Nx(s){const e=s-hp;hp=s;let i="",r;if(fp)try{const l=fp();i=l.phase,r=l.values}catch{}wa.push({t:s-Wr,dt:e,phase:i,probe:r}),wa.length>I_&&wa.splice(0,wa.length-I_),nl=requestAnimationFrame(Nx)}function oR(){if(typeof window>"u"||typeof requestAnimationFrame!="function")return;const s=performance.getEntriesByType("navigation")[0];s&&(Vs.push({t:0,label:`nav:domInteractive=${Math.round(s.domInteractive)}ms`}),Vs.push({t:0,label:`nav:loadEventEnd=${Math.round(s.loadEventEnd)}ms`}));try{new PerformanceObserver(i=>{for(const r of i.getEntries())Hs.push({t:r.startTime-Wr,dur:r.duration})}).observe({entryTypes:["longtask"]})}catch{}try{new PerformanceObserver(i=>{for(const r of i.getEntries()){const l=r,c=r.startTime-Wr;ks.push({t:Math.round(c),dur:Math.round(r.duration),blocking:Math.round(l.blockingDuration??0),renderStart:Math.round((l.renderStart??r.startTime)-r.startTime),styleAndLayout:Math.round((l.styleAndLayoutStart??l.renderStart??r.startTime)-r.startTime),scripts:(l.scripts??[]).slice(0,4).map(f=>({name:(f.name||"(anon)").slice(0,60),dur:Math.round(f.duration??0),source:(f.sourceURL||"").split("/").slice(-1)[0].slice(0,40)}))})}}).observe({entryTypes:["long-animation-frame"]})}catch{}nl=requestAnimationFrame(Nx)}const lR={mark(s){Vs.push({t:performance.now()-Wr,label:s})},setProbe(s){fp=s},startHeartbeat(){if(H_!==void 0)return;let s=performance.now()+Md;H_=window.setInterval(()=>{const e=performance.now(),i=e-s;i>25&&Fs.push({t:Math.round(e-Wr),late:Math.round(i)}),s=e+Md},Md)},reset(){wa.length=0,Vs.length=0,Hs.length=0,ks.length=0,Fs.length=0,hp=performance.now()},dump(){return{startedAt:Wr,frames:wa,marks:Vs,longTasks:Hs,longFrames:ks,heartbeats:Fs,skyDebug:window.__skyDebug??null}},summary(){const s=[],e=new Map;for(const f of wa){const h=f.phase||"(unlabelled)";e.has(h)||(e.set(h,[]),s.push(h)),e.get(h).push(f.dt)}const i=f=>{const h=[...f].sort((g,_)=>g-_),p=f.reduce((g,_)=>g+_,0)/f.length,m=g=>h[Math.min(h.length-1,Math.floor(h.length*g))];return{n:f.length,fps:+(1e3/p).toFixed(1),avg:+p.toFixed(1),p50:m(.5),p95:m(.95),worst:h[h.length-1]}},r=[];r.push("phase                 frames   fps    avg    p50    p95   worst");for(const f of s){const h=i(e.get(f));r.push(`${f.padEnd(20)} ${String(h.n).padStart(6)} ${String(h.fps).padStart(6)} ${String(h.avg).padStart(6)} ${String(h.p50).padStart(6)} ${String(h.p95).padStart(6)} ${String(h.worst).padStart(7)}`)}r.push(""),r.push(`long tasks (>=50ms): ${Hs.length}`);const l=Fs.reduce((f,h)=>f+h.late,0);r.push(`main-thread heartbeat: ${Fs.length} late callbacks, ${l}ms total late`+(Hs.length===0?"  [longtask API unavailable -> heartbeat is the real signal]":""));for(const f of[...Fs].sort((h,p)=>p.late-h.late).slice(0,10))r.push(`  t=${f.t}ms late=${f.late}ms`);for(const f of Hs.slice(0,15))r.push(`  t=${Math.round(f.t)}ms dur=${Math.round(f.dur)}ms`);if(ks.length){r.push(""),r.push(`long animation frames (>=50ms): ${ks.length}`);for(const f of[...ks].sort((h,p)=>p.dur-h.dur).slice(0,8)){r.push(`  t=${f.t}ms dur=${f.dur}ms blocking=${f.blocking}ms renderStart=+${f.renderStart} styleLayout=+${f.styleAndLayout}`);for(const h of f.scripts)r.push(`      script ${h.dur}ms ${h.name} (${h.source})`)}}r.push(""),r.push("worst frames:");const c=[...wa].sort((f,h)=>h.dt-f.dt).slice(0,12);for(const f of c)r.push(`  t=${Math.round(f.t)}ms dt=${Math.round(f.dt)}ms [${f.phase||"?"}]`);r.push(""),r.push("marks:");for(const f of Vs)r.push(`  t=${Math.round(f.t)}ms ${f.label}`);return r.join(`
`)},stop(){nl&&cancelAnimationFrame(nl),nl=0},get frameCount(){return wa.length}};typeof window<"u"&&(window.__perfLog=lR,oR());var k_;(k_=window.__perfLog)==null||k_.startHeartbeat();jb.createRoot(document.getElementById("root")).render(ce.jsx(Xe.StrictMode,{children:ce.jsx(sR,{})}));
