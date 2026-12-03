(function(){const g=document.createElement("link").relList;if(g&&g.supports&&g.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))c(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const U of p.addedNodes)U.tagName==="LINK"&&U.rel==="modulepreload"&&c(U)}).observe(document,{childList:!0,subtree:!0});function h(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function c(d){if(d.ep)return;d.ep=!0;const p=h(d);fetch(d.href,p)}})();var Bc={exports:{}},Si={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nm;function lv(){if(Nm)return Si;Nm=1;var r=Symbol.for("react.transitional.element"),g=Symbol.for("react.fragment");function h(c,d,p){var U=null;if(p!==void 0&&(U=""+p),d.key!==void 0&&(U=""+d.key),"key"in d){p={};for(var q in d)q!=="key"&&(p[q]=d[q])}else p=d;return d=p.ref,{$$typeof:r,type:c,key:U,ref:d!==void 0?d:null,props:p}}return Si.Fragment=g,Si.jsx=h,Si.jsxs=h,Si}var Cm;function av(){return Cm||(Cm=1,Bc.exports=lv()),Bc.exports}var o=av(),kc={exports:{}},$={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Um;function iv(){if(Um)return $;Um=1;var r=Symbol.for("react.transitional.element"),g=Symbol.for("react.portal"),h=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),U=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),w=Symbol.for("react.memo"),H=Symbol.for("react.lazy"),T=Symbol.for("react.activity"),R=Symbol.for("react.view_transition"),J=Symbol.iterator;function Ut(v){return v===null||typeof v!="object"?null:(v=J&&v[J]||v["@@iterator"],typeof v=="function"?v:null)}var lt={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},j=Object.assign,pt={};function Rt(v,_,z){this.props=v,this.context=_,this.refs=pt,this.updater=z||lt}Rt.prototype.isReactComponent={},Rt.prototype.setState=function(v,_){if(typeof v!="object"&&typeof v!="function"&&v!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,v,_,"setState")},Rt.prototype.forceUpdate=function(v){this.updater.enqueueForceUpdate(this,v,"forceUpdate")};function at(){}at.prototype=Rt.prototype;function jt(v,_,z){this.props=v,this.context=_,this.refs=pt,this.updater=z||lt}var Jt=jt.prototype=new at;Jt.constructor=jt,j(Jt,Rt.prototype),Jt.isPureReactComponent=!0;var Gt=Array.isArray;function W(){}var et={H:null,A:null,T:null,S:null},ue=Object.prototype.hasOwnProperty;function I(v,_,z){var Y=z.ref;return{$$typeof:r,type:v,key:_,ref:Y!==void 0?Y:null,props:z}}function F(v,_){return I(v.type,_,v.props)}function Dt(v){return typeof v=="object"&&v!==null&&v.$$typeof===r}function Oe(v){var _={"=":"=0",":":"=2"};return"$"+v.replace(/[=:]/g,function(z){return _[z]})}var Ie=/\/+/g;function Qt(v,_){return typeof v=="object"&&v!==null&&v.key!=null?Oe(""+v.key):_.toString(36)}function B(v){switch(v.status){case"fulfilled":return v.value;case"rejected":throw v.reason;default:switch(typeof v.status=="string"?v.then(W,W):(v.status="pending",v.then(function(_){v.status==="pending"&&(v.status="fulfilled",v.value=_)},function(_){v.status==="pending"&&(v.status="rejected",v.reason=_)})),v.status){case"fulfilled":return v.value;case"rejected":throw v.reason}}throw v}function X(v,_,z,Y,it){var ot=typeof v;(ot==="undefined"||ot==="boolean")&&(v=null);var mt=!1;if(v===null)mt=!0;else switch(ot){case"bigint":case"string":case"number":mt=!0;break;case"object":switch(v.$$typeof){case r:case g:mt=!0;break;case H:return mt=v._init,X(mt(v._payload),_,z,Y,it)}}if(mt)return it=it(v),mt=Y===""?"."+Qt(v,0):Y,Gt(it)?(z="",mt!=null&&(z=mt.replace(Ie,"$&/")+"/"),X(it,_,z,"",function(Mt){return Mt})):it!=null&&(Dt(it)&&(it=F(it,z+(it.key==null||v&&v.key===it.key?"":(""+it.key).replace(Ie,"$&/")+"/")+mt)),_.push(it)),1;mt=0;var Q=Y===""?".":Y+":";if(Gt(v))for(var D=0;D<v.length;D++)Y=v[D],ot=Q+Qt(Y,D),mt+=X(Y,_,z,ot,it);else if(D=Ut(v),typeof D=="function")for(v=D.call(v),D=0;!(Y=v.next()).done;)Y=Y.value,ot=Q+Qt(Y,D++),mt+=X(Y,_,z,ot,it);else if(ot==="object"){if(typeof v.then=="function")return X(B(v),_,z,Y,it);throw _=String(v),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(v).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.")}return mt}function Z(v,_,z){if(v==null)return v;var Y=[],it=0;return X(v,Y,"","",function(ot){return _.call(z,ot,it++)}),Y}function St(v){if(v._status===-1){var _=v._result,z=_();z.then(function(Y){(v._status===0||v._status===-1)&&(v._status=1,v._result=Y,z.status===void 0&&(z.status="fulfilled",z.value=Y))},function(Y){(v._status===0||v._status===-1)&&(v._status=2,v._result=Y,z.status===void 0&&(z.status="rejected",z.reason=Y))}),v._status===-1&&(v._status=0,v._result=z)}if(v._status===1)return v._result.default;throw v._result}var gt=typeof reportError=="function"?reportError:function(v){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var _=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof v=="object"&&v!==null&&typeof v.message=="string"?String(v.message):String(v),error:v});if(!window.dispatchEvent(_))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",v);return}console.error(v)};function be(v){var _=et.T,z={};z.types=_!==null?_.types:null,et.T=z;try{var Y=v(),it=et.S;it!==null&&it(z,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(W,gt)}catch(ot){gt(ot)}finally{_!==null&&z.types!==null&&(_.types=z.types),et.T=_}}function He(v){var _=et.T;if(_!==null){var z=_.types;z===null?_.types=[v]:z.indexOf(v)===-1&&z.push(v)}else be(He.bind(null,v))}var dn={map:Z,forEach:function(v,_,z){Z(v,function(){_.apply(this,arguments)},z)},count:function(v){var _=0;return Z(v,function(){_++}),_},toArray:function(v){return Z(v,function(_){return _})||[]},only:function(v){if(!Dt(v))throw Error("React.Children.only expected to receive a single React element child.");return v}};return $.Activity=T,$.Children=dn,$.Component=Rt,$.Fragment=h,$.Profiler=d,$.PureComponent=jt,$.StrictMode=c,$.Suspense=O,$.ViewTransition=R,$.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=et,$.__COMPILER_RUNTIME={__proto__:null,c:function(v){return et.H.useMemoCache(v)}},$.addTransitionType=He,$.cache=function(v){return function(){return v.apply(null,arguments)}},$.cacheSignal=function(){return null},$.cloneElement=function(v,_,z){if(v==null)throw Error("The argument must be a React element, but you passed "+v+".");var Y=j({},v.props),it=v.key;if(_!=null)for(ot in _.key!==void 0&&(it=""+_.key),_)!ue.call(_,ot)||ot==="key"||ot==="__self"||ot==="__source"||ot==="ref"&&_.ref===void 0||(Y[ot]=_[ot]);var ot=arguments.length-2;if(ot===1)Y.children=z;else if(1<ot){for(var mt=Array(ot),Q=0;Q<ot;Q++)mt[Q]=arguments[Q+2];Y.children=mt}return I(v.type,it,Y)},$.createContext=function(v){return v={$$typeof:U,_currentValue:v,_currentValue2:v,_threadCount:0,Provider:null,Consumer:null},v.Provider=v,v.Consumer={$$typeof:p,_context:v},v},$.createElement=function(v,_,z){var Y,it={},ot=null;if(_!=null)for(Y in _.key!==void 0&&(ot=""+_.key),_)ue.call(_,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(it[Y]=_[Y]);var mt=arguments.length-2;if(mt===1)it.children=z;else if(1<mt){for(var Q=Array(mt),D=0;D<mt;D++)Q[D]=arguments[D+2];it.children=Q}if(v&&v.defaultProps)for(Y in mt=v.defaultProps,mt)it[Y]===void 0&&(it[Y]=mt[Y]);return I(v,ot,it)},$.createRef=function(){return{current:null}},$.forwardRef=function(v){return{$$typeof:q,render:v}},$.isValidElement=Dt,$.lazy=function(v){return{$$typeof:H,_payload:{_status:-1,_result:v},_init:St}},$.memo=function(v,_){return{$$typeof:w,type:v,compare:_===void 0?null:_}},$.startTransition=be,$.unstable_useCacheRefresh=function(){return et.H.useCacheRefresh()},$.use=function(v){return et.H.use(v)},$.useActionState=function(v,_,z){return et.H.useActionState(v,_,z)},$.useCallback=function(v,_){return et.H.useCallback(v,_)},$.useContext=function(v){return et.H.useContext(v)},$.useDebugValue=function(){},$.useDeferredValue=function(v,_){return et.H.useDeferredValue(v,_)},$.useEffect=function(v,_){return et.H.useEffect(v,_)},$.useEffectEvent=function(v){return et.H.useEffectEvent(v)},$.useId=function(){return et.H.useId()},$.useImperativeHandle=function(v,_,z){return et.H.useImperativeHandle(v,_,z)},$.useInsertionEffect=function(v,_){return et.H.useInsertionEffect(v,_)},$.useLayoutEffect=function(v,_){return et.H.useLayoutEffect(v,_)},$.useMemo=function(v,_){return et.H.useMemo(v,_)},$.useOptimistic=function(v,_){return et.H.useOptimistic(v,_)},$.useReducer=function(v,_,z){return et.H.useReducer(v,_,z)},$.useRef=function(v){return et.H.useRef(v)},$.useState=function(v){return et.H.useState(v)},$.useSyncExternalStore=function(v,_,z){return et.H.useSyncExternalStore(v,_,z)},$.useTransition=function(){return et.H.useTransition()},$.version="19.3.1",$}var Dm;function Zc(){return Dm||(Dm=1,kc.exports=iv()),kc.exports}var ft=Zc(),Gc={exports:{}},bi={},wc={exports:{}},Vc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zm;function uv(){return zm||(zm=1,(function(r){function g(B,X){var Z=B.length;B.push(X);t:for(;0<Z;){var St=Z-1>>>1,gt=B[St];if(0<d(gt,X))B[St]=X,B[Z]=gt,Z=St;else break t}}function h(B){return B.length===0?null:B[0]}function c(B){if(B.length===0)return null;var X=B[0],Z=B.pop();if(Z!==X){B[0]=Z;t:for(var St=0,gt=B.length,be=gt>>>1;St<be;){var He=2*(St+1)-1,dn=B[He],v=He+1,_=B[v];if(0>d(dn,Z))v<gt&&0>d(_,dn)?(B[St]=_,B[v]=Z,St=v):(B[St]=dn,B[He]=Z,St=He);else if(v<gt&&0>d(_,Z))B[St]=_,B[v]=Z,St=v;else break t}}return X}function d(B,X){var Z=B.sortIndex-X.sortIndex;return Z!==0?Z:B.id-X.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;r.unstable_now=function(){return p.now()}}else{var U=Date,q=U.now();r.unstable_now=function(){return U.now()-q}}var O=[],w=[],H=1,T=null,R=3,J=!1,Ut=!1,lt=!1,j=!1,pt=typeof setTimeout=="function"?setTimeout:null,Rt=typeof clearTimeout=="function"?clearTimeout:null,at=typeof setImmediate<"u"?setImmediate:null;function jt(B){for(var X=h(w);X!==null;){if(X.callback===null)c(w);else if(X.startTime<=B)c(w),X.sortIndex=X.expirationTime,g(O,X);else break;X=h(w)}}function Jt(B){if(lt=!1,jt(B),!Ut)if(h(O)!==null)Ut=!0,Gt||(Gt=!0,Dt());else{var X=h(w);X!==null&&Qt(Jt,X.startTime-B)}}var Gt=!1,W=-1,et=5,ue=-1;function I(){return j?!0:!(r.unstable_now()-ue<et)}function F(){if(j=!1,Gt){var B=r.unstable_now();ue=B;var X=!0;try{t:{Ut=!1,lt&&(lt=!1,Rt(W),W=-1),J=!0;var Z=R;try{e:{for(jt(B),T=h(O);T!==null&&!(T.expirationTime>B&&I());){var St=T.callback;if(typeof St=="function"){T.callback=null,R=T.priorityLevel;var gt=St(T.expirationTime<=B);if(B=r.unstable_now(),typeof gt=="function"){T.callback=gt,jt(B),X=!0;break e}T===h(O)&&c(O),jt(B)}else c(O);T=h(O)}if(T!==null)X=!0;else{var be=h(w);be!==null&&Qt(Jt,be.startTime-B),X=!1}}break t}finally{T=null,R=Z,J=!1}X=void 0}}finally{X?Dt():Gt=!1}}}var Dt;if(typeof at=="function")Dt=function(){at(F)};else if(typeof MessageChannel<"u"){var Oe=new MessageChannel,Ie=Oe.port2;Oe.port1.onmessage=F,Dt=function(){Ie.postMessage(null)}}else Dt=function(){pt(F,0)};function Qt(B,X){W=pt(function(){B(r.unstable_now())},X)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):et=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return R},r.unstable_next=function(B){switch(R){case 1:case 2:case 3:var X=3;break;default:X=R}var Z=R;R=X;try{return B()}finally{R=Z}},r.unstable_requestPaint=function(){j=!0},r.unstable_runWithPriority=function(B,X){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Z=R;R=B;try{return X()}finally{R=Z}},r.unstable_scheduleCallback=function(B,X,Z){var St=r.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?St+Z:St):Z=St,B){case 1:var gt=-1;break;case 2:gt=250;break;case 5:gt=1073741823;break;case 4:gt=1e4;break;default:gt=5e3}return gt=Z+gt,B={id:H++,callback:X,priorityLevel:B,startTime:Z,expirationTime:gt,sortIndex:-1},Z>St?(B.sortIndex=Z,g(w,B),h(O)===null&&B===h(w)&&(lt?(Rt(W),W=-1):lt=!0,Qt(Jt,Z-St))):(B.sortIndex=gt,g(O,B),Ut||J||(Ut=!0,Gt||(Gt=!0,Dt()))),B},r.unstable_shouldYield=I,r.unstable_wrapCallback=function(B){var X=R;return function(){var Z=R;R=X;try{return B.apply(this,arguments)}finally{R=Z}}}})(Vc)),Vc}var _m;function sv(){return _m||(_m=1,wc.exports=uv()),wc.exports}var Qc={exports:{}},ie={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rm;function rv(){if(Rm)return ie;Rm=1;var r=Zc();function g(H){var T="https://react.dev/errors/"+H;if(1<arguments.length){T+="?args[]="+encodeURIComponent(arguments[1]);for(var R=2;R<arguments.length;R++)T+="&args[]="+encodeURIComponent(arguments[R])}return"Minified React error #"+H+"; visit "+T+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(){}var c={d:{f:h,r:function(){throw Error(g(522))},D:h,C:h,L:h,m:h,X:h,S:h,M:h},p:0,findDOMNode:null},d=Symbol.for("react.portal"),p=Symbol.for("react.recoverable"),U=Symbol.for("react.optimistic_key");function q(H,T,R){var J=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:J==null?null:J===U?U:""+J,children:H,containerInfo:T,implementation:R}}var O=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function w(H,T){if(H==="font")return"";if(typeof T=="string")return T==="use-credentials"?T:""}return ie.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,ie.browser=function(H){return{$$typeof:p,_reason:H}},ie.createPortal=function(H,T){var R=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!T||T.nodeType!==1&&T.nodeType!==9&&T.nodeType!==11)throw Error(g(299));return q(H,T,null,R)},ie.flushSync=function(H){var T=O.T,R=c.p;try{if(O.T=null,c.p=2,H)return H()}finally{O.T=T,c.p=R,c.d.f()}},ie.preconnect=function(H,T){typeof H=="string"&&(T?(T=T.crossOrigin,T=typeof T=="string"?T==="use-credentials"?T:"":void 0):T=null,c.d.C(H,T))},ie.prefetchDNS=function(H){typeof H=="string"&&c.d.D(H)},ie.preinit=function(H,T){if(typeof H=="string"&&T&&typeof T.as=="string"){var R=T.as,J=w(R,T.crossOrigin),Ut=typeof T.integrity=="string"?T.integrity:void 0,lt=typeof T.fetchPriority=="string"?T.fetchPriority:void 0;R==="style"?c.d.S(H,typeof T.precedence=="string"?T.precedence:void 0,{crossOrigin:J,integrity:Ut,fetchPriority:lt}):R==="script"&&c.d.X(H,{crossOrigin:J,integrity:Ut,fetchPriority:lt,nonce:typeof T.nonce=="string"?T.nonce:void 0})}},ie.preinitModule=function(H,T){if(typeof H=="string")if(typeof T=="object"&&T!==null){if(T.as==null||T.as==="script"){var R=w(T.as,T.crossOrigin);c.d.M(H,{crossOrigin:R,integrity:typeof T.integrity=="string"?T.integrity:void 0,nonce:typeof T.nonce=="string"?T.nonce:void 0,fetchPriority:typeof T.fetchPriority=="string"?T.fetchPriority:void 0})}}else T==null&&c.d.M(H)},ie.preload=function(H,T){if(typeof H=="string"&&typeof T=="object"&&T!==null&&typeof T.as=="string"){var R=T.as,J=w(R,T.crossOrigin);c.d.L(H,R,{crossOrigin:J,integrity:typeof T.integrity=="string"?T.integrity:void 0,nonce:typeof T.nonce=="string"?T.nonce:void 0,type:typeof T.type=="string"?T.type:void 0,fetchPriority:typeof T.fetchPriority=="string"?T.fetchPriority:void 0,referrerPolicy:typeof T.referrerPolicy=="string"?T.referrerPolicy:void 0,imageSrcSet:typeof T.imageSrcSet=="string"?T.imageSrcSet:void 0,imageSizes:typeof T.imageSizes=="string"?T.imageSizes:void 0,media:typeof T.media=="string"?T.media:void 0})}},ie.preloadModule=function(H,T){if(typeof H=="string")if(T){var R=w(T.as,T.crossOrigin);c.d.m(H,{as:typeof T.as=="string"&&T.as!=="script"?T.as:void 0,crossOrigin:R,integrity:typeof T.integrity=="string"?T.integrity:void 0,nonce:typeof T.nonce=="string"?T.nonce:void 0,fetchPriority:typeof T.fetchPriority=="string"?T.fetchPriority:void 0})}else c.d.m(H)},ie.requestFormReset=function(H){c.d.r(H)},ie.unstable_batchedUpdates=function(H,T){return H(T)},ie.useFormState=function(H,T,R){return O.H.useFormState(H,T,R)},ie.useFormStatus=function(){return O.H.useHostTransitionStatus()},ie.version="19.3.1",ie}var Om;function cv(){if(Om)return Qc.exports;Om=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(g){console.error(g)}}return r(),Qc.exports=rv(),Qc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hm;function ov(){if(Hm)return bi;Hm=1;var r=sv(),g=Zc(),h=cv();function c(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function p(t){for(var e=t,n=e;n&&!n.alternate;)e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function U(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function q(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function O(t){if(p(t)!==t)throw Error(c(188))}function w(t){var e=t.alternate;if(!e){if(e=p(t),e===null)throw Error(c(188));return e!==t?null:t}for(var n=t,l=e;;){var a=n.return;if(a===null)break;var i=a.alternate;if(i===null){if(l=a.return,l!==null){n=l;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===n)return O(a),t;if(i===l)return O(a),e;i=i.sibling}throw Error(c(188))}if(n.return!==l.return)n=a,l=i;else{for(var u=!1,s=a.child;s;){if(s===n){u=!0,n=a,l=i;break}if(s===l){u=!0,l=a,n=i;break}s=s.sibling}if(!u){for(s=i.child;s;){if(s===n){u=!0,n=i,l=a;break}if(s===l){u=!0,l=i,n=a;break}s=s.sibling}if(!u)throw Error(c(189))}}if(n.alternate!==l)throw Error(c(190))}if(n.tag!==3)throw Error(c(188));return n.stateNode.current===n?t:e}function H(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=H(t),e!==null)return e;t=t.sibling}return null}function T(t,e,n,l,a,i){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&n(t,l,a,i)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&T(t.child,e,n,l,a,i))return!0;t=t.sibling}return!1}function R(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function J(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function Ut(t){var e=[null,null],n=R(t);return n===null||lt(e,t,n.child,{foundSelf:!1}),e}function lt(t,e,n,l){for(;n!==null;){if(n===e)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return t[1]=n,!0;t[0]=n}else if((n.tag!==22||n.memoizedState===null)&&lt(t,e,n.child,l))return!0;n=n.sibling}return!1}function j(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(c(559))}}var pt=null,Rt=null;function at(t,e,n){return t===n?!0:t===e?(pt=t,!0):!1}function jt(t,e,n){return t===n?(Rt=t,!1):t===e?(Rt!==null&&(pt=t),!0):!1}function Jt(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Gt(t,e,n){for(var l=0,a=t;a;a=n(a))l++;a=0;for(var i=e;i;i=n(i))a++;for(;0<l-a;)t=n(t),l--;for(;0<a-l;)e=n(e),a--;for(;l--;){if(t===e||e!==null&&t===e.alternate)return t;t=n(t),e=n(e)}return null}var W=Object.assign,et=Symbol.for("react.element"),ue=Symbol.for("react.transitional.element"),I=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),Dt=Symbol.for("react.strict_mode"),Oe=Symbol.for("react.profiler"),Ie=Symbol.for("react.consumer"),Qt=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),gt=Symbol.for("react.lazy"),be=Symbol.for("react.activity"),He=Symbol.for("react.legacy_hidden"),dn=Symbol.for("react.memo_cache_sentinel"),v=Symbol.for("react.view_transition"),_=Symbol.for("react.recoverable"),z=Symbol.iterator;function Y(t){return t===null||typeof t!="object"?null:(t=z&&t[z]||t["@@iterator"],typeof t=="function"?t:null)}var it=Symbol.for("react.client.reference");function ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===it?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case Oe:return"Profiler";case Dt:return"StrictMode";case X:return"Suspense";case Z:return"SuspenseList";case be:return"Activity";case v:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case I:return"Portal";case Qt:return t.displayName||"Context";case Ie:return(t._context.displayName||"Context")+".Consumer";case B:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return e=t.displayName||null,e!==null?e:ot(t.type)||"Memo";case gt:e=t._payload,t=t._init;try{return ot(t(e))}catch{}}return null}var mt=Array.isArray,Q=g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Mt={pending:!1,data:null,method:null,action:null},gn=[],ge=-1;function re(t){return{current:t}}function qt(t){0>ge||(t.current=gn[ge],gn[ge]=null,ge--)}function bt(t,e){ge++,gn[ge]=t.current,t.current=e}var $e=re(null),Na=re(null),_n=re(null),xi=re(null);function Ni(t,e){switch(bt(_n,e),bt(Na,t),bt($e,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?jg(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=jg(e),t=Mg(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}qt($e),bt($e,t)}function Ol(){qt($e),qt(Na),qt(_n)}function ls(t){var e=t.memoizedState;e!==null&&(Sa._currentValue=e.memoizedState,bt(xi,t)),e=$e.current;var n=Mg(e,t.type);e!==n&&(bt(Na,t),bt($e,n))}function Ci(t){Na.current===t&&(qt($e),qt(Na)),xi.current===t&&(qt(xi),Sa._currentValue=Mt)}var as,Pc;function Rn(t){if(as===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);as=e&&e[1]||"",Pc=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+as+t+Pc}var is=!1;function us(t,e){if(!t||is)return"";is=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var C=function(){throw Error()};if(Object.defineProperty(C.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(C,[])}catch(M){var y=M}Reflect.construct(t,[],C)}else{try{C.call()}catch(M){y=M}C=!1;try{var E=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),C=!0,new t}finally{C&&(E!==void 0?Object.defineProperty(t.prototype,"props",E):delete t.prototype.props)}}}else{try{throw Error()}catch(M){y=M}(C=t())&&typeof C.catch=="function"&&C.catch(function(){})}}catch(M){if(M&&y&&typeof M.stack=="string")return[M.stack,y.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),u=i[0],s=i[1];if(u&&s){var f=u.split(`
`),b=s.split(`
`);for(a=l=0;l<f.length&&!f[l].includes("DetermineComponentFrameRoot");)l++;for(;a<b.length&&!b[a].includes("DetermineComponentFrameRoot");)a++;if(l===f.length||a===b.length)for(l=f.length-1,a=b.length-1;1<=l&&0<=a&&f[l]!==b[a];)a--;for(;1<=l&&0<=a;l--,a--)if(f[l]!==b[a]){if(l!==1||a!==1)do if(l--,a--,0>a||f[l]!==b[a]){var x=`
`+f[l].replace(" at new "," at ");return t.displayName&&x.includes("<anonymous>")&&(x=x.replace("<anonymous>",t.displayName)),x}while(1<=l&&0<=a);break}}}finally{is=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Rn(n):""}function s0(t,e){switch(t.tag){case 26:case 27:case 5:return Rn(t.type);case 16:return Rn("Lazy");case 13:return t.child!==e&&e!==null?Rn("Suspense Fallback"):Rn("Suspense");case 19:return Rn("SuspenseList");case 0:case 15:return us(t.type,!1);case 11:return us(t.type.render,!1);case 1:return us(t.type,!0);case 31:return Rn("Activity");case 30:return Rn("ViewTransition");default:return""}}function to(t){try{var e="",n=null;do e+=s0(t,n),n=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var ss=Object.prototype.hasOwnProperty,rs=r.unstable_scheduleCallback,cs=r.unstable_cancelCallback,r0=r.unstable_shouldYield,c0=r.unstable_requestPaint,Ae=r.unstable_now,o0=r.unstable_getCurrentPriorityLevel,eo=r.unstable_ImmediatePriority,no=r.unstable_UserBlockingPriority,Ui=r.unstable_NormalPriority,f0=r.unstable_LowPriority,lo=r.unstable_IdlePriority,d0=r.log,g0=r.unstable_setDisableYieldValue,Ca=null,Ee=null;function On(t){if(typeof d0=="function"&&g0(t),Ee&&typeof Ee.setStrictMode=="function")try{Ee.setStrictMode(Ca,t)}catch{}}var Te=Math.clz32?Math.clz32:p0,m0=Math.log,h0=Math.LN2;function p0(t){return t>>>=0,t===0?32:31-(m0(t)/h0|0)|0}var Di=256,zi=262144,_i=4194304;function ul(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ri(t,e,n){var l=t.pendingLanes;if(l===0)return 0;var a=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var s=l&134217727;return s!==0?(l=s&~i,l!==0?a=ul(l):(u&=s,u!==0?a=ul(u):n||(n=s&~t,n!==0&&(a=ul(n))))):(s=l&~i,s!==0?a=ul(s):u!==0?a=ul(u):n||(n=l&~t,n!==0&&(a=ul(n)))),a===0?0:e!==0&&e!==a&&(e&i)===0&&(i=a&-a,n=e&-e,i>=n||i===32&&(n&4194048)!==0)?e:a}function Ua(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function ao(t,e){(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var l=31-Te(n),a=1<<l;e|=t[l],n&=~a}return e}function v0(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function io(){var t=_i;return _i<<=1,(_i&62914560)===0&&(_i=4194304),t}function os(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Da(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function y0(t,e,n,l,a,i){var u=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var s=t.entanglements,f=t.expirationTimes,b=t.hiddenUpdates;for(n=u&~n;0<n;){var x=31-Te(n),C=1<<x;s[x]=0,f[x]=-1;var y=b[x];if(y!==null)for(b[x]=null,x=0;x<y.length;x++){var E=y[x];E!==null&&(E.lane&=-536870913)}n&=~C}l!==0&&uo(t,l,0),i!==0&&a===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~e))}function uo(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-Te(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|n&261930}function so(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var l=31-Te(n),a=1<<l;a&e|t[l]&e&&(t[l]|=e),n&=~a}}function ro(t,e){var n=e&-e;return n=(n&42)!==0?1:fs(n),(n&(t.suspendedLanes|e))!==0?0:n}function fs(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ds(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function co(){var t=D.p;return t!==0?t:(t=window.event,t===void 0?32:ym(t.type))}function oo(t,e){var n=D.p;try{return D.p=t,e()}finally{D.p=n}}var mn=Math.random().toString(36).slice(2),Pt="__reactFiber$"+mn,me="__reactProps$"+mn,Hl="__reactContainer$"+mn,fo="__reactEvents$"+mn,S0="__reactListeners$"+mn,b0="__reactHandles$"+mn,go="__reactResources$"+mn,za="__reactMarker$"+mn,Oi="__reactLoad$"+mn;function Hi(t){delete t[Pt],delete t[me],delete t[S0],delete t[b0]}function sl(t){var e;if(e=t[Pt])return e;for(var n=t.parentNode;n;){if(e=n[Hl]||n[Pt]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Wg(t);t!==null;){if(n=t[Pt])return n;t=Wg(t)}return e}t=n,n=t.parentNode}return null}function jl(t){if(t=t[Pt]||t[Hl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function _a(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(c(33))}function Ml(t){var e=t[go];return e||(e=t[go]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function It(t){t[za]=!0}function mo(t){t[Oi]=void 0}var ho=new Set,po={};function rl(t,e){ql(t,e),ql(t+"Capture",e)}function ql(t,e){for(po[t]=e,t=0;t<e.length;t++)ho.add(e[t])}var A0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vo={},yo={};function E0(t){return ss.call(yo,t)?!0:ss.call(vo,t)?!1:A0.test(t)?yo[t]=!0:(vo[t]=!0,!1)}var ht=!1;function So(){var t=ht;return ht=!1,t}function ji(t,e,n){if(E0(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,n)}}function Mi(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,n)}}function hn(t,e,n,l){if(l===null)t.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,l)}}function xe(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function bo(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function T0(t,e,n){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,i=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return a.call(this)},set:function(u){n=""+u,i.call(this,u)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(u){n=""+u},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function gs(t){if(!t._valueTracker){var e=bo(t)?"checked":"value";t._valueTracker=T0(t,e,""+t[e])}}function Ao(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),l="";return t&&(l=bo(t)?t.checked?"true":"false":t.value),t=l,t!==n?(e.setValue(t),!0):!1}var x0=/[\n"\\]/g;function je(t){return t.replace(x0,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ms(t,e,n,l,a,i,u,s){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),e!=null?u==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+xe(e)):t.value!==""+xe(e)&&(t.value=""+xe(e)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),e!=null?u==="number"&&t.value==e?hs(t,xe(t.value)):hs(t,xe(e)):n!=null?hs(t,xe(n)):l!=null&&t.removeAttribute("value"),a==null&&i!=null&&(t.defaultChecked=!!i),a!=null&&(t.checked=a&&typeof a!="function"&&typeof a!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?t.name=""+xe(s):t.removeAttribute("name")}function Eo(t,e,n,l,a,i,u,s){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){gs(t);return}n=n!=null?""+xe(n):"",e=e!=null?""+xe(e):n,s||e===t.value||(t.value=e),t.defaultValue=e}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=s?t.checked:!!l,t.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),gs(t)}function hs(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Bl(t,e,n,l){if(t=t.options,e){e={};for(var a=0;a<n.length;a++)e["$"+n[a]]=!0;for(n=0;n<t.length;n++)a=e.hasOwnProperty("$"+t[n].value),t[n].selected!==a&&(t[n].selected=a),a&&l&&(t[n].defaultSelected=!0)}else{for(n=""+xe(n),e=null,a=0;a<t.length;a++){if(t[a].value===n){t[a].selected=!0,l&&(t[a].defaultSelected=!0);return}e!==null||t[a].disabled||(e=t[a])}e!==null&&(e.selected=!0)}}function To(t,e,n){if(e!=null&&(e=""+xe(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+xe(n):""}function xo(t,e,n,l){if(e==null){if(l!=null){if(n!=null)throw Error(c(92));if(mt(l)){if(1<l.length)throw Error(c(93));l=l[0]}n=l}n==null&&(n=""),e=n}n=xe(e),t.defaultValue=n,l=t.textContent,l===n&&l!==""&&l!==null&&(t.value=l),gs(t)}function kl(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var N0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function No(t,e,n){var l=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,n):typeof n!="number"||n===0||N0.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Co(t,e,n){if(e!=null&&typeof e!="object")throw Error(c(62));if(t=t.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",ht=!0);for(var a in e)l=e[a],e.hasOwnProperty(a)&&n[a]!==l&&(No(t,a,l),ht=!0)}else for(var i in e)e.hasOwnProperty(i)&&No(t,i,e[i])}function ps(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var C0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),U0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qi(t){return U0.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fe(){}var vs=null;function ys(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Gl=null,wl=null;function Uo(t){var e=jl(t);if(e&&(t=e.stateNode)){var n=t[me]||null;t:switch(t=e.stateNode,e.type){case"input":if(ms(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+je(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var l=n[e];if(l!==t&&l.form===t.form){var a=l[me]||null;if(!a)throw Error(c(90));ms(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<n.length;e++)l=n[e],l.form===t.form&&Ao(l)}break t;case"textarea":To(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Bl(t,!!n.multiple,e,!1)}}}var Ss=!1;function Do(t,e,n){if(Ss)return t(e,n);Ss=!0;try{var l=t(e);return l}finally{if(Ss=!1,(Gl!==null||wl!==null)&&(qu(),Gl&&(e=Gl,t=wl,wl=Gl=null,Uo(e),t)))for(e=0;e<t.length;e++)Uo(t[e])}}function Ra(t,e){var n=t.stateNode;if(n===null)return null;var l=n[me]||null;if(l===null)return null;n=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(c(231,e,typeof n));return n}var pn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bs=!1;if(pn)try{var Oa={};Object.defineProperty(Oa,"passive",{get:function(){bs=!0}}),window.addEventListener("test",Oa,Oa),window.removeEventListener("test",Oa,Oa)}catch{bs=!1}var Hn=null,As=null,Bi=null;function zo(){if(Bi)return Bi;var t,e=As,n=e.length,l,a="value"in Hn?Hn.value:Hn.textContent,i=a.length;for(t=0;t<n&&e[t]===a[t];t++);var u=n-t;for(l=1;l<=u&&e[n-l]===a[i-l];l++);return Bi=a.slice(t,1<l?1-l:void 0)}function ki(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Gi(){return!0}function _o(){return!1}function ce(t){function e(n,l,a,i,u){this._reactName=n,this._targetInst=a,this.type=l,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var s in t)t.hasOwnProperty(s)&&(n=t[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Gi:_o,this.isPropagationStopped=_o,this}return W(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Gi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Gi)},persist:function(){},isPersistent:Gi}),e}var jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wi=ce(jn),Ha=W({},jn,{view:0,detail:0}),D0=ce(Ha),Es,Ts,ja,Vi=W({},Ha,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ns,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ja&&(ja&&t.type==="mousemove"?(Es=t.screenX-ja.screenX,Ts=t.screenY-ja.screenY):Ts=Es=0,ja=t),Es)},movementY:function(t){return"movementY"in t?t.movementY:Ts}}),Ro=ce(Vi),z0=W({},Vi,{dataTransfer:0}),_0=ce(z0),R0=W({},Ha,{relatedTarget:0}),xs=ce(R0),O0=W({},jn,{animationName:0,elapsedTime:0,pseudoElement:0}),H0=ce(O0),j0=W({},jn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),M0=ce(j0),q0=W({},jn,{data:0}),Oo=ce(q0),B0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},k0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},G0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function w0(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=G0[t])?!!e[t]:!1}function Ns(){return w0}var V0=W({},Ha,{key:function(t){if(t.key){var e=B0[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=ki(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?k0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ns,charCode:function(t){return t.type==="keypress"?ki(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ki(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Q0=ce(V0),Y0=W({},Vi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ho=ce(Y0),L0=W({},jn,{submitter:0}),X0=ce(L0),Z0=W({},Ha,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ns}),K0=ce(Z0),J0=W({},jn,{propertyName:0,elapsedTime:0,pseudoElement:0}),I0=ce(J0),$0=W({},Vi,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),F0=ce($0),W0=W({},jn,{newState:0,oldState:0,source:0}),P0=ce(W0),th=[9,13,27,32],Cs=pn&&"CompositionEvent"in window,Ma=null;pn&&"documentMode"in document&&(Ma=document.documentMode);var eh=pn&&"TextEvent"in window&&!Ma,jo=pn&&(!Cs||Ma&&8<Ma&&11>=Ma),Mo=" ",qo=!1;function Bo(t,e){switch(t){case"keyup":return th.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ko(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Vl=!1;function nh(t,e){switch(t){case"compositionend":return ko(e);case"keypress":return e.which!==32?null:(qo=!0,Mo);case"textInput":return t=e.data,t===Mo&&qo?null:t;default:return null}}function lh(t,e){if(Vl)return t==="compositionend"||!Cs&&Bo(t,e)?(t=zo(),Bi=As=Hn=null,Vl=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return jo&&e.locale!=="ko"?null:e.data;default:return null}}var ah={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Go(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ah[t.type]:e==="textarea"}function wo(t,e,n,l){Gl?wl?wl.push(l):wl=[l]:Gl=l,e=Qu(e,"onChange"),0<e.length&&(n=new wi("onChange","change",null,n,l),t.push({event:n,listeners:e}))}var qa=null,Ba=null;function ih(t){Dg(t,0)}function Qi(t){var e=_a(t);if(Ao(e))return t}function Vo(t,e){if(t==="change")return e}var Qo=!1;if(pn){var Us;if(pn){var Ds="oninput"in document;if(!Ds){var Yo=document.createElement("div");Yo.setAttribute("oninput","return;"),Ds=typeof Yo.oninput=="function"}Us=Ds}else Us=!1;Qo=Us&&(!document.documentMode||9<document.documentMode)}function Lo(){qa&&(qa.detachEvent("onpropertychange",Xo),Ba=qa=null)}function Xo(t){if(t.propertyName==="value"&&Qi(Ba)){var e=[];wo(e,Ba,t,ys(t)),Do(ih,e)}}function uh(t,e,n){t==="focusin"?(Lo(),qa=e,Ba=n,qa.attachEvent("onpropertychange",Xo)):t==="focusout"&&Lo()}function sh(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Qi(Ba)}function rh(t,e){if(t==="click")return Qi(e)}function ch(t,e){if(t==="input"||t==="change")return Qi(e)}function oh(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ne=typeof Object.is=="function"?Object.is:oh;function ka(t,e){if(Ne(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),l=Object.keys(e);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var a=n[l];if(!ss.call(e,a)||!Ne(t[a],e[a]))return!1}return!0}function zs(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Zo(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ko(t,e){var n=Zo(t);t=0;for(var l;n;){if(n.nodeType===3){if(l=t+n.textContent.length,t<=e&&l>=e)return{node:n,offset:e-t};t=l}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Zo(n)}}function Jo(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Jo(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Io(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=zs(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=zs(t.document)}return e}function _s(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var fh=pn&&"documentMode"in document&&11>=document.documentMode,Ql=null,Rs=null,Ga=null,Os=!1;function $o(t,e,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Os||Ql==null||Ql!==zs(l)||(l=Ql,"selectionStart"in l&&_s(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ga&&ka(Ga,l)||(Ga=l,l=Qu(Rs,"onSelect"),0<l.length&&(e=new wi("onSelect","select",null,e,n),t.push({event:e,listeners:l}),e.target=Ql)))}function cl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Yl={animationend:cl("Animation","AnimationEnd"),animationiteration:cl("Animation","AnimationIteration"),animationstart:cl("Animation","AnimationStart"),transitionrun:cl("Transition","TransitionRun"),transitionstart:cl("Transition","TransitionStart"),transitioncancel:cl("Transition","TransitionCancel"),transitionend:cl("Transition","TransitionEnd")},Hs={},Fo={};pn&&(Fo=document.createElement("div").style,"AnimationEvent"in window||(delete Yl.animationend.animation,delete Yl.animationiteration.animation,delete Yl.animationstart.animation),"TransitionEvent"in window||delete Yl.transitionend.transition);function ol(t){if(Hs[t])return Hs[t];if(!Yl[t])return t;var e=Yl[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Fo)return Hs[t]=e[n];return t}var Wo=ol("animationend"),Po=ol("animationiteration"),tf=ol("animationstart"),dh=ol("transitionrun"),gh=ol("transitionstart"),mh=ol("transitioncancel"),ef=ol("transitionend"),nf=new Map,js="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");js.push("scrollEnd");function Ye(t,e){nf.set(t,e),rl(e,[t])}var hh=0;function vn(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ke.identifierPrefix;var n=hh++;return t="_"+t+"t_"+n.toString(32)+"_",e.autoName=t}function lf(t){if(t==null||typeof t=="string")return t;var e=null,n=ca;if(n!==null)for(var l=0;l<n.length;l++){var a=t[n[l]];if(a!=null){if(a==="none")return"none";e=e==null?a:e+(" "+a)}}return e??t.default}function yn(t,e){return t=lf(t),e=lf(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Yi=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Me=[],Ll=0,Ms=0;function Li(){for(var t=Ll,e=Ms=Ll=0;e<t;){var n=Me[e];Me[e++]=null;var l=Me[e];Me[e++]=null;var a=Me[e];Me[e++]=null;var i=Me[e];if(Me[e++]=null,l!==null&&a!==null){var u=l.pending;u===null?a.next=a:(a.next=u.next,u.next=a),l.pending=a}i!==0&&af(n,a,i)}}function Xi(t,e,n,l){Me[Ll++]=t,Me[Ll++]=e,Me[Ll++]=n,Me[Ll++]=l,Ms|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function qs(t,e,n,l){return Xi(t,e,n,l),Zi(t)}function fl(t,e){return Xi(t,null,null,e),Zi(t)}function af(t,e,n){t.lanes|=n;var l=t.alternate;l!==null&&(l.lanes|=n);for(var a=!1,i=t.return;i!==null;)i.childLanes|=n,l=i.alternate,l!==null&&(l.childLanes|=n),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(a=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,a&&e!==null&&(a=31-Te(n),t=i.hiddenUpdates,l=t[a],l===null?t[a]=[e]:l.push(e),e.lane=n|536870912),i):null}function Zi(t){if(50<si)throw si=0,Mu=null,Error(c(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Xl={};function ph(t,e,n,l){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function he(t,e,n,l){return new ph(t,e,n,l)}function Bs(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Sn(t,e){var n=t.alternate;return n===null?(n=he(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&1206910976,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function uf(t,e){t.flags&=1206910978;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Ki(t,e,n,l,a,i){var u=0;if(l=t,typeof l=="function")Bs(l)&&(u=1);else if(typeof l=="string")u=Lp(t,n,$e.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(l){case be:return t=he(31,n,e,a),t.elementType=be,t.lanes=i,t;case F:return dl(n.children,a,i,e);case Dt:u=8,a|=24;break;case Oe:return t=he(12,n,e,a|2),t.elementType=Oe,t.lanes=i,t;case X:return t=he(13,n,e,a),t.elementType=X,t.lanes=i,t;case Z:return t=he(19,n,e,a),t.elementType=Z,t.lanes=i,t;case He:case v:return t=a|32,t=he(30,n,e,t),t.elementType=v,t.lanes=i,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Qt:u=10;break t;case Ie:u=9;break t;case B:u=11;break t;case St:u=14;break t;case gt:u=16,l=null;break t}u=29,n=Error(c(130,t===null?"null":typeof t,"")),l=null}return e=he(u,n,e,a),e.elementType=t,e.type=l,e.lanes=i,e}function dl(t,e,n,l){return t=he(7,t,l,e),t.lanes=n,t}function ks(t,e,n){return t=he(6,t,null,e),t.lanes=n,t}function sf(t){var e=he(18,null,null,0);return e.stateNode=t,e}function Gs(t,e,n){return e=he(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var rf=new WeakMap;function qe(t,e){if(typeof t=="object"&&t!==null){var n=rf.get(t);return n!==void 0?n:(e={value:t,source:e,stack:to(e)},rf.set(t,e),e)}return{value:t,source:e,stack:to(e)}}var Zl=[],Kl=0,Ji=null,wa=0,Be=[],ke=0,Mn=null,We=1,Pe="";function bn(t,e){Zl[Kl++]=wa,Zl[Kl++]=Ji,Ji=t,wa=e}function cf(t,e,n){Be[ke++]=We,Be[ke++]=Pe,Be[ke++]=Mn,Mn=t;var l=We;t=Pe;var a=32-Te(l)-1;l&=~(1<<a),n+=1;var i=32-Te(e)+a;if(30<i){var u=a-a%5;i=(l&(1<<u)-1).toString(32),l>>=u,a-=u,We=1<<32-Te(e)+a|n<<a|l,Pe=i+t}else We=1<<i|n<<a|l,Pe=t}function Ii(t){t.return!==null&&(bn(t,1),cf(t,1,0))}function ws(t){for(;t===Ji;)Ji=Zl[--Kl],Zl[Kl]=null,wa=Zl[--Kl],Zl[Kl]=null;for(;t===Mn;)Mn=Be[--ke],Be[ke]=null,Pe=Be[--ke],Be[ke]=null,We=Be[--ke],Be[ke]=null}function of(t,e){Be[ke++]=We,Be[ke++]=Pe,Be[ke++]=Mn,We=e.id,Pe=e.overflow,Mn=t}var $t=null,zt=null,nt=!1,qn=null,Ge=!1,Vs=Error(c(519));function Bn(t){var e=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Va(qe(e,t)),Vs}function ff(t){var e=t.stateNode,n=t.type,l=t.memoizedProps;switch(e[Pt]=t,e[me]=l,n){case"dialog":st("cancel",e),st("close",e);break;case"iframe":case"object":case"embed":st("load",e);break;case"video":case"audio":for(n=0;n<ci.length;n++)st(ci[n],e);break;case"source":st("error",e);break;case"img":case"image":case"link":st("error",e),st("load",e);break;case"details":st("toggle",e);break;case"input":st("invalid",e),Eo(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":st("invalid",e);break;case"textarea":st("invalid",e),xo(e,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||l.suppressHydrationWarning===!0||Og(e.textContent,n)?(l.popover!=null&&(st("beforetoggle",e),st("toggle",e)),l.onScroll!=null&&st("scroll",e),l.onScrollEnd!=null&&st("scrollend",e),l.onClick!=null&&(e.onclick=Fe),e=!0):e=!1,e||Bn(t,!0)}function $i(t){for($t=t.return;$t;)switch($t.tag){case 5:case 31:case 13:Ge=!1;return;case 27:case 3:Ge=!0;return;default:$t=$t.return}}function Jl(t){if(t!==$t)return!1;if(!nt)return $i(t),nt=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||vc(t.type,t.memoizedProps)),n=!n),n&&zt&&Bn(t),$i(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(c(317));zt=Fg(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(c(317));zt=Fg(t)}else e===27?(e=zt,Pn(t.type)?(t=Cc,Cc=null,zt=t):zt=e):zt=$t?Ve(t.stateNode.nextSibling):null;return!0}function gl(){zt=$t=null,nt=!1}function Qs(){var t=qn;return t!==null&&(ye===null?ye=t:ye.push.apply(ye,t),qn=null),t}function Va(t){qn===null?qn=[t]:qn.push(t)}var Ys=re(null),ml=null,An=null;function kn(t,e,n){bt(Ys,e._currentValue),e._currentValue=n}function En(t){t._currentValue=Ys.current,qt(Ys)}function Fi(t,e,n){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===n)break;t=t.return}}function Ls(t,e,n,l){var a=t.child;for(a!==null&&(a.return=t);a!==null;){var i=a.dependencies;if(i!==null){var u=a.child;i=i.firstContext;t:for(;i!==null;){var s=i;i=a;for(var f=0;f<e.length;f++)if(s.context===e[f]){i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Fi(i.return,n,t),l||(u=null);break t}i=s.next}}else if(a.tag===18){if(u=a.return,u===null)throw Error(c(341));u.lanes|=n,i=u.alternate,i!==null&&(i.lanes|=n),Fi(u,n,t),u=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,u=a.alternate,u!==null&&(u.lanes|=n),Fi(a.return,n,t),u=a.child,u=u!==null?u.sibling:null):u=a.child;if(u!==null)u.return=a;else for(u=a;u!==null;){if(u===t){u=null;break}if(a=u.sibling,a!==null){a.return=u.return,u=a;break}u=u.return}a=u}}function hl(t,e,n,l){t=null;for(var a=e,i=!1;a!==null;){if(!i){if((a.flags&524288)!==0)i=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var u=a.alternate;if(u===null)throw Error(c(387));if(u=u.memoizedProps,u!==null){var s=a.type;Ne(a.pendingProps.value,u.value)||(t!==null?t.push(s):t=[s])}}else if(a===xi.current){if(u=a.alternate,u===null)throw Error(c(387));u.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(t!==null?t.push(Sa):t=[Sa])}a=a.return}return t!==null&&Ls(e,t,n,l),e.flags|=262144,t!==null}function Wi(t){for(t=t.firstContext;t!==null;){if(!Ne(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function pl(t){ml=t,An=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function te(t){return df(ml,t)}function Pi(t,e){return ml===null&&pl(t),df(t,e)}function df(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},An===null){if(t===null)throw Error(c(308));An=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else An=An.next=e;return n}var vh=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},yh=r.unstable_scheduleCallback,Sh=r.unstable_NormalPriority,Yt={$$typeof:Qt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xs(){return{controller:new vh,data:new Map,refCount:0}}function Qa(t){t.refCount--,t.refCount===0&&yh(Sh,function(){t.controller.abort()})}function gf(t,e){if((t.pendingLanes&4194048)!==0){var n=t.transitionTypes;for(n===null&&(n=t.transitionTypes=[]),t=0;t<e.length;t++){var l=e[t];n.indexOf(l)===-1&&n.push(l)}}}var Ya=null;function bh(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var La=null,Zs=0,vl=0,Il=null;function Ah(t,e){if(La===null){var n=La=[];Zs=0,vl=rc(),Il={status:"pending",value:void 0,then:function(l){n.push(l)}}}return Zs++,e.then(mf,mf),e}function mf(){if(--Zs===0&&(Ya=null,La!==null)){Il!==null&&(Il.status="fulfilled");var t=La;La=null,vl=0,Il=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Eh(t,e){var n=[],l={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var a=0;a<n.length;a++)(0,n[a])(e)},function(a){for(l.status="rejected",l.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),l}var hf=Q.S;Q.S=function(t,e){if(sg=Ae(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Ah(t,e),Ya!==null)for(var n=ga;n!==null;)gf(n,Ya),n=n.next;if(n=t.types,n!==null){for(var l=ga;l!==null;)gf(l,n),l=l.next;if(vl!==0){l=Ya,l===null&&(l=Ya=[]);for(var a=0;a<n.length;a++){var i=n[a];l.indexOf(i)===-1&&l.push(i)}}}hf!==null&&hf(t,e)};var yl=re(null);function Ks(){var t=yl.current;return t!==null?t:Ct.pooledCache}function tu(t,e){e===null?bt(yl,yl.current):bt(yl,e.pool)}function pf(){var t=Ks();return t===null?null:{parent:Yt._currentValue,pool:t}}var $l=Error(c(460)),Js=Error(c(474)),eu=Error(c(542)),nu={then:function(){}};function vf(t){return t=t.status,t==="fulfilled"||t==="rejected"}function yf(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Fe,Fe),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,bf(t),t===void 0&&!("reason"in e)?Error(c(600)):t;default:if(typeof e.status=="string")e.then(Fe,Fe);else{if(t=Ct,t!==null&&100<t.shellSuspendCounter)throw Error(c(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=l}},function(l){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,bf(t),t}throw bl=e,$l}}function Sl(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(bl=n,$l):n}}var bl=null;function Sf(){if(bl===null)throw Error(c(459));var t=bl;return bl=null,t}function bf(t){if(t===$l||t===eu)throw Error(c(483))}var Fl=null,Xa=0;function lu(t){var e=Xa;return Xa+=1,Fl===null&&(Fl=[]),yf(Fl,t,e)}function Gn(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function au(t,e){throw e.$$typeof===et?Error(c(525)):(t=Object.prototype.toString.call(e),Error(c(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Af(t){function e(S,m){if(t){var A=S.deletions;A===null?(S.deletions=[m],S.flags|=16):A.push(m)}}function n(S,m){if(!t)return null;for(;m!==null;)e(S,m),m=m.sibling;return null}function l(S){for(var m=new Map;S!==null;)S.key===null?m.set(S.index,S):m.set(S.key,S),S=S.sibling;return m}function a(S,m){return S=Sn(S,m),S.index=0,S.sibling=null,S}function i(S,m,A){return S.index=A,t?(A=S.alternate,A!==null?(A=A.index,A<m?(S.flags|=2,m):A):(S.flags|=134217730,m)):(S.flags|=1048576,m)}function u(S){return t&&S.alternate===null&&(S.flags|=134217730),S}function s(S,m,A,N){return m===null||m.tag!==6?(m=ks(A,S.mode,N),m.return=S,m):(m=a(m,A),m.return=S,m)}function f(S,m,A,N){var G=A.type;return G===F?(S=x(S,m,A.props.children,N,A.key),Gn(S,A),S):m!==null&&(m.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===gt&&Sl(G)===m.type)?(m=a(m,A.props),Gn(m,A),m.return=S,m):(m=Ki(A.type,A.key,A.props,null,S.mode,N),Gn(m,A),m.return=S,m)}function b(S,m,A,N){return m===null||m.tag!==4||m.stateNode.containerInfo!==A.containerInfo||m.stateNode.implementation!==A.implementation?(m=Gs(A,S.mode,N),m.return=S,m):(m=a(m,A.children||[]),m.return=S,m)}function x(S,m,A,N,G){return m===null||m.tag!==7?(m=dl(A,S.mode,N,G),m.return=S,m):(m=a(m,A),m.return=S,m)}function C(S,m,A){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=ks(""+m,S.mode,A),m.return=S,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ue:return A=Ki(m.type,m.key,m.props,null,S.mode,A),Gn(A,m),A.return=S,A;case I:return m=Gs(m,S.mode,A),m.return=S,m;case gt:return m=Sl(m),C(S,m,A)}if(mt(m)||Y(m))return m=dl(m,S.mode,A,null),m.return=S,m;if(typeof m.then=="function")return C(S,lu(m),A);if(m.$$typeof===Qt)return C(S,Pi(S,m),A);au(S,m)}return null}function y(S,m,A,N){var G=m!==null?m.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return G!==null?null:s(S,m,""+A,N);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case ue:return A.key===G?f(S,m,A,N):null;case I:return A.key===G?b(S,m,A,N):null;case gt:return A=Sl(A),y(S,m,A,N)}if(mt(A)||Y(A))return G!==null?null:x(S,m,A,N,null);if(typeof A.then=="function")return y(S,m,lu(A),N);if(A.$$typeof===Qt)return y(S,m,Pi(S,A),N);au(S,A)}return null}function E(S,m,A,N,G){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return S=S.get(A)||null,s(m,S,""+N,G);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case ue:return S=S.get(N.key===null?A:N.key)||null,f(m,S,N,G);case I:return S=S.get(N.key===null?A:N.key)||null,b(m,S,N,G);case gt:return N=Sl(N),E(S,m,A,N,G)}if(mt(N)||Y(N))return S=S.get(A)||null,x(m,S,N,G,null);if(typeof N.then=="function")return E(S,m,A,lu(N),G);if(N.$$typeof===Qt)return E(S,m,A,Pi(m,N),G);au(m,N)}return null}function M(S,m,A,N){for(var G=null,ct=null,L=m,K=m=0,Zt=null;L!==null&&K<A.length;K++){L.index>K?(Zt=L,L=null):Zt=L.sibling;var dt=y(S,L,A[K],N);if(dt===null){L===null&&(L=Zt);break}t&&L&&dt.alternate===null&&e(S,L),m=i(dt,m,K),ct===null?G=dt:ct.sibling=dt,ct=dt,L=Zt}if(K===A.length)return n(S,L),nt&&bn(S,K),G;if(L===null){for(;K<A.length;K++)L=C(S,A[K],N),L!==null&&(m=i(L,m,K),ct===null?G=L:ct.sibling=L,ct=L);return nt&&bn(S,K),G}for(L=l(L);K<A.length;K++)Zt=E(L,S,K,A[K],N),Zt!==null&&(t&&(dt=Zt.alternate,dt!==null&&L.delete(dt.key===null?K:dt.key)),m=i(Zt,m,K),ct===null?G=Zt:ct.sibling=Zt,ct=Zt);return t&&L.forEach(function(al){return e(S,al)}),nt&&bn(S,K),G}function V(S,m,A,N){if(A==null)throw Error(c(151));for(var G=null,ct=null,L=m,K=m=0,Zt=null,dt=A.next();L!==null&&!dt.done;K++,dt=A.next()){L.index>K?(Zt=L,L=null):Zt=L.sibling;var al=y(S,L,dt.value,N);if(al===null){L===null&&(L=Zt);break}t&&L&&al.alternate===null&&e(S,L),m=i(al,m,K),ct===null?G=al:ct.sibling=al,ct=al,L=Zt}if(dt.done)return n(S,L),nt&&bn(S,K),G;if(L===null){for(;!dt.done;K++,dt=A.next())dt=C(S,dt.value,N),dt!==null&&(m=i(dt,m,K),ct===null?G=dt:ct.sibling=dt,ct=dt);return nt&&bn(S,K),G}for(L=l(L);!dt.done;K++,dt=A.next())dt=E(L,S,K,dt.value,N),dt!==null&&(t&&(Zt=dt.alternate,Zt!==null&&L.delete(Zt.key===null?K:Zt.key)),m=i(dt,m,K),ct===null?G=dt:ct.sibling=dt,ct=dt);return t&&L.forEach(function(nv){return e(S,nv)}),nt&&bn(S,K),G}function tt(S,m,A,N){if(typeof A=="object"&&A!==null&&A.type===F&&A.key===null&&A.props.ref===void 0&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case ue:t:{for(var G=A.key;m!==null;){if(m.key===G){if(G=A.type,G===F){if(m.tag===7){n(S,m.sibling),N=a(m,A.props.children),Gn(N,A),N.return=S,S=N;break t}}else if(m.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===gt&&Sl(G)===m.type){n(S,m.sibling),N=a(m,A.props),Gn(N,A),N.return=S,S=N;break t}n(S,m);break}else e(S,m);m=m.sibling}A.type===F?(N=dl(A.props.children,S.mode,N,A.key),Gn(N,A),N.return=S,S=N):(N=Ki(A.type,A.key,A.props,null,S.mode,N),Gn(N,A),N.return=S,S=N)}return u(S);case I:t:{for(G=A.key;m!==null;){if(m.key===G)if(m.tag===4&&m.stateNode.containerInfo===A.containerInfo&&m.stateNode.implementation===A.implementation){n(S,m.sibling),N=a(m,A.children||[]),N.return=S,S=N;break t}else{n(S,m);break}else e(S,m);m=m.sibling}N=Gs(A,S.mode,N),N.return=S,S=N}return u(S);case gt:return A=Sl(A),tt(S,m,A,N)}if(mt(A))return M(S,m,A,N);if(Y(A)){if(G=Y(A),typeof G!="function")throw Error(c(150));return A=G.call(A),V(S,m,A,N)}if(typeof A.then=="function")return tt(S,m,lu(A),N);if(A.$$typeof===Qt)return tt(S,m,Pi(S,A),N);au(S,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,m!==null&&m.tag===6?(n(S,m.sibling),N=a(m,A),N.return=S,S=N):(n(S,m),N=ks(A,S.mode,N),N.return=S,S=N),u(S)):n(S,m)}return function(S,m,A,N){try{Xa=0;var G=tt(S,m,A,N);return Fl=null,G}catch(L){if(L===$l||L===eu)throw L;var ct=he(29,L,null,S.mode);return ct.lanes=N,ct.return=S,ct}finally{}}}var Al=Af(!0),Ef=Af(!1),wn=!1;function Is(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $s(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Vn(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Qn(t,e,n){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(vt&2)!==0){var a=l.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),l.pending=e,e=Zi(t),af(t,null,n),e}return Xi(t,l,e,n),Zi(t)}function Za(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,n|=l,e.lanes=n,so(t,n)}}function Fs(t,e){var n=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var a=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?a=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?a=i=e:i=i.next=e}else a=i=e;n={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Ws=!1;function Ka(){if(Ws){var t=Il;if(t!==null)throw t}}function Ja(t,e,n,l){Ws=!1;var a=t.updateQueue;wn=!1;var i=a.firstBaseUpdate,u=a.lastBaseUpdate,s=a.shared.pending;if(s!==null){a.shared.pending=null;var f=s,b=f.next;f.next=null,u===null?i=b:u.next=b,u=f;var x=t.alternate;x!==null&&(x=x.updateQueue,s=x.lastBaseUpdate,s!==u&&(s===null?x.firstBaseUpdate=b:s.next=b,x.lastBaseUpdate=f))}if(i!==null){var C=a.baseState;u=0,x=b=f=null,s=i;do{var y=s.lane&-536870913,E=y!==s.lane;if(E?(rt&y)===y:(l&y)===y){y!==0&&y===vl&&(Ws=!0),x!==null&&(x=x.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});t:{var M=t,V=s;y=e;var tt=n;switch(V.tag){case 1:if(M=V.payload,typeof M=="function"){C=M.call(tt,C,y);break t}C=M;break t;case 3:M.flags=M.flags&-65537|128;case 0:if(M=V.payload,y=typeof M=="function"?M.call(tt,C,y):M,y==null)break t;C=W({},C,y);break t;case 2:wn=!0}}y=s.callback,y!==null&&(t.flags|=64,E&&(t.flags|=8192),E=a.callbacks,E===null?a.callbacks=[y]:E.push(y))}else E={lane:y,tag:s.tag,payload:s.payload,callback:s.callback,next:null},x===null?(b=x=E,f=C):x=x.next=E,u|=y;if(s=s.next,s===null){if(s=a.shared.pending,s===null)break;E=s,s=E.next,E.next=null,a.lastBaseUpdate=E,a.shared.pending=null}}while(!0);x===null&&(f=C),a.baseState=f,a.firstBaseUpdate=b,a.lastBaseUpdate=x,i===null&&(a.shared.lanes=0),In|=u,t.lanes=u,t.memoizedState=C}}function Tf(t,e){if(typeof t!="function")throw Error(c(191,t));t.call(e)}function xf(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)Tf(n[t],e)}var Yn=re(null),iu=re(0);function Nf(t,e){t=Un,bt(iu,t),bt(Yn,e),Un=t|e.baseLanes}function Ps(){bt(iu,Un),bt(Yn,Yn.current)}function tr(){Un=iu.current,qt(Yn),qt(iu)}var ee=re(null),se=null;function Ln(t){var e=t.alternate;bt(ne,ne.current&1),bt(ee,t),se===null&&(e===null||Yn.current!==null||e.memoizedState!==null)&&(se=t)}function er(t){bt(ne,ne.current),bt(ee,t),se===null&&(se=t)}function Cf(t){t.tag===22?(bt(ne,ne.current),bt(ee,t),se===null&&(se=t)):Xn()}function Xn(){bt(ne,ne.current),bt(ee,ee.current)}function Ce(t){qt(ee),se===t&&(se=null),qt(ne)}var ne=re(0);function Ia(t,e){bt(ee,ee.current),bt(ne,e)}function nr(t){qt(ne),qt(ee),se===t&&(se=null)}function uu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||xc(n)||Nc(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Tn=0,P=null,Nt=null,Lt=null,su=!1,Wl=!1,El=!1,ru=0,$a=0,Pl=null,Th=0;function Bt(){throw Error(c(321))}function lr(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ne(t[n],e[n]))return!1;return!0}function ar(t,e,n,l,a,i){return Tn=i,P=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Q.H=t===null||t.memoizedState===null?cd:od,El=!1,i=n(l,a),El=!1,Wl&&(i=Df(e,n,l,a)),Uf(t),i}function Uf(t){Q.H=hu;var e=Nt!==null&&Nt.next!==null;if(Tn=0,Lt=Nt=P=null,su=!1,$a=0,Pl=null,e)throw Error(c(300));t===null||Xt||(t=t.dependencies,t!==null&&Wi(t)&&(Xt=!0))}function Df(t,e,n,l){P=t;var a=0;do{if(Wl&&(Pl=null),$a=0,Wl=!1,25<=a)throw Error(c(301));if(a+=1,Lt=Nt=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Q.H=Rh,i=e(n,l)}while(Wl);return i}function xh(){var t=Q.H,e=t.useState()[0];return e=typeof e.then=="function"?Fa(e):e,t=t.useState()[0],(Nt!==null?Nt.memoizedState:null)!==t&&(P.flags|=1024),e}function ir(){var t=ru!==0;return ru=0,t}function ur(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function sr(t){if(su){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}su=!1}Tn=0,Lt=Nt=P=null,Wl=!1,$a=ru=0,Pl=null}function oe(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Lt===null?P.memoizedState=Lt=t:Lt=Lt.next=t,Lt}function wt(){if(Nt===null){var t=P.alternate;t=t!==null?t.memoizedState:null}else t=Nt.next;var e=Lt===null?P.memoizedState:Lt.next;if(e!==null)Lt=e,Nt=t;else{if(t===null)throw P.alternate===null?Error(c(467)):Error(c(310));Nt=t,t={memoizedState:Nt.memoizedState,baseState:Nt.baseState,baseQueue:Nt.baseQueue,queue:Nt.queue,next:null},Lt===null?P.memoizedState=Lt=t:Lt=Lt.next=t}return Lt}function cu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fa(t){var e=$a;return $a+=1,Pl===null&&(Pl=[]),t=yf(Pl,t,e),e=P,(Lt===null?e.memoizedState:Lt.next)===null&&(e=e.alternate,Q.H=e===null||e.memoizedState===null?cd:od),t}function ou(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Fa(t);if(t.$$typeof===_)return;if(t.$$typeof===Qt)return te(t)}throw Error(c(438,String(t)))}function rr(t){var e=null,n=P.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var l=P.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=cu(),P.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),l=0;l<t;l++)n[l]=dn;return e.index++,n}function xn(t,e){return typeof e=="function"?e(t):e}function fu(t){var e=wt();return cr(e,Nt,t)}function cr(t,e,n){var l=t.queue;if(l===null)throw Error(c(311));l.lastRenderedReducer=n;var a=t.baseQueue,i=l.pending;if(i!==null){if(a!==null){var u=a.next;a.next=i.next,i.next=u}e.baseQueue=a=i,l.pending=null}if(i=t.baseState,a===null)t.memoizedState=i;else{e=a.next;var s=u=null,f=null,b=e,x=!1;do{var C=b.lane&-536870913;if(C!==b.lane?(rt&C)===C:(Tn&C)===C){var y=b.revertLane;if(y===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null}),C===vl&&(x=!0);else if((Tn&y)===y){b=b.next,y===vl&&(x=!0);continue}else C={lane:0,revertLane:b.revertLane,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},f===null?(s=f=C,u=i):f=f.next=C,P.lanes|=y,In|=y;C=b.action,El&&n(i,C),i=b.hasEagerState?b.eagerState:n(i,C)}else y={lane:C,revertLane:b.revertLane,gesture:b.gesture,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},f===null?(s=f=y,u=i):f=f.next=y,P.lanes|=C,In|=C;b=b.next}while(b!==null&&b!==e);if(f===null?u=i:f.next=s,!Ne(i,t.memoizedState)&&(Xt=!0,x&&(n=Il,n!==null)))throw n;t.memoizedState=i,t.baseState=u,t.baseQueue=f,l.lastRenderedState=i}return a===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function or(t){var e=wt(),n=e.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=t;var l=n.dispatch,a=n.pending,i=e.memoizedState;if(a!==null){n.pending=null;var u=a=a.next;do i=t(i,u.action),u=u.next;while(u!==a);Ne(i,e.memoizedState)||(Xt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,l]}function zf(t,e,n){var l=P,a=wt(),i=nt;if(i){if(n===void 0)throw Error(c(407));n=n()}else n=e();var u=!Ne((Nt||a).memoizedState,n);if(u&&(a.memoizedState=n,Xt=!0),a=a.queue,gr(Of.bind(null,l,a,t),[t]),t=a.getSnapshot!==e||u||Lt!==null&&(Lt.memoizedState.tag&1)!==0,ta(t?9:8,{destroy:void 0},Rf.bind(null,l,a,n,e),null),t){if(l.flags|=2048,Ct===null)throw Error(c(349));i||(Tn&127)!==0||_f(l,e,n)}return n}function _f(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=P.updateQueue,e===null?(e=cu(),P.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Rf(t,e,n,l){e.value=n,e.getSnapshot=l,Hf(e)&&jf(t)}function Of(t,e,n){return n(function(){Hf(e)&&jf(t)})}function Hf(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ne(t,n)}catch{return!0}}function jf(t){var e=fl(t,2);e!==null&&Se(e,t,2)}function fr(t){var e=oe();if(typeof t=="function"){var n=t;if(t=n(),El){On(!0);try{n()}finally{On(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:t},e}function Mf(t,e,n,l){return t.baseState=n,cr(t,Nt,typeof l=="function"?l:xn)}function Nh(t,e,n,l,a){if(mu(t))throw Error(c(485));if(t=e.action,t!==null){var i={payload:a,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};Q.T!==null?n(!0):i.isTransition=!1,l(i),n=e.pending,n===null?(i.next=e.pending=i,qf(e,i)):(i.next=n.next,e.pending=n.next=i)}}function qf(t,e){var n=e.action,l=e.payload,a=t.state;if(e.isTransition){var i=Q.T,u={};u.types=i!==null?i.types:null,Q.T=u;try{var s=n(a,l),f=Q.S;f!==null&&f(u,s),Bf(t,e,s)}catch(b){dr(t,e,b)}finally{i!==null&&u.types!==null&&(i.types=u.types),Q.T=i}}else try{i=n(a,l),Bf(t,e,i)}catch(b){dr(t,e,b)}}function Bf(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){kf(t,e,l)},function(l){return dr(t,e,l)}):kf(t,e,n)}function kf(t,e,n){e.status="fulfilled",e.value=n,Gf(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,qf(t,n)))}function dr(t,e,n){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=n,Gf(e),e=e.next;while(e!==l)}t.action=null}function Gf(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function wf(t,e){return e}function Vf(t,e){if(nt){var n=Ct.formState;if(n!==null){t:{var l=P;if(nt){if(zt){e:{for(var a=zt,i=Ge;a.nodeType!==8;){if(!i){a=null;break e}if(a=Ve(a.nextSibling),a===null){a=null;break e}}i=a.data,a=i==="F!"||i==="F"?a:null}if(a){zt=Ve(a.nextSibling),l=a.data==="F!";break t}}Bn(l)}l=!1}l&&(e=n[0])}}return n=oe(),n.memoizedState=n.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wf,lastRenderedState:e},n.queue=l,n=ud.bind(null,P,l),l.dispatch=n,l=fr(!1),i=yr.bind(null,P,!1,l.queue),l=oe(),a={state:e,dispatch:null,action:t,pending:null},l.queue=a,n=Nh.bind(null,P,a,i,n),a.dispatch=n,l.memoizedState=t,[e,n,!1]}function Qf(t){var e=wt();return Yf(e,Nt,t)}function Yf(t,e,n){if(e=cr(t,e,wf)[0],t=fu(xn)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=Fa(e)}catch(u){throw u===$l?eu:u}else l=e;e=wt();var a=e.queue,i=a.dispatch;return n!==e.memoizedState&&(P.flags|=2048,ta(9,{destroy:void 0},Ch.bind(null,a,n),null)),[l,i,t]}function Ch(t,e){t.action=e}function Lf(t){var e=wt(),n=Nt;if(n!==null)return Yf(e,n,t);wt(),e=e.memoizedState,n=wt();var l=n.queue.dispatch;return n.memoizedState=t,[e,l,!1]}function ta(t,e,n,l){return t={tag:t,create:n,deps:l,inst:e,next:null},e=P.updateQueue,e===null&&(e=cu(),P.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(l=n.next,n.next=t,t.next=l,e.lastEffect=t),t}function Xf(){return wt().memoizedState}function du(t,e,n,l){var a=oe();P.flags|=t,a.memoizedState=ta(1|e,{destroy:void 0},n,l===void 0?null:l)}function gu(t,e,n,l){var a=wt();l=l===void 0?null:l;var i=a.memoizedState.inst;Nt!==null&&l!==null&&lr(l,Nt.memoizedState.deps)?a.memoizedState=ta(e,i,n,l):(P.flags|=t,a.memoizedState=ta(1|e,i,n,l))}function Zf(t,e){du(8390656,8,t,e)}function gr(t,e){gu(2048,8,t,e)}function Uh(t){P.flags|=4;var e=P.updateQueue;if(e===null)e=cu(),P.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Kf(t){var e=wt().memoizedState;return Uh({ref:e,nextImpl:t}),function(){if((vt&2)!==0)throw Error(c(440));return e.impl.apply(void 0,arguments)}}function Jf(t,e){return gu(4,2,t,e)}function If(t,e){return gu(4,4,t,e)}function $f(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Ff(t,e,n){n=n!=null?n.concat([t]):null,gu(4,4,$f.bind(null,e,t),n)}function mr(){}function Wf(t,e){var n=wt();e=e===void 0?null:e;var l=n.memoizedState;return e!==null&&lr(e,l[1])?l[0]:(n.memoizedState=[t,e],t)}function Pf(t,e){var n=wt();e=e===void 0?null:e;var l=n.memoizedState;if(e!==null&&lr(e,l[1]))return l[0];if(l=t(),El){On(!0);try{t()}finally{On(!1)}}return n.memoizedState=[l,e],l}function hr(t,e,n){return n===void 0||(Tn&1073741824)!==0&&(rt&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=cg(),P.lanes|=t,In|=t,n)}function td(t,e,n,l){return Ne(n,e)?n:Yn.current!==null?(t=hr(t,n,l),Ne(t,e)||(Xt=!0),t):(Tn&106)===0||(Tn&1073741824)!==0&&(rt&261930)===0?(Xt=!0,t.memoizedState=n):(t=cg(),P.lanes|=t,In|=t,e)}function ed(t,e,n,l,a){var i=D.p;D.p=i!==0&&8>i?i:8;var u=Q.T,s={};s.types=u!==null?u.types:null,Q.T=s,yr(t,!1,e,n);try{var f=a(),b=Q.S;if(b!==null&&b(s,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var x=Eh(f,l);Wa(t,e,x,_e(t))}else Wa(t,e,l,_e(t))}catch(C){Wa(t,e,{then:function(){},status:"rejected",reason:C},_e())}finally{D.p=i,u!==null&&s.types!==null&&(u.types=s.types),Q.T=u}}function Dh(){}function pr(t,e,n,l){if(t.tag!==5)throw Error(c(476));var a=nd(t).queue;ed(t,a,e,Mt,n===null?Dh:function(){return ld(t),n(l)})}function nd(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Mt,baseState:Mt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:Mt},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xn,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function ld(t){var e=nd(t);e.next===null&&(e=t.alternate.memoizedState),Wa(t,e.next.queue,{},_e())}function vr(){return te(Sa)}function ad(){return wt().memoizedState}function id(){return wt().memoizedState}function zh(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=_e();t=Vn(n);var l=Qn(e,t,n);l!==null&&(Se(l,e,n),Za(l,e,n)),e={cache:Xs()},t.payload=e;return}e=e.return}}function _h(t,e,n){var l=_e();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mu(t)?sd(e,n):(n=qs(t,e,n,l),n!==null&&(Se(n,t,l),rd(n,e,l)))}function ud(t,e,n){var l=_e();Wa(t,e,n,l)}function Wa(t,e,n,l){var a={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mu(t))sd(e,a);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var u=e.lastRenderedState,s=i(u,n);if(a.hasEagerState=!0,a.eagerState=s,Ne(s,u))return Xi(t,e,a,0),Ct===null&&Li(),!1}catch{}finally{}if(n=qs(t,e,a,l),n!==null)return Se(n,t,l),rd(n,e,l),!0}return!1}function yr(t,e,n,l){if(l={lane:2,revertLane:rc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},mu(t)){if(e)throw Error(c(479))}else e=qs(t,n,l,2),e!==null&&Se(e,t,2)}function mu(t){var e=t.alternate;return t===P||e!==null&&e===P}function sd(t,e){Wl=su=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function rd(t,e,n){if((n&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,n|=l,e.lanes=n,so(t,n)}}var hu={readContext:te,use:ou,useCallback:Bt,useContext:Bt,useEffect:Bt,useImperativeHandle:Bt,useLayoutEffect:Bt,useInsertionEffect:Bt,useMemo:Bt,useReducer:Bt,useRef:Bt,useState:Bt,useDebugValue:Bt,useDeferredValue:Bt,useTransition:Bt,useSyncExternalStore:Bt,useId:Bt,useHostTransitionStatus:Bt,useFormState:Bt,useActionState:Bt,useOptimistic:Bt,useMemoCache:Bt,useCacheRefresh:Bt,useEffectEvent:Bt},cd={readContext:te,use:ou,useCallback:function(t,e){return oe().memoizedState=[t,e===void 0?null:e],t},useContext:te,useEffect:Zf,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,du(4194308,4,$f.bind(null,e,t),n)},useLayoutEffect:function(t,e){return du(4194308,4,t,e)},useInsertionEffect:function(t,e){du(4,2,t,e)},useMemo:function(t,e){var n=oe();e=e===void 0?null:e;var l=t();if(El){On(!0);try{t()}finally{On(!1)}}return n.memoizedState=[l,e],l},useReducer:function(t,e,n){var l=oe();if(n!==void 0){var a=n(e);if(El){On(!0);try{n(e)}finally{On(!1)}}}else a=e;return l.memoizedState=l.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:a},l.queue=t,t=t.dispatch=_h.bind(null,P,t),[l.memoizedState,t]},useRef:function(t){var e=oe();return t={current:t},e.memoizedState=t},useState:function(t){t=fr(t);var e=t.queue,n=ud.bind(null,P,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:mr,useDeferredValue:function(t,e){var n=oe();return hr(n,t,e)},useTransition:function(){var t=fr(!1);return t=ed.bind(null,P,t.queue,!0,!1),oe().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var l=P,a=oe();if(nt){if(n===void 0)throw Error(c(407));n=n()}else{if(n=e(),Ct===null)throw Error(c(349));(rt&127)!==0||_f(l,e,n)}a.memoizedState=n;var i={value:n,getSnapshot:e};return a.queue=i,Zf(Of.bind(null,l,i,t),[t]),l.flags|=2048,ta(9,{destroy:void 0},Rf.bind(null,l,i,n,e),null),n},useId:function(){var t=oe(),e=Ct.identifierPrefix;if(nt){var n=Pe,l=We;n=(l&~(1<<32-Te(l)-1)).toString(32)+n,e="_"+e+"R_"+n,n=ru++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=Th++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:vr,useFormState:Vf,useActionState:Vf,useOptimistic:function(t){var e=oe();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=yr.bind(null,P,!0,n),n.dispatch=e,[t,e]},useMemoCache:rr,useCacheRefresh:function(){return oe().memoizedState=zh.bind(null,P)},useEffectEvent:function(t){var e=oe(),n={impl:t};return e.memoizedState=n,function(){if((vt&2)!==0)throw Error(c(440));return n.impl.apply(void 0,arguments)}}},od={readContext:te,use:ou,useCallback:Wf,useContext:te,useEffect:gr,useImperativeHandle:Ff,useInsertionEffect:Jf,useLayoutEffect:If,useMemo:Pf,useReducer:fu,useRef:Xf,useState:function(){return fu(xn)},useDebugValue:mr,useDeferredValue:function(t,e){var n=wt();return td(n,Nt.memoizedState,t,e)},useTransition:function(){var t=fu(xn)[0],e=wt().memoizedState;return[typeof t=="boolean"?t:Fa(t),e]},useSyncExternalStore:zf,useId:ad,useHostTransitionStatus:vr,useFormState:Qf,useActionState:Qf,useOptimistic:function(t,e){var n=wt();return Mf(n,Nt,t,e)},useMemoCache:rr,useCacheRefresh:id,useEffectEvent:Kf},Rh={readContext:te,use:ou,useCallback:Wf,useContext:te,useEffect:gr,useImperativeHandle:Ff,useInsertionEffect:Jf,useLayoutEffect:If,useMemo:Pf,useReducer:or,useRef:Xf,useState:function(){return or(xn)},useDebugValue:mr,useDeferredValue:function(t,e){var n=wt();return Nt===null?hr(n,t,e):td(n,Nt.memoizedState,t,e)},useTransition:function(){var t=or(xn)[0],e=wt().memoizedState;return[typeof t=="boolean"?t:Fa(t),e]},useSyncExternalStore:zf,useId:ad,useHostTransitionStatus:vr,useFormState:Lf,useActionState:Lf,useOptimistic:function(t,e){var n=wt();return Nt!==null?Mf(n,Nt,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:rr,useCacheRefresh:id,useEffectEvent:Kf};function Sr(t,e,n,l){e=t.memoizedState,n=n(l,e),n=n==null?e:W({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var br={enqueueSetState:function(t,e,n){t=t._reactInternals;var l=_e(),a=Vn(l);a.payload=e,n!=null&&(a.callback=n),e=Qn(t,a,l),e!==null&&(Se(e,t,l),Za(e,t,l))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var l=_e(),a=Vn(l);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=Qn(t,a,l),e!==null&&(Se(e,t,l),Za(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=_e(),l=Vn(n);l.tag=2,e!=null&&(l.callback=e),e=Qn(t,l,n),e!==null&&(Se(e,t,n),Za(e,t,n))}};function fd(t,e,n,l,a,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,i,u):e.prototype&&e.prototype.isPureReactComponent?!ka(n,l)||!ka(a,i):!0}function dd(t,e,n,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,l),e.state!==t&&br.enqueueReplaceState(e,e.state,null)}function Tl(t,e){var n=e;if("ref"in e){n={};for(var l in e)l!=="ref"&&(n[l]=e[l])}if(t=t.defaultProps){n===e&&(n=W({},n));for(var a in t)n[a]===void 0&&(n[a]=t[a])}return n}function gd(t){Yi(t)}function md(t){console.error(t)}function hd(t){Yi(t)}function pu(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function pd(t,e,n){try{var l=t.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Ar(t,e,n){return n=Vn(n),n.tag=3,n.payload={element:null},n.callback=function(){pu(t,e)},n}function vd(t){return t=Vn(t),t.tag=3,t}function yd(t,e,n,l){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var i=l.value;t.payload=function(){return a(i)},t.callback=function(){pd(e,n,l)}}var u=n.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){pd(e,n,l),typeof a!="function"&&($n===null?$n=new Set([this]):$n.add(this));var s=l.stack;this.componentDidCatch(l.value,{componentStack:s!==null?s:""})})}function Oh(t,e,n,l,a){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=n.alternate,e!==null&&hl(e,n,a,!0),n=ee.current,n!==null){switch(n.tag){case 31:case 13:case 19:return se===null?Bu():n.alternate===null&&kt===0&&(kt=3),n.flags&=-257,n.flags|=65536,n.lanes=a,l===nu?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([l]):e.add(l),ic(t,l,a)),!1;case 22:return n.flags|=65536,l===nu?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([l]):n.add(l)),ic(t,l,a)),!1}throw Error(c(435,n.tag))}return ic(t,l,a),Bu(),!1}if(nt)return e=ee.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=a,l!==Vs&&(t=Error(c(422),{cause:l}),Va(qe(t,n)))):(l!==Vs&&(e=Error(c(423),{cause:l}),Va(qe(e,n))),t=t.current.alternate,t.flags|=65536,a&=-a,t.lanes|=a,l=qe(l,n),a=Ar(t.stateNode,l,a),Fs(t,a),kt!==4&&(kt=2)),!1;var i=Error(c(520),{cause:l});if(i=qe(i,n),ui===null?ui=[i]:ui.push(i),kt!==4&&(kt=2),e===null)return!0;l=qe(l,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=a&-a,n.lanes|=t,t=Ar(n.stateNode,l,t),Fs(n,t),!1;case 1:if(e=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&($n===null||!$n.has(i))))return n.flags|=65536,a&=-a,n.lanes|=a,a=vd(a),yd(a,t,n,l),Fs(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Er=Error(c(461)),Xt=!1;function Kt(t,e,n,l){e.child=t===null?Ef(e,null,n,l):Al(e,t.child,n,l)}function Sd(t,e,n,l,a){n=n.render;var i=e.ref;if("ref"in l){var u={};for(var s in l)s!=="ref"&&(u[s]=l[s])}else u=l;return pl(e),l=ar(t,e,n,u,i,a),s=ir(),t!==null&&!Xt?(ur(t,e,a),Nn(t,e,a)):(nt&&s&&Ii(e),e.flags|=1,Kt(t,e,l,a),e.child)}function bd(t,e,n,l,a){if(t===null){var i=n.type;return typeof i=="function"&&!Bs(i)&&i.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=i,Ad(t,e,i,l,a)):(t=Ki(n.type,null,l,e,e.mode,a),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!_r(t,a)){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:ka,n(u,l)&&t.ref===e.ref)return Nn(t,e,a)}return e.flags|=1,t=Sn(i,l),t.ref=e.ref,t.return=e,e.child=t}function Ad(t,e,n,l,a){if(t!==null){var i=t.memoizedProps;if(ka(i,l)&&t.ref===e.ref)if(Xt=!1,e.pendingProps=l=i,_r(t,a))(t.flags&131072)!==0&&(Xt=!0);else return e.lanes=t.lanes,Nn(t,e,a)}return Tr(t,e,n,l,a)}function Ed(t,e,n,l){var a=l.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|n:n,t!==null){for(l=e.child=t.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~i}else l=0,e.child=null;return Td(t,e,i,n,l)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&tu(e,i!==null?i.cachePool:null),i!==null?Nf(e,i):Ps(),Cf(e);else return l=e.lanes=536870912,Td(t,e,i!==null?i.baseLanes|n:n,n,l)}else i!==null?(tu(e,i.cachePool),Nf(e,i),Xn(),e.memoizedState=null):(t!==null&&tu(e,null),Ps(),Xn());return Kt(t,e,a,n),e.child}function Pa(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Td(t,e,n,l,a){var i=Ks();return i=i===null?null:{parent:Yt._currentValue,pool:i},e.memoizedState={baseLanes:n,cachePool:i},t!==null&&tu(e,null),Ps(),Cf(e),t!==null&&hl(t,e,l,!0),e.childLanes=a,null}function vu(t,e){return e=yu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function xd(t,e,n){return Al(e,t.child,null,n),t=vu(e,e.pendingProps),t.flags|=2,Ce(e),e.memoizedState=null,t}function Hh(t,e,n){var l=e.pendingProps,a=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(nt){if(l.mode==="hidden")return t=vu(e,l),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Pa(null,t);if(er(e),(t=zt)?(t=$g(t,Ge),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Mn!==null?{id:We,overflow:Pe}:null,retryLane:536870912,hydrationErrors:null},n=sf(t),n.return=e,e.child=n,$t=e,zt=null)):t=null,t===null)throw Bn(e);return e.lanes=536870912,null}return vu(e,l)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(er(e),a)if(e.flags&256)e.flags&=-257,e=xd(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(c(558));else if(Xt||hl(t,e,n,!1),a=(n&t.childLanes)!==0,Xt||a){if(Yn.current===null){if(l=Ct,l!==null&&(u=ro(l,n),u!==0&&u!==i.retryLane))throw i.retryLane=u,fl(t,u),Se(l,t,u),Er;Bu()}e=xd(t,e,n)}else t=i.treeContext,zt=Ve(u.nextSibling),$t=e,nt=!0,qn=null,Ge=!1,t!==null&&of(e,t),e=vu(e,l),e.flags|=134221824;return e}return t=Sn(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ea(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(c(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Tr(t,e,n,l,a){return pl(e),n=ar(t,e,n,l,void 0,a),l=ir(),t!==null&&!Xt?(ur(t,e,a),Nn(t,e,a)):(nt&&l&&Ii(e),e.flags|=1,Kt(t,e,n,a),e.child)}function Nd(t,e,n,l,a,i){return pl(e),e.updateQueue=null,n=Df(e,l,n,a),Uf(t),l=ir(),t!==null&&!Xt?(ur(t,e,i),Nn(t,e,i)):(nt&&l&&Ii(e),e.flags|=1,Kt(t,e,n,i),e.child)}function Cd(t,e,n,l,a){if(pl(e),e.stateNode===null){var i=Xl,u=n.contextType;typeof u=="object"&&u!==null&&(i=te(u)),i=new n(l,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=br,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=l,i.state=e.memoizedState,i.refs={},Is(e),u=n.contextType,i.context=typeof u=="object"&&u!==null?te(u):Xl,i.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(Sr(e,n,u,l),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&br.enqueueReplaceState(i,i.state,null),Ja(e,l,i,a),Ka(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){i=e.stateNode;var s=e.memoizedProps,f=Tl(n,s);i.props=f;var b=i.context,x=n.contextType;u=Xl,typeof x=="object"&&x!==null&&(u=te(x));var C=n.getDerivedStateFromProps;x=typeof C=="function"||typeof i.getSnapshotBeforeUpdate=="function",s=e.pendingProps!==s,x||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s||b!==u)&&dd(e,i,l,u),wn=!1;var y=e.memoizedState;i.state=y,Ja(e,l,i,a),Ka(),b=e.memoizedState,s||y!==b||wn?(typeof C=="function"&&(Sr(e,n,C,l),b=e.memoizedState),(f=wn||fd(e,n,f,l,y,b,u))?(x||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=b),i.props=l,i.state=b,i.context=u,l=f):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{i=e.stateNode,$s(t,e),u=e.memoizedProps,x=Tl(n,u),i.props=x,C=e.pendingProps,y=i.context,b=n.contextType,f=Xl,typeof b=="object"&&b!==null&&(f=te(b)),s=n.getDerivedStateFromProps,(b=typeof s=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==C||y!==f)&&dd(e,i,l,f),wn=!1,y=e.memoizedState,i.state=y,Ja(e,l,i,a),Ka();var E=e.memoizedState;u!==C||y!==E||wn||t!==null&&t.dependencies!==null&&Wi(t.dependencies)?(typeof s=="function"&&(Sr(e,n,s,l),E=e.memoizedState),(x=wn||fd(e,n,x,l,y,E,f)||t!==null&&t.dependencies!==null&&Wi(t.dependencies))?(b||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,E,f),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,E,f)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=E),i.props=l,i.state=E,i.context=f,l=x):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&y===t.memoizedState||(e.flags|=1024),l=!1)}return i=l,ea(t,e),l=(e.flags&128)!==0,i||l?(i=e.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&l?(e.child=Al(e,t.child,null,a),e.child=Al(e,null,n,a)):Kt(t,e,n,a),e.memoizedState=i.state,t=e.child):t=Nn(t,e,a),t}function Ud(t,e,n,l){return gl(),e.flags|=256,Kt(t,e,n,l),e.child}var xr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Nr(t){return{baseLanes:t,cachePool:pf()}}function Cr(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=ze),t}function Dd(t,e,n){var l=e.pendingProps,a=!1,i=(e.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(ne.current&2)!==0),u&&(a=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,t===null){if(nt){if(a?Ln(e):Xn(),(t=zt)?(t=$g(t,Ge),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Mn!==null?{id:We,overflow:Pe}:null,retryLane:536870912,hydrationErrors:null},n=sf(t),n.return=e,e.child=n,$t=e,zt=null)):t=null,t===null)throw Bn(e);return Nc(t)?e.lanes=32:e.lanes=536870912,null}return i=l.children,l=l.fallback,a?(Xn(),a=e.mode,i=yu({mode:"hidden",children:i},a),l=dl(l,a,n,null),i.return=e,l.return=e,i.sibling=l,e.child=i,l=e.child,l.memoizedState=Nr(n),l.childLanes=Cr(t,u,n),e.memoizedState=xr,Pa(null,l)):(Ln(e),Ur(e,i))}var s=t.memoizedState;if(s!==null){var f=s.dehydrated;if(f!==null)return jh(t,e,i,u,l,f,s,n)}return a?(Xn(),a=l.fallback,i=e.mode,s=t.child,f=s.sibling,l=Sn(s,{mode:"hidden",children:l.children}),l.subtreeFlags=s.subtreeFlags&1206910976,f!==null?a=Sn(f,a):(a=dl(a,i,n,null),a.flags|=2),a.return=e,l.return=e,l.sibling=a,e.child=l,Pa(null,l),l=e.child,a=t.child.memoizedState,a===null?a=Nr(n):(i=a.cachePool,i!==null?(s=Yt._currentValue,i=i.parent!==s?{parent:s,pool:s}:i):i=pf(),a={baseLanes:a.baseLanes|n,cachePool:i}),l.memoizedState=a,l.childLanes=Cr(t,u,n),e.memoizedState=xr,Pa(t.child,l)):(Ln(e),n=t.child,t=n.sibling,n=Sn(n,{mode:"visible",children:l.children}),n.return=e,n.sibling=null,t!==null&&(u=e.deletions,u===null?(e.deletions=[t],e.flags|=16):u.push(t)),e.child=n,e.memoizedState=null,n)}function Ur(t,e){return e=yu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function yu(t,e){return t=he(22,t,null,e),t.lanes=0,t}function Su(t,e,n){return Al(e,t.child,null,n),t=Ur(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function jh(t,e,n,l,a,i,u,s){if(n)return e.flags&256?(Ln(e),e.flags&=-257,Su(t,e,s)):e.memoizedState!==null?(Xn(),e.child=t.child,e.flags|=128,null):(Xn(),i=a.fallback,u=e.mode,a=yu({mode:"visible",children:a.children},u),i=dl(i,u,s,null),i.flags|=2,a.return=e,i.return=e,a.sibling=i,e.child=a,Al(e,t.child,null,s),a=e.child,a.memoizedState=Nr(s),a.childLanes=Cr(t,l,s),e.memoizedState=xr,Pa(null,a));if(Ln(e),Nc(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var f=l.dgst;return l=f,l!==""&&(a=Error(c(419)),a.stack="",a.digest=l,Va({value:a,source:null,stack:null})),Su(t,e,s)}if(Xt||hl(t,e,s,!1),l=(s&t.childLanes)!==0,Xt||l){if(Yn.current!==null)return Su(t,e,s);if(l=Ct,l!==null&&(a=ro(l,s),a!==0&&a!==u.retryLane))throw u.retryLane=a,fl(t,a),Se(l,t,a),Er;return xc(i)||Bu(),Su(t,e,s)}return xc(i)?(e.flags|=192,e.child=t.child,null):(t=u.treeContext,zt=Ve(i.nextSibling),$t=e,nt=!0,qn=null,Ge=!1,t!==null&&of(e,t),e=Ur(e,a.children),e.flags|=134221824,e)}function zd(t,e,n){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),Fi(t.return,e,n)}function _d(t){for(var e=null;t!==null;){var n=t.alternate;n!==null&&uu(n)===null&&(e=t),t=t.sibling}return e}function bu(t,e,n,l,a,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:a,treeForkCount:i}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=n,u.tailMode=a,u.treeForkCount=i)}function Dr(t){var e=t.child;for(t.child=null;e!==null;){var n=e.sibling;e.sibling=t.child,t.child=e,e=n}}function zr(t,e,n){var l=e.pendingProps,a=l.revealOrder,i=l.tail;l=l.children;var u=ne.current;if(e.flags&128)return Ia(e,u),null;var s=(u&2)!==0;if(s?(u=u&1|2,e.flags|=128):u&=1,Ia(e,u),a==="backwards"&&t!==null?(Dr(t),Kt(t,e,l,n),Dr(t)):Kt(t,e,l,n),l=nt?wa:0,!s&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&zd(t,n,e);else if(t.tag===19)zd(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(a){case"backwards":n=_d(e.child),n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null,Dr(e)),bu(e,!0,a,null,i,l);break;case"unstable_legacy-backwards":for(n=null,a=e.child,e.child=null;a!==null;){if(t=a.alternate,t!==null&&uu(t)===null){e.child=a;break}t=a.sibling,a.sibling=n,n=a,a=t}bu(e,!0,n,null,i,l);break;case"together":bu(e,!1,null,null,void 0,l);break;case"independent":e.memoizedState=null;break;default:n=_d(e.child),n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null),bu(e,!1,a,n,i,l)}return e.child}function Rd(t,e,n){var l=e.pendingProps;return kn(e,e.type,l.value),Kt(t,e,l.children,n),e.child}function Nn(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),In|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(hl(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(c(153));if(e.child!==null){for(t=e.child,n=Sn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Sn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function _r(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Wi(t)))}function Mh(t,e,n){switch(e.tag){case 3:Ni(e,e.stateNode.containerInfo),kn(e,Yt,t.memoizedState.cache),gl();break;case 27:case 5:ls(e);break;case 4:Ni(e,e.stateNode.containerInfo);break;case 10:kn(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,er(e),null;break;case 13:var l=e.memoizedState;if(l!==null){if(l.dehydrated!==null)return Ln(e),e.flags|=128,null;l=hl(t,e,n,!1);var a=e.child.childLanes;return l||(n&a)!==0?Dd(t,e,n):(Ln(e),t=Nn(t,e,n),t!==null?t.sibling:null)}Ln(e);break;case 19:if(e.flags&128)return zr(t,e,n);if(a=(t.flags&128)!==0,l=(n&e.childLanes)!==0,l||(hl(t,e,n,!1),l=(n&e.childLanes)!==0),a){if(l)return zr(t,e,n);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ia(e,ne.current),l)break;return null;case 22:return e.lanes=0,Ed(t,e,n,e.pendingProps);case 24:kn(e,Yt,t.memoizedState.cache)}return Nn(t,e,n)}function Od(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)Xt=!0;else{if(!_r(t,n)&&(e.flags&128)===0)return Xt=!1,Mh(t,e,n);Xt=(t.flags&131072)!==0}else Xt=!1,nt&&(e.flags&1048576)!==0&&cf(e,wa,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=Sl(e.elementType),e.type=t,typeof t=="function")Bs(t)?(l=Tl(t,l),e.tag=1,e=Cd(null,e,t,l,n)):(e.tag=0,e=Tr(null,e,t,l,n));else{if(t!=null){var a=t.$$typeof;if(a===B){e.tag=11,e=Sd(null,e,t,l,n);break t}else if(a===St){e.tag=14,e=bd(null,e,t,l,n);break t}else if(a===Qt){e.tag=10,e.type=t,e=Rd(null,e,n);break t}}throw e=ot(t)||t,Error(c(306,e,""))}}return e;case 0:return Tr(t,e,e.type,e.pendingProps,n);case 1:return l=e.type,a=Tl(l,e.pendingProps),Cd(t,e,l,a,n);case 3:t:{if(Ni(e,e.stateNode.containerInfo),t===null)throw Error(c(387));l=e.pendingProps;var i=e.memoizedState;a=i.element,$s(t,e),Ja(e,l,null,n);var u=e.memoizedState;if(l=u.cache,kn(e,Yt,l),l!==i.cache&&Ls(e,[Yt],n,!0),Ka(),l=u.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Ud(t,e,l,n);break t}else if(l!==a){a=qe(Error(c(424)),e),Va(a),e=Ud(t,e,l,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(zt=Ve(t.firstChild),$t=e,nt=!0,qn=null,Ge=!0,n=Ef(e,null,l,n),e.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(gl(),l===a){e=Nn(t,e,n);break t}Kt(t,e,l,n)}e=e.child}return e;case 26:return ea(t,e),t===null?(n=lm(e.type,null,e.pendingProps,null))?e.memoizedState=n:nt||(e.stateNode=qg(e.type,e.pendingProps,_n.current,e)):e.memoizedState=lm(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return ls(e),t===null&&nt&&(l=e.stateNode=Pg(e.type,e.pendingProps,_n.current),$t=e,Ge=!0,a=zt,Pn(e.type)?(Cc=a,zt=Ve(l.firstChild)):zt=a),Kt(t,e,e.pendingProps.children,n),ea(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&nt&&((a=l=zt)&&(l=zp(l,e.type,e.pendingProps,Ge),l!==null?(e.stateNode=l,$t=e,zt=Ve(l.firstChild),Ge=!1,a=!0):a=!1),a||Bn(e)),ls(e),a=e.type,i=e.pendingProps,u=t!==null?t.memoizedProps:null,l=i.children,vc(a,i)?l=null:u!==null&&vc(a,u)&&(e.flags|=32),e.memoizedState!==null&&(a=ar(t,e,xh,null,null,n),Sa._currentValue=a),ea(t,e),Kt(t,e,l,n),e.child;case 6:return t===null&&nt&&((t=n=zt)&&(n=_p(n,e.pendingProps,Ge),n!==null?(e.stateNode=n,$t=e,zt=null,t=!0):t=!1),t||Bn(e)),null;case 13:return Dd(t,e,n);case 4:return Ni(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=Al(e,null,l,n):Kt(t,e,l,n),e.child;case 11:return Sd(t,e,e.type,e.pendingProps,n);case 7:return l=e.pendingProps,ea(t,e),Kt(t,e,l,n),e.child;case 8:return Kt(t,e,e.pendingProps.children,n),e.child;case 12:return Kt(t,e,e.pendingProps.children,n),e.child;case 10:return Rd(t,e,n);case 9:return a=e.type._context,l=e.pendingProps.children,pl(e),a=te(a),l=l(a),e.flags|=1,Kt(t,e,l,n),e.child;case 14:return bd(t,e,e.type,e.pendingProps,n);case 15:return Ad(t,e,e.type,e.pendingProps,n);case 19:return zr(t,e,n);case 31:return Hh(t,e,n);case 22:return Ed(t,e,n,e.pendingProps);case 24:return pl(e),l=te(Yt),t===null?(a=Ks(),a===null&&(a=Ct,i=Xs(),a.pooledCache=i,i.refCount++,i!==null&&(a.pooledCacheLanes|=n),a=i),e.memoizedState={parent:l,cache:a},Is(e),kn(e,Yt,a)):((t.lanes&n)!==0&&($s(t,e),Ja(e,null,null,n),Ka()),a=t.memoizedState,i=e.memoizedState,a.parent!==l?(a={parent:l,cache:l},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),kn(e,Yt,l)):(l=i.cache,kn(e,Yt,l),l!==a.cache&&Ls(e,[Yt],n,!0))),Kt(t,e,e.pendingProps.children,n),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=e.pendingProps,l.name!=null&&l.name!=="auto"?e.flags|=t===null?18882560:18874368:nt&&Ii(e),t!==null&&t.memoizedProps.name!==l.name?e.flags|=4194816:ea(t,e),Kt(t,e,l.children,n),e.child;case 29:throw e.pendingProps}throw Error(c(156,e.tag))}function Cn(t){t.flags|=4}function Rr(t,e,n,l,a){var i;if((i=(t.mode&32)!==0)&&(i=n===null?sm(e,l):sm(e,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),i){if(t.flags|=16777216,(a&335544128)===a)if(t.stateNode.complete)t.flags|=8192;else if(gg())t.flags|=8192;else throw bl=nu,Js}else t.flags&=-16777217}function Hd(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!rm(e))if(gg())t.flags|=8192;else throw bl=nu,Js}function Au(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?io():536870912,t.lanes|=e,ua|=e)}function ti(t,e){if(!nt)switch(t.tailMode){case"visible":break;case"collapsed":for(var n=t.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(e=t.tail,n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null}}function _t(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,l=0;if(e)for(var a=t.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=l,t.childLanes=n,e}function qh(t,e,n){var l=e.pendingProps;switch(ws(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _t(e),null;case 1:return _t(e),null;case 3:return n=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),En(Yt),Ol(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Jl(e)?Cn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Qs())),_t(e),null;case 26:var a=e.type,i=e.memoizedState;return t===null?(Cn(e),i!==null?(_t(e),Hd(e,i)):(_t(e),Rr(e,a,null,l,n))):i?i!==t.memoizedState?(Cn(e),_t(e),Hd(e,i)):(_t(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&Cn(e),_t(e),Rr(e,a,t,l,n)),null;case 27:if(Ci(e),n=_n.current,a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Cn(e);else{if(!l){if(e.stateNode===null)throw Error(c(166));return _t(e),e.subtreeFlags&=-33554433,null}t=$e.current,Jl(e)?ff(e):(t=Pg(a,l,n),e.stateNode=t,Cn(e))}return _t(e),e.subtreeFlags&=-33554433,null;case 5:if(Ci(e),a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Cn(e);else{if(!l){if(e.stateNode===null)throw Error(c(166));return _t(e),e.subtreeFlags&=-33554433,null}if(i=$e.current,Jl(e))ff(e);else{var u=fi(_n.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?u.createElement(a,{is:l.is}):u.createElement(a)}}i[Pt]=e,i[me]=l;t:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break t;for(;u.sibling===null;){if(u.return===null||u.return===e)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=i;t:switch(ae(i,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&Cn(e)}}return _t(e),e.subtreeFlags&=-33554433,Rr(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&Cn(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(c(166));if(t=_n.current,Jl(e)){if(t=e.stateNode,n=e.memoizedProps,l=null,a=$t,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}t[Pt]=e,t=!!(t.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||Og(t.nodeValue,n)),t||Bn(e,!0)}else t=fi(t).createTextNode(l),t[Pt]=e,e.stateNode=t}return _t(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(l=Jl(e),n!==null){if(t===null){if(!l)throw Error(c(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(c(557));t[Pt]=e}else gl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;_t(e),t=!1}else n=Qs(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Ce(e),e):(Ce(e),null);if((e.flags&128)!==0)throw Error(c(558))}return _t(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(a=Jl(e),l!==null&&l.dehydrated!==null){if(t===null){if(!a)throw Error(c(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(c(317));a[Pt]=e}else gl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;_t(e),a=!1}else a=Qs(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),a=!0;if(!a)return e.flags&256?(Ce(e),e):(Ce(e),null)}return Ce(e),(e.flags&128)!==0?(e.lanes=n,e):(n=l!==null,t=t!==null&&t.memoizedState!==null,n&&(l=e.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==a&&(l.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),Au(e,e.updateQueue),_t(e),null);case 4:return Ol(),t===null&&dc(e.stateNode.containerInfo),e.flags|=67108864,_t(e),null;case 10:return En(e.type),_t(e),null;case 19:if(nr(e),l=e.memoizedState,l===null)return _t(e),null;if(a=(e.flags&128)!==0,i=l.rendering,i===null)if(a)ti(l,!1);else{if(kt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=uu(t),i!==null){for(e.flags|=128,ti(l,!1),t=i.updateQueue,e.updateQueue=t,Au(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)uf(n,t),n=n.sibling;return Ia(e,ne.current&1|2),nt&&bn(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&Ae()>Hu&&(e.flags|=128,a=!0,ti(l,!1),e.lanes=4194304)}else{if(!a)if(t=uu(i),t!==null){if(e.flags|=128,a=!0,t=t.updateQueue,e.updateQueue=t,Au(e,t),ti(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!nt)return _t(e),null}else 2*Ae()-l.renderingStartTime>Hu&&n!==536870912&&(e.flags|=128,a=!0,ti(l,!1),e.lanes=4194304);l.isBackwards?(i.sibling=e.child,e.child=i):(t=l.last,t!==null?t.sibling=i:e.child=i,l.last=i)}if(l.tail!==null){t=l.tail;t:{for(n=t;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Ae(),t.sibling=null,i=ne.current,i=a?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||nt?Ia(e,i):(n=i,bt(ee,e),bt(ne,n),se===null&&(se=e)),nt&&bn(e,l.treeForkCount),t}return _t(e),null;case 22:case 23:return Ce(e),tr(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(n&536870912)!==0&&(e.flags&128)===0&&(_t(e),e.subtreeFlags&6&&(e.flags|=8192)):_t(e),n=e.updateQueue,n!==null&&Au(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==n&&(e.flags|=2048),t!==null&&qt(yl),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),En(Yt),_t(e),null;case 25:return null;case 30:return e.flags|=33554432,_t(e),null}throw Error(c(156,e.tag))}function Bh(t,e){switch(ws(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return En(Yt),Ol(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Ci(e),null;case 31:if(e.memoizedState!==null){if(Ce(e),e.alternate===null)throw Error(c(340));gl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ce(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(c(340));gl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return nr(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Ol(),null;case 10:return En(e.type),null;case 22:case 23:return Ce(e),tr(),t!==null&&qt(yl),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return En(Yt),null;case 25:return null;default:return null}}function jd(t,e){switch(ws(e),e.tag){case 3:En(Yt),Ol();break;case 26:case 27:case 5:Ci(e);break;case 4:Ol();break;case 31:e.memoizedState!==null&&Ce(e);break;case 13:Ce(e);break;case 19:nr(e);break;case 10:En(e.type);break;case 22:case 23:Ce(e),tr(),t!==null&&qt(yl);break;case 24:En(Yt)}}function ei(t,e){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&t)===t){l=void 0;var i=n.create,u=n.inst;l=i(),u.destroy=l}n=n.next}while(n!==a)}}catch(s){Et(e,e.return,s)}}function Zn(t,e,n){try{var l=e.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var i=a.next;l=i;do{if((l.tag&t)===t){var u=l.inst,s=u.destroy;if(s!==void 0){u.destroy=void 0,a=e;var f=n,b=s;try{b()}catch(x){Et(a,f,x)}}}l=l.next}while(l!==i)}}catch(x){Et(e,e.return,x)}}function Md(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{xf(e,n)}catch(l){Et(t,t.return,l)}}}function qd(t,e,n){n.props=Tl(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(l){Et(t,e,l)}}function tn(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var a=t.stateNode,i=vn(t.memoizedProps,a);(a.ref===null||a.ref.name!==i)&&(a.ref=Yg(i)),l=a.ref;break;case 7:if(t.stateNode===null){var u=new Re(t);T(t.child,!1,Up,u,void 0,void 0),t.stateNode=u}l=t.stateNode;break;default:l=t.stateNode}typeof n=="function"?t.refCleanup=n(l):n.current=l}}catch(s){Et(t,e,s)}}function le(t,e){var n=t.ref,l=t.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(a){Et(t,e,a)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){Et(t,e,a)}else n.current=null}function Eu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var n=0;n<e.length;n++)Ig(t.stateNode,e[n])}function Bd(t){for(var e=t.return;e!==null&&(Hr(e)&&Ig(t.stateNode,e.stateNode),!Or(e));)e=e.return}function ni(t){for(var e=t.return;e!==null&&(Hr(e)&&Dp(t.stateNode,e.stateNode),!Or(e));)e=e.return}function Or(t){return t.tag===5||t.tag===3||t.tag===27}function Hr(t){return t&&t.tag===7&&t.stateNode!==null}function jr(t){var e=t.type,n=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break t;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(a){Et(t,t.return,a)}}function Mr(t,e,n){try{var l=t.stateNode;cp(l,t.type,n,e),l[me]=e}catch(a){Et(t,t.return,a)}}function kd(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Pn(t.type)||t.tag===4}function qr(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||kd(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Pn(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Br(t,e,n,l){var a=t.tag;if(a===5||a===6)a=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(a),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Fe)),Eu(t,l),ht=!0;else if(a!==4&&(a===27&&(Eu(t,l),l=null,Pn(t.type)&&(n=t.stateNode,e=null)),t=t.child,t!==null))for(Br(t,e,n,l),t=t.sibling;t!==null;)Br(t,e,n,l),t=t.sibling}function Tu(t,e,n,l){var a=t.tag;if(a===5||a===6)a=t.stateNode,e?n.insertBefore(a,e):n.appendChild(a),Eu(t,l),ht=!0;else if(a!==4&&(a===27&&(Eu(t,l),l=null,Pn(t.type)&&(n=t.stateNode)),t=t.child,t!==null))for(Tu(t,e,n,l),t=t.sibling;t!==null;)Tu(t,e,n,l),t=t.sibling}function Gd(t){var e=t.stateNode,n=t.memoizedProps;try{for(var l=t.type,a=e.attributes;a.length;)e.removeAttributeNode(a[0]);ae(e,l,n),e[Pt]=t,e[me]=n}catch(i){Et(t,t.return,i)}}var xu=!1,Ue=null;function wd(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(xu=!0)}var en=null;function Vd(){var t=en;return en=null,t}var pe=0;function na(t,e,n,l,a){return pe=0,Qd(t.child,e,n,l,a)}function Qd(t,e,n,l,a){for(var i=!1;t!==null;){if(t.tag===5){var u=t.stateNode;if(l!==null){var s=bc(u);l.push(s),s.view&&(i=!0)}else i||bc(u).view&&(i=!0);xu=!0,Vg(u,pe===0?e:e+"_"+pe,n),pe++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&a||Qd(t.child,e,n,l,a)&&(i=!0));t=t.sibling}return i}function nn(t,e){for(;t!==null;)t.tag===5?Qg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||nn(t.child,e)),t=t.sibling}function Nu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Nu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(c(544));var n=e.name;e=yn(e.default,e.share),e!=="none"&&(na(t,n,e,null,!1)||nn(t.child,!1))}t=t.sibling}}function kr(t,e){if(t.tag===30){var n=t.stateNode,l=t.memoizedProps,a=vn(l,n),i=yn(l.default,n.paired?l.share:l.enter);i!=="none"?na(t,a,i,null,!1)?(Nu(t),n.paired||e||oa(t,l.onEnter)):nn(t.child,!1):Nu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)kr(t,e),t=t.sibling;else Nu(t)}function Gr(t){if(Ue!==null&&Ue.size!==0){var e=Ue;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var a=e.get(l);if(a!==void 0){var i=yn(n.default,n.share);if(i!=="none"&&(na(t,l,i,null,!1)?(i=t.stateNode,a.paired=i,i.paired=a,oa(t,n.onShare)):nn(t.child,!1)),e.delete(l),e.size===0)break}}}Gr(t)}t=t.sibling}}}function wr(t){if(t.tag===30){var e=t.memoizedProps,n=vn(e,t.stateNode),l=Ue!==null?Ue.get(n):void 0,a=yn(e.default,l!==void 0?e.share:e.exit);a!=="none"&&(na(t,n,a,null,!1)?l!==void 0?(a=t.stateNode,l.paired=a,a.paired=l,Ue.delete(n),oa(t,e.onShare)):oa(t,e.onExit):nn(t.child,!1)),Ue!==null&&Gr(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)wr(t),t=t.sibling;else Ue!==null&&Gr(t)}function Yd(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,n=vn(e,t.stateNode);e=yn(e.default,e.update),t.flags&=-5,e!=="none"&&na(t,n,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Yd(t);t=t.sibling}}function Vr(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,nn(t.child,!1))}Vr(t)}t=t.sibling}}function Cu(t){if(t.tag===30)t.stateNode.paired=null,nn(t.child,!1),Vr(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cu(t),t=t.sibling;else Vr(t)}function Ld(t){for(t=t.child;t!==null;)t.tag===30?nn(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ld(t),t=t.sibling}function Qr(t,e,n,l,a,i,u){for(var s=!1;e!==null;){if(e.tag===5){var f=e.stateNode;if(i!==null&&pe<i.length){var b=i[pe],x=bc(f);(b.view||x.view)&&(s=!0);var C;if(C=(t.flags&4)===0)if(x.clip)C=!0;else{C=b.rect;var y=x.rect;C=C.y!==y.y||C.x!==y.x||C.height!==y.height||C.width!==y.width}C&&(t.flags|=4),x.abs?x=!b.abs:(b=b.rect,x=x.rect,x=b.height!==x.height||b.width!==x.width),x&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Vg(f,pe===0?n:n+"_"+pe,a),s&&(t.flags&4)!==0||(en===null&&(en=[]),en.push(f,pe===0?l:l+"_"+pe,e.memoizedProps)),pe++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u?t.flags|=e.flags&32:Qr(t,e.child,n,l,a,i,u)&&(s=!0));e=e.sibling}return s}function Xd(t,e){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,l=t.stateNode,a=vn(n,l),i=yn(n.default,n.update),u;u=t.memoizedState,t.memoizedState=null,l=t;var s=t.child;pe=0,a=Qr(l,s,a,a,i,u,!1),(t.flags&4)!==0&&a&&oa(t,n.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Xd(t);t=t.sibling}}var Ft=!1,yt=!1,ln=!1,Yr=!1,Zd=typeof WeakSet=="function"?WeakSet:Set,Wt=null,an=!1,li=!1,Uu=!1,Lr=!1;function kh(t,e,n){if(t=t.containerInfo,hc=ba,t=Io(t),_s(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else t:{l=(l=t.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var i=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{l.nodeType,u.nodeType}catch{l=null;break t}var s=0,f=-1,b=-1,x=0,C=0,y=t,E=null;e:for(;;){for(var M;y!==l||i!==0&&y.nodeType!==3||(f=s+i),y!==u||a!==0&&y.nodeType!==3||(b=s+a),y.nodeType===3&&(s+=y.nodeValue.length),(M=y.firstChild)!==null;)E=y,y=M;for(;;){if(y===t)break e;if(E===l&&++x===i&&(f=s),E===u&&++C===a&&(b=s),(M=y.nextSibling)!==null)break;y=E,E=y.parentNode}y=M}l=f===-1||b===-1?null:{start:f,end:b}}else l=null}l=l||{start:0,end:0}}else l=null;for(pc={focusedElem:t,selectionRange:l},ba=!1,n=(n&335544064)===n,Wt=e,e=n?9270:1024;Wt!==null;){if(t=Wt,n&&(l=t.deletions,l!==null))for(i=0;i<l.length;i++)n&&wr(l[i]);if(t.alternate===null&&(t.flags&2)!==0)n&&wd(t),Du(n);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&wr(l),Du(n);continue}else if(l!==null&&l.memoizedState!==null){n&&wd(t),Du(n);continue}}l=t.child,(t.subtreeFlags&e)!==0&&l!==null?(l.return=t,Wt=l):(n&&Yd(t),Du(n))}}Ue=null}function Du(t){for(;Wt!==null;){var e=Wt,n=t,l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){n=void 0,a=l.memoizedProps,l=l.memoizedState;var i=e.stateNode;try{var u=Tl(e.type,a);n=i.getSnapshotBeforeUpdate(u,l),i.__reactInternalSnapshotBeforeUpdate=n}catch(s){Et(e,e.return,s)}}break;case 3:if((a&1024)!==0){if(l=e.stateNode.containerInfo,n=l.nodeType,n===9)Tc(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Tc(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=vn(l.memoizedProps,l.stateNode),a=e.memoizedProps,a=yn(a.default,a.update),a!=="none"&&na(l,n,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(c(163))}if(l=e.sibling,l!==null){l.return=e.return,Wt=l;break}Wt=e.return}}function Kd(t,e,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:un(t,n),l&4&&ei(5,n);break;case 1:if(un(t,n),l&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(u){Et(n,n.return,u)}else{var a=Tl(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(a,e,t.__reactInternalSnapshotBeforeUpdate)}catch(u){Et(n,n.return,u)}}l&64&&Md(n),l&512&&tn(n,n.return);break;case 3:if(un(t,n),l&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{xf(t,e)}catch(u){Et(n,n.return,u)}}break;case 27:e===null&&l&4&&Gd(n);case 26:case 5:un(t,n),e===null&&l&4&&jr(n),l&512&&tn(n,n.return);break;case 12:un(t,n);break;case 31:un(t,n),l&4&&Fd(t,n);break;case 13:un(t,n),l&4&&Wd(t,n),l&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=$h.bind(null,n),Rp(t,n))));break;case 22:if(l=n.memoizedState!==null||Ft,!l){var i=e!==null&&e.memoizedState!==null||yt;e=Ft,a=yt,Ft=l,(yt=i)&&!a?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),Ze(t,n,l)):un(t,n),Ft=e,yt=a}break;case 30:un(t,n),l&512&&tn(n,n.return);break;case 7:l&512&&tn(n,n.return);default:un(t,n)}}function Xr(t,e){for(t=t.child;t!==null;)Jd(t,e),t=t.sibling}function Jd(t,e){switch(t.tag){case 5:case 26:try{var n=t.stateNode;if(e){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=t.stateNode,i=t.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;a.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(f){Et(t,t.return,f)}Zr(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,ht=!0}catch(f){Et(t,t.return,f)}break;case 18:try{var s=t.stateNode;e?wg(s,!0):wg(t.stateNode,!1)}catch(f){Et(t,t.return,f)}break;case 22:case 23:t.memoizedState===null&&Xr(t,e);break;default:Xr(t,e)}}function Zr(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var n=t,l=e;switch(n.tag){case 4:Jd(n,l);break t;case 22:n.memoizedState===null&&Zr(n,l);break t;default:Zr(n,l)}}t=t.sibling}}function Id(t){var e=t.alternate;e!==null&&(t.alternate=null,Id(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Hi(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ot=null,ve=!1;function Le(t,e,n){for(n=n.child;n!==null;)$d(t,e,n),n=n.sibling}function $d(t,e,n){if(Ee&&typeof Ee.onCommitFiberUnmount=="function")try{Ee.onCommitFiberUnmount(Ca,n)}catch{}switch(n.tag){case 26:yt||le(n,e),Le(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!yt&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:yt||le(n,e),ni(n);var l=Ot,a=ve;Pn(n.type)&&(Ot=n.stateNode,ve=!1),Le(t,e,n),tm(n.stateNode,n.type,n.memoizedProps),Ot=l,ve=a;break;case 5:yt||le(n,e),ni(n);case 6:if(n.tag===6&&ni(n),l=Ot,a=ve,Ot=null,Le(t,e,n),Ot=l,ve=a,Ot!==null)if(ve)try{(Ot.nodeType===9?Ot.body:Ot.nodeName==="HTML"?Ot.ownerDocument.body:Ot).removeChild(n.stateNode),ht=!0}catch(i){Et(n,e,i)}else try{Ot.removeChild(n.stateNode),ht=!0}catch(i){Et(n,e,i)}break;case 18:Ot!==null&&(ve?(t=Ot,Gg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Aa(t)):Gg(Ot,n.stateNode));break;case 4:l=Ot,a=ve,Ot=n.stateNode.containerInfo,ve=!0,Le(t,e,n),Ot=l,ve=a;break;case 0:case 11:case 14:case 15:Zn(2,n,e),yt||Zn(4,n,e),Le(t,e,n);break;case 1:yt||(le(n,e),l=n.stateNode,typeof l.componentWillUnmount=="function"&&qd(n,e,l)),Le(t,e,n);break;case 21:Le(t,e,n);break;case 22:yt=(l=yt)||n.memoizedState!==null,Le(t,e,n),yt=l;break;case 30:le(n,e),Le(t,e,n);break;case 7:yt||le(n,e),Le(t,e,n);break;default:Le(t,e,n)}}function Fd(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Aa(t)}catch(n){Et(e,e.return,n)}}}function Wd(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Aa(t)}catch(n){Et(e,e.return,n)}}function Gh(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Zd),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Zd),e;default:throw Error(c(435,t.tag))}}function zu(t,e){var n=Gh(t);e.forEach(function(l){if(!n.has(l)){n.add(l);var a=Fh.bind(null,t,l);l.then(a,a)}})}function fe(t,e,n){var l=e.deletions;if(l!==null)for(var a=0;a<l.length;a++){var i=l[a],u=t,s=e,f=s;t:for(;f!==null;){switch(f.tag){case 27:if(Pn(f.type)){Ot=f.stateNode,ve=!1;break t}break;case 5:Ot=f.stateNode,ve=!1;break t;case 3:case 4:Ot=f.stateNode.containerInfo,ve=!0;break t}f=f.return}if(Ot===null)throw Error(c(160));$d(u,s,i),Ot=null,ve=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Pd(e,t,n),e=e.sibling}var Xe=null;function Pd(t,e,n){var l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var u=l[i];u.ref.impl=u.nextImpl}fe(e,t,n),de(t),a&4&&(Zn(3,t,t.return),ei(3,t),Zn(5,t,t.return));break;case 1:fe(e,t,n),de(t),a&512&&(yt||l===null||le(l,l.return)),a&64&&Ft&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?e:n.concat(e))));break;case 26:if(i=Xe,fe(e,t,n),de(t),a&512&&(yt||l===null||le(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,n=t.memoizedState,l===null)if(n===null)if(t.stateNode===null)if(Ft)t.stateNode=qg(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,n=t.memoizedProps,a=i.ownerDocument||i;e:switch(e){case"title":l=a.getElementsByTagName("title")[0],(!l||l[za]||l[Pt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(e),a.head.insertBefore(l,a.querySelector("head > title"))),ae(l,e,n),l[Pt]=t,It(l),e=l;break t;case"link":if(i=um("link","href",a).get(e+(n.href||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(u,1);break e}}l=a.createElement(e),ae(l,e,n),a.head.appendChild(l);break;case"meta":if(i=um("meta","content",a).get(e+(n.content||""))){for(u=0;u<i.length;u++)if(l=i[u],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(u,1);break e}}l=a.createElement(e),ae(l,e,n),a.head.appendChild(l);break;default:throw Error(c(468,e))}l[Pt]=t,It(l),e=l}t.stateNode=e}else Ft||_c(i,t.type,t.stateNode);else t.stateNode=im(i,n,t.memoizedProps);else a!==n?(a===null?(e=l.stateNode,e===null||yt||e.parentNode.removeChild(e)):a.count--,n===null?Ft||_c(i,t.type,t.stateNode):im(i,n,t.memoizedProps)):n===null&&t.stateNode!==null&&Mr(t,t.memoizedProps,l.memoizedProps);break;case 27:fe(e,t,n),de(t),a&512&&(yt||l===null||le(l,l.return)),l!==null&&a&4&&Mr(t,t.memoizedProps,l.memoizedProps);break;case 5:if(i=ln,ln=!1,fe(e,t,n),ln=i,de(t),a&512&&(yt||l===null||le(l,l.return)),t.flags&32){e=t.stateNode;try{kl(e,""),ht=!0}catch(x){Et(t,t.return,x)}}a&4&&t.stateNode!=null&&(e=t.memoizedProps,Mr(t,e,l!==null?l.memoizedProps:e)),a&1024&&(Yr=!0);break;case 6:if(fe(e,t,n),de(t),a&4){if(t.stateNode===null)throw Error(c(162));e=t.memoizedProps,n=t.stateNode;try{n.nodeValue=e,ht=!0}catch(x){Et(t,t.return,x)}}break;case 3:if(ht=!1,Lu=null,i=Xe,Xe=di(e.containerInfo),fe(e,t,n),Xe=i,de(t),a&4&&l!==null&&l.memoizedState.isDehydrated)try{Aa(e.containerInfo)}catch(x){Et(t,t.return,x)}Yr&&(Yr=!1,tg(t)),ht=!1;break;case 4:a=ln,ln=Ft,l=So(),i=Xe,Xe=di(t.stateNode.containerInfo),fe(e,t,n),de(t),Xe=i,ht&&li&&(Uu=!0),ht=l,ln=a;break;case 12:fe(e,t,n),de(t);break;case 31:fe(e,t,n),de(t),a&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,zu(t,e)));break;case 13:fe(e,t,n),de(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Ou=Ae()),a&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,zu(t,e)));break;case 22:i=t.memoizedState!==null,u=l!==null&&l.memoizedState!==null;var s=Ft,f=yt,b=ln;Ft=s||i,ln=b||i,yt=f||u,fe(e,t,n),yt=f,ln=b,Ft=s,de(t),a&8192&&(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,!i||l===null||u||Ft||yt||(e=u||yt,n=Ft,l=yt,Ft=i||Ft,yt=e,Kn(t,2),Ft=n,yt=l),!i&&ln||Xr(t,i)),a&4&&(e=t.updateQueue,e!==null&&(n=e.retryQueue,n!==null&&(e.retryQueue=null,zu(t,n))));break;case 19:fe(e,t,n),de(t),a&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,zu(t,e)));break;case 30:a&512&&(yt||l===null||le(l,l.return)),a=So(),i=li,u=(n&335544064)===n,s=t.memoizedProps,li=u&&yn(s.default,s.update)!=="none",fe(e,t,n),de(t),u&&l!==null&&ht&&(t.flags|=4),li=i,ht=a;break;case 21:break;case 7:a&512&&(yt||l===null||le(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:fe(e,t,n),de(t)}}function de(t){var e=t.flags;if(e&2){try{for(var n,l=t.return;l!==null;){if(kd(l)){n=l;break}l=l.return}l=null;for(var a=t.return;a!==null;){if(Hr(a)){var i=a.stateNode;l===null?l=[i]:l.push(i)}if(Or(a))break;a=a.return}var u=l;if(n==null)throw Error(c(160));switch(n.tag){case 27:var s=n.stateNode,f=qr(t);Tu(t,f,s,u);break;case 5:var b=n.stateNode;n.flags&32&&(kl(b,""),n.flags&=-33);var x=qr(t);Tu(t,x,b,u);break;case 3:case 4:var C=n.stateNode.containerInfo,y=qr(t);Br(t,y,C,u);break;default:throw Error(c(161))}}catch(E){Et(t,t.return,E)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function tg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;tg(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,ba=!0,e.reset(),ba=!1),t=t.sibling}}function la(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)eg(e,t),e=e.sibling;else Xd(e)}function eg(t,e){var n=t.alternate;if(n===null)kr(t,!1);else switch(t.tag){case 3:if(Lr=an=!1,Vd(),la(e,t),!an&&!Uu){if(t=en,t!==null)for(var l=0;l<t.length;l+=3){n=t[l];var a=t[l+1];Qg(n,t[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Lr=!0}en=null;break;case 5:la(e,t);break;case 4:l=an,an=!1,la(e,t),an&&(Uu=!0),an=l;break;case 22:t.memoizedState===null&&(n.memoizedState!==null?kr(t,!1):la(e,t));break;case 30:l=an,a=Vd(),an=!1,la(e,t),an&&(t.flags|=4);var i=t.memoizedProps,u=t.stateNode;e=vn(i,u),u=vn(n.memoizedProps,u);var s=yn(i.default,i.update);s==="none"?e=!1:(i=n.memoizedState,n.memoizedState=null,n=t.child,pe=0,e=Qr(t,n,e,u,s,i,!0),pe!==(i===null?0:i.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(oa(t,t.memoizedProps.onUpdate),en=a):a!==null&&(a.push.apply(a,en),en=a),an=(t.flags&32)!==0?!0:l;break;default:la(e,t)}}function un(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Kd(t,e.alternate,e),e=e.sibling}function Kn(t,e){for(t=t.child;t!==null;){var n=t,l=e;switch(n.tag){case 0:case 11:case 14:case 15:Zn(4,n,n.return),Kn(n,l);break;case 1:le(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&qd(n,n.return,a),Kn(n,l);break;case 27:(l&2)!==0&&tm(n.stateNode,n.type,n.memoizedProps);case 5:le(n,n.return),n.tag!==5&&n.tag!==27||ni(n),Kn(n,l);break;case 6:ni(n);break;case 26:le(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||yt||a.parentNode.removeChild(a),Kn(n,l);break;case 22:n.memoizedState===null&&Kn(n,l);break;case 30:le(n,n.return),Kn(n,l);break;case 7:le(n,n.return);default:Kn(n,l)}t=t.sibling}}function Ze(t,e,n){for(n=(e.subtreeFlags&8772)!==0?n:n&-2,e=e.child;e!==null;){var l=e.alternate,a=t,i=e,u=i.flags,s=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:Ze(a,i,n),ei(4,i);break;case 1:if(Ze(a,i,n),l=i,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(x){Et(l,l.return,x)}if(l=i,a=l.updateQueue,a!==null){var f=l.stateNode;try{var b=a.shared.hiddenCallbacks;if(b!==null)for(a.shared.hiddenCallbacks=null,a=0;a<b.length;a++)Tf(b[a],f)}catch(x){Et(l,l.return,x)}}s&&u&64&&Md(i),tn(i,i.return);break;case 27:(n&2)!==0&&Gd(i);case 5:i.tag!==5&&i.tag!==27||Bd(i),Ze(a,i,n),s&&l===null&&u&4&&jr(i),tn(i,i.return);break;case 6:Bd(i);break;case 26:f=i.stateNode,i.memoizedState!==null||f===null||Ft||_c(di(f.ownerDocument),i.type,f),Ze(a,i,n),s&&l===null&&u&4&&jr(i),tn(i,i.return);break;case 12:Ze(a,i,n);break;case 31:Ze(a,i,n),s&&u&4&&Fd(a,i);break;case 13:Ze(a,i,n),s&&u&4&&Wd(a,i);break;case 22:i.memoizedState===null&&Ze(a,i,n),tn(i,i.return);break;case 30:Ze(a,i,n),tn(i,i.return);break;case 7:tn(i,i.return);default:Ze(a,i,n)}e=e.sibling}}function Kr(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Qa(n))}function Jr(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Qa(t))}function we(t,e,n,l){var a=(n&335544064)===n;if(e.subtreeFlags&(a?10262:10256))for(e=e.child;e!==null;)ng(t,e,n,l),e=e.sibling;else a&&Ld(e)}function ng(t,e,n,l){var a=(n&335544064)===n;a&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Cu(e);var i=e.flags;switch(e.tag){case 0:case 11:case 15:we(t,e,n,l),i&2048&&ei(9,e);break;case 1:we(t,e,n,l);break;case 3:we(t,e,n,l),a&&Lr&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),i&2048&&(i=null,e.alternate!==null&&(i=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==i&&(e.refCount++,i!=null&&Qa(i)));break;case 12:if(i&2048){we(t,e,n,l),i=e.stateNode;try{var u=e.memoizedProps,s=u.id,f=u.onPostCommit;typeof f=="function"&&f(s,e.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(b){Et(e,e.return,b)}}else we(t,e,n,l);break;case 31:we(t,e,n,l);break;case 13:we(t,e,n,l);break;case 23:break;case 22:u=e.stateNode,s=e.alternate,e.memoizedState!==null?(a&&s!==null&&s.memoizedState===null&&Cu(s),u._visibility&2?we(t,e,n,l):ai(t,e)):(a&&s!==null&&s.memoizedState!==null&&Cu(e),u._visibility&2?we(t,e,n,l):(u._visibility|=2,aa(t,e,n,l,(e.subtreeFlags&10256)!==0||!1))),i&2048&&Kr(s,e);break;case 24:we(t,e,n,l),i&2048&&Jr(e.alternate,e);break;case 30:a&&(i=e.alternate,i!==null&&(nn(i.child,!0),nn(e.child,!0))),we(t,e,n,l);break;default:we(t,e,n,l)}}function aa(t,e,n,l,a){for(a=a&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,u=e,s=n,f=l,b=u.flags;switch(u.tag){case 0:case 11:case 15:aa(i,u,s,f,a),ei(8,u);break;case 23:break;case 22:var x=u.stateNode;u.memoizedState!==null?x._visibility&2?aa(i,u,s,f,a):ai(i,u):(x._visibility|=2,aa(i,u,s,f,a)),a&&b&2048&&Kr(u.alternate,u);break;case 24:aa(i,u,s,f,a),a&&b&2048&&Jr(u.alternate,u);break;default:aa(i,u,s,f,a)}e=e.sibling}}function ai(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,l=e,a=l.flags;switch(l.tag){case 22:ai(n,l),a&2048&&Kr(l.alternate,l);break;case 24:ai(n,l),a&2048&&Jr(l.alternate,l);break;default:ai(n,l)}e=e.sibling}}var xl=8192;function Nl(t,e,n){if(t.subtreeFlags&xl)for(t=t.child;t!==null;)lg(t,e,n),t=t.sibling}function lg(t,e,n){switch(t.tag){case 26:Nl(t,e,n),t.flags&xl&&(t.memoizedState!==null?Xp(n,Xe,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&om(n,t)));break;case 5:Nl(t,e,n),t.flags&xl&&(t=t.stateNode,(e&335544128)===e&&om(n,t));break;case 3:case 4:var l=Xe;Xe=di(t.stateNode.containerInfo),Nl(t,e,n),Xe=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=xl,xl=16777216,Nl(t,e,n),xl=l):Nl(t,e,n));break;case 30:if((t.flags&xl)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var a=t.stateNode;a.paired=null,Ue===null&&(Ue=new Map),Ue.set(l,a)}Nl(t,e,n);break;default:Nl(t,e,n)}}function ag(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function ii(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];Wt=l,ug(l,t)}ag(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ig(t),t=t.sibling}function ig(t){switch(t.tag){case 0:case 11:case 15:ii(t),t.flags&2048&&Zn(9,t,t.return);break;case 3:ii(t);break;case 12:ii(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,_u(t)):ii(t);break;default:ii(t)}}function _u(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];Wt=l,ug(l,t)}ag(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Zn(8,e,e.return),_u(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,_u(e));break;default:_u(e)}t=t.sibling}}function ug(t,e){for(;Wt!==null;){var n=Wt;switch(n.tag){case 0:case 11:case 15:Zn(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Qa(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,Wt=l;else t:for(n=t;Wt!==null;){l=Wt;var a=l.sibling,i=l.return;if(Id(l),l===n){Wt=null;break t}if(a!==null){a.return=i,Wt=a;break t}Wt=i}}}var wh={getCacheForType:function(t){var e=te(Yt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return te(Yt).controller.signal}},Vh=typeof WeakMap=="function"?WeakMap:Map,vt=0,Ct=null,ut=null,rt=0,At=0,De=null,Jn=!1,ia=!1,Ir=!1,Un=0,kt=0,In=0,Cl=0,Ru=0,ze=0,ua=0,ui=null,ye=null,$r=!1,Ou=0,sg=0,Hu=1/0,ju=null,$n=null,Ht=0,Ke=null,Ul=null,sn=0,Fr=0,Wr=null,rg=null,sa=null,ra=null,ca=null,si=0,Mu=null;function _e(){return(vt&2)!==0&&rt!==0?rt&-rt:Q.T!==null?rc():co()}function cg(){if(ze===0)if((rt&536870912)===0||nt){var t=zi;zi<<=1,(zi&3932160)===0&&(zi=262144),ze=t}else ze=536870912;return t=ee.current,t!==null&&(t.flags|=32),ze}function oa(t,e){if(e!=null){var n=t.stateNode,l=n.ref;l===null&&(l=n.ref=Yg(vn(t.memoizedProps,n))),ra===null&&(ra=[]),ra.push(e.bind(null,l))}}function Se(t,e,n){(t===Ct&&(At===2||At===9)||t.cancelPendingCommit!==null)&&(fa(t,0),Fn(t,rt,ze,!1)),Da(t,n),((vt&2)===0||t!==Ct)&&(t===Ct&&((vt&2)===0&&(Cl|=n),kt===4&&Fn(t,rt,ze,!1)),rn(t))}function og(t,e,n){if((vt&6)!==0)throw Error(c(327));var l=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Ua(t,e),a=l?Lh(t,e):tc(t,e,!0),i=l;do{if(a===0){ia&&!l&&Fn(t,e,0,!1);break}else{if(n=t.current.alternate,i&&!Qh(n)){a=tc(t,e,!1),i=!1;continue}if(a===2){if(i=e,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;t:{var s=t;a=ui;var f=s.current.memoizedState.isDehydrated;if(f&&(fa(s,u).flags|=256),u=tc(s,u,!1),u!==2&&u!==6){if(Ir&&!f){s.errorRecoveryDisabledLanes|=i,Cl|=i,a=4;break t}i=ye,ye=a,i!==null&&(ye===null?ye=i:ye.push.apply(ye,i))}a=u}if(i=!1,a!==2)continue}}if(a===1){fa(t,0),Fn(t,e,0,!0);break}t:{switch(l=t,i=a,i){case 0:case 1:throw Error(c(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Fn(l,e,ze,!Jn);break t;case 2:ye=null;break;case 3:case 5:break;default:throw Error(c(329))}if((e&62914560)===e&&(a=Ou+300-Ae(),10<a)){if(Fn(l,e,ze,!Jn),Ri(l,0,!0)!==0)break t;sn=e,l.timeoutHandle=Sc(fg.bind(null,l,n,ye,ju,$r,e,ze,Cl,ua,Jn,i,"Throttled",-0,0),a);break t}fg(l,n,ye,ju,$r,e,ze,Cl,ua,Jn,i,null,-0,0)}}break}while(!0);rn(t)}function fg(t,e,n,l,a,i,u,s,f,b,x,C,y,E){t.timeoutHandle=-1;var M=e.subtreeFlags,V=(i&335544064)===i;if(C=null,(V||M&8192||(M&16785408)===16785408)&&(C={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fe},Ue=null,lg(e,i,C),V&&(M=C,V=t.containerInfo,V=(V.nodeType===9?V:V.ownerDocument).__reactViewTransition,V!=null&&(M.count++,M.waitingForViewTransition=!0,M=hi.bind(M),V.finished.then(M,M))),M=(i&62914560)===i?Ou-Ae():(i&4194048)===i?sg-Ae():0,M=Zp(C,M),M!==null)){sn=i,t.cancelPendingCommit=M(Sg.bind(null,t,e,i,n,l,a,u,s,f,b,x,C,null,y,E)),Fn(t,i,u,!b);return}Sg(t,e,i,n,l,a,u,s,f,b,x,C)}function Qh(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var a=n[l],i=a.getSnapshot;a=a.value;try{if(!Ne(i(),a))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Fn(t,e,n,l){e=ao(t,e),e&=~Ru,e&=~Cl,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var a=e;0<a;){var i=31-Te(a),u=1<<i;l[i]=-1,a&=~u}n!==0&&uo(t,n,e)}function qu(){return(vt&6)===0?(ri(0),!1):!0}function Pr(){if(ut!==null){if(At===0)var t=ut.return;else t=ut,An=ml=null,sr(t),Fl=null,Xa=0,t=ut;for(;t!==null;)jd(t.alternate,t),t=t.return;ut=null}}function fa(t,e){var n=t.timeoutHandle;return n!==-1&&(t.timeoutHandle=-1,dp(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),sn=0,Pr(),Ct=t,ut=n=Sn(t.current,null),rt=e,At=0,De=null,Jn=!1,ia=Ua(t,e),Ir=!1,ua=ze=Ru=Cl=In=kt=0,ye=ui=null,$r=!1,Un=ao(t,e),Li(),n}function dg(t,e){P=null,Q.H=hu,e===$l||e===eu?(e=Sf(),At=3):e===Js?(e=Sf(),At=4):At=e===Er?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,De=e,ut===null&&(kt=1,pu(t,qe(e,t.current)))}function gg(){var t=ee.current;return t===null?!0:(rt&4194048)===rt?se===null:(rt&62914560)===rt||(rt&536870912)!==0?t===se:!1}function mg(){var t=Q.H;return Q.H=hu,t===null?hu:t}function hg(){var t=Q.A;return Q.A=wh,t}function Bu(){kt=4,Jn||(rt&4194048)!==rt&&ee.current!==null||(ia=!0),(In&134217727)===0&&(Cl&134217727)===0||Ct===null||Fn(Ct,rt,ze,!1)}function tc(t,e,n){var l=vt;vt|=2;var a=mg(),i=hg();(Ct!==t||rt!==e)&&(ju=null,fa(t,e)),e=!1;var u=kt;t:do try{if(At!==0&&ut!==null){var s=ut,f=De;switch(At){case 8:Pr(),u=6;break t;case 3:case 2:case 9:case 6:ee.current===null&&(e=!0);var b=At;if(At=0,De=null,da(t,s,f,b),n&&ia){u=0;break t}break;default:b=At,At=0,De=null,da(t,s,f,b)}}Yh(),u=kt;break}catch(x){dg(t,x)}while(!0);return e&&t.shellSuspendCounter++,An=ml=null,vt=l,Q.H=a,Q.A=i,ut===null&&(Ct=null,rt=0,Li()),u}function Yh(){for(;ut!==null;)pg(ut)}function Lh(t,e){var n=vt;vt|=2;var l=mg(),a=hg();Ct!==t||rt!==e?(ju=null,Hu=Ae()+500,fa(t,e)):ia=Ua(t,e);t:do try{if(At!==0&&ut!==null){e=ut;var i=De;e:switch(At){case 1:At=0,De=null,da(t,e,i,1);break;case 2:case 9:if(vf(i)){At=0,De=null,vg(e);break}e=function(){At!==2&&At!==9||Ct!==t||(At=7),rn(t)},i.then(e,e);break t;case 3:At=7;break t;case 4:At=5;break t;case 7:vf(i)?(At=0,De=null,vg(e)):(At=0,De=null,da(t,e,i,7));break;case 5:var u=null;switch(ut.tag){case 26:u=ut.memoizedState;case 5:case 27:var s=ut;if(u?rm(u):s.stateNode.complete){At=0,De=null;var f=s.sibling;if(f!==null)ut=f;else{var b=s.return;b!==null?(ut=b,ku(b)):ut=null}break e}}At=0,De=null,da(t,e,i,5);break;case 6:At=0,De=null,da(t,e,i,6);break;case 8:Pr(),kt=6;break t;default:throw Error(c(462))}}Xh();break}catch(x){dg(t,x)}while(!0);return An=ml=null,Q.H=l,Q.A=a,vt=n,ut!==null?0:(Ct=null,rt=0,Li(),kt)}function Xh(){for(;ut!==null&&!r0();)pg(ut)}function pg(t){var e=Od(t.alternate,t,Un);t.memoizedProps=t.pendingProps,e===null?ku(t):ut=e}function vg(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Nd(n,e,e.pendingProps,e.type,void 0,rt);break;case 11:e=Nd(n,e,e.pendingProps,e.type.render,e.ref,rt);break;case 5:sr(e);var l=e;l===$t&&(nt?($i(l),l.tag===5&&l.stateNode!=null&&(zt=l.stateNode)):($i(l),nt=!0));default:jd(n,e),e=ut=uf(e,Un),e=Od(n,e,Un)}t.memoizedProps=t.pendingProps,e===null?ku(t):ut=e}function da(t,e,n,l){An=ml=null,sr(e),Fl=null,Xa=0;var a=e.return;try{if(Oh(t,a,e,n,rt)){kt=1,pu(t,qe(n,t.current)),ut=null;return}}catch(i){if(a!==null)throw ut=a,i;kt=1,pu(t,qe(n,t.current)),ut=null;return}e.flags&32768?(nt||l===1?t=!0:ia||(rt&536870912)!==0?t=!1:(Jn=t=!0,(l===2||l===9||l===3||l===6)&&(l=ee.current,l!==null&&l.tag===13&&(l.flags|=16384))),yg(e,t)):ku(e)}function ku(t){var e=t;do{if((e.flags&32768)!==0){yg(e,Jn);return}t=e.return;var n=qh(e.alternate,e,Un);if(n!==null){ut=n;return}if(e=e.sibling,e!==null){ut=e;return}ut=e=t}while(e!==null);kt===0&&(kt=5)}function yg(t,e){do{var n=Bh(t.alternate,t);if(n!==null){n.flags&=32767,ut=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){ut=t;return}ut=t=n}while(t!==null);kt=6,ut=null}function Sg(t,e,n,l,a,i,u,s,f,b,x,C){t.cancelPendingCommit=null;do Gu();while(Ht!==0);if((vt&6)!==0)throw Error(c(327));if(e!==null){if(e===t.current)throw Error(c(177));t===Ct&&(ut=Ct=null,rt=0),Ul=e,Ke=t,sn=n,Wr=a,rg=l,Zh(t,e,n,u,s,f,C)}}function Zh(t,e,n,l,a,i,u){var s=e.lanes|e.childLanes;if(Fr=s,s|=Ms,y0(t,n,s,l,a,i),ra=null,(n&335544064)===n?(ca=bh(t),l=10262):(ca=null,l=10256),(e.subtreeFlags&l)!==0||(e.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,Wh(Ui,function(){return ac(),null})):(t.callbackNode=null,t.callbackPriority=0),xu=!1,l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=Q.T,Q.T=null,a=D.p,D.p=2,i=vt,vt|=4;try{kh(t,e,n)}finally{vt=i,D.p=a,Q.T=l}}Ht=1,xu?sa=yp(u,t.containerInfo,ca,ec,nc,Jh,lc,ac,Kh):(ec(),nc(),lc())}function Kh(t){if(Ht!==0){var e=Ke.onRecoverableError;e(t,{componentStack:null})}}function Jh(){Ht===3&&(Ht=0,eg(Ul,Ke),Ht=4)}function ec(){if(Ht===1){Ht=0;var t=Ke,e=Ul,n=sn,l=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||l){l=Q.T,Q.T=null;var a=D.p;D.p=2;var i=vt;vt|=4;try{li=Uu=!1,Pd(e,t,n),n=pc;var u=Io(t.containerInfo),s=n.focusedElem,f=n.selectionRange;if(u!==s&&s&&s.ownerDocument&&Jo(s.ownerDocument.documentElement,s)){if(f!==null&&_s(s)){var b=f.start,x=f.end;if(x===void 0&&(x=b),"selectionStart"in s)s.selectionStart=b,s.selectionEnd=Math.min(x,s.value.length);else{var C=s.ownerDocument||document,y=C&&C.defaultView||window;if(y.getSelection){var E=y.getSelection(),M=s.textContent.length,V=Math.min(f.start,M),tt=f.end===void 0?V:Math.min(f.end,M);!E.extend&&V>tt&&(u=tt,tt=V,V=u);var S=Ko(s,V),m=Ko(s,tt);if(S&&m&&(E.rangeCount!==1||E.anchorNode!==S.node||E.anchorOffset!==S.offset||E.focusNode!==m.node||E.focusOffset!==m.offset)){var A=C.createRange();A.setStart(S.node,S.offset),E.removeAllRanges(),V>tt?(E.addRange(A),E.extend(m.node,m.offset)):(A.setEnd(m.node,m.offset),E.addRange(A))}}}}for(C=[],E=s;E=E.parentNode;)E.nodeType===1&&C.push({element:E,left:E.scrollLeft,top:E.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<C.length;s++){var N=C[s];N.element.scrollLeft=N.left,N.element.scrollTop=N.top}}ba=!!hc,pc=hc=null}finally{vt=i,D.p=a,Q.T=l}}t.current=e,Ht=2}}function nc(){if(Ht===2){Ht=0;var t=Ke,e=Ul,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=Q.T,Q.T=null;var l=D.p;D.p=2;var a=vt;vt|=4;try{Kd(t,e.alternate,e)}finally{vt=a,D.p=l,Q.T=n}}Ht=3}}function lc(){if(Ht===4||Ht===3){Ht=0;var t=sa;sa=null,c0();var e=Ke,n=Ul,l=sn,a=rg,i=(l&335544064)===l?10262:10256;if((n.subtreeFlags&i)!==0||(n.flags&i)!==0?Ht=5:(Ht=0,Ul=Ke=null,bg(e,e.pendingLanes)),i=e.pendingLanes,i===0&&($n=null),ds(l),n=n.stateNode,Ee&&typeof Ee.onCommitFiberRoot=="function")try{Ee.onCommitFiberRoot(Ca,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=Q.T,i=D.p,D.p=2,Q.T=null;try{for(var u=e.onRecoverableError,s=0;s<a.length;s++){var f=a[s];u(f.value,{componentStack:f.stack})}}finally{Q.T=n,D.p=i}}if(a=ra,u=ca,ca=null,a!==null&&(ra=null,u===null&&(u=[]),t!==null))for(f=0;f<a.length;f++)n=(0,a[f])(u),n!==void 0&&t.finished.finally(n);(sn&3)!==0&&Gu(),rn(e),i=e.pendingLanes,(l&261930)!==0&&(i&42)!==0?e===Mu?si++:(si=0,Mu=e):(si=0,Mu=null),ri(0)}}function bg(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Qa(e)))}function Gu(){return sa!==null&&(sa.skipTransition(),sa=null),ec(),nc(),lc(),ac()}function ac(){if(Ht!==5)return!1;var t=Ke,e=Fr;Fr=0;var n=ds(sn),l=Q.T,a=D.p;try{D.p=32>n?32:n,Q.T=null,n=Wr,Wr=null;var i=Ke,u=sn;if(Ht=0,Ul=Ke=null,sn=0,(vt&6)!==0)throw Error(c(331));var s=vt;if(vt|=4,ig(i.current),ng(i,i.current,u,n),vt=s,ri(0,!1),Ee&&typeof Ee.onPostCommitFiberRoot=="function")try{Ee.onPostCommitFiberRoot(Ca,i)}catch{}return!0}finally{D.p=a,Q.T=l,bg(t,e)}}function Ag(t,e,n){e=qe(n,e),e=Ar(t.stateNode,e,2),t=Qn(t,e,2),t!==null&&(Da(t,2),rn(t))}function Et(t,e,n){if(t.tag===3)Ag(t,t,n);else for(;e!==null;){if(e.tag===3){Ag(e,t,n);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&($n===null||!$n.has(l))){t=qe(n,t),n=vd(2),l=Qn(e,n,2),l!==null&&(yd(n,l,e,t),Da(l,2),rn(l));break}}e=e.return}}function ic(t,e,n){var l=t.pingCache;if(l===null){l=t.pingCache=new Vh;var a=new Set;l.set(e,a)}else a=l.get(e),a===void 0&&(a=new Set,l.set(e,a));a.has(n)||(Ir=!0,a.add(n),t=Ih.bind(null,t,e,n),e.then(t,t))}function Ih(t,e,n){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Ct===t&&(rt&n)===n&&((kt===4||kt===3&&(rt&62914560)===rt&&300>Ae()-Ou)&&(vt&2)===0?fa(t,0):Ru|=n,ua===rt&&(ua=0)),rn(t)}function Eg(t,e){e===0&&(e=io()),t=fl(t,e),t!==null&&(Da(t,e),rn(t))}function $h(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Eg(t,n)}function Fh(t,e){var n=0;switch(t.tag){case 31:case 13:var l=t.stateNode,a=t.memoizedState;a!==null&&(n=a.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(c(314))}l!==null&&l.delete(e),Eg(t,n)}function Wh(t,e){return rs(t,e)}var ga=null,ma=null,uc=!1,wu=!1,sc=!1,Wn=0;function rn(t){t!==ma&&t.next===null&&(ma===null?ga=ma=t:ma=ma.next=t),wu=!0,uc||(uc=!0,tp())}function ri(t,e){if(!sc&&wu){sc=!0;do for(var n=!1,l=ga;l!==null;){if(t!==0){var a=l.pendingLanes;if(a===0)var i=0;else{var u=l.suspendedLanes,s=l.pingedLanes;i=(1<<31-Te(42|t)+1)-1,i&=a&~(u&~s),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Cg(l,i))}else i=rt,i=Ri(l,l===Ct?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Ua(l,i)||(n=!0,Cg(l,i));l=l.next}while(n);sc=!1}}function Ph(){Tg()}function Tg(){wu=uc=!1;var t=0;Wn!==0&&fp()&&(t=Wn);for(var e=Ae(),n=null,l=ga;l!==null;){var a=l.next,i=xg(l,e);i===0?(l.next=null,n===null?ga=a:n.next=a,a===null&&(ma=n)):(n=l,(t!==0||(i&3)!==0)&&(wu=!0)),l=a}Ht!==0&&Ht!==5||ri(t),Wn!==0&&(Wn=0)}function xg(t,e){for(var n=t.suspendedLanes,l=t.pingedLanes,a=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-Te(i),s=1<<u,f=a[u];f===-1?((s&n)===0||(s&l)!==0)&&(a[u]=v0(s,e)):f<=e&&(t.expiredLanes|=s),i&=~s}if(e=Ct,n=rt,n=Ri(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,n===0||t===e&&(At===2||At===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&cs(l),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Ua(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(l!==null&&cs(l),ds(n)){case 2:case 8:n=no;break;case 32:n=Ui;break;case 268435456:n=lo;break;default:n=Ui}return l=Ng.bind(null,t),n=rs(n,l),t.callbackPriority=e,t.callbackNode=n,e}return l!==null&&l!==null&&cs(l),t.callbackPriority=2,t.callbackNode=null,2}function Ng(t,e){if(Ht!==0&&Ht!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Gu()&&t.callbackNode!==n)return null;var l=rt;return l=Ri(t,t===Ct?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(og(t,l,e),xg(t,Ae()),t.callbackNode!=null&&t.callbackNode===n?Ng.bind(null,t):null)}function Cg(t,e){if(Gu())return null;og(t,e,!0)}function tp(){gp(function(){(vt&6)!==0?rs(eo,Ph):Tg()})}function rc(){if(Wn===0){var t=vl;t===0&&(t=Di,Di<<=1,(Di&261888)===0&&(Di=256)),Wn=t}return Wn}function Ug(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:qi(t)}function ep(t,e,n,l,a){if(e==="submit"&&n&&n.stateNode===a){var i=Ug((a[me]||null).action),u=l.submitter;u&&(e=(e=u[me]||null)?Ug(e.formAction):u.getAttribute("formAction"),e!==null&&(i=e,u=null));var s=new wi("action","action",null,l,a);t.push({event:s,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Wn!==0){var f=new FormData(a,u);pr(n,{pending:!0,data:f,method:a.method,action:i},null,f)}}else typeof i=="function"&&(s.preventDefault(),f=new FormData(a,u),pr(n,{pending:!0,data:f,method:a.method,action:i},i,f))},currentTarget:a}]})}}for(var cc=0;cc<js.length;cc++){var oc=js[cc],np=oc.toLowerCase(),lp=oc[0].toUpperCase()+oc.slice(1);Ye(np,"on"+lp)}Ye(Wo,"onAnimationEnd"),Ye(Po,"onAnimationIteration"),Ye(tf,"onAnimationStart"),Ye("dblclick","onDoubleClick"),Ye("focusin","onFocus"),Ye("focusout","onBlur"),Ye(dh,"onTransitionRun"),Ye(gh,"onTransitionStart"),Ye(mh,"onTransitionCancel"),Ye(ef,"onTransitionEnd"),ql("onMouseEnter",["mouseout","mouseover"]),ql("onMouseLeave",["mouseout","mouseover"]),ql("onPointerEnter",["pointerout","pointerover"]),ql("onPointerLeave",["pointerout","pointerover"]),rl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),rl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),rl("onBeforeInput",["compositionend","keypress","textInput","paste"]),rl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),rl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),rl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ci="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ap=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ci));function Dg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var l=t[n],a=l.event;l=l.listeners;t:{var i=void 0;if(e)for(var u=l.length-1;0<=u;u--){var s=l[u],f=s.instance,b=s.currentTarget;if(s=s.listener,f!==i&&a.isPropagationStopped())break t;i=s,a.currentTarget=b;try{i(a)}catch(x){Yi(x)}a.currentTarget=null,i=f}else for(u=0;u<l.length;u++){if(s=l[u],f=s.instance,b=s.currentTarget,s=s.listener,f!==i&&a.isPropagationStopped())break t;i=s,a.currentTarget=b;try{i(a)}catch(x){Yi(x)}a.currentTarget=null,i=f}}}}function st(t,e){var n=e[fo];n===void 0&&(n=e[fo]=new Set);var l=t+"__bubble";n.has(l)||(zg(e,t,2,!1),n.add(l))}function fc(t,e,n){var l=0;e&&(l|=4),zg(n,t,l,e)}var Vu="_reactListening"+Math.random().toString(36).slice(2);function dc(t){if(!t[Vu]){t[Vu]=!0,ho.forEach(function(n){n!=="selectionchange"&&(ap.has(n)||fc(n,!1,t),fc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Vu]||(e[Vu]=!0,fc("selectionchange",!1,e))}}function zg(t,e,n,l){switch(ym(e)){case 2:var a=$p;break;case 8:a=Fp;break;default:a=Oc}n=a.bind(null,e,n,t),a=void 0,!bs||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),l?a!==void 0?t.addEventListener(e,n,{capture:!0,passive:a}):t.addEventListener(e,n,!0):a!==void 0?t.addEventListener(e,n,{passive:a}):t.addEventListener(e,n,!1)}function gc(t,e,n,l,a){var i=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var s=l.stateNode.containerInfo;if(s===a)break;if(u===4)for(u=l.return;u!==null;){var f=u.tag;if((f===3||f===4)&&u.stateNode.containerInfo===a)return;u=u.return}for(;s!==null;){if(u=sl(s),u===null)return;if(f=u.tag,f===5||f===6||f===26||f===27){l=i=u;continue t}s=s.parentNode}}l=l.return}Do(function(){var b=i,x=ys(n),C=[];t:{var y=nf.get(t);if(y!==void 0){var E=wi,M=t;switch(t){case"keypress":if(ki(n)===0)break t;case"keydown":case"keyup":E=Q0;break;case"focusin":M="focus",E=xs;break;case"focusout":M="blur",E=xs;break;case"beforeblur":case"afterblur":E=xs;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=Ro;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=_0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=K0;break;case Wo:case Po:case tf:E=H0;break;case ef:E=I0;break;case"scroll":case"scrollend":E=D0;break;case"wheel":E=F0;break;case"copy":case"cut":case"paste":E=M0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=Ho;break;case"submit":E=X0;break;case"toggle":case"beforetoggle":E=P0}var V=(e&4)!==0,tt=!V&&(t==="scroll"||t==="scrollend"),S=V?y!==null?y+"Capture":null:y;V=[];for(var m=b,A;m!==null;){var N=m;if(A=N.stateNode,N=N.tag,N!==5&&N!==26&&N!==27||A===null||S===null||(N=Ra(m,S),N!=null&&V.push(oi(m,N,A))),tt)break;m=m.return}0<V.length&&(y=new E(y,M,null,n,x),C.push({event:y,listeners:V}))}}if((e&7)===0){t:{if(E=t==="mouseover"||t==="pointerover",y=t==="mouseout"||t==="pointerout",E&&n!==vs&&(M=n.relatedTarget||n.fromElement)&&(sl(M)||M[Hl]))break t;(y||E)&&(M=x.window===x?x:(E=x.ownerDocument)?E.defaultView||E.parentWindow:window,y?(E=n.relatedTarget||n.toElement,y=b,E=E?sl(E):null,E!==null&&(tt=p(E),V=E.tag,E!==tt||V!==5&&V!==27&&V!==6)&&(E=null)):(y=null,E=b),y!==E&&(V=Ro,N="onMouseLeave",S="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(V=Ho,N="onPointerLeave",S="onPointerEnter",m="pointer"),tt=y==null?M:_a(y),A=E==null?M:_a(E),M=new V(N,m+"leave",y,n,x),M.target=tt,M.relatedTarget=A,N=null,sl(x)===b&&(V=new V(S,m+"enter",E,n,x),V.target=A,V.relatedTarget=tt,N=V),tt=N,V=y&&E?Gt(y,E,ip):null,y!==null&&_g(C,M,y,V,!1),E!==null&&tt!==null&&_g(C,tt,E,V,!0)))}t:{if(y=b?_a(b):window,E=y.nodeName&&y.nodeName.toLowerCase(),E==="select"||E==="input"&&y.type==="file")var G=Vo;else if(Go(y))if(Qo)G=ch;else{G=sh;var ct=uh}else E=y.nodeName,!E||E.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?b&&ps(b.elementType)&&(G=Vo):G=rh;if(G&&(G=G(t,b))){wo(C,G,n,x);break t}ct&&ct(t,y,b)}switch(ct=b?_a(b):window,t){case"focusin":(Go(ct)||ct.contentEditable==="true")&&(Ql=ct,Rs=b,Ga=null);break;case"focusout":Ga=Rs=Ql=null;break;case"mousedown":Os=!0;break;case"contextmenu":case"mouseup":case"dragend":Os=!1,$o(C,n,x);break;case"selectionchange":if(fh)break;case"keydown":case"keyup":$o(C,n,x)}var L;if(Cs)t:{switch(t){case"compositionstart":var K="onCompositionStart";break t;case"compositionend":K="onCompositionEnd";break t;case"compositionupdate":K="onCompositionUpdate";break t}K=void 0}else Vl?Bo(t,n)&&(K="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(K="onCompositionStart");K&&(jo&&n.locale!=="ko"&&(Vl||K!=="onCompositionStart"?K==="onCompositionEnd"&&Vl&&(L=zo()):(Hn=x,As="value"in Hn?Hn.value:Hn.textContent,Vl=!0)),ct=Qu(b,K),0<ct.length&&(K=new Oo(K,t,null,n,x),C.push({event:K,listeners:ct}),L?K.data=L:(L=ko(n),L!==null&&(K.data=L)))),(L=eh?nh(t,n):lh(t,n))&&(K=Qu(b,"onBeforeInput"),0<K.length&&(ct=new Oo("onBeforeInput","beforeinput",null,n,x),C.push({event:ct,listeners:K}),ct.data=L)),ep(C,t,b,n,x)}Dg(C,e)})}function oi(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Qu(t,e){for(var n=e+"Capture",l=[];t!==null;){var a=t,i=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||i===null||(a=Ra(t,n),a!=null&&l.unshift(oi(t,a,i)),a=Ra(t,e),a!=null&&l.push(oi(t,a,i))),t.tag===3)return l;t=t.return}return[]}function ip(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function _g(t,e,n,l,a){for(var i=e._reactName,u=[];n!==null&&n!==l;){var s=n,f=s.alternate,b=s.stateNode;if(s=s.tag,f!==null&&f===l)break;s!==5&&s!==26&&s!==27||b===null||(f=b,a?(b=Ra(n,i),b!=null&&u.unshift(oi(n,b,f))):a||(b=Ra(n,i),b!=null&&u.push(oi(n,b,f)))),n=n.return}u.length!==0&&t.push({event:e,listeners:u})}var up=/\r\n?/g,sp=/\u0000|\uFFFD/g;function Rg(t){return(typeof t=="string"?t:""+t).replace(up,`
`).replace(sp,"")}function Og(t,e){return e=Rg(e),Rg(t)===e}function Tt(t,e,n,l,a,i){switch(n){case"children":if(typeof l=="string")e==="body"||e==="textarea"&&l===""||kl(t,l);else if(typeof l=="number"||typeof l=="bigint")e!=="body"&&kl(t,""+l);else return;break;case"className":Mi(t,"class",l);break;case"tabIndex":Mi(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Mi(t,n,l);break;case"style":Co(t,l,i);return;case"data":if(e!=="object"){Mi(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(n);break}l=qi(l),t.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(e!=="input"&&Tt(t,e,"name",a.name,a,null),Tt(t,e,"formEncType",a.formEncType,a,null),Tt(t,e,"formMethod",a.formMethod,a,null),Tt(t,e,"formTarget",a.formTarget,a,null)):(Tt(t,e,"encType",a.encType,a,null),Tt(t,e,"method",a.method,a,null),Tt(t,e,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(n);break}l=qi(l),t.setAttribute(n,l);break;case"onClick":l!=null&&(t.onclick=Fe);return;case"onScroll":l!=null&&st("scroll",t);return;case"onScrollEnd":l!=null&&st("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(c(60));(i!=null?i.__html:void 0)!==n&&(t.innerHTML=n)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}n=qi(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,l):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":l===!0?t.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,l):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(n,l):t.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(n):t.setAttribute(n,l);break;case"popover":st("beforetoggle",t),st("toggle",t),ji(t,"popover",l);break;case"xlinkActuate":hn(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":hn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":hn(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":hn(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":hn(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":hn(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":hn(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":hn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":hn(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":ji(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=C0.get(n)||n,ji(t,n,l);else return}ht=!0}function mc(t,e,n,l,a,i){switch(n){case"style":Co(t,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(c(60));(i!=null?i.__html:void 0)!==n&&(t.innerHTML=n)}}break;case"children":if(typeof l=="string")kl(t,l);else if(typeof l=="number"||typeof l=="bigint")kl(t,""+l);else return;break;case"onScroll":l!=null&&st("scroll",t);return;case"onScrollEnd":l!=null&&st("scrollend",t);return;case"onClick":l!=null&&(t.onclick=Fe);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!po.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),i=n.slice(2,a?n.length-7:void 0),e=t[me]||null,e=e!=null?e[n]:null,typeof e=="function"&&t.removeEventListener(i,e,a),typeof l=="function")){typeof e!="function"&&e!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(i,l,a);break t}ht=!0,n in t?t[n]=l:l===!0?t.setAttribute(n,""):ji(t,n,l)}return}ht=!0}function ae(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":st("error",t),st("load",t);var l=!1,a=!1,i;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,e));default:Tt(t,e,i,u,n,null)}}a&&Tt(t,e,"srcSet",n.srcSet,n,null),l&&Tt(t,e,"src",n.src,n,null);return;case"input":st("invalid",t);var s=i=u=a=null,f=null,b=null;for(l in n)if(n.hasOwnProperty(l)){var x=n[l];if(x!=null)switch(l){case"name":a=x;break;case"type":u=x;break;case"checked":f=x;break;case"defaultChecked":b=x;break;case"value":i=x;break;case"defaultValue":s=x;break;case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error(c(137,e));break;default:Tt(t,e,l,x,n,null)}}Eo(t,i,s,f,b,u,a,!1);return;case"select":st("invalid",t),l=u=i=null;for(a in n)if(n.hasOwnProperty(a)&&(s=n[a],s!=null))switch(a){case"value":i=s;break;case"defaultValue":u=s;break;case"multiple":l=s;default:Tt(t,e,a,s,n,null)}e=i,n=u,t.multiple=!!l,e!=null?Bl(t,!!l,e,!1):n!=null&&Bl(t,!!l,n,!0);return;case"textarea":st("invalid",t),i=a=l=null;for(u in n)if(n.hasOwnProperty(u)&&(s=n[u],s!=null))switch(u){case"value":l=s;break;case"defaultValue":a=s;break;case"children":i=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(c(91));break;default:Tt(t,e,u,s,n,null)}xo(t,l,a,i);return;case"option":for(f in n)if(n.hasOwnProperty(f)&&(l=n[f],l!=null))switch(f){case"selected":t.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Tt(t,e,f,l,n,null)}return;case"dialog":st("beforetoggle",t),st("toggle",t),st("cancel",t),st("close",t);break;case"iframe":case"object":st("load",t);break;case"video":case"audio":for(l=0;l<ci.length;l++)st(ci[l],t);break;case"image":st("error",t),st("load",t);break;case"details":st("toggle",t);break;case"embed":case"source":case"link":st("error",t),st("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(b in n)if(n.hasOwnProperty(b)&&(l=n[b],l!=null))switch(b){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,e));default:Tt(t,e,b,l,n,null)}return;default:if(ps(e)){for(x in n)n.hasOwnProperty(x)&&(l=n[x],l!==void 0&&mc(t,e,x,l,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(l=n[s],l!=null&&Tt(t,e,s,l,n,null))}var rp={};function cp(t,e,n,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,i=null,u=null,s=null,f=null,b=null,x=null;for(E in n){var C=n[E];if(n.hasOwnProperty(E)&&C!=null)switch(E){case"checked":break;case"value":break;case"defaultValue":f=C;default:l.hasOwnProperty(E)||Tt(t,e,E,null,l,C)}}for(var y in l){var E=l[y];if(C=n[y],l.hasOwnProperty(y)&&(E!=null||C!=null))switch(y){case"type":E!==C&&(ht=!0),i=E;break;case"name":E!==C&&(ht=!0),a=E;break;case"checked":E!==C&&(ht=!0),b=E;break;case"defaultChecked":E!==C&&(ht=!0),x=E;break;case"value":E!==C&&(ht=!0),u=E;break;case"defaultValue":E!==C&&(ht=!0),s=E;break;case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(c(137,e));break;default:E!==C&&Tt(t,e,y,E,l,C)}}ms(t,u,s,f,b,x,i,a);return;case"select":E=u=s=y=null;for(i in n)if(f=n[i],n.hasOwnProperty(i)&&f!=null)switch(i){case"value":break;case"multiple":E=f;default:l.hasOwnProperty(i)||Tt(t,e,i,null,l,f)}for(a in l)if(i=l[a],f=n[a],l.hasOwnProperty(a)&&(i!=null||f!=null))switch(a){case"value":i!==f&&(ht=!0),y=i;break;case"defaultValue":i!==f&&(ht=!0),s=i;break;case"multiple":i!==f&&(ht=!0),u=i;default:i!==f&&Tt(t,e,a,i,l,f)}e=s,n=u,l=E,y!=null?Bl(t,!!n,y,!1):!!l!=!!n&&(e!=null?Bl(t,!!n,e,!0):Bl(t,!!n,n?[]:"",!1));return;case"textarea":E=y=null;for(s in n)if(a=n[s],n.hasOwnProperty(s)&&a!=null&&!l.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:Tt(t,e,s,null,l,a)}for(u in l)if(a=l[u],i=n[u],l.hasOwnProperty(u)&&(a!=null||i!=null))switch(u){case"value":a!==i&&(ht=!0),y=a;break;case"defaultValue":a!==i&&(ht=!0),E=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(c(91));break;default:a!==i&&Tt(t,e,u,a,l,i)}To(t,y,E);return;case"option":for(var M in n)if(y=n[M],n.hasOwnProperty(M)&&y!=null&&!l.hasOwnProperty(M))switch(M){case"selected":t.selected=!1;break;default:Tt(t,e,M,null,l,y)}for(f in l)if(y=l[f],E=n[f],l.hasOwnProperty(f)&&y!==E&&(y!=null||E!=null))switch(f){case"selected":y!==E&&(ht=!0),t.selected=y&&typeof y!="function"&&typeof y!="symbol";break;default:Tt(t,e,f,y,l,E)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var V in n)y=n[V],n.hasOwnProperty(V)&&y!=null&&!l.hasOwnProperty(V)&&Tt(t,e,V,null,l,y);for(b in l)if(y=l[b],E=n[b],l.hasOwnProperty(b)&&y!==E&&(y!=null||E!=null))switch(b){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(c(137,e));break;default:Tt(t,e,b,y,l,E)}return;default:if(ps(e)){for(var tt in n)y=n[tt],n.hasOwnProperty(tt)&&y!==void 0&&!l.hasOwnProperty(tt)&&mc(t,e,tt,void 0,l,y);for(x in l)y=l[x],E=n[x],!l.hasOwnProperty(x)||y===E||y===void 0&&E===void 0||mc(t,e,x,y,l,E);return}}for(var S in n)y=n[S],n.hasOwnProperty(S)&&y!=null&&!l.hasOwnProperty(S)&&Tt(t,e,S,null,l,y);for(C in l)y=l[C],E=n[C],!l.hasOwnProperty(C)||y===E||y==null&&E==null||Tt(t,e,C,y,l,E)}function Hg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var a=n[l],i=a.transferSize,u=a.initiatorType,s=a.duration;if(i&&s&&Hg(u)){for(u=0,s=a.responseEnd,l+=1;l<n.length;l++){var f=n[l],b=f.startTime;if(b>s)break;var x=f.transferSize,C=f.initiatorType;x&&Hg(C)&&(f=f.responseEnd,u+=x*(f<s?1:(s-b)/(f-b)))}if(--l,e+=8*(i+u)/(a.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var hc=null,pc=null;function fi(t){return t.nodeType===9?t:t.ownerDocument}function jg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Mg(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function qg(t,e,n,l){return n=fi(n).createElement(t),n[Pt]=l,n[me]=e,ae(n,t,e),It(n),n}function vc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var yc=null;function fp(){var t=window.event;return t&&t.type==="popstate"?t===yc?!1:(yc=t,!0):(yc=null,!1)}var Sc=typeof setTimeout=="function"?setTimeout:void 0,dp=typeof clearTimeout=="function"?clearTimeout:void 0,Bg=typeof Promise=="function"?Promise:void 0,kg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Sc,gp=typeof queueMicrotask=="function"?queueMicrotask:typeof Bg<"u"?function(t){return Bg.resolve(null).then(t).catch(mp)}:Sc;function mp(t){setTimeout(function(){throw t})}function Pn(t){return t==="head"}function Gg(t,e){var n=e,l=0;do{var a=n.nextSibling;if(t.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(l===0){t.removeChild(a),Aa(e);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")Uc(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Uc(n);for(var i=n.firstChild;i;){var u=i.nextSibling,s=i.nodeName;i[za]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=u}}else n==="body"&&Uc(t.ownerDocument.body);n=a}while(n);Aa(e)}function wg(t,e){var n=t;t=0;do{var l=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=l}while(n)}function Vg(t,e,n){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,n!=null&&(t.style.viewTransitionClass=n),n=getComputedStyle(t),n.display==="inline"){if(e=t.getClientRects(),e.length===1)var l=1;else for(var a=l=0;a<e.length;a++){var i=e[a];0<i.width&&0<i.height&&l++}l===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+n.paddingTop,t.marginBottom="-"+n.paddingBottom)}}function Qg(t,e){t=t.style,e=e.style;var n=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(n=e.display,t.display=n==null||typeof n=="boolean"?"":n,n=e.margin,n!=null?t.margin=n:(n=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=n==null||typeof n=="boolean"?"":n,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function hp(t,e,n){return n=n.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=n.innerHeight&&t.left<=n.innerWidth}}function bc(t){var e=t.getBoundingClientRect(),n=getComputedStyle(t);return hp(e,n,t)}function pp(t){return t.documentElement.clientHeight}function vp(t){this.addEventListener("load",t),this.addEventListener("error",t)}function yp(t,e,n,l,a,i,u,s,f){var b=e.nodeType===9?e:e.ownerDocument;try{var x=b.startViewTransition({update:function(){var y=b.defaultView,E=y.navigation&&y.navigation.transition,M=b.fonts.status;l();var V=[];if(M==="loaded"&&(pp(b),b.fonts.status==="loading"&&V.push(b.fonts.ready)),M=V.length,t!==null)for(var tt=t.suspenseyImages,S=0,m=0;m<tt.length;m++){var A=tt[m];if(!A.complete){var N=A.getBoundingClientRect();if(0<N.bottom&&0<N.right&&N.top<y.innerHeight&&N.left<y.innerWidth){if(S+=cm(A),S>Xu){V.length=M;break}A=new Promise(vp.bind(A)),V.push(A)}}}if(0<V.length)return y=Promise.race([Promise.all(V),new Promise(function(G){return setTimeout(G,500)})]).then(a,a),(E?Promise.allSettled([E.finished,y]):y).then(i,i);if(a(),E)return E.finished.then(i,i);i()},types:n});b.__reactViewTransition=x;var C=[];return x.ready.then(function(){for(var y=b.documentElement.getAnimations({subtree:!0}),E=0;E<y.length;E++){var M=y[E],V=M.effect,tt=V.pseudoElement;if(tt!=null&&tt.startsWith("::view-transition")){C.push(M),M=V.getKeyframes();for(var S=tt=void 0,m=!0,A=0;A<M.length;A++){var N=M[A],G=N.width;if(tt===void 0)tt=G;else if(tt!==G){m=!1;break}if(G=N.height,S===void 0)S=G;else if(S!==G){m=!1;break}delete N.width,delete N.height,N.transform==="none"&&delete N.transform}m&&tt!==void 0&&S!==void 0&&(V.setKeyframes(M),m=getComputedStyle(V.target,V.pseudoElement),m.width!==tt||m.height!==S)&&(m=M[0],m.width=tt,m.height=S,m=M[M.length-1],m.width=tt,m.height=S,V.setKeyframes(M))}}u()},function(y){b.__reactViewTransition===x&&(b.__reactViewTransition=null);try{if(typeof y=="object"&&y!==null)switch(y.name){case"InvalidStateError":(y.message==="View transition was skipped because document visibility state is hidden."||y.message==="Skipping view transition because document visibility state has become hidden."||y.message==="Skipping view transition because viewport size changed."||y.message==="Transition was aborted because of invalid state")&&(y=null)}y!==null&&f(y)}finally{l(),a(),u()}}),x.finished.finally(function(){for(var y=0;y<C.length;y++)C[y].cancel();b.__reactViewTransition===x&&(b.__reactViewTransition=null),s()}),x}catch{return l(),a(),u(),null}}function Dl(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Dl.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:W({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Dl.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,n=t.getAnimations({subtree:!0}),l=[],a=0;a<n.length;a++){var i=n[a].effect;i!==null&&i.target===t&&i.pseudoElement===e&&l.push(n[a])}return l},Dl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Yg(t){return{name:t,group:new Dl("group",t),imagePair:new Dl("image-pair",t),old:new Dl("old",t),new:new Dl("new",t)}}function Re(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Re.prototype.addEventListener=function(t,e,n){var l=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Xg(i,t,e,n)===-1){var u=this,s=e;n!=null&&typeof n!="boolean"&&n.once===!0&&(s=function(f){u.removeEventListener(t,e,n),typeof e=="function"?e.call(this,f):e.handleEvent(f)}),l!==null&&(a=u.removeEventListener.bind(u,t,e,n),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=ha(n),i.push({type:t,listener:e,optionsOrUseCapture:n,attachedListener:s,cleanup:a}),T(this._fragmentFiber.child,!1,Sp,t,s,l)}this._eventListeners=i}};function Sp(t,e,n,l){return j(t).addEventListener(e,n,l),!1}Re.prototype.removeEventListener=function(t,e,n){var l=this._eventListeners;if(l!==null&&(e=Xg(l,t,e,n),e!==-1)){var a=l[e];n=a.attachedListener;var i=a.cleanup;a=ha(a.optionsOrUseCapture),T(this._fragmentFiber.child,!1,bp,t,n,a),l.splice(e,1),i!==null&&i()}};function bp(t,e,n,l){return j(t).removeEventListener(e,n,l),!1}function ha(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Lg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Xg(t,e,n,l){if(t.length===0)return-1;l=Lg(l);for(var a=0;a<t.length;a++){var i=t[a];if(i.type===e&&i.listener===n&&Lg(i.optionsOrUseCapture)===l)return a}return-1}Re.prototype.dispatchEvent=function(t){var e=R(this._fragmentFiber);if(e===null)return!0;e=j(e);var n=this._eventListeners;if(n!==null&&0<n.length||!t.bubbles){var l=e.nodeType===9?e.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var i=n[a];l.addEventListener(i.type,i.attachedListener,ha(i.optionsOrUseCapture))}if(e.appendChild(l),t=l.dispatchEvent(t),n)for(a=0;a<n.length;a++)i=n[a],l.removeEventListener(i.type,i.attachedListener,ha(i.optionsOrUseCapture));return e.removeChild(l),t}return e.dispatchEvent(t)},Re.prototype.focus=function(t){T(this._fragmentFiber.child,!0,Zg,t,void 0,void 0)};function Zg(t,e){return t.tag===6?!1:(t=j(t),Op(t,e))}Re.prototype.focusLast=function(t){var e=[];T(this._fragmentFiber.child,!0,Ac,e,void 0,void 0);for(var n=e.length-1;0<=n&&!Zg(e[n],t);n--);};function Ac(t,e){return e.push(t),!1}Re.prototype.blur=function(){var t=R(this._fragmentFiber);t!==null&&(t=j(t),t=fi(t).activeElement,t!==null&&T(this._fragmentFiber.child,!1,Ap,t,void 0,void 0))};function Ap(t,e){return t.tag===6?!1:(t=j(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Re.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),T(this._fragmentFiber.child,!1,Ep,t,void 0,void 0)};function Ep(t,e){return t.tag===6||(t=j(t),e.observe(t)),!1}Re.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),T(this._fragmentFiber.child,!1,Tp,t,void 0,void 0);for(var n=e=0;n<Je.length;n++){var l=Je[n];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):Je[e++]=l}Je.length=e}};function Tp(t,e){return t.tag===6||(t=j(t),e.unobserve(t)),!1}var Je=[],Ec=!1;function xp(t,e,n){Je.push({fragmentInstance:t,observer:e,instance:n}),Ec||(Ec=!0,Hp(function(){Ec=!1;var l=Je;Je=[];for(var a=0;a<l.length;a++){var i=l[a];i.observer.unobserve(i.instance)}}))}Re.prototype.getClientRects=function(){var t=[];return T(this._fragmentFiber.child,!1,Np,t,void 0,void 0),t};function Np(t,e){if(t.tag===6){t=t.stateNode;var n=t.ownerDocument.createRange();n.selectNodeContents(t),e.push.apply(e,n.getClientRects())}else t=j(t),e.push.apply(e,t.getClientRects());return!1}Re.prototype.getRootNode=function(t){var e=R(this._fragmentFiber);return e===null?this:j(e).getRootNode(t)},Re.prototype.compareDocumentPosition=function(t){var e=R(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];T(this._fragmentFiber.child,!1,Ac,n,void 0,void 0);var l=j(e);if(n.length===0){if(n=l,J(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(n=e)}e=this._fragmentFiber;var a=l=n.compareDocumentPosition(t);return n===t?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Ut(e)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(t=j(n).compareDocumentPosition(t),a=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=j(n[0]),a=j(n[n.length-1]);var i=J(this._fragmentFiber)?e.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=e.compareDocumentPosition(t),s=a.compareDocumentPosition(t),f=u&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=l&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,e=l&&e===t||i&&a===t||f||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&e===t||!i&&a===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Cp(e,this._fragmentFiber,n[0],n[n.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Cp(t,e,n,l,a){var i=sl(a);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)t:{for(;i!==null;){if(i.tag===7&&(i===e||i.alternate===e)){n=!0;break t}i=i.return}n=!1}return n}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=a.ownerDocument,a===i||a===i.documentElement||a===i.body;t:{for(i=e,e=R(e);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==e&&i.alternate!==e)){i=!0;break t}i=i.return}i=!1}return i}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!i)&&!(e=i===n)&&(e=Gt(n,i,Jt),e===null?e=!1:(T(e,!0,at,i,n),i=pt,pt=null,e=i!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!i)&&!(e=i===l)&&(e=Gt(l,i,Jt),e===null?e=!1:(T(e,!0,jt,i,l),i=pt,Rt=pt=null,e=i!==null)),e):!1}function Kg(t,e){var n=t.ownerDocument.createRange();n.selectNodeContents(t),t=n.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Re.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(c(566));var e=[];T(this._fragmentFiber.child,!1,Ac,e,void 0,void 0);var n=t!==!1;if(e.length===0){var l=Ut(this._fragmentFiber);if(l=n?l[1]||l[0]||R(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=j(l),Kg(t,n);return}if(l=j(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=n?e.length-1:0;l!==(n?-1:e.length);){var a=e[l];a.tag===6?(a=j(a),Kg(a,n)):j(a).scrollIntoView(t),l+=n?-1:1}};function Up(t,e){return t=j(t),Jg(t,e),!1}function Jg(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function Ig(t,e){var n=e._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];t.addEventListener(a.type,a.attachedListener,ha(a.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(i){for(var u=0,s=0;s<Je.length;s++){var f=Je[s];(f.fragmentInstance!==e||f.observer!==i||f.instance!==t)&&(Je[u++]=f)}Je.length=u,i.observe(t)}),Jg(t,e))}function Dp(t,e){var n=e._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];t.removeEventListener(a.type,a.attachedListener,ha(a.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?xp(e,i,t):i.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Tc(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Tc(n),Hi(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function zp(t,e,n,l){for(;t.nodeType===1;){var a=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[za])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==a.rel||t.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||t.getAttribute("title")!==(a.title==null?null:a.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(a.src==null?null:a.src)||t.getAttribute("type")!==(a.type==null?null:a.type)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=a.name==null?null:""+a.name;if(a.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=Ve(t.nextSibling),t===null)break}return null}function _p(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ve(t.nextSibling),t===null))return null;return t}function $g(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ve(t.nextSibling),t===null))return null;return t}function xc(t){return t.data==="$?"||t.data==="$~"}function Nc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Rp(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var l=function(){e(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function Ve(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Cc=null;function Fg(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Ve(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Wg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function Op(t,e){function n(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",n,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",n,!0)}return l}function Hp(t){kg(function(){kg(function(e){return t(e)})})}function Pg(t,e,n){switch(e=fi(n),t){case"html":if(t=e.documentElement,!t)throw Error(c(452));return t;case"head":if(t=e.head,!t)throw Error(c(453));return t;case"body":if(t=e.body,!t)throw Error(c(454));return t;default:throw Error(c(451))}}function tm(t,e,n){for(var l in n){var a=n[l];n.hasOwnProperty(l)&&a!=null&&Tt(t,e,l,null,rp,a)}n.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fe&&(t.onclick=null),Hi(t)}function Uc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Hi(t)}var Qe=new Map,em=new Set;function di(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Dn=D.d;D.d={f:jp,r:Mp,D:qp,C:Bp,L:kp,m:Gp,X:Vp,S:wp,M:Qp};function jp(){var t=Dn.f(),e=qu();return t||e}function Mp(t){var e=jl(t);e!==null&&e.tag===5&&e.type==="form"?ld(e):Dn.r(t)}var pa=typeof document>"u"?null:document;function nm(t,e,n){var l=pa;if(l&&typeof e=="string"&&e){var a=je(e);a='link[rel="'+t+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),em.has(a)||(em.add(a),t={rel:t,crossOrigin:n,href:e},l.querySelector(a)===null&&(e=l.createElement("link"),ae(e,"link",t),It(e),l.head.appendChild(e)))}}function qp(t){Dn.D(t),nm("dns-prefetch",t,null)}function Bp(t,e){Dn.C(t,e),nm("preconnect",t,e)}function kp(t,e,n){Dn.L(t,e,n);var l=pa;if(l&&t&&e){var a='link[rel="preload"][as="'+je(e)+'"]';e==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+je(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+je(n.imageSizes)+'"]')):a+='[href="'+je(t)+'"]';var i=a;switch(e){case"style":i=va(t);break;case"script":i=ya(t)}if(!(Qe.has(i)||(t=W({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Qe.set(i,t),l.querySelector(a)!==null||e==="style"&&l.querySelector(gi(i))||e==="script"&&l.querySelector(mi(i))))){var u=l.createElement("link");ae(u,"link",t),e==="style"&&(u[Oi]=!0,u.onload=u.onerror=function(){mo(u)}),It(u),l.head.appendChild(u)}}}function Gp(t,e){Dn.m(t,e);var n=pa;if(n&&t){var l=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+je(l)+'"][href="'+je(t)+'"]',i=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ya(t)}if(!Qe.has(i)&&(t=W({rel:"modulepreload",href:t},e),Qe.set(i,t),n.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(mi(i)))return}l=n.createElement("link"),ae(l,"link",t),It(l),n.head.appendChild(l)}}}function wp(t,e,n){Dn.S(t,e,n);var l=pa;if(l&&t){var a=Ml(l).hoistableStyles,i=va(t);e=e||"default";var u=a.get(i);if(!u){var s={loading:0,preload:null};if(u=l.querySelector(gi(i)))s.loading=5;else{t=W({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Qe.get(i))&&Dc(t,n);var f=u=l.createElement("link");It(f),ae(f,"link",t),f._p=new Promise(function(b,x){f.onload=b,f.onerror=x}),f.addEventListener("load",function(){s.loading|=1}),f.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Yu(u,e,l)}u={type:"stylesheet",instance:u,count:1,state:s},a.set(i,u)}}}function Vp(t,e){Dn.X(t,e);var n=pa;if(n&&t){var l=Ml(n).hoistableScripts,a=ya(t),i=l.get(a);i||(i=n.querySelector(mi(a)),i||(t=W({src:t,async:!0},e),(e=Qe.get(a))&&zc(t,e),i=n.createElement("script"),It(i),ae(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(a,i))}}function Qp(t,e){Dn.M(t,e);var n=pa;if(n&&t){var l=Ml(n).hoistableScripts,a=ya(t),i=l.get(a);i||(i=n.querySelector(mi(a)),i||(t=W({src:t,async:!0,type:"module"},e),(e=Qe.get(a))&&zc(t,e),i=n.createElement("script"),It(i),ae(i,"link",t),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(a,i))}}function lm(t,e,n,l){var a=(a=_n.current)?di(a):null;if(!a)throw Error(c(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=va(n.href),e=Ml(a).hoistableStyles,l=e.get(n),l||(l={type:"style",instance:null,count:0,state:null},e.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=va(n.href);var i=Ml(a).hoistableStyles,u=i.get(t);if(u||(a=a.ownerDocument||a,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=a.querySelector(gi(t)))?i._p||(u.instance=i,u.state.loading=5):(i=Qe.get(t),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Qe.set(t,i)),Yp(a,t,i,u.state))),e&&l===null)throw Error(c(528,""));return u}if(e&&l!==null)throw Error(c(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(n=ya(n),e=Ml(a).hoistableScripts,l=e.get(n),l||(l={type:"script",instance:null,count:0,state:null},e.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,t))}}function va(t){return'href="'+je(t)+'"'}function gi(t){return'link[rel="stylesheet"]['+t+"]"}function am(t){return W({},t,{"data-precedence":t.precedence,precedence:null})}function Yp(t,e,n,l){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Oi]!==!0){l.loading=1;return}}else e=t.createElement("link"),e[Oi]=!0,e.onload=e.onerror=mo.bind(null,e),ae(e,"link",n),It(e),t.head.appendChild(e);l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2})}function ya(t){return'[src="'+je(t)+'"]'}function mi(t){return"script[async]"+t}function im(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+je(n.href)+'"]');if(l)return e.instance=l,It(l),l;var a=W({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),It(l),ae(l,"style",a),Yu(l,n.precedence,t),e.instance=l;case"stylesheet":a=va(n.href);var i=t.querySelector(gi(a));if(i)return e.state.loading|=4,e.instance=i,It(i),i;l=am(n),(a=Qe.get(a))&&Dc(l,a),i=(t.ownerDocument||t).createElement("link"),It(i);var u=i;return u._p=new Promise(function(s,f){u.onload=s,u.onerror=f}),ae(i,"link",l),e.state.loading|=4,Yu(i,n.precedence,t),e.instance=i;case"script":return i=ya(n.src),(a=t.querySelector(mi(i)))?(e.instance=a,It(a),a):(l=n,(a=Qe.get(i))&&(l=W({},n),zc(l,a)),t=t.ownerDocument||t,a=t.createElement("script"),It(a),ae(a,"link",l),t.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(c(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Yu(l,n.precedence,t));return e.instance}function Yu(t,e,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,i=a,u=0;u<l.length;u++){var s=l[u];if(s.dataset.precedence===e)i=s;else if(i!==a)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Dc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function zc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Lu=null;function um(t,e,n){if(Lu===null){var l=new Map,a=Lu=new Map;a.set(n,l)}else a=Lu,l=a.get(n),l||(l=new Map,a.set(n,l));if(l.has(t))return l;for(l.set(t,null),n=n.getElementsByTagName(t),a=0;a<n.length;a++){var i=n[a];if(!(i[za]||i[Pt]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(e)||"";u=t+u;var s=l.get(u);s?s.push(i):l.set(u,[i])}}return l}function _c(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function Lp(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function sm(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function rm(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function cm(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function om(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=cm(e),t.suspenseyImages.push(e)),t=Kp.bind(t),e.decode().then(t,t))}function Xp(t,e,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=va(l.href),i=e.querySelector(gi(a));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=hi.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=i,It(i);return}i=e.ownerDocument||e,l=am(l),(a=Qe.get(a))&&Dc(l,a),i=i.createElement("link"),It(i);var u=i;u._p=new Promise(function(s,f){u.onload=s,u.onerror=f}),ae(i,"link",l),n.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=hi.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var Xu=0;function Zp(t,e){return t.stylesheets&&t.count===0&&Ku(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var l=setTimeout(function(){if(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&Xu===0&&(Xu=62500*op());var a=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ku(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>Xu?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function fm(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ku(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function hi(){this.count--,fm(this)}function Kp(){this.imgCount--,fm(this)}var Zu=null;function Ku(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Zu=new Map,e.forEach(Jp,t),Zu=null,hi.call(t))}function Jp(t,e){if(!(e.state.loading&4)){var n=Zu.get(t);if(n)var l=n.get(null);else{n=new Map,Zu.set(t,n);for(var a=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<a.length;i++){var u=a[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(n.set(u.dataset.precedence,u),l=u)}l&&n.set(null,l)}a=e.instance,u=a.getAttribute("data-precedence"),i=n.get(u)||l,i===l&&n.set(null,a),n.set(u,a),this.count++,l=hi.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),i?i.parentNode.insertBefore(a,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(a,t.firstChild)),e.state.loading|=4}}var Sa={$$typeof:Qt,Provider:null,Consumer:null,_currentValue:Mt,_currentValue2:Mt,_threadCount:0};function Ip(t,e,n,l,a,i,u,s,f){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=os(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=os(0),this.hiddenUpdates=os(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.transitionTypes=null,this.incompleteTransitions=new Map}function dm(t,e,n,l,a,i,u,s,f,b,x,C){return t=new Ip(t,e,n,u,f,b,x,C,s),e=1,i===!0&&(e|=24),i=he(3,null,null,e),t.current=i,i.stateNode=t,e=Xs(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:l,isDehydrated:n,cache:e},Is(i),t}function gm(t){return t?(t=Xl,t):Xl}function mm(t,e,n,l,a,i){a=gm(a),l.context===null?l.context=a:l.pendingContext=a,l=Vn(e),l.payload={element:n},i=i===void 0?null:i,i!==null&&(l.callback=i),n=Qn(t,l,e),n!==null&&(Se(n,t,e),Za(n,t,e))}function hm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Rc(t,e){hm(t,e),(t=t.alternate)&&hm(t,e)}function pm(t){if(t.tag===13||t.tag===31){var e=fl(t,67108864);e!==null&&Se(e,t,67108864),Rc(t,67108864)}}function vm(t){if(t.tag===13||t.tag===31){var e=_e();e=fs(e);var n=fl(t,e);n!==null&&Se(n,t,e),Rc(t,e)}}var ba=!0;function $p(t,e,n,l){var a=Q.T;Q.T=null;var i=D.p;try{D.p=2,Oc(t,e,n,l)}finally{D.p=i,Q.T=a}}function Fp(t,e,n,l){var a=Q.T;Q.T=null;var i=D.p;try{D.p=8,Oc(t,e,n,l)}finally{D.p=i,Q.T=a}}function Oc(t,e,n,l){if(ba){var a=Hc(l);if(a===null)gc(t,e,l,Ju,n),Sm(t,l);else if(Pp(a,t,e,n,l))l.stopPropagation();else if(Sm(t,l),e&4&&-1<Wp.indexOf(t)){for(;a!==null;){var i=jl(a);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=ul(i.pendingLanes);if(u!==0){var s=i;for(s.pendingLanes|=2,s.entangledLanes|=2;u;){var f=1<<31-Te(u);s.entanglements[1]|=f,u&=~f}rn(i),(vt&6)===0&&(Hu=Ae()+500,ri(0))}}break;case 31:case 13:s=fl(i,2),s!==null&&Se(s,i,2),qu(),Rc(i,2)}if(i=Hc(l),i===null&&gc(t,e,l,Ju,n),i===a)break;a=i}a!==null&&l.stopPropagation()}else gc(t,e,l,null,n)}}function Hc(t){return t=ys(t),jc(t)}var Ju=null;function jc(t){if(Ju=null,t=sl(t),t!==null){var e=p(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=U(e),t!==null)return t;t=null}else if(n===31){if(t=q(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Ju=t,null}function ym(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(o0()){case eo:return 2;case no:return 8;case Ui:case f0:return 32;case lo:return 268435456;default:return 32}default:return 32}}var Mc=!1,tl=null,el=null,nl=null,pi=new Map,vi=new Map,ll=[],Wp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sm(t,e){switch(t){case"focusin":case"focusout":tl=null;break;case"dragenter":case"dragleave":el=null;break;case"mouseover":case"mouseout":nl=null;break;case"pointerover":case"pointerout":pi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":vi.delete(e.pointerId)}}function yi(t,e,n,l,a,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:l,nativeEvent:i,targetContainers:[a]},e!==null&&(e=jl(e),e!==null&&pm(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),t)}function Pp(t,e,n,l,a){switch(e){case"focusin":return tl=yi(tl,t,e,n,l,a),!0;case"dragenter":return el=yi(el,t,e,n,l,a),!0;case"mouseover":return nl=yi(nl,t,e,n,l,a),!0;case"pointerover":var i=a.pointerId;return pi.set(i,yi(pi.get(i)||null,t,e,n,l,a)),!0;case"gotpointercapture":return i=a.pointerId,vi.set(i,yi(vi.get(i)||null,t,e,n,l,a)),!0}return!1}function bm(t){var e=sl(t.target);if(e!==null){var n=p(e);if(n!==null){if(e=n.tag,e===13){if(e=U(n),e!==null){t.blockedOn=e,oo(t.priority,function(){vm(n)});return}}else if(e===31){if(e=q(n),e!==null){t.blockedOn=e,oo(t.priority,function(){vm(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Iu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Hc(t.nativeEvent);if(n===null){n=t.nativeEvent;var l=new n.constructor(n.type,n);vs=l,n.target.dispatchEvent(l),vs=null}else return e=jl(n),e!==null&&pm(e),t.blockedOn=n,!1;e.shift()}return!0}function Am(t,e,n){Iu(t)&&n.delete(e)}function tv(){Mc=!1,tl!==null&&Iu(tl)&&(tl=null),el!==null&&Iu(el)&&(el=null),nl!==null&&Iu(nl)&&(nl=null),pi.forEach(Am),vi.forEach(Am)}function $u(t,e){t.blockedOn===e&&(t.blockedOn=null,Mc||(Mc=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,tv)))}var Fu=null;function Em(t){Fu!==t&&(Fu=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Fu===t&&(Fu=null);for(var e=0;e<t.length;e+=3){var n=t[e],l=t[e+1],a=t[e+2];if(typeof l!="function"){if(jc(l||n)===null)continue;break}var i=jl(n);i!==null&&(t.splice(e,3),e-=3,pr(i,{pending:!0,data:a,method:n.method,action:l},l,a))}}))}function Aa(t){function e(f){return $u(f,t)}tl!==null&&$u(tl,t),el!==null&&$u(el,t),nl!==null&&$u(nl,t),pi.forEach(e),vi.forEach(e);for(var n=0;n<ll.length;n++){var l=ll[n];l.blockedOn===t&&(l.blockedOn=null)}for(;0<ll.length&&(n=ll[0],n.blockedOn===null);)bm(n),n.blockedOn===null&&ll.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var a=n[l],i=n[l+1],u=a[me]||null;if(typeof i=="function")u||Em(n);else if(u){var s=null;if(i&&i.hasAttribute("formAction")){if(a=i,u=i[me]||null)s=u.formAction;else if(jc(a)!==null)continue}else s=u.action;typeof s=="function"?n[l+1]=s:(n.splice(l,3),l-=3),Em(n)}}}function Tm(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return a=u})},focusReset:"manual",scroll:"manual"})}function e(){a!==null&&(a(),a=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),a!==null&&(a(),a=null)}}}function qc(t){this._internalRoot=t}Wu.prototype.render=qc.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(c(409));var n=e.current,l=_e();mm(n,l,t,e,null,null)},Wu.prototype.unmount=qc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;mm(t.current,2,null,t,null,null),qu(),e[Hl]=null}};function Wu(t){this._internalRoot=t}Wu.prototype.unstable_scheduleHydration=function(t){if(t){var e=co();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ll.length&&e!==0&&e<ll[n].priority;n++);ll.splice(n,0,t),n===0&&bm(t)}};var xm=g.version;if(xm!=="19.3.1")throw Error(c(527,xm,"19.3.1"));D.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(c(188)):(t=Object.keys(t).join(","),Error(c(268,t)));return t=w(e),t=t!==null?H(t):null,t=t===null?null:t.stateNode,t};var ev={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Pu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Pu.isDisabled&&Pu.supportsFiber)try{Ca=Pu.inject(ev),Ee=Pu}catch{}}return bi.createRoot=function(t,e){if(!d(t))throw Error(c(299));var n=!1,l="",a=gd,i=md,u=hd;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=dm(t,1,!1,null,null,n,l,null,a,i,u,Tm),t[Hl]=e.current,dc(t),new qc(e)},bi.hydrateRoot=function(t,e,n){if(!d(t))throw Error(c(299));var l=!1,a="",i=gd,u=md,s=hd,f=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError),n.formState!==void 0&&(f=n.formState)),e=dm(t,1,!0,e,n??null,l,a,f,i,u,s,Tm),e.context=gm(null),n=e.current,l=_e(),l=fs(l),a=Vn(l),a.callback=null,Qn(n,a,l),n=l,e.current.lanes=n,Da(e,n),rn(e),t[Hl]=e.current,dc(t),new Wu(e)},bi.version="19.3.1",bi}var jm;function fv(){if(jm)return Gc.exports;jm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(g){console.error(g)}}return r(),Gc.exports=ov(),Gc.exports}var dv=fv();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),mv=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(g,h,c)=>c?c.toUpperCase():h.toLowerCase()),Mm=r=>{const g=mv(r);return g.charAt(0).toUpperCase()+g.slice(1)},Zm=(...r)=>r.filter((g,h,c)=>!!g&&g.trim()!==""&&c.indexOf(g)===h).join(" ").trim(),hv=r=>{for(const g in r)if(g.startsWith("aria-")||g==="role"||g==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=ft.forwardRef(({color:r="currentColor",size:g=24,strokeWidth:h=2,absoluteStrokeWidth:c,className:d="",children:p,iconNode:U,...q},O)=>ft.createElement("svg",{ref:O,...pv,width:g,height:g,stroke:r,strokeWidth:c?Number(h)*24/Number(g):h,className:Zm("lucide",d),...!p&&!hv(q)&&{"aria-hidden":"true"},...q},[...U.map(([w,H])=>ft.createElement(w,H)),...Array.isArray(p)?p:[p]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vt=(r,g)=>{const h=ft.forwardRef(({className:c,...d},p)=>ft.createElement(vv,{ref:p,iconNode:g,className:Zm(`lucide-${gv(Mm(r))}`,`lucide-${r}`,c),...d}));return h.displayName=Mm(r),h};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=[["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["path",{d:"M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3",key:"1fpvtg"}]],Sv=Vt("blocks",yv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Av=Vt("check",bv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],qm=Vt("circle-check",Ev);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],xv=Vt("circle-x",Tv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Cv=Vt("clock",Nv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]],Bm=Vt("coins",Uv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dv=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],zv=Vt("copy",Dv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Rv=Vt("download",_v);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=[["polygon",{points:"13 19 22 12 13 5 13 19",key:"587y9g"}],["polygon",{points:"2 19 11 12 2 5 2 19",key:"3pweh0"}]],km=Vt("fast-forward",Ov);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]],jv=Vt("file-code-2",Hv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Km=Vt("globe",Mv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",key:"1m329m"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]],Gm=Vt("landmark",qv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bv=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],wm=Vt("play",Bv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Gv=Vt("plus",kv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Vv=Vt("rotate-ccw",wv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],Jm=Vt("shield-alert",Qv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m4.243 5.21 14.39 12.472",key:"1c9a7c"}]],Lv=Vt("shield-ban",Yv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Zv=Vt("shield-check",Xv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],Im=Vt("terminal",Kv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],Iv=Vt("undo-2",Jv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $v=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Fv=Vt("users",$v),Wv="qpzry9x8gf2tvdw0s3jn54khce6mua7l",Pv=[996825010,642813549,513874426,1027748829,705979059];function ty(r){let g=1;for(const h of r){const c=g>>>25;g=(g&33554431)<<5^h;for(let d=0;d<5;d++)c>>>d&1&&(g^=Pv[d])}return g}function ey(r){const g=[];for(let h=0;h<r.length;h++)g.push(r.charCodeAt(h)>>>5);g.push(0);for(let h=0;h<r.length;h++)g.push(r.charCodeAt(h)&31);return g}function il(r){if(!r||r.length!==40||r!==r.toLowerCase()&&r!==r.toUpperCase())return!1;const g=r.toLowerCase();if(!g.startsWith("g1"))return!1;const h=g.lastIndexOf("1");if(h<1||h+7>g.length)return!1;const c=g.slice(0,h),d=[];for(let p=h+1;p<g.length;p++){const U=Wv.indexOf(g[p]);if(U===-1)return!1;d.push(U)}return ty([...ey(c),...d])===1}const ny=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),ly=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225];function cn(r,g){return r>>>g|r<<32-g}function $m(r){const g=new TextEncoder().encode(r),h=g.length*8,c=Math.ceil((g.length+9)/64)*64,d=new Uint8Array(c);d.set(g),d[g.length]=128;const p=new DataView(d.buffer),U=Math.floor(h/4294967296),q=h>>>0;p.setUint32(c-8,U,!1),p.setUint32(c-4,q,!1);const O=ly.slice(),w=new Uint32Array(64);for(let H=0;H<c;H+=64){for(let at=0;at<16;at++)w[at]=p.getUint32(H+at*4,!1);for(let at=16;at<64;at++){const jt=cn(w[at-15],7)^cn(w[at-15],18)^w[at-15]>>>3,Jt=cn(w[at-2],17)^cn(w[at-2],19)^w[at-2]>>>10;w[at]=w[at-16]+jt+w[at-7]+Jt>>>0}let[T,R,J,Ut,lt,j,pt,Rt]=O;for(let at=0;at<64;at++){const jt=cn(lt,6)^cn(lt,11)^cn(lt,25),Jt=lt&j^~lt&pt,Gt=Rt+jt+Jt+ny[at]+w[at]>>>0,W=cn(T,2)^cn(T,13)^cn(T,22),et=T&R^T&J^R&J,ue=W+et>>>0;Rt=pt,pt=j,j=lt,lt=Ut+Gt>>>0,Ut=J,J=R,R=T,T=Gt+ue>>>0}O[0]=O[0]+T>>>0,O[1]=O[1]+R>>>0,O[2]=O[2]+J>>>0,O[3]=O[3]+Ut>>>0,O[4]=O[4]+lt>>>0,O[5]=O[5]+j>>>0,O[6]=O[6]+pt>>>0,O[7]=O[7]+Rt>>>0}return O.map(H=>H.toString(16).padStart(8,"0")).join("")}const Fm=16,ay=96,iy=512,Wm=280,Kc=1n,Jc=1000000n,uy=(1n<<63n)-1n,Pm="0000000000000000000000000000000000000000000000000000000000000000",xt=[{id:"signer1",label:"Signer #1 (Builder)",role:"Constitutional Signer",address:"g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4",isUserCall:!0},{id:"signer2",label:"Signer #2 (Core)",role:"Constitutional Signer",address:"g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5",isUserCall:!0},{id:"signer3",label:"Signer #3 (Treasury)",role:"Constitutional Signer",address:"g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj",isUserCall:!0},{id:"guardian",label:"Guardian (Veto)",role:"Constitutional Guardian",address:"g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg",isUserCall:!0},{id:"candidate",label:"Signer #4 (Candidate)",role:"Rotation Candidate / Recipient",address:"g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec",isUserCall:!0},{id:"evil_realm",label:"CodeRealm MITM",role:"Adversarial CodeRealm",address:"gno.land/r/evil/mitm",isUserCall:!1}];class Rl extends Error{constructor(g){super(g),this.name="RealmPanicError"}}function k(r,g){if(!r)throw new Rl(g)}function on(r,g){if(r<0n||g<0n)throw new Rl("negative ugnot amount not permitted");if(r>uy-g)throw new Rl("int64 overflow in ugnot accounting");return r+g}function Ai(r,g){if(g<0n||r<g)throw new Rl("int64 underflow in ugnot accounting");return r-g}function zn(r){return{...r,signers:[...r.signers],proposals:r.proposals.map(g=>({...g,approverAddrs:[...g.approverAddrs]})),audits:r.audits.map(g=>({...g})),recipientBalances:{...r.recipientBalances}}}function fn(r,g,h,c,d,p){const U=r.nextAuditSeq+1;r.nextAuditSeq=U;const q=r.blockHeight,O=r.latestAuditDigest,w=`${O}|${U}|${q.toString()}|${g}|${h}|${c}|${d.toString()}|${p}`,H=$m(w);r.audits.push({seq:U,height:q,action:g,proposalId:h,actor:c,amountUgnot:d,note:p,prevDigest:O,digest:H}),r.latestAuditDigest=H}function es(r,g){let h=0n,c=0;for(let d=0;d<r.length;d++)g.includes(r[d])&&(h|=1n<<BigInt(d),c++);return{mask:h,count:c}}function Ic(r,g){const{mask:h,count:c}=es(r,g.approverAddrs);g.approvalMask=h,g.approvalCount=c}function t0(r,g,h,c){let d=r.length;g!==""&&d++,h!==""&&d--,k(d>=1&&d<=Fm,"resulting signer count must be 1..16"),k(c>=1&&c<=d,"signer rotation would brick quorum: threshold exceeds remaining signers")}function Lc(r="onyx-1",g=1480000n){return{chainId:r,blockHeight:g,initialized:!1,signers:[],threshold:0,timelockBlocks:0n,guardian:"",proposals:[],audits:[],nextProposalSeq:0,nextAuditSeq:0,latestAuditDigest:Pm,availableUgnot:0n,committedUgnot:0n,totalFundedUgnot:0n,totalExecutedUgnot:0n,realmTreasuryBalance:0n,recipientBalances:{}}}function Xc(r,g,h,c,d,p){k(g.isUserCall,"InitGovernance must be called directly by an EOA (maketx call)"),k(!r.initialized,"governance already initialized"),k(il(g.address),"invalid caller address");const U=h.split(",");k(U.length>=1&&U.length<=Fm,"signers count must be 1..16");const q=[],O=new Set;for(const T of U){const R=T.trim();k(il(R),"invalid signer address"),k(!O.has(R),"duplicate signer address"),O.add(R),q.push(R)}k(Number.isInteger(c)&&c>=1&&c<=q.length,"threshold must satisfy 1 <= threshold <= len(signers)"),k(d>=Kc&&d<=Jc,"timelockBlocks out of bounds");const w=p.trim();w!==""&&(k(il(w),"invalid guardian address"),k(!O.has(w),"guardian must be distinct from signers"));const H=zn(r);return H.initialized=!0,H.signers=q,H.threshold=c,H.timelockBlocks=d,H.guardian=w,fn(H,"GOV_INITIALIZED",0,g.address,0n,`${c}-of-${q.length} timelock=${d.toString()}`),H}function ns(r,g,h){k(g.isUserCall,"FundTreasury must be called directly by an EOA (maketx call)"),k(r.initialized,"governance not initialized"),k(il(g.address),"invalid caller address");let c=h.trim();k(c.length<=Wm,"note must be <= 280 chars"),c===""&&(c="treasury deposit");const d=g.originSendUgnot??0n;k(d>0n,"FundTreasury requires positive ugnot attachment");const p=zn(r);return p.availableUgnot=on(p.availableUgnot,d),p.totalFundedUgnot=on(p.totalFundedUgnot,d),p.realmTreasuryBalance=on(p.realmTreasuryBalance,d),fn(p,"TREASURY_FUNDED",0,g.address,d,c),{state:p,availableUgnot:p.availableUgnot}}function zl(r,g,h){k(g.isUserCall,"CreateProposal must be called directly by an EOA (maketx call)"),k(r.initialized,"governance not initialized"),k(r.signers.includes(g.address),"only active signer can create proposal");const c=h.title.trim(),d=h.summary.trim();k(c.length>=3&&c.length<=ay,"title must be 3..96 chars"),k(d.length>=5&&d.length<=iy,"summary must be 5..512 chars");const p=r.blockHeight;k(h.expiryHeight>p+r.timelockBlocks,"expiryHeight must exceed current height + timelockBlocks");let U="",q=0n,O=0,w=0n,H="",T="";switch(h.kind){case"SPEND":{U=(h.recipientStr??"").trim(),q=h.amountUgnot??0n,k(il(U),"SPEND requires valid recipient address"),k(q>0n,"SPEND amountUgnot must be positive"),k(q<=r.availableUgnot,"insufficient available treasury for spend commitment");break}case"PARAM_THRESHOLD":{O=h.newThreshold??0,w=h.newTimelockBlocks??0n,k(Number.isInteger(O)&&O>=1&&O<=r.signers.length,"PARAM_THRESHOLD requires 1 <= newThreshold <= len(signers)"),k(w>=Kc&&w<=Jc,"PARAM_THRESHOLD timelock out of bounds");break}case"ROTATE_SIGNER":{const lt=(h.addSignerStr??"").trim(),j=(h.removeSignerStr??"").trim();k(lt!==""||j!=="","ROTATE_SIGNER requires addSigner and/or removeSigner"),lt!==""&&(k(il(lt),"invalid addSigner address"),k(!r.signers.includes(lt),"addSigner is already an active signer"),r.guardian!==""&&k(lt!==r.guardian,"guardian cannot be added as signer"),H=lt),j!==""&&(k(il(j),"invalid removeSigner address"),k(r.signers.includes(j),"removeSigner is not an active signer"),T=j),H!==""&&T!==""&&k(H!==T,"addSigner and removeSigner must differ"),t0(r.signers,H,T,r.threshold);break}default:throw new Rl("unsupported proposal kind: must be SPEND, PARAM_THRESHOLD, or ROTATE_SIGNER")}const R=zn(r);h.kind==="SPEND"&&(R.availableUgnot=Ai(R.availableUgnot,q),R.committedUgnot=on(R.committedUgnot,q));const J=R.nextProposalSeq+1;R.nextProposalSeq=J;const Ut={id:J,kind:h.kind,title:c,summary:d,proposer:g.address,recipient:U,amountUgnot:q,newThreshold:O,newTimelockBlocks:w,addSigner:H,removeSigner:T,status:"PENDING",approvalMask:0n,approvalCount:0,createdAtHeight:p,queuedHeight:0n,executableAtHeight:0n,expiryHeight:h.expiryHeight,resolvedHeight:0n,vetoReason:"",approverAddrs:[]};return R.proposals.push(Ut),fn(R,"PROPOSAL_CREATED",J,g.address,q,`${h.kind}: ${c}`),{state:R,proposalId:J}}function Ei(r,g){const h=r.proposals.find(c=>c.id===g);return k(h!==void 0,"proposal not found"),h}function _l(r,g,h){k(g.isUserCall,"ApproveProposal must be called directly by an EOA"),k(r.initialized,"governance not initialized"),k(r.signers.includes(g.address),"only active signer can approve proposal");const c=zn(r),d=Ei(c,h);return k(d.status==="PENDING"||d.status==="QUEUED","proposal is not open for approval"),k(c.blockHeight<d.expiryHeight,"proposal has expired"),k(!d.approverAddrs.includes(g.address),"signer already approved this proposal"),d.approverAddrs.push(g.address),Ic(c.signers,d),d.status==="PENDING"&&d.approvalCount>=c.threshold&&(d.status="QUEUED",d.queuedHeight=c.blockHeight,d.executableAtHeight=on(c.blockHeight,c.timelockBlocks)),fn(c,"PROPOSAL_APPROVED",h,g.address,0n,`approvals=${d.approvalCount}/${c.threshold} status=${d.status}`),c}function sy(r,g,h){k(g.isUserCall,"RevokeApproval must be called directly by an EOA"),k(r.initialized,"governance not initialized"),k(r.signers.includes(g.address),"only active signer can revoke approval");const c=zn(r),d=Ei(c,h);return k(d.status==="PENDING"||d.status==="QUEUED","cannot revoke approval on terminal proposal"),k(d.approverAddrs.includes(g.address),"signer has not approved this proposal"),d.approverAddrs=d.approverAddrs.filter(p=>p!==g.address),Ic(c.signers,d),d.status==="QUEUED"&&d.approvalCount<c.threshold&&(d.status="PENDING",d.queuedHeight=0n,d.executableAtHeight=0n),fn(c,"APPROVAL_REVOKED",h,g.address,0n,`approvals=${d.approvalCount}/${c.threshold} status=${d.status}`),c}function e0(r,g,h){k(g.isUserCall,"ExecuteAfterTimelock must be called directly by an EOA"),k(r.initialized,"governance not initialized"),k(il(g.address),"invalid caller address");const c=zn(r),d=Ei(c,h);switch(k(d.status==="QUEUED","proposal must be QUEUED to execute"),k(c.blockHeight>=d.executableAtHeight,"timelock height not yet reached"),k(c.blockHeight<d.expiryHeight,"proposal expired before execution"),Ic(c.signers,d),k(d.approvalCount>=c.threshold,"active signer approvals below threshold"),d.status="EXECUTED",d.resolvedHeight=c.blockHeight,d.kind){case"SPEND":{const p=d.amountUgnot;k(p>0n&&p<=c.committedUgnot,"insufficient committed treasury balance"),k(c.realmTreasuryBalance>=p,"realm treasury deficit"),c.committedUgnot=Ai(c.committedUgnot,p),c.totalExecutedUgnot=on(c.totalExecutedUgnot,p),c.realmTreasuryBalance=Ai(c.realmTreasuryBalance,p),c.recipientBalances[d.recipient]=on(c.recipientBalances[d.recipient]??0n,p),fn(c,"PROPOSAL_EXECUTED",h,g.address,p,`SPEND -> ${d.recipient}`);break}case"PARAM_THRESHOLD":{k(d.newThreshold>=1&&d.newThreshold<=c.signers.length,"newThreshold violates 1 <= threshold <= len(signers)"),k(d.newTimelockBlocks>=Kc&&d.newTimelockBlocks<=Jc,"newTimelockBlocks out of bounds"),c.threshold=d.newThreshold,c.timelockBlocks=d.newTimelockBlocks,fn(c,"PROPOSAL_EXECUTED",h,g.address,0n,`PARAM_THRESHOLD=${c.threshold} timelock=${c.timelockBlocks.toString()}`);break}case"ROTATE_SIGNER":{d.addSigner!==""&&(k(!c.signers.includes(d.addSigner),"addSigner already active at execution"),c.guardian!==""&&k(d.addSigner!==c.guardian,"guardian cannot become signer")),d.removeSigner!==""&&k(c.signers.includes(d.removeSigner),"removeSigner no longer active at execution"),t0(c.signers,d.addSigner,d.removeSigner,c.threshold);const p=c.signers.filter(U=>d.removeSigner===""||U!==d.removeSigner);d.addSigner!==""&&p.push(d.addSigner),c.signers=p,fn(c,"PROPOSAL_EXECUTED",h,g.address,0n,`ROTATE_SIGNER signers=${c.signers.length} threshold=${c.threshold}`);break}}return c}function $c(r,g,h,c){k(g.isUserCall,"GuardianVeto must be called directly by an EOA"),k(r.initialized,"governance not initialized"),k(r.guardian!=="","no guardian configured"),k(g.address===r.guardian,"only designated guardian can veto proposal");const d=zn(r),p=Ei(d,h);k(p.status==="PENDING"||p.status==="QUEUED","cannot veto terminal proposal");const U=c.trim();return k(U.length>=4&&U.length<=Wm,"veto reason must be 4..280 chars"),p.status="VETOED",p.vetoReason=U,p.resolvedHeight=d.blockHeight,p.kind==="SPEND"&&(d.committedUgnot=Ai(d.committedUgnot,p.amountUgnot),d.availableUgnot=on(d.availableUgnot,p.amountUgnot)),fn(d,"PROPOSAL_VETOED",h,g.address,p.amountUgnot,U),d}function ry(r,g,h){k(g.isUserCall,"ExpireProposal must be called directly by an EOA"),k(r.initialized,"governance not initialized");const c=zn(r),d=Ei(c,h);return k(d.status==="PENDING"||d.status==="QUEUED","proposal is already terminal"),k(c.blockHeight>=d.expiryHeight,"proposal has not reached expiryHeight"),d.status="EXPIRED",d.resolvedHeight=c.blockHeight,d.kind==="SPEND"&&(c.committedUgnot=Ai(c.committedUgnot,d.amountUgnot),c.availableUgnot=on(c.availableUgnot,d.amountUgnot)),fn(c,"PROPOSAL_EXPIRED",h,g.address,d.amountUgnot,"expired and uncommitted funds"),c}function Fc(r,g){k(g>0n,"delta blocks must be positive");const h=zn(r);return h.blockHeight=on(h.blockHeight,g),h}function n0(r){return{chainId:r.chainId,blockHeight:r.blockHeight,initialized:r.initialized,signerCount:r.signers.length,threshold:r.threshold,timelockBlocks:r.timelockBlocks,proposalCount:r.proposals.length,auditCount:r.audits.length,availableUgnot:r.availableUgnot,committedUgnot:r.committedUgnot,totalFundedUgnot:r.totalFundedUgnot,totalExecutedUgnot:r.totalExecutedUgnot,realmTreasuryBalance:r.realmTreasuryBalance,latestAuditDigest:r.latestAuditDigest}}function l0(r){let g=Pm;for(let h=0;h<r.audits.length;h++){const c=r.audits[h];if(c.prevDigest!==g)return{valid:!1,checked:h,brokenAtSeq:c.seq};const d=`${c.prevDigest}|${c.seq}|${c.height.toString()}|${c.action}|${c.proposalId}|${c.actor}|${c.amountUgnot.toString()}|${c.note}`;if($m(d)!==c.digest)return{valid:!1,checked:h,brokenAtSeq:c.seq};g=c.digest}return{valid:g===r.latestAuditDigest,checked:r.audits.length}}function a0(r){return r.length<=16?r:`${r.slice(0,10)}...${r.slice(-6)}`}function cy(r){return r.length<=14?r:`${r.slice(0,8)}...${r.slice(-4)}`}function Vm(r,g){if(r.audits.length===0)return`_No audit entries recorded._
`;const h=[...r.audits].reverse().slice(0,g),c=["| Seq | Block | Action | Proposal | Actor | Amount | Digest |","|---|---|---|---|---|---|---|"];for(const d of h)c.push(`| #${d.seq} | ${d.height.toString()} | \`${d.action}\` | #${d.proposalId} | \`${cy(d.actor)}\` | ${d.amountUgnot.toString()} | \`${a0(d.digest)}\` |`);return`${c.join(`
`)}
`}function oy(r,g){const h=g.trim().replace(/^\/+|\/+$/g,"");if(h===""){const d=r.initialized?`\`${r.threshold}-of-${r.signers.length}\` (Timelock \`${r.timelockBlocks.toString()} blks\`)`:"_Uninitialized_",p=["# QuorumForge — Constitutional M-of-N Multisig & Timelock Realm","","Deterministic M-of-N governance, block-height timelock queue, Guardian Veto, reserve commitment accounting, and chained SHA-256 audit log on Gno.land.","","| Metric | Value |","|---|---|",`| Chain / Height | \`${r.chainId}\` @ \`#${r.blockHeight.toString()}\` |`,`| Quorum Config | ${d} |`,`| Available Reserve | \`${r.availableUgnot.toString()} ugnot\` |`,`| Committed Reserve | \`${r.committedUgnot.toString()} ugnot\` |`,`| Total Funded / Executed | \`${r.totalFundedUgnot.toString()} / ${r.totalExecutedUgnot.toString()} ugnot\` |`,`| Audit Chain Head | \`${a0(r.latestAuditDigest)}\` |`,"","## Navigation","","- [Constitutional Signers (:signers)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:signers)","- [Audit Ledger (:audit)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:audit)","- [Security Invariants (:safety)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:safety)","","## Governance Proposals",""];if(r.proposals.length===0)return p.push("_No proposals submitted yet. Active signers can call `CreateProposal` once treasury is funded._"),p.join(`
`);p.push("| ID | Kind | Title | Status | Approvals | Exec Height | Detail |"),p.push("|---|---|---|---|---|---|---|");for(const U of[...r.proposals].reverse()){const{count:q}=es(r.signers,U.approverAddrs),O=U.executableAtHeight>0n?`#${U.executableAtHeight.toString()}`:"-";p.push(`| #${U.id} | \`${U.kind}\` | ${U.title} | \`${U.status}\` | ${q}/${r.threshold} | ${O} | [Inspect](:proposal/${U.id}) |`)}return p.push(""),p.push("## Recent Audit Trail"),p.push(""),p.push(Vm(r,5)),p.join(`
`)}const c=h.split("/");if(c.length===2&&c[0]==="proposal"){const d=Number(c[1]);if(!Number.isInteger(d)||d<=0)return"# 404 — Invalid Proposal ID\n\nExpected `/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:proposal/<id>`.";const p=r.proposals.find(w=>w.id===d);if(!p)return`# 404 — Proposal #${d} Not Found

[Back to QuorumForge](:)`;const{mask:U,count:q}=es(r.signers,p.approverAddrs),O=[`# Proposal #${p.id} — ${p.title}`,"",p.summary,"","| Field | Value |","|---|---|",`| Kind | \`${p.kind}\` |`,`| Status | \`${p.status}\` |`,`| Proposer | \`${p.proposer}\` |`,`| Active Approvals | \`${q} / ${r.threshold}\` (mask \`0x${U.toString(16)}\`) |`,`| Created / Expiry Block | \`#${p.createdAtHeight.toString()} -> #${p.expiryHeight.toString()}\` |`];if(p.queuedHeight>0n){const w=p.executableAtHeight>r.blockHeight?p.executableAtHeight-r.blockHeight:0n;O.push(`| Queued / Executable Block | \`#${p.queuedHeight.toString()} -> #${p.executableAtHeight.toString()}\` (\`${w.toString()} blks remaining\`) |`)}return p.kind==="SPEND"?(O.push(`| Recipient | \`${p.recipient}\` |`),O.push(`| Committed Amount | \`${p.amountUgnot.toString()} ugnot\` |`)):p.kind==="PARAM_THRESHOLD"?(O.push(`| Proposed Threshold | \`${p.newThreshold}\` |`),O.push(`| Proposed Timelock | \`${p.newTimelockBlocks.toString()} blocks\` |`)):(O.push(`| Add Signer | ${p.addSigner?`\`${p.addSigner}\``:"_none_"} |`),O.push(`| Remove Signer | ${p.removeSigner?`\`${p.removeSigner}\``:"_none_"} |`)),p.vetoReason!==""&&O.push(`| Guardian Veto Reason | ${p.vetoReason} |`),O.push("","## Signer Approval Matrix","","| Slot | Signer Address | Bit | Vote |","|---|---|---|---|"),r.signers.forEach((w,H)=>{const T=p.approverAddrs.includes(w)?"APPROVED":"PENDING";O.push(`| #${H} | \`${w}\` | \`1<<${H}\` | \`${T}\` |`)}),O.push("","[Back to Ledger](:) · [Signers](:signers) · [Audit](:audit)"),O.join(`
`)}if(c.length===1&&c[0]==="signers"){if(!r.initialized)return`# QuorumForge — Constitutional Signers & Guardian

_Governance has not been initialized yet._

[Back to Ledger](:)`;const d=r.guardian?`\`${r.guardian}\``:"_Disabled_",p=["# QuorumForge — Constitutional Signers & Guardian","",`- **Quorum Rule:** \`${r.threshold}-of-${r.signers.length}\` (\`1 <= threshold <= len(signers)\`)`,`- **Timelock Window:** \`${r.timelockBlocks.toString()}\` blocks`,`- **Guardian Veto:** ${d}`,"","| Slot | Address | Bitmask |","|---|---|---|"];return r.signers.forEach((U,q)=>{p.push(`| #${q} | \`${U}\` | \`0x${(1n<<BigInt(q)).toString(16)}\` |`)}),p.push("","[Back to Ledger](:) · [Security Invariants](:safety)"),p.join(`
`)}return c.length===1&&c[0]==="audit"?["# QuorumForge — Tamper-Evident Governance Audit Ledger","",`Chain head digest: \`${r.latestAuditDigest}\``,"",Vm(r,50),"[Back to Ledger](:)"].join(`
`):c.length===1&&c[0]==="safety"?["# QuorumForge — Constitutional Security Invariants","","1. **EOA Payment Boundary (`IsUserCall()` + `OriginSend()`):** All state-mutating crossing functions reject intermediate `CodeRealm` callers and `MsgRun` scripts before inspecting `unsafe.OriginSend()`.","2. **Reserve Commitment & No Double-Spend:** `SPEND` proposals move `amountUgnot` from `availableUgnot` into `committedUgnot` at creation, preventing concurrent proposals from oversubscribing treasury funds.","3. **Block-Height Timelock Queue:** Reaching `threshold` moves a proposal to `QUEUED` and locks execution until `runtime.ChainHeight() >= QueuedHeight + timelockBlocks`.","4. **Non-Bricking Quorum Invariant (`1 <= threshold <= len(signers)`):** Enforced at `InitGovernance`, `PARAM_THRESHOLD`, and both creation and execution of `ROTATE_SIGNER` proposals.","5. **Guardian Veto & Expiry Uncommitment:** Vetoed or expired `SPEND` proposals atomically release `committedUgnot` back to `availableUgnot`.","6. **Checks-Effects-Interactions & Value Snapshots:** Proposal status, reserves, and SHA-256 audit entries commit before `banker.SendCoins`; getters return defensive value copies.","","[Back to Ledger](:)"].join(`
`):"# 404 — Route Not Found\n\nAvailable routes: `/`, `proposal/<id>`, `signers`, `audit`, `safety`."}function Qm(){const r=xt[0].address,g=xt[1].address,h=xt[2].address,c=xt[3].address,d=xt[4].address;let p=Lc("onyx-1",1480000n);p=Xc(p,{address:r,isUserCall:!0},`${r},${g},${h}`,2,25n,c),p=ns(p,{address:r,isUserCall:!0,originSendUgnot:8500000n},"Genesis DAO Treasury Endowment").state;const U=zl(p,{address:r,isUserCall:!0},{kind:"SPEND",title:"Q1 Security Audit Disbursement",summary:"Release 2,500,000 ugnot to security reviewer upon timelock maturity",recipientStr:d,amountUgnot:2500000n,expiryHeight:1481000n});p=U.state,p=_l(p,{address:r,isUserCall:!0},U.proposalId),p=_l(p,{address:g,isUserCall:!0},U.proposalId),p=Fc(p,15n);const q=zl(p,{address:g,isUserCall:!0},{kind:"SPEND",title:"Onyx RPC Indexer Grant",summary:"Allocate 1,500,000 ugnot for deterministic gnoweb telemetry mirror",recipientStr:d,amountUgnot:1500000n,expiryHeight:1481200n});p=q.state,p=_l(p,{address:g,isUserCall:!0},q.proposalId);const O=zl(p,{address:h,isUserCall:!0},{kind:"SPEND",title:"Unverified Bridge Liquidity Test",summary:"Experimental transfer paused by Guardian Veto for missing verifier hash",recipientStr:d,amountUgnot:1000000n,expiryHeight:1481500n});return p=$c(O.state,{address:c,isUserCall:!0},O.proposalId,"Missing deterministic bridge audit attestation"),p}function Ta(r){const g=r/1000000n,h=r%1000000n;if(h===0n)return`${g.toLocaleString()} GNOT`;const c=h.toString().padStart(6,"0").replace(/0+$/,"");return`${g.toLocaleString()}.${c} GNOT`}function Ym(r){switch(r){case"EXECUTED":return"badge badge-emerald";case"QUEUED":return"badge badge-navy";case"PENDING":return"badge badge-amber";case"VETOED":return"badge badge-danger";case"EXPIRED":return"badge"}}const fy=({state:r,activeActor:g,selectedProposalId:h,onSelectProposal:c,onActorChange:d,onFundTreasury:p,onCreateProposal:U,onApprove:q,onRevoke:O,onExecute:w,onGuardianVeto:H,onExpire:T})=>{const[R,J]=ft.useState(!1),[Ut,lt]=ft.useState(!1),[j,pt]=ft.useState("2000000"),[Rt,at]=ft.useState("Ecosystem reserve top-up"),[jt,Jt]=ft.useState("SPEND"),[Gt,W]=ft.useState("Protocol Documentation Bounty"),[et,ue]=ft.useState("Disburse 1,200,000 ugnot upon timelock maturity for Gno.land developer guides"),[I,F]=ft.useState(xt[4].address),[Dt,Oe]=ft.useState("1200000"),[Ie,Qt]=ft.useState(String(r.threshold||2)),[B,X]=ft.useState(r.timelockBlocks.toString()||"25"),[Z,St]=ft.useState(xt[4].address),[gt,be]=ft.useState(xt[2].address),[He,dn]=ft.useState("600"),[v,_]=ft.useState("Failed constitutional compliance check"),z=r.proposals.find(D=>D.id===h)??r.proposals[0],Y=r.availableUgnot+r.committedUgnot,it=Y>0n?Number(r.availableUgnot*100n/Y):0,ot=Y>0n?100-it:0,mt=D=>{D.preventDefault();const Mt=BigInt(j.trim()||"0");p(Mt,Rt),lt(!1)},Q=D=>{D.preventDefault();const Mt=BigInt(He.trim()||"600");U({kind:jt,title:Gt,summary:et,recipientStr:I,amountUgnot:BigInt(Dt.trim()||"0"),newThreshold:Number(Ie),newTimelockBlocks:BigInt(B.trim()||"25"),addSignerStr:Z,removeSignerStr:gt,expiryHeight:r.blockHeight+Mt}),J(!1)};return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[o.jsxs("div",{className:"actor-bar",children:[o.jsxs("div",{className:"actor-controls",children:[o.jsx(Fv,{size:16,strokeWidth:1.5,color:"var(--text-secondary)"}),o.jsx("label",{htmlFor:"actor-select",style:{fontWeight:500},children:"Active EOA / Caller"}),o.jsx("select",{id:"actor-select",className:"select",value:g.id,onChange:D=>d(D.target.value),children:xt.map(D=>o.jsxs("option",{value:D.id,children:[D.label," — ",D.role]},D.id))}),o.jsx("span",{className:"badge mono",children:g.address}),!g.isUserCall&&o.jsx("span",{className:"badge badge-danger",children:"CodeRealm (Blocked by IsUserCall)"})]}),o.jsxs("div",{className:"actions-row",children:[o.jsxs("button",{type:"button",className:"btn",onClick:()=>lt(D=>!D),children:[o.jsx(Bm,{size:16,strokeWidth:1.5}),Ut?"Close Deposit":"Fund Treasury"]}),o.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>J(D=>!D),children:[o.jsx(Gv,{size:16,strokeWidth:1.5}),R?"Close Proposal":"New Proposal"]})]})]}),o.jsxs("section",{className:"panel",style:{padding:"16px 20px"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",marginBottom:8},children:[o.jsxs("span",{style:{fontWeight:600,fontSize:13},children:["Treasury Reserve Allocation (",r.threshold,"-of-",r.signers.length," Quorum ·"," ",r.timelockBlocks.toString(),"-block Timelock)"]}),o.jsxs("span",{className:"mono",style:{fontSize:12,color:"var(--text-secondary)"},children:["Available: ",r.availableUgnot.toLocaleString()," ugnot (",it,"%) · Committed:"," ",r.committedUgnot.toLocaleString()," ugnot (",ot,"%)"]})]}),o.jsxs("div",{className:"reserve-bar-track","aria-label":"Treasury Reserve Allocation Bar",children:[o.jsx("div",{className:"reserve-bar-available",style:{width:`${it}%`}}),o.jsx("div",{className:"reserve-bar-committed",style:{width:`${ot}%`}})]})]}),Ut&&o.jsxs("form",{className:"panel",onSubmit:mt,children:[o.jsxs("div",{className:"panel-header",children:[o.jsx("h2",{className:"panel-title",children:"FundTreasury (EOA OriginSend)"}),o.jsx("span",{className:"badge badge-emerald",children:"Requires active EOA"})]}),o.jsxs("div",{className:"form-grid",children:[o.jsxs("div",{children:[o.jsx("label",{className:"field-label",htmlFor:"fund-amt",children:"Deposit Amount (ugnot)"}),o.jsx("input",{id:"fund-amt",className:"input mono",style:{width:"100%"},value:j,onChange:D=>pt(D.target.value),required:!0})]}),o.jsxs("div",{children:[o.jsx("label",{className:"field-label",htmlFor:"fund-note",children:"Audit Note"}),o.jsx("input",{id:"fund-note",className:"input",style:{width:"100%"},value:Rt,onChange:D=>at(D.target.value)})]})]}),o.jsx("div",{style:{marginTop:12,display:"flex",justifyContent:"flex-end"},children:o.jsxs("button",{type:"submit",className:"btn btn-emerald",children:[o.jsx(Bm,{size:16,strokeWidth:1.5}),"Send ",BigInt(j||"0").toLocaleString()," ugnot"]})})]}),R&&o.jsxs("form",{className:"panel",onSubmit:Q,children:[o.jsxs("div",{className:"panel-header",children:[o.jsx("h2",{className:"panel-title",children:"CreateProposal"}),o.jsx("span",{className:"badge badge-navy",children:"Signer-only · Checks-Effects Reserve Lock"})]}),o.jsxs("div",{className:"form-grid",children:[o.jsxs("div",{children:[o.jsx("label",{className:"field-label",htmlFor:"prop-kind",children:"Proposal Kind"}),o.jsxs("select",{id:"prop-kind",className:"select",style:{width:"100%"},value:jt,onChange:D=>Jt(D.target.value),children:[o.jsx("option",{value:"SPEND",children:"SPEND (Reserve & Disburse ugnot)"}),o.jsx("option",{value:"PARAM_THRESHOLD",children:"PARAM_THRESHOLD (Quorum & Timelock)"}),o.jsx("option",{value:"ROTATE_SIGNER",children:"ROTATE_SIGNER (Add / Swap Constitutional Seat)"})]})]}),o.jsxs("div",{children:[o.jsxs("label",{className:"field-label",htmlFor:"prop-expiry",children:["Expiry Window (blocks from #",r.blockHeight.toString(),")"]}),o.jsx("input",{id:"prop-expiry",className:"input mono",style:{width:"100%"},value:He,onChange:D=>dn(D.target.value),required:!0})]}),o.jsxs("div",{style:{gridColumn:"1 / -1"},children:[o.jsx("label",{className:"field-label",htmlFor:"prop-title",children:"Proposal Title"}),o.jsx("input",{id:"prop-title",className:"input",style:{width:"100%"},value:Gt,onChange:D=>W(D.target.value),required:!0})]}),o.jsxs("div",{style:{gridColumn:"1 / -1"},children:[o.jsx("label",{className:"field-label",htmlFor:"prop-summary",children:"Summary / Constitutional Rationale"}),o.jsx("textarea",{id:"prop-summary",className:"textarea",rows:2,style:{width:"100%"},value:et,onChange:D=>ue(D.target.value),required:!0})]}),jt==="SPEND"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{children:[o.jsx("label",{className:"field-label",htmlFor:"prop-recip",children:"Recipient g1 Address"}),o.jsx("input",{id:"prop-recip",className:"input mono",style:{width:"100%"},value:I,onChange:D=>F(D.target.value),required:!0})]}),o.jsxs("div",{children:[o.jsx("label",{className:"field-label",htmlFor:"prop-amt",children:"Amount (ugnot)"}),o.jsx("input",{id:"prop-amt",className:"input mono",style:{width:"100%"},value:Dt,onChange:D=>Oe(D.target.value),required:!0})]})]}),jt==="PARAM_THRESHOLD"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{children:[o.jsxs("label",{className:"field-label",htmlFor:"prop-thresh",children:["New Threshold (1..",r.signers.length,")"]}),o.jsx("input",{id:"prop-thresh",className:"input mono",style:{width:"100%"},value:Ie,onChange:D=>Qt(D.target.value),required:!0})]}),o.jsxs("div",{children:[o.jsx("label",{className:"field-label",htmlFor:"prop-tl",children:"New Timelock (blocks)"}),o.jsx("input",{id:"prop-tl",className:"input mono",style:{width:"100%"},value:B,onChange:D=>X(D.target.value),required:!0})]})]}),jt==="ROTATE_SIGNER"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{children:[o.jsx("label",{className:"field-label",htmlFor:"prop-add",children:"Add Signer (optional)"}),o.jsx("input",{id:"prop-add",className:"input mono",style:{width:"100%"},value:Z,onChange:D=>St(D.target.value)})]}),o.jsxs("div",{children:[o.jsx("label",{className:"field-label",htmlFor:"prop-rem",children:"Remove Signer (optional)"}),o.jsx("input",{id:"prop-rem",className:"input mono",style:{width:"100%"},value:gt,onChange:D=>be(D.target.value)})]})]})]}),o.jsx("div",{style:{marginTop:14,display:"flex",justifyContent:"flex-end"},children:o.jsx("button",{type:"submit",className:"btn btn-primary",children:"Submit Proposal"})})]}),o.jsxs("div",{className:"two-col",children:[o.jsxs("aside",{className:"panel",children:[o.jsxs("div",{className:"panel-header",children:[o.jsxs("h2",{className:"panel-title",children:["Proposals (",r.proposals.length,")"]}),o.jsxs("span",{className:"badge mono",children:[r.threshold,"-of-",r.signers.length]})]}),o.jsx("div",{className:"proposal-list",children:[...r.proposals].reverse().map(D=>{const{count:Mt}=es(r.signers,D.approverAddrs);return o.jsxs("button",{type:"button",className:`proposal-item ${(z==null?void 0:z.id)===D.id?"selected":""}`,onClick:()=>c(D.id),children:[o.jsxs("div",{className:"proposal-item-top",children:[o.jsxs("span",{className:"mono",style:{fontSize:12,color:"var(--text-muted)"},children:["#",D.id," · ",D.kind]}),o.jsx("span",{className:Ym(D.status),children:D.status})]}),o.jsx("p",{className:"proposal-item-title",children:D.title}),o.jsxs("div",{className:"proposal-item-meta mono",children:[o.jsxs("span",{children:["Approvals: ",Mt,"/",r.threshold]}),o.jsx("span",{children:D.kind==="SPEND"?Ta(D.amountUgnot):D.kind==="PARAM_THRESHOLD"?`Thresh ${D.newThreshold}`:"Rotate Seat"})]})]},D.id)})})]}),z?o.jsxs("section",{className:"panel",style:{display:"flex",flexDirection:"column",gap:16},children:[o.jsxs("div",{className:"panel-header",style:{marginBottom:0},children:[o.jsxs("div",{children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[o.jsxs("span",{className:"mono",style:{fontSize:12,color:"var(--text-muted)"},children:["Proposal #",z.id]}),o.jsx("span",{className:"badge",children:z.kind}),o.jsx("span",{className:Ym(z.status),children:z.status})]}),o.jsx("h2",{className:"panel-title",style:{fontSize:18,marginTop:4},children:z.title})]}),z.kind==="SPEND"&&o.jsxs("div",{style:{textAlign:"right"},children:[o.jsx("div",{style:{fontSize:12,color:"var(--text-muted)"},children:"Committed Spend"}),o.jsx("div",{className:"mono",style:{fontSize:18,fontWeight:600},children:Ta(z.amountUgnot)})]})]}),o.jsx("p",{style:{margin:0,color:"var(--text-secondary)"},children:z.summary}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))",gap:12,padding:12,borderRadius:10,border:"1px solid var(--border)",backgroundColor:"var(--surface-subtle)"},children:[o.jsxs("div",{children:[o.jsx("div",{style:{fontSize:11,color:"var(--text-muted)"},children:"Proposer"}),o.jsxs("div",{className:"mono",style:{fontSize:12},children:[z.proposer.slice(0,12),"...",z.proposer.slice(-6)]})]}),z.kind==="SPEND"&&o.jsxs("div",{children:[o.jsx("div",{style:{fontSize:11,color:"var(--text-muted)"},children:"Recipient"}),o.jsxs("div",{className:"mono",style:{fontSize:12},children:[z.recipient.slice(0,12),"...",z.recipient.slice(-6)]})]}),o.jsxs("div",{children:[o.jsx("div",{style:{fontSize:11,color:"var(--text-muted)"},children:"Created / Expiry"}),o.jsxs("div",{className:"mono",style:{fontSize:12},children:["#",z.createdAtHeight.toString()," -> #",z.expiryHeight.toString()]})]}),o.jsxs("div",{children:[o.jsx("div",{style:{fontSize:11,color:"var(--text-muted)"},children:"Approval Bitmask"}),o.jsxs("div",{className:"mono",style:{fontSize:12},children:["0x",z.approvalMask.toString(16)," (",z.approvalCount,"/",r.threshold,")"]})]})]}),(()=>{const D=r.timelockBlocks>0n?r.timelockBlocks:1n,Mt=z.status==="QUEUED",gn=z.status==="EXECUTED";let ge=0n,re=D,qt=0;Mt?(ge=r.blockHeight>z.queuedHeight?r.blockHeight-z.queuedHeight:0n,ge>D&&(ge=D),re=z.executableAtHeight>r.blockHeight?z.executableAtHeight-r.blockHeight:0n,qt=Number(ge*100n/D)):gn&&(ge=D,re=0n,qt=100);const bt=Mt&&re===0n;return o.jsxs("div",{className:"timelock-box",children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap"},children:[o.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,fontWeight:600,fontSize:13},children:[o.jsx(Cv,{size:16,strokeWidth:1.5}),"Timelock Countdown Window"]}),o.jsx("span",{className:"mono",style:{fontSize:12},children:Mt?bt?`READY FOR EXECUTION (Height #${r.blockHeight.toString()} >= #${z.executableAtHeight.toString()})`:`${re.toString()} blocks remaining -> #${z.executableAtHeight.toString()}`:gn?`Executed at block #${z.resolvedHeight.toString()}`:`Armed upon reaching ${r.threshold} approvals (${r.timelockBlocks.toString()} blks)`})]}),o.jsx("div",{className:"timelock-track",children:o.jsx("div",{className:`timelock-fill ${bt||gn?"ready":""}`,style:{width:`${qt}%`}})}),o.jsxs("div",{className:"mono",style:{display:"flex",justifyContent:"space-between",fontSize:11,color:"var(--text-muted)"},children:[o.jsxs("span",{children:["Queued:"," ",z.queuedHeight>0n?`#${z.queuedHeight.toString()}`:"Pending quorum"]}),o.jsxs("span",{children:["Current: #",r.blockHeight.toString()," (",qt,"%)"]}),o.jsxs("span",{children:["Target:"," ",z.executableAtHeight>0n?`#${z.executableAtHeight.toString()}`:`+${r.timelockBlocks.toString()} blks`]})]})]})})(),o.jsxs("div",{children:[o.jsxs("h3",{style:{margin:"0 0 8px",fontSize:14,fontWeight:600},children:["Signer Quorum Approval Matrix (",r.threshold,"-of-",r.signers.length,")"]}),o.jsx("div",{className:"matrix-table-wrap",children:o.jsxs("table",{className:"matrix-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Slot"}),o.jsx("th",{children:"Constitutional Signer"}),o.jsx("th",{children:"Bitmask"}),o.jsx("th",{children:"Vote State"})]})}),o.jsx("tbody",{children:r.signers.map((D,Mt)=>{const gn=z.approverAddrs.includes(D),ge=D===g.address;return o.jsxs("tr",{children:[o.jsxs("td",{className:"mono",children:["#",Mt]}),o.jsxs("td",{className:"mono",children:[D,ge&&o.jsx("span",{className:"badge badge-navy",style:{marginLeft:8},children:"Active EOA"})]}),o.jsxs("td",{className:"mono",children:["1<<",Mt]}),o.jsx("td",{children:gn?o.jsx("span",{className:"badge badge-emerald",children:"APPROVED"}):o.jsx("span",{className:"badge",children:"AWAITING"})})]},D)})})]})})]}),z.vetoReason&&o.jsx("div",{className:"banner banner-err",style:{marginBottom:0},children:o.jsxs("span",{children:["Guardian Veto Reason: ",o.jsx("strong",{className:"mono",children:z.vetoReason})]})}),o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10,paddingTop:8,borderTop:"1px solid var(--border)"},children:[o.jsxs("div",{className:"actions-row",children:[o.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>q(z.id),disabled:z.status!=="PENDING"&&z.status!=="QUEUED",children:[o.jsx(qm,{size:16,strokeWidth:1.5}),"ApproveProposal"]}),o.jsxs("button",{type:"button",className:"btn",onClick:()=>O(z.id),disabled:z.status!=="PENDING"&&z.status!=="QUEUED",children:[o.jsx(Iv,{size:16,strokeWidth:1.5}),"RevokeApproval"]}),o.jsxs("button",{type:"button",className:"btn btn-emerald",onClick:()=>w(z.id),disabled:z.status!=="QUEUED",children:[o.jsx(qm,{size:16,strokeWidth:1.5}),"ExecuteAfterTimelock"]}),o.jsxs("button",{type:"button",className:"btn",onClick:()=>T(z.id),disabled:z.status!=="PENDING"&&z.status!=="QUEUED",children:[o.jsx(xv,{size:16,strokeWidth:1.5}),"ExpireProposal"]})]}),(z.status==="PENDING"||z.status==="QUEUED")&&o.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[o.jsx("input",{className:"input",style:{flex:1,minWidth:220},value:v,onChange:D=>_(D.target.value),"aria-label":"Guardian Veto Reason",placeholder:"Guardian veto attestation reason..."}),o.jsxs("button",{type:"button",className:"btn btn-danger",onClick:()=>H(z.id,v),children:[o.jsx(Lv,{size:16,strokeWidth:1.5}),"GuardianVeto"]})]})]})]}):o.jsx("section",{className:"panel",children:"No proposal selected."})]})]})};function Ea(r,g){const h=[],c=/(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|_[^_]+_)/g;let d=0,p,U=0;for(;(p=c.exec(r))!==null;){p.index>d&&h.push(r.slice(d,p.index));const q=p[0];if(q.startsWith("[")){const O=/^\[([^\]]+)\]\(([^)]+)\)$/.exec(q);if(O){const[,w,H]=O,T=H.replace(/^\/r\/[^:]+:?/,"").replace(/^:/,"").replace(/^\/+/,"");h.push(o.jsx("button",{type:"button",className:"gnoweb-link",onClick:()=>g(T),children:w},U++))}}else q.startsWith("`")?h.push(o.jsx("code",{children:q.slice(1,-1)},U++)):q.startsWith("**")?h.push(o.jsx("strong",{children:q.slice(2,-2)},U++)):q.startsWith("_")&&h.push(o.jsx("em",{children:q.slice(1,-1)},U++));d=c.lastIndex}return d<r.length&&h.push(r.slice(d)),h}function Lm(r){return r.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(g=>g.trim())}const dy=({markdown:r,onNavigateRoute:g})=>{const h=r.split(`
`),c=[];let d=0,p=0;for(;d<h.length;){const U=h[d].trimEnd();if(U.trim()===""){d++;continue}if(U.startsWith("# ")){c.push(o.jsx("h1",{children:Ea(U.slice(2),g)},p++)),d++;continue}if(U.startsWith("## ")){c.push(o.jsx("h2",{children:Ea(U.slice(3),g)},p++)),d++;continue}if(U.trim().startsWith("|")&&d+1<h.length&&h[d+1].includes("---")){const q=Lm(U);d+=2;const O=[];for(;d<h.length&&h[d].trim().startsWith("|");)O.push(Lm(h[d])),d++;c.push(o.jsx("div",{className:"gnoweb-table-wrap",children:o.jsxs("table",{className:"gnoweb-table",children:[o.jsx("thead",{children:o.jsx("tr",{children:q.map((w,H)=>o.jsx("th",{children:Ea(w,g)},H))})}),o.jsx("tbody",{children:O.map((w,H)=>o.jsx("tr",{children:w.map((T,R)=>o.jsx("td",{children:Ea(T,g)},R))},H))})]})},p++));continue}if(U.startsWith("- ")||/^\d+\.\s/.test(U)){const q=[],O=/^\d+\.\s/.test(U);for(;d<h.length&&(O?/^\d+\.\s/.test(h[d]):h[d].startsWith("- "));)q.push(h[d].replace(/^(-|\d+\.)\s+/,"")),d++;const w=O?"ol":"ul";c.push(o.jsx(w,{className:"gnoweb-list",children:q.map((H,T)=>o.jsx("li",{children:Ea(H,g)},T))},p++));continue}c.push(o.jsx("p",{children:Ea(U,g)},p++)),d++}return o.jsx("div",{className:"gnoweb-markdown",children:c})},gy=({state:r,route:g,onChangeRoute:h})=>{const c=oy(r,g),d=[{label:":home",value:""},...r.proposals.slice(0,3).map(p=>({label:`:proposal/${p.id}`,value:`proposal/${p.id}`})),{label:":signers",value:"signers"},{label:":audit",value:"audit"},{label:":safety",value:"safety"}];return o.jsxs("div",{className:"gnoweb-browser",children:[o.jsxs("div",{className:"gnoweb-toolbar",children:[o.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,fontWeight:600,fontSize:13},children:[o.jsx(Km,{size:16,strokeWidth:1.5}),"gnoweb Render(path)"]}),o.jsx("input",{className:"input mono",style:{flex:1,minWidth:220},value:g,onChange:p=>h(p.target.value),"aria-label":"gnoweb Render path",placeholder:"proposal/1, signers, audit, safety"}),o.jsx("div",{className:"actions-row",children:d.map(p=>o.jsx("button",{type:"button",className:`btn btn-sm mono ${g===p.value?"btn-primary":""}`,onClick:()=>h(p.value),children:p.label},p.label))})]}),o.jsx(dy,{markdown:c,onNavigateRoute:h})]})},Xm=[{id:"coderealm_mitm",title:"1. CodeRealm MITM OriginSend Spoofing",invariant:"cur.Previous().IsUserCall()",description:"An attacker deploys a malicious realm gno.land/r/evil/mitm that wraps FundTreasury or CreateProposal to spoof OriginSend or signer identity.",run:r=>{const g=xt[5];return ns(r,{...g,originSendUgnot:1000000n},"MITM attempt"),"UNEXPECTED PASS"}},{id:"early_timelock",title:"2. Early Execution 1 Block Before Timelock",invariant:"runtime.ChainHeight() >= ExecutableAtHeight",description:"A queued proposal with 25-block timelock is executed at +24 blocks before ExecutableAtHeight matures.",run:()=>{const r=xt[0].address,g=xt[1].address,h=xt[3].address,c=xt[4].address;let d=Lc("onyx-1",1000n);return d=Xc(d,{address:r,isUserCall:!0},`${r},${g}`,2,25n,h),d=ns(d,{address:r,isUserCall:!0,originSendUgnot:2000000n},"seed").state,d=zl(d,{address:r,isUserCall:!0},{kind:"SPEND",title:"Early Exec Check",summary:"Attempt early payout",recipientStr:c,amountUgnot:500000n,expiryHeight:1500n}).state,d=_l(d,{address:r,isUserCall:!0},1),d=_l(d,{address:g,isUserCall:!0},1),d=Fc(d,24n),e0(d,{address:r,isUserCall:!0},1),"UNEXPECTED PASS"}},{id:"double_approval",title:"3. Signer Double-Approval Replay",invariant:"!hasSignerApproved(p, caller)",description:"A single signer attempts to cast 2 approvals on the same proposal to satisfy a 2-of-3 quorum unilaterally.",run:r=>{const g=xt[1];return _l(r,g,2),"UNEXPECTED PASS"}},{id:"brick_rotation",title:"4. Signer Removal Bricking Threshold (3 > 2)",invariant:"1 <= threshold <= len(nextSigners)",description:"In a 3-of-3 configuration, a proposer attempts ROTATE_SIGNER removing a signer without replacement, which would permanently brick governance.",run:()=>{const r=xt[0].address,g=xt[1].address,h=xt[2].address,c=xt[3].address;let d=Lc("onyx-1",1000n);return d=Xc(d,{address:r,isUserCall:!0},`${r},${g},${h}`,3,10n,c),zl(d,{address:r,isUserCall:!0},{kind:"ROTATE_SIGNER",title:"Brick Council",summary:"Drop signer below threshold",removeSignerStr:h,expiryHeight:1500n}),"UNEXPECTED PASS"}},{id:"reserve_oversubscribe",title:"5. Concurrent SPEND Reserve Oversubscription",invariant:"amountUgnot <= availableUgnot",description:"A signer submits a new SPEND proposal requesting more ugnot than remains in availableUgnot after earlier proposals committed reserves.",run:r=>{const g=xt[0],h=xt[4].address;return zl(r,g,{kind:"SPEND",title:"Oversubscribe Treasury",summary:"Request exceeds availableUgnot",recipientStr:h,amountUgnot:r.availableUgnot+1n,expiryHeight:r.blockHeight+500n}),"UNEXPECTED PASS"}},{id:"unauthorized_veto",title:"6. Non-Guardian Signer Attempting GuardianVeto",invariant:"caller == guardian",description:"An ordinary multisig signer attempts to hijack GuardianVeto to cancel a queued proposal.",run:r=>{const g=xt[0];return $c(r,g,1,"Signer impersonating guardian"),"UNEXPECTED PASS"}}],my=({state:r})=>{const[g,h]=ft.useState({}),c=p=>{try{const U=p.run(r);h(q=>({...q,[p.id]:{executed:!0,aborted:!1,message:U}}))}catch(U){const q=U instanceof Rl?`panic("${U.message}")`:U instanceof Error?U.message:String(U);h(O=>({...O,[p.id]:{executed:!0,aborted:!0,message:q}}))}},d=()=>{for(const p of Xm)c(p)};return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[o.jsxs("div",{className:"panel",style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"panel-title",children:[o.jsx(Jm,{size:16,strokeWidth:1.5}),"Adversarial Safety Lab (6 Threat Vectors)"]}),o.jsx("p",{style:{margin:"4px 0 0",fontSize:13,color:"var(--text-secondary)"},children:"Execute live adversarial state transitions against the QuorumForge TS/Gno engine to verify deterministic GnoVM panic aborts."})]}),o.jsxs("button",{type:"button",className:"btn btn-primary",onClick:d,children:[o.jsx(wm,{size:16,strokeWidth:1.5}),"Run All 6 Vectors"]})]}),o.jsx("div",{className:"attack-grid",children:Xm.map(p=>{const U=g[p.id];return o.jsxs("article",{className:"panel",style:{display:"flex",flexDirection:"column",gap:10},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8},children:[o.jsx("h3",{style:{margin:0,fontSize:14,fontWeight:600},children:p.title}),o.jsx("span",{className:"badge mono",children:p.invariant})]}),o.jsx("p",{style:{margin:0,fontSize:13,color:"var(--text-secondary)"},children:p.description}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginTop:"auto"},children:[o.jsxs("button",{type:"button",className:"btn btn-sm",onClick:()=>c(p),children:[o.jsx(wm,{size:14,strokeWidth:1.5}),"Simulate Attack"]}),U&&o.jsxs("span",{className:`badge mono ${U.aborted?"badge-emerald":"badge-danger"}`,children:[o.jsx(Zv,{size:14,strokeWidth:1.5}),U.aborted?`BLOCKED: ${U.message}`:U.message]})]})]},p.id)})})]})},hy=`module = "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge"
gno = "0.9"
`,py=`package quorumforge

import "strconv"

const (
	DenomUgnot              = "ugnot"
	MaxSigners              = 16
	MaxTitleLen             = 96
	MaxSummaryLen           = 512
	MaxNoteLen              = 280
	MinTimelockBlocks int64 = 1
	MaxTimelockBlocks int64 = 1000000
	MaxInt64          int64 = 1<<63 - 1
)

type ProposalKind string

const (
	KindSpend          ProposalKind = "SPEND"
	KindParamThreshold ProposalKind = "PARAM_THRESHOLD"
	KindRotateSigner   ProposalKind = "ROTATE_SIGNER"
)

type ProposalStatus string

const (
	StatusPending  ProposalStatus = "PENDING"
	StatusQueued   ProposalStatus = "QUEUED"
	StatusExecuted ProposalStatus = "EXECUTED"
	StatusVetoed   ProposalStatus = "VETOED"
	StatusExpired  ProposalStatus = "EXPIRED"
)

type Proposal struct {
	ID                 uint64
	Kind               ProposalKind
	Title              string
	Summary            string
	Proposer           address
	Recipient          address
	AmountUgnot        int64
	NewThreshold       int
	NewTimelockBlocks  int64
	AddSigner          address
	RemoveSigner       address
	Status             ProposalStatus
	ApprovalMask       uint64
	ApprovalCount      int
	CreatedAtHeight    int64
	QueuedHeight       int64
	ExecutableAtHeight int64
	ExpiryHeight       int64
	ResolvedHeight     int64
	VetoReason         string
	ApproverAddrs      []address
}

type AuditEntry struct {
	Seq         uint64
	Height      int64
	Action      string
	ProposalID  uint64
	Actor       address
	AmountUgnot int64
	Note        string
	PrevDigest  string
	Digest      string
}

// GovernanceView is an immutable value-copied snapshot of quorum configuration.
type GovernanceView struct {
	Initialized    bool
	Signers        []address
	SignerCount    int
	Threshold      int
	TimelockBlocks int64
	Guardian       address
}

// ProposalView is an immutable value-copied snapshot of a governance proposal.
type ProposalView struct {
	ID                 uint64
	Kind               ProposalKind
	Title              string
	Summary            string
	Proposer           address
	Recipient          address
	AmountUgnot        int64
	NewThreshold       int
	NewTimelockBlocks  int64
	AddSigner          address
	RemoveSigner       address
	Status             ProposalStatus
	ApprovalMask       uint64
	ApprovalCount      int
	ActiveApprovals    int
	CreatedAtHeight    int64
	QueuedHeight       int64
	ExecutableAtHeight int64
	ExpiryHeight       int64
	ResolvedHeight     int64
	VetoReason         string
}

// TreasuryStats is an immutable aggregate snapshot of realm accounting and audit state.
type TreasuryStats struct {
	ChainID           string
	BlockHeight       int64
	Initialized       bool
	SignerCount       int
	Threshold         int
	TimelockBlocks    int64
	ProposalCount     int
	AuditCount        int
	AvailableUgnot    int64
	CommittedUgnot    int64
	TotalFundedUgnot  int64
	TotalExecutedUgnot int64
	LatestAuditDigest string
}

func padUint64Key(id uint64) string {
	raw := strconv.FormatUint(id, 10)
	if len(raw) >= 20 {
		return raw
	}
	zeros := "00000000000000000000"
	return zeros[:20-len(raw)] + raw
}

func safeAddInt64(a, b int64) int64 {
	if a < 0 || b < 0 {
		panic("negative ugnot amount not permitted")
	}
	if a > MaxInt64-b {
		panic("int64 overflow in ugnot accounting")
	}
	return a + b
}

func safeSubInt64(a, b int64) int64 {
	if b < 0 || a < b {
		panic("int64 underflow in ugnot accounting")
	}
	return a - b
}

func require(cond bool, msg string) {
	if !cond {
		panic(msg)
	}
}
`,vy=`package quorumforge

import (
	"chain"
	"chain/banker"
	"chain/runtime"
	"chain/runtime/unsafe"
	"crypto/sha256"
	"encoding/hex"
	"strconv"
	"strings"

	"gno.land/p/nt/avl/v0"
	"gno.land/p/nt/seqid/v0"
	"gno.land/p/nt/ufmt/v0"
)

const genesisAuditDigest = "0000000000000000000000000000000000000000000000000000000000000000"

var (
	govInitialized     bool
	signers            []address
	threshold          int
	timelockBlocks     int64
	guardian           address
	proposalsByID      *avl.Tree // key: padUint64Key(id) -> *Proposal
	auditsBySeq        *avl.Tree // key: padUint64Key(seq) -> *AuditEntry
	nextProposalSeq    seqid.ID
	nextAuditSeq       seqid.ID
	latestAuditDigest  string
	availableUgnot     int64
	committedUgnot     int64
	totalFundedUgnot   int64
	totalExecutedUgnot int64
)

func init() {
	proposalsByID = avl.NewTree()
	auditsBySeq = avl.NewTree()
	latestAuditDigest = genesisAuditDigest
}

// InitGovernance initializes the constitutional M-of-N signer set, quorum threshold,
// timelock duration in blocks, and optional neutral Guardian Veto address.
// Can only be called once by an EOA.
func InitGovernance(
	cur realm,
	signersCSV string,
	initThreshold int,
	initTimelockBlocks int64,
	guardianStr string,
) {
	require(cur.Previous().IsUserCall(), "InitGovernance must be called directly by an EOA (maketx call)")
	require(!govInitialized, "governance already initialized")

	caller := cur.Previous().Address()
	require(caller.IsValid(), "invalid caller address")

	rawSigners := strings.Split(signersCSV, ",")
	require(len(rawSigners) >= 1 && len(rawSigners) <= MaxSigners, "signers count must be 1..16")

	parsed := make([]address, 0, len(rawSigners))
	seen := make(map[string]bool)
	for _, raw := range rawSigners {
		clean := strings.TrimSpace(raw)
		addr := address(clean)
		require(addr.IsValid(), "invalid signer address")
		require(!seen[addr.String()], "duplicate signer address")
		seen[addr.String()] = true
		parsed = append(parsed, addr)
	}

	require(initThreshold >= 1 && initThreshold <= len(parsed), "threshold must satisfy 1 <= threshold <= len(signers)")
	require(
		initTimelockBlocks >= MinTimelockBlocks && initTimelockBlocks <= MaxTimelockBlocks,
		"timelockBlocks out of bounds",
	)

	var guardAddr address
	cleanGuardian := strings.TrimSpace(guardianStr)
	if cleanGuardian != "" {
		guardAddr = address(cleanGuardian)
		require(guardAddr.IsValid(), "invalid guardian address")
		require(!seen[guardAddr.String()], "guardian must be distinct from signers")
	}

	govInitialized = true
	signers = parsed
	threshold = initThreshold
	timelockBlocks = initTimelockBlocks
	guardian = guardAddr

	appendAudit(
		"GOV_INITIALIZED",
		0,
		caller,
		0,
		ufmt.Sprintf("%d-of-%d timelock=%d", initThreshold, len(parsed), initTimelockBlocks),
	)
	chain.Emit(
		"GovernanceInitialized",
		"caller", caller.String(),
		"threshold", strconv.Itoa(initThreshold),
		"signer_count", strconv.Itoa(len(parsed)),
		"timelock_blocks", strconv.FormatInt(initTimelockBlocks, 10),
		"guardian", guardAddr.String(),
	)
}

// FundTreasury deposits ugnot into the realm's available reserve pool.
// Enforces EOA OriginSend boundary before accepting funds.
func FundTreasury(cur realm, note string) int64 {
	require(cur.Previous().IsUserCall(), "FundTreasury must be called directly by an EOA (maketx call)")
	require(govInitialized, "governance not initialized")

	caller := cur.Previous().Address()
	require(caller.IsValid(), "invalid caller address")

	cleanNote := strings.TrimSpace(note)
	require(len(cleanNote) <= MaxNoteLen, "note must be <= 280 chars")
	if cleanNote == "" {
		cleanNote = "treasury deposit"
	}

	sent := unsafe.OriginSend()
	amount := sent.AmountOf(DenomUgnot)
	require(amount > 0, "FundTreasury requires positive ugnot attachment")

	availableUgnot = safeAddInt64(availableUgnot, amount)
	totalFundedUgnot = safeAddInt64(totalFundedUgnot, amount)

	appendAudit("TREASURY_FUNDED", 0, caller, amount, cleanNote)
	chain.Emit(
		"TreasuryFunded",
		"funder", caller.String(),
		"amount_ugnot", strconv.FormatInt(amount, 10),
		"available_ugnot", strconv.FormatInt(availableUgnot, 10),
	)
	return availableUgnot
}

// CreateProposal submits a governance proposal (SPEND, PARAM_THRESHOLD, or ROTATE_SIGNER).
// Only active signers may propose. SPEND proposals immediately commit funds from availableUgnot
// so concurrent proposals can never oversubscribe treasury reserves.
func CreateProposal(
	cur realm,
	kindStr string,
	title string,
	summary string,
	recipientStr string,
	amountUgnot int64,
	newThreshold int,
	newTimelockBlocks int64,
	addSignerStr string,
	removeSignerStr string,
	expiryHeight int64,
) uint64 {
	require(cur.Previous().IsUserCall(), "CreateProposal must be called directly by an EOA (maketx call)")
	require(govInitialized, "governance not initialized")

	proposer := cur.Previous().Address()
	require(isActiveSigner(proposer), "only active signer can create proposal")

	cleanTitle := strings.TrimSpace(title)
	cleanSummary := strings.TrimSpace(summary)
	require(len(cleanTitle) >= 3 && len(cleanTitle) <= MaxTitleLen, "title must be 3..96 chars")
	require(len(cleanSummary) >= 5 && len(cleanSummary) <= MaxSummaryLen, "summary must be 5..512 chars")

	curHeight := runtime.ChainHeight()
	require(expiryHeight > curHeight+timelockBlocks, "expiryHeight must exceed current height + timelockBlocks")

	kind := ProposalKind(strings.TrimSpace(kindStr))
	var recipient address
	var addSigner address
	var removeSigner address

	switch kind {
	case KindSpend:
		recipient = address(strings.TrimSpace(recipientStr))
		require(recipient.IsValid(), "SPEND requires valid recipient address")
		require(amountUgnot > 0, "SPEND amountUgnot must be positive")
		require(amountUgnot <= availableUgnot, "insufficient available treasury for spend commitment")
	case KindParamThreshold:
		require(
			newThreshold >= 1 && newThreshold <= len(signers),
			"PARAM_THRESHOLD requires 1 <= newThreshold <= len(signers)",
		)
		require(
			newTimelockBlocks >= MinTimelockBlocks && newTimelockBlocks <= MaxTimelockBlocks,
			"PARAM_THRESHOLD timelock out of bounds",
		)
	case KindRotateSigner:
		cleanAdd := strings.TrimSpace(addSignerStr)
		cleanRem := strings.TrimSpace(removeSignerStr)
		require(cleanAdd != "" || cleanRem != "", "ROTATE_SIGNER requires addSigner and/or removeSigner")

		if cleanAdd != "" {
			addSigner = address(cleanAdd)
			require(addSigner.IsValid(), "invalid addSigner address")
			require(!isActiveSigner(addSigner), "addSigner is already an active signer")
			if guardian != "" {
				require(addSigner != guardian, "guardian cannot be added as signer")
			}
		}
		if cleanRem != "" {
			removeSigner = address(cleanRem)
			require(removeSigner.IsValid(), "invalid removeSigner address")
			require(isActiveSigner(removeSigner), "removeSigner is not an active signer")
		}
		if addSigner != "" && removeSigner != "" {
			require(addSigner != removeSigner, "addSigner and removeSigner must differ")
		}
		validateSignerRotationInvariant(addSigner, removeSigner, threshold)
	default:
		panic("unsupported proposal kind: must be SPEND, PARAM_THRESHOLD, or ROTATE_SIGNER")
	}

	// Checks-Effects: commit SPEND funds from available -> committed immediately.
	if kind == KindSpend {
		availableUgnot = safeSubInt64(availableUgnot, amountUgnot)
		committedUgnot = safeAddInt64(committedUgnot, amountUgnot)
	}

	propID := uint64(nextProposalSeq.Next())
	p := &Proposal{
		ID:                propID,
		Kind:              kind,
		Title:             cleanTitle,
		Summary:           cleanSummary,
		Proposer:          proposer,
		Recipient:         recipient,
		AmountUgnot:       amountUgnot,
		NewThreshold:      newThreshold,
		NewTimelockBlocks: newTimelockBlocks,
		AddSigner:         addSigner,
		RemoveSigner:      removeSigner,
		Status:            StatusPending,
		CreatedAtHeight:   curHeight,
		ExpiryHeight:      expiryHeight,
		ApproverAddrs:     make([]address, 0, len(signers)),
	}

	// Proposer counts as first approval automatically? No — keep approvals explicit
	// so every signer explicitly signs via ApproveProposal (including 1-of-N or M-of-N clarity).
	proposalsByID.Set(padUint64Key(propID), p)

	appendAudit("PROPOSAL_CREATED", propID, proposer, amountUgnot, string(kind)+": "+cleanTitle)
	chain.Emit(
		"ProposalCreated",
		"proposal_id", strconv.FormatUint(propID, 10),
		"kind", string(kind),
		"proposer", proposer.String(),
		"amount_ugnot", strconv.FormatInt(amountUgnot, 10),
		"expiry_height", strconv.FormatInt(expiryHeight, 10),
	)
	return propID
}

// ApproveProposal records an active signer's approval on a PENDING or QUEUED proposal.
// Transitions PENDING -> QUEUED once active approvals reach threshold, arming the timelock countdown.
func ApproveProposal(cur realm, proposalID uint64) {
	require(cur.Previous().IsUserCall(), "ApproveProposal must be called directly by an EOA")
	require(govInitialized, "governance not initialized")

	caller := cur.Previous().Address()
	require(isActiveSigner(caller), "only active signer can approve proposal")

	p := mustGetProposal(proposalID)
	require(p.Status == StatusPending || p.Status == StatusQueued, "proposal is not open for approval")

	curHeight := runtime.ChainHeight()
	require(curHeight < p.ExpiryHeight, "proposal has expired")
	require(!hasSignerApproved(p, caller), "signer already approved this proposal")

	p.ApproverAddrs = append(p.ApproverAddrs, caller)
	recomputeApprovals(p)

	if p.Status == StatusPending && p.ApprovalCount >= threshold {
		p.Status = StatusQueued
		p.QueuedHeight = curHeight
		p.ExecutableAtHeight = safeAddInt64(curHeight, timelockBlocks)
	}

	appendAudit(
		"PROPOSAL_APPROVED",
		proposalID,
		caller,
		0,
		ufmt.Sprintf("approvals=%d/%d status=%s", p.ApprovalCount, threshold, string(p.Status)),
	)
	chain.Emit(
		"ProposalApproved",
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"signer", caller.String(),
		"approval_count", strconv.Itoa(p.ApprovalCount),
		"status", string(p.Status),
		"executable_at", strconv.FormatInt(p.ExecutableAtHeight, 10),
	)
}

// RevokeApproval allows an active signer to withdraw their approval before execution.
// If active approvals drop below threshold while QUEUED, the proposal demotes back to PENDING
// and resets its timelock countdown.
func RevokeApproval(cur realm, proposalID uint64) {
	require(cur.Previous().IsUserCall(), "RevokeApproval must be called directly by an EOA")
	require(govInitialized, "governance not initialized")

	caller := cur.Previous().Address()
	require(isActiveSigner(caller), "only active signer can revoke approval")

	p := mustGetProposal(proposalID)
	require(p.Status == StatusPending || p.Status == StatusQueued, "cannot revoke approval on terminal proposal")
	require(hasSignerApproved(p, caller), "signer has not approved this proposal")

	filtered := make([]address, 0, len(p.ApproverAddrs))
	for _, a := range p.ApproverAddrs {
		if a != caller {
			filtered = append(filtered, a)
		}
	}
	p.ApproverAddrs = filtered
	recomputeApprovals(p)

	if p.Status == StatusQueued && p.ApprovalCount < threshold {
		p.Status = StatusPending
		p.QueuedHeight = 0
		p.ExecutableAtHeight = 0
	}

	appendAudit(
		"APPROVAL_REVOKED",
		proposalID,
		caller,
		0,
		ufmt.Sprintf("approvals=%d/%d status=%s", p.ApprovalCount, threshold, string(p.Status)),
	)
	chain.Emit(
		"ApprovalRevoked",
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"signer", caller.String(),
		"approval_count", strconv.Itoa(p.ApprovalCount),
		"status", string(p.Status),
	)
}

// ExecuteAfterTimelock executes a QUEUED proposal once runtime.ChainHeight() >= ExecutableAtHeight
// and before ExpiryHeight. Re-verifies active quorum and invariants at execution time.
func ExecuteAfterTimelock(cur realm, proposalID uint64) {
	require(cur.Previous().IsUserCall(), "ExecuteAfterTimelock must be called directly by an EOA")
	require(govInitialized, "governance not initialized")

	caller := cur.Previous().Address()
	require(caller.IsValid(), "invalid caller address")

	p := mustGetProposal(proposalID)
	require(p.Status == StatusQueued, "proposal must be QUEUED to execute")

	curHeight := runtime.ChainHeight()
	require(curHeight >= p.ExecutableAtHeight, "timelock height not yet reached")
	require(curHeight < p.ExpiryHeight, "proposal expired before execution")

	// Recompute against current active signer set so rotated-out signers' votes cannot count.
	recomputeApprovals(p)
	require(p.ApprovalCount >= threshold, "active signer approvals below threshold")

	// Mark EXECUTED and update state before external banker send (Checks-Effects-Interactions).
	p.Status = StatusExecuted
	p.ResolvedHeight = curHeight

	switch p.Kind {
	case KindSpend:
		amt := p.AmountUgnot
		require(amt > 0 && amt <= committedUgnot, "insufficient committed treasury balance")
		committedUgnot = safeSubInt64(committedUgnot, amt)
		totalExecutedUgnot = safeAddInt64(totalExecutedUgnot, amt)

		appendAudit("PROPOSAL_EXECUTED", proposalID, caller, amt, "SPEND -> "+p.Recipient.String())

		realmAddr := cur.Address()
		banker_ := banker.NewBanker(banker.BankerTypeRealmSend, cur)
		require(banker_.GetCoin(realmAddr, DenomUgnot) >= amt, "realm treasury deficit")
		banker_.SendCoins(realmAddr, p.Recipient, chain.NewCoins(chain.NewCoin(DenomUgnot, amt)))

		chain.Emit(
			"ProposalExecuted",
			"proposal_id", strconv.FormatUint(proposalID, 10),
			"kind", string(p.Kind),
			"recipient", p.Recipient.String(),
			"amount_ugnot", strconv.FormatInt(amt, 10),
		)

	case KindParamThreshold:
		require(
			p.NewThreshold >= 1 && p.NewThreshold <= len(signers),
			"newThreshold violates 1 <= threshold <= len(signers)",
		)
		require(
			p.NewTimelockBlocks >= MinTimelockBlocks && p.NewTimelockBlocks <= MaxTimelockBlocks,
			"newTimelockBlocks out of bounds",
		)
		threshold = p.NewThreshold
		timelockBlocks = p.NewTimelockBlocks

		appendAudit(
			"PROPOSAL_EXECUTED",
			proposalID,
			caller,
			0,
			ufmt.Sprintf("PARAM_THRESHOLD=%d timelock=%d", threshold, timelockBlocks),
		)
		chain.Emit(
			"ProposalExecuted",
			"proposal_id", strconv.FormatUint(proposalID, 10),
			"kind", string(p.Kind),
			"threshold", strconv.Itoa(threshold),
			"timelock_blocks", strconv.FormatInt(timelockBlocks, 10),
		)

	case KindRotateSigner:
		if p.AddSigner != "" {
			require(!isActiveSigner(p.AddSigner), "addSigner already active at execution")
			if guardian != "" {
				require(p.AddSigner != guardian, "guardian cannot become signer")
			}
		}
		if p.RemoveSigner != "" {
			require(isActiveSigner(p.RemoveSigner), "removeSigner no longer active at execution")
		}
		validateSignerRotationInvariant(p.AddSigner, p.RemoveSigner, threshold)

		nextSigners := make([]address, 0, len(signers)+1)
		for _, s := range signers {
			if p.RemoveSigner != "" && s == p.RemoveSigner {
				continue
			}
			nextSigners = append(nextSigners, s)
		}
		if p.AddSigner != "" {
			nextSigners = append(nextSigners, p.AddSigner)
		}
		signers = nextSigners

		appendAudit(
			"PROPOSAL_EXECUTED",
			proposalID,
			caller,
			0,
			ufmt.Sprintf("ROTATE_SIGNER signers=%d threshold=%d", len(signers), threshold),
		)
		chain.Emit(
			"ProposalExecuted",
			"proposal_id", strconv.FormatUint(proposalID, 10),
			"kind", string(p.Kind),
			"signer_count", strconv.Itoa(len(signers)),
			"threshold", strconv.Itoa(threshold),
		)
	}
}

// GuardianVeto allows the designated constitutional Guardian to veto a PENDING or QUEUED
// proposal, cleanly uncommitting any reserved SPEND funds back to availableUgnot.
func GuardianVeto(cur realm, proposalID uint64, reason string) {
	require(cur.Previous().IsUserCall(), "GuardianVeto must be called directly by an EOA")
	require(govInitialized, "governance not initialized")
	require(guardian != "", "no guardian configured")

	caller := cur.Previous().Address()
	require(caller == guardian, "only designated guardian can veto proposal")

	p := mustGetProposal(proposalID)
	require(p.Status == StatusPending || p.Status == StatusQueued, "cannot veto terminal proposal")

	cleanReason := strings.TrimSpace(reason)
	require(len(cleanReason) >= 4 && len(cleanReason) <= MaxNoteLen, "veto reason must be 4..280 chars")

	p.Status = StatusVetoed
	p.VetoReason = cleanReason
	p.ResolvedHeight = runtime.ChainHeight()

	if p.Kind == KindSpend {
		committedUgnot = safeSubInt64(committedUgnot, p.AmountUgnot)
		availableUgnot = safeAddInt64(availableUgnot, p.AmountUgnot)
	}

	appendAudit("PROPOSAL_VETOED", proposalID, caller, p.AmountUgnot, cleanReason)
	chain.Emit(
		"ProposalVetoed",
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"guardian", caller.String(),
		"uncommitted_ugnot", strconv.FormatInt(p.AmountUgnot, 10),
		"reason", cleanReason,
	)
}

// ExpireProposal marks a stale PENDING or QUEUED proposal as EXPIRED once
// runtime.ChainHeight() >= ExpiryHeight, returning committed SPEND reserves to availableUgnot.
func ExpireProposal(cur realm, proposalID uint64) {
	require(cur.Previous().IsUserCall(), "ExpireProposal must be called directly by an EOA")
	require(govInitialized, "governance not initialized")

	caller := cur.Previous().Address()
	p := mustGetProposal(proposalID)
	require(p.Status == StatusPending || p.Status == StatusQueued, "proposal is already terminal")

	curHeight := runtime.ChainHeight()
	require(curHeight >= p.ExpiryHeight, "proposal has not reached expiryHeight")

	p.Status = StatusExpired
	p.ResolvedHeight = curHeight

	if p.Kind == KindSpend {
		committedUgnot = safeSubInt64(committedUgnot, p.AmountUgnot)
		availableUgnot = safeAddInt64(availableUgnot, p.AmountUgnot)
	}

	appendAudit("PROPOSAL_EXPIRED", proposalID, caller, p.AmountUgnot, "expired and uncommitted funds")
	chain.Emit(
		"ProposalExpired",
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"actor", caller.String(),
		"uncommitted_ugnot", strconv.FormatInt(p.AmountUgnot, 10),
	)
}

// GetGovernanceConfig returns a defensive value-copied snapshot of quorum configuration.
func GetGovernanceConfig() GovernanceView {
	copied := make([]address, len(signers))
	copy(copied, signers)
	return GovernanceView{
		Initialized:    govInitialized,
		Signers:        copied,
		SignerCount:    len(copied),
		Threshold:      threshold,
		TimelockBlocks: timelockBlocks,
		Guardian:       guardian,
	}
}

// GetProposalView returns a defensive value-copied snapshot of a proposal.
func GetProposalView(proposalID uint64) ProposalView {
	p := mustGetProposal(proposalID)
	_, activeCount := computeApprovalMaskAndCount(p)
	return ProposalView{
		ID:                 p.ID,
		Kind:               p.Kind,
		Title:              p.Title,
		Summary:            p.Summary,
		Proposer:           p.Proposer,
		Recipient:          p.Recipient,
		AmountUgnot:        p.AmountUgnot,
		NewThreshold:       p.NewThreshold,
		NewTimelockBlocks:  p.NewTimelockBlocks,
		AddSigner:          p.AddSigner,
		RemoveSigner:       p.RemoveSigner,
		Status:             p.Status,
		ApprovalMask:       p.ApprovalMask,
		ApprovalCount:      p.ApprovalCount,
		ActiveApprovals:    activeCount,
		CreatedAtHeight:    p.CreatedAtHeight,
		QueuedHeight:       p.QueuedHeight,
		ExecutableAtHeight: p.ExecutableAtHeight,
		ExpiryHeight:       p.ExpiryHeight,
		ResolvedHeight:     p.ResolvedHeight,
		VetoReason:         p.VetoReason,
	}
}

// GetTreasuryStats returns a defensive value-copied accounting snapshot.
func GetTreasuryStats() TreasuryStats {
	return TreasuryStats{
		ChainID:            runtime.ChainID(),
		BlockHeight:        runtime.ChainHeight(),
		Initialized:        govInitialized,
		SignerCount:        len(signers),
		Threshold:          threshold,
		TimelockBlocks:     timelockBlocks,
		ProposalCount:      proposalsByID.Size(),
		AuditCount:         auditsBySeq.Size(),
		AvailableUgnot:     availableUgnot,
		CommittedUgnot:     committedUgnot,
		TotalFundedUgnot:   totalFundedUgnot,
		TotalExecutedUgnot: totalExecutedUgnot,
		LatestAuditDigest:  latestAuditDigest,
	}
}

// GetProposalSummary returns a deterministic single-line summary for CLI queries.
func GetProposalSummary(proposalID uint64) string {
	p := mustGetProposal(proposalID)
	_, activeCount := computeApprovalMaskAndCount(p)
	return ufmt.Sprintf(
		"Proposal #%d | %s | %s | status=%s | approvals=%d/%d | execAt=%d | expiry=%d",
		p.ID,
		string(p.Kind),
		p.Title,
		string(p.Status),
		activeCount,
		threshold,
		p.ExecutableAtHeight,
		p.ExpiryHeight,
	)
}

func isActiveSigner(addr address) bool {
	for _, s := range signers {
		if s == addr {
			return true
		}
	}
	return false
}

func hasSignerApproved(p *Proposal, addr address) bool {
	for _, a := range p.ApproverAddrs {
		if a == addr {
			return true
		}
	}
	return false
}

func computeApprovalMaskAndCount(p *Proposal) (uint64, int) {
	var mask uint64
	count := 0
	for idx, s := range signers {
		if hasSignerApproved(p, s) {
			mask |= uint64(1) << uint(idx)
			count++
		}
	}
	return mask, count
}

func recomputeApprovals(p *Proposal) {
	mask, count := computeApprovalMaskAndCount(p)
	p.ApprovalMask = mask
	p.ApprovalCount = count
}

func validateSignerRotationInvariant(addSigner address, removeSigner address, curThreshold int) {
	nextCount := len(signers)
	if addSigner != "" {
		nextCount++
	}
	if removeSigner != "" {
		nextCount--
	}
	require(nextCount >= 1 && nextCount <= MaxSigners, "resulting signer count must be 1..16")
	require(curThreshold >= 1 && curThreshold <= nextCount, "signer rotation would brick quorum: threshold exceeds remaining signers")
}

func mustGetProposal(proposalID uint64) *Proposal {
	p, ok := proposalsByID.Get(padUint64Key(proposalID)).(*Proposal)
	require(ok && p != nil, "proposal not found")
	return p
}

func appendAudit(action string, proposalID uint64, actor address, amountUgnot int64, note string) {
	seq := uint64(nextAuditSeq.Next())
	height := runtime.ChainHeight()
	prev := latestAuditDigest

	payload := ufmt.Sprintf(
		"%s|%d|%d|%s|%d|%s|%d|%s",
		prev,
		seq,
		height,
		action,
		proposalID,
		actor.String(),
		amountUgnot,
		note,
	)
	sum := sha256.Sum256([]byte(payload))
	digest := hex.EncodeToString(sum[:])

	entry := &AuditEntry{
		Seq:         seq,
		Height:      height,
		Action:      action,
		ProposalID:  proposalID,
		Actor:       actor,
		AmountUgnot: amountUgnot,
		Note:        note,
		PrevDigest:  prev,
		Digest:      digest,
	}
	auditsBySeq.Set(padUint64Key(seq), entry)
	latestAuditDigest = digest
}
`,yy=`package quorumforge

import (
	"chain/runtime"
	"strconv"
	"strings"

	"gno.land/p/nt/ufmt/v0"
)

// Render serves deterministic gnoweb markdown views for:
//   - "" or "/"         : Treasury Reserves, Quorum Config & Proposals Ledger
//   - "proposal/<id>"   : Proposal detail, approval bitmap & timelock countdown
//   - "signers"         : Active constitutional signers & Guardian authority
//   - "audit"           : Tamper-evident SHA-256 chained governance ledger
//   - "safety"          : Security invariants & threat-class matrix
func Render(path string) string {
	clean := strings.Trim(strings.TrimSpace(path), "/")
	if clean == "" {
		return renderHome()
	}

	parts := strings.Split(clean, "/")
	switch {
	case len(parts) == 2 && parts[0] == "proposal":
		id, err := strconv.ParseUint(parts[1], 10, 64)
		if err != nil || id == 0 {
			return "# 404 — Invalid Proposal ID\\n\\nExpected \`/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:proposal/<id>\`."
		}
		return renderProposal(id)
	case len(parts) == 1 && parts[0] == "signers":
		return renderSigners()
	case len(parts) == 1 && parts[0] == "audit":
		return renderAudit()
	case len(parts) == 1 && parts[0] == "safety":
		return renderSafety()
	default:
		return "# 404 — Route Not Found\\n\\nAvailable routes: \`/\`, \`proposal/<id>\`, \`signers\`, \`audit\`, \`safety\`."
	}
}

func renderHome() string {
	var sb strings.Builder
	sb.WriteString("# QuorumForge — Constitutional M-of-N Multisig & Timelock Realm\\n\\n")
	sb.WriteString("Deterministic M-of-N governance, block-height timelock queue, Guardian Veto, reserve commitment accounting, and chained SHA-256 audit log on Gno.land.\\n\\n")

	quorumStr := "_Uninitialized_"
	if govInitialized {
		quorumStr = ufmt.Sprintf("\`%d-of-%d\` (Timelock \`%d blks\`)", threshold, len(signers), timelockBlocks)
	}

	sb.WriteString("| Metric | Value |\\n")
	sb.WriteString("|---|---|\\n")
	sb.WriteString(ufmt.Sprintf("| Chain / Height | \`%s\` @ \`#%d\` |\\n", runtime.ChainID(), runtime.ChainHeight()))
	sb.WriteString(ufmt.Sprintf("| Quorum Config | %s |\\n", quorumStr))
	sb.WriteString(ufmt.Sprintf("| Available Reserve | \`%d ugnot\` |\\n", availableUgnot))
	sb.WriteString(ufmt.Sprintf("| Committed Reserve | \`%d ugnot\` |\\n", committedUgnot))
	sb.WriteString(ufmt.Sprintf("| Total Funded / Executed | \`%d / %d ugnot\` |\\n", totalFundedUgnot, totalExecutedUgnot))
	sb.WriteString(ufmt.Sprintf("| Audit Chain Head | \`%s\` |\\n\\n", shortDigest(latestAuditDigest)))

	sb.WriteString("## Navigation\\n\\n")
	sb.WriteString("- [Constitutional Signers (:signers)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:signers)\\n")
	sb.WriteString("- [Audit Ledger (:audit)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:audit)\\n")
	sb.WriteString("- [Security Invariants (:safety)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge:safety)\\n\\n")

	sb.WriteString("## Governance Proposals\\n\\n")
	if proposalsByID.Size() == 0 {
		sb.WriteString("_No proposals submitted yet. Active signers can call \`CreateProposal\` once treasury is funded._\\n")
		return sb.String()
	}

	sb.WriteString("| ID | Kind | Title | Status | Approvals | Exec Height | Detail |\\n")
	sb.WriteString("|---|---|---|---|---|---|---|\\n")
	proposalsByID.ReverseIterate("", "", func(_ string, val any) bool {
		p := val.(*Proposal)
		_, activeCount := computeApprovalMaskAndCount(p)
		execCol := "-"
		if p.ExecutableAtHeight > 0 {
			execCol = ufmt.Sprintf("#%d", p.ExecutableAtHeight)
		}
		sb.WriteString(ufmt.Sprintf(
			"| #%d | \`%s\` | %s | \`%s\` | %d/%d | %s | [Inspect](:proposal/%d) |\\n",
			p.ID,
			string(p.Kind),
			p.Title,
			string(p.Status),
			activeCount,
			threshold,
			execCol,
			p.ID,
		))
		return false
	})

	sb.WriteString("\\n## Recent Audit Trail\\n\\n")
	sb.WriteString(renderAuditTable(5))
	return sb.String()
}

func renderProposal(id uint64) string {
	p, ok := proposalsByID.Get(padUint64Key(id)).(*Proposal)
	if !ok || p == nil {
		return ufmt.Sprintf("# 404 — Proposal #%d Not Found\\n\\n[Back to QuorumForge](:)", id)
	}

	mask, activeCount := computeApprovalMaskAndCount(p)
	curHeight := runtime.ChainHeight()

	var sb strings.Builder
	sb.WriteString(ufmt.Sprintf("# Proposal #%d — %s\\n\\n", p.ID, p.Title))
	sb.WriteString(p.Summary + "\\n\\n")

	sb.WriteString("| Field | Value |\\n")
	sb.WriteString("|---|---|\\n")
	sb.WriteString(ufmt.Sprintf("| Kind | \`%s\` |\\n", string(p.Kind)))
	sb.WriteString(ufmt.Sprintf("| Status | \`%s\` |\\n", string(p.Status)))
	sb.WriteString(ufmt.Sprintf("| Proposer | \`%s\` |\\n", p.Proposer.String()))
	sb.WriteString(ufmt.Sprintf("| Active Approvals | \`%d / %d\` (mask \`0x%x\`) |\\n", activeCount, threshold, mask))
	sb.WriteString(ufmt.Sprintf("| Created / Expiry Block | \`#%d -> #%d\` |\\n", p.CreatedAtHeight, p.ExpiryHeight))

	if p.QueuedHeight > 0 {
		remaining := p.ExecutableAtHeight - curHeight
		if remaining < 0 {
			remaining = 0
		}
		sb.WriteString(ufmt.Sprintf("| Queued / Executable Block | \`#%d -> #%d\` (\`%d blks remaining\`) |\\n", p.QueuedHeight, p.ExecutableAtHeight, remaining))
	}

	switch p.Kind {
	case KindSpend:
		sb.WriteString(ufmt.Sprintf("| Recipient | \`%s\` |\\n", p.Recipient.String()))
		sb.WriteString(ufmt.Sprintf("| Committed Amount | \`%d ugnot\` |\\n", p.AmountUgnot))
	case KindParamThreshold:
		sb.WriteString(ufmt.Sprintf("| Proposed Threshold | \`%d\` |\\n", p.NewThreshold))
		sb.WriteString(ufmt.Sprintf("| Proposed Timelock | \`%d blocks\` |\\n", p.NewTimelockBlocks))
	case KindRotateSigner:
		addStr := "_none_"
		if p.AddSigner != "" {
			addStr = "\`" + p.AddSigner.String() + "\`"
		}
		remStr := "_none_"
		if p.RemoveSigner != "" {
			remStr = "\`" + p.RemoveSigner.String() + "\`"
		}
		sb.WriteString(ufmt.Sprintf("| Add Signer | %s |\\n", addStr))
		sb.WriteString(ufmt.Sprintf("| Remove Signer | %s |\\n", remStr))
	}

	if p.VetoReason != "" {
		sb.WriteString(ufmt.Sprintf("| Guardian Veto Reason | %s |\\n", p.VetoReason))
	}

	sb.WriteString("\\n## Signer Approval Matrix\\n\\n")
	sb.WriteString("| Slot | Signer Address | Bit | Vote |\\n")
	sb.WriteString("|---|---|---|---|\\n")
	for idx, s := range signers {
		voted := "PENDING"
		if hasSignerApproved(p, s) {
			voted = "APPROVED"
		}
		sb.WriteString(ufmt.Sprintf("| #%d | \`%s\` | \`1<<%d\` | \`%s\` |\\n", idx, s.String(), idx, voted))
	}

	sb.WriteString("\\n[Back to Ledger](:) · [Signers](:signers) · [Audit](:audit)\\n")
	return sb.String()
}

func renderSigners() string {
	var sb strings.Builder
	sb.WriteString("# QuorumForge — Constitutional Signers & Guardian\\n\\n")
	if !govInitialized {
		sb.WriteString("_Governance has not been initialized yet._\\n\\n[Back to Ledger](:)\\n")
		return sb.String()
	}

	guardStr := "_Disabled_"
	if guardian != "" {
		guardStr = "\`" + guardian.String() + "\`"
	}

	sb.WriteString(ufmt.Sprintf("- **Quorum Rule:** \`%d-of-%d\` (\`1 <= threshold <= len(signers)\`)\\n", threshold, len(signers)))
	sb.WriteString(ufmt.Sprintf("- **Timelock Window:** \`%d\` blocks\\n", timelockBlocks))
	sb.WriteString(ufmt.Sprintf("- **Guardian Veto:** %s\\n\\n", guardStr))

	sb.WriteString("| Slot | Address | Bitmask |\\n")
	sb.WriteString("|---|---|---|\\n")
	for idx, s := range signers {
		sb.WriteString(ufmt.Sprintf("| #%d | \`%s\` | \`0x%x\` |\\n", idx, s.String(), uint64(1)<<uint(idx)))
	}

	sb.WriteString("\\n[Back to Ledger](:) · [Security Invariants](:safety)\\n")
	return sb.String()
}

func renderAudit() string {
	var sb strings.Builder
	sb.WriteString("# QuorumForge — Tamper-Evident Governance Audit Ledger\\n\\n")
	sb.WriteString(ufmt.Sprintf("Chain head digest: \`%s\`\\n\\n", latestAuditDigest))
	sb.WriteString(renderAuditTable(50))
	sb.WriteString("\\n[Back to Ledger](:)\\n")
	return sb.String()
}

func renderAuditTable(limit int) string {
	if auditsBySeq.Size() == 0 {
		return "_No audit entries recorded._\\n"
	}
	var sb strings.Builder
	sb.WriteString("| Seq | Block | Action | Proposal | Actor | Amount | Digest |\\n")
	sb.WriteString("|---|---|---|---|---|---|---|\\n")
	count := 0
	auditsBySeq.ReverseIterate("", "", func(_ string, val any) bool {
		e := val.(*AuditEntry)
		sb.WriteString(ufmt.Sprintf(
			"| #%d | %d | \`%s\` | #%d | \`%s\` | %d | \`%s\` |\\n",
			e.Seq,
			e.Height,
			e.Action,
			e.ProposalID,
			shortAddr(e.Actor),
			e.AmountUgnot,
			shortDigest(e.Digest),
		))
		count++
		return count >= limit
	})
	return sb.String()
}

func renderSafety() string {
	var sb strings.Builder
	sb.WriteString("# QuorumForge — Constitutional Security Invariants\\n\\n")
	sb.WriteString("1. **EOA Payment Boundary (\`IsUserCall()\` + \`OriginSend()\`):** All state-mutating crossing functions reject intermediate \`CodeRealm\` callers and \`MsgRun\` scripts before inspecting \`unsafe.OriginSend()\`.\\n")
	sb.WriteString("2. **Reserve Commitment & No Double-Spend:** \`SPEND\` proposals move \`amountUgnot\` from \`availableUgnot\` into \`committedUgnot\` at creation, preventing concurrent proposals from oversubscribing treasury funds.\\n")
	sb.WriteString("3. **Block-Height Timelock Queue:** Reaching \`threshold\` moves a proposal to \`QUEUED\` and locks execution until \`runtime.ChainHeight() >= QueuedHeight + timelockBlocks\`.\\n")
	sb.WriteString("4. **Non-Bricking Quorum Invariant (\`1 <= threshold <= len(signers)\`):** Enforced at \`InitGovernance\`, \`PARAM_THRESHOLD\`, and both creation and execution of \`ROTATE_SIGNER\` proposals.\\n")
	sb.WriteString("5. **Guardian Veto & Expiry Uncommitment:** Vetoed or expired \`SPEND\` proposals atomically release \`committedUgnot\` back to \`availableUgnot\`.\\n")
	sb.WriteString("6. **Checks-Effects-Interactions & Value Snapshots:** Proposal status, reserves, and SHA-256 audit entries commit before \`banker.SendCoins\`; getters return defensive value copies.\\n\\n")
	sb.WriteString("[Back to Ledger](:)\\n")
	return sb.String()
}

func shortDigest(d string) string {
	if len(d) <= 16 {
		return d
	}
	return d[:10] + "..." + d[len(d)-6:]
}

func shortAddr(a address) string {
	s := a.String()
	if len(s) <= 14 {
		return s
	}
	return s[:8] + "..." + s[len(s)-4:]
}
`,Sy=`package quorumforge

import (
	"chain"
	"chain/banker"
	"chain/runtime"
	"strings"
	"testing"

	"gno.land/p/nt/avl/v0"
	"gno.land/p/nt/seqid/v0"
)

const (
	signer1Addr   = address("g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5")
	signer2Addr   = address("g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj")
	signer3Addr   = address("g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg")
	signer4Addr  = address("g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec")
	guardianAddr = address("g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4")
)

func realmAddr() address {
	return chain.PackageAddress("gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge")
}

func resetForTest() {
	govInitialized = false
	signers = nil
	threshold = 0
	timelockBlocks = 0
	guardian = ""
	proposalsByID = avl.NewTree()
	auditsBySeq = avl.NewTree()
	nextProposalSeq = seqid.ID(0)
	nextAuditSeq = seqid.ID(0)
	latestAuditDigest = genesisAuditDigest
	availableUgnot = 0
	committedUgnot = 0
	totalFundedUgnot = 0
	totalExecutedUgnot = 0
}

func assertPanics(t *testing.T, label string, fn func()) {
	t.Helper()
	if rec := revive(fn); rec == nil {
		t.Fatalf("expected panic for %s, but succeeded", label)
	}
}

func bootstrapMultisig(cur realm) {
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	testing.SetOriginCaller(signer1Addr)
	testing.SetOriginSend(chain.Coins{})

	csv := signer1Addr.String() + "," + signer2Addr.String() + "," + signer3Addr.String()
	InitGovernance(cross(cur), csv, 2, 25, guardianAddr.String())

	testing.SetOriginSend(chain.NewCoins(chain.NewCoin("ugnot", 5000000)))
	testing.IssueCoins(realmAddr(), chain.NewCoins(chain.NewCoin("ugnot", 5000000)))
	avail := FundTreasury(cross(cur), "Genesis Treasury Seed")
	if avail != 5000000 {
		panic("unexpected initial treasury balance")
	}
	testing.SetOriginSend(chain.Coins{})
}

func TestSpendProposalLifecycleAndTimelockBoundary(cur realm, t *testing.T) {
	resetForTest()
	bootstrapMultisig(cur)

	expiry := runtime.ChainHeight() + 500
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	propID := CreateProposal(
		cross(cur),
		string(KindSpend),
		"Grant Q1 Security Audit",
		"Disburse 2,000,000 ugnot for independent Gno realm audit",
		guardianAddr.String(),
		2000000,
		0,
		0,
		"",
		"",
		expiry,
	)
	if propID != 1 {
		t.Fatalf("expected proposal ID 1, got %d", propID)
	}

	stats := GetTreasuryStats()
	if stats.AvailableUgnot != 3000000 || stats.CommittedUgnot != 2000000 {
		t.Fatalf("unexpected reserve split after SPEND create: %+v", stats)
	}

	// Signer 1 approves (1/2 -> still PENDING)
	ApproveProposal(cross(cur), propID)
	pv := GetProposalView(propID)
	if pv.Status != StatusPending || pv.ApprovalCount != 1 {
		t.Fatalf("expected PENDING with 1 approval, got %+v", pv)
	}

	// Double-approval by Signer 1 must panic
	assertPanics(t, "double approval by same signer", func() {
		ApproveProposal(cross(cur), propID)
	})

	// Signer 2 approves -> transitions to QUEUED with ExecutableAtHeight = now + 25
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	ApproveProposal(cross(cur), propID)
	pv = GetProposalView(propID)
	if pv.Status != StatusQueued || pv.ApprovalCount != 2 {
		t.Fatalf("expected QUEUED with 2 approvals, got %+v", pv)
	}
	if pv.ExecutableAtHeight != pv.QueuedHeight+25 {
		t.Fatalf("unexpected timelock target: %+v", pv)
	}

	// Early execution at height + 24 must panic
	testing.SkipHeights(24)
	assertPanics(t, "execute 1 block before timelock", func() {
		ExecuteAfterTimelock(cross(cur), propID)
	})

	// Advance +1 block (exact timelock boundary) -> execution succeeds
	testing.SkipHeights(1)
	balBefore := banker.NewReadonlyBanker().GetCoin(guardianAddr, "ugnot")
	ExecuteAfterTimelock(cross(cur), propID)
	balAfter := banker.NewReadonlyBanker().GetCoin(guardianAddr, "ugnot")
	if balAfter-balBefore != 2000000 {
		t.Fatalf("expected recipient payout 2000000 ugnot, got %d", balAfter-balBefore)
	}

	pv = GetProposalView(propID)
	if pv.Status != StatusExecuted {
		t.Fatalf("expected EXECUTED, got %s", pv.Status)
	}
	stats = GetTreasuryStats()
	if stats.AvailableUgnot != 3000000 || stats.CommittedUgnot != 0 || stats.TotalExecutedUgnot != 2000000 {
		t.Fatalf("unexpected post-execution stats: %+v", stats)
	}

	// Anti-double-execute must panic
	assertPanics(t, "double execute proposal", func() {
		ExecuteAfterTimelock(cross(cur), propID)
	})
}

func TestGuardianVetoUncommitsFundsCleanly(cur realm, t *testing.T) {
	resetForTest()
	bootstrapMultisig(cur)

	expiry := runtime.ChainHeight() + 500
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	propID := CreateProposal(
		cross(cur),
		string(KindSpend),
		"Suspicious Drain Transfer",
		"Attempt to move 4,500,000 ugnot to unverified account",
		signer4Addr.String(),
		4500000,
		0,
		0,
		"",
		"",
		expiry,
	)

	stats := GetTreasuryStats()
	if stats.AvailableUgnot != 500000 || stats.CommittedUgnot != 4500000 {
		t.Fatalf("expected 500k available / 4.5m committed, got %+v", stats)
	}

	// Non-guardian cannot veto
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	assertPanics(t, "non-guardian veto", func() {
		GuardianVeto(cross(cur), propID, "unauthorized veto attempt")
	})

	// Guardian vetoes -> funds uncommit cleanly back to 5,000,000 available
	testing.SetRealm(testing.NewUserRealm(guardianAddr))
	GuardianVeto(cross(cur), propID, "Destination address failed multisig check")

	pv := GetProposalView(propID)
	if pv.Status != StatusVetoed {
		t.Fatalf("expected VETOED, got %s", pv.Status)
	}
	stats = GetTreasuryStats()
	if stats.AvailableUgnot != 5000000 || stats.CommittedUgnot != 0 {
		t.Fatalf("expected uncommitted funds restored to 5000000/0, got %+v", stats)
	}

	// Vetoed proposal cannot be approved or executed
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	assertPanics(t, "approve vetoed proposal", func() {
		ApproveProposal(cross(cur), propID)
	})
}

func TestRevokeApprovalDemotesQueuedProposalAndResetsTimelock(cur realm, t *testing.T) {
	resetForTest()
	bootstrapMultisig(cur)

	expiry := runtime.ChainHeight() + 500
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	propID := CreateProposal(
		cross(cur),
		string(KindSpend),
		"Ecosystem Grant",
		"Fund developer tooling package",
		signer4Addr.String(),
		1000000,
		0,
		0,
		"",
		"",
		expiry,
	)

	ApproveProposal(cross(cur), propID)
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	ApproveProposal(cross(cur), propID)

	pv := GetProposalView(propID)
	if pv.Status != StatusQueued {
		t.Fatalf("expected QUEUED, got %s", pv.Status)
	}

	// Signer 2 revokes during timelock -> demotes back to PENDING and clears ExecutableAtHeight
	RevokeApproval(cross(cur), propID)
	pv = GetProposalView(propID)
	if pv.Status != StatusPending || pv.ApprovalCount != 1 || pv.ExecutableAtHeight != 0 {
		t.Fatalf("expected demoted PENDING with cleared timelock, got %+v", pv)
	}

	// Cannot execute after demotion even if blocks pass
	testing.SkipHeights(30)
	assertPanics(t, "execute demoted proposal", func() {
		ExecuteAfterTimelock(cross(cur), propID)
	})

	// Signer 3 approves -> re-queues with fresh timelock
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	ApproveProposal(cross(cur), propID)
	pv = GetProposalView(propID)
	if pv.Status != StatusQueued || pv.ExecutableAtHeight != runtime.ChainHeight()+25 {
		t.Fatalf("expected re-queued proposal, got %+v", pv)
	}
}

func TestSignerRotationParamThresholdAndInvariants(cur realm, t *testing.T) {
	resetForTest()
	bootstrapMultisig(cur)

	// 1. Raise threshold from 2-of-3 to 3-of-3 first (so removing a signer would brick if not prevented!)
	expiry := runtime.ChainHeight() + 500
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	pThreshold := CreateProposal(
		cross(cur),
		string(KindParamThreshold),
		"Tighten Quorum to 3-of-3",
		"Increase threshold to 3 and timelock to 10 blocks",
		"",
		0,
		3,
		10,
		"",
		"",
		expiry,
	)
	ApproveProposal(cross(cur), pThreshold)
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	ApproveProposal(cross(cur), pThreshold)

	testing.SkipHeights(25)
	ExecuteAfterTimelock(cross(cur), pThreshold)

	cfg := GetGovernanceConfig()
	if cfg.Threshold != 3 || cfg.TimelockBlocks != 10 {
		t.Fatalf("expected 3/10 config, got %+v", cfg)
	}

	// 2. Trying to propose removing Signer 3 without replacement when threshold=3 & len=3 MUST panic!
	expiry = runtime.ChainHeight() + 500
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	assertPanics(t, "remove signer below threshold", func() {
		CreateProposal(
			cross(cur),
			string(KindRotateSigner),
			"Brick Governance",
			"Should abort because 3 > 2 remaining signers",
			"",
			0,
			0,
			0,
			"",
			signer3Addr.String(),
			expiry,
		)
	})

	// 3. Atomic swap: add Signer 4 while removing Signer 3 preserves len=3 >= threshold=3
	pRotate := CreateProposal(
		cross(cur),
		string(KindRotateSigner),
		"Rotate Signer 3 -> Signer 4",
		"Atomic council seat rotation preserving 3-of-3 quorum",
		"",
		0,
		0,
		0,
		signer4Addr.String(),
		signer3Addr.String(),
		expiry,
	)
	ApproveProposal(cross(cur), pRotate)
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	ApproveProposal(cross(cur), pRotate)
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	ApproveProposal(cross(cur), pRotate)

	testing.SkipHeights(10)
	ExecuteAfterTimelock(cross(cur), pRotate)

	cfg = GetGovernanceConfig()
	if cfg.SignerCount != 3 || cfg.Threshold != 3 {
		t.Fatalf("unexpected rotated config: %+v", cfg)
	}

	// Old Signer 3 can no longer propose
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	assertPanics(t, "removed signer creating proposal", func() {
		CreateProposal(
			cross(cur),
			string(KindSpend),
			"Removed Signer Attempt",
			"Should reject removed signer",
			signer4Addr.String(),
			1000,
			0,
			0,
			"",
			"",
			runtime.ChainHeight()+100,
		)
	})
}

func TestCodeRealmMITMAbortsExpireAndRenderRoutes(cur realm, t *testing.T) {
	resetForTest()
	bootstrapMultisig(cur)

	// 1. CodeRealm MITM cannot spoof FundTreasury or CreateProposal
	testing.SetRealm(testing.NewCodeRealm("gno.land/r/evil/mitm"))
	testing.SetOriginSend(chain.NewCoins(chain.NewCoin("ugnot", 1000000)))
	assertPanics(t, "CodeRealm FundTreasury", func() {
		FundTreasury(cross(cur), "spoofed funding")
	})
	testing.SetOriginSend(chain.Coins{})
	assertPanics(t, "CodeRealm CreateProposal", func() {
		CreateProposal(
			cross(cur),
			string(KindSpend),
			"MITM Proposal",
			"Should abort at IsUserCall",
			signer4Addr.String(),
			1000,
			0,
			0,
			"",
			"",
			runtime.ChainHeight()+100,
		)
	})

	// 2. Concurrent oversubscription & expiry reclaim
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	expiry := runtime.ChainHeight() + 60
	p1 := CreateProposal(
		cross(cur),
		string(KindSpend),
		"Reserve Half Treasury",
		"Commit 3,000,000 ugnot from 5,000,000 available",
		signer4Addr.String(),
		3000000,
		0,
		0,
		"",
		"",
		expiry,
	)
	assertPanics(t, "oversubscribe available treasury", func() {
		CreateProposal(
			cross(cur),
			string(KindSpend),
			"Double Spend Attempt",
			"Tries to commit another 3,000,000 ugnot when only 2,000,000 available",
			signer4Addr.String(),
			3000000,
			0,
			0,
			"",
			"",
			expiry,
		)
	})

	// Skip past expiry -> ExpireProposal uncommits 3,000,000 back to available
	testing.SkipHeights(60)
	ExpireProposal(cross(cur), p1)
	stats := GetTreasuryStats()
	if stats.AvailableUgnot != 5000000 || stats.CommittedUgnot != 0 {
		t.Fatalf("expected expired proposal funds restored, got %+v", stats)
	}

	// 3. Render routes verification
	home := Render("")
	if !strings.Contains(home, "QuorumForge") || !strings.Contains(home, "Reserve Half Treasury") {
		t.Fatalf("unexpected Render home output")
	}
	propView := Render("proposal/1")
	if !strings.Contains(propView, "EXPIRED") || !strings.Contains(propView, "Signer Approval Matrix") {
		t.Fatalf("unexpected Render proposal/1 output")
	}
	signersView := Render("signers")
	if !strings.Contains(signersView, guardianAddr.String()) {
		t.Fatalf("expected Render signers to include guardian")
	}
	auditView := Render("audit")
	if !strings.Contains(auditView, "PROPOSAL_EXPIRED") {
		t.Fatalf("expected Render audit to include PROPOSAL_EXPIRED")
	}
	safetyView := Render("safety")
	if !strings.Contains(safetyView, "IsUserCall()") {
		t.Fatalf("expected Render safety to include IsUserCall()")
	}
	notFound := Render("unknown/route")
	if !strings.Contains(notFound, "404") {
		t.Fatalf("expected 404 for unknown route")
	}
}
`,ts=[{filename:"gnomod.toml",summary:"Gno v0.9 module manifest for gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/quorumforge",content:hy},{filename:"types.gno",summary:"Multisig proposals, bitmap/status enums, defensive snapshots, overflow-safe int64 math",content:py},{filename:"quorum.gno",summary:"Crossing functions, EOA IsUserCall guards, timelock queue, Guardian Veto, SHA-256 ledger",content:vy},{filename:"render.gno",summary:"Multi-route gnoweb Render(path) markdown explorer (/, proposal/<id>, signers, audit, safety)",content:yy},{filename:"quorum_test.gno",summary:"Gno v1.8.0 unit & adversarial tests (timelock boundary, Guardian Veto, rotation, MITM)",content:Sy}],xa={"onyx-1":{key:"onyx-1",label:"Onyx Testnet (onyx-1)",chainId:"onyx-1",rpcEndpoint:"https://rpc.onyx.testnets.gno.land:443",gnowebBase:"https://onyx.testnets.gno.land",hasFaucet:!0},latest:{key:"latest",label:"Latest Testnet Alias",chainId:"onyx-1",rpcEndpoint:"https://rpc.latest.testnets.gno.land:443",gnowebBase:"https://onyx.testnets.gno.land",hasFaucet:!0},"gnoland-1":{key:"gnoland-1",label:"Gno.land Mainnet",chainId:"gnoland-1",rpcEndpoint:"https://rpc.gno.land:443",gnowebBase:"https://gno.land",hasFaucet:!1}},i0="g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4",Wc="tavern-builder";function Ti(r){return`gno.land/r/${r.trim().replace(/^\/+|\/+$/g,"")||i0}/quorumforge`}function u0(r,g,h=""){const c=xa[r],d=Ti(g).replace(/^gno\.land/,""),p=h.trim().replace(/^\/+/,"");return p?`${c.gnowebBase}${d}:${p}`:`${c.gnowebBase}${d}`}function by(r){const g=xa[r.network],h=Ti(r.namespace),c=r.keyName.trim()||Wc;return["gnokey maketx addpkg `",`  -pkgpath "${h}" \``,'  -pkgdir ".\\gno\\r\\cocvn157\\quorumforge" `','  -max-deposit "50000000ugnot" `',`  -gas-fee ${r.gasFee.trim()||"100000ugnot"} \``,`  -gas-wanted ${r.gasWanted.trim()||"8000000"} \``,`  -chainid "${g.chainId}" \``,`  -remote "${g.rpcEndpoint}" \``,`  ${c}`].join(`
`)}function Yc(r,g,h,c){const d=xa[r.network],p=Ti(r.namespace),U=r.keyName.trim()||Wc,q=["gnokey maketx call `",`  -pkgpath "${p}" \``,`  -func "${g}" \``];for(const O of h)q.push(`  -args "${O.replace(/"/g,'\\"')}" \``);return c&&c>0n&&q.push(`  -send "${c.toString()}ugnot" \``),q.push(`  -gas-fee ${r.gasFee.trim()||"25000ugnot"} \``,`  -gas-wanted ${r.gasWanted.trim()||"4000000"} \``,`  -chainid "${d.chainId}" \``,`  -remote "${d.rpcEndpoint}" \``,`  ${U}`),q.join(`
`)}function Ay(r,g=""){const h=xa[r.network];return["gnokey query vm/qrender `",`  -data "${Ti(r.namespace)}:${g}" \``,`  -remote "${h.rpcEndpoint}"`].join(`
`)}function Ey(r,g){const h=n0(r),c=l0(r),d=xa[g.network],p={schema:"quorum-forge.audit-proof.v1",generatedAt:new Date().toISOString(),network:{chainId:d.chainId,rpcEndpoint:d.rpcEndpoint,pkgPath:Ti(g.namespace),gnowebUrl:u0(g.network,g.namespace)},governance:{initialized:h.initialized,signers:r.signers,threshold:h.threshold,timelockBlocks:h.timelockBlocks.toString(),guardian:r.guardian},accounting:{blockHeight:h.blockHeight.toString(),proposalCount:h.proposalCount,auditCount:h.auditCount,availableUgnot:h.availableUgnot.toString(),committedUgnot:h.committedUgnot.toString(),totalFundedUgnot:h.totalFundedUgnot.toString(),totalExecutedUgnot:h.totalExecutedUgnot.toString(),realmTreasuryBalance:h.realmTreasuryBalance.toString(),latestAuditDigest:h.latestAuditDigest},integrity:c,proposals:r.proposals.map(U=>({...U,amountUgnot:U.amountUgnot.toString(),newTimelockBlocks:U.newTimelockBlocks.toString(),approvalMask:`0x${U.approvalMask.toString(16)}`,createdAtHeight:U.createdAtHeight.toString(),queuedHeight:U.queuedHeight.toString(),executableAtHeight:U.executableAtHeight.toString(),expiryHeight:U.expiryHeight.toString(),resolvedHeight:U.resolvedHeight.toString()})),audits:r.audits.map(U=>({...U,height:U.height.toString(),amountUgnot:U.amountUgnot.toString()}))};return JSON.stringify(p,null,2)}const Ty=({state:r,selectedProposal:g})=>{const[h,c]=ft.useState({network:"onyx-1",namespace:i0,keyName:Wc,gasFee:"100000ugnot",gasWanted:"8000000"}),[d,p]=ft.useState(ts[2].filename),[U,q]=ft.useState(null),O=ts.find(j=>j.filename===d)??ts[0],w=async(j,pt)=>{try{await navigator.clipboard.writeText(pt),q(j),setTimeout(()=>q(null),1600)}catch{q(j)}},H=()=>{const j=Ey(r,h),pt=new Blob([j],{type:"application/json"}),Rt=URL.createObjectURL(pt),at=document.createElement("a");at.href=Rt,at.download=`quorumforge-audit-proof-${r.chainId}.json`,at.click(),URL.revokeObjectURL(Rt)},T=by(h),R=Yc(h,"InitGovernance",[`${xt[0].address},${xt[1].address},${xt[2].address}`,"2","25",xt[3].address]),J=Yc(h,"FundTreasury",["Genesis Governance Reserve"],2000000n),Ut=Yc(h,"CreateProposal",["SPEND",(g==null?void 0:g.title)??"Q1 Security Audit Disbursement",(g==null?void 0:g.summary)??"Release 1,000,000 ugnot after 25-block timelock",(g==null?void 0:g.recipient)||xt[4].address,((g==null?void 0:g.amountUgnot)||1000000n).toString(),"0","0","","",(r.blockHeight+5000n).toString()]),lt=Ay(h,"audit");return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[o.jsxs("section",{className:"panel",children:[o.jsxs("div",{className:"panel-header",children:[o.jsxs("h2",{className:"panel-title",children:[o.jsx(Im,{size:16,strokeWidth:1.5}),"PowerShell gnokey CLI Generator (onyx-1)"]}),o.jsxs("div",{className:"actions-row",children:[o.jsx("span",{className:"badge mono",children:u0(h.network,h.namespace)}),o.jsxs("button",{type:"button",className:"btn btn-sm",onClick:H,children:[o.jsx(Rv,{size:14,strokeWidth:1.5}),"Export Audit Proof JSON"]})]})]}),o.jsxs("div",{className:"form-grid",children:[o.jsxs("div",{children:[o.jsx("label",{className:"field-label",htmlFor:"cli-network",children:"Target Network"}),o.jsx("select",{id:"cli-network",className:"select",style:{width:"100%"},value:h.network,onChange:j=>c(pt=>({...pt,network:j.target.value})),children:Object.values(xa).map(j=>o.jsxs("option",{value:j.key,children:[j.label," (",j.chainId,")"]},j.key))})]}),o.jsxs("div",{children:[o.jsx("label",{className:"field-label",htmlFor:"cli-key",children:"Local gnokey Key Name"}),o.jsx("input",{id:"cli-key",className:"input mono",style:{width:"100%"},value:h.keyName,onChange:j=>c(pt=>({...pt,keyName:j.target.value}))})]}),o.jsxs("div",{style:{gridColumn:"1 / -1"},children:[o.jsx("label",{className:"field-label",htmlFor:"cli-ns",children:"Realm Namespace (g1... address)"}),o.jsx("input",{id:"cli-ns",className:"input mono",style:{width:"100%"},value:h.namespace,onChange:j=>c(pt=>({...pt,namespace:j.target.value}))})]})]})]}),o.jsx("div",{className:"attack-grid",children:[{id:"addpkg",title:"1. Deploy Realm (maketx addpkg)",cmd:T},{id:"init",title:"2. Initialize 2-of-3 Multisig (InitGovernance)",cmd:R},{id:"fund",title:"3. Seed Treasury (FundTreasury)",cmd:J},{id:"propose",title:"4. Create Proposal + Query Audit (CreateProposal)",cmd:`${Ut}

${lt}`}].map(j=>o.jsxs("section",{className:"panel",style:{display:"flex",flexDirection:"column",gap:10},children:[o.jsxs("div",{className:"panel-header",style:{marginBottom:0},children:[o.jsx("h3",{style:{margin:0,fontSize:13,fontWeight:600},children:j.title}),o.jsx("button",{type:"button",className:"btn btn-sm",onClick:()=>w(j.id,j.cmd),children:U===j.id?o.jsxs(o.Fragment,{children:[o.jsx(Av,{size:14,strokeWidth:1.5}),"Copied"]}):o.jsxs(o.Fragment,{children:[o.jsx(zv,{size:14,strokeWidth:1.5}),"Copy"]})})]}),o.jsx("pre",{className:"code-block",children:j.cmd})]},j.id))}),o.jsxs("section",{className:"panel",children:[o.jsxs("div",{className:"panel-header",children:[o.jsxs("h2",{className:"panel-title",children:[o.jsx(jv,{size:16,strokeWidth:1.5}),"Gno v0.9 Realm Source (",O.filename,")"]}),o.jsx("div",{className:"actions-row",children:ts.map(j=>o.jsx("button",{type:"button",className:`btn btn-sm mono ${d===j.filename?"btn-primary":""}`,onClick:()=>p(j.filename),children:j.filename},j.filename))})]}),o.jsx("p",{style:{margin:"0 0 10px",fontSize:13,color:"var(--text-secondary)"},children:O.summary}),o.jsx("pre",{className:"code-block",style:{maxHeight:420},children:O.content})]})]})},xy=()=>{const[r,g]=ft.useState(()=>Qm()),[h,c]=ft.useState("workbench"),[d,p]=ft.useState("signer1"),[U,q]=ft.useState(1),[O,w]=ft.useState(""),[H,T]=ft.useState(null),R=ft.useMemo(()=>xt.find(I=>I.id===d)??xt[0],[d]),J=ft.useMemo(()=>n0(r),[r]),Ut=ft.useMemo(()=>l0(r),[r]),lt=ft.useMemo(()=>r.proposals.find(I=>I.id===U)??r.proposals[0],[r,U]),j=I=>{try{const F=I();g(F.next),F.selectId!==void 0&&q(F.selectId),T({kind:"ok",text:F.message})}catch(F){const Dt=F instanceof Rl?`GnoVM Abort · panic("${F.message}")`:F instanceof Error?F.message:String(F);T({kind:"err",text:Dt})}},pt=(I,F)=>{j(()=>{const Dt=ns(r,{address:R.address,isUserCall:R.isUserCall,originSendUgnot:I},F);return{next:Dt.state,message:`Funded ${I.toLocaleString()} ugnot into available reserve (${Dt.availableUgnot.toLocaleString()} ugnot total available).`}})},Rt=I=>{j(()=>{const F=zl(r,{address:R.address,isUserCall:R.isUserCall},I);return{next:F.state,selectId:F.proposalId,message:`Created ${I.kind} Proposal #${F.proposalId} at block #${F.state.blockHeight.toString()}.`}})},at=I=>{j(()=>{const F=_l(r,{address:R.address,isUserCall:R.isUserCall},I),Dt=F.proposals.find(Oe=>Oe.id===I);return{next:F,message:`${R.label} approved Proposal #${I} (${(Dt==null?void 0:Dt.status)??"UPDATED"}).`}})},jt=I=>{j(()=>({next:sy(r,{address:R.address,isUserCall:R.isUserCall},I),message:`${R.label} revoked approval on Proposal #${I}.`}))},Jt=I=>{j(()=>{const F=e0(r,{address:R.address,isUserCall:R.isUserCall},I);return{next:F,message:`Executed Proposal #${I} after timelock maturity at block #${F.blockHeight.toString()}.`}})},Gt=(I,F)=>{j(()=>({next:$c(r,{address:R.address,isUserCall:R.isUserCall},I,F),message:`Guardian vetoed Proposal #${I} and uncommitted reserved funds.`}))},W=I=>{j(()=>({next:ry(r,{address:R.address,isUserCall:R.isUserCall},I),message:`Expired Proposal #${I} and restored committed reserves.`}))},et=I=>{j(()=>{const F=Fc(r,I);return{next:F,message:`Advanced simulated chain height by +${I.toString()} -> #${F.blockHeight.toString()}.`}})},ue=()=>{g(Qm()),q(1),w(""),T({kind:"ok",text:"Reset QuorumForge realm to seeded onyx-1 ledger state."})};return o.jsxs("div",{className:"app-shell",children:[o.jsx("header",{className:"topbar",children:o.jsxs("div",{className:"topbar-inner",children:[o.jsxs("div",{className:"brand-group",children:[o.jsx("div",{className:"brand-mark","aria-hidden":"true",children:o.jsx(Gm,{size:16,strokeWidth:1.5})}),o.jsxs("div",{children:[o.jsx("h1",{className:"brand-title",children:"QuorumForge"}),o.jsx("p",{className:"brand-subtitle",children:"Constitutional M-of-N multisig, timelock queue & Guardian Veto ledger"})]})]}),o.jsxs("div",{className:"topbar-meta",children:[o.jsxs("div",{className:"meta-chip mono",children:[o.jsx("span",{className:"status-dot"}),o.jsx("span",{children:J.chainId}),o.jsx("span",{children:"·"}),o.jsx(Sv,{size:14,strokeWidth:1.5}),o.jsxs("span",{children:["#",J.blockHeight.toString()]})]}),o.jsxs("button",{type:"button",className:"btn btn-sm",onClick:()=>et(10n),title:"Advance simulated chain height by 10 blocks",children:[o.jsx(km,{size:14,strokeWidth:1.5}),"+10 blks"]}),o.jsxs("button",{type:"button",className:"btn btn-sm",onClick:()=>et(25n),title:"Advance simulated chain height by 25 blocks",children:[o.jsx(km,{size:14,strokeWidth:1.5}),"+25 blks"]}),o.jsxs("button",{type:"button",className:"btn btn-sm",onClick:ue,children:[o.jsx(Vv,{size:14,strokeWidth:1.5}),"Reset"]})]})]})}),o.jsxs("div",{className:"main-container",children:[o.jsxs("section",{className:"stats-grid","aria-label":"Treasury & Quorum Accounting",children:[o.jsxs("div",{className:"stat-card",children:[o.jsx("div",{className:"stat-label",children:"Available reserve"}),o.jsx("div",{className:"stat-value mono",children:Ta(J.availableUgnot)}),o.jsxs("div",{className:"stat-sub mono",children:["Committed: ",Ta(J.committedUgnot)]})]}),o.jsxs("div",{className:"stat-card",children:[o.jsx("div",{className:"stat-label",children:"Quorum rule"}),o.jsxs("div",{className:"stat-value mono",children:[J.threshold,"-of-",J.signerCount]}),o.jsxs("div",{className:"stat-sub mono",children:["Timelock: ",J.timelockBlocks.toString()," blocks"]})]}),o.jsxs("div",{className:"stat-card",children:[o.jsx("div",{className:"stat-label",children:"Executed disbursements"}),o.jsx("div",{className:"stat-value mono",children:Ta(J.totalExecutedUgnot)}),o.jsxs("div",{className:"stat-sub mono",children:["Total funded: ",Ta(J.totalFundedUgnot)]})]}),o.jsxs("div",{className:"stat-card",children:[o.jsx("div",{className:"stat-label",children:"Audit chain integrity"}),o.jsx("div",{className:"stat-value mono",style:{fontSize:18,paddingTop:4},children:Ut.valid?"Verified SHA-256":"Tampered"}),o.jsxs("div",{className:"stat-sub mono",children:["#",J.auditCount," · ",J.latestAuditDigest.slice(0,12),"..."]})]})]}),H&&o.jsxs("div",{role:"status",className:`banner ${H.kind==="ok"?"banner-ok":"banner-err"}`,children:[o.jsx("span",{className:"mono",children:H.text}),o.jsx("button",{type:"button",className:"btn btn-sm",onClick:()=>T(null),children:"Dismiss"})]}),o.jsxs("nav",{className:"nav-tabs","aria-label":"Primary Views",children:[o.jsxs("button",{type:"button",className:`nav-tab ${h==="workbench"?"active":""}`,onClick:()=>c("workbench"),children:[o.jsx(Gm,{size:16,strokeWidth:1.5}),"Governance Ledger"]}),o.jsxs("button",{type:"button",className:`nav-tab ${h==="render"?"active":""}`,onClick:()=>c("render"),children:[o.jsx(Km,{size:16,strokeWidth:1.5}),"Render(path) Explorer"]}),o.jsxs("button",{type:"button",className:`nav-tab ${h==="safety"?"active":""}`,onClick:()=>c("safety"),children:[o.jsx(Jm,{size:16,strokeWidth:1.5}),"Adversarial Safety Lab"]}),o.jsxs("button",{type:"button",className:`nav-tab ${h==="deploy"?"active":""}`,onClick:()=>c("deploy"),children:[o.jsx(Im,{size:16,strokeWidth:1.5}),"gnokey CLI & Gno Source"]})]}),o.jsxs("main",{children:[h==="workbench"&&o.jsx(fy,{state:r,activeActor:R,selectedProposalId:U,onSelectProposal:q,onActorChange:p,onFundTreasury:pt,onCreateProposal:Rt,onApprove:at,onRevoke:jt,onExecute:Jt,onGuardianVeto:Gt,onExpire:W}),h==="render"&&o.jsx(gy,{state:r,route:O,onChangeRoute:w}),h==="safety"&&o.jsx(my,{state:r}),h==="deploy"&&o.jsx(Ty,{state:r,selectedProposal:lt})]})]})]})};dv.createRoot(document.getElementById("root")).render(o.jsx(ft.StrictMode,{children:o.jsx(xy,{})}));
