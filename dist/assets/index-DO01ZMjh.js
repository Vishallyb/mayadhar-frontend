const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Dashboard-GdJPnN0l.js","assets/Dashboard-CAwk5Zp-.css"])))=>i.map(i=>d[i]);
function Dm(e,t){for(var r=0;r<t.length;r++){const i=t[r];if(typeof i!="string"&&!Array.isArray(i)){for(const s in i)if(s!=="default"&&!(s in e)){const a=Object.getOwnPropertyDescriptor(i,s);a&&Object.defineProperty(e,s,a.get?a:{enumerable:!0,get:()=>i[s]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function r(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=r(s);fetch(s.href,a)}})();var Sv=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Fm(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var gu={exports:{}},fa={},xu={exports:{}},q={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $i=Symbol.for("react.element"),$m=Symbol.for("react.portal"),Bm=Symbol.for("react.fragment"),Um=Symbol.for("react.strict_mode"),Wm=Symbol.for("react.profiler"),Hm=Symbol.for("react.provider"),Vm=Symbol.for("react.context"),qm=Symbol.for("react.forward_ref"),Ym=Symbol.for("react.suspense"),Gm=Symbol.for("react.memo"),Km=Symbol.for("react.lazy"),td=Symbol.iterator;function Qm(e){return e===null||typeof e!="object"?null:(e=td&&e[td]||e["@@iterator"],typeof e=="function"?e:null)}var yu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},wu=Object.assign,vu={};function Pr(e,t,r){this.props=e,this.context=t,this.refs=vu,this.updater=r||yu}Pr.prototype.isReactComponent={};Pr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Pr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function bu(){}bu.prototype=Pr.prototype;function Bl(e,t,r){this.props=e,this.context=t,this.refs=vu,this.updater=r||yu}var Ul=Bl.prototype=new bu;Ul.constructor=Bl;wu(Ul,Pr.prototype);Ul.isPureReactComponent=!0;var nd=Array.isArray,ju=Object.prototype.hasOwnProperty,Wl={current:null},ku={key:!0,ref:!0,__self:!0,__source:!0};function Su(e,t,r){var i,s={},a=null,o=null;if(t!=null)for(i in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(a=""+t.key),t)ju.call(t,i)&&!ku.hasOwnProperty(i)&&(s[i]=t[i]);var l=arguments.length-2;if(l===1)s.children=r;else if(1<l){for(var c=Array(l),d=0;d<l;d++)c[d]=arguments[d+2];s.children=c}if(e&&e.defaultProps)for(i in l=e.defaultProps,l)s[i]===void 0&&(s[i]=l[i]);return{$$typeof:$i,type:e,key:a,ref:o,props:s,_owner:Wl.current}}function Zm(e,t){return{$$typeof:$i,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Hl(e){return typeof e=="object"&&e!==null&&e.$$typeof===$i}function Xm(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return t[r]})}var rd=/\/+/g;function $a(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Xm(""+e.key):t.toString(36)}function js(e,t,r,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(a){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case $i:case $m:o=!0}}if(o)return o=e,s=s(o),e=i===""?"."+$a(o,0):i,nd(s)?(r="",e!=null&&(r=e.replace(rd,"$&/")+"/"),js(s,t,r,"",function(d){return d})):s!=null&&(Hl(s)&&(s=Zm(s,r+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(rd,"$&/")+"/")+e)),t.push(s)),1;if(o=0,i=i===""?".":i+":",nd(e))for(var l=0;l<e.length;l++){a=e[l];var c=i+$a(a,l);o+=js(a,t,r,c,s)}else if(c=Qm(e),typeof c=="function")for(e=c.call(e),l=0;!(a=e.next()).done;)a=a.value,c=i+$a(a,l++),o+=js(a,t,r,c,s);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Qi(e,t,r){if(e==null)return e;var i=[],s=0;return js(e,i,"","",function(a){return t.call(r,a,s++)}),i}function Jm(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Fe={current:null},ks={transition:null},eg={ReactCurrentDispatcher:Fe,ReactCurrentBatchConfig:ks,ReactCurrentOwner:Wl};function Eu(){throw Error("act(...) is not supported in production builds of React.")}q.Children={map:Qi,forEach:function(e,t,r){Qi(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return Qi(e,function(){t++}),t},toArray:function(e){return Qi(e,function(t){return t})||[]},only:function(e){if(!Hl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};q.Component=Pr;q.Fragment=Bm;q.Profiler=Wm;q.PureComponent=Bl;q.StrictMode=Um;q.Suspense=Ym;q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=eg;q.act=Eu;q.cloneElement=function(e,t,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var i=wu({},e.props),s=e.key,a=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,o=Wl.current),t.key!==void 0&&(s=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(c in t)ju.call(t,c)&&!ku.hasOwnProperty(c)&&(i[c]=t[c]===void 0&&l!==void 0?l[c]:t[c])}var c=arguments.length-2;if(c===1)i.children=r;else if(1<c){l=Array(c);for(var d=0;d<c;d++)l[d]=arguments[d+2];i.children=l}return{$$typeof:$i,type:e.type,key:s,ref:a,props:i,_owner:o}};q.createContext=function(e){return e={$$typeof:Vm,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Hm,_context:e},e.Consumer=e};q.createElement=Su;q.createFactory=function(e){var t=Su.bind(null,e);return t.type=e,t};q.createRef=function(){return{current:null}};q.forwardRef=function(e){return{$$typeof:qm,render:e}};q.isValidElement=Hl;q.lazy=function(e){return{$$typeof:Km,_payload:{_status:-1,_result:e},_init:Jm}};q.memo=function(e,t){return{$$typeof:Gm,type:e,compare:t===void 0?null:t}};q.startTransition=function(e){var t=ks.transition;ks.transition={};try{e()}finally{ks.transition=t}};q.unstable_act=Eu;q.useCallback=function(e,t){return Fe.current.useCallback(e,t)};q.useContext=function(e){return Fe.current.useContext(e)};q.useDebugValue=function(){};q.useDeferredValue=function(e){return Fe.current.useDeferredValue(e)};q.useEffect=function(e,t){return Fe.current.useEffect(e,t)};q.useId=function(){return Fe.current.useId()};q.useImperativeHandle=function(e,t,r){return Fe.current.useImperativeHandle(e,t,r)};q.useInsertionEffect=function(e,t){return Fe.current.useInsertionEffect(e,t)};q.useLayoutEffect=function(e,t){return Fe.current.useLayoutEffect(e,t)};q.useMemo=function(e,t){return Fe.current.useMemo(e,t)};q.useReducer=function(e,t,r){return Fe.current.useReducer(e,t,r)};q.useRef=function(e){return Fe.current.useRef(e)};q.useState=function(e){return Fe.current.useState(e)};q.useSyncExternalStore=function(e,t,r){return Fe.current.useSyncExternalStore(e,t,r)};q.useTransition=function(){return Fe.current.useTransition()};q.version="18.3.1";xu.exports=q;var k=xu.exports;const Nu=Fm(k),tg=Dm({__proto__:null,default:Nu},[k]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ng=k,rg=Symbol.for("react.element"),ig=Symbol.for("react.fragment"),sg=Object.prototype.hasOwnProperty,ag=ng.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,og={key:!0,ref:!0,__self:!0,__source:!0};function Cu(e,t,r){var i,s={},a=null,o=null;r!==void 0&&(a=""+r),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(o=t.ref);for(i in t)sg.call(t,i)&&!og.hasOwnProperty(i)&&(s[i]=t[i]);if(e&&e.defaultProps)for(i in t=e.defaultProps,t)s[i]===void 0&&(s[i]=t[i]);return{$$typeof:rg,type:e,key:a,ref:o,props:s,_owner:ag.current}}fa.Fragment=ig;fa.jsx=Cu;fa.jsxs=Cu;gu.exports=fa;var n=gu.exports,To={},Ru={exports:{}},at={},Au={exports:{}},Mu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(C,b){var L=C.length;C.push(b);e:for(;0<L;){var F=L-1>>>1,U=C[F];if(0<s(U,b))C[F]=b,C[L]=U,L=F;else break e}}function r(C){return C.length===0?null:C[0]}function i(C){if(C.length===0)return null;var b=C[0],L=C.pop();if(L!==b){C[0]=L;e:for(var F=0,U=C.length,ne=U>>>1;F<ne;){var me=2*(F+1)-1,Ze=C[me],Ie=me+1,V=C[Ie];if(0>s(Ze,L))Ie<U&&0>s(V,Ze)?(C[F]=V,C[Ie]=L,F=Ie):(C[F]=Ze,C[me]=L,F=me);else if(Ie<U&&0>s(V,L))C[F]=V,C[Ie]=L,F=Ie;else break e}}return b}function s(C,b){var L=C.sortIndex-b.sortIndex;return L!==0?L:C.id-b.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,l=o.now();e.unstable_now=function(){return o.now()-l}}var c=[],d=[],u=1,h=null,m=3,S=!1,g=!1,N=!1,M=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,f=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(C){for(var b=r(d);b!==null;){if(b.callback===null)i(d);else if(b.startTime<=C)i(d),b.sortIndex=b.expirationTime,t(c,b);else break;b=r(d)}}function v(C){if(N=!1,x(C),!g)if(r(c)!==null)g=!0,Z(j);else{var b=r(d);b!==null&&R(v,b.startTime-C)}}function j(C,b){g=!1,N&&(N=!1,p(T),T=-1),S=!0;var L=m;try{for(x(b),h=r(c);h!==null&&(!(h.expirationTime>b)||C&&!G());){var F=h.callback;if(typeof F=="function"){h.callback=null,m=h.priorityLevel;var U=F(h.expirationTime<=b);b=e.unstable_now(),typeof U=="function"?h.callback=U:h===r(c)&&i(c),x(b)}else i(c);h=r(c)}if(h!==null)var ne=!0;else{var me=r(d);me!==null&&R(v,me.startTime-b),ne=!1}return ne}finally{h=null,m=L,S=!1}}var A=!1,y=null,T=-1,$=5,z=-1;function G(){return!(e.unstable_now()-z<$)}function ee(){if(y!==null){var C=e.unstable_now();z=C;var b=!0;try{b=y(!0,C)}finally{b?I():(A=!1,y=null)}}else A=!1}var I;if(typeof f=="function")I=function(){f(ee)};else if(typeof MessageChannel<"u"){var w=new MessageChannel,_=w.port2;w.port1.onmessage=ee,I=function(){_.postMessage(null)}}else I=function(){M(ee,0)};function Z(C){y=C,A||(A=!0,I())}function R(C,b){T=M(function(){C(e.unstable_now())},b)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(C){C.callback=null},e.unstable_continueExecution=function(){g||S||(g=!0,Z(j))},e.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<C?Math.floor(1e3/C):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return r(c)},e.unstable_next=function(C){switch(m){case 1:case 2:case 3:var b=3;break;default:b=m}var L=m;m=b;try{return C()}finally{m=L}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(C,b){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var L=m;m=C;try{return b()}finally{m=L}},e.unstable_scheduleCallback=function(C,b,L){var F=e.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?F+L:F):L=F,C){case 1:var U=-1;break;case 2:U=250;break;case 5:U=1073741823;break;case 4:U=1e4;break;default:U=5e3}return U=L+U,C={id:u++,callback:b,priorityLevel:C,startTime:L,expirationTime:U,sortIndex:-1},L>F?(C.sortIndex=L,t(d,C),r(c)===null&&C===r(d)&&(N?(p(T),T=-1):N=!0,R(v,L-F))):(C.sortIndex=U,t(c,C),g||S||(g=!0,Z(j))),C},e.unstable_shouldYield=G,e.unstable_wrapCallback=function(C){var b=m;return function(){var L=m;m=b;try{return C.apply(this,arguments)}finally{m=L}}}})(Mu);Au.exports=Mu;var lg=Au.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cg=k,st=lg;function P(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Tu=new Set,xi={};function Qn(e,t){jr(e,t),jr(e+"Capture",t)}function jr(e,t){for(xi[e]=t,e=0;e<t.length;e++)Tu.add(t[e])}var Wt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Po=Object.prototype.hasOwnProperty,dg=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,id={},sd={};function hg(e){return Po.call(sd,e)?!0:Po.call(id,e)?!1:dg.test(e)?sd[e]=!0:(id[e]=!0,!1)}function ug(e,t,r,i){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return i?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function pg(e,t,r,i){if(t===null||typeof t>"u"||ug(e,t,r,i))return!0;if(i)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function $e(e,t,r,i,s,a,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=i,this.attributeNamespace=s,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var Ce={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ce[e]=new $e(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ce[t]=new $e(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ce[e]=new $e(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ce[e]=new $e(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ce[e]=new $e(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ce[e]=new $e(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ce[e]=new $e(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ce[e]=new $e(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ce[e]=new $e(e,5,!1,e.toLowerCase(),null,!1,!1)});var Vl=/[\-:]([a-z])/g;function ql(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Vl,ql);Ce[t]=new $e(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Vl,ql);Ce[t]=new $e(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Vl,ql);Ce[t]=new $e(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ce[e]=new $e(e,1,!1,e.toLowerCase(),null,!1,!1)});Ce.xlinkHref=new $e("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ce[e]=new $e(e,1,!1,e.toLowerCase(),null,!0,!0)});function Yl(e,t,r,i){var s=Ce.hasOwnProperty(t)?Ce[t]:null;(s!==null?s.type!==0:i||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(pg(t,r,s,i)&&(r=null),i||s===null?hg(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):s.mustUseProperty?e[s.propertyName]=r===null?s.type===3?!1:"":r:(t=s.attributeName,i=s.attributeNamespace,r===null?e.removeAttribute(t):(s=s.type,r=s===3||s===4&&r===!0?"":""+r,i?e.setAttributeNS(i,t,r):e.setAttribute(t,r))))}var Yt=cg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Zi=Symbol.for("react.element"),ir=Symbol.for("react.portal"),sr=Symbol.for("react.fragment"),Gl=Symbol.for("react.strict_mode"),zo=Symbol.for("react.profiler"),Pu=Symbol.for("react.provider"),zu=Symbol.for("react.context"),Kl=Symbol.for("react.forward_ref"),Oo=Symbol.for("react.suspense"),Lo=Symbol.for("react.suspense_list"),Ql=Symbol.for("react.memo"),Jt=Symbol.for("react.lazy"),Ou=Symbol.for("react.offscreen"),ad=Symbol.iterator;function Ur(e){return e===null||typeof e!="object"?null:(e=ad&&e[ad]||e["@@iterator"],typeof e=="function"?e:null)}var ce=Object.assign,Ba;function ti(e){if(Ba===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);Ba=t&&t[1]||""}return`
`+Ba+e}var Ua=!1;function Wa(e,t){if(!e||Ua)return"";Ua=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var i=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){i=d}e.call(t.prototype)}else{try{throw Error()}catch(d){i=d}e()}}catch(d){if(d&&i&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),a=i.stack.split(`
`),o=s.length-1,l=a.length-1;1<=o&&0<=l&&s[o]!==a[l];)l--;for(;1<=o&&0<=l;o--,l--)if(s[o]!==a[l]){if(o!==1||l!==1)do if(o--,l--,0>l||s[o]!==a[l]){var c=`
`+s[o].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=o&&0<=l);break}}}finally{Ua=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?ti(e):""}function fg(e){switch(e.tag){case 5:return ti(e.type);case 16:return ti("Lazy");case 13:return ti("Suspense");case 19:return ti("SuspenseList");case 0:case 2:case 15:return e=Wa(e.type,!1),e;case 11:return e=Wa(e.type.render,!1),e;case 1:return e=Wa(e.type,!0),e;default:return""}}function Io(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case sr:return"Fragment";case ir:return"Portal";case zo:return"Profiler";case Gl:return"StrictMode";case Oo:return"Suspense";case Lo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case zu:return(e.displayName||"Context")+".Consumer";case Pu:return(e._context.displayName||"Context")+".Provider";case Kl:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ql:return t=e.displayName||null,t!==null?t:Io(e.type)||"Memo";case Jt:t=e._payload,e=e._init;try{return Io(e(t))}catch{}}return null}function mg(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Io(t);case 8:return t===Gl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function yn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Lu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function gg(e){var t=Lu(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var s=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(o){i=""+o,a.call(this,o)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Xi(e){e._valueTracker||(e._valueTracker=gg(e))}function Iu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),i="";return e&&(i=Lu(e)?e.checked?"true":"false":e.value),e=i,e!==r?(t.setValue(e),!0):!1}function Ds(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _o(e,t){var r=t.checked;return ce({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function od(e,t){var r=t.defaultValue==null?"":t.defaultValue,i=t.checked!=null?t.checked:t.defaultChecked;r=yn(t.value!=null?t.value:r),e._wrapperState={initialChecked:i,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function _u(e,t){t=t.checked,t!=null&&Yl(e,"checked",t,!1)}function Do(e,t){_u(e,t);var r=yn(t.value),i=t.type;if(r!=null)i==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(i==="submit"||i==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Fo(e,t.type,r):t.hasOwnProperty("defaultValue")&&Fo(e,t.type,yn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ld(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var i=t.type;if(!(i!=="submit"&&i!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Fo(e,t,r){(t!=="number"||Ds(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var ni=Array.isArray;function gr(e,t,r,i){if(e=e.options,t){t={};for(var s=0;s<r.length;s++)t["$"+r[s]]=!0;for(r=0;r<e.length;r++)s=t.hasOwnProperty("$"+e[r].value),e[r].selected!==s&&(e[r].selected=s),s&&i&&(e[r].defaultSelected=!0)}else{for(r=""+yn(r),t=null,s=0;s<e.length;s++){if(e[s].value===r){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function $o(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(P(91));return ce({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function cd(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(P(92));if(ni(r)){if(1<r.length)throw Error(P(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:yn(r)}}function Du(e,t){var r=yn(t.value),i=yn(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),i!=null&&(e.defaultValue=""+i)}function dd(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Fu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Fu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ji,$u=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,i,s){MSApp.execUnsafeLocalFunction(function(){return e(t,r,i,s)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ji=Ji||document.createElement("div"),Ji.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ji.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function yi(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var oi={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},xg=["Webkit","ms","Moz","O"];Object.keys(oi).forEach(function(e){xg.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),oi[t]=oi[e]})});function Bu(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||oi.hasOwnProperty(e)&&oi[e]?(""+t).trim():t+"px"}function Uu(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var i=r.indexOf("--")===0,s=Bu(r,t[r],i);r==="float"&&(r="cssFloat"),i?e.setProperty(r,s):e[r]=s}}var yg=ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Uo(e,t){if(t){if(yg[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(P(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(P(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(P(61))}if(t.style!=null&&typeof t.style!="object")throw Error(P(62))}}function Wo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ho=null;function Zl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Vo=null,xr=null,yr=null;function hd(e){if(e=Wi(e)){if(typeof Vo!="function")throw Error(P(280));var t=e.stateNode;t&&(t=wa(t),Vo(e.stateNode,e.type,t))}}function Wu(e){xr?yr?yr.push(e):yr=[e]:xr=e}function Hu(){if(xr){var e=xr,t=yr;if(yr=xr=null,hd(e),t)for(e=0;e<t.length;e++)hd(t[e])}}function Vu(e,t){return e(t)}function qu(){}var Ha=!1;function Yu(e,t,r){if(Ha)return e(t,r);Ha=!0;try{return Vu(e,t,r)}finally{Ha=!1,(xr!==null||yr!==null)&&(qu(),Hu())}}function wi(e,t){var r=e.stateNode;if(r===null)return null;var i=wa(r);if(i===null)return null;r=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(P(231,t,typeof r));return r}var qo=!1;if(Wt)try{var Wr={};Object.defineProperty(Wr,"passive",{get:function(){qo=!0}}),window.addEventListener("test",Wr,Wr),window.removeEventListener("test",Wr,Wr)}catch{qo=!1}function wg(e,t,r,i,s,a,o,l,c){var d=Array.prototype.slice.call(arguments,3);try{t.apply(r,d)}catch(u){this.onError(u)}}var li=!1,Fs=null,$s=!1,Yo=null,vg={onError:function(e){li=!0,Fs=e}};function bg(e,t,r,i,s,a,o,l,c){li=!1,Fs=null,wg.apply(vg,arguments)}function jg(e,t,r,i,s,a,o,l,c){if(bg.apply(this,arguments),li){if(li){var d=Fs;li=!1,Fs=null}else throw Error(P(198));$s||($s=!0,Yo=d)}}function Zn(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function Gu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ud(e){if(Zn(e)!==e)throw Error(P(188))}function kg(e){var t=e.alternate;if(!t){if(t=Zn(e),t===null)throw Error(P(188));return t!==e?null:e}for(var r=e,i=t;;){var s=r.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){r=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===r)return ud(s),e;if(a===i)return ud(s),t;a=a.sibling}throw Error(P(188))}if(r.return!==i.return)r=s,i=a;else{for(var o=!1,l=s.child;l;){if(l===r){o=!0,r=s,i=a;break}if(l===i){o=!0,i=s,r=a;break}l=l.sibling}if(!o){for(l=a.child;l;){if(l===r){o=!0,r=a,i=s;break}if(l===i){o=!0,i=a,r=s;break}l=l.sibling}if(!o)throw Error(P(189))}}if(r.alternate!==i)throw Error(P(190))}if(r.tag!==3)throw Error(P(188));return r.stateNode.current===r?e:t}function Ku(e){return e=kg(e),e!==null?Qu(e):null}function Qu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Qu(e);if(t!==null)return t;e=e.sibling}return null}var Zu=st.unstable_scheduleCallback,pd=st.unstable_cancelCallback,Sg=st.unstable_shouldYield,Eg=st.unstable_requestPaint,he=st.unstable_now,Ng=st.unstable_getCurrentPriorityLevel,Xl=st.unstable_ImmediatePriority,Xu=st.unstable_UserBlockingPriority,Bs=st.unstable_NormalPriority,Cg=st.unstable_LowPriority,Ju=st.unstable_IdlePriority,ma=null,Tt=null;function Rg(e){if(Tt&&typeof Tt.onCommitFiberRoot=="function")try{Tt.onCommitFiberRoot(ma,e,void 0,(e.current.flags&128)===128)}catch{}}var Et=Math.clz32?Math.clz32:Tg,Ag=Math.log,Mg=Math.LN2;function Tg(e){return e>>>=0,e===0?32:31-(Ag(e)/Mg|0)|0}var es=64,ts=4194304;function ri(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Us(e,t){var r=e.pendingLanes;if(r===0)return 0;var i=0,s=e.suspendedLanes,a=e.pingedLanes,o=r&268435455;if(o!==0){var l=o&~s;l!==0?i=ri(l):(a&=o,a!==0&&(i=ri(a)))}else o=r&~s,o!==0?i=ri(o):a!==0&&(i=ri(a));if(i===0)return 0;if(t!==0&&t!==i&&!(t&s)&&(s=i&-i,a=t&-t,s>=a||s===16&&(a&4194240)!==0))return t;if(i&4&&(i|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=i;0<t;)r=31-Et(t),s=1<<r,i|=e[r],t&=~s;return i}function Pg(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zg(e,t){for(var r=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-Et(a),l=1<<o,c=s[o];c===-1?(!(l&r)||l&i)&&(s[o]=Pg(l,t)):c<=t&&(e.expiredLanes|=l),a&=~l}}function Go(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ep(){var e=es;return es<<=1,!(es&4194240)&&(es=64),e}function Va(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function Bi(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Et(t),e[t]=r}function Og(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var i=e.eventTimes;for(e=e.expirationTimes;0<r;){var s=31-Et(r),a=1<<s;t[s]=0,i[s]=-1,e[s]=-1,r&=~a}}function Jl(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var i=31-Et(r),s=1<<i;s&t|e[i]&t&&(e[i]|=t),r&=~s}}var X=0;function tp(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var np,ec,rp,ip,sp,Ko=!1,ns=[],cn=null,dn=null,hn=null,vi=new Map,bi=new Map,tn=[],Lg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fd(e,t){switch(e){case"focusin":case"focusout":cn=null;break;case"dragenter":case"dragleave":dn=null;break;case"mouseover":case"mouseout":hn=null;break;case"pointerover":case"pointerout":vi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":bi.delete(t.pointerId)}}function Hr(e,t,r,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:r,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Wi(t),t!==null&&ec(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function Ig(e,t,r,i,s){switch(t){case"focusin":return cn=Hr(cn,e,t,r,i,s),!0;case"dragenter":return dn=Hr(dn,e,t,r,i,s),!0;case"mouseover":return hn=Hr(hn,e,t,r,i,s),!0;case"pointerover":var a=s.pointerId;return vi.set(a,Hr(vi.get(a)||null,e,t,r,i,s)),!0;case"gotpointercapture":return a=s.pointerId,bi.set(a,Hr(bi.get(a)||null,e,t,r,i,s)),!0}return!1}function ap(e){var t=On(e.target);if(t!==null){var r=Zn(t);if(r!==null){if(t=r.tag,t===13){if(t=Gu(r),t!==null){e.blockedOn=t,sp(e.priority,function(){rp(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ss(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=Qo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var i=new r.constructor(r.type,r);Ho=i,r.target.dispatchEvent(i),Ho=null}else return t=Wi(r),t!==null&&ec(t),e.blockedOn=r,!1;t.shift()}return!0}function md(e,t,r){Ss(e)&&r.delete(t)}function _g(){Ko=!1,cn!==null&&Ss(cn)&&(cn=null),dn!==null&&Ss(dn)&&(dn=null),hn!==null&&Ss(hn)&&(hn=null),vi.forEach(md),bi.forEach(md)}function Vr(e,t){e.blockedOn===t&&(e.blockedOn=null,Ko||(Ko=!0,st.unstable_scheduleCallback(st.unstable_NormalPriority,_g)))}function ji(e){function t(s){return Vr(s,e)}if(0<ns.length){Vr(ns[0],e);for(var r=1;r<ns.length;r++){var i=ns[r];i.blockedOn===e&&(i.blockedOn=null)}}for(cn!==null&&Vr(cn,e),dn!==null&&Vr(dn,e),hn!==null&&Vr(hn,e),vi.forEach(t),bi.forEach(t),r=0;r<tn.length;r++)i=tn[r],i.blockedOn===e&&(i.blockedOn=null);for(;0<tn.length&&(r=tn[0],r.blockedOn===null);)ap(r),r.blockedOn===null&&tn.shift()}var wr=Yt.ReactCurrentBatchConfig,Ws=!0;function Dg(e,t,r,i){var s=X,a=wr.transition;wr.transition=null;try{X=1,tc(e,t,r,i)}finally{X=s,wr.transition=a}}function Fg(e,t,r,i){var s=X,a=wr.transition;wr.transition=null;try{X=4,tc(e,t,r,i)}finally{X=s,wr.transition=a}}function tc(e,t,r,i){if(Ws){var s=Qo(e,t,r,i);if(s===null)to(e,t,i,Hs,r),fd(e,i);else if(Ig(s,e,t,r,i))i.stopPropagation();else if(fd(e,i),t&4&&-1<Lg.indexOf(e)){for(;s!==null;){var a=Wi(s);if(a!==null&&np(a),a=Qo(e,t,r,i),a===null&&to(e,t,i,Hs,r),a===s)break;s=a}s!==null&&i.stopPropagation()}else to(e,t,i,null,r)}}var Hs=null;function Qo(e,t,r,i){if(Hs=null,e=Zl(i),e=On(e),e!==null)if(t=Zn(e),t===null)e=null;else if(r=t.tag,r===13){if(e=Gu(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Hs=e,null}function op(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ng()){case Xl:return 1;case Xu:return 4;case Bs:case Cg:return 16;case Ju:return 536870912;default:return 16}default:return 16}}var rn=null,nc=null,Es=null;function lp(){if(Es)return Es;var e,t=nc,r=t.length,i,s="value"in rn?rn.value:rn.textContent,a=s.length;for(e=0;e<r&&t[e]===s[e];e++);var o=r-e;for(i=1;i<=o&&t[r-i]===s[a-i];i++);return Es=s.slice(e,1<i?1-i:void 0)}function Ns(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function rs(){return!0}function gd(){return!1}function ot(e){function t(r,i,s,a,o){this._reactName=r,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(r=e[l],this[l]=r?r(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?rs:gd,this.isPropagationStopped=gd,this}return ce(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=rs)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=rs)},persist:function(){},isPersistent:rs}),t}var zr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rc=ot(zr),Ui=ce({},zr,{view:0,detail:0}),$g=ot(Ui),qa,Ya,qr,ga=ce({},Ui,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ic,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qr&&(qr&&e.type==="mousemove"?(qa=e.screenX-qr.screenX,Ya=e.screenY-qr.screenY):Ya=qa=0,qr=e),qa)},movementY:function(e){return"movementY"in e?e.movementY:Ya}}),xd=ot(ga),Bg=ce({},ga,{dataTransfer:0}),Ug=ot(Bg),Wg=ce({},Ui,{relatedTarget:0}),Ga=ot(Wg),Hg=ce({},zr,{animationName:0,elapsedTime:0,pseudoElement:0}),Vg=ot(Hg),qg=ce({},zr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Yg=ot(qg),Gg=ce({},zr,{data:0}),yd=ot(Gg),Kg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Zg[e])?!!t[e]:!1}function ic(){return Xg}var Jg=ce({},Ui,{key:function(e){if(e.key){var t=Kg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ns(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Qg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ic,charCode:function(e){return e.type==="keypress"?Ns(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ns(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ex=ot(Jg),tx=ce({},ga,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wd=ot(tx),nx=ce({},Ui,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ic}),rx=ot(nx),ix=ce({},zr,{propertyName:0,elapsedTime:0,pseudoElement:0}),sx=ot(ix),ax=ce({},ga,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ox=ot(ax),lx=[9,13,27,32],sc=Wt&&"CompositionEvent"in window,ci=null;Wt&&"documentMode"in document&&(ci=document.documentMode);var cx=Wt&&"TextEvent"in window&&!ci,cp=Wt&&(!sc||ci&&8<ci&&11>=ci),vd=" ",bd=!1;function dp(e,t){switch(e){case"keyup":return lx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ar=!1;function dx(e,t){switch(e){case"compositionend":return hp(t);case"keypress":return t.which!==32?null:(bd=!0,vd);case"textInput":return e=t.data,e===vd&&bd?null:e;default:return null}}function hx(e,t){if(ar)return e==="compositionend"||!sc&&dp(e,t)?(e=lp(),Es=nc=rn=null,ar=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return cp&&t.locale!=="ko"?null:t.data;default:return null}}var ux={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!ux[e.type]:t==="textarea"}function up(e,t,r,i){Wu(i),t=Vs(t,"onChange"),0<t.length&&(r=new rc("onChange","change",null,r,i),e.push({event:r,listeners:t}))}var di=null,ki=null;function px(e){kp(e,0)}function xa(e){var t=cr(e);if(Iu(t))return e}function fx(e,t){if(e==="change")return t}var pp=!1;if(Wt){var Ka;if(Wt){var Qa="oninput"in document;if(!Qa){var kd=document.createElement("div");kd.setAttribute("oninput","return;"),Qa=typeof kd.oninput=="function"}Ka=Qa}else Ka=!1;pp=Ka&&(!document.documentMode||9<document.documentMode)}function Sd(){di&&(di.detachEvent("onpropertychange",fp),ki=di=null)}function fp(e){if(e.propertyName==="value"&&xa(ki)){var t=[];up(t,ki,e,Zl(e)),Yu(px,t)}}function mx(e,t,r){e==="focusin"?(Sd(),di=t,ki=r,di.attachEvent("onpropertychange",fp)):e==="focusout"&&Sd()}function gx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return xa(ki)}function xx(e,t){if(e==="click")return xa(t)}function yx(e,t){if(e==="input"||e==="change")return xa(t)}function wx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ct=typeof Object.is=="function"?Object.is:wx;function Si(e,t){if(Ct(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(i=0;i<r.length;i++){var s=r[i];if(!Po.call(t,s)||!Ct(e[s],t[s]))return!1}return!0}function Ed(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Nd(e,t){var r=Ed(e);e=0;for(var i;r;){if(r.nodeType===3){if(i=e+r.textContent.length,e<=t&&i>=t)return{node:r,offset:t-e};e=i}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Ed(r)}}function mp(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?mp(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function gp(){for(var e=window,t=Ds();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Ds(e.document)}return t}function ac(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function vx(e){var t=gp(),r=e.focusedElem,i=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&mp(r.ownerDocument.documentElement,r)){if(i!==null&&ac(r)){if(t=i.start,e=i.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var s=r.textContent.length,a=Math.min(i.start,s);i=i.end===void 0?a:Math.min(i.end,s),!e.extend&&a>i&&(s=i,i=a,a=s),s=Nd(r,a);var o=Nd(r,i);s&&o&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(s.node,s.offset),e.removeAllRanges(),a>i?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var bx=Wt&&"documentMode"in document&&11>=document.documentMode,or=null,Zo=null,hi=null,Xo=!1;function Cd(e,t,r){var i=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Xo||or==null||or!==Ds(i)||(i=or,"selectionStart"in i&&ac(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),hi&&Si(hi,i)||(hi=i,i=Vs(Zo,"onSelect"),0<i.length&&(t=new rc("onSelect","select",null,t,r),e.push({event:t,listeners:i}),t.target=or)))}function is(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var lr={animationend:is("Animation","AnimationEnd"),animationiteration:is("Animation","AnimationIteration"),animationstart:is("Animation","AnimationStart"),transitionend:is("Transition","TransitionEnd")},Za={},xp={};Wt&&(xp=document.createElement("div").style,"AnimationEvent"in window||(delete lr.animationend.animation,delete lr.animationiteration.animation,delete lr.animationstart.animation),"TransitionEvent"in window||delete lr.transitionend.transition);function ya(e){if(Za[e])return Za[e];if(!lr[e])return e;var t=lr[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in xp)return Za[e]=t[r];return e}var yp=ya("animationend"),wp=ya("animationiteration"),vp=ya("animationstart"),bp=ya("transitionend"),jp=new Map,Rd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function bn(e,t){jp.set(e,t),Qn(t,[e])}for(var Xa=0;Xa<Rd.length;Xa++){var Ja=Rd[Xa],jx=Ja.toLowerCase(),kx=Ja[0].toUpperCase()+Ja.slice(1);bn(jx,"on"+kx)}bn(yp,"onAnimationEnd");bn(wp,"onAnimationIteration");bn(vp,"onAnimationStart");bn("dblclick","onDoubleClick");bn("focusin","onFocus");bn("focusout","onBlur");bn(bp,"onTransitionEnd");jr("onMouseEnter",["mouseout","mouseover"]);jr("onMouseLeave",["mouseout","mouseover"]);jr("onPointerEnter",["pointerout","pointerover"]);jr("onPointerLeave",["pointerout","pointerover"]);Qn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ii="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sx=new Set("cancel close invalid load scroll toggle".split(" ").concat(ii));function Ad(e,t,r){var i=e.type||"unknown-event";e.currentTarget=r,jg(i,t,void 0,e),e.currentTarget=null}function kp(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var i=e[r],s=i.event;i=i.listeners;e:{var a=void 0;if(t)for(var o=i.length-1;0<=o;o--){var l=i[o],c=l.instance,d=l.currentTarget;if(l=l.listener,c!==a&&s.isPropagationStopped())break e;Ad(s,l,d),a=c}else for(o=0;o<i.length;o++){if(l=i[o],c=l.instance,d=l.currentTarget,l=l.listener,c!==a&&s.isPropagationStopped())break e;Ad(s,l,d),a=c}}}if($s)throw e=Yo,$s=!1,Yo=null,e}function re(e,t){var r=t[rl];r===void 0&&(r=t[rl]=new Set);var i=e+"__bubble";r.has(i)||(Sp(t,e,2,!1),r.add(i))}function eo(e,t,r){var i=0;t&&(i|=4),Sp(r,e,i,t)}var ss="_reactListening"+Math.random().toString(36).slice(2);function Ei(e){if(!e[ss]){e[ss]=!0,Tu.forEach(function(r){r!=="selectionchange"&&(Sx.has(r)||eo(r,!1,e),eo(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ss]||(t[ss]=!0,eo("selectionchange",!1,t))}}function Sp(e,t,r,i){switch(op(t)){case 1:var s=Dg;break;case 4:s=Fg;break;default:s=tc}r=s.bind(null,t,r,e),s=void 0,!qo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,r,{capture:!0,passive:s}):e.addEventListener(t,r,!0):s!==void 0?e.addEventListener(t,r,{passive:s}):e.addEventListener(t,r,!1)}function to(e,t,r,i,s){var a=i;if(!(t&1)&&!(t&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var l=i.stateNode.containerInfo;if(l===s||l.nodeType===8&&l.parentNode===s)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;o=o.return}for(;l!==null;){if(o=On(l),o===null)return;if(c=o.tag,c===5||c===6){i=a=o;continue e}l=l.parentNode}}i=i.return}Yu(function(){var d=a,u=Zl(r),h=[];e:{var m=jp.get(e);if(m!==void 0){var S=rc,g=e;switch(e){case"keypress":if(Ns(r)===0)break e;case"keydown":case"keyup":S=ex;break;case"focusin":g="focus",S=Ga;break;case"focusout":g="blur",S=Ga;break;case"beforeblur":case"afterblur":S=Ga;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=xd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=Ug;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=rx;break;case yp:case wp:case vp:S=Vg;break;case bp:S=sx;break;case"scroll":S=$g;break;case"wheel":S=ox;break;case"copy":case"cut":case"paste":S=Yg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=wd}var N=(t&4)!==0,M=!N&&e==="scroll",p=N?m!==null?m+"Capture":null:m;N=[];for(var f=d,x;f!==null;){x=f;var v=x.stateNode;if(x.tag===5&&v!==null&&(x=v,p!==null&&(v=wi(f,p),v!=null&&N.push(Ni(f,v,x)))),M)break;f=f.return}0<N.length&&(m=new S(m,g,null,r,u),h.push({event:m,listeners:N}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",m&&r!==Ho&&(g=r.relatedTarget||r.fromElement)&&(On(g)||g[Ht]))break e;if((S||m)&&(m=u.window===u?u:(m=u.ownerDocument)?m.defaultView||m.parentWindow:window,S?(g=r.relatedTarget||r.toElement,S=d,g=g?On(g):null,g!==null&&(M=Zn(g),g!==M||g.tag!==5&&g.tag!==6)&&(g=null)):(S=null,g=d),S!==g)){if(N=xd,v="onMouseLeave",p="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(N=wd,v="onPointerLeave",p="onPointerEnter",f="pointer"),M=S==null?m:cr(S),x=g==null?m:cr(g),m=new N(v,f+"leave",S,r,u),m.target=M,m.relatedTarget=x,v=null,On(u)===d&&(N=new N(p,f+"enter",g,r,u),N.target=x,N.relatedTarget=M,v=N),M=v,S&&g)t:{for(N=S,p=g,f=0,x=N;x;x=er(x))f++;for(x=0,v=p;v;v=er(v))x++;for(;0<f-x;)N=er(N),f--;for(;0<x-f;)p=er(p),x--;for(;f--;){if(N===p||p!==null&&N===p.alternate)break t;N=er(N),p=er(p)}N=null}else N=null;S!==null&&Md(h,m,S,N,!1),g!==null&&M!==null&&Md(h,M,g,N,!0)}}e:{if(m=d?cr(d):window,S=m.nodeName&&m.nodeName.toLowerCase(),S==="select"||S==="input"&&m.type==="file")var j=fx;else if(jd(m))if(pp)j=yx;else{j=gx;var A=mx}else(S=m.nodeName)&&S.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(j=xx);if(j&&(j=j(e,d))){up(h,j,r,u);break e}A&&A(e,m,d),e==="focusout"&&(A=m._wrapperState)&&A.controlled&&m.type==="number"&&Fo(m,"number",m.value)}switch(A=d?cr(d):window,e){case"focusin":(jd(A)||A.contentEditable==="true")&&(or=A,Zo=d,hi=null);break;case"focusout":hi=Zo=or=null;break;case"mousedown":Xo=!0;break;case"contextmenu":case"mouseup":case"dragend":Xo=!1,Cd(h,r,u);break;case"selectionchange":if(bx)break;case"keydown":case"keyup":Cd(h,r,u)}var y;if(sc)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else ar?dp(e,r)&&(T="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(T="onCompositionStart");T&&(cp&&r.locale!=="ko"&&(ar||T!=="onCompositionStart"?T==="onCompositionEnd"&&ar&&(y=lp()):(rn=u,nc="value"in rn?rn.value:rn.textContent,ar=!0)),A=Vs(d,T),0<A.length&&(T=new yd(T,e,null,r,u),h.push({event:T,listeners:A}),y?T.data=y:(y=hp(r),y!==null&&(T.data=y)))),(y=cx?dx(e,r):hx(e,r))&&(d=Vs(d,"onBeforeInput"),0<d.length&&(u=new yd("onBeforeInput","beforeinput",null,r,u),h.push({event:u,listeners:d}),u.data=y))}kp(h,t)})}function Ni(e,t,r){return{instance:e,listener:t,currentTarget:r}}function Vs(e,t){for(var r=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;s.tag===5&&a!==null&&(s=a,a=wi(e,r),a!=null&&i.unshift(Ni(e,a,s)),a=wi(e,t),a!=null&&i.push(Ni(e,a,s))),e=e.return}return i}function er(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Md(e,t,r,i,s){for(var a=t._reactName,o=[];r!==null&&r!==i;){var l=r,c=l.alternate,d=l.stateNode;if(c!==null&&c===i)break;l.tag===5&&d!==null&&(l=d,s?(c=wi(r,a),c!=null&&o.unshift(Ni(r,c,l))):s||(c=wi(r,a),c!=null&&o.push(Ni(r,c,l)))),r=r.return}o.length!==0&&e.push({event:t,listeners:o})}var Ex=/\r\n?/g,Nx=/\u0000|\uFFFD/g;function Td(e){return(typeof e=="string"?e:""+e).replace(Ex,`
`).replace(Nx,"")}function as(e,t,r){if(t=Td(t),Td(e)!==t&&r)throw Error(P(425))}function qs(){}var Jo=null,el=null;function tl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var nl=typeof setTimeout=="function"?setTimeout:void 0,Cx=typeof clearTimeout=="function"?clearTimeout:void 0,Pd=typeof Promise=="function"?Promise:void 0,Rx=typeof queueMicrotask=="function"?queueMicrotask:typeof Pd<"u"?function(e){return Pd.resolve(null).then(e).catch(Ax)}:nl;function Ax(e){setTimeout(function(){throw e})}function no(e,t){var r=t,i=0;do{var s=r.nextSibling;if(e.removeChild(r),s&&s.nodeType===8)if(r=s.data,r==="/$"){if(i===0){e.removeChild(s),ji(t);return}i--}else r!=="$"&&r!=="$?"&&r!=="$!"||i++;r=s}while(r);ji(t)}function un(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function zd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var Or=Math.random().toString(36).slice(2),Mt="__reactFiber$"+Or,Ci="__reactProps$"+Or,Ht="__reactContainer$"+Or,rl="__reactEvents$"+Or,Mx="__reactListeners$"+Or,Tx="__reactHandles$"+Or;function On(e){var t=e[Mt];if(t)return t;for(var r=e.parentNode;r;){if(t=r[Ht]||r[Mt]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=zd(e);e!==null;){if(r=e[Mt])return r;e=zd(e)}return t}e=r,r=e.parentNode}return null}function Wi(e){return e=e[Mt]||e[Ht],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function cr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(P(33))}function wa(e){return e[Ci]||null}var il=[],dr=-1;function jn(e){return{current:e}}function se(e){0>dr||(e.current=il[dr],il[dr]=null,dr--)}function te(e,t){dr++,il[dr]=e.current,e.current=t}var wn={},Le=jn(wn),qe=jn(!1),Bn=wn;function kr(e,t){var r=e.type.contextTypes;if(!r)return wn;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===t)return i.__reactInternalMemoizedMaskedChildContext;var s={},a;for(a in r)s[a]=t[a];return i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=s),s}function Ye(e){return e=e.childContextTypes,e!=null}function Ys(){se(qe),se(Le)}function Od(e,t,r){if(Le.current!==wn)throw Error(P(168));te(Le,t),te(qe,r)}function Ep(e,t,r){var i=e.stateNode;if(t=t.childContextTypes,typeof i.getChildContext!="function")return r;i=i.getChildContext();for(var s in i)if(!(s in t))throw Error(P(108,mg(e)||"Unknown",s));return ce({},r,i)}function Gs(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||wn,Bn=Le.current,te(Le,e),te(qe,qe.current),!0}function Ld(e,t,r){var i=e.stateNode;if(!i)throw Error(P(169));r?(e=Ep(e,t,Bn),i.__reactInternalMemoizedMergedChildContext=e,se(qe),se(Le),te(Le,e)):se(qe),te(qe,r)}var Dt=null,va=!1,ro=!1;function Np(e){Dt===null?Dt=[e]:Dt.push(e)}function Px(e){va=!0,Np(e)}function kn(){if(!ro&&Dt!==null){ro=!0;var e=0,t=X;try{var r=Dt;for(X=1;e<r.length;e++){var i=r[e];do i=i(!0);while(i!==null)}Dt=null,va=!1}catch(s){throw Dt!==null&&(Dt=Dt.slice(e+1)),Zu(Xl,kn),s}finally{X=t,ro=!1}}return null}var hr=[],ur=0,Ks=null,Qs=0,lt=[],ct=0,Un=null,Ft=1,$t="";function Pn(e,t){hr[ur++]=Qs,hr[ur++]=Ks,Ks=e,Qs=t}function Cp(e,t,r){lt[ct++]=Ft,lt[ct++]=$t,lt[ct++]=Un,Un=e;var i=Ft;e=$t;var s=32-Et(i)-1;i&=~(1<<s),r+=1;var a=32-Et(t)+s;if(30<a){var o=s-s%5;a=(i&(1<<o)-1).toString(32),i>>=o,s-=o,Ft=1<<32-Et(t)+s|r<<s|i,$t=a+e}else Ft=1<<a|r<<s|i,$t=e}function oc(e){e.return!==null&&(Pn(e,1),Cp(e,1,0))}function lc(e){for(;e===Ks;)Ks=hr[--ur],hr[ur]=null,Qs=hr[--ur],hr[ur]=null;for(;e===Un;)Un=lt[--ct],lt[ct]=null,$t=lt[--ct],lt[ct]=null,Ft=lt[--ct],lt[ct]=null}var it=null,rt=null,ae=!1,kt=null;function Rp(e,t){var r=dt(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function Id(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,it=e,rt=un(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,it=e,rt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=Un!==null?{id:Ft,overflow:$t}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=dt(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,it=e,rt=null,!0):!1;default:return!1}}function sl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function al(e){if(ae){var t=rt;if(t){var r=t;if(!Id(e,t)){if(sl(e))throw Error(P(418));t=un(r.nextSibling);var i=it;t&&Id(e,t)?Rp(i,r):(e.flags=e.flags&-4097|2,ae=!1,it=e)}}else{if(sl(e))throw Error(P(418));e.flags=e.flags&-4097|2,ae=!1,it=e}}}function _d(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;it=e}function os(e){if(e!==it)return!1;if(!ae)return _d(e),ae=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!tl(e.type,e.memoizedProps)),t&&(t=rt)){if(sl(e))throw Ap(),Error(P(418));for(;t;)Rp(e,t),t=un(t.nextSibling)}if(_d(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(P(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){rt=un(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}rt=null}}else rt=it?un(e.stateNode.nextSibling):null;return!0}function Ap(){for(var e=rt;e;)e=un(e.nextSibling)}function Sr(){rt=it=null,ae=!1}function cc(e){kt===null?kt=[e]:kt.push(e)}var zx=Yt.ReactCurrentBatchConfig;function Yr(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(P(309));var i=r.stateNode}if(!i)throw Error(P(147,e));var s=i,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(o){var l=s.refs;o===null?delete l[a]:l[a]=o},t._stringRef=a,t)}if(typeof e!="string")throw Error(P(284));if(!r._owner)throw Error(P(290,e))}return e}function ls(e,t){throw e=Object.prototype.toString.call(t),Error(P(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Dd(e){var t=e._init;return t(e._payload)}function Mp(e){function t(p,f){if(e){var x=p.deletions;x===null?(p.deletions=[f],p.flags|=16):x.push(f)}}function r(p,f){if(!e)return null;for(;f!==null;)t(p,f),f=f.sibling;return null}function i(p,f){for(p=new Map;f!==null;)f.key!==null?p.set(f.key,f):p.set(f.index,f),f=f.sibling;return p}function s(p,f){return p=gn(p,f),p.index=0,p.sibling=null,p}function a(p,f,x){return p.index=x,e?(x=p.alternate,x!==null?(x=x.index,x<f?(p.flags|=2,f):x):(p.flags|=2,f)):(p.flags|=1048576,f)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function l(p,f,x,v){return f===null||f.tag!==6?(f=ho(x,p.mode,v),f.return=p,f):(f=s(f,x),f.return=p,f)}function c(p,f,x,v){var j=x.type;return j===sr?u(p,f,x.props.children,v,x.key):f!==null&&(f.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Jt&&Dd(j)===f.type)?(v=s(f,x.props),v.ref=Yr(p,f,x),v.return=p,v):(v=zs(x.type,x.key,x.props,null,p.mode,v),v.ref=Yr(p,f,x),v.return=p,v)}function d(p,f,x,v){return f===null||f.tag!==4||f.stateNode.containerInfo!==x.containerInfo||f.stateNode.implementation!==x.implementation?(f=uo(x,p.mode,v),f.return=p,f):(f=s(f,x.children||[]),f.return=p,f)}function u(p,f,x,v,j){return f===null||f.tag!==7?(f=Fn(x,p.mode,v,j),f.return=p,f):(f=s(f,x),f.return=p,f)}function h(p,f,x){if(typeof f=="string"&&f!==""||typeof f=="number")return f=ho(""+f,p.mode,x),f.return=p,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Zi:return x=zs(f.type,f.key,f.props,null,p.mode,x),x.ref=Yr(p,null,f),x.return=p,x;case ir:return f=uo(f,p.mode,x),f.return=p,f;case Jt:var v=f._init;return h(p,v(f._payload),x)}if(ni(f)||Ur(f))return f=Fn(f,p.mode,x,null),f.return=p,f;ls(p,f)}return null}function m(p,f,x,v){var j=f!==null?f.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return j!==null?null:l(p,f,""+x,v);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Zi:return x.key===j?c(p,f,x,v):null;case ir:return x.key===j?d(p,f,x,v):null;case Jt:return j=x._init,m(p,f,j(x._payload),v)}if(ni(x)||Ur(x))return j!==null?null:u(p,f,x,v,null);ls(p,x)}return null}function S(p,f,x,v,j){if(typeof v=="string"&&v!==""||typeof v=="number")return p=p.get(x)||null,l(f,p,""+v,j);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Zi:return p=p.get(v.key===null?x:v.key)||null,c(f,p,v,j);case ir:return p=p.get(v.key===null?x:v.key)||null,d(f,p,v,j);case Jt:var A=v._init;return S(p,f,x,A(v._payload),j)}if(ni(v)||Ur(v))return p=p.get(x)||null,u(f,p,v,j,null);ls(f,v)}return null}function g(p,f,x,v){for(var j=null,A=null,y=f,T=f=0,$=null;y!==null&&T<x.length;T++){y.index>T?($=y,y=null):$=y.sibling;var z=m(p,y,x[T],v);if(z===null){y===null&&(y=$);break}e&&y&&z.alternate===null&&t(p,y),f=a(z,f,T),A===null?j=z:A.sibling=z,A=z,y=$}if(T===x.length)return r(p,y),ae&&Pn(p,T),j;if(y===null){for(;T<x.length;T++)y=h(p,x[T],v),y!==null&&(f=a(y,f,T),A===null?j=y:A.sibling=y,A=y);return ae&&Pn(p,T),j}for(y=i(p,y);T<x.length;T++)$=S(y,p,T,x[T],v),$!==null&&(e&&$.alternate!==null&&y.delete($.key===null?T:$.key),f=a($,f,T),A===null?j=$:A.sibling=$,A=$);return e&&y.forEach(function(G){return t(p,G)}),ae&&Pn(p,T),j}function N(p,f,x,v){var j=Ur(x);if(typeof j!="function")throw Error(P(150));if(x=j.call(x),x==null)throw Error(P(151));for(var A=j=null,y=f,T=f=0,$=null,z=x.next();y!==null&&!z.done;T++,z=x.next()){y.index>T?($=y,y=null):$=y.sibling;var G=m(p,y,z.value,v);if(G===null){y===null&&(y=$);break}e&&y&&G.alternate===null&&t(p,y),f=a(G,f,T),A===null?j=G:A.sibling=G,A=G,y=$}if(z.done)return r(p,y),ae&&Pn(p,T),j;if(y===null){for(;!z.done;T++,z=x.next())z=h(p,z.value,v),z!==null&&(f=a(z,f,T),A===null?j=z:A.sibling=z,A=z);return ae&&Pn(p,T),j}for(y=i(p,y);!z.done;T++,z=x.next())z=S(y,p,T,z.value,v),z!==null&&(e&&z.alternate!==null&&y.delete(z.key===null?T:z.key),f=a(z,f,T),A===null?j=z:A.sibling=z,A=z);return e&&y.forEach(function(ee){return t(p,ee)}),ae&&Pn(p,T),j}function M(p,f,x,v){if(typeof x=="object"&&x!==null&&x.type===sr&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Zi:e:{for(var j=x.key,A=f;A!==null;){if(A.key===j){if(j=x.type,j===sr){if(A.tag===7){r(p,A.sibling),f=s(A,x.props.children),f.return=p,p=f;break e}}else if(A.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Jt&&Dd(j)===A.type){r(p,A.sibling),f=s(A,x.props),f.ref=Yr(p,A,x),f.return=p,p=f;break e}r(p,A);break}else t(p,A);A=A.sibling}x.type===sr?(f=Fn(x.props.children,p.mode,v,x.key),f.return=p,p=f):(v=zs(x.type,x.key,x.props,null,p.mode,v),v.ref=Yr(p,f,x),v.return=p,p=v)}return o(p);case ir:e:{for(A=x.key;f!==null;){if(f.key===A)if(f.tag===4&&f.stateNode.containerInfo===x.containerInfo&&f.stateNode.implementation===x.implementation){r(p,f.sibling),f=s(f,x.children||[]),f.return=p,p=f;break e}else{r(p,f);break}else t(p,f);f=f.sibling}f=uo(x,p.mode,v),f.return=p,p=f}return o(p);case Jt:return A=x._init,M(p,f,A(x._payload),v)}if(ni(x))return g(p,f,x,v);if(Ur(x))return N(p,f,x,v);ls(p,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,f!==null&&f.tag===6?(r(p,f.sibling),f=s(f,x),f.return=p,p=f):(r(p,f),f=ho(x,p.mode,v),f.return=p,p=f),o(p)):r(p,f)}return M}var Er=Mp(!0),Tp=Mp(!1),Zs=jn(null),Xs=null,pr=null,dc=null;function hc(){dc=pr=Xs=null}function uc(e){var t=Zs.current;se(Zs),e._currentValue=t}function ol(e,t,r){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===r)break;e=e.return}}function vr(e,t){Xs=e,dc=pr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Ve=!0),e.firstContext=null)}function pt(e){var t=e._currentValue;if(dc!==e)if(e={context:e,memoizedValue:t,next:null},pr===null){if(Xs===null)throw Error(P(308));pr=e,Xs.dependencies={lanes:0,firstContext:e}}else pr=pr.next=e;return t}var Ln=null;function pc(e){Ln===null?Ln=[e]:Ln.push(e)}function Pp(e,t,r,i){var s=t.interleaved;return s===null?(r.next=r,pc(t)):(r.next=s.next,s.next=r),t.interleaved=r,Vt(e,i)}function Vt(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var en=!1;function fc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function zp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Bt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function pn(e,t,r){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,K&2){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,Vt(e,r)}return s=i.interleaved,s===null?(t.next=t,pc(i)):(t.next=s.next,s.next=t),i.interleaved=t,Vt(e,r)}function Cs(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var i=t.lanes;i&=e.pendingLanes,r|=i,t.lanes=r,Jl(e,r)}}function Fd(e,t){var r=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,r===i)){var s=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var o={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};a===null?s=a=o:a=a.next=o,r=r.next}while(r!==null);a===null?s=a=t:a=a.next=t}else s=a=t;r={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,effects:i.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function Js(e,t,r,i){var s=e.updateQueue;en=!1;var a=s.firstBaseUpdate,o=s.lastBaseUpdate,l=s.shared.pending;if(l!==null){s.shared.pending=null;var c=l,d=c.next;c.next=null,o===null?a=d:o.next=d,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,l=u.lastBaseUpdate,l!==o&&(l===null?u.firstBaseUpdate=d:l.next=d,u.lastBaseUpdate=c))}if(a!==null){var h=s.baseState;o=0,u=d=c=null,l=a;do{var m=l.lane,S=l.eventTime;if((i&m)===m){u!==null&&(u=u.next={eventTime:S,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var g=e,N=l;switch(m=t,S=r,N.tag){case 1:if(g=N.payload,typeof g=="function"){h=g.call(S,h,m);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=N.payload,m=typeof g=="function"?g.call(S,h,m):g,m==null)break e;h=ce({},h,m);break e;case 2:en=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,m=s.effects,m===null?s.effects=[l]:m.push(l))}else S={eventTime:S,lane:m,tag:l.tag,payload:l.payload,callback:l.callback,next:null},u===null?(d=u=S,c=h):u=u.next=S,o|=m;if(l=l.next,l===null){if(l=s.shared.pending,l===null)break;m=l,l=m.next,m.next=null,s.lastBaseUpdate=m,s.shared.pending=null}}while(!0);if(u===null&&(c=h),s.baseState=c,s.firstBaseUpdate=d,s.lastBaseUpdate=u,t=s.shared.interleaved,t!==null){s=t;do o|=s.lane,s=s.next;while(s!==t)}else a===null&&(s.shared.lanes=0);Hn|=o,e.lanes=o,e.memoizedState=h}}function $d(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var i=e[t],s=i.callback;if(s!==null){if(i.callback=null,i=r,typeof s!="function")throw Error(P(191,s));s.call(i)}}}var Hi={},Pt=jn(Hi),Ri=jn(Hi),Ai=jn(Hi);function In(e){if(e===Hi)throw Error(P(174));return e}function mc(e,t){switch(te(Ai,t),te(Ri,e),te(Pt,Hi),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Bo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Bo(t,e)}se(Pt),te(Pt,t)}function Nr(){se(Pt),se(Ri),se(Ai)}function Op(e){In(Ai.current);var t=In(Pt.current),r=Bo(t,e.type);t!==r&&(te(Ri,e),te(Pt,r))}function gc(e){Ri.current===e&&(se(Pt),se(Ri))}var oe=jn(0);function ea(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var io=[];function xc(){for(var e=0;e<io.length;e++)io[e]._workInProgressVersionPrimary=null;io.length=0}var Rs=Yt.ReactCurrentDispatcher,so=Yt.ReactCurrentBatchConfig,Wn=0,le=null,ge=null,be=null,ta=!1,ui=!1,Mi=0,Ox=0;function Re(){throw Error(P(321))}function yc(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!Ct(e[r],t[r]))return!1;return!0}function wc(e,t,r,i,s,a){if(Wn=a,le=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Rs.current=e===null||e.memoizedState===null?Dx:Fx,e=r(i,s),ui){a=0;do{if(ui=!1,Mi=0,25<=a)throw Error(P(301));a+=1,be=ge=null,t.updateQueue=null,Rs.current=$x,e=r(i,s)}while(ui)}if(Rs.current=na,t=ge!==null&&ge.next!==null,Wn=0,be=ge=le=null,ta=!1,t)throw Error(P(300));return e}function vc(){var e=Mi!==0;return Mi=0,e}function At(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return be===null?le.memoizedState=be=e:be=be.next=e,be}function ft(){if(ge===null){var e=le.alternate;e=e!==null?e.memoizedState:null}else e=ge.next;var t=be===null?le.memoizedState:be.next;if(t!==null)be=t,ge=e;else{if(e===null)throw Error(P(310));ge=e,e={memoizedState:ge.memoizedState,baseState:ge.baseState,baseQueue:ge.baseQueue,queue:ge.queue,next:null},be===null?le.memoizedState=be=e:be=be.next=e}return be}function Ti(e,t){return typeof t=="function"?t(e):t}function ao(e){var t=ft(),r=t.queue;if(r===null)throw Error(P(311));r.lastRenderedReducer=e;var i=ge,s=i.baseQueue,a=r.pending;if(a!==null){if(s!==null){var o=s.next;s.next=a.next,a.next=o}i.baseQueue=s=a,r.pending=null}if(s!==null){a=s.next,i=i.baseState;var l=o=null,c=null,d=a;do{var u=d.lane;if((Wn&u)===u)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),i=d.hasEagerState?d.eagerState:e(i,d.action);else{var h={lane:u,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(l=c=h,o=i):c=c.next=h,le.lanes|=u,Hn|=u}d=d.next}while(d!==null&&d!==a);c===null?o=i:c.next=l,Ct(i,t.memoizedState)||(Ve=!0),t.memoizedState=i,t.baseState=o,t.baseQueue=c,r.lastRenderedState=i}if(e=r.interleaved,e!==null){s=e;do a=s.lane,le.lanes|=a,Hn|=a,s=s.next;while(s!==e)}else s===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function oo(e){var t=ft(),r=t.queue;if(r===null)throw Error(P(311));r.lastRenderedReducer=e;var i=r.dispatch,s=r.pending,a=t.memoizedState;if(s!==null){r.pending=null;var o=s=s.next;do a=e(a,o.action),o=o.next;while(o!==s);Ct(a,t.memoizedState)||(Ve=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),r.lastRenderedState=a}return[a,i]}function Lp(){}function Ip(e,t){var r=le,i=ft(),s=t(),a=!Ct(i.memoizedState,s);if(a&&(i.memoizedState=s,Ve=!0),i=i.queue,bc(Fp.bind(null,r,i,e),[e]),i.getSnapshot!==t||a||be!==null&&be.memoizedState.tag&1){if(r.flags|=2048,Pi(9,Dp.bind(null,r,i,s,t),void 0,null),ke===null)throw Error(P(349));Wn&30||_p(r,t,s)}return s}function _p(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=le.updateQueue,t===null?(t={lastEffect:null,stores:null},le.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function Dp(e,t,r,i){t.value=r,t.getSnapshot=i,$p(t)&&Bp(e)}function Fp(e,t,r){return r(function(){$p(t)&&Bp(e)})}function $p(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!Ct(e,r)}catch{return!0}}function Bp(e){var t=Vt(e,1);t!==null&&Nt(t,e,1,-1)}function Bd(e){var t=At();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ti,lastRenderedState:e},t.queue=e,e=e.dispatch=_x.bind(null,le,e),[t.memoizedState,e]}function Pi(e,t,r,i){return e={tag:e,create:t,destroy:r,deps:i,next:null},t=le.updateQueue,t===null?(t={lastEffect:null,stores:null},le.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(i=r.next,r.next=e,e.next=i,t.lastEffect=e)),e}function Up(){return ft().memoizedState}function As(e,t,r,i){var s=At();le.flags|=e,s.memoizedState=Pi(1|t,r,void 0,i===void 0?null:i)}function ba(e,t,r,i){var s=ft();i=i===void 0?null:i;var a=void 0;if(ge!==null){var o=ge.memoizedState;if(a=o.destroy,i!==null&&yc(i,o.deps)){s.memoizedState=Pi(t,r,a,i);return}}le.flags|=e,s.memoizedState=Pi(1|t,r,a,i)}function Ud(e,t){return As(8390656,8,e,t)}function bc(e,t){return ba(2048,8,e,t)}function Wp(e,t){return ba(4,2,e,t)}function Hp(e,t){return ba(4,4,e,t)}function Vp(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function qp(e,t,r){return r=r!=null?r.concat([e]):null,ba(4,4,Vp.bind(null,t,e),r)}function jc(){}function Yp(e,t){var r=ft();t=t===void 0?null:t;var i=r.memoizedState;return i!==null&&t!==null&&yc(t,i[1])?i[0]:(r.memoizedState=[e,t],e)}function Gp(e,t){var r=ft();t=t===void 0?null:t;var i=r.memoizedState;return i!==null&&t!==null&&yc(t,i[1])?i[0]:(e=e(),r.memoizedState=[e,t],e)}function Kp(e,t,r){return Wn&21?(Ct(r,t)||(r=ep(),le.lanes|=r,Hn|=r,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Ve=!0),e.memoizedState=r)}function Lx(e,t){var r=X;X=r!==0&&4>r?r:4,e(!0);var i=so.transition;so.transition={};try{e(!1),t()}finally{X=r,so.transition=i}}function Qp(){return ft().memoizedState}function Ix(e,t,r){var i=mn(e);if(r={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null},Zp(e))Xp(t,r);else if(r=Pp(e,t,r,i),r!==null){var s=De();Nt(r,e,i,s),Jp(r,t,i)}}function _x(e,t,r){var i=mn(e),s={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null};if(Zp(e))Xp(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,l=a(o,r);if(s.hasEagerState=!0,s.eagerState=l,Ct(l,o)){var c=t.interleaved;c===null?(s.next=s,pc(t)):(s.next=c.next,c.next=s),t.interleaved=s;return}}catch{}finally{}r=Pp(e,t,s,i),r!==null&&(s=De(),Nt(r,e,i,s),Jp(r,t,i))}}function Zp(e){var t=e.alternate;return e===le||t!==null&&t===le}function Xp(e,t){ui=ta=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Jp(e,t,r){if(r&4194240){var i=t.lanes;i&=e.pendingLanes,r|=i,t.lanes=r,Jl(e,r)}}var na={readContext:pt,useCallback:Re,useContext:Re,useEffect:Re,useImperativeHandle:Re,useInsertionEffect:Re,useLayoutEffect:Re,useMemo:Re,useReducer:Re,useRef:Re,useState:Re,useDebugValue:Re,useDeferredValue:Re,useTransition:Re,useMutableSource:Re,useSyncExternalStore:Re,useId:Re,unstable_isNewReconciler:!1},Dx={readContext:pt,useCallback:function(e,t){return At().memoizedState=[e,t===void 0?null:t],e},useContext:pt,useEffect:Ud,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,As(4194308,4,Vp.bind(null,t,e),r)},useLayoutEffect:function(e,t){return As(4194308,4,e,t)},useInsertionEffect:function(e,t){return As(4,2,e,t)},useMemo:function(e,t){var r=At();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var i=At();return t=r!==void 0?r(t):t,i.memoizedState=i.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},i.queue=e,e=e.dispatch=Ix.bind(null,le,e),[i.memoizedState,e]},useRef:function(e){var t=At();return e={current:e},t.memoizedState=e},useState:Bd,useDebugValue:jc,useDeferredValue:function(e){return At().memoizedState=e},useTransition:function(){var e=Bd(!1),t=e[0];return e=Lx.bind(null,e[1]),At().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var i=le,s=At();if(ae){if(r===void 0)throw Error(P(407));r=r()}else{if(r=t(),ke===null)throw Error(P(349));Wn&30||_p(i,t,r)}s.memoizedState=r;var a={value:r,getSnapshot:t};return s.queue=a,Ud(Fp.bind(null,i,a,e),[e]),i.flags|=2048,Pi(9,Dp.bind(null,i,a,r,t),void 0,null),r},useId:function(){var e=At(),t=ke.identifierPrefix;if(ae){var r=$t,i=Ft;r=(i&~(1<<32-Et(i)-1)).toString(32)+r,t=":"+t+"R"+r,r=Mi++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=Ox++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Fx={readContext:pt,useCallback:Yp,useContext:pt,useEffect:bc,useImperativeHandle:qp,useInsertionEffect:Wp,useLayoutEffect:Hp,useMemo:Gp,useReducer:ao,useRef:Up,useState:function(){return ao(Ti)},useDebugValue:jc,useDeferredValue:function(e){var t=ft();return Kp(t,ge.memoizedState,e)},useTransition:function(){var e=ao(Ti)[0],t=ft().memoizedState;return[e,t]},useMutableSource:Lp,useSyncExternalStore:Ip,useId:Qp,unstable_isNewReconciler:!1},$x={readContext:pt,useCallback:Yp,useContext:pt,useEffect:bc,useImperativeHandle:qp,useInsertionEffect:Wp,useLayoutEffect:Hp,useMemo:Gp,useReducer:oo,useRef:Up,useState:function(){return oo(Ti)},useDebugValue:jc,useDeferredValue:function(e){var t=ft();return ge===null?t.memoizedState=e:Kp(t,ge.memoizedState,e)},useTransition:function(){var e=oo(Ti)[0],t=ft().memoizedState;return[e,t]},useMutableSource:Lp,useSyncExternalStore:Ip,useId:Qp,unstable_isNewReconciler:!1};function bt(e,t){if(e&&e.defaultProps){t=ce({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function ll(e,t,r,i){t=e.memoizedState,r=r(i,t),r=r==null?t:ce({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var ja={isMounted:function(e){return(e=e._reactInternals)?Zn(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var i=De(),s=mn(e),a=Bt(i,s);a.payload=t,r!=null&&(a.callback=r),t=pn(e,a,s),t!==null&&(Nt(t,e,s,i),Cs(t,e,s))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var i=De(),s=mn(e),a=Bt(i,s);a.tag=1,a.payload=t,r!=null&&(a.callback=r),t=pn(e,a,s),t!==null&&(Nt(t,e,s,i),Cs(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=De(),i=mn(e),s=Bt(r,i);s.tag=2,t!=null&&(s.callback=t),t=pn(e,s,i),t!==null&&(Nt(t,e,i,r),Cs(t,e,i))}};function Wd(e,t,r,i,s,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,o):t.prototype&&t.prototype.isPureReactComponent?!Si(r,i)||!Si(s,a):!0}function ef(e,t,r){var i=!1,s=wn,a=t.contextType;return typeof a=="object"&&a!==null?a=pt(a):(s=Ye(t)?Bn:Le.current,i=t.contextTypes,a=(i=i!=null)?kr(e,s):wn),t=new t(r,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ja,e.stateNode=t,t._reactInternals=e,i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=a),t}function Hd(e,t,r,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,i),t.state!==e&&ja.enqueueReplaceState(t,t.state,null)}function cl(e,t,r,i){var s=e.stateNode;s.props=r,s.state=e.memoizedState,s.refs={},fc(e);var a=t.contextType;typeof a=="object"&&a!==null?s.context=pt(a):(a=Ye(t)?Bn:Le.current,s.context=kr(e,a)),s.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(ll(e,t,a,r),s.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(t=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),t!==s.state&&ja.enqueueReplaceState(s,s.state,null),Js(e,r,s,i),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function Cr(e,t){try{var r="",i=t;do r+=fg(i),i=i.return;while(i);var s=r}catch(a){s=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:s,digest:null}}function lo(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function dl(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var Bx=typeof WeakMap=="function"?WeakMap:Map;function tf(e,t,r){r=Bt(-1,r),r.tag=3,r.payload={element:null};var i=t.value;return r.callback=function(){ia||(ia=!0,vl=i),dl(e,t)},r}function nf(e,t,r){r=Bt(-1,r),r.tag=3;var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var s=t.value;r.payload=function(){return i(s)},r.callback=function(){dl(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(r.callback=function(){dl(e,t),typeof i!="function"&&(fn===null?fn=new Set([this]):fn.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),r}function Vd(e,t,r){var i=e.pingCache;if(i===null){i=e.pingCache=new Bx;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(r)||(s.add(r),e=t1.bind(null,e,t,r),t.then(e,e))}function qd(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Yd(e,t,r,i,s){return e.mode&1?(e.flags|=65536,e.lanes=s,e):(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=Bt(-1,1),t.tag=2,pn(r,t,1))),r.lanes|=1),e)}var Ux=Yt.ReactCurrentOwner,Ve=!1;function _e(e,t,r,i){t.child=e===null?Tp(t,null,r,i):Er(t,e.child,r,i)}function Gd(e,t,r,i,s){r=r.render;var a=t.ref;return vr(t,s),i=wc(e,t,r,i,a,s),r=vc(),e!==null&&!Ve?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,qt(e,t,s)):(ae&&r&&oc(t),t.flags|=1,_e(e,t,i,s),t.child)}function Kd(e,t,r,i,s){if(e===null){var a=r.type;return typeof a=="function"&&!Mc(a)&&a.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=a,rf(e,t,a,i,s)):(e=zs(r.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&s)){var o=a.memoizedProps;if(r=r.compare,r=r!==null?r:Si,r(o,i)&&e.ref===t.ref)return qt(e,t,s)}return t.flags|=1,e=gn(a,i),e.ref=t.ref,e.return=t,t.child=e}function rf(e,t,r,i,s){if(e!==null){var a=e.memoizedProps;if(Si(a,i)&&e.ref===t.ref)if(Ve=!1,t.pendingProps=i=a,(e.lanes&s)!==0)e.flags&131072&&(Ve=!0);else return t.lanes=e.lanes,qt(e,t,s)}return hl(e,t,r,i,s)}function sf(e,t,r){var i=t.pendingProps,s=i.children,a=e!==null?e.memoizedState:null;if(i.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},te(mr,nt),nt|=r;else{if(!(r&1073741824))return e=a!==null?a.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,te(mr,nt),nt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=a!==null?a.baseLanes:r,te(mr,nt),nt|=i}else a!==null?(i=a.baseLanes|r,t.memoizedState=null):i=r,te(mr,nt),nt|=i;return _e(e,t,s,r),t.child}function af(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function hl(e,t,r,i,s){var a=Ye(r)?Bn:Le.current;return a=kr(t,a),vr(t,s),r=wc(e,t,r,i,a,s),i=vc(),e!==null&&!Ve?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,qt(e,t,s)):(ae&&i&&oc(t),t.flags|=1,_e(e,t,r,s),t.child)}function Qd(e,t,r,i,s){if(Ye(r)){var a=!0;Gs(t)}else a=!1;if(vr(t,s),t.stateNode===null)Ms(e,t),ef(t,r,i),cl(t,r,i,s),i=!0;else if(e===null){var o=t.stateNode,l=t.memoizedProps;o.props=l;var c=o.context,d=r.contextType;typeof d=="object"&&d!==null?d=pt(d):(d=Ye(r)?Bn:Le.current,d=kr(t,d));var u=r.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==i||c!==d)&&Hd(t,o,i,d),en=!1;var m=t.memoizedState;o.state=m,Js(t,i,o,s),c=t.memoizedState,l!==i||m!==c||qe.current||en?(typeof u=="function"&&(ll(t,r,u,i),c=t.memoizedState),(l=en||Wd(t,r,l,i,m,c,d))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),o.props=i,o.state=c,o.context=d,i=l):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{o=t.stateNode,zp(e,t),l=t.memoizedProps,d=t.type===t.elementType?l:bt(t.type,l),o.props=d,h=t.pendingProps,m=o.context,c=r.contextType,typeof c=="object"&&c!==null?c=pt(c):(c=Ye(r)?Bn:Le.current,c=kr(t,c));var S=r.getDerivedStateFromProps;(u=typeof S=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==h||m!==c)&&Hd(t,o,i,c),en=!1,m=t.memoizedState,o.state=m,Js(t,i,o,s);var g=t.memoizedState;l!==h||m!==g||qe.current||en?(typeof S=="function"&&(ll(t,r,S,i),g=t.memoizedState),(d=en||Wd(t,r,d,i,m,g,c)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,c)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=g),o.props=i,o.state=g,o.context=c,i=d):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),i=!1)}return ul(e,t,r,i,a,s)}function ul(e,t,r,i,s,a){af(e,t);var o=(t.flags&128)!==0;if(!i&&!o)return s&&Ld(t,r,!1),qt(e,t,a);i=t.stateNode,Ux.current=t;var l=o&&typeof r.getDerivedStateFromError!="function"?null:i.render();return t.flags|=1,e!==null&&o?(t.child=Er(t,e.child,null,a),t.child=Er(t,null,l,a)):_e(e,t,l,a),t.memoizedState=i.state,s&&Ld(t,r,!0),t.child}function of(e){var t=e.stateNode;t.pendingContext?Od(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Od(e,t.context,!1),mc(e,t.containerInfo)}function Zd(e,t,r,i,s){return Sr(),cc(s),t.flags|=256,_e(e,t,r,i),t.child}var pl={dehydrated:null,treeContext:null,retryLane:0};function fl(e){return{baseLanes:e,cachePool:null,transitions:null}}function lf(e,t,r){var i=t.pendingProps,s=oe.current,a=!1,o=(t.flags&128)!==0,l;if((l=o)||(l=e!==null&&e.memoizedState===null?!1:(s&2)!==0),l?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),te(oe,s&1),e===null)return al(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=i.children,e=i.fallback,a?(i=t.mode,a=t.child,o={mode:"hidden",children:o},!(i&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=Ea(o,i,0,null),e=Fn(e,i,r,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=fl(r),t.memoizedState=pl,e):kc(t,o));if(s=e.memoizedState,s!==null&&(l=s.dehydrated,l!==null))return Wx(e,t,o,i,l,s,r);if(a){a=i.fallback,o=t.mode,s=e.child,l=s.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&t.child!==s?(i=t.child,i.childLanes=0,i.pendingProps=c,t.deletions=null):(i=gn(s,c),i.subtreeFlags=s.subtreeFlags&14680064),l!==null?a=gn(l,a):(a=Fn(a,o,r,null),a.flags|=2),a.return=t,i.return=t,i.sibling=a,t.child=i,i=a,a=t.child,o=e.child.memoizedState,o=o===null?fl(r):{baseLanes:o.baseLanes|r,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=e.childLanes&~r,t.memoizedState=pl,i}return a=e.child,e=a.sibling,i=gn(a,{mode:"visible",children:i.children}),!(t.mode&1)&&(i.lanes=r),i.return=t,i.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=i,t.memoizedState=null,i}function kc(e,t){return t=Ea({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function cs(e,t,r,i){return i!==null&&cc(i),Er(t,e.child,null,r),e=kc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Wx(e,t,r,i,s,a,o){if(r)return t.flags&256?(t.flags&=-257,i=lo(Error(P(422))),cs(e,t,o,i)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=i.fallback,s=t.mode,i=Ea({mode:"visible",children:i.children},s,0,null),a=Fn(a,s,o,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,t.mode&1&&Er(t,e.child,null,o),t.child.memoizedState=fl(o),t.memoizedState=pl,a);if(!(t.mode&1))return cs(e,t,o,null);if(s.data==="$!"){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,a=Error(P(419)),i=lo(a,i,void 0),cs(e,t,o,i)}if(l=(o&e.childLanes)!==0,Ve||l){if(i=ke,i!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(i.suspendedLanes|o)?0:s,s!==0&&s!==a.retryLane&&(a.retryLane=s,Vt(e,s),Nt(i,e,s,-1))}return Ac(),i=lo(Error(P(421))),cs(e,t,o,i)}return s.data==="$?"?(t.flags|=128,t.child=e.child,t=n1.bind(null,e),s._reactRetry=t,null):(e=a.treeContext,rt=un(s.nextSibling),it=t,ae=!0,kt=null,e!==null&&(lt[ct++]=Ft,lt[ct++]=$t,lt[ct++]=Un,Ft=e.id,$t=e.overflow,Un=t),t=kc(t,i.children),t.flags|=4096,t)}function Xd(e,t,r){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),ol(e.return,t,r)}function co(e,t,r,i,s){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:r,tailMode:s}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=r,a.tailMode=s)}function cf(e,t,r){var i=t.pendingProps,s=i.revealOrder,a=i.tail;if(_e(e,t,i.children,r),i=oe.current,i&2)i=i&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Xd(e,r,t);else if(e.tag===19)Xd(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(te(oe,i),!(t.mode&1))t.memoizedState=null;else switch(s){case"forwards":for(r=t.child,s=null;r!==null;)e=r.alternate,e!==null&&ea(e)===null&&(s=r),r=r.sibling;r=s,r===null?(s=t.child,t.child=null):(s=r.sibling,r.sibling=null),co(t,!1,s,r,a);break;case"backwards":for(r=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&ea(e)===null){t.child=s;break}e=s.sibling,s.sibling=r,r=s,s=e}co(t,!0,r,null,a);break;case"together":co(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ms(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function qt(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),Hn|=t.lanes,!(r&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(P(153));if(t.child!==null){for(e=t.child,r=gn(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=gn(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function Hx(e,t,r){switch(t.tag){case 3:of(t),Sr();break;case 5:Op(t);break;case 1:Ye(t.type)&&Gs(t);break;case 4:mc(t,t.stateNode.containerInfo);break;case 10:var i=t.type._context,s=t.memoizedProps.value;te(Zs,i._currentValue),i._currentValue=s;break;case 13:if(i=t.memoizedState,i!==null)return i.dehydrated!==null?(te(oe,oe.current&1),t.flags|=128,null):r&t.child.childLanes?lf(e,t,r):(te(oe,oe.current&1),e=qt(e,t,r),e!==null?e.sibling:null);te(oe,oe.current&1);break;case 19:if(i=(r&t.childLanes)!==0,e.flags&128){if(i)return cf(e,t,r);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),te(oe,oe.current),i)break;return null;case 22:case 23:return t.lanes=0,sf(e,t,r)}return qt(e,t,r)}var df,ml,hf,uf;df=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};ml=function(){};hf=function(e,t,r,i){var s=e.memoizedProps;if(s!==i){e=t.stateNode,In(Pt.current);var a=null;switch(r){case"input":s=_o(e,s),i=_o(e,i),a=[];break;case"select":s=ce({},s,{value:void 0}),i=ce({},i,{value:void 0}),a=[];break;case"textarea":s=$o(e,s),i=$o(e,i),a=[];break;default:typeof s.onClick!="function"&&typeof i.onClick=="function"&&(e.onclick=qs)}Uo(r,i);var o;r=null;for(d in s)if(!i.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var l=s[d];for(o in l)l.hasOwnProperty(o)&&(r||(r={}),r[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(xi.hasOwnProperty(d)?a||(a=[]):(a=a||[]).push(d,null));for(d in i){var c=i[d];if(l=s!=null?s[d]:void 0,i.hasOwnProperty(d)&&c!==l&&(c!=null||l!=null))if(d==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(r||(r={}),r[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(r||(r={}),r[o]=c[o])}else r||(a||(a=[]),a.push(d,r)),r=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(a=a||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(a=a||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(xi.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&re("scroll",e),a||l===c||(a=[])):(a=a||[]).push(d,c))}r&&(a=a||[]).push("style",r);var d=a;(t.updateQueue=d)&&(t.flags|=4)}};uf=function(e,t,r,i){r!==i&&(t.flags|=4)};function Gr(e,t){if(!ae)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var i=null;r!==null;)r.alternate!==null&&(i=r),r=r.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Ae(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,i=0;if(t)for(var s=e.child;s!==null;)r|=s.lanes|s.childLanes,i|=s.subtreeFlags&14680064,i|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)r|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=r,t}function Vx(e,t,r){var i=t.pendingProps;switch(lc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ae(t),null;case 1:return Ye(t.type)&&Ys(),Ae(t),null;case 3:return i=t.stateNode,Nr(),se(qe),se(Le),xc(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(os(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,kt!==null&&(kl(kt),kt=null))),ml(e,t),Ae(t),null;case 5:gc(t);var s=In(Ai.current);if(r=t.type,e!==null&&t.stateNode!=null)hf(e,t,r,i,s),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!i){if(t.stateNode===null)throw Error(P(166));return Ae(t),null}if(e=In(Pt.current),os(t)){i=t.stateNode,r=t.type;var a=t.memoizedProps;switch(i[Mt]=t,i[Ci]=a,e=(t.mode&1)!==0,r){case"dialog":re("cancel",i),re("close",i);break;case"iframe":case"object":case"embed":re("load",i);break;case"video":case"audio":for(s=0;s<ii.length;s++)re(ii[s],i);break;case"source":re("error",i);break;case"img":case"image":case"link":re("error",i),re("load",i);break;case"details":re("toggle",i);break;case"input":od(i,a),re("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!a.multiple},re("invalid",i);break;case"textarea":cd(i,a),re("invalid",i)}Uo(r,a),s=null;for(var o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="children"?typeof l=="string"?i.textContent!==l&&(a.suppressHydrationWarning!==!0&&as(i.textContent,l,e),s=["children",l]):typeof l=="number"&&i.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&as(i.textContent,l,e),s=["children",""+l]):xi.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&re("scroll",i)}switch(r){case"input":Xi(i),ld(i,a,!0);break;case"textarea":Xi(i),dd(i);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(i.onclick=qs)}i=s,t.updateQueue=i,i!==null&&(t.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Fu(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof i.is=="string"?e=o.createElement(r,{is:i.is}):(e=o.createElement(r),r==="select"&&(o=e,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):e=o.createElementNS(e,r),e[Mt]=t,e[Ci]=i,df(e,t,!1,!1),t.stateNode=e;e:{switch(o=Wo(r,i),r){case"dialog":re("cancel",e),re("close",e),s=i;break;case"iframe":case"object":case"embed":re("load",e),s=i;break;case"video":case"audio":for(s=0;s<ii.length;s++)re(ii[s],e);s=i;break;case"source":re("error",e),s=i;break;case"img":case"image":case"link":re("error",e),re("load",e),s=i;break;case"details":re("toggle",e),s=i;break;case"input":od(e,i),s=_o(e,i),re("invalid",e);break;case"option":s=i;break;case"select":e._wrapperState={wasMultiple:!!i.multiple},s=ce({},i,{value:void 0}),re("invalid",e);break;case"textarea":cd(e,i),s=$o(e,i),re("invalid",e);break;default:s=i}Uo(r,s),l=s;for(a in l)if(l.hasOwnProperty(a)){var c=l[a];a==="style"?Uu(e,c):a==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&$u(e,c)):a==="children"?typeof c=="string"?(r!=="textarea"||c!=="")&&yi(e,c):typeof c=="number"&&yi(e,""+c):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(xi.hasOwnProperty(a)?c!=null&&a==="onScroll"&&re("scroll",e):c!=null&&Yl(e,a,c,o))}switch(r){case"input":Xi(e),ld(e,i,!1);break;case"textarea":Xi(e),dd(e);break;case"option":i.value!=null&&e.setAttribute("value",""+yn(i.value));break;case"select":e.multiple=!!i.multiple,a=i.value,a!=null?gr(e,!!i.multiple,a,!1):i.defaultValue!=null&&gr(e,!!i.multiple,i.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=qs)}switch(r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ae(t),null;case 6:if(e&&t.stateNode!=null)uf(e,t,e.memoizedProps,i);else{if(typeof i!="string"&&t.stateNode===null)throw Error(P(166));if(r=In(Ai.current),In(Pt.current),os(t)){if(i=t.stateNode,r=t.memoizedProps,i[Mt]=t,(a=i.nodeValue!==r)&&(e=it,e!==null))switch(e.tag){case 3:as(i.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&as(i.nodeValue,r,(e.mode&1)!==0)}a&&(t.flags|=4)}else i=(r.nodeType===9?r:r.ownerDocument).createTextNode(i),i[Mt]=t,t.stateNode=i}return Ae(t),null;case 13:if(se(oe),i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ae&&rt!==null&&t.mode&1&&!(t.flags&128))Ap(),Sr(),t.flags|=98560,a=!1;else if(a=os(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(P(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(P(317));a[Mt]=t}else Sr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ae(t),a=!1}else kt!==null&&(kl(kt),kt=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=r,t):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(t.child.flags|=8192,t.mode&1&&(e===null||oe.current&1?xe===0&&(xe=3):Ac())),t.updateQueue!==null&&(t.flags|=4),Ae(t),null);case 4:return Nr(),ml(e,t),e===null&&Ei(t.stateNode.containerInfo),Ae(t),null;case 10:return uc(t.type._context),Ae(t),null;case 17:return Ye(t.type)&&Ys(),Ae(t),null;case 19:if(se(oe),a=t.memoizedState,a===null)return Ae(t),null;if(i=(t.flags&128)!==0,o=a.rendering,o===null)if(i)Gr(a,!1);else{if(xe!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=ea(e),o!==null){for(t.flags|=128,Gr(a,!1),i=o.updateQueue,i!==null&&(t.updateQueue=i,t.flags|=4),t.subtreeFlags=0,i=r,r=t.child;r!==null;)a=r,e=i,a.flags&=14680066,o=a.alternate,o===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=o.childLanes,a.lanes=o.lanes,a.child=o.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=o.memoizedProps,a.memoizedState=o.memoizedState,a.updateQueue=o.updateQueue,a.type=o.type,e=o.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return te(oe,oe.current&1|2),t.child}e=e.sibling}a.tail!==null&&he()>Rr&&(t.flags|=128,i=!0,Gr(a,!1),t.lanes=4194304)}else{if(!i)if(e=ea(o),e!==null){if(t.flags|=128,i=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),Gr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!ae)return Ae(t),null}else 2*he()-a.renderingStartTime>Rr&&r!==1073741824&&(t.flags|=128,i=!0,Gr(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(r=a.last,r!==null?r.sibling=o:t.child=o,a.last=o)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=he(),t.sibling=null,r=oe.current,te(oe,i?r&1|2:r&1),t):(Ae(t),null);case 22:case 23:return Rc(),i=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(t.flags|=8192),i&&t.mode&1?nt&1073741824&&(Ae(t),t.subtreeFlags&6&&(t.flags|=8192)):Ae(t),null;case 24:return null;case 25:return null}throw Error(P(156,t.tag))}function qx(e,t){switch(lc(t),t.tag){case 1:return Ye(t.type)&&Ys(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Nr(),se(qe),se(Le),xc(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return gc(t),null;case 13:if(se(oe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(P(340));Sr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return se(oe),null;case 4:return Nr(),null;case 10:return uc(t.type._context),null;case 22:case 23:return Rc(),null;case 24:return null;default:return null}}var ds=!1,ze=!1,Yx=typeof WeakSet=="function"?WeakSet:Set,D=null;function fr(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(i){de(e,t,i)}else r.current=null}function gl(e,t,r){try{r()}catch(i){de(e,t,i)}}var Jd=!1;function Gx(e,t){if(Jo=Ws,e=gp(),ac(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var o=0,l=-1,c=-1,d=0,u=0,h=e,m=null;t:for(;;){for(var S;h!==r||s!==0&&h.nodeType!==3||(l=o+s),h!==a||i!==0&&h.nodeType!==3||(c=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(S=h.firstChild)!==null;)m=h,h=S;for(;;){if(h===e)break t;if(m===r&&++d===s&&(l=o),m===a&&++u===i&&(c=o),(S=h.nextSibling)!==null)break;h=m,m=h.parentNode}h=S}r=l===-1||c===-1?null:{start:l,end:c}}else r=null}r=r||{start:0,end:0}}else r=null;for(el={focusedElem:e,selectionRange:r},Ws=!1,D=t;D!==null;)if(t=D,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,D=e;else for(;D!==null;){t=D;try{var g=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var N=g.memoizedProps,M=g.memoizedState,p=t.stateNode,f=p.getSnapshotBeforeUpdate(t.elementType===t.type?N:bt(t.type,N),M);p.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var x=t.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(P(163))}}catch(v){de(t,t.return,v)}if(e=t.sibling,e!==null){e.return=t.return,D=e;break}D=t.return}return g=Jd,Jd=!1,g}function pi(e,t,r){var i=t.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&e)===e){var a=s.destroy;s.destroy=void 0,a!==void 0&&gl(t,r,a)}s=s.next}while(s!==i)}}function ka(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var i=r.create;r.destroy=i()}r=r.next}while(r!==t)}}function xl(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function pf(e){var t=e.alternate;t!==null&&(e.alternate=null,pf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Mt],delete t[Ci],delete t[rl],delete t[Mx],delete t[Tx])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ff(e){return e.tag===5||e.tag===3||e.tag===4}function eh(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ff(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function yl(e,t,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=qs));else if(i!==4&&(e=e.child,e!==null))for(yl(e,t,r),e=e.sibling;e!==null;)yl(e,t,r),e=e.sibling}function wl(e,t,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(i!==4&&(e=e.child,e!==null))for(wl(e,t,r),e=e.sibling;e!==null;)wl(e,t,r),e=e.sibling}var Ee=null,jt=!1;function Zt(e,t,r){for(r=r.child;r!==null;)mf(e,t,r),r=r.sibling}function mf(e,t,r){if(Tt&&typeof Tt.onCommitFiberUnmount=="function")try{Tt.onCommitFiberUnmount(ma,r)}catch{}switch(r.tag){case 5:ze||fr(r,t);case 6:var i=Ee,s=jt;Ee=null,Zt(e,t,r),Ee=i,jt=s,Ee!==null&&(jt?(e=Ee,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Ee.removeChild(r.stateNode));break;case 18:Ee!==null&&(jt?(e=Ee,r=r.stateNode,e.nodeType===8?no(e.parentNode,r):e.nodeType===1&&no(e,r),ji(e)):no(Ee,r.stateNode));break;case 4:i=Ee,s=jt,Ee=r.stateNode.containerInfo,jt=!0,Zt(e,t,r),Ee=i,jt=s;break;case 0:case 11:case 14:case 15:if(!ze&&(i=r.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){s=i=i.next;do{var a=s,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&gl(r,t,o),s=s.next}while(s!==i)}Zt(e,t,r);break;case 1:if(!ze&&(fr(r,t),i=r.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=r.memoizedProps,i.state=r.memoizedState,i.componentWillUnmount()}catch(l){de(r,t,l)}Zt(e,t,r);break;case 21:Zt(e,t,r);break;case 22:r.mode&1?(ze=(i=ze)||r.memoizedState!==null,Zt(e,t,r),ze=i):Zt(e,t,r);break;default:Zt(e,t,r)}}function th(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new Yx),t.forEach(function(i){var s=r1.bind(null,e,i);r.has(i)||(r.add(i),i.then(s,s))})}}function yt(e,t){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var s=r[i];try{var a=e,o=t,l=o;e:for(;l!==null;){switch(l.tag){case 5:Ee=l.stateNode,jt=!1;break e;case 3:Ee=l.stateNode.containerInfo,jt=!0;break e;case 4:Ee=l.stateNode.containerInfo,jt=!0;break e}l=l.return}if(Ee===null)throw Error(P(160));mf(a,o,s),Ee=null,jt=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(d){de(s,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)gf(t,e),t=t.sibling}function gf(e,t){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(yt(t,e),Rt(e),i&4){try{pi(3,e,e.return),ka(3,e)}catch(N){de(e,e.return,N)}try{pi(5,e,e.return)}catch(N){de(e,e.return,N)}}break;case 1:yt(t,e),Rt(e),i&512&&r!==null&&fr(r,r.return);break;case 5:if(yt(t,e),Rt(e),i&512&&r!==null&&fr(r,r.return),e.flags&32){var s=e.stateNode;try{yi(s,"")}catch(N){de(e,e.return,N)}}if(i&4&&(s=e.stateNode,s!=null)){var a=e.memoizedProps,o=r!==null?r.memoizedProps:a,l=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&_u(s,a),Wo(l,o);var d=Wo(l,a);for(o=0;o<c.length;o+=2){var u=c[o],h=c[o+1];u==="style"?Uu(s,h):u==="dangerouslySetInnerHTML"?$u(s,h):u==="children"?yi(s,h):Yl(s,u,h,d)}switch(l){case"input":Do(s,a);break;case"textarea":Du(s,a);break;case"select":var m=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!a.multiple;var S=a.value;S!=null?gr(s,!!a.multiple,S,!1):m!==!!a.multiple&&(a.defaultValue!=null?gr(s,!!a.multiple,a.defaultValue,!0):gr(s,!!a.multiple,a.multiple?[]:"",!1))}s[Ci]=a}catch(N){de(e,e.return,N)}}break;case 6:if(yt(t,e),Rt(e),i&4){if(e.stateNode===null)throw Error(P(162));s=e.stateNode,a=e.memoizedProps;try{s.nodeValue=a}catch(N){de(e,e.return,N)}}break;case 3:if(yt(t,e),Rt(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{ji(t.containerInfo)}catch(N){de(e,e.return,N)}break;case 4:yt(t,e),Rt(e);break;case 13:yt(t,e),Rt(e),s=e.child,s.flags&8192&&(a=s.memoizedState!==null,s.stateNode.isHidden=a,!a||s.alternate!==null&&s.alternate.memoizedState!==null||(Nc=he())),i&4&&th(e);break;case 22:if(u=r!==null&&r.memoizedState!==null,e.mode&1?(ze=(d=ze)||u,yt(t,e),ze=d):yt(t,e),Rt(e),i&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!u&&e.mode&1)for(D=e,u=e.child;u!==null;){for(h=D=u;D!==null;){switch(m=D,S=m.child,m.tag){case 0:case 11:case 14:case 15:pi(4,m,m.return);break;case 1:fr(m,m.return);var g=m.stateNode;if(typeof g.componentWillUnmount=="function"){i=m,r=m.return;try{t=i,g.props=t.memoizedProps,g.state=t.memoizedState,g.componentWillUnmount()}catch(N){de(i,r,N)}}break;case 5:fr(m,m.return);break;case 22:if(m.memoizedState!==null){rh(h);continue}}S!==null?(S.return=m,D=S):rh(h)}u=u.sibling}e:for(u=null,h=e;;){if(h.tag===5){if(u===null){u=h;try{s=h.stateNode,d?(a=s.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=h.stateNode,c=h.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=Bu("display",o))}catch(N){de(e,e.return,N)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=d?"":h.memoizedProps}catch(N){de(e,e.return,N)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:yt(t,e),Rt(e),i&4&&th(e);break;case 21:break;default:yt(t,e),Rt(e)}}function Rt(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(ff(r)){var i=r;break e}r=r.return}throw Error(P(160))}switch(i.tag){case 5:var s=i.stateNode;i.flags&32&&(yi(s,""),i.flags&=-33);var a=eh(e);wl(e,a,s);break;case 3:case 4:var o=i.stateNode.containerInfo,l=eh(e);yl(e,l,o);break;default:throw Error(P(161))}}catch(c){de(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Kx(e,t,r){D=e,xf(e)}function xf(e,t,r){for(var i=(e.mode&1)!==0;D!==null;){var s=D,a=s.child;if(s.tag===22&&i){var o=s.memoizedState!==null||ds;if(!o){var l=s.alternate,c=l!==null&&l.memoizedState!==null||ze;l=ds;var d=ze;if(ds=o,(ze=c)&&!d)for(D=s;D!==null;)o=D,c=o.child,o.tag===22&&o.memoizedState!==null?ih(s):c!==null?(c.return=o,D=c):ih(s);for(;a!==null;)D=a,xf(a),a=a.sibling;D=s,ds=l,ze=d}nh(e)}else s.subtreeFlags&8772&&a!==null?(a.return=s,D=a):nh(e)}}function nh(e){for(;D!==null;){var t=D;if(t.flags&8772){var r=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ze||ka(5,t);break;case 1:var i=t.stateNode;if(t.flags&4&&!ze)if(r===null)i.componentDidMount();else{var s=t.elementType===t.type?r.memoizedProps:bt(t.type,r.memoizedProps);i.componentDidUpdate(s,r.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&$d(t,a,i);break;case 3:var o=t.updateQueue;if(o!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}$d(t,o,r)}break;case 5:var l=t.stateNode;if(r===null&&t.flags&4){r=l;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&r.focus();break;case"img":c.src&&(r.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var u=d.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&ji(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(P(163))}ze||t.flags&512&&xl(t)}catch(m){de(t,t.return,m)}}if(t===e){D=null;break}if(r=t.sibling,r!==null){r.return=t.return,D=r;break}D=t.return}}function rh(e){for(;D!==null;){var t=D;if(t===e){D=null;break}var r=t.sibling;if(r!==null){r.return=t.return,D=r;break}D=t.return}}function ih(e){for(;D!==null;){var t=D;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{ka(4,t)}catch(c){de(t,r,c)}break;case 1:var i=t.stateNode;if(typeof i.componentDidMount=="function"){var s=t.return;try{i.componentDidMount()}catch(c){de(t,s,c)}}var a=t.return;try{xl(t)}catch(c){de(t,a,c)}break;case 5:var o=t.return;try{xl(t)}catch(c){de(t,o,c)}}}catch(c){de(t,t.return,c)}if(t===e){D=null;break}var l=t.sibling;if(l!==null){l.return=t.return,D=l;break}D=t.return}}var Qx=Math.ceil,ra=Yt.ReactCurrentDispatcher,Sc=Yt.ReactCurrentOwner,ht=Yt.ReactCurrentBatchConfig,K=0,ke=null,fe=null,Ne=0,nt=0,mr=jn(0),xe=0,zi=null,Hn=0,Sa=0,Ec=0,fi=null,He=null,Nc=0,Rr=1/0,_t=null,ia=!1,vl=null,fn=null,hs=!1,sn=null,sa=0,mi=0,bl=null,Ts=-1,Ps=0;function De(){return K&6?he():Ts!==-1?Ts:Ts=he()}function mn(e){return e.mode&1?K&2&&Ne!==0?Ne&-Ne:zx.transition!==null?(Ps===0&&(Ps=ep()),Ps):(e=X,e!==0||(e=window.event,e=e===void 0?16:op(e.type)),e):1}function Nt(e,t,r,i){if(50<mi)throw mi=0,bl=null,Error(P(185));Bi(e,r,i),(!(K&2)||e!==ke)&&(e===ke&&(!(K&2)&&(Sa|=r),xe===4&&nn(e,Ne)),Ge(e,i),r===1&&K===0&&!(t.mode&1)&&(Rr=he()+500,va&&kn()))}function Ge(e,t){var r=e.callbackNode;zg(e,t);var i=Us(e,e===ke?Ne:0);if(i===0)r!==null&&pd(r),e.callbackNode=null,e.callbackPriority=0;else if(t=i&-i,e.callbackPriority!==t){if(r!=null&&pd(r),t===1)e.tag===0?Px(sh.bind(null,e)):Np(sh.bind(null,e)),Rx(function(){!(K&6)&&kn()}),r=null;else{switch(tp(i)){case 1:r=Xl;break;case 4:r=Xu;break;case 16:r=Bs;break;case 536870912:r=Ju;break;default:r=Bs}r=Ef(r,yf.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function yf(e,t){if(Ts=-1,Ps=0,K&6)throw Error(P(327));var r=e.callbackNode;if(br()&&e.callbackNode!==r)return null;var i=Us(e,e===ke?Ne:0);if(i===0)return null;if(i&30||i&e.expiredLanes||t)t=aa(e,i);else{t=i;var s=K;K|=2;var a=vf();(ke!==e||Ne!==t)&&(_t=null,Rr=he()+500,Dn(e,t));do try{Jx();break}catch(l){wf(e,l)}while(!0);hc(),ra.current=a,K=s,fe!==null?t=0:(ke=null,Ne=0,t=xe)}if(t!==0){if(t===2&&(s=Go(e),s!==0&&(i=s,t=jl(e,s))),t===1)throw r=zi,Dn(e,0),nn(e,i),Ge(e,he()),r;if(t===6)nn(e,i);else{if(s=e.current.alternate,!(i&30)&&!Zx(s)&&(t=aa(e,i),t===2&&(a=Go(e),a!==0&&(i=a,t=jl(e,a))),t===1))throw r=zi,Dn(e,0),nn(e,i),Ge(e,he()),r;switch(e.finishedWork=s,e.finishedLanes=i,t){case 0:case 1:throw Error(P(345));case 2:zn(e,He,_t);break;case 3:if(nn(e,i),(i&130023424)===i&&(t=Nc+500-he(),10<t)){if(Us(e,0)!==0)break;if(s=e.suspendedLanes,(s&i)!==i){De(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=nl(zn.bind(null,e,He,_t),t);break}zn(e,He,_t);break;case 4:if(nn(e,i),(i&4194240)===i)break;for(t=e.eventTimes,s=-1;0<i;){var o=31-Et(i);a=1<<o,o=t[o],o>s&&(s=o),i&=~a}if(i=s,i=he()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Qx(i/1960))-i,10<i){e.timeoutHandle=nl(zn.bind(null,e,He,_t),i);break}zn(e,He,_t);break;case 5:zn(e,He,_t);break;default:throw Error(P(329))}}}return Ge(e,he()),e.callbackNode===r?yf.bind(null,e):null}function jl(e,t){var r=fi;return e.current.memoizedState.isDehydrated&&(Dn(e,t).flags|=256),e=aa(e,t),e!==2&&(t=He,He=r,t!==null&&kl(t)),e}function kl(e){He===null?He=e:He.push.apply(He,e)}function Zx(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var i=0;i<r.length;i++){var s=r[i],a=s.getSnapshot;s=s.value;try{if(!Ct(a(),s))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function nn(e,t){for(t&=~Ec,t&=~Sa,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-Et(t),i=1<<r;e[r]=-1,t&=~i}}function sh(e){if(K&6)throw Error(P(327));br();var t=Us(e,0);if(!(t&1))return Ge(e,he()),null;var r=aa(e,t);if(e.tag!==0&&r===2){var i=Go(e);i!==0&&(t=i,r=jl(e,i))}if(r===1)throw r=zi,Dn(e,0),nn(e,t),Ge(e,he()),r;if(r===6)throw Error(P(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,zn(e,He,_t),Ge(e,he()),null}function Cc(e,t){var r=K;K|=1;try{return e(t)}finally{K=r,K===0&&(Rr=he()+500,va&&kn())}}function Vn(e){sn!==null&&sn.tag===0&&!(K&6)&&br();var t=K;K|=1;var r=ht.transition,i=X;try{if(ht.transition=null,X=1,e)return e()}finally{X=i,ht.transition=r,K=t,!(K&6)&&kn()}}function Rc(){nt=mr.current,se(mr)}function Dn(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,Cx(r)),fe!==null)for(r=fe.return;r!==null;){var i=r;switch(lc(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ys();break;case 3:Nr(),se(qe),se(Le),xc();break;case 5:gc(i);break;case 4:Nr();break;case 13:se(oe);break;case 19:se(oe);break;case 10:uc(i.type._context);break;case 22:case 23:Rc()}r=r.return}if(ke=e,fe=e=gn(e.current,null),Ne=nt=t,xe=0,zi=null,Ec=Sa=Hn=0,He=fi=null,Ln!==null){for(t=0;t<Ln.length;t++)if(r=Ln[t],i=r.interleaved,i!==null){r.interleaved=null;var s=i.next,a=r.pending;if(a!==null){var o=a.next;a.next=s,i.next=o}r.pending=i}Ln=null}return e}function wf(e,t){do{var r=fe;try{if(hc(),Rs.current=na,ta){for(var i=le.memoizedState;i!==null;){var s=i.queue;s!==null&&(s.pending=null),i=i.next}ta=!1}if(Wn=0,be=ge=le=null,ui=!1,Mi=0,Sc.current=null,r===null||r.return===null){xe=1,zi=t,fe=null;break}e:{var a=e,o=r.return,l=r,c=t;if(t=Ne,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,u=l,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var m=u.alternate;m?(u.updateQueue=m.updateQueue,u.memoizedState=m.memoizedState,u.lanes=m.lanes):(u.updateQueue=null,u.memoizedState=null)}var S=qd(o);if(S!==null){S.flags&=-257,Yd(S,o,l,a,t),S.mode&1&&Vd(a,d,t),t=S,c=d;var g=t.updateQueue;if(g===null){var N=new Set;N.add(c),t.updateQueue=N}else g.add(c);break e}else{if(!(t&1)){Vd(a,d,t),Ac();break e}c=Error(P(426))}}else if(ae&&l.mode&1){var M=qd(o);if(M!==null){!(M.flags&65536)&&(M.flags|=256),Yd(M,o,l,a,t),cc(Cr(c,l));break e}}a=c=Cr(c,l),xe!==4&&(xe=2),fi===null?fi=[a]:fi.push(a),a=o;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var p=tf(a,c,t);Fd(a,p);break e;case 1:l=c;var f=a.type,x=a.stateNode;if(!(a.flags&128)&&(typeof f.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(fn===null||!fn.has(x)))){a.flags|=65536,t&=-t,a.lanes|=t;var v=nf(a,l,t);Fd(a,v);break e}}a=a.return}while(a!==null)}jf(r)}catch(j){t=j,fe===r&&r!==null&&(fe=r=r.return);continue}break}while(!0)}function vf(){var e=ra.current;return ra.current=na,e===null?na:e}function Ac(){(xe===0||xe===3||xe===2)&&(xe=4),ke===null||!(Hn&268435455)&&!(Sa&268435455)||nn(ke,Ne)}function aa(e,t){var r=K;K|=2;var i=vf();(ke!==e||Ne!==t)&&(_t=null,Dn(e,t));do try{Xx();break}catch(s){wf(e,s)}while(!0);if(hc(),K=r,ra.current=i,fe!==null)throw Error(P(261));return ke=null,Ne=0,xe}function Xx(){for(;fe!==null;)bf(fe)}function Jx(){for(;fe!==null&&!Sg();)bf(fe)}function bf(e){var t=Sf(e.alternate,e,nt);e.memoizedProps=e.pendingProps,t===null?jf(e):fe=t,Sc.current=null}function jf(e){var t=e;do{var r=t.alternate;if(e=t.return,t.flags&32768){if(r=qx(r,t),r!==null){r.flags&=32767,fe=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{xe=6,fe=null;return}}else if(r=Vx(r,t,nt),r!==null){fe=r;return}if(t=t.sibling,t!==null){fe=t;return}fe=t=e}while(t!==null);xe===0&&(xe=5)}function zn(e,t,r){var i=X,s=ht.transition;try{ht.transition=null,X=1,e1(e,t,r,i)}finally{ht.transition=s,X=i}return null}function e1(e,t,r,i){do br();while(sn!==null);if(K&6)throw Error(P(327));r=e.finishedWork;var s=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(P(177));e.callbackNode=null,e.callbackPriority=0;var a=r.lanes|r.childLanes;if(Og(e,a),e===ke&&(fe=ke=null,Ne=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||hs||(hs=!0,Ef(Bs,function(){return br(),null})),a=(r.flags&15990)!==0,r.subtreeFlags&15990||a){a=ht.transition,ht.transition=null;var o=X;X=1;var l=K;K|=4,Sc.current=null,Gx(e,r),gf(r,e),vx(el),Ws=!!Jo,el=Jo=null,e.current=r,Kx(r),Eg(),K=l,X=o,ht.transition=a}else e.current=r;if(hs&&(hs=!1,sn=e,sa=s),a=e.pendingLanes,a===0&&(fn=null),Rg(r.stateNode),Ge(e,he()),t!==null)for(i=e.onRecoverableError,r=0;r<t.length;r++)s=t[r],i(s.value,{componentStack:s.stack,digest:s.digest});if(ia)throw ia=!1,e=vl,vl=null,e;return sa&1&&e.tag!==0&&br(),a=e.pendingLanes,a&1?e===bl?mi++:(mi=0,bl=e):mi=0,kn(),null}function br(){if(sn!==null){var e=tp(sa),t=ht.transition,r=X;try{if(ht.transition=null,X=16>e?16:e,sn===null)var i=!1;else{if(e=sn,sn=null,sa=0,K&6)throw Error(P(331));var s=K;for(K|=4,D=e.current;D!==null;){var a=D,o=a.child;if(D.flags&16){var l=a.deletions;if(l!==null){for(var c=0;c<l.length;c++){var d=l[c];for(D=d;D!==null;){var u=D;switch(u.tag){case 0:case 11:case 15:pi(8,u,a)}var h=u.child;if(h!==null)h.return=u,D=h;else for(;D!==null;){u=D;var m=u.sibling,S=u.return;if(pf(u),u===d){D=null;break}if(m!==null){m.return=S,D=m;break}D=S}}}var g=a.alternate;if(g!==null){var N=g.child;if(N!==null){g.child=null;do{var M=N.sibling;N.sibling=null,N=M}while(N!==null)}}D=a}}if(a.subtreeFlags&2064&&o!==null)o.return=a,D=o;else e:for(;D!==null;){if(a=D,a.flags&2048)switch(a.tag){case 0:case 11:case 15:pi(9,a,a.return)}var p=a.sibling;if(p!==null){p.return=a.return,D=p;break e}D=a.return}}var f=e.current;for(D=f;D!==null;){o=D;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,D=x;else e:for(o=f;D!==null;){if(l=D,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:ka(9,l)}}catch(j){de(l,l.return,j)}if(l===o){D=null;break e}var v=l.sibling;if(v!==null){v.return=l.return,D=v;break e}D=l.return}}if(K=s,kn(),Tt&&typeof Tt.onPostCommitFiberRoot=="function")try{Tt.onPostCommitFiberRoot(ma,e)}catch{}i=!0}return i}finally{X=r,ht.transition=t}}return!1}function ah(e,t,r){t=Cr(r,t),t=tf(e,t,1),e=pn(e,t,1),t=De(),e!==null&&(Bi(e,1,t),Ge(e,t))}function de(e,t,r){if(e.tag===3)ah(e,e,r);else for(;t!==null;){if(t.tag===3){ah(t,e,r);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(fn===null||!fn.has(i))){e=Cr(r,e),e=nf(t,e,1),t=pn(t,e,1),e=De(),t!==null&&(Bi(t,1,e),Ge(t,e));break}}t=t.return}}function t1(e,t,r){var i=e.pingCache;i!==null&&i.delete(t),t=De(),e.pingedLanes|=e.suspendedLanes&r,ke===e&&(Ne&r)===r&&(xe===4||xe===3&&(Ne&130023424)===Ne&&500>he()-Nc?Dn(e,0):Ec|=r),Ge(e,t)}function kf(e,t){t===0&&(e.mode&1?(t=ts,ts<<=1,!(ts&130023424)&&(ts=4194304)):t=1);var r=De();e=Vt(e,t),e!==null&&(Bi(e,t,r),Ge(e,r))}function n1(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),kf(e,r)}function r1(e,t){var r=0;switch(e.tag){case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(r=s.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(P(314))}i!==null&&i.delete(t),kf(e,r)}var Sf;Sf=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||qe.current)Ve=!0;else{if(!(e.lanes&r)&&!(t.flags&128))return Ve=!1,Hx(e,t,r);Ve=!!(e.flags&131072)}else Ve=!1,ae&&t.flags&1048576&&Cp(t,Qs,t.index);switch(t.lanes=0,t.tag){case 2:var i=t.type;Ms(e,t),e=t.pendingProps;var s=kr(t,Le.current);vr(t,r),s=wc(null,t,i,e,s,r);var a=vc();return t.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ye(i)?(a=!0,Gs(t)):a=!1,t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,fc(t),s.updater=ja,t.stateNode=s,s._reactInternals=t,cl(t,i,e,r),t=ul(null,t,i,!0,a,r)):(t.tag=0,ae&&a&&oc(t),_e(null,t,s,r),t=t.child),t;case 16:i=t.elementType;e:{switch(Ms(e,t),e=t.pendingProps,s=i._init,i=s(i._payload),t.type=i,s=t.tag=s1(i),e=bt(i,e),s){case 0:t=hl(null,t,i,e,r);break e;case 1:t=Qd(null,t,i,e,r);break e;case 11:t=Gd(null,t,i,e,r);break e;case 14:t=Kd(null,t,i,bt(i.type,e),r);break e}throw Error(P(306,i,""))}return t;case 0:return i=t.type,s=t.pendingProps,s=t.elementType===i?s:bt(i,s),hl(e,t,i,s,r);case 1:return i=t.type,s=t.pendingProps,s=t.elementType===i?s:bt(i,s),Qd(e,t,i,s,r);case 3:e:{if(of(t),e===null)throw Error(P(387));i=t.pendingProps,a=t.memoizedState,s=a.element,zp(e,t),Js(t,i,null,r);var o=t.memoizedState;if(i=o.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){s=Cr(Error(P(423)),t),t=Zd(e,t,i,r,s);break e}else if(i!==s){s=Cr(Error(P(424)),t),t=Zd(e,t,i,r,s);break e}else for(rt=un(t.stateNode.containerInfo.firstChild),it=t,ae=!0,kt=null,r=Tp(t,null,i,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Sr(),i===s){t=qt(e,t,r);break e}_e(e,t,i,r)}t=t.child}return t;case 5:return Op(t),e===null&&al(t),i=t.type,s=t.pendingProps,a=e!==null?e.memoizedProps:null,o=s.children,tl(i,s)?o=null:a!==null&&tl(i,a)&&(t.flags|=32),af(e,t),_e(e,t,o,r),t.child;case 6:return e===null&&al(t),null;case 13:return lf(e,t,r);case 4:return mc(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Er(t,null,i,r):_e(e,t,i,r),t.child;case 11:return i=t.type,s=t.pendingProps,s=t.elementType===i?s:bt(i,s),Gd(e,t,i,s,r);case 7:return _e(e,t,t.pendingProps,r),t.child;case 8:return _e(e,t,t.pendingProps.children,r),t.child;case 12:return _e(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(i=t.type._context,s=t.pendingProps,a=t.memoizedProps,o=s.value,te(Zs,i._currentValue),i._currentValue=o,a!==null)if(Ct(a.value,o)){if(a.children===s.children&&!qe.current){t=qt(e,t,r);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var l=a.dependencies;if(l!==null){o=a.child;for(var c=l.firstContext;c!==null;){if(c.context===i){if(a.tag===1){c=Bt(-1,r&-r),c.tag=2;var d=a.updateQueue;if(d!==null){d=d.shared;var u=d.pending;u===null?c.next=c:(c.next=u.next,u.next=c),d.pending=c}}a.lanes|=r,c=a.alternate,c!==null&&(c.lanes|=r),ol(a.return,r,t),l.lanes|=r;break}c=c.next}}else if(a.tag===10)o=a.type===t.type?null:a.child;else if(a.tag===18){if(o=a.return,o===null)throw Error(P(341));o.lanes|=r,l=o.alternate,l!==null&&(l.lanes|=r),ol(o,r,t),o=a.sibling}else o=a.child;if(o!==null)o.return=a;else for(o=a;o!==null;){if(o===t){o=null;break}if(a=o.sibling,a!==null){a.return=o.return,o=a;break}o=o.return}a=o}_e(e,t,s.children,r),t=t.child}return t;case 9:return s=t.type,i=t.pendingProps.children,vr(t,r),s=pt(s),i=i(s),t.flags|=1,_e(e,t,i,r),t.child;case 14:return i=t.type,s=bt(i,t.pendingProps),s=bt(i.type,s),Kd(e,t,i,s,r);case 15:return rf(e,t,t.type,t.pendingProps,r);case 17:return i=t.type,s=t.pendingProps,s=t.elementType===i?s:bt(i,s),Ms(e,t),t.tag=1,Ye(i)?(e=!0,Gs(t)):e=!1,vr(t,r),ef(t,i,s),cl(t,i,s,r),ul(null,t,i,!0,e,r);case 19:return cf(e,t,r);case 22:return sf(e,t,r)}throw Error(P(156,t.tag))};function Ef(e,t){return Zu(e,t)}function i1(e,t,r,i){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dt(e,t,r,i){return new i1(e,t,r,i)}function Mc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function s1(e){if(typeof e=="function")return Mc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Kl)return 11;if(e===Ql)return 14}return 2}function gn(e,t){var r=e.alternate;return r===null?(r=dt(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function zs(e,t,r,i,s,a){var o=2;if(i=e,typeof e=="function")Mc(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case sr:return Fn(r.children,s,a,t);case Gl:o=8,s|=8;break;case zo:return e=dt(12,r,t,s|2),e.elementType=zo,e.lanes=a,e;case Oo:return e=dt(13,r,t,s),e.elementType=Oo,e.lanes=a,e;case Lo:return e=dt(19,r,t,s),e.elementType=Lo,e.lanes=a,e;case Ou:return Ea(r,s,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Pu:o=10;break e;case zu:o=9;break e;case Kl:o=11;break e;case Ql:o=14;break e;case Jt:o=16,i=null;break e}throw Error(P(130,e==null?e:typeof e,""))}return t=dt(o,r,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function Fn(e,t,r,i){return e=dt(7,e,i,t),e.lanes=r,e}function Ea(e,t,r,i){return e=dt(22,e,i,t),e.elementType=Ou,e.lanes=r,e.stateNode={isHidden:!1},e}function ho(e,t,r){return e=dt(6,e,null,t),e.lanes=r,e}function uo(e,t,r){return t=dt(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function a1(e,t,r,i,s){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Va(0),this.expirationTimes=Va(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Va(0),this.identifierPrefix=i,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Tc(e,t,r,i,s,a,o,l,c){return e=new a1(e,t,r,l,c),t===1?(t=1,a===!0&&(t|=8)):t=0,a=dt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:i,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},fc(a),e}function o1(e,t,r){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ir,key:i==null?null:""+i,children:e,containerInfo:t,implementation:r}}function Nf(e){if(!e)return wn;e=e._reactInternals;e:{if(Zn(e)!==e||e.tag!==1)throw Error(P(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ye(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(P(171))}if(e.tag===1){var r=e.type;if(Ye(r))return Ep(e,r,t)}return t}function Cf(e,t,r,i,s,a,o,l,c){return e=Tc(r,i,!0,e,s,a,o,l,c),e.context=Nf(null),r=e.current,i=De(),s=mn(r),a=Bt(i,s),a.callback=t??null,pn(r,a,s),e.current.lanes=s,Bi(e,s,i),Ge(e,i),e}function Na(e,t,r,i){var s=t.current,a=De(),o=mn(s);return r=Nf(r),t.context===null?t.context=r:t.pendingContext=r,t=Bt(a,o),t.payload={element:e},i=i===void 0?null:i,i!==null&&(t.callback=i),e=pn(s,t,o),e!==null&&(Nt(e,s,o,a),Cs(e,s,o)),o}function oa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function oh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Pc(e,t){oh(e,t),(e=e.alternate)&&oh(e,t)}function l1(){return null}var Rf=typeof reportError=="function"?reportError:function(e){console.error(e)};function zc(e){this._internalRoot=e}Ca.prototype.render=zc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(P(409));Na(e,t,null,null)};Ca.prototype.unmount=zc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Vn(function(){Na(null,e,null,null)}),t[Ht]=null}};function Ca(e){this._internalRoot=e}Ca.prototype.unstable_scheduleHydration=function(e){if(e){var t=ip();e={blockedOn:null,target:e,priority:t};for(var r=0;r<tn.length&&t!==0&&t<tn[r].priority;r++);tn.splice(r,0,e),r===0&&ap(e)}};function Oc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ra(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function lh(){}function c1(e,t,r,i,s){if(s){if(typeof i=="function"){var a=i;i=function(){var d=oa(o);a.call(d)}}var o=Cf(t,i,e,0,null,!1,!1,"",lh);return e._reactRootContainer=o,e[Ht]=o.current,Ei(e.nodeType===8?e.parentNode:e),Vn(),o}for(;s=e.lastChild;)e.removeChild(s);if(typeof i=="function"){var l=i;i=function(){var d=oa(c);l.call(d)}}var c=Tc(e,0,!1,null,null,!1,!1,"",lh);return e._reactRootContainer=c,e[Ht]=c.current,Ei(e.nodeType===8?e.parentNode:e),Vn(function(){Na(t,c,r,i)}),c}function Aa(e,t,r,i,s){var a=r._reactRootContainer;if(a){var o=a;if(typeof s=="function"){var l=s;s=function(){var c=oa(o);l.call(c)}}Na(t,o,e,s)}else o=c1(r,t,e,s,i);return oa(o)}np=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=ri(t.pendingLanes);r!==0&&(Jl(t,r|1),Ge(t,he()),!(K&6)&&(Rr=he()+500,kn()))}break;case 13:Vn(function(){var i=Vt(e,1);if(i!==null){var s=De();Nt(i,e,1,s)}}),Pc(e,1)}};ec=function(e){if(e.tag===13){var t=Vt(e,134217728);if(t!==null){var r=De();Nt(t,e,134217728,r)}Pc(e,134217728)}};rp=function(e){if(e.tag===13){var t=mn(e),r=Vt(e,t);if(r!==null){var i=De();Nt(r,e,t,i)}Pc(e,t)}};ip=function(){return X};sp=function(e,t){var r=X;try{return X=e,t()}finally{X=r}};Vo=function(e,t,r){switch(t){case"input":if(Do(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var i=r[t];if(i!==e&&i.form===e.form){var s=wa(i);if(!s)throw Error(P(90));Iu(i),Do(i,s)}}}break;case"textarea":Du(e,r);break;case"select":t=r.value,t!=null&&gr(e,!!r.multiple,t,!1)}};Vu=Cc;qu=Vn;var d1={usingClientEntryPoint:!1,Events:[Wi,cr,wa,Wu,Hu,Cc]},Kr={findFiberByHostInstance:On,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},h1={bundleType:Kr.bundleType,version:Kr.version,rendererPackageName:Kr.rendererPackageName,rendererConfig:Kr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Yt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ku(e),e===null?null:e.stateNode},findFiberByHostInstance:Kr.findFiberByHostInstance||l1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var us=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!us.isDisabled&&us.supportsFiber)try{ma=us.inject(h1),Tt=us}catch{}}at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=d1;at.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Oc(t))throw Error(P(200));return o1(e,t,null,r)};at.createRoot=function(e,t){if(!Oc(e))throw Error(P(299));var r=!1,i="",s=Rf;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Tc(e,1,!1,null,null,r,!1,i,s),e[Ht]=t.current,Ei(e.nodeType===8?e.parentNode:e),new zc(t)};at.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(P(188)):(e=Object.keys(e).join(","),Error(P(268,e)));return e=Ku(t),e=e===null?null:e.stateNode,e};at.flushSync=function(e){return Vn(e)};at.hydrate=function(e,t,r){if(!Ra(t))throw Error(P(200));return Aa(null,e,t,!0,r)};at.hydrateRoot=function(e,t,r){if(!Oc(e))throw Error(P(405));var i=r!=null&&r.hydratedSources||null,s=!1,a="",o=Rf;if(r!=null&&(r.unstable_strictMode===!0&&(s=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(o=r.onRecoverableError)),t=Cf(t,null,e,1,r??null,s,!1,a,o),e[Ht]=t.current,Ei(e),i)for(e=0;e<i.length;e++)r=i[e],s=r._getVersion,s=s(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,s]:t.mutableSourceEagerHydrationData.push(r,s);return new Ca(t)};at.render=function(e,t,r){if(!Ra(t))throw Error(P(200));return Aa(null,e,t,!1,r)};at.unmountComponentAtNode=function(e){if(!Ra(e))throw Error(P(40));return e._reactRootContainer?(Vn(function(){Aa(null,null,e,!1,function(){e._reactRootContainer=null,e[Ht]=null})}),!0):!1};at.unstable_batchedUpdates=Cc;at.unstable_renderSubtreeIntoContainer=function(e,t,r,i){if(!Ra(r))throw Error(P(200));if(e==null||e._reactInternals===void 0)throw Error(P(38));return Aa(e,t,r,!1,i)};at.version="18.3.1-next-f1338f8080-20240426";function Af(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Af)}catch(e){console.error(e)}}Af(),Ru.exports=at;var u1=Ru.exports,ch=u1;To.createRoot=ch.createRoot,To.hydrateRoot=ch.hydrateRoot;const p1="modulepreload",f1=function(e){return"/"+e},dh={},m1=function(t,r,i){let s=Promise.resolve();if(r&&r.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(r.map(c=>{if(c=f1(c),c in dh)return;dh[c]=!0;const d=c.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const h=document.createElement("link");if(h.rel=d?"stylesheet":p1,d||(h.as="script"),h.crossOrigin="",h.href=c,l&&h.setAttribute("nonce",l),document.head.appendChild(h),d)return new Promise((m,S)=>{h.addEventListener("load",m),h.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${c}`)))})}))}function a(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return s.then(o=>{for(const l of o||[])l.status==="rejected"&&a(l.reason);return t().catch(a)})};/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Oi(){return Oi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)({}).hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},Oi.apply(null,arguments)}var an;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(an||(an={}));const hh="popstate";function g1(e){e===void 0&&(e={});function t(i,s){let{pathname:a,search:o,hash:l}=i.location;return Sl("",{pathname:a,search:o,hash:l},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function r(i,s){return typeof s=="string"?s:la(s)}return y1(t,r,null,e)}function ue(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Mf(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function x1(){return Math.random().toString(36).substr(2,8)}function uh(e,t){return{usr:e.state,key:e.key,idx:t}}function Sl(e,t,r,i){return r===void 0&&(r=null),Oi({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Lr(t):t,{state:r,key:t&&t.key||i||x1()})}function la(e){let{pathname:t="/",search:r="",hash:i=""}=e;return r&&r!=="?"&&(t+=r.charAt(0)==="?"?r:"?"+r),i&&i!=="#"&&(t+=i.charAt(0)==="#"?i:"#"+i),t}function Lr(e){let t={};if(e){let r=e.indexOf("#");r>=0&&(t.hash=e.substr(r),e=e.substr(0,r));let i=e.indexOf("?");i>=0&&(t.search=e.substr(i),e=e.substr(0,i)),e&&(t.pathname=e)}return t}function y1(e,t,r,i){i===void 0&&(i={});let{window:s=document.defaultView,v5Compat:a=!1}=i,o=s.history,l=an.Pop,c=null,d=u();d==null&&(d=0,o.replaceState(Oi({},o.state,{idx:d}),""));function u(){return(o.state||{idx:null}).idx}function h(){l=an.Pop;let M=u(),p=M==null?null:M-d;d=M,c&&c({action:l,location:N.location,delta:p})}function m(M,p){l=an.Push;let f=Sl(N.location,M,p);d=u()+1;let x=uh(f,d),v=N.createHref(f);try{o.pushState(x,"",v)}catch(j){if(j instanceof DOMException&&j.name==="DataCloneError")throw j;s.location.assign(v)}a&&c&&c({action:l,location:N.location,delta:1})}function S(M,p){l=an.Replace;let f=Sl(N.location,M,p);d=u();let x=uh(f,d),v=N.createHref(f);o.replaceState(x,"",v),a&&c&&c({action:l,location:N.location,delta:0})}function g(M){let p=s.location.origin!=="null"?s.location.origin:s.location.href,f=typeof M=="string"?M:la(M);return f=f.replace(/ $/,"%20"),ue(p,"No window.location.(origin|href) available to create URL for href: "+f),new URL(f,p)}let N={get action(){return l},get location(){return e(s,o)},listen(M){if(c)throw new Error("A history only accepts one active listener");return s.addEventListener(hh,h),c=M,()=>{s.removeEventListener(hh,h),c=null}},createHref(M){return t(s,M)},createURL:g,encodeLocation(M){let p=g(M);return{pathname:p.pathname,search:p.search,hash:p.hash}},push:m,replace:S,go(M){return o.go(M)}};return N}var ph;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(ph||(ph={}));function w1(e,t,r){return r===void 0&&(r="/"),v1(e,t,r)}function v1(e,t,r,i){let s=typeof t=="string"?Lr(t):t,a=Lc(s.pathname||"/",r);if(a==null)return null;let o=Tf(e);b1(o);let l=null,c=z1(a);for(let d=0;l==null&&d<o.length;++d)l=M1(o[d],c);return l}function Tf(e,t,r,i){t===void 0&&(t=[]),r===void 0&&(r=[]),i===void 0&&(i="");let s=(a,o,l)=>{let c={relativePath:l===void 0?a.path||"":l,caseSensitive:a.caseSensitive===!0,childrenIndex:o,route:a};c.relativePath.startsWith("/")&&(ue(c.relativePath.startsWith(i),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+i+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(i.length));let d=xn([i,c.relativePath]),u=r.concat(c);a.children&&a.children.length>0&&(ue(a.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),Tf(a.children,t,u,d)),!(a.path==null&&!a.index)&&t.push({path:d,score:R1(d,a.index),routesMeta:u})};return e.forEach((a,o)=>{var l;if(a.path===""||!((l=a.path)!=null&&l.includes("?")))s(a,o);else for(let c of Pf(a.path))s(a,o,c)}),t}function Pf(e){let t=e.split("/");if(t.length===0)return[];let[r,...i]=t,s=r.endsWith("?"),a=r.replace(/\?$/,"");if(i.length===0)return s?[a,""]:[a];let o=Pf(i.join("/")),l=[];return l.push(...o.map(c=>c===""?a:[a,c].join("/"))),s&&l.push(...o),l.map(c=>e.startsWith("/")&&c===""?"/":c)}function b1(e){e.sort((t,r)=>t.score!==r.score?r.score-t.score:A1(t.routesMeta.map(i=>i.childrenIndex),r.routesMeta.map(i=>i.childrenIndex)))}const j1=/^:[\w-]+$/,k1=3,S1=2,E1=1,N1=10,C1=-2,fh=e=>e==="*";function R1(e,t){let r=e.split("/"),i=r.length;return r.some(fh)&&(i+=C1),t&&(i+=S1),r.filter(s=>!fh(s)).reduce((s,a)=>s+(j1.test(a)?k1:a===""?E1:N1),i)}function A1(e,t){return e.length===t.length&&e.slice(0,-1).every((i,s)=>i===t[s])?e[e.length-1]-t[t.length-1]:0}function M1(e,t,r){let{routesMeta:i}=e,s={},a="/",o=[];for(let l=0;l<i.length;++l){let c=i[l],d=l===i.length-1,u=a==="/"?t:t.slice(a.length)||"/",h=T1({path:c.relativePath,caseSensitive:c.caseSensitive,end:d},u),m=c.route;if(!h)return null;Object.assign(s,h.params),o.push({params:s,pathname:xn([a,h.pathname]),pathnameBase:I1(xn([a,h.pathnameBase])),route:m}),h.pathnameBase!=="/"&&(a=xn([a,h.pathnameBase]))}return o}function T1(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[r,i]=P1(e.path,e.caseSensitive,e.end),s=t.match(r);if(!s)return null;let a=s[0],o=a.replace(/(.)\/+$/,"$1"),l=s.slice(1);return{params:i.reduce((d,u,h)=>{let{paramName:m,isOptional:S}=u;if(m==="*"){let N=l[h]||"";o=a.slice(0,a.length-N.length).replace(/(.)\/+$/,"$1")}const g=l[h];return S&&!g?d[m]=void 0:d[m]=(g||"").replace(/%2F/g,"/"),d},{}),pathname:a,pathnameBase:o,pattern:e}}function P1(e,t,r){t===void 0&&(t=!1),r===void 0&&(r=!0),Mf(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let i=[],s="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,l,c)=>(i.push({paramName:l,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(i.push({paramName:"*"}),s+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?s+="\\/*$":e!==""&&e!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,t?void 0:"i"),i]}function z1(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Mf(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function Lc(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let r=t.endsWith("/")?t.length-1:t.length,i=e.charAt(r);return i&&i!=="/"?null:e.slice(r)||"/"}function O1(e,t){t===void 0&&(t="/");let{pathname:r,search:i="",hash:s=""}=typeof e=="string"?Lr(e):e,a;return r?(r=zf(r),r.startsWith("/")?a=mh(r.substring(1),"/"):a=mh(r,t)):a=t,{pathname:a,search:_1(i),hash:D1(s)}}function mh(e,t){let r=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(s=>{s===".."?r.length>1&&r.pop():s!=="."&&r.push(s)}),r.length>1?r.join("/"):"/"}function po(e,t,r,i){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(i)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function L1(e){return e.filter((t,r)=>r===0||t.route.path&&t.route.path.length>0)}function Ic(e,t){let r=L1(e);return t?r.map((i,s)=>s===r.length-1?i.pathname:i.pathnameBase):r.map(i=>i.pathnameBase)}function _c(e,t,r,i){i===void 0&&(i=!1);let s;typeof e=="string"?s=Lr(e):(s=Oi({},e),ue(!s.pathname||!s.pathname.includes("?"),po("?","pathname","search",s)),ue(!s.pathname||!s.pathname.includes("#"),po("#","pathname","hash",s)),ue(!s.search||!s.search.includes("#"),po("#","search","hash",s)));let a=e===""||s.pathname==="",o=a?"/":s.pathname,l;if(o==null)l=r;else{let h=t.length-1;if(!i&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),h-=1;s.pathname=m.join("/")}l=h>=0?t[h]:"/"}let c=O1(s,l),d=o&&o!=="/"&&o.endsWith("/"),u=(a||o===".")&&r.endsWith("/");return!c.pathname.endsWith("/")&&(d||u)&&(c.pathname+="/"),c}const zf=e=>e.replace(/\/\/+/g,"/"),xn=e=>zf(e.join("/")),I1=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),_1=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,D1=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function F1(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const Of=["post","put","patch","delete"];new Set(Of);const $1=["get",...Of];new Set($1);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Li(){return Li=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)({}).hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},Li.apply(null,arguments)}const Dc=k.createContext(null),B1=k.createContext(null),Sn=k.createContext(null),Ma=k.createContext(null),Gt=k.createContext({outlet:null,matches:[],isDataRoute:!1}),Lf=k.createContext(null);function U1(e,t){let{relative:r}=t===void 0?{}:t;Ir()||ue(!1);let{basename:i,navigator:s}=k.useContext(Sn),{hash:a,pathname:o,search:l}=_f(e,{relative:r}),c=o;return i!=="/"&&(c=o==="/"?i:xn([i,o])),s.createHref({pathname:c,search:l,hash:a})}function Ir(){return k.useContext(Ma)!=null}function Xn(){return Ir()||ue(!1),k.useContext(Ma).location}function If(e){k.useContext(Sn).static||k.useLayoutEffect(e)}function zt(){let{isDataRoute:e}=k.useContext(Gt);return e?t0():W1()}function W1(){Ir()||ue(!1);let e=k.useContext(Dc),{basename:t,future:r,navigator:i}=k.useContext(Sn),{matches:s}=k.useContext(Gt),{pathname:a}=Xn(),o=JSON.stringify(Ic(s,r.v7_relativeSplatPath)),l=k.useRef(!1);return If(()=>{l.current=!0}),k.useCallback(function(d,u){if(u===void 0&&(u={}),!l.current)return;if(typeof d=="number"){i.go(d);return}let h=_c(d,JSON.parse(o),a,u.relative==="path");e==null&&t!=="/"&&(h.pathname=h.pathname==="/"?t:xn([t,h.pathname])),(u.replace?i.replace:i.push)(h,u.state,u)},[t,i,o,a,e])}function _r(){let{matches:e}=k.useContext(Gt),t=e[e.length-1];return t?t.params:{}}function _f(e,t){let{relative:r}=t===void 0?{}:t,{future:i}=k.useContext(Sn),{matches:s}=k.useContext(Gt),{pathname:a}=Xn(),o=JSON.stringify(Ic(s,i.v7_relativeSplatPath));return k.useMemo(()=>_c(e,JSON.parse(o),a,r==="path"),[e,o,a,r])}function H1(e,t){return V1(e,t)}function V1(e,t,r,i){Ir()||ue(!1);let{navigator:s}=k.useContext(Sn),{matches:a}=k.useContext(Gt),o=a[a.length-1],l=o?o.params:{};o&&o.pathname;let c=o?o.pathnameBase:"/";o&&o.route;let d=Xn(),u;if(t){var h;let M=typeof t=="string"?Lr(t):t;c==="/"||(h=M.pathname)!=null&&h.startsWith(c)||ue(!1),u=M}else u=d;let m=u.pathname||"/",S=m;if(c!=="/"){let M=c.replace(/^\//,"").split("/");S="/"+m.replace(/^\//,"").split("/").slice(M.length).join("/")}let g=w1(e,{pathname:S}),N=Q1(g&&g.map(M=>Object.assign({},M,{params:Object.assign({},l,M.params),pathname:xn([c,s.encodeLocation?s.encodeLocation(M.pathname).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?c:xn([c,s.encodeLocation?s.encodeLocation(M.pathnameBase).pathname:M.pathnameBase])})),a,r,i);return t&&N?k.createElement(Ma.Provider,{value:{location:Li({pathname:"/",search:"",hash:"",state:null,key:"default"},u),navigationType:an.Pop}},N):N}function q1(){let e=e0(),t=F1(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),r=e instanceof Error?e.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return k.createElement(k.Fragment,null,k.createElement("h2",null,"Unexpected Application Error!"),k.createElement("h3",{style:{fontStyle:"italic"}},t),r?k.createElement("pre",{style:s},r):null,null)}const Y1=k.createElement(q1,null);class G1 extends k.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,r){return r.location!==t.location||r.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:r.error,location:r.location,revalidation:t.revalidation||r.revalidation}}componentDidCatch(t,r){console.error("React Router caught the following error during render",t,r)}render(){return this.state.error!==void 0?k.createElement(Gt.Provider,{value:this.props.routeContext},k.createElement(Lf.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function K1(e){let{routeContext:t,match:r,children:i}=e,s=k.useContext(Dc);return s&&s.static&&s.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=r.route.id),k.createElement(Gt.Provider,{value:t},i)}function Q1(e,t,r,i){var s;if(t===void 0&&(t=[]),r===void 0&&(r=null),i===void 0&&(i=null),e==null){var a;if(!r)return null;if(r.errors)e=r.matches;else if((a=i)!=null&&a.v7_partialHydration&&t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let o=e,l=(s=r)==null?void 0:s.errors;if(l!=null){let u=o.findIndex(h=>h.route.id&&(l==null?void 0:l[h.route.id])!==void 0);u>=0||ue(!1),o=o.slice(0,Math.min(o.length,u+1))}let c=!1,d=-1;if(r&&i&&i.v7_partialHydration)for(let u=0;u<o.length;u++){let h=o[u];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(d=u),h.route.id){let{loaderData:m,errors:S}=r,g=h.route.loader&&m[h.route.id]===void 0&&(!S||S[h.route.id]===void 0);if(h.route.lazy||g){c=!0,d>=0?o=o.slice(0,d+1):o=[o[0]];break}}}return o.reduceRight((u,h,m)=>{let S,g=!1,N=null,M=null;r&&(S=l&&h.route.id?l[h.route.id]:void 0,N=h.route.errorElement||Y1,c&&(d<0&&m===0?(n0("route-fallback"),g=!0,M=null):d===m&&(g=!0,M=h.route.hydrateFallbackElement||null)));let p=t.concat(o.slice(0,m+1)),f=()=>{let x;return S?x=N:g?x=M:h.route.Component?x=k.createElement(h.route.Component,null):h.route.element?x=h.route.element:x=u,k.createElement(K1,{match:h,routeContext:{outlet:u,matches:p,isDataRoute:r!=null},children:x})};return r&&(h.route.ErrorBoundary||h.route.errorElement||m===0)?k.createElement(G1,{location:r.location,revalidation:r.revalidation,component:N,error:S,children:f(),routeContext:{outlet:null,matches:p,isDataRoute:!0}}):f()},null)}var Df=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(Df||{}),Ff=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(Ff||{});function Z1(e){let t=k.useContext(Dc);return t||ue(!1),t}function X1(e){let t=k.useContext(B1);return t||ue(!1),t}function J1(e){let t=k.useContext(Gt);return t||ue(!1),t}function $f(e){let t=J1(),r=t.matches[t.matches.length-1];return r.route.id||ue(!1),r.route.id}function e0(){var e;let t=k.useContext(Lf),r=X1(),i=$f();return t!==void 0?t:(e=r.errors)==null?void 0:e[i]}function t0(){let{router:e}=Z1(Df.UseNavigateStable),t=$f(Ff.UseNavigateStable),r=k.useRef(!1);return If(()=>{r.current=!0}),k.useCallback(function(s,a){a===void 0&&(a={}),r.current&&(typeof s=="number"?e.navigate(s):e.navigate(s,Li({fromRouteId:t},a)))},[e,t])}const gh={};function n0(e,t,r){gh[e]||(gh[e]=!0)}function r0(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Ar(e){let{to:t,replace:r,state:i,relative:s}=e;Ir()||ue(!1);let{future:a,static:o}=k.useContext(Sn),{matches:l}=k.useContext(Gt),{pathname:c}=Xn(),d=zt(),u=_c(t,Ic(l,a.v7_relativeSplatPath),c,s==="path"),h=JSON.stringify(u);return k.useEffect(()=>d(JSON.parse(h),{replace:r,state:i,relative:s}),[d,h,s,r,i]),null}function ie(e){ue(!1)}function i0(e){let{basename:t="/",children:r=null,location:i,navigationType:s=an.Pop,navigator:a,static:o=!1,future:l}=e;Ir()&&ue(!1);let c=t.replace(/^\/*/,"/"),d=k.useMemo(()=>({basename:c,navigator:a,static:o,future:Li({v7_relativeSplatPath:!1},l)}),[c,l,a,o]);typeof i=="string"&&(i=Lr(i));let{pathname:u="/",search:h="",hash:m="",state:S=null,key:g="default"}=i,N=k.useMemo(()=>{let M=Lc(u,c);return M==null?null:{location:{pathname:M,search:h,hash:m,state:S,key:g},navigationType:s}},[c,u,h,m,S,g,s]);return N==null?null:k.createElement(Sn.Provider,{value:d},k.createElement(Ma.Provider,{children:r,value:N}))}function s0(e){let{children:t,location:r}=e;return H1(El(t),r)}new Promise(()=>{});function El(e,t){t===void 0&&(t=[]);let r=[];return k.Children.forEach(e,(i,s)=>{if(!k.isValidElement(i))return;let a=[...t,s];if(i.type===k.Fragment){r.push.apply(r,El(i.props.children,a));return}i.type!==ie&&ue(!1),!i.props.index||!i.props.children||ue(!1);let o={id:i.props.id||a.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,loader:i.props.loader,action:i.props.action,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(o.children=El(i.props.children,a)),r.push(o)}),r}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Nl(){return Nl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)({}).hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},Nl.apply(null,arguments)}function a0(e,t){if(e==null)return{};var r={};for(var i in e)if({}.hasOwnProperty.call(e,i)){if(t.indexOf(i)!==-1)continue;r[i]=e[i]}return r}function o0(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function l0(e,t){return e.button===0&&(!t||t==="_self")&&!o0(e)}function Cl(e){return e===void 0&&(e=""),new URLSearchParams(typeof e=="string"||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,r)=>{let i=e[r];return t.concat(Array.isArray(i)?i.map(s=>[r,s]):[[r,i]])},[]))}function c0(e,t){let r=Cl(e);return t&&t.forEach((i,s)=>{r.has(s)||t.getAll(s).forEach(a=>{r.append(s,a)})}),r}const d0=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],h0="6";try{window.__reactRouterVersion=h0}catch{}const u0="startTransition",xh=tg[u0];function p0(e){let{basename:t,children:r,future:i,window:s}=e,a=k.useRef();a.current==null&&(a.current=g1({window:s,v5Compat:!0}));let o=a.current,[l,c]=k.useState({action:o.action,location:o.location}),{v7_startTransition:d}=i||{},u=k.useCallback(h=>{d&&xh?xh(()=>c(h)):c(h)},[c,d]);return k.useLayoutEffect(()=>o.listen(u),[o,u]),k.useEffect(()=>r0(i),[i]),k.createElement(i0,{basename:t,children:r,location:l.location,navigationType:l.action,navigator:o,future:i})}const f0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",m0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,B=k.forwardRef(function(t,r){let{onClick:i,relative:s,reloadDocument:a,replace:o,state:l,target:c,to:d,preventScrollReset:u,viewTransition:h}=t,m=a0(t,d0),{basename:S}=k.useContext(Sn),g,N=!1;if(typeof d=="string"&&m0.test(d)&&(g=d,f0))try{let x=new URL(window.location.href),v=d.startsWith("//")?new URL(x.protocol+d):new URL(d),j=Lc(v.pathname,S);v.origin===x.origin&&j!=null?d=j+v.search+v.hash:N=!0}catch{}let M=U1(d,{relative:s}),p=g0(d,{replace:o,state:l,target:c,preventScrollReset:u,relative:s,viewTransition:h});function f(x){i&&i(x),x.defaultPrevented||p(x)}return k.createElement("a",Nl({},m,{href:g||M,onClick:N||a?i:f,ref:r,target:c}))});var yh;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(yh||(yh={}));var wh;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(wh||(wh={}));function g0(e,t){let{target:r,replace:i,state:s,preventScrollReset:a,relative:o,viewTransition:l}=t===void 0?{}:t,c=zt(),d=Xn(),u=_f(e,{relative:o});return k.useCallback(h=>{if(l0(h,r)){h.preventDefault();let m=i!==void 0?i:la(d)===la(u);c(e,{replace:m,state:s,preventScrollReset:a,relative:o,viewTransition:l})}},[d,c,u,i,s,r,e,a,o,l])}function Fc(e){let t=k.useRef(Cl(e)),r=k.useRef(!1),i=Xn(),s=k.useMemo(()=>c0(i.search,r.current?null:t.current),[i.search]),a=zt(),o=k.useCallback((l,c)=>{const d=Cl(typeof l=="function"?l(s):l);r.current=!0,a("?"+d,c)},[a,s]);return[s,o]}function Bf(e,t){return function(){return e.apply(t,arguments)}}const{toString:x0}=Object.prototype,{getPrototypeOf:vn}=Object,{iterator:Vi,toStringTag:Uf}=Symbol,Ii=(({hasOwnProperty:e})=>(t,r)=>e.call(t,r))(Object.prototype),Wf=e=>typeof e=="string"&&(e==="__proto__"||e==="constructor"||e==="prototype"),Hf=(e,t,r)=>e===Object.prototype||!r&&t===null,y0=e=>{if(!Object.isExtensible(e))return!1;const t=Object.getOwnPropertyNames(e);return Object.getOwnPropertySymbols&&t.push(...Object.getOwnPropertySymbols(e)),t.every(r=>{if(Wf(r))return!1;const i=Object.getOwnPropertyDescriptor(e,r);return!!i&&i.configurable&&i.writable===!0})},_i=(e,t)=>{let r=e;const i=[];for(;r!=null;){if(i.indexOf(r)!==-1)return!1;i.push(r);const s=vn(r);if(Hf(r,s,r===e))return!1;if(Ii(r,t))return!0;r=s}return!1},w0=(e,t)=>e!=null&&_i(e,t)?e[t]:void 0,v0=e=>{if(e==null||typeof e!="object"&&typeof e!="function")return e;const t=vn(e);if(t===null&&y0(e))return e;const r=Object.create(null),i=Object.create(null),s=[];let a=e;for(;a!=null&&s.indexOf(a)===-1;){s.push(a);const o=a===e?t:vn(a);if(Hf(a,o,a===e))break;const l=Object.getOwnPropertyNames(a);Object.getOwnPropertySymbols&&l.push(...Object.getOwnPropertySymbols(a));for(const c of l)Wf(c)||Ii(i,c)||(r[c]=e[c],i[c]=!0);a=o}return r},$c=(e=>t=>{const r=x0.call(t);return e[r]||(e[r]=r.slice(8,-1).toLowerCase())})(Object.create(null)),gt=e=>(e=e.toLowerCase(),t=>$c(t)===e),Ta=e=>t=>typeof t===e,{isArray:qn}=Array,Yn=Ta("undefined");function Dr(e){return e!==null&&!Yn(e)&&e.constructor!==null&&!Yn(e.constructor)&&Ke(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const Vf=gt("ArrayBuffer");function b0(e){let t;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?t=ArrayBuffer.isView(e):t=e&&e.buffer&&Vf(e.buffer),t}const j0=Ta("string"),Ke=Ta("function"),qf=Ta("number"),Fr=e=>e!==null&&typeof e=="object",k0=e=>e===!0||e===!1,Os=e=>{if(!Fr(e))return!1;const t=vn(e);return(t===null||t===Object.prototype||vn(t)===null)&&!_i(e,Uf)&&!_i(e,Vi)},S0=e=>{if(!Fr(e)||Dr(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},E0=gt("Date"),N0=gt("File"),C0=e=>!!(e&&typeof e.uri<"u"),R0=e=>e&&typeof e.getParts<"u",A0=gt("Blob"),M0=gt("FileList"),T0=gt("Set"),P0=e=>Fr(e)&&Ke(e.pipe);function z0(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const vh=z0(),bh=typeof vh.FormData<"u"?vh.FormData:void 0,O0=e=>{if(!e)return!1;if(bh&&e instanceof bh)return!0;const t=vn(e);if(!t||t===Object.prototype||!Ke(e.append))return!1;const r=$c(e);return r==="formdata"||r==="object"&&Ke(e.toString)&&e.toString()==="[object FormData]"},L0=gt("URLSearchParams"),[I0,_0,D0,F0]=["ReadableStream","Request","Response","Headers"].map(gt),$0=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function qi(e,t,{allOwnKeys:r=!1}={}){if(e===null||typeof e>"u")return;let i,s;if(typeof e!="object"&&(e=[e]),qn(e))for(i=0,s=e.length;i<s;i++)t.call(null,e[i],i,e);else{if(Dr(e))return;const a=r?Object.getOwnPropertyNames(e):Object.keys(e),o=a.length;let l;for(i=0;i<o;i++)l=a[i],t.call(null,e[l],l,e)}}function Yf(e,t){if(Dr(e))return null;t=t.toLowerCase();const r=Object.keys(e);let i=r.length,s;for(;i-- >0;)if(s=r[i],t===s.toLowerCase())return s;return null}const _n=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Gf=e=>!Yn(e)&&e!==_n;function Rl(...e){const{caseless:t,skipUndefined:r}=Gf(this)&&this||{},i={},s=(a,o)=>{if(o==="__proto__"||o==="constructor"||o==="prototype")return;const l=t&&typeof o=="string"&&Yf(i,o)||o,c=Ii(i,l)?i[l]:void 0;Os(c)&&Os(a)?i[l]=Rl(c,a):Os(a)?i[l]=Rl({},a):qn(a)?i[l]=a.slice():(!r||!Yn(a))&&(i[l]=a)};for(let a=0,o=e.length;a<o;a++){const l=e[a];if(!l||Dr(l)||(qi(l,s),typeof l!="object"||qn(l)))continue;const c=Object.getOwnPropertySymbols(l);for(let d=0;d<c.length;d++){const u=c[d];X0.call(l,u)&&s(l[u],u)}}return i}const B0=(e,t,r,{allOwnKeys:i}={})=>(qi(t,(s,a)=>{r&&Ke(s)?Object.defineProperty(e,a,{__proto__:null,value:Bf(s,r),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,a,{__proto__:null,value:s,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:i}),e),U0=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),W0=(e,t,r,i)=>{e.prototype=Object.create(t.prototype,i),Object.defineProperty(e.prototype,"constructor",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,"super",{__proto__:null,value:t.prototype}),r&&Object.assign(e.prototype,r)},H0=(e,t,r,i)=>{let s,a,o;const l={};if(t=t||{},e==null)return t;do{for(s=Object.getOwnPropertyNames(e),a=s.length;a-- >0;)o=s[a],(!i||i(o,e,t))&&!l[o]&&(t[o]=e[o],l[o]=!0);e=r!==!1&&vn(e)}while(e&&(!r||r(e,t))&&e!==Object.prototype);return t},V0=(e,t,r)=>{e=String(e),(r===void 0||r>e.length)&&(r=e.length),r-=t.length;const i=e.indexOf(t,r);return i!==-1&&i===r},q0=e=>{if(!e)return null;if(qn(e))return e;let t=e.length;if(!qf(t))return null;const r=new Array(t);for(;t-- >0;)r[t]=e[t];return r},Y0=(e=>t=>e&&t instanceof e)(typeof Uint8Array<"u"&&vn(Uint8Array)),G0=(e,t)=>{const i=(e&&e[Vi]).call(e);let s;for(;(s=i.next())&&!s.done;){const a=s.value;t.call(e,a[0],a[1])}},K0=(e,t)=>{let r;const i=[];for(;(r=e.exec(t))!==null;)i.push(r);return i},Q0=gt("HTMLFormElement"),Z0=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(r,i,s){return i.toUpperCase()+s}),{propertyIsEnumerable:X0}=Object.prototype,J0=gt("RegExp"),Kf=(e,t)=>{const r=Object.getOwnPropertyDescriptors(e),i={};qi(r,(s,a)=>{let o;(o=t(s,a,e))!==!1&&(i[a]=o||s)}),Object.defineProperties(e,i)},e2=e=>{Kf(e,(t,r)=>{if(Ke(e)&&["arguments","caller","callee"].includes(r))return!1;const i=e[r];if(Ke(i)){if(t.enumerable=!1,"writable"in t){t.writable=!1;return}t.set||(t.set=()=>{throw Error("Can not rewrite read-only method '"+r+"'")})}})},t2=(e,t)=>{const r={},i=s=>{s.forEach(a=>{r[a]=!0})};return qn(e)?i(e):i(String(e).split(t)),r},n2=()=>{},r2=(e,t)=>e!=null&&Number.isFinite(e=+e)?e:t;function i2(e){return!!(e&&Ke(e.append)&&e[Uf]==="FormData"&&e[Vi])}const s2=e=>{const t=new WeakSet,r=i=>{if(Fr(i)){if(t.has(i))return;if(Dr(i))return i;if(!("toJSON"in i)){t.add(i);let s;if(T0(i)){s=[];for(const a of i){const o=r(a);!Yn(o)&&s.push(o)}}else s=qn(i)?[]:{},qi(i,(a,o)=>{const l=r(a);!Yn(l)&&(s[o]=l)});return t.delete(i),s}}return i};return r(e)},a2=gt("AsyncFunction"),o2=e=>e&&(Fr(e)||Ke(e))&&Ke(e.then)&&Ke(e.catch),Qf=((e,t)=>e?setImmediate:t?((r,i)=>(_n.addEventListener("message",({source:s,data:a})=>{s===_n&&a===r&&i.length&&i.shift()()},!1),s=>{i.push(s),_n.postMessage(r,"*")}))(`axios@${Math.random()}`,[]):r=>setTimeout(r))(typeof setImmediate=="function",Ke(_n.postMessage)),l2=typeof queueMicrotask<"u"?queueMicrotask.bind(_n):typeof process<"u"&&process.nextTick||Qf,Zf=e=>e!=null&&Ke(e[Vi]),c2=e=>e!=null&&_i(e,Vi)&&Zf(e),E={isArray:qn,isArrayBuffer:Vf,isBuffer:Dr,isFormData:O0,isArrayBufferView:b0,isString:j0,isNumber:qf,isBoolean:k0,isObject:Fr,isPlainObject:Os,isEmptyObject:S0,isReadableStream:I0,isRequest:_0,isResponse:D0,isHeaders:F0,isUndefined:Yn,isDate:E0,isFile:N0,isReactNativeBlob:C0,isReactNative:R0,isBlob:A0,isRegExp:J0,isFunction:Ke,isStream:P0,isURLSearchParams:L0,isTypedArray:Y0,isFileList:M0,forEach:qi,merge:Rl,extend:B0,trim:$0,stripBOM:U0,inherits:W0,toFlatObject:H0,kindOf:$c,kindOfTest:gt,endsWith:V0,toArray:q0,forEachEntry:G0,matchAll:K0,isHTMLForm:Q0,hasOwnProperty:Ii,hasOwnProp:Ii,hasOwnInPrototypeChain:_i,getSafeProp:w0,toSafeFlatObject:v0,reduceDescriptors:Kf,freezeMethods:e2,toObjectSet:t2,toCamelCase:Z0,noop:n2,toFiniteNumber:r2,findKey:Yf,global:_n,isContextDefined:Gf,isSpecCompliantForm:i2,toJSONObject:s2,isAsyncFn:a2,isThenable:o2,setImmediate:Qf,asap:l2,isIterable:Zf,isSafeIterable:c2},d2=E.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),h2=e=>{const t={};let r,i,s;return e&&e.split(`
`).forEach(function(o){s=o.indexOf(":"),r=o.substring(0,s).trim().toLowerCase(),i=o.substring(s+1).trim();const l=E.hasOwnProp(t,r);!r||l&&E.hasOwnProp(d2,r)||(r==="set-cookie"?l?t[r].push(i):t[r]=[i]:t[r]=l?t[r]+", "+i:i)}),t};function u2(e){let t=0,r=e.length;for(;t<r;){const i=e.charCodeAt(t);if(i!==9&&i!==32)break;t+=1}for(;r>t;){const i=e.charCodeAt(r-1);if(i!==9&&i!==32)break;r-=1}return t===0&&r===e.length?e:e.slice(t,r)}const p2=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),f2=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function Bc(e,t){return E.isArray(e)?e.map(r=>Bc(r,t)):u2(String(e).replace(t,""))}const m2=e=>Bc(e,p2),g2=e=>Bc(e,f2);function Xf(e){const t=Object.create(null);return E.forEach(e.toJSON(),(r,i)=>{t[i]=g2(r)}),t}const jh=Symbol("internals");function Qr(e){return e&&String(e).trim().toLowerCase()}function Ls(e){return e===!1||e==null?e:E.isArray(e)?e.map(Ls):m2(String(e))}function x2(e){const t=Object.create(null),r=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let i;for(;i=r.exec(e);)t[i[1]]=i[2];return t}const y2=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function fo(e){let t=0,r=e.length;for(;t<r;){const i=e.charCodeAt(t);if(i!==9&&i!==32)break;t+=1}for(;r>t;){const i=e.charCodeAt(r-1);if(i!==9&&i!==32)break;r-=1}return t===0&&r===e.length?e:e.slice(t,r)}function w2(e){const t=e.length-1;if(t<1||e.charCodeAt(0)!==34||e.charCodeAt(t)!==34)return e;let r="";for(let i=1;i<t;i++){const s=e.charCodeAt(i);if(s===34||s===92&&(i+=1,i>=t))return e;r+=e[i]}return r}function v2(e){const t=Object.create(null),r=String(e);let i=0,s=!1,a=!1;function o(l){const c=fo(r.slice(i,l)),d=c.indexOf("=");if(d<1)return;const u=fo(c.slice(0,d));if(!y2.test(u))return;const h=u.toLowerCase();if(h==="__proto__"||h==="constructor"||h==="prototype")return;const m=fo(c.slice(d+1));t[h]=w2(m)}for(let l=0;l<r.length;l++){const c=r.charCodeAt(l);s?a?a=!1:c===92?a=!0:c===34&&(s=!1):c===34?s=!0:(c===44||c===59)&&(o(l),i=l+1)}return o(r.length),t}const b2=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function mo(e,t,r,i,s){if(E.isFunction(i))return i.call(this,t,r);if(s&&(t=r),!!E.isString(t)){if(E.isString(i))return t.indexOf(i)!==-1;if(E.isRegExp(i))return i.test(t)}}function j2(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(t,r,i)=>r.toUpperCase()+i)}function k2(e,t){const r=E.toCamelCase(" "+t);["get","set","has"].forEach(i=>{Object.defineProperty(e,i+r,{__proto__:null,value:function(s,a,o){return this[i].call(this,t,s,a,o)},configurable:!0})})}let Oe=class{constructor(t){t&&this.set(t)}set(t,r,i){const s=this;function a(l,c,d){const u=Qr(c);if(!u)return;const h=E.findKey(s,u);(!h||s[h]===void 0||d===!0||d===void 0&&s[h]!==!1)&&(s[h||c]=Ls(l))}const o=(l,c)=>E.forEach(l,(d,u)=>a(d,u,c));if(E.isPlainObject(t)||t instanceof this.constructor)o(t,r);else if(E.isString(t)&&(t=t.trim())&&!b2(t))o(h2(t),r);else if(E.isObject(t)&&E.isSafeIterable(t)){let l=Object.create(null),c,d;for(const u of t){if(!E.isArray(u))throw new TypeError("Object iterator must return a key-value pair");d=u[0],E.hasOwnProp(l,d)?(c=l[d],l[d]=E.isArray(c)?[...c,u[1]]:[c,u[1]]):l[d]=u[1]}o(l,r)}else t!=null&&a(r,t,i);return this}get(t,r){if(t=Qr(t),t){const i=E.findKey(this,t);if(i){const s=this[i];if(!r)return s;if(r===!0)return x2(s);if(E.isFunction(r))return r.call(this,s,i);if(E.isRegExp(r))return r.exec(s);throw new TypeError("parser must be boolean|regexp|function")}}}has(t,r){if(t=Qr(t),t){const i=E.findKey(this,t);return!!(i&&this[i]!==void 0&&(!r||mo(this,this[i],i,r)))}return!1}delete(t,r){const i=this;let s=!1;function a(o){if(o=Qr(o),o){const l=E.findKey(i,o);l&&(!r||mo(i,i[l],l,r))&&(delete i[l],s=!0)}}return E.isArray(t)?t.forEach(a):a(t),s}clear(t){const r=Object.keys(this);let i=r.length,s=!1;for(;i--;){const a=r[i];(!t||mo(this,this[a],a,t,!0))&&(delete this[a],s=!0)}return s}normalize(t){const r=this,i={};return E.forEach(this,(s,a)=>{const o=E.findKey(i,a);if(o){r[o]=Ls(s),delete r[a];return}const l=t?j2(a):String(a).trim();l!==a&&delete r[a],r[l]=Ls(s),i[l]=!0}),this}concat(...t){return this.constructor.concat(this,...t)}toJSON(t){const r=Object.create(null);return E.forEach(this,(i,s)=>{i!=null&&i!==!1&&(r[s]=t&&E.isArray(i)?i.join(", "):i)}),r}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([t,r])=>t+": "+r).join(`
`)}getSetCookie(){const t=this.get("set-cookie");return E.isArray(t)?t:t==null||t===!1?[]:[t]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(t){return t instanceof this?t:new this(t)}static parseParameters(t){return v2(t)}static concat(t,...r){const i=new this(t);return r.forEach(s=>i.set(s)),i}static accessor(t){const i=(this[jh]=this[jh]={accessors:{}}).accessors,s=this.prototype;function a(o){const l=Qr(o);i[l]||(k2(s,o),i[l]=!0)}return E.isArray(t)?t.forEach(a):a(t),this}};Oe.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);E.reduceDescriptors(Oe.prototype,({value:e},t)=>{let r=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(i){this[r]=i}}});E.freezeMethods(Oe);const ca="[REDACTED ****]";function S2(e){if(E.hasOwnProp(e,"toJSON"))return!0;let t=Object.getPrototypeOf(e);for(;t&&t!==Object.prototype;){if(E.hasOwnProp(t,"toJSON"))return!0;t=Object.getPrototypeOf(t)}return!1}function E2(e,t){const r=new Set(t.map(a=>String(a).toLowerCase())),i=[],s=a=>{if(a===null||typeof a!="object"||E.isBuffer(a))return a;if(i.indexOf(a)!==-1)return;a instanceof Oe&&(a=a.toJSON()),i.push(a);let o;if(E.isArray(a))o=[],a.forEach((l,c)=>{const d=s(l);E.isUndefined(d)||(o[c]=d)});else{if(!E.isPlainObject(a)&&S2(a))return i.pop(),a;o=Object.create(null);for(const[l,c]of Object.entries(a)){const d=r.has(l.toLowerCase())?ca:s(c);E.isUndefined(d)||(o[l]=d)}}return i.pop(),o};return s(e)}function kh(e){try{return String(e)}catch{return""}}function N2(e){return e.errors.map(r=>{try{return r&&r.message?kh(r.message):kh(r)}catch{return""}}).filter(Boolean).join("; ")||e.name||"AggregateError"}let O=class Jf extends Error{static from(t,r,i,s,a,o){let l=t.message;!l&&E.isArray(t.errors)&&t.errors.length&&(l=N2(t));const c=new Jf(l,r||t.code,i,s,a);return Object.defineProperty(c,"cause",{__proto__:null,value:t,writable:!0,enumerable:!1,configurable:!0}),c.name=t.name,t.status!=null&&c.status==null&&(c.status=t.status),o&&Object.assign(c,o),c}constructor(t,r,i,s,a){super(t),Object.defineProperty(this,"message",{__proto__:null,value:t,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,r&&(this.code=r),i&&(this.config=i),s&&(this.request=s),a&&(this.response=a,this.status=a.status)}toJSON(){const t=this.config,r=t&&E.hasOwnProp(t,"redact")?t.redact:void 0,i=E.isArray(r)&&r.length>0?E2(t,r):E.toJSONObject(t);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:i,code:this.code,status:this.status}}};O.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";O.ERR_BAD_OPTION="ERR_BAD_OPTION";O.ECONNABORTED="ECONNABORTED";O.ETIMEDOUT="ETIMEDOUT";O.ECONNREFUSED="ECONNREFUSED";O.ERR_NETWORK="ERR_NETWORK";O.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";O.ERR_DEPRECATED="ERR_DEPRECATED";O.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";O.ERR_BAD_REQUEST="ERR_BAD_REQUEST";O.ERR_CANCELED="ERR_CANCELED";O.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";O.ERR_INVALID_URL="ERR_INVALID_URL";O.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const C2=null,em=100;function Al(e){return E.isPlainObject(e)||E.isArray(e)}function tm(e){return E.endsWith(e,"[]")?e.slice(0,-2):e}function go(e,t,r){return e?e.concat(t).map(function(s,a){return s=tm(s),!r&&a?"["+s+"]":s}).join(r?".":""):t}function R2(e){return E.isArray(e)&&!e.some(Al)}const A2=E.toFlatObject(E,{},null,function(t){return/^is[A-Z]/.test(t)});function Pa(e,t,r){if(!E.isObject(e))throw new TypeError("target must be an object");t=t||new FormData;const i=(f,x)=>{const v=E.getSafeProp(r,f);return E.isUndefined(v)?x:v},s=i("metaTokens",!0),a=i("visitor")||N,o=i("dots",!1),l=i("indexes",!1),c=i("Blob")||typeof Blob<"u"&&Blob,d=i("maxDepth",em),u=c&&E.isSpecCompliantForm(t),h=[];if(!E.isFunction(a))throw new TypeError("visitor must be a function");function m(f){if(f===null)return"";if(E.isDate(f))return f.toISOString();if(E.isBoolean(f))return f.toString();if(!u&&E.isBlob(f))throw new O("Blob is not supported. Use a Buffer instead.");if(E.isArrayBuffer(f)||E.isTypedArray(f)){if(u&&typeof c=="function")return new c([f]);throw new O("Blob is not supported. Use a Buffer instead.",O.ERR_NOT_SUPPORT)}return f}function S(f){if(f>d)throw new O("Object is too deeply nested ("+f+" levels). Max depth: "+d,O.ERR_FORM_DATA_DEPTH_EXCEEDED)}function g(f,x){if(d===1/0)return JSON.stringify(f);const v=[];return JSON.stringify(f,function(A,y){if(!E.isObject(y))return y;for(;v.length&&v[v.length-1]!==this;)v.pop();return v.push(y),S(x+v.length-1),y})}function N(f,x,v){let j=f;if(E.isReactNative(t)&&E.isReactNativeBlob(f))return t.append(go(v,x,o),m(f)),!1;if(f&&!v&&typeof f=="object"){if(E.endsWith(x,"{}"))x=s?x:x.slice(0,-2),f=g(f,1);else if(E.isArray(f)&&R2(f)||(E.isFileList(f)||E.endsWith(x,"[]"))&&(j=E.toArray(f)))return x=tm(x),j.forEach(function(y,T){!(E.isUndefined(y)||y===null)&&t.append(l===!0?go([x],T,o):l===null?x:x+"[]",m(y))}),!1}return Al(f)?!0:(t.append(go(v,x,o),m(f)),!1)}const M=Object.assign(A2,{defaultVisitor:N,convertValue:m,isVisitable:Al});function p(f,x,v=0){if(!E.isUndefined(f)){if(S(v),h.indexOf(f)!==-1)throw new Error("Circular reference detected in "+x.join("."));h.push(f),E.forEach(f,function(A,y){(!(E.isUndefined(A)||A===null)&&a.call(t,A,E.isString(y)?y.trim():y,x,M))===!0&&p(A,x?x.concat(y):[y],v+1)}),h.pop()}}if(!E.isObject(e))throw new TypeError("data must be an object");return p(e),t}function Sh(e){const t={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(e).replace(/[!'()~]|%20/g,function(i){return t[i]})}function Uc(e,t){this._pairs=[],e&&Pa(e,this,t)}const nm=Uc.prototype;nm.append=function(t,r){this._pairs.push([t,r])};nm.toString=function(t){const r=t?i=>t.call(this,i,Sh):Sh;return this._pairs.map(function(s){return r(s[0])+"="+r(s[1])},"").join("&")};function M2(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function rm(e,t,r){if(!t)return e;e=e||"";const i=E.isFunction(r)?{serialize:r}:r,s=E.getSafeProp(i,"encode")||M2,a=E.getSafeProp(i,"serialize");let o;if(a?o=a(t,i):o=E.isURLSearchParams(t)?t.toString():new Uc(t,i).toString(s),o){const l=e.indexOf("#");l!==-1&&(e=e.slice(0,l)),e+=(e.indexOf("?")===-1?"?":"&")+o}return e}const Zr=Symbol("internals");function im(e){return e?e.length:0}function Eh(e){if(e)for(;e.length&&e[e.length-1]===null;)e.pop()}function Xr(e,t){const r=e.handlers,i=im(r);r!==t.handlersRef?(t.handlersRef=r,t.handlerEntries.clear()):i!==t.handlersLength&&(i?t.handlerEntries.forEach(function(a,o){r[a.index]!==a.handler&&t.handlerEntries.delete(o)}):t.handlerEntries.clear()),t.handlersLength=i}class Nh{constructor(){this.handlers=[],this[Zr]={handlersRef:this.handlers,handlersLength:this.handlers.length,handlerEntries:new Map,iterationDepth:0,nextId:0}}use(t,r,i){const s={fulfilled:t,rejected:r,synchronous:i?i.synchronous:!1,runWhen:i?i.runWhen:null},a=this[Zr];this.handlers==null&&(this.handlers=[]),Xr(this,a);const o=a.nextId++;return this.handlers.push(s),a.handlerEntries.set(o,{handler:s,index:this.handlers.length-1}),a.handlersLength=this.handlers.length,o}eject(t){const r=this[Zr];Xr(this,r);const i=r.handlerEntries.get(t);if(i){if(r.handlerEntries.delete(t),this.handlers[i.index]!==i.handler)return;this.handlers[i.index]=null,r.iterationDepth||(Eh(this.handlers),r.handlersLength=this.handlers.length)}}clear(){this.handlers&&(this.handlers=[],Xr(this,this[Zr]))}forEach(t){const r=this[Zr];Xr(this,r),r.iterationDepth++;try{E.forEach(this.handlers,function(s){s!==null&&t(s)})}finally{--r.iterationDepth||(Xr(this,r),Eh(this.handlers),r.handlersLength=im(this.handlers))}}}const Wc={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},T2=typeof URLSearchParams<"u"?URLSearchParams:Uc,P2=typeof FormData<"u"?FormData:null,z2=typeof Blob<"u"?Blob:null,O2={isBrowser:!0,classes:{URLSearchParams:T2,FormData:P2,Blob:z2},protocols:["http","https","file","blob","url","data"]},Hc=typeof window<"u"&&typeof document<"u",Ml=typeof navigator=="object"&&navigator||void 0,L2=Hc&&(!Ml||["ReactNative","NativeScript","NS"].indexOf(Ml.product)<0),I2=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",_2=Hc&&window.location.href||"http://localhost",D2=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Hc,hasStandardBrowserEnv:L2,hasStandardBrowserWebWorkerEnv:I2,navigator:Ml,origin:_2},Symbol.toStringTag,{value:"Module"})),je={...D2,...O2};function F2(e,t){return Pa(e,new je.classes.URLSearchParams,{visitor:function(r,i,s,a){return je.isNode&&E.isBuffer(r)?(this.append(i,r.toString("base64")),!1):a.defaultVisitor.apply(this,arguments)},...t})}const Ch=em;function sm(e){if(e>Ch)throw new O("FormData field is too deeply nested ("+e+" levels). Max depth: "+Ch,O.ERR_FORM_DATA_DEPTH_EXCEEDED)}function $2(e){const t=[],r=/[^.[\]]+|\[([^.[\]]*)]/g;let i;for(;(i=r.exec(e))!==null;)sm(t.length),t.push(i[0]==="[]"?"":i[1]||i[0]);return t}function B2(e){const t={},r=Object.keys(e);let i;const s=r.length;let a;for(i=0;i<s;i++)a=r[i],t[a]=e[a];return t}function am(e){function t(r,i,s,a){sm(a);let o=r[a++];if(o==="__proto__")return!0;const l=Number.isFinite(+o),c=a>=r.length;return o=!o&&E.isArray(s)?s.length:o,c?(E.hasOwnProp(s,o)?s[o]=E.isArray(s[o])?s[o].concat(i):[s[o],i]:s[o]=i,!l):((!E.hasOwnProp(s,o)||!E.isObject(s[o]))&&(s[o]=[]),t(r,i,s[o],a)&&E.isArray(s[o])&&(s[o]=B2(s[o])),!l)}if(E.isFormData(e)&&E.isFunction(e.entries)){const r={};return E.forEachEntry(e,(i,s)=>{t($2(i),s,r,0)}),r}return null}const om=Object.freeze(["get","delete","head","options","post","put","patch","purge","link","unlink","query"]),tr=(e,t)=>e!=null&&E.hasOwnProp(e,t)?e[t]:void 0;function U2(e,t,r){if(E.isString(e))try{return(t||JSON.parse)(e),E.trim(e)}catch(i){if(i.name!=="SyntaxError")throw i}return(r||JSON.stringify)(e)}const Yi={transitional:Wc,adapter:["xhr","http","fetch"],transformRequest:[function(t,r){const i=r.getContentType()||"",s=i.indexOf("application/json")>-1,a=E.isObject(t);if(a&&E.isHTMLForm(t)&&(t=new FormData(t)),E.isFormData(t))return s?JSON.stringify(am(t)):t;if(E.isArrayBuffer(t)||E.isBuffer(t)||E.isStream(t)||E.isFile(t)||E.isBlob(t)||E.isReadableStream(t))return t;if(E.isArrayBufferView(t))return t.buffer;if(E.isURLSearchParams(t))return r.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),t.toString();let l;if(a){const c=tr(this,"formSerializer");if(i.indexOf("application/x-www-form-urlencoded")>-1)return F2(t,c).toString();if((l=E.isFileList(t))||i.indexOf("multipart/form-data")>-1){const d=tr(this,"env"),u=d&&d.FormData;return Pa(l?{"files[]":t}:t,u&&new u,c)}}return a||s?(r.setContentType("application/json",!1),U2(t)):t}],transformResponse:[function(t){const r=tr(this,"transitional")||Yi.transitional,i=r&&r.forcedJSONParsing,s=tr(this,"responseType"),a=s==="json";if(E.isResponse(t)||E.isReadableStream(t))return t;if(t&&E.isString(t)&&(i&&!s||a)){const l=!(r&&r.silentJSONParsing)&&a;try{return JSON.parse(t,tr(this,"parseReviver"))}catch(c){if(l)throw c.name==="SyntaxError"?O.from(c,O.ERR_BAD_RESPONSE,this,null,tr(this,"response")):c}}return t}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:je.classes.FormData,Blob:je.classes.Blob},validateStatus:function(t){return t>=200&&t<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};E.forEach(om,e=>{Yi.headers[e]={}});function xo(e,t){const r=this||Yi,i=t||r,s=Oe.from(i.headers);let a=i.data;return E.forEach(e,function(l){a=l.call(r,a,s.normalize(),t?t.status:void 0)}),s.normalize(),a}function lm(e){return!!(e&&e.__CANCEL__)}let Gi=class extends O{constructor(t,r,i){super(t??"canceled",O.ERR_CANCELED,r,i),this.name="CanceledError",this.__CANCEL__=!0}};function cm(e,t,r){const i=r.config.validateStatus;!r.status||!i||i(r.status)?e(r):t(new O("Request failed with status code "+r.status,r.status>=400&&r.status<500?O.ERR_BAD_REQUEST:O.ERR_BAD_RESPONSE,r.config,r.request,r))}const W2=/[\t\n\r]/g;function dm(e){if(typeof e!="string")return e;let t=0;for(;t<e.length&&e.charCodeAt(t)<=32;)t++;return e.slice(t).replace(W2,"")}function yo(e){const t=/^([-+\w]{1,25}):(?:\/\/)?/.exec(e);return t&&t[1]||""}function H2(e,t){e=e||10;const r=new Array(e),i=new Array(e);let s=0,a=0,o;return t=t!==void 0?t:1e3,function(c){const d=Date.now(),u=i[a];o||(o=d),r[s]=c,i[s]=d;let h=a,m=0;for(;h!==s;)m+=r[h++],h=h%e;if(s=(s+1)%e,s===a&&(a=(a+1)%e),d-o<t)return;const S=u&&d-u;return S?Math.round(m*1e3/S):void 0}}function V2(e,t){let r=0,i=1e3/t,s,a;const o=(u,h=Date.now())=>{r=h,s=null,a&&(clearTimeout(a),a=null),e(...u)};return[(...u)=>{const h=Date.now(),m=h-r;m>=i?o(u,h):(s=u,a||(a=setTimeout(()=>{a=null,o(s)},i-m)))},()=>s&&o(s),(...u)=>o(u)]}const da=(e,t,r=3)=>{let i=0;const s=H2(50,250);return V2(a=>{if(!a||!E.isNumber(a.loaded))return;const o=a.loaded,l=a.lengthComputable?a.total:void 0,c=Math.max(0,l!=null?Math.min(o,l):o),d=Math.max(0,c-i),u=s(d);i=Math.max(i,c);const h={loaded:c,total:l,progress:l?c/l:void 0,bytes:d,rate:u||void 0,estimated:u&&l?(l-c)/u:void 0,event:a,lengthComputable:l!=null,[t?"download":"upload"]:!0};e(h)},r)},Rh=(e,t)=>{const r=e!=null;return[i=>t[0]({lengthComputable:r,total:e,loaded:i}),t[1]]},Ah=(e,t=E.asap)=>(...r)=>t(()=>e(...r)),q2=je.hasStandardBrowserEnv?((e,t)=>r=>(r=new URL(r,je.origin),e.protocol===r.protocol&&e.host===r.host&&(t||e.port===r.port)))(new URL(je.origin),je.navigator&&/(msie|trident)/i.test(je.navigator.userAgent)):()=>!0,Y2=je.hasStandardBrowserEnv?{write(e,t,r,i,s,a,o){if(typeof document>"u")return;const l=[`${e}=${encodeURIComponent(t)}`];E.isNumber(r)&&l.push(`expires=${new Date(r).toUTCString()}`),E.isString(i)&&l.push(`path=${i}`),E.isString(s)&&l.push(`domain=${s}`),a===!0&&l.push("secure"),E.isString(o)&&l.push(`SameSite=${o}`),document.cookie=l.join("; ")},read(e){if(typeof document>"u")return null;const t=document.cookie.split(";");for(let r=0;r<t.length;r++){const i=t[r].replace(/^\s+/,""),s=i.indexOf("=");if(s!==-1&&i.slice(0,s)===e)try{return decodeURIComponent(i.slice(s+1))}catch{return i.slice(s+1)}}return null},remove(e){this.write(e,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function G2(e){return typeof e!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function K2(e,t){if(!t)return e;let r=e.length;for(;r>0&&e.charCodeAt(r-1)===47;)r--;return e.slice(0,r)+"/"+t.replace(/^\/+/,"")}const Q2=/^https?:(?!\/\/)/i;function Z2(e){return e&&e.replace(/(^|&)([^=&]*=)?[^&]+/g,(t,r,i="")=>`${r}${i}${ca}`)}function X2(e){const t=e.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${ca}@`),r=t.indexOf("#"),s=(r===-1?t:t.slice(0,r)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${ca}`);return r===-1?s:`${s}#${Z2(t.slice(r+1))}`}function Mh(e,t){if(typeof e=="string"){const r=dm(e);if(Q2.test(r))throw new O(`Invalid URL ${JSON.stringify(X2(r))}: missing "//" after protocol`,O.ERR_INVALID_URL,t)}}function hm(e,t,r,i){Mh(t,i);let s=!G2(t);return e&&(s||r===!1)?(Mh(e,i),K2(e,t)):t}const Th=e=>e instanceof Oe?{...e}:e,J2=e=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter(t=>Object.getOwnPropertyDescriptor(e,t).enumerable)):Object.keys(e);function Gn(e,t){e=e||{},t=t||{};const r=Object.create(null);Object.defineProperty(r,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function i(u,h,m,S){return E.isPlainObject(u)&&E.isPlainObject(h)?E.merge.call({caseless:S},u,h):E.isPlainObject(h)?E.merge({},h):E.isArray(h)?h.slice():h}function s(u,h,m,S){if(E.isUndefined(h)){if(!E.isUndefined(u))return i(void 0,u,m,S)}else return i(u,h,m,S)}function a(u,h){if(!E.isUndefined(h))return i(void 0,h)}function o(u,h){if(E.isUndefined(h)){if(!E.isUndefined(u))return i(void 0,u)}else return i(void 0,h)}function l(u){const h=E.hasOwnProp(t,"transitional")?t.transitional:void 0;if(!E.isUndefined(h))if(E.isPlainObject(h)){if(E.hasOwnProp(h,u))return h[u]}else return;const m=E.hasOwnProp(e,"transitional")?e.transitional:void 0;if(E.isPlainObject(m)&&E.hasOwnProp(m,u))return m[u]}function c(u,h,m){if(E.hasOwnProp(t,m))return i(u,h);if(E.hasOwnProp(e,m))return i(void 0,u)}const d={url:a,method:a,data:a,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutErrorMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,allowedSocketPaths:o,responseEncoding:o,validateStatus:c,headers:(u,h,m)=>s(Th(u),Th(h),m,!0)};return E.forEach(J2({...e,...t}),function(h){if(h==="__proto__"||h==="constructor"||h==="prototype")return;const m=E.hasOwnProp(d,h)?d[h]:s,S=E.hasOwnProp(e,h)?e[h]:void 0,g=E.hasOwnProp(t,h)?t[h]:void 0,N=m(S,g,h);E.isUndefined(N)&&m!==c||(r[h]=N)}),E.hasOwnProp(t,"validateStatus")&&E.isUndefined(t.validateStatus)&&l("validateStatusUndefinedResolves")===!1&&(E.hasOwnProp(e,"validateStatus")?r.validateStatus=i(void 0,e.validateStatus):delete r.validateStatus),r}const ey=["content-type","content-length"];function ty(e,t,r){if(r!=="content-only"){e.set(t);return}Object.entries(t||{}).forEach(([i,s])=>{ey.includes(i.toLowerCase())&&e.set(i,s)})}const ny=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(t,r)=>String.fromCharCode(parseInt(r,16)));function um(e){const t=Gn({},e),r=m=>E.hasOwnProp(t,m)?t[m]:void 0,i=r("data");let s=r("withXSRFToken");const a=r("xsrfHeaderName"),o=r("xsrfCookieName");let l=r("headers");const c=r("auth"),d=r("baseURL"),u=r("allowAbsoluteUrls"),h=r("url");if(t.headers=l=Oe.from(l),t.url=rm(hm(d,h,u,t),r("params"),r("paramsSerializer")),c){const m=E.getSafeProp(c,"username")||"",S=E.getSafeProp(c,"password")||"";try{l.set("Authorization","Basic "+btoa(m+":"+(S?ny(S):"")))}catch(g){throw O.from(g,O.ERR_BAD_OPTION_VALUE,e)}}if(E.isFormData(i)){const m=E.getSafeProp(i,"getHeaders");je.hasStandardBrowserEnv||je.hasStandardBrowserWebWorkerEnv||E.isReactNative(i)?l.setContentType(void 0):E.isFunction(m)&&ty(l,m.call(i),r("formDataHeaderPolicy"))}if(je.hasStandardBrowserEnv&&(E.isFunction(s)&&(s=s(t)),s===!0||s==null&&q2(t.url))){const S=a&&o&&Y2.read(o);S&&l.set(a,S)}return t}const ry=typeof XMLHttpRequest<"u",iy=ry&&function(e){return new Promise(function(r,i){const s=um(e);let a=s.data;const o=Oe.from(s.headers).normalize();let{responseType:l,onUploadProgress:c,onDownloadProgress:d}=s,u,h,m,S,g,N;function M(){S&&S(),g&&g(),s.cancelToken&&s.cancelToken.unsubscribe(u),s.signal&&s.signal.removeEventListener("abort",u)}let p=new XMLHttpRequest;p.open(s.method.toUpperCase(),s.url,!0),p.timeout=s.timeout;function f(v){if(!p)return;if(p.status===0&&(yo(dm(s.url))||yo(je.origin))!=="file"&&!(p.responseURL&&p.responseURL.startsWith("file:"))){i(new O("Request aborted",O.ECONNABORTED,e,p)),M(),p=null;return}try{v?N&&N(v):g&&g()}catch(T){setTimeout(()=>{throw T})}if(!p)return;const j=Oe.from("getAllResponseHeaders"in p&&p.getAllResponseHeaders()),y={data:!l||l==="text"||l==="json"?p.responseText:p.response,status:p.status,statusText:p.statusText,headers:j,config:e,request:p};cm(function($){r($),M()},function($){i($),M()},y),p=null}"onloadend"in p?p.onloadend=f:p.onreadystatechange=function(){!p||p.readyState!==4||p.status===0&&!(p.responseURL&&p.responseURL.startsWith("file:"))||setTimeout(f)},p.onabort=function(){p&&(i(new O("Request aborted",O.ECONNABORTED,e,p)),M(),p=null)},p.onerror=function(j){const A=j&&j.message?j.message:"Network Error",y=new O(A,O.ERR_NETWORK,e,p);y.event=j||null,i(y),M(),p=null},p.ontimeout=function(){let j=s.timeout?"timeout of "+s.timeout+"ms exceeded":"timeout exceeded";const A=s.transitional||Wc;s.timeoutErrorMessage&&(j=s.timeoutErrorMessage),i(new O(j,A.clarifyTimeoutError?O.ETIMEDOUT:O.ECONNABORTED,e,p)),M(),p=null},a===void 0&&o.setContentType(null),"setRequestHeader"in p&&E.forEach(Xf(o),function(j,A){p.setRequestHeader(A,j)}),E.isUndefined(s.withCredentials)||(p.withCredentials=!!s.withCredentials),l&&l!=="json"&&(p.responseType=s.responseType),d&&([m,g,N]=da(d,!0),p.addEventListener("progress",m)),c&&p.upload&&([h,S]=da(c),p.upload.addEventListener("progress",h),p.upload.addEventListener("loadend",S)),(s.cancelToken||s.signal)&&(u=v=>{p&&(i(!v||v.type?new Gi(null,e,p):v),p.abort(),M(),p=null)},s.cancelToken&&s.cancelToken.subscribe(u),s.signal&&(s.signal.aborted?u():s.signal.addEventListener("abort",u)));const x=yo(s.url);if(x&&!je.protocols.includes(x)){i(new O("Unsupported protocol "+x+":",O.ERR_BAD_REQUEST,e)),M();return}p.send(a||null)})},sy=(e,t)=>{if(e=e?e.filter(Boolean):[],!t&&!e.length)return;const r=new AbortController;let i=!1;const s=function(c){if(!i){i=!0,o();const d=c instanceof Error?c:this.reason;r.abort(d instanceof O?d:new Gi(d instanceof Error?d.message:d))}};let a=t&&setTimeout(()=>{a=null,s(new O(`timeout of ${t}ms exceeded`,O.ETIMEDOUT))},t);const o=()=>{e&&(a&&clearTimeout(a),a=null,e.forEach(c=>{c.unsubscribe?c.unsubscribe(s):c.removeEventListener("abort",s)}),e=null)};e.forEach(c=>{if(!i){if(c.aborted){s.call(c);return}c.addEventListener("abort",s,{once:!0})}});const{signal:l}=r;return l.unsubscribe=()=>E.asap(o),l},ay=function*(e,t){let r=e.byteLength;if(r<t){yield e;return}let i=0,s;for(;i<r;)s=i+t,yield e.slice(i,s),i=s},oy=async function*(e,t){for await(const r of ly(e))yield*ay(r,t)},ly=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}const t=e.getReader();try{for(;;){const{done:r,value:i}=await t.read();if(r)break;yield i}}finally{await t.cancel()}},Ph=(e,t,r,i)=>{const s=oy(e,t);let a=0,o,l=c=>{o||(o=!0,i&&i(c))};return new ReadableStream({async pull(c){try{const{done:d,value:u}=await s.next();if(d){l(),c.close();return}let h=u.byteLength;if(r){let m=a+=h;r(m)}c.enqueue(new Uint8Array(u))}catch(d){throw l(d),d}},cancel(c){return l(c),s.return()}},{highWaterMark:2})},zh=e=>e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102,pm=(e,t,r)=>t+2<r&&zh(e.charCodeAt(t+1))&&zh(e.charCodeAt(t+2)),Oh=e=>e<=57?e-48:(e&223)-55,cy=e=>e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===43||e===47||e===45||e===95,dy=e=>e===9||e===10||e===12||e===13||e===32,hy=e=>{const t=Math.floor(e/4),r=e%4;return t*3+(r===2?1:r===3?2:0)},uy=e=>{const t=e.length;let r=0;return t>0&&e.charCodeAt(t-1)===61&&(r++,t>1&&e.charCodeAt(t-2)===61&&r++),Math.floor((t-r)*3/4)},py=e=>{const t=e.length;let r=0,i=0,s=!1;for(let a=0;a<t;a++){let o=e.charCodeAt(a);if(o===37&&pm(e,a,t)&&(o=Oh(e.charCodeAt(a+1))*16+Oh(e.charCodeAt(a+2)),a+=2),!dy(o)){if(o===61){i++;continue}if(!cy(o)||i>0){s=!0;continue}r++}}return s||i>2||i>0&&(r+i)%4!==0||r%4===1?uy(e):hy(r)},fy=(e,t)=>{if(!e||typeof e!="string"||!e.startsWith("data:"))return 0;const r=e.indexOf(",");if(r<0)return 0;const i=e.slice(5,r),s=e.slice(r+1);if(/;base64/i.test(i))return t(s);let o=0;for(let l=0,c=s.length;l<c;l++){const d=s.charCodeAt(l);if(d===37&&pm(s,l,c))o+=1,l+=2;else if(d<128)o+=1;else if(d<2048)o+=2;else if(d>=55296&&d<=56319&&l+1<c){const u=s.charCodeAt(l+1);u>=56320&&u<=57343?(o+=4,l++):o+=3}else o+=3}return o};function my(e){const t=typeof e=="string"?e.indexOf("#"):-1;return fy(t===-1?e:e.slice(0,t),py)}const Vc="1.20.0",Lh=64*1024,gy={cache:"default",redirect:"follow",referrer:"about:client",referrerPolicy:"",mode:"cors",integrity:"",keepalive:!1,priority:"auto",window:null},{isFunction:ps}=E,xy=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(t,r)=>String.fromCharCode(parseInt(r,16))),Ih=e=>{if(!E.isString(e))return e;try{return decodeURIComponent(e)}catch{return e}},_h=(e,...t)=>{try{return!!e(...t)}catch{return!1}},yy=e=>{const t=e.indexOf("://");let r=e;return t!==-1&&(r=r.slice(t+3)),r.includes("@")||r.includes(":")},wy=e=>{const t=E.global!==void 0&&E.global!==null?E.global:globalThis,{ReadableStream:r,TextEncoder:i}=t;e=E.merge.call({skipUndefined:!0},{Request:t.Request,Response:t.Response},e);const{fetch:s,Request:a,Response:o}=e,l=s?ps(s):typeof fetch=="function",c=ps(a),d=ps(o);if(!l)return!1;const u=l&&ps(r),h=l&&(typeof i=="function"?(p=>f=>p.encode(f))(new i):async p=>new Uint8Array(await new a(p).arrayBuffer())),m=c&&u&&_h(()=>{let p=!1;const f=new a(je.origin,{body:new r,method:"POST",get duplex(){return p=!0,"half"}}),x=f.headers.has("Content-Type");return f.body!=null&&f.body.cancel(),p&&!x}),S=d&&u&&_h(()=>E.isReadableStream(new o("").body)),g={stream:S&&(p=>p.body)};l&&["text","arrayBuffer","blob","formData","stream"].forEach(p=>{!g[p]&&(g[p]=(f,x)=>{let v=f&&f[p];if(v)return v.call(f);throw new O(`Response type '${p}' is not supported`,O.ERR_NOT_SUPPORT,x)})});const N=async p=>{if(p==null)return 0;if(E.isBlob(p))return p.size;if(E.isSpecCompliantForm(p))return(await new a(je.origin,{method:"POST",body:p}).arrayBuffer()).byteLength;if(E.isArrayBufferView(p)||E.isArrayBuffer(p))return p.byteLength;if(E.isURLSearchParams(p)&&(p=p+""),E.isString(p))return(await h(p)).byteLength},M=async(p,f)=>{const x=E.toFiniteNumber(p.getContentLength());return x??N(f)};return async p=>{let{url:f,method:x,data:v,signal:j,cancelToken:A,timeout:y,onDownloadProgress:T,onUploadProgress:$,responseType:z,headers:G,withCredentials:ee="same-origin",fetchOptions:I,maxContentLength:w,maxBodyLength:_,maxRedirects:Z}=um(p);const R=E.isNumber(w)&&w>-1,C=E.isNumber(_)&&_>-1,b=V=>E.hasOwnProp(p,V)?p[V]:void 0;let L=s||fetch;z=z?(z+"").toLowerCase():"text";let F=sy([j,A&&A.toAbortSignal()],y),U=null;const ne=F&&F.unsubscribe&&(()=>{F.unsubscribe()});let me,Ze=null;const Ie=()=>new O("Request body larger than maxBodyLength limit",O.ERR_BAD_REQUEST,p,U);try{let V;const ye=b("auth");if(ye){const H=E.getSafeProp(ye,"username")||"",we=E.getSafeProp(ye,"password")||"";V={username:H,password:we}}if(yy(f)){const H=new URL(f,je.origin);if(!V&&(H.username||H.password)){const we=Ih(H.username),Ue=Ih(H.password);V={username:we,password:Ue}}(H.username||H.password)&&(H.username="",H.password="",f=H.href)}if(V&&(G.delete("authorization"),G.set("Authorization","Basic "+btoa(xy((V.username||"")+":"+(V.password||""))))),R&&typeof f=="string"&&f.startsWith("data:")&&my(f)>w)throw new O("maxContentLength size of "+w+" exceeded",O.ERR_BAD_RESPONSE,p,U);if(C&&x!=="get"&&x!=="head"){const H=await N(v);if(typeof H=="number"&&isFinite(H)&&(me=H,H>_))throw Ie()}const Ot=C&&(E.isReadableStream(v)||E.isStream(v)),Jn=(H,we,Ue)=>Ph(H,Lh,Lt=>{if(C&&Lt>_)throw Ze=Ie();we&&we(Lt)},Ue);if(m&&x!=="get"&&x!=="head"&&($||Ot)){if(me=me??await M(G,v),me!==0||Ot){let H=new a(f,{method:"POST",body:v,duplex:"half"}),we;if(E.isFormData(v)&&(we=H.headers.get("content-type"))&&G.setContentType(we),H.body){const[Ue,Lt]=$&&Rh(me,da(Ah($)))||[];v=Jn(H.body,Ue,Lt)}}}else if(Ot&&!c&&u&&x!=="get"&&x!=="head")v=Jn(v);else if(Ot&&c&&!m&&x!=="get"&&x!=="head")throw new O("Stream request bodies are not supported by the current fetch implementation",O.ERR_NOT_SUPPORT,p,U);E.isString(ee)||(ee=ee?"include":"omit");const Da=c&&"credentials"in a.prototype;if(E.isFormData(v)){const H=G.getContentType();H&&/^multipart\/form-data/i.test(H)&&!/boundary=/i.test(H)&&G.delete("content-type")}G.set("User-Agent","axios/"+Vc,!1);const Xe=I==null?I:Object.assign(Object.create(null),I);Xe&&(delete Xe.body,delete Xe.headers,delete Xe.method,delete Xe.signal,delete Xe.duplex,delete Xe.credentials);const Be=Object.assign(Object.create(null),Xe,{signal:F,method:x.toUpperCase(),headers:Xf(G.normalize()),body:v,duplex:"half",credentials:Da?ee:void 0});c&&(E.forEach(gy,(H,we)=>{Be[we]===void 0&&(Be[we]=H)}),Be.signal===void 0&&(Be.signal=null),Be.body===void 0&&(Be.body=null)),Z===0&&(Be.redirect="manual",Xe&&(Xe.redirect="manual")),U=c&&new a(f,Be);let Je=await(c?L(U,Xe):L(f,Be));const En=Oe.from(Je.headers);if(R){const H=E.toFiniteNumber(En.getContentLength());if(H!=null&&H>w)throw new O("maxContentLength size of "+w+" exceeded",O.ERR_BAD_RESPONSE,p,U)}const Kt=S&&(z==="stream"||z==="response");if(S&&Je.body&&(T||R||Kt&&ne)){const H={};["status","statusText","headers"].forEach(Qt=>{H[Qt]=Je[Qt]});const we=E.toFiniteNumber(En.getContentLength()),[Ue,Lt]=T&&Rh(we,da(Ah(T),!0))||[];let Ki=0;const Fa=Qt=>{if(R&&(Ki=Qt,Ki>w))throw new O("maxContentLength size of "+w+" exceeded",O.ERR_BAD_RESPONSE,p,U);Ue&&Ue(Qt)};Je=new o(Ph(Je.body,Lh,Fa,()=>{Lt&&Lt(),ne&&ne()}),H)}z=z||"text";let xt=await g[E.findKey(g,z)||"text"](Je,p);if(R&&!S&&!Kt){let H;if(xt!=null&&(typeof xt.byteLength=="number"?H=xt.byteLength:typeof xt.size=="number"?H=xt.size:typeof xt=="string"&&(H=typeof i=="function"?new i().encode(xt).byteLength:xt.length)),typeof H=="number"&&H>w)throw new O("maxContentLength size of "+w+" exceeded",O.ERR_BAD_RESPONSE,p,U)}return!Kt&&ne&&ne(),await new Promise((H,we)=>{cm(H,we,{data:xt,headers:Oe.from(Je.headers),status:Je.status,statusText:Je.statusText,config:p,request:U})})}catch(V){if(ne&&ne(),F&&F.aborted&&F.reason instanceof O){const ye=F.reason;throw ye.config=p,U&&(ye.request=U),V!==ye&&Object.defineProperty(ye,"cause",{__proto__:null,value:V,writable:!0,enumerable:!1,configurable:!0}),ye}if(Ze)throw U&&!Ze.request&&(Ze.request=U),Ze;if(V instanceof O)throw U&&!V.request&&(V.request=U),V;if(V&&V.name==="TypeError"&&/Load failed|fetch/i.test(V.message)){const ye=new O("Network Error",O.ERR_NETWORK,p,U,V&&V.response);throw Object.defineProperty(ye,"cause",{__proto__:null,value:V.cause||V,writable:!0,enumerable:!1,configurable:!0}),ye}throw O.from(V,V&&V.code,p,U,V&&V.response)}}},vy=new Map,fm=e=>{let t=e&&e.env||{};const{fetch:r,Request:i,Response:s}=t,a=[i,s,r];let o=a.length,l=o,c,d,u=vy;for(;l--;)c=a[l],d=u.get(c),d===void 0&&u.set(c,d=l?new Map:wy(t)),u=d;return d};fm();const qc={http:C2,xhr:iy,fetch:{get:fm}};E.forEach(qc,(e,t)=>{if(e){try{Object.defineProperty(e,"name",{__proto__:null,value:t})}catch{}Object.defineProperty(e,"adapterName",{__proto__:null,value:t})}});const Dh=e=>`- ${e}`,by=e=>E.isFunction(e)||e===null||e===!1;function jy(e,t){e=E.isArray(e)?e:[e];const{length:r}=e;let i,s;const a={};for(let o=0;o<r;o++){i=e[o];let l;if(s=i,!by(i)&&(s=qc[(l=String(i)).toLowerCase()],s===void 0))throw new O(`Unknown adapter '${l}'`);if(s&&(E.isFunction(s)||(s=s.get(t))))break;a[l||"#"+o]=s}if(!s){const o=Object.entries(a).map(([c,d])=>`adapter ${c} `+(d===!1?"is not supported by the environment":"is not available in the build"));let l=r?o.length>1?`since :
`+o.map(Dh).join(`
`):" "+Dh(o[0]):"as no adapter specified";throw new O("There is no suitable adapter to dispatch the request "+l,O.ERR_NOT_SUPPORT)}return s}const mm={getAdapter:jy,adapters:qc};function wo(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new Gi(null,e)}function vo(e){const t=E.toSafeFlatObject(e);return wo(t),t.headers=Oe.from(E.getSafeProp(t,"headers")),t.data=xo.call(t,t.transformRequest),["post","put","patch"].indexOf(t.method)!==-1&&t.headers.setContentType("application/x-www-form-urlencoded",!1),mm.getAdapter(t.adapter||Yi.adapter,t)(t).then(function(s){wo(t),t.response=s;try{s.data=xo.call(t,t.transformResponse,s)}finally{delete t.response}return s.headers=Oe.from(s.headers),s},function(s){if(!lm(s)&&(wo(t),s&&s.response)){t.response=s.response;try{s.response.data=xo.call(t,t.transformResponse,s.response)}finally{delete t.response}s.response.headers=Oe.from(s.response.headers)}return Promise.reject(s)})}const za={};["object","boolean","number","function","string","symbol"].forEach((e,t)=>{za[e]=function(i){return typeof i===e||"a"+(t<1?"n ":" ")+e}});const Fh={};za.transitional=function(t,r,i){function s(a,o){return"[Axios v"+Vc+"] Transitional option '"+a+"'"+o+(i?". "+i:"")}return(a,o,l)=>{if(t===!1)throw new O(s(o," has been removed"+(r?" in "+r:"")),O.ERR_DEPRECATED);return r&&!Fh[o]&&(Fh[o]=!0,console.warn(s(o," has been deprecated since v"+r+" and will be removed in the near future"))),t?t(a,o,l):!0}};za.spelling=function(t){return(r,i)=>(console.warn(`${i} is likely a misspelling of ${t}`),!0)};function ky(e,t,r){if(typeof e!="object"||e===null)throw new O("options must be an object",O.ERR_BAD_OPTION_VALUE);const i=Object.keys(e);let s=i.length;for(;s-- >0;){const a=i[s],o=Object.prototype.hasOwnProperty.call(t,a)?t[a]:void 0;if(o){const l=e[a],c=l===void 0||o(l,a,e);if(c!==!0)throw new O("option "+a+" must be "+c,O.ERR_BAD_OPTION_VALUE);continue}if(r!==!0)throw new O("Unknown option "+a,O.ERR_BAD_OPTION)}}const Is={assertOptions:ky,validators:za},Me=Is.validators;let $n=class{constructor(t){this.defaults=t||{},this.interceptors={request:new Nh,response:new Nh}}async request(t,r){try{return await this._request(t,r)}catch(i){if(i instanceof Error)try{let s={};Error.captureStackTrace?Error.captureStackTrace(s):s=new Error;const a=s.stack;let o="";if(typeof a=="string"){const l=a.indexOf(`
`);o=l===-1?"":a.slice(l+1)}if(!i.stack)i.stack=o;else if(o){const l=o.indexOf(`
`),c=l===-1?-1:o.indexOf(`
`,l+1),d=c===-1?"":o.slice(c+1);String(i.stack).endsWith(d)||(i.stack+=`
`+o)}}catch{}throw i}}_request(t,r){typeof t=="string"?(r=r||{},r.url=t):r=t||{},r=Gn(this.defaults,r);const{transitional:i,paramsSerializer:s,headers:a}=r;i!==void 0&&Is.assertOptions(i,{silentJSONParsing:Me.transitional(Me.boolean),forcedJSONParsing:Me.transitional(Me.boolean),clarifyTimeoutError:Me.transitional(Me.boolean),legacyInterceptorReqResOrdering:Me.transitional(Me.boolean),advertiseZstdAcceptEncoding:Me.transitional(Me.boolean),validateStatusUndefinedResolves:Me.transitional(Me.boolean)},!1),s!=null&&(E.isFunction(s)?r.paramsSerializer={serialize:s}:Is.assertOptions(s,{encode:Me.function,serialize:Me.function},!0)),r.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?r.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:r.allowAbsoluteUrls=!0),Is.assertOptions(r,{baseUrl:Me.spelling("baseURL"),withXsrfToken:Me.spelling("withXSRFToken")},!0),r.method=(E.getSafeProp(r,"method")||E.getSafeProp(this.defaults,"method")||"get").toLowerCase();let o=a&&E.merge(a.common,a[r.method]);a&&E.forEach(om.concat("common"),g=>{delete a[g]}),r.headers=Oe.concat(o,a);const l=[];let c=!0;this.interceptors.request.forEach(function(N){if(typeof N.runWhen=="function"&&N.runWhen(r)===!1)return;c=c&&N.synchronous;const M=r.transitional||Wc;M&&M.legacyInterceptorReqResOrdering?l.unshift(N.fulfilled,N.rejected):l.push(N.fulfilled,N.rejected)});const d=[];this.interceptors.response.forEach(function(N){d.push(N.fulfilled,N.rejected)});let u,h=0,m;if(!c){const g=[vo.bind(this),void 0];for(g.unshift(...l),g.push(...d),m=g.length,u=Promise.resolve(r);h<m;)u=u.then(g[h++],g[h++]);return u}m=l.length;let S=r;for(;h<m;){const g=l[h++],N=l[h++];try{S=g?g(S):S}catch(M){if(!N){u=Promise.reject(M);break}try{const p=N.call(this,M);E.isThenable(p)&&(u=Promise.resolve(p).then(()=>vo.call(this,S)))}catch(p){u=Promise.reject(p)}break}}if(!u)try{u=vo.call(this,S)}catch(g){u=Promise.reject(g)}for(h=0,m=d.length;h<m;)u=u.then(d[h++],d[h++]);return u}getUri(t){t=Gn(this.defaults,t);const r=hm(t.baseURL,t.url,t.allowAbsoluteUrls,t);return rm(r,t.params,t.paramsSerializer)}};E.forEach(["delete","get","head","options"],function(t){$n.prototype[t]=function(r,i){return this.request(Gn(i||{},{method:t,url:r,data:i&&E.hasOwnProp(i,"data")?i.data:void 0}))}});E.forEach(["post","put","patch","query"],function(t){function r(i){return function(a,o,l){return this.request(Gn(l||{},{method:t,headers:i?{"Content-Type":"multipart/form-data"}:{},url:a,data:o}))}}$n.prototype[t]=r(),t!=="query"&&($n.prototype[t+"Form"]=r(!0))});let Sy=class gm{constructor(t){if(typeof t!="function")throw new TypeError("executor must be a function.");let r;this.promise=new Promise(function(a){r=a});const i=this;this.promise.then(s=>{if(!i._listeners)return;let a=i._listeners.length;for(;a-- >0;)i._listeners[a](s);i._listeners=null}),this.promise.then=s=>{let a;const o=new Promise(l=>{i.subscribe(l),a=l}).then(s);return o.cancel=function(){i.unsubscribe(a)},o},t(function(a,o,l){i.reason||(i.reason=new Gi(a,o,l),r(i.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(t){if(this.reason){t(this.reason);return}this._listeners?this._listeners.push(t):this._listeners=[t]}unsubscribe(t){if(!this._listeners)return;const r=this._listeners.indexOf(t);r!==-1&&this._listeners.splice(r,1)}toAbortSignal(){const t=new AbortController,r=i=>{t.abort(i)};return this.subscribe(r),t.signal.unsubscribe=()=>this.unsubscribe(r),t.signal}static source(){let t;return{token:new gm(function(s){t=s}),cancel:t}}};function Ey(e){return function(r){return e.apply(null,r)}}function Ny(e){return E.isObject(e)&&e.isAxiosError===!0}const _s={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,ContentTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,UnprocessableContent:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(_s).forEach(([e,t])=>{_s[t]===void 0&&(_s[t]=e)});function xm(e){const t=new $n(e),r=Bf($n.prototype.request,t);return E.extend(r,$n.prototype,t,{allOwnKeys:!0}),E.extend(r,t,null,{allOwnKeys:!0}),r.create=function(s){return xm(Gn(e,s))},r}const pe=xm(Yi);pe.Axios=$n;pe.CanceledError=Gi;pe.CancelToken=Sy;pe.isCancel=lm;pe.VERSION=Vc;pe.toFormData=Pa;pe.AxiosError=O;pe.Cancel=pe.CanceledError;pe.all=function(t){return Promise.all(t)};pe.spread=Ey;pe.isAxiosError=Ny;pe.mergeConfig=Gn;pe.AxiosHeaders=Oe;pe.formToJSON=e=>am(E.isHTMLForm(e)?new FormData(e):e);pe.getAdapter=mm.getAdapter;pe.HttpStatusCode=_s;pe.default=pe;const{Axios:Rv,AxiosError:Av,CanceledError:Mv,isCancel:Tv,CancelToken:Pv,VERSION:zv,all:Ov,Cancel:Lv,isAxiosError:Iv,spread:_v,toFormData:Dv,AxiosHeaders:Fv,HttpStatusCode:$v,formToJSON:Bv,getAdapter:Uv,mergeConfig:Wv,create:Hv}=pe,Yc="admin_token",Oa="admin_user",Cy=e=>{try{const t=e.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");return JSON.parse(atob(t))}catch{return null}},Gc=()=>localStorage.getItem(Yc),Ry=(e=Gc())=>{const t=e&&Cy(e);return t!=null&&t.exp?Math.max(0,t.exp*1e3-Date.now()):0},Tl=()=>Ry()>0,Vv=()=>{try{return JSON.parse(localStorage.getItem(Oa))}catch{return null}},Ay=(e,t)=>{localStorage.setItem(Yc,e),t&&localStorage.setItem(Oa,JSON.stringify(t))},qv=e=>localStorage.setItem(Oa,JSON.stringify(e)),ym=()=>{localStorage.removeItem(Yc),localStorage.removeItem(Oa)},My=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,Yv=(e,t="")=>{const r=t.split("@")[0];return e.length<8?"At least 8 characters":!/[a-z]/i.test(e)||!/\d/.test(e)?"Use both letters and numbers":r.length>=3&&e.toLowerCase().includes(r.toLowerCase())?"Must not contain your email name":null},Ty=e=>e&&typeof e=="object"&&Object.getPrototypeOf(e)===Object.prototype,ha=(e,t)=>typeof e=="string"?t(e):Array.isArray(e)?e.map(r=>ha(r,t)):Ty(e)?Object.fromEntries(Object.entries(e).map(([r,i])=>[r,ha(i,t)])):e,Py=/(^|["'(=\s,])\/api\/(images|files)\//g,zy=(e,t)=>t?ha(e,r=>r.replace(Py,`$1${t}/api/$2/`)):e,Oy=(e,t)=>t?ha(e,r=>r.split(`${t}/api/images/`).join("/api/images/").split(`${t}/api/files/`).join("/api/files/")):e,si="".replace(/\/+$/,"");if(!si)throw new Error("VITE_API_URL must point to the Mayadhar Estate backend in production");const Pl=si?si.endsWith("/api")?si:si+"/api":"/api",wm=/^https?:\/\//i.test(Pl)?Pl.replace(/\/api$/,""):"",Y=pe.create({baseURL:Pl,timeout:6e4});Y.interceptors.request.use(e=>{const t=Gc();return t&&(e.headers.Authorization=`Bearer ${t}`),e.data&&(e.data=Oy(e.data,wm)),e});Y.interceptors.response.use(e=>(e.data=zy(e.data,wm),e),e=>{var i,s,a,o;const t=window.location.pathname.startsWith("/admin/"),r=(s=(i=e.config)==null?void 0:i.url)==null?void 0:s.includes("/admin/login");if(((a=e.response)==null?void 0:a.status)===401&&t&&!r){ym();const l=((o=e.response.data)==null?void 0:o.code)==="TOKEN_EXPIRED"?"expired":"signedout";window.location.replace(`/admin?session=${l}`)}return Promise.reject(e)});const ua="/assets/mayadhar-logo1-BweaCY4W.png",zl=["Real Estate News","Gurgaon","Delhi NCR","Investment","Property Guide"],Ol=e=>{const t=new Date(e);return isNaN(t)?"":t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}).toUpperCase()},Ly=(e="")=>String(e).replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&[a-z#0-9]+;/gi," "),Iy=(e={})=>[e.excerpt,e.body?Ly(e.body):"",...e.body?[]:(e.content||[]).flatMap(t=>[t.heading,t.text])].join(" ").split(/\s+/).filter(Boolean).length,_y=e=>Math.max(1,Math.round(Iy(e)/200)),Kn=[{city:"Chandigarh",aliases:["chd"],localities:[{name:"Sector 17",slug:"sector-17"},{name:"Sector 22",slug:"sector-22"},{name:"Sector 34",slug:"sector-34"},{name:"Sector 43",slug:"sector-43"},{name:"Manimajra",slug:"manimajra"},{name:"Industrial Area",slug:"industrial-area"},{name:"IT Park Chandigarh",slug:"it-park-chandigarh"}]},{city:"Mohali",aliases:["sas nagar"],localities:[{name:"Aerocity",slug:"aerocity"},{name:"Sector 70",slug:"sector-70"},{name:"Sector 82 IT City",slug:"sector-82-it-city"},{name:"Airport Road Mohali",slug:"airport-road-mohali"},{name:"Kharar Road",slug:"kharar-road"},{name:"Sunny Enclave",slug:"sunny-enclave"},{name:"Phase 8 Industrial Area",slug:"phase-8-industrial-area"}]},{city:"New Chandigarh",aliases:["mullanpur"],localities:[{name:"Mullanpur",slug:"mullanpur"},{name:"Omaxe New Chandigarh",slug:"omaxe-new-chandigarh"},{name:"Eco City 1",slug:"eco-city-1"},{name:"Eco City 2",slug:"eco-city-2"},{name:"Siswan Road",slug:"siswan-road"}]},{city:"Panchkula",localities:[{name:"Sector 20 Panchkula",slug:"sector-20-panchkula"},{name:"Sector 5 Panchkula",slug:"sector-5-panchkula"},{name:"Sector 25 Panchkula",slug:"sector-25-panchkula"},{name:"Mansa Devi Complex",slug:"mansa-devi-complex"},{name:"Kalka Road",slug:"kalka-road"},{name:"Pinjore",slug:"pinjore"}]},{city:"Zirakpur",localities:[{name:"VIP Road",slug:"vip-road"},{name:"Patiala Road",slug:"patiala-road"},{name:"Chandigarh Ambala Highway",slug:"chandigarh-ambala-highway"},{name:"Baltana",slug:"baltana"},{name:"Peer Muchalla",slug:"peer-muchalla"},{name:"Dhakoli",slug:"dhakoli"},{name:"Lohgarh",slug:"lohgarh"}]},{city:"Ambala",aliases:["ambala cantt"],localities:[{name:"Ambala Cantt",slug:"ambala-cantt"},{name:"Ambala City",slug:"ambala-city"},{name:"Barara Road",slug:"barara-road"},{name:"Naraingarh Road",slug:"naraingarh-road"},{name:"Chandigarh Road Ambala",slug:"chandigarh-road-ambala"},{name:"Shahzadpur",slug:"shahzadpur"}]},{city:"Gurgaon",aliases:["gurugram"],localities:[{name:"Golf Course Road",slug:"golf-course-road"},{name:"Golf Course Extension Road",slug:"golf-course-extension-road",aliases:["gcer","golf course ext"]},{name:"Dwarka Expressway",slug:"dwarka-expressway"},{name:"Sohna Road",slug:"sohna-road"},{name:"Southern Peripheral Road (SPR)",slug:"southern-peripheral-road",aliases:["southern peripheral road","spr"]},{name:"New Gurgaon",slug:"new-gurgaon",aliases:["new gurugram"]},{name:"Nirvana Road",slug:"nirvana-road"},{name:"MG Road",slug:"mg-road",aliases:["m.g. road"]},{name:"NH-48",slug:"nh-48",aliases:["nh 48","nh8","nh-8"]}]},{city:"Noida",aliases:["greater noida"],localities:[{name:"Noida Expressway",slug:"noida-expressway"},{name:"Noida Extension",slug:"noida-extension"},{name:"Yamuna Expressway",slug:"yamuna-expressway"}]},{city:"New Delhi",aliases:["delhi"],localities:[{name:"Dwarka",slug:"dwarka"},{name:"South Delhi",slug:"south-delhi"},{name:"Central Delhi",slug:"central-delhi"}]},{city:"Faridabad",localities:[{name:"Greater Faridabad",slug:"greater-faridabad"},{name:"Mathura Road",slug:"mathura-road"},{name:"Suraj Kund",slug:"suraj-kund",aliases:["surajkund"]}]},{city:"Bengaluru",aliases:["bangalore"],localities:[{name:"North Bengaluru",slug:"north-bengaluru"},{name:"East Bengaluru",slug:"east-bengaluru"},{name:"Sarjapur Road (IT Corridor)",slug:"sarjapur-road",aliases:["sarjapur road","sarjapur"]},{name:"South Bengaluru",slug:"south-bengaluru"},{name:"Hoskote & East Peripheral Belt",slug:"hoskote",aliases:["hoskote"]}]},{city:"Hyderabad",localities:[{name:"North Hyderabad",slug:"north-hyderabad"},{name:"South Hyderabad",slug:"south-hyderabad"},{name:"East Hyderabad",slug:"east-hyderabad"},{name:"West Hyderabad",slug:"west-hyderabad"}]},{city:"Mumbai",localities:[{name:"South Mumbai",slug:"south-mumbai"},{name:"Navi Mumbai",slug:"navi-mumbai"},{name:"Panvel",slug:"panvel"},{name:"Central Mumbai",slug:"central-mumbai"},{name:"Kalyan",slug:"kalyan"}]},{city:"Pune",localities:[{name:"West Pune",slug:"west-pune"},{name:"East Pune",slug:"east-pune"},{name:"Punawale",slug:"punawale"},{name:"South East Pune",slug:"south-east-pune"}]}],Mr=(e="")=>String(e).toLowerCase().replace(/\([^)]*\)/g," ").replace(/[^a-z0-9]+/g," ").trim(),Dy=Kn.flatMap(e=>e.localities.map(t=>({...t,city:e.city}))),vm=Dy.map(e=>({l:e,keys:[e.name,e.slug.replace(/-/g," "),...e.aliases||[]].map(Mr)})).sort((e,t)=>Math.max(...t.keys.map(r=>r.length))-Math.max(...e.keys.map(r=>r.length))),$h=(e,t)=>t&&` ${e} `.includes(` ${t} `),pa=e=>{var r;const t=Mr(e);return t&&((r=vm.find(i=>i.keys.some(s=>s===t)))==null?void 0:r.l)||null},Tr=e=>{const t=Mr(e);return t&&Kn.find(r=>[r.city,...r.aliases||[]].map(Mr).includes(t))||null},Di=(e={})=>{var s,a,o,l;const t=Mr(e.location),r=e.locality&&pa(e.locality)||((s=vm.find(c=>c.keys.some(d=>$h(t,d))))==null?void 0:s.l)||null,i=e.city&&((a=Tr(e.city))==null?void 0:a.city)||(r==null?void 0:r.city)||((o=Kn.find(c=>[c.city,...c.aliases||[]].some(d=>$h(t,Mr(d)))))==null?void 0:o.city)||null;return{locality:e.locality||(r==null?void 0:r.name)||"",city:e.city&&((l=Tr(e.city))==null?void 0:l.city)||e.city||i||""}},Fy=e=>{var t;return((t=Kn.find(r=>r.city===e))==null?void 0:t.localities)||[]},on=["Chandigarh","Mohali","New Chandigarh","Panchkula","Zirakpur","Ambala","Gurgaon"],La=[{value:"0.5-1",slug:"0.5-1-cr",label:"₹50 L – ₹1 Cr"},{value:"1-2",slug:"1-2-cr",label:"₹1 Cr – ₹2 Cr"},{value:"2-5",slug:"2-5-cr",label:"₹2 Cr – ₹5 Cr"},{value:"5-10",slug:"5-10-cr",label:"₹5 Cr – ₹10 Cr"},{value:"10-20",slug:"10-20-cr",label:"₹10 Cr – ₹20 Cr"}],$y=[{value:"Residential",label:"Residential"},{value:"Commercial",label:"Commercial"},{value:"Plots",label:"Plots"},{value:"Lands",label:"Lands"}];function Qe(){const e=Xn(),t=zt(),[r,i]=k.useState(on[0]),[s,a]=k.useState(""),o=y=>{y==null||y.preventDefault();const T=new URLSearchParams;r&&T.set("city",r),s.trim()&&T.set("q",s.trim()),t(`/search?${T.toString()}`)},l=e.pathname==="/",[c,d]=k.useState(!1),[u,h]=k.useState(null),[m,S]=k.useState(!1);k.useEffect(()=>{const y=()=>{S(window.scrollY>40)};return y(),window.addEventListener("scroll",y,{passive:!0}),()=>{window.removeEventListener("scroll",y)}},[]),k.useEffect(()=>{d(!1),h(null)},[e.pathname,e.search]),k.useEffect(()=>{if(!c)return;const y=$=>{$.key==="Escape"&&(d(!1),h(null))};document.addEventListener("keydown",y);const T=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",y),document.body.style.overflow=T}},[c]);const g=y=>{h(u===y?null:y)},N=()=>{d(!1),h(null)},M=on.map(y=>({label:y,link:`/search?city=${encodeURIComponent(y)}`})),p=Kn.filter(y=>on.includes(y.city)&&y.localities.length).map(y=>({label:y.city,link:`/search?city=${encodeURIComponent(y.city)}`,children:y.localities.map(T=>({label:T.name,link:`/location/${T.slug}`}))})),f=La.map(y=>({label:y.label,link:`/budget/${y.slug}`})),x=[{label:"Residential Projects",children:[{label:"Apartment",link:"/residential-projects"},{label:"Luxury Villas",link:"/property-type/luxury-villas"},{label:"Independent Floors",link:"/property-type/independent-floors"},{label:"Pent House",link:"/property-type/pent-house"},{label:"Builder Plots",link:"/property-type/builder-plots"}]},{label:"Commercial Projects",children:[{label:"Shops",link:"/commercial/shops"},{label:"Office Space",link:"/commercial/office-space"},{label:"Food Court",link:"/commercial/food-court"},{label:"Anchor Stores",link:"/commercial/anchor-stores"},{label:"Cinema & Entertainment",link:"/commercial/cinema-entertainment"}]},{label:"SCO Plots",link:"/property-type/sco-plots"},{label:"Residential Plots",link:"/property-type/residential-plots",children:[{label:"Deendayal Plots",link:"/property-type/deendayal-plots"},{label:"Normal Plots",link:"/property-type/normal-plots"}]}],v=[{label:"Upcoming",link:"/status/upcoming"},{label:"New Launch",link:"/status/new-launch"},{label:"Under Construction",link:"/status/under-construction"},{label:"Ready To Move",link:"/status/ready-to-move"}],j=y=>{if(!y||window.innerWidth<=768)return;y.style.marginLeft="0px";const T=y.getBoundingClientRect(),$=12;let z=0;T.right>window.innerWidth-$&&(z=window.innerWidth-$-T.right),T.left+z<$&&(z=$-T.left),y.style.marginLeft=z+"px"},A=[{label:"Home",link:"/"},{label:"About",link:"/about"},{label:"Cities",type:"mega",data:p},{label:"Location",type:"simple",data:M},{label:"Budget",type:"simple",data:f},{label:"Property Type",type:"mega",data:x},{label:"Project Status",type:"simple",data:v},{label:"Blog",type:"simple",data:[{label:"All Articles",link:"/blog"},...zl.map(y=>({label:y,link:`/blog?category=${encodeURIComponent(y)}`}))]},{label:"Contact",link:"/contact"}];return n.jsxs(n.Fragment,{children:[n.jsxs("header",{className:`hw-header ${l?"":"hw-header-inner-page"} ${m?"hw-header-scrolled":""}`,children:[n.jsxs("div",{className:"hw-header-inner",children:[n.jsx(B,{to:"/",className:"hw-logo",onClick:N,children:n.jsx("img",{src:ua,alt:"Mayadhar Estate",className:"hw-logo-image"})}),n.jsxs("div",{className:"hw-scroll-search",children:[n.jsxs("div",{className:"hw-location-select",children:[n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[n.jsx("path",{d:"M20 10.5C20 16 12 21 12 21S4 16 4 10.5a8 8 0 1 1 16 0Z",stroke:"currentColor",strokeWidth:"1.7"}),n.jsx("circle",{cx:"12",cy:"10.5",r:"2.4",stroke:"currentColor",strokeWidth:"1.7"})]}),n.jsx("select",{value:r,onChange:y=>i(y.target.value),"aria-label":"Select city",children:on.map(y=>n.jsx("option",{children:y},y))}),n.jsx("svg",{width:"9",height:"9",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:n.jsx("path",{d:"m6 9 6 6 6-6",stroke:"currentColor",strokeWidth:"2"})})]}),n.jsxs("div",{className:"hw-search-box",children:[n.jsx("input",{type:"text",value:s,onChange:y=>a(y.target.value),onKeyDown:y=>y.key==="Enter"&&o(y),placeholder:"Search projects, localities...","aria-label":"Search projects and localities"}),n.jsx("button",{type:"button","aria-label":"Search",onClick:o,children:n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[n.jsx("circle",{cx:"10.8",cy:"10.8",r:"6.4",stroke:"currentColor",strokeWidth:"1.8"}),n.jsx("path",{d:"m16 16 4.2 4.2",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"})]})})]})]}),n.jsx("nav",{className:"hw-nav",children:A.map(y=>{const T=y.type==="simple"||y.type==="mega",$=["Project Status","Cities","Resale"].includes(y.label);return n.jsxs("div",{className:`hw-nav-item ${$?`hw-scroll-menu-item hw-scroll-${y.label.toLowerCase().replace(/\s+/g,"-")}`:"hw-scroll-menu-hide"}`,onMouseEnter:()=>{T&&h(y.label)},onMouseLeave:()=>{T&&h(null)},children:[T&&y.cta?n.jsxs(B,{to:y.link,className:"hw-nav-link hw-nav-dropdown-button hw-nav-cta",children:[n.jsx("span",{children:y.label}),n.jsx("svg",{width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:n.jsx("path",{d:"M6 9l6 6 6-6"})})]}):T?n.jsxs("button",{className:"hw-nav-link hw-nav-dropdown-button",onClick:()=>g(y.label),children:[n.jsx("span",{children:y.label}),n.jsx("svg",{width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:n.jsx("path",{d:"M6 9l6 6 6-6"})})]}):n.jsxs(B,{to:y.link,className:y.cta?"hw-nav-link hw-nav-cta":"hw-nav-link",children:[y.label,y.badge&&n.jsx("span",{className:"hw-nav-badge",children:y.badge})]}),T&&y.type==="simple"&&u===y.label&&n.jsx("div",{className:"hw-dropdown hw-simple-dropdown",ref:j,children:y.data.map(z=>n.jsx(B,{to:z.link,className:"hw-dropdown-link",children:z.label},z.label))}),T&&y.type==="mega"&&u===y.label&&n.jsx("div",{className:"hw-dropdown hw-mega-dropdown",ref:j,children:n.jsx("div",{className:"hw-mega-grid",children:y.data.map(z=>n.jsxs("div",{className:"hw-menu-group",children:[z.link?n.jsx(B,{to:z.link,className:"hw-group-title hw-direct-link",children:z.label}):n.jsx("div",{className:"hw-group-title",children:z.label}),z.children&&z.children.map(G=>n.jsx(B,{to:G.link,className:"hw-dropdown-child",children:G.label},G.label))]},z.label))})})]},y.label)})}),n.jsxs("div",{className:"hw-header-actions",children:[n.jsx("button",{type:"button",className:"hw-mobile-search-button","aria-label":"Search",onClick:()=>{const y=document.querySelector(".hw-scroll-search input");y&&(y.focus(),y.scrollIntoView({behavior:"smooth",block:"nearest"}))},children:n.jsxs("svg",{width:"21",height:"21",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[n.jsx("circle",{cx:"10.8",cy:"10.8",r:"6.4"}),n.jsx("path",{d:"m16 16 4.2 4.2"})]})}),n.jsx("button",{type:"button",className:"hw-menu-button",onClick:()=>d(y=>!y),"aria-label":c?"Close menu":"Open menu","aria-expanded":c,children:c?n.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[n.jsx("path",{d:"M18 6L6 18"}),n.jsx("path",{d:"M6 6l12 12"})]}):n.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[n.jsx("path",{d:"M3 6h18"}),n.jsx("path",{d:"M3 12h18"}),n.jsx("path",{d:"M3 18h18"})]})})]})]}),c&&n.jsx("div",{className:"hw-mobile-backdrop",onClick:N,"aria-hidden":"true"}),c&&n.jsx("div",{className:"hw-mobile-menu",children:A.map(y=>{const T=y.type==="simple"||y.type==="mega";return n.jsx("div",{className:"hw-mobile-item",children:T?n.jsxs(n.Fragment,{children:[n.jsxs("button",{className:y.cta?"hw-mobile-main hw-mobile-cta":"hw-mobile-main",onClick:()=>g(y.label),children:[n.jsx("span",{children:y.label}),n.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:n.jsx("path",{d:"M6 9l6 6 6-6"})})]}),u===y.label&&n.jsx("div",{className:"hw-mobile-submenu",children:y.data.map($=>n.jsxs("div",{children:[$.link?n.jsx(B,{to:$.link,className:"hw-mobile-group",onClick:N,children:$.label}):n.jsx("div",{className:"hw-mobile-group",children:$.label}),$.children&&$.children.map(z=>n.jsx(B,{to:z.link,className:"hw-mobile-child",onClick:N,children:z.label},z.label))]},$.label))})]}):n.jsxs(B,{to:y.link,className:y.cta?"hw-mobile-main hw-mobile-cta":"hw-mobile-main",onClick:N,children:[y.label,y.badge&&n.jsx("span",{className:"hw-nav-badge",children:y.badge})]})},y.label)})})]}),n.jsx("style",{children:`

        @import url(
          'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap'
        );


        /* =====================================================
           RESET
        ===================================================== */

        .hw-header,
        .hw-header *,
        .hw-header *::before,
        .hw-header *::after {
          box-sizing: border-box;
        }

        .hw-header button,
        .hw-header input,
        .hw-header select {
          font-family: inherit;
        }


        /* =====================================================
           HEADER
        ===================================================== */

        .hw-header {
          position: absolute;

          top: 0;
          left: 0;
          right: 0;

          width: 100%;
          max-width: 100%;

          z-index: 99999;

          background:
            linear-gradient(
              180deg,
              rgba(0,0,0,.96),
              rgba(0,0,0,.85),
              rgba(0,0,0,.6)
            );

          font-family:
            "Manrope",
            Arial,
            sans-serif;

          transition:
            background .3s ease,
            box-shadow .3s ease,
            border-color .3s ease;
        }


        /* =====================================================
           INNER PAGES
           BLACK HEADER FROM TOP
        ===================================================== */

        .hw-header-inner-page {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          width: 100%;
          max-width: 100%;
          background: #000 !important;
          backdrop-filter: blur(14px);
          box-shadow: 0 5px 25px rgba(0,0,0,.35);
          border-bottom: 1px solid rgba(255,255,255,.10);
        }

        .hw-header-inner-page .hw-nav-link {
          color: #fff;
          text-shadow: none;
        }

        .hw-header-inner-page .hw-nav-link:hover {
          color: #d8aa42;
        }

        .hw-header-inner-page .hw-user-button {
          color: #fff;
          border-color: rgba(255,255,255,.55);
          background: rgba(255,255,255,.08);
        }

        .hw-header-inner-page .hw-menu-button {
          color: #fff;
        }


        /* =====================================================
           SCROLLED HEADER
           BLACK BACKGROUND
        ===================================================== */

        .hw-header-scrolled {
          position: fixed;

          top: 0;
          left: 0;
          right: 0;

          width: 100%;
          max-width: 100%;

          background: #000 !important;

          backdrop-filter: blur(14px);

          box-shadow:
            0 5px 25px rgba(0,0,0,.35);

          border-bottom:
            1px solid rgba(255,255,255,.10);
        }


        /* =====================================================
           HEADER INNER
        ===================================================== */

        .hw-header-inner {
          height: 72px;

          width: 100%;
          max-width: 100%;

          padding:
            0 48px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 25px;

          box-sizing: border-box;
        }


        /* =====================================================
           LOGO
        ===================================================== */

        .hw-logo {
          width: 190px;

          height: 100%;

          flex-shrink: 0;

          display: flex;

          align-items: center;

          text-decoration: none;

          min-width: 0;
        }

        .hw-logo-image {
          width: 175px;

          max-height: 65px;

          height: auto;

          object-fit: contain;

          object-position: left center;

          display: block;

          max-width: 100%;
        }


        /* =====================================================
           SCROLL SEARCH
        ===================================================== */

        .hw-scroll-search {
          display: none;

          align-items: center;

          gap: 8px;

          flex: 0 1 390px;

          min-width: 280px;

          margin-left: 4px;

          min-width: 0;
        }

        .hw-header-scrolled .hw-scroll-search {
          display: flex;
        }


        /* =====================================================
           LOCATION SELECT
        ===================================================== */

        .hw-location-select {
          position: relative;

          height: 40px;

          display: flex;

          align-items: center;

          gap: 7px;

          padding: 0 10px;

          background: #fff;

          border: 1px solid #dcdfe3;

          border-radius: 6px;

          color: #59616b;

          flex: 0 0 112px;

          min-width: 0;

          box-sizing: border-box;

          box-shadow:
            0 1px 2px rgba(0,0,0,.03);

          transition:
            border-color .2s ease,
            box-shadow .2s ease;
        }

        .hw-location-select:hover {
          border-color: #c9cdd2;

          box-shadow:
            0 2px 8px rgba(0,0,0,.06);
        }

        .hw-location-select select {
          width: 100%;

          min-width: 0;

          border: 0;

          outline: 0;

          background: transparent;

          color: #3f4650;

          font-family: inherit;

          font-size: 12px;

          font-weight: 600;

          appearance: none;

          cursor: pointer;
        }


        /* =====================================================
           SEARCH BOX
        ===================================================== */

        .hw-search-box {
          height: 40px;

          display: flex;

          align-items: center;

          flex: 1;

          min-width: 0;

          background: #fff;

          border: 1px solid #e3e3e3;

          border-radius: 6px;

          overflow: hidden;
        }

        .hw-search-box input {
          flex: 1;

          min-width: 0;

          width: 100%;

          height: 100%;

          padding: 0 11px;

          border: 0;

          outline: 0;

          background: transparent;

          color: #252525;

          font-family: inherit;

          font-size: 12px;
        }

        .hw-search-box input::placeholder {
          color: #9aa0a6;
        }

        .hw-search-box button {
          width: 40px;

          height: 40px;

          display: flex;

          align-items: center;

          justify-content: center;

          flex-shrink: 0;

          border: 0;

          background: #a77c1d;

          color: #fff;

          cursor: pointer;
        }


        /* =====================================================
           DESKTOP NAV
        ===================================================== */

        .hw-nav {
          height: 100%;

          flex: 1;

          min-width: 0;

          display: flex;

          align-items: center;

          justify-content: flex-end;

          gap: 24px;

          padding-right: 20px;
        }

        .hw-nav-item {
          position: relative;

          height: 100%;

          display: flex;

          align-items: center;

          flex-shrink: 0;
        }

        .hw-nav-link {
          height: 100%;

          padding:
            0 3px;

          display: flex;

          align-items: center;

          gap: 6px;

          border: none;

          background: transparent;

          color:
            rgba(255,255,255,.96);

          text-decoration: none;

          font-size: 13px;

          font-weight: 600;

          white-space: nowrap;

          text-shadow:
            0 1px 6px
            rgba(0,0,0,.75);

          cursor: pointer;

          font-family: inherit;

          transition:
            color .2s ease;
        }

        .hw-nav-link:hover {
          color: #d8aa42;
        }

        .hw-nav-dropdown-button {
          outline: none;
        }


        /* =====================================================
           SCROLL MENU
        ===================================================== */

        .hw-header-scrolled .hw-scroll-menu-hide {
          display: none !important;
        }

        .hw-header-scrolled .hw-scroll-menu-item {
          display: flex !important;
        }

        .hw-header-scrolled .hw-scroll-project-status {
          order: 1;
        }

        .hw-header-scrolled .hw-scroll-cities {
          order: 2;
        }

        .hw-header-scrolled .hw-scroll-resale {
          order: 3;
        }


        /* =====================================================
           SCROLL NAV COLORS
        ===================================================== */

        .hw-header-scrolled .hw-nav-link {
          color: #fff;

          text-shadow: none;
        }

        .hw-header-scrolled .hw-nav-link:hover {
          color: #d8aa42;
        }


        /* =====================================================
           HEADER ACTIONS
        ===================================================== */

        .hw-header-actions {
          width: 10px;

          flex-shrink: 0;

          display: flex;

          align-items: center;

          justify-content: flex-end;

          gap: 12px;
        }

        .hw-mobile-search-button {
          display: none;
        }

        .hw-user-button {
          width: 34px;

          height: 34px;

          display: flex;

          align-items: center;

          justify-content: center;

          color: #fff;

          border:
            1px solid
            rgba(255,255,255,.60);

          border-radius: 50%;

          background:
            rgba(0,0,0,.20);

          text-decoration: none;

          transition: .2s ease;

          flex-shrink: 0;
        }

        .hw-user-button:hover {
          color: #d8aa42;

          border-color: #d8aa42;
        }

        .hw-header-scrolled .hw-user-button {
          color: #fff;

          border-color:
            rgba(255,255,255,.55);

          background:
            rgba(255,255,255,.08);
        }


        /* =====================================================
           MENU BUTTON
        ===================================================== */

        .hw-menu-button {
          width: 34px;

          height: 34px;

          padding: 0;

          display: flex;

          align-items: center;

          justify-content: center;

          color: #fff;

          border: none;

          background: transparent;

          cursor: pointer;

          transition: .2s ease;

          flex-shrink: 0;

          /* Hamburger is mobile-only */
          display: none;
        }

        .hw-menu-button:hover {
          color: #d8aa42;
        }

        .hw-header-scrolled .hw-menu-button {
          color: #fff;
        }


        /* =====================================================
           DROPDOWN
        ===================================================== */

        .hw-dropdown {
          position: absolute;

          top:
            calc(100% + 1px);

          left: 50%;

          transform:
            translateX(-50%);

          background:
            rgba(12,12,11,.98);

          border:
            1px solid
            rgba(214,170,66,.30);

          border-radius: 9px;

          box-shadow:
            0 15px 40px
            rgba(0,0,0,.45);

          backdrop-filter:
            blur(14px);

          z-index: 100000;

          animation:
            hwDropdown .18s ease;
        }

        @keyframes hwDropdown {

          from {
            opacity: 0;

            transform:
              translateX(-50%)
              translateY(-7px);
          }

          to {
            opacity: 1;

            transform:
              translateX(-50%)
              translateY(0);
          }

        }


        /* =====================================================
           SIMPLE DROPDOWN
        ===================================================== */

        .hw-simple-dropdown {
          min-width: 230px;

          padding: 10px;
        }

        .hw-dropdown-link {
          display: block;

          padding:
            11px 14px;

          color:
            rgba(255,255,255,.88);

          text-decoration: none;

          font-size: 12px;

          font-weight: 500;

          white-space: nowrap;

          border-radius: 6px;

          transition: .2s ease;
        }

        .hw-dropdown-link:hover {
          color: #d8aa42;

          background:
            rgba(214,170,66,.08);
        }


        /* =====================================================
           MEGA DROPDOWN
        ===================================================== */

        .hw-mega-dropdown {
          width: 900px;

          max-width:
            calc(100vw - 30px);

          padding: 24px;

          box-sizing: border-box;
        }


        /* =====================================================
           CITIES DROPDOWN
           KEEP INSIDE VIEWPORT
        ===================================================== */

        .hw-nav-item.hw-scroll-cities
          .hw-mega-dropdown {

          left: 0 !important;  /* opens to the right of "Cities"; keepInView() nudges it if needed */

          right: auto !important;

          transform: none !important;

          width:
            min(
              900px,
              calc(100vw - 30px)
            ) !important;

          max-width:
            calc(100vw - 30px) !important;

          box-sizing: border-box;
        }


        /* Cities animation */

        @keyframes hwCitiesDropdown {

          from {
            opacity: 0;

            transform:
              translateY(-7px);
          }

          to {
            opacity: 1;

            transform:
              translateY(0);
          }

        }

        .hw-nav-item.hw-scroll-cities
          .hw-mega-dropdown {

          animation:
            hwCitiesDropdown .18s ease;
        }


        /* =====================================================
           MEGA GRID
        ===================================================== */

        .hw-mega-grid {
          display: grid;

          grid-template-columns:
            repeat(4, minmax(0, 1fr));

          gap:
            24px 32px;

          min-width: 0;
        }

        .hw-menu-group {
          min-width: 0;
        }

        .hw-group-title {
          margin-bottom: 9px;

          color: #d8aa42;

          font-size: 13px;

          font-weight: 800;

          line-height: 1.4;
        }

        .hw-direct-link {
          display: block;

          text-decoration: none;
        }

        .hw-dropdown-child {
          display: block;

          padding:
            5px 0;

          color:
            rgba(255,255,255,.76);

          font-size: 11px;

          font-weight: 500;

          line-height: 1.5;

          text-decoration: none;

          transition:
            color .2s ease;
        }

        .hw-dropdown-child:hover {
          color: #fff;
        }


        /* =====================================================
           MOBILE MENU
        ===================================================== */

        .hw-mobile-menu {
          display: none;

          background:
            rgba(6,6,5,.98);

          backdrop-filter:
            blur(15px);

          border-top:
            1px solid
            rgba(255,255,255,.10);

          max-height:
            calc(100vh - 68px);

          overflow-y: auto;

          padding:
            10px 20px 24px;

          box-sizing: border-box;
        }

        .hw-mobile-item {
          border-bottom:
            1px solid
            rgba(255,255,255,.08);
        }

        .hw-mobile-main {
          width: 100%;

          min-height: 52px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          padding:
            0 5px;

          color: #fff;

          background: transparent;

          border: none;

          text-decoration: none;

          font-family: inherit;

          font-size: 14px;

          font-weight: 600;

          cursor: pointer;

          text-align: left;
        }

        .hw-mobile-main:hover {
          color: #d8aa42;
        }

        .hw-mobile-submenu {
          padding:
            0 0 12px 12px;
        }

        .hw-mobile-group {
          display: block;

          padding:
            9px 5px;

          color: #d8aa42;

          font-size: 12px;

          font-weight: 700;

          text-decoration: none;
        }

        .hw-mobile-child {
          display: block;

          padding:
            7px 5px 7px 15px;

          color:
            rgba(255,255,255,.68);

          font-size: 11px;

          text-decoration: none;
        }

        .hw-mobile-child:hover {
          color: #fff;
        }


        /* =====================================================
           TABLET / SMALL DESKTOP
           769px - 1200px
        ===================================================== */

        @media (max-width: 1200px) and (min-width: 769px) {

          .hw-header-inner {
            padding:
              0 20px !important;

            gap:
              12px !important;
          }

          .hw-logo {
            width:
              145px !important;
          }

          .hw-logo-image {
            width:
              135px !important;

            max-height:
              58px !important;
          }

          .hw-header-scrolled
            .hw-scroll-search {

            flex:
              0 1 250px !important;

            min-width:
              190px !important;
          }

          .hw-nav {
            gap:
              10px !important;

            padding-right:
              5px !important;
          }

          .hw-nav-link {
            font-size:
              10px !important;

            gap:
              3px !important;
          }

          .hw-header-actions {
            width:
              70px !important;

            gap:
              7px !important;
          }

          /* =========================================
             CITIES DROPDOWN
          ========================================= */

          .hw-nav-item.hw-scroll-cities
            .hw-mega-dropdown {

            left:
              0 !important;

            right:
              auto !important;

            width:
              min(
                700px,
                calc(100vw - 24px)
              ) !important;

            max-width:
              calc(100vw - 24px) !important;

            padding:
              18px !important;
          }

          .hw-mega-grid {
            grid-template-columns:
              repeat(
                3,
                minmax(0, 1fr)
              ) !important;

            gap:
              18px 20px !important;
          }

          .hw-group-title {
            font-size:
              12px !important;
          }

          .hw-dropdown-child {
            font-size:
              10px !important;
          }

        }


        /* =====================================================
           VERY SMALL DESKTOP
           769px - 900px
        ===================================================== */

        @media (max-width: 900px) and (min-width: 769px) {

          .hw-header-inner {
            padding:
              0 14px !important;

            gap:
              8px !important;
          }

          .hw-logo {
            width:
              125px !important;
          }

          .hw-logo-image {
            width:
              120px !important;
          }

          .hw-header-scrolled
            .hw-scroll-search {

            flex:
              0 1 210px !important;

            min-width:
              165px !important;
          }

          .hw-nav {
            gap:
              6px !important;

            padding-right:
              3px !important;
          }

          .hw-nav-link {
            font-size:
              9px !important;

            padding:
              0 2px !important;

            gap:
              2px !important;
          }

          .hw-nav-link svg {
            width:
              8px !important;

            height:
              8px !important;
          }

          .hw-header-actions {
            width:
              62px !important;

            gap:
              5px !important;
          }

          .hw-user-button {
            width:
              30px !important;

            height:
              30px !important;
          }

          .hw-menu-button {
            width:
              30px !important;

            height:
              30px !important;
          }

          /* =========================================
             CITIES
          ========================================= */

          .hw-nav-item.hw-scroll-cities
            .hw-mega-dropdown {

            right:
              auto !important;

            left:
              0 !important;

            width:
              calc(100vw - 20px) !important;

            max-width:
              calc(100vw - 20px) !important;

            padding:
              16px !important;
          }

          .hw-mega-grid {
            grid-template-columns:
              repeat(
                2,
                minmax(0, 1fr)
              ) !important;

            gap:
              16px !important;
          }

        }


        /* =====================================================
           MOBILE
        ===================================================== */

        @media (max-width: 768px) {

          .hw-header {
            background: #000 !important;
          }

          /* Inner pages remain black before scroll */
          .hw-header-inner-page {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            background: #000 !important;
            box-shadow: 0 5px 25px rgba(0,0,0,.35);
            border-bottom: 1px solid rgba(255,255,255,.10);
          }

          .hw-header-scrolled {

            position:
              fixed !important;

            top:
              0 !important;

            left:
              0 !important;

            right:
              0 !important;

            width:
              100% !important;

            background:
              #000 !important;

            box-shadow:
              0 5px 25px
              rgba(0,0,0,.35);

            border-bottom:
              1px solid
              rgba(255,255,255,.10);
          }

          .hw-header-inner {

            height:
              68px;

            padding:
              0 18px;

            gap:
              10px;
          }

          .hw-logo {
            width:
              auto;

            min-width:
              0;

            margin-left: 42px;
          }

          .hw-logo-image {

            width:
              145px;

            max-height:
              52px;
          }

          .hw-nav {
            display: none !important;
          }

          /* Mobile search is hidden before scroll and becomes sticky with the fixed header */
          .hw-scroll-search {
            display: none !important;
            flex: 1 1 auto !important;
            min-width: 0 !important;
            margin: 0 !important;
            gap: 0 !important;
          }

          .hw-header-scrolled .hw-scroll-search {
            display: flex !important;
          }

          .hw-header-scrolled .hw-location-select {
            display: none !important;
          }

          .hw-header-scrolled .hw-search-box {
            width: 100%;
            height: 40px;
            border-radius: 8px;
            display: flex !important;
            flex: 1 1 auto !important;
            background: #fff !important;
            border: 1px solid #e3e3e3 !important;
            box-shadow: none !important;
            margin: 0 !important;
            overflow: hidden;
          }

          .hw-header-scrolled .hw-search-box button {
            width: 48px;
            height: 40px;
            display: flex !important;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            background: #a77c1d !important;
            color: #fff !important;
          }

          .hw-header-scrolled .hw-search-box button svg {
            width: 25px !important;
            height: 25px !important;
            display: block !important;
            opacity: 1 !important;
            visibility: visible !important;
          }

          .hw-header-scrolled .hw-header-inner {
            gap: 10px;
            padding-left: 16px !important;
            padding-right: 16px !important;
          }

          .hw-header-scrolled .hw-scroll-search {
            width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          .hw-header-scrolled .hw-search-box input {
            background: #fff !important;
            color: #222 !important;
            font-size: 13px;
            padding: 0 13px;
          }

          .hw-header-scrolled .hw-search-box input::placeholder {
            color: #9aa0a6 !important;
          }

          /* On mobile scroll: only search field + search icon remain */
          .hw-header-scrolled .hw-logo {
            display: none !important;
          }

          .hw-header-scrolled .hw-header-actions {
            display: none !important;
          }

          .hw-header-actions {

            width:
              auto;

            gap:
              10px;
          }

          /* Mobile: hamburger + logo + search + profile */
          .hw-mobile-search-button {
            width: 34px;
            height: 34px;
            padding: 0;
            display: flex !important;
            align-items: center;
            justify-content: center;
            color: #fff;
            border: 1px solid rgba(255,255,255,.60);
            border-radius: 50%;
            background: rgba(0,0,0,.20);
            cursor: pointer;
            flex-shrink: 0;
            transition: .2s ease;
          }

          .hw-mobile-search-button:hover {
            color: #d8aa42;
          }

          .hw-user-button {
            width: 34px;
            height: 34px;
            display: flex !important;
            align-items: center;
            justify-content: center;
          }

          .hw-header-scrolled .hw-user-button {
            display: none !important;
          }

          .hw-menu-button {

            width:
              36px;

            height:
              36px;

            display: flex !important;
            align-items: center;
            justify-content: center;

            position: absolute;
            left: 14px;
            top: 50%;
            transform: translateY(-50%);
          }

          .hw-mobile-menu {
            display:
              block;
          }

        }


        /* =====================================================
           SMALL MOBILE
        ===================================================== */

        @media (max-width: 480px) {

          .hw-header-inner {

            height:
              64px;

            padding:
              0 14px;

            background:
              transparent;
          }

          .hw-logo-image {

            width:
              135px;

            max-height:
              48px;
          }

          .hw-logo {
            margin-left: 40px;
          }

          .hw-header-actions {
            gap: 5px;
          }

          .hw-mobile-search-button,
          .hw-menu-button {
            width: 32px;
            height: 32px;
          }

          .hw-mobile-search-button svg,
          .hw-menu-button svg {
            width: 20px;
            height: 20px;
          }

          .hw-mobile-menu {

            padding-left:
              15px;

            padding-right:
              15px;
          }

          .hw-mobile-main {

            font-size:
              13px;
          }

          .hw-mobile-group {

            font-size:
              11px;
          }

          .hw-mobile-child {

            font-size:
              10px;
          }

        }


        /* =====================================================
           EXTRA SMALL MOBILE
        ===================================================== */

        @media (max-width: 360px) {

          .hw-header-inner {
            padding:
              0 10px;
          }

          .hw-logo-image {
            width:
              125px;
          }

          .hw-user-button {
            width:
              32px;

            height:
              32px;
          }

          .hw-menu-button,
          .hw-mobile-search-button {
            width: 31px;
            height: 31px;
          }

        }


        /* =====================================================
           FINAL MOBILE SCROLL SEARCH OVERRIDE
        ===================================================== */

        @media (max-width: 768px) {

          .hw-header.hw-header-scrolled {
            background: #fff !important;
          }

          .hw-header.hw-header-scrolled .hw-header-inner {
            background: #fff !important;
            padding-left: 16px !important;
            padding-right: 16px !important;
            gap: 10px !important;
          }

          .hw-header.hw-header-scrolled .hw-scroll-search {
            display: flex !important;
            width: 100% !important;
            flex: 1 1 100% !important;
            min-width: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #fff !important;
          }

          .hw-header.hw-header-scrolled .hw-search-box {
            width: 100% !important;
            height: 44px !important;
            min-height: 44px !important;
            margin: 0 !important;
            background: #fff !important;
            border: 1px solid #d9d9d9 !important;
            border-radius: 8px !important;
            box-shadow: none !important;
          }

          .hw-header.hw-header-scrolled .hw-search-box input {
            height: 44px !important;
            background: #fff !important;
            font-size: 13px !important;
          }

          .hw-header.hw-header-scrolled .hw-search-box button {
            width: 52px !important;
            height: 44px !important;
            background: #a77c1d !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          }

          .hw-header.hw-header-scrolled .hw-search-box button svg {
            width: 28px !important;
            height: 28px !important;
            min-width: 28px !important;
            min-height: 28px !important;
            display: block !important;
            opacity: 1 !important;
            visibility: visible !important;
          }

          .hw-header.hw-header-scrolled .hw-search-box button svg circle,
          .hw-header.hw-header-scrolled .hw-search-box button svg path {
            stroke-width: 2 !important;
          }

          .hw-header:not(.hw-header-scrolled) .hw-user-button svg {
            width: 23px !important;
            height: 23px !important;
          }

          .hw-header:not(.hw-header-scrolled) .hw-menu-button svg {
            width: 24px !important;
            height: 24px !important;
          }
        }

        @media (max-width: 480px) {
          .hw-header.hw-header-scrolled .hw-header-inner {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }

          .hw-header.hw-header-scrolled .hw-search-box {
            height: 44px !important;
          }

          .hw-header.hw-header-scrolled .hw-search-box button {
            width: 52px !important;
            height: 44px !important;
          }

          .hw-header.hw-header-scrolled .hw-search-box button svg {
            width: 28px !important;
            height: 28px !important;
          }
        }

      
        /* ---- mobile menu: keep the ✕ button in the top bar, above the open menu ---- */
        @media (max-width: 768px) {
          .hw-header-inner { position: relative; z-index: 3; }
          .hw-menu-button {
            top: 50% !important;
            z-index: 6;
          }
          .hw-menu-button[aria-expanded="true"] {
            color: #E8C766 !important;
            border-color: rgba(212,175,55,.6) !important;
            background: rgba(212,175,55,.12) !important;
          }
          .hw-mobile-menu { position: relative; z-index: 5; }
          .hw-mobile-backdrop {
            position: fixed;
            inset: 0;
            z-index: 1;
            background: rgba(0,0,0,.45);
          }
        }
      `})]})}function bm({link:e,label:t,className:r,children:i}){const s=String(e||"").trim();return!s||s==="#"?i:/^https?:\/\//i.test(s)?n.jsx("a",{href:s,target:"_blank",rel:"noopener noreferrer",className:r,"aria-label":t,children:i}):n.jsx(B,{to:s.startsWith("/")?s:`/${s}`,className:r,"aria-label":t,children:i})}function By({banners:e=[]}){const[t,r]=k.useState(0),i=e.length?e:[{image:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&h=533&q=85"},{image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&h=533&q=85"}];k.useEffect(()=>{if(i.length<=1)return;const o=setInterval(()=>{r(l=>(l+1)%i.length)},5e3);return()=>clearInterval(o)},[i.length]);const s=()=>{r(o=>(o+1)%i.length)},a=()=>{r(o=>(o-1+i.length)%i.length)};return n.jsxs("section",{className:"hw-hero hw-hero-m-banner",children:[n.jsx("div",{className:"hw-slides",children:i.map((o,l)=>n.jsx("div",{className:`hw-slide ${l===t?"hw-slide-active":""}${o.mobileImage?"":" hw-slide-nomobile"}`,children:n.jsxs(bm,{link:o.link,label:o.title,className:"hw-slide-link",children:[n.jsx("span",{className:"hw-m-blur","aria-hidden":"true",style:{backgroundImage:`url("${o.image}")`}}),n.jsxs("picture",{children:[o.mobileImage&&n.jsx("source",{media:"(max-width: 768px)",srcSet:o.mobileImage}),n.jsx("img",{src:o.image,alt:o.title||"Premium Property"})]})]})},l))}),i.length>1&&n.jsx("div",{className:"hw-m-dots",children:i.map((o,l)=>n.jsx("button",{type:"button",className:l===t?"on":"",onClick:()=>r(l),"aria-label":`Slide ${l+1}`},l))}),i.length>1&&n.jsxs(n.Fragment,{children:[n.jsx("button",{type:"button",className:"hw-arrow hw-arrow-left",onClick:a,"aria-label":"Previous slide",children:"‹"}),n.jsx("button",{type:"button",className:"hw-arrow hw-arrow-right",onClick:s,"aria-label":"Next slide",children:"›"})]}),n.jsx("style",{children:`

        @import url(
          'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap'
        );


        /* =========================================================
           GLOBAL
        ========================================================= */

        * {
          box-sizing: border-box;
        }


        /* =========================================================
           HERO
        ========================================================= */

        .hw-hero {
          position: relative;
          width: 100%;
          height: 560px;
          overflow: visible;
          background: #080808;
          color: #fff;
          font-family:
            "Manrope",
            Arial,
            sans-serif;
        }


        /* =========================================================
           SLIDER
        ========================================================= */

        .hw-slides {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }


        .hw-slide {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          transform: scale(1.04);

          transition:
            opacity 1s ease,
            transform 5s ease;
        }


        .hw-slide-active {
          opacity: 1;
          transform: scale(1);
        }


        .hw-slide-link {
          display: block;
          width: 100%;
          height: 100%;
        }

        .hw-slide img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
        }


        /* =========================================================
           IMAGE OVERLAY
        ========================================================= */

        .hw-image-overlay {
          display: none;
        }


        .hw-bottom-overlay {
          display: none;
        }


        /* =========================================================
           HERO CONTENT
        ========================================================= */

        .hw-hero-content {
          display: none;
        }


        .hw-hero-left {
          width: 100%;
          max-width: 700px;
        }


        /* =========================================================
           EYEBROW
        ========================================================= */

        .hw-eyebrow {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;

          color:
            rgba(255,255,255,.75);

          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.6px;
        }


        .hw-eyebrow b {
          color: #d9ad42;
        }


        /* =========================================================
           TITLE
        ========================================================= */

        .hw-title {
          margin: 0;
          color: #fff;

          font-family:
            "Playfair Display",
            Georgia,
            serif;

          font-size: 64px;
          line-height: .98;
          font-weight: 600;
          letter-spacing: -1.8px;

          text-shadow:
            0 5px 25px
            rgba(0,0,0,.60);
        }


        .hw-title em {
          color: #d9ad42;
          font-style: italic;
          font-weight: 500;
        }


        /* =========================================================
           DESCRIPTION
        ========================================================= */

        .hw-description {
          margin: 13px 0 0;

          color:
            rgba(255,255,255,.84);

          font-size: 14px;
          line-height: 1.5;
        }


        /* =========================================================
           BENEFITS
        ========================================================= */

        .hw-benefits {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 15px;
        }


        .hw-benefit {
          display: flex;
          align-items: center;
          gap: 6px;

          color:
            rgba(255,255,255,.92);

          font-size: 11px;
          font-weight: 500;
        }


        .hw-benefit-icon {
          color: #d9ad42;
          font-size: 16px;
        }


        /* =========================================================
           SIDE CONTENT
        ========================================================= */

        .hw-side-content {
          width: 90px;
          margin-right: 0;

          display: flex;
          flex-direction: column;
          align-items: flex-start;

          color:
            rgba(255,255,255,.72);

          font-size: 8px;
          font-weight: 500;
          line-height: 1.55;
          letter-spacing: 1px;
        }


        .hw-side-a {
          color: #d9ad42;

          font-family:
            "Playfair Display",
            Georgia,
            serif;

          font-size: 14px;
        }


        .hw-side-line {
          width: 28px;
          height: 1px;
          margin-top: 6px;
          background: #d9ad42;
        }


        /* =========================================================
           FEATURES
        ========================================================= */

        .hw-features {
          display: none;
        }


        .hw-feature {
          min-width: 0;

          display: flex;
          align-items: center;

          gap: 9px;
          padding: 0 14px;
        }


        .hw-feature-icon {
          width: 36px;
          height: 36px;
          min-width: 36px;

          display: flex;
          align-items: center;
          justify-content: center;

          color: #d9ad42;

          border:
            1px solid
            rgba(217,173,66,.80);

          border-radius: 50%;

          background:
            rgba(0,0,0,.20);
        }


        .hw-feature-info {
          min-width: 0;
        }


        .hw-feature-info h4 {
          margin: 0 0 3px;
          color: #fff;

          font-size: 12px;
          font-weight: 700;
          line-height: 1.2;
          white-space: nowrap;
        }


        .hw-feature-info p {
          margin: 0;

          color:
            rgba(255,255,255,.56);

          font-size: 10px;
          line-height: 1.35;
          white-space: nowrap;
        }


        .hw-feature-divider {
          width: 1px;
          height: 34px;

          background:
            rgba(255,255,255,.18);
        }


        /* =========================================================
           ARROWS
        ========================================================= */

        .hw-arrow {
          position: absolute;
          z-index: 20;

          top: 50%;

          width: 38px;
          height: 38px;

          padding: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          transform:
            translateY(-50%);

          border:
            1px solid
            rgba(255,255,255,.35);

          border-radius: 50%;

          background:
            rgba(0,0,0,.28);

          color: #fff;

          font-size: 30px;

          cursor: pointer;

          transition: .25s ease;
        }


        .hw-arrow:hover {
          color: #111;
          background: #d9ad42;
          border-color: #d9ad42;
        }


        .hw-arrow-left {
          left: 13px;
        }


        .hw-arrow-right {
          right: 13px;
        }


        /* =========================================================
           DOTS
        ========================================================= */

        .hw-dots {
          position: absolute;
          z-index: 20;

          left: 50%;
          bottom: 80px;

          transform:
            translateX(-50%);

          display: flex;
          align-items: center;

          gap: 5px;
        }


        .hw-dot {
          width: 6px;
          height: 6px;

          padding: 0;

          border: none;
          border-radius: 20px;

          background:
            rgba(255,255,255,.55);

          cursor: pointer;
        }


        .hw-dot-active {
          width: 21px;
          background: #d9ad42;
        }


        /* =========================================================
           LARGE DESKTOP
        ========================================================= */

        @media (min-width: 1400px) {

          .hw-hero {
            height: 680px;
          }

          .hw-title {
            font-size: 64px;
          }

          .hw-description {
            font-size: 13px;
          }

          .hw-feature-info h4 {
            font-size: 10px;
          }

          .hw-feature-info p {
            font-size: 7px;
          }
        }


        /* =========================================================
           TABLET
        ========================================================= */

        @media (max-width: 1100px) {

          .hw-hero-content {
            width: calc(100% - 80px);
          }

          .hw-features {
            width: calc(100% - 80px);
          }

          .hw-title {
            font-size: 48px;
          }

          .hw-feature {
            padding: 0 7px;
          }

          .hw-feature-icon {
            width: 31px;
            height: 31px;
            min-width: 31px;
          }

          .hw-feature-info h4 {
            font-size: 8px;
          }

          .hw-feature-info p {
            font-size: 5.5px;
          }
        }


        /* =========================================================
           MOBILE
           IMAGE ONLY
        ========================================================= */

        @media (max-width: 768px) {

          .hw-hero-content {
            width: 100%;
            margin: 0;
          }


          .hw-features {
            width: 100%;
            left: 0;
            transform: none;
          }


          /* =====================================================
             MOBILE HERO
             LEFT + RIGHT 10PX GAP
             ===================================================== */

          .hw-home-hero > .hw-hero,
          .hw-hero {
            position: relative !important;

            width: calc(100% - 20px) !important;
            max-width: calc(100% - 20px) !important;

            height: 205px !important;
            min-height: 205px !important;

            margin-top: 0 !important;
            margin-right: 10px !important;
            margin-bottom: 0 !important;
            margin-left: 10px !important;

            padding: 0 !important;

            overflow: hidden !important;

            border-radius: 12px !important;

            background: #111;
          }


          /* =====================================================
             SLIDER
          ===================================================== */

          .hw-home-hero > .hw-hero .hw-slides,
          .hw-hero .hw-slides {

            position: absolute !important;

            top: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            left: 0 !important;

            width: 100% !important;
            height: 205px !important;

            overflow: hidden !important;

            border-radius: 12px !important;
          }


          /* =====================================================
             SLIDE
          ===================================================== */

          .hw-home-hero > .hw-hero .hw-slide,
          .hw-hero .hw-slide {

            position: absolute !important;

            top: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            left: 0 !important;

            width: 100% !important;
            height: 205px !important;

            overflow: hidden !important;

            border-radius: 12px !important;

            opacity: 0;

            transform: scale(1.02);

            transition:
              opacity .8s ease,
              transform 5s ease;
          }


          .hw-home-hero > .hw-hero .hw-slide-active,
          .hw-hero .hw-slide-active {
            opacity: 1;
            transform: scale(1);
          }


          /* =====================================================
             IMAGE
          ===================================================== */

          .hw-home-hero > .hw-hero .hw-slide img,
          .hw-hero .hw-slide img {

            width: 100% !important;
            height: 205px !important;

            min-width: 100% !important;
            max-width: 100% !important;

            display: block !important;

            object-fit: cover !important;
            object-position: center !important;

            border-radius: 12px !important;
          }


          /* =====================================================
             IMAGE OVERLAY
          ===================================================== */

          .hw-home-hero > .hw-hero .hw-image-overlay,
          .hw-hero .hw-image-overlay {

            position: absolute;

            inset: 0;

            background:
              linear-gradient(
                180deg,
                rgba(0,0,0,.02),
                rgba(0,0,0,.12)
              ) !important;

            border-radius: 12px !important;
          }


          /* =====================================================
             HIDE DESKTOP CONTENT
          ===================================================== */

          .hw-hero-content {
            display: none !important;
          }


          /* =====================================================
             HIDE FEATURES
          ===================================================== */

          .hw-features {
            display: none !important;
          }


          /* =====================================================
             HIDE ARROWS
          ===================================================== */

          .hw-arrow {
            display: none !important;
          }


          /* =====================================================
             HIDE DOTS
          ===================================================== */

          .hw-dots {
            display: none !important;
          }
        }


        /* =========================================================
           SMALL MOBILE
        ========================================================= */

        @media (max-width: 480px) {

          .hw-home-hero > .hw-hero,
          .hw-hero {

            width: calc(100% - 20px) !important;
            max-width: calc(100% - 20px) !important;

            height: 200px !important;
            min-height: 200px !important;

            margin-top: 0 !important;
            margin-right: 10px !important;
            margin-bottom: 0 !important;
            margin-left: 10px !important;

            padding: 0 !important;

            border-radius: 12px !important;

            overflow: hidden !important;
          }


          .hw-home-hero > .hw-hero .hw-slides,
          .hw-hero .hw-slides {

            width: 100% !important;
            height: 200px !important;

            border-radius: 12px !important;
            overflow: hidden !important;
          }


          .hw-home-hero > .hw-hero .hw-slide,
          .hw-hero .hw-slide {

            width: 100% !important;
            height: 200px !important;

            border-radius: 12px !important;
            overflow: hidden !important;
          }


          .hw-home-hero > .hw-hero .hw-slide img,
          .hw-hero .hw-slide img {

            width: 100% !important;
            height: 200px !important;

            border-radius: 12px !important;

            object-fit: cover !important;
            object-position: center !important;
          }


          .hw-home-hero > .hw-hero .hw-image-overlay,
          .hw-hero .hw-image-overlay {
            border-radius: 12px !important;
          }
        }


        /* =========================================================
           FINAL FORCE FIX
           This rule specifically overrides any parent stylesheet
        ========================================================= */

        @media (max-width: 768px) {

          .hw-home-hero > .hw-hero {
            width: calc(100% - 20px) !important;
            max-width: calc(100% - 20px) !important;
            margin-top:10px !important;
            margin-left: 20px !important;
            margin-right: 20px !important;

            border-radius: 12px !important;
            overflow: hidden !important;
          }

        }


        @media (max-width: 480px) {

          .hw-home-hero > .hw-hero {
            width: calc(100% - 30px) !important;
            max-width: calc(100% - 30px) !important;

            margin-left: 15px !important;
            margin-right: 15px !important;

            border-radius: 12px !important;
            overflow: hidden !important;
          }

        }

      
        /* only the visible slide receives clicks (faded ones sit on top) */
        .hw-hero .hw-slide { pointer-events: none; }
        .hw-hero .hw-slide.hw-slide-active { pointer-events: auto; z-index: 1; }
      `})]})}function Uy(){const e=zt(),[t,r]=k.useState(""),[i,s]=k.useState(""),[a,o]=k.useState(""),[l,c]=k.useState(""),[d,u]=k.useState(""),f=[{name:"New Launch",value:"new-launch",param:"status",icon:()=>n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:n.jsx("path",{d:"M13 2 4 14h7l-1 8 9-12h-7z"})}),hot:!0},{name:"Apartment",value:"Apartment",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M4 21V5.5L12 2l8 3.5V21",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),n.jsx("path",{d:"M8 21v-5h8v5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"}),n.jsx("path",{d:"M8 8h2M14 8h2M8 11h2M14 11h2",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})},{name:"Branded",value:"Branded",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M12 3l2.2 5.3L20 10l-5.8 1.7L12 17l-2.2-5.3L4 10l5.8-1.7L12 3Z",stroke:"currentColor",strokeWidth:"1.7",strokeLinejoin:"round"}),n.jsx("path",{d:"M19 16v5M16.5 18.5h5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})},{name:"Luxury",value:"Luxury",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M3 12l9-8 9 8-9 8-9-8Z",stroke:"currentColor",strokeWidth:"1.8",strokeLinejoin:"round"}),n.jsx("path",{d:"M7 12h10",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})},{name:"Commercial",value:"Commercial",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M4 21V4h16v17",stroke:"currentColor",strokeWidth:"1.8",strokeLinejoin:"round"}),n.jsx("path",{d:"M8 8h2M14 8h2M8 12h2M14 12h2M8 16h2M14 16h2",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),n.jsx("path",{d:"M10 21v-3h4v3",stroke:"currentColor",strokeWidth:"1.6"})]})},{name:"Plots",value:"Plots",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M4 19l5-12 5 3 6-5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),n.jsx("path",{d:"M4 19h16",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"}),n.jsx("path",{d:"M9 7l-1-3M14 10l2-3",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})},{name:"Villa",value:"Villa",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M3 21h18",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"}),n.jsx("path",{d:"M5 21V10l7-6 7 6v11",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),n.jsx("path",{d:"M9 21v-5h6v5",stroke:"currentColor",strokeWidth:"1.6"}),n.jsx("path",{d:"M8 12h1M15 12h1",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}],x=()=>{const j=new URLSearchParams,A=i||t;d&&j.set("city",d),a.trim()&&j.set("location",a.trim()),A&&j.set("type",A),l&&j.set("budget",l),e(`/search?${j.toString()}`)},v=j=>{r(j.value);const A=new URLSearchParams;d&&A.set("city",d),A.set(j.param||"type",j.value),e(`/search?${A.toString()}`)};return n.jsxs("section",{className:"hw-search-section",children:[n.jsxs("div",{className:"hw-search-container",children:[n.jsxs("div",{className:"hw-search-tabs",children:[n.jsxs("label",{className:"hw-search-tab hw-search-city active",children:[n.jsx("span",{className:"hw-tab-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[n.jsx("path",{d:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]})}),n.jsxs("select",{value:d,onChange:j=>u(j.target.value),"aria-label":"City",children:[n.jsx("option",{value:"",children:"All Cities"}),on.map(j=>n.jsx("option",{value:j,children:j},j))]})]}),f.map(j=>{const A=j.icon;return n.jsxs("button",{type:"button",className:`hw-search-tab${t===j.value?" active":""}${j.hot?" hw-tab-hot":""}`,onClick:()=>v(j),children:[n.jsx("span",{className:"hw-tab-icon",children:n.jsx(A,{})}),n.jsx("span",{className:"hw-tab-text",children:j.name})]},j.value)})]}),n.jsxs("div",{className:"hw-search-fields",children:[n.jsxs("div",{className:"hw-search-field hw-location-field",children:[n.jsx("span",{className:"hw-search-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("circle",{cx:"11",cy:"11",r:"7"}),n.jsx("path",{d:"M20 20l-4-4"})]})}),n.jsx("input",{type:"text",value:a,onChange:j=>o(j.target.value),placeholder:"Search city, locality or project..."})]}),n.jsxs("div",{className:"hw-search-field hw-budget-field",children:[n.jsx("span",{className:"hw-search-icon hw-rupee",children:"₹"}),n.jsxs("select",{value:l,onChange:j=>c(j.target.value),children:[n.jsx("option",{value:"",children:"Budget"}),La.map(j=>n.jsx("option",{value:j.value,children:j.label},j.value))]}),n.jsx("span",{className:"hw-select-arrow",children:"↓"})]}),n.jsxs("div",{className:"hw-search-field hw-type-field",children:[n.jsx("span",{className:"hw-search-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("rect",{x:"4",y:"4",width:"16",height:"16",rx:"1"}),n.jsx("path",{d:"M8 8h8"}),n.jsx("path",{d:"M8 12h8"}),n.jsx("path",{d:"M8 16h5"})]})}),n.jsxs("select",{value:i,onChange:j=>s(j.target.value),children:[n.jsx("option",{value:"",children:"Property Type"}),$y.map(j=>n.jsx("option",{value:j.value,children:j.label},j.value))]}),n.jsx("span",{className:"hw-select-arrow",children:"↓"})]}),n.jsxs("button",{type:"button",className:"hw-search-button",onClick:x,children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("circle",{cx:"11",cy:"11",r:"7"}),n.jsx("path",{d:"M20 20l-4-4"})]}),n.jsx("span",{children:"Search Properties"})]})]})]}),n.jsx("style",{children:`

        @import url(
          'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap'
        );

        /* =====================================================
           BASE
        ===================================================== */

        .hw-search-section {
          position: relative;
          z-index: 60;
          width: 100%;
          font-family: "Manrope", Arial, sans-serif;
          box-sizing: border-box;
        }

        .hw-search-section *,
        .hw-search-section *::before,
        .hw-search-section *::after {
          box-sizing: border-box;
        }


        /* =====================================================
           DESKTOP CONTAINER
        ===================================================== */

        .hw-search-container {
          width: calc(100% - 80px);
          max-width: 850px;
          height: 160px;

          margin: 0 auto;
          padding-top: 20px;

          overflow: hidden;

          border: 1px solid rgba(216,170,66,.42);
          border-radius: 12px;

          background: #fff;

          box-shadow:
            0 10px 28px rgba(17,24,39,.07);
        }


        /* =====================================================
           DESKTOP TABS
        ===================================================== */

        .hw-search-tabs {
          width: 100%;

          display: flex;
          align-items: center;

          gap: 3px;

          min-height: 55px;

          padding: 7px 10px;

          overflow-x: auto;
          overflow-y: hidden;

          scrollbar-width: none;

          border-bottom: 1px solid #eee8d8;
        }

        .hw-search-tabs::-webkit-scrollbar {
          display: none;
        }


        .hw-search-city { position: relative; cursor: pointer; }
        .hw-search-city select {
          appearance: none; -webkit-appearance: none; border: none; background: transparent; outline: none;
          font: inherit; color: inherit; cursor: pointer; padding-right: 16px;
          background-image: linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(135deg, currentColor 50%, transparent 50%);
          background-position: right 4px center, right 0 center; background-size: 4px 4px, 4px 4px; background-repeat: no-repeat;
        }
        .hw-search-city select option { color: #111; }
        /* phones shrink tabs to icons — keep the city name readable */
        .hw-search-tabs .hw-search-tab.hw-search-city { flex: 0 0 auto !important; width: auto !important; min-width: 0 !important; padding: 0 12px !important; }
        .hw-search-tabs .hw-search-tab.hw-search-city .hw-tab-icon { display: inline-flex !important; }

        .hw-search-tab {
          height: 39px;

          flex: 0 0 auto;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 7px;

          padding: 0 17px;

          border: 1px solid #f6d36b;
          border-radius: 7px;

          background: transparent;

          color: rgba(17,17,17,.72);

          font-family: inherit;
          font-size: 11px;
          font-weight: 600;

          line-height: 1;

          white-space: nowrap;

          cursor: pointer;

          transition: all .2s ease;
        }

        .hw-search-tab:hover {
          color: #050505;
          background: #faf9f5;
        }

        .hw-search-tab.active {
          color: #fff;
          background: #b9943a;
          font-weight: 800;
        }


        /* =====================================================
           PREMIUM ICONS
        ===================================================== */

        .hw-tab-icon {
          width: 20px;
          height: 20px;

          min-width: 20px;
          min-height: 20px;

          display: flex;
          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          color: #d9ad42;

          line-height: 0;
        }

        .hw-tab-icon svg {
          width: 18px;
          height: 18px;

          display: block;

          stroke: currentColor;
        }

        .hw-search-tab.active .hw-tab-icon {
          color: #fff;
        }

        .hw-tab-text {
          display: block;
          white-space: nowrap;
          line-height: 1.05;
        }


        /* =====================================================
           SEARCH FIELDS DESKTOP
        ===================================================== */

        .hw-search-fields {
          display: grid;

          grid-template-columns:
            1.45fr
            .90fr
            .95fr
            1fr;

          gap: 10px;

          padding: 10px;
        }

        .hw-search-field {
          position: relative;

          height: 46px;

          display: flex;
          align-items: center;

          gap: 9px;

          padding: 0 13px;

          border: 1px solid rgba(216,170,66,.70);
          border-radius: 7px;

          background: #fff;

          color: rgba(12,12,12,.82);
        }

        .hw-search-field:focus-within {
          border-color: rgba(185,148,58,.95);
        }

        .hw-search-icon {
          width: 19px;
          height: 19px;

          min-width: 19px;

          display: flex;
          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          color: #d9ad42;

          font-size: 16px;
          font-weight: 700;
        }

        .hw-search-icon svg {
          width: 17px;
          height: 17px;

          display: block;
        }

        .hw-search-field input,
        .hw-search-field select {
          width: 100%;
          height: 100%;

          min-width: 0;

          border: none;
          outline: none;

          background: transparent;

          color: rgba(8,8,8,.88);

          font-family: inherit;

          font-size: 11px;
          font-weight: 500;
        }

        .hw-search-field input::placeholder {
          color: rgba(12,12,12,.58);
        }

        .hw-search-field select {
          appearance: none;
          -webkit-appearance: none;

          padding-right: 22px;

          cursor: pointer;
        }

        .hw-search-field select option {
          background: #111;
          color: #fff;
        }

        .hw-select-arrow {
          position: absolute;

          right: 12px;
          top: 50%;

          transform: translateY(-50%);

          color: #d9ad42;

          font-size: 13px;

          pointer-events: none;
        }


        /* =====================================================
           DESKTOP SEARCH BUTTON
        ===================================================== */

        .hw-search-button {
          height: 46px;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 8px;

          padding: 0 22px;

          border: none;
          border-radius: 7px;

          background: #b9943a;

          color: #fff;

          font-family: inherit;

          font-size: 11px;
          font-weight: 800;

          white-space: nowrap;

          cursor: pointer;

          transition: all .2s ease;
        }

        .hw-search-button:hover {
          transform: translateY(-1px);

          box-shadow:
            0 6px 20px rgba(185,148,58,.22);
        }

        .hw-search-button svg {
          width: 17px;
          height: 17px;

          flex-shrink: 0;
        }


        /* =====================================================
           TABLET
        ===================================================== */

        @media (max-width: 1200px) and (min-width: 901px) {

          .hw-search-container {
            width: calc(100% - 48px);
            max-width: 1100px;
          }

        }


        @media (max-width: 900px) and (min-width: 769px) {

          .hw-search-fields {
            grid-template-columns: 1fr 1fr;
          }

          .hw-search-button {
            grid-column: span 2;
          }

        }


        /* =====================================================
           MOBILE
        ===================================================== */

        @media (max-width: 768px) {

          .hw-search-section {
            width: 100%;

            padding:
              5px
              16px
              8px;

            margin: 0;

            background: #fff;
          }


          /* CONTAINER */

          .hw-search-container {
            width: 100%;
            max-width: none;

            height: auto;

            margin: 0;
            padding: 0;

            overflow: visible;

            border: none !important;
            border-radius: 0 !important;

            background: #fff !important;

            box-shadow: none !important;
          }


          /* ===================================================
             MOBILE TABS
          =================================================== */

          .hw-search-tabs {
            width: 100%;

            height: 54px;
            min-height: 54px;

            display: flex;
            align-items: center;

            gap: 1px;

            padding: 0;
            margin: 0;

            overflow-x: auto;
            overflow-y: hidden;

            border: none !important;

            scrollbar-width: none;

            -webkit-overflow-scrolling: touch;
          }

          .hw-search-tabs::-webkit-scrollbar {
            display: none;
          }


          /* ===================================================
             MOBILE TAB
          =================================================== */

          .hw-search-tab {
            flex: 0 0 52px;

            width: 52px;
            min-width: 52px;

            height: 50px;
            min-height: 50px;

            padding: 2px 1px;

            margin: 0;

            display: flex;
            flex-direction: column;

            align-items: center;
            justify-content: center;

            gap: 4px;

            border: none !important;
            border-radius: 7px;

            background: transparent;

            color: #666;

            font-family:
              "Manrope",
              Arial,
              sans-serif;

            font-size: 12px;

            font-weight: 600;

            line-height: 1;

            white-space: nowrap;
          }


          .hw-search-tab.active {
            color: #d4af37 !important;

            background: transparent !important;

            font-weight: 800;
          }


          /* ===================================================
             BIG MOBILE ICON
          =================================================== */

          .hw-tab-icon {
            width: 26px !important;
            height: 26px !important;

            min-width: 26px !important;
            min-height: 26px !important;

            display: flex !important;

            align-items: center !important;
            justify-content: center !important;

            flex-shrink: 0 !important;

            color: #888 !important;
          }


          .hw-tab-icon svg {
            width: 22px !important;
            height: 22px !important;

            display: block !important;
          }


          .hw-search-tab.active .hw-tab-icon {
            color: #d4af37 !important;
          }


          /* ===================================================
             MOBILE TEXT
          =================================================== */

          .hw-tab-text {
            display: block !important;

            width: 100% !important;

            font-size: 12px !important;

            font-weight: 600 !important;

            line-height: 1 !important;

            text-align: center !important;

            white-space: nowrap !important;
          }


          .hw-search-tab.active .hw-tab-text {
            font-weight: 700 !important;
          }


          /* ===================================================
             MOBILE SEARCH ROW
          =================================================== */

          .hw-search-fields {
            width: 100%;

            display: grid !important;

            grid-template-columns:
              minmax(0, 1fr)
              38px !important;

            gap: 6px;

            height: 35px;

            margin:
              5px
              0
              0;

            padding: 0;
          }


          /* LOCATION */

          .hw-location-field {
            width: 100% !important;

            height: 35px !important;
            min-height: 35px !important;

            margin: 0 !important;

            padding:
              0
              9px !important;

            display: flex !important;

            align-items: center !important;

            gap: 7px !important;

            border:
              1px solid
              #dedede !important;

            border-radius: 5px !important;

            background: #fff !important;

            box-shadow: none !important;
          }


          /* HIDE BUDGET */

          .hw-budget-field {
            display: none !important;
          }


          /* HIDE PROPERTY TYPE */

          .hw-type-field {
            display: none !important;
          }


          /* SEARCH ICON */

          .hw-location-field .hw-search-icon {
            width: 15px !important;
            height: 15px !important;

            min-width: 15px !important;

            color: #d4af37 !important;
          }


          .hw-location-field
          .hw-search-icon svg {
            width: 13px !important;
            height: 13px !important;
          }


          /* INPUT */

          .hw-location-field input {
            width: 100% !important;

            height: 100% !important;

            min-width: 0 !important;

            padding: 0 !important;
            margin: 0 !important;

            border: none !important;
            outline: none !important;

            background: transparent !important;

            font-family:
              "Manrope",
              Arial,
              sans-serif !important;

            font-size: 9px !important;

            font-weight: 500 !important;

            color: #333 !important;
          }


          .hw-location-field
          input::placeholder {
            color: #999 !important;
            opacity: 1 !important;
          }


          /* ===================================================
             MOBILE SEARCH BUTTON
          =================================================== */

          .hw-search-button {
            width: 38px !important;

            height: 35px !important;

            min-width: 38px !important;
            min-height: 35px !important;

            padding: 0 !important;
            margin: 0 !important;

            display: flex !important;

            align-items: center !important;
            justify-content: center !important;

            gap: 0 !important;

            border: none !important;

            border-radius: 5px !important;

            background: #b9943a !important;

            color: #fff !important;

            font-size: 0 !important;

            box-shadow: none !important;

            transform: none !important;
          }


          .hw-search-button span {
            display: none !important;
          }


          .hw-search-button svg {
            width: 15px !important;
            height: 15px !important;
          }

        }


        /* =====================================================
           SMALL MOBILE
        ===================================================== */

        @media (max-width: 480px) {

          .hw-search-section {
            padding:
              5px
              16px
              7px;
          }


          .hw-search-tabs {
            height: 54px;
            min-height: 54px;
          }


          .hw-search-tab {
            flex-basis: 52px;

            width: 52px;
            min-width: 52px;

            height: 50px;

            font-size: 8px;
          }


          .hw-tab-icon {
            width: 26px !important;
            height: 26px !important;

            min-width: 26px !important;
            min-height: 26px !important;
          }


          .hw-tab-icon svg {
            width: 22px !important;
            height: 22px !important;
          }


          .hw-tab-text {
            font-size: 8px !important;
          }


          .hw-search-fields {
            grid-template-columns:
              minmax(0, 1fr)
              38px !important;

            gap: 5px;

            height: 35px;

            padding: 0;
          }


          .hw-location-field {
            height: 35px !important;
          }


          .hw-search-button {
            width: 38px !important;
            height: 35px !important;
          }

        }


        /* =====================================================
           VERY SMALL PHONES
        ===================================================== */

        @media (max-width: 360px) {

          .hw-search-section {
            padding-left: 12px;
            padding-right: 12px;
          }


          .hw-search-tab {
            flex-basis: 49px;

            width: 49px;
            min-width: 49px;
          }


          .hw-tab-icon {
            width: 24px !important;
            height: 24px !important;

            min-width: 24px !important;
            min-height: 24px !important;
          }


          .hw-tab-icon svg {
            width: 20px !important;
            height: 20px !important;
          }


          .hw-tab-text {
            font-size: 7.5px !important;
          }

        }

      `})]})}const Gv=(e="")=>String(e).toLowerCase().normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,90).replace(/-$/,""),Kv=(e="")=>String(e).toLowerCase().normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").replace(/[^a-z0-9]+/g,"-").replace(/^-+/,"").slice(0,90),Pe=e=>e!=null&&e.slug?`/${encodeURIComponent(e.slug)}`:`/property/${encodeURIComponent((e==null?void 0:e.id)||"")}`,Ll=(e,t=[])=>{const r=/^\/property\/([^/?#]+)(.*)$/.exec(String(e||""));if(!r)return e;const i=decodeURIComponent(r[1]),s=t.find(a=>a.slug===i||a.id===i||(a.oldSlugs||[]).includes(i));return s!=null&&s.slug?`${Pe(s)}${r[2]}`:e},ln=e=>`/${encodeURIComponent(typeof e=="string"?e:(e==null?void 0:e.slug)||"")}`,Wy={},Ia=Wy,ut=(Ia.VITE_CONTACT_EMAIL||"mayadharestate@yahoo.com").trim(),jm=(Ia.VITE_CONTACT_PHONE||"8725-06-07-08").trim(),Il="tel:+91"+jm.replace(/\D/g,"").slice(-10),km=(Ia.VITE_WHATSAPP_PHONE||"8728-06-07-08").trim(),$r="91"+km.replace(/\D/g,"").slice(-10),_l="https://wa.me/"+$r,_a=(Ia.VITE_OFFICE_ADDRESS||"G/F, Opp. Vishal Mega Mart, Kharar - Landran Road, Kharar, Punjab").trim();function Hy({p:e,featured:t=!1}){return n.jsxs("div",{className:"card-hover",style:{background:"#fff",borderRadius:14,overflow:"hidden",border:"1px solid #eee",display:"flex",flexDirection:"column",position:"relative"},children:[n.jsxs(B,{to:Pe(e),style:{position:"relative",display:"block",overflow:"hidden",aspectRatio:"3 / 2"},children:[n.jsx("img",{src:e.image,alt:e.title,style:{width:"100%",height:"100%",objectFit:"fill",transition:"transform .5s"},className:"card-img"}),n.jsxs("div",{style:{position:"absolute",top:10,left:10,display:"flex",gap:6},children:[e.rera&&n.jsx("span",{style:{background:"#16a34a",color:"#fff",fontSize:10,fontWeight:800,letterSpacing:.5,padding:"4px 8px",borderRadius:6,display:"flex",alignItems:"center",gap:4},children:"✓ RERA"}),e.tag&&!t&&n.jsx("span",{style:{background:e.tag==="Founder Choice"?"#111":"#d8232a",color:"#fff",fontSize:10,fontWeight:700,padding:"4px 8px",borderRadius:6},children:e.tag})]}),t&&n.jsx("div",{style:{position:"absolute",top:10,left:10,background:"#ffcc00",color:"#111",fontSize:10,fontWeight:800,padding:"4px 8px",borderRadius:6,letterSpacing:.4},children:"★ Founder Choice"}),n.jsxs("div",{style:{position:"absolute",bottom:10,right:10,background:"rgba(0,0,0,.7)",color:"#fff",fontSize:11,fontWeight:600,padding:"4px 8px",borderRadius:20,backdropFilter:"blur(6px)"},children:[e.bhk," • ",e.type]})]}),n.jsxs("div",{style:{padding:"14px 14px 12px",flex:1,display:"flex",flexDirection:"column"},children:[n.jsx(B,{to:Pe(e),style:{fontWeight:700,fontSize:15,lineHeight:1.25,color:"#111",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden",minHeight:38},children:e.title}),n.jsx("div",{style:{fontWeight:800,fontSize:15,color:"#B9943A",marginTop:6},children:e.priceRange||e.price}),n.jsxs("div",{style:{fontSize:12,color:"#6b7280",marginTop:4,display:"flex",gap:4,alignItems:"center"},children:[n.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"#9ca3af",strokeWidth:"2",children:[n.jsx("path",{d:"M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"}),n.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),n.jsx("span",{style:{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:e.location})]}),n.jsxs("div",{style:{display:"flex",gap:8,marginTop:12},children:[n.jsx("a",{href:`https://wa.me/${$r}?text=Hi, I am interested in ${encodeURIComponent(e.title)}`,target:"_blank",rel:"noreferrer",style:{flex:1,height:34,display:"grid",placeItems:"center",background:"#25D366",color:"#fff",borderRadius:8,fontWeight:700,fontSize:12,gap:6},children:n.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6},children:[n.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"#fff",children:n.jsx("path",{d:"M19.1 4.9C16.9 2.7 13.9 1.5 10.8 1.5 4.9 1.5 .2 6.2 .2 12c0 1.9.5 3.7 1.4 5.3L0 24l6.9-1.8c1.5.8 3.2 1.2 4.9 1.2 5.9 0 10.6-4.7 10.6-10.6 0-2.8-1.1-5.5-3.3-7.9zm-8.3 15.6c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-4.1 1.1 1.1-4-.2-.3c-.9-1.4-1.4-3-1.4-4.7 0-4.8 3.9-8.7 8.7-8.7 2.3 0 4.5.9 6.1 2.5 1.6 1.6 2.5 3.8 2.5 6.1 0 4.8-3.9 8.7-8.7 8.7z"})}),"WhatsApp"]})}),n.jsx(B,{to:Pe(e),style:{flex:1,height:34,display:"grid",placeItems:"center",background:"#0A0A0A",color:"#D4AF37",border:"1px solid #D4AF37",borderRadius:8,fontWeight:700,fontSize:12},children:"View Details"})]})]}),n.jsx("style",{children:`
        .card-hover:hover .card-img{ transform: scale(1.05); }
      `})]})}const Vy=[{key:"recommended",label:"Our Top Properties",eyebrow:"",heading:"Our Top Properties",highlight:"Our Top",description:"Premium properties chosen by Mayadhar Estate: built for luxury living, selected for lasting value.",noEyebrow:!0},{key:"trending",label:"Trending Properties",eyebrow:"MAYADHAR ESTATE",heading:"Trending Properties in Chandigarh",highlight:"Chandigarh",description:"Discover new launch and ready-to-move projects in Chandigarh's top locations, across Mohali, Panchkula, Zirakpur and New Chandigarh."},{key:"newlaunch",label:"New Launch",eyebrow:"MAYADHAR ESTATE",heading:"Newly Launched Properties in Chandigarh",highlight:"Chandigarh",description:"Book early in Chandigarh's latest projects and get the best choice of units at launch prices."},{key:"prime",label:"Prime Locations",eyebrow:"MAYADHAR ESTATE",heading:"Explore Chandigarh by Location",highlight:"Location",description:"Pick your preferred locality and browse verified projects that match your lifestyle and budget."},{key:"budget",label:"Browse by Budget",eyebrow:"MAYADHAR ESTATE",heading:"Browse by Budget",highlight:"Budget",description:"Pick a price range and see matching projects in Chandigarh."},{key:"branded",label:"Branded Residences",eyebrow:"MAYADHAR ESTATE",heading:"Branded Residences in India",highlight:"India",description:"Explore premium branded residences and landmark projects"},{key:"luxury",label:"Luxury Residences",eyebrow:"MAYADHAR ESTATE",heading:"India's Finest Luxury Residences",highlight:"Luxury Residences",description:"A curated collection of landmark homes with expansive layouts, world-class amenities and prime locations."},{key:"upcoming",label:"Upcoming Launches",eyebrow:"MAYADHAR ESTATE",heading:"Upcoming Launches in Chandigarh",highlight:"Chandigarh",description:"Be among the first to explore Chandigarh's newest upcoming residences"},{key:"bhk",label:"Which BHK",eyebrow:"MAYADHAR ESTATE",heading:"Which BHK Is Right for You?",highlight:"",description:"Choose a size and see matching homes in Chandigarh."},{key:"festival",label:"Festival Offers",eyebrow:"MAYADHAR ESTATE",heading:"Festive Season Home Offers 2026",highlight:"2026",description:"Celebrate with a new address. Exclusive festive deals on Chandigarh's finest residences, available for a limited time."},{key:"sco",label:"SCO Plots",eyebrow:"SCO PROJECTS",heading:"SCO Plots in Chandigarh",highlight:"Chandigarh",description:"Own your commercial address. Handpicked shop-cum-office plots ."},{key:"commercial",label:"Commercial Projects",eyebrow:"COMMERCIAL PROJECTS",heading:"Commercial Projects in Chandigarh",highlight:"Chandigarh",description:"Retail, office and high-street commercial spaces in Chandigarh"},{key:"testimonials",label:"Customer Testimonials",eyebrow:"REAL STORIES, REAL HOMES",heading:"Customer Testimonials",highlight:"",description:"Hear from our happy homeowners who found their dream properties with us."},{key:"trust",label:"Why Buyers Trust Us",eyebrow:"MAYADHAR ESTATE",heading:"Why Buyers Trust Mayadhar Estate",highlight:"",description:"We verify every property, get you the builder's price and stay with you until the keys are in your hand."}],fs=e=>typeof e=="string"?e.replace(/(mayadhar estate)/gi,t=>t===t.toUpperCase()?"MAYADHAR ESTATE":"Mayadhar Estate"):e;function Sm(e=[]){const t=Object.fromEntries((Array.isArray(e)?e:[]).map(r=>[r.key,{...r,eyebrow:fs(r.eyebrow),heading:fs(r.heading),highlight:fs(r.highlight),description:fs(r.description)}]));return Object.fromEntries(Vy.map(r=>{var o,l,c,d,u,h;const i=t[r.key]||{};let s=((o=i.heading)==null?void 0:o.trim())||r.heading,a=(l=i.heading)!=null&&l.trim()?((c=i.highlight)==null?void 0:c.trim())||"":((d=i.highlight)==null?void 0:d.trim())||r.highlight;if(a){const m=s.toLowerCase().indexOf(a.toLowerCase());m>=0?a=s.slice(m,m+a.length):s=`${s} ${a}`}return[r.key,{eyebrow:((u=i.eyebrow)==null?void 0:u.trim())||r.eyebrow,heading:s,highlight:a,description:((h=i.description)==null?void 0:h.trim())||r.description}]}))}const Kc=Sm();function tt({h:e,className:t,style:r}){if(!e)return null;const i=e.highlight?e.heading.indexOf(e.highlight):-1;return i<0?e.heading:n.jsxs(n.Fragment,{children:[e.heading.slice(0,i),n.jsx("span",{className:t,style:r,children:e.highlight}),e.heading.slice(i+e.highlight.length)]})}function qy({link:e,className:t,children:r}){const i=String(e||"").trim();return!i||i==="#"?n.jsx("div",{className:t,children:r}):/^https?:\/\//i.test(i)?n.jsx("a",{href:i,target:"_blank",rel:"noopener noreferrer",className:t,children:r}):n.jsx(B,{to:i.startsWith("/")?i:`/${i}`,className:t,children:r})}const Yy=e=>`https://wa.me/${$r}?text=${encodeURIComponent(`Hi, I am interested in ${e.title}. Please share more details.`)}`;function Gy({items:e=[],heading:t=Kc.recommended}){const r=k.useRef(null),i=(Array.isArray(e)?e:[]).filter(s=>(s==null?void 0:s.image)&&(s==null?void 0:s.title)).slice(0,4);return k.useEffect(()=>{const s=r.current;if(!s||i.length<2)return;let a=null;const o=()=>{clearInterval(a),a=setInterval(()=>{if(window.innerWidth>760)return;const l=s.querySelector(".hwr-card");if(!l)return;const c=l.getBoundingClientRect().width+12,d=s.scrollLeft>=s.scrollWidth-s.clientWidth-5;s.scrollTo({left:d?0:s.scrollLeft+c,behavior:"smooth"})},3500)};return o(),s.addEventListener("touchend",o,{passive:!0}),s.addEventListener("pointerup",o),()=>{clearInterval(a),s.removeEventListener("touchend",o),s.removeEventListener("pointerup",o)}},[i.length]),i.length?n.jsxs("section",{className:"hwr-section",children:[n.jsxs("div",{className:"hwr-head",children:[n.jsx("h2",{children:n.jsx(tt,{h:t,className:"hwr-brand"})}),n.jsx("span",{className:"hwr-bar","aria-hidden":"true"}),n.jsx("p",{children:t.description})]}),n.jsx("div",{className:"hwr-grid",ref:r,children:i.map(s=>n.jsxs("div",{className:"hwr-card",children:[n.jsxs(qy,{link:s.link,className:"hwr-card-link",children:[n.jsx("img",{src:s.image,alt:s.title,loading:"lazy"}),n.jsx("span",{className:"hwr-shade","aria-hidden":"true"}),s.badge&&s.badge.trim().toLowerCase()!=="founder choice"&&n.jsxs("span",{className:"hwr-badge",children:[n.jsx("i",{"aria-hidden":"true"}),s.badge]}),n.jsxs("span",{className:"hwr-info",children:[n.jsx("strong",{className:"hwr-name",children:s.title}),s.price&&n.jsx("span",{className:"hwr-price",children:s.price}),s.location&&n.jsxs("span",{className:"hwr-loc",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-hidden":"true",children:[n.jsx("path",{d:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.6"})]}),n.jsx("span",{children:s.location})]})]})]}),n.jsxs("a",{className:"hwr-wa",href:Yy(s),target:"_blank",rel:"noopener noreferrer",children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:n.jsx("path",{d:"M20.5 3.5A11.8 11.8 0 0 0 12 0C5.5 0 .1 5.3.1 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.6a11.9 11.9 0 0 0 5.7 1.5c6.6 0 11.9-5.4 11.9-11.9 0-3.2-1.2-6.2-3.4-8.5ZM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 1 1 8.3 4.6Zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2l-.9 1.2c-.2.2-.4.2-.7.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.7.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3Z"})}),"WhatsApp"]})]},s.id||s.title))}),n.jsx("style",{children:`
        .hwr-section {
          width: min(1480px, calc(100% - 40px));
          margin: 0 auto;
          padding: 54px 0 46px;
          font-family: "Manrope", "Inter", Arial, sans-serif;
        }

        .hwr-head { text-align: center; margin-bottom: 30px; }
        .hwr-head h2 {
          margin: 0;
          font-size: clamp(30px, 3.4vw, 50px);
          line-height: 1.1;
          font-weight: 800;
          letter-spacing: -1px;
          color: #111827;
        }
        .hwr-brand {
          background: linear-gradient(135deg, #E8C766 0%, #D4AF37 45%, #9A7418 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .hwr-bar {
          display: block;
          width: 168px;
          height: 8px;
          margin: 26px auto 22px;
          border-radius: 8px;
          background: linear-gradient(90deg, #9A7418, #D4AF37, #E8C766);
        }
        .hwr-head p {
          margin: 0;
          font-size: clamp(14px, 1.35vw, 20px);
          color: #6b7280;
        }

        .hwr-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 24px;
        }

        .hwr-card {
          position: relative;
          display: block;
          aspect-ratio: 458 / 448;
          border-radius: 20px;
          overflow: hidden;
          background: #1a1a1a;
          box-shadow: 0 10px 30px rgba(0,0,0,.12);
          color: #fff;
          text-decoration: none;
          isolation: isolate;
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .hwr-card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(0,0,0,.2); }
        .hwr-card-link {
          position: absolute;
          inset: 0;
          display: block;
          color: inherit;
          text-decoration: none;
          isolation: isolate;
        }
        .hwr-wa { display: none; }
        .hwr-card img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: fill;
          transition: transform .6s ease;
          z-index: -2;
        }
        .hwr-card:hover img { transform: scale(1.05); }
        .hwr-shade {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(to top, rgba(0,0,0,.88) 0%, rgba(0,0,0,.55) 28%, rgba(0,0,0,0) 55%);
        }

        .hwr-badge {
          position: absolute;
          top: 18px;
          left: 18px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 16px 7px 12px;
          border-radius: 30px;
          background: linear-gradient(135deg, #E8C766, #D4AF37 55%, #B8912A);
          color: #111;
          font-size: 12.5px;
          font-weight: 800;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          box-shadow: 0 6px 16px rgba(0,0,0,.25);
        }
        .hwr-badge i {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #111;
          box-shadow: 0 0 0 2px rgba(255,255,255,.55);
        }

        .hwr-info {
          position: absolute;
          left: 22px;
          right: 22px;
          bottom: 22px;
          display: grid;
          gap: 10px;
        }
        .hwr-name {
          font-size: clamp(17px, 1.45vw, 23px);
          line-height: 1.2;
          font-weight: 800;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          text-shadow: 0 2px 10px rgba(0,0,0,.4);
        }
        .hwr-price {
          font-size: clamp(16px, 1.3vw, 20px);
          font-weight: 800;
          color: #E8C766;
        }
        .hwr-loc {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 0;
          font-size: clamp(12.5px, 1vw, 15px);
          font-weight: 600;
          color: rgba(255,255,255,.95);
        }
        .hwr-loc svg { width: 16px; height: 16px; flex-shrink: 0; color: #E8C766; }
        .hwr-loc span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        @media (max-width: 1100px) {
          .hwr-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 760px) {
          .hwr-section { width: 100%; padding: 36px 0 30px; }
          .hwr-head { padding: 0 16px; margin-bottom: 22px; }
          .hwr-bar { width: 110px; height: 6px; margin: 16px auto 14px; }
          .hwr-grid {
            display: flex;
            gap: 14px;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            padding: 0 16px 6px;
            scrollbar-width: none;
          }
          .hwr-grid::-webkit-scrollbar { display: none; }
          .hwr-grid { gap: 12px; scroll-padding: 0 16px; }
          .hwr-card {
            flex: 0 0 calc((100% - 12px) / 2);
            scroll-snap-align: start;
            aspect-ratio: auto;
            display: flex;
            flex-direction: column;
            border-radius: 14px;
            background: #fff;
            border: 1px solid #ece7d8;
            box-shadow: 0 6px 18px rgba(0,0,0,.07);
            color: #0b0b0b;
          }
          .hwr-card:hover { transform: none; }
          .hwr-card-link { position: static; display: flex; flex-direction: column; flex: 1; }
          .hwr-card img {
            position: static;
            width: 100%;
            height: auto;
            aspect-ratio: 4 / 3.3;
            z-index: auto;
            border-radius: 14px 14px 0 0;
          }
          .hwr-shade { display: none; }
          .hwr-badge { top: 8px; left: 8px; font-size: 9px; letter-spacing: .6px; padding: 4px 8px 4px 6px; gap: 5px; }
          .hwr-badge i { width: 7px; height: 7px; }
          .hwr-info { position: static; padding: 10px 10px 4px; gap: 4px; }
          .hwr-name {
            color: #0b0b0b;
            font-size: 14px;
            line-height: 1.25;
            text-shadow: none;
            white-space: normal;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
          }
          .hwr-price { color: #9A7418; font-size: 14px; }
          .hwr-loc { color: #6b6450; font-size: 11.5px; gap: 4px; }
          .hwr-loc svg { width: 13px; height: 13px; color: #9A7418; }
          .hwr-wa {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            margin: 8px 10px 10px;
            height: 36px;
            border-radius: 10px;
            background: #ecfaf1;
            border: 1px solid #c9efd7;
            color: #16a34a;
            font-size: 12.5px;
            font-weight: 800;
            text-decoration: none;
          }
          .hwr-wa svg { width: 15px; height: 15px; }
        }
      `})]}):null}const Ky={eyebrow:"MAYADHAR ESTATE",heading:"Where Branded Residences Meet Landmark Architecture",highlight:"Branded Residences",description:"Discover a curated portfolio of branded residences, created with the world's leading fashion houses and hoteliers. Each home pairs signature design with dedicated concierge service and enduring value.",points:["Concierge & Valet Services","Every Property RERA-Verified"],primaryLabel:"Explore Residences",primaryLink:"/search?category=branded",secondaryLabel:"Request a Callback",secondaryLink:"/contact",main:{image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&h=600&fit=crop",label:"BRANDED RESIDENCES",title:"Branded Residences",link:"/search?category=branded"},side:{image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=900&fit=crop",label:"MAYADHAR ESTATE",brand:"BRANDED",sub:"RESIDENCES",tagline:"POWER. PRESTIGE. PERFECTION.",note:"",location:"",footer:"",link:"/search?category=branded"}};function Qy(e={},t=null,r=i=>i&&`/property/${i.slug||i.id}`){const i=Ky,s=e||{},a=(u,h)=>typeof u=="string"&&u.trim()?u.trim():h,o=s.main||{},l=s.side||{},c=!!a(l.image,""),d=u=>c?a(l[u],""):a(l[u],i.side[u]);return{eyebrow:a(s.eyebrow,i.eyebrow),heading:a(s.heading,i.heading),highlight:a(s.highlight,s.heading?"":i.highlight),description:a(s.description,i.description),points:Array.isArray(s.points)&&s.points.some(Boolean)?s.points.filter(Boolean):i.points,primaryLabel:a(s.primaryLabel,i.primaryLabel),primaryLink:a(s.primaryLink,i.primaryLink),secondaryLabel:a(s.secondaryLabel,i.secondaryLabel),secondaryLink:a(s.secondaryLink,i.secondaryLink),main:{image:a(o.image,(t==null?void 0:t.image)||i.main.image),label:a(o.label,i.main.label),title:a(o.title,(t==null?void 0:t.title)||i.main.title),link:a(o.link,t&&r(t)||i.main.link)},side:{image:a(l.image,i.side.image),label:c?"":i.side.label,brand:d("brand"),sub:d("sub"),tagline:d("tagline"),note:d("note"),location:d("location"),footer:d("footer"),link:a(l.link,i.side.link)}}}const Te="#D4AF37",Zy=["trending","newlaunch","prime","budget","branded","luxury","upcoming","bhk","festival","sco","commercial"];function Xy({bhkSection:e=null,brandedFeature:t=null,properties:r=[],locations:i=[],upcoming:s=[],newlaunch:a=[],offers:o=[],branded:l=null,luxury:c=null,headings:d=Kc}){const h=Array.isArray(r)?r.filter(w=>w.category==="trending"||w.category==="recommended").slice(0,8):[],m=(Array.isArray(l)?l:[]).slice(0,4),S=(Array.isArray(c)?c:[]).slice(0,4),g=Qy(t,m[0],Pe);Ll(g.main.link,r),(()=>{const w=g.highlight?g.heading.indexOf(g.highlight):-1;return w<0?g.heading:n.jsxs(n.Fragment,{children:[g.heading.slice(0,w),n.jsx("span",{children:g.highlight}),g.heading.slice(w+g.highlight.length)]})})();const N=Array.isArray(s)&&s.length?s:Array.isArray(r)?r.filter(w=>String((w==null?void 0:w.category)||"").toLowerCase()==="upcoming"||String((w==null?void 0:w.status)||"").toLowerCase()==="upcoming"||String((w==null?void 0:w.propertyStatus)||"").toLowerCase()==="upcoming"):[],M=Array.isArray(a)&&a.length?a:Array.isArray(r)?r.filter(w=>String((w==null?void 0:w.category)||"").toLowerCase()==="newlaunch"||String((w==null?void 0:w.category)||"").toLowerCase()==="new-launch"||String((w==null?void 0:w.status)||"").toLowerCase()==="newlaunch"||String((w==null?void 0:w.propertyStatus)||"").toLowerCase()==="newlaunch"):[],p=Array.isArray(r)?r.filter(w=>String((w==null?void 0:w.category)||"").toLowerCase()==="sco").slice(0,4):[],f=Array.isArray(r)?r.filter(w=>String((w==null?void 0:w.category)||"").toLowerCase()==="commercial").slice(0,4):[],x=[{key:"sco",items:p,fallbackType:"SCO",fallbackArea:"SCO Plot"},{key:"commercial",items:f,fallbackType:"Commercial",fallbackArea:"Commercial Space"}],v=["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=85","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85"],j=on.map((w,_)=>{const Z=(Array.isArray(i)?i:[]).find(C=>{var b;return((b=Tr(C.name))==null?void 0:b.city)===w}),R=(Array.isArray(r)?r:[]).filter(C=>Di(C).city===w).length;return{id:w,name:w,count:R?`${R} Project${R===1?"":"s"}`:"Explore Projects",image:(Z==null?void 0:Z.image)||v[_%v.length]}}),A=w=>w!=null&&w.link?Ll(w.link,r):`/search?q=${encodeURIComponent((w==null?void 0:w.title)||"")}`,y=$r,T=w=>{const _=encodeURIComponent(`Hi, I am interested in ${w.title}. Please share more details.`);return`https://wa.me/${y}?text=${_}`},$=["Great homes within your budget","Premium living with a smart investment","Bigger spaces for a better lifestyle","Exclusive homes for discerning buyers","Ultra-luxury living redefined"],z=["◇","♢","♕","♛","▥"],G=La.map((w,_)=>({label:w.label,sub:$[_],link:`/search?budget=${encodeURIComponent(w.value)}`,img:v[_%v.length],icon:z[_]})),ee=w=>w&&w.items.length>0&&n.jsxs("section",{className:"hw-upcoming-projects hw-sco-projects",children:[n.jsxs("div",{className:"hw-upcoming-header",children:[n.jsxs("div",{children:[n.jsx("div",{className:"hw-subsection-eyebrow",children:d[w.key].eyebrow}),n.jsx("h2",{children:n.jsx(tt,{h:d[w.key]})}),n.jsx("p",{children:d[w.key].description})]}),n.jsxs(B,{to:`/search?category=${w.key}`,className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-upcoming-grid hw-trending-properties",children:w.items.map((_,Z)=>n.jsxs(B,{to:Pe(_),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:_.image||_.thumbnail,alt:_.title||w.eyebrow,loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),_.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"})," RERA"]})}),n.jsx("div",{className:"hw-bhk-badge",children:_.propertyType||_.type||w.fallbackType})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:_.title||_.name||w.eyebrow}),n.jsx("div",{className:"hw-card-price",children:_.priceRange||_.price||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:_.location||_.locality||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:_.area||_.landArea||_.bhk||w.fallbackArea})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:_.propertyType||_.type||"Commercial"})]})]}),n.jsxs("a",{href:T(_),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:R=>R.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},_.id||_._id||`${w.key}-${Z}`))})]}),I={trending:h.length>0&&n.jsxs(n.Fragment,{children:[n.jsxs("div",{className:"hw-trending-header",children:[n.jsxs("div",{className:"hw-trending-heading",children:[n.jsxs("div",{className:"hw-trending-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}}),d.trending.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}})]}),n.jsx("h2",{children:n.jsx(tt,{h:d.trending})}),n.jsx("p",{children:d.trending.description})]}),n.jsxs(B,{to:"/search?category=trending",className:"hw-trending-view-all",children:[n.jsx("span",{children:"View All Projects"}),n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-trending-properties",children:h.slice(0,8).map((w,_)=>n.jsxs(B,{to:Pe(w),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:w.image,alt:w.title,loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),w.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"hw-bhk-badge",children:[w.bhk||"3 & 4 BHK",w.bhk&&w.propertyType?` • ${w.propertyType}`:""]})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:w.title}),n.jsx("div",{className:"hw-card-price",children:w.priceRange||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:w.location||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:w.bhk||"3 & 4 BHK"})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:w.area||"2,500+ Sq.Ft."})]})]}),n.jsxs("a",{href:T(w),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:Z=>Z.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},w.id||_))})]}),prime:n.jsx(n.Fragment,{children:n.jsxs("section",{className:"hw-prime-locations",children:[n.jsx("div",{className:"hw-subsection-header",children:n.jsxs("div",{children:[n.jsxs("div",{className:"hw-subsection-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}}),d.prime.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}})]}),n.jsx("h2",{children:n.jsx(tt,{h:d.prime})}),n.jsx("p",{children:d.prime.description})]})}),n.jsx("div",{className:"hw-location-grid",children:j.map(w=>n.jsxs(B,{to:`/search?location=${encodeURIComponent(w.name)}`,className:"hw-location-card",children:[n.jsx("img",{src:w.image,alt:w.name,loading:"lazy"}),n.jsx("div",{className:"hw-location-overlay"}),n.jsxs("div",{className:"hw-location-content",children:[n.jsx("div",{className:"hw-location-name",children:w.name}),n.jsx("div",{className:"hw-location-count",children:w.count})]})]},w.id))})]})}),upcoming:n.jsx(n.Fragment,{children:n.jsxs("section",{className:"hw-upcoming-projects",children:[n.jsxs("div",{className:"hw-upcoming-header",children:[n.jsxs("div",{children:[n.jsxs("div",{className:"hw-subsection-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}}),d.upcoming.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}})]}),n.jsx("h2",{children:n.jsx(tt,{h:d.upcoming})}),n.jsx("p",{children:d.upcoming.description})]}),n.jsxs(B,{to:"/search?category=upcoming",className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-upcoming-grid hw-trending-properties",children:N.length>0?N.slice(0,4).map((w,_)=>n.jsxs(B,{to:Pe(w),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:w.image,alt:w.title||"Upcoming Project",loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),w.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"hw-bhk-badge",children:[w.bhk||"3 & 4 BHK",w.bhk&&w.propertyType?` • ${w.propertyType}`:""]})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:w.title||"Upcoming Project"}),n.jsx("div",{className:"hw-card-price",children:w.priceRange||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:w.location||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:w.bhk||"3 & 4 BHK"})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:w.area||"2,500+ Sq.Ft."})]})]}),n.jsxs("a",{href:T(w),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:Z=>Z.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},w.id||w._id||`upcoming-${_}`)):n.jsx("div",{className:"hw-upcoming-empty",children:n.jsx("strong",{children:"No upcoming projects found."})})})]})}),newlaunch:n.jsx(n.Fragment,{children:n.jsxs("section",{className:"hw-upcoming-projects hw-newlaunch-projects",children:[n.jsxs("div",{className:"hw-upcoming-header",children:[n.jsxs("div",{children:[n.jsxs("div",{className:"hw-subsection-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}}),d.newlaunch.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}})]}),n.jsx("h2",{children:n.jsx(tt,{h:d.newlaunch})}),n.jsx("p",{children:d.newlaunch.description})]}),n.jsxs(B,{to:"/search?category=newlaunch",className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-upcoming-grid hw-trending-properties",children:M.length>0?M.slice(0,4).map((w,_)=>n.jsxs(B,{to:Pe(w),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:w.image,alt:w.title||"New Launch Project",loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),w.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"hw-bhk-badge",children:[w.bhk||"3 & 4 BHK",w.bhk&&w.propertyType?` • ${w.propertyType}`:""]})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:w.title||"New Launch Project"}),n.jsx("div",{className:"hw-card-price",children:w.priceRange||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:w.location||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:w.bhk||"3 & 4 BHK"})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:w.area||"2,500+ Sq.Ft."})]})]}),n.jsxs("a",{href:T(w),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:Z=>Z.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},w.id||w._id||`newlaunch-${_}`)):n.jsx("div",{className:"hw-upcoming-empty",children:n.jsx("strong",{children:"No new launch projects found."})})})]})}),festival:Array.isArray(o)&&o.length>0&&n.jsx(n.Fragment,{children:n.jsxs("section",{className:"hw-festival-offers",children:[n.jsxs("div",{className:"hw-festival-header",children:[n.jsxs("div",{className:"hw-festival-title-wrap",children:[n.jsxs("div",{className:"hw-festival-brand-line",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}}),d.festival.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}})]}),n.jsx("h2",{children:n.jsx(tt,{h:d.festival})}),n.jsx("p",{children:d.festival.description})]}),n.jsxs(B,{to:"/search?category=festival",className:"hw-festival-view-all",children:["View All Festival Offers",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsxs("div",{className:"hw-festival-layout",children:[n.jsxs("div",{className:"hw-festival-banner",children:[n.jsx("div",{className:"hw-festival-banner-bg"}),n.jsx("div",{className:"hw-festival-banner-overlay"}),n.jsxs("div",{className:"hw-festival-banner-content",children:[n.jsx("div",{className:"hw-festival-mini-badge",children:"FESTIVE EDITION 2026"}),n.jsx("div",{className:"hw-festival-banner-kicker",children:"FESTIVAL LUXURY"}),n.jsxs("h3",{children:["Luxury",n.jsx("br",{}),"Homes.",n.jsx("br",{}),"Bigger",n.jsx("br",{}),"Celebrations."]}),n.jsx("p",{children:"This festive season, unlock exclusive offers on premium residences across Chandigarh."}),n.jsxs("div",{className:"hw-festival-perks",children:[n.jsxs("div",{children:[n.jsx("span",{children:"◆"}),n.jsx("b",{children:"Limited Period Deals"})]}),n.jsxs("div",{children:[n.jsx("span",{children:"◆"}),n.jsx("b",{children:"Assured Appreciation"})]}),n.jsxs("div",{children:[n.jsx("span",{children:"◆"}),n.jsx("b",{children:"Flexible Payment Plans"})]})]}),n.jsxs(B,{to:"/search?category=festival",className:"hw-festival-explore",children:["Explore Offers",n.jsx("span",{children:"→"})]})]}),n.jsx("div",{className:"hw-festival-banner-brand",children:"MAYADHAR ESTATE"})]}),n.jsx("div",{className:"hw-festival-grid",children:(Array.isArray(o)?o:[]).slice(0,6).map((w,_)=>n.jsxs(bm,{link:A(w),label:w.title,className:"hw-festival-card",children:[n.jsxs("div",{className:"hw-festival-card-image",children:[n.jsx("img",{src:w.image||w.thumbnail||v[_%v.length],alt:w.title||w.name||"Festival Offer",loading:"lazy"}),n.jsx("div",{className:"hw-festival-card-badge",children:w.badge||"EXCLUSIVE OFFER"}),n.jsx("div",{className:"hw-festival-card-arrow",children:"→"})]}),n.jsxs("div",{className:"hw-festival-card-content",children:[n.jsx("h3",{children:w.title||w.name||"Premium Festival Offer"}),n.jsx("div",{className:"hw-festival-card-price",children:w.priceRange||w.price||"Price on Request"}),n.jsxs("div",{className:"hw-festival-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:w.location||w.locality||"Chandigarh"})]})]})]},w.id||w._id||`festival-${_}`))})]})]})}),branded:n.jsx(n.Fragment,{children:m.length>0&&n.jsxs("section",{className:"hw-luxury-projects",children:[n.jsxs("div",{className:"hw-upcoming-header hw-luxury-header",children:[n.jsxs("div",{children:[n.jsxs("div",{className:"hw-subsection-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}}),d.branded.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}})]}),n.jsx("h2",{children:n.jsx(tt,{h:d.branded})}),n.jsx("p",{children:d.branded.description})]}),n.jsxs(B,{to:"/search?category=branded",className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-luxury-grid hw-trending-properties",children:m.map((w,_)=>n.jsxs(B,{to:Pe(w),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:w.image||w.thumbnail||v[_%v.length],alt:w.title||"Luxury Project",loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),w.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"hw-bhk-badge",children:[w.bhk||"3 & 4 BHK",w.bhk&&w.propertyType?` • ${w.propertyType}`:""]})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:w.title||"Luxury Project"}),n.jsx("div",{className:"hw-card-price",children:w.priceRange||w.price||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:w.location||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:w.bhk||"3 & 4 BHK"})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:w.area||"2,500+ Sq.Ft."})]})]}),n.jsxs("a",{href:T(w),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:Z=>Z.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},w.id||w._id||`luxury-${_}`))})]})}),luxury:n.jsx(n.Fragment,{children:S.length>0&&n.jsxs("section",{className:"hw-luxury-projects",children:[n.jsxs("div",{className:"hw-upcoming-header hw-luxury-header",children:[n.jsxs("div",{children:[n.jsxs("div",{className:"hw-subsection-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}}),d.luxury.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}})]}),n.jsx("h2",{children:n.jsx(tt,{h:d.luxury})}),n.jsx("p",{children:d.luxury.description})]}),n.jsxs(B,{to:"/search?category=luxury",className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-luxury-grid hw-trending-properties",children:S.map((w,_)=>n.jsxs(B,{to:Pe(w),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:w.image||w.thumbnail||v[_%v.length],alt:w.title||"Luxury Project",loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),w.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"hw-bhk-badge",children:[w.bhk||"3 & 4 BHK",w.bhk&&w.propertyType?` • ${w.propertyType}`:""]})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:w.title||"Luxury Project"}),n.jsx("div",{className:"hw-card-price",children:w.priceRange||w.price||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:w.location||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:w.bhk||"3 & 4 BHK"})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:w.area||"2,500+ Sq.Ft."})]})]}),n.jsxs("a",{href:T(w),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:Z=>Z.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},w.id||w._id||`luxury-${_}`))})]})}),budget:n.jsx(n.Fragment,{children:n.jsxs("section",{className:"hw-budget-section",children:[n.jsxs("div",{className:"hw-budget-header",children:[n.jsxs("div",{className:"hw-budget-heading",children:[n.jsxs("div",{className:"hw-budget-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}}),d.budget.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Te}})]}),n.jsx("h2",{children:n.jsx(tt,{h:d.budget})}),n.jsx("p",{children:d.budget.description})]}),n.jsxs(B,{to:"/search",className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-budget-grid",children:G.map(w=>n.jsxs(B,{to:w.link,className:"hw-budget-card",children:[n.jsx("img",{src:w.img,alt:w.label,loading:"lazy"}),n.jsx("div",{className:"hw-budget-card-overlay"}),n.jsx("div",{className:"hw-budget-icon",children:w.icon}),n.jsxs("div",{className:"hw-budget-card-content",children:[n.jsx("h3",{children:w.label}),n.jsx("p",{children:w.sub})]}),n.jsx("span",{className:"hw-budget-card-arrow",children:"→"})]},w.label))})]})}),bhk:e,sco:ee(x.find(w=>w.key==="sco")),commercial:ee(x.find(w=>w.key==="commercial"))};return n.jsx("section",{className:"hw-trending-section",children:n.jsx("div",{className:"hw-trending-container",children:n.jsx("div",{className:"hw-trending-layout",children:n.jsx("div",{className:"hw-trending-left",children:Zy.map(w=>n.jsx(k.Fragment,{children:I[w]||null},w))})})})})}const Bh=(e="")=>String(e).toLowerCase().replace(/[^a-z0-9]/g,""),Uh=(e="")=>String(e).trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g,""),Em=(e="")=>e.split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0]).join("").toUpperCase(),gi=e=>`/developer/${encodeURIComponent((e==null?void 0:e.slug)||(e==null?void 0:e.id)||"")}`,Dl=(e={})=>e.logo&&!/via\.placeholder\.com|dummyimage\.com/.test(e.logo)?e.logo:"",Nm=(e,t)=>{const r=Bh(t==null?void 0:t.developer);if(!r)return!1;if([e.name,...e.aliases||[]].map(Bh).filter(Boolean).includes(r))return!0;const s=Uh(e.name);return s.length>1&&s===Uh(t.developer)},Qc=(e,t=[])=>t.filter(r=>Nm(e,r)),Cm=e=>e.city||String(e.location||"").split(",").pop().trim(),Wh=12,Jy=(e,t)=>{const r=Qc(e,t);return{id:e.id||e.name,name:e.name,logo:Dl(e),count:e.count||parseInt(e.projects,10)||r.length,listed:r,link:gi(e)}};function ew({developer:e}){const[t,r]=k.useState(!1);return!e.logo||t?n.jsx("span",{className:"hwdk-mono",children:Em(e.name)}):n.jsx("img",{src:e.logo,alt:`${e.name} logo`,loading:"lazy",onError:()=>r(!0)})}function tw({builders:e=[],properties:t=[],content:r={}}){var N,M,p,f,x;const[i,s]=k.useState(!1),a=e.map(v=>Jy(v,t));if(!a.length)return null;const o=i?a:a.slice(0,Wh),l=a.reduce((v,j)=>v+j.count,0),c=a.reduce((v,j)=>v+j.listed.length,0),d=new Set(a.flatMap(v=>v.listed.map(Cm)).filter(Boolean)).size,u=[[`${a.length}+`,"Developers"],l>0&&[`${l}+`,"Projects"],c>0&&[c,"Live Listings"],d>0&&[d,d===1?"City":"Cities"]].filter(Boolean),h=Array.isArray(r==null?void 0:r.stats)&&r.stats.length?r.stats.map(v=>[v.value,v.label]):u,m=((N=r==null?void 0:r.heading)==null?void 0:N.trim())||"Top Property Developers",S=((M=r==null?void 0:r.highlight)==null?void 0:M.trim())||((p=r==null?void 0:r.heading)!=null&&p.trim()?"":"Developers"),g=S?m.lastIndexOf(S):-1;return n.jsxs("section",{className:"hwdk",id:"developers",children:[n.jsx("div",{className:"hwdk-glow","aria-hidden":"true"}),n.jsxs("div",{className:"hwdk-wrap",children:[n.jsxs("header",{className:"hwdk-head",children:[n.jsxs("div",{className:"hwdk-eyebrow",children:[n.jsx("span",{}),((f=r==null?void 0:r.eyebrow)==null?void 0:f.trim())||"TRUSTED NAMES",n.jsx("span",{})]}),n.jsx("h2",{children:g<0?m:n.jsxs(n.Fragment,{children:[m.slice(0,g),n.jsx("em",{children:S}),m.slice(g+S.length)]})}),n.jsx("p",{children:((x=r==null?void 0:r.description)==null?void 0:x.trim())||"Partnering with India's most trusted builders to bring you the best properties."})]}),n.jsx("div",{className:"hwdk-grid",children:o.map(v=>n.jsxs(B,{to:v.link,className:"hwdk-tile","aria-label":`View ${v.name} projects`,children:[n.jsx("span",{className:`hwdk-plate${v.logo?"":" mono"}`,children:n.jsx(ew,{developer:v})}),n.jsx("strong",{children:v.name}),n.jsxs("span",{className:"hwdk-count",children:[v.count>0?`${v.count} ${v.count===1?"Project":"Projects"}`:"View projects",n.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:n.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})]})]},v.id))}),a.length>Wh&&n.jsx("div",{className:"hwdk-more",children:n.jsx("button",{type:"button",onClick:()=>s(v=>!v),children:i?"Show fewer":`View all ${a.length} developers`})})]}),n.jsx("div",{className:"hwdk-statsband",children:n.jsx("div",{className:"hwdk-wrap hwdk-stats",children:h.map(([v,j])=>n.jsxs("div",{children:[n.jsx("b",{children:v}),n.jsx("small",{children:j})]},j))})}),n.jsx("style",{children:`
        .hwdk {
          position: relative; overflow: hidden; isolation: isolate;
          padding: 88px 0 0;
          background:
            radial-gradient(700px 320px at 50% -60px, rgba(212,175,55,.22), transparent 70%),
            linear-gradient(180deg, #0b0b0b 0%, #111 100%);
          color: #fff;
        }
        /* fine gold grid texture */
        .hwdk::before {
          content: ""; position: absolute; inset: 0; z-index: -1; opacity: .5;
          background-image:
            linear-gradient(rgba(212,175,55,.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,.06) 1px, transparent 1px);
          background-size: 56px 56px;
          -webkit-mask-image: radial-gradient(ellipse at 50% 30%, #000 30%, transparent 75%);
          mask-image: radial-gradient(ellipse at 50% 30%, #000 30%, transparent 75%);
        }
        .hwdk-glow { position: absolute; z-index: -1; right: -160px; bottom: -160px; width: 460px; height: 460px; border-radius: 50%; background: radial-gradient(circle, rgba(212,175,55,.14), transparent 65%); }
        .hwdk-wrap { width: min(1240px, calc(100% - 48px)); margin: 0 auto; }

        /* heading */
        .hwdk-head { text-align: center; max-width: 720px; margin: 0 auto 50px; }
        .hwdk-eyebrow { display: inline-flex; align-items: center; gap: 14px; margin-bottom: 16px; color: #E8C766; font-size: 12px; font-weight: 800; letter-spacing: 3.5px; }
        .hwdk-eyebrow span { width: 34px; height: 1.5px; background: linear-gradient(90deg, transparent, #D4AF37); }
        .hwdk-eyebrow span:last-child { transform: scaleX(-1); }
        .hwdk-head h2 { margin: 0 0 14px; font-size: clamp(32px, 4vw, 54px); line-height: 1.05; font-weight: 800; letter-spacing: -1.2px; color: #fff; }
        .hwdk-head h2 em {
          font-style: normal;
          background: linear-gradient(135deg, #F3DC8E 0%, #D4AF37 45%, #9A7418 100%);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent;
        }
        .hwdk-head p { margin: 0; color: rgba(255,255,255,.62); font-size: 16px; line-height: 1.65; }

        /* tiles */
        .hwdk-grid { --cols: 6; display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; }
        .hwdk-grid > .hwdk-tile { width: calc((100% - (var(--cols) - 1) * 16px) / var(--cols)); }
        .hwdk-tile {
          position: relative; display: flex; flex-direction: column; align-items: center; gap: 14px;
          padding: 22px 14px 18px; border-radius: 18px; text-decoration: none; text-align: center;
          background: linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.015));
          border: 1px solid rgba(212,175,55,.22);
          transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease, background .3s ease;
        }
        .hwdk-tile:hover {
          transform: translateY(-5px);
          border-color: #D4AF37;
          background: linear-gradient(180deg, rgba(212,175,55,.12), rgba(212,175,55,.02));
          box-shadow: 0 18px 40px rgba(0,0,0,.45), 0 0 0 1px rgba(212,175,55,.35), 0 0 30px rgba(212,175,55,.15);
        }
        .hwdk-plate {
          width: 100%; height: 76px; padding: 12px 16px; border-radius: 12px;
          display: grid; place-items: center; background: #fff;
          box-shadow: inset 0 0 0 1px rgba(0,0,0,.04);
        }
        .hwdk-plate { overflow: hidden; }
        .hwdk-plate img { width: auto; height: auto; max-width: 100%; max-height: 52px; object-fit: contain; display: block; }
        .hwdk-plate.mono { background: transparent; box-shadow: none; padding: 0; overflow: visible; }
        .hwdk-mono {
          width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center;
          background: #0b0b0b; color: #E8C766; font-size: 17px; font-weight: 800; letter-spacing: 1.5px;
          box-shadow: 0 0 0 2px #D4AF37;
        }
        .hwdk-tile strong { font-size: 15px; font-weight: 700; color: #fff; line-height: 1.3; min-height: 2.6em; display: grid; place-items: center; }
        .hwdk-count { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 700; color: #E8C766; letter-spacing: .3px; }
        .hwdk-count svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .3s; }
        .hwdk-tile:hover .hwdk-count svg { transform: translateX(4px); }

        .hwdk-more { display: flex; justify-content: center; margin-top: 28px; }
        .hwdk-more button {
          height: 48px; padding: 0 28px; border-radius: 999px; cursor: pointer; font-family: inherit;
          border: 1px solid #D4AF37; background: transparent; color: #E8C766;
          font-size: 13px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase;
          transition: background .25s, color .25s;
        }
        .hwdk-more button:hover { background: linear-gradient(135deg, #E8C766, #D4AF37 50%, #9A7418); color: #111; }

        /* stats strip */
        .hwdk-statsband { position: relative; margin-top: 72px; background: #fff; border-bottom: 1px solid #efe9d8; }
        .hwdk-statsband::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px; background: linear-gradient(90deg, #9A7418, #E8C766 50%, #9A7418); }
        .hwdk-stats { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; }
        .hwdk-stats div { padding: 40px 12px 42px; text-align: center; }
        .hwdk-stats div + div { border-left: 1px solid #efe9d8; }
        .hwdk-stats b {
          display: block; font-size: clamp(32px, 3.4vw, 46px); font-weight: 800; line-height: 1; letter-spacing: -1px;
          background: linear-gradient(135deg, #D4AF37, #9A7418 60%, #7a5a10);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent;
        }
        .hwdk-stats small { display: block; margin-top: 10px; font-size: 12px; font-weight: 700; letter-spacing: 2.2px; text-transform: uppercase; color: #0b0b0b; }

        @media (max-width: 1100px) {
          .hwdk-grid { --cols: 4; }
        }
        @media (max-width: 760px) {
          .hwdk { padding-top: 60px; }
          .hwdk-wrap { width: calc(100% - 32px); }
          .hwdk-head { margin-bottom: 34px; }
          .hwdk-head p { font-size: 14.5px; }
          .hwdk-grid { --cols: 2; gap: 12px; }
          .hwdk-grid > .hwdk-tile { width: calc((100% - 12px) / 2); }
          .hwdk-tile { padding: 16px 10px 14px; gap: 10px; border-radius: 16px; }
          .hwdk-plate { height: 62px; padding: 10px 12px; }
          .hwdk-plate img { max-height: 42px; }
          .hwdk-tile strong { font-size: 14px; }
          .hwdk-statsband { margin-top: 48px; }
          .hwdk-stats { grid-auto-flow: row; grid-template-columns: 1fr 1fr; }
          .hwdk-stats div { padding: 24px 8px 26px; }
          .hwdk-stats div:nth-child(odd) { border-left: none; }
          .hwdk-stats div:nth-child(n+3) { border-top: 1px solid #efe9d8; }
        }
      `})]})}const nw={Google:{letter:"G",className:"google-g"},Facebook:{letter:"f",style:{background:"#1877F2",color:"#fff",borderRadius:"50%",width:18,height:18,display:"inline-grid",placeItems:"center",fontWeight:800}},Justdial:{letter:"Jd",style:{color:"#F97316",fontWeight:900}},Website:{letter:"★",style:{color:"#9A7418"}}},rw=(e="")=>e.split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0]).join("").toUpperCase();function iw({t:e}){const[t,r]=k.useState(!1),i={background:e.color||"#E5E7EB",color:e.textColor||"#475569",overflow:"hidden"};return n.jsx("div",{className:"hw-testimonial-avatar",style:i,children:e.photo&&!t?n.jsx("img",{src:e.photo,alt:e.name,loading:"lazy",onError:()=>r(!0),style:{width:"100%",height:"100%",objectFit:"fill",display:"block"}}):e.initials||rw(e.name)})}function Rm({items:e,limit:t=4}){const r=(e||[]).slice(0,t);return r.length?n.jsx("div",{className:"hw-testimonial-grid",children:r.map(i=>{const s=Math.min(5,Math.max(1,Math.round(i.rating||5))),a=i.platform||"Google",o=nw[a];return n.jsxs("article",{className:"hw-testimonial-card",children:[n.jsxs("div",{className:"hw-testimonial-top",children:[n.jsx("div",{className:"hw-review-icon",style:{background:i.color||"#E5E7EB",color:i.textColor||"#64748B"},children:"“"}),a!=="Other"&&n.jsxs("div",{className:"hw-google",children:[n.jsx("span",{className:o==null?void 0:o.className,style:o==null?void 0:o.style,children:o==null?void 0:o.letter}),n.jsx("span",{children:a})]})]}),n.jsxs("div",{className:"hw-testimonial-stars","aria-label":`${s} out of 5 stars`,children:["★".repeat(s),s<5&&n.jsx("span",{style:{color:"#E5E7EB"},children:"★".repeat(5-s)})]}),n.jsxs("div",{className:"hw-testimonial-review",children:['"',String(i.text||""),'"']}),n.jsxs("div",{className:"hw-testimonial-user",children:[n.jsx(iw,{t:i}),n.jsxs("div",{className:"hw-testimonial-user-info",children:[n.jsx("div",{className:"hw-testimonial-name",children:i.name}),i.role?n.jsx("div",{className:"hw-testimonial-verified",style:{textTransform:"none",letterSpacing:0},children:i.role}):i.verified!==!1&&n.jsx("div",{className:"hw-testimonial-verified",children:"VERIFIED BUYER"})]})]})]},i.id)})}):null}const ve=(e="")=>String(e).toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),ai=e=>{const r=[...String((e==null?void 0:e.priceRange)||(e==null?void 0:e.price)||"").toLowerCase().replace(/,/g,"").matchAll(/(\d+(?:\.\d+)?)\s*(cr|crore|crores|l|lac|lacs|lakh|lakhs|k)?\b/g)].map(a=>({n:parseFloat(a[1]),unit:a[2]||""}));if(!r.length)return null;for(let a=r.length-1,o="cr";a>=0;a--)r[a].unit?o=r[a].unit:r[a].unit=o;const i=({n:a,unit:o})=>/^(l|lac|lacs|lakh|lakhs)$/.test(o)?a/100:o==="k"?a/1e5:a,s=r.map(i);return{min:Math.min(...s),max:Math.max(...s)}},Fl=e=>{if(!e)return null;const t=String(e).toLowerCase(),r=[...t.matchAll(/\d+(?:\.\d+)?/g)].map(i=>parseFloat(i[0]));return r.length?/under|below|upto|up to|less|max/.test(t)?{min:0,max:r[0]}:/onward|plus|above|more|\+|min/.test(t)||r.length===1?{min:r[0],max:1/0}:{min:Math.min(r[0],r[1]),max:Math.max(r[0],r[1])}:null},ms=e=>e<1?`${Math.round(e*100)} L`:`${e} Cr`,Hh=e=>e?e.min===0?`Under ₹${ms(e.max)}`:e.max===1/0?`₹${ms(e.min)}+`:`₹${ms(e.min)} – ${ms(e.max)}`:"",Vh=[{group:"Residential",items:[["Residential","All Residential"],["Apartment","Apartment"],["Villa","Villa"],["Builder Floor","Builder Floor"],["Penthouse","Penthouse"],["Builder Plots","Builder Plots"],["Plots","Residential Plots"],["Deendayal Plots","Deendayal Plots"],["Normal Plots","Normal Plots"],["Farmhouse","Farmhouse"],["Lands","Lands"]]},{group:"Commercial",items:[["Commercial","All Commercial"],["Retail","Retail / Shops"],["SCO","SCO Plots"]]},{group:"Collections",items:[["Luxury","Luxury Homes"],["Branded","Branded Residences"]]}],bo=[["","All Projects"],["trending","Trending"],["upcoming","Upcoming"],["newlaunch","New Launch"],["branded","Branded"],["luxury","Luxury"],["commercial","Commercial"],["sco","SCO"]],sw=["Studio","1 BHK","2 BHK","3 BHK","4 BHK","5 BHK"],qh=La,Ut=e=>(Array.isArray(e==null?void 0:e.types)&&e.types.length?e.types:[(e==null?void 0:e.type)||(e==null?void 0:e.propertyType)]).filter(Boolean),jo=["land","lands","agricultural land","farm land"],Yh=["apartment","villa","builder floor","plots","farmhouse","builder plots","deendayal plots","normal plots"],Xt=["commercial","retail","sco"],aw=["trump","elie saab","brabus","franck","muller","tonino","armani","branded","oberoi","dlf privana","versace","lamborghini"],ow=10,$l=e=>Ut(e).map(ve),Am=e=>!$l(e).some(t=>Xt.includes(t))&&!["commercial","sco"].includes(e.category),lw=e=>{var t;return Am(e)&&((((t=ai(e))==null?void 0:t.max)||0)>=ow||/luxury/i.test(`${e.tag} ${e.propertyTypeDetail}`))},cw=e=>Am(e)&&aw.some(t=>ve(`${e.title} ${e.tag} ${e.propertyTypeDetail}`).includes(t)),dw=e=>{const t=ve(e);if(!t||t==="all"||t==="all types")return null;const r=(a,...o)=>$l(a).some(l=>o.includes(l)),i=a=>ve(`${Ut(a).join(" ")} ${a.bhk} ${a.title} ${a.propertyTypeDetail}`);return{residential:a=>r(a,"residential",...Yh),"residential projects":a=>r(a,"residential",...Yh),commercial:a=>r(a,...Xt)||["commercial","sco"].includes(a.category),"commercial projects":a=>r(a,...Xt)||["commercial","sco"].includes(a.category),"luxury villas":a=>r(a,"villa"),villa:a=>r(a,"villa"),villas:a=>r(a,"villa"),"independent floors":a=>r(a,"builder floor"),"builder floor":a=>r(a,"builder floor"),"pent house":a=>/pent ?house/.test(i(a)),penthouse:a=>/pent ?house/.test(i(a)),"residential plots":a=>r(a,"plots","deendayal plots","normal plots"),"deendayal plots":a=>r(a,"deendayal plots")||/deendayal|ddjay/.test(i(a)),"normal plots":a=>r(a,"normal plots")||r(a,"plots")&&!/deendayal|ddjay/.test(i(a)),"builder plots":a=>r(a,"builder plots")||/builder plot/.test(i(a)),plots:a=>r(a,"plots","builder plots","deendayal plots","normal plots"),"plots land":a=>r(a,"plots","builder plots","deendayal plots","normal plots",...jo),lands:a=>r(a,...jo)||/\bland\b/.test(ve(`${Ut(a).join(" ")} ${a.propertyTypeDetail}`)),land:a=>r(a,...jo),"sco plots":a=>r(a,"sco")||a.category==="sco",sco:a=>r(a,"sco")||a.category==="sco",branded:a=>a.category==="branded"||cw(a),luxury:a=>["luxury","branded"].includes(a.category)||lw(a),shops:a=>r(a,...Xt)||a.category==="commercial","office space":a=>r(a,...Xt)||a.category==="commercial","food court":a=>r(a,...Xt)||a.category==="commercial","anchor stores":a=>r(a,...Xt)||a.category==="commercial","cinema entertainment":a=>r(a,...Xt)||a.category==="commercial"}[t]||(a=>$l(a).some(o=>o===t||o.includes(t)))},Gh=e=>{const t=String((e==null?void 0:e.bhk)||"").toLowerCase();return/bhk|bed/.test(t)?[...t.matchAll(/\d+/g)].map(r=>parseInt(r[0])).filter(r=>r>0&&r<10):[]},Mm=e=>{var i;const t=String(e||"").toLowerCase();if(!t)return null;if(t.includes("studio"))return s=>/studio|1 ?rk/.test(String(s.bhk).toLowerCase());const r=parseInt((i=t.match(/\d+/))==null?void 0:i[0]);return r?/\+|plus|above/.test(t)?s=>Gh(s).some(a=>a>=r):s=>Gh(s).includes(r):null},hw={upcoming:["upcoming"],"new launch":["new launch","newlaunch"],"ready to move":["ready to move","ready"],"under construction":["under construction","trending","new launch"],trending:["trending"]},Kh=["New Launch","Upcoming","Under Construction","Ready to Move"],uw=e=>{const t=ve(e).replace("newlaunch","new launch");if(!t||t==="for sale"||t==="all")return null;const r=hw[t]||[t];return i=>r.includes(ve(i.status).replace("newlaunch","new launch"))||r.includes(ve(i.category).replace("newlaunch","new launch"))},pw=new Set(["project","projects","property","properties","home","homes","house","houses","flat","flats","residence","residences","residential","new","best","top","buy","sale","for","in","at","on","near","the","a","an","and","of","to","with","by","from","builder","builders","developer","developers","apartment","apartments"]),Qh=e=>{var o;const t=l=>(e.get(l)||"").trim();let r=t("q"),i=t("locality"),s=t("city");const a=t("location");if(a){const l=pa(a),c=!l&&Tr(a);l?i=l.name:c?s=c.city:r=r?`${r} ${a}`:a}if(i){const l=pa(i);l&&(i=l.name,s=s||l.city)}return s&&(s=((o=Tr(s))==null?void 0:o.city)||s),{q:r,city:s,locality:i,type:t("type")||t("propertyType"),budget:t("budget"),bhk:t("bhk"),status:t("status"),category:t("category"),sort:t("sort")}},fw=(e,t,{offerTitles:r=[]}={})=>{const i=ve(t.q).split(" ").filter(h=>h&&!pw.has(h)),s=dw(t.type),a=Mm(t.bhk),o=uw(t.status),l=Fl(t.budget),c=r.map(ve),d=e.filter(h=>{const m=Di(h);if(i.length){const S=ve(`${h.title} ${h.location} ${h.developer} ${Ut(h).join(" ")} ${h.bhk} ${m.locality} ${m.city}`);if(!i.every(g=>S.includes(g)))return!1}if(t.city&&ve(m.city)!==ve(t.city)||t.locality&&ve(m.locality)!==ve(t.locality)||s&&!s(h)||a&&!a(h)||o&&!o(h))return!1;if(l){const S=ai(h);if(!S||S.max<l.min||S.min>l.max)return!1}if(t.category){const S=t.category.toLowerCase();if(S==="festival"){if(!c.some(g=>ve(h.title).includes(g)||g.includes(ve(h.title))))return!1}else if(String(h.category).toLowerCase()!==S)return!1}return!0}),u=h=>{var m;return((m=ai(h))==null?void 0:m.min)??1/0};return t.sort==="price-low"&&d.sort((h,m)=>u(h)-u(m)),t.sort==="price-high"&&d.sort((h,m)=>{var S,g;return(((S=ai(m))==null?void 0:S.max)??-1)-(((g=ai(h))==null?void 0:g.max)??-1)}),t.sort==="newest"&&d.sort((h,m)=>String(m.createdAt).localeCompare(String(h.createdAt))),d},mw={apartment:"Apartments",villa:"Villas",villas:"Villas","luxury villas":"Luxury Villas","builder floor":"Builder Floors","independent floors":"Independent Floors",farmhouse:"Farmhouses",plots:"Plots",lands:"Lands",land:"Lands","plots land":"Plots & Land","residential plots":"Residential Plots","deendayal plots":"Deendayal Plots","normal plots":"Normal Plots","builder plots":"Builder Plots","pent house":"Penthouses",penthouse:"Penthouses",residential:"Residential Projects","residential projects":"Residential Projects",commercial:"Commercial Projects","commercial projects":"Commercial Projects",retail:"Retail Spaces",sco:"SCO Plots","sco plots":"SCO Plots",branded:"Branded Residences",luxury:"Luxury Homes",shops:"Shops","office space":"Office Spaces","food court":"Food Courts","anchor stores":"Anchor Stores","cinema entertainment":"Cinema & Entertainment Spaces"},gw=e=>{const t=[];e.bhk&&t.push(/bhk|studio/i.test(e.bhk)?e.bhk:`${e.bhk} BHK`),t.push(e.type?mw[ve(e.type)]||e.type:"Properties");const r=e.locality||e.city||"Chandigarh";return`${t.join(" ")} in ${r}`},et="#D4AF37";function mt(){return n.jsxs("footer",{style:{marginTop:40},children:[n.jsx("div",{style:{background:"linear-gradient(130deg, #000000 0%, #2a1a05 40%, #D4AF37 100%)",borderTop:`3px solid ${et}`,borderBottom:"1px solid rgba(0,0,0,.1)"},children:n.jsxs("div",{className:"container",style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"18px 16px",gap:16,flexWrap:"wrap"},children:[n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[n.jsx("div",{style:{width:44,height:44,borderRadius:12,background:"rgba(255,255,255,.12)",border:"1px solid rgba(255,255,255,.25)",display:"grid",placeItems:"center",backdropFilter:"blur(8px)"},children:n.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.6",children:[n.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),n.jsx("polyline",{points:"9 22 9 12 15 12 15 22"})]})}),n.jsxs("div",{children:[n.jsx("div",{style:{fontWeight:800,fontSize:22,color:"#fff",lineHeight:1.1},children:"Looking for Your Dream Property?"}),n.jsx("div",{style:{fontSize:13,color:"rgba(255,255,255,.85)",marginTop:2},children:"Experts online now · Response within 5 minutes"})]})]}),n.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:[n.jsxs("a",{href:Il,style:{display:"inline-flex",alignItems:"center",gap:8,background:"#fff",color:"#111",padding:"10px 18px",borderRadius:10,fontWeight:800,fontSize:13,boxShadow:"0 4px 14px rgba(0,0,0,.2)"},children:[n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#111",strokeWidth:"1.7",children:n.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})}),"Call Now"]}),n.jsxs("a",{href:_l,target:"_blank",rel:"noreferrer",style:{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.12)",color:"#fff",border:"1px solid rgba(255,255,255,.35)",padding:"10px 16px",borderRadius:10,fontWeight:700,fontSize:13,backdropFilter:"blur(6px)"},children:[n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"#fff",children:n.jsx("path",{d:"M19.05 4.91A9.816 9.816 0 0 0 12.04 2C6.58 2 2.15 6.45 2.15 11.93c0 1.75.46 3.46 1.33 4.97L2 22l5.26-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.02-5.14-2.87-7.01zm-7.01 15.23h-.01c-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.36c0-4.54 3.68-8.24 8.21-8.24 2.19 0 4.25.85 5.79 2.4a8.215 8.215 0 0 1 2.41 5.83c0 4.55-3.68 8.24-8.21 8.24zm6.91-6.17c-.38-.19-2.24-1.11-2.59-1.23-.35-.13-.61-.19-.87.19s-1 1.23-1.22 1.49-.44.29-.82.1c-.38-.19-1.61-.59-3.06-1.89-1.13-1.01-1.89-2.26-2.11-2.64-.22-.38-.02-.59.17-.78.17-.17.38-.44.57-.66.19-.22.25-.38.38-.64.13-.25.06-.47-.03-.66-.09-.19-.87-2.1-1.19-2.88-.31-.74-.63-.64-.87-.66l-.74-.01c-.25 0-.66.1-1 .47-.35.38-1.32 1.29-1.32 3.14s1.35 3.64 1.54 3.89c.19.25 2.65 4.06 6.62 5.69.93.4 1.65.64 2.21.82.93.29 1.78.25 2.45.15.75-.11 2.24-.92 2.56-1.81.32-.89.32-1.65.22-1.81-.09-.16-.35-.25-.73-.44z"})}),"WhatsApp"]}),n.jsxs("a",{href:"#contact",style:{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.12)",color:"#fff",border:"1px solid rgba(255,255,255,.35)",padding:"10px 16px",borderRadius:10,fontWeight:700,fontSize:13},children:[n.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.6",children:[n.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),n.jsx("path",{d:"M16 2v4"}),n.jsx("path",{d:"M8 2v4"}),n.jsx("path",{d:"M3 10h18"})]}),"Schedule Visit"]})]})]})}),n.jsx("div",{style:{background:"#0A0A0A",color:"rgba(255,255,255,.75)",borderTop:"1px solid #1a1a1a"},children:n.jsxs("div",{className:"container",style:{padding:"36px 16px 18px"},children:[n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1.5fr 1fr 1fr 1fr",gap:24},className:"footer-grid",children:[n.jsxs("div",{children:[n.jsx("div",{style:{display:"flex",alignItems:"center",gap:6},children:n.jsx("img",{src:ua,alt:"Mayadhar Estate",style:{width:145,height:"auto",display:"block",objectFit:"contain"}})}),n.jsx("div",{style:{height:1,background:"linear-gradient(90deg, rgba(212,175,55,.4), transparent)",margin:"14px 0"}}),n.jsx("p",{style:{fontSize:13,lineHeight:1.65,color:"rgba(255,255,255,.65)"},children:"Your Gateway to India’s Most Exclusive Real Estate."}),n.jsxs("div",{style:{display:"grid",gap:10,marginTop:16},children:[n.jsxs("a",{href:Il,style:{display:"flex",alignItems:"center",gap:10,fontSize:13,color:"rgba(255,255,255,.85)"},children:[n.jsx("span",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(212,175,55,.15)",border:"1px solid rgba(212,175,55,.3)",display:"grid",placeItems:"center",color:et,flexShrink:0},children:n.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:et,strokeWidth:"1.7",children:n.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})})}),"Call: ",jm]}),n.jsxs("a",{href:_l,target:"_blank",rel:"noreferrer",style:{display:"flex",alignItems:"center",gap:10,fontSize:13,color:"rgba(255,255,255,.85)"},children:[n.jsx("span",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(212,175,55,.15)",border:"1px solid rgba(212,175,55,.3)",display:"grid",placeItems:"center",flexShrink:0},children:n.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:et,strokeWidth:"1.7",children:n.jsx("path",{d:"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z"})})}),"WhatsApp: ",km]})]})]}),n.jsxs("div",{children:[n.jsx("h4",{style:{color:"#fff",fontWeight:800,fontSize:12,letterSpacing:1,marginBottom:14,borderBottom:`2px solid ${et}`,display:"inline-block",paddingBottom:6},children:"QUICK LINKS"}),n.jsxs("div",{style:{display:"grid",gap:9,fontSize:13},children:[n.jsx(B,{to:"/",style:{color:"rgba(255,255,255,.7)"},children:"Home"}),n.jsx(B,{to:"/about",style:{color:"rgba(255,255,255,.7)"},children:"About Us"}),n.jsx(B,{to:"/blog",style:{color:"rgba(255,255,255,.7)"},children:"Blog"}),n.jsx(B,{to:"/contact",style:{color:"rgba(255,255,255,.7)"},children:"Contact"})]})]}),n.jsxs("div",{children:[n.jsx("h4",{style:{color:"#fff",fontWeight:800,fontSize:12,letterSpacing:1,marginBottom:14,borderBottom:`2px solid ${et}`,display:"inline-block",paddingBottom:6},children:"TOOLS & SERVICES"}),n.jsxs("div",{style:{display:"grid",gap:9,fontSize:13},children:[n.jsx("a",{href:"#",style:{color:"rgba(255,255,255,.7)"},children:"Privacy Policy"}),n.jsx("a",{href:"#",style:{color:"rgba(255,255,255,.7)"},children:"Terms & Conditions"}),n.jsx("a",{href:"#",style:{color:"rgba(255,255,255,.7)"},children:"Disclaimer"}),"              "]})]}),n.jsxs("div",{children:[n.jsx("h4",{style:{color:"#fff",fontWeight:800,fontSize:12,letterSpacing:1,marginBottom:14,borderBottom:`2px solid ${et}`,display:"inline-block",paddingBottom:6},children:"ADDRESS"}),n.jsxs("div",{style:{display:"grid",gap:12,fontSize:13},children:[n.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,color:"rgba(255,255,255,.7)",lineHeight:1.6},children:[n.jsx("span",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(212,175,55,.15)",border:"1px solid rgba(212,175,55,.3)",display:"grid",placeItems:"center",flexShrink:0,marginTop:1},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:et,strokeWidth:"1.7",children:[n.jsx("path",{d:"M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"}),n.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}),n.jsx("span",{children:_a})]}),ut&&n.jsxs("a",{href:`mailto:${ut}`,style:{display:"flex",alignItems:"center",gap:10,color:"rgba(255,255,255,.7)",lineHeight:1.6},children:[n.jsx("span",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(212,175,55,.15)",border:"1px solid rgba(212,175,55,.3)",display:"grid",placeItems:"center",flexShrink:0},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:et,strokeWidth:"1.7",children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]})}),n.jsx("span",{children:ut})]})]})]})]}),n.jsxs("div",{style:{borderTop:"1px solid #1a1a1a",marginTop:28,paddingTop:14,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12,fontSize:12,color:"rgba(255,255,255,.45)"},children:[n.jsxs("span",{children:["© 2026 Mayadhar Estate — YOUR CHOOSEN ONE, All rights reserved. | RERA Registered | Developed by ",n.jsx("a",{href:"https://lybtechnology.com",target:"_blank",rel:"noopener noreferrer",style:{color:et},children:"LYB Technology"})]}),n.jsxs("span",{style:{display:"flex",gap:10,alignItems:"center"},children:[n.jsx("a",{href:"#","aria-label":"Facebook",style:{width:28,height:28,borderRadius:"50%",background:"#1a1a1a",display:"grid",placeItems:"center",color:et,border:"1px solid rgba(212,175,55,.25)",textDecoration:"none"},children:n.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:n.jsx("path",{d:"M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.3-1.6 1.7-1.6h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.3h2.9V22h3.3z"})})}),n.jsx("a",{href:"#","aria-label":"Instagram",style:{width:28,height:28,borderRadius:"50%",background:"#1a1a1a",display:"grid",placeItems:"center",color:et,border:"1px solid rgba(212,175,55,.25)",textDecoration:"none"},children:n.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.8","aria-hidden":"true",children:[n.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5"}),n.jsx("circle",{cx:"12",cy:"12",r:"4"}),n.jsx("circle",{cx:"17.3",cy:"6.7",r:"1",fill:"currentColor",stroke:"none"})]})}),n.jsx("a",{href:"#","aria-label":"YouTube",style:{width:28,height:28,borderRadius:"50%",background:"#1a1a1a",display:"grid",placeItems:"center",color:et,border:"1px solid rgba(212,175,55,.25)",textDecoration:"none"},children:n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:n.jsx("path",{d:"M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z"})})})]})]})]})}),n.jsx("style",{children:`
        @media(max-width:1100px){
          .footer-grid{ grid-template-columns: 1fr 1fr 1fr !important; }
        }
        @media(max-width:700px){
          .footer-grid{
            grid-template-columns: 1fr 1fr !important;
            gap: 20px 16px !important;
          }

          .footer-grid > div:first-child{
            grid-column: 1 / -1 !important;
          }
        }
      `})]})}const xw=["Buying a Property","Selling a Property","Property Investment","Site Visit","General Enquiry"],yw=5e3,Tm="hw_lead_popup_sent",ww=7,Nn=({d:e})=>n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e}),Cn={user:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"8",r:"4"}),n.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),phone:n.jsx("path",{d:"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"}),mail:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]}),layers:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"m12 3 9 5-9 5-9-5z"}),n.jsx("path",{d:"m3 13 9 5 9-5"})]}),chat:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"4",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"M8 9h8M8 13h5"})]}),shield:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}),n.jsx("rect",{x:"9.5",y:"11",width:"5",height:"4",rx:".8"}),n.jsx("path",{d:"M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"})]}),city:n.jsx("path",{d:"M3 21h18M5 21V9l4-2v14M9 21V5l5-2v18M14 21V9h5v12M16.5 12v1M16.5 15v1M11 8v1M11 11v1M11 14v1M7 11v1M7 14v1"})},vw={name:"",phone:"",email:"",subject:"",message:"",website:""},bw=()=>{try{const e=Number(localStorage.getItem(Tm));return e&&Date.now()-e<ww*864e5}catch{return!1}};function Zc({context:e=""}){const[t,r]=k.useState(!1),[i,s]=k.useState(vw),[a,o]=k.useState("idle"),[l,c]=k.useState(""),d=h=>m=>s(S=>({...S,[h]:m.target.value}));if(k.useEffect(()=>{if(bw())return;const h=setTimeout(()=>r(!0),yw);return()=>clearTimeout(h)},[]),k.useEffect(()=>{if(!t)return;const h=m=>m.key==="Escape"&&r(!1);return document.addEventListener("keydown",h),()=>document.removeEventListener("keydown",h)},[t]),!t)return null;const u=async h=>{var m,S;if(h.preventDefault(),i.name.trim().length<2)return c("Please enter your name");if(!/^\+?[\d\s-]{10,15}$/.test(i.phone.trim()))return c("Please enter a valid mobile number");if(!i.subject)return c("Please choose what you're interested in");c(""),o("sending");try{await Y.post("/enquiries",{name:i.name.trim(),phone:i.phone.trim(),email:i.email.trim(),subject:i.subject,property:e?`${i.subject} — ${e}`:i.subject,message:i.message.trim()||`${i.subject} (popup form)`,source:"popup",page:window.location.pathname,website:i.website}),o("sent");try{localStorage.setItem(Tm,String(Date.now()))}catch{}}catch(g){o("idle"),c(((S=(m=g==null?void 0:g.response)==null?void 0:m.data)==null?void 0:S.error)||"Could not send right now. Please call us instead.")}};return n.jsx("div",{className:"lp-back",role:"dialog","aria-modal":"true","aria-label":"Get in touch",onClick:()=>r(!1),children:n.jsxs("div",{className:"lp-box",onClick:h=>h.stopPropagation(),children:[n.jsx("i",{className:"lp-corner lp-corner-tl","aria-hidden":"true"}),n.jsx("i",{className:"lp-corner lp-corner-br","aria-hidden":"true"}),n.jsx("button",{type:"button",className:"lp-x",onClick:()=>r(!1),"aria-label":"Close",children:"✕"}),a==="sent"?n.jsxs("div",{className:"lp-done",children:[n.jsx("span",{children:"✓"}),n.jsx("h2",{children:"Thank you!"}),n.jsx("p",{children:"Our property expert will contact you shortly."}),n.jsx("button",{type:"button",className:"lp-submit",onClick:()=>r(!1),children:"Close"})]}):n.jsxs("form",{onSubmit:u,noValidate:!0,children:[n.jsx("span",{className:"lp-eyebrow",children:"TALK TO AN EXPERT"}),n.jsxs("h2",{children:["Find Your ",n.jsx("em",{children:"Dream Property"})]}),n.jsx("p",{className:"lp-sub",children:"Share your details and our property expert will call you back."}),n.jsxs("div",{className:"lp-grid",children:[n.jsxs("label",{children:["Your Name",n.jsxs("span",{className:"lp-field",children:[n.jsx(Nn,{d:Cn.user}),n.jsx("input",{value:i.name,onChange:d("name"),placeholder:"Enter your name",autoComplete:"name"})]})]}),n.jsxs("label",{children:["Phone Number",n.jsxs("span",{className:"lp-field",children:[n.jsx(Nn,{d:Cn.phone}),n.jsx("input",{value:i.phone,onChange:d("phone"),placeholder:"+91 XXXXX XXXXX",inputMode:"tel",autoComplete:"tel"})]})]}),n.jsxs("label",{children:["Email Address",n.jsxs("span",{className:"lp-field",children:[n.jsx(Nn,{d:Cn.mail}),n.jsx("input",{value:i.email,onChange:d("email"),placeholder:"Enter your email",inputMode:"email",autoComplete:"email"})]})]}),n.jsxs("label",{children:["I'm Interested In",n.jsxs("span",{className:"lp-field lp-select",children:[n.jsx(Nn,{d:Cn.layers}),n.jsxs("select",{value:i.subject,onChange:d("subject"),children:[n.jsx("option",{value:"",children:"Select an option"}),xw.map(h=>n.jsx("option",{children:h},h))]})]})]}),n.jsxs("label",{children:["Message",n.jsxs("span",{className:"lp-field lp-area",children:[n.jsx(Nn,{d:Cn.chat}),n.jsx("textarea",{value:i.message,onChange:d("message"),rows:3,placeholder:"Tell us how we can help you..."})]})]}),n.jsx("input",{className:"lp-trap",tabIndex:-1,autoComplete:"off",value:i.website,onChange:d("website"),"aria-hidden":"true"})]}),n.jsxs("p",{className:"lp-safe",children:[n.jsx(Nn,{d:Cn.shield}),n.jsx("i",{"aria-hidden":"true"}),"Your information is safe with us"]}),l&&n.jsx("div",{className:"lp-err",role:"alert",children:l}),n.jsx("button",{type:"submit",className:"lp-submit",disabled:a==="sending",children:a==="sending"?"Sending…":n.jsxs(n.Fragment,{children:["Send Message ",n.jsx("span",{"aria-hidden":"true",children:"→"})]})}),n.jsxs("div",{className:"lp-foot","aria-hidden":"true",children:[n.jsx("i",{}),n.jsx(Nn,{d:Cn.city}),n.jsx("i",{})]})]})]})})}const ko="#D4AF37",Zh="#B9943A";function jw(){const[e,t]=k.useState({hero:[],slider:[],small:[]}),[r,i]=k.useState([]),[s,a]=k.useState([]),[o,l]=k.useState([]),[c,d]=k.useState([]),[u,h]=k.useState(void 0),[m,S]=k.useState([]),[g,N]=k.useState({}),[M,p]=k.useState({}),[f,x]=k.useState(Kc);k.useEffect(()=>{Y.get("/features/headings").then(I=>{var w;return x(Sm((w=I.data)==null?void 0:w.sections))}).catch(()=>{})},[]);const[v,j]=k.useState(!0);k.useEffect(()=>{async function I(){try{const[w,_,Z,R,C,b,L,F,U]=await Promise.all([Y.get("/banners"),Y.get("/properties"),Y.get("/locations"),Y.get("/offers"),Y.get("/builders").catch(()=>({data:[]})),Y.get("/testimonials").catch(()=>({data:null})),Y.get("/recommended").catch(()=>({data:[]})),Y.get("/features/branded").catch(()=>({data:{}})),Y.get("/features/developers").catch(()=>({data:{}}))]);t(w.data),i(_.data||[]),a(Z.data),l(R.data),d(C.data||[]),h(b.data??null),S(L.data||[]),N(F.data||{}),p(U.data||{})}catch(w){console.error(w),h(_=>_===void 0?null:_)}finally{j(!1)}}I()},[]),r.filter(I=>I.category==="recommended").slice(0,4),r.filter(I=>I.category==="trending").slice(0,4),r.filter(I=>I.category==="commercial").slice(0,4),r.filter(I=>I.category==="sco").slice(0,4);const A=r.filter(I=>I.category==="upcoming").slice(0,4),y=r.filter(I=>I.category==="newlaunch").slice(0,4);if(v)return n.jsx("div",{style:{minHeight:"100vh",display:"grid",placeItems:"center",background:"#fff"},children:n.jsxs("div",{style:{textAlign:"center"},children:[n.jsx("div",{style:{width:48,height:48,border:"3px solid #eee",borderTopColor:ko,borderRadius:"50%",animation:"spin 1s linear infinite",margin:"0 auto 12px"}}),n.jsx("div",{style:{fontWeight:600,color:"#6b7280"},children:"Loading Mayadhar Estate luxury..."}),n.jsx("style",{children:`
              @keyframes spin{
                to{
                  transform:rotate(360deg)
                }
              }
            `})]})});const T=[{name:"Studio",sub:"Apartment",dark:!1,img:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=500&fit=crop"},{name:"1 BHK",sub:"Homes",dark:!1,img:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=500&fit=crop"},{name:"2 BHK",sub:"Homes",dark:!1,img:"https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&h=500&fit=crop"},{name:"3 BHK",sub:"Homes",dark:!1,img:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=500&fit=crop"},{name:"4 BHK",sub:"Homes",dark:!1,img:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=500&fit=crop"},{name:"5 BHK",sub:"Homes",dark:!1,img:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&h=500&fit=crop"},{name:"Penthouse",sub:"Homes",dark:!0,img:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=500&fit=crop"}],$=I=>(I||[]).map(w=>w!=null&&w.link?{...w,link:Ll(w.link,r)}:w),z=u||[],G=I=>{const w=Mm(I),_=r.filter(w).length;return _?`${_} ${_===1?"Property":"Properties"}`:"No listings yet"},ee=n.jsxs("section",{className:"container hw-bhk-premium-section",style:{padding:"38px 16px 0"},children:[n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:2},children:[n.jsx("span",{style:{width:42,height:1,background:"#D4AF37",display:"inline-block"}}),n.jsx("span",{style:{fontSize:9,fontWeight:800,letterSpacing:2.5,color:"#9A7A22"},children:f.bhk.eyebrow}),n.jsx("span",{style:{width:42,height:1,background:"#D4AF37",display:"inline-block"}})]}),n.jsx("h2",{style:{fontSize:29,lineHeight:1.08,fontWeight:800,color:"#102A43",margin:"2px 0 3px",fontFamily:"'Playfair Display', Georgia, serif",letterSpacing:"-.5px"},children:n.jsx(tt,{h:f.bhk,style:{color:"#9A7418"}})}),n.jsx("p",{style:{fontSize:11,color:"#64748B",margin:0,lineHeight:1.4},children:f.bhk.description}),n.jsx("div",{className:"bhk-grid hw-bhk-premium-grid",style:{display:"grid",gridTemplateColumns:"repeat(6, minmax(0, 1fr))",gap:9,marginTop:10,overflowX:"auto",paddingBottom:2},children:T.slice(0,6).map((I,w)=>{const _=[{bg:"#FFF8ED",iconBg:"#FFF0D6",icon:"#A87522"},{bg:"#F2F8FD",iconBg:"#DDECF8",icon:"#2871A8"},{bg:"#FFF5F6",iconBg:"#FBE0E3",icon:"#C75B66"},{bg:"#F3F6FC",iconBg:"#DDE7F7",icon:"#31598C"},{bg:"#F2F8F3",iconBg:"#DDEEDC",icon:"#5B7D3C"},{bg:"#F6F2FC",iconBg:"#E7DFF7",icon:"#66509A"}][w],Z=["▦","▰","▰","♟","◇","♛"];return n.jsxs(B,{to:`/search?bhk=${encodeURIComponent(I.name)}`,className:"hw-bhk-premium-card",style:{minWidth:0,borderRadius:7,overflow:"hidden",border:"1px solid #E5E7EB",background:_.bg,display:"block",textDecoration:"none",boxShadow:"0 1px 5px rgba(15,23,42,.04)"},children:[n.jsxs("div",{style:{padding:"8px 8px 7px",minHeight:103},children:[n.jsx("div",{style:{width:27,height:27,borderRadius:"50%",background:_.iconBg,color:_.icon,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:900,marginBottom:7},children:Z[w]}),n.jsx("div",{style:{fontSize:13,lineHeight:1.1,fontWeight:800,color:"#183B5B"},children:I.name}),n.jsx("div",{style:{fontSize:8.5,fontWeight:600,color:"#64748B",marginTop:2},children:[I.sub,I.place].filter(Boolean).join(" ")}),n.jsx("div",{style:{fontSize:8,color:"#64748B",marginTop:8},children:G(I.name)})]}),n.jsxs("div",{style:{height:143,position:"relative",overflow:"hidden"},children:[n.jsx("img",{src:I.img,alt:I.name,style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}),n.jsx("div",{style:{position:"absolute",left:0,right:0,bottom:0,height:38,background:"linear-gradient(to top, rgba(15,23,42,.22), transparent)"}})]})]},I.name)})})]});return n.jsxs("div",{style:{background:"#fcfcfc"},children:[n.jsx(Qe,{}),n.jsxs("section",{className:"hw-home-hero",children:[n.jsx(By,{banners:$(e.hero)}),n.jsx("div",{className:"hw-search-overlay hw-search-flow",children:n.jsx(Uy,{})})]}),n.jsx(Gy,{items:$(m),heading:f.recommended}),n.jsx(Xy,{bhkSection:ee,headings:f,brandedFeature:g,properties:r,locations:s,upcoming:A,newlaunch:y,offers:o,branded:r.filter(I=>I.category==="branded").slice(0,4),luxury:r.filter(I=>I.category==="luxury").slice(0,4)}),n.jsx(tw,{builders:c,properties:r,content:M}),(z==null?void 0:z.length)>0&&n.jsxs("section",{className:"container hw-testimonials-premium",style:{padding:"34px 16px 0"},children:[n.jsxs("section",{className:"container hw-testimonials-premium",children:[n.jsxs("div",{className:"hw-testimonial-heading",children:[n.jsxs("div",{className:"hw-testimonial-eyebrow",children:[n.jsx("span",{}),n.jsx("strong",{children:f.testimonials.eyebrow}),n.jsx("span",{})]}),n.jsx("h2",{children:n.jsx(tt,{h:f.testimonials})}),n.jsx("p",{children:f.testimonials.description})]}),n.jsx(Rm,{items:z,limit:4})]}),n.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",gap:6,marginTop:10},children:[0,1,2,3].map((I,w)=>n.jsx("span",{style:{width:w===0?7:6,height:w===0?7:6,borderRadius:"50%",background:w===0?Zh:"#D1D5DB",display:"none"}},I))})]}),n.jsxs("section",{className:"container hw-why-premium-section",style:{padding:"30px 16px 0"},children:[n.jsxs("div",{style:{textAlign:"center",marginBottom:18},children:[n.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,marginBottom:4},children:[n.jsx("span",{style:{width:34,height:1,background:ko,display:"inline-block"}}),n.jsx("span",{style:{fontSize:10,letterSpacing:2.5,fontWeight:800,color:"#9A7A22"},children:f.trust.eyebrow}),n.jsx("span",{style:{width:34,height:1,background:ko,display:"inline-block"}})]}),n.jsx("h2",{style:{margin:0,fontSize:36,lineHeight:1.08,fontWeight:800,color:"#102A43",fontFamily:"'Playfair Display', Georgia, serif",letterSpacing:"-.4px"},children:n.jsx(tt,{h:f.trust,style:{color:"#9A7418"}})}),n.jsx("p",{style:{margin:"5px auto 0",maxWidth:650,fontSize:12,lineHeight:1.5,color:"#64748B"},children:f.trust.description})]}),n.jsx("div",{className:"hw-why-feature-grid",style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:8},children:[{no:"01",title:"100% Verified Listings",desc:"Every property listing undergoes rigorous physical and legal verification. Genuine photos, accurate pricing, and title ownership put fake listings.",icon:"✓",iconBg:"#FFF0D2",iconColor:"#A66A18",bg:"#FFF9EF",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700&h=520&fit=crop"},{no:"02",title:"Direct Builder Rates",desc:"We connect you directly with top-tier developers, ensuring transparent deal structures, best price guarantees, and zero hidden brokerage charges.",icon:"◇",iconBg:"#E5F0FC",iconColor:"#376D9F",bg:"#F4F9FD",image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&h=520&fit=crop"},{no:"03",title:"Free Guided Site Visits",desc:"Schedule doorstep property site visits with experienced specialists who provide personalized advice tailored to your budget.",icon:"♟",iconBg:"#DDF0DE",iconColor:"#3F7D4C",bg:"#F3FAF3",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&h=520&fit=crop"}].map(I=>n.jsxs("div",{className:"hw-why-feature-card",style:{position:"relative",minWidth:0,overflow:"hidden",borderRadius:6,border:"1px solid #E5E7EB",background:I.bg,display:"flex"},children:[n.jsxs("div",{style:{position:"relative",zIndex:2,width:"58%",padding:"17px 14px 10px",background:I.bg,clipPath:"ellipse(90% 78% at 0% 50%)"},children:[n.jsx("div",{style:{width:34,height:34,borderRadius:"50%",background:I.iconBg,color:I.iconColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,fontWeight:900,marginBottom:6},children:I.icon}),n.jsx("div",{style:{width:26,height:1,background:I.iconColor,opacity:.35,margin:"0 0 5px"}}),n.jsx("div",{style:{fontSize:15,lineHeight:1.12,fontWeight:800,color:"#17324D"},children:I.title}),n.jsx("div",{style:{fontSize:11.2,lineHeight:1.4,color:"#64748B",marginTop:5,maxWidth:170},children:I.desc}),n.jsx("div",{style:{position:"absolute",left:10,bottom:2,fontSize:28,lineHeight:1,fontWeight:800,color:I.iconColor,opacity:.2},children:I.no})]}),n.jsx("div",{style:{position:"absolute",inset:"0 0 0 42%",overflow:"hidden"},children:n.jsx("img",{src:I.image,alt:I.title,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center",display:"block"}})})]},I.title))}),n.jsx("div",{className:"hw-why-stats",style:{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",marginTop:7,background:"#fff",border:"1px solid #E8E1D3",borderRadius:5,overflow:"hidden",boxShadow:"0 2px 8px rgba(15,23,42,.05)"},children:[["25K+","Verified Properties","▦"],["10K+","Happy Customers","♟"],["500+","Top Developers","▦"],["50+","Cities Covered","●"],["24×7","Expert Support","◉"]].map((I,w)=>n.jsxs("div",{style:{minWidth:0,display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"11px 7px",borderRight:w<4?"1px solid #E8E1D3":"none"},children:[n.jsx("div",{style:{width:30,height:30,flexShrink:0,borderRadius:"50%",background:"#FFF7ED",color:Zh,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800},children:I[2]}),n.jsxs("div",{style:{minWidth:0},children:[n.jsx("div",{style:{fontSize:12,lineHeight:1,fontWeight:800,color:"#17324D"},children:I[0]}),n.jsx("div",{style:{fontSize:10,lineHeight:1.25,color:"#64748B",marginTop:2,whiteSpace:"nowrap"},children:I[1]})]})]},I[1]))})]}),n.jsx(mt,{}),n.jsx(Zc,{context:"Homepage"})]})}const kw="/assets/sanjay-rana-Cqxj8OIZ.jpeg",Sw="/assets/maanvender-chauhan-BazozJ2Y.jpeg",Se="#D4AF37",wt="#9A7418",nr="#090909",Xh="#F7F5EF",Ew=[["01","Expertise","Deep market understanding and a commitment to identifying meaningful opportunities. We study projects, locations, developers and pricing closely, so our advice rests on evidence — not noise."],["02","Trust","Transparency, honesty and putting our clients' interests first. Clear information, verified details and straight answers, even when the straight answer is “wait” or “walk away.”"],["03","Personal Guidance","Professional service with a friendly, approachable touch. You will never be treated as a lead in a spreadsheet. We listen first, understand what you are truly looking for, and then guide you accordingly."],["04","Beyond Transactions","Building lasting relationships rather than simply closing deals. Our work does not end at registration. We remain a call away — for the next decision, the next opportunity, the next chapter."]],Nw=[["01","Residential Advisory","Homes, apartments, villas, floors and residential plots across the Tricity — matched to your family, your lifestyle and your budget."],["02","Commercial Advisory","Retail spaces, offices, shop-cum-offices and commercial plots for businesses and investors seeking the right address for growth."],["03","Investment Guidance","Opportunity identification backed by location study, developer track record, approval status and pricing analysis — so you invest with clarity, not speculation."],["04","End-to-End Support","From shortlisting and site visits to negotiation, documentation and registration, we walk with you through every step of the journey."]],Cw=[["01","Listen","We begin with your aspirations, constraints and timeline, not with a list of properties."],["02","Understand","We study your requirement against the market: locations, projects, approvals and true pricing."],["03","Guide","We present verified options with honest pros and cons, and accompany you on site visits."],["04","Decide Together","No pressure, no rush. We help you weigh the decision until it feels right."],["05","Stand By You","Through negotiation, paperwork and registration — and long after, as your real estate partner."]],Rw=[{name:"Mr. Sanjay Rana",role:"Founder",image:kw},{name:"Mr. Maanvender Chauhan",role:"Designated Partner",image:Sw}];function Aw(){const[e,t]=k.useState(void 0);k.useEffect(()=>{let a=!0;return Y.get("/testimonials").then(o=>a&&t(o.data||[])).catch(()=>a&&t(null)),()=>{a=!1}},[]);const r=e||[],[i,s]=k.useState([]);return k.useEffect(()=>{let a=!0;return Y.get("/blogs").then(o=>a&&s((o.data||[]).slice(0,3))).catch(()=>{}),()=>{a=!1}},[]),n.jsxs("div",{className:"about-page",children:[n.jsx(Qe,{}),n.jsxs("section",{className:"about-hero",children:[n.jsx("div",{className:"about-hero-overlay"}),n.jsx("div",{className:"about-hero-glow"}),n.jsx("div",{className:"about-hero-grid"}),n.jsxs("div",{className:"about-container about-hero-inner",children:[n.jsx("div",{className:"about-kicker",children:"MAYADHAR ESTATE"}),n.jsxs("h1",{children:["Beyond Property.",n.jsx("br",{}),n.jsx("span",{children:"Towards Possibility."})]}),n.jsx("p",{children:"Rooted in Values. Guided by Wisdom. Built on Trust."}),n.jsxs("div",{className:"about-hero-actions",children:[n.jsx("a",{href:"/search",className:"about-btn about-btn-gold",children:"Explore Properties"}),n.jsx("a",{href:Il,className:"about-btn about-btn-light",children:"Talk to Us"})]})]})]}),n.jsx("section",{className:"about-section about-who",children:n.jsxs("div",{className:"about-container about-two-col",children:[n.jsxs("div",{className:"about-real-image",children:[n.jsx("img",{src:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=88",alt:"Premium modern home interior"}),n.jsxs("div",{className:"image-overlay-card",children:[n.jsx("span",{children:"20 YEARS OF EXPERIENCE"}),n.jsx("strong",{children:"Mayadhar Estate"}),n.jsx("small",{children:"Real Estate Consultants"})]}),n.jsx("div",{className:"image-corner-number",children:"01"})]}),n.jsxs("div",{className:"about-copy",children:[n.jsx("div",{className:"about-eyebrow",children:"WHO WE ARE"}),n.jsxs("h2",{children:["About ",n.jsx("span",{children:"Mayadhar Estate"})]}),n.jsx("p",{children:"At Mayadhar Estate, we believe real estate is more than buying, selling or investing in property. It is about understanding aspirations, recognising opportunities and helping people build their futures."}),n.jsx("p",{children:"A home is where a family's story unfolds. An investment is where a future takes shape. A commercial space is where an ambition finds its address. Behind every property decision is a life decision — and that is exactly how we approach our work."}),n.jsx("p",{children:"With 20 years of experience, we serve homebuyers, investors and businesses across the Tricity region of Punjab — Chandigarh, Mohali and Panchkula — and in Gurugram and Noida in the NCR, with deep local knowledge, verified information and guidance that puts your interests first, always."}),n.jsxs("div",{className:"about-company",children:[n.jsxs("div",{children:[n.jsx("span",{children:"Business name"}),n.jsx("b",{children:"Mayadhar Estate LLP"})]}),n.jsxs("div",{children:[n.jsx("span",{children:"GST Number"}),n.jsx("b",{children:"GSTIN-03ACJFM6118L1Z3"})]})]})]})]})}),n.jsx("section",{className:"about-section about-values",children:n.jsx("div",{className:"about-container",children:n.jsxs("div",{className:"values-grid",style:{gridTemplateColumns:"repeat(auto-fit, minmax(min(320px, 100%), 1fr))"},children:[n.jsxs("article",{className:"value-card",children:[n.jsxs("div",{className:"value-top",children:[n.jsx("span",{children:"01"}),n.jsx("i",{children:"↗"})]}),n.jsx("h3",{children:"The Meaning of Mayadhar"}),n.jsx("p",{children:"The name Mayadhar draws inspiration from the Sanskrit words Māyā and Dhara — the manifest world, and that which holds or carries it."}),n.jsx("p",{children:"It represents the world of possibilities, spaces and legacies we help create. Every plot of land, every home, every address carries a possibility within it. Our work is to help you see that possibility clearly — and to hold your trust with the same steadiness the name promises."})]}),n.jsxs("article",{className:"value-card",children:[n.jsxs("div",{className:"value-top",children:[n.jsx("span",{children:"02"}),n.jsx("i",{children:"↗"})]}),n.jsx("h3",{children:"Our Philosophy"}),n.jsx("p",{children:"Inspired by the philosophies of Shiva, Shakti and the Siddha traditions, we embrace the pursuit of wisdom, mastery and excellence."}),n.jsx("p",{children:"Shiva represents stillness, clarity and the unshakeable foundation. Shakti represents energy, creation and movement. Together, they reflect what great real estate decisions require: a calm, clear mind and the energy to act at the right moment."}),n.jsx("p",{children:"Siddha signifies accomplishment and perfection. We aspire to be the Siddhas of our industry — through knowledge, experience, dedication and integrity. Mastery, for us, is not a claim. It is a practice, refined with every client, every site visit and every decision we help you make."})]})]})})}),n.jsx("section",{className:"about-section ab-rows-sec",children:n.jsxs("div",{className:"about-container",children:[n.jsxs("div",{className:"about-heading-center",children:[n.jsx("div",{className:"about-eyebrow",children:"WHAT DEFINES US"}),n.jsxs("h2",{children:["The principles behind ",n.jsx("span",{children:"every recommendation."})]})]}),n.jsx("div",{className:"ab-rows",children:Ew.map(([a,o,l])=>n.jsxs("div",{className:"ab-row",children:[n.jsx("span",{className:"ab-row-num",children:a}),n.jsx("h3",{children:o}),n.jsx("p",{children:l})]},o))})]})}),n.jsx("section",{className:"about-section ab-dark",children:n.jsxs("div",{className:"about-container",children:[n.jsxs("div",{className:"about-heading-center",children:[n.jsx("div",{className:"about-eyebrow",children:"WHAT WE DO"}),n.jsxs("h2",{children:["Advice that covers ",n.jsx("span",{children:"the whole journey."})]})]}),n.jsx("div",{className:"ab-cols",children:Nw.map(([a,o,l])=>n.jsxs("div",{className:"ab-col",children:[n.jsx("span",{className:"ab-col-num",children:a}),n.jsx("h3",{children:o}),n.jsx("p",{children:l})]},o))})]})}),n.jsx("section",{className:"about-section ab-steps-sec",children:n.jsxs("div",{className:"about-container",children:[n.jsxs("div",{className:"about-heading-center",children:[n.jsx("div",{className:"about-eyebrow",children:"HOW WE WORK"}),n.jsxs("h2",{children:["Five steps, ",n.jsx("span",{children:"no pressure."})]})]}),n.jsx("ol",{className:"ab-steps",children:Cw.map(([a,o,l])=>n.jsxs("li",{children:[n.jsx("span",{className:"ab-step-dot",children:a}),n.jsx("h3",{children:o}),n.jsx("p",{children:l})]},o))})]})}),n.jsx("section",{className:"about-section ab-quotes-sec",children:n.jsxs("div",{className:"about-container ab-quotes",children:[n.jsxs("blockquote",{children:[n.jsx("small",{children:"OUR VISION"}),n.jsx("p",{children:"To establish Mayadhar Estate as a distinguished and trusted name in real estate, recognised for its integrity, expertise, meaningful relationships and pursuit of excellence."})]}),n.jsxs("blockquote",{children:[n.jsx("small",{children:"OUR PROMISE"}),n.jsx("p",{children:"We don't just help you find a property. We help you understand its value, discover its possibilities and move forward with confidence."})]})]})}),n.jsx("section",{className:"about-section about-leaders",children:n.jsxs("div",{className:"about-container",children:[n.jsxs("div",{className:"about-heading-row",children:[n.jsxs("div",{children:[n.jsx("div",{className:"about-eyebrow",children:"OUR TEAM"}),n.jsxs("h2",{children:["Visionary ",n.jsx("span",{children:"Real Estate Leaders"})]})]}),n.jsx("p",{children:"Experienced professionals bringing market knowledge and client-focused real estate guidance."})]}),n.jsx("div",{className:"leaders-grid",children:Rw.map((a,o)=>n.jsxs("article",{className:"leader-card",children:[n.jsxs("div",{className:"leader-image-wrap",children:[n.jsx("img",{src:a.image,alt:`${a.name} professional portrait`}),n.jsxs("div",{className:"leader-number",children:["0",o+1]})]}),n.jsxs("div",{className:"leader-content",children:[n.jsx("div",{className:"leader-role",children:a.role}),n.jsx("h3",{children:a.name})]})]},a.name))})]})}),i.length>0&&n.jsx("section",{className:"about-section about-news",children:n.jsxs("div",{className:"about-container",children:[n.jsxs("div",{className:"about-heading-row",children:[n.jsxs("div",{children:[n.jsx("div",{className:"about-eyebrow",children:"READ FROM OUR BLOGS & NEWS"}),n.jsxs("h2",{children:["Insights for ",n.jsx("span",{children:"smarter decisions."})]})]}),n.jsxs("a",{href:"/blog/",className:"news-link",children:["View All Articles ",n.jsx("span",{children:"↗"})]})]}),n.jsx("div",{className:"blog-grid",children:i.map(a=>n.jsxs("article",{className:"blog-card",children:[n.jsxs("div",{className:"blog-image",children:[a.image&&n.jsx("img",{src:a.image,alt:a.title}),n.jsx("span",{children:a.category})]}),n.jsxs("div",{className:"blog-content",children:[n.jsx("small",{children:a.publishedAt&&new Date(a.publishedAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}),n.jsx("h3",{children:a.title}),n.jsx("p",{children:a.excerpt}),n.jsxs("a",{href:`/blog/${a.slug}`,children:["Read Article ",n.jsx("span",{children:"→"})]})]})]},a.slug||a.id))})]})}),r.length>0&&n.jsx("section",{className:"about-section about-testimonials hw-testimonials-premium",children:n.jsxs("div",{className:"about-container",children:[n.jsxs("div",{className:"hw-testimonial-heading",children:[n.jsxs("div",{className:"hw-testimonial-eyebrow",children:[n.jsx("span",{}),n.jsx("strong",{children:"REAL STORIES, REAL HOMES"}),n.jsx("span",{})]}),n.jsx("h2",{children:"Customer Testimonials"}),n.jsx("p",{children:"Hear from our happy homeowners who found their dream properties with us."})]}),n.jsx(Rm,{items:r,limit:4})]})}),n.jsx(mt,{}),n.jsx("style",{children:`

        * {
          box-sizing: border-box;
        }


        .about-page {
          min-height: 100vh;
          background: #f7f7f5;
          color: #111111;
          font-family: "Manrope","Inter",Arial,sans-serif;
          overflow: hidden;
          -webkit-font-smoothing: antialiased;
        }


        .about-page,
        .about-page *,
        .about-page input,
        .about-page select,
        .about-page button,
        .about-page textarea {
          font-family: "Manrope","Inter",Arial,sans-serif !important;
        }


        .about-container {
          width: min(1180px, calc(100% - 40px));
          margin: 0 auto;
        }


        /* =====================================================
           HERO
        ===================================================== */

        .about-hero {
          min-height: 500px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          text-align: center;

          background-image: url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;

          color: #fff;
        }

        .about-hero:after {
          display: none;
          content: "";
          position: absolute;

          width: 580px;
          height: 580px;

          right: -180px;
          bottom: -260px;

          border: 1px solid rgba(212,175,55,.34);
          border-radius: 50%;

          box-shadow:
            0 0 0 65px rgba(212,175,55,.045),
            0 0 0 130px rgba(212,175,55,.025);

          pointer-events: none;
        }


        .about-hero-glow {
          display: none;
          position: absolute;

          width: 500px;
          height: 500px;

          right: 10%;
          top: 8%;

          border-radius: 50%;

          background: rgba(212,175,55,.08);

          filter: blur(85px);

          pointer-events: none;
        }


        .about-hero-grid {
          display: none;
        }


        .about-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(90deg, rgba(5,20,38,.92) 0%, rgba(8,23,42,.72) 45%, rgba(5,18,34,.78) 100%);
        }


        .about-hero-inner {
          position: relative;
          z-index: 2;

          width: 100%;

          padding: 120px 20px 70px;

          text-align: center;
        }


        .about-kicker,
        .about-eyebrow {
          color: ${Se};
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 2px;
        }


        .about-hero h1 {
          max-width: 760px;

          margin: 15px auto 0;

          color: #fff;

          font-size: clamp(38px,5vw,64px);
          line-height: 1.08;

          font-weight: 850;

          letter-spacing: -2px;
        }


        .about-hero h1 span {
          color: ${Se};
          display: block;
        }


        .about-hero p {
          max-width: 600px;

          margin: 20px auto 0;

          color: rgba(255,255,255,.78);

          font-size: 14px;
          line-height: 1.8;
        }


        /* ---- About: section designs ---- */
        .about-company { margin-top: 22px; padding: 18px 22px; border: 1px solid rgba(154,116,24,.35); border-left: 4px solid ${Se}; border-radius: 10px; background: #fffdf6; display: grid; gap: 10px; }
        .about-company div { display: grid; grid-template-columns: 120px 1fr; gap: 12px; align-items: baseline; font-size: 14px; }
        .about-company span { color: ${wt}; font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; }
        .about-company b { color: #111; font-weight: 700; line-height: 1.5; }
        .about-company a { color: inherit; text-decoration: none; }
        @media (max-width: 560px) { .about-company div { grid-template-columns: 1fr; gap: 2px; } }

        .ab-rows-sec { background: ${Xh}; }
        .ab-rows { max-width: 980px; margin: 36px auto 0; }
        .ab-row { display: grid; grid-template-columns: 90px 240px 1fr; gap: 24px; align-items: baseline; padding: 26px 0; border-top: 1px solid rgba(9,9,9,.14); }
        .ab-row:last-child { border-bottom: 1px solid rgba(9,9,9,.14); }
        .ab-row-num { font-size: 44px; font-weight: 800; line-height: 1; color: transparent; -webkit-text-stroke: 1.2px ${wt}; }
        .ab-row h3 { margin: 0; font-size: 20px; color: ${nr}; }
        .ab-row p { margin: 0; color: #555; font-size: 14.5px; line-height: 1.8; }

        .ab-dark { background: ${nr}; }
        .ab-dark .about-heading-center h2 { color: #fff; }
        .ab-dark .about-heading-center h2 span { color: ${Se}; }
        .ab-cols { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 44px; }
        .ab-col { padding: 6px 28px; border-left: 1px solid rgba(212,175,55,.35); }
        .ab-col:first-child { border-left: 0; padding-left: 0; }
        .ab-col-num { display: block; color: ${Se}; font-size: 12px; font-weight: 800; letter-spacing: 2px; margin-bottom: 14px; }
        .ab-col h3 { margin: 0 0 12px; font-size: 19px; color: #fff; }
        .ab-col p { margin: 0; color: rgba(255,255,255,.68); font-size: 13.5px; line-height: 1.8; }

        .ab-steps-sec { background: #fff; }
        .ab-steps { list-style: none; margin: 48px 0 0; padding: 0; display: grid; grid-template-columns: repeat(5, 1fr); position: relative; }
        .ab-steps::before { content: ""; position: absolute; top: 25px; left: 10%; right: 10%; height: 2px; background: linear-gradient(90deg, ${Se}, ${wt}); opacity: .55; }
        .ab-steps li { position: relative; text-align: center; padding: 0 14px; }
        .ab-step-dot { position: relative; z-index: 1; display: inline-grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: ${nr}; color: ${Se}; font-weight: 800; font-size: 14px; border: 3px solid #fff; box-shadow: 0 0 0 1.5px ${Se}; }
        .ab-steps h3 { margin: 18px 0 8px; font-size: 18px; color: ${nr}; }
        .ab-steps p { margin: 0; color: #666; font-size: 13.5px; line-height: 1.75; }

        .ab-quotes-sec { background: linear-gradient(135deg, #fbf3da 0%, ${Xh} 60%); }
        .ab-quotes { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
        .ab-quotes blockquote { margin: 0; position: relative; padding-top: 38px; }
        .ab-quotes blockquote::before { content: "“"; position: absolute; top: -22px; left: -4px; font-size: 110px; line-height: 1; font-family: Georgia, serif; color: ${Se}; opacity: .8; }
        .ab-quotes small { display: block; font-size: 11px; font-weight: 800; letter-spacing: 2.5px; color: ${wt}; margin-bottom: 14px; }
        .ab-quotes p { margin: 0; font-size: 24px; line-height: 1.5; font-weight: 600; color: ${nr}; font-family: Georgia, "Times New Roman", serif; }

        @media (max-width: 980px) {
          .ab-row { grid-template-columns: 70px 1fr; }
          .ab-row p { grid-column: 2; }
          .ab-cols { grid-template-columns: 1fr 1fr; row-gap: 34px; }
          .ab-col:nth-child(3) { border-left: 0; padding-left: 0; }
          .ab-steps { grid-template-columns: 1fr; row-gap: 26px; }
          .ab-steps::before { top: 0; bottom: 0; left: 25px; right: auto; width: 2px; height: auto; }
          .ab-steps li { text-align: left; padding: 0 0 0 76px; }
          .ab-step-dot { position: absolute; left: 0; top: 0; }
          .ab-quotes { grid-template-columns: 1fr; gap: 44px; }
        }
        @media (max-width: 560px) {
          .ab-row { grid-template-columns: 1fr; gap: 8px; }
          .ab-row p { grid-column: auto; }
          .ab-cols { grid-template-columns: 1fr; }
          .ab-col, .ab-col:first-child { border-left: 0; padding-left: 0; border-top: 1px solid rgba(212,175,55,.35); padding-top: 22px; }
          .ab-col:first-child { border-top: 0; padding-top: 0; }
          .ab-quotes p { font-size: 20px; }
        }

        .about-hero-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          margin-top: 30px;
        }


        .about-btn {
          min-height: 48px;

          padding: 0 24px;

          border-radius: 8px;

          display: inline-flex;

          align-items: center;
          justify-content: center;

          text-decoration: none;

          font-size: 12px;
          font-weight: 800;

          transition: .25s ease;
        }


        .about-btn-gold {
          background: ${Se};
          color: #111;
        }


        .about-btn-gold:hover {
          background: #e6c454;
          transform: translateY(-2px);
        }


        .about-btn-light {
          border: 1px solid rgba(255,255,255,.28);
          color: #fff;
          background: rgba(255,255,255,.05);
        }


        .about-btn-light:hover {
          background: #fff;
          color: #111;
        }


        .hero-scroll-label {
          margin-top: 80px;

          color: rgba(255,255,255,.4);

          font-size: 9px;
          letter-spacing: 2px;
          font-weight: 800;
        }


        .hero-scroll-label span {
          color: ${Se};
          font-size: 15px;
          margin-left: 8px;
        }


        /* =====================================================
           STATS
        ===================================================== */

        .about-stats-wrap {
          position: relative;
          z-index: 5;

          margin-top: -55px;
        }


        .about-stats {
          display: grid;

          grid-template-columns: repeat(4,1fr);

          background: #fff;

          border: 1px solid #e7e4dc;

          border-radius: 18px;

          box-shadow: 0 18px 50px rgba(0,0,0,.08);

          overflow: hidden;
        }


        .about-stats div {
          padding: 27px 25px;

          border-right: 1px solid #eeeae1;
        }


        .about-stats div:last-child {
          border-right: 0;
        }


        .about-stats strong {
          display: block;

          font-size: 30px;
          font-weight: 900;

          color: ${nr};
        }


        .about-stats span {
          display: block;

          margin-top: 5px;

          color: #777;

          font-size: 11px;
          font-weight: 700;
        }


        /* =====================================================
           GENERAL SECTIONS
        ===================================================== */

        .about-section {
          padding: 56px 0;
        }


        .about-who,
        .about-leaders,
        .about-testimonials {
          background: #fff;
        }


        .about-values,
        .about-news {
          background: #f7f7f5;
        }


        /* =====================================================
           WHO WE ARE
        ===================================================== */

        .about-two-col {
          display: grid;

          grid-template-columns: .95fr 1.05fr;

          gap: 55px;

          align-items: center;
        }


        .about-real-image {
          height: 470px;

          position: relative;

          border-radius: 22px;

          overflow: hidden;

          background: #111;

          box-shadow: 0 24px 60px rgba(0,0,0,.12);
        }


        .about-real-image img {
          width: 100%;
          height: 100%;

          object-fit: cover;

          display: block;
        }


        .about-real-image:after {
          content: "";

          position: absolute;

          inset: 0;

          background:
            linear-gradient(
              to top,
              rgba(0,0,0,.58),
              transparent 55%
            );

          pointer-events: none;
        }


        .image-overlay-card {
          position: absolute;

          z-index: 2;

          left: 26px;
          bottom: 26px;

          color: #fff;
        }


        .image-overlay-card span {
          display: block;

          color: ${Se};

          font-size: 10px;

          letter-spacing: 2px;

          font-weight: 800;
        }


        .image-overlay-card strong {
          display: block;

          margin-top: 5px;

          font-size: 28px;

          font-weight: 900;
        }


        .image-overlay-card small {
          display: block;

          margin-top: 2px;

          color: rgba(255,255,255,.72);

          font-size: 11px;
        }


        .image-corner-number {
          position: absolute;

          z-index: 2;

          right: 24px;
          top: 20px;

          color: rgba(255,255,255,.75);

          font-size: 12px;

          font-weight: 900;

          letter-spacing: 2px;
        }


        .about-copy h2,
        .about-heading-center h2,
        .about-heading-row h2 {
          margin: 13px 0 18px;

          color: #111;

          font-size: 36px;

          line-height: 1.08;

          letter-spacing: -2px;

          font-weight: 900;
        }


        .about-copy h2 {
          max-width: 620px;
        }


        .about-copy p {
          max-width: 650px;

          margin: 0 0 15px;

          color: #626262;

          font-size: 14px;

          line-height: 1.9;
        }


        .about-points {
          display: grid;

          grid-template-columns: 1fr 1fr;

          gap: 13px 20px;

          margin-top: 28px;
        }


        .about-points div {
          color: #333;

          font-size: 12px;

          font-weight: 750;
        }


        .about-points b {
          color: ${wt};

          margin-right: 7px;
        }


        /* =====================================================
           HEADINGS
        ===================================================== */

        .about-heading-center {
          max-width: 760px;

          margin: 0 auto 32px;

          text-align: center;
        }


        .about-heading-center h2 {
          margin-bottom: 12px;
        }


        .about-heading-center h2 span,
        .about-heading-row h2 span {
          color: ${wt};
        }


        .about-heading-center p,
        .about-heading-row > p {
          margin: 0;

          color: #777;

          font-size: 13px;

          line-height: 1.75;
        }


        /* =====================================================
           VALUES
        ===================================================== */

        .values-grid {
          display: grid;

          grid-template-columns: repeat(3,1fr);

          gap: 16px;
        }


        .value-card {
          min-height: 205px;

          padding: 25px;

          border: 1px solid #e4e0d7;

          border-radius: 16px;

          background: #fff;

          transition: .25s ease;
        }


        .value-card:hover {
          transform: translateY(-5px);

          border-color: rgba(212,175,55,.65);

          box-shadow: 0 18px 40px rgba(0,0,0,.07);
        }


        .value-top {
          display: flex;

          align-items: center;

          justify-content: space-between;
        }


        .value-top span {
          color: ${wt};

          font-size: 11px;

          font-weight: 900;

          letter-spacing: 1px;
        }


        .value-top i {
          color: #c6c0b4;

          font-style: normal;

          font-size: 17px;
        }


        .value-card h3 {
          margin: 38px 0 8px;

          font-size: 19px;

          color: #111;
        }


        .value-card p + p { margin-top: 12px; }

        .value-card p {
          margin: 0;

          color: #777;

          font-size: 11.5px;

          line-height: 1.7;
        }


        /* =====================================================
           LEADERS
        ===================================================== */

        .about-heading-row {
          display: flex;

          align-items: end;

          justify-content: space-between;

          gap: 40px;

          margin-bottom: 32px;
        }


        .about-heading-row h2 {
          max-width: 720px;

          margin-bottom: 0;
        }


        .about-heading-row > p {
          max-width: 330px;

          padding-bottom: 4px;
        }


        .leaders-grid {
          display: grid;

          grid-template-columns: repeat(auto-fit, minmax(240px, 320px));
          justify-content: start;

          gap: 24px;
        }


        .leader-card {
          border: 1px solid #e5e1d9;

          border-radius: 18px;

          background: #fff;

          overflow: hidden;

          transition: .25s ease;
        }


        .leader-card:hover {
          transform: translateY(-5px);

          box-shadow: 0 20px 45px rgba(0,0,0,.08);
        }


        .leader-image-wrap { height: auto !important; aspect-ratio: 4 / 5; }
        .leader-image-wrap img { object-position: center top !important; }
        .leader-card:hover .leader-image-wrap img { transform: none !important; }

        .leader-image-wrap {
          height: 310px;

          position: relative;

          background: #e9e5dc;

          overflow: hidden;
        }


        .leader-image-wrap img {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;
          object-position: center top;

          filter: saturate(.88);

          transition: .4s ease;
        }


        .leader-card:hover .leader-image-wrap img {
          transform: scale(1.04);
        }


        .leader-image-wrap:after {
          content: "";

          position: absolute;

          inset: 0;

          background:
            linear-gradient(
              to top,
              rgba(0,0,0,.25),
              transparent 55%
            );

          pointer-events: none;
        }


        .leader-number {
          position: absolute;

          z-index: 2;

          right: 16px;
          top: 15px;

          color: #fff;

          font-size: 24px;

          font-weight: 900;

          text-shadow: 0 2px 10px rgba(0,0,0,.3);
        }


        .leader-content {
          padding: 21px 19px 23px;
        }


        .leader-role {
          color: ${wt};

          font-size: 9px;

          font-weight: 800;

          text-transform: uppercase;

          letter-spacing: 1.4px;
        }


        .leader-card h3 {
          margin: 7px 0 7px;

          font-size: 15px;

          color: #111;
        }


        .leader-card p {
          margin: 0;

          color: #777;

          font-size: 11px;

          line-height: 1.7;
        }


        /* =====================================================
           BLOG
        ===================================================== */

        .news-link {
          flex: 0 0 auto;

          color: #111;

          font-size: 11px;

          font-weight: 800;

          text-decoration: none;

          border-bottom: 1px solid ${Se};

          padding-bottom: 6px;
        }


        .news-link span {
          color: ${wt};

          margin-left: 6px;
        }


        .blog-grid {
          display: grid;

          grid-template-columns: repeat(3,1fr);

          gap: 18px;
        }


        .blog-card {
          background: #fff;

          border: 1px solid #e4e0d7;

          border-radius: 17px;

          overflow: hidden;

          transition: .25s ease;
        }


        .blog-card:hover {
          transform: translateY(-4px);

          box-shadow: 0 18px 42px rgba(0,0,0,.08);
        }


        .blog-image {
          height: 230px;

          position: relative;

          overflow: hidden;

          background: #ddd;
        }


        .blog-image img {
          width: 100%;
          height: 100%;

          object-fit: cover;

          display: block;

          transition: .4s ease;
        }


        .blog-card:hover .blog-image img {
          transform: scale(1.04);
        }


        .blog-image span {
          position: absolute;

          left: 15px;
          top: 15px;

          padding: 7px 9px;

          background: rgba(0,0,0,.72);

          color: ${Se};

          font-size: 8px;

          font-weight: 800;

          letter-spacing: 1px;
        }


        .blog-content {
          padding: 22px;
        }


        .blog-content small {
          color: ${wt};

          font-size: 9px;

          font-weight: 800;

          letter-spacing: 1.5px;
        }


        .blog-content h3 {
          margin: 11px 0 9px;

          color: #111;

          font-size: 18px;

          line-height: 1.3;
        }


        .blog-content p {
          margin: 0;

          color: #777;

          font-size: 11px;

          line-height: 1.7;
        }


        .blog-content a {
          display: inline-block;

          margin-top: 17px;

          color: #111;

          text-decoration: none;

          font-size: 10px;

          font-weight: 800;
        }


        .blog-content a span {
          color: ${wt};

          margin-left: 5px;
        }


        /* =====================================================
           OLD TESTIMONIAL CSS
           Kept for compatibility
        ===================================================== */

        .testimonial-grid {
          display: grid;

          grid-template-columns: repeat(3,1fr);

          gap: 16px;
        }


        .testimonial-card {
          position: relative;

          padding: 30px 25px 25px;

          border: 1px solid #e5e1d9;

          border-radius: 17px;

          background: #fff;

          transition: .25s ease;
        }


        .testimonial-card:hover {
          transform: translateY(-4px);

          box-shadow: 0 16px 38px rgba(0,0,0,.06);
        }


        .quote-mark {
          color: ${Se};

          font-family: Georgia,serif !important;

          font-size: 56px;

          line-height: .6;
        }


        .testimonial-card > p {
          margin: 20px 0 25px;

          color: #555;

          font-size: 12px;

          line-height: 1.85;
        }


        .testimonial-person {
          display: flex;

          align-items: center;

          gap: 11px;

          border-top: 1px solid #eee9df;

          padding-top: 17px;
        }


        .testimonial-initial {
          width: 38px;
          height: 38px;

          border-radius: 50%;

          display: grid;

          place-items: center;

          background: #111;

          color: ${Se};

          font-size: 13px;

          font-weight: 900;

          flex: 0 0 auto;
        }


        .testimonial-person strong {
          display: block;

          color: #111;

          font-size: 11px;
        }


        .testimonial-person span {
          display: block;

          margin-top: 3px;

          color: #888;

          font-size: 9px;
        }


        /* =====================================================
           CTA
        ===================================================== */

        .about-cta {
          padding: 42px 0;

          background: #0b0b0b;

          color: #fff;
        }


        .about-cta-inner {
          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 35px;
        }


        .about-cta .about-eyebrow.light {
          color: ${Se};
        }


        .about-cta h2 {
          margin: 10px 0 8px;

          font-size: 36px;

          line-height: 1.08;

          letter-spacing: -1.5px;
        }


        .about-cta p {
          margin: 0;

          color: rgba(255,255,255,.65);

          font-size: 13px;
        }


        /* =====================================================
           HOME STYLE TESTIMONIALS
        ===================================================== */

        .hw-testimonials-premium {
          background: #fff;
        }


        .hw-testimonial-heading {
          text-align: center;

          margin: 0 auto 26px;
        }


        .hw-testimonial-eyebrow {
          display: flex;

          align-items: center;

          justify-content: center;

          gap: 10px;

          margin-bottom: 10px;
        }


        .hw-testimonial-eyebrow span {
          width: 28px;

          height: 1px;

          background: #D4AF37;
        }


        .hw-testimonial-eyebrow strong {
          color: #9A7418;

          font-size: 9px;

          font-weight: 900;

          letter-spacing: 1.8px;
        }


        .hw-testimonial-heading h2 {
          margin: 0 0 9px;

          color: #111;

          font-size: 30px;

          line-height: 1.12;

          letter-spacing: -1.2px;

          font-weight: 900;
        }


        .hw-testimonial-heading p {
          margin: 0;

          color: #777;

          font-size: 12px;

          line-height: 1.7;
        }


        .hw-testimonial-grid {
          display: grid;

          grid-template-columns: repeat(4, minmax(0, 1fr));

          gap: 10px;
        }


        .hw-testimonial-card {
          min-width: 0;

          height: 190px;

          padding: 12px;

          border: 1px solid #e5e7eb;

          border-radius: 12px;

          background: #fff;

          box-shadow:
            0 3px 12px rgba(15,23,42,.05);

          display: flex;

          flex-direction: column;

          overflow: hidden;

          box-sizing: border-box;
        }


        .hw-testimonial-card:nth-child(1) {
          background: #fffaf1;
        }


        .hw-testimonial-card:nth-child(2) {
          background: #f5fbff;
        }


        .hw-testimonial-card:nth-child(3) {
          background: #fff7f8;
        }


        .hw-testimonial-card:nth-child(4) {
          background: #f4fbf6;
        }


        .hw-testimonial-top {
          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 8px;
        }


        .hw-review-icon {
          width: 28px;
          height: 28px;

          border-radius: 8px;

          display: grid;

          place-items: center;

          font-family: Georgia, serif !important;

          font-size: 22px;

          line-height: 1;

          flex: 0 0 auto;
        }


        .hw-google {
          display: flex;

          align-items: center;

          gap: 5px;

          color: #6b7280;

          font-size: 9px;

          font-weight: 800;
        }


        .google-g {
          font-size: 13px;

          font-weight: 900;
        }


        .hw-testimonial-stars {
          margin-top: 7px;

          color: #f59e0b;

          font-size: 11px;

          letter-spacing: 1px;

          line-height: 1;
        }


        .hw-testimonial-review {
          margin-top: 8px;

          color: #374151;

          font-size: 10px;

          line-height: 1.55;

          display: -webkit-box;

          -webkit-line-clamp: 4;

          -webkit-box-orient: vertical;

          overflow: hidden;

          flex: 1;
        }


        .hw-testimonial-user {
          display: flex;

          align-items: center;

          gap: 8px;

          margin-top: 8px;
        }


        .hw-testimonial-avatar {
          width: 29px;
          height: 29px;

          border-radius: 50%;

          display: grid;

          place-items: center;

          font-size: 9px;

          font-weight: 900;

          flex: 0 0 auto;
        }


        .hw-testimonial-user-info {
          min-width: 0;
        }


        .hw-testimonial-name {
          color: #111827;

          font-size: 10px;

          font-weight: 900;

          white-space: nowrap;

          overflow: hidden;

          text-overflow: ellipsis;
        }


        .hw-testimonial-verified {
          margin-top: 2px;

          color: #16a34a;

          font-size: 7px;

          font-weight: 900;

          letter-spacing: .7px;
        }


        /* =====================================================
           TABLET
        ===================================================== */

        @media (max-width: 1000px) {

          .about-hero h1 {
            font-size: 48px;
          }


          .about-two-col {
            gap: 40px;
          }


          .leaders-grid {
            grid-template-columns: repeat(2,1fr);
          }


          .leader-image-wrap {
            height: 340px;
          }

        }


        /* =====================================================
           MOBILE 760
        ===================================================== */

        @media (max-width: 760px) {

          .about-container {
            width: min(100% - 24px,1180px);
          }


          .about-hero {
            min-height: 390px;
          }


          .about-hero-inner {
            padding: 100px 18px 55px;
          }


          .about-hero h1 {
            font-size: 38px;

            line-height: 1.08;

            letter-spacing: -1px;
          }


          .about-hero p {
            font-size: 12px;

            line-height: 1.7;
          }


          .about-section {
            padding: 40px 0;
          }


          .about-two-col {
            grid-template-columns: 1fr;

            gap: 28px;
          }


          .about-real-image {
            height: 330px;

            border-radius: 19px;
          }


          .about-copy h2,
          .about-heading-center h2,
          .about-heading-row h2 {
            font-size: 32px;

            line-height: 1.1;

            letter-spacing: -1.2px;
          }


          .about-copy p {
            font-size: 12px;

            line-height: 1.75;
          }


          .about-points {
            grid-template-columns: 1fr;

            gap: 10px;
          }


          .values-grid {
            grid-template-columns: 1fr 1fr;

            gap: 10px;
          }


          .value-card {
            min-height: 190px;

            padding: 19px;
          }


          .value-card h3 {
            margin-top: 28px;

            font-size: 16px;
          }


          .value-card p {
            font-size: 10.5px;
          }


          .about-heading-row {
            align-items: flex-start;

            flex-direction: column;

            gap: 18px;

            margin-bottom: 28px;
          }


          .about-heading-row > p {
            max-width: 100%;
          }


          .leaders-grid {
            grid-template-columns: 1fr 1fr;

            gap: 10px;
          }


          .leader-image-wrap {
            height: 240px;
          }


          .leader-content {
            padding: 16px 14px 18px;
          }


          .leader-card h3 {
            font-size: 13px;
          }


          .leader-card p {
            font-size: 10px;
          }


          .blog-grid {
            grid-template-columns: 1fr;

            gap: 12px;
          }


          .blog-image {
            height: 220px;
          }


          .testimonial-grid {
            grid-template-columns: 1fr;

            gap: 12px;
          }


          .about-cta-inner {
            flex-direction: column;

            align-items: flex-start;
          }


          .about-cta .about-btn {
            width: 100%;
          }


          .hw-testimonial-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }


          .hw-testimonial-card {
            height: 150px;
          }


          .hw-testimonial-heading h2 {
            font-size: 27px;
          }

        }


        /* =====================================================
           MOBILE 520
        ===================================================== */

        @media (max-width: 520px) {

          .about-container {
            width: min(100% - 20px,1180px);
          }


          .about-hero {
            min-height: 390px;
          }


          .about-hero-inner {
            padding: 100px 16px 52px;
          }


          .about-kicker {
            font-size: 8px;

            letter-spacing: 1.5px;
          }


          .about-hero p {
            max-width: 100%;

            font-size: 12px;

            line-height: 1.7;
          }


          .about-section {
            padding: 34px 0;
          }


          .about-heading-center {
            margin-bottom: 26px;
          }


          .about-copy h2,
          .about-heading-center h2,
          .about-heading-row h2 {
            font-size: 30px;

            line-height: 1.1;

            letter-spacing: -1px;

            margin: 9px 0 13px;
          }


          .about-eyebrow {
            font-size: 8px;

            letter-spacing: 1.5px;
          }


          .about-real-image {
            height: 270px;

            border-radius: 17px;
          }


          .image-overlay-card {
            left: 17px;

            bottom: 17px;
          }


          .image-overlay-card strong {
            font-size: 21px;
          }


          .about-points {
            gap: 9px;

            margin-top: 20px;
          }


          .values-grid {
            gap: 8px;
          }


          .value-card {
            min-height: 165px;

            padding: 15px;

            border-radius: 12px;
          }


          .value-card h3 {
            margin-top: 23px;

            font-size: 14px;
          }


          .value-card p {
            font-size: 9.5px;

            line-height: 1.55;
          }


          .leaders-grid {
            gap: 8px;
          }


          .leader-image-wrap {
            height: 185px;
          }


          .leader-content {
            padding: 12px 10px 14px;
          }


          .leader-card h3 {
            font-size: 11.5px;
          }


          .leader-role {
            font-size: 7.5px;
          }


          .leader-card p {
            font-size: 9px;

            line-height: 1.55;
          }


          .blog-content {
            padding: 17px;
          }


          .testimonial-card {
            padding: 22px 18px 19px;
          }


          .about-cta {
            padding: 42px 0;
          }


          .hw-testimonial-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));

            gap: 8px;
          }


          .hw-testimonial-card {
            height: 145px;

            padding: 10px;

            border-radius: 10px;
          }


          .hw-testimonial-heading h2 {
            font-size: 25px;
          }


          .hw-testimonial-heading p {
            font-size: 10px;
          }


          .hw-testimonial-review {
            font-size: 8.5px;

            line-height: 1.45;

            -webkit-line-clamp: 4;
          }


          .hw-testimonial-avatar {
            width: 25px;
            height: 25px;

            font-size: 8px;
          }


          .hw-testimonial-name {
            font-size: 8.5px;
          }


          .hw-testimonial-verified {
            font-size: 6.5px;
          }

        }


        /* =====================================================
           MOBILE 420
        ===================================================== */

        @media (max-width: 420px) {

          .about-hero h1 {
            font-size: 36px;

            letter-spacing: -.8px;
          }


          .about-real-image {
            height: 260px;
          }


          .values-grid,
          .leaders-grid {
            grid-template-columns: 1fr 1fr;
          }


          .leader-image-wrap {
            height: 180px;
          }


          .leader-content {
            padding: 12px 10px 14px;
          }


          .leader-card h3 {
            font-size: 11px;
          }


          .leader-role {
            font-size: 7px;
          }


          .leader-card p {
            font-size: 8.7px;

            line-height: 1.5;
          }

        }

      `})]})}const Jh=(e="")=>{if(!e)return"";try{return new URL(e,window.location.origin).href}catch{return""}},Mw=e=>[["name","description",e.description],["property","og:title",e.title],["property","og:description",e.description],["property","og:type",e.type||"website"],["property","og:url",e.url],["property","og:image",Jh(e.image)],["property","og:site_name","Mayadhar Estate"],["name","twitter:card",e.image?"summary_large_image":"summary"],["name","twitter:title",e.title],["name","twitter:description",e.description],["name","twitter:image",Jh(e.image)]];function Br(e){const t=[],r=document.title;e.title&&(document.title=e.title),t.push(()=>{document.title=r});for(const[i,s,a]of Mw(e)){let o=document.head.querySelector(`meta[${i}="${s}"]`);const l=!o,c=o==null?void 0:o.getAttribute("content");a&&(l&&(o=document.createElement("meta"),o.setAttribute(i,s),document.head.appendChild(o)),o.setAttribute("content",a),t.push(()=>l?o.remove():o.setAttribute("content",c??"")))}if(e.url){let i=document.head.querySelector('link[rel="canonical"]');const s=!i,a=i==null?void 0:i.getAttribute("href");s&&(i=document.createElement("link"),i.rel="canonical",document.head.appendChild(i)),i.href=e.url,t.push(()=>s?i.remove():i.setAttribute("href",a??""))}return()=>t.reverse().forEach(i=>i())}const Tw=(e="",t)=>{const r=String(e).replace(/\s+/g," ").trim();return r.length>t?r.slice(0,r.lastIndexOf(" ",t-1)>40?r.lastIndexOf(" ",t-1):t-1).replace(/[,.;:\s]+$/,"")+"…":r},Pw=(e={})=>{const t=String(e.title||"").trim(),r=e.price||e.priceRange,i=[t&&`${t}${e.developer?` by ${e.developer}`:""}${e.location?` at ${e.location}`:""}.`,e.bhk&&`${e.bhk}${r?` from ${r}`:""}.`,"Check the price list, floor plans, amenities and RERA details on Mayadhar Estate."].filter(Boolean).join(" ");return{title:String(e.seoTitle||"").trim()||(t?`${t} | Price & Floor Plans | Mayadhar Estate`:""),description:String(e.seoDescription||"").trim()||Tw(e.overview||i,160)}},Pm=["q","city","locality","type","budget","bhk","status","category"];let eu=null;const zm=()=>eu||(eu=Y.get("/seo-pages").then(e=>Array.isArray(e.data)?e.data:[]).catch(()=>(eu=null,[]))),gs=new Map;async function zw(e){const t=String(e||"").toLowerCase();return(await zm()).some(i=>i.slug===t)?(gs.has(t)||gs.set(t,Y.get(`/seo-pages/${encodeURIComponent(t)}`).then(i=>i.data).catch(()=>(gs.delete(t),null))),gs.get(t)):null}const tu=e=>{const t=new URLSearchParams;return Pm.forEach(r=>(e==null?void 0:e[r])&&t.set(r,e[r])),t},nu=e=>String(e||"").trim().toLowerCase().replace(/[-_\s]+/g," "),Ow=(e,t)=>Pm.every(r=>nu(e[r])===nu(t[r])),Lw=["q","city","locality","type","budget","bhk","status","category","sort"],Iw=(e,t)=>{var r;return((r=e.find(([i])=>i===t))==null?void 0:r[1])||t},Rn="#D4AF37",vt="#9A7418",xs="#090909";function _w({faqs:e,title:t}){const[r,i]=k.useState(0),s={"@context":"https://schema.org","@type":"FAQPage",mainEntity:e.map(a=>({"@type":"Question",name:a.question,acceptedAnswer:{"@type":"Answer",text:a.answer}}))};return n.jsxs("section",{className:"seo-faqs",children:[n.jsx("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(s).replace(/</g,"\\u003c")}}),n.jsx("h2",{children:"Frequently Asked Questions"}),n.jsxs("p",{className:"seo-faqs-sub",children:["About ",t]}),n.jsx("div",{className:"seo-faqs-list",children:e.map((a,o)=>n.jsxs("div",{className:`seo-faq${r===o?" open":""}`,children:[n.jsxs("button",{type:"button",onClick:()=>i(r===o?-1:o),"aria-expanded":r===o,children:[n.jsx("span",{children:a.question}),n.jsx("i",{"aria-hidden":"true",children:r===o?"−":"+"})]}),r===o&&n.jsx("p",{children:a.answer})]},o))})]})}function Om({seoPage:e=null}){var C;const[t,r]=Fc(),i=zt(),s=k.useMemo(()=>e?tu(e):t,[e,t]),a=(b,L)=>{if(!e)return r(b,L);const F=new URLSearchParams(b).toString();i(`/search${F?`?${F}`:""}`)},[o,l]=k.useState([]),[c,d]=k.useState([]),[u,h]=k.useState(!0),[m,S]=k.useState(!1),g=Qh(s),[N,M]=k.useState(g.q);k.useEffect(()=>{Promise.all([Y.get("/properties"),Y.get("/offers").catch(()=>({data:[]}))]).then(([b,L])=>{l(Array.isArray(b.data)?b.data:[]),d((L.data||[]).map(F=>F.title).filter(Boolean))}).catch(()=>l([])).finally(()=>h(!1))},[]);const p=k.useMemo(()=>fw(o,g,{offerTitles:c}),[o,c,s.toString()]),f=(b,L)=>{const F={...g,[b]:L};b==="city"&&(F.locality="");const U=new URLSearchParams;Lw.forEach(ne=>F[ne]&&U.set(ne,F[ne])),a(U,{replace:!0})};k.useEffect(()=>{const b=setTimeout(()=>{N.trim()!==g.q&&f("q",N.trim())},350);return()=>clearTimeout(b)},[N]),k.useEffect(()=>{M(g.q)},[s.get("q"),s.get("location")]);const x=()=>{M(""),a({},{replace:!0})},v=[g.q&&["q",`“${g.q}”`],g.city&&["city",g.city],g.locality&&["locality",g.locality],g.type&&["type",g.type.replace(/-/g," ")],g.budget&&["budget",Hh(Fl(g.budget))||g.budget],g.bhk&&["bhk",g.bhk],g.status&&["status",g.status.replace(/-/g," ")],g.category&&["category",Iw(bo,g.category)]].filter(Boolean),j=g.locality||g.city||"Chandigarh",A=Vh.some(b=>b.items.some(([L])=>L===g.type)),y=qh.some(b=>b.value===g.budget),T=Kh.includes(g.status),$=g.city?[{city:g.city,localities:Fy(g.city)}]:Kn.filter(b=>b.localities.length),[z,G]=k.useState([]);k.useEffect(()=>{e||zm().then(G)},[e]);const ee=!e&&!g.sort&&v.length>0?z.find(b=>Ow(Qh(tu(b)),g)):null;k.useEffect(()=>{ee&&i(`/${ee.slug}`,{replace:!0})},[ee==null?void 0:ee.slug]);const I=gw(g),w=new URLSearchParams([...s].filter(([b])=>b!=="sort")).toString();k.useEffect(()=>{if(!ee)return Br({title:(e==null?void 0:e.metaTitle)||`${(e==null?void 0:e.heading)||I} | Mayadhar Estate`,description:(e==null?void 0:e.metaDescription)||`Explore ${I.charAt(0).toLowerCase()+I.slice(1)} — latest prices, floor plans, photos and free site visits with Mayadhar Estate.`,url:window.location.origin+(e?`/${e.slug}`:`/search${w?`?${w}`:""}`)})},[e,I,w,ee]);const _=$r,Z=b=>{const L=(b==null?void 0:b.title)||(b==null?void 0:b.name)||"this property",F=encodeURIComponent(`Hi, I am interested in ${L}. Please share more details.`);return`https://wa.me/${_}?text=${F}`},R=({property:b,index:L})=>{var Ot;const F=(b==null?void 0:b.id)||(b==null?void 0:b._id)||L,U=(b==null?void 0:b.image)||(b==null?void 0:b.thumbnail)||((Ot=b==null?void 0:b.images)==null?void 0:Ot[0])||"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",ne=(b==null?void 0:b.title)||(b==null?void 0:b.name)||"Premium Property",me=(b==null?void 0:b.priceRange)||(b==null?void 0:b.price)||"Price on Request",Ze=(b==null?void 0:b.location)||(b==null?void 0:b.locality)||"Chandigarh",Ie=(b==null?void 0:b.bhk)||"3 & 4 BHK",V=(b==null?void 0:b.area)||(b==null?void 0:b.size)||"2,500+ Sq.Ft.",ye=(b==null?void 0:b.propertyType)||(b==null?void 0:b.type)||"";return n.jsxs(B,{to:b!=null&&b.slug?Pe(b):`/property/${F}`,className:"search-property-card",children:[n.jsxs("div",{className:"search-property-image",children:[n.jsx("img",{src:U,alt:ne,loading:"lazy"}),n.jsx("div",{className:"search-image-overlay"}),(b==null?void 0:b.rera)!==!1&&n.jsx("div",{className:"search-rera-group",children:n.jsxs("span",{className:"search-rera",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"search-bhk-badge",children:[Ie,ye?` • ${ye}`:""]})]}),n.jsxs("div",{className:"search-property-content",children:[n.jsx("h3",{children:ne}),n.jsx("div",{className:"search-card-price",children:me}),n.jsxs("div",{className:"search-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:Ze})]}),n.jsxs("div",{className:"search-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:Ie})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:V})]})]}),n.jsxs("a",{href:Z(b),target:"_blank",rel:"noopener noreferrer",className:"search-card-whatsapp",onClick:Jn=>Jn.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]})};return n.jsxs("div",{className:"search-page",children:[n.jsx(Qe,{}),n.jsxs("div",{className:"search-container",children:[n.jsxs("div",{className:"search-breadcrumb",children:[n.jsx(B,{to:"/",children:"Home"}),n.jsx("span",{children:"›"}),n.jsx("span",{children:(e==null?void 0:e.heading)||`Projects in ${j}`})]}),n.jsxs("button",{type:"button",className:`filter-toggle${m?" open":""}`,onClick:()=>S(b=>!b),"aria-expanded":m,children:[n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:n.jsx("path",{d:"M3 6h18M7 12h10M10 18h4"})}),"Filters",v.length>0&&n.jsx("b",{children:v.length}),n.jsx("svg",{className:"filter-toggle-arrow",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",children:n.jsx("path",{d:"m6 9 6 6 6-6"})})]}),n.jsxs("div",{className:"search-layout",children:[n.jsxs("aside",{className:`filter-sidebar${m?" open":""}`,children:[n.jsxs("div",{className:"filter-header",children:[n.jsx("h3",{children:"Filters"}),n.jsx("button",{onClick:x,children:"Clear All"})]}),n.jsxs("div",{className:"filter-fields",children:[n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"SEARCH"}),n.jsx("input",{value:N,onChange:b=>M(b.target.value),placeholder:"Project, builder, sector…"})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"CITY"}),n.jsxs("select",{value:g.city,onChange:b=>f("city",b.target.value),children:[n.jsx("option",{value:"",children:"All Cities"}),Kn.filter(b=>on.includes(b.city)).map(b=>n.jsx("option",{value:b.city,children:b.city},b.city))]})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"LOCALITY"}),n.jsxs("select",{value:g.locality,onChange:b=>f("locality",b.target.value),children:[n.jsx("option",{value:"",children:g.city?`All of ${g.city}`:"All Localities"}),$.map(b=>n.jsx("optgroup",{label:b.city,children:b.localities.map(L=>n.jsx("option",{value:L.name,children:L.name},L.slug))},b.city))]})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"PROPERTY TYPE"}),n.jsxs("select",{value:g.type,onChange:b=>f("type",b.target.value),children:[n.jsx("option",{value:"",children:"All Types"}),!A&&g.type&&n.jsx("option",{value:g.type,children:g.type.replace(/-/g," ")}),Vh.map(b=>n.jsx("optgroup",{label:b.group,children:b.items.map(([L,F])=>n.jsx("option",{value:L,children:F},L))},b.group))]})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"BUDGET"}),n.jsxs("select",{value:g.budget,onChange:b=>f("budget",b.target.value),children:[n.jsx("option",{value:"",children:"Any Budget"}),!y&&g.budget&&n.jsx("option",{value:g.budget,children:Hh(Fl(g.budget))||g.budget}),qh.map(b=>n.jsx("option",{value:b.value,children:b.label},b.value))]})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"BEDROOMS"}),n.jsx("div",{className:"bhk-pills",children:sw.map(b=>n.jsxs("button",{type:"button",className:g.bhk.toLowerCase()===b.toLowerCase()?"active":"",onClick:()=>f("bhk",g.bhk.toLowerCase()===b.toLowerCase()?"":b),children:[b.replace(" BHK",""),b==="Studio"?"":" BHK"]},b))})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"PROJECT STATUS"}),n.jsxs("select",{value:g.status,onChange:b=>f("status",b.target.value),children:[n.jsx("option",{value:"",children:"Any Status"}),!T&&g.status&&n.jsx("option",{value:g.status,children:g.status.replace(/-/g," ")}),Kh.map(b=>n.jsx("option",{value:b,children:b},b))]})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"CATEGORY"}),n.jsxs("div",{className:"category-options",children:[!bo.some(([b])=>b===g.category)&&n.jsxs("label",{className:"category-option",children:[n.jsx("input",{type:"radio",name:"cat",checked:!0,readOnly:!0}),n.jsx("span",{children:g.category})]}),bo.map(([b,L])=>n.jsxs("label",{className:"category-option",children:[n.jsx("input",{type:"radio",name:"cat",checked:g.category===b,onChange:()=>f("category",b)}),n.jsx("span",{children:L})]},b||"all"))]})]}),n.jsx("div",{className:"property-count",children:u?"Loading…":`${p.length} properties found`})]}),n.jsxs("div",{className:"expert-card",children:[n.jsx("div",{className:"expert-title",children:"Need Expert Help?"}),n.jsx("div",{className:"expert-text",children:"Our property experts will help you find the perfect home."}),n.jsx("a",{href:"tel:+918725060708",className:"expert-call",children:"Call 8725-06-07-08"})]})]}),n.jsxs("main",{className:"results-area",children:[n.jsxs("div",{className:"results-header",children:[n.jsxs("div",{children:[n.jsx("h1",{children:(e==null?void 0:e.heading)||I}),n.jsxs("p",{children:[u?"Loading properties…":`Showing ${p.length} result${p.length===1?"":"s"}`," ","•"," ","Luxury Residences & Investment Opportunities"]})]}),n.jsxs("select",{value:g.sort,onChange:b=>f("sort",b.target.value),className:"sort-select",children:[n.jsx("option",{value:"",children:"Sort by: Recommended"}),n.jsx("option",{value:"price-low",children:"Price: Low to High"}),n.jsx("option",{value:"price-high",children:"Price: High to Low"}),n.jsx("option",{value:"newest",children:"Newest First"})]})]}),v.length>0&&n.jsxs("div",{className:"active-filters",children:[v.map(([b,L])=>n.jsxs("button",{type:"button",className:"active-chip",onClick:()=>{b==="q"&&M(""),f(b,"")},children:[L," ",n.jsx("span",{"aria-hidden":"true",children:"✕"})]},b)),n.jsx("button",{type:"button",className:"active-clear",onClick:x,children:"Clear all"})]}),(e==null?void 0:e.intro)&&e.intro.replace(/<[^>]*>/g,"").trim()&&n.jsx("div",{className:"seo-intro",dangerouslySetInnerHTML:{__html:e.intro.replace(/&nbsp;|&#160;|\u00a0/g," ")}}),u?n.jsxs("div",{className:"empty-state",children:[n.jsx("div",{className:"empty-title",children:"Loading properties…"}),n.jsx("div",{className:"empty-text",children:"The server may take a few seconds to wake up."})]}):p.length===0?n.jsxs("div",{className:"empty-state",children:[n.jsx("div",{className:"empty-icon",children:"🏢"}),n.jsx("div",{className:"empty-title",children:"No properties found"}),n.jsx("div",{className:"empty-text",children:"Try adjusting your filters or search query"}),n.jsx("button",{onClick:x,className:"empty-btn",children:"Clear Filters"})]}):n.jsx("div",{className:"results-grid",children:p.map((b,L)=>n.jsx(R,{property:b,index:L},(b==null?void 0:b.id)||(b==null?void 0:b._id)||L))}),((C=e==null?void 0:e.faqs)==null?void 0:C.length)>0&&n.jsx(_w,{faqs:e.faqs,title:e.heading||I})]})]})]}),n.jsx(mt,{}),n.jsx(Zc,{context:"Property list"}),n.jsx("style",{children:`

        * {
          box-sizing: border-box;
        }

        .search-page {
          min-height: 100vh;
          background: #f7f7f5;
          color: #111111;
          font-family: "Manrope", "Inter", Arial, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .search-page,
        .search-page *,
        .search-page input,
        .search-page select,
        .search-page button,
        .search-page textarea {
          font-family: "Manrope", "Inter", Arial, sans-serif !important;
        }

        .search-container {
          width: min(1440px, calc(100% - 40px));
          margin: 0 auto;
          padding: 92px 0 0px;
        }

        .search-breadcrumb {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 18px;
          font-size: 12px;
          line-height: 1.4;
          color: #777777;
        }

        .search-breadcrumb a {
          color: #777777;
          text-decoration: none;
          transition: .2s ease;
        }

        .search-breadcrumb a:hover {
          color: ${vt};
        }

        .search-breadcrumb span:last-child {
          color: #222222;
          font-weight: 700;
        }

        .search-layout {
          display: grid;
          grid-template-columns: 270px minmax(0, 1fr);
          gap: 22px;
          align-items: start;
        }

        .filter-sidebar {
          background: #ffffff;
          border: 1px solid #e7e4dc;
          border-radius: 18px;
          padding: 20px;
          position: sticky;
          top: 100px;
          box-shadow: 0 8px 30px rgba(0,0,0,.04);
        }

        .filter-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 15px;
          border-bottom: 1px solid #eeeeee;
        }

        .filter-header h3 {
          margin: 0;
          font-size: 16px;
          line-height: 1.3;
          font-weight: 800;
          color: #111111;
        }

        .filter-header button {
          border: none;
          background: transparent;
          color: ${vt};
          font-size: 11px;
          line-height: 1.3;
          font-weight: 800;
          cursor: pointer;
        }

        .filter-fields {
          display: grid;
          gap: 17px;
          margin-top: 18px;
        }

        .filter-field {
          display: flex;
          flex-direction: column;
        }

        .filter-field > label {
          font-size: 10px;
          line-height: 1.3;
          font-weight: 800;
          letter-spacing: 1px;
          color: #555555;
          margin-bottom: 7px;
        }

        .filter-field input,
        .filter-field select {
          width: 100%;
          height: 42px;
          border: 1px solid #e4e4e4;
          border-radius: 10px;
          background: #ffffff;
          padding: 0 12px;
          font-family: inherit;
          font-size: 12px;
          line-height: 1.2;
          color: #222222;
          outline: none;
          transition: .2s ease;
        }

        .filter-field input:focus,
        .filter-field select:focus {
          border-color: ${Rn};
          box-shadow: 0 0 0 3px rgba(212,175,55,.10);
        }

        .category-options {
          display: grid;
          gap: 9px;
        }

        .category-option {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          line-height: 1.4;
          color: #555555;
          cursor: pointer;
        }

        .category-option input {
          width: 15px;
          height: 15px;
          accent-color: ${vt};
        }

        .apply-filter-btn {
          width: 100%;
          height: 43px;
          border: none;
          border-radius: 10px;
          background: ${xs};
          color: #ffffff;
          font-family: inherit;
          font-size: 12px;
          line-height: 1;
          font-weight: 800;
          cursor: pointer;
          transition: .25s ease;
        }

        .apply-filter-btn:hover {
          background: ${vt};
          transform: translateY(-1px);
        }

        .property-count {
          text-align: center;
          font-size: 11px;
          line-height: 1.4;
          color: #777777;
        }

        .expert-card {
          margin-top: 20px;
          padding: 18px;
          border-radius: 15px;
          background: linear-gradient(145deg, #111111, #242424);
          color: #ffffff;
        }

        .expert-title {
          font-size: 14px;
          line-height: 1.35;
          font-weight: 800;
        }

        .expert-text {
          margin-top: 6px;
          font-size: 11px;
          line-height: 1.6;
          color: rgba(255,255,255,.68);
        }

        .expert-call {
          display: block;
          margin-top: 14px;
          padding: 10px;
          border-radius: 9px;
          background: ${Rn};
          color: #111111;
          text-align: center;
          text-decoration: none;
          font-size: 11px;
          line-height: 1.2;
          font-weight: 800;
          transition: .2s ease;
        }

        .expert-call:hover {
          background: #ffffff;
        }

        .results-header {
          min-height: 78px;
          padding: 16px 18px;
          border: 1px solid #e7e4dc;
          border-radius: 17px;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          flex-wrap: wrap;
        }

        .results-header h1 {
          margin: 0;
          font-size: 20px;
          line-height: 1.25;
          font-weight: 850;
          color: #111111;
          letter-spacing: -.4px;
        }

        .results-header p {
          margin: 5px 0 0;
          color: #777777;
          font-size: 11px;
          line-height: 1.5;
        }

        .sort-select {
          height: 39px;
          min-width: 190px;
          border: 1px solid #e2e2e2;
          border-radius: 9px;
          padding: 0 11px;
          background: #ffffff;
          font-family: inherit;
          font-size: 11px;
          line-height: 1.2;
          color: #333333;
          outline: none;
        }

        .results-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-top: 18px;
        }

        .search-property-card {
          display: block;
          overflow: hidden;
          background: #ffffff;
          border: 1px solid #e7e4dc;
          border-radius: 17px;
          color: inherit;
          text-decoration: none;
          box-shadow: 0 8px 28px rgba(0,0,0,.045);
          transition:
            transform .3s ease,
            box-shadow .3s ease,
            border-color .3s ease;
        }

        .search-property-card:hover {
          transform: translateY(-6px);
          border-color: rgba(212,175,55,.45);
          box-shadow: 0 18px 42px rgba(0,0,0,.10);
        }

        .search-property-image {
          position: relative;
          height: 200px;
          overflow: hidden;
          background: #eeeeee;
        }

        .search-property-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: fill;
          transition: transform .55s ease;
        }

        .search-property-card:hover .search-property-image img {
          transform: scale(1.045);
        }

        .search-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0,0,0,.10) 0%,
            transparent 42%,
            rgba(0,0,0,.48) 100%
          );
          pointer-events: none;
        }

        .search-rera-group {
          position: absolute;
          top: 13px;
          left: 13px;
          z-index: 2;
        }

        .search-rera {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 9px;
          border-radius: 6px;
          background: #138a42;
          color: #ffffff;
          font-size: 9px;
          line-height: 1;
          font-weight: 800;
          letter-spacing: .4px;
          box-shadow: 0 4px 12px rgba(0,0,0,.16);
        }

        .search-rera b {
          font-size: 10px;
        }

        .search-bhk-badge {
          position: absolute;
          right: 13px;
          bottom: 13px;
          z-index: 2;
          max-width: calc(100% - 26px);
          padding: 7px 10px;
          border: 1px solid rgba(255,255,255,.30);
          border-radius: 7px;
          background: rgba(0,0,0,.68);
          backdrop-filter: blur(7px);
          color: #ffffff;
          font-size: 9px;
          line-height: 1.2;
          font-weight: 800;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .search-property-content {
          padding: 16px 16px 15px;
        }

        .search-property-content h3 {
          margin: 0;
          min-height: 20px;
          color: #111111;
          font-size: 15px;
          line-height: 1.35;
          font-weight: 850;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .search-card-price {
          margin-top: 7px;
          color: ${vt};
          font-size: 14px;
          line-height: 1.3;
          font-weight: 900;
        }

        .search-card-location {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 9px;
          color: #777777;
          font-size: 10px;
          line-height: 1.4;
        }

        .search-card-location svg {
          width: 14px;
          height: 14px;
          flex-shrink: 0;
          color: ${vt};
        }

        .search-card-location span {
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        .search-card-meta {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 13px;
          padding-top: 12px;
          border-top: 1px solid #eeeeee;
        }

        .search-card-meta > div {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 6px;
          color: #555555;
          font-size: 9px;
          line-height: 1.4;
          font-weight: 650;
        }

        .search-card-meta svg {
          width: 15px;
          height: 15px;
          flex-shrink: 0;
          color: #888888;
        }

        .search-card-meta span {
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        /* =================================================
           WHATSAPP BUTTON - UPDATED
           Screenshot style:
           light green background,
           thin green border,
           green icon/text
        ================================================= */

        .search-card-whatsapp {
          width: 100%;
          height: 36px;
          margin-top: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          border-radius: 6px;
          border: 1px solid #bfe8cf;
          background: #eefaf3;
          color: #18b965;
          text-decoration: none;
          font-size: 10px;
          line-height: 1;
          font-weight: 700;
          transition: .25s ease;
          box-sizing: border-box;
        }

        .search-card-whatsapp svg {
          width: 15px;
          height: 15px;
        }

        .search-card-whatsapp:hover {
          background: #e2f7ea;
          border-color: #a8dfbf;
          color: #129c55;
          transform: translateY(-1px);
        }

        .empty-state {
          margin-top: 18px;
          padding: 70px 30px;
          border: 1px solid #e7e4dc;
          border-radius: 17px;
          background: #ffffff;
          text-align: center;
        }

        .empty-icon {
          font-size: 45px;
          line-height: 1;
          opacity: .35;
        }

        .empty-title {
          margin-top: 10px;
          font-size: 16px;
          line-height: 1.3;
          font-weight: 800;
        }

        .empty-text {
          margin-top: 5px;
          font-size: 12px;
          line-height: 1.5;
          color: #777777;
        }

        .empty-btn {
          margin-top: 17px;
          padding: 10px 20px;
          border: none;
          border-radius: 9px;
          background: ${xs};
          color: #ffffff;
          font-family: inherit;
          font-size: 11px;
          line-height: 1.2;
          font-weight: 800;
          cursor: pointer;
        }

        /* =================================================
           TABLET
        ================================================= */

        @media (max-width: 1200px) {

          .search-container {
            width: min(100% - 30px, 1100px);
          }

          .search-layout {
            grid-template-columns: 245px minmax(0, 1fr);
            gap: 17px;
          }

          .results-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .search-property-image {
            height: 230px;
          }

        }

        /* =================================================
           TABLET / SMALL LAPTOP
        ================================================= */

        @media (max-width: 960px) {

          .search-container {
            width: calc(100% - 28px);
            padding-top: 88px;
          }

          .search-layout {
            grid-template-columns: 1fr;
          }

          .filter-sidebar {
            position: relative;
            top: auto;
          }

          .filter-fields {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .filter-field:first-child {
            grid-column: 1 / -1;
          }

          .category-options {
            grid-template-columns: repeat(2, 1fr);
          }

          .apply-filter-btn,
          .property-count {
            grid-column: 1 / -1;
          }

          .expert-card {
            display: none;
          }

          .results-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

        }

        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 640px) {

          .search-container {
            width: calc(100% - 20px);
            padding-top: 80px;
            padding-bottom: 35px;
          }

          .search-breadcrumb {
            margin-bottom: 13px;
            font-size: 10px;
          }

          .filter-sidebar {
            padding: 15px;
            border-radius: 14px;
          }

          .filter-fields {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .filter-field:first-child {
            grid-column: auto;
          }

          .category-options {
            grid-template-columns: 1fr;
          }

          .results-header {
            padding: 14px;
            border-radius: 14px;
          }

          .results-header h1 {
            font-size: 17px;
          }

          .results-header p {
            font-size: 10px;
          }

          .sort-select {
            width: 100%;
          }

          .results-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .search-property-image {
            height: 150px;
          }

          .search-property-content {
            padding: 11px;
          }

          .search-property-content h3 {
            font-size: 12px;
            line-height: 1.3;
            min-height: 31px;
          }

          .search-card-price {
            margin-top: 5px;
            font-size: 12px;
          }

          .search-card-location {
            margin-top: 6px;
            font-size: 8.5px;
          }

          .search-card-meta {
            gap: 6px;
            margin-top: 9px;
            padding-top: 9px;
          }

          .search-card-meta > div {
            gap: 4px;
            font-size: 8px;
          }

          .search-card-meta svg {
            width: 13px;
            height: 13px;
          }

          /* MOBILE WHATSAPP */

          .search-card-whatsapp {
            height: 32px;
            margin-top: 9px;
            gap: 5px;
            font-size: 8.5px;
            border-radius: 5px;
          }

          .search-card-whatsapp svg {
            width: 13px;
            height: 13px;
          }

          .search-rera-group {
            top: 8px;
            left: 8px;
          }

          .search-rera {
            padding: 4px 6px;
            font-size: 7px;
          }

          .search-bhk-badge {
            right: 8px;
            bottom: 8px;
            max-width: calc(100% - 16px);
            padding: 5px 7px;
            font-size: 7px;
          }

        }

        /* =================================================
           SMALL MOBILE
        ================================================= */

        @media (max-width: 400px) {

          .results-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }

          .search-property-image {
            height: 125px;
          }

          .search-property-content {
            padding: 9px;
          }

          .search-property-content h3 {
            font-size: 11px;
          }

          .search-card-price {
            font-size: 11px;
          }

          .search-card-location {
            font-size: 8px;
          }

          .search-card-meta {
            grid-template-columns: 1fr;
            gap: 5px;
          }

          .search-card-whatsapp {
            font-size: 8px;
          }

        }


        /* ---- filter additions ---- */
        .filter-field optgroup { font-weight: 800; color: #777; }

        .bhk-pills { display: flex; flex-wrap: wrap; gap: 6px; }
        .bhk-pills button {
          height: 32px; padding: 0 11px; border-radius: 20px;
          border: 1px solid #e4e4e4; background: #fff; color: #333;
          font-size: 11px; font-weight: 700; cursor: pointer; transition: .2s ease;
        }
        .bhk-pills button:hover { border-color: ${Rn}; }
        .bhk-pills button.active { background: ${xs}; border-color: ${xs}; color: ${Rn}; }

        .active-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; align-items: center; }
        .active-chip {
          display: inline-flex; align-items: center; gap: 7px;
          height: 32px; padding: 0 12px; border-radius: 20px;
          border: 1px solid #ecdfb0; background: #fffaeb; color: #5c4a12;
          font-size: 11.5px; font-weight: 700; cursor: pointer; text-transform: capitalize;
        }
        .active-chip span { font-size: 10px; color: ${vt}; }
        .active-chip:hover { border-color: ${Rn}; }
        .active-clear { border: none; background: none; color: ${vt}; font-size: 11.5px; font-weight: 800; cursor: pointer; }

        /* SEO page intro (Admin → SEO Pages) */
        .seo-intro {
          margin: 16px 0 22px; padding: 20px 24px; border-radius: 16px; overflow-wrap: anywhere; min-width: 0;
          background: #fff; border: 1px solid #efe6cc;
          color: #4b4637; font-size: 14.5px; line-height: 1.75;
        }
        .seo-intro * { background-color: transparent !important; } /* pasted highlight colours */
        .seo-intro > :first-child { margin-top: 0; }
        .seo-intro > :last-child { margin-bottom: 0; }
        .seo-intro h2, .seo-intro h3, .seo-intro h4 { color: #111; margin: 16px 0 8px; line-height: 1.3; }
        .seo-intro h2 { font-size: 19px; }
        .seo-intro h3 { font-size: 17px; }
        .seo-intro p { margin: 0 0 10px; }
        .seo-intro ul, .seo-intro ol { margin: 0 0 10px; padding-left: 22px; }
        .seo-intro a { color: ${vt}; font-weight: 700; }
        .seo-intro img { max-width: 100%; height: auto; border-radius: 10px; }
        @media (max-width: 768px) { .seo-intro { padding: 16px; font-size: 14px; } }

        /* phones/tablets: filters hidden behind a "Filters" button */
        .filter-toggle { display: none; }
        @media (max-width: 960px) {
          .filter-toggle {
            display: flex; align-items: center; gap: 8px; width: 100%; height: 46px; margin: 0 0 14px; padding: 0 16px;
            border: 1px solid #ecdfb0; border-radius: 12px; background: #fff; color: #111;
            font-family: inherit; font-size: 15px; font-weight: 800; cursor: pointer; box-shadow: 0 6px 18px rgba(17, 24, 39, .05);
          }
          .filter-toggle svg { color: ${vt}; flex-shrink: 0; }
          .filter-toggle b { min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px; background: ${Rn}; color: #111; font-size: 11.5px; display: grid; place-items: center; }
          .filter-toggle .filter-toggle-arrow { margin-left: auto; transition: transform .2s; }
          .filter-toggle.open .filter-toggle-arrow { transform: rotate(180deg); }
          .filter-sidebar:not(.open) { display: none !important; }
        }

        /* SEO page FAQs (Admin → SEO Pages) */
        .seo-faqs { margin: 34px 0 10px; padding: 26px 26px 18px; border-radius: 18px; background: #fff; border: 1px solid #efe6cc; }
        .seo-faqs h2 { margin: 0; font-size: 22px; font-weight: 800; color: #111; }
        .seo-faqs-sub { margin: 4px 0 16px; font-size: 13.5px; color: #8a8270; }
        .seo-faq { border-top: 1px solid #f0ead8; }
        .seo-faq button { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 15px 2px; border: none; background: none; text-align: left; font-family: inherit; font-size: 15px; font-weight: 700; color: #1f1f1f; cursor: pointer; }
        .seo-faq button i { flex: 0 0 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-size: 18px; font-weight: 700; background: #fff6dc; color: ${vt}; }
        .seo-faq.open button i { background: ${Rn}; color: #111; }
        .seo-faq p { margin: -4px 0 16px; padding-right: 40px; font-size: 14.5px; line-height: 1.75; color: #4b4637; white-space: pre-line; }
        @media (max-width: 768px) {
          .seo-faqs { margin-top: 24px; padding: 18px 16px 10px; }
          .seo-faqs h2 { font-size: 19px; }
          .seo-faq button { font-size: 14px; padding: 13px 0; }
          .seo-faq p { padding-right: 0; font-size: 14px; }
        }
      `})]})}const Dw={pool:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5S16 18 18 18s2-1.5 4-1.5"}),n.jsx("path",{d:"M2 21.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"}),n.jsx("path",{d:"M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8"})]}),gym:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"})}),club:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M3 21h18M5 21V9l7-5 7 5v12"}),n.jsx("path",{d:"M10 21v-6h4v6"})]}),kids:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"5",r:"2"}),n.jsx("path",{d:"M8 21l2-7-3-3 5-2 5 2-3 3 2 7"})]}),run:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"14",cy:"4",r:"2"}),n.jsx("path",{d:"M6 20l4-6 3 2 2-5 4 3M9 9l4-2 3 2"})]}),garden:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M12 22V12"}),n.jsx("path",{d:"M12 12c0-5 4-8 8-8 0 5-3 8-8 8ZM12 14c0-4-3-7-7-7 0 4 3 7 7 7Z"})]}),shield:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3Z"}),n.jsx("path",{d:"m9 12 2 2 4-4"})]}),power:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M13 2 4 14h7l-1 8 9-12h-7z"})}),yoga:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"4.5",r:"2"}),n.jsx("path",{d:"M4 20h16M12 7v6M7 11l5 2 5-2M8 20l4-7 4 7"})]}),tennis:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"9",cy:"9",r:"6"}),n.jsx("path",{d:"M13.5 13.5 20 20M5 5c3 1 5 3 6 8"})]}),parking:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"3"}),n.jsx("path",{d:"M10 17V7h3.5a3 3 0 0 1 0 6H10"})]}),cafe:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"}),n.jsx("path",{d:"M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 2v3M12 2v3"})]}),spa:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M12 21c-4.5 0-8-3-8-7 3 0 6 1.5 8 4 2-2.5 5-4 8-4 0 4-3.5 7-8 7Z"}),n.jsx("path",{d:"M12 18c0-4 1.5-8 0-12-1.5 4 0 8 0 12Z"})]}),lift:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"5",y:"3",width:"14",height:"18",rx:"2"}),n.jsx("path",{d:"m9 9 3-3 3 3M9 15l3 3 3-3"})]}),wifi:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"}),n.jsx("circle",{cx:"12",cy:"19.5",r:"1"})]}),camera:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"7",width:"13",height:"10",rx:"2"}),n.jsx("path",{d:"m16 11 5-3v8l-5-3"})]}),theatre:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"12",rx:"2"}),n.jsx("path",{d:"M8 21h8M12 17v4"})]}),ball:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"})]}),party:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"m4 20 5-14 9 9-14 5Z"}),n.jsx("path",{d:"M14 4l1 2M19 9l2-1M17 3l-1 3"})]}),book:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"}),n.jsx("path",{d:"M4 19a2 2 0 0 1 2-2h13"})]}),pet:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"6",cy:"10",r:"2"}),n.jsx("circle",{cx:"10",cy:"6",r:"2"}),n.jsx("circle",{cx:"14",cy:"6",r:"2"}),n.jsx("circle",{cx:"18",cy:"10",r:"2"}),n.jsx("path",{d:"M8 17c0-3 2-5 4-5s4 2 4 5-2 3-4 3-4 0-4-3Z"})]}),ev:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"4",y:"4",width:"10",height:"16",rx:"2"}),n.jsx("path",{d:"M9 8l-2 4h4l-2 4M14 10h3a2 2 0 0 1 2 2v4a1 1 0 0 0 2 0V9l-2-2"})]}),water:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"})}),concierge:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M4 18h16M6 18a6 6 0 0 1 12 0M12 9V7M10 7h4"})}),check:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"m8 12 3 3 5-6"})]})},Fw=[["Swimming Pool","pool"],["Gymnasium","gym"],["Club House","club"],["Kids Play Area","kids"],["Jogging Track","run"],["Landscaped Garden","garden"],["24x7 Security","shield"],["Power Backup","power"],["Yoga Deck","yoga"],["Tennis Court","tennis"],["Covered Parking","parking"],["Cafeteria","cafe"],["Spa & Sauna","spa"],["High-speed Lifts","lift"],["Wi-Fi Lounge","wifi"],["CCTV Surveillance","camera"],["Mini Theatre","theatre"],["Sports Court","ball"],["Party Hall","party"],["Library","book"],["Pet Park","pet"],["EV Charging","ev"],["Rainwater Harvesting","water"],["Concierge Service","concierge"]],$w=["Swimming Pool","Gymnasium","Club House","Kids Play Area","Jogging Track","Landscaped Garden","24x7 Security","Power Backup"],Bw=[["pool","pool"],["swim","pool"],["gym","gym"],["fitness","gym"],["club","club"],["kid","kids"],["play","kids"],["jog","run"],["track","run"],["walk","run"],["garden","garden"],["park","garden"],["green","garden"],["secur","shield"],["power","power"],["backup","power"],["yoga","yoga"],["meditation","yoga"],["tennis","tennis"],["badminton","tennis"],["parking","parking"],["cafe","cafe"],["restaurant","cafe"],["spa","spa"],["sauna","spa"],["lift","lift"],["elevator","lift"],["wifi","wifi"],["wi-fi","wifi"],["cctv","camera"],["theatre","theatre"],["cinema","theatre"],["sport","ball"],["basket","ball"],["football","ball"],["party","party"],["banquet","party"],["library","book"],["pet","pet"],["ev ","ev"],["charging","ev"],["water","water"],["concierge","concierge"]],Uw=(e="")=>{var i;const t=Fw.find(([s])=>s.toLowerCase()===String(e).toLowerCase());if(t)return t[1];const r=` ${String(e).toLowerCase()} `;return((i=Bw.find(([s])=>r.includes(s)))==null?void 0:i[1])||"check"};function Ww({name:e,size:t=24}){return n.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:Dw[Uw(e)]})}const ys="+918725060708",So="8725-06-07-08",Hw=$r,Vw={pin:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.6"})]}),building:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}),n.jsx("path",{d:"M16 9h2a2 2 0 0 1 2 2v10M3 21h18M8 7h4M8 11h4M8 15h4"})]}),area:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),n.jsx("path",{d:"M4 20 20 4M14 4h6v6"})]}),diamond:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M6 3h12l4 6-10 12L2 9z"}),n.jsx("path",{d:"M2 9h20M12 21 8 9l4-6 4 6-4 12"})]}),calendar:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"16",rx:"2"}),n.jsx("path",{d:"M3 10h18M8 3v4M16 3v4"})]}),arrowR:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})}),arrowL:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M19 12H5M11 6l-6 6 6 6"})}),play:n.jsx(n.Fragment,{children:n.jsx("path",{d:"m9 7 8 5-8 5z",fill:"currentColor",stroke:"none"})}),check:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"m8 12 3 3 5-6"})]}),phone:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"})}),user:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"8",r:"4"}),n.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),mobile:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"6",y:"2",width:"12",height:"20",rx:"2"}),n.jsx("path",{d:"M11 18h2"})]}),mail:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]}),chat:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"})}),lock:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2"}),n.jsx("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),plus:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M12 5v14M5 12h14"})}),download:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M12 3v12M7 10l5 5 5-5M4 21h16"})}),minus:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M5 12h14"})}),close:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M6 6l12 12M18 6 6 18"})}),headset:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M4 14v-2a8 8 0 0 1 16 0v2"}),n.jsx("rect",{x:"3",y:"14",width:"4",height:"6",rx:"1.5"}),n.jsx("rect",{x:"17",y:"14",width:"4",height:"6",rx:"1.5"})]}),doc:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M6 3h8l4 4v14H6z"}),n.jsx("path",{d:"M14 3v4h4M9 12h6M9 16h6"})]}),star:n.jsx(n.Fragment,{children:n.jsx("path",{d:"m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"})}),award:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"9",r:"6"}),n.jsx("path",{d:"m8.5 14-1.5 7 5-3 5 3-1.5-7"})]}),bulb:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"})}),leaf:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M5 19c0-8 5-14 14-14 0 9-6 14-14 14Z"}),n.jsx("path",{d:"M5 19 13 11"})]}),people:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),n.jsx("path",{d:"M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"}),n.jsx("path",{d:"M16 4.6a3.5 3.5 0 0 1 0 6.8M18 13.8c2.1.8 3.5 3 3.5 5.7"})]}),chart:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M4 20V10M10 20V4M16 20v-8M22 20H2"})}),key:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"8",cy:"15",r:"4"}),n.jsx("path",{d:"m10.8 12.2 8.7-8.7M16 6l3 3"})]}),trophy:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M10 17h4"})}),home:n.jsx(n.Fragment,{children:n.jsx("path",{d:"m3 11 9-7 9 7M5 10v10h14V10"})}),rupee:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M8.5 8h7M8.5 11h7M11 8c2.5 0 3 3 0 3H9l4.5 5"})]}),towers:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M3 21h18M6 21V8h5v13M13 21V4h5v17M8 11h1M8 14h1M8 17h1M15 7h1M15 10h1M15 13h1M15 16h1"})}),menu:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M4 7h16M4 12h16M9 17h11"})})},W=({n:e,size:t=20,sw:r=1.7})=>n.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:Vw[e]}),ru=()=>n.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:n.jsx("path",{d:"M20.5 3.5A11.8 11.8 0 0 0 12 0C5.5 0 .1 5.3.1 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.6a11.9 11.9 0 0 0 5.7 1.5c6.6 0 11.9-5.4 11.9-11.9 0-3.2-1.2-6.2-3.4-8.5ZM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 1 1 8.3 4.6Zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2l-.9 1.2c-.2.2-.4.2-.7.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.7.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3Z"})}),qw=(e="")=>{let t=String(e).trim().replace("#","");return t.length===3&&(t=t.split("").map(r=>r+r).join("")),/^[0-9a-f]{6}$/i.test(t)?[0,2,4].map(r=>parseInt(t.slice(r,r+2),16)):null},It=(e,t,r)=>`rgb(${e.map((i,s)=>Math.round(i+(t[s]-i)*r)).join(",")})`,Yw=e=>{const t=qw(e);if(!t)return{};const r=t.map(a=>(a/=255,a<=.03928?a/12.92:((a+.055)/1.055)**2.4)).reduce((a,o,l)=>a+o*[.2126,.7152,.0722][l],0);if(r<.02)return{"--pd-brand":e,"--pd-deep":It(t,[0,0,0],.2),"--pd-cta-bg":"var(--pd-grad)","--pd-cta-fg":"#111"};const i=[255,255,255],s=[0,0,0];return{"--pd-brand":e,"--pd-deep":It(t,s,.35),"--pd-accent":r>.3?It(t,s,.45):e,"--pd-on":It(t,i,.72),"--pd-on-brand":r>.45?"#111":"#fff","--pd-soft":It(t,i,.93),"--pd-line2":It(t,i,.75),"--pd-tint":It(t,i,.965),"--pd-glow":`rgba(${t.join(",")},.28)`,"--pd-grad":`linear-gradient(135deg, ${It(t,i,.3)}, ${e} 55%, ${It(t,s,.3)})`,"--pd-cta-bg":"#fff","--pd-cta-fg":e}},Fi=e=>String(e).padStart(2,"0"),iu=(e="")=>String(e).trim().split(/\s+/)[0].toLowerCase(),su=e=>{const t=String(e||"").match(/^(.*\d[^A-Za-z]*?)\s*([A-Za-z][A-Za-z.\s]*?)(\*?)$/);return t&&t[2]?n.jsxs(n.Fragment,{children:[t[1]," ",n.jsx("small",{className:"pd-unit",children:t[2]}),t[3]]}):e},au={newlaunch:"New Launch",upcoming:"Upcoming",trending:"Trending",recommended:"Featured",luxury:"Luxury",branded:"Branded",commercial:"Commercial",sco:"SCO"},Eo=e=>{const t=String(e||"").trim();return/^GGM\//i.test(t)?`RC/REP/HARERA/${t}`:t},Gw={"Property Type":"building","About Project":"towers","Land Area":"area"},ou=e=>`https://wa.me/${Hw}?text=${encodeURIComponent(e)}`,Lm=e=>String(e.location||"").split(",").map(t=>t.trim()).find(t=>t&&!pa(t)&&!Tr(t))||"",Kw=(e="")=>{const t=String(e).split(/[–—\-|,]/).map(r=>r.trim()).filter(Boolean);return[t[0]||"",t[1]||""]},Qw=(e="")=>{const t=e.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);if(t)return{type:"iframe",src:`https://www.youtube.com/embed/${t[1]}?autoplay=1&rel=0`};const r=e.match(/vimeo\.com\/(\d+)/);return r?{type:"iframe",src:`https://player.vimeo.com/video/${r[1]}?autoplay=1`}:{type:"video",src:e}};function lu({images:e,tagline:t,taglineSub:r,auto:i=!0}){const[s,a]=k.useState(0),o=e.length;if(k.useEffect(()=>{if(!i||o<2)return;const c=setInterval(()=>a(d=>(d+1)%o),5e3);return()=>clearInterval(c)},[i,o]),!o)return null;const l=c=>a(d=>(d+c+o)%o);return n.jsx("div",{className:"pd-shape",children:n.jsxs("div",{className:"pd-shape-frame",children:[e.map((c,d)=>n.jsx("img",{src:c,alt:t||"",className:d===s?"on":"",loading:d===0?"eager":"lazy"},c+d)),n.jsx("span",{className:"pd-shape-shade","aria-hidden":"true"}),o>1&&n.jsxs("div",{className:"pd-shape-ctrl",children:[n.jsx("button",{type:"button",onClick:()=>l(-1),"aria-label":"Previous photo",children:n.jsx(W,{n:"arrowL",size:18})}),n.jsxs("span",{children:[Fi(s+1)," / ",Fi(o)]}),n.jsx("button",{type:"button",onClick:()=>l(1),"aria-label":"Next photo",children:n.jsx(W,{n:"arrowR",size:18})})]})]})})}function We({children:e,center:t}){return n.jsx("div",{className:`pd-eyebrow${t?" center":""}`,children:e})}function cu({property:e,source:t,dark:r,compact:i,onDone:s}){const[a,o]=k.useState({name:"",phone:"",email:"",message:""}),[l,c]=k.useState("idle"),[d,u]=k.useState(""),h=S=>g=>o(N=>({...N,[S]:g.target.value})),m=async S=>{var g,N;if(S.preventDefault(),a.name.trim().length<2)return u("Please enter your name");if(!/^\+?[\d\s-]{10,15}$/.test(a.phone.trim()))return u("Please enter a valid mobile number");u(""),c("sending");try{await Y.post("/enquiries",{name:a.name.trim(),phone:a.phone.trim(),email:a.email.trim(),property:(e==null?void 0:e.title)+(t?` — ${t}`:""),message:a.message.trim()||t||"Enquiry from property page",source:"property",page:window.location.pathname}),c("sent"),s==null||s()}catch(M){c("error"),u(((N=(g=M==null?void 0:M.response)==null?void 0:g.data)==null?void 0:N.error)||"Could not send right now. Please call us instead.")}};return l==="sent"?n.jsxs("div",{className:`pd-form-done${r?" dark":""}`,children:[n.jsx(W,{n:"check",size:34}),n.jsxs("strong",{children:["Thank you, ",a.name.split(" ")[0],"!"]}),n.jsx("span",{children:"Our property expert will call you shortly."})]}):n.jsxs("form",{className:`pd-form${r?" dark":""}`,onSubmit:m,noValidate:!0,children:[n.jsxs("label",{className:"pd-input",children:[n.jsx(W,{n:"user",size:17}),n.jsx("input",{value:a.name,onChange:h("name"),placeholder:"Full Name",autoComplete:"name"})]}),n.jsxs("label",{className:"pd-input",children:[n.jsx(W,{n:"mobile",size:17}),n.jsx("input",{value:a.phone,onChange:h("phone"),placeholder:"Mobile Number",inputMode:"tel",autoComplete:"tel"})]}),!i&&n.jsxs("label",{className:"pd-input",children:[n.jsx(W,{n:"mail",size:17}),n.jsx("input",{value:a.email,onChange:h("email"),placeholder:"Email Address (Optional)",inputMode:"email",autoComplete:"email"})]}),!i&&n.jsxs("label",{className:"pd-input area",children:[n.jsx(W,{n:"chat",size:17}),n.jsx("textarea",{value:a.message,onChange:h("message"),placeholder:"Your Message (Optional)",rows:3})]}),d&&n.jsx("div",{className:"pd-form-err",children:d}),n.jsx("button",{type:"submit",className:"pd-btn gold block",disabled:l==="sending",children:l==="sending"?"Sending…":n.jsxs(n.Fragment,{children:["REQUEST CALLBACK ",n.jsx(W,{n:"arrowR",size:16})]})}),n.jsxs("div",{className:"pd-form-safe",children:[n.jsx(W,{n:"lock",size:13})," Your information is safe with us."]})]})}const Zw=["+91","+971","+1","+44","+65","+61"];function Xw({property:e}){const[t,r]=k.useState({name:"",code:"+91",phone:"",agree:!0}),[i,s]=k.useState("idle"),[a,o]=k.useState(""),l=d=>u=>r(h=>({...h,[d]:u.target.type==="checkbox"?u.target.checked:u.target.value})),c=async d=>{if(d.preventDefault(),t.name.trim().length<2)return o("Please enter your name");if(!/^[\d\s-]{7,14}$/.test(t.phone.trim()))return o("Please enter a valid mobile number");if(!t.agree)return o("Please allow us to contact you");o(""),s("sending");try{await Y.post("/enquiries",{name:t.name.trim(),phone:`${t.code} ${t.phone.trim()}`,email:"",property:e.title,message:"Enquiry from property page (top form)",source:"property",page:window.location.pathname}),s("sent")}catch{s("idle"),o("Could not send right now. Please call us instead.")}};return i==="sent"?n.jsxs("div",{className:"pd-form-done",children:[n.jsx(W,{n:"check",size:34}),n.jsxs("strong",{children:["Thank you, ",t.name.split(" ")[0],"!"]}),n.jsx("span",{children:"Our property expert will call you shortly."})]}):n.jsxs("form",{className:"pd-hform",onSubmit:c,noValidate:!0,children:[n.jsxs("label",{children:["FULL NAME",n.jsx("input",{value:t.name,onChange:l("name"),placeholder:"Enter your name",autoComplete:"name"})]}),n.jsxs("label",{children:["MOBILE NUMBER",n.jsxs("span",{className:"pd-hform-phone",children:[n.jsx("select",{value:t.code,onChange:l("code"),"aria-label":"Country code",children:Zw.map(d=>n.jsx("option",{children:d},d))}),n.jsx("input",{value:t.phone,onChange:l("phone"),placeholder:"Enter mobile number",inputMode:"tel",autoComplete:"tel-national"})]})]}),n.jsxs("label",{className:"pd-hform-check",children:[n.jsx("input",{type:"checkbox",checked:t.agree,onChange:l("agree")})," I authorize company representatives to Call, SMS, Email or WhatsApp me."]}),a&&n.jsx("div",{className:"pd-form-err",children:a}),n.jsx("button",{type:"submit",disabled:i==="sending",children:i==="sending"?"SENDING…":"SUBMIT"})]})}function du({open:e,onClose:t,children:r,wide:i,dark:s}){return k.useEffect(()=>{if(!e)return;const a=l=>l.key==="Escape"&&t();document.addEventListener("keydown",a);const o=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",a),document.body.style.overflow=o}},[e,t]),e?n.jsx("div",{className:"pd-modal",role:"dialog","aria-modal":"true",onClick:t,children:n.jsxs("div",{className:`pd-modal-box${i?" wide":""}${s?" dark":""}`,onClick:a=>a.stopPropagation(),children:[n.jsx("button",{type:"button",className:"pd-modal-x",onClick:t,"aria-label":"Close",children:n.jsx(W,{n:"close"})}),r]})}):null}const No=[["overview","Overview"],["pricing","Price"],["plans","Floor Plans"],["payment","Payment Plan"],["highlights","Highlights"],["amenities","Amenities"],["gallery","Gallery"],["location","Location"],["about","Developer"],["faqs","FAQs"]];function Im(){var Z;const e=_r(),t=e.id||e.slug,r=zt(),[i,s]=k.useState(null),[a,o]=k.useState([]),[l,c]=k.useState([]);k.useEffect(()=>{Y.get("/builders").then(R=>c(R.data||[])).catch(()=>{})},[]);const[d,u]=k.useState("loading"),[h,m]=k.useState(!1),[S,g]=k.useState(null),[N,M]=k.useState(0),[p,f]=k.useState("overview"),[x,v]=k.useState(!1),[j,A]=k.useState(!1);k.useEffect(()=>{if(i&&(i.slug===t||i.id===t))return;let R=!0;return u("loading"),m(!1),M(0),v(!1),window.scrollTo(0,0),Promise.all([Y.get(`/properties/${encodeURIComponent(t)}`),Y.get("/properties").catch(()=>({data:[]}))]).then(([C,b])=>{if(!R)return;s(C.data),o(b.data||[]),u("ok");const L=Pe(C.data);window.location.pathname!==L&&r(`${L}${window.location.search}${window.location.hash}`,{replace:!0})}).catch(()=>R&&u("missing")),()=>{R=!1}},[t]),k.useEffect(()=>{if(!i)return;const R=Pw(i);return Br({...R,image:i.image,url:window.location.origin+Pe(i),type:"website"})},[i]),k.useEffect(()=>{if(d!=="ok")return;const R=new IntersectionObserver(C=>C.forEach(b=>b.isIntersecting&&f(b.target.id)),{rootMargin:"-45% 0px -50% 0px"});return No.forEach(([C])=>{const b=document.getElementById(C);b&&R.observe(b)}),()=>R.disconnect()},[d,i]);const y=k.useMemo(()=>{var Qt,Xc,Jc,ed;if(!i)return null;const R=Di(i),C=[...new Set([i.image,...i.gallery||[]].filter(Boolean))],b=String(i.title||"").trim().split(/\s+/),L=b.length>1?b.slice(0,-1).join(" "):b[0],F=b.length>1?b[b.length-1]:"",U=i.developer||"the developer",ne=Lm(i)||R.locality,[me,Ze]=Kw(i.towers),Ie=((Qt=i.overview)==null?void 0:Qt.trim())||`${i.title} is a ${(i.propertyTypeDetail||i.type||"residential").toLowerCase()} project by ${U}, located at ${i.location}. It offers ${i.bhk||"premium"} ${["Commercial","Retail","SCO"].includes(i.type)?"spaces":"residences"} priced ${i.priceRange||i.price||"on request"}${i.possession?`, with possession expected by ${i.possession}`:""}. Thoughtfully planned with world-class amenities and excellent connectivity, it is one of the most sought-after addresses in ${R.locality||R.city||"the city"}.`,V=[ne&&{icon:"pin",value:ne,label:R.city||R.locality||"Location"},me&&{icon:"building",value:me,label:Ze||"Towers"},i.landArea&&{icon:"area",value:i.landArea,label:"Land Area"},{icon:"diamond",value:i.propertyTypeDetail||i.type||"Residences",label:i.bhk||"Configuration"},i.possession&&!i.landArea&&{icon:"calendar",value:i.possession,label:"Possession"}].filter(Boolean).slice(0,4),ye=[...String(i.bhk||"").matchAll(/\d+/g)].map(J=>J[0]),Ot=(i.pricing||[]).filter(J=>J.type||J.size||J.price).length?i.pricing:ye.length?ye.map(J=>({type:`${J} BHK`,size:"On request",price:"On request"})):[{type:i.bhk||i.type,size:"On request",price:i.priceRange||i.price||"On request"}],Jn=(i.highlights||[]).filter(Boolean).length?i.highlights.filter(Boolean):[`Prime address at ${i.location}`,`${i.bhk||"Premium"} ${i.type?i.type.toLowerCase()+"s":"homes"} by ${U}`,i.landArea?`Spread across ${i.landArea}${i.towers?` with ${i.towers}`:""}`:"Thoughtfully planned low-density layout",i.rera!==!1?"RERA registered project with transparent pricing":"Transparent pricing and documentation"],Da=(i.amenities||[]).length?i.amenities:$w,Xe=i.galleryCaptions||[],Be=(i.gallery||[]).map((J,_m)=>({src:J,caption:Xe[_m]||""})).filter(J=>J.src);Be.length<5&&i.image&&!Be.some(J=>J.src===i.image)&&Be.unshift({src:i.image,caption:""});const Je=iu(i.developer),En=l.find(J=>Nm(J,i)),Kt=(En?Qc(En,a):Je?a.filter(J=>iu(J.developer)===Je):[]).filter(J=>J.id!==i.id),xt=[],H=Kt,we=En?gi(En):`/search?q=${encodeURIComponent(Je||"")}`,Ue=i.about||{},Lt=((Xc=Ue.heading)==null?void 0:Xc.trim())||`About ${i.developer||"the Developer"}`,Ki=((Jc=Ue.description)==null?void 0:Jc.trim())||`${i.developer||"The developer"} is known for its commitment to quality, innovation and a customer-centric approach. With landmark projects${Kt.length?` such as ${Kt.slice(0,3).map(J=>J.title).join(", ")}`:""}, it continues to set new benchmarks in design, construction and lifestyle across ${R.city||"the region"}.`,Fa=(i.faqs||[]).filter(J=>J.question).length?i.faqs.filter(J=>J.question):[{question:`What is the exact location of ${i.title}?`,answer:`${i.title} is located at ${i.location}, with excellent connectivity to key landmarks, offices and schools.`},{question:`What is the expected possession date for ${i.title}?`,answer:i.possession?`Possession is expected by ${i.possession}. Our team can share the latest construction updates.`:"Our team will share the latest possession timeline and construction updates on request."},{question:`How can I verify the RERA approval status of ${i.title}?`,answer:i.rera!==!1?`${i.title} is a RERA registered project. Our experts can share the RERA number and help you verify it on the state RERA website.`:"Please contact our team for the latest approval details."},{question:`Who is the developer of ${i.title}?`,answer:`${i.title} is developed by ${i.developer||"a reputed developer"}.`},{question:`What types of units are available in ${i.title}?`,answer:`${i.title} offers ${i.bhk||"multiple configurations"}${i.priceRange?`, priced ${i.priceRange}`:""}.`}];return{place:R,images:C,titleA:L,titleB:F,overview:Ie,facts:V,pricing:Ot,highlights:Jn,amenities:Da,gallery:Be,iconic:H,similar:xt,aboutHeading:Lt,aboutDesc:Ki,aboutSub:((ed=Ue.subheading)==null?void 0:ed.trim())||"",aboutImage:Ue.image||C[1]||C[0],aboutStats:(Ue.stats||[]).filter(J=>J.value||J.label),faqs:Fa,sameDev:Kt.length>0,developerLink:we}},[i,a,l]);if(d==="loading")return n.jsxs("div",{className:"pd-loading",children:[n.jsx("span",{className:"pd-spin"})," Loading property…"]});if(d==="missing"||!i||!y)return n.jsx(n.Fragment,{children:n.jsx("div",{className:"pd-loading",children:n.jsxs("div",{children:[n.jsx("h2",{children:"Property not found"}),n.jsx("p",{children:"It may have been removed."}),n.jsx(B,{className:"pd-btn dark",to:"/search",children:"Browse properties"})]})})});const T=R=>g({kind:"enquiry",source:R}),$=(i.floorPlans||[]).filter(Boolean).map((R,C)=>{var b;return{src:R,caption:((b=i.floorPlanCaptions)==null?void 0:b[C])||""}}),z=(i.paymentPlanSteps||[]).filter(R=>R.value||R.label),G=i.brochure?`${i.brochure}${i.brochure.includes("?")?"&":"?"}download=1`:"",ee=({className:R,children:C})=>G?n.jsx("a",{className:R,href:G,download:!0,target:"_blank",rel:"noreferrer",children:C}):n.jsx("button",{type:"button",className:R,onClick:()=>T("Brochure request"),children:C}),I=R=>{const C=document.getElementById(R);C&&window.scrollTo({top:C.getBoundingClientRect().top+window.scrollY-66,behavior:"smooth"})},w=y.aboutHeading.split(/\s+/),_=[["Property Type",i.propertyTypeDetail||Ut(i).join(" · ")],["About Project",i.towers||i.bhk],["Land Area",i.landArea||(i.towers?i.bhk:"")]].filter(([,R])=>R);return n.jsxs("div",{className:"pd-page",style:Yw(i.brandColor),children:[i.draft&&n.jsx("div",{style:{position:"sticky",top:0,zIndex:9999,background:"#991b1b",color:"#fff",textAlign:"center",padding:"8px 12px",fontWeight:700,fontSize:13},children:"DRAFT PREVIEW — only you can see this page. Publish it in Admin → Properties to make it live."}),n.jsxs("div",{className:"pd-bar",children:[n.jsxs("div",{className:"pd-wrap pd-bar-inner",children:[n.jsxs("div",{className:"pd-bar-start",children:[i.logo&&!/via\.placeholder\.com|dummyimage\.com/.test(i.logo)&&!x&&n.jsx("span",{className:"pd-bar-logo",children:n.jsx("img",{src:i.logo,alt:i.developer||i.title,onError:()=>v(!0)})}),n.jsx("span",{className:"pd-m-name",children:i.title}),n.jsxs("div",{className:"pd-bar-title",children:[n.jsx("strong",{children:i.title}),n.jsx("span",{children:i.priceRange||i.price})]})]}),n.jsx("nav",{className:"pd-bar-nav",children:No.filter(([R])=>(R!=="plans"||$.length>0)&&(R!=="payment"||z.length>0)).map(([R,C])=>n.jsx("button",{type:"button",className:p===R?"on":"",onClick:()=>I(R),children:C},R))}),n.jsxs("div",{className:"pd-bar-end",children:[i.rera!==!1&&i.reraNumber&&n.jsxs("span",{className:"pd-bar-rera",children:[n.jsx("small",{children:"RERA"}),Eo(i.reraNumber)]}),n.jsx("button",{type:"button",className:"pd-btn gold sm",onClick:()=>T("Enquire now"),children:"Enquire Now"})]}),n.jsxs("div",{className:"pd-m-actions",children:[n.jsx("a",{className:"pd-m-circle",href:ou(`Hi, I am interested in ${i.title}. Please share more details.`),target:"_blank",rel:"noreferrer","aria-label":"WhatsApp",children:n.jsx(ru,{})}),n.jsx("a",{className:"pd-m-circle",href:`tel:${ys}`,"aria-label":"Call",children:n.jsx(W,{n:"phone",size:18})}),n.jsx("button",{type:"button",className:"pd-m-circle",onClick:()=>A(R=>!R),"aria-label":"Sections","aria-expanded":j,children:n.jsx(W,{n:j?"close":"menu",size:20})})]})]}),j&&n.jsxs("nav",{className:"pd-m-menu",children:[No.filter(([R])=>(R!=="plans"||$.length>0)&&(R!=="payment"||z.length>0)).map(([R,C])=>n.jsx("button",{type:"button",className:p===R?"on":"",onClick:()=>{A(!1),I(R)},children:C},R)),n.jsx("button",{type:"button",className:"pd-m-menu-cta",onClick:()=>{A(!1),T("Enquire now")},children:"Enquire Now"})]})]}),n.jsxs("section",{className:`pd-hero${i.heroImage?" has-banner":""}${i.heroImageMobile?" has-mbanner":""}`,children:[y.images[0]&&n.jsxs("picture",{children:[i.heroImage&&n.jsx("source",{media:"(min-width: 961px)",srcSet:i.heroImage}),i.heroImageMobile&&n.jsx("source",{media:"(max-width: 960px)",srcSet:i.heroImageMobile}),n.jsx("img",{className:"pd-hero-bg",src:y.images[0],alt:i.title})]}),n.jsx("span",{className:"pd-hero-shade","aria-hidden":"true"}),i.rera!==!1&&i.reraNumber&&n.jsxs("span",{className:"pd-hero-rera",children:[n.jsx("small",{children:"RERA"}),Eo(i.reraNumber)]}),n.jsxs("div",{className:"pd-wrap pd-hero-inner",children:[n.jsxs("div",{className:"pd-hero-info",children:[n.jsxs("div",{className:"pd-glass pd-hero-name",children:[n.jsx("span",{className:"pd-hero-eyebrow",children:(i.propertyTypeDetail||Ut(i).join(" · ")||"Residential").toUpperCase()}),au[i.category]&&n.jsx("span",{className:"pd-m-pill",children:au[i.category]}),n.jsx("h1",{children:i.title}),n.jsx("span",{className:"pd-m-city",children:y.place.city}),n.jsxs("p",{children:[n.jsx("i",{className:"pd-hf-pin","aria-hidden":"true",children:n.jsx(W,{n:"pin",size:15})}),i.location]})]}),n.jsxs("div",{className:"pd-glass pd-hero-facts",children:[_.length>0&&n.jsx("div",{className:"pd-hero-grid",children:_.map(([R,C])=>n.jsxs("div",{children:[n.jsx("i",{className:"pd-hf-ic","aria-hidden":"true",children:n.jsx(W,{n:Gw[R]||"building",size:22})}),n.jsx("small",{children:R.toUpperCase()}),n.jsx("strong",{children:C})]},R))}),n.jsxs("div",{className:"pd-hero-bottom",children:[n.jsxs("div",{className:"pd-hero-mini",children:[n.jsx("i",{className:"pd-hf-ic","aria-hidden":"true",children:n.jsx(W,{n:"area",size:22})}),n.jsx("small",{children:"AREA"}),n.jsx("strong",{children:i.area||"On request"})]}),n.jsxs("div",{className:"pd-hero-mini",children:[n.jsx("i",{className:"pd-hf-ic","aria-hidden":"true",children:n.jsx(W,{n:"calendar",size:22})}),n.jsx("small",{children:"POSSESSION"}),n.jsx("strong",{children:i.possession||"On request"})]}),n.jsxs("div",{className:"pd-hero-price",children:[n.jsx("i",{className:"pd-hf-ic","aria-hidden":"true",children:n.jsx(W,{n:"rupee",size:22})}),n.jsx("small",{children:"STARTING FROM"}),n.jsxs("strong",{children:[i.price||i.priceRange||"Price on request",i.price||i.priceRange?"*":""]})]})]})]})]}),n.jsxs("div",{className:"pd-hero-card",children:[n.jsx("h2",{children:"Get in Touch with us."}),n.jsx("p",{children:"ENTER YOUR DETAILS BELOW TO PROCEED"}),n.jsx(Xw,{property:i})]})]})]}),n.jsx("section",{id:"overview",className:"pd-section pd-overview",children:n.jsxs("div",{className:"pd-wrap pd-split",children:[n.jsxs("div",{className:"pd-copy",children:[n.jsx(We,{children:"OVERVIEW"}),n.jsxs("h2",{className:"pd-title",children:[n.jsx("span",{children:y.titleA}),y.titleB&&n.jsx("span",{className:"gold",children:y.titleB})]}),n.jsx("p",{className:`pd-desc${h?" open":""}`,children:y.overview}),y.overview.length>260&&n.jsxs("button",{type:"button",className:"pd-readmore",onClick:()=>m(R=>!R),children:[h?"Read Less":"Read More"," ",n.jsx(W,{n:"arrowR",size:16})]}),y.images[0]&&n.jsx("img",{className:"pd-m-ovimg",src:y.images[1]||y.images[0],alt:i.title,loading:"lazy"}),n.jsx("div",{className:"pd-facts",style:{"--pd-facts":Math.max(y.facts.length,2)},children:y.facts.map(R=>n.jsxs("div",{className:"pd-fact",children:[n.jsx("span",{className:"pd-fact-ic",children:n.jsx(W,{n:R.icon,size:20})}),n.jsxs("span",{children:[n.jsx("strong",{children:R.value}),n.jsx("small",{children:R.label})]})]},R.icon+R.value))}),i.rera!==!1&&(i.reraNumber||i.reraQr)&&n.jsxs("div",{className:"pd-rera",children:[i.reraQr&&n.jsx("a",{href:i.reraQr,target:"_blank",rel:"noreferrer",className:"pd-rera-qr",title:"Open RERA QR code",children:n.jsx("img",{src:i.reraQr,alt:`RERA QR code for ${i.title}`,loading:"lazy"})}),n.jsxs("div",{children:[n.jsx("small",{children:"RERA REGISTRATION"}),n.jsx("strong",{children:i.reraNumber?Eo(i.reraNumber):"RERA registered"}),n.jsx("span",{children:i.reraQr?"Scan the QR code to verify on the RERA website":"Verify on the state RERA website"})]})]}),n.jsxs("div",{className:"pd-price-line",children:[n.jsx("span",{children:"Starting from"}),n.jsx("strong",{children:i.price||i.priceRange||"Price on request"}),i.rera!==!1&&n.jsx("em",{children:"✓ RERA"})]}),n.jsxs("div",{className:"pd-actions",children:[n.jsxs(ee,{className:"pd-btn dark",children:[G?"DOWNLOAD BROCHURE":"REQUEST BROCHURE"," ",n.jsx(W,{n:G?"download":"arrowR",size:16})]}),i.videoUrl&&n.jsxs("button",{type:"button",className:"pd-video-btn",onClick:()=>g({kind:"video"}),children:[n.jsx("span",{children:n.jsx(W,{n:"play",size:18})})," WATCH VIDEO"]})]})]}),n.jsx(lu,{images:y.images,tagline:i.tagline||"A New Icon Rises",taglineSub:i.taglineSub||"Luxury living beyond compare"})]})}),n.jsx("section",{id:"pricing",className:"pd-section",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("h2",{className:"pd-m-ptitle",children:[i.title," Price"]}),n.jsxs("div",{className:"pd-head center",children:[n.jsx(We,{center:!0,children:"SPACE & PRICING"}),n.jsxs("h2",{children:[i.title," ",n.jsx("span",{className:"gold",children:"Price"})]}),n.jsx("p",{children:"Unit sizes and prices — talk to our expert for the latest offers and availability."})]}),n.jsx("p",{className:"pd-m-swipe",children:"Swipe to see all columns →"}),n.jsxs("div",{className:"pd-table",children:[n.jsxs("div",{className:"pd-tr head",children:[n.jsx("span",{children:"Unit Type"}),n.jsx("span",{children:"Size"}),n.jsx("span",{children:"Price"}),n.jsx("span",{children:"Payment Plan"}),n.jsx("span",{})]}),y.pricing.map((R,C)=>n.jsxs("div",{className:"pd-tr",children:[n.jsxs("span",{className:"strong",children:[n.jsx(W,{n:"home",size:17})," ",R.type||"—"]}),n.jsx("span",{className:"pd-size",children:su(R.size)||"On request"}),n.jsx("span",{className:"gold",children:su(R.price)||"On request"}),n.jsx("span",{className:`pd-plan-cell${R.paymentPlan?"":" none"}`,children:R.paymentPlan||"On request"}),n.jsx("span",{children:n.jsx("button",{type:"button",className:"pd-btn outline xs",onClick:()=>T(`Price details: ${R.type}`),children:"Get Details"})})]},C))]}),n.jsx("p",{className:"pd-m-note",children:"* Prices are indicative. Contact builder for exact pricing."}),n.jsxs("button",{type:"button",className:"pd-m-btn",onClick:()=>T("Get in touch"),children:["GET IN TOUCH ",n.jsx(W,{n:"check",size:17})]}),n.jsxs("div",{className:"pd-center-actions",children:[n.jsxs("button",{type:"button",className:"pd-btn dark",onClick:()=>T("Price list request"),children:["GET COMPLETE PRICE LIST ",n.jsx(W,{n:"arrowR",size:16})]}),n.jsxs("a",{className:"pd-call-pill",href:`tel:${ys}`,children:[n.jsx(W,{n:"phone",size:16})," Speak with an expert ",n.jsx("b",{children:So})]})]})]})}),$.length>0&&n.jsx("section",{id:"plans",className:"pd-section tint",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("div",{className:"pd-head center",children:[n.jsx(We,{center:!0,children:"LAYOUTS"}),n.jsxs("h2",{children:["Floor & ",n.jsx("span",{className:"gold",children:"Site Plan"})]}),i.floorPlanNote&&n.jsx("p",{children:i.floorPlanNote})]}),n.jsx("div",{className:`pd-plans n${Math.min($.length,4)}`,children:$.map((R,C)=>n.jsxs("button",{type:"button",className:"pd-plan",onClick:()=>g({kind:"plans",index:C}),children:[n.jsxs("span",{className:"pd-plan-img",children:[n.jsx("img",{src:R.src,alt:R.caption||`${i.title} plan ${C+1}`,loading:"lazy"}),n.jsx("i",{children:"View plan"})]}),n.jsx("span",{className:"pd-plan-cap",children:R.caption||`Plan ${C+1}`})]},R.src+C))}),n.jsx("div",{className:"pd-center-actions",children:n.jsxs("button",{type:"button",className:"pd-btn dark",onClick:()=>T("Floor plan request"),children:["GET ALL FLOOR PLANS ",n.jsx(W,{n:"arrowR",size:16})]})})]})}),z.length>0&&(()=>{const R=z.map(F=>parseFloat(String(F.value).replace(/[^\d.]/g,""))),C=R.every(F=>F>0),b=C?R.reduce((F,U)=>F+U,0):0,L=F=>String(F||"").match(/^(.*?)(\s*%)$/);return n.jsx("section",{id:"payment",className:"pd-section",children:n.jsxs("div",{className:"pd-wrap pd-pay2",children:[n.jsxs("div",{className:"pd-pay2-copy",children:[n.jsx(We,{children:"PAYMENT PLAN"}),n.jsxs("h2",{children:["Flexible ",n.jsx("span",{className:"gold",children:"Payment Plan"})]}),n.jsx("p",{children:i.paymentPlanNote||`Book your home at ${i.title} with a small down payment and pay the rest in easy stages. Talk to our expert for the complete schedule.`}),n.jsxs("div",{className:"pd-pay2-sum",children:[n.jsxs("span",{children:[n.jsx("b",{children:z.length})," easy stage",z.length>1?"s":""]}),C&&Math.round(b)===100&&n.jsxs("span",{children:[n.jsx("b",{children:"100%"})," transparent schedule"]})]}),n.jsxs("div",{className:"pd-pay2-actions",children:[n.jsxs("button",{type:"button",className:"pd-btn dark",onClick:()=>T("Payment plan request"),children:["VIEW PAYMENT PLAN ",n.jsx(W,{n:"arrowR",size:16})]}),n.jsxs("a",{className:"pd-call-pill",href:`tel:${ys}`,children:[n.jsx(W,{n:"phone",size:16})," ",n.jsx("b",{children:So})]})]})]}),n.jsxs("div",{className:"pd-pay2-card",children:[n.jsx("div",{className:"pd-pay2-bar","aria-hidden":"true",children:z.map((F,U)=>n.jsx("span",{style:{flexGrow:C?R[U]:1,"--shade":`${100-U*(55/Math.max(z.length-1,1))}%`},children:F.value},U))}),n.jsx("ol",{className:"pd-pay2-steps",children:z.map((F,U)=>{const ne=L(F.value);return n.jsxs("li",{style:{"--shade":`${100-U*(55/Math.max(z.length-1,1))}%`},children:[n.jsx("i",{children:String(U+1).padStart(2,"0")}),n.jsxs("div",{children:[n.jsx("b",{children:F.label||`Stage ${U+1}`}),F.note&&n.jsx("span",{children:F.note})]}),n.jsx("strong",{children:ne?n.jsxs(n.Fragment,{children:[ne[1],n.jsx("small",{children:"%"})]}):F.value})]},U)})})]})]})})})(),n.jsx("section",{id:"highlights",className:"pd-section tint",children:n.jsxs("div",{className:"pd-wrap pd-split",children:[n.jsxs("div",{className:"pd-copy",children:[n.jsx(We,{children:"EXPLORE FEATURES"}),n.jsx("h2",{className:"pd-h2-line",children:"Project Highlights"}),n.jsx("div",{className:"pd-hl-list",children:y.highlights.map((R,C)=>n.jsxs("div",{className:"pd-hl",children:[n.jsx("span",{className:"pd-hl-ic",children:n.jsx(W,{n:"check",size:18})}),n.jsx("span",{children:R})]},C))})]}),n.jsx(lu,{images:[...y.images].reverse(),tagline:"A New Way of Living",taglineSub:i.taglineSub||"Luxury living beyond compare"})]})}),n.jsx("section",{id:"amenities",className:"pd-section",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("div",{className:"pd-head center",children:[n.jsx(We,{center:!0,children:"LUXURY LIFESTYLE"}),n.jsxs("h2",{children:["World-class ",n.jsx("span",{className:"gold",children:"Amenities"})]}),n.jsx("p",{children:"Curated for luxury, wellness and community living."})]}),n.jsx("div",{className:"pd-amenities",children:y.amenities.map(R=>n.jsxs("div",{className:"pd-amenity",children:[n.jsx("span",{children:n.jsx(Ww,{name:R,size:26})}),n.jsx("strong",{children:R})]},R))})]})}),n.jsx("section",{id:"gallery",className:"pd-section soft",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("div",{className:"pd-head center",children:[n.jsx(We,{center:!0,children:"GALLERY"}),n.jsxs("h2",{className:"serif",children:[i.title," ",n.jsx("span",{className:"gold",children:"Gallery"})]}),n.jsx("p",{children:"A glimpse into a world of unmatched luxury, design and lifestyle."})]}),n.jsx("div",{className:`pd-bento n${Math.min(y.gallery.length,5)}`,children:y.gallery.slice(0,5).map((R,C)=>n.jsxs("button",{type:"button",className:`pd-bento-item i${C}`,onClick:()=>g({kind:"gallery",index:C}),children:[n.jsx("img",{src:R.src,alt:R.caption||`${i.title} photo ${C+1}`,loading:"lazy"}),R.caption&&n.jsxs("span",{className:"pd-cap",children:[R.caption,n.jsx("i",{"aria-hidden":"true"})]})]},R.src+C))}),y.gallery.length>0&&n.jsx("div",{className:"pd-center-actions",children:n.jsxs("button",{type:"button",className:"pd-btn dark",onClick:()=>g({kind:"gallery",index:0}),children:["VIEW FULL GALLERY ",n.jsx(W,{n:"arrowR",size:16})]})})]})}),n.jsx("section",{id:"location",className:"pd-section",children:n.jsxs("div",{className:"pd-wrap pd-loc",children:[n.jsxs("div",{className:"pd-copy",children:[n.jsx(We,{children:"LOCATION"}),n.jsxs("h2",{className:"pd-h2",children:["Prime ",n.jsx("span",{className:"gold",children:"Address"})]}),n.jsxs("p",{className:"pd-desc open",children:[i.title," is located at ",i.location,y.place.locality?`, one of the most sought-after micro-markets in ${y.place.city||"the city"}`:"","."]}),n.jsxs("div",{className:"pd-loc-card",children:[n.jsx("span",{className:"pd-fact-ic",children:n.jsx(W,{n:"pin",size:20})}),n.jsxs("span",{children:[n.jsx("strong",{children:i.location}),n.jsx("small",{children:[y.place.locality,y.place.city].filter(Boolean).join(" · ")})]})]}),n.jsxs("a",{className:"pd-btn outline",href:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${i.title}, ${i.location}`)}`,target:"_blank",rel:"noreferrer",children:["OPEN IN GOOGLE MAPS ",n.jsx(W,{n:"arrowR",size:16})]})]}),n.jsx("div",{className:"pd-map",children:n.jsx("iframe",{title:`${i.title} location map`,src:`https://maps.google.com/maps?q=${encodeURIComponent(i.location||i.title)}&z=14&output=embed`,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"})})]})}),n.jsxs("section",{id:"about",className:"pd-section",children:[n.jsxs("div",{className:"pd-wrap pd-split about",children:[n.jsxs("div",{className:"pd-copy",children:[n.jsx(We,{children:"PROJECT EXCELLENCE"}),n.jsxs("h2",{className:"pd-h2",children:[w[0]," ",n.jsx("span",{className:"gold",children:w.slice(1).join(" ")})]}),y.aboutSub&&n.jsx("div",{className:"pd-about-sub",children:y.aboutSub}),n.jsx("p",{className:"pd-desc open",children:y.aboutDesc}),y.aboutStats.length>0&&n.jsx("div",{className:"pd-stats",children:y.aboutStats.map((R,C)=>n.jsxs("div",{className:"pd-stat",children:[n.jsx("span",{className:"pd-stat-ic",children:n.jsx(W,{n:["chart","key","people","trophy"][C%4],size:22})}),n.jsxs("span",{children:[n.jsx("strong",{children:R.value}),n.jsx("small",{children:R.label})]})]},C))}),n.jsx("div",{className:"pd-features",children:[["award","Quality Construction"],["bulb","Innovative Designs"],["leaf","Sustainable Development"],["people","Customer Centric Approach"]].map(([R,C])=>n.jsxs("div",{className:"pd-feature",children:[n.jsx("span",{children:n.jsx(W,{n:R,size:20})}),C]},C))})]}),n.jsxs("div",{className:"pd-about-visual",children:[n.jsx("img",{src:y.aboutImage,alt:y.aboutHeading,loading:"lazy"}),n.jsx("span",{className:"pd-about-shade","aria-hidden":"true"}),n.jsxs("div",{className:"pd-about-quote",children:[n.jsx("i",{"aria-hidden":"true"}),"SPACES",n.jsx("br",{}),"THAT INSPIRE",n.jsx("br",{}),"A BRIGHTER",n.jsx("br",{}),"TOMORROW"]}),n.jsxs("div",{className:"pd-about-bar",children:[n.jsxs("span",{children:[n.jsx(W,{n:"home",size:18})," Iconic Developments"]}),n.jsxs("span",{children:[n.jsx(W,{n:"leaf",size:18})," Greener Communities"]}),n.jsxs("span",{children:[n.jsx(W,{n:"people",size:18})," A Better Tomorrow"]})]})]})]}),y.iconic.length>0&&n.jsx("div",{className:"pd-iconic",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("div",{className:"pd-iconic-head",children:[n.jsxs("div",{children:[n.jsx(We,{children:y.sameDev?"OUR SIGNATURE DEVELOPMENTS":"MORE PROJECTS"}),n.jsx("h2",{className:"pd-h2",children:y.sameDev?n.jsxs(n.Fragment,{children:["Iconic Projects ",n.jsxs("span",{className:"gold",children:["by ",i.developer]})]}):n.jsxs(n.Fragment,{children:["Explore More ",n.jsx("span",{className:"gold",children:"Projects"})]})})]}),n.jsxs(B,{className:"pd-btn outline sm",to:y.developerLink,children:["VIEW ALL PROJECTS ",n.jsx(W,{n:"arrowR",size:15})]})]}),n.jsx(Jw,{items:y.iconic})]})})]}),n.jsx("section",{id:"faqs",className:"pd-section",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("div",{className:"pd-head center",children:[n.jsx(We,{center:!0,children:"CONCIERGE SUPPORT"}),n.jsxs("h2",{children:["Everything You ",n.jsx("span",{className:"gold",children:"Need to Know"})]}),n.jsxs("p",{children:["Get answers to the most common questions about ",i.title,".",n.jsx("br",{}),"Our team is here to help you at every step of your journey."]}),n.jsxs("a",{className:"pd-expert",href:`tel:${ys}`,children:[n.jsx("span",{className:"pd-expert-ic",children:n.jsx(W,{n:"phone",size:20})}),n.jsxs("span",{children:[n.jsx("small",{children:"TALK TO OUR EXPERT"}),n.jsx("strong",{children:So}),n.jsx("em",{children:"AVAILABLE NOW"})]})]})]}),n.jsxs("div",{className:"pd-faq-grid",children:[n.jsxs("div",{children:[n.jsx("div",{className:"pd-faqs",children:y.faqs.map((R,C)=>n.jsxs("div",{className:`pd-faq${N===C?" open":""}`,children:[n.jsxs("button",{type:"button",onClick:()=>M(N===C?-1:C),"aria-expanded":N===C,children:[n.jsx("span",{className:"pd-faq-no",children:Fi(C+1)}),n.jsx("span",{className:"pd-faq-q",children:R.question}),n.jsx("span",{className:"pd-faq-tog",children:n.jsx(W,{n:N===C?"minus":"plus",size:16,sw:2})})]}),N===C&&R.answer&&n.jsx("p",{children:R.answer})]},C))}),n.jsx("div",{className:"pd-perks",children:[["headset","Dedicated","Relationship Manager"],["doc","Latest Project","Updates"],["calendar","Site Visit","Assistance"],["star","Exclusive Offers","& Pricing Details"]].map(([R,C,b])=>n.jsxs("div",{className:"pd-perk",children:[n.jsx("span",{children:n.jsx(W,{n:R,size:20})}),n.jsxs("small",{children:[C,n.jsx("br",{}),b]})]},C))})]}),n.jsxs("div",{className:"pd-touch",children:[n.jsx(We,{children:"GET IN TOUCH"}),n.jsxs("h3",{children:["Get in Touch with ",n.jsx("span",{className:"gold",children:"Us."})]}),n.jsx("p",{children:"Fill in your details and our team will get back to you shortly."}),n.jsx(cu,{property:i,source:"Get in touch",dark:!0})]})]})]})}),y.similar.length>0&&n.jsx("section",{className:"pd-section tint",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsx("div",{className:"pd-iconic-head",children:n.jsxs("div",{children:[n.jsx(We,{children:"EXPLORE MORE"}),n.jsxs("h2",{className:"pd-h2",children:["Similar ",n.jsx("span",{className:"gold",children:"Projects"})]})]})}),n.jsx("div",{className:"pd-similar",children:y.similar.map(R=>n.jsxs(B,{to:Pe(R),className:"pd-sim",children:[n.jsx("img",{src:R.image,alt:R.title,loading:"lazy"}),n.jsxs("div",{children:[n.jsx("strong",{children:R.title}),n.jsx("span",{className:"gold",children:R.priceRange||R.price}),n.jsxs("small",{children:[n.jsx(W,{n:"pin",size:13})," ",R.location]})]})]},R.id))})]})}),n.jsx(Zc,{context:i.title},i.id),n.jsx("div",{className:"pd-dock",children:n.jsxs("div",{className:"pd-wrap pd-dock-inner",children:[n.jsxs("div",{className:"pd-dock-prop",children:[y.images[0]&&n.jsx("img",{src:y.images[0],alt:""}),n.jsxs("span",{children:[n.jsx("strong",{children:i.title}),n.jsx("small",{children:i.price||i.priceRange?`${i.price||i.priceRange}* Onwards`:"Price on request"})]})]}),n.jsxs("div",{className:"pd-dock-actions",children:[n.jsxs(ee,{className:"pd-dock-brochure",children:[n.jsx(W,{n:"download",size:20}),n.jsx("span",{children:"Brochure"})]}),n.jsxs("button",{type:"button",className:"pd-dock-enquire",onClick:()=>T("Enquire now"),children:[n.jsx(W,{n:"mail",size:18}),n.jsx("span",{children:"ENQUIRE NOW"})]}),n.jsx("a",{className:"pd-dock-wa",href:ou(`Hi, I am interested in ${i.title}. Please share more details.`),target:"_blank",rel:"noreferrer","aria-label":"Chat on WhatsApp",children:n.jsx(ru,{})})]})]})}),n.jsxs(du,{open:(S==null?void 0:S.kind)==="enquiry",onClose:()=>g(null),dark:!0,children:[n.jsxs("div",{className:"pd-modal-head",children:[n.jsx(We,{children:((Z=S==null?void 0:S.source)==null?void 0:Z.toUpperCase())||"ENQUIRE"}),n.jsx("h3",{children:i.title}),n.jsx("p",{children:"Share your details and our expert will call you back."})]}),n.jsx(cu,{property:i,source:S==null?void 0:S.source,dark:!0},S==null?void 0:S.source)]}),n.jsx(du,{open:(S==null?void 0:S.kind)==="video",onClose:()=>g(null),wide:!0,children:i.videoUrl&&(()=>{const R=Qw(i.videoUrl);return R.type==="iframe"?n.jsx("div",{className:"pd-video",children:n.jsx("iframe",{src:R.src,title:`${i.title} video`,allow:"autoplay; encrypted-media; fullscreen",allowFullScreen:!0})}):n.jsx("div",{className:"pd-video",children:n.jsx("video",{src:R.src,controls:!0,autoPlay:!0,playsInline:!0})})})()}),(S==null?void 0:S.kind)==="plans"&&n.jsx(hu,{items:$,start:S.index||0,title:`${i.title} — Floor & Site Plan`,onClose:()=>g(null)}),(S==null?void 0:S.kind)==="gallery"&&n.jsx(hu,{items:y.gallery,start:S.index||0,title:i.title,onClose:()=>g(null)})]})}function Jw({items:e}){const[t,r]=k.useState(null),i=s=>t==null?void 0:t.scrollBy({left:s*(t.clientWidth*.8),behavior:"smooth"});return n.jsxs("div",{className:"pd-iconic-row-wrap",children:[n.jsx("button",{type:"button",className:"pd-round left",onClick:()=>i(-1),"aria-label":"Previous",children:n.jsx(W,{n:"arrowL",size:18})}),n.jsx("div",{className:"pd-iconic-row",ref:r,children:e.map(s=>n.jsxs(B,{to:Pe(s),className:"pd-iconic-card",children:[n.jsx("img",{src:s.image,alt:s.title,loading:"lazy"}),n.jsxs("div",{children:[n.jsxs("span",{children:[n.jsx("strong",{children:s.title}),n.jsxs("small",{children:[n.jsx(W,{n:"pin",size:13})," ",Lm(s)||Di(s).locality,", ",Di(s).city]})]}),n.jsx("em",{children:n.jsx(W,{n:"arrowR",size:16})})]})]},s.id))}),n.jsx("button",{type:"button",className:"pd-round right",onClick:()=>i(1),"aria-label":"Next",children:n.jsx(W,{n:"arrowR",size:18})})]})}function hu({items:e,start:t,title:r,onClose:i}){const[s,a]=k.useState(t),o=e.length;k.useEffect(()=>{const c=u=>{u.key==="Escape"&&i(),u.key==="ArrowRight"&&a(h=>(h+1)%o),u.key==="ArrowLeft"&&a(h=>(h-1+o)%o)};document.addEventListener("keydown",c);const d=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",c),document.body.style.overflow=d}},[o,i]);const l=e[s];return n.jsxs("div",{className:"pd-lightbox",role:"dialog","aria-modal":"true","aria-label":`${r} gallery`,children:[n.jsx("button",{type:"button",className:"pd-lb-x",onClick:i,"aria-label":"Close",children:n.jsx(W,{n:"close",size:22})}),n.jsxs("div",{className:"pd-lb-stage",children:[n.jsx("button",{type:"button",className:"pd-round",onClick:()=>a(c=>(c-1+o)%o),"aria-label":"Previous",children:n.jsx(W,{n:"arrowL",size:20})}),n.jsxs("figure",{children:[n.jsx("img",{src:l.src,alt:l.caption||r}),n.jsxs("figcaption",{children:[n.jsx("span",{children:l.caption||r}),n.jsxs("b",{children:[Fi(s+1)," / ",Fi(o)]})]})]}),n.jsx("button",{type:"button",className:"pd-round",onClick:()=>a(c=>(c+1)%o),"aria-label":"Next",children:n.jsx(W,{n:"arrowR",size:20})})]}),n.jsx("div",{className:"pd-lb-thumbs",children:e.map((c,d)=>n.jsx("button",{type:"button",className:d===s?"on":"",onClick:()=>a(d),children:n.jsx("img",{src:c.src,alt:"",loading:"lazy"})},c.src+d))})]})}function ev(){const{slug:e}=_r(),t=zt(),[r,i]=k.useState(null),[s,a]=k.useState([]),[o,l]=k.useState([]),[c,d]=k.useState("loading"),[u,h]=k.useState("All"),[m,S]=k.useState(!1);k.useEffect(()=>{let v=!0;return d("loading"),h("All"),S(!1),window.scrollTo(0,0),Promise.all([Y.get(`/builders/${encodeURIComponent(e)}`),Y.get("/properties").catch(()=>({data:[]})),Y.get("/builders").catch(()=>({data:[]}))]).then(([j,A,y])=>{v&&(i(j.data),a(A.data||[]),l((y.data||[]).filter(T=>T.id!==j.data.id)),d("ok"),j.data.slug&&j.data.slug!==e&&t(gi(j.data),{replace:!0}))}).catch(()=>v&&d("missing")),()=>{v=!1}},[e]);const g=k.useMemo(()=>r?Qc(r,s):[],[r,s]),N=k.useMemo(()=>["All",...new Set(g.flatMap(Ut))],[g]),M=u==="All"?g:g.filter(v=>Ut(v).includes(u)),p=[...new Set(g.map(Cm).filter(Boolean))];if(k.useEffect(()=>{if(r)return Br({title:`${r.name} Projects in Chandigarh | Mayadhar Estate`,description:r.subtext||`Explore ${g.length||""} ${r.name} projects on Mayadhar Estate — prices, floor plans, amenities and RERA details.`.replace(/\s+/g," "),image:Dl(r),url:window.location.origin+gi(r)})},[r,g.length]),c==="loading")return n.jsxs(n.Fragment,{children:[n.jsx(Qe,{}),n.jsxs("div",{className:"dv-state",children:[n.jsx("span",{className:"dv-spin"})," Loading developer…"]})]});if(!r)return n.jsxs(n.Fragment,{children:[n.jsx(Qe,{}),n.jsx("div",{className:"dv-state",children:n.jsxs("div",{children:[n.jsx("h1",{children:"Developer not found"}),n.jsx("p",{children:"It may have been removed."}),n.jsx(B,{to:"/",className:"dv-btn",children:"Back to home"})]})}),n.jsx(mt,{})]});const f=Dl(r),x=r.count||parseInt(r.projects,10)||0;return n.jsxs("div",{className:"dv-page",children:[n.jsx(Qe,{}),n.jsx("section",{className:"dv-hero",children:n.jsxs("div",{className:"dv-wrap",children:[n.jsxs("nav",{className:"dv-crumbs",children:[n.jsx(B,{to:"/",children:"Home"}),n.jsx("span",{children:"›"}),n.jsx(B,{to:"/#developers",children:"Developers"}),n.jsx("span",{children:"›"}),r.name]}),n.jsxs("div",{className:"dv-hero-inner",children:[n.jsx("div",{className:"dv-logo",children:f&&!m?n.jsx("img",{src:f,alt:`${r.name} logo`,onError:()=>S(!0)}):n.jsx("span",{children:Em(r.name)})}),n.jsxs("div",{className:"dv-intro",children:[n.jsx("span",{className:"dv-eyebrow",children:"PROPERTY DEVELOPER"}),n.jsx("h1",{children:r.name}),r.subtext&&n.jsx("p",{className:"dv-tag",children:r.subtext}),n.jsxs("div",{className:"dv-stats",children:[x>0&&n.jsxs("div",{children:[n.jsx("b",{children:x}),n.jsx("small",{children:"Total projects"})]}),n.jsxs("div",{children:[n.jsx("b",{children:g.length}),n.jsx("small",{children:"On Mayadhar Estate"})]}),p.length>0&&n.jsxs("div",{children:[n.jsx("b",{children:p.length}),n.jsx("small",{children:p.length===1?"City":"Cities"})]}),r.established&&n.jsxs("div",{children:[n.jsx("b",{children:r.established}),n.jsx("small",{children:"Established"})]})]})]})]}),r.description&&n.jsx("p",{className:"dv-about",children:r.description}),r.website&&/^https?:\/\//.test(r.website)&&n.jsx("a",{className:"dv-site",href:r.website,target:"_blank",rel:"noopener noreferrer",children:"Official website ↗"})]})}),n.jsx("section",{className:"dv-list",children:n.jsxs("div",{className:"dv-wrap",children:[n.jsxs("div",{className:"dv-list-head",children:[n.jsxs("h2",{children:[r.name," ",n.jsx("span",{children:"Projects"})]}),N.length>2&&n.jsx("div",{className:"dv-filters",children:N.map(v=>n.jsxs("button",{type:"button",className:v===u?"on":"",onClick:()=>h(v),children:[v," ",n.jsx("em",{children:v==="All"?g.length:g.filter(j=>Ut(j).includes(v)).length})]},v))})]}),M.length>0?n.jsx("div",{className:"dv-grid",children:M.map(v=>n.jsx(Hy,{p:v},v.id))}):n.jsxs("div",{className:"dv-empty",children:[n.jsxs("strong",{children:["No ",r.name," projects listed yet."]}),n.jsxs("p",{children:["Our experts can still share prices and availability for ",r.name," projects."]}),n.jsx(B,{to:"/contact",className:"dv-btn",children:"Talk to an expert"})]})]})}),o.length>0&&n.jsx("section",{className:"dv-others",children:n.jsxs("div",{className:"dv-wrap",children:[n.jsxs("h2",{children:["Other ",n.jsx("span",{children:"Developers"})]}),n.jsx("div",{className:"dv-chips",children:o.map(v=>n.jsx(B,{to:gi(v),children:v.name},v.id))})]})}),n.jsx(mt,{})]})}const tv=["Apartment","Villa","Builder Floor","Plot","Penthouse","Commercial / Office","Shop / SCO"],nv=[...on,"Other"],uu={name:"",phone:"",email:"",type:"",location:"",project:"",config:"",area:"",price:"",message:"",website:""};function rv(){const[e,t]=k.useState(uu),[r,i]=k.useState("idle"),[s,a]=k.useState(""),o=c=>d=>t(u=>({...u,[c]:d.target.value}));k.useEffect(()=>Br({title:"Sell Your Property in Chandigarh | Mayadhar Estate",description:"List your apartment, villa, plot or commercial property with Mayadhar Estate. Get a free valuation and verified buyers.",url:window.location.origin+"/sell"}),[]);const l=async c=>{var u,h;if(c.preventDefault(),e.name.trim().length<2)return a("Please enter your name");if(!/^\+?[\d\s-]{10,15}$/.test(e.phone.trim()))return a("Please enter a valid 10-digit mobile number");if(!e.type)return a("Please choose the property type");if(!e.location)return a("Please choose the location");a(""),i("sending");const d=[`Property type: ${e.type}`,`Location: ${e.location}`,e.project&&`Project / society: ${e.project}`,e.config&&`Configuration: ${e.config}`,e.area&&`Size: ${e.area}`,e.price&&`Expected price: ${e.price}`,e.message&&`Notes: ${e.message}`].filter(Boolean).join(`
`);try{await Y.post("/enquiries",{name:e.name.trim(),phone:e.phone.trim(),email:e.email.trim(),subject:"Sell property",property:`Sell: ${e.type} in ${e.location}${e.project?` (${e.project})`:""}`,message:d,source:"sell",page:"/sell",website:e.website}),i("sent"),t(uu)}catch(m){i("idle"),a(((h=(u=m==null?void 0:m.response)==null?void 0:u.data)==null?void 0:h.error)||"Could not send right now. Please call us instead.")}};return n.jsxs("div",{className:"sl-page",children:[n.jsx(Qe,{}),n.jsx("section",{className:"sl-hero",children:n.jsxs("div",{className:"sl-wrap sl-grid",children:[n.jsxs("div",{className:"sl-copy",children:[n.jsx("span",{className:"sl-eyebrow",children:"SELL WITH MAYADHAR ESTATE"}),n.jsxs("h1",{children:["Sell your property ",n.jsx("span",{children:"faster, at the right price."})]}),n.jsx("p",{children:"Share a few details and our property expert will call you with a free valuation and a plan to reach verified buyers."}),n.jsxs("ul",{className:"sl-points",children:[n.jsxs("li",{children:[n.jsx("b",{children:"1"}),n.jsxs("div",{children:[n.jsx("strong",{children:"Free valuation"}),n.jsx("small",{children:"Based on recent deals in your locality"})]})]}),n.jsxs("li",{children:[n.jsx("b",{children:"2"}),n.jsxs("div",{children:[n.jsx("strong",{children:"Verified buyers"}),n.jsx("small",{children:"Serious, pre-qualified enquiries only"})]})]}),n.jsxs("li",{children:[n.jsx("b",{children:"3"}),n.jsxs("div",{children:[n.jsx("strong",{children:"End-to-end support"}),n.jsx("small",{children:"Paperwork, negotiation and registration"})]})]})]})]}),n.jsx("div",{className:"sl-card",children:r==="sent"?n.jsxs("div",{className:"sl-done",children:[n.jsx("span",{children:"✓"}),n.jsx("h2",{children:"Thank you!"}),n.jsx("p",{children:"Your property details have been sent. Our expert will call you shortly."}),n.jsx("button",{type:"button",onClick:()=>i("idle"),children:"List another property"})]}):n.jsxs("form",{onSubmit:l,noValidate:!0,children:[n.jsx("h2",{children:"List your property"}),n.jsx("p",{className:"sl-sub",children:"Takes less than a minute"}),n.jsxs("div",{className:"sl-fields",children:[n.jsxs("label",{children:["Full name *",n.jsx("input",{value:e.name,onChange:o("name"),placeholder:"Your name",autoComplete:"name"})]}),n.jsxs("label",{children:["Mobile number *",n.jsx("input",{value:e.phone,onChange:o("phone"),placeholder:"10-digit mobile number",inputMode:"tel",autoComplete:"tel"})]}),n.jsxs("label",{className:"full",children:["Email",n.jsx("input",{value:e.email,onChange:o("email"),placeholder:"Optional",inputMode:"email",autoComplete:"email"})]}),n.jsxs("label",{children:["Property type *",n.jsxs("select",{value:e.type,onChange:o("type"),children:[n.jsx("option",{value:"",children:"Select type"}),tv.map(c=>n.jsx("option",{children:c},c))]})]}),n.jsxs("label",{children:["Location *",n.jsxs("select",{value:e.location,onChange:o("location"),children:[n.jsx("option",{value:"",children:"Select location"}),nv.map(c=>n.jsx("option",{children:c},c))]})]}),n.jsxs("label",{className:"full",children:["Project / society name",n.jsx("input",{value:e.project,onChange:o("project"),placeholder:"e.g. Green Valley Residency, Sector 82"})]}),n.jsxs("label",{children:["Configuration",n.jsx("input",{value:e.config,onChange:o("config"),placeholder:"e.g. 3 BHK"})]}),n.jsxs("label",{children:["Size",n.jsx("input",{value:e.area,onChange:o("area"),placeholder:"e.g. 1,850 sq.ft."})]}),n.jsxs("label",{className:"full",children:["Expected price",n.jsx("input",{value:e.price,onChange:o("price"),placeholder:"e.g. ₹2.5 Cr"})]}),n.jsxs("label",{className:"full",children:["Anything else?",n.jsx("textarea",{value:e.message,onChange:o("message"),rows:3,placeholder:"Floor, facing, furnishing, possession…"})]}),n.jsx("input",{className:"sl-trap",tabIndex:-1,autoComplete:"off",value:e.website,onChange:o("website"),"aria-hidden":"true"})]}),s&&n.jsx("div",{className:"sl-err",role:"alert",children:s}),n.jsx("button",{type:"submit",className:"sl-submit",disabled:r==="sending",children:r==="sending"?"Sending…":"Get a free valuation →"}),n.jsx("span",{className:"sl-fine",children:"By submitting, you agree to be contacted by Mayadhar Estate about your property."})]})})]})}),n.jsx(mt,{})]})}function iv(){const[e,t]=k.useState([]),[r,i]=k.useState(0),[s,a]=k.useState(!0),[o,l]=k.useState(!0),[c,d]=k.useState(!0),u=k.useRef(null);k.useEffect(()=>{Y.get("/snaps").then(N=>{t(N.data),d(!1)}).catch(()=>d(!1))},[]),k.useEffect(()=>{u.current&&(s?u.current.play().catch(()=>{}):u.current.pause())},[s,r]),k.useEffect(()=>{const N=M=>{M.key==="ArrowDown"&&S(),M.key==="ArrowUp"&&g(),M.key===" "&&(M.preventDefault(),a(p=>!p))};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)});const h=e[r],m=e.length,S=()=>i(N=>(N+1)%m),g=()=>i(N=>(N-1+m)%m);return c?n.jsx("div",{style:{minHeight:"100vh",background:"#0a0a0a",display:"grid",placeItems:"center",color:"#fff"},children:"Loading snaps..."}):h?n.jsxs("div",{style:{minHeight:"100vh",background:"#0a0a0a",color:"#fff",overflow:"hidden"},children:[n.jsxs("div",{style:{height:48,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 16px",borderBottom:"1px solid rgba(255,255,255,.08)",background:"#0a0a0a",position:"sticky",top:0,zIndex:10},children:[n.jsxs(B,{to:"/",style:{display:"flex",alignItems:"center",gap:8,color:"#fff",fontWeight:800,fontSize:14},children:[n.jsx("span",{style:{width:28,height:28,background:"#d8232a",borderRadius:6,display:"grid",placeItems:"center",fontWeight:900,fontSize:12},children:"100"}),"acress.com",n.jsx("span",{style:{fontWeight:400,opacity:.6,fontSize:12,marginLeft:4},children:"/ property-snaps"})]}),n.jsx(B,{to:"/",style:{width:34,height:34,borderRadius:"50%",background:"rgba(255,255,255,.08)",display:"grid",placeItems:"center",border:"1px solid rgba(255,255,255,.12)"},children:n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"2",children:n.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})})]}),n.jsxs("div",{style:{maxWidth:1100,margin:"0 auto",padding:"14px",display:"grid",gridTemplateColumns:"420px 420px",gap:18,justifyContent:"center",alignItems:"start"},className:"snaps-layout",children:[n.jsxs("div",{style:{position:"relative",background:"#000",borderRadius:20,overflow:"hidden",aspectRatio:"9/16",maxHeight:"78vh",border:"1px solid rgba(255,255,255,.08)",boxShadow:"0 20px 60px rgba(0,0,0,.6)"},className:"video-box",children:[n.jsx("video",{ref:u,src:h.videoUrl,poster:h.image||h.thumbnail,muted:o,loop:!0,playsInline:!0,autoPlay:!0,style:{width:"100%",height:"100%",objectFit:"cover"},onClick:()=>a(!s)},h.id),n.jsxs("div",{style:{position:"absolute",top:0,left:0,right:0,padding:12,background:"linear-gradient(to bottom, rgba(0,0,0,.55) 0%, transparent 100%)",display:"flex",alignItems:"center",gap:10},children:[n.jsx("div",{style:{width:32,height:32,borderRadius:"50%",background:"#fff",display:"grid",placeItems:"center",flexShrink:0,border:"2px solid rgba(255,255,255,.9)"},children:n.jsx("span",{style:{fontWeight:900,fontSize:11,color:"#d8232a"},children:"100"})}),n.jsxs("div",{style:{flex:1,minWidth:0},children:[n.jsx("div",{style:{fontWeight:700,fontSize:13,lineHeight:1.1,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:"#fff"},children:h.title}),n.jsx("div",{style:{fontSize:11,opacity:.8,color:"#fff"},children:"Mayadhar Estate"})]}),n.jsx("button",{onClick:()=>l(!o),style:{width:34,height:34,borderRadius:"50%",background:o?"rgba(0,0,0,.5)":"rgba(255,255,255,.9)",border:"1px solid rgba(255,255,255,.2)",display:"grid",placeItems:"center",color:o?"#fff":"#111",cursor:"pointer",backdropFilter:"blur(6px)"},children:o?n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M11 5L6 9H2v6h4l5 4z"}),n.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),n.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"}),n.jsx("line",{x1:"23",y1:"9",x2:"17",y2:"15"}),n.jsx("line",{x1:"17",y1:"9",x2:"23",y2:"15"})]}):n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M11 5L6 9H2v6h4l5 4z"}),n.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),n.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})})]}),n.jsxs("div",{style:{position:"absolute",top:"38%",left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[n.jsx("div",{style:{fontSize:10,letterSpacing:1.5,opacity:.9,color:"#fff",fontWeight:600,textShadow:"0 2px 10px rgba(0,0,0,.6)"},children:"WHERE"}),n.jsx("div",{style:{fontSize:22,fontWeight:800,letterSpacing:.5,color:"#fff",textShadow:"0 4px 20px rgba(0,0,0,.7)",marginTop:2,fontFamily:"'Playfair Display', serif"},children:"SPACIOUS LIVING"}),n.jsx("div",{style:{width:40,height:1.5,background:"#fff",margin:"6px auto",opacity:.8}}),n.jsx("div",{style:{fontSize:9,letterSpacing:2,opacity:.85,color:"#fff"},children:h.badge||"LUXURY EDITION"})]}),n.jsxs("div",{style:{position:"absolute",inset:0,display:"grid",placeItems:"center",pointerEvents:"none"},children:[!s&&n.jsx("div",{style:{width:64,height:64,borderRadius:"50%",background:"rgba(0,0,0,.45)",backdropFilter:"blur(8px)",display:"grid",placeItems:"center",border:"1px solid rgba(255,255,255,.2)"},children:n.jsx("svg",{width:"26",height:"26",viewBox:"0 0 24 24",fill:"#fff",children:n.jsx("path",{d:"M8 5.14v14l11-7z"})})}),n.jsx("button",{onClick:()=>a(!s),style:{position:"absolute",inset:0,background:"transparent",border:"none",cursor:"pointer",pointerEvents:"auto"},"aria-label":"play"})]}),n.jsx("button",{onClick:g,style:{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",width:36,height:36,borderRadius:"50%",background:"rgba(0,0,0,.45)",border:"1px solid rgba(255,255,255,.15)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer",backdropFilter:"blur(6px)"},children:n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"2",children:n.jsx("path",{d:"M15 18l-6-6 6-6"})})}),n.jsx("button",{onClick:S,style:{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",width:36,height:36,borderRadius:"50%",background:"rgba(0,0,0,.45)",border:"1px solid rgba(255,255,255,.15)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer",backdropFilter:"blur(6px)"},children:n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"2",children:n.jsx("path",{d:"M9 18l6-6-6-6"})})}),n.jsxs("div",{style:{position:"absolute",bottom:0,left:0,right:0,padding:"10px 12px",background:"linear-gradient(to top, rgba(0,0,0,.75) 0%, rgba(0,0,0,.2) 60%, transparent 100%)"},children:[n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[n.jsx("button",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(255,255,255,.15)",border:"1px solid rgba(255,255,255,.2)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer"},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.7",children:[n.jsx("path",{d:"M19 12H5"}),n.jsx("path",{d:"M12 19l-7-7 7-7"})]})}),n.jsx("button",{onClick:()=>a(!s),style:{width:40,height:40,borderRadius:"50%",background:"rgba(255,255,255,.9)",border:"none",display:"grid",placeItems:"center",cursor:"pointer"},children:s?n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"#111",children:[n.jsx("rect",{x:"6",y:"4",width:"4",height:"16"}),n.jsx("rect",{x:"14",y:"4",width:"4",height:"16"})]}):n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"#111",children:n.jsx("path",{d:"M8 5.14v14l11-7z"})})}),n.jsx("button",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(255,255,255,.15)",border:"1px solid rgba(255,255,255,.2)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer"},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.7",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"M12 5l7 7-7 7"})]})}),n.jsx("div",{style:{marginLeft:"auto",display:"flex",alignItems:"center",gap:8},children:n.jsx("button",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(255,255,255,.15)",display:"grid",placeItems:"center",border:"1px solid rgba(255,255,255,.2)",color:"#fff"},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.6",children:[n.jsx("path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"}),n.jsx("polyline",{points:"16 6 12 2 8 6"}),n.jsx("line",{x1:"12",y1:"2",x2:"12",y2:"15"})]})})})]}),n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[n.jsxs("div",{style:{flex:1,background:"rgba(0,0,0,.35)",border:"1px solid rgba(255,255,255,.12)",borderRadius:12,padding:8,display:"flex",alignItems:"center",gap:8},children:[n.jsx("img",{src:h.thumbnail||h.image,alt:"thumb",style:{width:42,height:32,borderRadius:6,objectFit:"cover",border:"1px solid rgba(255,255,255,.2)"}}),n.jsxs("div",{style:{flex:1,minWidth:0},children:[n.jsxs("div",{style:{fontSize:11,fontWeight:600,lineHeight:1.2,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:["Welcome to a ",h.title.slice(0,28),"..."]}),n.jsxs("div",{style:{fontSize:10,opacity:.7},children:["Where spacious living • ",h.location]})]})]}),n.jsxs("a",{href:`tel:${h.phone.replace(/\s/g,"")}`,style:{background:"#d8232a",color:"#fff",padding:"8px 12px",borderRadius:20,fontWeight:800,fontSize:11,display:"flex",alignItems:"center",gap:6,whiteSpace:"nowrap",textDecoration:"none"},children:[n.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"2",children:n.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5 12.91 19.79 19.79 0 0 1 2.07 4.18 2 2 0 0 1 4.05 2h3a2 2 0 0 1 2 1.72c.12 1.05.4 2.07.82 3.03a2 2 0 0 1-.57 2.1l-1.4 1.4a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.57c.96.42 1.98.7 3.03.82A2 2 0 0 1 22 16.92z"})}),h.phone]})]})]})]}),n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10,maxHeight:"78vh",overflowY:"auto"},className:"scrollbar-hide",children:[n.jsxs("div",{style:{background:"#1a1a1a",border:"1px solid rgba(255,255,255,.08)",borderRadius:16,padding:14,display:"flex",alignItems:"center",justifyContent:"space-between"},children:[n.jsxs("div",{children:[n.jsx("div",{style:{fontSize:10,fontWeight:700,letterSpacing:1,color:"rgba(255,255,255,.5)"},children:"NAVIGATION"}),n.jsxs("div",{style:{fontWeight:800,fontSize:22,marginTop:2},children:[r+1,n.jsxs("span",{style:{opacity:.35,fontWeight:600},children:["/",m]})]})]}),n.jsxs("div",{style:{display:"flex",gap:8},children:[n.jsx("button",{onClick:g,disabled:m<=1,style:{width:44,height:44,borderRadius:12,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.08)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer",opacity:r===0?.6:1},children:n.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.8",children:n.jsx("path",{d:"M18 15l-6-6-6 6"})})}),n.jsx("button",{onClick:S,disabled:m<=1,style:{width:44,height:44,borderRadius:12,background:"#2a2a2a",border:"1px solid rgba(255,255,255,.12)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer",boxShadow:"0 4px 12px rgba(0,0,0,.2)"},children:n.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.8",children:n.jsx("path",{d:"M6 9l6 6 6-6"})})})]})]}),n.jsxs("div",{style:{background:"#f8f9fb",borderRadius:20,padding:16,color:"#111",boxShadow:"0 20px 60px rgba(0,0,0,.25)",border:"1px solid #eef0f3"},children:[n.jsxs("div",{style:{background:"#fef2f2",border:"1px solid #fecaca",borderRadius:12,padding:10,display:"flex",gap:8,alignItems:"flex-start"},children:[n.jsx("span",{style:{color:"#dc2626",marginTop:1},children:"⚡"}),n.jsx("span",{style:{fontSize:12,fontWeight:600,color:"#991b1b",lineHeight:1.4},children:h.demandText})]}),n.jsxs("div",{style:{background:"#fefce8",border:"1px solid #fde68a",borderRadius:12,padding:10,display:"flex",gap:8,alignItems:"center",marginTop:8},children:[n.jsx("span",{style:{width:8,height:8,background:"#22c55e",borderRadius:"50%",display:"inline-block",boxShadow:"0 0 0 4px rgba(34,197,94,.15)"}}),n.jsxs("span",{style:{fontSize:12,fontWeight:700,color:"#92400e"},children:[h.activeBuyers," active buyers viewing this project right now"]})]}),n.jsxs("div",{style:{marginTop:14},children:[n.jsx("div",{style:{fontSize:11,fontWeight:700,letterSpacing:.6,color:"#6b7280"},children:"PROJECT OVERVIEW"}),n.jsx("div",{style:{background:"#f3f4f6",border:"1px solid #e5e7eb",borderRadius:12,padding:12,marginTop:8},children:n.jsxs("div",{style:{fontSize:13,lineHeight:1.5,color:"#374151",fontStyle:"italic"},children:['"',h.description,'"']})})]}),n.jsxs("div",{style:{background:"#f9fafb",border:"1px solid #eef0f3",borderRadius:12,padding:12,display:"flex",gap:10,alignItems:"center",marginTop:10},children:[n.jsx("div",{style:{width:36,height:36,borderRadius:10,background:"#fff",border:"1px solid #eee",display:"grid",placeItems:"center"},children:n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#dc2626",strokeWidth:"1.8",children:[n.jsx("path",{d:"M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"}),n.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}),n.jsxs("div",{children:[n.jsx("div",{style:{fontSize:10,fontWeight:700,letterSpacing:.6,color:"#6b7280"},children:"MICRO-MARKET LOCATION"}),n.jsx("div",{style:{fontWeight:700,fontSize:13,marginTop:1},children:h.microMarket||h.location})]})]}),n.jsxs("div",{style:{background:"#f9fafb",border:"1px solid #eef0f3",borderRadius:12,padding:12,display:"flex",gap:10,alignItems:"center",marginTop:10},children:[n.jsx("div",{style:{width:36,height:36,borderRadius:10,background:"#fff",border:"1px solid #eee",display:"grid",placeItems:"center",color:"#059669"},children:n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#059669",strokeWidth:"1.8",children:[n.jsx("path",{d:"M3 21h18"}),n.jsx("path",{d:"M3 7v14"}),n.jsx("path",{d:"M9 21V7"}),n.jsx("path",{d:"M15 21V7"}),n.jsx("path",{d:"M21 7V21"}),n.jsx("path",{d:"M3 7l9-4 9 4"}),n.jsx("path",{d:"M9 7h6"})]})}),n.jsxs("div",{style:{flex:1},children:[n.jsx("div",{style:{fontSize:10,fontWeight:700,letterSpacing:.6,color:"#6b7280"},children:"INVESTMENT/PRICE"}),n.jsx("div",{style:{fontWeight:700,fontSize:13,marginTop:1},children:h.price})]}),n.jsx("button",{style:{width:32,height:32,borderRadius:10,background:"#fff",border:"1px solid #e5e7eb",display:"grid",placeItems:"center",cursor:"pointer"},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#6b7280",strokeWidth:"1.8",children:[n.jsx("path",{d:"M6 8a6 6 0 0 1 12 0c0 7-6 11-6 11S6 15 6 8z"}),n.jsx("path",{d:"M10 21h4"}),n.jsx("path",{d:"M12 17v4"})]})})]}),n.jsxs("div",{style:{background:"#0f1e2e",borderRadius:14,padding:12,marginTop:12,color:"#fff"},children:[n.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontWeight:700,fontSize:11,letterSpacing:.4},children:[n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#38bdf8",strokeWidth:"1.8",children:[n.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),n.jsx("polyline",{points:"9 22 9 12 15 12 15 22"})]}),"INVESTOR MATRIX TOOL"]}),n.jsx("span",{style:{fontSize:10,fontWeight:700,background:"rgba(56,189,248,.15)",color:"#38bdf8",padding:"3px 7px",borderRadius:20,border:"1px solid rgba(56,189,248,.25)"},children:"◉ Verified ROI"})]}),n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12,borderTop:"1px solid rgba(255,255,255,.08)",paddingTop:12},children:[n.jsxs("div",{children:[n.jsx("div",{style:{fontSize:10,opacity:.6},children:"Est. Monthly Rental"}),n.jsx("div",{style:{fontWeight:800,fontSize:13,marginTop:2},children:h.monthlyRental})]}),n.jsxs("div",{style:{textAlign:"right"},children:[n.jsx("div",{style:{fontSize:10,opacity:.6},children:"Annualized ROI Yield"}),n.jsxs("div",{style:{fontWeight:800,fontSize:13,marginTop:2,color:"#22c55e"},children:["~ ",h.roi]})]})]}),n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:12},children:[n.jsx("a",{href:`tel:${h.phone.replace(/\s/g,"")}`,style:{height:36,background:"#d8232a",color:"#fff",borderRadius:10,display:"grid",placeItems:"center",fontWeight:700,fontSize:12,textDecoration:"none"},children:"Call Now"}),n.jsx(B,{to:`/property/${h.id.replace("snap","p")||""}`,style:{height:36,background:"#fff",color:"#111",borderRadius:10,display:"grid",placeItems:"center",fontWeight:700,fontSize:12,textDecoration:"none"},children:"View Details"})]})]}),n.jsx("div",{style:{display:"flex",gap:8,marginTop:12,overflowX:"auto"},className:"scrollbar-hide",children:e.map((N,M)=>n.jsxs("button",{onClick:()=>i(M),style:{flexShrink:0,width:64,height:44,borderRadius:8,overflow:"hidden",border:M===r?"2px solid #d8232a":"1px solid #e5e7eb",opacity:M===r?1:.6,cursor:"pointer",position:"relative",padding:0},children:[n.jsx("img",{src:N.thumbnail||N.image,alt:N.title,style:{width:"100%",height:"100%",objectFit:"cover"}}),M===r&&n.jsx("span",{style:{position:"absolute",inset:0,background:"rgba(216,35,42,.15)",borderRadius:6}})]},N.id))})]}),n.jsxs("div",{style:{textAlign:"center",fontSize:11,opacity:.5,paddingBottom:10},children:["Swipe up/down or use arrow keys • ",m," Snaps • Auto-play • Fully dynamic from Admin"]})]})]}),n.jsx("style",{children:`
        @media(max-width: 960px){
          .snaps-layout{ grid-template-columns: 1fr !important; max-width: 500px !important; }
          .video-box{ max-height: 64vh !important; }
        }
        .scrollbar-hide::-webkit-scrollbar{ display:none; }
        .scrollbar-hide{ -ms-overflow-style:none; scrollbar-width:none; }
      `})]}):n.jsx("div",{style:{minHeight:"100vh",background:"#0a0a0a",display:"grid",placeItems:"center",color:"#fff"},children:"No snaps found. Add via Admin Panel."})}const rr="#D4AF37",Jr="#9A7418";function sv(){const[e,t]=k.useState({name:"",phone:"",email:"",subject:"",message:""}),r=c=>{t({...e,[c.target.name]:c.target.value})},[i,s]=k.useState("idle"),[a,o]=k.useState(""),l=async c=>{var d,u;if(c.preventDefault(),i!=="sending"){o(""),s("sending");try{await Y.post("/enquiries",{name:e.name.trim(),phone:e.phone.trim(),email:e.email.trim(),subject:e.subject,message:e.message.trim(),source:"contact",page:window.location.pathname}),s("sent"),t({name:"",phone:"",email:"",subject:"",message:""})}catch(h){s("idle"),o(((u=(d=h==null?void 0:h.response)==null?void 0:d.data)==null?void 0:u.error)||"Could not send your message right now. Please call us instead.")}}};return n.jsxs("div",{className:"contact-page",children:[n.jsx(Qe,{}),n.jsxs("section",{className:"contact-hero",children:[n.jsx("div",{className:"contact-hero-overlay"}),n.jsxs("div",{className:"contact-hero-content",children:[n.jsx("span",{className:"contact-eyebrow",children:"GET IN TOUCH"}),n.jsxs("h1",{children:["Let's Find Your",n.jsx("span",{children:" Dream Property"})]}),n.jsx("p",{children:"Have questions about a property or looking for your next investment? Our property experts are here to help."})]})]}),n.jsx("section",{className:"contact-section",children:n.jsxs("div",{className:"contact-container",children:[n.jsxs("div",{className:"contact-info",children:[n.jsx("span",{className:"section-eyebrow",children:"CONTACT US"}),n.jsxs("h2",{children:["We’re Here To",n.jsx("br",{}),n.jsx("span",{children:"Help You"})]}),n.jsx("p",{className:"contact-intro",children:"Whether you're buying, selling or investing in real estate, our team is ready to assist you with expert guidance and personalized property solutions."}),n.jsxs("div",{className:"info-list",children:[n.jsxs("div",{className:"info-item",children:[n.jsx("div",{className:"info-icon",children:n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:n.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.11 5.18 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L9 10.73a16 16 0 0 0 4.27 4.27l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z"})})}),n.jsxs("div",{children:[n.jsx("span",{children:"Call Us"}),n.jsx("a",{href:"tel:+918725060708",children:"8725-06-07-08"})]})]}),n.jsxs("div",{className:"info-item",children:[n.jsx("div",{className:"info-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]})}),n.jsxs("div",{children:[n.jsx("span",{children:"Email Us"}),ut?n.jsx("a",{href:`mailto:${ut}`,children:ut}):n.jsx("p",{children:"Use the enquiry form"})]})]}),n.jsxs("div",{className:"info-item",children:[n.jsx("div",{className:"info-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]})}),n.jsxs("div",{children:[n.jsx("span",{children:"Our Office"}),n.jsx("p",{children:_a})]})]})]}),n.jsxs("a",{href:_l,target:"_blank",rel:"noopener noreferrer",className:"contact-whatsapp",children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),"Chat With Us On WhatsApp"]})]}),n.jsxs("div",{className:"contact-form-card",children:[n.jsxs("div",{className:"form-heading",children:[n.jsx("span",{children:"SEND US A MESSAGE"}),n.jsxs("h2",{children:["How Can We",n.jsx("strong",{children:" Help You?"})]}),n.jsx("p",{children:"Fill out the form below and our team will get back to you shortly."})]}),n.jsxs("form",{onSubmit:l,children:[n.jsxs("div",{className:"form-grid",children:[n.jsxs("div",{className:"form-group",children:[n.jsx("label",{children:"Your Name"}),n.jsx("input",{type:"text",name:"name",value:e.name,onChange:r,placeholder:"Enter your name",required:!0})]}),n.jsxs("div",{className:"form-group",children:[n.jsx("label",{children:"Phone Number"}),n.jsx("input",{type:"tel",name:"phone",value:e.phone,onChange:r,placeholder:"+91 XXXXX XXXXX",required:!0})]})]}),n.jsxs("div",{className:"form-group",children:[n.jsx("label",{children:"Email Address"}),n.jsx("input",{type:"email",name:"email",value:e.email,onChange:r,placeholder:"Enter your email",required:!0})]}),n.jsxs("div",{className:"form-group",children:[n.jsx("label",{children:"I'm Interested In"}),n.jsxs("select",{name:"subject",value:e.subject,onChange:r,required:!0,children:[n.jsx("option",{value:"",children:"Select an option"}),n.jsx("option",{children:"Buying a Property"}),n.jsx("option",{children:"Selling a Property"}),n.jsx("option",{children:"Property Investment"}),n.jsx("option",{children:"Site Visit"}),n.jsx("option",{children:"General Enquiry"})]})]}),n.jsxs("div",{className:"form-group",children:[n.jsx("label",{children:"Message"}),n.jsx("textarea",{name:"message",value:e.message,onChange:r,placeholder:"Tell us how we can help you...",rows:"5"})]}),i==="sent"&&n.jsx("div",{className:"contact-form-note ok",role:"status",children:"✓ Thank you! Your message has been sent — our property expert will contact you shortly."}),a&&n.jsx("div",{className:"contact-form-note err",role:"alert",children:a}),n.jsxs("button",{type:"submit",className:"submit-btn",disabled:i==="sending",children:[i==="sending"?"Sending…":"Send Message",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]}),n.jsx("p",{className:"form-note",children:"Your information is completely confidential and will never be shared."})]})]})]})}),n.jsx(mt,{}),n.jsx("style",{children:`

        /* =====================================================
           CONTACT PAGE
        ===================================================== */

        .contact-page {
          background: #fff;
          color: #111;
          font-family: "Manrope", Arial, sans-serif;
          overflow-x: hidden;
        }

        .contact-page *,
        .contact-page *::before,
        .contact-page *::after {
          box-sizing: border-box;
        }

        /* =====================================================
           HERO
        ===================================================== */

        .contact-hero {
          position: relative;
          min-height: 500px;

          display: flex;
          align-items: center;
          justify-content: center;

          background:
            linear-gradient(
              90deg,
              rgba(9,23,43,.94),
              rgba(9,23,43,.65),
              rgba(9,23,43,.38)
            ),
            url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85")
            center/cover no-repeat;
        }

        .contact-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0,0,0,.12),
            rgba(0,0,0,.28)
          );
        }

        .contact-hero-content {
          position: relative;
          z-index: 2;

          width: min(1100px, 100%);
          padding: 130px 20px 80px;

          text-align: center;
        }

        .contact-eyebrow,
        .section-eyebrow {
          display: inline-block;

          color: ${rr};

          font-size: 11px;
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: 2.5px;

          text-transform: uppercase;
        }

        .contact-hero h1 {
          max-width: 850px;

          margin: 16px auto 0;

          color: #fff;

          font-size: 64px;
          line-height: 1.08;
          font-weight: 850;

          letter-spacing: -2px;
        }

        .contact-hero h1 span {
          color: ${rr};
        }

        .contact-hero p {
          max-width: 620px;

          margin: 20px auto 0;

          color: rgba(255,255,255,.78);

          font-size: 14px;
          line-height: 1.6;
          font-weight: 500;
        }

        /* =====================================================
           CONTACT SECTION
        ===================================================== */

        .contact-section {
          padding:45px 20px 0px;
          background: #fff;
        }

        .contact-container {
          width: min(1100px, 100%);
          margin: 0 auto;

          display: grid;
          grid-template-columns: 1fr 1fr;

          gap: 80px;
          align-items: start;
        }

        /* =====================================================
           LEFT INFO
        ===================================================== */

        .contact-info h2 {
          margin: 13px 0 18px;

          color: #111827;

          font-size: 48px;
          line-height: 1.15;
          font-weight: 850;

          letter-spacing: -1.4px;
        }

        .contact-info h2 span {
          color: ${rr};
        }

        .contact-intro {
          max-width: 510px;

          margin: 0;

          color: #737b8c;

          font-size: 14px;
          line-height: 1.6;
          font-weight: 500;
        }

        /* =====================================================
           INFO LIST
        ===================================================== */

        .info-list {
          display: grid;
          gap: 20px;

          margin-top: 34px;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .info-icon {
          flex-shrink: 0;

          width: 48px;
          height: 48px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 12px;

          background: #f7f7f7;
          color: ${Jr};
        }

        .info-icon svg {
          width: 21px;
          height: 21px;
        }

        .info-item > div:last-child {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .info-item span {
          color: #999;

          font-size: 10px;
          font-weight: 800;

          letter-spacing: .8px;
          text-transform: uppercase;
        }

        .info-item a,
        .info-item p {
          margin: 0;

          color: #222;

          font-size: 13px;
          line-height: 1.5;
          font-weight: 600;

          text-decoration: none;
        }

        .info-item a:hover {
          color: ${Jr};
        }

        /* =====================================================
           WHATSAPP
        ===================================================== */

        .contact-whatsapp {
          width: fit-content;

          margin-top: 32px;

          display: inline-flex;
          align-items: center;
          gap: 9px;

          padding: 13px 18px;

          border-radius: 9px;

          background: #25d366;
          color: #fff;

          font-size: 11px;
          font-weight: 800;

          text-decoration: none;

          transition: .25s ease;
        }

        .contact-whatsapp svg {
          width: 17px;
          height: 17px;
        }

        .contact-whatsapp:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(37,211,102,.2);
        }

        /* =====================================================
           FORM CARD
        ===================================================== */

        .contact-form-card {
          padding: 34px;

          background: #fff;

          border: 1px solid #eef0f3;
          border-radius: 18px;

          box-shadow: 0 18px 45px rgba(9,23,43,.07);
        }

        .form-heading > span {
          color: ${Jr};

          font-size: 11px;
          line-height: 1.2;
          font-weight: 800;

          letter-spacing: 2px;
        }

        .form-heading h2 {
          margin: 10px 0 8px;

          color: #111827;

          font-size: 28px;
          line-height: 1.2;
          font-weight: 800;

          letter-spacing: -.5px;
        }

        .form-heading h2 strong {
          color: ${Jr};
          font-weight: 800;
        }

        .form-heading p {
          margin: 0;

          color: #737b8c;

          font-size: 12px;
          line-height: 1.6;
          font-weight: 500;
        }

        /* =====================================================
           FORM
        ===================================================== */

        form {
          margin-top: 25px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .form-group {
          margin-bottom: 17px;
        }

        .form-group label {
          display: block;

          margin-bottom: 7px;

          color: #333;

          font-size: 10px;
          font-weight: 800;

          letter-spacing: .3px;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;

          border: 1px solid #e7e9ed;
          border-radius: 8px;

          background: #fff;
          color: #222;

          padding: 12px 13px;

          outline: none;

          font-family: "Manrope", Arial, sans-serif;
          font-size: 12px;
          line-height: 1.5;
          font-weight: 500;

          transition: .2s ease;
        }

        .form-group input,
        .form-group select {
          height: 44px;
        }

        .form-group textarea {
        height:80px;
          min-height: 80px;
          resize: vertical;
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: #aaa;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: ${rr};
          box-shadow: 0 0 0 3px rgba(212,175,55,.08);
        }

        /* =====================================================
           SUBMIT
        ===================================================== */

        .contact-form-note {
          margin: 0 0 14px;
          padding: 12px 14px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          line-height: 1.5;
        }
        .contact-form-note.ok { background: #ecfdf3; border: 1px solid #bbf7d0; color: #166534; }
        .contact-form-note.err { background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; }
        .submit-btn:disabled { opacity: .7; cursor: wait; }

        .submit-btn {
          width: 100%;
          height: 46px;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 9px;

          border: none;
          border-radius: 9px;

          background: #09172b;
          color: #fff;

          font-family: "Manrope", Arial, sans-serif;
          font-size: 11px;
          font-weight: 800;

          cursor: pointer;

          transition: .25s ease;
        }

        .submit-btn svg {
          width: 16px;
          height: 16px;
        }

        .submit-btn:hover {
          background: ${Jr};
          transform: translateY(-1px);
        }

        .form-note {
          margin: 4px 0 0;

          text-align: center;

          color: #999;

          font-size: 9px;
          line-height: 1.5;
        }

        /* =====================================================
           BOTTOM CTA
        ===================================================== */

        .contact-bottom {
          padding: 70px 20px;

          background: #09172b;
        }

        .contact-bottom-inner {
          width: min(1100px, 100%);
          margin: auto;

          display: flex;
          align-items: center;
          justify-content: space-between;

          gap: 30px;
        }

        .contact-bottom h2 {
          margin: 10px 0 0;

          color: #fff;

          font-size: 32px;
          line-height: 1.2;
          font-weight: 850;
        }

        .contact-bottom h2 span {
          color: ${rr};
        }

        .contact-bottom p {
          max-width: 570px;

          margin: 10px 0 0;

          color: rgba(255,255,255,.62);

          font-size: 12px;
          line-height: 1.7;
        }

        .bottom-call-btn {
          flex-shrink: 0;

          padding: 13px 22px;

          border-radius: 9px;

          background: ${rr};
          color: #111;

          text-decoration: none;

          font-size: 11px;
          font-weight: 850;

          transition: .25s ease;
        }

        .bottom-call-btn:hover {
          background: #fff;
          transform: translateY(-2px);
        }

        /* =====================================================
           TABLET
        ===================================================== */

        @media (max-width: 900px) {

          .contact-container {
            grid-template-columns: 1fr;

            gap: 50px;

            max-width: 700px;
          }

          .contact-info {
            text-align: center;
          }

          .contact-intro {
            margin-left: auto;
            margin-right: auto;
          }

          .info-list {
            max-width: 450px;

            margin-left: auto;
            margin-right: auto;

            text-align: left;
          }

          .contact-whatsapp {
            margin-left: auto;
            margin-right: auto;
          }

          .contact-bottom-inner {
            flex-direction: column;
            text-align: center;
          }

          .contact-hero h1 {
            font-size: 32px;
          }

          .contact-hero p {
            font-size: 13px;
          }

          .contact-info h2 {
            font-size: 32px;
          }

          .contact-intro {
            font-size: 13px;
          }
        }

        /* =====================================================
           MOBILE
        ===================================================== */

        @media (max-width: 600px) {

          .contact-hero {
            min-height: 390px;
          }

          .contact-hero-content {
            padding: 110px 18px 55px;
          }

          .contact-hero h1 {
            font-size: 29px;
            line-height: 1.15;
            letter-spacing: -.7px;
            font-weight: 800;
          }

          .contact-hero p {
            font-size: 12px;
            line-height: 1.6;
            font-weight: 500;
          }

          .contact-eyebrow,
          .section-eyebrow {
            font-size: 9px;
            line-height: 1.2;
            letter-spacing: 1.8px;
            font-weight: 800;
          }

          .contact-section {
            padding: 50px 20px 0;
          }

          .contact-info h2 {
            font-size: 29px;
            line-height: 1.15;
            letter-spacing: -.7px;
            font-weight: 800;
          }

          .contact-intro {
            font-size: 12px;
            line-height: 1.6;
          }

          .info-list {
            gap: 18px;
            margin-top: 28px;
          }

          .info-icon {
            width: 44px;
            height: 44px;
          }

          .info-item span {
            font-size: 9px;
          }

          .info-item a,
          .info-item p {
            font-size: 11px;
            line-height: 1.5;
          }

          .contact-whatsapp {
            width: 100%;
            justify-content: center;

            font-size: 10px;
            font-weight: 800;
          }

          .contact-form-card {
            padding: 22px 17px;
            border-radius: 17px;
          }

          .form-grid {
            grid-template-columns: 1fr;
          }

          .form-heading > span {
            font-size: 9px;
            letter-spacing: 1.7px;
          }

          .form-heading h2 {
            font-size: 24px;
            line-height: 1.2;
            letter-spacing: -.5px;
            font-weight: 800;
          }

          .form-heading p {
            font-size: 10px;
            line-height: 1.6;
          }

          .form-group label {
            font-size: 9px;
          }

          .form-group input,
          .form-group select,
          .form-group textarea {
            font-size: 11px;
          }

          .submit-btn {
            font-size: 10px;
          }

          .form-note {
            font-size: 8px;
            line-height: 1.5;
          }

          .contact-bottom {
            padding: 55px 18px;
          }

          .contact-bottom h2 {
            font-size: 28px;
          }

          .bottom-call-btn {
            width: 100%;
            text-align: center;
          }
        }

        /* =====================================================
           MAYADHAR ESTATE HOME PAGE TYPOGRAPHY MATCH
           Font Family + Font Size
           ===================================================== */

        .contact-page,
        .contact-page * {
          font-family: "Manrope", Arial, sans-serif !important;
        }

        /* =====================================================
           DESKTOP TYPOGRAPHY
        ===================================================== */

        .contact-hero h1 {
          // font-size: 36px !important;
          line-height: 1.05 !important;
          font-weight: 800 !important;
          letter-spacing: -1px !important;
        }

        .contact-hero p {
          font-size: 14px !important;
          line-height: 1.6 !important;
          font-weight: 500 !important;
        }

        .contact-eyebrow,
        .section-eyebrow,
        .form-heading > span {
          font-size: 11px !important;
          line-height: 1.2 !important;
          font-weight: 800 !important;
          letter-spacing: 2px !important;
        }

        .contact-info h2 {
          font-size: 36px !important;
          line-height: 1.15 !important;
          font-weight: 800 !important;
          letter-spacing: -1px !important;
        }

        .contact-intro {
          font-size: 14px !important;
          line-height: 1.6 !important;
          font-weight: 500 !important;
        }

        .info-item span {
          font-size: 10px !important;
          font-weight: 800 !important;
          letter-spacing: .8px !important;
        }

        .info-item a,
        .info-item p {
          font-size: 13px !important;
          line-height: 1.5 !important;
          font-weight: 600 !important;
        }

        .contact-whatsapp {
          font-size: 11px !important;
          font-weight: 800 !important;
        }

        .form-heading h2 {
          font-size: 28px !important;
          line-height: 1.2 !important;
          font-weight: 800 !important;
          letter-spacing: -.5px !important;
        }

        .form-heading p {
          font-size: 12px !important;
          line-height: 1.6 !important;
          font-weight: 500 !important;
        }

        .form-group label {
          font-size: 10px !important;
          font-weight: 800 !important;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          font-family: "Manrope", Arial, sans-serif !important;
          font-size: 12px !important;
          line-height: 1.5 !important;
          font-weight: 500 !important;
        }

        .submit-btn {
          font-family: "Manrope", Arial, sans-serif !important;
          font-size: 11px !important;
          font-weight: 800 !important;
        }

        .form-note {
          font-size: 11px !important;
          line-height: 1.5 !important;
        }

        /* =====================================================
           TABLET TYPOGRAPHY
        ===================================================== */

        @media (max-width: 900px) {

          .contact-hero h1 {
            font-size: 32px !important;
          }

          .contact-hero p {
            font-size: 13px !important;
          }

          .contact-info h2 {
            font-size: 32px !important;
          }

          .contact-intro {
            font-size: 13px !important;
          }
        }

        /* =====================================================
           MOBILE TYPOGRAPHY
        ===================================================== */

        @media (max-width: 600px) {

          .contact-hero h1 {
            font-size: 29px !important;
            line-height: 1.15 !important;
            letter-spacing: -.7px !important;
            font-weight: 800 !important;
          }

          .contact-hero p {
            font-size: 12px !important;
            line-height: 1.6 !important;
            font-weight: 500 !important;
          }

          .contact-eyebrow,
          .section-eyebrow {
            font-size: 9px !important;
            letter-spacing: 1.8px !important;
          }

          .contact-info h2 {
            font-size: 29px !important;
            line-height: 1.15 !important;
            letter-spacing: -.7px !important;
            font-weight: 800 !important;
          }

          .contact-intro {
            font-size: 12px !important;
            line-height: 1.6 !important;
          }

          .info-item span {
            font-size: 9px !important;
          }

          .info-item a,
          .info-item p {
            font-size: 11px !important;
            line-height: 1.5 !important;
          }

          .contact-whatsapp {
            font-size: 10px !important;
          }

          .form-heading > span {
            font-size: 9px !important;
            letter-spacing: 1.7px !important;
          }

          .form-heading h2 {
            font-size: 24px !important;
            line-height: 1.2 !important;
            letter-spacing: -.5px !important;
          }

          .form-heading p {
            font-size: 10px !important;
            line-height: 1.6 !important;
          }

          .form-group label {
            font-size: 9px !important;
          }

          .form-group input,
          .form-group select,
          .form-group textarea {
            font-size: 11px !important;
          }

          .submit-btn {
            font-size: 10px !important;
          }

          .form-note {
            font-size: 8px !important;
          }
        }

      `})]})}const Q=({children:e,...t})=>n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...t,children:e}),St={user:e=>n.jsxs(Q,{...e,children:[n.jsx("circle",{cx:"12",cy:"8",r:"4"}),n.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),lock:e=>n.jsxs(Q,{...e,children:[n.jsx("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2"}),n.jsx("path",{d:"M8 10V7a4 4 0 0 1 8 0v3"})]}),mail:e=>n.jsxs(Q,{...e,children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]}),eye:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"}),n.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),eyeOff:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-2.4 3.3M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"}),n.jsx("path",{d:"M9.9 9.9a3 3 0 0 0 4.2 4.2"}),n.jsx("path",{d:"m3 3 18 18"})]}),shield:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3Z"}),n.jsx("path",{d:"m9 12 2 2 4-4"})]}),alert:e=>n.jsxs(Q,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M12 8v5M12 16h.01"})]}),check:e=>n.jsxs(Q,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"m8 12 3 3 5-6"})]}),clock:e=>n.jsxs(Q,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M12 7v5l3 2"})]}),users:e=>n.jsxs(Q,{...e,children:[n.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),n.jsx("path",{d:"M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"}),n.jsx("path",{d:"M16 4.6a3.5 3.5 0 0 1 0 6.8M18 13.8c2.1.8 3.5 3 3.5 5.7"})]}),plus:e=>n.jsx(Q,{...e,children:n.jsx("path",{d:"M12 5v14M5 12h14"})}),key:e=>n.jsxs(Q,{...e,children:[n.jsx("circle",{cx:"8",cy:"15",r:"4"}),n.jsx("path",{d:"m10.8 12.2 8.7-8.7M16 6l3 3M14 8l2 2"})]}),grid:e=>n.jsxs(Q,{...e,children:[n.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),n.jsx("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),n.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),n.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})]}),building:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}),n.jsx("path",{d:"M16 9h2a2 2 0 0 1 2 2v10"}),n.jsx("path",{d:"M3 21h18M8 7h4M8 11h4M8 15h4"})]}),film:e=>n.jsxs(Q,{...e,children:[n.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"3"}),n.jsx("path",{d:"m10 8.5 5 3.5-5 3.5z"})]}),image:e=>n.jsxs(Q,{...e,children:[n.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),n.jsx("circle",{cx:"9",cy:"10",r:"2"}),n.jsx("path",{d:"m21 16-5-5-9 9"})]}),pin:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),gift:e=>n.jsxs(Q,{...e,children:[n.jsx("rect",{x:"3",y:"8",width:"18",height:"4",rx:"1"}),n.jsx("path",{d:"M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"}),n.jsx("path",{d:"M7.5 8a2.5 2.5 0 1 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 1 1 0 5"})]}),chat:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"}),n.jsx("path",{d:"M8 11h8M8 14.5h5"})]}),logout:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"}),n.jsx("path",{d:"m10 17 5-5-5-5M15 12H4"})]}),external:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M14 4h6v6M20 4l-9 9"}),n.jsx("path",{d:"M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})]}),refresh:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M20 11a8 8 0 0 0-14.9-3.9L4 8M4 4v4h4"}),n.jsx("path",{d:"M4 13a8 8 0 0 0 14.9 3.9L20 16M20 20v-4h-4"})]}),menu:e=>n.jsx(Q,{...e,children:n.jsx("path",{d:"M4 6h16M4 12h16M4 18h16"})}),x:e=>n.jsx(Q,{...e,children:n.jsx("path",{d:"M6 6l12 12M18 6 6 18"})}),search:e=>n.jsxs(Q,{...e,children:[n.jsx("circle",{cx:"11",cy:"11",r:"7"}),n.jsx("path",{d:"m20 20-3.5-3.5"})]}),arrow:e=>n.jsx(Q,{...e,children:n.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})}),phone:e=>n.jsx(Q,{...e,children:n.jsx("path",{d:"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"})}),whatsapp:e=>n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",...e,children:n.jsx("path",{d:"M20.5 3.5A11.8 11.8 0 0 0 12 0C5.5 0 .1 5.3.1 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.6a11.9 11.9 0 0 0 5.7 1.5c6.6 0 11.9-5.4 11.9-11.9 0-3.2-1.2-6.2-3.4-8.5ZM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 1 1 8.3 4.6Zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2l-.9 1.2c-.2.2-.4.2-.7.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.7.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3Z"})}),trash:e=>n.jsx(Q,{...e,children:n.jsx("path",{d:"M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"})}),edit:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z"}),n.jsx("path",{d:"m14 6 4 4"})]}),gem:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"M6 3h12l4 6-10 12L2 9z"}),n.jsx("path",{d:"M2 9h20M12 21 8 9l4-6 4 6-4 12"})]}),star:e=>n.jsx(Q,{...e,children:n.jsx("path",{d:"m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"})}),trend:e=>n.jsxs(Q,{...e,children:[n.jsx("path",{d:"m3 17 6-6 4 4 8-8"}),n.jsx("path",{d:"M15 7h6v6"})]})},av=(e="")=>{let t=0;return e.length>=8&&t++,e.length>=12&&t++,/[a-z]/.test(e)&&/[A-Z]/.test(e)&&t++,/\d/.test(e)&&/[^a-z0-9]/i.test(e)&&t++,t},Co=[{label:"Too weak",color:"#ef4444"},{label:"Weak",color:"#f97316"},{label:"Fair",color:"#eab308"},{label:"Good",color:"#84cc16"},{label:"Strong",color:"#22c55e"}];function Qv({value:e}){if(!e)return null;const t=av(e);return n.jsxs("div",{style:{display:"grid",gap:6},children:[n.jsx("div",{className:"hwa-strength",children:n.jsx("i",{style:{width:`${(t+1)*20}%`,background:Co[t].color}})}),n.jsxs("span",{className:"hwa-hint",children:["Strength: ",n.jsx("strong",{style:{color:Co[t].color},children:Co[t].label})]})]})}function ov({value:e,onChange:t,placeholder:r="••••••••",autoComplete:i="current-password",invalid:s,id:a,autoFocus:o}){const[l,c]=k.useState(!1);return n.jsxs("div",{className:"hwa-input-wrap",children:[n.jsx(St.lock,{}),n.jsx("input",{id:a,className:`hwa-input${s?" invalid":""}`,type:l?"text":"password",value:e,onChange:d=>t(d.target.value),placeholder:r,autoComplete:i,autoFocus:o,required:!0}),n.jsx("button",{type:"button",className:"hwa-eye",onClick:()=>c(!l),"aria-label":l?"Hide password":"Show password",children:l?n.jsx(St.eyeOff,{}):n.jsx(St.eye,{})})]})}const lv=()=>n.jsx("span",{className:"hwa-spinner","aria-hidden":"true"}),pu=({type:e="error",children:t})=>n.jsxs("div",{className:`hwa-alert ${e}`,role:e==="error"?"alert":"status",children:[e==="success"?n.jsx(St.check,{}):e==="info"?n.jsx(St.clock,{}):n.jsx(St.alert,{}),n.jsx("span",{children:t})]}),cv={expired:"Your session expired after 24 hours. Please sign in again.",signedout:"You have been signed out. Please sign in again.",loggedout:"You have signed out successfully."};function dv(){const[e,t]=k.useState({email:"",password:""}),[r,i]=k.useState(""),[s,a]=k.useState(!1),[o]=Fc(),l=zt();if(k.useEffect(()=>{Tl()||ym()},[]),Tl())return n.jsx(Ar,{to:"/admin/dashboard",replace:!0});const c=cv[o.get("session")],d=async u=>{var m,S;u.preventDefault();const h=e.email.trim().toLowerCase();if(!h||!e.password){i("Enter your email and password");return}if(!My.test(h)){i("Enter a valid email address");return}a(!0),i("");try{const g=await Y.post("/admin/login",{email:h,password:e.password});Ay(g.data.token,g.data.admin),l("/admin/dashboard",{replace:!0})}catch(g){i(((S=(m=g.response)==null?void 0:m.data)==null?void 0:S.error)||(g.code==="ECONNABORTED"?"The server took too long to respond. Please try again.":"Could not reach the server. Check your connection and try again.")),t(N=>({...N,password:""}))}finally{a(!1)}};return n.jsxs("div",{className:"hwa hwa-login",children:[n.jsxs("aside",{className:"hwa-login-visual",children:[n.jsx("img",{src:ua,alt:"Mayadhar Estate",className:"hwa-login-logo"}),n.jsxs("div",{className:"hwa-login-copy",children:[n.jsx("span",{className:"hwa-eyebrow",children:"Admin Console"}),n.jsxs("h1",{children:["Manage every listing, lead & ",n.jsx("span",{children:"launch"})," in one place."]}),n.jsx("p",{children:"Update properties, banners, offers and snaps — changes go live on Mayadhar Estate instantly."}),n.jsxs("div",{className:"hwa-login-points",children:[n.jsxs("div",{children:[n.jsx(St.shield,{})," Secure JWT sessions"]}),n.jsxs("div",{children:[n.jsx(St.clock,{})," Auto sign-out after 24h"]}),n.jsxs("div",{children:[n.jsx(St.users,{})," Role-based access"]})]})]})]}),n.jsx("main",{className:"hwa-login-panel",children:n.jsxs("div",{className:"hwa-login-card",children:[n.jsx("img",{src:ua,alt:"Mayadhar Estate",className:"hwa-login-mobile-logo"}),n.jsx("h2",{children:"Welcome back"}),n.jsx("p",{className:"hwa-sub",children:"Sign in to the Mayadhar Estate admin panel"}),c&&!r&&n.jsx(pu,{type:o.get("session")==="loggedout"?"success":"info",children:c}),r&&n.jsx(pu,{children:r}),n.jsxs("form",{onSubmit:d,noValidate:!0,children:[n.jsxs("div",{className:"hwa-field",children:[n.jsx("label",{htmlFor:"hwa-email",children:"Email address"}),n.jsxs("div",{className:"hwa-input-wrap",children:[n.jsx(St.mail,{}),n.jsx("input",{id:"hwa-email",type:"email",inputMode:"email",className:"hwa-input",value:e.email,onChange:u=>t({...e,email:u.target.value}),placeholder:"you@example.com",autoComplete:"username",autoCapitalize:"none",spellCheck:!1,autoFocus:!0})]})]}),n.jsxs("div",{className:"hwa-field",children:[n.jsx("label",{htmlFor:"hwa-password",children:"Password"}),n.jsx(ov,{id:"hwa-password",value:e.password,onChange:u=>t({...e,password:u}),placeholder:"Enter your password"})]}),n.jsx("button",{type:"submit",className:"hwa-btn hwa-btn-gold",disabled:s,style:{marginTop:8},children:s?n.jsxs(n.Fragment,{children:[n.jsx(lv,{})," Signing in…"]}):"Sign In"})]}),n.jsxs("div",{className:"hwa-login-foot",children:[n.jsx(B,{to:"/",children:"← Back to website"}),n.jsxs("span",{className:"hwa-secure",children:[n.jsx(St.shield,{})," Authorised staff only"]})]})]})})]})}const An="#D4AF37",ei="#9A7418",fu="#F7F5EF";function hv(){const[e,t]=Fc(),r=e.get("category")||"All",i=h=>t(h==="All"?{}:{category:h},{replace:!0}),[s,a]=k.useState([]),[o,l]=k.useState("loading");k.useEffect(()=>{let h=!0;return Y.get("/blogs").then(m=>{h&&(a(m.data||[]),l("ok"))}).catch(()=>h&&l("error")),()=>{h=!1}},[]),k.useEffect(()=>Br({title:"Real Estate Insights | Mayadhar Estate Blog",description:"Property news, market insights, investment ideas and practical guides for Mohali, Chandigarh and Punjab.",url:window.location.origin+"/blog"}),[]);const c=k.useMemo(()=>{const h=[...new Set(s.map(m=>m.category).filter(Boolean))];return["All",...zl.filter(m=>h.includes(m)),...h.filter(m=>!zl.includes(m))]},[s]),d=s.find(h=>h.featured)||s[0],u=r==="All"?s:s.filter(h=>h.category===r);return n.jsxs("div",{className:"blog-page",children:[n.jsx(Qe,{}),n.jsxs("section",{className:"blog-hero",children:[n.jsx("div",{className:"blog-hero-overlay"}),n.jsxs("div",{className:"blog-container blog-hero-inner",children:[n.jsx("div",{className:"blog-eyebrow",children:"MAYADHAR ESTATE INSIGHTS"}),n.jsxs("h1",{children:["Real Estate ",n.jsx("span",{children:"Insights."})]}),n.jsx("p",{children:"Stay informed with property news, market insights, investment ideas and practical guides for Mohali, Chandigarh and Punjab."})]})]}),n.jsxs("main",{children:[n.jsx("section",{className:"blog-section blog-featured",children:n.jsxs("div",{className:"blog-container",children:[n.jsxs("div",{className:"blog-section-head",children:[n.jsxs("div",{children:[n.jsx("div",{className:"blog-eyebrow dark",children:"FEATURED INSIGHT"}),n.jsxs("h2",{children:["What’s happening in ",n.jsx("span",{children:"Punjab real estate."})]})]}),n.jsxs("a",{href:"#all-articles",className:"blog-view-link",children:["View All Articles ",n.jsx("span",{children:"↗"})]})]}),o==="loading"&&n.jsxs("div",{className:"blog-state",children:[n.jsx("span",{className:"blog-spin"})," Loading articles…"]}),o==="error"&&n.jsx("div",{className:"blog-state",children:"Articles could not be loaded right now. Please refresh the page."}),o==="ok"&&!d&&n.jsx("div",{className:"blog-state",children:"New articles are coming soon."}),d&&n.jsxs("article",{className:"featured-card",children:[n.jsxs(B,{to:ln(d),className:"featured-image",children:[n.jsx("img",{src:d.image,alt:d.title}),n.jsx("span",{children:d.category})]}),n.jsxs("div",{className:"featured-content",children:[n.jsx("small",{children:Ol(d.publishedAt)}),n.jsx("h3",{children:d.title}),n.jsx("p",{children:d.excerpt}),n.jsxs(B,{to:ln(d),children:["Read Article ",n.jsx("span",{children:"→"})]})]})]})]})}),n.jsx("section",{className:"blog-section blog-all",id:"all-articles",children:n.jsxs("div",{className:"blog-container",children:[n.jsx("div",{className:"blog-section-head compact",children:n.jsxs("div",{children:[n.jsx("div",{className:"blog-eyebrow dark",children:"LATEST ARTICLES"}),n.jsxs("h2",{children:["Explore our ",n.jsx("span",{children:"latest stories."})]})]})}),s.length>0&&n.jsx("div",{className:"category-row",children:c.map(h=>n.jsx("button",{className:r===h?"active":"",onClick:()=>i(h),children:h},h))}),o==="ok"&&s.length>0&&u.length===0&&n.jsxs("div",{className:"blog-state",children:["No articles in “",r,"” yet. ",n.jsx("button",{type:"button",onClick:()=>i("All"),children:"Show all articles"})]}),n.jsx("div",{className:"blog-grid",children:u.map(h=>{const m=h.slug;return n.jsxs("article",{className:"blog-card",children:[n.jsxs(B,{to:ln(m),className:"blog-card-image",children:[n.jsx("img",{src:h.image,alt:h.title}),n.jsx("span",{children:h.category})]}),n.jsxs("div",{className:"blog-card-content",children:[n.jsx("small",{children:Ol(h.publishedAt)}),n.jsx("h3",{children:h.title}),n.jsx("p",{children:h.excerpt}),n.jsxs(B,{to:ln(m),children:["Read Article ",n.jsx("span",{children:"→"})]})]})]},h.id||h.slug)})})]})}),n.jsx("section",{className:"blog-newsletter",children:n.jsxs("div",{className:"blog-container newsletter-inner",children:[n.jsxs("div",{children:[n.jsx("div",{className:"blog-eyebrow",children:"STAY UPDATED"}),n.jsx("h2",{children:"Get smarter property insights."}),n.jsx("p",{children:"Follow Mayadhar Estate for useful real estate news, property guides and market updates."})]}),n.jsx(B,{to:"/contact/",className:"blog-btn",children:"Talk to an Expert"})]})})]}),n.jsx(mt,{}),n.jsx("style",{children:`
        .blog-state { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 160px; padding: 30px 16px; border: 1px dashed #e2dccb; border-radius: 18px; background: #fff; color: #6b6450; font-size: 14px; font-weight: 600; text-align: center; flex-wrap: wrap; }
        .blog-state button { border: none; background: none; color: ${ei}; font: inherit; font-weight: 800; cursor: pointer; text-decoration: underline; }
        .blog-spin { width: 20px; height: 20px; border: 2.5px solid #eee4c4; border-top-color: ${An}; border-radius: 50%; animation: blog-spin .7s linear infinite; }
        @keyframes blog-spin { to { transform: rotate(360deg); } }
        a.featured-image { display: block; }
        * {
          box-sizing: border-box;
        }

        .blog-page {
          min-height: 100vh;
          background: ${fu};
          color: #111;
          font-family: "Manrope", "Inter", Arial, sans-serif;
          overflow: hidden;
        }

        .blog-page,
        .blog-page * {
          font-family: "Manrope", "Inter", Arial, sans-serif;
        }

        .blog-container {
          width: min(1180px, calc(100% - 40px));
          margin: 0 auto;
        }

        .blog-hero {
          min-height: 500px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          text-align: center;
          color: #fff;

          background-image: url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90");

          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .blog-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;

          background: linear-gradient(
            90deg,
            rgba(5,20,38,.92) 0%,
            rgba(8,23,42,.72) 45%,
            rgba(5,18,34,.78) 100%
          );
        }

        .blog-hero:after,
        .blog-hero-glow {
          display: none;
        }

        .blog-hero-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          padding: 120px 20px 70px;
          text-align: center;
        }

        .blog-eyebrow {
          color: ${An};
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.2px;
        }

        .blog-eyebrow.dark {
          color: ${ei};
        }

        .blog-hero h1 {
          margin: 15px auto 0;
          max-width: 760px;
          color: #fff;
          font-size: clamp(38px, 5vw, 64px);
          line-height: 1.08;
          letter-spacing: -2px;
          font-weight: 850;
        }

        .blog-hero h1 span {
          color: ${An};
          display: block;
        }

        .blog-hero p {
          max-width: 600px;
          margin: 20px auto 0;
          color: rgba(255,255,255,.78);
          font-size: 14px;
          line-height: 1.8;
        }

        .blog-section {
          padding: 52px 0;
        }

        .blog-featured {
          background: #fff;
        }

        .blog-section-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 28px;
        }

        .blog-section-head.compact {
          margin-bottom: 25px;
        }

        .blog-section-head h2 {
          margin: 9px 0 0;
          font-size: 36px;
          line-height: 1.08;
          letter-spacing: -1.6px;
          font-weight: 900;
          color: #111;
        }

        .blog-view-link {
          flex: 0 0 auto;
          color: #111;
          text-decoration: none;
          font-size: 11px;
          font-weight: 800;
          border-bottom: 1px solid ${An};
          padding-bottom: 6px;
        }

        .blog-view-link span {
          color: ${ei};
          margin-left: 5px;
        }

        .featured-card {
          display: grid;
          grid-template-columns: 1.12fr .88fr;
          min-height: 420px;
          border: 1px solid #e8e1d2;
          border-radius: 20px;
          overflow: hidden;
          background: #fff;
        }

        .featured-image {
          position: relative;
          min-height: 420px;
          overflow: hidden;
        }

        .featured-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: fill;
          transition: .4s ease;
        }

        .featured-card:hover .featured-image img {
          transform: scale(1.03);
        }

        .featured-image span,
        .blog-card-image span {
          position: absolute;
          left: 16px;
          top: 16px;
          padding: 7px 10px;
          background: rgba(0,0,0,.76);
          color: ${An};
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .featured-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 45px;
        }

        .featured-content small,
        .blog-card-content small {
          color: ${ei};
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .featured-content h3 {
          margin: 13px 0 12px;
          color: #111;
          font-size: 30px;
          line-height: 1.16;
          letter-spacing: -.8px;
          font-weight: 900;
        }

        .featured-content p {
          margin: 0;
          color: #707070;
          font-size: 13px;
          line-height: 1.8;
        }

        .featured-content > a,
        .blog-card-content > a {
          display: inline-block;
          margin-top: 22px;
          width: fit-content;
          color: #111;
          text-decoration: none;
          font-size: 10px;
          font-weight: 800;
        }

        .featured-content > a span,
        .blog-card-content > a span {
          color: ${ei};
          margin-left: 5px;
        }

        .blog-all {
          background: ${fu};
        }

        .category-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 25px;
        }

        .category-row button {
          border: 1px solid #ded7c8;
          background: #fff;
          color: #666;
          border-radius: 30px;
          padding: 9px 15px;
          font-size: 10px;
          font-weight: 800;
          cursor: pointer;
          transition: .2s ease;
        }

        .category-row button:hover,
        .category-row button.active {
          background: #111;
          border-color: #111;
          color: ${An};
        }

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 17px;
        }

        .blog-card {
          overflow: hidden;
          border: 1px solid #e4dccb;
          border-radius: 17px;
          background: #fff;
          transition: .25s ease;
        }

        .blog-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 42px rgba(0,0,0,.08);
        }

        .blog-card-image {
          height: 225px;
          position: relative;
          display: block;
          overflow: hidden;
          background: #ddd;
        }

        .blog-card-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: fill;
          transition: .4s ease;
        }

        .blog-card:hover .blog-card-image img {
          transform: scale(1.04);
        }

        .blog-card-content {
          padding: 21px;
        }

        .blog-card-content h3 {
          margin: 10px 0 8px;
          color: #111;
          font-size: 18px;
          line-height: 1.28;
          font-weight: 900;
        }

        .blog-card-content p {
          margin: 0;
          color: #777;
          font-size: 11px;
          line-height: 1.7;
        }

        .blog-newsletter {
          padding: 48px 0;
          background: #0b0b0b;
          color: #fff;
        }

        .newsletter-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
        }

        .newsletter-inner h2 {
          margin: 9px 0 7px;
          font-size: 36px;
          line-height: 1.08;
          letter-spacing: -1.5px;
          font-weight: 900;
        }

        .newsletter-inner p {
          margin: 0;
          color: rgba(255,255,255,.62);
          font-size: 12px;
        }

        .blog-btn {
          flex: 0 0 auto;
          min-height: 46px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0 22px;
          border-radius: 8px;
          background: ${An};
          color: #111;
          text-decoration: none;
          font-size: 11px;
          font-weight: 800;
        }

        @media (max-width: 900px) {
          .featured-card {
            grid-template-columns: 1fr;
          }

          .featured-image {
            min-height: 330px;
          }

          .blog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 760px) {
          .blog-container {
            width: min(100% - 24px, 1180px);
          }

          .blog-hero {
            min-height: 390px;
          }

          .blog-hero-inner {
            padding: 100px 18px 55px;
          }

          .blog-hero h1 {
            font-size: 38px;
            letter-spacing: -1px;
          }

          .blog-section-head h2,
          .newsletter-inner h2 {
            font-size: 36px;
          }

          .blog-hero p {
            font-size: 12px;
            line-height: 1.7;
          }

          .blog-section {
            padding: 38px 0;
          }

          .blog-section-head {
            align-items: flex-start;
            flex-direction: column;
            gap: 15px;
            margin-bottom: 22px;
          }

          .featured-image {
            min-height: 260px;
          }

          .featured-content {
            padding: 25px 20px;
          }

          .featured-content h3 {
            font-size: 23px;
          }

          .blog-grid {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .blog-card-image {
            height: 180px;
          }

          .blog-card-content {
            padding: 14px;
          }

          .blog-card-content h3 {
            font-size: 14px;
          }

          .blog-card-content p {
            font-size: 10px;
          }

          .newsletter-inner {
            align-items: flex-start;
            flex-direction: column;
          }

          .blog-btn {
            width: 100%;
          }
        }

        @media (max-width: 520px) {
          .blog-container {
            width: min(100% - 20px, 1180px);
          }

          .blog-hero {
            min-height: 390px;
          }

          .blog-hero-inner {
            padding: 100px 18px 55px;
          }

          .blog-hero h1,
          .blog-section-head h2,
          .newsletter-inner h2 {
            font-size: 36px;
          }

          .blog-section {
            padding: 30px 0;
          }

          .featured-image {
            min-height: 220px;
          }

          .featured-content h3 {
            font-size: 21px;
          }

          .blog-grid {
            grid-template-columns: 1fr 1fr;
            gap: 8px;
          }

          .blog-card {
            border-radius: 12px;
          }

          .blog-card-image {
            height: 145px;
          }

          .blog-card-image span {
            left: 8px;
            top: 8px;
            padding: 5px 6px;
            font-size: 6.5px;
          }

          .blog-card-content {
            padding: 11px;
          }

          .blog-card-content h3 {
            font-size: 12px;
            line-height: 1.3;
          }

          .blog-card-content p {
            font-size: 9px;
            line-height: 1.55;
          }

          .blog-card-content > a {
            margin-top: 13px;
            font-size: 9px;
          }

          .category-row {
            flex-wrap: nowrap;
            overflow-x: auto;
            padding-bottom: 4px;
            scrollbar-width: none;
          }

          .category-row::-webkit-scrollbar {
            display: none;
          }

          .category-row button {
            flex: 0 0 auto;
            padding: 8px 12px;
          }

          .newsletter-inner h2 {
            letter-spacing: -1px;
          }
        }
      `})]})}const mu=(e,t)=>`s${t+1}-${String(e||"section").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,50)}`,Mn=(e,t="")=>String(e).split(/(\*\*[^*]+\*\*)/g).map((r,i)=>/^\*\*[^*]+\*\*$/.test(r)?n.jsx("strong",{children:r.slice(2,-2)},t+i):r);function uv(e=""){return String(e).replace(/\r\n/g,`
`).split(/\n\s*\n/).map(t=>{const r=t.split(`
`).map(i=>i.trim()).filter(Boolean);if(!r.length)return null;if(r.every(i=>/^[-•*]\s+/.test(i)))return{type:"ul",items:r.map(i=>i.replace(/^[-•*]\s+/,""))};if(r.every(i=>/^\d+[.)]\s+/.test(i)))return{type:"steps",items:r.map(i=>{const s=i.replace(/^\d+[.)]\s+/,""),a=s.match(/^(.+?)\s+[—–-]\s+(.+)$/);return a?{title:a[1],text:a[2]}:{title:s,text:""}})};if(r.every(i=>i.startsWith(">"))){const i=r.map(a=>a.replace(/^>\s?/,"")).join(" "),s=i.match(/^([A-Za-z][\w\s]{1,24}):\s+(.+)$/);return{type:"note",label:s?s[1]:"Good to know",text:s?s[2]:i}}if(r.length>=2&&r.every(i=>i.includes("|"))){const i=r.filter(s=>!/^\|?\s*:?-{2,}/.test(s)).map(s=>s.replace(/^\||\|$/g,"").split("|").map(a=>a.trim()));return{type:"table",head:i[0],rows:i.slice(1)}}return{type:"p",text:r.join(" ")}}).filter(Boolean)}function pv({text:e}){return uv(e).map((t,r)=>t.type==="ul"?n.jsx("ul",{className:"bd-ul",children:t.items.map((i,s)=>n.jsx("li",{children:Mn(i,s)},s))},r):t.type==="steps"?n.jsx("ol",{className:"bd-steps",children:t.items.map((i,s)=>n.jsxs("li",{children:[n.jsx("span",{className:"bd-step-no",children:s+1}),n.jsxs("div",{children:[n.jsx("strong",{children:Mn(i.title)}),i.text&&n.jsx("p",{children:Mn(i.text)})]})]},s))},r):t.type==="note"?n.jsxs("aside",{className:"bd-note",children:[n.jsx("small",{children:t.label}),n.jsx("p",{children:Mn(t.text)})]},r):t.type==="table"?n.jsx("div",{className:"bd-table-wrap",children:n.jsxs("table",{className:"bd-table",children:[n.jsx("thead",{children:n.jsx("tr",{children:t.head.map((i,s)=>n.jsx("th",{children:Mn(i)},s))})}),n.jsx("tbody",{children:t.rows.map((i,s)=>n.jsx("tr",{children:t.head.map((a,o)=>n.jsx("td",{children:Mn(i[o]||"")},o))},s))})]})},r):n.jsx("p",{children:Mn(t.text)},r))}function fv({title:e}){const[t,r]=k.useState(!1),i=typeof window<"u"?window.location.href:"",s=encodeURIComponent,a=[["WhatsApp",`https://wa.me/?text=${s(`${e} ${i}`)}`],["Facebook",`https://www.facebook.com/sharer/sharer.php?u=${s(i)}`],["LinkedIn",`https://www.linkedin.com/sharing/share-offsite/?url=${s(i)}`],["X",`https://twitter.com/intent/tweet?text=${s(e)}&url=${s(i)}`]],o=async()=>{try{await navigator.clipboard.writeText(i),r(!0),setTimeout(()=>r(!1),1800)}catch{}};return n.jsxs("div",{className:"bd-share",children:[n.jsx("span",{className:"bd-share-label",children:"SHARE"}),a.map(([l,c])=>n.jsx("a",{href:c,target:"_blank",rel:"noopener noreferrer",className:l==="X"?"round":"","aria-label":`Share on ${l}`,children:l},l)),n.jsx("a",{className:"round",href:`mailto:?subject=${s(e)}&body=${s(i)}`,"aria-label":"Share by email",children:n.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]})}),n.jsx("button",{type:"button",className:"round",onClick:o,"aria-label":"Copy link",title:t?"Link copied":"Copy link",children:t?n.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:n.jsx("path",{d:"m5 12 5 5 9-10"})}):n.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[n.jsx("path",{d:"M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"}),n.jsx("path",{d:"M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"})]})})]})}function mv({post:e}){const[t,r]=k.useState({name:"",phone:""}),[i,s]=k.useState("idle"),[a,o]=k.useState(""),l=async c=>{if(c.preventDefault(),t.name.trim().length<2)return o("Please enter your name");if(!/^\+?[\d\s-]{10,15}$/.test(t.phone.trim()))return o("Please enter a valid 10-digit mobile number");o(""),s("sending");try{await Y.post("/enquiries",{name:t.name.trim(),phone:t.phone.trim(),email:"",property:`Blog: ${e.title}`,message:"Call back request from a blog article",source:"blog",page:window.location.pathname}),s("sent")}catch{s("idle"),o("Could not send right now. Please try again.")}};return n.jsxs("div",{className:"bd-advisor",children:[n.jsx("small",{children:"TALK TO AN ADVISOR"}),n.jsx("h3",{children:"Planning your next property?"}),n.jsx("p",{children:"Leave your number and a Mayadhar Estate advisor will call you back with current prices and floor plans."}),i==="sent"?n.jsxs("div",{className:"bd-advisor-done",children:["✓ Thank you, ",t.name.split(" ")[0],"! We'll call you shortly."]}):n.jsxs("form",{onSubmit:l,noValidate:!0,children:[n.jsxs("label",{children:["Full name",n.jsx("input",{value:t.name,onChange:c=>r({...t,name:c.target.value}),placeholder:"Your name",autoComplete:"name"})]}),n.jsxs("label",{children:["Mobile number",n.jsx("input",{value:t.phone,onChange:c=>r({...t,phone:c.target.value}),placeholder:"10-digit mobile number",inputMode:"tel",autoComplete:"tel"})]}),a&&n.jsx("div",{className:"bd-advisor-err",children:a}),n.jsx("button",{type:"submit",disabled:i==="sending",children:i==="sending"?"Sending…":"Request a call back"}),n.jsx("span",{className:"bd-advisor-fine",children:"By submitting, you agree to be contacted by Mayadhar Estate about this enquiry."})]})]})}function gv(){var x,v;const{slug:e}=_r(),t=zt(),[r,i]=k.useState(null),[s,a]=k.useState([]),[o,l]=k.useState("loading"),[c,d]=k.useState(""),[u,h]=k.useState(!1);k.useEffect(()=>{if(r&&r.slug===e)return;let j=!0;return l("loading"),h(!1),window.scrollTo(0,0),Y.get(`/blogs/${encodeURIComponent(e)}`).then(A=>{var y;j&&(i(A.data),l("ok"),(y=A.data)!=null&&y.slug&&A.data.slug!==e&&t(ln(A.data),{replace:!0}))}).catch(()=>j&&l("missing")),Y.get("/blogs").then(A=>j&&a(A.data||[])).catch(()=>{}),()=>{j=!1}},[e]),k.useEffect(()=>{var j,A;if(r)return Br({title:((j=r.seoTitle)==null?void 0:j.trim())||`${r.title} | Mayadhar Estate`,description:((A=r.seoDescription)==null?void 0:A.trim())||r.excerpt||"",image:r.image,url:window.location.origin+ln(r),type:"article"})},[r]);const m=k.useMemo(()=>{if(!(r!=null&&r.body))return null;const A=new DOMParser().parseFromString(`<div>${r.body}</div>`,"text/html").body.firstElementChild,y=[...A.querySelectorAll("h2")].filter(T=>T.textContent.trim());return y.forEach((T,$)=>{T.id=mu(T.textContent.trim(),$)}),A.querySelectorAll("img").forEach(T=>T.setAttribute("loading","lazy")),A.querySelectorAll("span.ql-ui, span:empty").forEach(T=>T.remove()),{html:A.innerHTML,toc:y.map(T=>({heading:T.textContent.trim(),anchor:T.id}))}},[r]),S=k.useMemo(()=>(r!=null&&r.body?[]:(r==null?void 0:r.content)||[]).map((j,A)=>({...j,anchor:mu(j.heading,A)})),[r]),g=m?m.toc:S.filter(j=>j.heading);if(k.useEffect(()=>{if(o!=="ok")return;const j=new IntersectionObserver(A=>A.forEach(y=>y.isIntersecting&&d(y.target.id)),{rootMargin:"-30% 0px -60% 0px"});return g.forEach(A=>{const y=document.getElementById(A.anchor);y&&j.observe(y)}),()=>j.disconnect()},[o,g]),o==="loading")return n.jsxs("div",{className:"bd-page",children:[n.jsx(Qe,{}),n.jsxs("main",{className:"bd-state",children:[n.jsx("span",{className:"bd-spin"})," Loading article…"]})]});if(!r)return n.jsxs("div",{className:"bd-page",children:[n.jsx(Qe,{}),n.jsx("main",{className:"bd-state",children:n.jsxs("div",{children:[n.jsx("span",{className:"bd-pill",children:"MAYADHAR ESTATE INSIGHTS"}),n.jsx("h1",{children:"Page Not Found"}),n.jsx("p",{children:"The page you are looking for does not exist or may have been moved."}),n.jsx(B,{to:"/blog",className:"bd-back",children:"← Back to Blog"})]})}),n.jsx(mt,{})]});const N=s.filter(j=>j.slug!==r.slug),M=[...N.filter(j=>j.category===r.category),...N.filter(j=>j.category!==r.category)].slice(0,3),p=r.author||"Mayadhar Estate Insights",f=(j,A)=>{j.preventDefault(),h(!1);const y=document.getElementById(A);y&&window.scrollTo({top:y.getBoundingClientRect().top+window.scrollY-96,behavior:"smooth"})};return n.jsxs("div",{className:"bd-page",children:[n.jsx(Qe,{}),n.jsxs("main",{className:"bd-wrap",children:[n.jsxs("header",{className:"bd-head",children:[n.jsx(B,{to:`/blog?category=${encodeURIComponent(r.category||"")}`,className:"bd-pill",children:(r.category||"Insights").toUpperCase()}),n.jsx("h1",{children:r.title}),r.excerpt&&n.jsx("p",{className:"bd-dek",children:r.excerpt})]}),n.jsxs("div",{className:"bd-byline",children:[n.jsxs("div",{className:"bd-author",children:[n.jsx("span",{className:"bd-avatar",children:((x=p.trim()[0])==null?void 0:x.toUpperCase())||"H"}),n.jsxs("div",{children:[n.jsxs("span",{children:["By ",n.jsx("strong",{children:p})]}),n.jsxs("small",{children:[Ol(r.publishedAt).replace(/^(\w)(\w+)/,(j,A,y)=>A+y.toLowerCase()),n.jsx("i",{children:"•"}),_y(r)," min read"]})]})]}),n.jsx(fv,{title:r.title})]}),g.length>1&&n.jsxs("nav",{className:`bd-toc bd-toc-mobile${u?" open":""}`,"aria-label":"In this guide",children:[n.jsxs("button",{type:"button",className:"bd-toc-toggle","aria-expanded":u,onClick:()=>h(j=>!j),children:[n.jsx("span",{children:"IN THIS GUIDE"}),n.jsx("span",{className:"bd-toc-chevron","aria-hidden":"true",children:"⌄"})]}),n.jsx("ol",{children:g.map((j,A)=>n.jsx("li",{className:c===j.anchor?"on":"",children:n.jsxs("a",{href:`#${j.anchor}`,onClick:y=>f(y,j.anchor),children:[n.jsx("b",{children:A+1}),j.heading]})},j.anchor))})]}),r.image&&n.jsx("figure",{className:"bd-banner",children:n.jsx("img",{src:r.image,alt:r.title})}),n.jsxs("div",{className:"bd-layout",children:[n.jsxs("article",{className:"bd-article",children:[m&&n.jsx("div",{className:"bd-body",dangerouslySetInnerHTML:{__html:m.html}}),S.map((j,A)=>n.jsxs("section",{id:j.anchor,className:"bd-section",children:[j.heading&&n.jsx("h2",{children:j.heading}),n.jsx("div",{className:A===0?"bd-text bd-lead":"bd-text",children:n.jsx(pv,{text:j.text})}),j.image&&n.jsx("figure",{className:"bd-figure",children:n.jsx("img",{src:j.image,alt:j.heading||r.title,loading:"lazy"})})]},j.anchor)),((v=r.tags)==null?void 0:v.length)>0&&n.jsx("div",{className:"bd-tags",children:r.tags.map(j=>n.jsxs("span",{children:["#",j]},j))}),n.jsx("p",{className:"bd-fine",children:"*Prices and details are as advertised and subject to change. Confirm current prices, plans and approvals with the developer before you book."})]}),n.jsxs("aside",{className:"bd-side",children:[g.length>1&&n.jsxs("nav",{className:`bd-toc bd-toc-desktop${u?" open":""}`,"aria-label":"In this guide",children:[n.jsxs("button",{type:"button",className:"bd-toc-toggle","aria-expanded":u,onClick:()=>h(j=>!j),children:[n.jsx("span",{children:"IN THIS GUIDE"}),n.jsx("span",{className:"bd-toc-chevron","aria-hidden":"true",children:"⌄"})]}),n.jsx("ol",{children:g.map((j,A)=>n.jsx("li",{className:c===j.anchor?"on":"",children:n.jsxs("a",{href:`#${j.anchor}`,onClick:y=>f(y,j.anchor),children:[n.jsx("b",{children:A+1}),j.heading]})},j.anchor))})]}),n.jsx(mv,{post:r})]})]}),M.length>0&&n.jsxs("section",{className:"bd-more",children:[n.jsxs("div",{className:"bd-more-head",children:[n.jsx("h2",{children:"Keep reading"}),n.jsxs(B,{to:"/blog",children:["All articles ",n.jsx("span",{children:"→"})]})]}),n.jsx("div",{className:"bd-more-grid",children:M.map(j=>n.jsxs(B,{to:ln(j),className:"bd-card",children:[n.jsx("span",{className:"bd-card-img",children:n.jsx("img",{src:j.image,alt:"",loading:"lazy"})}),n.jsx("small",{children:(j.category||"").toUpperCase()}),n.jsx("strong",{children:j.title})]},j.id||j.slug))})]})]}),n.jsx(mt,{})]})}function xv(){const{slug:e}=_r(),[t,r]=k.useState({slug:null});return k.useEffect(()=>{let i=!0;const s=a=>i&&r({slug:e,...a});return zw(e).then(a=>a?s({page:a}):Y.get(`/properties/${encodeURIComponent(e)}`).then(()=>s({property:!0}),()=>s({}))),()=>{i=!1}},[e]),t.slug!==e?n.jsx("div",{style:{minHeight:"100vh"}}):t.page?n.jsx(Om,{seoPage:t.page},e):t.property?n.jsx(Im,{}):n.jsx(gv,{})}const ws="#D4AF37",Ro="#9A7418",Ao="#F7F5EF";function yv(){return n.jsxs("div",{className:"privacy-page",children:[n.jsx(Qe,{}),n.jsxs("section",{className:"privacy-hero",children:[n.jsx("div",{className:"privacy-hero-overlay"}),n.jsxs("div",{className:"privacy-hero-content",children:[n.jsx("span",{className:"privacy-eyebrow",children:"MAYADHAR ESTATE CONSULTANTS PVT. LTD."}),n.jsxs("h1",{children:["Privacy ",n.jsx("span",{children:"Policy."})]}),n.jsx("p",{children:"Your privacy matters to us. Learn how Mayadhar Estate collects, uses, protects and manages information when you interact with our website and real estate services."})]})]}),n.jsx("main",{className:"privacy-main",children:n.jsxs("div",{className:"privacy-layout",children:[n.jsx("aside",{className:"privacy-sidebar",children:n.jsxs("div",{className:"privacy-sidebar-card",children:[n.jsx("span",{children:"ON THIS PAGE"}),n.jsx("a",{href:"#introduction",children:"Introduction"}),n.jsx("a",{href:"#information",children:"Information We Collect"}),n.jsx("a",{href:"#use",children:"How We Use Information"}),n.jsx("a",{href:"#sharing",children:"Information Sharing"}),n.jsx("a",{href:"#cookies",children:"Cookies & Tracking"}),n.jsx("a",{href:"#security",children:"Data Security"}),n.jsx("a",{href:"#rights",children:"Your Rights"}),n.jsx("a",{href:"#third-party",children:"Third-Party Links"}),n.jsx("a",{href:"#children",children:"Children's Privacy"}),n.jsx("a",{href:"#changes",children:"Policy Changes"}),n.jsx("a",{href:"#contact",children:"Contact Us"})]})}),n.jsxs("article",{className:"privacy-content",children:[n.jsxs("div",{className:"policy-intro",id:"introduction",children:[n.jsx("span",{className:"section-label",children:"PRIVACY & DATA"}),n.jsx("h2",{children:"Privacy Policy"}),n.jsx("p",{className:"updated",children:"Last updated: September 24, 2026"}),n.jsx("p",{children:'Mayadhar Estate Pvt. Ltd. ("Mayadhar Estate", "we", "us", or "our") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how information may be collected, used, stored and disclosed when you visit our website, submit an enquiry, request a property consultation, or otherwise interact with our services.'})]}),n.jsxs("section",{id:"information",children:[n.jsx("h3",{children:"1. Information We Collect"}),n.jsx("p",{children:"Depending on how you interact with Mayadhar Estate, we may collect information that you voluntarily provide, including your name, phone number, email address, property requirements, location preferences, budget information and messages or enquiries submitted through our forms."}),n.jsx("p",{children:"We may also receive basic technical information such as browser type, device information, IP address, referring pages, pages visited and general website usage information."})]}),n.jsxs("section",{id:"use",children:[n.jsx("h3",{children:"2. How We Use Your Information"}),n.jsx("p",{children:"We may use the information we collect to:"}),n.jsxs("ul",{children:[n.jsx("li",{children:"Respond to property enquiries and requests."}),n.jsx("li",{children:"Provide property recommendations and consultation."}),n.jsx("li",{children:"Arrange site visits, callbacks or other requested services."}),n.jsx("li",{children:"Communicate with you about properties, services and enquiries."}),n.jsx("li",{children:"Improve our website, services and customer experience."}),n.jsx("li",{children:"Maintain website security and prevent misuse or fraud."}),n.jsx("li",{children:"Comply with applicable legal and regulatory requirements."})]})]}),n.jsxs("section",{id:"sharing",children:[n.jsx("h3",{children:"3. Information Sharing & Disclosure"}),n.jsx("p",{children:"Mayadhar Estate does not sell personal information as a business practice. Information may be shared when reasonably required to provide a service you have requested, operate our website, work with relevant service providers, protect our legal interests, or comply with applicable law."}),n.jsx("p",{children:"Where a property enquiry requires communication with a developer, property owner, service provider or other relevant party, we may share the information necessary to respond to that enquiry."})]}),n.jsxs("section",{id:"cookies",children:[n.jsx("h3",{children:"4. Cookies & Tracking Technologies"}),n.jsx("p",{children:"Our website may use cookies and similar technologies to remember preferences, understand website usage, measure performance and improve the user experience."}),n.jsx("p",{children:"You can control or disable cookies through your browser settings. Some website functionality may be affected when cookies are disabled."})]}),n.jsxs("section",{id:"security",children:[n.jsx("h3",{children:"5. Data Security"}),n.jsx("p",{children:"We take reasonable administrative, technical and organizational measures to protect personal information from unauthorized access, misuse, alteration or disclosure."}),n.jsx("p",{children:"However, no method of transmission or electronic storage can be guaranteed to be completely secure. You should therefore avoid sending highly sensitive information through ordinary website forms unless specifically requested through a secure channel."})]}),n.jsxs("section",{id:"rights",children:[n.jsx("h3",{children:"6. Your Privacy Rights"}),n.jsx("p",{children:"Subject to applicable law, you may request access to, correction of, or deletion of personal information that we hold about you. You may also ask us to stop or limit certain communications."}),n.jsx("p",{children:"To make a privacy-related request, contact us using the details provided below. We may need to verify your identity before completing a request."})]}),n.jsxs("section",{id:"third-party",children:[n.jsx("h3",{children:"7. Third-Party Websites & Services"}),n.jsx("p",{children:"Our website may contain links to third-party websites, platforms or services. Those third parties operate under their own privacy policies and terms. Mayadhar Estate is not responsible for the privacy practices or content of external websites."})]}),n.jsxs("section",{id:"children",children:[n.jsx("h3",{children:"8. Children's Privacy"}),n.jsx("p",{children:"Our services are intended for adults and property-related users. We do not knowingly request personal information from children for the purpose of providing real estate services."})]}),n.jsxs("section",{id:"retention",children:[n.jsx("h3",{children:"9. Data Retention"}),n.jsx("p",{children:"We retain personal information for as long as reasonably necessary for the purposes described in this policy, to provide requested services, maintain business records, resolve disputes and meet applicable legal obligations."})]}),n.jsxs("section",{id:"changes",children:[n.jsx("h3",{children:"10. Changes to This Privacy Policy"}),n.jsx("p",{children:'We may update this Privacy Policy from time to time to reflect changes to our services, website, legal requirements or privacy practices. The updated version will be published on this page with a revised "Last updated" date.'})]}),n.jsxs("section",{id:"contact",className:"privacy-contact-box",children:[n.jsx("span",{className:"section-label",children:"CONTACT US"}),n.jsx("h3",{children:"Questions about your privacy?"}),n.jsx("p",{children:"If you have questions, requests or concerns regarding this Privacy Policy or the way your information is handled, please contact Mayadhar Estate."}),n.jsxs("div",{className:"privacy-contact-grid",children:[ut&&n.jsxs("a",{href:`mailto:${ut}`,children:[n.jsx("small",{children:"EMAIL"}),ut]}),n.jsxs("a",{href:"tel:+918725060708",children:[n.jsx("small",{children:"PHONE"}),"8725-06-07-08"]}),n.jsxs("div",{children:[n.jsx("small",{children:"OFFICE"}),_a]})]})]}),n.jsxs("div",{className:"privacy-note",children:[n.jsx("strong",{children:"Important:"})," This page is a website privacy policy template for Mayadhar Estate and should be reviewed and finalized according to the company's actual data practices, third-party tools, consent mechanisms and applicable laws."]})]})]})}),n.jsx(mt,{}),n.jsx("style",{children:`
        * {
          box-sizing: border-box;
        }

        .privacy-page {
          min-height: 100vh;
          background: ${Ao};
          color: #111;
          font-family: "Manrope", "Inter", Arial, sans-serif;
        }

        .privacy-page,
        .privacy-page * {
          font-family: "Manrope", "Inter", Arial, sans-serif;
        }

        /* HERO */
        .privacy-hero {
          min-height: 500px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          text-align: center;
          color: #fff;
          background-image: url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .privacy-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            90deg,
            rgba(5,20,38,.92) 0%,
            rgba(8,23,42,.72) 45%,
            rgba(5,18,34,.78) 100%
          );
        }

        .privacy-hero-content {
          position: relative;
          z-index: 2;
          max-width: 760px;
          padding: 120px 20px 70px;
        }

        .privacy-eyebrow,
        .section-label {
          display: inline-block;
          color: ${ws};
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .privacy-hero h1 {
          margin: 15px 0 0;
          color: #fff;
          font-size: clamp(38px, 5vw, 64px);
          line-height: 1.08;
          font-weight: 850;
          letter-spacing: -2px;
        }

        .privacy-hero h1 span {
          color: ${ws};
        }

        .privacy-hero p {
          max-width: 600px;
          margin: 20px auto 0;
          color: rgba(255,255,255,.72);
          font-size: 14px;
          line-height: 1.8;
        }

        /* MAIN */
        .privacy-main {
          padding: 70px 20px;
          background: #fff;
        }

        .privacy-layout {
          width: min(1180px, 100%);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 245px minmax(0, 1fr);
          gap: 55px;
          align-items: start;
        }

        /* SIDEBAR */
        .privacy-sidebar {
          position: sticky;
          top: 105px;
        }

        .privacy-sidebar-card {
          padding: 24px 20px;
          border: 1px solid #e8e2d5;
          border-radius: 15px;
          background: ${Ao};
        }

        .privacy-sidebar-card > span {
          display: block;
          margin-bottom: 15px;
          color: ${Ro};
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.5px;
        }

        .privacy-sidebar-card a {
          display: block;
          padding: 9px 0;
          color: #555;
          border-bottom: 1px solid #e9e3d7;
          text-decoration: none;
          font-size: 10px;
          line-height: 1.4;
          font-weight: 700;
          transition: .2s ease;
        }

        .privacy-sidebar-card a:last-child {
          border-bottom: 0;
        }

        .privacy-sidebar-card a:hover {
          color: ${Ro};
          padding-left: 4px;
        }

        /* CONTENT */
        .privacy-content {
          min-width: 0;
          max-width: 800px;
        }

        .policy-intro {
          padding-bottom: 30px;
          border-bottom: 1px solid #e7e1d6;
        }

        .policy-intro h2 {
          margin: 10px 0 5px;
          color: #111;
          font-size: 36px;
          line-height: 1.1;
          letter-spacing: -1.5px;
          font-weight: 900;
        }

        .updated {
          margin: 0 0 20px;
          color: #999 !important;
          font-size: 10px !important;
        }

        .privacy-content section:not(.privacy-contact-box) {
          padding: 31px 0;
          border-bottom: 1px solid #eeeae2;
          scroll-margin-top: 100px;
        }

        .privacy-content h3 {
          margin: 0 0 13px;
          color: #111;
          font-size: 20px;
          line-height: 1.3;
          font-weight: 850;
          letter-spacing: -.4px;
        }

        .privacy-content p,
        .privacy-content li {
          color: #656565;
          font-size: 13px;
          line-height: 1.9;
        }

        .privacy-content p {
          margin: 0 0 13px;
        }

        .privacy-content p:last-child {
          margin-bottom: 0;
        }

        .privacy-content ul {
          margin: 8px 0 0;
          padding-left: 20px;
        }

        .privacy-content li {
          padding: 3px 0;
        }

        /* CONTACT */
        .privacy-contact-box {
          margin-top: 30px;
          padding: 30px;
          border: 1px solid #e6ddca;
          border-radius: 18px;
          background: ${Ao};
          scroll-margin-top: 100px;
        }

        .privacy-contact-box h3 {
          margin: 9px 0 8px;
          font-size: 25px;
        }

        .privacy-contact-box > p {
          max-width: 650px;
          margin-bottom: 22px;
        }

        .privacy-contact-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .privacy-contact-grid a,
        .privacy-contact-grid div {
          display: block;
          padding: 15px;
          border: 1px solid #e6dfd0;
          border-radius: 10px;
          background: #fff;
          color: #222;
          text-decoration: none;
          font-size: 11px;
          font-weight: 750;
          line-height: 1.5;
        }

        .privacy-contact-grid a:hover {
          border-color: ${ws};
        }

        .privacy-contact-grid small {
          display: block;
          margin-bottom: 5px;
          color: ${Ro};
          font-size: 8px;
          font-weight: 900;
          letter-spacing: 1.3px;
        }

        .privacy-note {
          margin-top: 20px;
          padding: 15px 17px;
          border-left: 3px solid ${ws};
          background: #faf8f2;
          color: #777;
          font-size: 10px;
          line-height: 1.7;
        }

        .privacy-note strong {
          color: #333;
        }

        /* TABLET */
        @media (max-width: 900px) {
          .privacy-layout {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .privacy-sidebar {
            position: static;
          }

          .privacy-sidebar-card {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 0 20px;
          }

          .privacy-sidebar-card > span {
            grid-column: 1 / -1;
          }

          .privacy-sidebar-card a {
            border-bottom: 1px solid #e9e3d7;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .privacy-hero {
            min-height: 390px;
          }

          .privacy-hero-content {
            padding: 100px 18px 55px;
          }

          .privacy-hero h1 {
            font-size: 38px;
            letter-spacing: -1px;
          }

          .privacy-hero p {
            font-size: 12px;
            line-height: 1.7;
          }

          .privacy-main {
            padding: 42px 16px;
          }

          .privacy-sidebar-card {
            grid-template-columns: 1fr 1fr;
            padding: 18px 15px;
          }

          .privacy-content h3 {
            font-size: 18px;
          }

          .privacy-content p,
          .privacy-content li {
            font-size: 12px;
            line-height: 1.8;
          }

          .policy-intro h2 {
            font-size: 32px;
          }

          .privacy-contact-box {
            padding: 22px 17px;
          }

          .privacy-contact-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 420px) {
          .privacy-hero h1 {
            font-size: 38px;
          }

          .privacy-sidebar-card {
            grid-template-columns: 1fr;
          }

          .privacy-sidebar-card a {
            font-size: 9.5px;
          }
        }
      `})]})}const vs="#D4AF37",bs="#9A7418",Mo="#F7F5EF";function wv(){return n.jsxs("div",{className:"terms-page",children:[n.jsx(Qe,{}),n.jsxs("section",{className:"terms-hero",children:[n.jsx("div",{className:"terms-hero-overlay"}),n.jsxs("div",{className:"terms-hero-content",children:[n.jsx("span",{className:"terms-eyebrow",children:"MAYADHAR ESTATE CONSULTANTS PVT. LTD."}),n.jsxs("h1",{children:["Terms & ",n.jsx("span",{children:"Conditions."})]}),n.jsx("p",{children:"Please read these terms carefully before using the Mayadhar Estate website, property listings, enquiry services and real estate consultation services."})]})]}),n.jsx("main",{className:"terms-main",children:n.jsxs("div",{className:"terms-layout",children:[n.jsx("aside",{className:"terms-sidebar",children:n.jsxs("div",{className:"terms-sidebar-card",children:[n.jsx("span",{children:"ON THIS PAGE"}),n.jsx("a",{href:"#acceptance",children:"Acceptance of Terms"}),n.jsx("a",{href:"#about",children:"About Mayadhar Estate"}),n.jsx("a",{href:"#use",children:"Use of Website"}),n.jsx("a",{href:"#listings",children:"Property Listings"}),n.jsx("a",{href:"#enquiries",children:"Enquiries & Communication"}),n.jsx("a",{href:"#accuracy",children:"Information Accuracy"}),n.jsx("a",{href:"#transactions",children:"Property Transactions"}),n.jsx("a",{href:"#intellectual",children:"Intellectual Property"}),n.jsx("a",{href:"#third-party",children:"Third-Party Services"}),n.jsx("a",{href:"#liability",children:"Limitation of Liability"}),n.jsx("a",{href:"#privacy",children:"Privacy"}),n.jsx("a",{href:"#changes",children:"Changes to Terms"}),n.jsx("a",{href:"#contact",children:"Contact Us"})]})}),n.jsxs("article",{className:"terms-content",children:[n.jsxs("div",{className:"terms-intro",id:"acceptance",children:[n.jsx("span",{className:"section-label",children:"LEGAL INFORMATION"}),n.jsx("h2",{children:"Terms & Conditions"}),n.jsx("p",{className:"updated",children:"Last updated: September 24, 2026"}),n.jsx("p",{children:'These Terms and Conditions ("Terms") govern your access to and use of the Mayadhar Estate website and related services operated by Mayadhar Estate Private Limited ("Mayadhar Estate", "we", "us", or "our").'}),n.jsx("p",{children:"By accessing or using this website, submitting an enquiry, requesting a property consultation, contacting our team, or otherwise using our services, you acknowledge that you have read and understood these Terms and agree to be bound by them."})]}),n.jsxs("section",{id:"about",children:[n.jsx("h3",{children:"1. About Mayadhar Estate"}),n.jsx("p",{children:"Mayadhar Estate is a Chandigarh-based real estate platform and agency that helps property buyers, sellers, tenants and landlords connect and transact with greater confidence. Our services include property search and listings, buyer and seller facilitation, market guidance and real estate advisory."}),n.jsx("p",{children:"Mayadhar Estate's public company information states that the business operates as Mayadhar Estate Private Limited and is registered as a real estate agent with the Haryana Real Estate Regulatory Authority (HARERA), Gurugram."})]}),n.jsxs("section",{id:"use",children:[n.jsx("h3",{children:"2. Use of the Website"}),n.jsx("p",{children:"You agree to use the website only for lawful purposes and in a manner that does not interfere with the operation, security, availability or integrity of the website."}),n.jsxs("ul",{children:[n.jsx("li",{children:"You must provide accurate information when submitting forms or enquiries."}),n.jsx("li",{children:"You must not use the website for fraudulent, misleading or unlawful activities."}),n.jsx("li",{children:"You must not attempt to gain unauthorized access to any system, account, database or website functionality."}),n.jsx("li",{children:"You must not copy, scrape, reproduce or commercially exploit website content without permission."})]})]}),n.jsxs("section",{id:"listings",children:[n.jsx("h3",{children:"3. Property Listings & Information"}),n.jsx("p",{children:"Property listings may include information such as project names, locations, prices, sizes, configurations, availability, amenities, photographs and other property-related details."}),n.jsx("p",{children:"Property information may be supplied or updated by developers, owners, agents or other relevant sources. Prices, availability, specifications, offers and other project details may change without prior notice."}),n.jsx("p",{children:"A listing or enquiry on Mayadhar Estate does not by itself constitute an offer, reservation, allotment, sale agreement or guarantee of availability."})]}),n.jsxs("section",{id:"enquiries",children:[n.jsx("h3",{children:"4. Property Enquiries & Communication"}),n.jsx("p",{children:"When you submit an enquiry, you authorize Mayadhar Estate and relevant property or service representatives to contact you regarding the enquiry through phone, email, WhatsApp or other appropriate communication channels."}),n.jsx("p",{children:"You are responsible for ensuring that the contact information provided by you is correct and belongs to you or that you are otherwise authorized to provide it."})]}),n.jsxs("section",{id:"accuracy",children:[n.jsx("h3",{children:"5. Accuracy of Information"}),n.jsx("p",{children:"Mayadhar Estate aims to provide useful and current property information, but information on the website may contain errors, omissions, outdated details or information supplied by third parties."}),n.jsx("p",{children:"Users should independently verify material information, including title, approvals, RERA registration, pricing, availability, specifications, payment schedules, possession timelines and other transaction-related details before making a decision."})]}),n.jsxs("section",{id:"transactions",children:[n.jsx("h3",{children:"6. Property Transactions"}),n.jsx("p",{children:"Mayadhar Estate may facilitate introductions, property visits, communication and other real estate assistance. Unless expressly agreed otherwise in writing, Mayadhar Estate is not the seller, developer, owner or legal representative of every property displayed on the website."}),n.jsx("p",{children:"Any purchase, sale, lease, booking, allotment or other property transaction is subject to separate documentation and agreements between the relevant parties."}),n.jsx("p",{children:"Users should obtain independent legal, financial and tax advice where appropriate before entering into a property transaction."})]}),n.jsxs("section",{id:"rera",children:[n.jsx("h3",{children:"7. Regulatory & RERA Information"}),n.jsx("p",{children:"Mayadhar Estate's public company information identifies the business as a HARERA-registered real estate agent and states that it facilitates transactions in accordance with the Real Estate (Regulation and Development) Act, 2016 and applicable Haryana rules."}),n.jsx("p",{children:"Users should independently verify the current registration status and the RERA registration of any relevant real estate project before proceeding with a transaction."})]}),n.jsxs("section",{id:"intellectual",children:[n.jsx("h3",{children:"8. Intellectual Property"}),n.jsx("p",{children:"Unless otherwise stated, the website's design, branding, logos, text, graphics, photographs, layout, software and other original materials are owned by or licensed to Mayadhar Estate."}),n.jsx("p",{children:"You may view and use the website for personal and legitimate property-related purposes. You may not reproduce, distribute, modify, publish, sell or commercially exploit website materials without prior written permission."})]}),n.jsxs("section",{id:"third-party",children:[n.jsx("h3",{children:"9. Third-Party Websites & Services"}),n.jsx("p",{children:"The website may contain links, integrations or references to third-party websites, developers, property owners, service providers, payment providers, maps, social platforms or other external services."}),n.jsx("p",{children:"Third-party services are governed by their own terms and policies. Mayadhar Estate is not responsible for the independent operation, availability, content or privacy practices of third-party websites and services."})]}),n.jsxs("section",{id:"liability",children:[n.jsx("h3",{children:"10. Disclaimer & Limitation of Liability"}),n.jsx("p",{children:"The website and its information are provided for general property-search, information and consultation purposes. Mayadhar Estate does not guarantee that the website or every piece of information will always be complete, current, uninterrupted or error-free."}),n.jsx("p",{children:"To the extent permitted by applicable law, Mayadhar Estate will not be responsible for losses arising solely from reliance on unverified property information, third-party information, changes in property availability or pricing, transaction decisions, website interruptions, or events beyond its reasonable control."})]}),n.jsxs("section",{id:"privacy",children:[n.jsx("h3",{children:"11. Privacy"}),n.jsxs("p",{children:["Your use of the website may involve the collection and processing of personal information. Please review our",n.jsxs("a",{className:"inline-link",href:"/privacy-policy",children:[" ","Privacy Policy"]})," ","for information about how personal data may be collected, used, stored and handled."]})]}),n.jsxs("section",{id:"changes",children:[n.jsx("h3",{children:"12. Changes to These Terms"}),n.jsx("p",{children:"Mayadhar Estate may update these Terms from time to time to reflect changes to the website, services, business practices or applicable legal requirements."}),n.jsx("p",{children:'Updated Terms will be published on this page with a revised "Last updated" date. Your continued use of the website after an update constitutes acceptance of the revised Terms to the extent permitted by applicable law.'})]}),n.jsxs("section",{id:"contact",className:"terms-contact-box",children:[n.jsx("span",{className:"section-label",children:"CONTACT US"}),n.jsx("h3",{children:"Questions about these Terms?"}),n.jsx("p",{children:"If you have questions about these Terms and Conditions or Mayadhar Estate's services, please contact the company using the information below."}),n.jsxs("div",{className:"terms-contact-grid",children:[ut&&n.jsxs("a",{href:`mailto:${ut}`,children:[n.jsx("small",{children:"EMAIL"}),ut]}),n.jsxs("a",{href:"tel:+918725060708",children:[n.jsx("small",{children:"PHONE"}),"8725-06-07-08"]}),n.jsxs("div",{children:[n.jsx("small",{children:"REGISTERED OFFICE"}),_a]})]})]}),n.jsxs("div",{className:"terms-note",children:[n.jsx("strong",{children:"Important:"})," This page is a website terms template prepared from Mayadhar Estate's publicly available company information and the requested website context. It should be reviewed by the company's legal counsel and aligned with its actual contracts, services, policies and applicable laws before publication."]})]})]})}),n.jsx(mt,{}),n.jsx("style",{children:`
        * {
          box-sizing: border-box;
        }

        .terms-page {
          min-height: 100vh;
          background: ${Mo};
          color: #111;
          font-family: "Manrope", "Inter", Arial, sans-serif;
        }

        .terms-page,
        .terms-page * {
          font-family: "Manrope", "Inter", Arial, sans-serif;
        }

        /* HERO */
        .terms-hero {
          min-height: 500px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          text-align: center;
          color: #fff;
          background-image: url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .terms-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            90deg,
            rgba(5,20,38,.92) 0%,
            rgba(8,23,42,.72) 45%,
            rgba(5,18,34,.78) 100%
          );
        }

        .terms-hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 760px;
          padding: 120px 20px 70px;
        }

        .terms-eyebrow,
        .section-label {
          display: inline-block;
          color: ${vs};
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .terms-hero h1 {
          margin: 15px 0 0;
          color: #fff;
          font-size: clamp(38px, 5vw, 64px);
          line-height: 1.08;
          font-weight: 850;
          letter-spacing: -2px;
        }

        .terms-hero h1 span {
          color: ${vs};
        }

        .terms-hero p {
          max-width: 600px;
          margin: 20px auto 0;
          color: rgba(255,255,255,.72);
          font-size: 14px;
          line-height: 1.8;
        }

        /* MAIN */
        .terms-main {
          padding: 70px 20px;
          background: #fff;
        }

        .terms-layout {
          width: min(1180px, 100%);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 245px minmax(0, 1fr);
          gap: 55px;
          align-items: start;
        }

        /* SIDEBAR */
        .terms-sidebar {
          position: sticky;
          top: 105px;
        }

        .terms-sidebar-card {
          padding: 24px 20px;
          border: 1px solid #e8e2d5;
          border-radius: 15px;
          background: ${Mo};
        }

        .terms-sidebar-card > span {
          display: block;
          margin-bottom: 15px;
          color: ${bs};
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.5px;
        }

        .terms-sidebar-card a {
          display: block;
          padding: 9px 0;
          color: #555;
          border-bottom: 1px solid #e9e3d7;
          text-decoration: none;
          font-size: 10px;
          line-height: 1.4;
          font-weight: 700;
          transition: .2s ease;
        }

        .terms-sidebar-card a:last-child {
          border-bottom: 0;
        }

        .terms-sidebar-card a:hover {
          color: ${bs};
          padding-left: 4px;
        }

        /* CONTENT */
        .terms-content {
          min-width: 0;
          max-width: 800px;
        }

        .terms-intro {
          padding-bottom: 30px;
          border-bottom: 1px solid #e7e1d6;
        }

        .terms-intro h2 {
          margin: 10px 0 5px;
          color: #111;
          font-size: 36px;
          line-height: 1.1;
          letter-spacing: -1.5px;
          font-weight: 900;
        }

        .updated {
          margin: 0 0 20px;
          color: #999 !important;
          font-size: 10px !important;
        }

        .terms-content section:not(.terms-contact-box) {
          padding: 31px 0;
          border-bottom: 1px solid #eeeae2;
          scroll-margin-top: 100px;
        }

        .terms-content h3 {
          margin: 0 0 13px;
          color: #111;
          font-size: 20px;
          line-height: 1.3;
          font-weight: 850;
          letter-spacing: -.4px;
        }

        .terms-content p,
        .terms-content li {
          color: #656565;
          font-size: 13px;
          line-height: 1.9;
        }

        .terms-content p {
          margin: 0 0 13px;
        }

        .terms-content p:last-child {
          margin-bottom: 0;
        }

        .terms-content ul {
          margin: 8px 0 0;
          padding-left: 20px;
        }

        .terms-content li {
          padding: 3px 0;
        }

        .inline-link {
          color: ${bs};
          font-weight: 800;
          text-decoration: none;
        }

        .inline-link:hover {
          color: #111;
        }

        /* CONTACT */
        .terms-contact-box {
          margin-top: 30px;
          padding: 30px;
          border: 1px solid #e6ddca;
          border-radius: 18px;
          background: ${Mo};
          scroll-margin-top: 100px;
        }

        .terms-contact-box h3 {
          margin: 9px 0 8px;
          font-size: 25px;
        }

        .terms-contact-box > p {
          max-width: 650px;
          margin-bottom: 22px;
        }

        .terms-contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1.4fr;
          gap: 10px;
        }

        .terms-contact-grid a,
        .terms-contact-grid div {
          display: block;
          padding: 15px;
          border: 1px solid #e6dfd0;
          border-radius: 10px;
          background: #fff;
          color: #222;
          text-decoration: none;
          font-size: 11px;
          font-weight: 750;
          line-height: 1.5;
        }

        .terms-contact-grid a:hover {
          border-color: ${vs};
        }

        .terms-contact-grid small {
          display: block;
          margin-bottom: 5px;
          color: ${bs};
          font-size: 8px;
          font-weight: 900;
          letter-spacing: 1.3px;
        }

        .terms-note {
          margin-top: 20px;
          padding: 15px 17px;
          border-left: 3px solid ${vs};
          background: #faf8f2;
          color: #777;
          font-size: 10px;
          line-height: 1.7;
        }

        .terms-note strong {
          color: #333;
        }

        /* TABLET */
        @media (max-width: 900px) {
          .terms-layout {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .terms-sidebar {
            position: static;
          }

          .terms-sidebar-card {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 0 20px;
          }

          .terms-sidebar-card > span {
            grid-column: 1 / -1;
          }

          .terms-sidebar-card a {
            border-bottom: 1px solid #e9e3d7;
          }

          .terms-contact-grid {
            grid-template-columns: 1fr 1fr;
          }

          .terms-contact-grid div {
            grid-column: 1 / -1;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .terms-hero {
            min-height: 390px;
          }

          .terms-hero-content {
            padding: 100px 18px 55px;
          }

          .terms-hero h1 {
            font-size: 38px;
            letter-spacing: -1px;
          }

          .terms-hero p {
            font-size: 12px;
            line-height: 1.7;
          }

          .terms-main {
            padding: 42px 16px;
          }

          .terms-sidebar-card {
            grid-template-columns: 1fr 1fr;
            padding: 18px 15px;
          }

          .terms-content h3 {
            font-size: 18px;
          }

          .terms-content p,
          .terms-content li {
            font-size: 12px;
            line-height: 1.8;
          }

          .terms-intro h2 {
            font-size: 32px;
          }

          .terms-contact-box {
            padding: 22px 17px;
          }

          .terms-contact-grid {
            grid-template-columns: 1fr;
          }

          .terms-contact-grid div {
            grid-column: auto;
          }
        }

        @media (max-width: 420px) {
          .terms-hero h1 {
            font-size: 38px;
          }

          .terms-sidebar-card {
            grid-template-columns: 1fr;
          }

          .terms-sidebar-card a {
            font-size: 9.5px;
          }
        }
      `})]})}const vv=k.lazy(()=>m1(()=>import("./Dashboard-GdJPnN0l.js"),__vite__mapDeps([0,1])));function Tn({param:e,preset:t}){const{slug:r}=_r(),i=new URLSearchParams(t||{});return e&&r&&i.set(e,r),n.jsx(Ar,{to:`/search?${i.toString()}`,replace:!0})}function bv(){const{slug:e}=_r();return n.jsx(Ar,{to:ln(e),replace:!0})}function jv({children:e}){return Tl()?e:n.jsx(Ar,{to:Gc()?"/admin?session=expired":"/admin",replace:!0})}function kv(){return n.jsx(p0,{children:n.jsxs(s0,{children:[n.jsx(ie,{path:"/",element:n.jsx(jw,{})}),n.jsx(ie,{path:"/about",element:n.jsx(Aw,{})}),n.jsx(ie,{path:"/search",element:n.jsx(Om,{})}),n.jsx(ie,{path:"/location/:slug",element:n.jsx(Tn,{param:"location"})}),n.jsx(ie,{path:"/budget/:slug",element:n.jsx(Tn,{param:"budget"})}),n.jsx(ie,{path:"/property-type/:slug",element:n.jsx(Tn,{param:"type"})}),n.jsx(ie,{path:"/commercial/:slug",element:n.jsx(Tn,{param:"type"})}),n.jsx(ie,{path:"/status/:slug",element:n.jsx(Tn,{param:"status"})}),n.jsx(ie,{path:"/residential-projects",element:n.jsx(Tn,{preset:{type:"residential"}})}),n.jsx(ie,{path:"/commercial-projects",element:n.jsx(Tn,{preset:{type:"commercial"}})}),n.jsx(ie,{path:"/property/:id",element:n.jsx(Im,{})}),n.jsx(ie,{path:"/developer/:slug",element:n.jsx(ev,{})}),n.jsx(ie,{path:"/blog",element:n.jsx(hv,{})}),n.jsx(ie,{path:"/blog/:slug",element:n.jsx(bv,{})}),n.jsx(ie,{path:"/privacy-policy",element:n.jsx(yv,{})}),n.jsx(ie,{path:"/terms-and-conditions",element:n.jsx(wv,{})}),n.jsx(ie,{path:"/property-snaps",element:n.jsx(iv,{})}),n.jsx(ie,{path:"/snaps",element:n.jsx(Ar,{to:"/property-snaps",replace:!0})}),n.jsx(ie,{path:"/admin",element:n.jsx(dv,{})}),n.jsx(ie,{path:"/admin/dashboard",element:n.jsx(jv,{children:n.jsx(k.Suspense,{fallback:n.jsx("div",{style:{minHeight:"100vh",background:"#0b0b0b"}}),children:n.jsx(vv,{})})})}),n.jsx(ie,{path:"/contact",element:n.jsx(sv,{})}),n.jsx(ie,{path:"/sell",element:n.jsx(rv,{})}),n.jsx(ie,{path:"/:slug",element:n.jsx(xv,{})}),n.jsx(ie,{path:"*",element:n.jsx(Ar,{to:"/",replace:!0})})]})})}To.createRoot(document.getElementById("root")).render(n.jsx(Nu.StrictMode,{children:n.jsx(kv,{})}));export{Vv as $,pu as A,qh as B,Kn as C,_y as D,My as E,Ly as F,Ky as G,Qc as H,St as I,gi as J,Dl as K,Em as L,gw as M,fw as N,sw as O,ov as P,Kh as Q,Nu as R,Qv as S,Vh as T,bo as U,Qh as V,tu as W,Sm as X,Vy as Y,tt as Z,Ry as _,lv as a,zt as a0,Tl as a1,ym as a2,ua as a3,qv as a4,Y as b,Di as c,Tr as d,Gv as e,pa as f,ai as g,Pe as h,Kv as i,n as j,Fw as k,Fy as l,Ww as m,Pw as n,on as o,Yv as p,Ll as q,k as r,Ay as s,Ut as t,Sv as u,Fm as v,zl as w,Iy as x,ln as y,Ol as z};
