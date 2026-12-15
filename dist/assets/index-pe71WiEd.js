const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Dashboard-ym5RbRuD.js","assets/Dashboard-Duk3EOEj.css"])))=>i.map(i=>d[i]);
function Nm(e,t){for(var r=0;r<t.length;r++){const i=t[r];if(typeof i!="string"&&!Array.isArray(i)){for(const a in i)if(a!=="default"&&!(a in e)){const s=Object.getOwnPropertyDescriptor(i,a);s&&Object.defineProperty(e,a,s.get?s:{enumerable:!0,get:()=>i[a]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function r(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=r(a);fetch(a.href,s)}})();var Ev=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Cm(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var lh={exports:{}},hs={},ch={exports:{}},G={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Di=Symbol.for("react.element"),Rm=Symbol.for("react.portal"),Mm=Symbol.for("react.fragment"),Tm=Symbol.for("react.strict_mode"),Pm=Symbol.for("react.profiler"),Om=Symbol.for("react.provider"),Lm=Symbol.for("react.context"),zm=Symbol.for("react.forward_ref"),Im=Symbol.for("react.suspense"),Bm=Symbol.for("react.memo"),Dm=Symbol.for("react.lazy"),Kc=Symbol.iterator;function Fm(e){return e===null||typeof e!="object"?null:(e=Kc&&e[Kc]||e["@@iterator"],typeof e=="function"?e:null)}var dh={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},uh=Object.assign,hh={};function Tr(e,t,r){this.props=e,this.context=t,this.refs=hh,this.updater=r||dh}Tr.prototype.isReactComponent={};Tr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Tr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ph(){}ph.prototype=Tr.prototype;function zl(e,t,r){this.props=e,this.context=t,this.refs=hh,this.updater=r||dh}var Il=zl.prototype=new ph;Il.constructor=zl;uh(Il,Tr.prototype);Il.isPureReactComponent=!0;var Xc=Array.isArray,fh=Object.prototype.hasOwnProperty,Bl={current:null},mh={key:!0,ref:!0,__self:!0,__source:!0};function gh(e,t,r){var i,a={},s=null,o=null;if(t!=null)for(i in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(s=""+t.key),t)fh.call(t,i)&&!mh.hasOwnProperty(i)&&(a[i]=t[i]);var l=arguments.length-2;if(l===1)a.children=r;else if(1<l){for(var c=Array(l),d=0;d<l;d++)c[d]=arguments[d+2];a.children=c}if(e&&e.defaultProps)for(i in l=e.defaultProps,l)a[i]===void 0&&(a[i]=l[i]);return{$$typeof:Di,type:e,key:s,ref:o,props:a,_owner:Bl.current}}function Um(e,t){return{$$typeof:Di,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Dl(e){return typeof e=="object"&&e!==null&&e.$$typeof===Di}function _m(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return t[r]})}var Qc=/\/+/g;function zs(e,t){return typeof e=="object"&&e!==null&&e.key!=null?_m(""+e.key):t.toString(36)}function ba(e,t,r,i,a){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Di:case Rm:o=!0}}if(o)return o=e,a=a(o),e=i===""?"."+zs(o,0):i,Xc(a)?(r="",e!=null&&(r=e.replace(Qc,"$&/")+"/"),ba(a,t,r,"",function(d){return d})):a!=null&&(Dl(a)&&(a=Um(a,r+(!a.key||o&&o.key===a.key?"":(""+a.key).replace(Qc,"$&/")+"/")+e)),t.push(a)),1;if(o=0,i=i===""?".":i+":",Xc(e))for(var l=0;l<e.length;l++){s=e[l];var c=i+zs(s,l);o+=ba(s,t,r,c,a)}else if(c=Fm(e),typeof c=="function")for(e=c.call(e),l=0;!(s=e.next()).done;)s=s.value,c=i+zs(s,l++),o+=ba(s,t,r,c,a);else if(s==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Ki(e,t,r){if(e==null)return e;var i=[],a=0;return ba(e,i,"","",function(s){return t.call(r,s,a++)}),i}function Wm(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Fe={current:null},ja={transition:null},Hm={ReactCurrentDispatcher:Fe,ReactCurrentBatchConfig:ja,ReactCurrentOwner:Bl};function xh(){throw Error("act(...) is not supported in production builds of React.")}G.Children={map:Ki,forEach:function(e,t,r){Ki(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return Ki(e,function(){t++}),t},toArray:function(e){return Ki(e,function(t){return t})||[]},only:function(e){if(!Dl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};G.Component=Tr;G.Fragment=Mm;G.Profiler=Pm;G.PureComponent=zl;G.StrictMode=Tm;G.Suspense=Im;G.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Hm;G.act=xh;G.cloneElement=function(e,t,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var i=uh({},e.props),a=e.key,s=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(s=t.ref,o=Bl.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(c in t)fh.call(t,c)&&!mh.hasOwnProperty(c)&&(i[c]=t[c]===void 0&&l!==void 0?l[c]:t[c])}var c=arguments.length-2;if(c===1)i.children=r;else if(1<c){l=Array(c);for(var d=0;d<c;d++)l[d]=arguments[d+2];i.children=l}return{$$typeof:Di,type:e.type,key:a,ref:s,props:i,_owner:o}};G.createContext=function(e){return e={$$typeof:Lm,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Om,_context:e},e.Consumer=e};G.createElement=gh;G.createFactory=function(e){var t=gh.bind(null,e);return t.type=e,t};G.createRef=function(){return{current:null}};G.forwardRef=function(e){return{$$typeof:zm,render:e}};G.isValidElement=Dl;G.lazy=function(e){return{$$typeof:Dm,_payload:{_status:-1,_result:e},_init:Wm}};G.memo=function(e,t){return{$$typeof:Bm,type:e,compare:t===void 0?null:t}};G.startTransition=function(e){var t=ja.transition;ja.transition={};try{e()}finally{ja.transition=t}};G.unstable_act=xh;G.useCallback=function(e,t){return Fe.current.useCallback(e,t)};G.useContext=function(e){return Fe.current.useContext(e)};G.useDebugValue=function(){};G.useDeferredValue=function(e){return Fe.current.useDeferredValue(e)};G.useEffect=function(e,t){return Fe.current.useEffect(e,t)};G.useId=function(){return Fe.current.useId()};G.useImperativeHandle=function(e,t,r){return Fe.current.useImperativeHandle(e,t,r)};G.useInsertionEffect=function(e,t){return Fe.current.useInsertionEffect(e,t)};G.useLayoutEffect=function(e,t){return Fe.current.useLayoutEffect(e,t)};G.useMemo=function(e,t){return Fe.current.useMemo(e,t)};G.useReducer=function(e,t,r){return Fe.current.useReducer(e,t,r)};G.useRef=function(e){return Fe.current.useRef(e)};G.useState=function(e){return Fe.current.useState(e)};G.useSyncExternalStore=function(e,t,r){return Fe.current.useSyncExternalStore(e,t,r)};G.useTransition=function(){return Fe.current.useTransition()};G.version="18.3.1";ch.exports=G;var j=ch.exports;const yh=Cm(j),$m=Nm({__proto__:null,default:yh},[j]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vm=j,Gm=Symbol.for("react.element"),qm=Symbol.for("react.fragment"),Ym=Object.prototype.hasOwnProperty,Km=Vm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Xm={key:!0,ref:!0,__self:!0,__source:!0};function wh(e,t,r){var i,a={},s=null,o=null;r!==void 0&&(s=""+r),t.key!==void 0&&(s=""+t.key),t.ref!==void 0&&(o=t.ref);for(i in t)Ym.call(t,i)&&!Xm.hasOwnProperty(i)&&(a[i]=t[i]);if(e&&e.defaultProps)for(i in t=e.defaultProps,t)a[i]===void 0&&(a[i]=t[i]);return{$$typeof:Gm,type:e,key:s,ref:o,props:a,_owner:Km.current}}hs.Fragment=qm;hs.jsx=wh;hs.jsxs=wh;lh.exports=hs;var n=lh.exports,No={},vh={exports:{}},rt={},bh={exports:{}},jh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(R,w){var P=R.length;R.push(w);e:for(;0<P;){var F=P-1>>>1,_=R[F];if(0<a(_,w))R[F]=w,R[P]=_,P=F;else break e}}function r(R){return R.length===0?null:R[0]}function i(R){if(R.length===0)return null;var w=R[0],P=R.pop();if(P!==w){R[0]=P;e:for(var F=0,_=R.length,ae=_>>>1;F<ae;){var me=2*(F+1)-1,Ne=R[me],Ie=me+1,V=R[Ie];if(0>a(Ne,P))Ie<_&&0>a(V,Ne)?(R[F]=V,R[Ie]=P,F=Ie):(R[F]=Ne,R[me]=P,F=me);else if(Ie<_&&0>a(V,P))R[F]=V,R[Ie]=P,F=Ie;else break e}}return w}function a(R,w){var P=R.sortIndex-w.sortIndex;return P!==0?P:R.id-w.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var o=Date,l=o.now();e.unstable_now=function(){return o.now()-l}}var c=[],d=[],h=1,u=null,m=3,E=!1,y=!1,S=!1,M=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,f=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(R){for(var w=r(d);w!==null;){if(w.callback===null)i(d);else if(w.startTime<=R)i(d),w.sortIndex=w.expirationTime,t(c,w);else break;w=r(d)}}function b(R){if(S=!1,x(R),!y)if(r(c)!==null)y=!0,C(v);else{var w=r(d);w!==null&&g(b,w.startTime-R)}}function v(R,w){y=!1,S&&(S=!1,p(T),T=-1),E=!0;var P=m;try{for(x(w),u=r(c);u!==null&&(!(u.expirationTime>w)||R&&!$());){var F=u.callback;if(typeof F=="function"){u.callback=null,m=u.priorityLevel;var _=F(u.expirationTime<=w);w=e.unstable_now(),typeof _=="function"?u.callback=_:u===r(c)&&i(c),x(w)}else i(c);u=r(c)}if(u!==null)var ae=!0;else{var me=r(d);me!==null&&g(b,me.startTime-w),ae=!1}return ae}finally{u=null,m=P,E=!1}}var N=!1,A=null,T=-1,D=5,I=-1;function $(){return!(e.unstable_now()-I<D)}function Z(){if(A!==null){var R=e.unstable_now();I=R;var w=!0;try{w=A(!0,R)}finally{w?J():(N=!1,A=null)}}else N=!1}var J;if(typeof f=="function")J=function(){f(Z)};else if(typeof MessageChannel<"u"){var ie=new MessageChannel,L=ie.port2;ie.port1.onmessage=Z,J=function(){L.postMessage(null)}}else J=function(){M(Z,0)};function C(R){A=R,N||(N=!0,J())}function g(R,w){T=M(function(){R(e.unstable_now())},w)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){y||E||(y=!0,C(v))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return r(c)},e.unstable_next=function(R){switch(m){case 1:case 2:case 3:var w=3;break;default:w=m}var P=m;m=w;try{return R()}finally{m=P}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,w){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var P=m;m=R;try{return w()}finally{m=P}},e.unstable_scheduleCallback=function(R,w,P){var F=e.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?F+P:F):P=F,R){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=P+_,R={id:h++,callback:w,priorityLevel:R,startTime:P,expirationTime:_,sortIndex:-1},P>F?(R.sortIndex=P,t(d,R),r(c)===null&&R===r(d)&&(S?(p(T),T=-1):S=!0,g(b,P-F))):(R.sortIndex=_,t(c,R),y||E||(y=!0,C(v))),R},e.unstable_shouldYield=$,e.unstable_wrapCallback=function(R){var w=m;return function(){var P=m;m=w;try{return R.apply(this,arguments)}finally{m=P}}}})(jh);bh.exports=jh;var Qm=bh.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zm=j,nt=Qm;function O(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ah=new Set,mi={};function Yn(e,t){br(e,t),br(e+"Capture",t)}function br(e,t){for(mi[e]=t,e=0;e<t.length;e++)Ah.add(t[e])}var _t=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Co=Object.prototype.hasOwnProperty,Jm=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Zc={},Jc={};function eg(e){return Co.call(Jc,e)?!0:Co.call(Zc,e)?!1:Jm.test(e)?Jc[e]=!0:(Zc[e]=!0,!1)}function tg(e,t,r,i){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return i?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ng(e,t,r,i){if(t===null||typeof t>"u"||tg(e,t,r,i))return!0;if(i)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ue(e,t,r,i,a,s,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=i,this.attributeNamespace=a,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=s,this.removeEmptyString=o}var Se={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Se[e]=new Ue(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Se[t]=new Ue(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Se[e]=new Ue(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Se[e]=new Ue(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Se[e]=new Ue(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Se[e]=new Ue(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Se[e]=new Ue(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Se[e]=new Ue(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Se[e]=new Ue(e,5,!1,e.toLowerCase(),null,!1,!1)});var Fl=/[\-:]([a-z])/g;function Ul(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Fl,Ul);Se[t]=new Ue(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Fl,Ul);Se[t]=new Ue(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Fl,Ul);Se[t]=new Ue(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Se[e]=new Ue(e,1,!1,e.toLowerCase(),null,!1,!1)});Se.xlinkHref=new Ue("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Se[e]=new Ue(e,1,!1,e.toLowerCase(),null,!0,!0)});function _l(e,t,r,i){var a=Se.hasOwnProperty(t)?Se[t]:null;(a!==null?a.type!==0:i||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(ng(t,r,a,i)&&(r=null),i||a===null?eg(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):a.mustUseProperty?e[a.propertyName]=r===null?a.type===3?!1:"":r:(t=a.attributeName,i=a.attributeNamespace,r===null?e.removeAttribute(t):(a=a.type,r=a===3||a===4&&r===!0?"":""+r,i?e.setAttributeNS(i,t,r):e.setAttribute(t,r))))}var Vt=Zm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Xi=Symbol.for("react.element"),tr=Symbol.for("react.portal"),nr=Symbol.for("react.fragment"),Wl=Symbol.for("react.strict_mode"),Ro=Symbol.for("react.profiler"),kh=Symbol.for("react.provider"),Eh=Symbol.for("react.context"),Hl=Symbol.for("react.forward_ref"),Mo=Symbol.for("react.suspense"),To=Symbol.for("react.suspense_list"),$l=Symbol.for("react.memo"),Qt=Symbol.for("react.lazy"),Sh=Symbol.for("react.offscreen"),ed=Symbol.iterator;function _r(e){return e===null||typeof e!="object"?null:(e=ed&&e[ed]||e["@@iterator"],typeof e=="function"?e:null)}var ce=Object.assign,Is;function ei(e){if(Is===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);Is=t&&t[1]||""}return`
`+Is+e}var Bs=!1;function Ds(e,t){if(!e||Bs)return"";Bs=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var i=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){i=d}e.call(t.prototype)}else{try{throw Error()}catch(d){i=d}e()}}catch(d){if(d&&i&&typeof d.stack=="string"){for(var a=d.stack.split(`
`),s=i.stack.split(`
`),o=a.length-1,l=s.length-1;1<=o&&0<=l&&a[o]!==s[l];)l--;for(;1<=o&&0<=l;o--,l--)if(a[o]!==s[l]){if(o!==1||l!==1)do if(o--,l--,0>l||a[o]!==s[l]){var c=`
`+a[o].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=o&&0<=l);break}}}finally{Bs=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?ei(e):""}function rg(e){switch(e.tag){case 5:return ei(e.type);case 16:return ei("Lazy");case 13:return ei("Suspense");case 19:return ei("SuspenseList");case 0:case 2:case 15:return e=Ds(e.type,!1),e;case 11:return e=Ds(e.type.render,!1),e;case 1:return e=Ds(e.type,!0),e;default:return""}}function Po(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case nr:return"Fragment";case tr:return"Portal";case Ro:return"Profiler";case Wl:return"StrictMode";case Mo:return"Suspense";case To:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Eh:return(e.displayName||"Context")+".Consumer";case kh:return(e._context.displayName||"Context")+".Provider";case Hl:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $l:return t=e.displayName||null,t!==null?t:Po(e.type)||"Memo";case Qt:t=e._payload,e=e._init;try{return Po(e(t))}catch{}}return null}function ig(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Po(t);case 8:return t===Wl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function mn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Nh(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ag(e){var t=Nh(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var a=r.get,s=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Qi(e){e._valueTracker||(e._valueTracker=ag(e))}function Ch(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),i="";return e&&(i=Nh(e)?e.checked?"true":"false":e.value),e=i,e!==r?(t.setValue(e),!0):!1}function Ba(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Oo(e,t){var r=t.checked;return ce({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function td(e,t){var r=t.defaultValue==null?"":t.defaultValue,i=t.checked!=null?t.checked:t.defaultChecked;r=mn(t.value!=null?t.value:r),e._wrapperState={initialChecked:i,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Rh(e,t){t=t.checked,t!=null&&_l(e,"checked",t,!1)}function Lo(e,t){Rh(e,t);var r=mn(t.value),i=t.type;if(r!=null)i==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(i==="submit"||i==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?zo(e,t.type,r):t.hasOwnProperty("defaultValue")&&zo(e,t.type,mn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function nd(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var i=t.type;if(!(i!=="submit"&&i!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function zo(e,t,r){(t!=="number"||Ba(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var ti=Array.isArray;function fr(e,t,r,i){if(e=e.options,t){t={};for(var a=0;a<r.length;a++)t["$"+r[a]]=!0;for(r=0;r<e.length;r++)a=t.hasOwnProperty("$"+e[r].value),e[r].selected!==a&&(e[r].selected=a),a&&i&&(e[r].defaultSelected=!0)}else{for(r=""+mn(r),t=null,a=0;a<e.length;a++){if(e[a].value===r){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Io(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(O(91));return ce({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function rd(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(O(92));if(ti(r)){if(1<r.length)throw Error(O(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:mn(r)}}function Mh(e,t){var r=mn(t.value),i=mn(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),i!=null&&(e.defaultValue=""+i)}function id(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Th(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Th(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Zi,Ph=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,i,a){MSApp.execUnsafeLocalFunction(function(){return e(t,r,i,a)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Zi=Zi||document.createElement("div"),Zi.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Zi.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function gi(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var ai={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},sg=["Webkit","ms","Moz","O"];Object.keys(ai).forEach(function(e){sg.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ai[t]=ai[e]})});function Oh(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||ai.hasOwnProperty(e)&&ai[e]?(""+t).trim():t+"px"}function Lh(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var i=r.indexOf("--")===0,a=Oh(r,t[r],i);r==="float"&&(r="cssFloat"),i?e.setProperty(r,a):e[r]=a}}var og=ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Do(e,t){if(t){if(og[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(O(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(O(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(O(61))}if(t.style!=null&&typeof t.style!="object")throw Error(O(62))}}function Fo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Uo=null;function Vl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _o=null,mr=null,gr=null;function ad(e){if(e=_i(e)){if(typeof _o!="function")throw Error(O(280));var t=e.stateNode;t&&(t=xs(t),_o(e.stateNode,e.type,t))}}function zh(e){mr?gr?gr.push(e):gr=[e]:mr=e}function Ih(){if(mr){var e=mr,t=gr;if(gr=mr=null,ad(e),t)for(e=0;e<t.length;e++)ad(t[e])}}function Bh(e,t){return e(t)}function Dh(){}var Fs=!1;function Fh(e,t,r){if(Fs)return e(t,r);Fs=!0;try{return Bh(e,t,r)}finally{Fs=!1,(mr!==null||gr!==null)&&(Dh(),Ih())}}function xi(e,t){var r=e.stateNode;if(r===null)return null;var i=xs(r);if(i===null)return null;r=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(O(231,t,typeof r));return r}var Wo=!1;if(_t)try{var Wr={};Object.defineProperty(Wr,"passive",{get:function(){Wo=!0}}),window.addEventListener("test",Wr,Wr),window.removeEventListener("test",Wr,Wr)}catch{Wo=!1}function lg(e,t,r,i,a,s,o,l,c){var d=Array.prototype.slice.call(arguments,3);try{t.apply(r,d)}catch(h){this.onError(h)}}var si=!1,Da=null,Fa=!1,Ho=null,cg={onError:function(e){si=!0,Da=e}};function dg(e,t,r,i,a,s,o,l,c){si=!1,Da=null,lg.apply(cg,arguments)}function ug(e,t,r,i,a,s,o,l,c){if(dg.apply(this,arguments),si){if(si){var d=Da;si=!1,Da=null}else throw Error(O(198));Fa||(Fa=!0,Ho=d)}}function Kn(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function Uh(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function sd(e){if(Kn(e)!==e)throw Error(O(188))}function hg(e){var t=e.alternate;if(!t){if(t=Kn(e),t===null)throw Error(O(188));return t!==e?null:e}for(var r=e,i=t;;){var a=r.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){r=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===r)return sd(a),e;if(s===i)return sd(a),t;s=s.sibling}throw Error(O(188))}if(r.return!==i.return)r=a,i=s;else{for(var o=!1,l=a.child;l;){if(l===r){o=!0,r=a,i=s;break}if(l===i){o=!0,i=a,r=s;break}l=l.sibling}if(!o){for(l=s.child;l;){if(l===r){o=!0,r=s,i=a;break}if(l===i){o=!0,i=s,r=a;break}l=l.sibling}if(!o)throw Error(O(189))}}if(r.alternate!==i)throw Error(O(190))}if(r.tag!==3)throw Error(O(188));return r.stateNode.current===r?e:t}function _h(e){return e=hg(e),e!==null?Wh(e):null}function Wh(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Wh(e);if(t!==null)return t;e=e.sibling}return null}var Hh=nt.unstable_scheduleCallback,od=nt.unstable_cancelCallback,pg=nt.unstable_shouldYield,fg=nt.unstable_requestPaint,he=nt.unstable_now,mg=nt.unstable_getCurrentPriorityLevel,Gl=nt.unstable_ImmediatePriority,$h=nt.unstable_UserBlockingPriority,Ua=nt.unstable_NormalPriority,gg=nt.unstable_LowPriority,Vh=nt.unstable_IdlePriority,ps=null,Rt=null;function xg(e){if(Rt&&typeof Rt.onCommitFiberRoot=="function")try{Rt.onCommitFiberRoot(ps,e,void 0,(e.current.flags&128)===128)}catch{}}var bt=Math.clz32?Math.clz32:vg,yg=Math.log,wg=Math.LN2;function vg(e){return e>>>=0,e===0?32:31-(yg(e)/wg|0)|0}var Ji=64,ea=4194304;function ni(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function _a(e,t){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,s=e.pingedLanes,o=r&268435455;if(o!==0){var l=o&~a;l!==0?i=ni(l):(s&=o,s!==0&&(i=ni(s)))}else o=r&~a,o!==0?i=ni(o):s!==0&&(i=ni(s));if(i===0)return 0;if(t!==0&&t!==i&&!(t&a)&&(a=i&-i,s=t&-t,a>=s||a===16&&(s&4194240)!==0))return t;if(i&4&&(i|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=i;0<t;)r=31-bt(t),a=1<<r,i|=e[r],t&=~a;return i}function bg(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jg(e,t){for(var r=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,s=e.pendingLanes;0<s;){var o=31-bt(s),l=1<<o,c=a[o];c===-1?(!(l&r)||l&i)&&(a[o]=bg(l,t)):c<=t&&(e.expiredLanes|=l),s&=~l}}function $o(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Gh(){var e=Ji;return Ji<<=1,!(Ji&4194240)&&(Ji=64),e}function Us(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function Fi(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-bt(t),e[t]=r}function Ag(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var i=e.eventTimes;for(e=e.expirationTimes;0<r;){var a=31-bt(r),s=1<<a;t[a]=0,i[a]=-1,e[a]=-1,r&=~s}}function ql(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var i=31-bt(r),a=1<<i;a&t|e[i]&t&&(e[i]|=t),r&=~a}}var X=0;function qh(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Yh,Yl,Kh,Xh,Qh,Vo=!1,ta=[],sn=null,on=null,ln=null,yi=new Map,wi=new Map,Jt=[],kg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ld(e,t){switch(e){case"focusin":case"focusout":sn=null;break;case"dragenter":case"dragleave":on=null;break;case"mouseover":case"mouseout":ln=null;break;case"pointerover":case"pointerout":yi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":wi.delete(t.pointerId)}}function Hr(e,t,r,i,a,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:r,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},t!==null&&(t=_i(t),t!==null&&Yl(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Eg(e,t,r,i,a){switch(t){case"focusin":return sn=Hr(sn,e,t,r,i,a),!0;case"dragenter":return on=Hr(on,e,t,r,i,a),!0;case"mouseover":return ln=Hr(ln,e,t,r,i,a),!0;case"pointerover":var s=a.pointerId;return yi.set(s,Hr(yi.get(s)||null,e,t,r,i,a)),!0;case"gotpointercapture":return s=a.pointerId,wi.set(s,Hr(wi.get(s)||null,e,t,r,i,a)),!0}return!1}function Zh(e){var t=Tn(e.target);if(t!==null){var r=Kn(t);if(r!==null){if(t=r.tag,t===13){if(t=Uh(r),t!==null){e.blockedOn=t,Qh(e.priority,function(){Kh(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Aa(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=Go(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var i=new r.constructor(r.type,r);Uo=i,r.target.dispatchEvent(i),Uo=null}else return t=_i(r),t!==null&&Yl(t),e.blockedOn=r,!1;t.shift()}return!0}function cd(e,t,r){Aa(e)&&r.delete(t)}function Sg(){Vo=!1,sn!==null&&Aa(sn)&&(sn=null),on!==null&&Aa(on)&&(on=null),ln!==null&&Aa(ln)&&(ln=null),yi.forEach(cd),wi.forEach(cd)}function $r(e,t){e.blockedOn===t&&(e.blockedOn=null,Vo||(Vo=!0,nt.unstable_scheduleCallback(nt.unstable_NormalPriority,Sg)))}function vi(e){function t(a){return $r(a,e)}if(0<ta.length){$r(ta[0],e);for(var r=1;r<ta.length;r++){var i=ta[r];i.blockedOn===e&&(i.blockedOn=null)}}for(sn!==null&&$r(sn,e),on!==null&&$r(on,e),ln!==null&&$r(ln,e),yi.forEach(t),wi.forEach(t),r=0;r<Jt.length;r++)i=Jt[r],i.blockedOn===e&&(i.blockedOn=null);for(;0<Jt.length&&(r=Jt[0],r.blockedOn===null);)Zh(r),r.blockedOn===null&&Jt.shift()}var xr=Vt.ReactCurrentBatchConfig,Wa=!0;function Ng(e,t,r,i){var a=X,s=xr.transition;xr.transition=null;try{X=1,Kl(e,t,r,i)}finally{X=a,xr.transition=s}}function Cg(e,t,r,i){var a=X,s=xr.transition;xr.transition=null;try{X=4,Kl(e,t,r,i)}finally{X=a,xr.transition=s}}function Kl(e,t,r,i){if(Wa){var a=Go(e,t,r,i);if(a===null)Xs(e,t,i,Ha,r),ld(e,i);else if(Eg(a,e,t,r,i))i.stopPropagation();else if(ld(e,i),t&4&&-1<kg.indexOf(e)){for(;a!==null;){var s=_i(a);if(s!==null&&Yh(s),s=Go(e,t,r,i),s===null&&Xs(e,t,i,Ha,r),s===a)break;a=s}a!==null&&i.stopPropagation()}else Xs(e,t,i,null,r)}}var Ha=null;function Go(e,t,r,i){if(Ha=null,e=Vl(i),e=Tn(e),e!==null)if(t=Kn(e),t===null)e=null;else if(r=t.tag,r===13){if(e=Uh(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Ha=e,null}function Jh(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(mg()){case Gl:return 1;case $h:return 4;case Ua:case gg:return 16;case Vh:return 536870912;default:return 16}default:return 16}}var tn=null,Xl=null,ka=null;function ep(){if(ka)return ka;var e,t=Xl,r=t.length,i,a="value"in tn?tn.value:tn.textContent,s=a.length;for(e=0;e<r&&t[e]===a[e];e++);var o=r-e;for(i=1;i<=o&&t[r-i]===a[s-i];i++);return ka=a.slice(e,1<i?1-i:void 0)}function Ea(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function na(){return!0}function dd(){return!1}function it(e){function t(r,i,a,s,o){this._reactName=r,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(r=e[l],this[l]=r?r(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?na:dd,this.isPropagationStopped=dd,this}return ce(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=na)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=na)},persist:function(){},isPersistent:na}),t}var Pr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ql=it(Pr),Ui=ce({},Pr,{view:0,detail:0}),Rg=it(Ui),_s,Ws,Vr,fs=ce({},Ui,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Vr&&(Vr&&e.type==="mousemove"?(_s=e.screenX-Vr.screenX,Ws=e.screenY-Vr.screenY):Ws=_s=0,Vr=e),_s)},movementY:function(e){return"movementY"in e?e.movementY:Ws}}),ud=it(fs),Mg=ce({},fs,{dataTransfer:0}),Tg=it(Mg),Pg=ce({},Ui,{relatedTarget:0}),Hs=it(Pg),Og=ce({},Pr,{animationName:0,elapsedTime:0,pseudoElement:0}),Lg=it(Og),zg=ce({},Pr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ig=it(zg),Bg=ce({},Pr,{data:0}),hd=it(Bg),Dg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Fg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ug={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _g(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ug[e])?!!t[e]:!1}function Zl(){return _g}var Wg=ce({},Ui,{key:function(e){if(e.key){var t=Dg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ea(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Fg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zl,charCode:function(e){return e.type==="keypress"?Ea(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ea(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Hg=it(Wg),$g=ce({},fs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pd=it($g),Vg=ce({},Ui,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zl}),Gg=it(Vg),qg=ce({},Pr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yg=it(qg),Kg=ce({},fs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Xg=it(Kg),Qg=[9,13,27,32],Jl=_t&&"CompositionEvent"in window,oi=null;_t&&"documentMode"in document&&(oi=document.documentMode);var Zg=_t&&"TextEvent"in window&&!oi,tp=_t&&(!Jl||oi&&8<oi&&11>=oi),fd=" ",md=!1;function np(e,t){switch(e){case"keyup":return Qg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var rr=!1;function Jg(e,t){switch(e){case"compositionend":return rp(t);case"keypress":return t.which!==32?null:(md=!0,fd);case"textInput":return e=t.data,e===fd&&md?null:e;default:return null}}function ex(e,t){if(rr)return e==="compositionend"||!Jl&&np(e,t)?(e=ep(),ka=Xl=tn=null,rr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return tp&&t.locale!=="ko"?null:t.data;default:return null}}var tx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!tx[e.type]:t==="textarea"}function ip(e,t,r,i){zh(i),t=$a(t,"onChange"),0<t.length&&(r=new Ql("onChange","change",null,r,i),e.push({event:r,listeners:t}))}var li=null,bi=null;function nx(e){mp(e,0)}function ms(e){var t=sr(e);if(Ch(t))return e}function rx(e,t){if(e==="change")return t}var ap=!1;if(_t){var $s;if(_t){var Vs="oninput"in document;if(!Vs){var xd=document.createElement("div");xd.setAttribute("oninput","return;"),Vs=typeof xd.oninput=="function"}$s=Vs}else $s=!1;ap=$s&&(!document.documentMode||9<document.documentMode)}function yd(){li&&(li.detachEvent("onpropertychange",sp),bi=li=null)}function sp(e){if(e.propertyName==="value"&&ms(bi)){var t=[];ip(t,bi,e,Vl(e)),Fh(nx,t)}}function ix(e,t,r){e==="focusin"?(yd(),li=t,bi=r,li.attachEvent("onpropertychange",sp)):e==="focusout"&&yd()}function ax(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ms(bi)}function sx(e,t){if(e==="click")return ms(t)}function ox(e,t){if(e==="input"||e==="change")return ms(t)}function lx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var At=typeof Object.is=="function"?Object.is:lx;function ji(e,t){if(At(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(i=0;i<r.length;i++){var a=r[i];if(!Co.call(t,a)||!At(e[a],t[a]))return!1}return!0}function wd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vd(e,t){var r=wd(e);e=0;for(var i;r;){if(r.nodeType===3){if(i=e+r.textContent.length,e<=t&&i>=t)return{node:r,offset:t-e};e=i}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=wd(r)}}function op(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?op(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function lp(){for(var e=window,t=Ba();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Ba(e.document)}return t}function ec(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function cx(e){var t=lp(),r=e.focusedElem,i=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&op(r.ownerDocument.documentElement,r)){if(i!==null&&ec(r)){if(t=i.start,e=i.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=r.textContent.length,s=Math.min(i.start,a);i=i.end===void 0?s:Math.min(i.end,a),!e.extend&&s>i&&(a=i,i=s,s=a),a=vd(r,s);var o=vd(r,i);a&&o&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),s>i?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var dx=_t&&"documentMode"in document&&11>=document.documentMode,ir=null,qo=null,ci=null,Yo=!1;function bd(e,t,r){var i=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Yo||ir==null||ir!==Ba(i)||(i=ir,"selectionStart"in i&&ec(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ci&&ji(ci,i)||(ci=i,i=$a(qo,"onSelect"),0<i.length&&(t=new Ql("onSelect","select",null,t,r),e.push({event:t,listeners:i}),t.target=ir)))}function ra(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var ar={animationend:ra("Animation","AnimationEnd"),animationiteration:ra("Animation","AnimationIteration"),animationstart:ra("Animation","AnimationStart"),transitionend:ra("Transition","TransitionEnd")},Gs={},cp={};_t&&(cp=document.createElement("div").style,"AnimationEvent"in window||(delete ar.animationend.animation,delete ar.animationiteration.animation,delete ar.animationstart.animation),"TransitionEvent"in window||delete ar.transitionend.transition);function gs(e){if(Gs[e])return Gs[e];if(!ar[e])return e;var t=ar[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in cp)return Gs[e]=t[r];return e}var dp=gs("animationend"),up=gs("animationiteration"),hp=gs("animationstart"),pp=gs("transitionend"),fp=new Map,jd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function yn(e,t){fp.set(e,t),Yn(t,[e])}for(var qs=0;qs<jd.length;qs++){var Ys=jd[qs],ux=Ys.toLowerCase(),hx=Ys[0].toUpperCase()+Ys.slice(1);yn(ux,"on"+hx)}yn(dp,"onAnimationEnd");yn(up,"onAnimationIteration");yn(hp,"onAnimationStart");yn("dblclick","onDoubleClick");yn("focusin","onFocus");yn("focusout","onBlur");yn(pp,"onTransitionEnd");br("onMouseEnter",["mouseout","mouseover"]);br("onMouseLeave",["mouseout","mouseover"]);br("onPointerEnter",["pointerout","pointerover"]);br("onPointerLeave",["pointerout","pointerover"]);Yn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Yn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Yn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Yn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Yn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Yn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ri="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),px=new Set("cancel close invalid load scroll toggle".split(" ").concat(ri));function Ad(e,t,r){var i=e.type||"unknown-event";e.currentTarget=r,ug(i,t,void 0,e),e.currentTarget=null}function mp(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var i=e[r],a=i.event;i=i.listeners;e:{var s=void 0;if(t)for(var o=i.length-1;0<=o;o--){var l=i[o],c=l.instance,d=l.currentTarget;if(l=l.listener,c!==s&&a.isPropagationStopped())break e;Ad(a,l,d),s=c}else for(o=0;o<i.length;o++){if(l=i[o],c=l.instance,d=l.currentTarget,l=l.listener,c!==s&&a.isPropagationStopped())break e;Ad(a,l,d),s=c}}}if(Fa)throw e=Ho,Fa=!1,Ho=null,e}function ne(e,t){var r=t[Jo];r===void 0&&(r=t[Jo]=new Set);var i=e+"__bubble";r.has(i)||(gp(t,e,2,!1),r.add(i))}function Ks(e,t,r){var i=0;t&&(i|=4),gp(r,e,i,t)}var ia="_reactListening"+Math.random().toString(36).slice(2);function Ai(e){if(!e[ia]){e[ia]=!0,Ah.forEach(function(r){r!=="selectionchange"&&(px.has(r)||Ks(r,!1,e),Ks(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ia]||(t[ia]=!0,Ks("selectionchange",!1,t))}}function gp(e,t,r,i){switch(Jh(t)){case 1:var a=Ng;break;case 4:a=Cg;break;default:a=Kl}r=a.bind(null,t,r,e),a=void 0,!Wo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,r,{capture:!0,passive:a}):e.addEventListener(t,r,!0):a!==void 0?e.addEventListener(t,r,{passive:a}):e.addEventListener(t,r,!1)}function Xs(e,t,r,i,a){var s=i;if(!(t&1)&&!(t&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var l=i.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===a||c.nodeType===8&&c.parentNode===a))return;o=o.return}for(;l!==null;){if(o=Tn(l),o===null)return;if(c=o.tag,c===5||c===6){i=s=o;continue e}l=l.parentNode}}i=i.return}Fh(function(){var d=s,h=Vl(r),u=[];e:{var m=fp.get(e);if(m!==void 0){var E=Ql,y=e;switch(e){case"keypress":if(Ea(r)===0)break e;case"keydown":case"keyup":E=Hg;break;case"focusin":y="focus",E=Hs;break;case"focusout":y="blur",E=Hs;break;case"beforeblur":case"afterblur":E=Hs;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":E=ud;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":E=Tg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":E=Gg;break;case dp:case up:case hp:E=Lg;break;case pp:E=Yg;break;case"scroll":E=Rg;break;case"wheel":E=Xg;break;case"copy":case"cut":case"paste":E=Ig;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":E=pd}var S=(t&4)!==0,M=!S&&e==="scroll",p=S?m!==null?m+"Capture":null:m;S=[];for(var f=d,x;f!==null;){x=f;var b=x.stateNode;if(x.tag===5&&b!==null&&(x=b,p!==null&&(b=xi(f,p),b!=null&&S.push(ki(f,b,x)))),M)break;f=f.return}0<S.length&&(m=new E(m,y,null,r,h),u.push({event:m,listeners:S}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",E=e==="mouseout"||e==="pointerout",m&&r!==Uo&&(y=r.relatedTarget||r.fromElement)&&(Tn(y)||y[Wt]))break e;if((E||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,E?(y=r.relatedTarget||r.toElement,E=d,y=y?Tn(y):null,y!==null&&(M=Kn(y),y!==M||y.tag!==5&&y.tag!==6)&&(y=null)):(E=null,y=d),E!==y)){if(S=ud,b="onMouseLeave",p="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(S=pd,b="onPointerLeave",p="onPointerEnter",f="pointer"),M=E==null?m:sr(E),x=y==null?m:sr(y),m=new S(b,f+"leave",E,r,h),m.target=M,m.relatedTarget=x,b=null,Tn(h)===d&&(S=new S(p,f+"enter",y,r,h),S.target=x,S.relatedTarget=M,b=S),M=b,E&&y)t:{for(S=E,p=y,f=0,x=S;x;x=Zn(x))f++;for(x=0,b=p;b;b=Zn(b))x++;for(;0<f-x;)S=Zn(S),f--;for(;0<x-f;)p=Zn(p),x--;for(;f--;){if(S===p||p!==null&&S===p.alternate)break t;S=Zn(S),p=Zn(p)}S=null}else S=null;E!==null&&kd(u,m,E,S,!1),y!==null&&M!==null&&kd(u,M,y,S,!0)}}e:{if(m=d?sr(d):window,E=m.nodeName&&m.nodeName.toLowerCase(),E==="select"||E==="input"&&m.type==="file")var v=rx;else if(gd(m))if(ap)v=ox;else{v=ax;var N=ix}else(E=m.nodeName)&&E.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(v=sx);if(v&&(v=v(e,d))){ip(u,v,r,h);break e}N&&N(e,m,d),e==="focusout"&&(N=m._wrapperState)&&N.controlled&&m.type==="number"&&zo(m,"number",m.value)}switch(N=d?sr(d):window,e){case"focusin":(gd(N)||N.contentEditable==="true")&&(ir=N,qo=d,ci=null);break;case"focusout":ci=qo=ir=null;break;case"mousedown":Yo=!0;break;case"contextmenu":case"mouseup":case"dragend":Yo=!1,bd(u,r,h);break;case"selectionchange":if(dx)break;case"keydown":case"keyup":bd(u,r,h)}var A;if(Jl)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else rr?np(e,r)&&(T="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(T="onCompositionStart");T&&(tp&&r.locale!=="ko"&&(rr||T!=="onCompositionStart"?T==="onCompositionEnd"&&rr&&(A=ep()):(tn=h,Xl="value"in tn?tn.value:tn.textContent,rr=!0)),N=$a(d,T),0<N.length&&(T=new hd(T,e,null,r,h),u.push({event:T,listeners:N}),A?T.data=A:(A=rp(r),A!==null&&(T.data=A)))),(A=Zg?Jg(e,r):ex(e,r))&&(d=$a(d,"onBeforeInput"),0<d.length&&(h=new hd("onBeforeInput","beforeinput",null,r,h),u.push({event:h,listeners:d}),h.data=A))}mp(u,t)})}function ki(e,t,r){return{instance:e,listener:t,currentTarget:r}}function $a(e,t){for(var r=t+"Capture",i=[];e!==null;){var a=e,s=a.stateNode;a.tag===5&&s!==null&&(a=s,s=xi(e,r),s!=null&&i.unshift(ki(e,s,a)),s=xi(e,t),s!=null&&i.push(ki(e,s,a))),e=e.return}return i}function Zn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function kd(e,t,r,i,a){for(var s=t._reactName,o=[];r!==null&&r!==i;){var l=r,c=l.alternate,d=l.stateNode;if(c!==null&&c===i)break;l.tag===5&&d!==null&&(l=d,a?(c=xi(r,s),c!=null&&o.unshift(ki(r,c,l))):a||(c=xi(r,s),c!=null&&o.push(ki(r,c,l)))),r=r.return}o.length!==0&&e.push({event:t,listeners:o})}var fx=/\r\n?/g,mx=/\u0000|\uFFFD/g;function Ed(e){return(typeof e=="string"?e:""+e).replace(fx,`
`).replace(mx,"")}function aa(e,t,r){if(t=Ed(t),Ed(e)!==t&&r)throw Error(O(425))}function Va(){}var Ko=null,Xo=null;function Qo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Zo=typeof setTimeout=="function"?setTimeout:void 0,gx=typeof clearTimeout=="function"?clearTimeout:void 0,Sd=typeof Promise=="function"?Promise:void 0,xx=typeof queueMicrotask=="function"?queueMicrotask:typeof Sd<"u"?function(e){return Sd.resolve(null).then(e).catch(yx)}:Zo;function yx(e){setTimeout(function(){throw e})}function Qs(e,t){var r=t,i=0;do{var a=r.nextSibling;if(e.removeChild(r),a&&a.nodeType===8)if(r=a.data,r==="/$"){if(i===0){e.removeChild(a),vi(t);return}i--}else r!=="$"&&r!=="$?"&&r!=="$!"||i++;r=a}while(r);vi(t)}function cn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Nd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var Or=Math.random().toString(36).slice(2),Ct="__reactFiber$"+Or,Ei="__reactProps$"+Or,Wt="__reactContainer$"+Or,Jo="__reactEvents$"+Or,wx="__reactListeners$"+Or,vx="__reactHandles$"+Or;function Tn(e){var t=e[Ct];if(t)return t;for(var r=e.parentNode;r;){if(t=r[Wt]||r[Ct]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=Nd(e);e!==null;){if(r=e[Ct])return r;e=Nd(e)}return t}e=r,r=e.parentNode}return null}function _i(e){return e=e[Ct]||e[Wt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function sr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(O(33))}function xs(e){return e[Ei]||null}var el=[],or=-1;function wn(e){return{current:e}}function re(e){0>or||(e.current=el[or],el[or]=null,or--)}function te(e,t){or++,el[or]=e.current,e.current=t}var gn={},ze=wn(gn),Ge=wn(!1),Fn=gn;function jr(e,t){var r=e.type.contextTypes;if(!r)return gn;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===t)return i.__reactInternalMemoizedMaskedChildContext;var a={},s;for(s in r)a[s]=t[s];return i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function qe(e){return e=e.childContextTypes,e!=null}function Ga(){re(Ge),re(ze)}function Cd(e,t,r){if(ze.current!==gn)throw Error(O(168));te(ze,t),te(Ge,r)}function xp(e,t,r){var i=e.stateNode;if(t=t.childContextTypes,typeof i.getChildContext!="function")return r;i=i.getChildContext();for(var a in i)if(!(a in t))throw Error(O(108,ig(e)||"Unknown",a));return ce({},r,i)}function qa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||gn,Fn=ze.current,te(ze,e),te(Ge,Ge.current),!0}function Rd(e,t,r){var i=e.stateNode;if(!i)throw Error(O(169));r?(e=xp(e,t,Fn),i.__reactInternalMemoizedMergedChildContext=e,re(Ge),re(ze),te(ze,e)):re(Ge),te(Ge,r)}var It=null,ys=!1,Zs=!1;function yp(e){It===null?It=[e]:It.push(e)}function bx(e){ys=!0,yp(e)}function vn(){if(!Zs&&It!==null){Zs=!0;var e=0,t=X;try{var r=It;for(X=1;e<r.length;e++){var i=r[e];do i=i(!0);while(i!==null)}It=null,ys=!1}catch(a){throw It!==null&&(It=It.slice(e+1)),Hh(Gl,vn),a}finally{X=t,Zs=!1}}return null}var lr=[],cr=0,Ya=null,Ka=0,st=[],ot=0,Un=null,Bt=1,Dt="";function Rn(e,t){lr[cr++]=Ka,lr[cr++]=Ya,Ya=e,Ka=t}function wp(e,t,r){st[ot++]=Bt,st[ot++]=Dt,st[ot++]=Un,Un=e;var i=Bt;e=Dt;var a=32-bt(i)-1;i&=~(1<<a),r+=1;var s=32-bt(t)+a;if(30<s){var o=a-a%5;s=(i&(1<<o)-1).toString(32),i>>=o,a-=o,Bt=1<<32-bt(t)+a|r<<a|i,Dt=s+e}else Bt=1<<s|r<<a|i,Dt=e}function tc(e){e.return!==null&&(Rn(e,1),wp(e,1,0))}function nc(e){for(;e===Ya;)Ya=lr[--cr],lr[cr]=null,Ka=lr[--cr],lr[cr]=null;for(;e===Un;)Un=st[--ot],st[ot]=null,Dt=st[--ot],st[ot]=null,Bt=st[--ot],st[ot]=null}var tt=null,et=null,se=!1,wt=null;function vp(e,t){var r=lt(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function Md(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,tt=e,et=cn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,tt=e,et=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=Un!==null?{id:Bt,overflow:Dt}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=lt(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,tt=e,et=null,!0):!1;default:return!1}}function tl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function nl(e){if(se){var t=et;if(t){var r=t;if(!Md(e,t)){if(tl(e))throw Error(O(418));t=cn(r.nextSibling);var i=tt;t&&Md(e,t)?vp(i,r):(e.flags=e.flags&-4097|2,se=!1,tt=e)}}else{if(tl(e))throw Error(O(418));e.flags=e.flags&-4097|2,se=!1,tt=e}}}function Td(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;tt=e}function sa(e){if(e!==tt)return!1;if(!se)return Td(e),se=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Qo(e.type,e.memoizedProps)),t&&(t=et)){if(tl(e))throw bp(),Error(O(418));for(;t;)vp(e,t),t=cn(t.nextSibling)}if(Td(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(O(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){et=cn(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}et=null}}else et=tt?cn(e.stateNode.nextSibling):null;return!0}function bp(){for(var e=et;e;)e=cn(e.nextSibling)}function Ar(){et=tt=null,se=!1}function rc(e){wt===null?wt=[e]:wt.push(e)}var jx=Vt.ReactCurrentBatchConfig;function Gr(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(O(309));var i=r.stateNode}if(!i)throw Error(O(147,e));var a=i,s=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===s?t.ref:(t=function(o){var l=a.refs;o===null?delete l[s]:l[s]=o},t._stringRef=s,t)}if(typeof e!="string")throw Error(O(284));if(!r._owner)throw Error(O(290,e))}return e}function oa(e,t){throw e=Object.prototype.toString.call(t),Error(O(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Pd(e){var t=e._init;return t(e._payload)}function jp(e){function t(p,f){if(e){var x=p.deletions;x===null?(p.deletions=[f],p.flags|=16):x.push(f)}}function r(p,f){if(!e)return null;for(;f!==null;)t(p,f),f=f.sibling;return null}function i(p,f){for(p=new Map;f!==null;)f.key!==null?p.set(f.key,f):p.set(f.index,f),f=f.sibling;return p}function a(p,f){return p=pn(p,f),p.index=0,p.sibling=null,p}function s(p,f,x){return p.index=x,e?(x=p.alternate,x!==null?(x=x.index,x<f?(p.flags|=2,f):x):(p.flags|=2,f)):(p.flags|=1048576,f)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function l(p,f,x,b){return f===null||f.tag!==6?(f=ao(x,p.mode,b),f.return=p,f):(f=a(f,x),f.return=p,f)}function c(p,f,x,b){var v=x.type;return v===nr?h(p,f,x.props.children,b,x.key):f!==null&&(f.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===Qt&&Pd(v)===f.type)?(b=a(f,x.props),b.ref=Gr(p,f,x),b.return=p,b):(b=Pa(x.type,x.key,x.props,null,p.mode,b),b.ref=Gr(p,f,x),b.return=p,b)}function d(p,f,x,b){return f===null||f.tag!==4||f.stateNode.containerInfo!==x.containerInfo||f.stateNode.implementation!==x.implementation?(f=so(x,p.mode,b),f.return=p,f):(f=a(f,x.children||[]),f.return=p,f)}function h(p,f,x,b,v){return f===null||f.tag!==7?(f=Bn(x,p.mode,b,v),f.return=p,f):(f=a(f,x),f.return=p,f)}function u(p,f,x){if(typeof f=="string"&&f!==""||typeof f=="number")return f=ao(""+f,p.mode,x),f.return=p,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Xi:return x=Pa(f.type,f.key,f.props,null,p.mode,x),x.ref=Gr(p,null,f),x.return=p,x;case tr:return f=so(f,p.mode,x),f.return=p,f;case Qt:var b=f._init;return u(p,b(f._payload),x)}if(ti(f)||_r(f))return f=Bn(f,p.mode,x,null),f.return=p,f;oa(p,f)}return null}function m(p,f,x,b){var v=f!==null?f.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return v!==null?null:l(p,f,""+x,b);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Xi:return x.key===v?c(p,f,x,b):null;case tr:return x.key===v?d(p,f,x,b):null;case Qt:return v=x._init,m(p,f,v(x._payload),b)}if(ti(x)||_r(x))return v!==null?null:h(p,f,x,b,null);oa(p,x)}return null}function E(p,f,x,b,v){if(typeof b=="string"&&b!==""||typeof b=="number")return p=p.get(x)||null,l(f,p,""+b,v);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Xi:return p=p.get(b.key===null?x:b.key)||null,c(f,p,b,v);case tr:return p=p.get(b.key===null?x:b.key)||null,d(f,p,b,v);case Qt:var N=b._init;return E(p,f,x,N(b._payload),v)}if(ti(b)||_r(b))return p=p.get(x)||null,h(f,p,b,v,null);oa(f,b)}return null}function y(p,f,x,b){for(var v=null,N=null,A=f,T=f=0,D=null;A!==null&&T<x.length;T++){A.index>T?(D=A,A=null):D=A.sibling;var I=m(p,A,x[T],b);if(I===null){A===null&&(A=D);break}e&&A&&I.alternate===null&&t(p,A),f=s(I,f,T),N===null?v=I:N.sibling=I,N=I,A=D}if(T===x.length)return r(p,A),se&&Rn(p,T),v;if(A===null){for(;T<x.length;T++)A=u(p,x[T],b),A!==null&&(f=s(A,f,T),N===null?v=A:N.sibling=A,N=A);return se&&Rn(p,T),v}for(A=i(p,A);T<x.length;T++)D=E(A,p,T,x[T],b),D!==null&&(e&&D.alternate!==null&&A.delete(D.key===null?T:D.key),f=s(D,f,T),N===null?v=D:N.sibling=D,N=D);return e&&A.forEach(function($){return t(p,$)}),se&&Rn(p,T),v}function S(p,f,x,b){var v=_r(x);if(typeof v!="function")throw Error(O(150));if(x=v.call(x),x==null)throw Error(O(151));for(var N=v=null,A=f,T=f=0,D=null,I=x.next();A!==null&&!I.done;T++,I=x.next()){A.index>T?(D=A,A=null):D=A.sibling;var $=m(p,A,I.value,b);if($===null){A===null&&(A=D);break}e&&A&&$.alternate===null&&t(p,A),f=s($,f,T),N===null?v=$:N.sibling=$,N=$,A=D}if(I.done)return r(p,A),se&&Rn(p,T),v;if(A===null){for(;!I.done;T++,I=x.next())I=u(p,I.value,b),I!==null&&(f=s(I,f,T),N===null?v=I:N.sibling=I,N=I);return se&&Rn(p,T),v}for(A=i(p,A);!I.done;T++,I=x.next())I=E(A,p,T,I.value,b),I!==null&&(e&&I.alternate!==null&&A.delete(I.key===null?T:I.key),f=s(I,f,T),N===null?v=I:N.sibling=I,N=I);return e&&A.forEach(function(Z){return t(p,Z)}),se&&Rn(p,T),v}function M(p,f,x,b){if(typeof x=="object"&&x!==null&&x.type===nr&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Xi:e:{for(var v=x.key,N=f;N!==null;){if(N.key===v){if(v=x.type,v===nr){if(N.tag===7){r(p,N.sibling),f=a(N,x.props.children),f.return=p,p=f;break e}}else if(N.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===Qt&&Pd(v)===N.type){r(p,N.sibling),f=a(N,x.props),f.ref=Gr(p,N,x),f.return=p,p=f;break e}r(p,N);break}else t(p,N);N=N.sibling}x.type===nr?(f=Bn(x.props.children,p.mode,b,x.key),f.return=p,p=f):(b=Pa(x.type,x.key,x.props,null,p.mode,b),b.ref=Gr(p,f,x),b.return=p,p=b)}return o(p);case tr:e:{for(N=x.key;f!==null;){if(f.key===N)if(f.tag===4&&f.stateNode.containerInfo===x.containerInfo&&f.stateNode.implementation===x.implementation){r(p,f.sibling),f=a(f,x.children||[]),f.return=p,p=f;break e}else{r(p,f);break}else t(p,f);f=f.sibling}f=so(x,p.mode,b),f.return=p,p=f}return o(p);case Qt:return N=x._init,M(p,f,N(x._payload),b)}if(ti(x))return y(p,f,x,b);if(_r(x))return S(p,f,x,b);oa(p,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,f!==null&&f.tag===6?(r(p,f.sibling),f=a(f,x),f.return=p,p=f):(r(p,f),f=ao(x,p.mode,b),f.return=p,p=f),o(p)):r(p,f)}return M}var kr=jp(!0),Ap=jp(!1),Xa=wn(null),Qa=null,dr=null,ic=null;function ac(){ic=dr=Qa=null}function sc(e){var t=Xa.current;re(Xa),e._currentValue=t}function rl(e,t,r){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===r)break;e=e.return}}function yr(e,t){Qa=e,ic=dr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Ve=!0),e.firstContext=null)}function dt(e){var t=e._currentValue;if(ic!==e)if(e={context:e,memoizedValue:t,next:null},dr===null){if(Qa===null)throw Error(O(308));dr=e,Qa.dependencies={lanes:0,firstContext:e}}else dr=dr.next=e;return t}var Pn=null;function oc(e){Pn===null?Pn=[e]:Pn.push(e)}function kp(e,t,r,i){var a=t.interleaved;return a===null?(r.next=r,oc(t)):(r.next=a.next,a.next=r),t.interleaved=r,Ht(e,i)}function Ht(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Zt=!1;function lc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ep(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ft(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function dn(e,t,r){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,Y&2){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,Ht(e,r)}return a=i.interleaved,a===null?(t.next=t,oc(i)):(t.next=a.next,a.next=t),i.interleaved=t,Ht(e,r)}function Sa(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var i=t.lanes;i&=e.pendingLanes,r|=i,t.lanes=r,ql(e,r)}}function Od(e,t){var r=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,r===i)){var a=null,s=null;if(r=r.firstBaseUpdate,r!==null){do{var o={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};s===null?a=s=o:s=s.next=o,r=r.next}while(r!==null);s===null?a=s=t:s=s.next=t}else a=s=t;r={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,effects:i.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function Za(e,t,r,i){var a=e.updateQueue;Zt=!1;var s=a.firstBaseUpdate,o=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var c=l,d=c.next;c.next=null,o===null?s=d:o.next=d,o=c;var h=e.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==o&&(l===null?h.firstBaseUpdate=d:l.next=d,h.lastBaseUpdate=c))}if(s!==null){var u=a.baseState;o=0,h=d=c=null,l=s;do{var m=l.lane,E=l.eventTime;if((i&m)===m){h!==null&&(h=h.next={eventTime:E,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var y=e,S=l;switch(m=t,E=r,S.tag){case 1:if(y=S.payload,typeof y=="function"){u=y.call(E,u,m);break e}u=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=S.payload,m=typeof y=="function"?y.call(E,u,m):y,m==null)break e;u=ce({},u,m);break e;case 2:Zt=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,m=a.effects,m===null?a.effects=[l]:m.push(l))}else E={eventTime:E,lane:m,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(d=h=E,c=u):h=h.next=E,o|=m;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;m=l,l=m.next,m.next=null,a.lastBaseUpdate=m,a.shared.pending=null}}while(!0);if(h===null&&(c=u),a.baseState=c,a.firstBaseUpdate=d,a.lastBaseUpdate=h,t=a.shared.interleaved,t!==null){a=t;do o|=a.lane,a=a.next;while(a!==t)}else s===null&&(a.shared.lanes=0);Wn|=o,e.lanes=o,e.memoizedState=u}}function Ld(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var i=e[t],a=i.callback;if(a!==null){if(i.callback=null,i=r,typeof a!="function")throw Error(O(191,a));a.call(i)}}}var Wi={},Mt=wn(Wi),Si=wn(Wi),Ni=wn(Wi);function On(e){if(e===Wi)throw Error(O(174));return e}function cc(e,t){switch(te(Ni,t),te(Si,e),te(Mt,Wi),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Bo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Bo(t,e)}re(Mt),te(Mt,t)}function Er(){re(Mt),re(Si),re(Ni)}function Sp(e){On(Ni.current);var t=On(Mt.current),r=Bo(t,e.type);t!==r&&(te(Si,e),te(Mt,r))}function dc(e){Si.current===e&&(re(Mt),re(Si))}var oe=wn(0);function Ja(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Js=[];function uc(){for(var e=0;e<Js.length;e++)Js[e]._workInProgressVersionPrimary=null;Js.length=0}var Na=Vt.ReactCurrentDispatcher,eo=Vt.ReactCurrentBatchConfig,_n=0,le=null,ye=null,ve=null,es=!1,di=!1,Ci=0,Ax=0;function Re(){throw Error(O(321))}function hc(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!At(e[r],t[r]))return!1;return!0}function pc(e,t,r,i,a,s){if(_n=s,le=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Na.current=e===null||e.memoizedState===null?Nx:Cx,e=r(i,a),di){s=0;do{if(di=!1,Ci=0,25<=s)throw Error(O(301));s+=1,ve=ye=null,t.updateQueue=null,Na.current=Rx,e=r(i,a)}while(di)}if(Na.current=ts,t=ye!==null&&ye.next!==null,_n=0,ve=ye=le=null,es=!1,t)throw Error(O(300));return e}function fc(){var e=Ci!==0;return Ci=0,e}function Nt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ve===null?le.memoizedState=ve=e:ve=ve.next=e,ve}function ut(){if(ye===null){var e=le.alternate;e=e!==null?e.memoizedState:null}else e=ye.next;var t=ve===null?le.memoizedState:ve.next;if(t!==null)ve=t,ye=e;else{if(e===null)throw Error(O(310));ye=e,e={memoizedState:ye.memoizedState,baseState:ye.baseState,baseQueue:ye.baseQueue,queue:ye.queue,next:null},ve===null?le.memoizedState=ve=e:ve=ve.next=e}return ve}function Ri(e,t){return typeof t=="function"?t(e):t}function to(e){var t=ut(),r=t.queue;if(r===null)throw Error(O(311));r.lastRenderedReducer=e;var i=ye,a=i.baseQueue,s=r.pending;if(s!==null){if(a!==null){var o=a.next;a.next=s.next,s.next=o}i.baseQueue=a=s,r.pending=null}if(a!==null){s=a.next,i=i.baseState;var l=o=null,c=null,d=s;do{var h=d.lane;if((_n&h)===h)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),i=d.hasEagerState?d.eagerState:e(i,d.action);else{var u={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(l=c=u,o=i):c=c.next=u,le.lanes|=h,Wn|=h}d=d.next}while(d!==null&&d!==s);c===null?o=i:c.next=l,At(i,t.memoizedState)||(Ve=!0),t.memoizedState=i,t.baseState=o,t.baseQueue=c,r.lastRenderedState=i}if(e=r.interleaved,e!==null){a=e;do s=a.lane,le.lanes|=s,Wn|=s,a=a.next;while(a!==e)}else a===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function no(e){var t=ut(),r=t.queue;if(r===null)throw Error(O(311));r.lastRenderedReducer=e;var i=r.dispatch,a=r.pending,s=t.memoizedState;if(a!==null){r.pending=null;var o=a=a.next;do s=e(s,o.action),o=o.next;while(o!==a);At(s,t.memoizedState)||(Ve=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),r.lastRenderedState=s}return[s,i]}function Np(){}function Cp(e,t){var r=le,i=ut(),a=t(),s=!At(i.memoizedState,a);if(s&&(i.memoizedState=a,Ve=!0),i=i.queue,mc(Tp.bind(null,r,i,e),[e]),i.getSnapshot!==t||s||ve!==null&&ve.memoizedState.tag&1){if(r.flags|=2048,Mi(9,Mp.bind(null,r,i,a,t),void 0,null),je===null)throw Error(O(349));_n&30||Rp(r,t,a)}return a}function Rp(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=le.updateQueue,t===null?(t={lastEffect:null,stores:null},le.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function Mp(e,t,r,i){t.value=r,t.getSnapshot=i,Pp(t)&&Op(e)}function Tp(e,t,r){return r(function(){Pp(t)&&Op(e)})}function Pp(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!At(e,r)}catch{return!0}}function Op(e){var t=Ht(e,1);t!==null&&jt(t,e,1,-1)}function zd(e){var t=Nt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ri,lastRenderedState:e},t.queue=e,e=e.dispatch=Sx.bind(null,le,e),[t.memoizedState,e]}function Mi(e,t,r,i){return e={tag:e,create:t,destroy:r,deps:i,next:null},t=le.updateQueue,t===null?(t={lastEffect:null,stores:null},le.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(i=r.next,r.next=e,e.next=i,t.lastEffect=e)),e}function Lp(){return ut().memoizedState}function Ca(e,t,r,i){var a=Nt();le.flags|=e,a.memoizedState=Mi(1|t,r,void 0,i===void 0?null:i)}function ws(e,t,r,i){var a=ut();i=i===void 0?null:i;var s=void 0;if(ye!==null){var o=ye.memoizedState;if(s=o.destroy,i!==null&&hc(i,o.deps)){a.memoizedState=Mi(t,r,s,i);return}}le.flags|=e,a.memoizedState=Mi(1|t,r,s,i)}function Id(e,t){return Ca(8390656,8,e,t)}function mc(e,t){return ws(2048,8,e,t)}function zp(e,t){return ws(4,2,e,t)}function Ip(e,t){return ws(4,4,e,t)}function Bp(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Dp(e,t,r){return r=r!=null?r.concat([e]):null,ws(4,4,Bp.bind(null,t,e),r)}function gc(){}function Fp(e,t){var r=ut();t=t===void 0?null:t;var i=r.memoizedState;return i!==null&&t!==null&&hc(t,i[1])?i[0]:(r.memoizedState=[e,t],e)}function Up(e,t){var r=ut();t=t===void 0?null:t;var i=r.memoizedState;return i!==null&&t!==null&&hc(t,i[1])?i[0]:(e=e(),r.memoizedState=[e,t],e)}function _p(e,t,r){return _n&21?(At(r,t)||(r=Gh(),le.lanes|=r,Wn|=r,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Ve=!0),e.memoizedState=r)}function kx(e,t){var r=X;X=r!==0&&4>r?r:4,e(!0);var i=eo.transition;eo.transition={};try{e(!1),t()}finally{X=r,eo.transition=i}}function Wp(){return ut().memoizedState}function Ex(e,t,r){var i=hn(e);if(r={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null},Hp(e))$p(t,r);else if(r=kp(e,t,r,i),r!==null){var a=De();jt(r,e,i,a),Vp(r,t,i)}}function Sx(e,t,r){var i=hn(e),a={lane:i,action:r,hasEagerState:!1,eagerState:null,next:null};if(Hp(e))$p(t,a);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var o=t.lastRenderedState,l=s(o,r);if(a.hasEagerState=!0,a.eagerState=l,At(l,o)){var c=t.interleaved;c===null?(a.next=a,oc(t)):(a.next=c.next,c.next=a),t.interleaved=a;return}}catch{}finally{}r=kp(e,t,a,i),r!==null&&(a=De(),jt(r,e,i,a),Vp(r,t,i))}}function Hp(e){var t=e.alternate;return e===le||t!==null&&t===le}function $p(e,t){di=es=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Vp(e,t,r){if(r&4194240){var i=t.lanes;i&=e.pendingLanes,r|=i,t.lanes=r,ql(e,r)}}var ts={readContext:dt,useCallback:Re,useContext:Re,useEffect:Re,useImperativeHandle:Re,useInsertionEffect:Re,useLayoutEffect:Re,useMemo:Re,useReducer:Re,useRef:Re,useState:Re,useDebugValue:Re,useDeferredValue:Re,useTransition:Re,useMutableSource:Re,useSyncExternalStore:Re,useId:Re,unstable_isNewReconciler:!1},Nx={readContext:dt,useCallback:function(e,t){return Nt().memoizedState=[e,t===void 0?null:t],e},useContext:dt,useEffect:Id,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,Ca(4194308,4,Bp.bind(null,t,e),r)},useLayoutEffect:function(e,t){return Ca(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ca(4,2,e,t)},useMemo:function(e,t){var r=Nt();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var i=Nt();return t=r!==void 0?r(t):t,i.memoizedState=i.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},i.queue=e,e=e.dispatch=Ex.bind(null,le,e),[i.memoizedState,e]},useRef:function(e){var t=Nt();return e={current:e},t.memoizedState=e},useState:zd,useDebugValue:gc,useDeferredValue:function(e){return Nt().memoizedState=e},useTransition:function(){var e=zd(!1),t=e[0];return e=kx.bind(null,e[1]),Nt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var i=le,a=Nt();if(se){if(r===void 0)throw Error(O(407));r=r()}else{if(r=t(),je===null)throw Error(O(349));_n&30||Rp(i,t,r)}a.memoizedState=r;var s={value:r,getSnapshot:t};return a.queue=s,Id(Tp.bind(null,i,s,e),[e]),i.flags|=2048,Mi(9,Mp.bind(null,i,s,r,t),void 0,null),r},useId:function(){var e=Nt(),t=je.identifierPrefix;if(se){var r=Dt,i=Bt;r=(i&~(1<<32-bt(i)-1)).toString(32)+r,t=":"+t+"R"+r,r=Ci++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=Ax++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Cx={readContext:dt,useCallback:Fp,useContext:dt,useEffect:mc,useImperativeHandle:Dp,useInsertionEffect:zp,useLayoutEffect:Ip,useMemo:Up,useReducer:to,useRef:Lp,useState:function(){return to(Ri)},useDebugValue:gc,useDeferredValue:function(e){var t=ut();return _p(t,ye.memoizedState,e)},useTransition:function(){var e=to(Ri)[0],t=ut().memoizedState;return[e,t]},useMutableSource:Np,useSyncExternalStore:Cp,useId:Wp,unstable_isNewReconciler:!1},Rx={readContext:dt,useCallback:Fp,useContext:dt,useEffect:mc,useImperativeHandle:Dp,useInsertionEffect:zp,useLayoutEffect:Ip,useMemo:Up,useReducer:no,useRef:Lp,useState:function(){return no(Ri)},useDebugValue:gc,useDeferredValue:function(e){var t=ut();return ye===null?t.memoizedState=e:_p(t,ye.memoizedState,e)},useTransition:function(){var e=no(Ri)[0],t=ut().memoizedState;return[e,t]},useMutableSource:Np,useSyncExternalStore:Cp,useId:Wp,unstable_isNewReconciler:!1};function xt(e,t){if(e&&e.defaultProps){t=ce({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function il(e,t,r,i){t=e.memoizedState,r=r(i,t),r=r==null?t:ce({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var vs={isMounted:function(e){return(e=e._reactInternals)?Kn(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var i=De(),a=hn(e),s=Ft(i,a);s.payload=t,r!=null&&(s.callback=r),t=dn(e,s,a),t!==null&&(jt(t,e,a,i),Sa(t,e,a))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var i=De(),a=hn(e),s=Ft(i,a);s.tag=1,s.payload=t,r!=null&&(s.callback=r),t=dn(e,s,a),t!==null&&(jt(t,e,a,i),Sa(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=De(),i=hn(e),a=Ft(r,i);a.tag=2,t!=null&&(a.callback=t),t=dn(e,a,i),t!==null&&(jt(t,e,i,r),Sa(t,e,i))}};function Bd(e,t,r,i,a,s,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,s,o):t.prototype&&t.prototype.isPureReactComponent?!ji(r,i)||!ji(a,s):!0}function Gp(e,t,r){var i=!1,a=gn,s=t.contextType;return typeof s=="object"&&s!==null?s=dt(s):(a=qe(t)?Fn:ze.current,i=t.contextTypes,s=(i=i!=null)?jr(e,a):gn),t=new t(r,s),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=vs,e.stateNode=t,t._reactInternals=e,i&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=s),t}function Dd(e,t,r,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,i),t.state!==e&&vs.enqueueReplaceState(t,t.state,null)}function al(e,t,r,i){var a=e.stateNode;a.props=r,a.state=e.memoizedState,a.refs={},lc(e);var s=t.contextType;typeof s=="object"&&s!==null?a.context=dt(s):(s=qe(t)?Fn:ze.current,a.context=jr(e,s)),a.state=e.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(il(e,t,s,r),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&vs.enqueueReplaceState(a,a.state,null),Za(e,r,a,i),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Sr(e,t){try{var r="",i=t;do r+=rg(i),i=i.return;while(i);var a=r}catch(s){a=`
Error generating stack: `+s.message+`
`+s.stack}return{value:e,source:t,stack:a,digest:null}}function ro(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function sl(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var Mx=typeof WeakMap=="function"?WeakMap:Map;function qp(e,t,r){r=Ft(-1,r),r.tag=3,r.payload={element:null};var i=t.value;return r.callback=function(){rs||(rs=!0,gl=i),sl(e,t)},r}function Yp(e,t,r){r=Ft(-1,r),r.tag=3;var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var a=t.value;r.payload=function(){return i(a)},r.callback=function(){sl(e,t)}}var s=e.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(r.callback=function(){sl(e,t),typeof i!="function"&&(un===null?un=new Set([this]):un.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),r}function Fd(e,t,r){var i=e.pingCache;if(i===null){i=e.pingCache=new Mx;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(r)||(a.add(r),e=$x.bind(null,e,t,r),t.then(e,e))}function Ud(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function _d(e,t,r,i,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=Ft(-1,1),t.tag=2,dn(r,t,1))),r.lanes|=1),e)}var Tx=Vt.ReactCurrentOwner,Ve=!1;function Be(e,t,r,i){t.child=e===null?Ap(t,null,r,i):kr(t,e.child,r,i)}function Wd(e,t,r,i,a){r=r.render;var s=t.ref;return yr(t,a),i=pc(e,t,r,i,s,a),r=fc(),e!==null&&!Ve?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,$t(e,t,a)):(se&&r&&tc(t),t.flags|=1,Be(e,t,i,a),t.child)}function Hd(e,t,r,i,a){if(e===null){var s=r.type;return typeof s=="function"&&!kc(s)&&s.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=s,Kp(e,t,s,i,a)):(e=Pa(r.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!(e.lanes&a)){var o=s.memoizedProps;if(r=r.compare,r=r!==null?r:ji,r(o,i)&&e.ref===t.ref)return $t(e,t,a)}return t.flags|=1,e=pn(s,i),e.ref=t.ref,e.return=t,t.child=e}function Kp(e,t,r,i,a){if(e!==null){var s=e.memoizedProps;if(ji(s,i)&&e.ref===t.ref)if(Ve=!1,t.pendingProps=i=s,(e.lanes&a)!==0)e.flags&131072&&(Ve=!0);else return t.lanes=e.lanes,$t(e,t,a)}return ol(e,t,r,i,a)}function Xp(e,t,r){var i=t.pendingProps,a=i.children,s=e!==null?e.memoizedState:null;if(i.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},te(hr,Je),Je|=r;else{if(!(r&1073741824))return e=s!==null?s.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,te(hr,Je),Je|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:r,te(hr,Je),Je|=i}else s!==null?(i=s.baseLanes|r,t.memoizedState=null):i=r,te(hr,Je),Je|=i;return Be(e,t,a,r),t.child}function Qp(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function ol(e,t,r,i,a){var s=qe(r)?Fn:ze.current;return s=jr(t,s),yr(t,a),r=pc(e,t,r,i,s,a),i=fc(),e!==null&&!Ve?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,$t(e,t,a)):(se&&i&&tc(t),t.flags|=1,Be(e,t,r,a),t.child)}function $d(e,t,r,i,a){if(qe(r)){var s=!0;qa(t)}else s=!1;if(yr(t,a),t.stateNode===null)Ra(e,t),Gp(t,r,i),al(t,r,i,a),i=!0;else if(e===null){var o=t.stateNode,l=t.memoizedProps;o.props=l;var c=o.context,d=r.contextType;typeof d=="object"&&d!==null?d=dt(d):(d=qe(r)?Fn:ze.current,d=jr(t,d));var h=r.getDerivedStateFromProps,u=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==i||c!==d)&&Dd(t,o,i,d),Zt=!1;var m=t.memoizedState;o.state=m,Za(t,i,o,a),c=t.memoizedState,l!==i||m!==c||Ge.current||Zt?(typeof h=="function"&&(il(t,r,h,i),c=t.memoizedState),(l=Zt||Bd(t,r,l,i,m,c,d))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),o.props=i,o.state=c,o.context=d,i=l):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{o=t.stateNode,Ep(e,t),l=t.memoizedProps,d=t.type===t.elementType?l:xt(t.type,l),o.props=d,u=t.pendingProps,m=o.context,c=r.contextType,typeof c=="object"&&c!==null?c=dt(c):(c=qe(r)?Fn:ze.current,c=jr(t,c));var E=r.getDerivedStateFromProps;(h=typeof E=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==u||m!==c)&&Dd(t,o,i,c),Zt=!1,m=t.memoizedState,o.state=m,Za(t,i,o,a);var y=t.memoizedState;l!==u||m!==y||Ge.current||Zt?(typeof E=="function"&&(il(t,r,E,i),y=t.memoizedState),(d=Zt||Bd(t,r,d,i,m,y,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,y,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,y,c)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=y),o.props=i,o.state=y,o.context=c,i=d):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),i=!1)}return ll(e,t,r,i,s,a)}function ll(e,t,r,i,a,s){Qp(e,t);var o=(t.flags&128)!==0;if(!i&&!o)return a&&Rd(t,r,!1),$t(e,t,s);i=t.stateNode,Tx.current=t;var l=o&&typeof r.getDerivedStateFromError!="function"?null:i.render();return t.flags|=1,e!==null&&o?(t.child=kr(t,e.child,null,s),t.child=kr(t,null,l,s)):Be(e,t,l,s),t.memoizedState=i.state,a&&Rd(t,r,!0),t.child}function Zp(e){var t=e.stateNode;t.pendingContext?Cd(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Cd(e,t.context,!1),cc(e,t.containerInfo)}function Vd(e,t,r,i,a){return Ar(),rc(a),t.flags|=256,Be(e,t,r,i),t.child}var cl={dehydrated:null,treeContext:null,retryLane:0};function dl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Jp(e,t,r){var i=t.pendingProps,a=oe.current,s=!1,o=(t.flags&128)!==0,l;if((l=o)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(s=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),te(oe,a&1),e===null)return nl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=i.children,e=i.fallback,s?(i=t.mode,s=t.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=As(o,i,0,null),e=Bn(e,i,r,null),s.return=t,e.return=t,s.sibling=e,t.child=s,t.child.memoizedState=dl(r),t.memoizedState=cl,e):xc(t,o));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return Px(e,t,o,i,l,a,r);if(s){s=i.fallback,o=t.mode,a=e.child,l=a.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&t.child!==a?(i=t.child,i.childLanes=0,i.pendingProps=c,t.deletions=null):(i=pn(a,c),i.subtreeFlags=a.subtreeFlags&14680064),l!==null?s=pn(l,s):(s=Bn(s,o,r,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,i=s,s=t.child,o=e.child.memoizedState,o=o===null?dl(r):{baseLanes:o.baseLanes|r,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=e.childLanes&~r,t.memoizedState=cl,i}return s=e.child,e=s.sibling,i=pn(s,{mode:"visible",children:i.children}),!(t.mode&1)&&(i.lanes=r),i.return=t,i.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=i,t.memoizedState=null,i}function xc(e,t){return t=As({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function la(e,t,r,i){return i!==null&&rc(i),kr(t,e.child,null,r),e=xc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Px(e,t,r,i,a,s,o){if(r)return t.flags&256?(t.flags&=-257,i=ro(Error(O(422))),la(e,t,o,i)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(s=i.fallback,a=t.mode,i=As({mode:"visible",children:i.children},a,0,null),s=Bn(s,a,o,null),s.flags|=2,i.return=t,s.return=t,i.sibling=s,t.child=i,t.mode&1&&kr(t,e.child,null,o),t.child.memoizedState=dl(o),t.memoizedState=cl,s);if(!(t.mode&1))return la(e,t,o,null);if(a.data==="$!"){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,s=Error(O(419)),i=ro(s,i,void 0),la(e,t,o,i)}if(l=(o&e.childLanes)!==0,Ve||l){if(i=je,i!==null){switch(o&-o){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(i.suspendedLanes|o)?0:a,a!==0&&a!==s.retryLane&&(s.retryLane=a,Ht(e,a),jt(i,e,a,-1))}return Ac(),i=ro(Error(O(421))),la(e,t,o,i)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=Vx.bind(null,e),a._reactRetry=t,null):(e=s.treeContext,et=cn(a.nextSibling),tt=t,se=!0,wt=null,e!==null&&(st[ot++]=Bt,st[ot++]=Dt,st[ot++]=Un,Bt=e.id,Dt=e.overflow,Un=t),t=xc(t,i.children),t.flags|=4096,t)}function Gd(e,t,r){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),rl(e.return,t,r)}function io(e,t,r,i,a){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:r,tailMode:a}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=r,s.tailMode=a)}function ef(e,t,r){var i=t.pendingProps,a=i.revealOrder,s=i.tail;if(Be(e,t,i.children,r),i=oe.current,i&2)i=i&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Gd(e,r,t);else if(e.tag===19)Gd(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(te(oe,i),!(t.mode&1))t.memoizedState=null;else switch(a){case"forwards":for(r=t.child,a=null;r!==null;)e=r.alternate,e!==null&&Ja(e)===null&&(a=r),r=r.sibling;r=a,r===null?(a=t.child,t.child=null):(a=r.sibling,r.sibling=null),io(t,!1,a,r,s);break;case"backwards":for(r=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Ja(e)===null){t.child=a;break}e=a.sibling,a.sibling=r,r=a,a=e}io(t,!0,r,null,s);break;case"together":io(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ra(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function $t(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),Wn|=t.lanes,!(r&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(O(153));if(t.child!==null){for(e=t.child,r=pn(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=pn(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function Ox(e,t,r){switch(t.tag){case 3:Zp(t),Ar();break;case 5:Sp(t);break;case 1:qe(t.type)&&qa(t);break;case 4:cc(t,t.stateNode.containerInfo);break;case 10:var i=t.type._context,a=t.memoizedProps.value;te(Xa,i._currentValue),i._currentValue=a;break;case 13:if(i=t.memoizedState,i!==null)return i.dehydrated!==null?(te(oe,oe.current&1),t.flags|=128,null):r&t.child.childLanes?Jp(e,t,r):(te(oe,oe.current&1),e=$t(e,t,r),e!==null?e.sibling:null);te(oe,oe.current&1);break;case 19:if(i=(r&t.childLanes)!==0,e.flags&128){if(i)return ef(e,t,r);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),te(oe,oe.current),i)break;return null;case 22:case 23:return t.lanes=0,Xp(e,t,r)}return $t(e,t,r)}var tf,ul,nf,rf;tf=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};ul=function(){};nf=function(e,t,r,i){var a=e.memoizedProps;if(a!==i){e=t.stateNode,On(Mt.current);var s=null;switch(r){case"input":a=Oo(e,a),i=Oo(e,i),s=[];break;case"select":a=ce({},a,{value:void 0}),i=ce({},i,{value:void 0}),s=[];break;case"textarea":a=Io(e,a),i=Io(e,i),s=[];break;default:typeof a.onClick!="function"&&typeof i.onClick=="function"&&(e.onclick=Va)}Do(r,i);var o;r=null;for(d in a)if(!i.hasOwnProperty(d)&&a.hasOwnProperty(d)&&a[d]!=null)if(d==="style"){var l=a[d];for(o in l)l.hasOwnProperty(o)&&(r||(r={}),r[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(mi.hasOwnProperty(d)?s||(s=[]):(s=s||[]).push(d,null));for(d in i){var c=i[d];if(l=a!=null?a[d]:void 0,i.hasOwnProperty(d)&&c!==l&&(c!=null||l!=null))if(d==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(r||(r={}),r[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(r||(r={}),r[o]=c[o])}else r||(s||(s=[]),s.push(d,r)),r=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(s=s||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(mi.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&ne("scroll",e),s||l===c||(s=[])):(s=s||[]).push(d,c))}r&&(s=s||[]).push("style",r);var d=s;(t.updateQueue=d)&&(t.flags|=4)}};rf=function(e,t,r,i){r!==i&&(t.flags|=4)};function qr(e,t){if(!se)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var i=null;r!==null;)r.alternate!==null&&(i=r),r=r.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Me(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,i=0;if(t)for(var a=e.child;a!==null;)r|=a.lanes|a.childLanes,i|=a.subtreeFlags&14680064,i|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)r|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=r,t}function Lx(e,t,r){var i=t.pendingProps;switch(nc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Me(t),null;case 1:return qe(t.type)&&Ga(),Me(t),null;case 3:return i=t.stateNode,Er(),re(Ge),re(ze),uc(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(sa(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,wt!==null&&(wl(wt),wt=null))),ul(e,t),Me(t),null;case 5:dc(t);var a=On(Ni.current);if(r=t.type,e!==null&&t.stateNode!=null)nf(e,t,r,i,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!i){if(t.stateNode===null)throw Error(O(166));return Me(t),null}if(e=On(Mt.current),sa(t)){i=t.stateNode,r=t.type;var s=t.memoizedProps;switch(i[Ct]=t,i[Ei]=s,e=(t.mode&1)!==0,r){case"dialog":ne("cancel",i),ne("close",i);break;case"iframe":case"object":case"embed":ne("load",i);break;case"video":case"audio":for(a=0;a<ri.length;a++)ne(ri[a],i);break;case"source":ne("error",i);break;case"img":case"image":case"link":ne("error",i),ne("load",i);break;case"details":ne("toggle",i);break;case"input":td(i,s),ne("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},ne("invalid",i);break;case"textarea":rd(i,s),ne("invalid",i)}Do(r,s),a=null;for(var o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="children"?typeof l=="string"?i.textContent!==l&&(s.suppressHydrationWarning!==!0&&aa(i.textContent,l,e),a=["children",l]):typeof l=="number"&&i.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&aa(i.textContent,l,e),a=["children",""+l]):mi.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&ne("scroll",i)}switch(r){case"input":Qi(i),nd(i,s,!0);break;case"textarea":Qi(i),id(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Va)}i=a,t.updateQueue=i,i!==null&&(t.flags|=4)}else{o=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Th(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof i.is=="string"?e=o.createElement(r,{is:i.is}):(e=o.createElement(r),r==="select"&&(o=e,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):e=o.createElementNS(e,r),e[Ct]=t,e[Ei]=i,tf(e,t,!1,!1),t.stateNode=e;e:{switch(o=Fo(r,i),r){case"dialog":ne("cancel",e),ne("close",e),a=i;break;case"iframe":case"object":case"embed":ne("load",e),a=i;break;case"video":case"audio":for(a=0;a<ri.length;a++)ne(ri[a],e);a=i;break;case"source":ne("error",e),a=i;break;case"img":case"image":case"link":ne("error",e),ne("load",e),a=i;break;case"details":ne("toggle",e),a=i;break;case"input":td(e,i),a=Oo(e,i),ne("invalid",e);break;case"option":a=i;break;case"select":e._wrapperState={wasMultiple:!!i.multiple},a=ce({},i,{value:void 0}),ne("invalid",e);break;case"textarea":rd(e,i),a=Io(e,i),ne("invalid",e);break;default:a=i}Do(r,a),l=a;for(s in l)if(l.hasOwnProperty(s)){var c=l[s];s==="style"?Lh(e,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Ph(e,c)):s==="children"?typeof c=="string"?(r!=="textarea"||c!=="")&&gi(e,c):typeof c=="number"&&gi(e,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(mi.hasOwnProperty(s)?c!=null&&s==="onScroll"&&ne("scroll",e):c!=null&&_l(e,s,c,o))}switch(r){case"input":Qi(e),nd(e,i,!1);break;case"textarea":Qi(e),id(e);break;case"option":i.value!=null&&e.setAttribute("value",""+mn(i.value));break;case"select":e.multiple=!!i.multiple,s=i.value,s!=null?fr(e,!!i.multiple,s,!1):i.defaultValue!=null&&fr(e,!!i.multiple,i.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Va)}switch(r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Me(t),null;case 6:if(e&&t.stateNode!=null)rf(e,t,e.memoizedProps,i);else{if(typeof i!="string"&&t.stateNode===null)throw Error(O(166));if(r=On(Ni.current),On(Mt.current),sa(t)){if(i=t.stateNode,r=t.memoizedProps,i[Ct]=t,(s=i.nodeValue!==r)&&(e=tt,e!==null))switch(e.tag){case 3:aa(i.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&aa(i.nodeValue,r,(e.mode&1)!==0)}s&&(t.flags|=4)}else i=(r.nodeType===9?r:r.ownerDocument).createTextNode(i),i[Ct]=t,t.stateNode=i}return Me(t),null;case 13:if(re(oe),i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(se&&et!==null&&t.mode&1&&!(t.flags&128))bp(),Ar(),t.flags|=98560,s=!1;else if(s=sa(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(O(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(O(317));s[Ct]=t}else Ar(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Me(t),s=!1}else wt!==null&&(wl(wt),wt=null),s=!0;if(!s)return t.flags&65536?t:null}return t.flags&128?(t.lanes=r,t):(i=i!==null,i!==(e!==null&&e.memoizedState!==null)&&i&&(t.child.flags|=8192,t.mode&1&&(e===null||oe.current&1?we===0&&(we=3):Ac())),t.updateQueue!==null&&(t.flags|=4),Me(t),null);case 4:return Er(),ul(e,t),e===null&&Ai(t.stateNode.containerInfo),Me(t),null;case 10:return sc(t.type._context),Me(t),null;case 17:return qe(t.type)&&Ga(),Me(t),null;case 19:if(re(oe),s=t.memoizedState,s===null)return Me(t),null;if(i=(t.flags&128)!==0,o=s.rendering,o===null)if(i)qr(s,!1);else{if(we!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ja(e),o!==null){for(t.flags|=128,qr(s,!1),i=o.updateQueue,i!==null&&(t.updateQueue=i,t.flags|=4),t.subtreeFlags=0,i=r,r=t.child;r!==null;)s=r,e=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,e=o.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return te(oe,oe.current&1|2),t.child}e=e.sibling}s.tail!==null&&he()>Nr&&(t.flags|=128,i=!0,qr(s,!1),t.lanes=4194304)}else{if(!i)if(e=Ja(o),e!==null){if(t.flags|=128,i=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),qr(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!se)return Me(t),null}else 2*he()-s.renderingStartTime>Nr&&r!==1073741824&&(t.flags|=128,i=!0,qr(s,!1),t.lanes=4194304);s.isBackwards?(o.sibling=t.child,t.child=o):(r=s.last,r!==null?r.sibling=o:t.child=o,s.last=o)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=he(),t.sibling=null,r=oe.current,te(oe,i?r&1|2:r&1),t):(Me(t),null);case 22:case 23:return jc(),i=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==i&&(t.flags|=8192),i&&t.mode&1?Je&1073741824&&(Me(t),t.subtreeFlags&6&&(t.flags|=8192)):Me(t),null;case 24:return null;case 25:return null}throw Error(O(156,t.tag))}function zx(e,t){switch(nc(t),t.tag){case 1:return qe(t.type)&&Ga(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Er(),re(Ge),re(ze),uc(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return dc(t),null;case 13:if(re(oe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(O(340));Ar()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return re(oe),null;case 4:return Er(),null;case 10:return sc(t.type._context),null;case 22:case 23:return jc(),null;case 24:return null;default:return null}}var ca=!1,Oe=!1,Ix=typeof WeakSet=="function"?WeakSet:Set,B=null;function ur(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(i){ue(e,t,i)}else r.current=null}function hl(e,t,r){try{r()}catch(i){ue(e,t,i)}}var qd=!1;function Bx(e,t){if(Ko=Wa,e=lp(),ec(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{r.nodeType,s.nodeType}catch{r=null;break e}var o=0,l=-1,c=-1,d=0,h=0,u=e,m=null;t:for(;;){for(var E;u!==r||a!==0&&u.nodeType!==3||(l=o+a),u!==s||i!==0&&u.nodeType!==3||(c=o+i),u.nodeType===3&&(o+=u.nodeValue.length),(E=u.firstChild)!==null;)m=u,u=E;for(;;){if(u===e)break t;if(m===r&&++d===a&&(l=o),m===s&&++h===i&&(c=o),(E=u.nextSibling)!==null)break;u=m,m=u.parentNode}u=E}r=l===-1||c===-1?null:{start:l,end:c}}else r=null}r=r||{start:0,end:0}}else r=null;for(Xo={focusedElem:e,selectionRange:r},Wa=!1,B=t;B!==null;)if(t=B,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,B=e;else for(;B!==null;){t=B;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var S=y.memoizedProps,M=y.memoizedState,p=t.stateNode,f=p.getSnapshotBeforeUpdate(t.elementType===t.type?S:xt(t.type,S),M);p.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var x=t.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(O(163))}}catch(b){ue(t,t.return,b)}if(e=t.sibling,e!==null){e.return=t.return,B=e;break}B=t.return}return y=qd,qd=!1,y}function ui(e,t,r){var i=t.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&e)===e){var s=a.destroy;a.destroy=void 0,s!==void 0&&hl(t,r,s)}a=a.next}while(a!==i)}}function bs(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var i=r.create;r.destroy=i()}r=r.next}while(r!==t)}}function pl(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function af(e){var t=e.alternate;t!==null&&(e.alternate=null,af(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ct],delete t[Ei],delete t[Jo],delete t[wx],delete t[vx])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function sf(e){return e.tag===5||e.tag===3||e.tag===4}function Yd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||sf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fl(e,t,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Va));else if(i!==4&&(e=e.child,e!==null))for(fl(e,t,r),e=e.sibling;e!==null;)fl(e,t,r),e=e.sibling}function ml(e,t,r){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(i!==4&&(e=e.child,e!==null))for(ml(e,t,r),e=e.sibling;e!==null;)ml(e,t,r),e=e.sibling}var ke=null,yt=!1;function Yt(e,t,r){for(r=r.child;r!==null;)of(e,t,r),r=r.sibling}function of(e,t,r){if(Rt&&typeof Rt.onCommitFiberUnmount=="function")try{Rt.onCommitFiberUnmount(ps,r)}catch{}switch(r.tag){case 5:Oe||ur(r,t);case 6:var i=ke,a=yt;ke=null,Yt(e,t,r),ke=i,yt=a,ke!==null&&(yt?(e=ke,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):ke.removeChild(r.stateNode));break;case 18:ke!==null&&(yt?(e=ke,r=r.stateNode,e.nodeType===8?Qs(e.parentNode,r):e.nodeType===1&&Qs(e,r),vi(e)):Qs(ke,r.stateNode));break;case 4:i=ke,a=yt,ke=r.stateNode.containerInfo,yt=!0,Yt(e,t,r),ke=i,yt=a;break;case 0:case 11:case 14:case 15:if(!Oe&&(i=r.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){a=i=i.next;do{var s=a,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&hl(r,t,o),a=a.next}while(a!==i)}Yt(e,t,r);break;case 1:if(!Oe&&(ur(r,t),i=r.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=r.memoizedProps,i.state=r.memoizedState,i.componentWillUnmount()}catch(l){ue(r,t,l)}Yt(e,t,r);break;case 21:Yt(e,t,r);break;case 22:r.mode&1?(Oe=(i=Oe)||r.memoizedState!==null,Yt(e,t,r),Oe=i):Yt(e,t,r);break;default:Yt(e,t,r)}}function Kd(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new Ix),t.forEach(function(i){var a=Gx.bind(null,e,i);r.has(i)||(r.add(i),i.then(a,a))})}}function mt(e,t){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i];try{var s=e,o=t,l=o;e:for(;l!==null;){switch(l.tag){case 5:ke=l.stateNode,yt=!1;break e;case 3:ke=l.stateNode.containerInfo,yt=!0;break e;case 4:ke=l.stateNode.containerInfo,yt=!0;break e}l=l.return}if(ke===null)throw Error(O(160));of(s,o,a),ke=null,yt=!1;var c=a.alternate;c!==null&&(c.return=null),a.return=null}catch(d){ue(a,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)lf(t,e),t=t.sibling}function lf(e,t){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(mt(t,e),Et(e),i&4){try{ui(3,e,e.return),bs(3,e)}catch(S){ue(e,e.return,S)}try{ui(5,e,e.return)}catch(S){ue(e,e.return,S)}}break;case 1:mt(t,e),Et(e),i&512&&r!==null&&ur(r,r.return);break;case 5:if(mt(t,e),Et(e),i&512&&r!==null&&ur(r,r.return),e.flags&32){var a=e.stateNode;try{gi(a,"")}catch(S){ue(e,e.return,S)}}if(i&4&&(a=e.stateNode,a!=null)){var s=e.memoizedProps,o=r!==null?r.memoizedProps:s,l=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&Rh(a,s),Fo(l,o);var d=Fo(l,s);for(o=0;o<c.length;o+=2){var h=c[o],u=c[o+1];h==="style"?Lh(a,u):h==="dangerouslySetInnerHTML"?Ph(a,u):h==="children"?gi(a,u):_l(a,h,u,d)}switch(l){case"input":Lo(a,s);break;case"textarea":Mh(a,s);break;case"select":var m=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!s.multiple;var E=s.value;E!=null?fr(a,!!s.multiple,E,!1):m!==!!s.multiple&&(s.defaultValue!=null?fr(a,!!s.multiple,s.defaultValue,!0):fr(a,!!s.multiple,s.multiple?[]:"",!1))}a[Ei]=s}catch(S){ue(e,e.return,S)}}break;case 6:if(mt(t,e),Et(e),i&4){if(e.stateNode===null)throw Error(O(162));a=e.stateNode,s=e.memoizedProps;try{a.nodeValue=s}catch(S){ue(e,e.return,S)}}break;case 3:if(mt(t,e),Et(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{vi(t.containerInfo)}catch(S){ue(e,e.return,S)}break;case 4:mt(t,e),Et(e);break;case 13:mt(t,e),Et(e),a=e.child,a.flags&8192&&(s=a.memoizedState!==null,a.stateNode.isHidden=s,!s||a.alternate!==null&&a.alternate.memoizedState!==null||(vc=he())),i&4&&Kd(e);break;case 22:if(h=r!==null&&r.memoizedState!==null,e.mode&1?(Oe=(d=Oe)||h,mt(t,e),Oe=d):mt(t,e),Et(e),i&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!h&&e.mode&1)for(B=e,h=e.child;h!==null;){for(u=B=h;B!==null;){switch(m=B,E=m.child,m.tag){case 0:case 11:case 14:case 15:ui(4,m,m.return);break;case 1:ur(m,m.return);var y=m.stateNode;if(typeof y.componentWillUnmount=="function"){i=m,r=m.return;try{t=i,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(S){ue(i,r,S)}}break;case 5:ur(m,m.return);break;case 22:if(m.memoizedState!==null){Qd(u);continue}}E!==null?(E.return=m,B=E):Qd(u)}h=h.sibling}e:for(h=null,u=e;;){if(u.tag===5){if(h===null){h=u;try{a=u.stateNode,d?(s=a.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=u.stateNode,c=u.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=Oh("display",o))}catch(S){ue(e,e.return,S)}}}else if(u.tag===6){if(h===null)try{u.stateNode.nodeValue=d?"":u.memoizedProps}catch(S){ue(e,e.return,S)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;h===u&&(h=null),u=u.return}h===u&&(h=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:mt(t,e),Et(e),i&4&&Kd(e);break;case 21:break;default:mt(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(sf(r)){var i=r;break e}r=r.return}throw Error(O(160))}switch(i.tag){case 5:var a=i.stateNode;i.flags&32&&(gi(a,""),i.flags&=-33);var s=Yd(e);ml(e,s,a);break;case 3:case 4:var o=i.stateNode.containerInfo,l=Yd(e);fl(e,l,o);break;default:throw Error(O(161))}}catch(c){ue(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Dx(e,t,r){B=e,cf(e)}function cf(e,t,r){for(var i=(e.mode&1)!==0;B!==null;){var a=B,s=a.child;if(a.tag===22&&i){var o=a.memoizedState!==null||ca;if(!o){var l=a.alternate,c=l!==null&&l.memoizedState!==null||Oe;l=ca;var d=Oe;if(ca=o,(Oe=c)&&!d)for(B=a;B!==null;)o=B,c=o.child,o.tag===22&&o.memoizedState!==null?Zd(a):c!==null?(c.return=o,B=c):Zd(a);for(;s!==null;)B=s,cf(s),s=s.sibling;B=a,ca=l,Oe=d}Xd(e)}else a.subtreeFlags&8772&&s!==null?(s.return=a,B=s):Xd(e)}}function Xd(e){for(;B!==null;){var t=B;if(t.flags&8772){var r=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Oe||bs(5,t);break;case 1:var i=t.stateNode;if(t.flags&4&&!Oe)if(r===null)i.componentDidMount();else{var a=t.elementType===t.type?r.memoizedProps:xt(t.type,r.memoizedProps);i.componentDidUpdate(a,r.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=t.updateQueue;s!==null&&Ld(t,s,i);break;case 3:var o=t.updateQueue;if(o!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}Ld(t,o,r)}break;case 5:var l=t.stateNode;if(r===null&&t.flags&4){r=l;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&r.focus();break;case"img":c.src&&(r.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var u=h.dehydrated;u!==null&&vi(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(O(163))}Oe||t.flags&512&&pl(t)}catch(m){ue(t,t.return,m)}}if(t===e){B=null;break}if(r=t.sibling,r!==null){r.return=t.return,B=r;break}B=t.return}}function Qd(e){for(;B!==null;){var t=B;if(t===e){B=null;break}var r=t.sibling;if(r!==null){r.return=t.return,B=r;break}B=t.return}}function Zd(e){for(;B!==null;){var t=B;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{bs(4,t)}catch(c){ue(t,r,c)}break;case 1:var i=t.stateNode;if(typeof i.componentDidMount=="function"){var a=t.return;try{i.componentDidMount()}catch(c){ue(t,a,c)}}var s=t.return;try{pl(t)}catch(c){ue(t,s,c)}break;case 5:var o=t.return;try{pl(t)}catch(c){ue(t,o,c)}}}catch(c){ue(t,t.return,c)}if(t===e){B=null;break}var l=t.sibling;if(l!==null){l.return=t.return,B=l;break}B=t.return}}var Fx=Math.ceil,ns=Vt.ReactCurrentDispatcher,yc=Vt.ReactCurrentOwner,ct=Vt.ReactCurrentBatchConfig,Y=0,je=null,xe=null,Ee=0,Je=0,hr=wn(0),we=0,Ti=null,Wn=0,js=0,wc=0,hi=null,$e=null,vc=0,Nr=1/0,zt=null,rs=!1,gl=null,un=null,da=!1,nn=null,is=0,pi=0,xl=null,Ma=-1,Ta=0;function De(){return Y&6?he():Ma!==-1?Ma:Ma=he()}function hn(e){return e.mode&1?Y&2&&Ee!==0?Ee&-Ee:jx.transition!==null?(Ta===0&&(Ta=Gh()),Ta):(e=X,e!==0||(e=window.event,e=e===void 0?16:Jh(e.type)),e):1}function jt(e,t,r,i){if(50<pi)throw pi=0,xl=null,Error(O(185));Fi(e,r,i),(!(Y&2)||e!==je)&&(e===je&&(!(Y&2)&&(js|=r),we===4&&en(e,Ee)),Ye(e,i),r===1&&Y===0&&!(t.mode&1)&&(Nr=he()+500,ys&&vn()))}function Ye(e,t){var r=e.callbackNode;jg(e,t);var i=_a(e,e===je?Ee:0);if(i===0)r!==null&&od(r),e.callbackNode=null,e.callbackPriority=0;else if(t=i&-i,e.callbackPriority!==t){if(r!=null&&od(r),t===1)e.tag===0?bx(Jd.bind(null,e)):yp(Jd.bind(null,e)),xx(function(){!(Y&6)&&vn()}),r=null;else{switch(qh(i)){case 1:r=Gl;break;case 4:r=$h;break;case 16:r=Ua;break;case 536870912:r=Vh;break;default:r=Ua}r=xf(r,df.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function df(e,t){if(Ma=-1,Ta=0,Y&6)throw Error(O(327));var r=e.callbackNode;if(wr()&&e.callbackNode!==r)return null;var i=_a(e,e===je?Ee:0);if(i===0)return null;if(i&30||i&e.expiredLanes||t)t=as(e,i);else{t=i;var a=Y;Y|=2;var s=hf();(je!==e||Ee!==t)&&(zt=null,Nr=he()+500,In(e,t));do try{Wx();break}catch(l){uf(e,l)}while(!0);ac(),ns.current=s,Y=a,xe!==null?t=0:(je=null,Ee=0,t=we)}if(t!==0){if(t===2&&(a=$o(e),a!==0&&(i=a,t=yl(e,a))),t===1)throw r=Ti,In(e,0),en(e,i),Ye(e,he()),r;if(t===6)en(e,i);else{if(a=e.current.alternate,!(i&30)&&!Ux(a)&&(t=as(e,i),t===2&&(s=$o(e),s!==0&&(i=s,t=yl(e,s))),t===1))throw r=Ti,In(e,0),en(e,i),Ye(e,he()),r;switch(e.finishedWork=a,e.finishedLanes=i,t){case 0:case 1:throw Error(O(345));case 2:Mn(e,$e,zt);break;case 3:if(en(e,i),(i&130023424)===i&&(t=vc+500-he(),10<t)){if(_a(e,0)!==0)break;if(a=e.suspendedLanes,(a&i)!==i){De(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Zo(Mn.bind(null,e,$e,zt),t);break}Mn(e,$e,zt);break;case 4:if(en(e,i),(i&4194240)===i)break;for(t=e.eventTimes,a=-1;0<i;){var o=31-bt(i);s=1<<o,o=t[o],o>a&&(a=o),i&=~s}if(i=a,i=he()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Fx(i/1960))-i,10<i){e.timeoutHandle=Zo(Mn.bind(null,e,$e,zt),i);break}Mn(e,$e,zt);break;case 5:Mn(e,$e,zt);break;default:throw Error(O(329))}}}return Ye(e,he()),e.callbackNode===r?df.bind(null,e):null}function yl(e,t){var r=hi;return e.current.memoizedState.isDehydrated&&(In(e,t).flags|=256),e=as(e,t),e!==2&&(t=$e,$e=r,t!==null&&wl(t)),e}function wl(e){$e===null?$e=e:$e.push.apply($e,e)}function Ux(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var i=0;i<r.length;i++){var a=r[i],s=a.getSnapshot;a=a.value;try{if(!At(s(),a))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function en(e,t){for(t&=~wc,t&=~js,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-bt(t),i=1<<r;e[r]=-1,t&=~i}}function Jd(e){if(Y&6)throw Error(O(327));wr();var t=_a(e,0);if(!(t&1))return Ye(e,he()),null;var r=as(e,t);if(e.tag!==0&&r===2){var i=$o(e);i!==0&&(t=i,r=yl(e,i))}if(r===1)throw r=Ti,In(e,0),en(e,t),Ye(e,he()),r;if(r===6)throw Error(O(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Mn(e,$e,zt),Ye(e,he()),null}function bc(e,t){var r=Y;Y|=1;try{return e(t)}finally{Y=r,Y===0&&(Nr=he()+500,ys&&vn())}}function Hn(e){nn!==null&&nn.tag===0&&!(Y&6)&&wr();var t=Y;Y|=1;var r=ct.transition,i=X;try{if(ct.transition=null,X=1,e)return e()}finally{X=i,ct.transition=r,Y=t,!(Y&6)&&vn()}}function jc(){Je=hr.current,re(hr)}function In(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,gx(r)),xe!==null)for(r=xe.return;r!==null;){var i=r;switch(nc(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ga();break;case 3:Er(),re(Ge),re(ze),uc();break;case 5:dc(i);break;case 4:Er();break;case 13:re(oe);break;case 19:re(oe);break;case 10:sc(i.type._context);break;case 22:case 23:jc()}r=r.return}if(je=e,xe=e=pn(e.current,null),Ee=Je=t,we=0,Ti=null,wc=js=Wn=0,$e=hi=null,Pn!==null){for(t=0;t<Pn.length;t++)if(r=Pn[t],i=r.interleaved,i!==null){r.interleaved=null;var a=i.next,s=r.pending;if(s!==null){var o=s.next;s.next=a,i.next=o}r.pending=i}Pn=null}return e}function uf(e,t){do{var r=xe;try{if(ac(),Na.current=ts,es){for(var i=le.memoizedState;i!==null;){var a=i.queue;a!==null&&(a.pending=null),i=i.next}es=!1}if(_n=0,ve=ye=le=null,di=!1,Ci=0,yc.current=null,r===null||r.return===null){we=1,Ti=t,xe=null;break}e:{var s=e,o=r.return,l=r,c=t;if(t=Ee,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,h=l,u=h.tag;if(!(h.mode&1)&&(u===0||u===11||u===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var E=Ud(o);if(E!==null){E.flags&=-257,_d(E,o,l,s,t),E.mode&1&&Fd(s,d,t),t=E,c=d;var y=t.updateQueue;if(y===null){var S=new Set;S.add(c),t.updateQueue=S}else y.add(c);break e}else{if(!(t&1)){Fd(s,d,t),Ac();break e}c=Error(O(426))}}else if(se&&l.mode&1){var M=Ud(o);if(M!==null){!(M.flags&65536)&&(M.flags|=256),_d(M,o,l,s,t),rc(Sr(c,l));break e}}s=c=Sr(c,l),we!==4&&(we=2),hi===null?hi=[s]:hi.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,t&=-t,s.lanes|=t;var p=qp(s,c,t);Od(s,p);break e;case 1:l=c;var f=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof f.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(un===null||!un.has(x)))){s.flags|=65536,t&=-t,s.lanes|=t;var b=Yp(s,l,t);Od(s,b);break e}}s=s.return}while(s!==null)}ff(r)}catch(v){t=v,xe===r&&r!==null&&(xe=r=r.return);continue}break}while(!0)}function hf(){var e=ns.current;return ns.current=ts,e===null?ts:e}function Ac(){(we===0||we===3||we===2)&&(we=4),je===null||!(Wn&268435455)&&!(js&268435455)||en(je,Ee)}function as(e,t){var r=Y;Y|=2;var i=hf();(je!==e||Ee!==t)&&(zt=null,In(e,t));do try{_x();break}catch(a){uf(e,a)}while(!0);if(ac(),Y=r,ns.current=i,xe!==null)throw Error(O(261));return je=null,Ee=0,we}function _x(){for(;xe!==null;)pf(xe)}function Wx(){for(;xe!==null&&!pg();)pf(xe)}function pf(e){var t=gf(e.alternate,e,Je);e.memoizedProps=e.pendingProps,t===null?ff(e):xe=t,yc.current=null}function ff(e){var t=e;do{var r=t.alternate;if(e=t.return,t.flags&32768){if(r=zx(r,t),r!==null){r.flags&=32767,xe=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{we=6,xe=null;return}}else if(r=Lx(r,t,Je),r!==null){xe=r;return}if(t=t.sibling,t!==null){xe=t;return}xe=t=e}while(t!==null);we===0&&(we=5)}function Mn(e,t,r){var i=X,a=ct.transition;try{ct.transition=null,X=1,Hx(e,t,r,i)}finally{ct.transition=a,X=i}return null}function Hx(e,t,r,i){do wr();while(nn!==null);if(Y&6)throw Error(O(327));r=e.finishedWork;var a=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(O(177));e.callbackNode=null,e.callbackPriority=0;var s=r.lanes|r.childLanes;if(Ag(e,s),e===je&&(xe=je=null,Ee=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||da||(da=!0,xf(Ua,function(){return wr(),null})),s=(r.flags&15990)!==0,r.subtreeFlags&15990||s){s=ct.transition,ct.transition=null;var o=X;X=1;var l=Y;Y|=4,yc.current=null,Bx(e,r),lf(r,e),cx(Xo),Wa=!!Ko,Xo=Ko=null,e.current=r,Dx(r),fg(),Y=l,X=o,ct.transition=s}else e.current=r;if(da&&(da=!1,nn=e,is=a),s=e.pendingLanes,s===0&&(un=null),xg(r.stateNode),Ye(e,he()),t!==null)for(i=e.onRecoverableError,r=0;r<t.length;r++)a=t[r],i(a.value,{componentStack:a.stack,digest:a.digest});if(rs)throw rs=!1,e=gl,gl=null,e;return is&1&&e.tag!==0&&wr(),s=e.pendingLanes,s&1?e===xl?pi++:(pi=0,xl=e):pi=0,vn(),null}function wr(){if(nn!==null){var e=qh(is),t=ct.transition,r=X;try{if(ct.transition=null,X=16>e?16:e,nn===null)var i=!1;else{if(e=nn,nn=null,is=0,Y&6)throw Error(O(331));var a=Y;for(Y|=4,B=e.current;B!==null;){var s=B,o=s.child;if(B.flags&16){var l=s.deletions;if(l!==null){for(var c=0;c<l.length;c++){var d=l[c];for(B=d;B!==null;){var h=B;switch(h.tag){case 0:case 11:case 15:ui(8,h,s)}var u=h.child;if(u!==null)u.return=h,B=u;else for(;B!==null;){h=B;var m=h.sibling,E=h.return;if(af(h),h===d){B=null;break}if(m!==null){m.return=E,B=m;break}B=E}}}var y=s.alternate;if(y!==null){var S=y.child;if(S!==null){y.child=null;do{var M=S.sibling;S.sibling=null,S=M}while(S!==null)}}B=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,B=o;else e:for(;B!==null;){if(s=B,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ui(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,B=p;break e}B=s.return}}var f=e.current;for(B=f;B!==null;){o=B;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,B=x;else e:for(o=f;B!==null;){if(l=B,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:bs(9,l)}}catch(v){ue(l,l.return,v)}if(l===o){B=null;break e}var b=l.sibling;if(b!==null){b.return=l.return,B=b;break e}B=l.return}}if(Y=a,vn(),Rt&&typeof Rt.onPostCommitFiberRoot=="function")try{Rt.onPostCommitFiberRoot(ps,e)}catch{}i=!0}return i}finally{X=r,ct.transition=t}}return!1}function eu(e,t,r){t=Sr(r,t),t=qp(e,t,1),e=dn(e,t,1),t=De(),e!==null&&(Fi(e,1,t),Ye(e,t))}function ue(e,t,r){if(e.tag===3)eu(e,e,r);else for(;t!==null;){if(t.tag===3){eu(t,e,r);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(un===null||!un.has(i))){e=Sr(r,e),e=Yp(t,e,1),t=dn(t,e,1),e=De(),t!==null&&(Fi(t,1,e),Ye(t,e));break}}t=t.return}}function $x(e,t,r){var i=e.pingCache;i!==null&&i.delete(t),t=De(),e.pingedLanes|=e.suspendedLanes&r,je===e&&(Ee&r)===r&&(we===4||we===3&&(Ee&130023424)===Ee&&500>he()-vc?In(e,0):wc|=r),Ye(e,t)}function mf(e,t){t===0&&(e.mode&1?(t=ea,ea<<=1,!(ea&130023424)&&(ea=4194304)):t=1);var r=De();e=Ht(e,t),e!==null&&(Fi(e,t,r),Ye(e,r))}function Vx(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),mf(e,r)}function Gx(e,t){var r=0;switch(e.tag){case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(r=a.retryLane);break;case 19:i=e.stateNode;break;default:throw Error(O(314))}i!==null&&i.delete(t),mf(e,r)}var gf;gf=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ge.current)Ve=!0;else{if(!(e.lanes&r)&&!(t.flags&128))return Ve=!1,Ox(e,t,r);Ve=!!(e.flags&131072)}else Ve=!1,se&&t.flags&1048576&&wp(t,Ka,t.index);switch(t.lanes=0,t.tag){case 2:var i=t.type;Ra(e,t),e=t.pendingProps;var a=jr(t,ze.current);yr(t,r),a=pc(null,t,i,e,a,r);var s=fc();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,qe(i)?(s=!0,qa(t)):s=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,lc(t),a.updater=vs,t.stateNode=a,a._reactInternals=t,al(t,i,e,r),t=ll(null,t,i,!0,s,r)):(t.tag=0,se&&s&&tc(t),Be(null,t,a,r),t=t.child),t;case 16:i=t.elementType;e:{switch(Ra(e,t),e=t.pendingProps,a=i._init,i=a(i._payload),t.type=i,a=t.tag=Yx(i),e=xt(i,e),a){case 0:t=ol(null,t,i,e,r);break e;case 1:t=$d(null,t,i,e,r);break e;case 11:t=Wd(null,t,i,e,r);break e;case 14:t=Hd(null,t,i,xt(i.type,e),r);break e}throw Error(O(306,i,""))}return t;case 0:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:xt(i,a),ol(e,t,i,a,r);case 1:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:xt(i,a),$d(e,t,i,a,r);case 3:e:{if(Zp(t),e===null)throw Error(O(387));i=t.pendingProps,s=t.memoizedState,a=s.element,Ep(e,t),Za(t,i,null,r);var o=t.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){a=Sr(Error(O(423)),t),t=Vd(e,t,i,r,a);break e}else if(i!==a){a=Sr(Error(O(424)),t),t=Vd(e,t,i,r,a);break e}else for(et=cn(t.stateNode.containerInfo.firstChild),tt=t,se=!0,wt=null,r=Ap(t,null,i,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Ar(),i===a){t=$t(e,t,r);break e}Be(e,t,i,r)}t=t.child}return t;case 5:return Sp(t),e===null&&nl(t),i=t.type,a=t.pendingProps,s=e!==null?e.memoizedProps:null,o=a.children,Qo(i,a)?o=null:s!==null&&Qo(i,s)&&(t.flags|=32),Qp(e,t),Be(e,t,o,r),t.child;case 6:return e===null&&nl(t),null;case 13:return Jp(e,t,r);case 4:return cc(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=kr(t,null,i,r):Be(e,t,i,r),t.child;case 11:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:xt(i,a),Wd(e,t,i,a,r);case 7:return Be(e,t,t.pendingProps,r),t.child;case 8:return Be(e,t,t.pendingProps.children,r),t.child;case 12:return Be(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(i=t.type._context,a=t.pendingProps,s=t.memoizedProps,o=a.value,te(Xa,i._currentValue),i._currentValue=o,s!==null)if(At(s.value,o)){if(s.children===a.children&&!Ge.current){t=$t(e,t,r);break e}}else for(s=t.child,s!==null&&(s.return=t);s!==null;){var l=s.dependencies;if(l!==null){o=s.child;for(var c=l.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=Ft(-1,r&-r),c.tag=2;var d=s.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?c.next=c:(c.next=h.next,h.next=c),d.pending=c}}s.lanes|=r,c=s.alternate,c!==null&&(c.lanes|=r),rl(s.return,r,t),l.lanes|=r;break}c=c.next}}else if(s.tag===10)o=s.type===t.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(O(341));o.lanes|=r,l=o.alternate,l!==null&&(l.lanes|=r),rl(o,r,t),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===t){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Be(e,t,a.children,r),t=t.child}return t;case 9:return a=t.type,i=t.pendingProps.children,yr(t,r),a=dt(a),i=i(a),t.flags|=1,Be(e,t,i,r),t.child;case 14:return i=t.type,a=xt(i,t.pendingProps),a=xt(i.type,a),Hd(e,t,i,a,r);case 15:return Kp(e,t,t.type,t.pendingProps,r);case 17:return i=t.type,a=t.pendingProps,a=t.elementType===i?a:xt(i,a),Ra(e,t),t.tag=1,qe(i)?(e=!0,qa(t)):e=!1,yr(t,r),Gp(t,i,a),al(t,i,a,r),ll(null,t,i,!0,e,r);case 19:return ef(e,t,r);case 22:return Xp(e,t,r)}throw Error(O(156,t.tag))};function xf(e,t){return Hh(e,t)}function qx(e,t,r,i){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function lt(e,t,r,i){return new qx(e,t,r,i)}function kc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Yx(e){if(typeof e=="function")return kc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Hl)return 11;if(e===$l)return 14}return 2}function pn(e,t){var r=e.alternate;return r===null?(r=lt(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Pa(e,t,r,i,a,s){var o=2;if(i=e,typeof e=="function")kc(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case nr:return Bn(r.children,a,s,t);case Wl:o=8,a|=8;break;case Ro:return e=lt(12,r,t,a|2),e.elementType=Ro,e.lanes=s,e;case Mo:return e=lt(13,r,t,a),e.elementType=Mo,e.lanes=s,e;case To:return e=lt(19,r,t,a),e.elementType=To,e.lanes=s,e;case Sh:return As(r,a,s,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case kh:o=10;break e;case Eh:o=9;break e;case Hl:o=11;break e;case $l:o=14;break e;case Qt:o=16,i=null;break e}throw Error(O(130,e==null?e:typeof e,""))}return t=lt(o,r,t,a),t.elementType=e,t.type=i,t.lanes=s,t}function Bn(e,t,r,i){return e=lt(7,e,i,t),e.lanes=r,e}function As(e,t,r,i){return e=lt(22,e,i,t),e.elementType=Sh,e.lanes=r,e.stateNode={isHidden:!1},e}function ao(e,t,r){return e=lt(6,e,null,t),e.lanes=r,e}function so(e,t,r){return t=lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Kx(e,t,r,i,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Us(0),this.expirationTimes=Us(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Us(0),this.identifierPrefix=i,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Ec(e,t,r,i,a,s,o,l,c){return e=new Kx(e,t,r,l,c),t===1?(t=1,s===!0&&(t|=8)):t=0,s=lt(3,null,null,t),e.current=s,s.stateNode=e,s.memoizedState={element:i,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},lc(s),e}function Xx(e,t,r){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:tr,key:i==null?null:""+i,children:e,containerInfo:t,implementation:r}}function yf(e){if(!e)return gn;e=e._reactInternals;e:{if(Kn(e)!==e||e.tag!==1)throw Error(O(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(qe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(O(171))}if(e.tag===1){var r=e.type;if(qe(r))return xp(e,r,t)}return t}function wf(e,t,r,i,a,s,o,l,c){return e=Ec(r,i,!0,e,a,s,o,l,c),e.context=yf(null),r=e.current,i=De(),a=hn(r),s=Ft(i,a),s.callback=t??null,dn(r,s,a),e.current.lanes=a,Fi(e,a,i),Ye(e,i),e}function ks(e,t,r,i){var a=t.current,s=De(),o=hn(a);return r=yf(r),t.context===null?t.context=r:t.pendingContext=r,t=Ft(s,o),t.payload={element:e},i=i===void 0?null:i,i!==null&&(t.callback=i),e=dn(a,t,o),e!==null&&(jt(e,a,o,s),Sa(e,a,o)),o}function ss(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function tu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Sc(e,t){tu(e,t),(e=e.alternate)&&tu(e,t)}function Qx(){return null}var vf=typeof reportError=="function"?reportError:function(e){console.error(e)};function Nc(e){this._internalRoot=e}Es.prototype.render=Nc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(O(409));ks(e,t,null,null)};Es.prototype.unmount=Nc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Hn(function(){ks(null,e,null,null)}),t[Wt]=null}};function Es(e){this._internalRoot=e}Es.prototype.unstable_scheduleHydration=function(e){if(e){var t=Xh();e={blockedOn:null,target:e,priority:t};for(var r=0;r<Jt.length&&t!==0&&t<Jt[r].priority;r++);Jt.splice(r,0,e),r===0&&Zh(e)}};function Cc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ss(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function nu(){}function Zx(e,t,r,i,a){if(a){if(typeof i=="function"){var s=i;i=function(){var d=ss(o);s.call(d)}}var o=wf(t,i,e,0,null,!1,!1,"",nu);return e._reactRootContainer=o,e[Wt]=o.current,Ai(e.nodeType===8?e.parentNode:e),Hn(),o}for(;a=e.lastChild;)e.removeChild(a);if(typeof i=="function"){var l=i;i=function(){var d=ss(c);l.call(d)}}var c=Ec(e,0,!1,null,null,!1,!1,"",nu);return e._reactRootContainer=c,e[Wt]=c.current,Ai(e.nodeType===8?e.parentNode:e),Hn(function(){ks(t,c,r,i)}),c}function Ns(e,t,r,i,a){var s=r._reactRootContainer;if(s){var o=s;if(typeof a=="function"){var l=a;a=function(){var c=ss(o);l.call(c)}}ks(t,o,e,a)}else o=Zx(r,t,e,a,i);return ss(o)}Yh=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=ni(t.pendingLanes);r!==0&&(ql(t,r|1),Ye(t,he()),!(Y&6)&&(Nr=he()+500,vn()))}break;case 13:Hn(function(){var i=Ht(e,1);if(i!==null){var a=De();jt(i,e,1,a)}}),Sc(e,1)}};Yl=function(e){if(e.tag===13){var t=Ht(e,134217728);if(t!==null){var r=De();jt(t,e,134217728,r)}Sc(e,134217728)}};Kh=function(e){if(e.tag===13){var t=hn(e),r=Ht(e,t);if(r!==null){var i=De();jt(r,e,t,i)}Sc(e,t)}};Xh=function(){return X};Qh=function(e,t){var r=X;try{return X=e,t()}finally{X=r}};_o=function(e,t,r){switch(t){case"input":if(Lo(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var i=r[t];if(i!==e&&i.form===e.form){var a=xs(i);if(!a)throw Error(O(90));Ch(i),Lo(i,a)}}}break;case"textarea":Mh(e,r);break;case"select":t=r.value,t!=null&&fr(e,!!r.multiple,t,!1)}};Bh=bc;Dh=Hn;var Jx={usingClientEntryPoint:!1,Events:[_i,sr,xs,zh,Ih,bc]},Yr={findFiberByHostInstance:Tn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},e1={bundleType:Yr.bundleType,version:Yr.version,rendererPackageName:Yr.rendererPackageName,rendererConfig:Yr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Vt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=_h(e),e===null?null:e.stateNode},findFiberByHostInstance:Yr.findFiberByHostInstance||Qx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ua=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ua.isDisabled&&ua.supportsFiber)try{ps=ua.inject(e1),Rt=ua}catch{}}rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jx;rt.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Cc(t))throw Error(O(200));return Xx(e,t,null,r)};rt.createRoot=function(e,t){if(!Cc(e))throw Error(O(299));var r=!1,i="",a=vf;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Ec(e,1,!1,null,null,r,!1,i,a),e[Wt]=t.current,Ai(e.nodeType===8?e.parentNode:e),new Nc(t)};rt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(O(188)):(e=Object.keys(e).join(","),Error(O(268,e)));return e=_h(t),e=e===null?null:e.stateNode,e};rt.flushSync=function(e){return Hn(e)};rt.hydrate=function(e,t,r){if(!Ss(t))throw Error(O(200));return Ns(null,e,t,!0,r)};rt.hydrateRoot=function(e,t,r){if(!Cc(e))throw Error(O(405));var i=r!=null&&r.hydratedSources||null,a=!1,s="",o=vf;if(r!=null&&(r.unstable_strictMode===!0&&(a=!0),r.identifierPrefix!==void 0&&(s=r.identifierPrefix),r.onRecoverableError!==void 0&&(o=r.onRecoverableError)),t=wf(t,null,e,1,r??null,a,!1,s,o),e[Wt]=t.current,Ai(e),i)for(e=0;e<i.length;e++)r=i[e],a=r._getVersion,a=a(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,a]:t.mutableSourceEagerHydrationData.push(r,a);return new Es(t)};rt.render=function(e,t,r){if(!Ss(t))throw Error(O(200));return Ns(null,e,t,!1,r)};rt.unmountComponentAtNode=function(e){if(!Ss(e))throw Error(O(40));return e._reactRootContainer?(Hn(function(){Ns(null,null,e,!1,function(){e._reactRootContainer=null,e[Wt]=null})}),!0):!1};rt.unstable_batchedUpdates=bc;rt.unstable_renderSubtreeIntoContainer=function(e,t,r,i){if(!Ss(r))throw Error(O(200));if(e==null||e._reactInternals===void 0)throw Error(O(38));return Ns(e,t,r,!1,i)};rt.version="18.3.1-next-f1338f8080-20240426";function bf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bf)}catch(e){console.error(e)}}bf(),vh.exports=rt;var t1=vh.exports,ru=t1;No.createRoot=ru.createRoot,No.hydrateRoot=ru.hydrateRoot;const n1="modulepreload",r1=function(e){return"/"+e},iu={},i1=function(t,r,i){let a=Promise.resolve();if(r&&r.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));a=Promise.allSettled(r.map(c=>{if(c=r1(c),c in iu)return;iu[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":n1,d||(u.as="script"),u.crossOrigin="",u.href=c,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((m,E)=>{u.addEventListener("load",m),u.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return a.then(o=>{for(const l of o||[])l.status==="rejected"&&s(l.reason);return t().catch(s)})};/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Pi(){return Pi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)({}).hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},Pi.apply(null,arguments)}var rn;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(rn||(rn={}));const au="popstate";function a1(e){e===void 0&&(e={});function t(i,a){let{pathname:s,search:o,hash:l}=i.location;return vl("",{pathname:s,search:o,hash:l},a.state&&a.state.usr||null,a.state&&a.state.key||"default")}function r(i,a){return typeof a=="string"?a:os(a)}return o1(t,r,null,e)}function pe(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function jf(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function s1(){return Math.random().toString(36).substr(2,8)}function su(e,t){return{usr:e.state,key:e.key,idx:t}}function vl(e,t,r,i){return r===void 0&&(r=null),Pi({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Lr(t):t,{state:r,key:t&&t.key||i||s1()})}function os(e){let{pathname:t="/",search:r="",hash:i=""}=e;return r&&r!=="?"&&(t+=r.charAt(0)==="?"?r:"?"+r),i&&i!=="#"&&(t+=i.charAt(0)==="#"?i:"#"+i),t}function Lr(e){let t={};if(e){let r=e.indexOf("#");r>=0&&(t.hash=e.substr(r),e=e.substr(0,r));let i=e.indexOf("?");i>=0&&(t.search=e.substr(i),e=e.substr(0,i)),e&&(t.pathname=e)}return t}function o1(e,t,r,i){i===void 0&&(i={});let{window:a=document.defaultView,v5Compat:s=!1}=i,o=a.history,l=rn.Pop,c=null,d=h();d==null&&(d=0,o.replaceState(Pi({},o.state,{idx:d}),""));function h(){return(o.state||{idx:null}).idx}function u(){l=rn.Pop;let M=h(),p=M==null?null:M-d;d=M,c&&c({action:l,location:S.location,delta:p})}function m(M,p){l=rn.Push;let f=vl(S.location,M,p);d=h()+1;let x=su(f,d),b=S.createHref(f);try{o.pushState(x,"",b)}catch(v){if(v instanceof DOMException&&v.name==="DataCloneError")throw v;a.location.assign(b)}s&&c&&c({action:l,location:S.location,delta:1})}function E(M,p){l=rn.Replace;let f=vl(S.location,M,p);d=h();let x=su(f,d),b=S.createHref(f);o.replaceState(x,"",b),s&&c&&c({action:l,location:S.location,delta:0})}function y(M){let p=a.location.origin!=="null"?a.location.origin:a.location.href,f=typeof M=="string"?M:os(M);return f=f.replace(/ $/,"%20"),pe(p,"No window.location.(origin|href) available to create URL for href: "+f),new URL(f,p)}let S={get action(){return l},get location(){return e(a,o)},listen(M){if(c)throw new Error("A history only accepts one active listener");return a.addEventListener(au,u),c=M,()=>{a.removeEventListener(au,u),c=null}},createHref(M){return t(a,M)},createURL:y,encodeLocation(M){let p=y(M);return{pathname:p.pathname,search:p.search,hash:p.hash}},push:m,replace:E,go(M){return o.go(M)}};return S}var ou;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(ou||(ou={}));function l1(e,t,r){return r===void 0&&(r="/"),c1(e,t,r)}function c1(e,t,r,i){let a=typeof t=="string"?Lr(t):t,s=Rc(a.pathname||"/",r);if(s==null)return null;let o=Af(e);d1(o);let l=null,c=j1(s);for(let d=0;l==null&&d<o.length;++d)l=w1(o[d],c);return l}function Af(e,t,r,i){t===void 0&&(t=[]),r===void 0&&(r=[]),i===void 0&&(i="");let a=(s,o,l)=>{let c={relativePath:l===void 0?s.path||"":l,caseSensitive:s.caseSensitive===!0,childrenIndex:o,route:s};c.relativePath.startsWith("/")&&(pe(c.relativePath.startsWith(i),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+i+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(i.length));let d=fn([i,c.relativePath]),h=r.concat(c);s.children&&s.children.length>0&&(pe(s.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),Af(s.children,t,h,d)),!(s.path==null&&!s.index)&&t.push({path:d,score:x1(d,s.index),routesMeta:h})};return e.forEach((s,o)=>{var l;if(s.path===""||!((l=s.path)!=null&&l.includes("?")))a(s,o);else for(let c of kf(s.path))a(s,o,c)}),t}function kf(e){let t=e.split("/");if(t.length===0)return[];let[r,...i]=t,a=r.endsWith("?"),s=r.replace(/\?$/,"");if(i.length===0)return a?[s,""]:[s];let o=kf(i.join("/")),l=[];return l.push(...o.map(c=>c===""?s:[s,c].join("/"))),a&&l.push(...o),l.map(c=>e.startsWith("/")&&c===""?"/":c)}function d1(e){e.sort((t,r)=>t.score!==r.score?r.score-t.score:y1(t.routesMeta.map(i=>i.childrenIndex),r.routesMeta.map(i=>i.childrenIndex)))}const u1=/^:[\w-]+$/,h1=3,p1=2,f1=1,m1=10,g1=-2,lu=e=>e==="*";function x1(e,t){let r=e.split("/"),i=r.length;return r.some(lu)&&(i+=g1),t&&(i+=p1),r.filter(a=>!lu(a)).reduce((a,s)=>a+(u1.test(s)?h1:s===""?f1:m1),i)}function y1(e,t){return e.length===t.length&&e.slice(0,-1).every((i,a)=>i===t[a])?e[e.length-1]-t[t.length-1]:0}function w1(e,t,r){let{routesMeta:i}=e,a={},s="/",o=[];for(let l=0;l<i.length;++l){let c=i[l],d=l===i.length-1,h=s==="/"?t:t.slice(s.length)||"/",u=v1({path:c.relativePath,caseSensitive:c.caseSensitive,end:d},h),m=c.route;if(!u)return null;Object.assign(a,u.params),o.push({params:a,pathname:fn([s,u.pathname]),pathnameBase:E1(fn([s,u.pathnameBase])),route:m}),u.pathnameBase!=="/"&&(s=fn([s,u.pathnameBase]))}return o}function v1(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[r,i]=b1(e.path,e.caseSensitive,e.end),a=t.match(r);if(!a)return null;let s=a[0],o=s.replace(/(.)\/+$/,"$1"),l=a.slice(1);return{params:i.reduce((d,h,u)=>{let{paramName:m,isOptional:E}=h;if(m==="*"){let S=l[u]||"";o=s.slice(0,s.length-S.length).replace(/(.)\/+$/,"$1")}const y=l[u];return E&&!y?d[m]=void 0:d[m]=(y||"").replace(/%2F/g,"/"),d},{}),pathname:s,pathnameBase:o,pattern:e}}function b1(e,t,r){t===void 0&&(t=!1),r===void 0&&(r=!0),jf(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let i=[],a="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,l,c)=>(i.push({paramName:l,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(i.push({paramName:"*"}),a+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?a+="\\/*$":e!==""&&e!=="/"&&(a+="(?:(?=\\/|$))"),[new RegExp(a,t?void 0:"i"),i]}function j1(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return jf(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function Rc(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let r=t.endsWith("/")?t.length-1:t.length,i=e.charAt(r);return i&&i!=="/"?null:e.slice(r)||"/"}function A1(e,t){t===void 0&&(t="/");let{pathname:r,search:i="",hash:a=""}=typeof e=="string"?Lr(e):e,s;return r?(r=Ef(r),r.startsWith("/")?s=cu(r.substring(1),"/"):s=cu(r,t)):s=t,{pathname:s,search:S1(i),hash:N1(a)}}function cu(e,t){let r=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(a=>{a===".."?r.length>1&&r.pop():a!=="."&&r.push(a)}),r.length>1?r.join("/"):"/"}function oo(e,t,r,i){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(i)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function k1(e){return e.filter((t,r)=>r===0||t.route.path&&t.route.path.length>0)}function Mc(e,t){let r=k1(e);return t?r.map((i,a)=>a===r.length-1?i.pathname:i.pathnameBase):r.map(i=>i.pathnameBase)}function Tc(e,t,r,i){i===void 0&&(i=!1);let a;typeof e=="string"?a=Lr(e):(a=Pi({},e),pe(!a.pathname||!a.pathname.includes("?"),oo("?","pathname","search",a)),pe(!a.pathname||!a.pathname.includes("#"),oo("#","pathname","hash",a)),pe(!a.search||!a.search.includes("#"),oo("#","search","hash",a)));let s=e===""||a.pathname==="",o=s?"/":a.pathname,l;if(o==null)l=r;else{let u=t.length-1;if(!i&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),u-=1;a.pathname=m.join("/")}l=u>=0?t[u]:"/"}let c=A1(a,l),d=o&&o!=="/"&&o.endsWith("/"),h=(s||o===".")&&r.endsWith("/");return!c.pathname.endsWith("/")&&(d||h)&&(c.pathname+="/"),c}const Ef=e=>e.replace(/\/\/+/g,"/"),fn=e=>Ef(e.join("/")),E1=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),S1=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,N1=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function C1(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const Sf=["post","put","patch","delete"];new Set(Sf);const R1=["get",...Sf];new Set(R1);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Oi(){return Oi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)({}).hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},Oi.apply(null,arguments)}const Pc=j.createContext(null),M1=j.createContext(null),bn=j.createContext(null),Cs=j.createContext(null),Gt=j.createContext({outlet:null,matches:[],isDataRoute:!1}),Nf=j.createContext(null);function T1(e,t){let{relative:r}=t===void 0?{}:t;zr()||pe(!1);let{basename:i,navigator:a}=j.useContext(bn),{hash:s,pathname:o,search:l}=Rf(e,{relative:r}),c=o;return i!=="/"&&(c=o==="/"?i:fn([i,o])),a.createHref({pathname:c,search:l,hash:s})}function zr(){return j.useContext(Cs)!=null}function Xn(){return zr()||pe(!1),j.useContext(Cs).location}function Cf(e){j.useContext(bn).static||j.useLayoutEffect(e)}function Tt(){let{isDataRoute:e}=j.useContext(Gt);return e?$1():P1()}function P1(){zr()||pe(!1);let e=j.useContext(Pc),{basename:t,future:r,navigator:i}=j.useContext(bn),{matches:a}=j.useContext(Gt),{pathname:s}=Xn(),o=JSON.stringify(Mc(a,r.v7_relativeSplatPath)),l=j.useRef(!1);return Cf(()=>{l.current=!0}),j.useCallback(function(d,h){if(h===void 0&&(h={}),!l.current)return;if(typeof d=="number"){i.go(d);return}let u=Tc(d,JSON.parse(o),s,h.relative==="path");e==null&&t!=="/"&&(u.pathname=u.pathname==="/"?t:fn([t,u.pathname])),(h.replace?i.replace:i.push)(u,h.state,h)},[t,i,o,s,e])}function Ir(){let{matches:e}=j.useContext(Gt),t=e[e.length-1];return t?t.params:{}}function Rf(e,t){let{relative:r}=t===void 0?{}:t,{future:i}=j.useContext(bn),{matches:a}=j.useContext(Gt),{pathname:s}=Xn(),o=JSON.stringify(Mc(a,i.v7_relativeSplatPath));return j.useMemo(()=>Tc(e,JSON.parse(o),s,r==="path"),[e,o,s,r])}function O1(e,t){return L1(e,t)}function L1(e,t,r,i){zr()||pe(!1);let{navigator:a}=j.useContext(bn),{matches:s}=j.useContext(Gt),o=s[s.length-1],l=o?o.params:{};o&&o.pathname;let c=o?o.pathnameBase:"/";o&&o.route;let d=Xn(),h;if(t){var u;let M=typeof t=="string"?Lr(t):t;c==="/"||(u=M.pathname)!=null&&u.startsWith(c)||pe(!1),h=M}else h=d;let m=h.pathname||"/",E=m;if(c!=="/"){let M=c.replace(/^\//,"").split("/");E="/"+m.replace(/^\//,"").split("/").slice(M.length).join("/")}let y=l1(e,{pathname:E}),S=F1(y&&y.map(M=>Object.assign({},M,{params:Object.assign({},l,M.params),pathname:fn([c,a.encodeLocation?a.encodeLocation(M.pathname).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?c:fn([c,a.encodeLocation?a.encodeLocation(M.pathnameBase).pathname:M.pathnameBase])})),s,r,i);return t&&S?j.createElement(Cs.Provider,{value:{location:Oi({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:rn.Pop}},S):S}function z1(){let e=H1(),t=C1(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),r=e instanceof Error?e.stack:null,a={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return j.createElement(j.Fragment,null,j.createElement("h2",null,"Unexpected Application Error!"),j.createElement("h3",{style:{fontStyle:"italic"}},t),r?j.createElement("pre",{style:a},r):null,null)}const I1=j.createElement(z1,null);class B1 extends j.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,r){return r.location!==t.location||r.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:r.error,location:r.location,revalidation:t.revalidation||r.revalidation}}componentDidCatch(t,r){console.error("React Router caught the following error during render",t,r)}render(){return this.state.error!==void 0?j.createElement(Gt.Provider,{value:this.props.routeContext},j.createElement(Nf.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function D1(e){let{routeContext:t,match:r,children:i}=e,a=j.useContext(Pc);return a&&a.static&&a.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=r.route.id),j.createElement(Gt.Provider,{value:t},i)}function F1(e,t,r,i){var a;if(t===void 0&&(t=[]),r===void 0&&(r=null),i===void 0&&(i=null),e==null){var s;if(!r)return null;if(r.errors)e=r.matches;else if((s=i)!=null&&s.v7_partialHydration&&t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let o=e,l=(a=r)==null?void 0:a.errors;if(l!=null){let h=o.findIndex(u=>u.route.id&&(l==null?void 0:l[u.route.id])!==void 0);h>=0||pe(!1),o=o.slice(0,Math.min(o.length,h+1))}let c=!1,d=-1;if(r&&i&&i.v7_partialHydration)for(let h=0;h<o.length;h++){let u=o[h];if((u.route.HydrateFallback||u.route.hydrateFallbackElement)&&(d=h),u.route.id){let{loaderData:m,errors:E}=r,y=u.route.loader&&m[u.route.id]===void 0&&(!E||E[u.route.id]===void 0);if(u.route.lazy||y){c=!0,d>=0?o=o.slice(0,d+1):o=[o[0]];break}}}return o.reduceRight((h,u,m)=>{let E,y=!1,S=null,M=null;r&&(E=l&&u.route.id?l[u.route.id]:void 0,S=u.route.errorElement||I1,c&&(d<0&&m===0?(V1("route-fallback"),y=!0,M=null):d===m&&(y=!0,M=u.route.hydrateFallbackElement||null)));let p=t.concat(o.slice(0,m+1)),f=()=>{let x;return E?x=S:y?x=M:u.route.Component?x=j.createElement(u.route.Component,null):u.route.element?x=u.route.element:x=h,j.createElement(D1,{match:u,routeContext:{outlet:h,matches:p,isDataRoute:r!=null},children:x})};return r&&(u.route.ErrorBoundary||u.route.errorElement||m===0)?j.createElement(B1,{location:r.location,revalidation:r.revalidation,component:S,error:E,children:f(),routeContext:{outlet:null,matches:p,isDataRoute:!0}}):f()},null)}var Mf=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(Mf||{}),Tf=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(Tf||{});function U1(e){let t=j.useContext(Pc);return t||pe(!1),t}function _1(e){let t=j.useContext(M1);return t||pe(!1),t}function W1(e){let t=j.useContext(Gt);return t||pe(!1),t}function Pf(e){let t=W1(),r=t.matches[t.matches.length-1];return r.route.id||pe(!1),r.route.id}function H1(){var e;let t=j.useContext(Nf),r=_1(),i=Pf();return t!==void 0?t:(e=r.errors)==null?void 0:e[i]}function $1(){let{router:e}=U1(Mf.UseNavigateStable),t=Pf(Tf.UseNavigateStable),r=j.useRef(!1);return Cf(()=>{r.current=!0}),j.useCallback(function(a,s){s===void 0&&(s={}),r.current&&(typeof a=="number"?e.navigate(a):e.navigate(a,Oi({fromRouteId:t},s)))},[e,t])}const du={};function V1(e,t,r){du[e]||(du[e]=!0)}function G1(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Cr(e){let{to:t,replace:r,state:i,relative:a}=e;zr()||pe(!1);let{future:s,static:o}=j.useContext(bn),{matches:l}=j.useContext(Gt),{pathname:c}=Xn(),d=Tt(),h=Tc(t,Mc(l,s.v7_relativeSplatPath),c,a==="path"),u=JSON.stringify(h);return j.useEffect(()=>d(JSON.parse(u),{replace:r,state:i,relative:a}),[d,u,a,r,i]),null}function ee(e){pe(!1)}function q1(e){let{basename:t="/",children:r=null,location:i,navigationType:a=rn.Pop,navigator:s,static:o=!1,future:l}=e;zr()&&pe(!1);let c=t.replace(/^\/*/,"/"),d=j.useMemo(()=>({basename:c,navigator:s,static:o,future:Oi({v7_relativeSplatPath:!1},l)}),[c,l,s,o]);typeof i=="string"&&(i=Lr(i));let{pathname:h="/",search:u="",hash:m="",state:E=null,key:y="default"}=i,S=j.useMemo(()=>{let M=Rc(h,c);return M==null?null:{location:{pathname:M,search:u,hash:m,state:E,key:y},navigationType:a}},[c,h,u,m,E,y,a]);return S==null?null:j.createElement(bn.Provider,{value:d},j.createElement(Cs.Provider,{children:r,value:S}))}function Y1(e){let{children:t,location:r}=e;return O1(bl(t),r)}new Promise(()=>{});function bl(e,t){t===void 0&&(t=[]);let r=[];return j.Children.forEach(e,(i,a)=>{if(!j.isValidElement(i))return;let s=[...t,a];if(i.type===j.Fragment){r.push.apply(r,bl(i.props.children,s));return}i.type!==ee&&pe(!1),!i.props.index||!i.props.children||pe(!1);let o={id:i.props.id||s.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,loader:i.props.loader,action:i.props.action,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(o.children=bl(i.props.children,s)),r.push(o)}),r}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function jl(){return jl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)({}).hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},jl.apply(null,arguments)}function K1(e,t){if(e==null)return{};var r={};for(var i in e)if({}.hasOwnProperty.call(e,i)){if(t.indexOf(i)!==-1)continue;r[i]=e[i]}return r}function X1(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Q1(e,t){return e.button===0&&(!t||t==="_self")&&!X1(e)}function Al(e){return e===void 0&&(e=""),new URLSearchParams(typeof e=="string"||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,r)=>{let i=e[r];return t.concat(Array.isArray(i)?i.map(a=>[r,a]):[[r,i]])},[]))}function Z1(e,t){let r=Al(e);return t&&t.forEach((i,a)=>{r.has(a)||t.getAll(a).forEach(s=>{r.append(a,s)})}),r}const J1=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],e0="6";try{window.__reactRouterVersion=e0}catch{}const t0="startTransition",uu=$m[t0];function n0(e){let{basename:t,children:r,future:i,window:a}=e,s=j.useRef();s.current==null&&(s.current=a1({window:a,v5Compat:!0}));let o=s.current,[l,c]=j.useState({action:o.action,location:o.location}),{v7_startTransition:d}=i||{},h=j.useCallback(u=>{d&&uu?uu(()=>c(u)):c(u)},[c,d]);return j.useLayoutEffect(()=>o.listen(h),[o,h]),j.useEffect(()=>G1(i),[i]),j.createElement(q1,{basename:t,children:r,location:l.location,navigationType:l.action,navigator:o,future:i})}const r0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",i0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,U=j.forwardRef(function(t,r){let{onClick:i,relative:a,reloadDocument:s,replace:o,state:l,target:c,to:d,preventScrollReset:h,viewTransition:u}=t,m=K1(t,J1),{basename:E}=j.useContext(bn),y,S=!1;if(typeof d=="string"&&i0.test(d)&&(y=d,r0))try{let x=new URL(window.location.href),b=d.startsWith("//")?new URL(x.protocol+d):new URL(d),v=Rc(b.pathname,E);b.origin===x.origin&&v!=null?d=v+b.search+b.hash:S=!0}catch{}let M=T1(d,{relative:a}),p=a0(d,{replace:o,state:l,target:c,preventScrollReset:h,relative:a,viewTransition:u});function f(x){i&&i(x),x.defaultPrevented||p(x)}return j.createElement("a",jl({},m,{href:y||M,onClick:S||s?i:f,ref:r,target:c}))});var hu;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(hu||(hu={}));var pu;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(pu||(pu={}));function a0(e,t){let{target:r,replace:i,state:a,preventScrollReset:s,relative:o,viewTransition:l}=t===void 0?{}:t,c=Tt(),d=Xn(),h=Rf(e,{relative:o});return j.useCallback(u=>{if(Q1(u,r)){u.preventDefault();let m=i!==void 0?i:os(d)===os(h);c(e,{replace:m,state:a,preventScrollReset:s,relative:o,viewTransition:l})}},[d,c,h,i,a,r,e,s,o,l])}function Oc(e){let t=j.useRef(Al(e)),r=j.useRef(!1),i=Xn(),a=j.useMemo(()=>Z1(i.search,r.current?null:t.current),[i.search]),s=Tt(),o=j.useCallback((l,c)=>{const d=Al(typeof l=="function"?l(a):l);r.current=!0,s("?"+d,c)},[s,a]);return[a,o]}function Of(e,t){return function(){return e.apply(t,arguments)}}const{toString:s0}=Object.prototype,{getPrototypeOf:xn}=Object,{iterator:Hi,toStringTag:Lf}=Symbol,Li=(({hasOwnProperty:e})=>(t,r)=>e.call(t,r))(Object.prototype),zf=e=>typeof e=="string"&&(e==="__proto__"||e==="constructor"||e==="prototype"),If=(e,t,r)=>e===Object.prototype||!r&&t===null,o0=e=>{if(!Object.isExtensible(e))return!1;const t=Object.getOwnPropertyNames(e);return Object.getOwnPropertySymbols&&t.push(...Object.getOwnPropertySymbols(e)),t.every(r=>{if(zf(r))return!1;const i=Object.getOwnPropertyDescriptor(e,r);return!!i&&i.configurable&&i.writable===!0})},zi=(e,t)=>{let r=e;const i=[];for(;r!=null;){if(i.indexOf(r)!==-1)return!1;i.push(r);const a=xn(r);if(If(r,a,r===e))return!1;if(Li(r,t))return!0;r=a}return!1},l0=(e,t)=>e!=null&&zi(e,t)?e[t]:void 0,c0=e=>{if(e==null||typeof e!="object"&&typeof e!="function")return e;const t=xn(e);if(t===null&&o0(e))return e;const r=Object.create(null),i=Object.create(null),a=[];let s=e;for(;s!=null&&a.indexOf(s)===-1;){a.push(s);const o=s===e?t:xn(s);if(If(s,o,s===e))break;const l=Object.getOwnPropertyNames(s);Object.getOwnPropertySymbols&&l.push(...Object.getOwnPropertySymbols(s));for(const c of l)zf(c)||Li(i,c)||(r[c]=e[c],i[c]=!0);s=o}return r},Lc=(e=>t=>{const r=s0.call(t);return e[r]||(e[r]=r.slice(8,-1).toLowerCase())})(Object.create(null)),pt=e=>(e=e.toLowerCase(),t=>Lc(t)===e),Rs=e=>t=>typeof t===e,{isArray:$n}=Array,Vn=Rs("undefined");function Br(e){return e!==null&&!Vn(e)&&e.constructor!==null&&!Vn(e.constructor)&&Ke(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const Bf=pt("ArrayBuffer");function d0(e){let t;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?t=ArrayBuffer.isView(e):t=e&&e.buffer&&Bf(e.buffer),t}const u0=Rs("string"),Ke=Rs("function"),Df=Rs("number"),Dr=e=>e!==null&&typeof e=="object",h0=e=>e===!0||e===!1,Oa=e=>{if(!Dr(e))return!1;const t=xn(e);return(t===null||t===Object.prototype||xn(t)===null)&&!zi(e,Lf)&&!zi(e,Hi)},p0=e=>{if(!Dr(e)||Br(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},f0=pt("Date"),m0=pt("File"),g0=e=>!!(e&&typeof e.uri<"u"),x0=e=>e&&typeof e.getParts<"u",y0=pt("Blob"),w0=pt("FileList"),v0=pt("Set"),b0=e=>Dr(e)&&Ke(e.pipe);function j0(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const fu=j0(),mu=typeof fu.FormData<"u"?fu.FormData:void 0,A0=e=>{if(!e)return!1;if(mu&&e instanceof mu)return!0;const t=xn(e);if(!t||t===Object.prototype||!Ke(e.append))return!1;const r=Lc(e);return r==="formdata"||r==="object"&&Ke(e.toString)&&e.toString()==="[object FormData]"},k0=pt("URLSearchParams"),[E0,S0,N0,C0]=["ReadableStream","Request","Response","Headers"].map(pt),R0=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function $i(e,t,{allOwnKeys:r=!1}={}){if(e===null||typeof e>"u")return;let i,a;if(typeof e!="object"&&(e=[e]),$n(e))for(i=0,a=e.length;i<a;i++)t.call(null,e[i],i,e);else{if(Br(e))return;const s=r?Object.getOwnPropertyNames(e):Object.keys(e),o=s.length;let l;for(i=0;i<o;i++)l=s[i],t.call(null,e[l],l,e)}}function Ff(e,t){if(Br(e))return null;t=t.toLowerCase();const r=Object.keys(e);let i=r.length,a;for(;i-- >0;)if(a=r[i],t===a.toLowerCase())return a;return null}const Ln=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Uf=e=>!Vn(e)&&e!==Ln;function kl(...e){const{caseless:t,skipUndefined:r}=Uf(this)&&this||{},i={},a=(s,o)=>{if(o==="__proto__"||o==="constructor"||o==="prototype")return;const l=t&&typeof o=="string"&&Ff(i,o)||o,c=Li(i,l)?i[l]:void 0;Oa(c)&&Oa(s)?i[l]=kl(c,s):Oa(s)?i[l]=kl({},s):$n(s)?i[l]=s.slice():(!r||!Vn(s))&&(i[l]=s)};for(let s=0,o=e.length;s<o;s++){const l=e[s];if(!l||Br(l)||($i(l,a),typeof l!="object"||$n(l)))continue;const c=Object.getOwnPropertySymbols(l);for(let d=0;d<c.length;d++){const h=c[d];_0.call(l,h)&&a(l[h],h)}}return i}const M0=(e,t,r,{allOwnKeys:i}={})=>($i(t,(a,s)=>{r&&Ke(a)?Object.defineProperty(e,s,{__proto__:null,value:Of(a,r),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,s,{__proto__:null,value:a,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:i}),e),T0=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),P0=(e,t,r,i)=>{e.prototype=Object.create(t.prototype,i),Object.defineProperty(e.prototype,"constructor",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,"super",{__proto__:null,value:t.prototype}),r&&Object.assign(e.prototype,r)},O0=(e,t,r,i)=>{let a,s,o;const l={};if(t=t||{},e==null)return t;do{for(a=Object.getOwnPropertyNames(e),s=a.length;s-- >0;)o=a[s],(!i||i(o,e,t))&&!l[o]&&(t[o]=e[o],l[o]=!0);e=r!==!1&&xn(e)}while(e&&(!r||r(e,t))&&e!==Object.prototype);return t},L0=(e,t,r)=>{e=String(e),(r===void 0||r>e.length)&&(r=e.length),r-=t.length;const i=e.indexOf(t,r);return i!==-1&&i===r},z0=e=>{if(!e)return null;if($n(e))return e;let t=e.length;if(!Df(t))return null;const r=new Array(t);for(;t-- >0;)r[t]=e[t];return r},I0=(e=>t=>e&&t instanceof e)(typeof Uint8Array<"u"&&xn(Uint8Array)),B0=(e,t)=>{const i=(e&&e[Hi]).call(e);let a;for(;(a=i.next())&&!a.done;){const s=a.value;t.call(e,s[0],s[1])}},D0=(e,t)=>{let r;const i=[];for(;(r=e.exec(t))!==null;)i.push(r);return i},F0=pt("HTMLFormElement"),U0=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(r,i,a){return i.toUpperCase()+a}),{propertyIsEnumerable:_0}=Object.prototype,W0=pt("RegExp"),_f=(e,t)=>{const r=Object.getOwnPropertyDescriptors(e),i={};$i(r,(a,s)=>{let o;(o=t(a,s,e))!==!1&&(i[s]=o||a)}),Object.defineProperties(e,i)},H0=e=>{_f(e,(t,r)=>{if(Ke(e)&&["arguments","caller","callee"].includes(r))return!1;const i=e[r];if(Ke(i)){if(t.enumerable=!1,"writable"in t){t.writable=!1;return}t.set||(t.set=()=>{throw Error("Can not rewrite read-only method '"+r+"'")})}})},$0=(e,t)=>{const r={},i=a=>{a.forEach(s=>{r[s]=!0})};return $n(e)?i(e):i(String(e).split(t)),r},V0=()=>{},G0=(e,t)=>e!=null&&Number.isFinite(e=+e)?e:t;function q0(e){return!!(e&&Ke(e.append)&&e[Lf]==="FormData"&&e[Hi])}const Y0=e=>{const t=new WeakSet,r=i=>{if(Dr(i)){if(t.has(i))return;if(Br(i))return i;if(!("toJSON"in i)){t.add(i);let a;if(v0(i)){a=[];for(const s of i){const o=r(s);!Vn(o)&&a.push(o)}}else a=$n(i)?[]:{},$i(i,(s,o)=>{const l=r(s);!Vn(l)&&(a[o]=l)});return t.delete(i),a}}return i};return r(e)},K0=pt("AsyncFunction"),X0=e=>e&&(Dr(e)||Ke(e))&&Ke(e.then)&&Ke(e.catch),Wf=((e,t)=>e?setImmediate:t?((r,i)=>(Ln.addEventListener("message",({source:a,data:s})=>{a===Ln&&s===r&&i.length&&i.shift()()},!1),a=>{i.push(a),Ln.postMessage(r,"*")}))(`axios@${Math.random()}`,[]):r=>setTimeout(r))(typeof setImmediate=="function",Ke(Ln.postMessage)),Q0=typeof queueMicrotask<"u"?queueMicrotask.bind(Ln):typeof process<"u"&&process.nextTick||Wf,Hf=e=>e!=null&&Ke(e[Hi]),Z0=e=>e!=null&&zi(e,Hi)&&Hf(e),k={isArray:$n,isArrayBuffer:Bf,isBuffer:Br,isFormData:A0,isArrayBufferView:d0,isString:u0,isNumber:Df,isBoolean:h0,isObject:Dr,isPlainObject:Oa,isEmptyObject:p0,isReadableStream:E0,isRequest:S0,isResponse:N0,isHeaders:C0,isUndefined:Vn,isDate:f0,isFile:m0,isReactNativeBlob:g0,isReactNative:x0,isBlob:y0,isRegExp:W0,isFunction:Ke,isStream:b0,isURLSearchParams:k0,isTypedArray:I0,isFileList:w0,forEach:$i,merge:kl,extend:M0,trim:R0,stripBOM:T0,inherits:P0,toFlatObject:O0,kindOf:Lc,kindOfTest:pt,endsWith:L0,toArray:z0,forEachEntry:B0,matchAll:D0,isHTMLForm:F0,hasOwnProperty:Li,hasOwnProp:Li,hasOwnInPrototypeChain:zi,getSafeProp:l0,toSafeFlatObject:c0,reduceDescriptors:_f,freezeMethods:H0,toObjectSet:$0,toCamelCase:U0,noop:V0,toFiniteNumber:G0,findKey:Ff,global:Ln,isContextDefined:Uf,isSpecCompliantForm:q0,toJSONObject:Y0,isAsyncFn:K0,isThenable:X0,setImmediate:Wf,asap:Q0,isIterable:Hf,isSafeIterable:Z0},J0=k.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),e2=e=>{const t={};let r,i,a;return e&&e.split(`
`).forEach(function(o){a=o.indexOf(":"),r=o.substring(0,a).trim().toLowerCase(),i=o.substring(a+1).trim();const l=k.hasOwnProp(t,r);!r||l&&k.hasOwnProp(J0,r)||(r==="set-cookie"?l?t[r].push(i):t[r]=[i]:t[r]=l?t[r]+", "+i:i)}),t};function t2(e){let t=0,r=e.length;for(;t<r;){const i=e.charCodeAt(t);if(i!==9&&i!==32)break;t+=1}for(;r>t;){const i=e.charCodeAt(r-1);if(i!==9&&i!==32)break;r-=1}return t===0&&r===e.length?e:e.slice(t,r)}const n2=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),r2=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function zc(e,t){return k.isArray(e)?e.map(r=>zc(r,t)):t2(String(e).replace(t,""))}const i2=e=>zc(e,n2),a2=e=>zc(e,r2);function $f(e){const t=Object.create(null);return k.forEach(e.toJSON(),(r,i)=>{t[i]=a2(r)}),t}const gu=Symbol("internals");function Kr(e){return e&&String(e).trim().toLowerCase()}function La(e){return e===!1||e==null?e:k.isArray(e)?e.map(La):i2(String(e))}function s2(e){const t=Object.create(null),r=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let i;for(;i=r.exec(e);)t[i[1]]=i[2];return t}const o2=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function lo(e){let t=0,r=e.length;for(;t<r;){const i=e.charCodeAt(t);if(i!==9&&i!==32)break;t+=1}for(;r>t;){const i=e.charCodeAt(r-1);if(i!==9&&i!==32)break;r-=1}return t===0&&r===e.length?e:e.slice(t,r)}function l2(e){const t=e.length-1;if(t<1||e.charCodeAt(0)!==34||e.charCodeAt(t)!==34)return e;let r="";for(let i=1;i<t;i++){const a=e.charCodeAt(i);if(a===34||a===92&&(i+=1,i>=t))return e;r+=e[i]}return r}function c2(e){const t=Object.create(null),r=String(e);let i=0,a=!1,s=!1;function o(l){const c=lo(r.slice(i,l)),d=c.indexOf("=");if(d<1)return;const h=lo(c.slice(0,d));if(!o2.test(h))return;const u=h.toLowerCase();if(u==="__proto__"||u==="constructor"||u==="prototype")return;const m=lo(c.slice(d+1));t[u]=l2(m)}for(let l=0;l<r.length;l++){const c=r.charCodeAt(l);a?s?s=!1:c===92?s=!0:c===34&&(a=!1):c===34?a=!0:(c===44||c===59)&&(o(l),i=l+1)}return o(r.length),t}const d2=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function co(e,t,r,i,a){if(k.isFunction(i))return i.call(this,t,r);if(a&&(t=r),!!k.isString(t)){if(k.isString(i))return t.indexOf(i)!==-1;if(k.isRegExp(i))return i.test(t)}}function u2(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(t,r,i)=>r.toUpperCase()+i)}function h2(e,t){const r=k.toCamelCase(" "+t);["get","set","has"].forEach(i=>{Object.defineProperty(e,i+r,{__proto__:null,value:function(a,s,o){return this[i].call(this,t,a,s,o)},configurable:!0})})}let Le=class{constructor(t){t&&this.set(t)}set(t,r,i){const a=this;function s(l,c,d){const h=Kr(c);if(!h)return;const u=k.findKey(a,h);(!u||a[u]===void 0||d===!0||d===void 0&&a[u]!==!1)&&(a[u||c]=La(l))}const o=(l,c)=>k.forEach(l,(d,h)=>s(d,h,c));if(k.isPlainObject(t)||t instanceof this.constructor)o(t,r);else if(k.isString(t)&&(t=t.trim())&&!d2(t))o(e2(t),r);else if(k.isObject(t)&&k.isSafeIterable(t)){let l=Object.create(null),c,d;for(const h of t){if(!k.isArray(h))throw new TypeError("Object iterator must return a key-value pair");d=h[0],k.hasOwnProp(l,d)?(c=l[d],l[d]=k.isArray(c)?[...c,h[1]]:[c,h[1]]):l[d]=h[1]}o(l,r)}else t!=null&&s(r,t,i);return this}get(t,r){if(t=Kr(t),t){const i=k.findKey(this,t);if(i){const a=this[i];if(!r)return a;if(r===!0)return s2(a);if(k.isFunction(r))return r.call(this,a,i);if(k.isRegExp(r))return r.exec(a);throw new TypeError("parser must be boolean|regexp|function")}}}has(t,r){if(t=Kr(t),t){const i=k.findKey(this,t);return!!(i&&this[i]!==void 0&&(!r||co(this,this[i],i,r)))}return!1}delete(t,r){const i=this;let a=!1;function s(o){if(o=Kr(o),o){const l=k.findKey(i,o);l&&(!r||co(i,i[l],l,r))&&(delete i[l],a=!0)}}return k.isArray(t)?t.forEach(s):s(t),a}clear(t){const r=Object.keys(this);let i=r.length,a=!1;for(;i--;){const s=r[i];(!t||co(this,this[s],s,t,!0))&&(delete this[s],a=!0)}return a}normalize(t){const r=this,i={};return k.forEach(this,(a,s)=>{const o=k.findKey(i,s);if(o){r[o]=La(a),delete r[s];return}const l=t?u2(s):String(s).trim();l!==s&&delete r[s],r[l]=La(a),i[l]=!0}),this}concat(...t){return this.constructor.concat(this,...t)}toJSON(t){const r=Object.create(null);return k.forEach(this,(i,a)=>{i!=null&&i!==!1&&(r[a]=t&&k.isArray(i)?i.join(", "):i)}),r}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([t,r])=>t+": "+r).join(`
`)}getSetCookie(){const t=this.get("set-cookie");return k.isArray(t)?t:t==null||t===!1?[]:[t]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(t){return t instanceof this?t:new this(t)}static parseParameters(t){return c2(t)}static concat(t,...r){const i=new this(t);return r.forEach(a=>i.set(a)),i}static accessor(t){const i=(this[gu]=this[gu]={accessors:{}}).accessors,a=this.prototype;function s(o){const l=Kr(o);i[l]||(h2(a,o),i[l]=!0)}return k.isArray(t)?t.forEach(s):s(t),this}};Le.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);k.reduceDescriptors(Le.prototype,({value:e},t)=>{let r=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(i){this[r]=i}}});k.freezeMethods(Le);const ls="[REDACTED ****]";function p2(e){if(k.hasOwnProp(e,"toJSON"))return!0;let t=Object.getPrototypeOf(e);for(;t&&t!==Object.prototype;){if(k.hasOwnProp(t,"toJSON"))return!0;t=Object.getPrototypeOf(t)}return!1}function f2(e,t){const r=new Set(t.map(s=>String(s).toLowerCase())),i=[],a=s=>{if(s===null||typeof s!="object"||k.isBuffer(s))return s;if(i.indexOf(s)!==-1)return;s instanceof Le&&(s=s.toJSON()),i.push(s);let o;if(k.isArray(s))o=[],s.forEach((l,c)=>{const d=a(l);k.isUndefined(d)||(o[c]=d)});else{if(!k.isPlainObject(s)&&p2(s))return i.pop(),s;o=Object.create(null);for(const[l,c]of Object.entries(s)){const d=r.has(l.toLowerCase())?ls:a(c);k.isUndefined(d)||(o[l]=d)}}return i.pop(),o};return a(e)}function xu(e){try{return String(e)}catch{return""}}function m2(e){return e.errors.map(r=>{try{return r&&r.message?xu(r.message):xu(r)}catch{return""}}).filter(Boolean).join("; ")||e.name||"AggregateError"}let z=class Vf extends Error{static from(t,r,i,a,s,o){let l=t.message;!l&&k.isArray(t.errors)&&t.errors.length&&(l=m2(t));const c=new Vf(l,r||t.code,i,a,s);return Object.defineProperty(c,"cause",{__proto__:null,value:t,writable:!0,enumerable:!1,configurable:!0}),c.name=t.name,t.status!=null&&c.status==null&&(c.status=t.status),o&&Object.assign(c,o),c}constructor(t,r,i,a,s){super(t),Object.defineProperty(this,"message",{__proto__:null,value:t,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,r&&(this.code=r),i&&(this.config=i),a&&(this.request=a),s&&(this.response=s,this.status=s.status)}toJSON(){const t=this.config,r=t&&k.hasOwnProp(t,"redact")?t.redact:void 0,i=k.isArray(r)&&r.length>0?f2(t,r):k.toJSONObject(t);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:i,code:this.code,status:this.status}}};z.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";z.ERR_BAD_OPTION="ERR_BAD_OPTION";z.ECONNABORTED="ECONNABORTED";z.ETIMEDOUT="ETIMEDOUT";z.ECONNREFUSED="ECONNREFUSED";z.ERR_NETWORK="ERR_NETWORK";z.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";z.ERR_DEPRECATED="ERR_DEPRECATED";z.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";z.ERR_BAD_REQUEST="ERR_BAD_REQUEST";z.ERR_CANCELED="ERR_CANCELED";z.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";z.ERR_INVALID_URL="ERR_INVALID_URL";z.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const g2=null,Gf=100;function El(e){return k.isPlainObject(e)||k.isArray(e)}function qf(e){return k.endsWith(e,"[]")?e.slice(0,-2):e}function uo(e,t,r){return e?e.concat(t).map(function(a,s){return a=qf(a),!r&&s?"["+a+"]":a}).join(r?".":""):t}function x2(e){return k.isArray(e)&&!e.some(El)}const y2=k.toFlatObject(k,{},null,function(t){return/^is[A-Z]/.test(t)});function Ms(e,t,r){if(!k.isObject(e))throw new TypeError("target must be an object");t=t||new FormData;const i=(f,x)=>{const b=k.getSafeProp(r,f);return k.isUndefined(b)?x:b},a=i("metaTokens",!0),s=i("visitor")||S,o=i("dots",!1),l=i("indexes",!1),c=i("Blob")||typeof Blob<"u"&&Blob,d=i("maxDepth",Gf),h=c&&k.isSpecCompliantForm(t),u=[];if(!k.isFunction(s))throw new TypeError("visitor must be a function");function m(f){if(f===null)return"";if(k.isDate(f))return f.toISOString();if(k.isBoolean(f))return f.toString();if(!h&&k.isBlob(f))throw new z("Blob is not supported. Use a Buffer instead.");if(k.isArrayBuffer(f)||k.isTypedArray(f)){if(h&&typeof c=="function")return new c([f]);throw new z("Blob is not supported. Use a Buffer instead.",z.ERR_NOT_SUPPORT)}return f}function E(f){if(f>d)throw new z("Object is too deeply nested ("+f+" levels). Max depth: "+d,z.ERR_FORM_DATA_DEPTH_EXCEEDED)}function y(f,x){if(d===1/0)return JSON.stringify(f);const b=[];return JSON.stringify(f,function(N,A){if(!k.isObject(A))return A;for(;b.length&&b[b.length-1]!==this;)b.pop();return b.push(A),E(x+b.length-1),A})}function S(f,x,b){let v=f;if(k.isReactNative(t)&&k.isReactNativeBlob(f))return t.append(uo(b,x,o),m(f)),!1;if(f&&!b&&typeof f=="object"){if(k.endsWith(x,"{}"))x=a?x:x.slice(0,-2),f=y(f,1);else if(k.isArray(f)&&x2(f)||(k.isFileList(f)||k.endsWith(x,"[]"))&&(v=k.toArray(f)))return x=qf(x),v.forEach(function(A,T){!(k.isUndefined(A)||A===null)&&t.append(l===!0?uo([x],T,o):l===null?x:x+"[]",m(A))}),!1}return El(f)?!0:(t.append(uo(b,x,o),m(f)),!1)}const M=Object.assign(y2,{defaultVisitor:S,convertValue:m,isVisitable:El});function p(f,x,b=0){if(!k.isUndefined(f)){if(E(b),u.indexOf(f)!==-1)throw new Error("Circular reference detected in "+x.join("."));u.push(f),k.forEach(f,function(N,A){(!(k.isUndefined(N)||N===null)&&s.call(t,N,k.isString(A)?A.trim():A,x,M))===!0&&p(N,x?x.concat(A):[A],b+1)}),u.pop()}}if(!k.isObject(e))throw new TypeError("data must be an object");return p(e),t}function yu(e){const t={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(e).replace(/[!'()~]|%20/g,function(i){return t[i]})}function Ic(e,t){this._pairs=[],e&&Ms(e,this,t)}const Yf=Ic.prototype;Yf.append=function(t,r){this._pairs.push([t,r])};Yf.toString=function(t){const r=t?i=>t.call(this,i,yu):yu;return this._pairs.map(function(a){return r(a[0])+"="+r(a[1])},"").join("&")};function w2(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function Kf(e,t,r){if(!t)return e;e=e||"";const i=k.isFunction(r)?{serialize:r}:r,a=k.getSafeProp(i,"encode")||w2,s=k.getSafeProp(i,"serialize");let o;if(s?o=s(t,i):o=k.isURLSearchParams(t)?t.toString():new Ic(t,i).toString(a),o){const l=e.indexOf("#");l!==-1&&(e=e.slice(0,l)),e+=(e.indexOf("?")===-1?"?":"&")+o}return e}const Xr=Symbol("internals");function Xf(e){return e?e.length:0}function wu(e){if(e)for(;e.length&&e[e.length-1]===null;)e.pop()}function Qr(e,t){const r=e.handlers,i=Xf(r);r!==t.handlersRef?(t.handlersRef=r,t.handlerEntries.clear()):i!==t.handlersLength&&(i?t.handlerEntries.forEach(function(s,o){r[s.index]!==s.handler&&t.handlerEntries.delete(o)}):t.handlerEntries.clear()),t.handlersLength=i}class vu{constructor(){this.handlers=[],this[Xr]={handlersRef:this.handlers,handlersLength:this.handlers.length,handlerEntries:new Map,iterationDepth:0,nextId:0}}use(t,r,i){const a={fulfilled:t,rejected:r,synchronous:i?i.synchronous:!1,runWhen:i?i.runWhen:null},s=this[Xr];this.handlers==null&&(this.handlers=[]),Qr(this,s);const o=s.nextId++;return this.handlers.push(a),s.handlerEntries.set(o,{handler:a,index:this.handlers.length-1}),s.handlersLength=this.handlers.length,o}eject(t){const r=this[Xr];Qr(this,r);const i=r.handlerEntries.get(t);if(i){if(r.handlerEntries.delete(t),this.handlers[i.index]!==i.handler)return;this.handlers[i.index]=null,r.iterationDepth||(wu(this.handlers),r.handlersLength=this.handlers.length)}}clear(){this.handlers&&(this.handlers=[],Qr(this,this[Xr]))}forEach(t){const r=this[Xr];Qr(this,r),r.iterationDepth++;try{k.forEach(this.handlers,function(a){a!==null&&t(a)})}finally{--r.iterationDepth||(Qr(this,r),wu(this.handlers),r.handlersLength=Xf(this.handlers))}}}const Bc={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},v2=typeof URLSearchParams<"u"?URLSearchParams:Ic,b2=typeof FormData<"u"?FormData:null,j2=typeof Blob<"u"?Blob:null,A2={isBrowser:!0,classes:{URLSearchParams:v2,FormData:b2,Blob:j2},protocols:["http","https","file","blob","url","data"]},Dc=typeof window<"u"&&typeof document<"u",Sl=typeof navigator=="object"&&navigator||void 0,k2=Dc&&(!Sl||["ReactNative","NativeScript","NS"].indexOf(Sl.product)<0),E2=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",S2=Dc&&window.location.href||"http://localhost",N2=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Dc,hasStandardBrowserEnv:k2,hasStandardBrowserWebWorkerEnv:E2,navigator:Sl,origin:S2},Symbol.toStringTag,{value:"Module"})),be={...N2,...A2};function C2(e,t){return Ms(e,new be.classes.URLSearchParams,{visitor:function(r,i,a,s){return be.isNode&&k.isBuffer(r)?(this.append(i,r.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)},...t})}const bu=Gf;function Qf(e){if(e>bu)throw new z("FormData field is too deeply nested ("+e+" levels). Max depth: "+bu,z.ERR_FORM_DATA_DEPTH_EXCEEDED)}function R2(e){const t=[],r=/[^.[\]]+|\[([^.[\]]*)]/g;let i;for(;(i=r.exec(e))!==null;)Qf(t.length),t.push(i[0]==="[]"?"":i[1]||i[0]);return t}function M2(e){const t={},r=Object.keys(e);let i;const a=r.length;let s;for(i=0;i<a;i++)s=r[i],t[s]=e[s];return t}function Zf(e){function t(r,i,a,s){Qf(s);let o=r[s++];if(o==="__proto__")return!0;const l=Number.isFinite(+o),c=s>=r.length;return o=!o&&k.isArray(a)?a.length:o,c?(k.hasOwnProp(a,o)?a[o]=k.isArray(a[o])?a[o].concat(i):[a[o],i]:a[o]=i,!l):((!k.hasOwnProp(a,o)||!k.isObject(a[o]))&&(a[o]=[]),t(r,i,a[o],s)&&k.isArray(a[o])&&(a[o]=M2(a[o])),!l)}if(k.isFormData(e)&&k.isFunction(e.entries)){const r={};return k.forEachEntry(e,(i,a)=>{t(R2(i),a,r,0)}),r}return null}const Jf=Object.freeze(["get","delete","head","options","post","put","patch","purge","link","unlink","query"]),Jn=(e,t)=>e!=null&&k.hasOwnProp(e,t)?e[t]:void 0;function T2(e,t,r){if(k.isString(e))try{return(t||JSON.parse)(e),k.trim(e)}catch(i){if(i.name!=="SyntaxError")throw i}return(r||JSON.stringify)(e)}const Vi={transitional:Bc,adapter:["xhr","http","fetch"],transformRequest:[function(t,r){const i=r.getContentType()||"",a=i.indexOf("application/json")>-1,s=k.isObject(t);if(s&&k.isHTMLForm(t)&&(t=new FormData(t)),k.isFormData(t))return a?JSON.stringify(Zf(t)):t;if(k.isArrayBuffer(t)||k.isBuffer(t)||k.isStream(t)||k.isFile(t)||k.isBlob(t)||k.isReadableStream(t))return t;if(k.isArrayBufferView(t))return t.buffer;if(k.isURLSearchParams(t))return r.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),t.toString();let l;if(s){const c=Jn(this,"formSerializer");if(i.indexOf("application/x-www-form-urlencoded")>-1)return C2(t,c).toString();if((l=k.isFileList(t))||i.indexOf("multipart/form-data")>-1){const d=Jn(this,"env"),h=d&&d.FormData;return Ms(l?{"files[]":t}:t,h&&new h,c)}}return s||a?(r.setContentType("application/json",!1),T2(t)):t}],transformResponse:[function(t){const r=Jn(this,"transitional")||Vi.transitional,i=r&&r.forcedJSONParsing,a=Jn(this,"responseType"),s=a==="json";if(k.isResponse(t)||k.isReadableStream(t))return t;if(t&&k.isString(t)&&(i&&!a||s)){const l=!(r&&r.silentJSONParsing)&&s;try{return JSON.parse(t,Jn(this,"parseReviver"))}catch(c){if(l)throw c.name==="SyntaxError"?z.from(c,z.ERR_BAD_RESPONSE,this,null,Jn(this,"response")):c}}return t}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:be.classes.FormData,Blob:be.classes.Blob},validateStatus:function(t){return t>=200&&t<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};k.forEach(Jf,e=>{Vi.headers[e]={}});function ho(e,t){const r=this||Vi,i=t||r,a=Le.from(i.headers);let s=i.data;return k.forEach(e,function(l){s=l.call(r,s,a.normalize(),t?t.status:void 0)}),a.normalize(),s}function em(e){return!!(e&&e.__CANCEL__)}let Gi=class extends z{constructor(t,r,i){super(t??"canceled",z.ERR_CANCELED,r,i),this.name="CanceledError",this.__CANCEL__=!0}};function tm(e,t,r){const i=r.config.validateStatus;!r.status||!i||i(r.status)?e(r):t(new z("Request failed with status code "+r.status,r.status>=400&&r.status<500?z.ERR_BAD_REQUEST:z.ERR_BAD_RESPONSE,r.config,r.request,r))}const P2=/[\t\n\r]/g;function nm(e){if(typeof e!="string")return e;let t=0;for(;t<e.length&&e.charCodeAt(t)<=32;)t++;return e.slice(t).replace(P2,"")}function po(e){const t=/^([-+\w]{1,25}):(?:\/\/)?/.exec(e);return t&&t[1]||""}function O2(e,t){e=e||10;const r=new Array(e),i=new Array(e);let a=0,s=0,o;return t=t!==void 0?t:1e3,function(c){const d=Date.now(),h=i[s];o||(o=d),r[a]=c,i[a]=d;let u=s,m=0;for(;u!==a;)m+=r[u++],u=u%e;if(a=(a+1)%e,a===s&&(s=(s+1)%e),d-o<t)return;const E=h&&d-h;return E?Math.round(m*1e3/E):void 0}}function L2(e,t){let r=0,i=1e3/t,a,s;const o=(h,u=Date.now())=>{r=u,a=null,s&&(clearTimeout(s),s=null),e(...h)};return[(...h)=>{const u=Date.now(),m=u-r;m>=i?o(h,u):(a=h,s||(s=setTimeout(()=>{s=null,o(a)},i-m)))},()=>a&&o(a),(...h)=>o(h)]}const cs=(e,t,r=3)=>{let i=0;const a=O2(50,250);return L2(s=>{if(!s||!k.isNumber(s.loaded))return;const o=s.loaded,l=s.lengthComputable?s.total:void 0,c=Math.max(0,l!=null?Math.min(o,l):o),d=Math.max(0,c-i),h=a(d);i=Math.max(i,c);const u={loaded:c,total:l,progress:l?c/l:void 0,bytes:d,rate:h||void 0,estimated:h&&l?(l-c)/h:void 0,event:s,lengthComputable:l!=null,[t?"download":"upload"]:!0};e(u)},r)},ju=(e,t)=>{const r=e!=null;return[i=>t[0]({lengthComputable:r,total:e,loaded:i}),t[1]]},Au=(e,t=k.asap)=>(...r)=>t(()=>e(...r)),z2=be.hasStandardBrowserEnv?((e,t)=>r=>(r=new URL(r,be.origin),e.protocol===r.protocol&&e.host===r.host&&(t||e.port===r.port)))(new URL(be.origin),be.navigator&&/(msie|trident)/i.test(be.navigator.userAgent)):()=>!0,I2=be.hasStandardBrowserEnv?{write(e,t,r,i,a,s,o){if(typeof document>"u")return;const l=[`${e}=${encodeURIComponent(t)}`];k.isNumber(r)&&l.push(`expires=${new Date(r).toUTCString()}`),k.isString(i)&&l.push(`path=${i}`),k.isString(a)&&l.push(`domain=${a}`),s===!0&&l.push("secure"),k.isString(o)&&l.push(`SameSite=${o}`),document.cookie=l.join("; ")},read(e){if(typeof document>"u")return null;const t=document.cookie.split(";");for(let r=0;r<t.length;r++){const i=t[r].replace(/^\s+/,""),a=i.indexOf("=");if(a!==-1&&i.slice(0,a)===e)try{return decodeURIComponent(i.slice(a+1))}catch{return i.slice(a+1)}}return null},remove(e){this.write(e,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function B2(e){return typeof e!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function D2(e,t){if(!t)return e;let r=e.length;for(;r>0&&e.charCodeAt(r-1)===47;)r--;return e.slice(0,r)+"/"+t.replace(/^\/+/,"")}const F2=/^https?:(?!\/\/)/i;function U2(e){return e&&e.replace(/(^|&)([^=&]*=)?[^&]+/g,(t,r,i="")=>`${r}${i}${ls}`)}function _2(e){const t=e.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${ls}@`),r=t.indexOf("#"),a=(r===-1?t:t.slice(0,r)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${ls}`);return r===-1?a:`${a}#${U2(t.slice(r+1))}`}function ku(e,t){if(typeof e=="string"){const r=nm(e);if(F2.test(r))throw new z(`Invalid URL ${JSON.stringify(_2(r))}: missing "//" after protocol`,z.ERR_INVALID_URL,t)}}function rm(e,t,r,i){ku(t,i);let a=!B2(t);return e&&(a||r===!1)?(ku(e,i),D2(e,t)):t}const Eu=e=>e instanceof Le?{...e}:e,W2=e=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter(t=>Object.getOwnPropertyDescriptor(e,t).enumerable)):Object.keys(e);function Gn(e,t){e=e||{},t=t||{};const r=Object.create(null);Object.defineProperty(r,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function i(h,u,m,E){return k.isPlainObject(h)&&k.isPlainObject(u)?k.merge.call({caseless:E},h,u):k.isPlainObject(u)?k.merge({},u):k.isArray(u)?u.slice():u}function a(h,u,m,E){if(k.isUndefined(u)){if(!k.isUndefined(h))return i(void 0,h,m,E)}else return i(h,u,m,E)}function s(h,u){if(!k.isUndefined(u))return i(void 0,u)}function o(h,u){if(k.isUndefined(u)){if(!k.isUndefined(h))return i(void 0,h)}else return i(void 0,u)}function l(h){const u=k.hasOwnProp(t,"transitional")?t.transitional:void 0;if(!k.isUndefined(u))if(k.isPlainObject(u)){if(k.hasOwnProp(u,h))return u[h]}else return;const m=k.hasOwnProp(e,"transitional")?e.transitional:void 0;if(k.isPlainObject(m)&&k.hasOwnProp(m,h))return m[h]}function c(h,u,m){if(k.hasOwnProp(t,m))return i(h,u);if(k.hasOwnProp(e,m))return i(void 0,h)}const d={url:s,method:s,data:s,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutErrorMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,allowedSocketPaths:o,responseEncoding:o,validateStatus:c,headers:(h,u,m)=>a(Eu(h),Eu(u),m,!0)};return k.forEach(W2({...e,...t}),function(u){if(u==="__proto__"||u==="constructor"||u==="prototype")return;const m=k.hasOwnProp(d,u)?d[u]:a,E=k.hasOwnProp(e,u)?e[u]:void 0,y=k.hasOwnProp(t,u)?t[u]:void 0,S=m(E,y,u);k.isUndefined(S)&&m!==c||(r[u]=S)}),k.hasOwnProp(t,"validateStatus")&&k.isUndefined(t.validateStatus)&&l("validateStatusUndefinedResolves")===!1&&(k.hasOwnProp(e,"validateStatus")?r.validateStatus=i(void 0,e.validateStatus):delete r.validateStatus),r}const H2=["content-type","content-length"];function $2(e,t,r){if(r!=="content-only"){e.set(t);return}Object.entries(t||{}).forEach(([i,a])=>{H2.includes(i.toLowerCase())&&e.set(i,a)})}const V2=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(t,r)=>String.fromCharCode(parseInt(r,16)));function im(e){const t=Gn({},e),r=m=>k.hasOwnProp(t,m)?t[m]:void 0,i=r("data");let a=r("withXSRFToken");const s=r("xsrfHeaderName"),o=r("xsrfCookieName");let l=r("headers");const c=r("auth"),d=r("baseURL"),h=r("allowAbsoluteUrls"),u=r("url");if(t.headers=l=Le.from(l),t.url=Kf(rm(d,u,h,t),r("params"),r("paramsSerializer")),c){const m=k.getSafeProp(c,"username")||"",E=k.getSafeProp(c,"password")||"";try{l.set("Authorization","Basic "+btoa(m+":"+(E?V2(E):"")))}catch(y){throw z.from(y,z.ERR_BAD_OPTION_VALUE,e)}}if(k.isFormData(i)){const m=k.getSafeProp(i,"getHeaders");be.hasStandardBrowserEnv||be.hasStandardBrowserWebWorkerEnv||k.isReactNative(i)?l.setContentType(void 0):k.isFunction(m)&&$2(l,m.call(i),r("formDataHeaderPolicy"))}if(be.hasStandardBrowserEnv&&(k.isFunction(a)&&(a=a(t)),a===!0||a==null&&z2(t.url))){const E=s&&o&&I2.read(o);E&&l.set(s,E)}return t}const G2=typeof XMLHttpRequest<"u",q2=G2&&function(e){return new Promise(function(r,i){const a=im(e);let s=a.data;const o=Le.from(a.headers).normalize();let{responseType:l,onUploadProgress:c,onDownloadProgress:d}=a,h,u,m,E,y,S;function M(){E&&E(),y&&y(),a.cancelToken&&a.cancelToken.unsubscribe(h),a.signal&&a.signal.removeEventListener("abort",h)}let p=new XMLHttpRequest;p.open(a.method.toUpperCase(),a.url,!0),p.timeout=a.timeout;function f(b){if(!p)return;if(p.status===0&&(po(nm(a.url))||po(be.origin))!=="file"&&!(p.responseURL&&p.responseURL.startsWith("file:"))){i(new z("Request aborted",z.ECONNABORTED,e,p)),M(),p=null;return}try{b?S&&S(b):y&&y()}catch(T){setTimeout(()=>{throw T})}if(!p)return;const v=Le.from("getAllResponseHeaders"in p&&p.getAllResponseHeaders()),A={data:!l||l==="text"||l==="json"?p.responseText:p.response,status:p.status,statusText:p.statusText,headers:v,config:e,request:p};tm(function(D){r(D),M()},function(D){i(D),M()},A),p=null}"onloadend"in p?p.onloadend=f:p.onreadystatechange=function(){!p||p.readyState!==4||p.status===0&&!(p.responseURL&&p.responseURL.startsWith("file:"))||setTimeout(f)},p.onabort=function(){p&&(i(new z("Request aborted",z.ECONNABORTED,e,p)),M(),p=null)},p.onerror=function(v){const N=v&&v.message?v.message:"Network Error",A=new z(N,z.ERR_NETWORK,e,p);A.event=v||null,i(A),M(),p=null},p.ontimeout=function(){let v=a.timeout?"timeout of "+a.timeout+"ms exceeded":"timeout exceeded";const N=a.transitional||Bc;a.timeoutErrorMessage&&(v=a.timeoutErrorMessage),i(new z(v,N.clarifyTimeoutError?z.ETIMEDOUT:z.ECONNABORTED,e,p)),M(),p=null},s===void 0&&o.setContentType(null),"setRequestHeader"in p&&k.forEach($f(o),function(v,N){p.setRequestHeader(N,v)}),k.isUndefined(a.withCredentials)||(p.withCredentials=!!a.withCredentials),l&&l!=="json"&&(p.responseType=a.responseType),d&&([m,y,S]=cs(d,!0),p.addEventListener("progress",m)),c&&p.upload&&([u,E]=cs(c),p.upload.addEventListener("progress",u),p.upload.addEventListener("loadend",E)),(a.cancelToken||a.signal)&&(h=b=>{p&&(i(!b||b.type?new Gi(null,e,p):b),p.abort(),M(),p=null)},a.cancelToken&&a.cancelToken.subscribe(h),a.signal&&(a.signal.aborted?h():a.signal.addEventListener("abort",h)));const x=po(a.url);if(x&&!be.protocols.includes(x)){i(new z("Unsupported protocol "+x+":",z.ERR_BAD_REQUEST,e)),M();return}p.send(s||null)})},Y2=(e,t)=>{if(e=e?e.filter(Boolean):[],!t&&!e.length)return;const r=new AbortController;let i=!1;const a=function(c){if(!i){i=!0,o();const d=c instanceof Error?c:this.reason;r.abort(d instanceof z?d:new Gi(d instanceof Error?d.message:d))}};let s=t&&setTimeout(()=>{s=null,a(new z(`timeout of ${t}ms exceeded`,z.ETIMEDOUT))},t);const o=()=>{e&&(s&&clearTimeout(s),s=null,e.forEach(c=>{c.unsubscribe?c.unsubscribe(a):c.removeEventListener("abort",a)}),e=null)};e.forEach(c=>{if(!i){if(c.aborted){a.call(c);return}c.addEventListener("abort",a,{once:!0})}});const{signal:l}=r;return l.unsubscribe=()=>k.asap(o),l},K2=function*(e,t){let r=e.byteLength;if(r<t){yield e;return}let i=0,a;for(;i<r;)a=i+t,yield e.slice(i,a),i=a},X2=async function*(e,t){for await(const r of Q2(e))yield*K2(r,t)},Q2=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}const t=e.getReader();try{for(;;){const{done:r,value:i}=await t.read();if(r)break;yield i}}finally{await t.cancel()}},Su=(e,t,r,i)=>{const a=X2(e,t);let s=0,o,l=c=>{o||(o=!0,i&&i(c))};return new ReadableStream({async pull(c){try{const{done:d,value:h}=await a.next();if(d){l(),c.close();return}let u=h.byteLength;if(r){let m=s+=u;r(m)}c.enqueue(new Uint8Array(h))}catch(d){throw l(d),d}},cancel(c){return l(c),a.return()}},{highWaterMark:2})},Nu=e=>e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102,am=(e,t,r)=>t+2<r&&Nu(e.charCodeAt(t+1))&&Nu(e.charCodeAt(t+2)),Cu=e=>e<=57?e-48:(e&223)-55,Z2=e=>e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===43||e===47||e===45||e===95,J2=e=>e===9||e===10||e===12||e===13||e===32,ey=e=>{const t=Math.floor(e/4),r=e%4;return t*3+(r===2?1:r===3?2:0)},ty=e=>{const t=e.length;let r=0;return t>0&&e.charCodeAt(t-1)===61&&(r++,t>1&&e.charCodeAt(t-2)===61&&r++),Math.floor((t-r)*3/4)},ny=e=>{const t=e.length;let r=0,i=0,a=!1;for(let s=0;s<t;s++){let o=e.charCodeAt(s);if(o===37&&am(e,s,t)&&(o=Cu(e.charCodeAt(s+1))*16+Cu(e.charCodeAt(s+2)),s+=2),!J2(o)){if(o===61){i++;continue}if(!Z2(o)||i>0){a=!0;continue}r++}}return a||i>2||i>0&&(r+i)%4!==0||r%4===1?ty(e):ey(r)},ry=(e,t)=>{if(!e||typeof e!="string"||!e.startsWith("data:"))return 0;const r=e.indexOf(",");if(r<0)return 0;const i=e.slice(5,r),a=e.slice(r+1);if(/;base64/i.test(i))return t(a);let o=0;for(let l=0,c=a.length;l<c;l++){const d=a.charCodeAt(l);if(d===37&&am(a,l,c))o+=1,l+=2;else if(d<128)o+=1;else if(d<2048)o+=2;else if(d>=55296&&d<=56319&&l+1<c){const h=a.charCodeAt(l+1);h>=56320&&h<=57343?(o+=4,l++):o+=3}else o+=3}return o};function iy(e){const t=typeof e=="string"?e.indexOf("#"):-1;return ry(t===-1?e:e.slice(0,t),ny)}const Fc="1.20.0",Ru=64*1024,ay={cache:"default",redirect:"follow",referrer:"about:client",referrerPolicy:"",mode:"cors",integrity:"",keepalive:!1,priority:"auto",window:null},{isFunction:ha}=k,sy=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(t,r)=>String.fromCharCode(parseInt(r,16))),Mu=e=>{if(!k.isString(e))return e;try{return decodeURIComponent(e)}catch{return e}},Tu=(e,...t)=>{try{return!!e(...t)}catch{return!1}},oy=e=>{const t=e.indexOf("://");let r=e;return t!==-1&&(r=r.slice(t+3)),r.includes("@")||r.includes(":")},ly=e=>{const t=k.global!==void 0&&k.global!==null?k.global:globalThis,{ReadableStream:r,TextEncoder:i}=t;e=k.merge.call({skipUndefined:!0},{Request:t.Request,Response:t.Response},e);const{fetch:a,Request:s,Response:o}=e,l=a?ha(a):typeof fetch=="function",c=ha(s),d=ha(o);if(!l)return!1;const h=l&&ha(r),u=l&&(typeof i=="function"?(p=>f=>p.encode(f))(new i):async p=>new Uint8Array(await new s(p).arrayBuffer())),m=c&&h&&Tu(()=>{let p=!1;const f=new s(be.origin,{body:new r,method:"POST",get duplex(){return p=!0,"half"}}),x=f.headers.has("Content-Type");return f.body!=null&&f.body.cancel(),p&&!x}),E=d&&h&&Tu(()=>k.isReadableStream(new o("").body)),y={stream:E&&(p=>p.body)};l&&["text","arrayBuffer","blob","formData","stream"].forEach(p=>{!y[p]&&(y[p]=(f,x)=>{let b=f&&f[p];if(b)return b.call(f);throw new z(`Response type '${p}' is not supported`,z.ERR_NOT_SUPPORT,x)})});const S=async p=>{if(p==null)return 0;if(k.isBlob(p))return p.size;if(k.isSpecCompliantForm(p))return(await new s(be.origin,{method:"POST",body:p}).arrayBuffer()).byteLength;if(k.isArrayBufferView(p)||k.isArrayBuffer(p))return p.byteLength;if(k.isURLSearchParams(p)&&(p=p+""),k.isString(p))return(await u(p)).byteLength},M=async(p,f)=>{const x=k.toFiniteNumber(p.getContentLength());return x??S(f)};return async p=>{let{url:f,method:x,data:b,signal:v,cancelToken:N,timeout:A,onDownloadProgress:T,onUploadProgress:D,responseType:I,headers:$,withCredentials:Z="same-origin",fetchOptions:J,maxContentLength:ie,maxBodyLength:L,maxRedirects:C}=im(p);const g=k.isNumber(ie)&&ie>-1,R=k.isNumber(L)&&L>-1,w=V=>k.hasOwnProp(p,V)?p[V]:void 0;let P=a||fetch;I=I?(I+"").toLowerCase():"text";let F=Y2([v,N&&N.toAbortSignal()],A),_=null;const ae=F&&F.unsubscribe&&(()=>{F.unsubscribe()});let me,Ne=null;const Ie=()=>new z("Request body larger than maxBodyLength limit",z.ERR_BAD_REQUEST,p,_);try{let V;const Ae=w("auth");if(Ae){const H=k.getSafeProp(Ae,"username")||"",de=k.getSafeProp(Ae,"password")||"";V={username:H,password:de}}if(oy(f)){const H=new URL(f,be.origin);if(!V&&(H.username||H.password)){const de=Mu(H.username),kt=Mu(H.password);V={username:de,password:kt}}(H.username||H.password)&&(H.username="",H.password="",f=H.href)}if(V&&($.delete("authorization"),$.set("Authorization","Basic "+btoa(sy((V.username||"")+":"+(V.password||""))))),g&&typeof f=="string"&&f.startsWith("data:")&&iy(f)>ie)throw new z("maxContentLength size of "+ie+" exceeded",z.ERR_BAD_RESPONSE,p,_);if(R&&x!=="get"&&x!=="head"){const H=await S(b);if(typeof H=="number"&&isFinite(H)&&(me=H,H>L))throw Ie()}const Pt=R&&(k.isReadableStream(b)||k.isStream(b)),Qn=(H,de,kt)=>Su(H,Ru,Ot=>{if(R&&Ot>L)throw Ne=Ie();de&&de(Ot)},kt);if(m&&x!=="get"&&x!=="head"&&(D||Pt)){if(me=me??await M($,b),me!==0||Pt){let H=new s(f,{method:"POST",body:b,duplex:"half"}),de;if(k.isFormData(b)&&(de=H.headers.get("content-type"))&&$.setContentType(de),H.body){const[kt,Ot]=D&&ju(me,cs(Au(D)))||[];b=Qn(H.body,kt,Ot)}}}else if(Pt&&!c&&h&&x!=="get"&&x!=="head")b=Qn(b);else if(Pt&&c&&!m&&x!=="get"&&x!=="head")throw new z("Stream request bodies are not supported by the current fetch implementation",z.ERR_NOT_SUPPORT,p,_);k.isString(Z)||(Z=Z?"include":"omit");const Ls=c&&"credentials"in s.prototype;if(k.isFormData(b)){const H=$.getContentType();H&&/^multipart\/form-data/i.test(H)&&!/boundary=/i.test(H)&&$.delete("content-type")}$.set("User-Agent","axios/"+Fc,!1);const Ce=J==null?J:Object.assign(Object.create(null),J);Ce&&(delete Ce.body,delete Ce.headers,delete Ce.method,delete Ce.signal,delete Ce.duplex,delete Ce.credentials);const Qe=Object.assign(Object.create(null),Ce,{signal:F,method:x.toUpperCase(),headers:$f($.normalize()),body:b,duplex:"half",credentials:Ls?Z:void 0});c&&(k.forEach(ay,(H,de)=>{Qe[de]===void 0&&(Qe[de]=H)}),Qe.signal===void 0&&(Qe.signal=null),Qe.body===void 0&&(Qe.body=null)),C===0&&(Qe.redirect="manual",Ce&&(Ce.redirect="manual")),_=c&&new s(f,Qe);let _e=await(c?P(_,Ce):P(f,Qe));const jn=Le.from(_e.headers);if(g){const H=k.toFiniteNumber(jn.getContentLength());if(H!=null&&H>ie)throw new z("maxContentLength size of "+ie+" exceeded",z.ERR_BAD_RESPONSE,p,_)}const Ur=E&&(I==="stream"||I==="response");if(E&&_e.body&&(T||g||Ur&&ae)){const H={};["status","statusText","headers"].forEach(qt=>{H[qt]=_e[qt]});const de=k.toFiniteNumber(jn.getContentLength()),[kt,Ot]=T&&ju(de,cs(Au(T),!0))||[];let qi=0;const Yi=qt=>{if(g&&(qi=qt,qi>ie))throw new z("maxContentLength size of "+ie+" exceeded",z.ERR_BAD_RESPONSE,p,_);kt&&kt(qt)};_e=new o(Su(_e.body,Ru,Yi,()=>{Ot&&Ot(),ae&&ae()}),H)}I=I||"text";let ft=await y[k.findKey(y,I)||"text"](_e,p);if(g&&!E&&!Ur){let H;if(ft!=null&&(typeof ft.byteLength=="number"?H=ft.byteLength:typeof ft.size=="number"?H=ft.size:typeof ft=="string"&&(H=typeof i=="function"?new i().encode(ft).byteLength:ft.length)),typeof H=="number"&&H>ie)throw new z("maxContentLength size of "+ie+" exceeded",z.ERR_BAD_RESPONSE,p,_)}return!Ur&&ae&&ae(),await new Promise((H,de)=>{tm(H,de,{data:ft,headers:Le.from(_e.headers),status:_e.status,statusText:_e.statusText,config:p,request:_})})}catch(V){if(ae&&ae(),F&&F.aborted&&F.reason instanceof z){const Ae=F.reason;throw Ae.config=p,_&&(Ae.request=_),V!==Ae&&Object.defineProperty(Ae,"cause",{__proto__:null,value:V,writable:!0,enumerable:!1,configurable:!0}),Ae}if(Ne)throw _&&!Ne.request&&(Ne.request=_),Ne;if(V instanceof z)throw _&&!V.request&&(V.request=_),V;if(V&&V.name==="TypeError"&&/Load failed|fetch/i.test(V.message)){const Ae=new z("Network Error",z.ERR_NETWORK,p,_,V&&V.response);throw Object.defineProperty(Ae,"cause",{__proto__:null,value:V.cause||V,writable:!0,enumerable:!1,configurable:!0}),Ae}throw z.from(V,V&&V.code,p,_,V&&V.response)}}},cy=new Map,sm=e=>{let t=e&&e.env||{};const{fetch:r,Request:i,Response:a}=t,s=[i,a,r];let o=s.length,l=o,c,d,h=cy;for(;l--;)c=s[l],d=h.get(c),d===void 0&&h.set(c,d=l?new Map:ly(t)),h=d;return d};sm();const Uc={http:g2,xhr:q2,fetch:{get:sm}};k.forEach(Uc,(e,t)=>{if(e){try{Object.defineProperty(e,"name",{__proto__:null,value:t})}catch{}Object.defineProperty(e,"adapterName",{__proto__:null,value:t})}});const Pu=e=>`- ${e}`,dy=e=>k.isFunction(e)||e===null||e===!1;function uy(e,t){e=k.isArray(e)?e:[e];const{length:r}=e;let i,a;const s={};for(let o=0;o<r;o++){i=e[o];let l;if(a=i,!dy(i)&&(a=Uc[(l=String(i)).toLowerCase()],a===void 0))throw new z(`Unknown adapter '${l}'`);if(a&&(k.isFunction(a)||(a=a.get(t))))break;s[l||"#"+o]=a}if(!a){const o=Object.entries(s).map(([c,d])=>`adapter ${c} `+(d===!1?"is not supported by the environment":"is not available in the build"));let l=r?o.length>1?`since :
`+o.map(Pu).join(`
`):" "+Pu(o[0]):"as no adapter specified";throw new z("There is no suitable adapter to dispatch the request "+l,z.ERR_NOT_SUPPORT)}return a}const om={getAdapter:uy,adapters:Uc};function fo(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new Gi(null,e)}function mo(e){const t=k.toSafeFlatObject(e);return fo(t),t.headers=Le.from(k.getSafeProp(t,"headers")),t.data=ho.call(t,t.transformRequest),["post","put","patch"].indexOf(t.method)!==-1&&t.headers.setContentType("application/x-www-form-urlencoded",!1),om.getAdapter(t.adapter||Vi.adapter,t)(t).then(function(a){fo(t),t.response=a;try{a.data=ho.call(t,t.transformResponse,a)}finally{delete t.response}return a.headers=Le.from(a.headers),a},function(a){if(!em(a)&&(fo(t),a&&a.response)){t.response=a.response;try{a.response.data=ho.call(t,t.transformResponse,a.response)}finally{delete t.response}a.response.headers=Le.from(a.response.headers)}return Promise.reject(a)})}const Ts={};["object","boolean","number","function","string","symbol"].forEach((e,t)=>{Ts[e]=function(i){return typeof i===e||"a"+(t<1?"n ":" ")+e}});const Ou={};Ts.transitional=function(t,r,i){function a(s,o){return"[Axios v"+Fc+"] Transitional option '"+s+"'"+o+(i?". "+i:"")}return(s,o,l)=>{if(t===!1)throw new z(a(o," has been removed"+(r?" in "+r:"")),z.ERR_DEPRECATED);return r&&!Ou[o]&&(Ou[o]=!0,console.warn(a(o," has been deprecated since v"+r+" and will be removed in the near future"))),t?t(s,o,l):!0}};Ts.spelling=function(t){return(r,i)=>(console.warn(`${i} is likely a misspelling of ${t}`),!0)};function hy(e,t,r){if(typeof e!="object"||e===null)throw new z("options must be an object",z.ERR_BAD_OPTION_VALUE);const i=Object.keys(e);let a=i.length;for(;a-- >0;){const s=i[a],o=Object.prototype.hasOwnProperty.call(t,s)?t[s]:void 0;if(o){const l=e[s],c=l===void 0||o(l,s,e);if(c!==!0)throw new z("option "+s+" must be "+c,z.ERR_BAD_OPTION_VALUE);continue}if(r!==!0)throw new z("Unknown option "+s,z.ERR_BAD_OPTION)}}const za={assertOptions:hy,validators:Ts},Te=za.validators;let Dn=class{constructor(t){this.defaults=t||{},this.interceptors={request:new vu,response:new vu}}async request(t,r){try{return await this._request(t,r)}catch(i){if(i instanceof Error)try{let a={};Error.captureStackTrace?Error.captureStackTrace(a):a=new Error;const s=a.stack;let o="";if(typeof s=="string"){const l=s.indexOf(`
`);o=l===-1?"":s.slice(l+1)}if(!i.stack)i.stack=o;else if(o){const l=o.indexOf(`
`),c=l===-1?-1:o.indexOf(`
`,l+1),d=c===-1?"":o.slice(c+1);String(i.stack).endsWith(d)||(i.stack+=`
`+o)}}catch{}throw i}}_request(t,r){typeof t=="string"?(r=r||{},r.url=t):r=t||{},r=Gn(this.defaults,r);const{transitional:i,paramsSerializer:a,headers:s}=r;i!==void 0&&za.assertOptions(i,{silentJSONParsing:Te.transitional(Te.boolean),forcedJSONParsing:Te.transitional(Te.boolean),clarifyTimeoutError:Te.transitional(Te.boolean),legacyInterceptorReqResOrdering:Te.transitional(Te.boolean),advertiseZstdAcceptEncoding:Te.transitional(Te.boolean),validateStatusUndefinedResolves:Te.transitional(Te.boolean)},!1),a!=null&&(k.isFunction(a)?r.paramsSerializer={serialize:a}:za.assertOptions(a,{encode:Te.function,serialize:Te.function},!0)),r.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?r.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:r.allowAbsoluteUrls=!0),za.assertOptions(r,{baseUrl:Te.spelling("baseURL"),withXsrfToken:Te.spelling("withXSRFToken")},!0),r.method=(k.getSafeProp(r,"method")||k.getSafeProp(this.defaults,"method")||"get").toLowerCase();let o=s&&k.merge(s.common,s[r.method]);s&&k.forEach(Jf.concat("common"),y=>{delete s[y]}),r.headers=Le.concat(o,s);const l=[];let c=!0;this.interceptors.request.forEach(function(S){if(typeof S.runWhen=="function"&&S.runWhen(r)===!1)return;c=c&&S.synchronous;const M=r.transitional||Bc;M&&M.legacyInterceptorReqResOrdering?l.unshift(S.fulfilled,S.rejected):l.push(S.fulfilled,S.rejected)});const d=[];this.interceptors.response.forEach(function(S){d.push(S.fulfilled,S.rejected)});let h,u=0,m;if(!c){const y=[mo.bind(this),void 0];for(y.unshift(...l),y.push(...d),m=y.length,h=Promise.resolve(r);u<m;)h=h.then(y[u++],y[u++]);return h}m=l.length;let E=r;for(;u<m;){const y=l[u++],S=l[u++];try{E=y?y(E):E}catch(M){if(!S){h=Promise.reject(M);break}try{const p=S.call(this,M);k.isThenable(p)&&(h=Promise.resolve(p).then(()=>mo.call(this,E)))}catch(p){h=Promise.reject(p)}break}}if(!h)try{h=mo.call(this,E)}catch(y){h=Promise.reject(y)}for(u=0,m=d.length;u<m;)h=h.then(d[u++],d[u++]);return h}getUri(t){t=Gn(this.defaults,t);const r=rm(t.baseURL,t.url,t.allowAbsoluteUrls,t);return Kf(r,t.params,t.paramsSerializer)}};k.forEach(["delete","get","head","options"],function(t){Dn.prototype[t]=function(r,i){return this.request(Gn(i||{},{method:t,url:r,data:i&&k.hasOwnProp(i,"data")?i.data:void 0}))}});k.forEach(["post","put","patch","query"],function(t){function r(i){return function(s,o,l){return this.request(Gn(l||{},{method:t,headers:i?{"Content-Type":"multipart/form-data"}:{},url:s,data:o}))}}Dn.prototype[t]=r(),t!=="query"&&(Dn.prototype[t+"Form"]=r(!0))});let py=class lm{constructor(t){if(typeof t!="function")throw new TypeError("executor must be a function.");let r;this.promise=new Promise(function(s){r=s});const i=this;this.promise.then(a=>{if(!i._listeners)return;let s=i._listeners.length;for(;s-- >0;)i._listeners[s](a);i._listeners=null}),this.promise.then=a=>{let s;const o=new Promise(l=>{i.subscribe(l),s=l}).then(a);return o.cancel=function(){i.unsubscribe(s)},o},t(function(s,o,l){i.reason||(i.reason=new Gi(s,o,l),r(i.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(t){if(this.reason){t(this.reason);return}this._listeners?this._listeners.push(t):this._listeners=[t]}unsubscribe(t){if(!this._listeners)return;const r=this._listeners.indexOf(t);r!==-1&&this._listeners.splice(r,1)}toAbortSignal(){const t=new AbortController,r=i=>{t.abort(i)};return this.subscribe(r),t.signal.unsubscribe=()=>this.unsubscribe(r),t.signal}static source(){let t;return{token:new lm(function(a){t=a}),cancel:t}}};function fy(e){return function(r){return e.apply(null,r)}}function my(e){return k.isObject(e)&&e.isAxiosError===!0}const Ia={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,ContentTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,UnprocessableContent:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Ia).forEach(([e,t])=>{Ia[t]===void 0&&(Ia[t]=e)});function cm(e){const t=new Dn(e),r=Of(Dn.prototype.request,t);return k.extend(r,Dn.prototype,t,{allOwnKeys:!0}),k.extend(r,t,null,{allOwnKeys:!0}),r.create=function(a){return cm(Gn(e,a))},r}const fe=cm(Vi);fe.Axios=Dn;fe.CanceledError=Gi;fe.CancelToken=py;fe.isCancel=em;fe.VERSION=Fc;fe.toFormData=Ms;fe.AxiosError=z;fe.Cancel=fe.CanceledError;fe.all=function(t){return Promise.all(t)};fe.spread=fy;fe.isAxiosError=my;fe.mergeConfig=Gn;fe.AxiosHeaders=Le;fe.formToJSON=e=>Zf(k.isHTMLForm(e)?new FormData(e):e);fe.getAdapter=om.getAdapter;fe.HttpStatusCode=Ia;fe.default=fe;const{Axios:Rv,AxiosError:Mv,CanceledError:Tv,isCancel:Pv,CancelToken:Ov,VERSION:Lv,all:zv,Cancel:Iv,isAxiosError:Bv,spread:Dv,toFormData:Fv,AxiosHeaders:Uv,HttpStatusCode:_v,formToJSON:Wv,getAdapter:Hv,mergeConfig:$v,create:Vv}=fe,_c="admin_token",Ps="admin_user",gy=e=>{try{const t=e.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");return JSON.parse(atob(t))}catch{return null}},Wc=()=>localStorage.getItem(_c),xy=(e=Wc())=>{const t=e&&gy(e);return t!=null&&t.exp?Math.max(0,t.exp*1e3-Date.now()):0},Nl=()=>xy()>0,Gv=()=>{try{return JSON.parse(localStorage.getItem(Ps))}catch{return null}},yy=(e,t)=>{localStorage.setItem(_c,e),t&&localStorage.setItem(Ps,JSON.stringify(t))},qv=e=>localStorage.setItem(Ps,JSON.stringify(e)),dm=()=>{localStorage.removeItem(_c),localStorage.removeItem(Ps)},wy=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,Yv=(e,t="")=>{const r=t.split("@")[0];return e.length<8?"At least 8 characters":!/[a-z]/i.test(e)||!/\d/.test(e)?"Use both letters and numbers":r.length>=3&&e.toLowerCase().includes(r.toLowerCase())?"Must not contain your email name":null},pr="".replace(/\/+$/,"");if(pr.toLowerCase().includes("homwisor"))throw new Error("VITE_API_URL must point to the Mayadhar Estate backend, not HomWisor");if(!pr)throw new Error("VITE_API_URL must point to the Mayadhar Estate backend in production");const vy=pr?pr.endsWith("/api")?pr:pr+"/api":"/api",q=fe.create({baseURL:vy,timeout:6e4});q.interceptors.request.use(e=>{const t=Wc();return t&&(e.headers.Authorization=`Bearer ${t}`),e});q.interceptors.response.use(e=>e,e=>{var i,a,s,o;const t=window.location.pathname.startsWith("/admin/"),r=(a=(i=e.config)==null?void 0:i.url)==null?void 0:a.includes("/admin/login");if(((s=e.response)==null?void 0:s.status)===401&&t&&!r){dm();const l=((o=e.response.data)==null?void 0:o.code)==="TOKEN_EXPIRED"?"expired":"signedout";window.location.replace(`/admin?session=${l}`)}return Promise.reject(e)});const ds="/assets/mayadhar-logo1-BweaCY4W.png",Cl=["Real Estate News","Gurgaon","Delhi NCR","Investment","Property Guide"],Rl=e=>{const t=new Date(e);return isNaN(t)?"":t.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}).toUpperCase()},by=(e="")=>String(e).replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&[a-z#0-9]+;/gi," "),jy=(e={})=>[e.excerpt,e.body?by(e.body):"",...e.body?[]:(e.content||[]).flatMap(t=>[t.heading,t.text])].join(" ").split(/\s+/).filter(Boolean).length,Ay=e=>Math.max(1,Math.round(jy(e)/200)),qn=[{city:"Chandigarh",aliases:["chd"],localities:[{name:"Sector 17",slug:"sector-17"},{name:"Sector 22",slug:"sector-22"},{name:"Sector 34",slug:"sector-34"},{name:"Sector 43",slug:"sector-43"},{name:"Manimajra",slug:"manimajra"},{name:"Industrial Area",slug:"industrial-area"},{name:"IT Park Chandigarh",slug:"it-park-chandigarh"}]},{city:"Mohali",aliases:["sas nagar"],localities:[{name:"Aerocity",slug:"aerocity"},{name:"Sector 70",slug:"sector-70"},{name:"Sector 82 IT City",slug:"sector-82-it-city"},{name:"Airport Road Mohali",slug:"airport-road-mohali"},{name:"Kharar Road",slug:"kharar-road"},{name:"Sunny Enclave",slug:"sunny-enclave"},{name:"Phase 8 Industrial Area",slug:"phase-8-industrial-area"}]},{city:"New Chandigarh",aliases:["mullanpur"],localities:[{name:"Mullanpur",slug:"mullanpur"},{name:"Omaxe New Chandigarh",slug:"omaxe-new-chandigarh"},{name:"Eco City 1",slug:"eco-city-1"},{name:"Eco City 2",slug:"eco-city-2"},{name:"Siswan Road",slug:"siswan-road"}]},{city:"Panchkula",localities:[{name:"Sector 20 Panchkula",slug:"sector-20-panchkula"},{name:"Sector 5 Panchkula",slug:"sector-5-panchkula"},{name:"Sector 25 Panchkula",slug:"sector-25-panchkula"},{name:"Mansa Devi Complex",slug:"mansa-devi-complex"},{name:"Kalka Road",slug:"kalka-road"},{name:"Pinjore",slug:"pinjore"}]},{city:"Zirakpur",localities:[{name:"VIP Road",slug:"vip-road"},{name:"Patiala Road",slug:"patiala-road"},{name:"Chandigarh Ambala Highway",slug:"chandigarh-ambala-highway"},{name:"Baltana",slug:"baltana"},{name:"Peer Muchalla",slug:"peer-muchalla"},{name:"Dhakoli",slug:"dhakoli"},{name:"Lohgarh",slug:"lohgarh"}]},{city:"Ambala",aliases:["ambala cantt"],localities:[{name:"Ambala Cantt",slug:"ambala-cantt"},{name:"Ambala City",slug:"ambala-city"},{name:"Barara Road",slug:"barara-road"},{name:"Naraingarh Road",slug:"naraingarh-road"},{name:"Chandigarh Road Ambala",slug:"chandigarh-road-ambala"},{name:"Shahzadpur",slug:"shahzadpur"}]},{city:"Gurgaon",aliases:["gurugram"],localities:[{name:"Golf Course Road",slug:"golf-course-road"},{name:"Golf Course Extension Road",slug:"golf-course-extension-road",aliases:["gcer","golf course ext"]},{name:"Dwarka Expressway",slug:"dwarka-expressway"},{name:"Sohna Road",slug:"sohna-road"},{name:"Southern Peripheral Road (SPR)",slug:"southern-peripheral-road",aliases:["southern peripheral road","spr"]},{name:"New Gurgaon",slug:"new-gurgaon",aliases:["new gurugram"]},{name:"Nirvana Road",slug:"nirvana-road"},{name:"MG Road",slug:"mg-road",aliases:["m.g. road"]},{name:"NH-48",slug:"nh-48",aliases:["nh 48","nh8","nh-8"]}]},{city:"Noida",aliases:["greater noida"],localities:[{name:"Noida Expressway",slug:"noida-expressway"},{name:"Noida Extension",slug:"noida-extension"},{name:"Yamuna Expressway",slug:"yamuna-expressway"}]},{city:"New Delhi",aliases:["delhi"],localities:[{name:"Dwarka",slug:"dwarka"},{name:"South Delhi",slug:"south-delhi"},{name:"Central Delhi",slug:"central-delhi"}]},{city:"Faridabad",localities:[{name:"Greater Faridabad",slug:"greater-faridabad"},{name:"Mathura Road",slug:"mathura-road"},{name:"Suraj Kund",slug:"suraj-kund",aliases:["surajkund"]}]},{city:"Bengaluru",aliases:["bangalore"],localities:[{name:"North Bengaluru",slug:"north-bengaluru"},{name:"East Bengaluru",slug:"east-bengaluru"},{name:"Sarjapur Road (IT Corridor)",slug:"sarjapur-road",aliases:["sarjapur road","sarjapur"]},{name:"South Bengaluru",slug:"south-bengaluru"},{name:"Hoskote & East Peripheral Belt",slug:"hoskote",aliases:["hoskote"]}]},{city:"Hyderabad",localities:[{name:"North Hyderabad",slug:"north-hyderabad"},{name:"South Hyderabad",slug:"south-hyderabad"},{name:"East Hyderabad",slug:"east-hyderabad"},{name:"West Hyderabad",slug:"west-hyderabad"}]},{city:"Mumbai",localities:[{name:"South Mumbai",slug:"south-mumbai"},{name:"Navi Mumbai",slug:"navi-mumbai"},{name:"Panvel",slug:"panvel"},{name:"Central Mumbai",slug:"central-mumbai"},{name:"Kalyan",slug:"kalyan"}]},{city:"Pune",localities:[{name:"West Pune",slug:"west-pune"},{name:"East Pune",slug:"east-pune"},{name:"Punawale",slug:"punawale"},{name:"South East Pune",slug:"south-east-pune"}]},{city:"Dubai",aliases:["dubai uae","uae"],localities:[{name:"Downtown Dubai",slug:"downtown-dubai",aliases:["downtown","burj khalifa"]},{name:"Dubai Marina",slug:"dubai-marina",aliases:["marina","jbr"]},{name:"Palm Jumeirah",slug:"palm-jumeirah",aliases:["the palm"]},{name:"Business Bay",slug:"business-bay"},{name:"Jumeirah Village Circle (JVC)",slug:"jumeirah-village-circle",aliases:["jvc"]},{name:"Dubai Hills Estate",slug:"dubai-hills-estate",aliases:["dubai hills"]},{name:"Dubai Creek Harbour",slug:"dubai-creek-harbour",aliases:["creek harbour"]},{name:"Arabian Ranches",slug:"arabian-ranches"},{name:"Jumeirah Lake Towers (JLT)",slug:"jumeirah-lake-towers",aliases:["jlt"]},{name:"Dubai South",slug:"dubai-south"}]}],Rr=(e="")=>String(e).toLowerCase().replace(/\([^)]*\)/g," ").replace(/[^a-z0-9]+/g," ").trim(),ky=qn.flatMap(e=>e.localities.map(t=>({...t,city:e.city}))),um=ky.map(e=>({l:e,keys:[e.name,e.slug.replace(/-/g," "),...e.aliases||[]].map(Rr)})).sort((e,t)=>Math.max(...t.keys.map(r=>r.length))-Math.max(...e.keys.map(r=>r.length))),Lu=(e,t)=>t&&` ${e} `.includes(` ${t} `),us=e=>{var r;const t=Rr(e);return t&&((r=um.find(i=>i.keys.some(a=>a===t)))==null?void 0:r.l)||null},Mr=e=>{const t=Rr(e);return t&&qn.find(r=>[r.city,...r.aliases||[]].map(Rr).includes(t))||null},Ii=(e={})=>{var a,s,o,l;const t=Rr(e.location),r=e.locality&&us(e.locality)||((a=um.find(c=>c.keys.some(d=>Lu(t,d))))==null?void 0:a.l)||null,i=e.city&&((s=Mr(e.city))==null?void 0:s.city)||(r==null?void 0:r.city)||((o=qn.find(c=>[c.city,...c.aliases||[]].some(d=>Lu(t,Rr(d)))))==null?void 0:o.city)||null;return{locality:e.locality||(r==null?void 0:r.name)||"",city:e.city&&((l=Mr(e.city))==null?void 0:l.city)||e.city||i||""}},Ey=e=>{var t;return((t=qn.find(r=>r.city===e))==null?void 0:t.localities)||[]},zn=["Chandigarh","Mohali","New Chandigarh","Panchkula","Zirakpur","Ambala","Gurgaon"],Os=[{value:"0.5-1",slug:"0.5-1-cr",label:"₹50 L – ₹1 Cr"},{value:"1-2",slug:"1-2-cr",label:"₹1 Cr – ₹2 Cr"},{value:"2-5",slug:"2-5-cr",label:"₹2 Cr – ₹5 Cr"},{value:"5-10",slug:"5-10-cr",label:"₹5 Cr – ₹10 Cr"},{value:"10-20",slug:"10-20-cr",label:"₹10 Cr – ₹20 Cr"}],Sy=[{value:"Residential",label:"Residential"},{value:"Commercial",label:"Commercial"},{value:"Plots",label:"Plots"},{value:"Lands",label:"Lands"}];function Xe(){const e=Xn(),t=Tt(),[r,i]=j.useState(zn[0]),[a,s]=j.useState(""),o=A=>{A==null||A.preventDefault();const T=new URLSearchParams;r&&T.set("city",r),a.trim()&&T.set("q",a.trim()),t(`/search?${T.toString()}`)},l=e.pathname==="/",[c,d]=j.useState(!1),[h,u]=j.useState(null),[m,E]=j.useState(!1);j.useEffect(()=>{const A=()=>{E(window.scrollY>40)};return A(),window.addEventListener("scroll",A,{passive:!0}),()=>{window.removeEventListener("scroll",A)}},[]),j.useEffect(()=>{d(!1),u(null)},[e.pathname,e.search]),j.useEffect(()=>{if(!c)return;const A=D=>{D.key==="Escape"&&(d(!1),u(null))};document.addEventListener("keydown",A);const T=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",A),document.body.style.overflow=T}},[c]);const y=A=>{u(h===A?null:A)},S=()=>{d(!1),u(null)},M=zn.map(A=>({label:A,link:`/search?city=${encodeURIComponent(A)}`})),p=qn.filter(A=>zn.includes(A.city)&&A.localities.length).map(A=>({label:A.city,link:`/search?city=${encodeURIComponent(A.city)}`,children:A.localities.map(T=>({label:T.name,link:`/location/${T.slug}`}))})),f=Os.map(A=>({label:A.label,link:`/budget/${A.slug}`})),x=[{label:"Residential Projects",children:[{label:"Apartment",link:"/residential-projects"},{label:"Luxury Villas",link:"/property-type/luxury-villas"},{label:"Independent Floors",link:"/property-type/independent-floors"},{label:"Pent House",link:"/property-type/pent-house"},{label:"Builder Plots",link:"/property-type/builder-plots"}]},{label:"Commercial Projects",children:[{label:"Shops",link:"/commercial/shops"},{label:"Office Space",link:"/commercial/office-space"},{label:"Food Court",link:"/commercial/food-court"},{label:"Anchor Stores",link:"/commercial/anchor-stores"},{label:"Cinema & Entertainment",link:"/commercial/cinema-entertainment"}]},{label:"SCO Plots",link:"/property-type/sco-plots"},{label:"Residential Plots",link:"/property-type/residential-plots",children:[{label:"Deendayal Plots",link:"/property-type/deendayal-plots"},{label:"Normal Plots",link:"/property-type/normal-plots"}]}],b=[{label:"Upcoming",link:"/status/upcoming"},{label:"New Launch",link:"/status/new-launch"},{label:"Under Construction",link:"/status/under-construction"},{label:"Ready To Move",link:"/status/ready-to-move"}],v=A=>{if(!A||window.innerWidth<=768)return;A.style.marginLeft="0px";const T=A.getBoundingClientRect(),D=12;let I=0;T.right>window.innerWidth-D&&(I=window.innerWidth-D-T.right),T.left+I<D&&(I=D-T.left),A.style.marginLeft=I+"px"},N=[{label:"Home",link:"/"},{label:"About",link:"/about"},{label:"Cities",type:"mega",data:p},{label:"Location",type:"simple",data:M},{label:"Budget",type:"simple",data:f},{label:"Property Type",type:"mega",data:x},{label:"Project Status",type:"simple",data:b},{label:"Blog",type:"simple",data:[{label:"All Articles",link:"/blog"},...Cl.map(A=>({label:A,link:`/blog?category=${encodeURIComponent(A)}`}))]},{label:"Contact",link:"/contact"}];return n.jsxs(n.Fragment,{children:[n.jsxs("header",{className:`hw-header ${l?"":"hw-header-inner-page"} ${m?"hw-header-scrolled":""}`,children:[n.jsxs("div",{className:"hw-header-inner",children:[n.jsx(U,{to:"/",className:"hw-logo",onClick:S,children:n.jsx("img",{src:ds,alt:"Mayadhar Estate",className:"hw-logo-image"})}),n.jsxs("div",{className:"hw-scroll-search",children:[n.jsxs("div",{className:"hw-location-select",children:[n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[n.jsx("path",{d:"M20 10.5C20 16 12 21 12 21S4 16 4 10.5a8 8 0 1 1 16 0Z",stroke:"currentColor",strokeWidth:"1.7"}),n.jsx("circle",{cx:"12",cy:"10.5",r:"2.4",stroke:"currentColor",strokeWidth:"1.7"})]}),n.jsx("select",{value:r,onChange:A=>i(A.target.value),"aria-label":"Select city",children:zn.map(A=>n.jsx("option",{children:A},A))}),n.jsx("svg",{width:"9",height:"9",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:n.jsx("path",{d:"m6 9 6 6 6-6",stroke:"currentColor",strokeWidth:"2"})})]}),n.jsxs("div",{className:"hw-search-box",children:[n.jsx("input",{type:"text",value:a,onChange:A=>s(A.target.value),onKeyDown:A=>A.key==="Enter"&&o(A),placeholder:"Search projects, localities...","aria-label":"Search projects and localities"}),n.jsx("button",{type:"button","aria-label":"Search",onClick:o,children:n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[n.jsx("circle",{cx:"10.8",cy:"10.8",r:"6.4",stroke:"currentColor",strokeWidth:"1.8"}),n.jsx("path",{d:"m16 16 4.2 4.2",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"})]})})]})]}),n.jsx("nav",{className:"hw-nav",children:N.map(A=>{const T=A.type==="simple"||A.type==="mega",D=["Project Status","Cities","Resale"].includes(A.label);return n.jsxs("div",{className:`hw-nav-item ${D?`hw-scroll-menu-item hw-scroll-${A.label.toLowerCase().replace(/\s+/g,"-")}`:"hw-scroll-menu-hide"}`,onMouseEnter:()=>{T&&u(A.label)},onMouseLeave:()=>{T&&u(null)},children:[T&&A.cta?n.jsxs(U,{to:A.link,className:"hw-nav-link hw-nav-dropdown-button hw-nav-cta",children:[n.jsx("span",{children:A.label}),n.jsx("svg",{width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:n.jsx("path",{d:"M6 9l6 6 6-6"})})]}):T?n.jsxs("button",{className:"hw-nav-link hw-nav-dropdown-button",onClick:()=>y(A.label),children:[n.jsx("span",{children:A.label}),n.jsx("svg",{width:"11",height:"11",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:n.jsx("path",{d:"M6 9l6 6 6-6"})})]}):n.jsxs(U,{to:A.link,className:A.cta?"hw-nav-link hw-nav-cta":"hw-nav-link",children:[A.label,A.badge&&n.jsx("span",{className:"hw-nav-badge",children:A.badge})]}),T&&A.type==="simple"&&h===A.label&&n.jsx("div",{className:"hw-dropdown hw-simple-dropdown",ref:v,children:A.data.map(I=>n.jsx(U,{to:I.link,className:"hw-dropdown-link",children:I.label},I.label))}),T&&A.type==="mega"&&h===A.label&&n.jsx("div",{className:"hw-dropdown hw-mega-dropdown",ref:v,children:n.jsx("div",{className:"hw-mega-grid",children:A.data.map(I=>n.jsxs("div",{className:"hw-menu-group",children:[I.link?n.jsx(U,{to:I.link,className:"hw-group-title hw-direct-link",children:I.label}):n.jsx("div",{className:"hw-group-title",children:I.label}),I.children&&I.children.map($=>n.jsx(U,{to:$.link,className:"hw-dropdown-child",children:$.label},$.label))]},I.label))})})]},A.label)})}),n.jsxs("div",{className:"hw-header-actions",children:[n.jsx("button",{type:"button",className:"hw-mobile-search-button","aria-label":"Search",onClick:()=>{const A=document.querySelector(".hw-scroll-search input");A&&(A.focus(),A.scrollIntoView({behavior:"smooth",block:"nearest"}))},children:n.jsxs("svg",{width:"21",height:"21",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[n.jsx("circle",{cx:"10.8",cy:"10.8",r:"6.4"}),n.jsx("path",{d:"m16 16 4.2 4.2"})]})}),n.jsx("button",{type:"button",className:"hw-menu-button",onClick:()=>d(A=>!A),"aria-label":c?"Close menu":"Open menu","aria-expanded":c,children:c?n.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[n.jsx("path",{d:"M18 6L6 18"}),n.jsx("path",{d:"M6 6l12 12"})]}):n.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[n.jsx("path",{d:"M3 6h18"}),n.jsx("path",{d:"M3 12h18"}),n.jsx("path",{d:"M3 18h18"})]})})]})]}),c&&n.jsx("div",{className:"hw-mobile-backdrop",onClick:S,"aria-hidden":"true"}),c&&n.jsx("div",{className:"hw-mobile-menu",children:N.map(A=>{const T=A.type==="simple"||A.type==="mega";return n.jsx("div",{className:"hw-mobile-item",children:T?n.jsxs(n.Fragment,{children:[n.jsxs("button",{className:A.cta?"hw-mobile-main hw-mobile-cta":"hw-mobile-main",onClick:()=>y(A.label),children:[n.jsx("span",{children:A.label}),n.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:n.jsx("path",{d:"M6 9l6 6 6-6"})})]}),h===A.label&&n.jsx("div",{className:"hw-mobile-submenu",children:A.data.map(D=>n.jsxs("div",{children:[D.link?n.jsx(U,{to:D.link,className:"hw-mobile-group",onClick:S,children:D.label}):n.jsx("div",{className:"hw-mobile-group",children:D.label}),D.children&&D.children.map(I=>n.jsx(U,{to:I.link,className:"hw-mobile-child",onClick:S,children:I.label},I.label))]},D.label))})]}):n.jsxs(U,{to:A.link,className:A.cta?"hw-mobile-main hw-mobile-cta":"hw-mobile-main",onClick:S,children:[A.label,A.badge&&n.jsx("span",{className:"hw-nav-badge",children:A.badge})]})},A.label)})})]}),n.jsx("style",{children:`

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
      `})]})}function hm({link:e,label:t,className:r,children:i}){const a=String(e||"").trim();return!a||a==="#"?i:/^https?:\/\//i.test(a)?n.jsx("a",{href:a,target:"_blank",rel:"noopener noreferrer",className:r,"aria-label":t,children:i}):n.jsx(U,{to:a.startsWith("/")?a:`/${a}`,className:r,"aria-label":t,children:i})}const Ny="/assets/bn1-Cpicj8ug.png",Cy="/assets/bn2-Dg5ASCxh.png";function Ry({banners:e=[]}){const[t,r]=j.useState(0),i=e.length?e:[{image:Cy},{image:Ny}];j.useEffect(()=>{if(i.length<=1)return;const o=setInterval(()=>{r(l=>(l+1)%i.length)},5e3);return()=>clearInterval(o)},[i.length]);const a=()=>{r(o=>(o+1)%i.length)},s=()=>{r(o=>(o-1+i.length)%i.length)};return n.jsxs("section",{className:"hw-hero hw-hero-m-banner",children:[n.jsx("div",{className:"hw-slides",children:i.map((o,l)=>n.jsx("div",{className:`hw-slide ${l===t?"hw-slide-active":""}${o.mobileImage?"":" hw-slide-nomobile"}`,children:n.jsxs(hm,{link:o.link,label:o.title,className:"hw-slide-link",children:[!o.mobileImage&&n.jsx("span",{className:"hw-m-blur","aria-hidden":"true",style:{backgroundImage:`url("${o.image}")`}}),n.jsxs("picture",{children:[o.mobileImage&&n.jsx("source",{media:"(max-width: 768px)",srcSet:o.mobileImage}),n.jsx("img",{src:o.image,alt:o.title||"Premium Property"})]})]})},l))}),i.length>1&&n.jsx("div",{className:"hw-m-dots",children:i.map((o,l)=>n.jsx("button",{type:"button",className:l===t?"on":"",onClick:()=>r(l),"aria-label":`Slide ${l+1}`},l))}),i.length>1&&n.jsxs(n.Fragment,{children:[n.jsx("button",{type:"button",className:"hw-arrow hw-arrow-left",onClick:s,"aria-label":"Previous slide",children:"‹"}),n.jsx("button",{type:"button",className:"hw-arrow hw-arrow-right",onClick:a,"aria-label":"Next slide",children:"›"})]}),n.jsx("style",{children:`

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
      `})]})}function My(){const e=Tt(),[t,r]=j.useState(""),[i,a]=j.useState(""),[s,o]=j.useState(""),[l,c]=j.useState(""),[d,h]=j.useState(""),f=[{name:"New Launch",value:"new-launch",param:"status",icon:()=>n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:n.jsx("path",{d:"M13 2 4 14h7l-1 8 9-12h-7z"})}),hot:!0},{name:"Apartment",value:"Apartment",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M4 21V5.5L12 2l8 3.5V21",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),n.jsx("path",{d:"M8 21v-5h8v5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"}),n.jsx("path",{d:"M8 8h2M14 8h2M8 11h2M14 11h2",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})},{name:"Branded",value:"Branded",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M12 3l2.2 5.3L20 10l-5.8 1.7L12 17l-2.2-5.3L4 10l5.8-1.7L12 3Z",stroke:"currentColor",strokeWidth:"1.7",strokeLinejoin:"round"}),n.jsx("path",{d:"M19 16v5M16.5 18.5h5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})},{name:"Luxury",value:"Luxury",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M3 12l9-8 9 8-9 8-9-8Z",stroke:"currentColor",strokeWidth:"1.8",strokeLinejoin:"round"}),n.jsx("path",{d:"M7 12h10",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})},{name:"Commercial",value:"Commercial",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M4 21V4h16v17",stroke:"currentColor",strokeWidth:"1.8",strokeLinejoin:"round"}),n.jsx("path",{d:"M8 8h2M14 8h2M8 12h2M14 12h2M8 16h2M14 16h2",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),n.jsx("path",{d:"M10 21v-3h4v3",stroke:"currentColor",strokeWidth:"1.6"})]})},{name:"Plots",value:"Plots",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M4 19l5-12 5 3 6-5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),n.jsx("path",{d:"M4 19h16",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"}),n.jsx("path",{d:"M9 7l-1-3M14 10l2-3",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})},{name:"Villa",value:"Villa",icon:()=>n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",children:[n.jsx("path",{d:"M3 21h18",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"}),n.jsx("path",{d:"M5 21V10l7-6 7 6v11",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),n.jsx("path",{d:"M9 21v-5h6v5",stroke:"currentColor",strokeWidth:"1.6"}),n.jsx("path",{d:"M8 12h1M15 12h1",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}],x=()=>{const v=new URLSearchParams,N=i||t;d&&v.set("city",d),s.trim()&&v.set("location",s.trim()),N&&v.set("type",N),l&&v.set("budget",l),e(`/search?${v.toString()}`)},b=v=>{r(v.value);const N=new URLSearchParams;d&&N.set("city",d),N.set(v.param||"type",v.value),e(`/search?${N.toString()}`)};return n.jsxs("section",{className:"hw-search-section",children:[n.jsxs("div",{className:"hw-search-container",children:[n.jsxs("div",{className:"hw-search-tabs",children:[n.jsxs("label",{className:"hw-search-tab hw-search-city active",children:[n.jsx("span",{className:"hw-tab-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[n.jsx("path",{d:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]})}),n.jsxs("select",{value:d,onChange:v=>h(v.target.value),"aria-label":"City",children:[n.jsx("option",{value:"",children:"All Cities"}),zn.map(v=>n.jsx("option",{value:v,children:v},v))]})]}),f.map(v=>{const N=v.icon;return n.jsxs("button",{type:"button",className:`hw-search-tab${t===v.value?" active":""}${v.hot?" hw-tab-hot":""}`,onClick:()=>b(v),children:[n.jsx("span",{className:"hw-tab-icon",children:n.jsx(N,{})}),n.jsx("span",{className:"hw-tab-text",children:v.name})]},v.value)})]}),n.jsxs("div",{className:"hw-search-fields",children:[n.jsxs("div",{className:"hw-search-field hw-location-field",children:[n.jsx("span",{className:"hw-search-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("circle",{cx:"11",cy:"11",r:"7"}),n.jsx("path",{d:"M20 20l-4-4"})]})}),n.jsx("input",{type:"text",value:s,onChange:v=>o(v.target.value),placeholder:"Search city, locality or project..."})]}),n.jsxs("div",{className:"hw-search-field hw-budget-field",children:[n.jsx("span",{className:"hw-search-icon hw-rupee",children:"₹"}),n.jsxs("select",{value:l,onChange:v=>c(v.target.value),children:[n.jsx("option",{value:"",children:"Budget"}),Os.map(v=>n.jsx("option",{value:v.value,children:v.label},v.value))]}),n.jsx("span",{className:"hw-select-arrow",children:"↓"})]}),n.jsxs("div",{className:"hw-search-field hw-type-field",children:[n.jsx("span",{className:"hw-search-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("rect",{x:"4",y:"4",width:"16",height:"16",rx:"1"}),n.jsx("path",{d:"M8 8h8"}),n.jsx("path",{d:"M8 12h8"}),n.jsx("path",{d:"M8 16h5"})]})}),n.jsxs("select",{value:i,onChange:v=>a(v.target.value),children:[n.jsx("option",{value:"",children:"Property Type"}),Sy.map(v=>n.jsx("option",{value:v.value,children:v.label},v.value))]}),n.jsx("span",{className:"hw-select-arrow",children:"↓"})]}),n.jsxs("button",{type:"button",className:"hw-search-button",onClick:x,children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("circle",{cx:"11",cy:"11",r:"7"}),n.jsx("path",{d:"M20 20l-4-4"})]}),n.jsx("span",{children:"Search Properties"})]})]})]}),n.jsx("style",{children:`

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

      `})]})}const Kv=(e="")=>String(e).toLowerCase().normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,90).replace(/-$/,""),Xv=(e="")=>String(e).toLowerCase().normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").replace(/[^a-z0-9]+/g,"-").replace(/^-+/,"").slice(0,90),He=e=>`/property/${encodeURIComponent((e==null?void 0:e.slug)||(e==null?void 0:e.id)||"")}`,Ml=(e,t=[])=>{const r=/^\/property\/([^/?#]+)(.*)$/.exec(String(e||""));if(!r)return e;const i=decodeURIComponent(r[1]),a=t.find(s=>s.slug===i||s.id===i||(s.oldSlugs||[]).includes(i));return a!=null&&a.slug?`/property/${a.slug}${r[2]}`:e},an=e=>`/${encodeURIComponent(typeof e=="string"?e:(e==null?void 0:e.slug)||"")}`;function Ty({p:e,featured:t=!1}){return n.jsxs("div",{className:"card-hover",style:{background:"#fff",borderRadius:14,overflow:"hidden",border:"1px solid #eee",display:"flex",flexDirection:"column",position:"relative"},children:[n.jsxs(U,{to:He(e),style:{position:"relative",display:"block",overflow:"hidden",aspectRatio:"3 / 2"},children:[n.jsx("img",{src:e.image,alt:e.title,style:{width:"100%",height:"100%",objectFit:"fill",transition:"transform .5s"},className:"card-img"}),n.jsxs("div",{style:{position:"absolute",top:10,left:10,display:"flex",gap:6},children:[e.rera&&n.jsx("span",{style:{background:"#16a34a",color:"#fff",fontSize:10,fontWeight:800,letterSpacing:.5,padding:"4px 8px",borderRadius:6,display:"flex",alignItems:"center",gap:4},children:"✓ RERA"}),e.tag&&!t&&n.jsx("span",{style:{background:e.tag==="Founder Choice"?"#111":"#d8232a",color:"#fff",fontSize:10,fontWeight:700,padding:"4px 8px",borderRadius:6},children:e.tag})]}),t&&n.jsx("div",{style:{position:"absolute",top:10,left:10,background:"#ffcc00",color:"#111",fontSize:10,fontWeight:800,padding:"4px 8px",borderRadius:6,letterSpacing:.4},children:"★ Founder Choice"}),n.jsxs("div",{style:{position:"absolute",bottom:10,right:10,background:"rgba(0,0,0,.7)",color:"#fff",fontSize:11,fontWeight:600,padding:"4px 8px",borderRadius:20,backdropFilter:"blur(6px)"},children:[e.bhk," • ",e.type]})]}),n.jsxs("div",{style:{padding:"14px 14px 12px",flex:1,display:"flex",flexDirection:"column"},children:[n.jsx(U,{to:He(e),style:{fontWeight:700,fontSize:15,lineHeight:1.25,color:"#111",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden",minHeight:38},children:e.title}),n.jsx("div",{style:{fontWeight:800,fontSize:15,color:"#B9943A",marginTop:6},children:e.priceRange||e.price}),n.jsxs("div",{style:{fontSize:12,color:"#6b7280",marginTop:4,display:"flex",gap:4,alignItems:"center"},children:[n.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"#9ca3af",strokeWidth:"2",children:[n.jsx("path",{d:"M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"}),n.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),n.jsx("span",{style:{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:e.location})]}),n.jsxs("div",{style:{display:"flex",gap:8,marginTop:12},children:[n.jsx("a",{href:`https://wa.me/918500900100?text=Hi, I am interested in ${encodeURIComponent(e.title)}`,target:"_blank",rel:"noreferrer",style:{flex:1,height:34,display:"grid",placeItems:"center",background:"#25D366",color:"#fff",borderRadius:8,fontWeight:700,fontSize:12,gap:6},children:n.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6},children:[n.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"#fff",children:n.jsx("path",{d:"M19.1 4.9C16.9 2.7 13.9 1.5 10.8 1.5 4.9 1.5 .2 6.2 .2 12c0 1.9.5 3.7 1.4 5.3L0 24l6.9-1.8c1.5.8 3.2 1.2 4.9 1.2 5.9 0 10.6-4.7 10.6-10.6 0-2.8-1.1-5.5-3.3-7.9zm-8.3 15.6c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-4.1 1.1 1.1-4-.2-.3c-.9-1.4-1.4-3-1.4-4.7 0-4.8 3.9-8.7 8.7-8.7 2.3 0 4.5.9 6.1 2.5 1.6 1.6 2.5 3.8 2.5 6.1 0 4.8-3.9 8.7-8.7 8.7z"})}),"WhatsApp"]})}),n.jsx(U,{to:He(e),style:{flex:1,height:34,display:"grid",placeItems:"center",background:"#0A0A0A",color:"#D4AF37",border:"1px solid #D4AF37",borderRadius:8,fontWeight:700,fontSize:12},children:"View Details"})]})]}),n.jsx("style",{children:`
        .card-hover:hover .card-img{ transform: scale(1.05); }
      `})]})}const Py=[{key:"recommended",label:"Our Top Properties",eyebrow:"",heading:"Our Top Properties",highlight:"Our Top",description:"Premium properties chosen by Mayadhar Estate: built for luxury living, selected for lasting value.",noEyebrow:!0},{key:"trending",label:"Trending Properties",eyebrow:"MAYADHAR ESTATE",heading:"Trending Properties in Chandigarh",highlight:"Chandigarh",description:"Discover new launch and ready-to-move projects in Chandigarh's top locations, across Mohali, Panchkula, Zirakpur and New Chandigarh."},{key:"newlaunch",label:"New Launch",eyebrow:"MAYADHAR ESTATE",heading:"Newly Launched Properties in Chandigarh",highlight:"Chandigarh",description:"Book early in Chandigarh's latest projects and get the best choice of units at launch prices."},{key:"prime",label:"Prime Locations",eyebrow:"MAYADHAR ESTATE",heading:"Explore Chandigarh by Location",highlight:"Location",description:"Pick your preferred locality and browse verified projects that match your lifestyle and budget."},{key:"budget",label:"Browse by Budget",eyebrow:"MAYADHAR ESTATE",heading:"Browse by Budget",highlight:"Budget",description:"Pick a price range and see matching projects in Chandigarh."},{key:"branded",label:"Branded Residences",eyebrow:"MAYADHAR ESTATE",heading:"Branded Residences in India",highlight:"India",description:"Explore premium branded residences and landmark projects"},{key:"luxury",label:"Luxury Residences",eyebrow:"MAYADHAR ESTATE",heading:"India's Finest Luxury Residences",highlight:"Luxury Residences",description:"A curated collection of landmark homes with expansive layouts, world-class amenities and prime locations."},{key:"upcoming",label:"Upcoming Launches",eyebrow:"MAYADHAR ESTATE",heading:"Upcoming Launches in Chandigarh",highlight:"Chandigarh",description:"Be among the first to explore Chandigarh's newest upcoming residences"},{key:"bhk",label:"Which BHK",eyebrow:"MAYADHAR ESTATE",heading:"Which BHK Is Right for You?",highlight:"",description:"Choose a size and see matching homes in Chandigarh."},{key:"festival",label:"Festival Offers",eyebrow:"MAYADHAR ESTATE",heading:"Festive Season Home Offers 2026",highlight:"2026",description:"Celebrate with a new address. Exclusive festive deals on Chandigarh's finest residences, available for a limited time."},{key:"sco",label:"SCO Plots",eyebrow:"SCO PROJECTS",heading:"SCO Plots in Chandigarh",highlight:"Chandigarh",description:"Own your commercial address. Handpicked shop-cum-office plots ."},{key:"commercial",label:"Commercial Projects",eyebrow:"COMMERCIAL PROJECTS",heading:"Commercial Projects in Chandigarh",highlight:"Chandigarh",description:"Retail, office and high-street commercial spaces in Chandigarh"},{key:"testimonials",label:"Customer Testimonials",eyebrow:"REAL STORIES, REAL HOMES",heading:"Customer Testimonials",highlight:"",description:"Hear from our happy homeowners who found their dream properties with us."},{key:"trust",label:"Why Buyers Trust Us",eyebrow:"MAYADHAR ESTATE",heading:"Why Buyers Trust Mayadhar Estate",highlight:"",description:"We verify every property, get you the builder's price and stay with you until the keys are in your hand."}],pa=e=>typeof e=="string"?e.replace(/(homwisor|mayadhar estate)/gi,t=>t===t.toUpperCase()?"MAYADHAR ESTATE":"Mayadhar Estate"):e;function pm(e=[]){const t=Object.fromEntries((Array.isArray(e)?e:[]).map(r=>[r.key,{...r,eyebrow:pa(r.eyebrow),heading:pa(r.heading),highlight:pa(r.highlight),description:pa(r.description)}]));return Object.fromEntries(Py.map(r=>{var o,l,c,d,h,u;const i=t[r.key]||{};let a=((o=i.heading)==null?void 0:o.trim())||r.heading,s=(l=i.heading)!=null&&l.trim()?((c=i.highlight)==null?void 0:c.trim())||"":((d=i.highlight)==null?void 0:d.trim())||r.highlight;if(s){const m=a.toLowerCase().indexOf(s.toLowerCase());m>=0?s=a.slice(m,m+s.length):a=`${a} ${s}`}return[r.key,{eyebrow:((h=i.eyebrow)==null?void 0:h.trim())||r.eyebrow,heading:a,highlight:s,description:((u=i.description)==null?void 0:u.trim())||r.description}]}))}const Hc=pm();function Ze({h:e,className:t,style:r}){if(!e)return null;const i=e.highlight?e.heading.indexOf(e.highlight):-1;return i<0?e.heading:n.jsxs(n.Fragment,{children:[e.heading.slice(0,i),n.jsx("span",{className:t,style:r,children:e.highlight}),e.heading.slice(i+e.highlight.length)]})}function Oy({link:e,className:t,children:r}){const i=String(e||"").trim();return!i||i==="#"?n.jsx("div",{className:t,children:r}):/^https?:\/\//i.test(i)?n.jsx("a",{href:i,target:"_blank",rel:"noopener noreferrer",className:t,children:r}):n.jsx(U,{to:i.startsWith("/")?i:`/${i}`,className:t,children:r})}const Ly="919090101401",zy=e=>`https://wa.me/${Ly}?text=${encodeURIComponent(`Hi, I am interested in ${e.title}. Please share more details.`)}`;function Iy({items:e=[],heading:t=Hc.recommended}){const r=j.useRef(null),i=(Array.isArray(e)?e:[]).filter(a=>(a==null?void 0:a.image)&&(a==null?void 0:a.title)).slice(0,4);return j.useEffect(()=>{const a=r.current;if(!a||i.length<2)return;let s=null;const o=()=>{clearInterval(s),s=setInterval(()=>{if(window.innerWidth>760)return;const l=a.querySelector(".hwr-card");if(!l)return;const c=l.getBoundingClientRect().width+12,d=a.scrollLeft>=a.scrollWidth-a.clientWidth-5;a.scrollTo({left:d?0:a.scrollLeft+c,behavior:"smooth"})},3500)};return o(),a.addEventListener("touchend",o,{passive:!0}),a.addEventListener("pointerup",o),()=>{clearInterval(s),a.removeEventListener("touchend",o),a.removeEventListener("pointerup",o)}},[i.length]),i.length?n.jsxs("section",{className:"hwr-section",children:[n.jsxs("div",{className:"hwr-head",children:[n.jsx("h2",{children:n.jsx(Ze,{h:t,className:"hwr-brand"})}),n.jsx("span",{className:"hwr-bar","aria-hidden":"true"}),n.jsx("p",{children:t.description})]}),n.jsx("div",{className:"hwr-grid",ref:r,children:i.map(a=>n.jsxs("div",{className:"hwr-card",children:[n.jsxs(Oy,{link:a.link,className:"hwr-card-link",children:[n.jsx("img",{src:a.image,alt:a.title,loading:"lazy"}),n.jsx("span",{className:"hwr-shade","aria-hidden":"true"}),a.badge&&a.badge.trim().toLowerCase()!=="founder choice"&&n.jsxs("span",{className:"hwr-badge",children:[n.jsx("i",{"aria-hidden":"true"}),a.badge]}),n.jsxs("span",{className:"hwr-info",children:[n.jsx("strong",{className:"hwr-name",children:a.title}),a.price&&n.jsx("span",{className:"hwr-price",children:a.price}),a.location&&n.jsxs("span",{className:"hwr-loc",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-hidden":"true",children:[n.jsx("path",{d:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.6"})]}),n.jsx("span",{children:a.location})]})]})]}),n.jsxs("a",{className:"hwr-wa",href:zy(a),target:"_blank",rel:"noopener noreferrer",children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:n.jsx("path",{d:"M20.5 3.5A11.8 11.8 0 0 0 12 0C5.5 0 .1 5.3.1 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.6a11.9 11.9 0 0 0 5.7 1.5c6.6 0 11.9-5.4 11.9-11.9 0-3.2-1.2-6.2-3.4-8.5ZM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 1 1 8.3 4.6Zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2l-.9 1.2c-.2.2-.4.2-.7.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.7.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3Z"})}),"WhatsApp"]})]},a.id||a.title))}),n.jsx("style",{children:`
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
      `})]}):null}const By={eyebrow:"MAYADHAR ESTATE",heading:"Where Branded Residences Meet Landmark Architecture",highlight:"Branded Residences",description:"Discover a curated portfolio of branded residences, created with the world's leading fashion houses and hoteliers. Each home pairs signature design with dedicated concierge service and enduring value.",points:["Concierge & Valet Services","Every Property RERA-Verified"],primaryLabel:"Explore Residences",primaryLink:"/search?category=branded",secondaryLabel:"Request a Callback",secondaryLink:"/contact",main:{image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&h=600&fit=crop",label:"BRANDED RESIDENCES",title:"Branded Residences",link:"/search?category=branded"},side:{image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=900&fit=crop",label:"MAYADHAR ESTATE",brand:"BRABUS",sub:"RESIDENCES",tagline:"POWER. PRESTIGE. PERFECTION.",note:"COMING TO",location:"SECTOR 58, GURGAON",footer:"4 & 5 BHK • STARTING FROM ₹20 CR*",link:"/search?q=brabus"}};function Dy(e={},t=null,r=i=>i&&`/property/${i.slug||i.id}`){const i=By,a=e||{},s=(h,u)=>typeof h=="string"&&h.trim()?h.trim():u,o=a.main||{},l=a.side||{},c=!!s(l.image,""),d=h=>c?s(l[h],""):s(l[h],i.side[h]);return{eyebrow:s(a.eyebrow,i.eyebrow),heading:s(a.heading,i.heading),highlight:s(a.highlight,a.heading?"":i.highlight),description:s(a.description,i.description),points:Array.isArray(a.points)&&a.points.some(Boolean)?a.points.filter(Boolean):i.points,primaryLabel:s(a.primaryLabel,i.primaryLabel),primaryLink:s(a.primaryLink,i.primaryLink),secondaryLabel:s(a.secondaryLabel,i.secondaryLabel),secondaryLink:s(a.secondaryLink,i.secondaryLink),main:{image:s(o.image,(t==null?void 0:t.image)||i.main.image),label:s(o.label,i.main.label),title:s(o.title,(t==null?void 0:t.title)||i.main.title),link:s(o.link,t&&r(t)||i.main.link)},side:{image:s(l.image,i.side.image),label:c?"":i.side.label,brand:d("brand"),sub:d("sub"),tagline:d("tagline"),note:d("note"),location:d("location"),footer:d("footer"),link:s(l.link,i.side.link)}}}const Pe="#D4AF37",Fy=["trending","newlaunch","prime","budget","branded","luxury","upcoming","bhk","festival","sco","commercial"];function Uy({bhkSection:e=null,brandedFeature:t=null,properties:r=[],locations:i=[],upcoming:a=[],newlaunch:s=[],offers:o=[],branded:l=null,luxury:c=null,headings:d=Hc}){const h=[{id:1,title:"M3M Brabus Residences",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",priceRange:"₹20 - 28 Cr",location:"Sector 58, Golf Course Extension Road",bhk:"4 & 5 BHK",area:"4,000+ Sq.Ft.",propertyType:"Apartment",rera:!0},{id:2,title:"DLF Privana North",image:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",priceRange:"₹18.50 Cr",location:"Sector 76, Golf Course Extension Road",bhk:"3 & 4 BHK",area:"2,500+ Sq.Ft.",propertyType:"Apartment",rera:!0},{id:3,title:"M3M Crown",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",priceRange:"₹28 - 65 Cr",location:"Sector 111, Dwarka Expressway",bhk:"3, 4 & 5 BHK",area:"3,000+ Sq.Ft.",propertyType:"Apartment",rera:!0},{id:4,title:"Emaar Palm Grove",image:"https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85",priceRange:"₹25.00 Cr",location:"Sector 102, Dwarka Expressway",bhk:"4 & 5 BHK",area:"5,000+ Sq.Ft.",propertyType:"Villa",rera:!0},{id:5,title:"M3M Crown Luxury",image:"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85",priceRange:"₹30 - 70 Cr",location:"Sector 111, Gurugram",bhk:"4 & 5 BHK",area:"4,500+ Sq.Ft.",propertyType:"Apartment",rera:!0},{id:6,title:"DLF The Arbour",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",priceRange:"₹17.50 Cr",location:"Sector 63, Gurugram",bhk:"4 BHK",area:"3,500+ Sq.Ft.",propertyType:"Apartment",rera:!0},{id:7,title:"M3M Golf Estate",image:"https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=85",priceRange:"₹19 - 45 Cr",location:"Sector 65, Gurugram",bhk:"3 & 4 BHK",area:"3,000+ Sq.Ft.",propertyType:"Apartment",rera:!0},{id:8,title:"Emaar Digi Homes",image:"https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=85",priceRange:"₹15.00 Cr",location:"Sector 62, Gurugram",bhk:"3 & 4 BHK",area:"2,800+ Sq.Ft.",propertyType:"Apartment",rera:!0}],u=Array.isArray(r)?r.filter(g=>g.category==="trending"||g.category==="recommended").slice(0,8):[],m=u.length>=4?u:h,E=Array.isArray(r)?r.filter(g=>["₹19","₹28","₹16","₹5.2"].some(R=>String((g==null?void 0:g.priceRange)||"").includes(R))||String((g==null?void 0:g.category)||"").toLowerCase()==="trending"):[],y=[r.find(g=>String((g==null?void 0:g.title)||"").toLowerCase().includes("oberoi three sixty"))||r.find(g=>String((g==null?void 0:g.title)||"").toLowerCase().includes("bptp"))||E[0],r.find(g=>String((g==null?void 0:g.title)||"").toLowerCase().includes("experion one 42"))||E[1],r.find(g=>String((g==null?void 0:g.title)||"").toLowerCase().includes("max estate 59"))||E[2],r.find(g=>String((g==null?void 0:g.title)||"").toLowerCase().includes("bptp downtown"))||E[3]].filter(Boolean).slice(0,4),S=(Array.isArray(l)?l:y).slice(0,4),M=(Array.isArray(c)?c:y).slice(0,4),p=Dy(t,S[0],He);Ml(p.main.link,r),(()=>{const g=p.highlight?p.heading.indexOf(p.highlight):-1;return g<0?p.heading:n.jsxs(n.Fragment,{children:[p.heading.slice(0,g),n.jsx("span",{children:p.highlight}),p.heading.slice(g+p.highlight.length)]})})();const f=Array.isArray(a)&&a.length?a:Array.isArray(r)?r.filter(g=>String((g==null?void 0:g.category)||"").toLowerCase()==="upcoming"||String((g==null?void 0:g.status)||"").toLowerCase()==="upcoming"||String((g==null?void 0:g.propertyStatus)||"").toLowerCase()==="upcoming"):[],x=Array.isArray(s)&&s.length?s:Array.isArray(r)?r.filter(g=>String((g==null?void 0:g.category)||"").toLowerCase()==="newlaunch"||String((g==null?void 0:g.category)||"").toLowerCase()==="new-launch"||String((g==null?void 0:g.status)||"").toLowerCase()==="newlaunch"||String((g==null?void 0:g.propertyStatus)||"").toLowerCase()==="newlaunch"):[],b=Array.isArray(r)?r.filter(g=>String((g==null?void 0:g.category)||"").toLowerCase()==="sco").slice(0,4):[],v=Array.isArray(r)?r.filter(g=>String((g==null?void 0:g.category)||"").toLowerCase()==="commercial").slice(0,4):[],N=[{key:"sco",items:b,fallbackType:"SCO",fallbackArea:"SCO Plot"},{key:"commercial",items:v,fallbackType:"Commercial",fallbackArea:"Commercial Space"}],A=[{id:1,name:"Golf Course Road",count:"245+ Properties",image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=85"},{id:2,name:"Golf Course Extension",count:"320+ Properties",image:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=85"},{id:3,name:"Dwarka Expressway",count:"410+ Properties",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=85"},{id:4,name:"MG Road",count:"180+ Properties",image:"https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=700&q=85"},{id:5,name:"Sohna Road",count:"275+ Properties",image:"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=85"},{id:6,name:"New Gurgaon",count:"360+ Properties",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85"}],T=zn.map((g,R)=>{const w=(Array.isArray(i)?i:[]).find(F=>{var _;return((_=Mr(F.name))==null?void 0:_.city)===g}),P=(Array.isArray(r)?r:[]).filter(F=>Ii(F).city===g).length;return{id:g,name:g,count:P?`${P} Project${P===1?"":"s"}`:"Explore Projects",image:(w==null?void 0:w.image)||A[R%A.length].image}}),D=g=>g!=null&&g.link?Ml(g.link,r):`/search?q=${encodeURIComponent((g==null?void 0:g.title)||"")}`,I="919090101401",$=g=>{const R=encodeURIComponent(`Hi, I am interested in ${g.title}. Please share more details.`);return`https://wa.me/${I}?text=${R}`},Z=["Great homes within your budget","Premium living with a smart investment","Bigger spaces for a better lifestyle","Exclusive homes for discerning buyers","Ultra-luxury living redefined"],J=["◇","♢","♕","♛","▥"],ie=Os.map((g,R)=>{var w,P;return{label:g.label,sub:Z[R],link:`/search?budget=${encodeURIComponent(g.value)}`,img:((w=A[R])==null?void 0:w.image)||((P=h[R])==null?void 0:P.image),icon:J[R]}}),L=g=>g&&g.items.length>0&&n.jsxs("section",{className:"hw-upcoming-projects hw-sco-projects",children:[n.jsxs("div",{className:"hw-upcoming-header",children:[n.jsxs("div",{children:[n.jsx("div",{className:"hw-subsection-eyebrow",children:d[g.key].eyebrow}),n.jsx("h2",{children:n.jsx(Ze,{h:d[g.key]})}),n.jsx("p",{children:d[g.key].description})]}),n.jsxs(U,{to:`/search?category=${g.key}`,className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-upcoming-grid hw-trending-properties",children:g.items.map((R,w)=>n.jsxs(U,{to:He(R),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:R.image||R.thumbnail,alt:R.title||g.eyebrow,loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),R.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"})," RERA"]})}),n.jsx("div",{className:"hw-bhk-badge",children:R.propertyType||R.type||g.fallbackType})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:R.title||R.name||g.eyebrow}),n.jsx("div",{className:"hw-card-price",children:R.priceRange||R.price||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:R.location||R.locality||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:R.area||R.landArea||R.bhk||g.fallbackArea})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:R.propertyType||R.type||"Commercial"})]})]}),n.jsxs("a",{href:$(R),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:P=>P.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},R.id||R._id||`${g.key}-${w}`))})]}),C={trending:n.jsxs(n.Fragment,{children:[n.jsxs("div",{className:"hw-trending-header",children:[n.jsxs("div",{className:"hw-trending-heading",children:[n.jsxs("div",{className:"hw-trending-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}}),d.trending.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}})]}),n.jsx("h2",{children:n.jsx(Ze,{h:d.trending})}),n.jsx("p",{children:d.trending.description})]}),n.jsxs(U,{to:"/search?category=trending",className:"hw-trending-view-all",children:[n.jsx("span",{children:"View All Projects"}),n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-trending-properties",children:m.slice(0,8).map((g,R)=>n.jsxs(U,{to:He(g),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:g.image,alt:g.title,loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),g.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"hw-bhk-badge",children:[g.bhk||"3 & 4 BHK",g.bhk&&g.propertyType?` • ${g.propertyType}`:""]})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:g.title}),n.jsx("div",{className:"hw-card-price",children:g.priceRange||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:g.location||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:g.bhk||"3 & 4 BHK"})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:g.area||"2,500+ Sq.Ft."})]})]}),n.jsxs("a",{href:$(g),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:w=>w.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},g.id||R))})]}),prime:n.jsx(n.Fragment,{children:n.jsxs("section",{className:"hw-prime-locations",children:[n.jsx("div",{className:"hw-subsection-header",children:n.jsxs("div",{children:[n.jsxs("div",{className:"hw-subsection-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}}),d.prime.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}})]}),n.jsx("h2",{children:n.jsx(Ze,{h:d.prime})}),n.jsx("p",{children:d.prime.description})]})}),n.jsx("div",{className:"hw-location-grid",children:T.map(g=>n.jsxs(U,{to:`/search?location=${encodeURIComponent(g.name)}`,className:"hw-location-card",children:[n.jsx("img",{src:g.image,alt:g.name,loading:"lazy"}),n.jsx("div",{className:"hw-location-overlay"}),n.jsxs("div",{className:"hw-location-content",children:[n.jsx("div",{className:"hw-location-name",children:g.name}),n.jsx("div",{className:"hw-location-count",children:g.count})]})]},g.id))})]})}),upcoming:n.jsx(n.Fragment,{children:n.jsxs("section",{className:"hw-upcoming-projects",children:[n.jsxs("div",{className:"hw-upcoming-header",children:[n.jsxs("div",{children:[n.jsxs("div",{className:"hw-subsection-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}}),d.upcoming.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}})]}),n.jsx("h2",{children:n.jsx(Ze,{h:d.upcoming})}),n.jsx("p",{children:d.upcoming.description})]}),n.jsxs(U,{to:"/search?category=upcoming",className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-upcoming-grid hw-trending-properties",children:f.length>0?f.slice(0,4).map((g,R)=>n.jsxs(U,{to:He(g),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:g.image,alt:g.title||"Upcoming Project",loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),g.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"hw-bhk-badge",children:[g.bhk||"3 & 4 BHK",g.bhk&&g.propertyType?` • ${g.propertyType}`:""]})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:g.title||"Upcoming Project"}),n.jsx("div",{className:"hw-card-price",children:g.priceRange||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:g.location||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:g.bhk||"3 & 4 BHK"})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:g.area||"2,500+ Sq.Ft."})]})]}),n.jsxs("a",{href:$(g),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:w=>w.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},g.id||g._id||`upcoming-${R}`)):n.jsx("div",{className:"hw-upcoming-empty",children:n.jsx("strong",{children:"No upcoming projects found."})})})]})}),newlaunch:n.jsx(n.Fragment,{children:n.jsxs("section",{className:"hw-upcoming-projects hw-newlaunch-projects",children:[n.jsxs("div",{className:"hw-upcoming-header",children:[n.jsxs("div",{children:[n.jsxs("div",{className:"hw-subsection-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}}),d.newlaunch.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}})]}),n.jsx("h2",{children:n.jsx(Ze,{h:d.newlaunch})}),n.jsx("p",{children:d.newlaunch.description})]}),n.jsxs(U,{to:"/search?category=newlaunch",className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-upcoming-grid hw-trending-properties",children:x.length>0?x.slice(0,4).map((g,R)=>n.jsxs(U,{to:He(g),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:g.image,alt:g.title||"New Launch Project",loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),g.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"hw-bhk-badge",children:[g.bhk||"3 & 4 BHK",g.bhk&&g.propertyType?` • ${g.propertyType}`:""]})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:g.title||"New Launch Project"}),n.jsx("div",{className:"hw-card-price",children:g.priceRange||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:g.location||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:g.bhk||"3 & 4 BHK"})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:g.area||"2,500+ Sq.Ft."})]})]}),n.jsxs("a",{href:$(g),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:w=>w.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},g.id||g._id||`newlaunch-${R}`)):n.jsx("div",{className:"hw-upcoming-empty",children:n.jsx("strong",{children:"No new launch projects found."})})})]})}),festival:n.jsx(n.Fragment,{children:n.jsxs("section",{className:"hw-festival-offers",children:[n.jsxs("div",{className:"hw-festival-header",children:[n.jsxs("div",{className:"hw-festival-title-wrap",children:[n.jsxs("div",{className:"hw-festival-brand-line",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}}),d.festival.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}})]}),n.jsx("h2",{children:n.jsx(Ze,{h:d.festival})}),n.jsx("p",{children:d.festival.description})]}),n.jsxs(U,{to:"/search?category=festival",className:"hw-festival-view-all",children:["View All Festival Offers",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsxs("div",{className:"hw-festival-layout",children:[n.jsxs("div",{className:"hw-festival-banner",children:[n.jsx("div",{className:"hw-festival-banner-bg"}),n.jsx("div",{className:"hw-festival-banner-overlay"}),n.jsxs("div",{className:"hw-festival-banner-content",children:[n.jsx("div",{className:"hw-festival-mini-badge",children:"FESTIVE EDITION 2026"}),n.jsx("div",{className:"hw-festival-banner-kicker",children:"FESTIVAL LUXURY"}),n.jsxs("h3",{children:["Luxury",n.jsx("br",{}),"Homes.",n.jsx("br",{}),"Bigger",n.jsx("br",{}),"Celebrations."]}),n.jsx("p",{children:"This festive season, unlock exclusive offers on premium residences across Chandigarh."}),n.jsxs("div",{className:"hw-festival-perks",children:[n.jsxs("div",{children:[n.jsx("span",{children:"◆"}),n.jsx("b",{children:"Limited Period Deals"})]}),n.jsxs("div",{children:[n.jsx("span",{children:"◆"}),n.jsx("b",{children:"Assured Appreciation"})]}),n.jsxs("div",{children:[n.jsx("span",{children:"◆"}),n.jsx("b",{children:"Flexible Payment Plans"})]})]}),n.jsxs(U,{to:"/search?category=festival",className:"hw-festival-explore",children:["Explore Offers",n.jsx("span",{children:"→"})]})]}),n.jsx("div",{className:"hw-festival-banner-brand",children:"MAYADHAR ESTATE"})]}),n.jsx("div",{className:"hw-festival-grid",children:(Array.isArray(o)&&o.length?o:h).slice(0,6).map((g,R)=>n.jsxs(hm,{link:D(g),label:g.title,className:"hw-festival-card",children:[n.jsxs("div",{className:"hw-festival-card-image",children:[n.jsx("img",{src:g.image||g.thumbnail||h[R%h.length].image,alt:g.title||g.name||"Festival Offer",loading:"lazy"}),n.jsx("div",{className:"hw-festival-card-badge",children:g.badge||"EXCLUSIVE OFFER"}),n.jsx("div",{className:"hw-festival-card-arrow",children:"→"})]}),n.jsxs("div",{className:"hw-festival-card-content",children:[n.jsx("h3",{children:g.title||g.name||"Premium Festival Offer"}),n.jsx("div",{className:"hw-festival-card-price",children:g.priceRange||g.price||"Price on Request"}),n.jsxs("div",{className:"hw-festival-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:g.location||g.locality||"Chandigarh"})]})]})]},g.id||g._id||`festival-${R}`))})]})]})}),branded:n.jsx(n.Fragment,{children:S.length>0&&n.jsxs("section",{className:"hw-luxury-projects",children:[n.jsxs("div",{className:"hw-upcoming-header hw-luxury-header",children:[n.jsxs("div",{children:[n.jsxs("div",{className:"hw-subsection-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}}),d.branded.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}})]}),n.jsx("h2",{children:n.jsx(Ze,{h:d.branded})}),n.jsx("p",{children:d.branded.description})]}),n.jsxs(U,{to:"/search?category=branded",className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-luxury-grid hw-trending-properties",children:S.map((g,R)=>n.jsxs(U,{to:He(g),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:g.image||g.thumbnail||h[R%h.length].image,alt:g.title||"Luxury Project",loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),g.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"hw-bhk-badge",children:[g.bhk||"3 & 4 BHK",g.bhk&&g.propertyType?` • ${g.propertyType}`:""]})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:g.title||"Luxury Project"}),n.jsx("div",{className:"hw-card-price",children:g.priceRange||g.price||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:g.location||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:g.bhk||"3 & 4 BHK"})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:g.area||"2,500+ Sq.Ft."})]})]}),n.jsxs("a",{href:$(g),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:w=>w.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},g.id||g._id||`luxury-${R}`))})]})}),luxury:n.jsx(n.Fragment,{children:M.length>0&&n.jsxs("section",{className:"hw-luxury-projects",children:[n.jsxs("div",{className:"hw-upcoming-header hw-luxury-header",children:[n.jsxs("div",{children:[n.jsxs("div",{className:"hw-subsection-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}}),d.luxury.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}})]}),n.jsx("h2",{children:n.jsx(Ze,{h:d.luxury})}),n.jsx("p",{children:d.luxury.description})]}),n.jsxs(U,{to:"/search?category=luxury",className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-luxury-grid hw-trending-properties",children:M.map((g,R)=>n.jsxs(U,{to:He(g),className:"hw-trending-card",children:[n.jsxs("div",{className:"hw-trending-image",children:[n.jsx("img",{src:g.image||g.thumbnail||h[R%h.length].image,alt:g.title||"Luxury Project",loading:"lazy"}),n.jsx("div",{className:"hw-image-overlay"}),g.rera!==!1&&n.jsx("div",{className:"hw-rera-group",children:n.jsxs("span",{className:"hw-rera-green",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"hw-bhk-badge",children:[g.bhk||"3 & 4 BHK",g.bhk&&g.propertyType?` • ${g.propertyType}`:""]})]}),n.jsxs("div",{className:"hw-trending-card-content",children:[n.jsx("h3",{children:g.title||"Luxury Project"}),n.jsx("div",{className:"hw-card-price",children:g.priceRange||g.price||"Price on Request"}),n.jsxs("div",{className:"hw-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:g.location||"Chandigarh"})]}),n.jsxs("div",{className:"hw-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:g.bhk||"3 & 4 BHK"})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:g.area||"2,500+ Sq.Ft."})]})]}),n.jsxs("a",{href:$(g),target:"_blank",rel:"noopener noreferrer",className:"hw-card-whatsapp",onClick:w=>w.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]},g.id||g._id||`luxury-${R}`))})]})}),budget:n.jsx(n.Fragment,{children:n.jsxs("section",{className:"hw-budget-section",children:[n.jsxs("div",{className:"hw-budget-header",children:[n.jsxs("div",{className:"hw-budget-heading",children:[n.jsxs("div",{className:"hw-budget-eyebrow",style:{display:"flex",alignItems:"center",gap:10},children:[n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}}),d.budget.eyebrow,n.jsx("span",{className:"hw-section-line",style:{display:"block",width:28,height:1,flex:"0 0 28px",background:Pe}})]}),n.jsx("h2",{children:n.jsx(Ze,{h:d.budget})}),n.jsx("p",{children:d.budget.description})]}),n.jsxs(U,{to:"/search",className:"hw-upcoming-view-all",children:["View All Projects",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]})]}),n.jsx("div",{className:"hw-budget-grid",children:ie.map(g=>n.jsxs(U,{to:g.link,className:"hw-budget-card",children:[n.jsx("img",{src:g.img,alt:g.label,loading:"lazy"}),n.jsx("div",{className:"hw-budget-card-overlay"}),n.jsx("div",{className:"hw-budget-icon",children:g.icon}),n.jsxs("div",{className:"hw-budget-card-content",children:[n.jsx("h3",{children:g.label}),n.jsx("p",{children:g.sub})]}),n.jsx("span",{className:"hw-budget-card-arrow",children:"→"})]},g.label))})]})}),bhk:e,sco:L(N.find(g=>g.key==="sco")),commercial:L(N.find(g=>g.key==="commercial"))};return n.jsx("section",{className:"hw-trending-section",children:n.jsx("div",{className:"hw-trending-container",children:n.jsx("div",{className:"hw-trending-layout",children:n.jsx("div",{className:"hw-trending-left",children:Fy.map(g=>n.jsx(j.Fragment,{children:C[g]||null},g))})})})})}const _y="data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAAXBtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAAA5waXRtAAAAAAABAAAANGlsb2MAAAAAREAAAgABAAAAAAGUAAEAAAAAAAAAoAACAAAAAAI0AAEAAAAAAAACywAAADhpaW5mAAAAAAACAAAAFWluZmUCAAAAAAEAAGF2MDEAAAAAFWluZmUCAAAAAAIAAGF2MDEAAAAAr2lwcnAAAACKaXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAIAAAAA3AAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAcAAAAAA5waXhpAAAAAAEIAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAdaXBtYQAAAAAAAAACAAEDgQIDAAIEhAIFhgAAABppcmVmAAAAAAAAAA5hdXhsAAIAAQABAAADc21kYXQSAAoJOBl/7MICGg0gMpABROABBBBAoNf+rO9vENZLd/knyrmSDn+LrrbP4gtu6IqPzSGEBqJCxkZ1VjeE700QtuJ8rk7fzYoymKuOz3F8mJQZPeMVt7r7QEAAHuwn9rdxogLAZ0ZmsMktnVAdeTg7PUmU77ZW3Qyx0ei/EFsGy8xz2gYfo2T2gHm1s1VAVqEnZjFJ6tNyuICqACTkORV4EgAKBhgZf+zCoDK+BROAEECg2AF6CPOtQrgQv854b1HpCkV1NIyqo2TMFkQ6KjRsg/nP7fpXYXAcNAanV0M2nuSlKvHk+0ND/gkoxtQzRIlOayHB0kKoWGfhdAD8sf0H6E5lan+y59H91rcOKV0qehLUWP/CBvYw/HSZEVDLNyB79Co0oTfACpudbB85tlwnAQ3kK+D7BR7HmAXGtd6tPoV6pximDfx0lD0xOeyvILKZWGOR1N7TXHKAlV9Y295tQCaaIieXZwYk+fk6pK0usqquawkHQTKUPfu5vg1i6tzcyIIcT54y2hgBEQQ/2bPuBWslovdeQQBkDEj+4wHv2PfOMa0z1BCetsD6nSuoUQFnoUyKnAx2e3LN5g1XdIS57uxf3hkYRreBYfnj9oOngGNJb4I5kpb4r4EIKb+qiuxQ1F0jGQAayWMSSjyi8/Umrs8RtHpB3fnYE9qHsZXGU8DrmkiDHza3efTJvYuREUW/Lz9n77+Ch+aQtF0TE5GoV6zZxvFLUJohT2tSg0GQucjQDrX2c5dP6CFar2EhiMOmozUUxrqxViWpmR6EInQF43RCzO103Bw8Gu/OkEM1y63sacqie2YF1cjoqQE2ToMAFJYiJSmtowgwTW0JJzWnKWYWA2UycUXiAldYqzDSstUFONom9y/XVpYgYk2oFyztdLtzFirDt2OD2MUsf1kKCZbXZum2gzcgENJRzj6ZJmjvUYSDisd5gm/6TyQOcjdNtdVlxYCIYdQEwrn1NLmuMDaL6xvbdhQUDKpCIwXzEulLxQmxmeXtBZNbKZFu1g4eLPaEWz0F/lSy9wYVa9qAeSUL4A64l05X+XDelVQmiD6k67bEqGwp32eTfM44BzQ39Ify0ULRoHFu4XMH/OaymRxzVWURY1R7CJHoBAvbDvjA+eHQueksGcxvSh0MCH1EdQ03/SOhUpzpQA==",Wy="data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAAXBtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAAA5waXRtAAAAAAABAAAANGlsb2MAAAAAREAAAgABAAAAAAGUAAEAAAAAAAAAywACAAAAAAJfAAEAAAAAAAAEQwAAADhpaW5mAAAAAAACAAAAFWluZmUCAAAAAAEAAGF2MDEAAAAAFWluZmUCAAAAAAIAAGF2MDEAAAAAr2lwcnAAAACKaXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAIAAAAAaAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAcAAAAAA5waXhpAAAAAAEIAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAdaXBtYQAAAAAAAAACAAEDgQIDAAIEhAIFhgAAABppcmVmAAAAAAAAAA5hdXhsAAIAAQABAAAFFm1kYXQSAAoJOBk/5YQENBpAMrsBE4AEEEECgOk/eGS8lanpaeNHmUGZRLVVeklRS9cl8H9vn2VoabkKAsvohpQxGtxZeq0OWmG7cmDNQNUjpZDG5e8sHVCwHOrS2jc4nq9ULizp9ngaDEZJehfgT8Bf/bon6jz4rPzxVmDV6zdusv4Ct+2xL/rXOZIddKFz8iqctnO7mfNR5jjGT86mcGpRKr6c5YNjlSYTgVA1tTyikKNV6lEK6S27QzJ4JL1O9ypnl4Bu16mKlD6R3RqzgBIACgYYGT/lhUAytggTgBBAoPHZap47IRQ4Hg9u0O9scpCGlLiywQuHfoWLWI8xWzb7L85i9N+wWamvtPBG4S9GNo6VfrYzhjvKBZUjwcATivHUaa3q6nD08rr2AngloVt6TNKZbgrMtW6jeaPQbWE1abD0xG+WkLXXvRPav7Spa+yw+1Z9ntt6lYd3yGcPhPp7TAngTVFADvkAvgdTrMogXMapEQE+R9+2MHwvwn31xDHmsirJsa5z/+ID8g+Otrlb4YTNm/QVfPKBn3p/8EFUo+52vMa/fM551SNKIXr8O4P1BpBuR3OK7lVU7txqN+gdj4prLkOnMod90UrFrsQCy3arRgfMFhOi3N6PV2fV60u6y+K7QI9mrzszOSb4tVDWgZgFCdzwOgRf+7NtO7Tr0W0N3rvetY/QaRf1DJu59KXXtMg5jaFiu1UGMlemMm0A/58cIteaYgSrC7EyIvjH49m7KF7c8maDN9oLE0+HeTui7TzOPXdMfKvxECMUKeXWzCf6ZnwIWA0a4n4hkM/NuzNMfP33BXf2dBV9dYVEe/BcgfYvBjujrh91ehoEbEyB1+pr+SOjxUaIrEmId+agerWENxuqvI1S/4rSQ80whmu8/fp6vmso6x+/nNlDAqYruUuQ/5E0ykZW5jn0bpe43/R3nAXUIhsmEqa/FVQLyf6TMrqPr5A4/OIEi/1lvRZAu1TKvXSQEvffXOO+pxAHkNM+7mCGBphjEz70RoZnIwfqVC2mHRot3NL3kZKpANUMEoKhrc9KgX2688Q3DJGWVgBYWKnwWElgyLSC/4NVOTU0NoNNzQMG2JMnhgu+egyZ8LSH5eAmhWVp++reie9tewP89MVlfFutxSQr5tui6mjoVY+DY2qCm85LvOfZeEdPZ7P5PgorVOUw4BXRReBl33W1fwYIQzYS8GPLbqNW5bzZshY861uuy+/37YOJrAYfDc5VXmvaSYPeJwxHP2oJWh8c1MK8noe/8jKojkiybgL5l86/A8t+10o68dMhCS0SIp73i5NVAvUBEUhth/rADQe9Eo7QqNzx1e5PSehbsXbFesyej2ui5VYJ4ezAlTWromtruqc/Q68Q7PR9k/U/Mj2zdLXU6cTWcHflLP5a2VQz7O7C+t2kCxY/OgHAWgziUN7kWXL4rqZ7FNYzdi7UEaG2sSrWj5TyZ2ACiiCL17+19fxTx90rpXMh9s8FVn0I7E7YY6d5rb0Vva9BXPVqEjQXBU7jLFAGL0rOGON/zRc1BgIhpQAdYmBV45SNaI3EyeL3s1eRg1Um1ViJjEZF8GiyVYTvqR6lC6A6j3JBBEwtxlEBmrz2i+qm8Cca+dpW+pMw/5zCs4H/9Bxq1RyOaHhtq/WWT+vPgPXpaU4YMSVzTrtrYrCg7QbqZFGuHf7PZ0KXuOJH5AOHLn0QVAAvatI7Ff5hC0KKSCxFMUcVfJLw",Hy="data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAAXBtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAAA5waXRtAAAAAAABAAAANGlsb2MAAAAAREAAAgABAAAAAAGUAAEAAAAAAAAGRgACAAAAAAfaAAEAAAAAAAAGHgAAADhpaW5mAAAAAAACAAAAFWluZmUCAAAAAAEAAGF2MDEAAAAAFWluZmUCAAAAAAIAAGF2MDEAAAAAr2lwcnAAAACKaXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAIAAAAArAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAcAAAAAA5waXhpAAAAAAEIAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAdaXBtYQAAAAAAAAACAAEDgQIDAAIEhAIFhgAAABppcmVmAAAAAAAAAA5hdXhsAAIAAQABAAAMbG1kYXQSAAoJOBl/1MICGg0gMrYMROABBBBAoNtHy//xpL+BV005da2uB8FibEpyx0i6gZ+cxoTNByskHj1fGMns5mSTZeRA4ivW3JWIiU5DmaL8aDaFEMMj+FkHGc4MTmL0EWofwoPbZxmnaPAuHelRdiwofFJtrEk4nNA54Gv6+Xz5q4oeJAblByJMJNKEM4ZWOZPpnyOrjOQ3dCEKFs4M1BwQOgDlbHULxwYzIUqRJCQgwh6I639o6C8nQeI0xMOH/LRbWGQGHzf2IQ26yBbeUIaa9Gu6QNCI0fsJhRGxoGE2feMolJzcPJtEv85fCpvKoyCcaqcZnDxaphIKl81OfF8k4rlTkftpwdlTHwao1iIAKsnPycD3v0f9p8evTJX94lkBblYwU40ejDU/mHIAleFIoTGLCX3zq01TVVd0Xp2huvXgwATxzpw+atU7xkWNaEf7toWfkL1lr+M1oieLbXnb38x4LY/2eqE1W5tcVGh6pbHslal76xulIgHhhf74sD7ZXbJ6NOn8V3lwuXiipTghp5E+dfweQUjsKTS8G3+oc8oL7gBPGzsCC7Ty2rkKx2Lk0PFRW+fI63Ow8wF5ItOuGtPs7zmqJfKxgdCkaMoiiWiDVaQdTS5n/GVI9eMeGRX5YVuNcYiPR425IwafPlvY7bheLYobQAGjBhEOEyLg7rlGdr6OATWsKu3SbpprmuHzaBTJnxBHd3SKuRAIrmPMOSfI/bZydF8lKlrv5L/4sxa+LK3zj+uM0r6mypD7YXxX73wjyGQL23hFYkbMTiJNyHvgkt2f2k1EZaCXg9zTk4XPtJbwyZNaubGpZH/Gs5ToN393Sxn1OZZLbKgMRaE/jcoq/oiwcfDZB93bGV4KlxCY0psuOOkOUwL9IsmriLr4Jwya8BtiWFLC6pTeIb7b5Wdg5IZnQcAq7XbQr9Lb7mVdehrrM7dCW+5mu0DZO62eL+H7TyghTMlDWaQY02MUQkIAo/f0zt+QAn+USE6hXQrKA/G8w/gPu4e4vRjSxNwEx1yYXVUcyqK7apo+idrp3VjGXL5a34WU2CvE/hTFwDbWdd4PqIHNdGcF1wnL96bStttvvFW6+wffekXtcUUCuy+k9L5JSMSgP3kCL7TiwFgAUZw20b+mBWwPid6VILcFKm7XLQDnjPns9W4srvM9K5IVsve/R+6+n/XEzR/WpzWZI7d3RIae1H7VDEGjJ4bZOiiAr+prstLxKNMUqA0DA0lx//As2hmMFHURGb4ksbYCl95MRD0p6HaCPtkdOOagG/SZ9ANgajxhBOvEx8GoOtyxX1jGlZy+XSJmruTkhWX7zMp5rCofXUHle8p58uBiT1xIGxp0PHed9PDb+5tVFHZzxNrLuCBuCsdMj+yooxFt2MwKn5vC/RalVSKtPS3Y/49s2RXiRFblQOdBnIxnHktdGIQd9esvzvOur7APPnDS4HCTqgKBMDYGm8HELritbP6qNNf5leP/W3SbHdtQ9/Oqy2kr+Q/DxgkYpt7FHfLZ3gS+nufw5nJfni2OG+I3sZGdxUB3TVja6EaiobNb/PqrOEkJ0lYxBeNjV20F1OiP6LqwjDk0ZlTG+3Dpy/Mi06eDvR+VAy60xC0+w2QPHxu1PwWxIr9fCRPPi9pFoqgBojz+LYz1HMl4mdv8FVMj2u4aJCeZBjjCyJwnDm1Jce3oPadVpu9nPYaNHieVL5OtBsp7ffwCsrbuxiAf8RtVhArjrJVV64K83OJZi5/gCDpPjQbwIftfvLDJab9N0HgQaxFwiBfuxQv6Rl8oBjLVuEqI+6/PoI12qgBF+80pTxwxbTy/4X1NFFYY1LjMkmGPE0uDV+QjsyTyplpH39/x8O7O2/SKRYuj1JeZtdGESiL3eRaCI/33n2VS2p4ptYyXszcSYLYLIlIWazHWw3iPNhaOE4HMh6VgARh3i+JqF/GrSis84Of/54KWJD2Xg0GQjL/xdFmGq8a7MfkWoeV+M+ed9eLD8+MBmHRxUtGMsd4qqwxF4c2Y0exuRD0G4Vgw1tiihIRs71FdFb4v8o4XBkW9VN/KhIodE1ZBjCzhx0kps8WNWWXJmWO2c5NKsX/klYseKoaGBng0mHpeZCFS5maK8XTx3cLERIUsRqkBwAYnAG+AEgAKBhgZf9TCoDKRDBOAEECg3SuGKP+8I1ONpmimVw00nG1fF14hXu4ERHojUiU2HFWSBbmCWdbNOSdizZjf749/3U1fkhhfHEwGhBbxf8LQx+hKAIjKlxxF44DRzhVxrL5FpjkxFkDYDDg8NBnQ0yfHpd2mNLfNHqCUt4PonpKKuVY936v5mdcuDrZ64O5rLP0IjXgOGwI82T90sG3UEkIGLctVdG14ZyazXQOYh+JlQRYhjgKM5wxg3sqgXuYCkSz1dGJ7nJIsAeHiWxEdEmVN9TOyvGe4VDkZIyvC7u2XbsMN1mIPBDtxajVbUf911aHOS5F1oIhY0v3Dq4J/ULTza10G0NfqaU8QbnTyYkvmCcgF8vxoPlkiN3kMXCYfsLKSVG6rmgxjK8Rpf5//+QOfHNYv0WFVtYLFXTj2N5EI+NxPUQX3TTFsL+6RelpY0MrpGamHbN/8sTAJk5RU8mJHqZjRtfoYi6bM/o/a4DRGu9sCYtsfmJO9av6p/kpyAeSJZh+e/93Nk/wI0z+mz+88v611zWr4GA0YfNehbqP6LSNBln6WmC0acvJnh1Yz8sxTXibYeXkrvu1DwGizQ5hcIQYJBJKYaYewlL28E7YnD2Pfxjat/n7kC+Wg0p1U3azZOo/n9oDkAouKVQTmxgULOVvKr8thrXC9vVrqlsb57dNzLZnU7nRgQTOWM9jQwDfna+d8wnvLT9Ne9EQrlYQBMQJVXepg4hSHRQfGI0jvE1h9iG1Bq+kiUQlQ+KEXSNoTenTp+yoamZdEehujBb4ThrjvKVtc3azo2qdcNMjeJ5o/GQFd4CPpoHzPGt3VxqnBDSBG0Gudes4/j75G6DjU9nPSY2G6i728nOAZieWhKnvqHQlnOnZEWRSZoWPqfzjH16Ynm6+tHwAdsteK12KH+x1wq/8fc9RFZ7pQEOynGBhEyVBsmmmkGpWdzgFAF6Qw2wCpfoamNr8tpjtpWIIyC3+QAf7g9R6Q0F0/lMsOMbjq6HBTYrv+OikBSwgmhmYPyTaLi5wtKacLgiCx9QSEn33+j8y4iFSuxk+GuT48EIqkVgH0jvEpNnp4dL+0ylk4oWplMzR+iLUERVBGvEp5rwH7PkX9rX8tFcXUAfgLcyGZGyY6WOpq5E0qJHy8YopxBQSENsKhFYanjKQFc3OXZ492BPvkD7XCTitAFn+mxfQK8afPuu0tkg2PBXigMROQsBdLFmHpM5mQdBdjd3wWir3+q8bIne6HTKQHcLbSS/BATiixxMuWdbW9ki13ID42taJZs2m9I3pUrN2w4TdTEoFKcOPlpavCxFcikkEjRB1MhL9mkHAU5o9Aedqa/21aBbKrBl4Q0k7JmnKRF+Rb4AmMw7X6sGHD5hMdGuYXep1NnSJlzD6HvZhARCJzgDvPZ4Jx2puZ/VtW3OTKuTNzyyC+/ANfVHbiYLkb2rwOIY6yyzcmPfJ2IdiEU0JXn1Ekxk8l9HhGAAslJUhB/NdTm/ICpXnT5sWpz6eVrwVX3gIpDzjNRnQbDFXiYuO8dJNQlUhEVMnhVVvpnPX7t1Ud3bvyzVUL69B7c37z7yZxzBSUUfkTB6zl6raEs0fDOKYV45+1e/yT8uG2VIw+L5DvjLS/CkU9t1v3Lu3ncnO01DGzuVYzSxZUc/opxsgIi5Aow3CVxChJAOt0ziYpH/EjIKBAetL2jr2ZAOBn/D4b5FcKHlCQGm9rnrsGtL9U4cs5Kyw8M/BXPuHTxGXtwNC0A7xzULUrX/F6kENQDBrSkArPI85hXaIcJQyFPzDnhNuBQUY77+zx0aPHEN0ITnZT7QPaRPfdUM47ldyvu/tqMtDpSEWvLJX9Zfwm/BKxcAuG6CE22I0xYSYDmdmq3hIOtrdCioZ6leJBy4rS0+sFDU1n5MifB3Me0UQGjgJDk8YsXXGnyv/YXXsKXQhktBK7uloQouEArIGOhxYK9AdOm+oGP3h6Gc8Vyw//JfklNRd7e2NXG7iB4aZPWtSi4ukOmdsbgr0hW4Lpjq9RzgJsr/yYE3CSDCMfJlTDAcwbiPOY4HtFiJnkXdMpU5SbmbKhRnJwWDCcYf7lo7f8",$y="data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAAXBtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAAA5waXRtAAAAAAABAAAANGlsb2MAAAAAREAAAgABAAAAAAGUAAEAAAAAAAAFhQACAAAAAAcZAAEAAAAAAAAGhwAAADhpaW5mAAAAAAACAAAAFWluZmUCAAAAAAEAAGF2MDEAAAAAFWluZmUCAAAAAAIAAGF2MDEAAAAAr2lwcnAAAACKaXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAIAAAAA/AAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAcAAAAAA5waXhpAAAAAAEIAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAdaXBtYQAAAAAAAAACAAEDgQIDAAIEhAIFhgAAABppcmVmAAAAAAAAAA5hdXhsAAIAAQABAAAMFG1kYXQSAAoJOBl//MICGg0gMvUKROABBBBAoNzPlcdBEEEDVJnuiNEyPdUPh1D17yYOiwwITk5pZQPF2puGWU0UsUVI58UZX6fa1WWOl3m8b0c+z2a6Waaz22bLVfCxZ5pXOoKm370l9SZ49/jOa6iu940RhQwAzCpsXNhX6Ho5oSdTpTYfQFqveq6Ik3H413RRV6hhBgbEjG4A3FveJMPe5Eib990IBhxn7LQljie8Ayx2e5Ogu+jJPFHj07kmCi94iE9nEg66X4uxdtdrJf9SVCtQG1si5GeFxt7Mi0TZ/4XwdlxVmOmF7GoeoAASRXMwb7CoYQxPB1P54KaGEjfXqHdXUbl8qYkDR2kWKtI5UVZt03be6xg6D4HtZyMdEf6w0tpZjafeiPjd88ckp0386AtCEbIYhWwb8YcNKg56XEG0e/4n/ukz2HyL9L7VRzI36aqAjrcQ6xKoao+ZfHhms0iqCfYlzygK58xcRLHQo2TX51FuGq/SY3ih5csT84gv38+gpqATqXN7cLvvz1mmkLhYPlMxE14JCWCrUAPMkjkf8mslzya5DjNNGia4AqgpuAc+i7jzkCGGvDTjPElsgHh/LBQAOXSRNW39UCVediApyQoFGZjxY/3PKZuyGJMC10HJMW/CcBJRF4Xh1oRwpLYlBmeIk6tLj/A/AAkiJNlbdkQDg6brAgG6g+s2saoiImylp9dwwZvxaZOBcj0DXj4Sbl7FbaxoLmcA75yk4/vP/TJubkqCTSt8dpMEwWRTJB+4YDivnGfYoXVtVokgMDps6zify6yQbZv9JBpyCVDQFDGwcwT9paTtbVpf0jxEYj5rZ70dvfHAZ6vPVyplh4ymJCMDESg+iDO1CjoeWeqxb63bOdJ513RWzSxIh5JSBl6hFOQT+cx6k01U2C8RAGXieH89BFwWhXkxQBMCfRECrO5XSTICMxoqsk3ifUz38WtXed6wJmtJVmM4hCGV87oJnpCK41/a+Nes4mJTLR/yZJ8at8Qle1Zn+knoFw+qjXmBwSNvqVwCI98VeWPTgV35drY/36M80IbO1zJE8m9Ka0l+QSKsnZ+366IGGZNOje/PiAjHGuiEex0F45MsReq3vavV0ZnF1gSbtwFr4F/X2fTodroOZfhvVsQwOYQzz199+ME6oof5Ay5fdzUn48V/iKdgwOof59puBDjUO6v920lQ8S0vJ0nh9L9xi0U8BRYDGD9qnLeFt4uSU+Rd61bsiBDsgY6VEaxDYWBXbKU5aaEmcotZVzTGaK1sXtPIXyQ1a2VXXYIliND1PMwieFBz7QYa5K2AcrlcKlKJBTN7+sutsWg3axJp1YlTVVkO/tcF/g02ynMc+eZi2lxDUOBw70LMk8H1sKHX/emW1a7Z6AsDsoCFEGlyfPv7xJFllAHEOMcpvSXJhk8chcUQNgo8a4/XAI+4fsTHbjhkf2xf3KHEFWV6FdzvaWEFhtV+uDN/OE+A6IhNbDNz8IgcfKTLNF9eiHGa4d6PQpoNTaTqkzE1We/xuwpcRac0AuhHQBj4+j+BFtxukCK2Two2WcCSZNg1eYdtL5JNpO/Lji6PKitVBEIq9Y9VJ+R1Mm6+MDqbX0JpGl4ikix/SfWnmYaPSKscQKCcFqG0ric6h6HqCSC/32fCdhbciibTuOQUR7zPmIM8t7cSWkWvbIqvIM1oqGf2MNtVLvbgOsV4CBohYjzyEH5lXJVLq+cXoUy3vpRg5T5X1zPSW2v/gxv32QlOT8rFLWTKVXwHOBPKejx1rSEDljMPLi+iW6SJlw+bbXJCqPJRRQ+I+mzNMeiRiK9rYL+M34nwEGiL2Y3fOcMJMvJK+Ynr7VpV/1bWCIrfWu51HUNagaaUf/5kfWLq6SK0s8jLjy4SAAoGGBl//MKgMvoME4AQQKDdLANY8a5ihC48a+vLruZGsFg0HSjw82XLtKa76l4MgvsZg9+e82JsgiJ40yYqpXAKUr5jMcxbPLa1aezsLhLUU8xDbJmA2OfB2qcG5GDKwGrmvBOT7XCquIoP0aWnXi1PDbtjRScSFFQrnk2ltlNfBHOBML0vZeE7eRWrYCzA+mzNOttjGCWS2PmQ0j3IHTmg4ttly5a1vHaRB1ZfBEkRHyK+ePREQIndkEfigjjwO5O4zSh1lceAt78FQ0qYTW2hVbUKlkoM4BS/FlGG6ClLgrhIJ5KQAIBao+KIJatEoQ1V/mg9yU+j5JSapy/DT/as9tD2cXgE7LYt2r05PVEBf+80913xydEWHFXZqiZ49iN63sOwn2B0OR2Fi3VUfhrGz0WZhtlA/iX/Vg5bD+palvqcFo0pVsNLcqIDUm8I7WCQZbAmImjco1sLPJfBEWcl9Vq2ql+bSO40lK3Jf7ZtAQfKTkmzwVwNvOZN9/JoGmEJX5u+21ti7h2aZ4XSYqQZHmx/F/jh18jMsTi9fukpC4adDX3znpRFThlBrQIE0db/aO9Xpk0jxDn3FxuGwp0cQEwlOLYxURRTMdDbgc5+VUgaMOol8pXJFGGRTA882qtCXTiooNPeFN4ycNVVXKk52BwlVF/jCwajXcYu8gW5dU3jqUqAPGt59JMuc75xGJ7GEHvg3YisA4dw+s92/n6fSBJwA/2kjt2kT28RhiVn4JK5JICqqsJ3Brpj01X9pV51NMwzYu3TYLJGBmsuZtQsbQLKCqP4IafF0AT7WzxDGpoTXtUIk4kD5SKiEEB3DsbenuFg/JUts4n97/RmPomunR73JyNnYJNsnjH4wkwwyI7LFXDgcV88DRRT3Iue1NMYpXrEEftSiUOAub5CJng2sjG2DHySt/6bzMN4e9JLdKuQWAbtS6OsCqUOx+viYC1J60o6eERTtVjERKLGXN3Gu24Lpo0KrRt7AdmT+dedcawIrrOBxmK8E804X2oKotOOM6/ON5T6p1/XynMqsOYT8e978BW2ZPSHNyzkhbUZ3jOoQVp/xjE2ujpv4ZiIZJcekY6p2TDWL/5XYOlJ9bTNACxLDt1UHFMVsbstNwczq8SK0PbgLneMBamWM2yzZe1fDzf48qoLZ4kAl/rdmwkdYd57H1Af+Nt+ONObw4ah/Vou7dYwaPMY3jvhmLtCJQNst8x9VU7El3/2Fnzy/elWaH3+XARG8fdRCGoXHxMUKtWzgNwpwnc20flCloJYopyMvTni5F/0pNMd7yZXL0Rc9Ce25KzaWIkhjC7htQZjojFR9CqSeCHV3XumzpWITIj3ruoSeZFOYokHRDQbon1hqQTpoP64R+phdnyOqnlRDJhfz6O2E0Q3yqRNtdgmUqpE60Ir4VB+8o+I3Uflx+ahPERdy3eQdQSs8cxZC8ou2pY5NGqr+SJDfsaUBDyjyl4pQJI8+AS4Gr34T4E6hj4BZjpkpW9a2qbjTGvVPkuW6ZyVVQJCxsQYEPXFzZi+WJzeVmbwi8JdkVjNRzdzcVoFSfOuFwl22rzKXlAKE2vz6TAywBzGf1JUYbnsD3PgdEP3ZyCPm0ybTo3B8COc9Q8beDSELJEeP2jPzY49uiOr/Va3Wa+yel1YMoPFIKlTeGXbPHD3N6oHV86LdL5sh+MuuERlO4x9V9mUMwCYT2/8cBpDFx85nUAH/4UR/F+PtnCrya3JIuqr4nqGzVKBNhm45Yl+HP4cTgqDAomfIkjYnbn2FsLjJJbVe+1mFTjzIb5vNrQDKejncZOaaoaX/TKBQvsz923cA8HBskOuImA7hRahRpY+VCF7SRZrywBUV0NO79u2L0Q5KzjZa9IUkSKz0oyPCwrySlyEOUVAWNtKA1G+sWDvJO9QhgYsodzyAOmhWL5wek3O87lbR4CIV3E3yAApjPESoiixidoTTM9zCWphpe+Z5WAeAwTRWjJx9PI+tr1ZA0gRmcHp1Jx7x53DAbt7y/QnLuXb/ERSDpNQgm3rtFK2UHYswgF2aMXCjkR1KCKj/A4eC0FbwZzCYYIFr7GX9epy+h3pftHHR7vMfqFwRKfl6OmLKRQA5efu45aSzX4GunRaAcPOXijq2yx8bVcIg8rDQRhY9Z8XckDIxJ7pabo1ZrGp8E/KDM1MrqDEFGn3wjIWavVfZrAfKo4QGg3pDyeZsGBjKyBmIosZlj99/8A=",Vy="data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAANZtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAAA5waXRtAAAAAAABAAAAImlsb2MAAAAAREAAAQABAAAAAAD6AAEAAAAAAAAE5wAAACNpaW5mAAAAAAABAAAAFWluZmUCAAAAAAEAAGF2MDEAAAAAVmlwcnAAAAA4aXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAIAAAABVAAAAEHBpeGkAAAAAAwgICAAAABZpcG1hAAAAAAAAAAEAAQOBAgMAAATvbWRhdBIACgk4Gb/UYQENBpAy1wkRwAIIIIFA1/7S1hAQbgM6tsfIR+WZ4mBsWILYI4fSZfdrILAqhSRq0TCSfh4ly+WvJH2UQQmJtmJgSZGxGiKUfdGbZfI8bourfoFwGzt7lDkVF0JFqinz2egtYGW8p2ziHRrm6cztXUUVDJ7kifCblyVuPzGDNmZg9AY2sgXV6fGAt+acCIubv8KAA8db0udbboWmHP7x5yGnFU/2OlAX7Rvo5bdHuwhDccDWMm9R7lJW6v/ejbhL0JJa46jwhhATpftcuzrpg7Q68EKv9aTrOLv9tts4GckwW8kylBXlZpyxi1IwBK2yzq9ZhPoaCNs1eVCg+komI1918AN0B65JUBs6VNWB9ZlsLqQ/umaD6JVfuEyfR3q7Za2lJZbZhecxamE3nvCBfRIY0qcxGY1ht5+YeaUhLe0SZrySKMOqOzDtI0EZv9xIZZySzkurs2+eWULcYVVdSK9ny+RS7HvMG4wCGzyCApIHDnfeOhWC7QK8C+PMUOy/OUuECwr92h1oOP3m4AO6uoMjPI4JIk2drvNxNS1JoCf/X/2CSKE55zAoiazDueW+S3r2JILTK+QxbKhwNeVSSZ+vF3UsZT3H50XKppLdyb6KBug6+nRARnNqOWn3kseU1y3Oxsin/8tS7rzMfEq+0OOkMsWqC6PmRUbQY4gC3DtR7Yjlc3weH/wIq4wa5rcnNnWvC3jVU5S6ih9zjPjYoGdV8nfZg1kAmVe0hdAf7ZqfBDjwKj9Ib3pxWVqRm3jeC3oJwjv1HGD3Y6sw37ynlApJZH5XaobaOf8tRReyXVOlVDZyVNJJVIqYGA+i+nF4NMPOTP97VXZWWSPc7XT33Io18vntvThfkeRWjwm2nYMscWPKpx17nu6znGy/TaIeJwjFtDdOxew5D3+0BNwb12toXFj9UyqfqTl17eNXPY/9oYbZ/FPVKOJmrfEQxJiQ29oL7SH96I87xs8RXdVZwRZrjY7z5bnHRTX7CdoBPJOX7WCIe++SHTAUlORiHboBzy2gF8uFvZgfocZmXLibbEbVH/ILdnJgQaRqXgf5aGl5p/XmrZhbfsJ7AAzR6GNPpDoUVRoDRUm307F8zVC/GS+AD7vbbjorpPKIezS03tCv4ZdaedjGJ9UbhuEMCNqXCJkuPHOhXX3hsy4IyX9NGoEvfwMa44rAhz66kE1uns9fFoY+vVFUnCnT53b1IbVFaNDt5OFJRcSIex1x4GWb/khBFUXVnUc2EYjEjmaleywhOZVX/a2NY/VNDjJDmRG9p+BntTh+g36eU/kTB87Uf5RLA4339hSKPQfV+doqYjg8kcYG4HyeKElk0vYSAyGGhfKscboZ/hZX7ScMFQB7TWx/vb83oFOh4MEmXr0p7CsWsKgaPJix52Of0Oi28woAkmJXltfLA+0ahCqk3UbfJkZIrMAyzm6mEvvkUcYvyhlTPMq9kqivsJKfdmCe2rKmZCxFVHYZBDee1Z2SIjDjK2h6MYRlcJbCk4WRPjPdXfAe2/8Z6s8e7JfbnX9CIxvX3HF9UK3XnYcein8g5Q5tMlJx6fLQJUtPAtHlPMc63bu9l8qZZ4lfiWSeWPo3SRUB14peg4coMzrLHN/ABljlNcmqXk4K3qhG0NGY5D6qwGXVQD1RerEzD95j3TW0TYc=",Gy="data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAANZtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAAA5waXRtAAAAAAABAAAAImlsb2MAAAAAREAAAQABAAAAAAD6AAEAAAAAAAAFggAAACNpaW5mAAAAAAABAAAAFWluZmUCAAAAAAEAAGF2MDEAAAAAVmlwcnAAAAA4aXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAIAAAACAAAAAEHBpeGkAAAAAAwgICAAAABZpcG1hAAAAAAAAAAEAAQOBAgMAAAWKbWRhdBIACgk4Gb//YQENBpAy8goRwAIIIIFAtF680kfPQwaI1Kcywl3BeQ8z4QxUTktitnzjlfA6Kx9mHBuyHp/L7cZbu8oKuHLSLAdMN8Q0KQUP/mNETsM0edaz4uLHLl4UXjQ02eDbZV+0v9LB5reip1J9tl4rEm4+X5D2P4nkbRzucuY48SogddPfeXU2FN1k4JDF3JREBrfVjOSa8RfnKnzfLIn4JENnpCGcM7WzQCNO42V7j9Do64SdQfNFFYKizS67DanRpdtSpl4EDdOOe3eqww2avYoG4bYFPRDQ0is5hAEsxDHG0Q9TkGSdgeiVDwXfj3pHD0mc+SL/mm7LV91g/e/Vv3hCJAF391iq8rGID9nn3RPYpOOLj8AyDa/ttRv8x1KhLosK9QqDE1umpqmrkgT3VLeHb6SBlriU5l4OEAeWfvwd+x2h/A0D1udKyfpy5bUmPEf0z2nsjWVajGCkeiTKaDV9NmRE/PfSk/j3LqkbCgcdEpW84fpWCnNmFaLcE5bgnITFCvfMcrGe7Yr9yLzextWVQx+fZ2Vsb0rYZrlB2eTCc7jJX6vfdHE74n0HQkBQwWZ3lWt+NmR5ltECi5nrcgPOybPKTcuktkZ1GhrrEOov8/Bji8E/Lx/QfJV3Dva78zj3bXhVDzNwTwMYd11/iZQtQNooFySfYPw9fBKJDJKfg4B9oTgMpsX1jgsGAUB0HTevhh49nkpR9eisMMS7AxO1uEXqmGTBhItf+WzdugnN3AZpByLNQKfR7irNh/Bo4WR2ZRwT3T2l24QqTffXx8AN2lLASN5DF38FYwdsV90K12J36ksBMYGE15B5Is4z0CT+Udw+LrPjQoGxrmjE8OmfvAtd9US6EiuK06N4i3/gBTeNY1mxrrFMj+vmGfCoFlh89HnkrANfv2F3H5mdVjuU2dz8dkJcoxXGw3R/WP2XOCaR/yo2J1UC25JfBaHn4EDdQiE06Wuxsk/tB4RLYstIxm6eydHSnZWoHDtQ/88rP/7U6cGtARUjqnMu/dt5aXAwDyice+p0/O3bQxr0WPDXWgk012D5Jd9GihHDhtT7eP1accWsveWP1O+vrl/z9zILMiMKrIa6YbFio+7XsQC4mu0NiaCuqfDWT00/ERd7ahPA+u2HYJHS70YY+qPuAmXnyc2L+g5IY+I+wtsbP39aSsmZpa2brWgo3ZkzhalNbwpoWabIR0J5e8ZnFAapozLgCOifvDgFXtRKoAJ4WFOFgYJgk76I1n6tc4eM9qO0U9jFcgOMj3CFWU6UvdUynL4haERD0j/UMbpbFnFWo0mnjSkwNG+CU143UNlmrFPgmQNEl/TWtEtAegaTByBHSRFYNd9Ap5wNG3US71VX6O/gbknzbSZmMtCYgesOZ8YlB5d7ix3zlI0GQ/uSn2wbVhO+2uwVyCEPFUtXT31YrR/I2TL/83Tm0ADIVeee14N0dLNBuNEbwS/O/HbDFtn5MQcYXJT0O+FIjARwdk30e5yyArcjZ13jhEEFATSK8KBpwYlv0e8fNmyJ3hKmnzAw16uwdRAv+WT2eTHTbPSHnuThy2uUWRKqDP6IOXqN1ES7IOhp8rN5n+8tJL7cy9RCnD9+VJE7W0vzyg8CwiJIqa2R42dUgFDWkbgB74e1gp/vRsB3qabyvAEU5smQwtSF5J1vtGMzTWufcOFGKzyZXlLO4EySkJ9xCjw5rADyfmJE0G87SiKQj76gotreVUprOeBtLXKk5qzJnCvnSB0uhZqVo/ifpihcY30APByII9fWNTFRVbC/65dcL5W3nKW0+PQh7VuQ8i5muIfwGw0C6okukOjnnCLZzrmJDIXHNJi7qkbhlsI8HmkuonLiFmx3GP+MjGtC8gIxi+pRkA==",qy={dlf:_y,godrej:Wy,experion:Hy,m3m:$y,max:Vy,trump:Gy},zu=(e="")=>String(e).toLowerCase().replace(/[^a-z0-9]/g,""),Tl=(e="")=>String(e).trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g,""),fm=(e="")=>e.split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0]).join("").toUpperCase(),fi=e=>`/developer/${encodeURIComponent((e==null?void 0:e.slug)||(e==null?void 0:e.id)||"")}`,Pl=(e={})=>e.logo&&!/via\.placeholder\.com|dummyimage\.com/.test(e.logo)?e.logo:qy[Tl(e.name)]||"",mm=(e,t)=>{const r=zu(t==null?void 0:t.developer);if(!r)return!1;if([e.name,...e.aliases||[]].map(zu).filter(Boolean).includes(r))return!0;const a=Tl(e.name);return a.length>1&&a===Tl(t.developer)},$c=(e,t=[])=>t.filter(r=>mm(e,r)),gm=e=>e.city||String(e.location||"").split(",").pop().trim(),Iu=12,Yy=(e,t)=>{const r=$c(e,t);return{id:e.id||e.name,name:e.name,logo:Pl(e),count:e.count||parseInt(e.projects,10)||r.length,listed:r,link:fi(e)}};function Ky({developer:e}){const[t,r]=j.useState(!1);return!e.logo||t?n.jsx("span",{className:"hwdk-mono",children:fm(e.name)}):n.jsx("img",{src:e.logo,alt:`${e.name} logo`,loading:"lazy",onError:()=>r(!0)})}function Xy({builders:e=[],properties:t=[],content:r={}}){var S,M,p,f,x;const[i,a]=j.useState(!1),s=e.map(b=>Yy(b,t));if(!s.length)return null;const o=i?s:s.slice(0,Iu),l=s.reduce((b,v)=>b+v.count,0),c=s.reduce((b,v)=>b+v.listed.length,0),d=new Set(s.flatMap(b=>b.listed.map(gm)).filter(Boolean)).size,h=[[`${s.length}+`,"Developers"],l>0&&[`${l}+`,"Projects"],c>0&&[c,"Live Listings"],d>0&&[d,d===1?"City":"Cities"]].filter(Boolean),u=Array.isArray(r==null?void 0:r.stats)&&r.stats.length?r.stats.map(b=>[b.value,b.label]):h,m=((S=r==null?void 0:r.heading)==null?void 0:S.trim())||"Top Property Developers",E=((M=r==null?void 0:r.highlight)==null?void 0:M.trim())||((p=r==null?void 0:r.heading)!=null&&p.trim()?"":"Developers"),y=E?m.lastIndexOf(E):-1;return n.jsxs("section",{className:"hwdk",id:"developers",children:[n.jsx("div",{className:"hwdk-glow","aria-hidden":"true"}),n.jsxs("div",{className:"hwdk-wrap",children:[n.jsxs("header",{className:"hwdk-head",children:[n.jsxs("div",{className:"hwdk-eyebrow",children:[n.jsx("span",{}),((f=r==null?void 0:r.eyebrow)==null?void 0:f.trim())||"TRUSTED NAMES",n.jsx("span",{})]}),n.jsx("h2",{children:y<0?m:n.jsxs(n.Fragment,{children:[m.slice(0,y),n.jsx("em",{children:E}),m.slice(y+E.length)]})}),n.jsx("p",{children:((x=r==null?void 0:r.description)==null?void 0:x.trim())||"Partnering with India's most trusted builders to bring you the best properties."})]}),n.jsx("div",{className:"hwdk-grid",children:o.map(b=>n.jsxs(U,{to:b.link,className:"hwdk-tile","aria-label":`View ${b.name} projects`,children:[n.jsx("span",{className:`hwdk-plate${b.logo?"":" mono"}`,children:n.jsx(Ky,{developer:b})}),n.jsx("strong",{children:b.name}),n.jsxs("span",{className:"hwdk-count",children:[b.count>0?`${b.count} ${b.count===1?"Project":"Projects"}`:"View projects",n.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:n.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})})]})]},b.id))}),s.length>Iu&&n.jsx("div",{className:"hwdk-more",children:n.jsx("button",{type:"button",onClick:()=>a(b=>!b),children:i?"Show fewer":`View all ${s.length} developers`})})]}),n.jsx("div",{className:"hwdk-statsband",children:n.jsx("div",{className:"hwdk-wrap hwdk-stats",children:u.map(([b,v])=>n.jsxs("div",{children:[n.jsx("b",{children:b}),n.jsx("small",{children:v})]},v))})}),n.jsx("style",{children:`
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
      `})]})}const xm=[{id:"t1",name:"Aayush Gupta",initials:"AG",color:"#F59E0B",platform:"Google",verified:!0,rating:5,text:"Rajesh ji is awesome. One place stop for all your real estate deals. Good natured, an honest and god fearing person."},{id:"t2",name:"Soumya",initials:"SO",color:"#E9D5FF",textColor:"#6B21A8",platform:"Google",verified:!0,rating:5,text:"Honestly, had a really smooth experience with Mayadhar Estate. The team was friendly and actually listened to what I needed. They didn't waste my time with random options."},{id:"t3",name:"Amit Kumar",initials:"AK",color:"#D6D3D1",textColor:"#44403C",platform:"Google",verified:!0,rating:5,text:"Mayadhar Estate made my home buying journey smooth and hassle-free. Their attention to detail and customer service is exceptional."},{id:"t4",name:"Neha Gupta",initials:"NG",color:"#10B981",platform:"Google",verified:!0,rating:5,text:"Very professional team with deep knowledge of the market. They helped me find the perfect investment property with great returns."}],Qy={Google:{letter:"G",className:"google-g"},Facebook:{letter:"f",style:{background:"#1877F2",color:"#fff",borderRadius:"50%",width:18,height:18,display:"inline-grid",placeItems:"center",fontWeight:800}},Justdial:{letter:"Jd",style:{color:"#F97316",fontWeight:900}},Website:{letter:"★",style:{color:"#9A7418"}}},Zy=(e="")=>e.split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0]).join("").toUpperCase();function Jy({t:e}){const[t,r]=j.useState(!1),i={background:e.color||"#E5E7EB",color:e.textColor||"#475569",overflow:"hidden"};return n.jsx("div",{className:"hw-testimonial-avatar",style:i,children:e.photo&&!t?n.jsx("img",{src:e.photo,alt:e.name,loading:"lazy",onError:()=>r(!0),style:{width:"100%",height:"100%",objectFit:"fill",display:"block"}}):e.initials||Zy(e.name)})}function ym({items:e,limit:t=4}){const r=(e||[]).slice(0,t);return r.length?n.jsx("div",{className:"hw-testimonial-grid",children:r.map(i=>{const a=Math.min(5,Math.max(1,Math.round(i.rating||5))),s=i.platform||"Google",o=Qy[s];return n.jsxs("article",{className:"hw-testimonial-card",children:[n.jsxs("div",{className:"hw-testimonial-top",children:[n.jsx("div",{className:"hw-review-icon",style:{background:i.color||"#E5E7EB",color:i.textColor||"#64748B"},children:"“"}),s!=="Other"&&n.jsxs("div",{className:"hw-google",children:[n.jsx("span",{className:o==null?void 0:o.className,style:o==null?void 0:o.style,children:o==null?void 0:o.letter}),n.jsx("span",{children:s})]})]}),n.jsxs("div",{className:"hw-testimonial-stars","aria-label":`${a} out of 5 stars`,children:["★".repeat(a),a<5&&n.jsx("span",{style:{color:"#E5E7EB"},children:"★".repeat(5-a)})]}),n.jsxs("div",{className:"hw-testimonial-review",children:['"',String(i.text||"").replace(/HomWisor/g,"Mayadhar Estate"),'"']}),n.jsxs("div",{className:"hw-testimonial-user",children:[n.jsx(Jy,{t:i}),n.jsxs("div",{className:"hw-testimonial-user-info",children:[n.jsx("div",{className:"hw-testimonial-name",children:i.name}),i.role?n.jsx("div",{className:"hw-testimonial-verified",style:{textTransform:"none",letterSpacing:0},children:i.role}):i.verified!==!1&&n.jsx("div",{className:"hw-testimonial-verified",children:"VERIFIED BUYER"})]})]})]},i.id)})}):null}const ew={},Vc=ew,vr=(Vc.VITE_CONTACT_EMAIL||"").trim(),go=(Vc.VITE_CONTACT_PHONE||"+91 90 90 101 401").trim(),wm=(Vc.VITE_OFFICE_ADDRESS||"Chandigarh, Tricity Region (Chandigarh · Mohali · Panchkula), India").trim(),at="#D4AF37";function ht(){return n.jsxs("footer",{style:{marginTop:40},children:[n.jsx("div",{style:{background:"linear-gradient(130deg, #000000 0%, #2a1a05 40%, #D4AF37 100%)",borderTop:`3px solid ${at}`,borderBottom:"1px solid rgba(0,0,0,.1)"},children:n.jsxs("div",{className:"container",style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"18px 16px",gap:16,flexWrap:"wrap"},children:[n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[n.jsx("div",{style:{width:44,height:44,borderRadius:12,background:"rgba(255,255,255,.12)",border:"1px solid rgba(255,255,255,.25)",display:"grid",placeItems:"center",backdropFilter:"blur(8px)"},children:n.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.6",children:[n.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),n.jsx("polyline",{points:"9 22 9 12 15 12 15 22"})]})}),n.jsxs("div",{children:[n.jsx("div",{style:{fontWeight:800,fontSize:22,color:"#fff",lineHeight:1.1},children:"Looking for Your Dream Property?"}),n.jsx("div",{style:{fontSize:13,color:"rgba(255,255,255,.85)",marginTop:2},children:"Experts online now · Response within 5 minutes"})]})]}),n.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:[n.jsxs("a",{href:`tel:${go.replace(/[^+0-9]/g,"")}`,style:{display:"inline-flex",alignItems:"center",gap:8,background:"#fff",color:"#111",padding:"10px 18px",borderRadius:10,fontWeight:800,fontSize:13,boxShadow:"0 4px 14px rgba(0,0,0,.2)"},children:[n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#111",strokeWidth:"1.7",children:n.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})}),"Call Now"]}),n.jsxs("a",{href:"https://wa.me/919090101401",target:"_blank",rel:"noreferrer",style:{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.12)",color:"#fff",border:"1px solid rgba(255,255,255,.35)",padding:"10px 16px",borderRadius:10,fontWeight:700,fontSize:13,backdropFilter:"blur(6px)"},children:[n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"#fff",children:n.jsx("path",{d:"M19.05 4.91A9.816 9.816 0 0 0 12.04 2C6.58 2 2.15 6.45 2.15 11.93c0 1.75.46 3.46 1.33 4.97L2 22l5.26-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.02-5.14-2.87-7.01zm-7.01 15.23h-.01c-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.36c0-4.54 3.68-8.24 8.21-8.24 2.19 0 4.25.85 5.79 2.4a8.215 8.215 0 0 1 2.41 5.83c0 4.55-3.68 8.24-8.21 8.24zm6.91-6.17c-.38-.19-2.24-1.11-2.59-1.23-.35-.13-.61-.19-.87.19s-1 1.23-1.22 1.49-.44.29-.82.1c-.38-.19-1.61-.59-3.06-1.89-1.13-1.01-1.89-2.26-2.11-2.64-.22-.38-.02-.59.17-.78.17-.17.38-.44.57-.66.19-.22.25-.38.38-.64.13-.25.06-.47-.03-.66-.09-.19-.87-2.1-1.19-2.88-.31-.74-.63-.64-.87-.66l-.74-.01c-.25 0-.66.1-1 .47-.35.38-1.32 1.29-1.32 3.14s1.35 3.64 1.54 3.89c.19.25 2.65 4.06 6.62 5.69.93.4 1.65.64 2.21.82.93.29 1.78.25 2.45.15.75-.11 2.24-.92 2.56-1.81.32-.89.32-1.65.22-1.81-.09-.16-.35-.25-.73-.44z"})}),"WhatsApp"]}),n.jsxs("a",{href:"#contact",style:{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.12)",color:"#fff",border:"1px solid rgba(255,255,255,.35)",padding:"10px 16px",borderRadius:10,fontWeight:700,fontSize:13},children:[n.jsxs("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.6",children:[n.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),n.jsx("path",{d:"M16 2v4"}),n.jsx("path",{d:"M8 2v4"}),n.jsx("path",{d:"M3 10h18"})]}),"Schedule Visit"]})]})]})}),n.jsx("div",{style:{background:"#0A0A0A",color:"rgba(255,255,255,.75)",borderTop:"1px solid #1a1a1a"},children:n.jsxs("div",{className:"container",style:{padding:"36px 16px 18px"},children:[n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1.5fr 1fr 1fr 1fr",gap:24},className:"footer-grid",children:[n.jsxs("div",{children:[n.jsx("div",{style:{display:"flex",alignItems:"center",gap:6},children:n.jsx("img",{src:ds,alt:"Mayadhar Estate",style:{width:145,height:"auto",display:"block",objectFit:"contain"}})}),n.jsx("div",{style:{height:1,background:"linear-gradient(90deg, rgba(212,175,55,.4), transparent)",margin:"14px 0"}}),n.jsx("p",{style:{fontSize:13,lineHeight:1.65,color:"rgba(255,255,255,.65)"},children:"Your Gateway to India’s Most Exclusive Real Estate."}),n.jsxs("div",{style:{display:"grid",gap:10,marginTop:16},children:[n.jsxs("a",{href:`tel:${go.replace(/[^+0-9]/g,"")}`,style:{display:"flex",alignItems:"center",gap:10,fontSize:13,color:"rgba(255,255,255,.85)"},children:[n.jsx("span",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(212,175,55,.15)",border:"1px solid rgba(212,175,55,.3)",display:"grid",placeItems:"center",color:at,flexShrink:0},children:n.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:at,strokeWidth:"1.7",children:n.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})})}),go]}),vr&&n.jsxs("a",{href:`mailto:${vr}`,style:{display:"flex",alignItems:"center",gap:10,fontSize:13,color:"rgba(255,255,255,.85)"},children:[n.jsx("span",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(212,175,55,.15)",border:"1px solid rgba(212,175,55,.3)",display:"grid",placeItems:"center",flexShrink:0},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:at,strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"}),n.jsx("polyline",{points:"22,6 12,13 2,6"})]})}),vr]})]})]}),n.jsxs("div",{children:[n.jsx("h4",{style:{color:"#fff",fontWeight:800,fontSize:12,letterSpacing:1,marginBottom:14,borderBottom:`2px solid ${at}`,display:"inline-block",paddingBottom:6},children:"QUICK LINKS"}),n.jsxs("div",{style:{display:"grid",gap:9,fontSize:13},children:[n.jsx(U,{to:"/",style:{color:"rgba(255,255,255,.7)"},children:"Home"}),n.jsx(U,{to:"/about",style:{color:"rgba(255,255,255,.7)"},children:"About Us"}),n.jsx(U,{to:"/blog",style:{color:"rgba(255,255,255,.7)"},children:"Blog"}),n.jsx(U,{to:"/contact",style:{color:"rgba(255,255,255,.7)"},children:"Contact"})]})]}),n.jsxs("div",{children:[n.jsx("h4",{style:{color:"#fff",fontWeight:800,fontSize:12,letterSpacing:1,marginBottom:14,borderBottom:`2px solid ${at}`,display:"inline-block",paddingBottom:6},children:"TOOLS & SERVICES"}),n.jsxs("div",{style:{display:"grid",gap:9,fontSize:13},children:[n.jsx(U,{to:"/privacy-policy",style:{color:"rgba(255,255,255,.7)"},children:"Privacy Policy"}),n.jsx(U,{to:"/terms-and-conditions",style:{color:"rgba(255,255,255,.7)"},children:"Terms & Conditions"}),n.jsx("a",{href:"#",style:{color:"rgba(255,255,255,.7)"},children:"Disclaimer"}),"              "]})]}),n.jsxs("div",{children:[n.jsx("h4",{style:{color:"#fff",fontWeight:800,fontSize:12,letterSpacing:1,marginBottom:14,borderBottom:`2px solid ${at}`,display:"inline-block",paddingBottom:6},children:"ADDRESS"}),n.jsx("div",{style:{display:"grid",gap:12,fontSize:13},children:n.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,color:"rgba(255,255,255,.7)",lineHeight:1.6},children:[n.jsx("span",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(212,175,55,.15)",border:"1px solid rgba(212,175,55,.3)",display:"grid",placeItems:"center",flexShrink:0,marginTop:1},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:at,strokeWidth:"1.7",children:[n.jsx("path",{d:"M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"}),n.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}),n.jsx("span",{children:wm})]})})]})]}),n.jsxs("div",{style:{borderTop:"1px solid #1a1a1a",marginTop:28,paddingTop:14,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12,fontSize:12,color:"rgba(255,255,255,.45)"},children:[n.jsx("span",{children:"© 2026 Mayadhar Estate — YOUR CHOOSEN ONE, All rights reserved. | RERA Registered"}),n.jsxs("span",{style:{display:"flex",gap:10,alignItems:"center"},children:[n.jsx("a",{href:"https://www.facebook.com/p/Homwisor-Consultant-Pvt-Ltd-100063724465215/",target:"_blank",rel:"noopener noreferrer","aria-label":"Facebook",style:{width:28,height:28,borderRadius:"50%",background:"#1a1a1a",display:"grid",placeItems:"center",color:at,border:"1px solid rgba(212,175,55,.25)",textDecoration:"none"},children:n.jsx("i",{className:"fa-brands fa-facebook-f"})}),n.jsx("a",{href:"https://www.instagram.com/homwisor/",target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",style:{width:28,height:28,borderRadius:"50%",background:"#1a1a1a",display:"grid",placeItems:"center",color:at,border:"1px solid rgba(212,175,55,.25)",textDecoration:"none"},children:n.jsx("i",{className:"fa-brands fa-instagram"})}),n.jsx("a",{href:"https://www.youtube.com/@HomwisorConsultants",target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",style:{width:28,height:28,borderRadius:"50%",background:"#1a1a1a",display:"grid",placeItems:"center",color:at,border:"1px solid rgba(212,175,55,.25)",textDecoration:"none"},children:n.jsx("i",{className:"fa-brands fa-youtube"})}),n.jsx("a",{href:"https://www.linkedin.com/checkpoint/challenge/AgGnqOFm7uEMXwAAAaDiLdR1eKRji-_VqyEWvji7ntzt5HEv1pp-rFc6fD1Adq5RajztgTQHf0Edw_f4yhIZExU-nwz7tg?ut=1ckL1ZscIkmss1",target:"_blank",rel:"noopener noreferrer","aria-label":"LinkedIn",style:{width:28,height:28,borderRadius:"50%",background:"#1a1a1a",display:"grid",placeItems:"center",color:at,border:"1px solid rgba(212,175,55,.25)",textDecoration:"none"},children:n.jsx("i",{className:"fa-brands fa-linkedin-in"})})]})]})]})}),n.jsx("style",{children:`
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
      `})]})}const tw=["Buying a Property","Selling a Property","Property Investment","Site Visit","General Enquiry"],nw=5e3,vm="hw_lead_popup_sent",rw=7,An=({d:e})=>n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e}),kn={user:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"8",r:"4"}),n.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),phone:n.jsx("path",{d:"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"}),mail:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]}),layers:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"m12 3 9 5-9 5-9-5z"}),n.jsx("path",{d:"m3 13 9 5 9-5"})]}),chat:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"4",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"M8 9h8M8 13h5"})]}),shield:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"}),n.jsx("rect",{x:"9.5",y:"11",width:"5",height:"4",rx:".8"}),n.jsx("path",{d:"M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"})]}),city:n.jsx("path",{d:"M3 21h18M5 21V9l4-2v14M9 21V5l5-2v18M14 21V9h5v12M16.5 12v1M16.5 15v1M11 8v1M11 11v1M11 14v1M7 11v1M7 14v1"})},iw={name:"",phone:"",email:"",subject:"",message:"",website:""},aw=()=>{try{const e=Number(localStorage.getItem(vm));return e&&Date.now()-e<rw*864e5}catch{return!1}};function Gc({context:e=""}){const[t,r]=j.useState(!1),[i,a]=j.useState(iw),[s,o]=j.useState("idle"),[l,c]=j.useState(""),d=u=>m=>a(E=>({...E,[u]:m.target.value}));if(j.useEffect(()=>{if(aw())return;const u=setTimeout(()=>r(!0),nw);return()=>clearTimeout(u)},[]),j.useEffect(()=>{if(!t)return;const u=m=>m.key==="Escape"&&r(!1);return document.addEventListener("keydown",u),()=>document.removeEventListener("keydown",u)},[t]),!t)return null;const h=async u=>{var m,E;if(u.preventDefault(),i.name.trim().length<2)return c("Please enter your name");if(!/^\+?[\d\s-]{10,15}$/.test(i.phone.trim()))return c("Please enter a valid mobile number");if(!i.subject)return c("Please choose what you're interested in");c(""),o("sending");try{await q.post("/enquiries",{name:i.name.trim(),phone:i.phone.trim(),email:i.email.trim(),subject:i.subject,property:e?`${i.subject} — ${e}`:i.subject,message:i.message.trim()||`${i.subject} (popup form)`,source:"popup",page:window.location.pathname,website:i.website}),o("sent");try{localStorage.setItem(vm,String(Date.now()))}catch{}}catch(y){o("idle"),c(((E=(m=y==null?void 0:y.response)==null?void 0:m.data)==null?void 0:E.error)||"Could not send right now. Please call us instead.")}};return n.jsx("div",{className:"lp-back",role:"dialog","aria-modal":"true","aria-label":"Get in touch",onClick:()=>r(!1),children:n.jsxs("div",{className:"lp-box",onClick:u=>u.stopPropagation(),children:[n.jsx("i",{className:"lp-corner lp-corner-tl","aria-hidden":"true"}),n.jsx("i",{className:"lp-corner lp-corner-br","aria-hidden":"true"}),n.jsx("button",{type:"button",className:"lp-x",onClick:()=>r(!1),"aria-label":"Close",children:"✕"}),s==="sent"?n.jsxs("div",{className:"lp-done",children:[n.jsx("span",{children:"✓"}),n.jsx("h2",{children:"Thank you!"}),n.jsx("p",{children:"Our property expert will contact you shortly."}),n.jsx("button",{type:"button",className:"lp-submit",onClick:()=>r(!1),children:"Close"})]}):n.jsxs("form",{onSubmit:h,noValidate:!0,children:[n.jsx("span",{className:"lp-eyebrow",children:"TALK TO AN EXPERT"}),n.jsxs("h2",{children:["Find Your ",n.jsx("em",{children:"Dream Property"})]}),n.jsx("p",{className:"lp-sub",children:"Share your details and our property expert will call you back."}),n.jsxs("div",{className:"lp-grid",children:[n.jsxs("label",{children:["Your Name",n.jsxs("span",{className:"lp-field",children:[n.jsx(An,{d:kn.user}),n.jsx("input",{value:i.name,onChange:d("name"),placeholder:"Enter your name",autoComplete:"name"})]})]}),n.jsxs("label",{children:["Phone Number",n.jsxs("span",{className:"lp-field",children:[n.jsx(An,{d:kn.phone}),n.jsx("input",{value:i.phone,onChange:d("phone"),placeholder:"+91 XXXXX XXXXX",inputMode:"tel",autoComplete:"tel"})]})]}),n.jsxs("label",{children:["Email Address",n.jsxs("span",{className:"lp-field",children:[n.jsx(An,{d:kn.mail}),n.jsx("input",{value:i.email,onChange:d("email"),placeholder:"Enter your email",inputMode:"email",autoComplete:"email"})]})]}),n.jsxs("label",{children:["I'm Interested In",n.jsxs("span",{className:"lp-field lp-select",children:[n.jsx(An,{d:kn.layers}),n.jsxs("select",{value:i.subject,onChange:d("subject"),children:[n.jsx("option",{value:"",children:"Select an option"}),tw.map(u=>n.jsx("option",{children:u},u))]})]})]}),n.jsxs("label",{children:["Message",n.jsxs("span",{className:"lp-field lp-area",children:[n.jsx(An,{d:kn.chat}),n.jsx("textarea",{value:i.message,onChange:d("message"),rows:3,placeholder:"Tell us how we can help you..."})]})]}),n.jsx("input",{className:"lp-trap",tabIndex:-1,autoComplete:"off",value:i.website,onChange:d("website"),"aria-hidden":"true"})]}),n.jsxs("p",{className:"lp-safe",children:[n.jsx(An,{d:kn.shield}),n.jsx("i",{"aria-hidden":"true"}),"Your information is safe with us"]}),l&&n.jsx("div",{className:"lp-err",role:"alert",children:l}),n.jsx("button",{type:"submit",className:"lp-submit",disabled:s==="sending",children:s==="sending"?"Sending…":n.jsxs(n.Fragment,{children:["Send Message ",n.jsx("span",{"aria-hidden":"true",children:"→"})]})}),n.jsxs("div",{className:"lp-foot","aria-hidden":"true",children:[n.jsx("i",{}),n.jsx(An,{d:kn.city}),n.jsx("i",{})]})]})]})})}const xo="#D4AF37",Bu="#B9943A";function sw(){const[e,t]=j.useState({hero:[],slider:[],small:[]}),[r,i]=j.useState([]),[a,s]=j.useState([]),[o,l]=j.useState([]),[c,d]=j.useState([]),[h,u]=j.useState(void 0),[m,E]=j.useState([]),[y,S]=j.useState({}),[M,p]=j.useState({}),[f,x]=j.useState(Hc);j.useEffect(()=>{q.get("/features/headings").then(L=>{var C;return x(pm((C=L.data)==null?void 0:C.sections))}).catch(()=>{})},[]);const[b,v]=j.useState(!0);j.useEffect(()=>{async function L(){try{const[C,g,R,w,P,F,_,ae,me]=await Promise.all([q.get("/banners"),q.get("/properties"),q.get("/locations"),q.get("/offers"),q.get("/builders").catch(()=>({data:[]})),q.get("/testimonials").catch(()=>({data:null})),q.get("/recommended").catch(()=>({data:[]})),q.get("/features/branded").catch(()=>({data:{}})),q.get("/features/developers").catch(()=>({data:{}}))]);t(C.data),i((g.data||[]).filter(Ne=>Ne.category!=="dubai"&&String(Ne.city||"").trim().toLowerCase()!=="dubai")),s(R.data),l(w.data),d(P.data||[]),u(F.data??null),E(_.data||[]),S(ae.data||{}),p(me.data||{})}catch(C){console.error(C),u(g=>g===void 0?null:g)}finally{v(!1)}}L()},[]),r.filter(L=>L.category==="recommended").slice(0,4),r.filter(L=>L.category==="trending").slice(0,4);const N=r.filter(L=>["₹19","₹28","₹16","₹5.2"].some(C=>L.priceRange&&L.priceRange.includes(C))||L.category==="trending").slice(0,4);[r.find(L=>L.title&&L.title.includes("Oberoi Three Sixty"))||r.find(L=>L.title&&L.title.includes("BPTP"))||N[0],r.find(L=>L.title&&L.title.includes("Experion One 42"))||N[1],r.find(L=>L.title&&L.title.includes("Max Estate 59"))||N[2],r.find(L=>L.title&&L.title.includes("BPTP DownTown"))||N[3]].filter(Boolean).slice(0,4);const A=r.filter(L=>L.category==="commercial").slice(0,4),T=r.filter(L=>L.category==="sco").slice(0,4),D=r.filter(L=>L.category==="upcoming").slice(0,4),I=r.filter(L=>L.category==="newlaunch").slice(0,4);if(b)return n.jsx("div",{style:{minHeight:"100vh",display:"grid",placeItems:"center",background:"#fff"},children:n.jsxs("div",{style:{textAlign:"center"},children:[n.jsx("div",{style:{width:48,height:48,border:"3px solid #eee",borderTopColor:xo,borderRadius:"50%",animation:"spin 1s linear infinite",margin:"0 auto 12px"}}),n.jsx("div",{style:{fontWeight:600,color:"#6b7280"},children:"Loading Mayadhar Estate luxury..."}),n.jsx("style",{children:`
              @keyframes spin{
                to{
                  transform:rotate(360deg)
                }
              }
            `})]})});A.length>=4||r.slice(4,8),T.length>=4||r.slice(8,12);const $=[{name:"Studio",sub:"Apartment",place:"in Chandigarh",count:"320+ Properties",dark:!1,img:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=500&fit=crop"},{name:"1 BHK",sub:"in Chandigarh",count:"980+ Properties",dark:!1,img:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=500&fit=crop"},{name:"2 BHK",sub:"in Chandigarh",count:"1,450+ Properties",dark:!1,img:"https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&h=500&fit=crop"},{name:"3 BHK",sub:"in Chandigarh",count:"760+ Properties",dark:!1,img:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=500&fit=crop"},{name:"4 BHK",sub:"in Chandigarh",count:"410+ Properties",dark:!1,img:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=500&fit=crop"},{name:"5 BHK",sub:"in Chandigarh",count:"180+ Properties",dark:!1,img:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&h=500&fit=crop"},{name:"Penthouse",sub:"in Chandigarh",count:"95+ Properties",dark:!0,img:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=500&fit=crop"}];c.length;const Z=L=>(L||[]).map(C=>C!=null&&C.link?{...C,link:Ml(C.link,r)}:C),J=h===null?xm:h,ie=n.jsxs("section",{className:"container hw-bhk-premium-section",style:{padding:"38px 16px 0"},children:[n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:2},children:[n.jsx("span",{style:{width:42,height:1,background:"#D4AF37",display:"inline-block"}}),n.jsx("span",{style:{fontSize:9,fontWeight:800,letterSpacing:2.5,color:"#9A7A22"},children:f.bhk.eyebrow}),n.jsx("span",{style:{width:42,height:1,background:"#D4AF37",display:"inline-block"}})]}),n.jsx("h2",{style:{fontSize:29,lineHeight:1.08,fontWeight:800,color:"#102A43",margin:"2px 0 3px",fontFamily:"'Playfair Display', Georgia, serif",letterSpacing:"-.5px"},children:n.jsx(Ze,{h:f.bhk,style:{color:"#9A7418"}})}),n.jsx("p",{style:{fontSize:11,color:"#64748B",margin:0,lineHeight:1.4},children:f.bhk.description}),n.jsx("div",{className:"bhk-grid hw-bhk-premium-grid",style:{display:"grid",gridTemplateColumns:"repeat(6, minmax(0, 1fr))",gap:9,marginTop:10,overflowX:"auto",paddingBottom:2},children:$.slice(0,6).map((L,C)=>{const g=[{bg:"#FFF8ED",iconBg:"#FFF0D6",icon:"#A87522"},{bg:"#F2F8FD",iconBg:"#DDECF8",icon:"#2871A8"},{bg:"#FFF5F6",iconBg:"#FBE0E3",icon:"#C75B66"},{bg:"#F3F6FC",iconBg:"#DDE7F7",icon:"#31598C"},{bg:"#F2F8F3",iconBg:"#DDEEDC",icon:"#5B7D3C"},{bg:"#F6F2FC",iconBg:"#E7DFF7",icon:"#66509A"}][C],R=["▦","▰","▰","♟","◇","♛"];return n.jsxs(U,{to:`/search?bhk=${encodeURIComponent(L.name)}`,className:"hw-bhk-premium-card",style:{minWidth:0,borderRadius:7,overflow:"hidden",border:"1px solid #E5E7EB",background:g.bg,display:"block",textDecoration:"none",boxShadow:"0 1px 5px rgba(15,23,42,.04)"},children:[n.jsxs("div",{style:{padding:"8px 8px 7px",minHeight:103},children:[n.jsx("div",{style:{width:27,height:27,borderRadius:"50%",background:g.iconBg,color:g.icon,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:900,marginBottom:7},children:R[C]}),n.jsx("div",{style:{fontSize:13,lineHeight:1.1,fontWeight:800,color:"#183B5B"},children:L.name}),n.jsx("div",{style:{fontSize:8.5,fontWeight:600,color:"#64748B",marginTop:2},children:[L.sub,L.place].filter(Boolean).join(" ")}),n.jsx("div",{style:{fontSize:8,color:"#64748B",marginTop:8},children:L.count})]}),n.jsxs("div",{style:{height:143,position:"relative",overflow:"hidden"},children:[n.jsx("img",{src:L.img,alt:L.name,style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}),n.jsx("div",{style:{position:"absolute",left:0,right:0,bottom:0,height:38,background:"linear-gradient(to top, rgba(15,23,42,.22), transparent)"}})]})]},L.name)})})]});return n.jsxs("div",{style:{background:"#fcfcfc"},children:[n.jsx(Xe,{}),n.jsxs("section",{className:"hw-home-hero",children:[n.jsx(Ry,{banners:Z(e.hero)}),n.jsx("div",{className:"hw-search-overlay hw-search-flow",children:n.jsx(My,{})})]}),n.jsx(Iy,{items:Z(m),heading:f.recommended}),n.jsx(Uy,{bhkSection:ie,headings:f,brandedFeature:y,properties:r,locations:a,upcoming:D,newlaunch:I,offers:o,branded:r.filter(L=>L.category==="branded").slice(0,4),luxury:r.filter(L=>L.category==="luxury").slice(0,4)}),n.jsx(Xy,{builders:c,properties:r,content:M}),(J==null?void 0:J.length)>0&&n.jsxs("section",{className:"container hw-testimonials-premium",style:{padding:"34px 16px 0"},children:[n.jsxs("section",{className:"container hw-testimonials-premium",children:[n.jsxs("div",{className:"hw-testimonial-heading",children:[n.jsxs("div",{className:"hw-testimonial-eyebrow",children:[n.jsx("span",{}),n.jsx("strong",{children:f.testimonials.eyebrow}),n.jsx("span",{})]}),n.jsx("h2",{children:n.jsx(Ze,{h:f.testimonials})}),n.jsx("p",{children:f.testimonials.description})]}),n.jsx(ym,{items:J,limit:4})]}),n.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",gap:6,marginTop:10},children:[0,1,2,3].map((L,C)=>n.jsx("span",{style:{width:C===0?7:6,height:C===0?7:6,borderRadius:"50%",background:C===0?Bu:"#D1D5DB",display:"none"}},L))})]}),n.jsxs("section",{className:"container hw-why-premium-section",style:{padding:"30px 16px 0"},children:[n.jsxs("div",{style:{textAlign:"center",marginBottom:18},children:[n.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,marginBottom:4},children:[n.jsx("span",{style:{width:34,height:1,background:xo,display:"inline-block"}}),n.jsx("span",{style:{fontSize:10,letterSpacing:2.5,fontWeight:800,color:"#9A7A22"},children:f.trust.eyebrow}),n.jsx("span",{style:{width:34,height:1,background:xo,display:"inline-block"}})]}),n.jsx("h2",{style:{margin:0,fontSize:36,lineHeight:1.08,fontWeight:800,color:"#102A43",fontFamily:"'Playfair Display', Georgia, serif",letterSpacing:"-.4px"},children:n.jsx(Ze,{h:f.trust,style:{color:"#9A7418"}})}),n.jsx("p",{style:{margin:"5px auto 0",maxWidth:650,fontSize:12,lineHeight:1.5,color:"#64748B"},children:f.trust.description})]}),n.jsx("div",{className:"hw-why-feature-grid",style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:8},children:[{no:"01",title:"100% Verified Listings",desc:"Every property listing undergoes rigorous physical and legal verification. Genuine photos, accurate pricing, and title ownership put fake listings.",icon:"✓",iconBg:"#FFF0D2",iconColor:"#A66A18",bg:"#FFF9EF",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700&h=520&fit=crop"},{no:"02",title:"Direct Builder Rates",desc:"We connect you directly with top-tier developers, ensuring transparent deal structures, best price guarantees, and zero hidden brokerage charges.",icon:"◇",iconBg:"#E5F0FC",iconColor:"#376D9F",bg:"#F4F9FD",image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&h=520&fit=crop"},{no:"03",title:"Free Guided Site Visits",desc:"Schedule doorstep property site visits with experienced specialists who provide personalized advice tailored to your budget.",icon:"♟",iconBg:"#DDF0DE",iconColor:"#3F7D4C",bg:"#F3FAF3",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&h=520&fit=crop"}].map(L=>n.jsxs("div",{className:"hw-why-feature-card",style:{position:"relative",minWidth:0,overflow:"hidden",borderRadius:6,border:"1px solid #E5E7EB",background:L.bg,display:"flex"},children:[n.jsxs("div",{style:{position:"relative",zIndex:2,width:"58%",padding:"17px 14px 10px",background:L.bg,clipPath:"ellipse(90% 78% at 0% 50%)"},children:[n.jsx("div",{style:{width:34,height:34,borderRadius:"50%",background:L.iconBg,color:L.iconColor,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,fontWeight:900,marginBottom:6},children:L.icon}),n.jsx("div",{style:{width:26,height:1,background:L.iconColor,opacity:.35,margin:"0 0 5px"}}),n.jsx("div",{style:{fontSize:15,lineHeight:1.12,fontWeight:800,color:"#17324D"},children:L.title}),n.jsx("div",{style:{fontSize:11.2,lineHeight:1.4,color:"#64748B",marginTop:5,maxWidth:170},children:L.desc}),n.jsx("div",{style:{position:"absolute",left:10,bottom:2,fontSize:28,lineHeight:1,fontWeight:800,color:L.iconColor,opacity:.2},children:L.no})]}),n.jsx("div",{style:{position:"absolute",inset:"0 0 0 42%",overflow:"hidden"},children:n.jsx("img",{src:L.image,alt:L.title,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center",display:"block"}})})]},L.title))}),n.jsx("div",{className:"hw-why-stats",style:{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",marginTop:7,background:"#fff",border:"1px solid #E8E1D3",borderRadius:5,overflow:"hidden",boxShadow:"0 2px 8px rgba(15,23,42,.05)"},children:[["25K+","Verified Properties","▦"],["10K+","Happy Customers","♟"],["500+","Top Developers","▦"],["50+","Cities Covered","●"],["24×7","Expert Support","◉"]].map((L,C)=>n.jsxs("div",{style:{minWidth:0,display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"11px 7px",borderRight:C<4?"1px solid #E8E1D3":"none"},children:[n.jsx("div",{style:{width:30,height:30,flexShrink:0,borderRadius:"50%",background:"#FFF7ED",color:Bu,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800},children:L[2]}),n.jsxs("div",{style:{minWidth:0},children:[n.jsx("div",{style:{fontSize:12,lineHeight:1,fontWeight:800,color:"#17324D"},children:L[0]}),n.jsx("div",{style:{fontSize:10,lineHeight:1.25,color:"#64748B",marginTop:2,whiteSpace:"nowrap"},children:L[1]})]})]},L[1]))})]}),n.jsx(ht,{}),n.jsx(Gc,{context:"Homepage"})]})}const ow="/assets/test1-Bhn6Q40Z.png",lw="/assets/test2-4YsetXgN.png",cw="/assets/test3-CgDiknys.png",dw="/assets/test4-DV0Q2HbY.png",St="#D4AF37",En="#9A7418",uw="#090909",hw=[ow,lw,cw,dw],pw=[["01","Integrity","We build relationships through honest guidance and responsible advice."],["02","Accountability","We stay involved and take responsibility throughout the property journey."],["03","Professionalism","Experienced, informed and focused on delivering a smooth experience."],["04","Customer First","Your requirements, priorities and long-term goals remain at the centre."],["05","Transparency","Clear communication and straightforward property guidance at every step."],["06","Improvement","We continuously improve our market knowledge and client experience."]],fw=[{name:"Mr. Brejendra Singh",role:"Founder & CEO",text:"A real estate veteran with 15+ years of expertise, known for deep market knowledge and investment insights."},{name:"Mr. Birendra Patel",role:"Founder & CMO",text:"Brings over 13 years of distinguished real estate experience with a strong focus on market intelligence."},{name:"Mr. Lokendra Singh",role:"Manager",text:"Brings deep knowledge of Gurgaon micro-markets with a strong market understanding and client-focused approach."},{name:"Mr. Mukul Yadav",role:"Manager",text:"A dedicated real estate consultant focused on helping clients find the right investment opportunities."}],mw=[{date:"JUL 30, 2026",category:"REAL ESTATE NEWS",title:"Moti Nagar Metro Station on Delhi Metro Blue Line",text:"Explore connectivity, location advantages and the role of the Blue Line in West Delhi real estate."},{date:"JUL 29, 2026",category:"REAL ESTATE NEWS",title:"BPTP Downtown 66 Phase 2 Is Here",text:"A look at the new phase and what buyers should know about the Gurgaon development."},{date:"JUL 28, 2026",category:"REAL ESTATE NEWS",title:"Sector 49 Gurgaon: Real Estate Prices & Metro Expansion",text:"Understand the locality, connectivity and changing real estate landscape of Sector 49 Gurgaon."}];function gw(){const[e,t]=j.useState(void 0);j.useEffect(()=>{let i=!0;return q.get("/testimonials").then(a=>i&&t(a.data||[])).catch(()=>i&&t(null)),()=>{i=!1}},[]);const r=e===null?xm:e||[];return n.jsxs("div",{className:"about-page",children:[n.jsx(Xe,{}),n.jsxs("section",{className:"about-hero",children:[n.jsx("div",{className:"about-hero-overlay"}),n.jsx("div",{className:"about-hero-glow"}),n.jsx("div",{className:"about-hero-grid"}),n.jsxs("div",{className:"about-container about-hero-inner",children:[n.jsx("div",{className:"about-kicker",children:"TRUSTED REAL ESTATE CONSULTANTS"}),n.jsxs("h1",{children:["Real Estate,",n.jsx("br",{}),n.jsx("span",{children:"Guided With Wisdom."})]}),n.jsx("p",{children:"With 20 years of experience, we help clients make confident property decisions across the Tricity region of Punjab, including Mohali, as well as Gurugram and Noida in the NCR."}),n.jsx("div",{className:"about-hero-actions",children:n.jsx("a",{href:"/contact/",className:"about-btn about-btn-gold",children:"Talk to an Expert"})})]})]}),n.jsx("section",{className:"about-section about-who",children:n.jsxs("div",{className:"about-container about-two-col",children:[n.jsxs("div",{className:"about-real-image",children:[n.jsx("img",{src:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=88",alt:"Premium modern home interior"}),n.jsxs("div",{className:"image-overlay-card",children:[n.jsx("span",{children:"20 YEARS OF EXPERIENCE"}),n.jsx("strong",{children:"Mayadhar Estate"}),n.jsx("small",{children:"Real Estate Consultants"})]}),n.jsx("div",{className:"image-corner-number",children:"01"})]}),n.jsxs("div",{className:"about-copy",children:[n.jsx("div",{className:"about-eyebrow",children:"WHO WE ARE"}),n.jsxs("h2",{children:["About ",n.jsx("span",{children:"Mayadhar Estate"})]}),n.jsx("p",{children:"At Mayadhar Estate, we are trusted real estate professionals with 20 years of experience in helping clients make confident property decisions. We serve the Tricity region of Punjab, including Mohali, as well as Gurugram and Noida in the NCR."}),n.jsx("p",{children:"Our approach is built on transparency, responsibility and a strong understanding of the real estate industry. We believe in earning our clients' trust through honest guidance and dedicated service."}),n.jsx("p",{children:"Whether you are looking to make a property investment or explore real estate opportunities, our experienced team is committed to helping you make informed decisions and get the most out of your investment. Our clients' trust and growth will always remain our first priority."}),n.jsxs("div",{className:"about-points",children:[n.jsxs("div",{children:[n.jsx("b",{children:"✓"}),"Expert property guidance"]}),n.jsxs("div",{children:[n.jsx("b",{children:"✓"}),"Market-focused recommendations"]}),n.jsxs("div",{children:[n.jsx("b",{children:"✓"}),"Residential & commercial expertise"]}),n.jsxs("div",{children:[n.jsx("b",{children:"✓"}),"Support throughout the journey"]})]})]})]})}),n.jsx("section",{className:"about-section about-values",children:n.jsx("div",{className:"about-container",children:n.jsxs("div",{className:"values-grid",style:{gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))"},children:[n.jsxs("article",{className:"value-card",children:[n.jsxs("div",{className:"value-top",children:[n.jsx("span",{children:"01"}),n.jsx("i",{children:"↗"})]}),n.jsx("h3",{children:"Our Mission"}),n.jsx("p",{children:"Our mission is to provide reliable and transparent real estate guidance, helping clients make informed property decisions with confidence. We aim to build lasting relationships through responsible service, industry experience and a commitment to our clients' growth."})]}),n.jsxs("article",{className:"value-card",children:[n.jsxs("div",{className:"value-top",children:[n.jsx("span",{children:"02"}),n.jsx("i",{children:"↗"})]}),n.jsx("h3",{children:"Our Vision"}),n.jsx("p",{children:"Our vision is to become a trusted name in the real estate industry by consistently delivering honest guidance, building long-term client relationships and helping individuals achieve their property and investment goals."})]})]})})}),n.jsx("section",{className:"about-section about-values",children:n.jsxs("div",{className:"about-container",children:[n.jsxs("div",{className:"about-heading-center",children:[n.jsx("div",{className:"about-eyebrow",children:"OUR CORE VALUES"}),n.jsxs("h2",{children:["Principles that shape ",n.jsx("span",{children:"Mayadhar Estate."})]}),n.jsx("p",{children:"Integrity, accountability, professionalism and a customer-first approach at every step."})]}),n.jsx("div",{className:"values-grid",children:pw.map(([i,a,s])=>n.jsxs("article",{className:"value-card",children:[n.jsxs("div",{className:"value-top",children:[n.jsx("span",{children:i}),n.jsx("i",{children:"↗"})]}),n.jsx("h3",{children:a}),n.jsx("p",{children:s})]},a))})]})}),n.jsx("section",{className:"about-section about-leaders",children:n.jsxs("div",{className:"about-container",children:[n.jsxs("div",{className:"about-heading-row",children:[n.jsxs("div",{children:[n.jsx("div",{className:"about-eyebrow",children:"OUR TEAM"}),n.jsxs("h2",{children:["Visionary ",n.jsx("span",{children:"Real Estate Leaders"})]})]}),n.jsx("p",{children:"Experienced professionals bringing market knowledge and client-focused real estate guidance."})]}),n.jsx("div",{className:"leaders-grid",children:fw.map((i,a)=>n.jsxs("article",{className:"leader-card",children:[n.jsxs("div",{className:"leader-image-wrap",children:[n.jsx("img",{src:hw[a],alt:`${i.name} professional portrait`}),n.jsxs("div",{className:"leader-number",children:["0",a+1]})]}),n.jsxs("div",{className:"leader-content",children:[n.jsx("div",{className:"leader-role",children:i.role}),n.jsx("h3",{children:i.name}),n.jsx("p",{children:i.text})]})]},i.name))})]})}),n.jsx("section",{className:"about-section about-news",children:n.jsxs("div",{className:"about-container",children:[n.jsxs("div",{className:"about-heading-row",children:[n.jsxs("div",{children:[n.jsx("div",{className:"about-eyebrow",children:"READ FROM OUR BLOGS & NEWS"}),n.jsxs("h2",{children:["Insights for ",n.jsx("span",{children:"smarter decisions."})]})]}),n.jsxs("a",{href:"/blog/",className:"news-link",children:["View All Articles ",n.jsx("span",{children:"↗"})]})]}),n.jsx("div",{className:"blog-grid",children:mw.map(i=>n.jsxs("article",{className:"blog-card",children:[n.jsxs("div",{className:"blog-image",children:[n.jsx("img",{src:`https://images.unsplash.com/photo-${i.title.includes("Moti")?"1477959858617-67f85cf4f1df":i.title.includes("BPTP")?"1564013799919-ab600027ffc6":"1560518883-ce09059eeffa"}?auto=format&fit=crop&w=900&q=82`,alt:"Real estate news"}),n.jsx("span",{children:i.category})]}),n.jsxs("div",{className:"blog-content",children:[n.jsx("small",{children:i.date}),n.jsx("h3",{children:i.title}),n.jsx("p",{children:i.text}),n.jsxs("a",{href:"/blog/",children:["Read Article ",n.jsx("span",{children:"→"})]})]})]},i.title))})]})}),r.length>0&&n.jsx("section",{className:"about-section about-testimonials hw-testimonials-premium",children:n.jsxs("div",{className:"about-container",children:[n.jsxs("div",{className:"hw-testimonial-heading",children:[n.jsxs("div",{className:"hw-testimonial-eyebrow",children:[n.jsx("span",{}),n.jsx("strong",{children:"REAL STORIES, REAL HOMES"}),n.jsx("span",{})]}),n.jsx("h2",{children:"Customer Testimonials"}),n.jsx("p",{children:"Hear from our happy homeowners who found their dream properties with us."})]}),n.jsx(ym,{items:r,limit:4})]})}),n.jsx(ht,{}),n.jsx("style",{children:`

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
          color: ${St};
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
          color: ${St};
          display: block;
        }


        .about-hero p {
          max-width: 600px;

          margin: 20px auto 0;

          color: rgba(255,255,255,.78);

          font-size: 14px;
          line-height: 1.8;
        }


        .about-hero-actions {
          display: none;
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
          background: ${St};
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
          color: ${St};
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

          color: ${uw};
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

          color: ${St};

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
          color: ${En};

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
          color: ${En};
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
          color: ${En};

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

          grid-template-columns: repeat(4,1fr);

          gap: 16px;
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
          color: ${En};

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

          border-bottom: 1px solid ${St};

          padding-bottom: 6px;
        }


        .news-link span {
          color: ${En};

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

          color: ${St};

          font-size: 8px;

          font-weight: 800;

          letter-spacing: 1px;
        }


        .blog-content {
          padding: 22px;
        }


        .blog-content small {
          color: ${En};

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
          color: ${En};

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
          color: ${St};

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

          color: ${St};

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
          color: ${St};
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

      `})]})}const Du=(e="")=>{if(!e)return"";try{return new URL(e,window.location.origin).href}catch{return""}},xw=e=>[["name","description",e.description],["property","og:title",e.title],["property","og:description",e.description],["property","og:type",e.type||"website"],["property","og:url",e.url],["property","og:image",Du(e.image)],["property","og:site_name","Mayadhar Estate"],["name","twitter:card",e.image?"summary_large_image":"summary"],["name","twitter:title",e.title],["name","twitter:description",e.description],["name","twitter:image",Du(e.image)]];function Fr(e){const t=[],r=document.title;e.title&&(document.title=e.title),t.push(()=>{document.title=r});for(const[i,a,s]of xw(e)){let o=document.head.querySelector(`meta[${i}="${a}"]`);const l=!o,c=o==null?void 0:o.getAttribute("content");s&&(l&&(o=document.createElement("meta"),o.setAttribute(i,a),document.head.appendChild(o)),o.setAttribute("content",s),t.push(()=>l?o.remove():o.setAttribute("content",c??"")))}if(e.url){let i=document.head.querySelector('link[rel="canonical"]');const a=!i,s=i==null?void 0:i.getAttribute("href");a&&(i=document.createElement("link"),i.rel="canonical",document.head.appendChild(i)),i.href=e.url,t.push(()=>a?i.remove():i.setAttribute("href",s??""))}return()=>t.reverse().forEach(i=>i())}const yw=(e="",t)=>{const r=String(e).replace(/\s+/g," ").trim();return r.length>t?r.slice(0,r.lastIndexOf(" ",t-1)>40?r.lastIndexOf(" ",t-1):t-1).replace(/[,.;:\s]+$/,"")+"…":r},ww=(e={})=>{const t=String(e.title||"").trim(),r=e.price||e.priceRange,i=[t&&`${t}${e.developer?` by ${e.developer}`:""}${e.location?` at ${e.location}`:""}.`,e.bhk&&`${e.bhk}${r?` from ${r}`:""}.`,"Check the price list, floor plans, amenities and RERA details on Mayadhar Estate."].filter(Boolean).join(" ");return{title:String(e.seoTitle||"").trim()||(t?`${t} | Price & Floor Plans | Mayadhar Estate`:""),description:String(e.seoDescription||"").trim()||yw(e.overview||i,160)}},bm=["q","city","locality","type","budget","bhk","status","category"];let Fu=null;const jm=()=>Fu||(Fu=q.get("/seo-pages").then(e=>Array.isArray(e.data)?e.data:[]).catch(()=>(Fu=null,[]))),fa=new Map;async function vw(e){const t=String(e||"").toLowerCase();return(await jm()).some(i=>i.slug===t)?(fa.has(t)||fa.set(t,q.get(`/seo-pages/${encodeURIComponent(t)}`).then(i=>i.data).catch(()=>(fa.delete(t),null))),fa.get(t)):null}const Uu=e=>{const t=new URLSearchParams;return bm.forEach(r=>(e==null?void 0:e[r])&&t.set(r,e[r])),t},_u=e=>String(e||"").trim().toLowerCase().replace(/[-_\s]+/g," "),bw=(e,t)=>bm.every(r=>_u(e[r])===_u(t[r])),ge=(e="")=>String(e).toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),ii=e=>{const r=[...String((e==null?void 0:e.priceRange)||(e==null?void 0:e.price)||"").toLowerCase().replace(/,/g,"").matchAll(/(\d+(?:\.\d+)?)\s*(cr|crore|crores|l|lac|lacs|lakh|lakhs|k)?\b/g)].map(s=>({n:parseFloat(s[1]),unit:s[2]||""}));if(!r.length)return null;for(let s=r.length-1,o="cr";s>=0;s--)r[s].unit?o=r[s].unit:r[s].unit=o;const i=({n:s,unit:o})=>/^(l|lac|lacs|lakh|lakhs)$/.test(o)?s/100:o==="k"?s/1e5:s,a=r.map(i);return{min:Math.min(...a),max:Math.max(...a)}},Ol=e=>{if(!e)return null;const t=String(e).toLowerCase(),r=[...t.matchAll(/\d+(?:\.\d+)?/g)].map(i=>parseFloat(i[0]));return r.length?/under|below|upto|up to|less|max/.test(t)?{min:0,max:r[0]}:/onward|plus|above|more|\+|min/.test(t)||r.length===1?{min:r[0],max:1/0}:{min:Math.min(r[0],r[1]),max:Math.max(r[0],r[1])}:null},ma=e=>e<1?`${Math.round(e*100)} L`:`${e} Cr`,Wu=e=>e?e.min===0?`Under ₹${ma(e.max)}`:e.max===1/0?`₹${ma(e.min)}+`:`₹${ma(e.min)} – ${ma(e.max)}`:"",Hu=[{group:"Residential",items:[["Residential","All Residential"],["Apartment","Apartment"],["Villa","Villa"],["Builder Floor","Builder Floor"],["Penthouse","Penthouse"],["Builder Plots","Builder Plots"],["Plots","Residential Plots"],["Deendayal Plots","Deendayal Plots"],["Normal Plots","Normal Plots"],["Farmhouse","Farmhouse"],["Lands","Lands"]]},{group:"Commercial",items:[["Commercial","All Commercial"],["Retail","Retail / Shops"],["SCO","SCO Plots"]]},{group:"Collections",items:[["Luxury","Luxury Homes"],["Branded","Branded Residences"]]}],yo=[["","All Projects"],["trending","Trending"],["upcoming","Upcoming"],["newlaunch","New Launch"],["branded","Branded"],["luxury","Luxury"],["commercial","Commercial"],["sco","SCO"],["dubai","Dubai"]],jw=["Studio","1 BHK","2 BHK","3 BHK","4 BHK","5 BHK"],$u=Os,Ut=e=>(Array.isArray(e==null?void 0:e.types)&&e.types.length?e.types:[(e==null?void 0:e.type)||(e==null?void 0:e.propertyType)]).filter(Boolean),wo=["land","lands","agricultural land","farm land"],Vu=["apartment","villa","builder floor","plots","farmhouse","builder plots","deendayal plots","normal plots"],Xt=["commercial","retail","sco"],Aw=["trump","elie saab","brabus","franck","muller","tonino","armani","branded","oberoi","dlf privana","versace","lamborghini"],kw=10,Ll=e=>Ut(e).map(ge),Am=e=>!Ll(e).some(t=>Xt.includes(t))&&!["commercial","sco"].includes(e.category),Ew=e=>{var t;return Am(e)&&((((t=ii(e))==null?void 0:t.max)||0)>=kw||/luxury/i.test(`${e.tag} ${e.propertyTypeDetail}`))},Sw=e=>Am(e)&&Aw.some(t=>ge(`${e.title} ${e.tag} ${e.propertyTypeDetail}`).includes(t)),Nw=e=>{const t=ge(e);if(!t||t==="all"||t==="all types")return null;const r=(s,...o)=>Ll(s).some(l=>o.includes(l)),i=s=>ge(`${Ut(s).join(" ")} ${s.bhk} ${s.title} ${s.propertyTypeDetail}`);return{residential:s=>r(s,"residential",...Vu),"residential projects":s=>r(s,"residential",...Vu),commercial:s=>r(s,...Xt)||["commercial","sco"].includes(s.category),"commercial projects":s=>r(s,...Xt)||["commercial","sco"].includes(s.category),"luxury villas":s=>r(s,"villa"),villa:s=>r(s,"villa"),villas:s=>r(s,"villa"),"independent floors":s=>r(s,"builder floor"),"builder floor":s=>r(s,"builder floor"),"pent house":s=>/pent ?house/.test(i(s)),penthouse:s=>/pent ?house/.test(i(s)),"residential plots":s=>r(s,"plots","deendayal plots","normal plots"),"deendayal plots":s=>r(s,"deendayal plots")||/deendayal|ddjay/.test(i(s)),"normal plots":s=>r(s,"normal plots")||r(s,"plots")&&!/deendayal|ddjay/.test(i(s)),"builder plots":s=>r(s,"builder plots")||/builder plot/.test(i(s)),plots:s=>r(s,"plots","builder plots","deendayal plots","normal plots"),"plots land":s=>r(s,"plots","builder plots","deendayal plots","normal plots",...wo),lands:s=>r(s,...wo)||/\bland\b/.test(ge(`${Ut(s).join(" ")} ${s.propertyTypeDetail}`)),land:s=>r(s,...wo),"sco plots":s=>r(s,"sco")||s.category==="sco",sco:s=>r(s,"sco")||s.category==="sco",branded:s=>s.category==="branded"||Sw(s),luxury:s=>["luxury","branded"].includes(s.category)||Ew(s),shops:s=>r(s,...Xt)||s.category==="commercial","office space":s=>r(s,...Xt)||s.category==="commercial","food court":s=>r(s,...Xt)||s.category==="commercial","anchor stores":s=>r(s,...Xt)||s.category==="commercial","cinema entertainment":s=>r(s,...Xt)||s.category==="commercial"}[t]||(s=>Ll(s).some(o=>o===t||o.includes(t)))},Gu=e=>{const t=String((e==null?void 0:e.bhk)||"").toLowerCase();return/bhk|bed/.test(t)?[...t.matchAll(/\d+/g)].map(r=>parseInt(r[0])).filter(r=>r>0&&r<10):[]},Cw=e=>{var i;const t=String(e||"").toLowerCase();if(!t)return null;if(t.includes("studio"))return a=>/studio|1 ?rk/.test(String(a.bhk).toLowerCase());const r=parseInt((i=t.match(/\d+/))==null?void 0:i[0]);return r?/\+|plus|above/.test(t)?a=>Gu(a).some(s=>s>=r):a=>Gu(a).includes(r):null},Rw={upcoming:["upcoming"],"new launch":["new launch","newlaunch"],"ready to move":["ready to move","ready"],"under construction":["under construction","trending","new launch"],trending:["trending"]},qu=["New Launch","Upcoming","Under Construction","Ready to Move"],Mw=e=>{const t=ge(e).replace("newlaunch","new launch");if(!t||t==="for sale"||t==="all")return null;const r=Rw[t]||[t];return i=>r.includes(ge(i.status).replace("newlaunch","new launch"))||r.includes(ge(i.category).replace("newlaunch","new launch"))},Tw=new Set(["project","projects","property","properties","home","homes","house","houses","flat","flats","residence","residences","residential","new","best","top","buy","sale","for","in","at","on","near","the","a","an","and","of","to","with","by","from","builder","builders","developer","developers","apartment","apartments"]),Yu=e=>{var o;const t=l=>(e.get(l)||"").trim();let r=t("q"),i=t("locality"),a=t("city");const s=t("location");if(s){const l=us(s),c=!l&&Mr(s);l?i=l.name:c?a=c.city:r=r?`${r} ${s}`:s}if(i){const l=us(i);l&&(i=l.name,a=a||l.city)}return a&&(a=((o=Mr(a))==null?void 0:o.city)||a),{q:r,city:a,locality:i,type:t("type")||t("propertyType"),budget:t("budget"),bhk:t("bhk"),status:t("status"),category:t("category"),sort:t("sort")}},Pw=(e,t,{offerTitles:r=[]}={})=>{const i=ge(t.q).split(" ").filter(u=>u&&!Tw.has(u)),a=Nw(t.type),s=Cw(t.bhk),o=Mw(t.status),l=Ol(t.budget),c=r.map(ge),d=e.filter(u=>{const m=Ii(u),E=u.category==="dubai"||ge(m.city)==="dubai",y=String(t.category).toLowerCase()==="dubai";if(E&&!y&&ge(t.city)!=="dubai")return!1;if(i.length){const S=ge(`${u.title} ${u.location} ${u.developer} ${Ut(u).join(" ")} ${u.bhk} ${m.locality} ${m.city}`);if(!i.every(M=>S.includes(M)))return!1}if(t.city&&ge(m.city)!==ge(t.city)||t.locality&&ge(m.locality)!==ge(t.locality)||a&&!a(u)||s&&!s(u)||o&&!o(u))return!1;if(l){const S=ii(u);if(!S||S.max<l.min||S.min>l.max)return!1}if(t.category){const S=t.category.toLowerCase();if(S==="dubai"){if(!E)return!1}else if(S==="festival"){if(!c.some(M=>ge(u.title).includes(M)||M.includes(ge(u.title))))return!1}else if(String(u.category).toLowerCase()!==S)return!1}return!0}),h=u=>{var m;return((m=ii(u))==null?void 0:m.min)??1/0};return t.sort==="price-low"&&d.sort((u,m)=>h(u)-h(m)),t.sort==="price-high"&&d.sort((u,m)=>{var E,y;return(((E=ii(m))==null?void 0:E.max)??-1)-(((y=ii(u))==null?void 0:y.max)??-1)}),t.sort==="newest"&&d.sort((u,m)=>String(m.createdAt).localeCompare(String(u.createdAt))),d},Ow={apartment:"Apartments",villa:"Villas",villas:"Villas","luxury villas":"Luxury Villas","builder floor":"Builder Floors","independent floors":"Independent Floors",farmhouse:"Farmhouses",plots:"Plots",lands:"Lands",land:"Lands","plots land":"Plots & Land","residential plots":"Residential Plots","deendayal plots":"Deendayal Plots","normal plots":"Normal Plots","builder plots":"Builder Plots","pent house":"Penthouses",penthouse:"Penthouses",residential:"Residential Projects","residential projects":"Residential Projects",commercial:"Commercial Projects","commercial projects":"Commercial Projects",retail:"Retail Spaces",sco:"SCO Plots","sco plots":"SCO Plots",branded:"Branded Residences",luxury:"Luxury Homes",shops:"Shops","office space":"Office Spaces","food court":"Food Courts","anchor stores":"Anchor Stores","cinema entertainment":"Cinema & Entertainment Spaces"},Lw=e=>{const t=[];e.bhk&&t.push(/bhk|studio/i.test(e.bhk)?e.bhk:`${e.bhk} BHK`),t.push(e.type?Ow[ge(e.type)]||e.type:"Properties");const r=e.locality||e.city||(String(e.category).toLowerCase()==="dubai"?"Dubai":"Gurgaon");return`${t.join(" ")} in ${r}`},zw=["q","city","locality","type","budget","bhk","status","category","sort"],Iw=(e,t)=>{var r;return((r=e.find(([i])=>i===t))==null?void 0:r[1])||t},Sn="#D4AF37",gt="#9A7418",ga="#090909";function Bw({faqs:e,title:t}){const[r,i]=j.useState(0),a={"@context":"https://schema.org","@type":"FAQPage",mainEntity:e.map(s=>({"@type":"Question",name:s.question,acceptedAnswer:{"@type":"Answer",text:s.answer}}))};return n.jsxs("section",{className:"seo-faqs",children:[n.jsx("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(a).replace(/</g,"\\u003c")}}),n.jsx("h2",{children:"Frequently Asked Questions"}),n.jsxs("p",{className:"seo-faqs-sub",children:["About ",t]}),n.jsx("div",{className:"seo-faqs-list",children:e.map((s,o)=>n.jsxs("div",{className:`seo-faq${r===o?" open":""}`,children:[n.jsxs("button",{type:"button",onClick:()=>i(r===o?-1:o),"aria-expanded":r===o,children:[n.jsx("span",{children:s.question}),n.jsx("i",{"aria-hidden":"true",children:r===o?"−":"+"})]}),r===o&&n.jsx("p",{children:s.answer})]},o))})]})}function km({seoPage:e=null}){var R;const[t,r]=Oc(),i=Tt(),a=j.useMemo(()=>e?Uu(e):t,[e,t]),s=(w,P)=>{if(!e)return r(w,P);const F=new URLSearchParams(w).toString();i(`/search${F?`?${F}`:""}`)},[o,l]=j.useState([]),[c,d]=j.useState([]),[h,u]=j.useState(!0),[m,E]=j.useState(!1),y=Yu(a),[S,M]=j.useState(y.q);j.useEffect(()=>{Promise.all([q.get("/properties"),q.get("/offers").catch(()=>({data:[]}))]).then(([w,P])=>{l(Array.isArray(w.data)?w.data:[]),d((P.data||[]).map(F=>F.title).filter(Boolean))}).catch(()=>l([])).finally(()=>u(!1))},[]);const p=j.useMemo(()=>Pw(o,y,{offerTitles:c}),[o,c,a.toString()]),f=(w,P)=>{const F={...y,[w]:P};w==="city"&&(F.locality="");const _=new URLSearchParams;zw.forEach(ae=>F[ae]&&_.set(ae,F[ae])),s(_,{replace:!0})};j.useEffect(()=>{const w=setTimeout(()=>{S.trim()!==y.q&&f("q",S.trim())},350);return()=>clearTimeout(w)},[S]),j.useEffect(()=>{M(y.q)},[a.get("q"),a.get("location")]);const x=()=>{M(""),s({},{replace:!0})},b=[y.q&&["q",`“${y.q}”`],y.city&&["city",y.city],y.locality&&["locality",y.locality],y.type&&["type",y.type.replace(/-/g," ")],y.budget&&["budget",Wu(Ol(y.budget))||y.budget],y.bhk&&["bhk",y.bhk],y.status&&["status",y.status.replace(/-/g," ")],y.category&&["category",Iw(yo,y.category)]].filter(Boolean),v=y.locality||y.city||(String(y.category).toLowerCase()==="dubai"?"Dubai":"Gurgaon"),N=Hu.some(w=>w.items.some(([P])=>P===y.type)),A=$u.some(w=>w.value===y.budget),T=qu.includes(y.status),D=y.city?[{city:y.city,localities:Ey(y.city)}]:qn.filter(w=>w.localities.length),[I,$]=j.useState([]);j.useEffect(()=>{e||jm().then($)},[e]);const Z=!e&&!y.sort&&b.length>0?I.find(w=>bw(Yu(Uu(w)),y)):null;j.useEffect(()=>{Z&&i(`/${Z.slug}`,{replace:!0})},[Z==null?void 0:Z.slug]);const J=Lw(y),ie=new URLSearchParams([...a].filter(([w])=>w!=="sort")).toString();j.useEffect(()=>{if(!Z)return Fr({title:(e==null?void 0:e.metaTitle)||`${(e==null?void 0:e.heading)||J} | Mayadhar Estate`,description:(e==null?void 0:e.metaDescription)||`Explore ${J.charAt(0).toLowerCase()+J.slice(1)} — latest prices, floor plans, photos and free site visits with Mayadhar Estate.`,url:window.location.origin+(e?`/${e.slug}`:`/search${ie?`?${ie}`:""}`)})},[e,J,ie,Z]);const L="919999999999",C=w=>{const P=(w==null?void 0:w.title)||(w==null?void 0:w.name)||"this property",F=encodeURIComponent(`Hi, I am interested in ${P}. Please share more details.`);return`https://wa.me/${L}?text=${F}`},g=({property:w,index:P})=>{var Pt;const F=(w==null?void 0:w.id)||(w==null?void 0:w._id)||P,_=(w==null?void 0:w.image)||(w==null?void 0:w.thumbnail)||((Pt=w==null?void 0:w.images)==null?void 0:Pt[0])||"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",ae=(w==null?void 0:w.title)||(w==null?void 0:w.name)||"Premium Property",me=(w==null?void 0:w.priceRange)||(w==null?void 0:w.price)||"Price on Request",Ne=(w==null?void 0:w.location)||(w==null?void 0:w.locality)||"Gurgaon",Ie=(w==null?void 0:w.bhk)||"3 & 4 BHK",V=(w==null?void 0:w.area)||(w==null?void 0:w.size)||"2,500+ Sq.Ft.",Ae=(w==null?void 0:w.propertyType)||(w==null?void 0:w.type)||"";return n.jsxs(U,{to:w!=null&&w.slug?He(w):`/property/${F}`,className:"search-property-card",children:[n.jsxs("div",{className:"search-property-image",children:[n.jsx("img",{src:_,alt:ae,loading:"lazy"}),n.jsx("div",{className:"search-image-overlay"}),(w==null?void 0:w.rera)!==!1&&n.jsx("div",{className:"search-rera-group",children:n.jsxs("span",{className:"search-rera",children:[n.jsx("b",{children:"✓"}),"RERA"]})}),n.jsxs("div",{className:"search-bhk-badge",children:[Ie,Ae?` • ${Ae}`:""]})]}),n.jsxs("div",{className:"search-property-content",children:[n.jsx("h3",{children:ae}),n.jsx("div",{className:"search-card-price",children:me}),n.jsxs("div",{className:"search-card-location",children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),n.jsx("span",{children:Ne})]}),n.jsxs("div",{className:"search-card-meta",children:[n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M3 11h18"}),n.jsx("path",{d:"M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"}),n.jsx("path",{d:"M4 19v-8"}),n.jsx("path",{d:"M20 19v-8"}),n.jsx("path",{d:"M4 15h16"})]}),n.jsx("span",{children:Ie})]}),n.jsxs("div",{children:[n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[n.jsx("path",{d:"M4 4h6"}),n.jsx("path",{d:"M4 4v6"}),n.jsx("path",{d:"M20 20h-6"}),n.jsx("path",{d:"M20 20v-6"}),n.jsx("path",{d:"M4 20h6"}),n.jsx("path",{d:"M4 20v-6"}),n.jsx("path",{d:"M20 4h-6"}),n.jsx("path",{d:"M20 4v6"})]}),n.jsx("span",{children:V})]})]}),n.jsxs("a",{href:C(w),target:"_blank",rel:"noopener noreferrer",className:"search-card-whatsapp",onClick:Qn=>Qn.stopPropagation(),children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),n.jsx("span",{children:"WhatsApp"})]})]})]})};return n.jsxs("div",{className:"search-page",children:[n.jsx(Xe,{}),n.jsxs("div",{className:"search-container",children:[n.jsxs("div",{className:"search-breadcrumb",children:[n.jsx(U,{to:"/",children:"Home"}),n.jsx("span",{children:"›"}),n.jsx("span",{children:(e==null?void 0:e.heading)||`Projects in ${v}`})]}),n.jsxs("button",{type:"button",className:`filter-toggle${m?" open":""}`,onClick:()=>E(w=>!w),"aria-expanded":m,children:[n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:n.jsx("path",{d:"M3 6h18M7 12h10M10 18h4"})}),"Filters",b.length>0&&n.jsx("b",{children:b.length}),n.jsx("svg",{className:"filter-toggle-arrow",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",children:n.jsx("path",{d:"m6 9 6 6 6-6"})})]}),n.jsxs("div",{className:"search-layout",children:[n.jsxs("aside",{className:`filter-sidebar${m?" open":""}`,children:[n.jsxs("div",{className:"filter-header",children:[n.jsx("h3",{children:"Filters"}),n.jsx("button",{onClick:x,children:"Clear All"})]}),n.jsxs("div",{className:"filter-fields",children:[n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"SEARCH"}),n.jsx("input",{value:S,onChange:w=>M(w.target.value),placeholder:"Project, builder, sector…"})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"CITY"}),n.jsxs("select",{value:y.city,onChange:w=>f("city",w.target.value),children:[n.jsx("option",{value:"",children:"All Cities"}),qn.filter(w=>zn.includes(w.city)).map(w=>n.jsx("option",{value:w.city,children:w.city},w.city))]})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"LOCALITY"}),n.jsxs("select",{value:y.locality,onChange:w=>f("locality",w.target.value),children:[n.jsx("option",{value:"",children:y.city?`All of ${y.city}`:"All Localities"}),D.map(w=>n.jsx("optgroup",{label:w.city,children:w.localities.map(P=>n.jsx("option",{value:P.name,children:P.name},P.slug))},w.city))]})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"PROPERTY TYPE"}),n.jsxs("select",{value:y.type,onChange:w=>f("type",w.target.value),children:[n.jsx("option",{value:"",children:"All Types"}),!N&&y.type&&n.jsx("option",{value:y.type,children:y.type.replace(/-/g," ")}),Hu.map(w=>n.jsx("optgroup",{label:w.group,children:w.items.map(([P,F])=>n.jsx("option",{value:P,children:F},P))},w.group))]})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"BUDGET"}),n.jsxs("select",{value:y.budget,onChange:w=>f("budget",w.target.value),children:[n.jsx("option",{value:"",children:"Any Budget"}),!A&&y.budget&&n.jsx("option",{value:y.budget,children:Wu(Ol(y.budget))||y.budget}),$u.map(w=>n.jsx("option",{value:w.value,children:w.label},w.value))]})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"BEDROOMS"}),n.jsx("div",{className:"bhk-pills",children:jw.map(w=>n.jsxs("button",{type:"button",className:y.bhk.toLowerCase()===w.toLowerCase()?"active":"",onClick:()=>f("bhk",y.bhk.toLowerCase()===w.toLowerCase()?"":w),children:[w.replace(" BHK",""),w==="Studio"?"":" BHK"]},w))})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"PROJECT STATUS"}),n.jsxs("select",{value:y.status,onChange:w=>f("status",w.target.value),children:[n.jsx("option",{value:"",children:"Any Status"}),!T&&y.status&&n.jsx("option",{value:y.status,children:y.status.replace(/-/g," ")}),qu.map(w=>n.jsx("option",{value:w,children:w},w))]})]}),n.jsxs("div",{className:"filter-field",children:[n.jsx("label",{children:"CATEGORY"}),n.jsxs("div",{className:"category-options",children:[!yo.some(([w])=>w===y.category)&&n.jsxs("label",{className:"category-option",children:[n.jsx("input",{type:"radio",name:"cat",checked:!0,readOnly:!0}),n.jsx("span",{children:y.category})]}),yo.map(([w,P])=>n.jsxs("label",{className:"category-option",children:[n.jsx("input",{type:"radio",name:"cat",checked:y.category===w,onChange:()=>f("category",w)}),n.jsx("span",{children:P})]},w||"all"))]})]}),n.jsx("div",{className:"property-count",children:h?"Loading…":`${p.length} properties found`})]}),n.jsxs("div",{className:"expert-card",children:[n.jsx("div",{className:"expert-title",children:"Need Expert Help?"}),n.jsx("div",{className:"expert-text",children:"Our property experts will help you find the perfect home."}),n.jsx("a",{href:"tel:9090101401",className:"expert-call",children:"Call +91 90 90 101 401"})]})]}),n.jsxs("main",{className:"results-area",children:[n.jsxs("div",{className:"results-header",children:[n.jsxs("div",{children:[n.jsx("h1",{children:(e==null?void 0:e.heading)||J}),n.jsxs("p",{children:[h?"Loading properties…":`Showing ${p.length} result${p.length===1?"":"s"}`," ","•"," ","Luxury Residences & Investment Opportunities"]})]}),n.jsxs("select",{value:y.sort,onChange:w=>f("sort",w.target.value),className:"sort-select",children:[n.jsx("option",{value:"",children:"Sort by: Recommended"}),n.jsx("option",{value:"price-low",children:"Price: Low to High"}),n.jsx("option",{value:"price-high",children:"Price: High to Low"}),n.jsx("option",{value:"newest",children:"Newest First"})]})]}),b.length>0&&n.jsxs("div",{className:"active-filters",children:[b.map(([w,P])=>n.jsxs("button",{type:"button",className:"active-chip",onClick:()=>{w==="q"&&M(""),f(w,"")},children:[P," ",n.jsx("span",{"aria-hidden":"true",children:"✕"})]},w)),n.jsx("button",{type:"button",className:"active-clear",onClick:x,children:"Clear all"})]}),(e==null?void 0:e.intro)&&e.intro.replace(/<[^>]*>/g,"").trim()&&n.jsx("div",{className:"seo-intro",dangerouslySetInnerHTML:{__html:e.intro.replace(/&nbsp;|&#160;|\u00a0/g," ")}}),h?n.jsxs("div",{className:"empty-state",children:[n.jsx("div",{className:"empty-title",children:"Loading properties…"}),n.jsx("div",{className:"empty-text",children:"The server may take a few seconds to wake up."})]}):p.length===0?n.jsxs("div",{className:"empty-state",children:[n.jsx("div",{className:"empty-icon",children:"🏢"}),n.jsx("div",{className:"empty-title",children:"No properties found"}),n.jsx("div",{className:"empty-text",children:"Try adjusting your filters or search query"}),n.jsx("button",{onClick:x,className:"empty-btn",children:"Clear Filters"})]}):n.jsx("div",{className:"results-grid",children:p.map((w,P)=>n.jsx(g,{property:w,index:P},(w==null?void 0:w.id)||(w==null?void 0:w._id)||P))}),((R=e==null?void 0:e.faqs)==null?void 0:R.length)>0&&n.jsx(Bw,{faqs:e.faqs,title:e.heading||J})]})]})]}),n.jsx(ht,{}),n.jsx(Gc,{context:"Property list"}),n.jsx("style",{children:`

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
          color: ${gt};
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
          color: ${gt};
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
          border-color: ${Sn};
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
          accent-color: ${gt};
        }

        .apply-filter-btn {
          width: 100%;
          height: 43px;
          border: none;
          border-radius: 10px;
          background: ${ga};
          color: #ffffff;
          font-family: inherit;
          font-size: 12px;
          line-height: 1;
          font-weight: 800;
          cursor: pointer;
          transition: .25s ease;
        }

        .apply-filter-btn:hover {
          background: ${gt};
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
          background: ${Sn};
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
          color: ${gt};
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
          color: ${gt};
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
          background: ${ga};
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
        .bhk-pills button:hover { border-color: ${Sn}; }
        .bhk-pills button.active { background: ${ga}; border-color: ${ga}; color: ${Sn}; }

        .active-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; align-items: center; }
        .active-chip {
          display: inline-flex; align-items: center; gap: 7px;
          height: 32px; padding: 0 12px; border-radius: 20px;
          border: 1px solid #ecdfb0; background: #fffaeb; color: #5c4a12;
          font-size: 11.5px; font-weight: 700; cursor: pointer; text-transform: capitalize;
        }
        .active-chip span { font-size: 10px; color: ${gt}; }
        .active-chip:hover { border-color: ${Sn}; }
        .active-clear { border: none; background: none; color: ${gt}; font-size: 11.5px; font-weight: 800; cursor: pointer; }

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
        .seo-intro a { color: ${gt}; font-weight: 700; }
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
          .filter-toggle svg { color: ${gt}; flex-shrink: 0; }
          .filter-toggle b { min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px; background: ${Sn}; color: #111; font-size: 11.5px; display: grid; place-items: center; }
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
        .seo-faq button i { flex: 0 0 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-size: 18px; font-weight: 700; background: #fff6dc; color: ${gt}; }
        .seo-faq.open button i { background: ${Sn}; color: #111; }
        .seo-faq p { margin: -4px 0 16px; padding-right: 40px; font-size: 14.5px; line-height: 1.75; color: #4b4637; white-space: pre-line; }
        @media (max-width: 768px) {
          .seo-faqs { margin-top: 24px; padding: 18px 16px 10px; }
          .seo-faqs h2 { font-size: 19px; }
          .seo-faq button { font-size: 14px; padding: 13px 0; }
          .seo-faq p { padding-right: 0; font-size: 14px; }
        }
      `})]})}const Dw={pool:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5S16 18 18 18s2-1.5 4-1.5"}),n.jsx("path",{d:"M2 21.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"}),n.jsx("path",{d:"M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8"})]}),gym:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"})}),club:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M3 21h18M5 21V9l7-5 7 5v12"}),n.jsx("path",{d:"M10 21v-6h4v6"})]}),kids:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"5",r:"2"}),n.jsx("path",{d:"M8 21l2-7-3-3 5-2 5 2-3 3 2 7"})]}),run:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"14",cy:"4",r:"2"}),n.jsx("path",{d:"M6 20l4-6 3 2 2-5 4 3M9 9l4-2 3 2"})]}),garden:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M12 22V12"}),n.jsx("path",{d:"M12 12c0-5 4-8 8-8 0 5-3 8-8 8ZM12 14c0-4-3-7-7-7 0 4 3 7 7 7Z"})]}),shield:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3Z"}),n.jsx("path",{d:"m9 12 2 2 4-4"})]}),power:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M13 2 4 14h7l-1 8 9-12h-7z"})}),yoga:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"4.5",r:"2"}),n.jsx("path",{d:"M4 20h16M12 7v6M7 11l5 2 5-2M8 20l4-7 4 7"})]}),tennis:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"9",cy:"9",r:"6"}),n.jsx("path",{d:"M13.5 13.5 20 20M5 5c3 1 5 3 6 8"})]}),parking:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"3"}),n.jsx("path",{d:"M10 17V7h3.5a3 3 0 0 1 0 6H10"})]}),cafe:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"}),n.jsx("path",{d:"M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 2v3M12 2v3"})]}),spa:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M12 21c-4.5 0-8-3-8-7 3 0 6 1.5 8 4 2-2.5 5-4 8-4 0 4-3.5 7-8 7Z"}),n.jsx("path",{d:"M12 18c0-4 1.5-8 0-12-1.5 4 0 8 0 12Z"})]}),lift:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"5",y:"3",width:"14",height:"18",rx:"2"}),n.jsx("path",{d:"m9 9 3-3 3 3M9 15l3 3 3-3"})]}),wifi:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"}),n.jsx("circle",{cx:"12",cy:"19.5",r:"1"})]}),camera:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"7",width:"13",height:"10",rx:"2"}),n.jsx("path",{d:"m16 11 5-3v8l-5-3"})]}),theatre:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"12",rx:"2"}),n.jsx("path",{d:"M8 21h8M12 17v4"})]}),ball:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"})]}),party:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"m4 20 5-14 9 9-14 5Z"}),n.jsx("path",{d:"M14 4l1 2M19 9l2-1M17 3l-1 3"})]}),book:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"}),n.jsx("path",{d:"M4 19a2 2 0 0 1 2-2h13"})]}),pet:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"6",cy:"10",r:"2"}),n.jsx("circle",{cx:"10",cy:"6",r:"2"}),n.jsx("circle",{cx:"14",cy:"6",r:"2"}),n.jsx("circle",{cx:"18",cy:"10",r:"2"}),n.jsx("path",{d:"M8 17c0-3 2-5 4-5s4 2 4 5-2 3-4 3-4 0-4-3Z"})]}),ev:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"4",y:"4",width:"10",height:"16",rx:"2"}),n.jsx("path",{d:"M9 8l-2 4h4l-2 4M14 10h3a2 2 0 0 1 2 2v4a1 1 0 0 0 2 0V9l-2-2"})]}),water:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"})}),concierge:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M4 18h16M6 18a6 6 0 0 1 12 0M12 9V7M10 7h4"})}),check:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"m8 12 3 3 5-6"})]})},Fw=[["Swimming Pool","pool"],["Gymnasium","gym"],["Club House","club"],["Kids Play Area","kids"],["Jogging Track","run"],["Landscaped Garden","garden"],["24x7 Security","shield"],["Power Backup","power"],["Yoga Deck","yoga"],["Tennis Court","tennis"],["Covered Parking","parking"],["Cafeteria","cafe"],["Spa & Sauna","spa"],["High-speed Lifts","lift"],["Wi-Fi Lounge","wifi"],["CCTV Surveillance","camera"],["Mini Theatre","theatre"],["Sports Court","ball"],["Party Hall","party"],["Library","book"],["Pet Park","pet"],["EV Charging","ev"],["Rainwater Harvesting","water"],["Concierge Service","concierge"]],Uw=["Swimming Pool","Gymnasium","Club House","Kids Play Area","Jogging Track","Landscaped Garden","24x7 Security","Power Backup"],_w=[["pool","pool"],["swim","pool"],["gym","gym"],["fitness","gym"],["club","club"],["kid","kids"],["play","kids"],["jog","run"],["track","run"],["walk","run"],["garden","garden"],["park","garden"],["green","garden"],["secur","shield"],["power","power"],["backup","power"],["yoga","yoga"],["meditation","yoga"],["tennis","tennis"],["badminton","tennis"],["parking","parking"],["cafe","cafe"],["restaurant","cafe"],["spa","spa"],["sauna","spa"],["lift","lift"],["elevator","lift"],["wifi","wifi"],["wi-fi","wifi"],["cctv","camera"],["theatre","theatre"],["cinema","theatre"],["sport","ball"],["basket","ball"],["football","ball"],["party","party"],["banquet","party"],["library","book"],["pet","pet"],["ev ","ev"],["charging","ev"],["water","water"],["concierge","concierge"]],Ww=(e="")=>{var i;const t=Fw.find(([a])=>a.toLowerCase()===String(e).toLowerCase());if(t)return t[1];const r=` ${String(e).toLowerCase()} `;return((i=_w.find(([a])=>r.includes(a)))==null?void 0:i[1])||"check"};function Hw({name:e,size:t=24}){return n.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:Dw[Ww(e)]})}const xa="9090101401",vo="+91 90 90 101 401",$w="919090101401",Vw={pin:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.6"})]}),building:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}),n.jsx("path",{d:"M16 9h2a2 2 0 0 1 2 2v10M3 21h18M8 7h4M8 11h4M8 15h4"})]}),area:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}),n.jsx("path",{d:"M4 20 20 4M14 4h6v6"})]}),diamond:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M6 3h12l4 6-10 12L2 9z"}),n.jsx("path",{d:"M2 9h20M12 21 8 9l4-6 4 6-4 12"})]}),calendar:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"16",rx:"2"}),n.jsx("path",{d:"M3 10h18M8 3v4M16 3v4"})]}),arrowR:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})}),arrowL:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M19 12H5M11 6l-6 6 6 6"})}),play:n.jsx(n.Fragment,{children:n.jsx("path",{d:"m9 7 8 5-8 5z",fill:"currentColor",stroke:"none"})}),check:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"m8 12 3 3 5-6"})]}),phone:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"})}),user:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"8",r:"4"}),n.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),mobile:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"6",y:"2",width:"12",height:"20",rx:"2"}),n.jsx("path",{d:"M11 18h2"})]}),mail:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]}),chat:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"})}),lock:n.jsxs(n.Fragment,{children:[n.jsx("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2"}),n.jsx("path",{d:"M8 11V8a4 4 0 0 1 8 0v3"})]}),plus:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M12 5v14M5 12h14"})}),download:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M12 3v12M7 10l5 5 5-5M4 21h16"})}),minus:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M5 12h14"})}),close:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M6 6l12 12M18 6 6 18"})}),headset:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M4 14v-2a8 8 0 0 1 16 0v2"}),n.jsx("rect",{x:"3",y:"14",width:"4",height:"6",rx:"1.5"}),n.jsx("rect",{x:"17",y:"14",width:"4",height:"6",rx:"1.5"})]}),doc:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M6 3h8l4 4v14H6z"}),n.jsx("path",{d:"M14 3v4h4M9 12h6M9 16h6"})]}),star:n.jsx(n.Fragment,{children:n.jsx("path",{d:"m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"})}),award:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"9",r:"6"}),n.jsx("path",{d:"m8.5 14-1.5 7 5-3 5 3-1.5-7"})]}),bulb:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"})}),leaf:n.jsxs(n.Fragment,{children:[n.jsx("path",{d:"M5 19c0-8 5-14 14-14 0 9-6 14-14 14Z"}),n.jsx("path",{d:"M5 19 13 11"})]}),people:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),n.jsx("path",{d:"M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"}),n.jsx("path",{d:"M16 4.6a3.5 3.5 0 0 1 0 6.8M18 13.8c2.1.8 3.5 3 3.5 5.7"})]}),chart:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M4 20V10M10 20V4M16 20v-8M22 20H2"})}),key:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"8",cy:"15",r:"4"}),n.jsx("path",{d:"m10.8 12.2 8.7-8.7M16 6l3 3"})]}),trophy:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M10 17h4"})}),home:n.jsx(n.Fragment,{children:n.jsx("path",{d:"m3 11 9-7 9 7M5 10v10h14V10"})}),rupee:n.jsxs(n.Fragment,{children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M8.5 8h7M8.5 11h7M11 8c2.5 0 3 3 0 3H9l4.5 5"})]}),towers:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M3 21h18M6 21V8h5v13M13 21V4h5v17M8 11h1M8 14h1M8 17h1M15 7h1M15 10h1M15 13h1M15 16h1"})}),menu:n.jsx(n.Fragment,{children:n.jsx("path",{d:"M4 7h16M4 12h16M9 17h11"})})},W=({n:e,size:t=20,sw:r=1.7})=>n.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:Vw[e]}),Ku=()=>n.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:n.jsx("path",{d:"M20.5 3.5A11.8 11.8 0 0 0 12 0C5.5 0 .1 5.3.1 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.6a11.9 11.9 0 0 0 5.7 1.5c6.6 0 11.9-5.4 11.9-11.9 0-3.2-1.2-6.2-3.4-8.5ZM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 1 1 8.3 4.6Zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2l-.9 1.2c-.2.2-.4.2-.7.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.7.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3Z"})}),Gw=(e="")=>{let t=String(e).trim().replace("#","");return t.length===3&&(t=t.split("").map(r=>r+r).join("")),/^[0-9a-f]{6}$/i.test(t)?[0,2,4].map(r=>parseInt(t.slice(r,r+2),16)):null},Lt=(e,t,r)=>`rgb(${e.map((i,a)=>Math.round(i+(t[a]-i)*r)).join(",")})`,qw=e=>{const t=Gw(e);if(!t)return{};const r=t.map(s=>(s/=255,s<=.03928?s/12.92:((s+.055)/1.055)**2.4)).reduce((s,o,l)=>s+o*[.2126,.7152,.0722][l],0);if(r<.02)return{"--pd-brand":e,"--pd-deep":Lt(t,[0,0,0],.2),"--pd-cta-bg":"var(--pd-grad)","--pd-cta-fg":"#111"};const i=[255,255,255],a=[0,0,0];return{"--pd-brand":e,"--pd-deep":Lt(t,a,.35),"--pd-accent":r>.3?Lt(t,a,.45):e,"--pd-on":Lt(t,i,.72),"--pd-on-brand":r>.45?"#111":"#fff","--pd-soft":Lt(t,i,.93),"--pd-line2":Lt(t,i,.75),"--pd-tint":Lt(t,i,.965),"--pd-glow":`rgba(${t.join(",")},.28)`,"--pd-grad":`linear-gradient(135deg, ${Lt(t,i,.3)}, ${e} 55%, ${Lt(t,a,.3)})`,"--pd-cta-bg":"#fff","--pd-cta-fg":e}},Bi=e=>String(e).padStart(2,"0"),Xu=(e="")=>String(e).trim().split(/\s+/)[0].toLowerCase(),Qu=e=>{const t=String(e||"").match(/^(.*\d[^A-Za-z]*?)\s*([A-Za-z][A-Za-z.\s]*?)(\*?)$/);return t&&t[2]?n.jsxs(n.Fragment,{children:[t[1]," ",n.jsx("small",{className:"pd-unit",children:t[2]}),t[3]]}):e},Zu={newlaunch:"New Launch",upcoming:"Upcoming",trending:"Trending",recommended:"Featured",luxury:"Luxury",branded:"Branded",commercial:"Commercial",sco:"SCO",dubai:"Dubai"},bo=e=>{const t=String(e||"").trim();return/^GGM\//i.test(t)?`RC/REP/HARERA/${t}`:t},Yw={"Property Type":"building","About Project":"towers","Land Area":"area"},Ju=e=>`https://wa.me/${$w}?text=${encodeURIComponent(e)}`,Em=e=>String(e.location||"").split(",").map(t=>t.trim()).find(t=>t&&!us(t)&&!Mr(t))||"",Kw=(e="")=>{const t=String(e).split(/[–—\-|,]/).map(r=>r.trim()).filter(Boolean);return[t[0]||"",t[1]||""]},Xw=(e="")=>{const t=e.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);if(t)return{type:"iframe",src:`https://www.youtube.com/embed/${t[1]}?autoplay=1&rel=0`};const r=e.match(/vimeo\.com\/(\d+)/);return r?{type:"iframe",src:`https://player.vimeo.com/video/${r[1]}?autoplay=1`}:{type:"video",src:e}};function eh({images:e,tagline:t,taglineSub:r,auto:i=!0}){const[a,s]=j.useState(0),o=e.length;if(j.useEffect(()=>{if(!i||o<2)return;const c=setInterval(()=>s(d=>(d+1)%o),5e3);return()=>clearInterval(c)},[i,o]),!o)return null;const l=c=>s(d=>(d+c+o)%o);return n.jsx("div",{className:"pd-shape",children:n.jsxs("div",{className:"pd-shape-frame",children:[e.map((c,d)=>n.jsx("img",{src:c,alt:t||"",className:d===a?"on":"",loading:d===0?"eager":"lazy"},c+d)),n.jsx("span",{className:"pd-shape-shade","aria-hidden":"true"}),o>1&&n.jsxs("div",{className:"pd-shape-ctrl",children:[n.jsx("button",{type:"button",onClick:()=>l(-1),"aria-label":"Previous photo",children:n.jsx(W,{n:"arrowL",size:18})}),n.jsxs("span",{children:[Bi(a+1)," / ",Bi(o)]}),n.jsx("button",{type:"button",onClick:()=>l(1),"aria-label":"Next photo",children:n.jsx(W,{n:"arrowR",size:18})})]})]})})}function We({children:e,center:t}){return n.jsx("div",{className:`pd-eyebrow${t?" center":""}`,children:e})}function th({property:e,source:t,dark:r,compact:i,onDone:a}){const[s,o]=j.useState({name:"",phone:"",email:"",message:""}),[l,c]=j.useState("idle"),[d,h]=j.useState(""),u=E=>y=>o(S=>({...S,[E]:y.target.value})),m=async E=>{var y,S;if(E.preventDefault(),s.name.trim().length<2)return h("Please enter your name");if(!/^\+?[\d\s-]{10,15}$/.test(s.phone.trim()))return h("Please enter a valid mobile number");h(""),c("sending");try{await q.post("/enquiries",{name:s.name.trim(),phone:s.phone.trim(),email:s.email.trim(),property:(e==null?void 0:e.title)+(t?` — ${t}`:""),message:s.message.trim()||t||"Enquiry from property page",source:"property",page:window.location.pathname}),c("sent"),a==null||a()}catch(M){c("error"),h(((S=(y=M==null?void 0:M.response)==null?void 0:y.data)==null?void 0:S.error)||"Could not send right now. Please call us instead.")}};return l==="sent"?n.jsxs("div",{className:`pd-form-done${r?" dark":""}`,children:[n.jsx(W,{n:"check",size:34}),n.jsxs("strong",{children:["Thank you, ",s.name.split(" ")[0],"!"]}),n.jsx("span",{children:"Our property expert will call you shortly."})]}):n.jsxs("form",{className:`pd-form${r?" dark":""}`,onSubmit:m,noValidate:!0,children:[n.jsxs("label",{className:"pd-input",children:[n.jsx(W,{n:"user",size:17}),n.jsx("input",{value:s.name,onChange:u("name"),placeholder:"Full Name",autoComplete:"name"})]}),n.jsxs("label",{className:"pd-input",children:[n.jsx(W,{n:"mobile",size:17}),n.jsx("input",{value:s.phone,onChange:u("phone"),placeholder:"Mobile Number",inputMode:"tel",autoComplete:"tel"})]}),!i&&n.jsxs("label",{className:"pd-input",children:[n.jsx(W,{n:"mail",size:17}),n.jsx("input",{value:s.email,onChange:u("email"),placeholder:"Email Address (Optional)",inputMode:"email",autoComplete:"email"})]}),!i&&n.jsxs("label",{className:"pd-input area",children:[n.jsx(W,{n:"chat",size:17}),n.jsx("textarea",{value:s.message,onChange:u("message"),placeholder:"Your Message (Optional)",rows:3})]}),d&&n.jsx("div",{className:"pd-form-err",children:d}),n.jsx("button",{type:"submit",className:"pd-btn gold block",disabled:l==="sending",children:l==="sending"?"Sending…":n.jsxs(n.Fragment,{children:["REQUEST CALLBACK ",n.jsx(W,{n:"arrowR",size:16})]})}),n.jsxs("div",{className:"pd-form-safe",children:[n.jsx(W,{n:"lock",size:13})," Your information is safe with us."]})]})}const Qw=["+91","+971","+1","+44","+65","+61"];function Zw({property:e}){const[t,r]=j.useState({name:"",code:"+91",phone:"",agree:!0}),[i,a]=j.useState("idle"),[s,o]=j.useState(""),l=d=>h=>r(u=>({...u,[d]:h.target.type==="checkbox"?h.target.checked:h.target.value})),c=async d=>{if(d.preventDefault(),t.name.trim().length<2)return o("Please enter your name");if(!/^[\d\s-]{7,14}$/.test(t.phone.trim()))return o("Please enter a valid mobile number");if(!t.agree)return o("Please allow us to contact you");o(""),a("sending");try{await q.post("/enquiries",{name:t.name.trim(),phone:`${t.code} ${t.phone.trim()}`,email:"",property:e.title,message:"Enquiry from property page (top form)",source:"property",page:window.location.pathname}),a("sent")}catch{a("idle"),o("Could not send right now. Please call us instead.")}};return i==="sent"?n.jsxs("div",{className:"pd-form-done",children:[n.jsx(W,{n:"check",size:34}),n.jsxs("strong",{children:["Thank you, ",t.name.split(" ")[0],"!"]}),n.jsx("span",{children:"Our property expert will call you shortly."})]}):n.jsxs("form",{className:"pd-hform",onSubmit:c,noValidate:!0,children:[n.jsxs("label",{children:["FULL NAME",n.jsx("input",{value:t.name,onChange:l("name"),placeholder:"Enter your name",autoComplete:"name"})]}),n.jsxs("label",{children:["MOBILE NUMBER",n.jsxs("span",{className:"pd-hform-phone",children:[n.jsx("select",{value:t.code,onChange:l("code"),"aria-label":"Country code",children:Qw.map(d=>n.jsx("option",{children:d},d))}),n.jsx("input",{value:t.phone,onChange:l("phone"),placeholder:"Enter mobile number",inputMode:"tel",autoComplete:"tel-national"})]})]}),n.jsxs("label",{className:"pd-hform-check",children:[n.jsx("input",{type:"checkbox",checked:t.agree,onChange:l("agree")})," I authorize company representatives to Call, SMS, Email or WhatsApp me."]}),s&&n.jsx("div",{className:"pd-form-err",children:s}),n.jsx("button",{type:"submit",disabled:i==="sending",children:i==="sending"?"SENDING…":"SUBMIT"})]})}function nh({open:e,onClose:t,children:r,wide:i,dark:a}){return j.useEffect(()=>{if(!e)return;const s=l=>l.key==="Escape"&&t();document.addEventListener("keydown",s);const o=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",s),document.body.style.overflow=o}},[e,t]),e?n.jsx("div",{className:"pd-modal",role:"dialog","aria-modal":"true",onClick:t,children:n.jsxs("div",{className:`pd-modal-box${i?" wide":""}${a?" dark":""}`,onClick:s=>s.stopPropagation(),children:[n.jsx("button",{type:"button",className:"pd-modal-x",onClick:t,"aria-label":"Close",children:n.jsx(W,{n:"close"})}),r]})}):null}const jo=[["overview","Overview"],["pricing","Price"],["plans","Floor Plans"],["payment","Payment Plan"],["highlights","Highlights"],["amenities","Amenities"],["gallery","Gallery"],["location","Location"],["about","Developer"],["faqs","FAQs"]];function Jw(){var L;const{id:e}=Ir(),t=Tt(),[r,i]=j.useState(null),[a,s]=j.useState([]),[o,l]=j.useState([]);j.useEffect(()=>{q.get("/builders").then(C=>l(C.data||[])).catch(()=>{})},[]);const[c,d]=j.useState("loading"),[h,u]=j.useState(!1),[m,E]=j.useState(null),[y,S]=j.useState(0),[M,p]=j.useState("overview"),[f,x]=j.useState(!1),[b,v]=j.useState(!1);j.useEffect(()=>{if(r&&(r.slug===e||r.id===e))return;let C=!0;return d("loading"),u(!1),S(0),x(!1),window.scrollTo(0,0),Promise.all([q.get(`/properties/${encodeURIComponent(e)}`),q.get("/properties").catch(()=>({data:[]}))]).then(([g,R])=>{var w;C&&(i(g.data),s(R.data||[]),d("ok"),(w=g.data)!=null&&w.slug&&g.data.slug!==e&&t(`/property/${g.data.slug}${window.location.search}${window.location.hash}`,{replace:!0}))}).catch(()=>C&&d("missing")),()=>{C=!1}},[e]),j.useEffect(()=>{if(!r)return;const C=ww(r);return Fr({...C,image:r.image,url:window.location.origin+He(r),type:"website"})},[r]),j.useEffect(()=>{if(c!=="ok")return;const C=new IntersectionObserver(g=>g.forEach(R=>R.isIntersecting&&p(R.target.id)),{rootMargin:"-45% 0px -50% 0px"});return jo.forEach(([g])=>{const R=document.getElementById(g);R&&C.observe(R)}),()=>C.disconnect()},[c,r]);const N=j.useMemo(()=>{var Yi,qt,qc,Yc;if(!r)return null;const C=Ii(r),g=[...new Set([r.image,...r.gallery||[]].filter(Boolean))],R=String(r.title||"").trim().split(/\s+/),w=R.length>1?R.slice(0,-1).join(" "):R[0],P=R.length>1?R[R.length-1]:"",F=r.developer||"the developer",_=Em(r)||C.locality,[ae,me]=Kw(r.towers),Ne=((Yi=r.overview)==null?void 0:Yi.trim())||`${r.title} is a ${(r.propertyTypeDetail||r.type||"residential").toLowerCase()} project by ${F}, located at ${r.location}. It offers ${r.bhk||"premium"} ${["Commercial","Retail","SCO"].includes(r.type)?"spaces":"residences"} priced ${r.priceRange||r.price||"on request"}${r.possession?`, with possession expected by ${r.possession}`:""}. Thoughtfully planned with world-class amenities and excellent connectivity, it is one of the most sought-after addresses in ${C.locality||C.city||"the city"}.`,Ie=[_&&{icon:"pin",value:_,label:C.city||C.locality||"Location"},ae&&{icon:"building",value:ae,label:me||"Towers"},r.landArea&&{icon:"area",value:r.landArea,label:"Land Area"},{icon:"diamond",value:r.propertyTypeDetail||r.type||"Residences",label:r.bhk||"Configuration"},r.possession&&!r.landArea&&{icon:"calendar",value:r.possession,label:"Possession"}].filter(Boolean).slice(0,4),V=[...String(r.bhk||"").matchAll(/\d+/g)].map(Q=>Q[0]),Ae=(r.pricing||[]).filter(Q=>Q.type||Q.size||Q.price).length?r.pricing:V.length?V.map(Q=>({type:`${Q} BHK`,size:"On request",price:"On request"})):[{type:r.bhk||r.type,size:"On request",price:r.priceRange||r.price||"On request"}],Pt=(r.highlights||[]).filter(Boolean).length?r.highlights.filter(Boolean):[`Prime address at ${r.location}`,`${r.bhk||"Premium"} ${r.type?r.type.toLowerCase()+"s":"homes"} by ${F}`,r.landArea?`Spread across ${r.landArea}${r.towers?` with ${r.towers}`:""}`:"Thoughtfully planned low-density layout",r.rera!==!1?"RERA registered project with transparent pricing":"Transparent pricing and documentation"],Qn=(r.amenities||[]).length?r.amenities:Uw,Ls=r.galleryCaptions||[],Ce=(r.gallery||[]).map((Q,Sm)=>({src:Q,caption:Ls[Sm]||""})).filter(Q=>Q.src);Ce.length<5&&r.image&&!Ce.some(Q=>Q.src===r.image)&&Ce.unshift({src:r.image,caption:""});const Qe=Xu(r.developer),_e=o.find(Q=>mm(Q,r)),jn=(_e?$c(_e,a):Qe?a.filter(Q=>Xu(Q.developer)===Qe):[]).filter(Q=>Q.id!==r.id),Ur=[],ft=jn,H=_e?fi(_e):`/search?q=${encodeURIComponent(Qe||"")}`,de=r.about||{},kt=((qt=de.heading)==null?void 0:qt.trim())||`About ${r.developer||"the Developer"}`,Ot=((qc=de.description)==null?void 0:qc.trim())||`${r.developer||"The developer"} is known for its commitment to quality, innovation and a customer-centric approach. With landmark projects${jn.length?` such as ${jn.slice(0,3).map(Q=>Q.title).join(", ")}`:""}, it continues to set new benchmarks in design, construction and lifestyle across ${C.city||"the region"}.`,qi=(r.faqs||[]).filter(Q=>Q.question).length?r.faqs.filter(Q=>Q.question):[{question:`What is the exact location of ${r.title}?`,answer:`${r.title} is located at ${r.location}, with excellent connectivity to key landmarks, offices and schools.`},{question:`What is the expected possession date for ${r.title}?`,answer:r.possession?`Possession is expected by ${r.possession}. Our team can share the latest construction updates.`:"Our team will share the latest possession timeline and construction updates on request."},{question:`How can I verify the RERA approval status of ${r.title}?`,answer:r.rera!==!1?`${r.title} is a RERA registered project. Our experts can share the RERA number and help you verify it on the state RERA website.`:"Please contact our team for the latest approval details."},{question:`Who is the developer of ${r.title}?`,answer:`${r.title} is developed by ${r.developer||"a reputed developer"}.`},{question:`What types of units are available in ${r.title}?`,answer:`${r.title} offers ${r.bhk||"multiple configurations"}${r.priceRange?`, priced ${r.priceRange}`:""}.`}];return{place:C,images:g,titleA:w,titleB:P,overview:Ne,facts:Ie,pricing:Ae,highlights:Pt,amenities:Qn,gallery:Ce,iconic:ft,similar:Ur,aboutHeading:kt,aboutDesc:Ot,aboutSub:((Yc=de.subheading)==null?void 0:Yc.trim())||"",aboutImage:de.image||g[1]||g[0],aboutStats:(de.stats||[]).filter(Q=>Q.value||Q.label),faqs:qi,sameDev:jn.length>0,developerLink:H}},[r,a,o]);if(c==="loading")return n.jsxs("div",{className:"pd-loading",children:[n.jsx("span",{className:"pd-spin"})," Loading property…"]});if(c==="missing"||!r||!N)return n.jsx(n.Fragment,{children:n.jsx("div",{className:"pd-loading",children:n.jsxs("div",{children:[n.jsx("h2",{children:"Property not found"}),n.jsx("p",{children:"It may have been removed."}),n.jsx(U,{className:"pd-btn dark",to:"/search",children:"Browse properties"})]})})});const A=C=>E({kind:"enquiry",source:C}),T=(r.floorPlans||[]).filter(Boolean).map((C,g)=>{var R;return{src:C,caption:((R=r.floorPlanCaptions)==null?void 0:R[g])||""}}),D=(r.paymentPlanSteps||[]).filter(C=>C.value||C.label),I=r.brochure?`${r.brochure}${r.brochure.includes("?")?"&":"?"}download=1`:"",$=({className:C,children:g})=>I?n.jsx("a",{className:C,href:I,download:!0,target:"_blank",rel:"noreferrer",children:g}):n.jsx("button",{type:"button",className:C,onClick:()=>A("Brochure request"),children:g}),Z=C=>{const g=document.getElementById(C);g&&window.scrollTo({top:g.getBoundingClientRect().top+window.scrollY-66,behavior:"smooth"})},J=N.aboutHeading.split(/\s+/),ie=[["Property Type",r.propertyTypeDetail||Ut(r).join(" · ")],["About Project",r.towers||r.bhk],["Land Area",r.landArea||(r.towers?r.bhk:"")]].filter(([,C])=>C);return n.jsxs("div",{className:"pd-page",style:qw(r.brandColor),children:[n.jsxs("div",{className:"pd-bar",children:[n.jsxs("div",{className:"pd-wrap pd-bar-inner",children:[n.jsxs("div",{className:"pd-bar-start",children:[r.logo&&!/via\.placeholder\.com|dummyimage\.com/.test(r.logo)&&!f&&n.jsx("span",{className:"pd-bar-logo",children:n.jsx("img",{src:r.logo,alt:r.developer||r.title,onError:()=>x(!0)})}),n.jsx("span",{className:"pd-m-name",children:r.title}),n.jsxs("div",{className:"pd-bar-title",children:[n.jsx("strong",{children:r.title}),n.jsx("span",{children:r.priceRange||r.price})]})]}),n.jsx("nav",{className:"pd-bar-nav",children:jo.filter(([C])=>(C!=="plans"||T.length>0)&&(C!=="payment"||D.length>0)).map(([C,g])=>n.jsx("button",{type:"button",className:M===C?"on":"",onClick:()=>Z(C),children:g},C))}),n.jsxs("div",{className:"pd-bar-end",children:[r.rera!==!1&&r.reraNumber&&n.jsxs("span",{className:"pd-bar-rera",children:[n.jsx("small",{children:"RERA"}),bo(r.reraNumber)]}),n.jsx("button",{type:"button",className:"pd-btn gold sm",onClick:()=>A("Enquire now"),children:"Enquire Now"})]}),n.jsxs("div",{className:"pd-m-actions",children:[n.jsx("a",{className:"pd-m-circle",href:Ju(`Hi, I am interested in ${r.title}. Please share more details.`),target:"_blank",rel:"noreferrer","aria-label":"WhatsApp",children:n.jsx(Ku,{})}),n.jsx("a",{className:"pd-m-circle",href:`tel:${xa}`,"aria-label":"Call",children:n.jsx(W,{n:"phone",size:18})}),n.jsx("button",{type:"button",className:"pd-m-circle",onClick:()=>v(C=>!C),"aria-label":"Sections","aria-expanded":b,children:n.jsx(W,{n:b?"close":"menu",size:20})})]})]}),b&&n.jsxs("nav",{className:"pd-m-menu",children:[jo.filter(([C])=>(C!=="plans"||T.length>0)&&(C!=="payment"||D.length>0)).map(([C,g])=>n.jsx("button",{type:"button",className:M===C?"on":"",onClick:()=>{v(!1),Z(C)},children:g},C)),n.jsx("button",{type:"button",className:"pd-m-menu-cta",onClick:()=>{v(!1),A("Enquire now")},children:"Enquire Now"})]})]}),n.jsxs("section",{className:`pd-hero${r.heroImage?" has-banner":""}${r.heroImageMobile?" has-mbanner":""}`,children:[N.images[0]&&n.jsxs("picture",{children:[r.heroImage&&n.jsx("source",{media:"(min-width: 961px)",srcSet:r.heroImage}),r.heroImageMobile&&n.jsx("source",{media:"(max-width: 960px)",srcSet:r.heroImageMobile}),n.jsx("img",{className:"pd-hero-bg",src:N.images[0],alt:r.title})]}),n.jsx("span",{className:"pd-hero-shade","aria-hidden":"true"}),r.rera!==!1&&r.reraNumber&&n.jsxs("span",{className:"pd-hero-rera",children:[n.jsx("small",{children:"RERA"}),bo(r.reraNumber)]}),n.jsxs("div",{className:"pd-wrap pd-hero-inner",children:[n.jsxs("div",{className:"pd-hero-info",children:[n.jsxs("div",{className:"pd-glass pd-hero-name",children:[n.jsx("span",{className:"pd-hero-eyebrow",children:(r.propertyTypeDetail||Ut(r).join(" · ")||"Residential").toUpperCase()}),Zu[r.category]&&n.jsx("span",{className:"pd-m-pill",children:Zu[r.category]}),n.jsx("h1",{children:r.title}),n.jsx("span",{className:"pd-m-city",children:N.place.city||"Gurugram"}),n.jsxs("p",{children:[n.jsx("i",{className:"pd-hf-pin","aria-hidden":"true",children:n.jsx(W,{n:"pin",size:15})}),r.location]})]}),n.jsxs("div",{className:"pd-glass pd-hero-facts",children:[ie.length>0&&n.jsx("div",{className:"pd-hero-grid",children:ie.map(([C,g])=>n.jsxs("div",{children:[n.jsx("i",{className:"pd-hf-ic","aria-hidden":"true",children:n.jsx(W,{n:Yw[C]||"building",size:22})}),n.jsx("small",{children:C.toUpperCase()}),n.jsx("strong",{children:g})]},C))}),n.jsxs("div",{className:"pd-hero-bottom",children:[n.jsxs("div",{className:"pd-hero-mini",children:[n.jsx("i",{className:"pd-hf-ic","aria-hidden":"true",children:n.jsx(W,{n:"area",size:22})}),n.jsx("small",{children:"AREA"}),n.jsx("strong",{children:r.area||"On request"})]}),n.jsxs("div",{className:"pd-hero-mini",children:[n.jsx("i",{className:"pd-hf-ic","aria-hidden":"true",children:n.jsx(W,{n:"calendar",size:22})}),n.jsx("small",{children:"POSSESSION"}),n.jsx("strong",{children:r.possession||"On request"})]}),n.jsxs("div",{className:"pd-hero-price",children:[n.jsx("i",{className:"pd-hf-ic","aria-hidden":"true",children:n.jsx(W,{n:"rupee",size:22})}),n.jsx("small",{children:"STARTING FROM"}),n.jsxs("strong",{children:[r.price||r.priceRange||"Price on request",r.price||r.priceRange?"*":""]})]})]})]})]}),n.jsxs("div",{className:"pd-hero-card",children:[n.jsx("h2",{children:"Get in Touch with us."}),n.jsx("p",{children:"ENTER YOUR DETAILS BELOW TO PROCEED"}),n.jsx(Zw,{property:r})]})]})]}),n.jsx("section",{id:"overview",className:"pd-section pd-overview",children:n.jsxs("div",{className:"pd-wrap pd-split",children:[n.jsxs("div",{className:"pd-copy",children:[n.jsx(We,{children:"OVERVIEW"}),n.jsxs("h2",{className:"pd-title",children:[n.jsx("span",{children:N.titleA}),N.titleB&&n.jsx("span",{className:"gold",children:N.titleB})]}),n.jsx("p",{className:`pd-desc${h?" open":""}`,children:N.overview}),N.overview.length>260&&n.jsxs("button",{type:"button",className:"pd-readmore",onClick:()=>u(C=>!C),children:[h?"Read Less":"Read More"," ",n.jsx(W,{n:"arrowR",size:16})]}),N.images[0]&&n.jsx("img",{className:"pd-m-ovimg",src:N.images[1]||N.images[0],alt:r.title,loading:"lazy"}),n.jsx("div",{className:"pd-facts",style:{"--pd-facts":Math.max(N.facts.length,2)},children:N.facts.map(C=>n.jsxs("div",{className:"pd-fact",children:[n.jsx("span",{className:"pd-fact-ic",children:n.jsx(W,{n:C.icon,size:20})}),n.jsxs("span",{children:[n.jsx("strong",{children:C.value}),n.jsx("small",{children:C.label})]})]},C.icon+C.value))}),r.rera!==!1&&(r.reraNumber||r.reraQr)&&n.jsxs("div",{className:"pd-rera",children:[r.reraQr&&n.jsx("a",{href:r.reraQr,target:"_blank",rel:"noreferrer",className:"pd-rera-qr",title:"Open RERA QR code",children:n.jsx("img",{src:r.reraQr,alt:`RERA QR code for ${r.title}`,loading:"lazy"})}),n.jsxs("div",{children:[n.jsx("small",{children:"RERA REGISTRATION"}),n.jsx("strong",{children:r.reraNumber?bo(r.reraNumber):"RERA registered"}),n.jsx("span",{children:r.reraQr?"Scan the QR code to verify on the RERA website":"Verify on the state RERA website"})]})]}),n.jsxs("div",{className:"pd-price-line",children:[n.jsx("span",{children:"Starting from"}),n.jsx("strong",{children:r.price||r.priceRange||"Price on request"}),r.rera!==!1&&n.jsx("em",{children:"✓ RERA"})]}),n.jsxs("div",{className:"pd-actions",children:[n.jsxs($,{className:"pd-btn dark",children:[I?"DOWNLOAD BROCHURE":"REQUEST BROCHURE"," ",n.jsx(W,{n:I?"download":"arrowR",size:16})]}),r.videoUrl&&n.jsxs("button",{type:"button",className:"pd-video-btn",onClick:()=>E({kind:"video"}),children:[n.jsx("span",{children:n.jsx(W,{n:"play",size:18})})," WATCH VIDEO"]})]})]}),n.jsx(eh,{images:N.images,tagline:r.tagline||"A New Icon Rises",taglineSub:r.taglineSub||"Luxury living beyond compare"})]})}),n.jsx("section",{id:"pricing",className:"pd-section",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("h2",{className:"pd-m-ptitle",children:[r.title," Price"]}),n.jsxs("div",{className:"pd-head center",children:[n.jsx(We,{center:!0,children:"SPACE & PRICING"}),n.jsxs("h2",{children:[r.title," ",n.jsx("span",{className:"gold",children:"Price"})]}),n.jsx("p",{children:"Unit sizes and prices — talk to our expert for the latest offers and availability."})]}),n.jsx("p",{className:"pd-m-swipe",children:"Swipe to see all columns →"}),n.jsxs("div",{className:"pd-table",children:[n.jsxs("div",{className:"pd-tr head",children:[n.jsx("span",{children:"Unit Type"}),n.jsx("span",{children:"Size"}),n.jsx("span",{children:"Price"}),n.jsx("span",{children:"Payment Plan"}),n.jsx("span",{})]}),N.pricing.map((C,g)=>n.jsxs("div",{className:"pd-tr",children:[n.jsxs("span",{className:"strong",children:[n.jsx(W,{n:"home",size:17})," ",C.type||"—"]}),n.jsx("span",{className:"pd-size",children:Qu(C.size)||"On request"}),n.jsx("span",{className:"gold",children:Qu(C.price)||"On request"}),n.jsx("span",{className:`pd-plan-cell${C.paymentPlan?"":" none"}`,children:C.paymentPlan||"On request"}),n.jsx("span",{children:n.jsx("button",{type:"button",className:"pd-btn outline xs",onClick:()=>A(`Price details: ${C.type}`),children:"Get Details"})})]},g))]}),n.jsx("p",{className:"pd-m-note",children:"* Prices are indicative. Contact builder for exact pricing."}),n.jsxs("button",{type:"button",className:"pd-m-btn",onClick:()=>A("Get in touch"),children:["GET IN TOUCH ",n.jsx(W,{n:"check",size:17})]}),n.jsxs("div",{className:"pd-center-actions",children:[n.jsxs("button",{type:"button",className:"pd-btn dark",onClick:()=>A("Price list request"),children:["GET COMPLETE PRICE LIST ",n.jsx(W,{n:"arrowR",size:16})]}),n.jsxs("a",{className:"pd-call-pill",href:`tel:${xa}`,children:[n.jsx(W,{n:"phone",size:16})," Speak with an expert ",n.jsx("b",{children:vo})]})]})]})}),T.length>0&&n.jsx("section",{id:"plans",className:"pd-section tint",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("div",{className:"pd-head center",children:[n.jsx(We,{center:!0,children:"LAYOUTS"}),n.jsxs("h2",{children:["Floor & ",n.jsx("span",{className:"gold",children:"Site Plan"})]}),r.floorPlanNote&&n.jsx("p",{children:r.floorPlanNote})]}),n.jsx("div",{className:`pd-plans n${Math.min(T.length,4)}`,children:T.map((C,g)=>n.jsxs("button",{type:"button",className:"pd-plan",onClick:()=>E({kind:"plans",index:g}),children:[n.jsxs("span",{className:"pd-plan-img",children:[n.jsx("img",{src:C.src,alt:C.caption||`${r.title} plan ${g+1}`,loading:"lazy"}),n.jsx("i",{children:"View plan"})]}),n.jsx("span",{className:"pd-plan-cap",children:C.caption||`Plan ${g+1}`})]},C.src+g))}),n.jsx("div",{className:"pd-center-actions",children:n.jsxs("button",{type:"button",className:"pd-btn dark",onClick:()=>A("Floor plan request"),children:["GET ALL FLOOR PLANS ",n.jsx(W,{n:"arrowR",size:16})]})})]})}),D.length>0&&(()=>{const C=D.map(P=>parseFloat(String(P.value).replace(/[^\d.]/g,""))),g=C.every(P=>P>0),R=g?C.reduce((P,F)=>P+F,0):0,w=P=>String(P||"").match(/^(.*?)(\s*%)$/);return n.jsx("section",{id:"payment",className:"pd-section",children:n.jsxs("div",{className:"pd-wrap pd-pay2",children:[n.jsxs("div",{className:"pd-pay2-copy",children:[n.jsx(We,{children:"PAYMENT PLAN"}),n.jsxs("h2",{children:["Flexible ",n.jsx("span",{className:"gold",children:"Payment Plan"})]}),n.jsx("p",{children:r.paymentPlanNote||`Book your home at ${r.title} with a small down payment and pay the rest in easy stages. Talk to our expert for the complete schedule.`}),n.jsxs("div",{className:"pd-pay2-sum",children:[n.jsxs("span",{children:[n.jsx("b",{children:D.length})," easy stage",D.length>1?"s":""]}),g&&Math.round(R)===100&&n.jsxs("span",{children:[n.jsx("b",{children:"100%"})," transparent schedule"]})]}),n.jsxs("div",{className:"pd-pay2-actions",children:[n.jsxs("button",{type:"button",className:"pd-btn dark",onClick:()=>A("Payment plan request"),children:["VIEW PAYMENT PLAN ",n.jsx(W,{n:"arrowR",size:16})]}),n.jsxs("a",{className:"pd-call-pill",href:`tel:${xa}`,children:[n.jsx(W,{n:"phone",size:16})," ",n.jsx("b",{children:vo})]})]})]}),n.jsxs("div",{className:"pd-pay2-card",children:[n.jsx("div",{className:"pd-pay2-bar","aria-hidden":"true",children:D.map((P,F)=>n.jsx("span",{style:{flexGrow:g?C[F]:1,"--shade":`${100-F*(55/Math.max(D.length-1,1))}%`},children:P.value},F))}),n.jsx("ol",{className:"pd-pay2-steps",children:D.map((P,F)=>{const _=w(P.value);return n.jsxs("li",{style:{"--shade":`${100-F*(55/Math.max(D.length-1,1))}%`},children:[n.jsx("i",{children:String(F+1).padStart(2,"0")}),n.jsxs("div",{children:[n.jsx("b",{children:P.label||`Stage ${F+1}`}),P.note&&n.jsx("span",{children:P.note})]}),n.jsx("strong",{children:_?n.jsxs(n.Fragment,{children:[_[1],n.jsx("small",{children:"%"})]}):P.value})]},F)})})]})]})})})(),n.jsx("section",{id:"highlights",className:"pd-section tint",children:n.jsxs("div",{className:"pd-wrap pd-split",children:[n.jsxs("div",{className:"pd-copy",children:[n.jsx(We,{children:"EXPLORE FEATURES"}),n.jsx("h2",{className:"pd-h2-line",children:"Project Highlights"}),n.jsx("div",{className:"pd-hl-list",children:N.highlights.map((C,g)=>n.jsxs("div",{className:"pd-hl",children:[n.jsx("span",{className:"pd-hl-ic",children:n.jsx(W,{n:"check",size:18})}),n.jsx("span",{children:C})]},g))})]}),n.jsx(eh,{images:[...N.images].reverse(),tagline:"A New Way of Living",taglineSub:r.taglineSub||"Luxury living beyond compare"})]})}),n.jsx("section",{id:"amenities",className:"pd-section",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("div",{className:"pd-head center",children:[n.jsx(We,{center:!0,children:"LUXURY LIFESTYLE"}),n.jsxs("h2",{children:["World-class ",n.jsx("span",{className:"gold",children:"Amenities"})]}),n.jsx("p",{children:"Curated for luxury, wellness and community living."})]}),n.jsx("div",{className:"pd-amenities",children:N.amenities.map(C=>n.jsxs("div",{className:"pd-amenity",children:[n.jsx("span",{children:n.jsx(Hw,{name:C,size:26})}),n.jsx("strong",{children:C})]},C))})]})}),n.jsx("section",{id:"gallery",className:"pd-section soft",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("div",{className:"pd-head center",children:[n.jsx(We,{center:!0,children:"GALLERY"}),n.jsxs("h2",{className:"serif",children:[r.title," ",n.jsx("span",{className:"gold",children:"Gallery"})]}),n.jsx("p",{children:"A glimpse into a world of unmatched luxury, design and lifestyle."})]}),n.jsx("div",{className:`pd-bento n${Math.min(N.gallery.length,5)}`,children:N.gallery.slice(0,5).map((C,g)=>n.jsxs("button",{type:"button",className:`pd-bento-item i${g}`,onClick:()=>E({kind:"gallery",index:g}),children:[n.jsx("img",{src:C.src,alt:C.caption||`${r.title} photo ${g+1}`,loading:"lazy"}),C.caption&&n.jsxs("span",{className:"pd-cap",children:[C.caption,n.jsx("i",{"aria-hidden":"true"})]})]},C.src+g))}),N.gallery.length>0&&n.jsx("div",{className:"pd-center-actions",children:n.jsxs("button",{type:"button",className:"pd-btn dark",onClick:()=>E({kind:"gallery",index:0}),children:["VIEW FULL GALLERY ",n.jsx(W,{n:"arrowR",size:16})]})})]})}),n.jsx("section",{id:"location",className:"pd-section",children:n.jsxs("div",{className:"pd-wrap pd-loc",children:[n.jsxs("div",{className:"pd-copy",children:[n.jsx(We,{children:"LOCATION"}),n.jsxs("h2",{className:"pd-h2",children:["Prime ",n.jsx("span",{className:"gold",children:"Address"})]}),n.jsxs("p",{className:"pd-desc open",children:[r.title," is located at ",r.location,N.place.locality?`, one of the most sought-after micro-markets in ${N.place.city||"the city"}`:"","."]}),n.jsxs("div",{className:"pd-loc-card",children:[n.jsx("span",{className:"pd-fact-ic",children:n.jsx(W,{n:"pin",size:20})}),n.jsxs("span",{children:[n.jsx("strong",{children:r.location}),n.jsx("small",{children:[N.place.locality,N.place.city].filter(Boolean).join(" · ")})]})]}),n.jsxs("a",{className:"pd-btn outline",href:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${r.title}, ${r.location}`)}`,target:"_blank",rel:"noreferrer",children:["OPEN IN GOOGLE MAPS ",n.jsx(W,{n:"arrowR",size:16})]})]}),n.jsx("div",{className:"pd-map",children:n.jsx("iframe",{title:`${r.title} location map`,src:`https://maps.google.com/maps?q=${encodeURIComponent(r.location||r.title)}&z=14&output=embed`,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"})})]})}),n.jsxs("section",{id:"about",className:"pd-section",children:[n.jsxs("div",{className:"pd-wrap pd-split about",children:[n.jsxs("div",{className:"pd-copy",children:[n.jsx(We,{children:"PROJECT EXCELLENCE"}),n.jsxs("h2",{className:"pd-h2",children:[J[0]," ",n.jsx("span",{className:"gold",children:J.slice(1).join(" ")})]}),N.aboutSub&&n.jsx("div",{className:"pd-about-sub",children:N.aboutSub}),n.jsx("p",{className:"pd-desc open",children:N.aboutDesc}),N.aboutStats.length>0&&n.jsx("div",{className:"pd-stats",children:N.aboutStats.map((C,g)=>n.jsxs("div",{className:"pd-stat",children:[n.jsx("span",{className:"pd-stat-ic",children:n.jsx(W,{n:["chart","key","people","trophy"][g%4],size:22})}),n.jsxs("span",{children:[n.jsx("strong",{children:C.value}),n.jsx("small",{children:C.label})]})]},g))}),n.jsx("div",{className:"pd-features",children:[["award","Quality Construction"],["bulb","Innovative Designs"],["leaf","Sustainable Development"],["people","Customer Centric Approach"]].map(([C,g])=>n.jsxs("div",{className:"pd-feature",children:[n.jsx("span",{children:n.jsx(W,{n:C,size:20})}),g]},g))})]}),n.jsxs("div",{className:"pd-about-visual",children:[n.jsx("img",{src:N.aboutImage,alt:N.aboutHeading,loading:"lazy"}),n.jsx("span",{className:"pd-about-shade","aria-hidden":"true"}),n.jsxs("div",{className:"pd-about-quote",children:[n.jsx("i",{"aria-hidden":"true"}),"SPACES",n.jsx("br",{}),"THAT INSPIRE",n.jsx("br",{}),"A BRIGHTER",n.jsx("br",{}),"TOMORROW"]}),n.jsxs("div",{className:"pd-about-bar",children:[n.jsxs("span",{children:[n.jsx(W,{n:"home",size:18})," Iconic Developments"]}),n.jsxs("span",{children:[n.jsx(W,{n:"leaf",size:18})," Greener Communities"]}),n.jsxs("span",{children:[n.jsx(W,{n:"people",size:18})," A Better Tomorrow"]})]})]})]}),N.iconic.length>0&&n.jsx("div",{className:"pd-iconic",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("div",{className:"pd-iconic-head",children:[n.jsxs("div",{children:[n.jsx(We,{children:N.sameDev?"OUR SIGNATURE DEVELOPMENTS":"MORE PROJECTS"}),n.jsx("h2",{className:"pd-h2",children:N.sameDev?n.jsxs(n.Fragment,{children:["Iconic Projects ",n.jsxs("span",{className:"gold",children:["by ",r.developer]})]}):n.jsxs(n.Fragment,{children:["Explore More ",n.jsx("span",{className:"gold",children:"Projects"})]})})]}),n.jsxs(U,{className:"pd-btn outline sm",to:N.developerLink,children:["VIEW ALL PROJECTS ",n.jsx(W,{n:"arrowR",size:15})]})]}),n.jsx(ev,{items:N.iconic})]})})]}),n.jsx("section",{id:"faqs",className:"pd-section",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsxs("div",{className:"pd-head center",children:[n.jsx(We,{center:!0,children:"CONCIERGE SUPPORT"}),n.jsxs("h2",{children:["Everything You ",n.jsx("span",{className:"gold",children:"Need to Know"})]}),n.jsxs("p",{children:["Get answers to the most common questions about ",r.title,".",n.jsx("br",{}),"Our team is here to help you at every step of your journey."]}),n.jsxs("a",{className:"pd-expert",href:`tel:${xa}`,children:[n.jsx("span",{className:"pd-expert-ic",children:n.jsx(W,{n:"phone",size:20})}),n.jsxs("span",{children:[n.jsx("small",{children:"TALK TO OUR EXPERT"}),n.jsx("strong",{children:vo}),n.jsx("em",{children:"AVAILABLE NOW"})]})]})]}),n.jsxs("div",{className:"pd-faq-grid",children:[n.jsxs("div",{children:[n.jsx("div",{className:"pd-faqs",children:N.faqs.map((C,g)=>n.jsxs("div",{className:`pd-faq${y===g?" open":""}`,children:[n.jsxs("button",{type:"button",onClick:()=>S(y===g?-1:g),"aria-expanded":y===g,children:[n.jsx("span",{className:"pd-faq-no",children:Bi(g+1)}),n.jsx("span",{className:"pd-faq-q",children:C.question}),n.jsx("span",{className:"pd-faq-tog",children:n.jsx(W,{n:y===g?"minus":"plus",size:16,sw:2})})]}),y===g&&C.answer&&n.jsx("p",{children:C.answer})]},g))}),n.jsx("div",{className:"pd-perks",children:[["headset","Dedicated","Relationship Manager"],["doc","Latest Project","Updates"],["calendar","Site Visit","Assistance"],["star","Exclusive Offers","& Pricing Details"]].map(([C,g,R])=>n.jsxs("div",{className:"pd-perk",children:[n.jsx("span",{children:n.jsx(W,{n:C,size:20})}),n.jsxs("small",{children:[g,n.jsx("br",{}),R]})]},g))})]}),n.jsxs("div",{className:"pd-touch",children:[n.jsx(We,{children:"GET IN TOUCH"}),n.jsxs("h3",{children:["Get in Touch with ",n.jsx("span",{className:"gold",children:"Us."})]}),n.jsx("p",{children:"Fill in your details and our team will get back to you shortly."}),n.jsx(th,{property:r,source:"Get in touch",dark:!0})]})]})]})}),N.similar.length>0&&n.jsx("section",{className:"pd-section tint",children:n.jsxs("div",{className:"pd-wrap",children:[n.jsx("div",{className:"pd-iconic-head",children:n.jsxs("div",{children:[n.jsx(We,{children:"EXPLORE MORE"}),n.jsxs("h2",{className:"pd-h2",children:["Similar ",n.jsx("span",{className:"gold",children:"Projects"})]})]})}),n.jsx("div",{className:"pd-similar",children:N.similar.map(C=>n.jsxs(U,{to:He(C),className:"pd-sim",children:[n.jsx("img",{src:C.image,alt:C.title,loading:"lazy"}),n.jsxs("div",{children:[n.jsx("strong",{children:C.title}),n.jsx("span",{className:"gold",children:C.priceRange||C.price}),n.jsxs("small",{children:[n.jsx(W,{n:"pin",size:13})," ",C.location]})]})]},C.id))})]})}),n.jsx(Gc,{context:r.title},r.id),n.jsx("div",{className:"pd-dock",children:n.jsxs("div",{className:"pd-wrap pd-dock-inner",children:[n.jsxs("div",{className:"pd-dock-prop",children:[N.images[0]&&n.jsx("img",{src:N.images[0],alt:""}),n.jsxs("span",{children:[n.jsx("strong",{children:r.title}),n.jsx("small",{children:r.price||r.priceRange?`${r.price||r.priceRange}* Onwards`:"Price on request"})]})]}),n.jsxs("div",{className:"pd-dock-actions",children:[n.jsxs($,{className:"pd-dock-brochure",children:[n.jsx(W,{n:"download",size:20}),n.jsx("span",{children:"Brochure"})]}),n.jsxs("button",{type:"button",className:"pd-dock-enquire",onClick:()=>A("Enquire now"),children:[n.jsx(W,{n:"mail",size:18}),n.jsx("span",{children:"ENQUIRE NOW"})]}),n.jsx("a",{className:"pd-dock-wa",href:Ju(`Hi, I am interested in ${r.title}. Please share more details.`),target:"_blank",rel:"noreferrer","aria-label":"Chat on WhatsApp",children:n.jsx(Ku,{})})]})]})}),n.jsxs(nh,{open:(m==null?void 0:m.kind)==="enquiry",onClose:()=>E(null),dark:!0,children:[n.jsxs("div",{className:"pd-modal-head",children:[n.jsx(We,{children:((L=m==null?void 0:m.source)==null?void 0:L.toUpperCase())||"ENQUIRE"}),n.jsx("h3",{children:r.title}),n.jsx("p",{children:"Share your details and our expert will call you back."})]}),n.jsx(th,{property:r,source:m==null?void 0:m.source,dark:!0},m==null?void 0:m.source)]}),n.jsx(nh,{open:(m==null?void 0:m.kind)==="video",onClose:()=>E(null),wide:!0,children:r.videoUrl&&(()=>{const C=Xw(r.videoUrl);return C.type==="iframe"?n.jsx("div",{className:"pd-video",children:n.jsx("iframe",{src:C.src,title:`${r.title} video`,allow:"autoplay; encrypted-media; fullscreen",allowFullScreen:!0})}):n.jsx("div",{className:"pd-video",children:n.jsx("video",{src:C.src,controls:!0,autoPlay:!0,playsInline:!0})})})()}),(m==null?void 0:m.kind)==="plans"&&n.jsx(rh,{items:T,start:m.index||0,title:`${r.title} — Floor & Site Plan`,onClose:()=>E(null)}),(m==null?void 0:m.kind)==="gallery"&&n.jsx(rh,{items:N.gallery,start:m.index||0,title:r.title,onClose:()=>E(null)})]})}function ev({items:e}){const[t,r]=j.useState(null),i=a=>t==null?void 0:t.scrollBy({left:a*(t.clientWidth*.8),behavior:"smooth"});return n.jsxs("div",{className:"pd-iconic-row-wrap",children:[n.jsx("button",{type:"button",className:"pd-round left",onClick:()=>i(-1),"aria-label":"Previous",children:n.jsx(W,{n:"arrowL",size:18})}),n.jsx("div",{className:"pd-iconic-row",ref:r,children:e.map(a=>n.jsxs(U,{to:He(a),className:"pd-iconic-card",children:[n.jsx("img",{src:a.image,alt:a.title,loading:"lazy"}),n.jsxs("div",{children:[n.jsxs("span",{children:[n.jsx("strong",{children:a.title}),n.jsxs("small",{children:[n.jsx(W,{n:"pin",size:13})," ",Em(a)||Ii(a).locality,", ",Ii(a).city]})]}),n.jsx("em",{children:n.jsx(W,{n:"arrowR",size:16})})]})]},a.id))}),n.jsx("button",{type:"button",className:"pd-round right",onClick:()=>i(1),"aria-label":"Next",children:n.jsx(W,{n:"arrowR",size:18})})]})}function rh({items:e,start:t,title:r,onClose:i}){const[a,s]=j.useState(t),o=e.length;j.useEffect(()=>{const c=h=>{h.key==="Escape"&&i(),h.key==="ArrowRight"&&s(u=>(u+1)%o),h.key==="ArrowLeft"&&s(u=>(u-1+o)%o)};document.addEventListener("keydown",c);const d=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",c),document.body.style.overflow=d}},[o,i]);const l=e[a];return n.jsxs("div",{className:"pd-lightbox",role:"dialog","aria-modal":"true","aria-label":`${r} gallery`,children:[n.jsx("button",{type:"button",className:"pd-lb-x",onClick:i,"aria-label":"Close",children:n.jsx(W,{n:"close",size:22})}),n.jsxs("div",{className:"pd-lb-stage",children:[n.jsx("button",{type:"button",className:"pd-round",onClick:()=>s(c=>(c-1+o)%o),"aria-label":"Previous",children:n.jsx(W,{n:"arrowL",size:20})}),n.jsxs("figure",{children:[n.jsx("img",{src:l.src,alt:l.caption||r}),n.jsxs("figcaption",{children:[n.jsx("span",{children:l.caption||r}),n.jsxs("b",{children:[Bi(a+1)," / ",Bi(o)]})]})]}),n.jsx("button",{type:"button",className:"pd-round",onClick:()=>s(c=>(c+1)%o),"aria-label":"Next",children:n.jsx(W,{n:"arrowR",size:20})})]}),n.jsx("div",{className:"pd-lb-thumbs",children:e.map((c,d)=>n.jsx("button",{type:"button",className:d===a?"on":"",onClick:()=>s(d),children:n.jsx("img",{src:c.src,alt:"",loading:"lazy"})},c.src+d))})]})}function tv(){const{slug:e}=Ir(),t=Tt(),[r,i]=j.useState(null),[a,s]=j.useState([]),[o,l]=j.useState([]),[c,d]=j.useState("loading"),[h,u]=j.useState("All"),[m,E]=j.useState(!1);j.useEffect(()=>{let b=!0;return d("loading"),u("All"),E(!1),window.scrollTo(0,0),Promise.all([q.get(`/builders/${encodeURIComponent(e)}`),q.get("/properties").catch(()=>({data:[]})),q.get("/builders").catch(()=>({data:[]}))]).then(([v,N,A])=>{b&&(i(v.data),s(N.data||[]),l((A.data||[]).filter(T=>T.id!==v.data.id)),d("ok"),v.data.slug&&v.data.slug!==e&&t(fi(v.data),{replace:!0}))}).catch(()=>b&&d("missing")),()=>{b=!1}},[e]);const y=j.useMemo(()=>r?$c(r,a):[],[r,a]),S=j.useMemo(()=>["All",...new Set(y.flatMap(Ut))],[y]),M=h==="All"?y:y.filter(b=>Ut(b).includes(h)),p=[...new Set(y.map(gm).filter(Boolean))];if(j.useEffect(()=>{if(r)return Fr({title:`${r.name} Projects in Chandigarh | Mayadhar Estate`,description:r.subtext||`Explore ${y.length||""} ${r.name} projects on Mayadhar Estate — prices, floor plans, amenities and RERA details.`.replace(/\s+/g," "),image:Pl(r),url:window.location.origin+fi(r)})},[r,y.length]),c==="loading")return n.jsxs(n.Fragment,{children:[n.jsx(Xe,{}),n.jsxs("div",{className:"dv-state",children:[n.jsx("span",{className:"dv-spin"})," Loading developer…"]})]});if(!r)return n.jsxs(n.Fragment,{children:[n.jsx(Xe,{}),n.jsx("div",{className:"dv-state",children:n.jsxs("div",{children:[n.jsx("h1",{children:"Developer not found"}),n.jsx("p",{children:"It may have been removed."}),n.jsx(U,{to:"/",className:"dv-btn",children:"Back to home"})]})}),n.jsx(ht,{})]});const f=Pl(r),x=r.count||parseInt(r.projects,10)||0;return n.jsxs("div",{className:"dv-page",children:[n.jsx(Xe,{}),n.jsx("section",{className:"dv-hero",children:n.jsxs("div",{className:"dv-wrap",children:[n.jsxs("nav",{className:"dv-crumbs",children:[n.jsx(U,{to:"/",children:"Home"}),n.jsx("span",{children:"›"}),n.jsx(U,{to:"/#developers",children:"Developers"}),n.jsx("span",{children:"›"}),r.name]}),n.jsxs("div",{className:"dv-hero-inner",children:[n.jsx("div",{className:"dv-logo",children:f&&!m?n.jsx("img",{src:f,alt:`${r.name} logo`,onError:()=>E(!0)}):n.jsx("span",{children:fm(r.name)})}),n.jsxs("div",{className:"dv-intro",children:[n.jsx("span",{className:"dv-eyebrow",children:"PROPERTY DEVELOPER"}),n.jsx("h1",{children:r.name}),r.subtext&&n.jsx("p",{className:"dv-tag",children:r.subtext}),n.jsxs("div",{className:"dv-stats",children:[x>0&&n.jsxs("div",{children:[n.jsx("b",{children:x}),n.jsx("small",{children:"Total projects"})]}),n.jsxs("div",{children:[n.jsx("b",{children:y.length}),n.jsx("small",{children:"On Mayadhar Estate"})]}),p.length>0&&n.jsxs("div",{children:[n.jsx("b",{children:p.length}),n.jsx("small",{children:p.length===1?"City":"Cities"})]}),r.established&&n.jsxs("div",{children:[n.jsx("b",{children:r.established}),n.jsx("small",{children:"Established"})]})]})]})]}),r.description&&n.jsx("p",{className:"dv-about",children:r.description}),r.website&&/^https?:\/\//.test(r.website)&&n.jsx("a",{className:"dv-site",href:r.website,target:"_blank",rel:"noopener noreferrer",children:"Official website ↗"})]})}),n.jsx("section",{className:"dv-list",children:n.jsxs("div",{className:"dv-wrap",children:[n.jsxs("div",{className:"dv-list-head",children:[n.jsxs("h2",{children:[r.name," ",n.jsx("span",{children:"Projects"})]}),S.length>2&&n.jsx("div",{className:"dv-filters",children:S.map(b=>n.jsxs("button",{type:"button",className:b===h?"on":"",onClick:()=>u(b),children:[b," ",n.jsx("em",{children:b==="All"?y.length:y.filter(v=>Ut(v).includes(b)).length})]},b))})]}),M.length>0?n.jsx("div",{className:"dv-grid",children:M.map(b=>n.jsx(Ty,{p:b},b.id))}):n.jsxs("div",{className:"dv-empty",children:[n.jsxs("strong",{children:["No ",r.name," projects listed yet."]}),n.jsxs("p",{children:["Our experts can still share prices and availability for ",r.name," projects."]}),n.jsx(U,{to:"/contact",className:"dv-btn",children:"Talk to an expert"})]})]})}),o.length>0&&n.jsx("section",{className:"dv-others",children:n.jsxs("div",{className:"dv-wrap",children:[n.jsxs("h2",{children:["Other ",n.jsx("span",{children:"Developers"})]}),n.jsx("div",{className:"dv-chips",children:o.map(b=>n.jsx(U,{to:fi(b),children:b.name},b.id))})]})}),n.jsx(ht,{})]})}const nv=["Apartment","Villa","Builder Floor","Plot","Penthouse","Commercial / Office","Shop / SCO"],rv=["Southern Peripheral Road","Dwarka Expressway","Sohna Road","New Gurugram","Golf Course Road","Golf Course Extension Road","Other"],ih={name:"",phone:"",email:"",type:"",location:"",project:"",config:"",area:"",price:"",message:"",website:""};function iv(){const[e,t]=j.useState(ih),[r,i]=j.useState("idle"),[a,s]=j.useState(""),o=c=>d=>t(h=>({...h,[c]:d.target.value}));j.useEffect(()=>Fr({title:"Sell Your Property in Chandigarh | Mayadhar Estate",description:"List your apartment, villa, plot or commercial property with Mayadhar Estate. Get a free valuation and verified buyers.",url:window.location.origin+"/sell"}),[]);const l=async c=>{var h,u;if(c.preventDefault(),e.name.trim().length<2)return s("Please enter your name");if(!/^\+?[\d\s-]{10,15}$/.test(e.phone.trim()))return s("Please enter a valid 10-digit mobile number");if(!e.type)return s("Please choose the property type");if(!e.location)return s("Please choose the location");s(""),i("sending");const d=[`Property type: ${e.type}`,`Location: ${e.location}`,e.project&&`Project / society: ${e.project}`,e.config&&`Configuration: ${e.config}`,e.area&&`Size: ${e.area}`,e.price&&`Expected price: ${e.price}`,e.message&&`Notes: ${e.message}`].filter(Boolean).join(`
`);try{await q.post("/enquiries",{name:e.name.trim(),phone:e.phone.trim(),email:e.email.trim(),subject:"Sell property",property:`Sell: ${e.type} in ${e.location}${e.project?` (${e.project})`:""}`,message:d,source:"sell",page:"/sell",website:e.website}),i("sent"),t(ih)}catch(m){i("idle"),s(((u=(h=m==null?void 0:m.response)==null?void 0:h.data)==null?void 0:u.error)||"Could not send right now. Please call us instead.")}};return n.jsxs("div",{className:"sl-page",children:[n.jsx(Xe,{}),n.jsx("section",{className:"sl-hero",children:n.jsxs("div",{className:"sl-wrap sl-grid",children:[n.jsxs("div",{className:"sl-copy",children:[n.jsx("span",{className:"sl-eyebrow",children:"SELL WITH MAYADHAR ESTATE"}),n.jsxs("h1",{children:["Sell your property ",n.jsx("span",{children:"faster, at the right price."})]}),n.jsx("p",{children:"Share a few details and our property expert will call you with a free valuation and a plan to reach verified buyers."}),n.jsxs("ul",{className:"sl-points",children:[n.jsxs("li",{children:[n.jsx("b",{children:"1"}),n.jsxs("div",{children:[n.jsx("strong",{children:"Free valuation"}),n.jsx("small",{children:"Based on recent deals in your locality"})]})]}),n.jsxs("li",{children:[n.jsx("b",{children:"2"}),n.jsxs("div",{children:[n.jsx("strong",{children:"Verified buyers"}),n.jsx("small",{children:"Serious, pre-qualified enquiries only"})]})]}),n.jsxs("li",{children:[n.jsx("b",{children:"3"}),n.jsxs("div",{children:[n.jsx("strong",{children:"End-to-end support"}),n.jsx("small",{children:"Paperwork, negotiation and registration"})]})]})]})]}),n.jsx("div",{className:"sl-card",children:r==="sent"?n.jsxs("div",{className:"sl-done",children:[n.jsx("span",{children:"✓"}),n.jsx("h2",{children:"Thank you!"}),n.jsx("p",{children:"Your property details have been sent. Our expert will call you shortly."}),n.jsx("button",{type:"button",onClick:()=>i("idle"),children:"List another property"})]}):n.jsxs("form",{onSubmit:l,noValidate:!0,children:[n.jsx("h2",{children:"List your property"}),n.jsx("p",{className:"sl-sub",children:"Takes less than a minute"}),n.jsxs("div",{className:"sl-fields",children:[n.jsxs("label",{children:["Full name *",n.jsx("input",{value:e.name,onChange:o("name"),placeholder:"Your name",autoComplete:"name"})]}),n.jsxs("label",{children:["Mobile number *",n.jsx("input",{value:e.phone,onChange:o("phone"),placeholder:"10-digit mobile number",inputMode:"tel",autoComplete:"tel"})]}),n.jsxs("label",{className:"full",children:["Email",n.jsx("input",{value:e.email,onChange:o("email"),placeholder:"Optional",inputMode:"email",autoComplete:"email"})]}),n.jsxs("label",{children:["Property type *",n.jsxs("select",{value:e.type,onChange:o("type"),children:[n.jsx("option",{value:"",children:"Select type"}),nv.map(c=>n.jsx("option",{children:c},c))]})]}),n.jsxs("label",{children:["Location *",n.jsxs("select",{value:e.location,onChange:o("location"),children:[n.jsx("option",{value:"",children:"Select location"}),rv.map(c=>n.jsx("option",{children:c},c))]})]}),n.jsxs("label",{className:"full",children:["Project / society name",n.jsx("input",{value:e.project,onChange:o("project"),placeholder:"e.g. DLF The Crest, Sector 54"})]}),n.jsxs("label",{children:["Configuration",n.jsx("input",{value:e.config,onChange:o("config"),placeholder:"e.g. 3 BHK"})]}),n.jsxs("label",{children:["Size",n.jsx("input",{value:e.area,onChange:o("area"),placeholder:"e.g. 1,850 sq.ft."})]}),n.jsxs("label",{className:"full",children:["Expected price",n.jsx("input",{value:e.price,onChange:o("price"),placeholder:"e.g. ₹2.5 Cr"})]}),n.jsxs("label",{className:"full",children:["Anything else?",n.jsx("textarea",{value:e.message,onChange:o("message"),rows:3,placeholder:"Floor, facing, furnishing, possession…"})]}),n.jsx("input",{className:"sl-trap",tabIndex:-1,autoComplete:"off",value:e.website,onChange:o("website"),"aria-hidden":"true"})]}),a&&n.jsx("div",{className:"sl-err",role:"alert",children:a}),n.jsx("button",{type:"submit",className:"sl-submit",disabled:r==="sending",children:r==="sending"?"Sending…":"Get a free valuation →"}),n.jsx("span",{className:"sl-fine",children:"By submitting, you agree to be contacted by Mayadhar Estate about your property."})]})})]})}),n.jsx(ht,{})]})}function av(){const[e,t]=j.useState([]),[r,i]=j.useState(0),[a,s]=j.useState(!0),[o,l]=j.useState(!0),[c,d]=j.useState(!0),h=j.useRef(null);j.useEffect(()=>{q.get("/snaps").then(S=>{t(S.data),d(!1)}).catch(()=>d(!1))},[]),j.useEffect(()=>{h.current&&(a?h.current.play().catch(()=>{}):h.current.pause())},[a,r]),j.useEffect(()=>{const S=M=>{M.key==="ArrowDown"&&E(),M.key==="ArrowUp"&&y(),M.key===" "&&(M.preventDefault(),s(p=>!p))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)});const u=e[r],m=e.length,E=()=>i(S=>(S+1)%m),y=()=>i(S=>(S-1+m)%m);return c?n.jsx("div",{style:{minHeight:"100vh",background:"#0a0a0a",display:"grid",placeItems:"center",color:"#fff"},children:"Loading snaps..."}):u?n.jsxs("div",{style:{minHeight:"100vh",background:"#0a0a0a",color:"#fff",overflow:"hidden"},children:[n.jsxs("div",{style:{height:48,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 16px",borderBottom:"1px solid rgba(255,255,255,.08)",background:"#0a0a0a",position:"sticky",top:0,zIndex:10},children:[n.jsxs(U,{to:"/",style:{display:"flex",alignItems:"center",gap:8,color:"#fff",fontWeight:800,fontSize:14},children:[n.jsx("span",{style:{width:28,height:28,background:"#d8232a",borderRadius:6,display:"grid",placeItems:"center",fontWeight:900,fontSize:12},children:"100"}),"acress.com",n.jsx("span",{style:{fontWeight:400,opacity:.6,fontSize:12,marginLeft:4},children:"/ property-snaps"})]}),n.jsx(U,{to:"/",style:{width:34,height:34,borderRadius:"50%",background:"rgba(255,255,255,.08)",display:"grid",placeItems:"center",border:"1px solid rgba(255,255,255,.12)"},children:n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"2",children:n.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})})]}),n.jsxs("div",{style:{maxWidth:1100,margin:"0 auto",padding:"14px",display:"grid",gridTemplateColumns:"420px 420px",gap:18,justifyContent:"center",alignItems:"start"},className:"snaps-layout",children:[n.jsxs("div",{style:{position:"relative",background:"#000",borderRadius:20,overflow:"hidden",aspectRatio:"9/16",maxHeight:"78vh",border:"1px solid rgba(255,255,255,.08)",boxShadow:"0 20px 60px rgba(0,0,0,.6)"},className:"video-box",children:[n.jsx("video",{ref:h,src:u.videoUrl,poster:u.image||u.thumbnail,muted:o,loop:!0,playsInline:!0,autoPlay:!0,style:{width:"100%",height:"100%",objectFit:"cover"},onClick:()=>s(!a)},u.id),n.jsxs("div",{style:{position:"absolute",top:0,left:0,right:0,padding:12,background:"linear-gradient(to bottom, rgba(0,0,0,.55) 0%, transparent 100%)",display:"flex",alignItems:"center",gap:10},children:[n.jsx("div",{style:{width:32,height:32,borderRadius:"50%",background:"#fff",display:"grid",placeItems:"center",flexShrink:0,border:"2px solid rgba(255,255,255,.9)"},children:n.jsx("span",{style:{fontWeight:900,fontSize:11,color:"#d8232a"},children:"100"})}),n.jsxs("div",{style:{flex:1,minWidth:0},children:[n.jsx("div",{style:{fontWeight:700,fontSize:13,lineHeight:1.1,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:"#fff"},children:u.title}),n.jsx("div",{style:{fontSize:11,opacity:.8,color:"#fff"},children:"Mayadhar Estate"})]}),n.jsx("button",{onClick:()=>l(!o),style:{width:34,height:34,borderRadius:"50%",background:o?"rgba(0,0,0,.5)":"rgba(255,255,255,.9)",border:"1px solid rgba(255,255,255,.2)",display:"grid",placeItems:"center",color:o?"#fff":"#111",cursor:"pointer",backdropFilter:"blur(6px)"},children:o?n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M11 5L6 9H2v6h4l5 4z"}),n.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),n.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"}),n.jsx("line",{x1:"23",y1:"9",x2:"17",y2:"15"}),n.jsx("line",{x1:"17",y1:"9",x2:"23",y2:"15"})]}):n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M11 5L6 9H2v6h4l5 4z"}),n.jsx("path",{d:"M15.54 8.46a5 5 0 0 1 0 7.07"}),n.jsx("path",{d:"M19.07 4.93a10 10 0 0 1 0 14.14"})]})})]}),n.jsxs("div",{style:{position:"absolute",top:"38%",left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[n.jsx("div",{style:{fontSize:10,letterSpacing:1.5,opacity:.9,color:"#fff",fontWeight:600,textShadow:"0 2px 10px rgba(0,0,0,.6)"},children:"WHERE"}),n.jsx("div",{style:{fontSize:22,fontWeight:800,letterSpacing:.5,color:"#fff",textShadow:"0 4px 20px rgba(0,0,0,.7)",marginTop:2,fontFamily:"'Playfair Display', serif"},children:"SPACIOUS LIVING"}),n.jsx("div",{style:{width:40,height:1.5,background:"#fff",margin:"6px auto",opacity:.8}}),n.jsx("div",{style:{fontSize:9,letterSpacing:2,opacity:.85,color:"#fff"},children:u.badge||"LUXURY EDITION"})]}),n.jsxs("div",{style:{position:"absolute",inset:0,display:"grid",placeItems:"center",pointerEvents:"none"},children:[!a&&n.jsx("div",{style:{width:64,height:64,borderRadius:"50%",background:"rgba(0,0,0,.45)",backdropFilter:"blur(8px)",display:"grid",placeItems:"center",border:"1px solid rgba(255,255,255,.2)"},children:n.jsx("svg",{width:"26",height:"26",viewBox:"0 0 24 24",fill:"#fff",children:n.jsx("path",{d:"M8 5.14v14l11-7z"})})}),n.jsx("button",{onClick:()=>s(!a),style:{position:"absolute",inset:0,background:"transparent",border:"none",cursor:"pointer",pointerEvents:"auto"},"aria-label":"play"})]}),n.jsx("button",{onClick:y,style:{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",width:36,height:36,borderRadius:"50%",background:"rgba(0,0,0,.45)",border:"1px solid rgba(255,255,255,.15)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer",backdropFilter:"blur(6px)"},children:n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"2",children:n.jsx("path",{d:"M15 18l-6-6 6-6"})})}),n.jsx("button",{onClick:E,style:{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",width:36,height:36,borderRadius:"50%",background:"rgba(0,0,0,.45)",border:"1px solid rgba(255,255,255,.15)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer",backdropFilter:"blur(6px)"},children:n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"2",children:n.jsx("path",{d:"M9 18l6-6-6-6"})})}),n.jsxs("div",{style:{position:"absolute",bottom:0,left:0,right:0,padding:"10px 12px",background:"linear-gradient(to top, rgba(0,0,0,.75) 0%, rgba(0,0,0,.2) 60%, transparent 100%)"},children:[n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[n.jsx("button",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(255,255,255,.15)",border:"1px solid rgba(255,255,255,.2)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer"},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.7",children:[n.jsx("path",{d:"M19 12H5"}),n.jsx("path",{d:"M12 19l-7-7 7-7"})]})}),n.jsx("button",{onClick:()=>s(!a),style:{width:40,height:40,borderRadius:"50%",background:"rgba(255,255,255,.9)",border:"none",display:"grid",placeItems:"center",cursor:"pointer"},children:a?n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"#111",children:[n.jsx("rect",{x:"6",y:"4",width:"4",height:"16"}),n.jsx("rect",{x:"14",y:"4",width:"4",height:"16"})]}):n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"#111",children:n.jsx("path",{d:"M8 5.14v14l11-7z"})})}),n.jsx("button",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(255,255,255,.15)",border:"1px solid rgba(255,255,255,.2)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer"},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.7",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"M12 5l7 7-7 7"})]})}),n.jsx("div",{style:{marginLeft:"auto",display:"flex",alignItems:"center",gap:8},children:n.jsx("button",{style:{width:28,height:28,borderRadius:"50%",background:"rgba(255,255,255,.15)",display:"grid",placeItems:"center",border:"1px solid rgba(255,255,255,.2)",color:"#fff"},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.6",children:[n.jsx("path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"}),n.jsx("polyline",{points:"16 6 12 2 8 6"}),n.jsx("line",{x1:"12",y1:"2",x2:"12",y2:"15"})]})})})]}),n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[n.jsxs("div",{style:{flex:1,background:"rgba(0,0,0,.35)",border:"1px solid rgba(255,255,255,.12)",borderRadius:12,padding:8,display:"flex",alignItems:"center",gap:8},children:[n.jsx("img",{src:u.thumbnail||u.image,alt:"thumb",style:{width:42,height:32,borderRadius:6,objectFit:"cover",border:"1px solid rgba(255,255,255,.2)"}}),n.jsxs("div",{style:{flex:1,minWidth:0},children:[n.jsxs("div",{style:{fontSize:11,fontWeight:600,lineHeight:1.2,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:["Welcome to a ",u.title.slice(0,28),"..."]}),n.jsxs("div",{style:{fontSize:10,opacity:.7},children:["Where spacious living • ",u.location]})]})]}),n.jsxs("a",{href:`tel:${u.phone.replace(/\s/g,"")}`,style:{background:"#d8232a",color:"#fff",padding:"8px 12px",borderRadius:20,fontWeight:800,fontSize:11,display:"flex",alignItems:"center",gap:6,whiteSpace:"nowrap",textDecoration:"none"},children:[n.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"2",children:n.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5 12.91 19.79 19.79 0 0 1 2.07 4.18 2 2 0 0 1 4.05 2h3a2 2 0 0 1 2 1.72c.12 1.05.4 2.07.82 3.03a2 2 0 0 1-.57 2.1l-1.4 1.4a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.57c.96.42 1.98.7 3.03.82A2 2 0 0 1 22 16.92z"})}),u.phone]})]})]})]}),n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10,maxHeight:"78vh",overflowY:"auto"},className:"scrollbar-hide",children:[n.jsxs("div",{style:{background:"#1a1a1a",border:"1px solid rgba(255,255,255,.08)",borderRadius:16,padding:14,display:"flex",alignItems:"center",justifyContent:"space-between"},children:[n.jsxs("div",{children:[n.jsx("div",{style:{fontSize:10,fontWeight:700,letterSpacing:1,color:"rgba(255,255,255,.5)"},children:"NAVIGATION"}),n.jsxs("div",{style:{fontWeight:800,fontSize:22,marginTop:2},children:[r+1,n.jsxs("span",{style:{opacity:.35,fontWeight:600},children:["/",m]})]})]}),n.jsxs("div",{style:{display:"flex",gap:8},children:[n.jsx("button",{onClick:y,disabled:m<=1,style:{width:44,height:44,borderRadius:12,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.08)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer",opacity:r===0?.6:1},children:n.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.8",children:n.jsx("path",{d:"M18 15l-6-6-6 6"})})}),n.jsx("button",{onClick:E,disabled:m<=1,style:{width:44,height:44,borderRadius:12,background:"#2a2a2a",border:"1px solid rgba(255,255,255,.12)",display:"grid",placeItems:"center",color:"#fff",cursor:"pointer",boxShadow:"0 4px 12px rgba(0,0,0,.2)"},children:n.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"#fff",strokeWidth:"1.8",children:n.jsx("path",{d:"M6 9l6 6 6-6"})})})]})]}),n.jsxs("div",{style:{background:"#f8f9fb",borderRadius:20,padding:16,color:"#111",boxShadow:"0 20px 60px rgba(0,0,0,.25)",border:"1px solid #eef0f3"},children:[n.jsxs("div",{style:{background:"#fef2f2",border:"1px solid #fecaca",borderRadius:12,padding:10,display:"flex",gap:8,alignItems:"flex-start"},children:[n.jsx("span",{style:{color:"#dc2626",marginTop:1},children:"⚡"}),n.jsx("span",{style:{fontSize:12,fontWeight:600,color:"#991b1b",lineHeight:1.4},children:u.demandText})]}),n.jsxs("div",{style:{background:"#fefce8",border:"1px solid #fde68a",borderRadius:12,padding:10,display:"flex",gap:8,alignItems:"center",marginTop:8},children:[n.jsx("span",{style:{width:8,height:8,background:"#22c55e",borderRadius:"50%",display:"inline-block",boxShadow:"0 0 0 4px rgba(34,197,94,.15)"}}),n.jsxs("span",{style:{fontSize:12,fontWeight:700,color:"#92400e"},children:[u.activeBuyers," active buyers viewing this project right now"]})]}),n.jsxs("div",{style:{marginTop:14},children:[n.jsx("div",{style:{fontSize:11,fontWeight:700,letterSpacing:.6,color:"#6b7280"},children:"PROJECT OVERVIEW"}),n.jsx("div",{style:{background:"#f3f4f6",border:"1px solid #e5e7eb",borderRadius:12,padding:12,marginTop:8},children:n.jsxs("div",{style:{fontSize:13,lineHeight:1.5,color:"#374151",fontStyle:"italic"},children:['"',u.description,'"']})})]}),n.jsxs("div",{style:{background:"#f9fafb",border:"1px solid #eef0f3",borderRadius:12,padding:12,display:"flex",gap:10,alignItems:"center",marginTop:10},children:[n.jsx("div",{style:{width:36,height:36,borderRadius:10,background:"#fff",border:"1px solid #eee",display:"grid",placeItems:"center"},children:n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#dc2626",strokeWidth:"1.8",children:[n.jsx("path",{d:"M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"}),n.jsx("circle",{cx:"12",cy:"10",r:"3"})]})}),n.jsxs("div",{children:[n.jsx("div",{style:{fontSize:10,fontWeight:700,letterSpacing:.6,color:"#6b7280"},children:"MICRO-MARKET LOCATION"}),n.jsx("div",{style:{fontWeight:700,fontSize:13,marginTop:1},children:u.microMarket||u.location})]})]}),n.jsxs("div",{style:{background:"#f9fafb",border:"1px solid #eef0f3",borderRadius:12,padding:12,display:"flex",gap:10,alignItems:"center",marginTop:10},children:[n.jsx("div",{style:{width:36,height:36,borderRadius:10,background:"#fff",border:"1px solid #eee",display:"grid",placeItems:"center",color:"#059669"},children:n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#059669",strokeWidth:"1.8",children:[n.jsx("path",{d:"M3 21h18"}),n.jsx("path",{d:"M3 7v14"}),n.jsx("path",{d:"M9 21V7"}),n.jsx("path",{d:"M15 21V7"}),n.jsx("path",{d:"M21 7V21"}),n.jsx("path",{d:"M3 7l9-4 9 4"}),n.jsx("path",{d:"M9 7h6"})]})}),n.jsxs("div",{style:{flex:1},children:[n.jsx("div",{style:{fontSize:10,fontWeight:700,letterSpacing:.6,color:"#6b7280"},children:"INVESTMENT/PRICE"}),n.jsx("div",{style:{fontWeight:700,fontSize:13,marginTop:1},children:u.price})]}),n.jsx("button",{style:{width:32,height:32,borderRadius:10,background:"#fff",border:"1px solid #e5e7eb",display:"grid",placeItems:"center",cursor:"pointer"},children:n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#6b7280",strokeWidth:"1.8",children:[n.jsx("path",{d:"M6 8a6 6 0 0 1 12 0c0 7-6 11-6 11S6 15 6 8z"}),n.jsx("path",{d:"M10 21h4"}),n.jsx("path",{d:"M12 17v4"})]})})]}),n.jsxs("div",{style:{background:"#0f1e2e",borderRadius:14,padding:12,marginTop:12,color:"#fff"},children:[n.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[n.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontWeight:700,fontSize:11,letterSpacing:.4},children:[n.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#38bdf8",strokeWidth:"1.8",children:[n.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),n.jsx("polyline",{points:"9 22 9 12 15 12 15 22"})]}),"INVESTOR MATRIX TOOL"]}),n.jsx("span",{style:{fontSize:10,fontWeight:700,background:"rgba(56,189,248,.15)",color:"#38bdf8",padding:"3px 7px",borderRadius:20,border:"1px solid rgba(56,189,248,.25)"},children:"◉ Verified ROI"})]}),n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12,borderTop:"1px solid rgba(255,255,255,.08)",paddingTop:12},children:[n.jsxs("div",{children:[n.jsx("div",{style:{fontSize:10,opacity:.6},children:"Est. Monthly Rental"}),n.jsx("div",{style:{fontWeight:800,fontSize:13,marginTop:2},children:u.monthlyRental})]}),n.jsxs("div",{style:{textAlign:"right"},children:[n.jsx("div",{style:{fontSize:10,opacity:.6},children:"Annualized ROI Yield"}),n.jsxs("div",{style:{fontWeight:800,fontSize:13,marginTop:2,color:"#22c55e"},children:["~ ",u.roi]})]})]}),n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:12},children:[n.jsx("a",{href:`tel:${u.phone.replace(/\s/g,"")}`,style:{height:36,background:"#d8232a",color:"#fff",borderRadius:10,display:"grid",placeItems:"center",fontWeight:700,fontSize:12,textDecoration:"none"},children:"Call Now"}),n.jsx(U,{to:`/property/${u.id.replace("snap","p")||""}`,style:{height:36,background:"#fff",color:"#111",borderRadius:10,display:"grid",placeItems:"center",fontWeight:700,fontSize:12,textDecoration:"none"},children:"View Details"})]})]}),n.jsx("div",{style:{display:"flex",gap:8,marginTop:12,overflowX:"auto"},className:"scrollbar-hide",children:e.map((S,M)=>n.jsxs("button",{onClick:()=>i(M),style:{flexShrink:0,width:64,height:44,borderRadius:8,overflow:"hidden",border:M===r?"2px solid #d8232a":"1px solid #e5e7eb",opacity:M===r?1:.6,cursor:"pointer",position:"relative",padding:0},children:[n.jsx("img",{src:S.thumbnail||S.image,alt:S.title,style:{width:"100%",height:"100%",objectFit:"cover"}}),M===r&&n.jsx("span",{style:{position:"absolute",inset:0,background:"rgba(216,35,42,.15)",borderRadius:6}})]},S.id))})]}),n.jsxs("div",{style:{textAlign:"center",fontSize:11,opacity:.5,paddingBottom:10},children:["Swipe up/down or use arrow keys • ",m," Snaps • Auto-play • Fully dynamic from Admin"]})]})]}),n.jsx("style",{children:`
        @media(max-width: 960px){
          .snaps-layout{ grid-template-columns: 1fr !important; max-width: 500px !important; }
          .video-box{ max-height: 64vh !important; }
        }
        .scrollbar-hide::-webkit-scrollbar{ display:none; }
        .scrollbar-hide{ -ms-overflow-style:none; scrollbar-width:none; }
      `})]}):n.jsx("div",{style:{minHeight:"100vh",background:"#0a0a0a",display:"grid",placeItems:"center",color:"#fff"},children:"No snaps found. Add via Admin Panel."})}const er="#D4AF37",Zr="#9A7418";function sv(){const[e,t]=j.useState({name:"",phone:"",email:"",subject:"",message:""}),r=c=>{t({...e,[c.target.name]:c.target.value})},[i,a]=j.useState("idle"),[s,o]=j.useState(""),l=async c=>{var d,h;if(c.preventDefault(),i!=="sending"){o(""),a("sending");try{await q.post("/enquiries",{name:e.name.trim(),phone:e.phone.trim(),email:e.email.trim(),subject:e.subject,message:e.message.trim(),source:"contact",page:window.location.pathname}),a("sent"),t({name:"",phone:"",email:"",subject:"",message:""})}catch(u){a("idle"),o(((h=(d=u==null?void 0:u.response)==null?void 0:d.data)==null?void 0:h.error)||"Could not send your message right now. Please call us instead.")}}};return n.jsxs("div",{className:"contact-page",children:[n.jsx(Xe,{}),n.jsxs("section",{className:"contact-hero",children:[n.jsx("div",{className:"contact-hero-overlay"}),n.jsxs("div",{className:"contact-hero-content",children:[n.jsx("span",{className:"contact-eyebrow",children:"GET IN TOUCH"}),n.jsxs("h1",{children:["Let's Find Your",n.jsx("span",{children:" Dream Property"})]}),n.jsx("p",{children:"Have questions about a property or looking for your next investment? Our property experts are here to help."})]})]}),n.jsx("section",{className:"contact-section",children:n.jsxs("div",{className:"contact-container",children:[n.jsxs("div",{className:"contact-info",children:[n.jsx("span",{className:"section-eyebrow",children:"CONTACT US"}),n.jsxs("h2",{children:["We’re Here To",n.jsx("br",{}),n.jsx("span",{children:"Help You"})]}),n.jsx("p",{className:"contact-intro",children:"Whether you're buying, selling or investing in real estate, our team is ready to assist you with expert guidance and personalized property solutions."}),n.jsxs("div",{className:"info-list",children:[n.jsxs("div",{className:"info-item",children:[n.jsx("div",{className:"info-icon",children:n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:n.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.11 5.18 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L9 10.73a16 16 0 0 0 4.27 4.27l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z"})})}),n.jsxs("div",{children:[n.jsx("span",{children:"Call Us"}),n.jsx("a",{href:"tel:9090101401",children:"+91 90 90 101 401"})]})]}),n.jsxs("div",{className:"info-item",children:[n.jsx("div",{className:"info-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]})}),n.jsxs("div",{children:[n.jsx("span",{children:"Email Us"}),vr?n.jsx("a",{href:`mailto:${vr}`,children:vr}):n.jsx("p",{children:"Use the enquiry form"})]})]}),n.jsxs("div",{className:"info-item",children:[n.jsx("div",{className:"info-icon",children:n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[n.jsx("path",{d:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]})}),n.jsxs("div",{children:[n.jsx("span",{children:"Our Office"}),n.jsx("p",{children:wm})]})]})]}),n.jsxs("a",{href:"https://wa.me/919090101401",target:"_blank",rel:"noopener noreferrer",className:"contact-whatsapp",children:[n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:n.jsx("path",{d:"M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.48 0 .13 5.35.13 11.91c0 2.1.55 4.15 1.6 5.96L.03 24l6.27-1.64a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.17-3.43-8.43ZM12.04 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.31c0-5.45 4.44-9.89 9.9-9.89a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.91-9.9 9.91Zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.23 5.12 4.53.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"})}),"Chat With Us On WhatsApp"]})]}),n.jsxs("div",{className:"contact-form-card",children:[n.jsxs("div",{className:"form-heading",children:[n.jsx("span",{children:"SEND US A MESSAGE"}),n.jsxs("h2",{children:["How Can We",n.jsx("strong",{children:" Help You?"})]}),n.jsx("p",{children:"Fill out the form below and our team will get back to you shortly."})]}),n.jsxs("form",{onSubmit:l,children:[n.jsxs("div",{className:"form-grid",children:[n.jsxs("div",{className:"form-group",children:[n.jsx("label",{children:"Your Name"}),n.jsx("input",{type:"text",name:"name",value:e.name,onChange:r,placeholder:"Enter your name",required:!0})]}),n.jsxs("div",{className:"form-group",children:[n.jsx("label",{children:"Phone Number"}),n.jsx("input",{type:"tel",name:"phone",value:e.phone,onChange:r,placeholder:"+91 XXXXX XXXXX",required:!0})]})]}),n.jsxs("div",{className:"form-group",children:[n.jsx("label",{children:"Email Address"}),n.jsx("input",{type:"email",name:"email",value:e.email,onChange:r,placeholder:"Enter your email",required:!0})]}),n.jsxs("div",{className:"form-group",children:[n.jsx("label",{children:"I'm Interested In"}),n.jsxs("select",{name:"subject",value:e.subject,onChange:r,required:!0,children:[n.jsx("option",{value:"",children:"Select an option"}),n.jsx("option",{children:"Buying a Property"}),n.jsx("option",{children:"Selling a Property"}),n.jsx("option",{children:"Property Investment"}),n.jsx("option",{children:"Site Visit"}),n.jsx("option",{children:"General Enquiry"})]})]}),n.jsxs("div",{className:"form-group",children:[n.jsx("label",{children:"Message"}),n.jsx("textarea",{name:"message",value:e.message,onChange:r,placeholder:"Tell us how we can help you...",rows:"5"})]}),i==="sent"&&n.jsx("div",{className:"contact-form-note ok",role:"status",children:"✓ Thank you! Your message has been sent — our property expert will contact you shortly."}),s&&n.jsx("div",{className:"contact-form-note err",role:"alert",children:s}),n.jsxs("button",{type:"submit",className:"submit-btn",disabled:i==="sending",children:[i==="sending"?"Sending…":"Send Message",n.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[n.jsx("path",{d:"M5 12h14"}),n.jsx("path",{d:"m13 6 6 6-6 6"})]})]}),n.jsx("p",{className:"form-note",children:"Your information is completely confidential and will never be shared."})]})]})]})}),n.jsx(ht,{}),n.jsx("style",{children:`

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

          color: ${er};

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
          color: ${er};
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
          color: ${er};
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
          color: ${Zr};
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
          color: ${Zr};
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
          color: ${Zr};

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
          color: ${Zr};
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
          border-color: ${er};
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
          background: ${Zr};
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
          color: ${er};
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

          background: ${er};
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

      `})]})}const K=({children:e,...t})=>n.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...t,children:e}),vt={user:e=>n.jsxs(K,{...e,children:[n.jsx("circle",{cx:"12",cy:"8",r:"4"}),n.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),lock:e=>n.jsxs(K,{...e,children:[n.jsx("rect",{x:"4",y:"10",width:"16",height:"11",rx:"2"}),n.jsx("path",{d:"M8 10V7a4 4 0 0 1 8 0v3"})]}),mail:e=>n.jsxs(K,{...e,children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]}),eye:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"}),n.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),eyeOff:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-2.4 3.3M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"}),n.jsx("path",{d:"M9.9 9.9a3 3 0 0 0 4.2 4.2"}),n.jsx("path",{d:"m3 3 18 18"})]}),shield:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3Z"}),n.jsx("path",{d:"m9 12 2 2 4-4"})]}),alert:e=>n.jsxs(K,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M12 8v5M12 16h.01"})]}),check:e=>n.jsxs(K,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"m8 12 3 3 5-6"})]}),clock:e=>n.jsxs(K,{...e,children:[n.jsx("circle",{cx:"12",cy:"12",r:"9"}),n.jsx("path",{d:"M12 7v5l3 2"})]}),users:e=>n.jsxs(K,{...e,children:[n.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),n.jsx("path",{d:"M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"}),n.jsx("path",{d:"M16 4.6a3.5 3.5 0 0 1 0 6.8M18 13.8c2.1.8 3.5 3 3.5 5.7"})]}),plus:e=>n.jsx(K,{...e,children:n.jsx("path",{d:"M12 5v14M5 12h14"})}),key:e=>n.jsxs(K,{...e,children:[n.jsx("circle",{cx:"8",cy:"15",r:"4"}),n.jsx("path",{d:"m10.8 12.2 8.7-8.7M16 6l3 3M14 8l2 2"})]}),grid:e=>n.jsxs(K,{...e,children:[n.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),n.jsx("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),n.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),n.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})]}),building:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}),n.jsx("path",{d:"M16 9h2a2 2 0 0 1 2 2v10"}),n.jsx("path",{d:"M3 21h18M8 7h4M8 11h4M8 15h4"})]}),film:e=>n.jsxs(K,{...e,children:[n.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"3"}),n.jsx("path",{d:"m10 8.5 5 3.5-5 3.5z"})]}),image:e=>n.jsxs(K,{...e,children:[n.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),n.jsx("circle",{cx:"9",cy:"10",r:"2"}),n.jsx("path",{d:"m21 16-5-5-9 9"})]}),pin:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"}),n.jsx("circle",{cx:"12",cy:"10",r:"2.5"})]}),gift:e=>n.jsxs(K,{...e,children:[n.jsx("rect",{x:"3",y:"8",width:"18",height:"4",rx:"1"}),n.jsx("path",{d:"M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"}),n.jsx("path",{d:"M7.5 8a2.5 2.5 0 1 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 1 1 0 5"})]}),chat:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"}),n.jsx("path",{d:"M8 11h8M8 14.5h5"})]}),logout:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"}),n.jsx("path",{d:"m10 17 5-5-5-5M15 12H4"})]}),external:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M14 4h6v6M20 4l-9 9"}),n.jsx("path",{d:"M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"})]}),refresh:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M20 11a8 8 0 0 0-14.9-3.9L4 8M4 4v4h4"}),n.jsx("path",{d:"M4 13a8 8 0 0 0 14.9 3.9L20 16M20 20v-4h-4"})]}),menu:e=>n.jsx(K,{...e,children:n.jsx("path",{d:"M4 6h16M4 12h16M4 18h16"})}),x:e=>n.jsx(K,{...e,children:n.jsx("path",{d:"M6 6l12 12M18 6 6 18"})}),search:e=>n.jsxs(K,{...e,children:[n.jsx("circle",{cx:"11",cy:"11",r:"7"}),n.jsx("path",{d:"m20 20-3.5-3.5"})]}),arrow:e=>n.jsx(K,{...e,children:n.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})}),phone:e=>n.jsx(K,{...e,children:n.jsx("path",{d:"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"})}),whatsapp:e=>n.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",...e,children:n.jsx("path",{d:"M20.5 3.5A11.8 11.8 0 0 0 12 0C5.5 0 .1 5.3.1 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.6a11.9 11.9 0 0 0 5.7 1.5c6.6 0 11.9-5.4 11.9-11.9 0-3.2-1.2-6.2-3.4-8.5ZM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 1 1 8.3 4.6Zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2l-.9 1.2c-.2.2-.4.2-.7.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.7.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3Z"})}),trash:e=>n.jsx(K,{...e,children:n.jsx("path",{d:"M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"})}),edit:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z"}),n.jsx("path",{d:"m14 6 4 4"})]}),gem:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"M6 3h12l4 6-10 12L2 9z"}),n.jsx("path",{d:"M2 9h20M12 21 8 9l4-6 4 6-4 12"})]}),star:e=>n.jsx(K,{...e,children:n.jsx("path",{d:"m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"})}),trend:e=>n.jsxs(K,{...e,children:[n.jsx("path",{d:"m3 17 6-6 4 4 8-8"}),n.jsx("path",{d:"M15 7h6v6"})]})},ov=(e="")=>{let t=0;return e.length>=8&&t++,e.length>=12&&t++,/[a-z]/.test(e)&&/[A-Z]/.test(e)&&t++,/\d/.test(e)&&/[^a-z0-9]/i.test(e)&&t++,t},Ao=[{label:"Too weak",color:"#ef4444"},{label:"Weak",color:"#f97316"},{label:"Fair",color:"#eab308"},{label:"Good",color:"#84cc16"},{label:"Strong",color:"#22c55e"}];function Qv({value:e}){if(!e)return null;const t=ov(e);return n.jsxs("div",{style:{display:"grid",gap:6},children:[n.jsx("div",{className:"hwa-strength",children:n.jsx("i",{style:{width:`${(t+1)*20}%`,background:Ao[t].color}})}),n.jsxs("span",{className:"hwa-hint",children:["Strength: ",n.jsx("strong",{style:{color:Ao[t].color},children:Ao[t].label})]})]})}function lv({value:e,onChange:t,placeholder:r="••••••••",autoComplete:i="current-password",invalid:a,id:s,autoFocus:o}){const[l,c]=j.useState(!1);return n.jsxs("div",{className:"hwa-input-wrap",children:[n.jsx(vt.lock,{}),n.jsx("input",{id:s,className:`hwa-input${a?" invalid":""}`,type:l?"text":"password",value:e,onChange:d=>t(d.target.value),placeholder:r,autoComplete:i,autoFocus:o,required:!0}),n.jsx("button",{type:"button",className:"hwa-eye",onClick:()=>c(!l),"aria-label":l?"Hide password":"Show password",children:l?n.jsx(vt.eyeOff,{}):n.jsx(vt.eye,{})})]})}const cv=()=>n.jsx("span",{className:"hwa-spinner","aria-hidden":"true"}),ah=({type:e="error",children:t})=>n.jsxs("div",{className:`hwa-alert ${e}`,role:e==="error"?"alert":"status",children:[e==="success"?n.jsx(vt.check,{}):e==="info"?n.jsx(vt.clock,{}):n.jsx(vt.alert,{}),n.jsx("span",{children:t})]}),dv={expired:"Your session expired after 24 hours. Please sign in again.",signedout:"You have been signed out. Please sign in again.",loggedout:"You have signed out successfully."};function uv(){const[e,t]=j.useState({email:"",password:""}),[r,i]=j.useState(""),[a,s]=j.useState(!1),[o]=Oc(),l=Tt();if(j.useEffect(()=>{Nl()||dm()},[]),Nl())return n.jsx(Cr,{to:"/admin/dashboard",replace:!0});const c=dv[o.get("session")],d=async h=>{var m,E;h.preventDefault();const u=e.email.trim().toLowerCase();if(!u||!e.password){i("Enter your email and password");return}if(!wy.test(u)){i("Enter a valid email address");return}s(!0),i("");try{const y=await q.post("/admin/login",{email:u,password:e.password});yy(y.data.token,y.data.admin),l("/admin/dashboard",{replace:!0})}catch(y){i(((E=(m=y.response)==null?void 0:m.data)==null?void 0:E.error)||(y.code==="ECONNABORTED"?"The server took too long to respond. Please try again.":"Could not reach the server. Check your connection and try again.")),t(S=>({...S,password:""}))}finally{s(!1)}};return n.jsxs("div",{className:"hwa hwa-login",children:[n.jsxs("aside",{className:"hwa-login-visual",children:[n.jsx("img",{src:ds,alt:"Mayadhar Estate",className:"hwa-login-logo"}),n.jsxs("div",{className:"hwa-login-copy",children:[n.jsx("span",{className:"hwa-eyebrow",children:"Admin Console"}),n.jsxs("h1",{children:["Manage every listing, lead & ",n.jsx("span",{children:"launch"})," in one place."]}),n.jsx("p",{children:"Update properties, banners, offers and snaps — changes go live on Mayadhar Estate instantly."}),n.jsxs("div",{className:"hwa-login-points",children:[n.jsxs("div",{children:[n.jsx(vt.shield,{})," Secure JWT sessions"]}),n.jsxs("div",{children:[n.jsx(vt.clock,{})," Auto sign-out after 24h"]}),n.jsxs("div",{children:[n.jsx(vt.users,{})," Role-based access"]})]})]})]}),n.jsx("main",{className:"hwa-login-panel",children:n.jsxs("div",{className:"hwa-login-card",children:[n.jsx("img",{src:ds,alt:"Mayadhar Estate",className:"hwa-login-mobile-logo"}),n.jsx("h2",{children:"Welcome back"}),n.jsx("p",{className:"hwa-sub",children:"Sign in to the Mayadhar Estate admin panel"}),c&&!r&&n.jsx(ah,{type:o.get("session")==="loggedout"?"success":"info",children:c}),r&&n.jsx(ah,{children:r}),n.jsxs("form",{onSubmit:d,noValidate:!0,children:[n.jsxs("div",{className:"hwa-field",children:[n.jsx("label",{htmlFor:"hwa-email",children:"Email address"}),n.jsxs("div",{className:"hwa-input-wrap",children:[n.jsx(vt.mail,{}),n.jsx("input",{id:"hwa-email",type:"email",inputMode:"email",className:"hwa-input",value:e.email,onChange:h=>t({...e,email:h.target.value}),placeholder:"you@homwisor.com",autoComplete:"username",autoCapitalize:"none",spellCheck:!1,autoFocus:!0})]})]}),n.jsxs("div",{className:"hwa-field",children:[n.jsx("label",{htmlFor:"hwa-password",children:"Password"}),n.jsx(lv,{id:"hwa-password",value:e.password,onChange:h=>t({...e,password:h}),placeholder:"Enter your password"})]}),n.jsx("button",{type:"submit",className:"hwa-btn hwa-btn-gold",disabled:a,style:{marginTop:8},children:a?n.jsxs(n.Fragment,{children:[n.jsx(cv,{})," Signing in…"]}):"Sign In"})]}),n.jsxs("div",{className:"hwa-login-foot",children:[n.jsx(U,{to:"/",children:"← Back to website"}),n.jsxs("span",{className:"hwa-secure",children:[n.jsx(vt.shield,{})," Authorised staff only"]})]})]})})]})}const Nn="#D4AF37",Jr="#9A7418",sh="#F7F5EF";function hv(){const[e,t]=Oc(),r=e.get("category")||"All",i=u=>t(u==="All"?{}:{category:u},{replace:!0}),[a,s]=j.useState([]),[o,l]=j.useState("loading");j.useEffect(()=>{let u=!0;return q.get("/blogs").then(m=>{u&&(s(m.data||[]),l("ok"))}).catch(()=>u&&l("error")),()=>{u=!1}},[]),j.useEffect(()=>Fr({title:"Real Estate Insights | Mayadhar Estate Blog",description:"Property news, market insights, investment ideas and practical guides for Gurgaon and Delhi NCR.",url:window.location.origin+"/blog"}),[]);const c=j.useMemo(()=>{const u=[...new Set(a.map(m=>m.category).filter(Boolean))];return["All",...Cl.filter(m=>u.includes(m)),...u.filter(m=>!Cl.includes(m))]},[a]),d=a.find(u=>u.featured)||a[0],h=r==="All"?a:a.filter(u=>u.category===r);return n.jsxs("div",{className:"blog-page",children:[n.jsx(Xe,{}),n.jsxs("section",{className:"blog-hero",children:[n.jsx("div",{className:"blog-hero-overlay"}),n.jsxs("div",{className:"blog-container blog-hero-inner",children:[n.jsx("div",{className:"blog-eyebrow",children:"MAYADHAR ESTATE INSIGHTS"}),n.jsxs("h1",{children:["Real Estate ",n.jsx("span",{children:"Insights."})]}),n.jsx("p",{children:"Stay informed with property news, market insights, investment ideas and practical guides for Gurgaon and Delhi NCR."})]})]}),n.jsxs("main",{children:[n.jsx("section",{className:"blog-section blog-featured",children:n.jsxs("div",{className:"blog-container",children:[n.jsxs("div",{className:"blog-section-head",children:[n.jsxs("div",{children:[n.jsx("div",{className:"blog-eyebrow dark",children:"FEATURED INSIGHT"}),n.jsxs("h2",{children:["What’s happening in ",n.jsx("span",{children:"NCR real estate."})]})]}),n.jsxs("a",{href:"#all-articles",className:"blog-view-link",children:["View All Articles ",n.jsx("span",{children:"↗"})]})]}),o==="loading"&&n.jsxs("div",{className:"blog-state",children:[n.jsx("span",{className:"blog-spin"})," Loading articles…"]}),o==="error"&&n.jsx("div",{className:"blog-state",children:"Articles could not be loaded right now. Please refresh the page."}),o==="ok"&&!d&&n.jsx("div",{className:"blog-state",children:"New articles are coming soon."}),d&&n.jsxs("article",{className:"featured-card",children:[n.jsxs(U,{to:an(d),className:"featured-image",children:[n.jsx("img",{src:d.image,alt:d.title}),n.jsx("span",{children:d.category})]}),n.jsxs("div",{className:"featured-content",children:[n.jsx("small",{children:Rl(d.publishedAt)}),n.jsx("h3",{children:d.title}),n.jsx("p",{children:d.excerpt}),n.jsxs(U,{to:an(d),children:["Read Article ",n.jsx("span",{children:"→"})]})]})]})]})}),n.jsx("section",{className:"blog-section blog-all",id:"all-articles",children:n.jsxs("div",{className:"blog-container",children:[n.jsx("div",{className:"blog-section-head compact",children:n.jsxs("div",{children:[n.jsx("div",{className:"blog-eyebrow dark",children:"LATEST ARTICLES"}),n.jsxs("h2",{children:["Explore our ",n.jsx("span",{children:"latest stories."})]})]})}),a.length>0&&n.jsx("div",{className:"category-row",children:c.map(u=>n.jsx("button",{className:r===u?"active":"",onClick:()=>i(u),children:u},u))}),o==="ok"&&a.length>0&&h.length===0&&n.jsxs("div",{className:"blog-state",children:["No articles in “",r,"” yet. ",n.jsx("button",{type:"button",onClick:()=>i("All"),children:"Show all articles"})]}),n.jsx("div",{className:"blog-grid",children:h.map(u=>{const m=u.slug;return n.jsxs("article",{className:"blog-card",children:[n.jsxs(U,{to:an(m),className:"blog-card-image",children:[n.jsx("img",{src:u.image,alt:u.title}),n.jsx("span",{children:u.category})]}),n.jsxs("div",{className:"blog-card-content",children:[n.jsx("small",{children:Rl(u.publishedAt)}),n.jsx("h3",{children:u.title}),n.jsx("p",{children:u.excerpt}),n.jsxs(U,{to:an(m),children:["Read Article ",n.jsx("span",{children:"→"})]})]})]},u.id||u.slug)})})]})}),n.jsx("section",{className:"blog-newsletter",children:n.jsxs("div",{className:"blog-container newsletter-inner",children:[n.jsxs("div",{children:[n.jsx("div",{className:"blog-eyebrow",children:"STAY UPDATED"}),n.jsx("h2",{children:"Get smarter property insights."}),n.jsx("p",{children:"Follow Mayadhar Estate for useful real estate news, property guides and market updates."})]}),n.jsx(U,{to:"/contact/",className:"blog-btn",children:"Talk to an Expert"})]})})]}),n.jsx(ht,{}),n.jsx("style",{children:`
        .blog-state { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 160px; padding: 30px 16px; border: 1px dashed #e2dccb; border-radius: 18px; background: #fff; color: #6b6450; font-size: 14px; font-weight: 600; text-align: center; flex-wrap: wrap; }
        .blog-state button { border: none; background: none; color: ${Jr}; font: inherit; font-weight: 800; cursor: pointer; text-decoration: underline; }
        .blog-spin { width: 20px; height: 20px; border: 2.5px solid #eee4c4; border-top-color: ${Nn}; border-radius: 50%; animation: blog-spin .7s linear infinite; }
        @keyframes blog-spin { to { transform: rotate(360deg); } }
        a.featured-image { display: block; }
        * {
          box-sizing: border-box;
        }

        .blog-page {
          min-height: 100vh;
          background: ${sh};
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
          color: ${Nn};
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.2px;
        }

        .blog-eyebrow.dark {
          color: ${Jr};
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
          color: ${Nn};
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
          border-bottom: 1px solid ${Nn};
          padding-bottom: 6px;
        }

        .blog-view-link span {
          color: ${Jr};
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
          color: ${Nn};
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
          color: ${Jr};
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
          color: ${Jr};
          margin-left: 5px;
        }

        .blog-all {
          background: ${sh};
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
          color: ${Nn};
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
          background: ${Nn};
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
      `})]})}const oh=(e,t)=>`s${t+1}-${String(e||"section").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,50)}`,Cn=(e,t="")=>String(e).split(/(\*\*[^*]+\*\*)/g).map((r,i)=>/^\*\*[^*]+\*\*$/.test(r)?n.jsx("strong",{children:r.slice(2,-2)},t+i):r);function pv(e=""){return String(e).replace(/\r\n/g,`
`).split(/\n\s*\n/).map(t=>{const r=t.split(`
`).map(i=>i.trim()).filter(Boolean);if(!r.length)return null;if(r.every(i=>/^[-•*]\s+/.test(i)))return{type:"ul",items:r.map(i=>i.replace(/^[-•*]\s+/,""))};if(r.every(i=>/^\d+[.)]\s+/.test(i)))return{type:"steps",items:r.map(i=>{const a=i.replace(/^\d+[.)]\s+/,""),s=a.match(/^(.+?)\s+[—–-]\s+(.+)$/);return s?{title:s[1],text:s[2]}:{title:a,text:""}})};if(r.every(i=>i.startsWith(">"))){const i=r.map(s=>s.replace(/^>\s?/,"")).join(" "),a=i.match(/^([A-Za-z][\w\s]{1,24}):\s+(.+)$/);return{type:"note",label:a?a[1]:"Good to know",text:a?a[2]:i}}if(r.length>=2&&r.every(i=>i.includes("|"))){const i=r.filter(a=>!/^\|?\s*:?-{2,}/.test(a)).map(a=>a.replace(/^\||\|$/g,"").split("|").map(s=>s.trim()));return{type:"table",head:i[0],rows:i.slice(1)}}return{type:"p",text:r.join(" ")}}).filter(Boolean)}function fv({text:e}){return pv(e).map((t,r)=>t.type==="ul"?n.jsx("ul",{className:"bd-ul",children:t.items.map((i,a)=>n.jsx("li",{children:Cn(i,a)},a))},r):t.type==="steps"?n.jsx("ol",{className:"bd-steps",children:t.items.map((i,a)=>n.jsxs("li",{children:[n.jsx("span",{className:"bd-step-no",children:a+1}),n.jsxs("div",{children:[n.jsx("strong",{children:Cn(i.title)}),i.text&&n.jsx("p",{children:Cn(i.text)})]})]},a))},r):t.type==="note"?n.jsxs("aside",{className:"bd-note",children:[n.jsx("small",{children:t.label}),n.jsx("p",{children:Cn(t.text)})]},r):t.type==="table"?n.jsx("div",{className:"bd-table-wrap",children:n.jsxs("table",{className:"bd-table",children:[n.jsx("thead",{children:n.jsx("tr",{children:t.head.map((i,a)=>n.jsx("th",{children:Cn(i)},a))})}),n.jsx("tbody",{children:t.rows.map((i,a)=>n.jsx("tr",{children:t.head.map((s,o)=>n.jsx("td",{children:Cn(i[o]||"")},o))},a))})]})},r):n.jsx("p",{children:Cn(t.text)},r))}function mv({title:e}){const[t,r]=j.useState(!1),i=typeof window<"u"?window.location.href:"",a=encodeURIComponent,s=[["WhatsApp",`https://wa.me/?text=${a(`${e} ${i}`)}`],["Facebook",`https://www.facebook.com/sharer/sharer.php?u=${a(i)}`],["LinkedIn",`https://www.linkedin.com/sharing/share-offsite/?url=${a(i)}`],["X",`https://twitter.com/intent/tweet?text=${a(e)}&url=${a(i)}`]],o=async()=>{try{await navigator.clipboard.writeText(i),r(!0),setTimeout(()=>r(!1),1800)}catch{}};return n.jsxs("div",{className:"bd-share",children:[n.jsx("span",{className:"bd-share-label",children:"SHARE"}),s.map(([l,c])=>n.jsx("a",{href:c,target:"_blank",rel:"noopener noreferrer",className:l==="X"?"round":"","aria-label":`Share on ${l}`,children:l},l)),n.jsx("a",{className:"round",href:`mailto:?subject=${a(e)}&body=${a(i)}`,"aria-label":"Share by email",children:n.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[n.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}),n.jsx("path",{d:"m3 7 9 6 9-6"})]})}),n.jsx("button",{type:"button",className:"round",onClick:o,"aria-label":"Copy link",title:t?"Link copied":"Copy link",children:t?n.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:n.jsx("path",{d:"m5 12 5 5 9-10"})}):n.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[n.jsx("path",{d:"M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"}),n.jsx("path",{d:"M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"})]})})]})}function gv({post:e}){const[t,r]=j.useState({name:"",phone:""}),[i,a]=j.useState("idle"),[s,o]=j.useState(""),l=async c=>{if(c.preventDefault(),t.name.trim().length<2)return o("Please enter your name");if(!/^\+?[\d\s-]{10,15}$/.test(t.phone.trim()))return o("Please enter a valid 10-digit mobile number");o(""),a("sending");try{await q.post("/enquiries",{name:t.name.trim(),phone:t.phone.trim(),email:"",property:`Blog: ${e.title}`,message:"Call back request from a blog article",source:"blog",page:window.location.pathname}),a("sent")}catch{a("idle"),o("Could not send right now. Please try again.")}};return n.jsxs("div",{className:"bd-advisor",children:[n.jsx("small",{children:"TALK TO AN ADVISOR"}),n.jsx("h3",{children:"Planning your next property?"}),n.jsx("p",{children:"Leave your number and a Mayadhar Estate advisor will call you back with current prices and floor plans."}),i==="sent"?n.jsxs("div",{className:"bd-advisor-done",children:["✓ Thank you, ",t.name.split(" ")[0],"! We'll call you shortly."]}):n.jsxs("form",{onSubmit:l,noValidate:!0,children:[n.jsxs("label",{children:["Full name",n.jsx("input",{value:t.name,onChange:c=>r({...t,name:c.target.value}),placeholder:"Your name",autoComplete:"name"})]}),n.jsxs("label",{children:["Mobile number",n.jsx("input",{value:t.phone,onChange:c=>r({...t,phone:c.target.value}),placeholder:"10-digit mobile number",inputMode:"tel",autoComplete:"tel"})]}),s&&n.jsx("div",{className:"bd-advisor-err",children:s}),n.jsx("button",{type:"submit",disabled:i==="sending",children:i==="sending"?"Sending…":"Request a call back"}),n.jsx("span",{className:"bd-advisor-fine",children:"By submitting, you agree to be contacted by Mayadhar Estate about this enquiry."})]})]})}function xv(){var x,b;const{slug:e}=Ir(),t=Tt(),[r,i]=j.useState(null),[a,s]=j.useState([]),[o,l]=j.useState("loading"),[c,d]=j.useState(""),[h,u]=j.useState(!1);j.useEffect(()=>{if(r&&r.slug===e)return;let v=!0;return l("loading"),u(!1),window.scrollTo(0,0),q.get(`/blogs/${encodeURIComponent(e)}`).then(N=>{var A;v&&(i(N.data),l("ok"),(A=N.data)!=null&&A.slug&&N.data.slug!==e&&t(an(N.data),{replace:!0}))}).catch(()=>v&&l("missing")),q.get("/blogs").then(N=>v&&s(N.data||[])).catch(()=>{}),()=>{v=!1}},[e]),j.useEffect(()=>{var v,N;if(r)return Fr({title:((v=r.seoTitle)==null?void 0:v.trim())||`${r.title} | Mayadhar Estate`,description:((N=r.seoDescription)==null?void 0:N.trim())||r.excerpt||"",image:r.image,url:window.location.origin+an(r),type:"article"})},[r]);const m=j.useMemo(()=>{if(!(r!=null&&r.body))return null;const N=new DOMParser().parseFromString(`<div>${r.body}</div>`,"text/html").body.firstElementChild,A=[...N.querySelectorAll("h2")].filter(T=>T.textContent.trim());return A.forEach((T,D)=>{T.id=oh(T.textContent.trim(),D)}),N.querySelectorAll("img").forEach(T=>T.setAttribute("loading","lazy")),N.querySelectorAll("span.ql-ui, span:empty").forEach(T=>T.remove()),{html:N.innerHTML,toc:A.map(T=>({heading:T.textContent.trim(),anchor:T.id}))}},[r]),E=j.useMemo(()=>(r!=null&&r.body?[]:(r==null?void 0:r.content)||[]).map((v,N)=>({...v,anchor:oh(v.heading,N)})),[r]),y=m?m.toc:E.filter(v=>v.heading);if(j.useEffect(()=>{if(o!=="ok")return;const v=new IntersectionObserver(N=>N.forEach(A=>A.isIntersecting&&d(A.target.id)),{rootMargin:"-30% 0px -60% 0px"});return y.forEach(N=>{const A=document.getElementById(N.anchor);A&&v.observe(A)}),()=>v.disconnect()},[o,y]),o==="loading")return n.jsxs("div",{className:"bd-page",children:[n.jsx(Xe,{}),n.jsxs("main",{className:"bd-state",children:[n.jsx("span",{className:"bd-spin"})," Loading article…"]})]});if(!r)return n.jsxs("div",{className:"bd-page",children:[n.jsx(Xe,{}),n.jsx("main",{className:"bd-state",children:n.jsxs("div",{children:[n.jsx("span",{className:"bd-pill",children:"MAYADHAR ESTATE INSIGHTS"}),n.jsx("h1",{children:"Page Not Found"}),n.jsx("p",{children:"The page you are looking for does not exist or may have been moved."}),n.jsx(U,{to:"/blog",className:"bd-back",children:"← Back to Blog"})]})}),n.jsx(ht,{})]});const S=a.filter(v=>v.slug!==r.slug),M=[...S.filter(v=>v.category===r.category),...S.filter(v=>v.category!==r.category)].slice(0,3),p=r.author||"Mayadhar Estate Insights",f=(v,N)=>{v.preventDefault(),u(!1);const A=document.getElementById(N);A&&window.scrollTo({top:A.getBoundingClientRect().top+window.scrollY-96,behavior:"smooth"})};return n.jsxs("div",{className:"bd-page",children:[n.jsx(Xe,{}),n.jsxs("main",{className:"bd-wrap",children:[n.jsxs("header",{className:"bd-head",children:[n.jsx(U,{to:`/blog?category=${encodeURIComponent(r.category||"")}`,className:"bd-pill",children:(r.category||"Insights").toUpperCase()}),n.jsx("h1",{children:r.title}),r.excerpt&&n.jsx("p",{className:"bd-dek",children:r.excerpt})]}),n.jsxs("div",{className:"bd-byline",children:[n.jsxs("div",{className:"bd-author",children:[n.jsx("span",{className:"bd-avatar",children:((x=p.trim()[0])==null?void 0:x.toUpperCase())||"H"}),n.jsxs("div",{children:[n.jsxs("span",{children:["By ",n.jsx("strong",{children:p})]}),n.jsxs("small",{children:[Rl(r.publishedAt).replace(/^(\w)(\w+)/,(v,N,A)=>N+A.toLowerCase()),n.jsx("i",{children:"•"}),Ay(r)," min read"]})]})]}),n.jsx(mv,{title:r.title})]}),y.length>1&&n.jsxs("nav",{className:`bd-toc bd-toc-mobile${h?" open":""}`,"aria-label":"In this guide",children:[n.jsxs("button",{type:"button",className:"bd-toc-toggle","aria-expanded":h,onClick:()=>u(v=>!v),children:[n.jsx("span",{children:"IN THIS GUIDE"}),n.jsx("span",{className:"bd-toc-chevron","aria-hidden":"true",children:"⌄"})]}),n.jsx("ol",{children:y.map((v,N)=>n.jsx("li",{className:c===v.anchor?"on":"",children:n.jsxs("a",{href:`#${v.anchor}`,onClick:A=>f(A,v.anchor),children:[n.jsx("b",{children:N+1}),v.heading]})},v.anchor))})]}),r.image&&n.jsx("figure",{className:"bd-banner",children:n.jsx("img",{src:r.image,alt:r.title})}),n.jsxs("div",{className:"bd-layout",children:[n.jsxs("article",{className:"bd-article",children:[m&&n.jsx("div",{className:"bd-body",dangerouslySetInnerHTML:{__html:m.html}}),E.map((v,N)=>n.jsxs("section",{id:v.anchor,className:"bd-section",children:[v.heading&&n.jsx("h2",{children:v.heading}),n.jsx("div",{className:N===0?"bd-text bd-lead":"bd-text",children:n.jsx(fv,{text:v.text})}),v.image&&n.jsx("figure",{className:"bd-figure",children:n.jsx("img",{src:v.image,alt:v.heading||r.title,loading:"lazy"})})]},v.anchor)),((b=r.tags)==null?void 0:b.length)>0&&n.jsx("div",{className:"bd-tags",children:r.tags.map(v=>n.jsxs("span",{children:["#",v]},v))}),n.jsx("p",{className:"bd-fine",children:"*Prices and details are as advertised and subject to change. Confirm current prices, plans and approvals with the developer before you book."})]}),n.jsxs("aside",{className:"bd-side",children:[y.length>1&&n.jsxs("nav",{className:`bd-toc bd-toc-desktop${h?" open":""}`,"aria-label":"In this guide",children:[n.jsxs("button",{type:"button",className:"bd-toc-toggle","aria-expanded":h,onClick:()=>u(v=>!v),children:[n.jsx("span",{children:"IN THIS GUIDE"}),n.jsx("span",{className:"bd-toc-chevron","aria-hidden":"true",children:"⌄"})]}),n.jsx("ol",{children:y.map((v,N)=>n.jsx("li",{className:c===v.anchor?"on":"",children:n.jsxs("a",{href:`#${v.anchor}`,onClick:A=>f(A,v.anchor),children:[n.jsx("b",{children:N+1}),v.heading]})},v.anchor))})]}),n.jsx(gv,{post:r})]})]}),M.length>0&&n.jsxs("section",{className:"bd-more",children:[n.jsxs("div",{className:"bd-more-head",children:[n.jsx("h2",{children:"Keep reading"}),n.jsxs(U,{to:"/blog",children:["All articles ",n.jsx("span",{children:"→"})]})]}),n.jsx("div",{className:"bd-more-grid",children:M.map(v=>n.jsxs(U,{to:an(v),className:"bd-card",children:[n.jsx("span",{className:"bd-card-img",children:n.jsx("img",{src:v.image,alt:"",loading:"lazy"})}),n.jsx("small",{children:(v.category||"").toUpperCase()}),n.jsx("strong",{children:v.title})]},v.id||v.slug))})]})]}),n.jsx(ht,{})]})}function yv(){const{slug:e}=Ir(),[t,r]=j.useState({slug:null,page:null});return j.useEffect(()=>{let i=!0;return vw(e).then(a=>i&&r({slug:e,page:a})),()=>{i=!1}},[e]),t.slug!==e?n.jsx("div",{style:{minHeight:"100vh"}}):t.page?n.jsx(km,{seoPage:t.page},e):n.jsx(xv,{})}const ya="#D4AF37",ko="#9A7418",Eo="#F7F5EF";function wv(){return n.jsxs("div",{className:"privacy-page",children:[n.jsx(Xe,{}),n.jsxs("section",{className:"privacy-hero",children:[n.jsx("div",{className:"privacy-hero-overlay"}),n.jsxs("div",{className:"privacy-hero-content",children:[n.jsx("span",{className:"privacy-eyebrow",children:"MAYADHAR ESTATE CONSULTANTS PVT. LTD."}),n.jsxs("h1",{children:["Privacy ",n.jsx("span",{children:"Policy."})]}),n.jsx("p",{children:"Your privacy matters to us. Learn how Mayadhar Estate collects, uses, protects and manages information when you interact with our website and real estate services."})]})]}),n.jsx("main",{className:"privacy-main",children:n.jsxs("div",{className:"privacy-layout",children:[n.jsx("aside",{className:"privacy-sidebar",children:n.jsxs("div",{className:"privacy-sidebar-card",children:[n.jsx("span",{children:"ON THIS PAGE"}),n.jsx("a",{href:"#introduction",children:"Introduction"}),n.jsx("a",{href:"#information",children:"Information We Collect"}),n.jsx("a",{href:"#use",children:"How We Use Information"}),n.jsx("a",{href:"#sharing",children:"Information Sharing"}),n.jsx("a",{href:"#cookies",children:"Cookies & Tracking"}),n.jsx("a",{href:"#security",children:"Data Security"}),n.jsx("a",{href:"#rights",children:"Your Rights"}),n.jsx("a",{href:"#third-party",children:"Third-Party Links"}),n.jsx("a",{href:"#children",children:"Children's Privacy"}),n.jsx("a",{href:"#changes",children:"Policy Changes"}),n.jsx("a",{href:"#contact",children:"Contact Us"})]})}),n.jsxs("article",{className:"privacy-content",children:[n.jsxs("div",{className:"policy-intro",id:"introduction",children:[n.jsx("span",{className:"section-label",children:"PRIVACY & DATA"}),n.jsx("h2",{children:"Privacy Policy"}),n.jsx("p",{className:"updated",children:"Last updated: September 24, 2026"}),n.jsx("p",{children:'Mayadhar Estate Pvt. Ltd. ("Mayadhar Estate", "we", "us", or "our") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how information may be collected, used, stored and disclosed when you visit our website, submit an enquiry, request a property consultation, or otherwise interact with our services.'})]}),n.jsxs("section",{id:"information",children:[n.jsx("h3",{children:"1. Information We Collect"}),n.jsx("p",{children:"Depending on how you interact with Mayadhar Estate, we may collect information that you voluntarily provide, including your name, phone number, email address, property requirements, location preferences, budget information and messages or enquiries submitted through our forms."}),n.jsx("p",{children:"We may also receive basic technical information such as browser type, device information, IP address, referring pages, pages visited and general website usage information."})]}),n.jsxs("section",{id:"use",children:[n.jsx("h3",{children:"2. How We Use Your Information"}),n.jsx("p",{children:"We may use the information we collect to:"}),n.jsxs("ul",{children:[n.jsx("li",{children:"Respond to property enquiries and requests."}),n.jsx("li",{children:"Provide property recommendations and consultation."}),n.jsx("li",{children:"Arrange site visits, callbacks or other requested services."}),n.jsx("li",{children:"Communicate with you about properties, services and enquiries."}),n.jsx("li",{children:"Improve our website, services and customer experience."}),n.jsx("li",{children:"Maintain website security and prevent misuse or fraud."}),n.jsx("li",{children:"Comply with applicable legal and regulatory requirements."})]})]}),n.jsxs("section",{id:"sharing",children:[n.jsx("h3",{children:"3. Information Sharing & Disclosure"}),n.jsx("p",{children:"Mayadhar Estate does not sell personal information as a business practice. Information may be shared when reasonably required to provide a service you have requested, operate our website, work with relevant service providers, protect our legal interests, or comply with applicable law."}),n.jsx("p",{children:"Where a property enquiry requires communication with a developer, property owner, service provider or other relevant party, we may share the information necessary to respond to that enquiry."})]}),n.jsxs("section",{id:"cookies",children:[n.jsx("h3",{children:"4. Cookies & Tracking Technologies"}),n.jsx("p",{children:"Our website may use cookies and similar technologies to remember preferences, understand website usage, measure performance and improve the user experience."}),n.jsx("p",{children:"You can control or disable cookies through your browser settings. Some website functionality may be affected when cookies are disabled."})]}),n.jsxs("section",{id:"security",children:[n.jsx("h3",{children:"5. Data Security"}),n.jsx("p",{children:"We take reasonable administrative, technical and organizational measures to protect personal information from unauthorized access, misuse, alteration or disclosure."}),n.jsx("p",{children:"However, no method of transmission or electronic storage can be guaranteed to be completely secure. You should therefore avoid sending highly sensitive information through ordinary website forms unless specifically requested through a secure channel."})]}),n.jsxs("section",{id:"rights",children:[n.jsx("h3",{children:"6. Your Privacy Rights"}),n.jsx("p",{children:"Subject to applicable law, you may request access to, correction of, or deletion of personal information that we hold about you. You may also ask us to stop or limit certain communications."}),n.jsx("p",{children:"To make a privacy-related request, contact us using the details provided below. We may need to verify your identity before completing a request."})]}),n.jsxs("section",{id:"third-party",children:[n.jsx("h3",{children:"7. Third-Party Websites & Services"}),n.jsx("p",{children:"Our website may contain links to third-party websites, platforms or services. Those third parties operate under their own privacy policies and terms. Mayadhar Estate is not responsible for the privacy practices or content of external websites."})]}),n.jsxs("section",{id:"children",children:[n.jsx("h3",{children:"8. Children's Privacy"}),n.jsx("p",{children:"Our services are intended for adults and property-related users. We do not knowingly request personal information from children for the purpose of providing real estate services."})]}),n.jsxs("section",{id:"retention",children:[n.jsx("h3",{children:"9. Data Retention"}),n.jsx("p",{children:"We retain personal information for as long as reasonably necessary for the purposes described in this policy, to provide requested services, maintain business records, resolve disputes and meet applicable legal obligations."})]}),n.jsxs("section",{id:"changes",children:[n.jsx("h3",{children:"10. Changes to This Privacy Policy"}),n.jsx("p",{children:'We may update this Privacy Policy from time to time to reflect changes to our services, website, legal requirements or privacy practices. The updated version will be published on this page with a revised "Last updated" date.'})]}),n.jsxs("section",{id:"contact",className:"privacy-contact-box",children:[n.jsx("span",{className:"section-label",children:"CONTACT US"}),n.jsx("h3",{children:"Questions about your privacy?"}),n.jsx("p",{children:"If you have questions, requests or concerns regarding this Privacy Policy or the way your information is handled, please contact Mayadhar Estate."}),n.jsxs("div",{className:"privacy-contact-grid",children:[n.jsxs("a",{href:"mailto:info@homwisor.com",children:[n.jsx("small",{children:"EMAIL"}),"info@homwisor.com"]}),n.jsxs("a",{href:"tel:8500900100",children:[n.jsx("small",{children:"PHONE"}),"+91 8500 900 100"]}),n.jsxs("div",{children:[n.jsx("small",{children:"OFFICE"}),"Gurugram, Haryana, India"]})]})]}),n.jsxs("div",{className:"privacy-note",children:[n.jsx("strong",{children:"Important:"})," This page is a website privacy policy template for Mayadhar Estate and should be reviewed and finalized according to the company's actual data practices, third-party tools, consent mechanisms and applicable laws."]})]})]})}),n.jsx(ht,{}),n.jsx("style",{children:`
        * {
          box-sizing: border-box;
        }

        .privacy-page {
          min-height: 100vh;
          background: ${Eo};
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
          color: ${ya};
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
          color: ${ya};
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
          background: ${Eo};
        }

        .privacy-sidebar-card > span {
          display: block;
          margin-bottom: 15px;
          color: ${ko};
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
          color: ${ko};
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
          background: ${Eo};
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
          border-color: ${ya};
        }

        .privacy-contact-grid small {
          display: block;
          margin-bottom: 5px;
          color: ${ko};
          font-size: 8px;
          font-weight: 900;
          letter-spacing: 1.3px;
        }

        .privacy-note {
          margin-top: 20px;
          padding: 15px 17px;
          border-left: 3px solid ${ya};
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
      `})]})}const wa="#D4AF37",va="#9A7418",So="#F7F5EF";function vv(){return n.jsxs("div",{className:"terms-page",children:[n.jsx(Xe,{}),n.jsxs("section",{className:"terms-hero",children:[n.jsx("div",{className:"terms-hero-overlay"}),n.jsxs("div",{className:"terms-hero-content",children:[n.jsx("span",{className:"terms-eyebrow",children:"MAYADHAR ESTATE CONSULTANTS PVT. LTD."}),n.jsxs("h1",{children:["Terms & ",n.jsx("span",{children:"Conditions."})]}),n.jsx("p",{children:"Please read these terms carefully before using the Mayadhar Estate website, property listings, enquiry services and real estate consultation services."})]})]}),n.jsx("main",{className:"terms-main",children:n.jsxs("div",{className:"terms-layout",children:[n.jsx("aside",{className:"terms-sidebar",children:n.jsxs("div",{className:"terms-sidebar-card",children:[n.jsx("span",{children:"ON THIS PAGE"}),n.jsx("a",{href:"#acceptance",children:"Acceptance of Terms"}),n.jsx("a",{href:"#about",children:"About Mayadhar Estate"}),n.jsx("a",{href:"#use",children:"Use of Website"}),n.jsx("a",{href:"#listings",children:"Property Listings"}),n.jsx("a",{href:"#enquiries",children:"Enquiries & Communication"}),n.jsx("a",{href:"#accuracy",children:"Information Accuracy"}),n.jsx("a",{href:"#transactions",children:"Property Transactions"}),n.jsx("a",{href:"#intellectual",children:"Intellectual Property"}),n.jsx("a",{href:"#third-party",children:"Third-Party Services"}),n.jsx("a",{href:"#liability",children:"Limitation of Liability"}),n.jsx("a",{href:"#privacy",children:"Privacy"}),n.jsx("a",{href:"#changes",children:"Changes to Terms"}),n.jsx("a",{href:"#contact",children:"Contact Us"})]})}),n.jsxs("article",{className:"terms-content",children:[n.jsxs("div",{className:"terms-intro",id:"acceptance",children:[n.jsx("span",{className:"section-label",children:"LEGAL INFORMATION"}),n.jsx("h2",{children:"Terms & Conditions"}),n.jsx("p",{className:"updated",children:"Last updated: September 24, 2026"}),n.jsx("p",{children:'These Terms and Conditions ("Terms") govern your access to and use of the Mayadhar Estate website and related services operated by Mayadhar Estate Private Limited ("Mayadhar Estate", "we", "us", or "our").'}),n.jsx("p",{children:"By accessing or using this website, submitting an enquiry, requesting a property consultation, contacting our team, or otherwise using our services, you acknowledge that you have read and understood these Terms and agree to be bound by them."})]}),n.jsxs("section",{id:"about",children:[n.jsx("h3",{children:"1. About Mayadhar Estate"}),n.jsx("p",{children:"Mayadhar Estate is a Gurugram-based real estate platform and agency that helps property buyers, sellers, tenants and landlords connect and transact with greater confidence. Our services include property search and listings, buyer and seller facilitation, market guidance and real estate advisory."}),n.jsx("p",{children:"Mayadhar Estate's public company information states that the business operates as Mayadhar Estate Private Limited and is registered as a real estate agent with the Haryana Real Estate Regulatory Authority (HARERA), Gurugram."})]}),n.jsxs("section",{id:"use",children:[n.jsx("h3",{children:"2. Use of the Website"}),n.jsx("p",{children:"You agree to use the website only for lawful purposes and in a manner that does not interfere with the operation, security, availability or integrity of the website."}),n.jsxs("ul",{children:[n.jsx("li",{children:"You must provide accurate information when submitting forms or enquiries."}),n.jsx("li",{children:"You must not use the website for fraudulent, misleading or unlawful activities."}),n.jsx("li",{children:"You must not attempt to gain unauthorized access to any system, account, database or website functionality."}),n.jsx("li",{children:"You must not copy, scrape, reproduce or commercially exploit website content without permission."})]})]}),n.jsxs("section",{id:"listings",children:[n.jsx("h3",{children:"3. Property Listings & Information"}),n.jsx("p",{children:"Property listings may include information such as project names, locations, prices, sizes, configurations, availability, amenities, photographs and other property-related details."}),n.jsx("p",{children:"Property information may be supplied or updated by developers, owners, agents or other relevant sources. Prices, availability, specifications, offers and other project details may change without prior notice."}),n.jsx("p",{children:"A listing or enquiry on Mayadhar Estate does not by itself constitute an offer, reservation, allotment, sale agreement or guarantee of availability."})]}),n.jsxs("section",{id:"enquiries",children:[n.jsx("h3",{children:"4. Property Enquiries & Communication"}),n.jsx("p",{children:"When you submit an enquiry, you authorize Mayadhar Estate and relevant property or service representatives to contact you regarding the enquiry through phone, email, WhatsApp or other appropriate communication channels."}),n.jsx("p",{children:"You are responsible for ensuring that the contact information provided by you is correct and belongs to you or that you are otherwise authorized to provide it."})]}),n.jsxs("section",{id:"accuracy",children:[n.jsx("h3",{children:"5. Accuracy of Information"}),n.jsx("p",{children:"Mayadhar Estate aims to provide useful and current property information, but information on the website may contain errors, omissions, outdated details or information supplied by third parties."}),n.jsx("p",{children:"Users should independently verify material information, including title, approvals, RERA registration, pricing, availability, specifications, payment schedules, possession timelines and other transaction-related details before making a decision."})]}),n.jsxs("section",{id:"transactions",children:[n.jsx("h3",{children:"6. Property Transactions"}),n.jsx("p",{children:"Mayadhar Estate may facilitate introductions, property visits, communication and other real estate assistance. Unless expressly agreed otherwise in writing, Mayadhar Estate is not the seller, developer, owner or legal representative of every property displayed on the website."}),n.jsx("p",{children:"Any purchase, sale, lease, booking, allotment or other property transaction is subject to separate documentation and agreements between the relevant parties."}),n.jsx("p",{children:"Users should obtain independent legal, financial and tax advice where appropriate before entering into a property transaction."})]}),n.jsxs("section",{id:"rera",children:[n.jsx("h3",{children:"7. Regulatory & RERA Information"}),n.jsx("p",{children:"Mayadhar Estate's public company information identifies the business as a HARERA-registered real estate agent and states that it facilitates transactions in accordance with the Real Estate (Regulation and Development) Act, 2016 and applicable Haryana rules."}),n.jsx("p",{children:"Users should independently verify the current registration status and the RERA registration of any relevant real estate project before proceeding with a transaction."})]}),n.jsxs("section",{id:"intellectual",children:[n.jsx("h3",{children:"8. Intellectual Property"}),n.jsx("p",{children:"Unless otherwise stated, the website's design, branding, logos, text, graphics, photographs, layout, software and other original materials are owned by or licensed to Mayadhar Estate."}),n.jsx("p",{children:"You may view and use the website for personal and legitimate property-related purposes. You may not reproduce, distribute, modify, publish, sell or commercially exploit website materials without prior written permission."})]}),n.jsxs("section",{id:"third-party",children:[n.jsx("h3",{children:"9. Third-Party Websites & Services"}),n.jsx("p",{children:"The website may contain links, integrations or references to third-party websites, developers, property owners, service providers, payment providers, maps, social platforms or other external services."}),n.jsx("p",{children:"Third-party services are governed by their own terms and policies. Mayadhar Estate is not responsible for the independent operation, availability, content or privacy practices of third-party websites and services."})]}),n.jsxs("section",{id:"liability",children:[n.jsx("h3",{children:"10. Disclaimer & Limitation of Liability"}),n.jsx("p",{children:"The website and its information are provided for general property-search, information and consultation purposes. Mayadhar Estate does not guarantee that the website or every piece of information will always be complete, current, uninterrupted or error-free."}),n.jsx("p",{children:"To the extent permitted by applicable law, Mayadhar Estate will not be responsible for losses arising solely from reliance on unverified property information, third-party information, changes in property availability or pricing, transaction decisions, website interruptions, or events beyond its reasonable control."})]}),n.jsxs("section",{id:"privacy",children:[n.jsx("h3",{children:"11. Privacy"}),n.jsxs("p",{children:["Your use of the website may involve the collection and processing of personal information. Please review our",n.jsxs("a",{className:"inline-link",href:"/privacy-policy",children:[" ","Privacy Policy"]})," ","for information about how personal data may be collected, used, stored and handled."]})]}),n.jsxs("section",{id:"changes",children:[n.jsx("h3",{children:"12. Changes to These Terms"}),n.jsx("p",{children:"Mayadhar Estate may update these Terms from time to time to reflect changes to the website, services, business practices or applicable legal requirements."}),n.jsx("p",{children:'Updated Terms will be published on this page with a revised "Last updated" date. Your continued use of the website after an update constitutes acceptance of the revised Terms to the extent permitted by applicable law.'})]}),n.jsxs("section",{id:"contact",className:"terms-contact-box",children:[n.jsx("span",{className:"section-label",children:"CONTACT US"}),n.jsx("h3",{children:"Questions about these Terms?"}),n.jsx("p",{children:"If you have questions about these Terms and Conditions or Mayadhar Estate's services, please contact the company using the information below."}),n.jsxs("div",{className:"terms-contact-grid",children:[n.jsxs("a",{href:"mailto:homwisor@gmail.com",children:[n.jsx("small",{children:"EMAIL"}),"homwisor@gmail.com"]}),n.jsxs("a",{href:"tel:9090101401",children:[n.jsx("small",{children:"PHONE"}),"+91 90 90 101 401"]}),n.jsxs("div",{children:[n.jsx("small",{children:"REGISTERED OFFICE"}),"Unit No. 704, 7th Floor, ILD Trade Centre, Sohna Road, Village Tikri, Sector-47, Gurugram, Haryana – 122018"]})]})]}),n.jsxs("div",{className:"terms-note",children:[n.jsx("strong",{children:"Important:"})," This page is a website terms template prepared from Mayadhar Estate's publicly available company information and the requested website context. It should be reviewed by the company's legal counsel and aligned with its actual contracts, services, policies and applicable laws before publication."]})]})]})}),n.jsx(ht,{}),n.jsx("style",{children:`
        * {
          box-sizing: border-box;
        }

        .terms-page {
          min-height: 100vh;
          background: ${So};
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
          color: ${wa};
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
          color: ${wa};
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
          background: ${So};
        }

        .terms-sidebar-card > span {
          display: block;
          margin-bottom: 15px;
          color: ${va};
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
          color: ${va};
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
          color: ${va};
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
          background: ${So};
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
          border-color: ${wa};
        }

        .terms-contact-grid small {
          display: block;
          margin-bottom: 5px;
          color: ${va};
          font-size: 8px;
          font-weight: 900;
          letter-spacing: 1.3px;
        }

        .terms-note {
          margin-top: 20px;
          padding: 15px 17px;
          border-left: 3px solid ${wa};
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
      `})]})}const bv=j.lazy(()=>i1(()=>import("./Dashboard-ym5RbRuD.js"),__vite__mapDeps([0,1])));function Kt({param:e,preset:t}){const{slug:r}=Ir(),i=new URLSearchParams(t||{});return e&&r&&i.set(e,r),n.jsx(Cr,{to:`/search?${i.toString()}`,replace:!0})}function jv(){const{slug:e}=Ir();return n.jsx(Cr,{to:an(e),replace:!0})}function Av({children:e}){return Nl()?e:n.jsx(Cr,{to:Wc()?"/admin?session=expired":"/admin",replace:!0})}function kv(){return n.jsx(n0,{children:n.jsxs(Y1,{children:[n.jsx(ee,{path:"/",element:n.jsx(sw,{})}),n.jsx(ee,{path:"/about",element:n.jsx(gw,{})}),n.jsx(ee,{path:"/search",element:n.jsx(km,{})}),n.jsx(ee,{path:"/location/:slug",element:n.jsx(Kt,{param:"location"})}),n.jsx(ee,{path:"/budget/:slug",element:n.jsx(Kt,{param:"budget"})}),n.jsx(ee,{path:"/property-type/:slug",element:n.jsx(Kt,{param:"type"})}),n.jsx(ee,{path:"/commercial/:slug",element:n.jsx(Kt,{param:"type"})}),n.jsx(ee,{path:"/status/:slug",element:n.jsx(Kt,{param:"status"})}),n.jsx(ee,{path:"/residential-projects",element:n.jsx(Kt,{preset:{type:"residential"}})}),n.jsx(ee,{path:"/commercial-projects",element:n.jsx(Kt,{preset:{type:"commercial"}})}),n.jsx(ee,{path:"/property/:id",element:n.jsx(Jw,{})}),n.jsx(ee,{path:"/developer/:slug",element:n.jsx(tv,{})}),n.jsx(ee,{path:"/blog",element:n.jsx(hv,{})}),n.jsx(ee,{path:"/blog/:slug",element:n.jsx(jv,{})}),n.jsx(ee,{path:"/privacy-policy",element:n.jsx(wv,{})}),n.jsx(ee,{path:"/terms-and-conditions",element:n.jsx(vv,{})}),n.jsx(ee,{path:"/property-snaps",element:n.jsx(av,{})}),n.jsx(ee,{path:"/snaps",element:n.jsx(Cr,{to:"/property-snaps",replace:!0})}),n.jsx(ee,{path:"/admin",element:n.jsx(uv,{})}),n.jsx(ee,{path:"/admin/dashboard",element:n.jsx(Av,{children:n.jsx(j.Suspense,{fallback:n.jsx("div",{style:{minHeight:"100vh",background:"#0b0b0b"}}),children:n.jsx(bv,{})})})}),n.jsx(ee,{path:"/contact",element:n.jsx(sv,{})}),n.jsx(ee,{path:"/sell",element:n.jsx(iv,{})}),n.jsx(ee,{path:"/dubai",element:n.jsx(Kt,{preset:{category:"dubai"}})}),n.jsx(ee,{path:"/:slug",element:n.jsx(yv,{})}),n.jsx(ee,{path:"*",element:n.jsx(Cr,{to:"/",replace:!0})})]})})}No.createRoot(document.getElementById("root")).render(n.jsx(yh.StrictMode,{children:n.jsx(kv,{})}));export{Tt as $,ah as A,$u as B,qn as C,by as D,wy as E,By as F,$c as G,fi as H,vt as I,Pl as J,fm as K,Lw as L,Pw as M,jw as N,qu as O,lv as P,yo as Q,yh as R,Qv as S,Hu as T,Yu as U,Uu as V,pm as W,Py as X,Ze as Y,xy as Z,Gv as _,cv as a,Nl as a0,dm as a1,ds as a2,qv as a3,q as b,Ii as c,Mr as d,Kv as e,us as f,ii as g,He as h,Xv as i,n as j,Fw as k,Ey as l,Hw as m,ww as n,zn as o,Yv as p,Ev as q,j as r,yy as s,Ut as t,Cm as u,Cl as v,jy as w,an as x,Rl as y,Ay as z};
