var Kg=Object.defineProperty;var k=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(r){throw t=[r],r}};var Ct=(n,e)=>{for(var t in e)Kg(n,t,{get:e[t],enumerable:!0})};var im,Ri,Ei,xe,Zt=k(()=>{im=typeof WeakRef<"u",Ri=class{constructor(e,t=!1,r,a){this.initialize(e,t,r,a)}initialize(e,t=!1,r,a){return this.mask=e,this.skipNextObservers=t,this.target=r,this.currentTarget=a,this}},Ei=class{constructor(e,t,r=null){this.callback=e,this.mask=t,this.scope=r,this._willBeUnregistered=!1,this.unregisterOnNextCall=!1,this._remove=null}remove(e=!1){this._remove&&this._remove(e)}},xe=class n{static FromPromise(e,t){let r=new n;return e.then(a=>{r.notifyObservers(a)}).catch(a=>{if(t)t.notifyObservers(a);else throw a}),r}get observers(){return this._observers}constructor(e,t=!1){this.notifyIfTriggered=t,this._observers=new Array,this._numObserversMarkedAsDeleted=0,this._hasNotified=!1,this._eventState=new Ri(0),e&&(this._onObserverAdded=e)}add(e,t=-1,r=!1,a=null,i=!1){if(!e)return null;let s=new Ei(e,t,a);s.unregisterOnNextCall=i,r?this._observers.unshift(s):this._observers.push(s),this._onObserverAdded&&this._onObserverAdded(s),this._hasNotified&&this.notifyIfTriggered&&this.notifyObserver(s,this._lastNotifiedValue);let o=im?new WeakRef(this):{deref:()=>this};return s._remove=(l=!1)=>{let c=o.deref();c&&(l?c.remove(s):c._remove(s))},s}addOnce(e){return this.add(e,void 0,void 0,void 0,!0)}remove(e){return e?(e._remove=null,this._observers.indexOf(e)!==-1?(this._deferUnregister(e),!0):!1):!1}removeCallback(e,t){for(let r=0;r<this._observers.length;r++){let a=this._observers[r];if(!a._willBeUnregistered&&a.callback===e&&(!t||t===a.scope))return this._deferUnregister(a),!0}return!1}_deferUnregister(e){e._willBeUnregistered||(this._numObserversMarkedAsDeleted++,e.unregisterOnNextCall=!1,e._willBeUnregistered=!0,setTimeout(()=>{this._remove(e)},0))}_remove(e,t=!0){if(!e)return!1;let r=this._observers.indexOf(e);return r!==-1?(t&&this._numObserversMarkedAsDeleted--,this._observers.splice(r,1),!0):!1}makeObserverTopPriority(e){this._remove(e,!1),this._observers.unshift(e)}makeObserverBottomPriority(e){this._remove(e,!1),this._observers.push(e)}notifyObservers(e,t=-1,r,a,i){if(this.notifyIfTriggered&&(this._hasNotified=!0,this._lastNotifiedValue=e),!this._observers.length)return!0;let s=this._eventState;s.mask=t,s.target=r,s.currentTarget=a,s.skipNextObservers=!1,s.lastReturnValue=e,s.userInfo=i;for(let o of this._observers)if(!o._willBeUnregistered&&(o.mask&t&&(o.unregisterOnNextCall&&this._deferUnregister(o),o.scope?s.lastReturnValue=o.callback.apply(o.scope,[e,s]):s.lastReturnValue=o.callback(e,s)),s.skipNextObservers))return!1;return!0}notifyObserver(e,t,r=-1){if(this.notifyIfTriggered&&(this._hasNotified=!0,this._lastNotifiedValue=t),e._willBeUnregistered)return;let a=this._eventState;a.mask=r,a.skipNextObservers=!1,e.unregisterOnNextCall&&this._deferUnregister(e),e.callback(t,a)}hasObservers(){return this._observers.length-this._numObserversMarkedAsDeleted>0}clear(){for(;this._observers.length;){let e=this._observers.pop();e&&(e._remove=null)}this._onObserverAdded=null,this._numObserversMarkedAsDeleted=0,this.cleanLastNotifiedState()}cleanLastNotifiedState(){this._hasNotified=!1,this._lastNotifiedValue=void 0}clone(){let e=new n;return e._observers=this._observers.slice(0),e}hasSpecificMask(e=-1){for(let t of this._observers)if(t.mask&e||t.mask===e)return!0;return!1}}});var X,Ze=k(()=>{X=class n{static _CheckLimit(e,t){let r=n._LogLimitOutputs[e];return r?r.current++:(r={limit:t,current:1},n._LogLimitOutputs[e]=r),r.current<=r.limit}static _GenerateLimitMessage(e,t=1){let r=n._LogLimitOutputs[e];if(!r||!n.MessageLimitReached)return;let a=this._Levels[t];r.current===r.limit&&n[a.name](n.MessageLimitReached.replace(/%LIMIT%/g,""+r.limit).replace(/%TYPE%/g,a.name??""))}static _AddLogEntry(e){n._LogCache=e+n._LogCache,n.OnNewCacheEntry&&n.OnNewCacheEntry(e)}static _FormatMessage(e){let t=a=>a<10?"0"+a:""+a,r=new Date;return"["+t(r.getHours())+":"+t(r.getMinutes())+":"+t(r.getSeconds())+"]: "+e}static _LogDisabled(e,t){}static _LogEnabled(e=1,t,r){let a=Array.isArray(t)?t[0]:t;if(r!==void 0&&!n._CheckLimit(a,r))return;let i=n._FormatMessage(a),s=this._Levels[e],o=Array.isArray(t)?t.slice(1):[];s.logFunc&&s.logFunc("BJS - "+i,...o);let l=`<div style='color:${s.color}'>${i}</div><br>`;n._AddLogEntry(l),n._GenerateLimitMessage(a,e)}static get LogCache(){return n._LogCache}static ClearLogCache(){n._LogCache="",n._LogLimitOutputs={},n.errorsCount=0}static set LogLevels(e){n.Log=n._LogDisabled,n.Warn=n._LogDisabled,n.Error=n._LogDisabled;let t=[n.MessageLogLevel,n.WarningLogLevel,n.ErrorLogLevel];for(let r of t)if((e&r)===r){let a=this._Levels[r];n[a.name]=n._LogEnabled.bind(n,r)}}};X.NoneLogLevel=0;X.MessageLogLevel=1;X.WarningLogLevel=2;X.ErrorLogLevel=4;X.AllLogLevel=7;X.MessageLimitReached="Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.";X._LogCache="";X._LogLimitOutputs={};X._Levels=[{},{color:"white",logFunc:console.log,name:"Log"},{color:"orange",logFunc:console.warn,name:"Warn"},{},{color:"red",logFunc:console.error,name:"Error"}];X.errorsCount=0;X.Log=X._LogEnabled.bind(X,X.MessageLogLevel);X.Warn=X._LogEnabled.bind(X,X.WarningLogLevel);X.Error=X._LogEnabled.bind(X,X.ErrorLogLevel)});var we,ir=k(()=>{we=class n{static GetShadersRepository(e=0){return e===0?n.ShadersRepository:n.ShadersRepositoryWGSL}static GetShadersStore(e=0){return e===0?n.ShadersStore:n.ShadersStoreWGSL}static GetIncludesShadersStore(e=0){return e===0?n.IncludesShadersStore:n.IncludesShadersStoreWGSL}};we.ShadersRepository="src/Shaders/";we.ShadersStore={};we.IncludesShadersStore={};we.ShadersRepositoryWGSL="src/ShadersWGSL/";we.ShadersStoreWGSL={};we.IncludesShadersStoreWGSL={}});function et(){return typeof window<"u"}function jn(){return typeof navigator<"u"}function sr(){return typeof document<"u"}function Zn(n){let e="",t=n.firstChild;for(;t;)t.nodeType===3&&(e+=t.textContent),t=t.nextSibling;return e}var xr=k(()=>{});var Ir,Ai=k(()=>{Ir=class{constructor(){this._valueCache={},this._activeUniformBlocks={},this._uniformBlocksSetUp=!1,this.vertexCompilationError=null,this.fragmentCompilationError=null,this.programLinkError=null,this.programValidationError=null,this._isDisposed=!1}get isAsync(){return this.isParallelCompiled}get isReady(){return this.program?this.isParallelCompiled?this.engine._isRenderingStateCompiled(this):!0:!1}_handlesSpectorRebuildCallback(e){e&&this.program&&e(this.program)}setEngine(e){this.engine=e}_setUniformBlockIndex(e,t){t!==4294967295?this._activeUniformBlocks[e]=!0:this.engine._gl?.isContextLost()||(this._activeUniformBlocks[e]=!1)}_isUniformBlockActive(e){let t=this._activeUniformBlocks[e];if(t===void 0){let r=this.engine._gl;if(!this._uniformBlocksSetUp||!this.program||!r||!this.engine.supportsUniformBuffers||r.isContextLost())return!0;t=r.getUniformBlockIndex(this.program,e)!==4294967295,this._activeUniformBlocks[e]=t}return t}_fillEffectInformation(e,t,r,a,i,s,o,l){let c=this.engine;if(this._activeUniformBlocks={},this._uniformBlocksSetUp=!1,c.supportsUniformBuffers)for(let _ in t)e.bindUniformBlock(_,t[_]);this._uniformBlocksSetUp=!0,this.engine.getUniforms(this,r).forEach((_,g)=>{a[r[g]]=_}),this._uniforms=a;let f;for(f=0;f<i.length;f++)e.getUniform(i[f])==null&&!c._gl?.isContextLost()&&(delete s[i[f]],i.splice(f,1),f--);i.forEach((_,g)=>{s[_]=g});for(let _ of c.getAttributes(this,o))l.push(_)}dispose(){this._uniforms={},this._isDisposed=!0}_cacheMatrix(e,t){let r=this._valueCache[e],a=t.updateFlag;return r!==void 0&&r===a?!1:(this._valueCache[e]=a,!0)}_cacheFloat2(e,t,r){let a=this._valueCache[e];if(!a||a.length!==2)return a=[t,r],this._valueCache[e]=a,!0;let i=!1;return a[0]!==t&&(a[0]=t,i=!0),a[1]!==r&&(a[1]=r,i=!0),i}_cacheFloat3(e,t,r,a){let i=this._valueCache[e];if(!i||i.length!==3)return i=[t,r,a],this._valueCache[e]=i,!0;let s=!1;return i[0]!==t&&(i[0]=t,s=!0),i[1]!==r&&(i[1]=r,s=!0),i[2]!==a&&(i[2]=a,s=!0),s}_cacheFloat4(e,t,r,a,i){let s=this._valueCache[e];if(!s||s.length!==4)return s=[t,r,a,i],this._valueCache[e]=s,!0;let o=!1;return s[0]!==t&&(s[0]=t,o=!0),s[1]!==r&&(s[1]=r,o=!0),s[2]!==a&&(s[2]=a,o=!0),s[3]!==i&&(s[3]=i,o=!0),o}setInt(e,t){let r=this._valueCache[e];r!==void 0&&r===t||this.engine.setInt(this._uniforms[e],t)&&(this._valueCache[e]=t)}setInt2(e,t,r){this._cacheFloat2(e,t,r)&&(this.engine.setInt2(this._uniforms[e],t,r)||(this._valueCache[e]=null))}setInt3(e,t,r,a){this._cacheFloat3(e,t,r,a)&&(this.engine.setInt3(this._uniforms[e],t,r,a)||(this._valueCache[e]=null))}setInt4(e,t,r,a,i){this._cacheFloat4(e,t,r,a,i)&&(this.engine.setInt4(this._uniforms[e],t,r,a,i)||(this._valueCache[e]=null))}setIntArray(e,t){this._valueCache[e]=null,this.engine.setIntArray(this._uniforms[e],t)}setIntArray2(e,t){this._valueCache[e]=null,this.engine.setIntArray2(this._uniforms[e],t)}setIntArray3(e,t){this._valueCache[e]=null,this.engine.setIntArray3(this._uniforms[e],t)}setIntArray4(e,t){this._valueCache[e]=null,this.engine.setIntArray4(this._uniforms[e],t)}setUInt(e,t){let r=this._valueCache[e];r!==void 0&&r===t||this.engine.setUInt(this._uniforms[e],t)&&(this._valueCache[e]=t)}setUInt2(e,t,r){this._cacheFloat2(e,t,r)&&(this.engine.setUInt2(this._uniforms[e],t,r)||(this._valueCache[e]=null))}setUInt3(e,t,r,a){this._cacheFloat3(e,t,r,a)&&(this.engine.setUInt3(this._uniforms[e],t,r,a)||(this._valueCache[e]=null))}setUInt4(e,t,r,a,i){this._cacheFloat4(e,t,r,a,i)&&(this.engine.setUInt4(this._uniforms[e],t,r,a,i)||(this._valueCache[e]=null))}setUIntArray(e,t){this._valueCache[e]=null,this.engine.setUIntArray(this._uniforms[e],t)}setUIntArray2(e,t){this._valueCache[e]=null,this.engine.setUIntArray2(this._uniforms[e],t)}setUIntArray3(e,t){this._valueCache[e]=null,this.engine.setUIntArray3(this._uniforms[e],t)}setUIntArray4(e,t){this._valueCache[e]=null,this.engine.setUIntArray4(this._uniforms[e],t)}setArray(e,t){this._valueCache[e]=null,this.engine.setArray(this._uniforms[e],t)}setArray2(e,t){this._valueCache[e]=null,this.engine.setArray2(this._uniforms[e],t)}setArray3(e,t){this._valueCache[e]=null,this.engine.setArray3(this._uniforms[e],t)}setArray4(e,t){this._valueCache[e]=null,this.engine.setArray4(this._uniforms[e],t)}setMatrices(e,t){t&&(this._valueCache[e]=null,this.engine.setMatrices(this._uniforms[e],t))}setMatrix(e,t){this._cacheMatrix(e,t)&&(this.engine.setMatrices(this._uniforms[e],t.asArray())||(this._valueCache[e]=null))}setMatrix3x3(e,t){this._valueCache[e]=null,this.engine.setMatrix3x3(this._uniforms[e],t)}setMatrix2x2(e,t){this._valueCache[e]=null,this.engine.setMatrix2x2(this._uniforms[e],t)}setFloat(e,t){let r=this._valueCache[e];r!==void 0&&r===t||this.engine.setFloat(this._uniforms[e],t)&&(this._valueCache[e]=t)}setVector2(e,t){this._cacheFloat2(e,t.x,t.y)&&(this.engine.setFloat2(this._uniforms[e],t.x,t.y)||(this._valueCache[e]=null))}setFloat2(e,t,r){this._cacheFloat2(e,t,r)&&(this.engine.setFloat2(this._uniforms[e],t,r)||(this._valueCache[e]=null))}setVector3(e,t){this._cacheFloat3(e,t.x,t.y,t.z)&&(this.engine.setFloat3(this._uniforms[e],t.x,t.y,t.z)||(this._valueCache[e]=null))}setFloat3(e,t,r,a){this._cacheFloat3(e,t,r,a)&&(this.engine.setFloat3(this._uniforms[e],t,r,a)||(this._valueCache[e]=null))}setVector4(e,t){this._cacheFloat4(e,t.x,t.y,t.z,t.w)&&(this.engine.setFloat4(this._uniforms[e],t.x,t.y,t.z,t.w)||(this._valueCache[e]=null))}setQuaternion(e,t){this._cacheFloat4(e,t.x,t.y,t.z,t.w)&&(this.engine.setFloat4(this._uniforms[e],t.x,t.y,t.z,t.w)||(this._valueCache[e]=null))}setFloat4(e,t,r,a,i){this._cacheFloat4(e,t,r,a,i)&&(this.engine.setFloat4(this._uniforms[e],t,r,a,i)||(this._valueCache[e]=null))}setColor3(e,t){this._cacheFloat3(e,t.r,t.g,t.b)&&(this.engine.setFloat3(this._uniforms[e],t.r,t.g,t.b)||(this._valueCache[e]=null))}setColor4(e,t,r){this._cacheFloat4(e,t.r,t.g,t.b,r)&&(this.engine.setFloat4(this._uniforms[e],t.r,t.g,t.b,r)||(this._valueCache[e]=null))}setDirectColor4(e,t){this._cacheFloat4(e,t.r,t.g,t.b,t.a)&&(this.engine.setFloat4(this._uniforms[e],t.r,t.g,t.b,t.a)||(this._valueCache[e]=null))}_getVertexShaderCode(){return this.vertexShader?this.engine._getShaderSource(this.vertexShader):null}_getFragmentShaderCode(){return this.fragmentShader?this.engine._getShaderSource(this.fragmentShader):null}};Ir._CaptureSamplers=null});function Oe(n,e=!1){if(!(e&&Zo[n]))return Zo[n]=!0,`${n} needs to be imported before as it contains a side-effect required by your code.`}function $o(n,e,t=!1){let r=function(){if((t||sm)&&om===0){let a=`${n}.${e}`;Qo[a]||(Qo[a]=!0,console.warn(`[Babylon.js] ${a}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))}};return r.__isSideEffectStub=!0,r}function Jo(n,e){let t=function(){};t.__isSideEffectStub=!0;let r=function(a){Object.defineProperty(this,e,{value:a,writable:!0,configurable:!0,enumerable:!0})};return r.__isSideEffectStub=!0,{get:t,set:r,configurable:!0,enumerable:!0}}var Zo,Qo,sm,om,Tr=k(()=>{Zo={};Qo={},sm=!1,om=0});function Qn(n,e,t=""){return t+(e?e+`
`:"")+n}function $n(n,e,t,r,a,i,s){let o=s||or.loadFile;if(!o)throw Oe("FileTools");return o(n,e,t,r,a,i)}function Jn(n,e,t,r){if(n){e?n.IS_NDC_HALF_ZRANGE="":delete n.IS_NDC_HALF_ZRANGE,t?n.USE_REVERSE_DEPTHBUFFER="":delete n.USE_REVERSE_DEPTHBUFFER,r?n.USE_EXACT_SRGB_CONVERSIONS="":delete n.USE_EXACT_SRGB_CONVERSIONS;return}else{let a="";return e&&(a+="#define IS_NDC_HALF_ZRANGE"),t&&(a&&(a+=`
`),a+="#define USE_REVERSE_DEPTHBUFFER"),r&&(a&&(a+=`
`),a+="#define USE_EXACT_SRGB_CONVERSIONS"),a}}function el(n,e,t=!1,r){switch(n){case 3:{let i=new Int8Array(e);return r&&i.set(new Int8Array(r)),i}case 0:{let i=new Uint8Array(e);return r&&i.set(new Uint8Array(r)),i}case 4:{let i=typeof e!="number"?new Int16Array(e):new Int16Array(t?e/2:e);return r&&i.set(new Int16Array(r)),i}case 5:case 8:case 9:case 10:case 2:{let i=typeof e!="number"?new Uint16Array(e):new Uint16Array(t?e/2:e);return r&&i.set(new Uint16Array(r)),i}case 6:{let i=typeof e!="number"?new Int32Array(e):new Int32Array(t?e/4:e);return r&&i.set(new Int32Array(r)),i}case 7:case 11:case 12:case 13:case 14:case 15:{let i=typeof e!="number"?new Uint32Array(e):new Uint32Array(t?e/4:e);return r&&i.set(new Uint32Array(r)),i}case 1:{let i=typeof e!="number"?new Float32Array(e):new Float32Array(t?e/4:e);return r&&i.set(new Float32Array(r)),i}}let a=new Uint8Array(e);return r&&a.set(new Uint8Array(r)),a}var or,br=k(()=>{Tr();or={}});function _t(n){let e=Si.get(n);if(!e){if(!n)return lm;e={_webGLVersion:n.TEXTURE_BINDING_3D?2:1,_context:n,parallelShaderCompile:n.getExtension("KHR_parallel_shader_compile")||void 0,cachedPipelines:{}},Si.set(n,e)}return e}function ea(n){Si.delete(n)}function Pi(n,e,t,r,a,i){let s=_t(r);i||(i=s._createShaderProgramInjection??ta);let o=Ci(e,"vertex",r,s._contextWasLost),l=Ci(t,"fragment",r,s._contextWasLost);return i(n,o,l,r,a,s.validateShaderPrograms)}function Fi(n,e,t,r,a,i=null,s){let o=_t(a);s||(s=o._createShaderProgramInjection??ta);let l=o._webGLVersion>1?`#version 300 es
#define WEBGL2 
`:"",c=tl(e,"vertex",r,l,a,o._contextWasLost),h=tl(t,"fragment",r,l,a,o._contextWasLost);return s(n,c,h,a,i,o.validateShaderPrograms)}function rl(n,e){let t=new Ir,r=_t(n);return r.parallelShaderCompile&&!r.disableParallelShaderCompile&&(t.isParallelCompiled=!0),t.context=r._context,t}function ta(n,e,t,r,a=null,i){let s=r.createProgram();if(n.program=s,!s)throw new Error("Unable to create program");return r.attachShader(s,e),r.attachShader(s,t),r.linkProgram(s),n.context=r,n.vertexShader=e,n.fragmentShader=t,n.isParallelCompiled||ra(n,r,i),s}function nl(n,e,t){let r=n;if(r._isDisposed)return!1;let a=_t(e);return a&&a.parallelShaderCompile&&a.parallelShaderCompile.COMPLETION_STATUS_KHR&&r.program&&e.getProgramParameter(r.program,a.parallelShaderCompile.COMPLETION_STATUS_KHR)?(ra(r,e,t),!0):!1}function ra(n,e,t){let r=n.context,a=n.vertexShader,i=n.fragmentShader,s=n.program;if(!r.getProgramParameter(s,r.LINK_STATUS)){if(!e.getShaderParameter(a,e.COMPILE_STATUS)){let h=e.getShaderInfoLog(a);if(h)throw n.vertexCompilationError=h,new Error("VERTEX SHADER "+h)}if(!e.getShaderParameter(i,e.COMPILE_STATUS)){let h=e.getShaderInfoLog(i);if(h)throw n.fragmentCompilationError=h,new Error("FRAGMENT SHADER "+h)}let c=r.getProgramInfoLog(s);if(c)throw n.programLinkError=c,new Error(c)}if(t&&(r.validateProgram(s),!r.getProgramParameter(s,r.VALIDATE_STATUS))){let h=r.getProgramInfoLog(s);if(h)throw n.programValidationError=h,new Error(h)}r.deleteShader(a),r.deleteShader(i),n.vertexShader=void 0,n.fragmentShader=void 0;let l=n.onCompiled;l&&(n.onCompiled=void 0,l())}function al(n,e,t,r,a,i,s,o,l,c="",h,f,_){let g=_t(n.context);f||(f=g.createRawShaderProgramInjection??Pi),_||(_=g.createShaderProgramInjection??Fi);let d=n;r?d.program=f(d,e,t,d.context,l):d.program=_(d,e,t,o,d.context,l),d.program.__SPECTOR_rebuildProgram=s,h()}function tl(n,e,t,r,a,i){return Ci(Qn(n,t,r),e,a,i)}function Ci(n,e,t,r){let a=t.createShader(e==="vertex"?t.VERTEX_SHADER:t.FRAGMENT_SHADER);if(!a){let i=t.NO_ERROR,s;for(;(s=t.getError())!==t.NO_ERROR;)i=s;throw new Error(`Something went wrong while creating a gl ${e} shader object. gl error=${i}, gl isContextLost=${t.isContextLost()}, _contextWasLost=${r}`)}return t.shaderSource(a,n),t.compileShader(a),a}function il(n,e){e.useProgram(n)}function sl(n,e){let t=n;if(!t.isParallelCompiled){e(n);return}let r=t.onCompiled;t.onCompiled=()=>{r?.(),e(n)}}var Si,lm,Gi=k(()=>{Ai();br();Si=new WeakMap,lm={_webGLVersion:2,cachedPipelines:{}}});var cm,hm,Qt,na=k(()=>{cm="attribute",hm="varying",Qt=class{constructor(){this.children=[]}isValid(e){return!0}process(e,t,r){let a="";if(this.line){let i=this.line,s=t.processor;if(s){s.lineProcessor&&(i=s.lineProcessor(i,t.isFragment,t.processingContext));let o=t.processor?.attributeKeywordName??cm,l=t.isFragment&&t.processor?.varyingFragmentKeywordName?t.processor?.varyingFragmentKeywordName:!t.isFragment&&t.processor?.varyingVertexKeywordName?t.processor?.varyingVertexKeywordName:hm;!t.isFragment&&s.attributeProcessor&&this.line.startsWith(o)?i=s.attributeProcessor(this.line,e,t.processingContext):s.varyingProcessor&&(s.varyingCheck?.(this.line,t.isFragment)||!s.varyingCheck&&this.line.startsWith(l))?i=s.varyingProcessor(this.line,t.isFragment,e,t.processingContext):s.uniformProcessor&&s.uniformRegexp&&s.uniformRegexp.test(this.line)?t.lookForClosingBracketForUniformBuffer||(i=s.uniformProcessor(this.line,t.isFragment,e,t.processingContext)):s.uniformBufferProcessor&&s.uniformBufferRegexp&&s.uniformBufferRegexp.test(this.line)?t.lookForClosingBracketForUniformBuffer||(i=s.uniformBufferProcessor(this.line,t.isFragment,t.processingContext),t.lookForClosingBracketForUniformBuffer=!0):s.textureProcessor&&s.textureRegexp&&s.textureRegexp.test(this.line)?i=s.textureProcessor(this.line,t.isFragment,e,t.processingContext):(s.uniformProcessor||s.uniformBufferProcessor)&&this.line.startsWith("uniform")&&!t.lookForClosingBracketForUniformBuffer&&(/uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line)?s.uniformProcessor&&(i=s.uniformProcessor(this.line,t.isFragment,e,t.processingContext)):s.uniformBufferProcessor&&(i=s.uniformBufferProcessor(this.line,t.isFragment,t.processingContext),t.lookForClosingBracketForUniformBuffer=!0)),t.lookForClosingBracketForUniformBuffer&&this.line.indexOf("}")!==-1&&(t.lookForClosingBracketForUniformBuffer=!1,s.endOfUniformBufferProcessor&&(i=s.endOfUniformBufferProcessor(this.line,t.isFragment,t.processingContext)))}a+=i+`
`}for(let i of this.children)a+=i.process(e,t,r);return this.additionalDefineKey&&(e[this.additionalDefineKey]=this.additionalDefineValue||"true",r[this.additionalDefineKey]=e[this.additionalDefineKey]),a}}});var aa,ol=k(()=>{aa=class n{constructor(){this._lines=[]}get currentLine(){return this._lines[this.lineIndex]}get canRead(){return this.lineIndex<this._lines.length-1}set lines(e){this._lines.length=0;let t=!1;for(let r of e){if(!r||r==="\r")continue;let a=t,i={parenthesisDepth:0,inBlockComment:a,inLineComment:!1};if(n._ScanCode(i,r),t=i.inBlockComment,r[0]==="#"){this._lines.push(r);continue}let s=r.trim();if(!s)continue;if(s.startsWith("//")){this._lines.push(r);continue}let o=s.indexOf(";");if(o===-1)this._lines.push(s);else if(o===s.length-1)s.length>1&&this._lines.push(s);else{let l=r.split(";"),c={parenthesisDepth:0,inBlockComment:a,inLineComment:!1};for(let h=0;h<l.length;h++){let f=l[h];if(n._ScanCode(c,f),f=f.trim(),!f){c.parenthesisDepth>0&&!c.inLineComment&&h!==l.length-1&&(this._lines[this._lines.length-1]+=";");continue}this._lines.push(f+(h!==l.length-1?";":""))}}}}static _ScanCode(e,t){for(let r=0;r<t.length&&!e.inLineComment;r++){let a=t[r];e.inBlockComment?a==="*"&&t[r+1]==="/"&&(e.inBlockComment=!1,r++):a==="/"&&t[r+1]==="*"?(e.inBlockComment=!0,r++):a==="/"&&t[r+1]==="/"?e.inLineComment=!0:a==="("?e.parenthesisDepth++:a===")"&&(e.parenthesisDepth=Math.max(0,e.parenthesisDepth-1))}}}});var Wr,ll=k(()=>{na();Wr=class extends Qt{process(e,t,r){for(let a=0;a<this.children.length;a++){let i=this.children[a];if(i.isValid(e))return i.process(e,t,r)}return""}}});var ia,cl=k(()=>{na();ia=class extends Qt{isValid(e){return this.testExpression.isTrue(e)}}});var ct,Vr=k(()=>{ct=class n{isTrue(e){return!0}static postfixToInfix(e){let t=[];for(let r of e)if(n._OperatorPriority[r]===void 0)t.push(r);else{let a=t[t.length-1],i=t[t.length-2];t.length-=2,t.push(`(${i}${r}${a})`)}return t[t.length-1]}static infixToPostfix(e){let t=n._InfixToPostfixCache.get(e);if(t)return t.accessTime=Date.now(),t.result;if(!e.includes("&&")&&!e.includes("||")&&!e.includes(")")&&!e.includes("("))return[e];let r=[],a=-1,i=()=>{h=h.trim(),h!==""&&(r.push(h),h="")},s=f=>{a<n._Stack.length-1&&(n._Stack[++a]=f)},o=()=>n._Stack[a],l=()=>a===-1?"!!INVALID EXPRESSION!!":n._Stack[a--],c=0,h="";for(;c<e.length;){let f=e.charAt(c),_=c<e.length-1?e.substring(c,2+c):"";if(f==="(")h="",s(f);else if(f===")"){for(i();a!==-1&&o()!=="(";)r.push(l());l()}else if(n._OperatorPriority[_]>1){for(i();a!==-1&&n._OperatorPriority[o()]>=n._OperatorPriority[_];)r.push(l());s(_),c++}else h+=f;c++}for(i();a!==-1;)o()==="("?l():r.push(l());return n._InfixToPostfixCache.size>=n.InfixToPostfixCacheLimitSize&&n.ClearCache(),n._InfixToPostfixCache.set(e,{result:r,accessTime:Date.now()}),r}static ClearCache(){let e=Array.from(n._InfixToPostfixCache.entries()).sort((t,r)=>t[1].accessTime-r[1].accessTime);for(let t=0;t<n.InfixToPostfixCacheCleanupSize;t++)n._InfixToPostfixCache.delete(e[t][0])}};ct.InfixToPostfixCacheLimitSize=5e4;ct.InfixToPostfixCacheCleanupSize=25e3;ct._InfixToPostfixCache=new Map;ct._OperatorPriority={")":0,"(":1,"||":2,"&&":3};ct._Stack=["","","","","","","","","","","","","","","","","","","",""]});var wr,hl=k(()=>{Vr();wr=class extends ct{constructor(e,t=!1){super(),this.define=e,this.not=t}isTrue(e){let t=e[this.define]!==void 0;return this.not&&(t=!t),t}}});var sa,fl=k(()=>{Vr();sa=class extends ct{isTrue(e){return this.leftOperand.isTrue(e)||this.rightOperand.isTrue(e)}}});var oa,ul=k(()=>{Vr();oa=class extends ct{isTrue(e){return this.leftOperand.isTrue(e)&&this.rightOperand.isTrue(e)}}});var la,_l=k(()=>{Vr();la=class extends ct{constructor(e,t,r){super(),this.define=e,this.operand=t,this.testValue=r}toString(){return`${this.define} ${this.operand} ${this.testValue}`}isTrue(e){let t=!1,r=parseInt(e[this.define]!=null?e[this.define]:this.define),a=parseInt(e[this.testValue]!=null?e[this.testValue]:this.testValue);if(isNaN(r)||isNaN(a))return!1;switch(this.operand){case">":t=r>a;break;case"<":t=r<a;break;case"<=":t=r<=a;break;case">=":t=r>=a;break;case"==":t=r===a;break;case"!=":t=r!==a;break}return t}}});function dm(n,e){let t=n.length,r=-1,a=-1,i=-1,s=-1,o=0;for(;o<t;){let l=n.indexOf("#include",o);if(l===-1)return;o=l+1;let c=l+8;if((n[c]===" "||n[c]==="	")&&c++,n[c]!=="<")continue;let h=c+1;if(r<h)for(r=h,a=-1;r<t&&n[r]!==`
`&&n[r]!=="\r";)n[r]===")"&&(a=r),r++;if(i!==-2&&i<h){let _=n.indexOf(">",h);i=_===-1?-2:_}if(i<0||i>=r||i===h)continue;let f={directive:"",name:n.substring(h,i)};if(c=i+1,n[c]==="("&&a>c&&(f.replacements=n.substring(c+1,a),c=a+1),n[c]==="["){if(s!==-2&&s<=c){let _=n.indexOf("]",c+1);s=_===-1?-2:_}s>=0&&s<r&&(f.indices=n.substring(c+1,s),c=s+1)}f.directive=n.substring(l,c),e.push(f),o=c}}function gl(n){n.processor&&n.processor.initializeShaders&&n.processor.initializeShaders(n.processingContext)}function Oi(n,e,t,r){e.processor?.preProcessShaderCode&&(n=e.processor.preProcessShaderCode(n,e.isFragment)),Li(n,e,a=>{e.processCodeAfterIncludes&&(a=e.processCodeAfterIncludes(e.isFragment?"fragment":"vertex",a,e.defines));let i=xm(a,e,r);t(i,a)})}function ml(n,e,t){return!t.processor||!t.processor.finalizeShaders?{vertexCode:n,fragmentCode:e}:t.processor.finalizeShaders(n,e,t.processingContext)}function gm(n,e){if(e.processor?.noPrecision)return n;let t=e.shouldUseHighPrecisionShader;return n.indexOf("precision highp float")===-1?t?n=`precision highp float;
`+n:n=`precision mediump float;
`+n:t||(n=n.replace("precision highp float","precision mediump float")),n}function Di(n){let t=/defined\((.+)\)/.exec(n);if(t&&t.length)return new wr(t[1].trim(),n[0]==="!");let r=["==","!=",">=","<=","<",">"],a="",i=0;for(a of r)if(i=n.indexOf(a),i>-1)break;if(i===-1){let l=n.trim(),c=l.substring(1).trim();return l[0]==="!"&&um.test(c)?new wr(c,!0):new wr(n)}let s=n.substring(0,i).trim(),o=n.substring(i+a.length).trim();return new la(s,a,o)}function mm(n){n=n.replace(fm,"defined[$1]");let e=ct.infixToPostfix(n),t=[];for(let a of e)if(a!=="||"&&a!=="&&")t.push(a);else if(t.length>=2){let i=t[t.length-1],s=t[t.length-2];t.length-=2;let o=a=="&&"?new oa:new sa;typeof i=="string"&&(i=i.replace(Mi,"defined($1)")),typeof s=="string"&&(s=s.replace(Mi,"defined($1)")),o.leftOperand=typeof s=="string"?Di(s):s,o.rightOperand=typeof i=="string"?Di(i):i,t.push(o)}let r=t[t.length-1];return typeof r=="string"&&(r=r.replace(Mi,"defined($1)")),typeof r=="string"?Di(r):r}function ha(n,e){let t=new ia,r=n.substring(0,e),a=n.substring(e);return a=a.substring(0,(a.indexOf("//")+1||a.length+1)-1).trim(),r==="#ifdef"?t.testExpression=new wr(a):r==="#ifndef"?t.testExpression=new wr(a,!0):t.testExpression=mm(a),t}function Ii(n,e,t,r){let a;for(;Bi(n,t,r);){a=n.currentLine;let i=a.substring(0,5).toLowerCase();if(i==="#else"){let s=new Qt;e.children.push(s),Bi(n,s,r);return}else if(i==="#elif"){let s=ha(a,5);e.children.push(s),t=s}}}function Bi(n,e,t){for(;n.canRead;){n.lineIndex++;let r=n.currentLine;if(r.indexOf("#")>=0){let i=pm.exec(r);if(i&&i.length){switch(i[0]){case"#ifdef":{let o=new Wr;e.children.push(o);let l=ha(r,6);o.children.push(l),Ii(n,o,l,t);break}case"#else":case"#elif":return!0;case"#endif":return!1;case"#ifndef":{let o=new Wr;e.children.push(o);let l=ha(r,7);o.children.push(l),Ii(n,o,l,t);break}case"#if":{let o=new Wr,l=ha(r,3);e.children.push(o),o.children.push(l),Ii(n,o,l,t);break}}continue}}let a=new Qt;if(a.line=r,e.children.push(a),r[0]==="#"&&r[1]==="d"){let i=r.replace(";","").split(" ");a.additionalDefineKey=i[1],i.length===3&&(a.additionalDefineValue=i[2])}}return!1}function vm(n,e,t,r){let a=new Qt,i=new aa;return i.lineIndex=-1,i.lines=n.split(`
`),Bi(i,a,r),t.conditionalsEvaluated=!0,a.process(e,t,r)}function ym(n,e){let t=n.defines,r={};for(let a of t){let s=a.replace("#define","").replace(";","").trim().split(" ");r[s[0]]=s.length>1?s[1]:""}return n.processor?.shaderLanguage===0&&(r.GL_ES="true"),e?.getCaps().highPrecisionShaderSupported&&(r.GL_FRAGMENT_PRECISION_HIGH="true"),r.__VERSION__=n.version,r[n.platformName]="true",Jn(r,e?.isNDCHalfZRange,e&&n.useReverseDepthBuffer,e?.useExactSrgbConversions),r}function xm(n,e,t){let r=gm(n,e);if(!e.processor||e.processor.shaderLanguage===0&&r.indexOf("#version 3")!==-1&&(r=r.replace("#version 300 es",""),!e.processor.parseGLES3))return r;let a=e.defines,i=ym(e,t);e.processor.preProcessor&&(r=e.processor.preProcessor(r,a,i,e.isFragment,e.processingContext));let s={};return r=vm(r,i,e,s),e.processor.postProcessor&&(r=e.processor.postProcessor(r,a,e.isFragment,e.processingContext,t?{drawBuffersExtensionDisabled:!t.getCaps().drawBuffersExtension}:{},i,s)),t?._features.needShaderCodeInlining&&(r=t.inlineShaderCode(r)),r}function Li(n,e,t){ca.length=0,dm(n,ca);let r=[n],a=!1;for(let s of ca){let o=s.name;if(o.indexOf("__decl__")!==-1&&(o=o.replace(_m,""),e.supportsUniformBuffers&&(o=o.replace("Vertex","Ubo").replace("Fragment","Ubo")),o=o+"Declaration"),e.includesShadersStore[o]){let l=e.includesShadersStore[o];if(e.includesUsed&&(e.includesUsed[o]=l),s.replacements!==void 0){let h=s.replacements.split(",");for(let f=0;f<h.length;f+=2){let _=new RegExp(h[f],"g"),g=h[f+1];l=l.replace(_,g)}}if(s.indices!==void 0){let h=s.indices;if(h.indexOf("..")!==-1){let f=h.split(".."),_=parseInt(f[0]),g=parseInt(f[1]),d=l.slice(0);if(l="",isNaN(g)){let m=f[1],v=e.isFragment?"fragment":"vertex",T=e.recordedIndexParameters?.[v];g=T&&Object.prototype.hasOwnProperty.call(T,m)?T[m]:e.indexParameters[m],e.indexParametersUsed&&(e.indexParametersUsed[v][m]=g)}for(let m=_;m<g;m++)e.supportsUniformBuffers||(d=d.replace(dl,(v,T)=>T+"{X}")),l+=d.replace(pl,m.toString())+`
`}else e.supportsUniformBuffers||(l=l.replace(dl,(f,_)=>_+"{X}")),l=l.replace(pl,h)}let c=[];for(let h of r){let f=h.split(s.directive);for(let _=0;_<f.length-1;_++)c.push(f[_]),c.push(l);c.push(f[f.length-1])}r=c,a=a||l.indexOf("#include<")>=0||l.indexOf("#include <")>=0}else{if(e.failOnMissingInclude)throw new Error(`Shader include "${o}" is not available.`);{let l=e.shadersRepository+"ShadersInclude/"+o+".fx";Ui.loadFile(l,c=>{e.includesShadersStore[o]=c,Li(r.join(""),e,t)});return}}}ca.length=0;let i=r.join("");a?Li(i.toString(),e,t):t(i)}var fm,Mi,um,_m,dl,pl,ca,pm,Ui,zi=k(()=>{na();ol();ll();cl();hl();fl();ul();Vr();_l();Tr();br();fm=/defined\s*?\((.+?)\)/g,Mi=/defined\s*?\[(.+?)\]/g,um=/^[A-Za-z_]\w*$/,_m=/__decl__/,dl=/light\{X\}.(\w*)/g,pl=/\{X\}/g,ca=[];pm=/(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;Ui={loadFile:(n,e,t,r,a,i)=>{throw Oe("FileTools")}}});function yl(n,e){return _t(e).cachedPipelines[n]}function fa(n){let e=n._name,t=n.context;if(e&&t){let r=_t(t);r.cachedPipelines[e]?.dispose(),delete r.cachedPipelines[e]}}function xl(n){n._effectCount=(n._effectCount??0)+1}function pn(n){return(n._effectCount??0)>1?(n._effectCount--,!0):!1}function Tl(n,e,t,r,a,i,s,o){let l,c,h=et()?i?.getHostDocument():null;typeof e=="string"?l=e:typeof e.vertexSource=="string"?l="source:"+e.vertexSource:typeof e.vertexElement=="string"?l=h?.getElementById(e.vertexElement)||e.vertexElement:l=e.vertex||e,typeof e=="string"?c=e:typeof e.fragmentSource=="string"?c="source:"+e.fragmentSource:typeof e.fragmentElement=="string"?c=h?.getElementById(e.fragmentElement)||e.fragmentElement:c=e.fragment||e;let f=[void 0,void 0],_=!1,g=o&&((m,v)=>{_||(_=!0,o(m,v))}),d=()=>{if(f[0]&&f[1]){let[m,v]=f;gl(n),Oi(m,n,(T,b)=>{s&&(s._vertexSourceCodeBeforeMigration=b),t&&(T=t("vertex",T)),n.isFragment=!0,Oi(v,n,(C,A)=>{s&&(s._fragmentSourceCodeBeforeMigration=A),t&&(C=t("fragment",C));let x=ml(T,C,n);n=null;let R=Tm(x.vertexCode,x.fragmentCode,e,a);r?.(R.vertexSourceCode,R.fragmentSourceCode)},i)},i)}};vl(l,"Vertex","",m=>{s&&(s._rawVertexSourceCode=m),f[0]=m,d()},a,void 0,g),vl(c,"Fragment","Pixel",m=>{s&&(s._rawFragmentSourceCode=m),f[1]=m,d()},a,void 0,g)}function vl(n,e,t,r,a,i,s){if(typeof HTMLElement<"u"&&n instanceof HTMLElement){let g=Zn(n);r(g);return}if(n.substring(0,7)==="source:"){r(n.substring(7));return}if(n.substring(0,7)==="base64:"){let g=window.atob(n.substring(7));r(g);return}let o=we.GetShadersStore(a);if(o[n+e+"Shader"]){r(o[n+e+"Shader"]);return}if(t&&o[n+t+"Shader"]){r(o[n+t+"Shader"]);return}let l;if(n[0]==="."||n[0]==="/"||n.indexOf("http")>-1?l=n:l=we.GetShadersRepository(a)+n,i=i||$n,!i)throw new Error("loadFileInjection is not defined");let c=e.toLowerCase(),h=l+"."+c+".fx";if(!s){i(h,r);return}let f=!1,_=g=>{let d="",m=!1;try{g instanceof Error&&(d=typeof g.stack=="string"?g.stack:g.message,m=typeof d=="string"&&!!d),m||(d=String(g?.message??g))}catch{m=!1,d=""}if(m){s(g,d);return}d=d||"Shader processing failed";let v=new Error(d);v.stack=d,s(v,d)};i(h,g=>{f=!0;try{r(g)}catch(d){_(d)}},void 0,void 0,void 0,g=>{if(f)return;let d="";try{d=` "${new URL(h,"http://x").pathname}"`}catch{}_(`Unable to load ${c} shader${d}${g?.status?` (status ${g.status})`:""}`)})}function Tm(n,e,t,r){if(t){let a=t.vertexElement||t.vertex||t.spectorName||t,i=t.fragmentElement||t.fragment||t.spectorName||t;return{vertexSourceCode:(r===1?"//":"")+"#define SHADER_NAME vertex:"+a+`
`+n,fragmentSourceCode:(r===1?"//":"")+"#define SHADER_NAME fragment:"+i+`
`+e}}else return{vertexSourceCode:n,fragmentSourceCode:e}}var bl,ki=k(()=>{xr();Gi();ir();Ze();zi();br();bl=(n,e,t,r)=>{try{let a=n.context?_t(n.context):null;a&&(a.disableParallelShaderCompile=n.disableParallelCompilation);let i=n.existingPipelineContext||e(n.shaderProcessingContext);return i._name=n.name,n.name&&a&&(a.cachedPipelines[n.name]=i),t(i,n.vertex,n.fragment,!!n.createAsRaw,"","",n.rebuildRebind,n.defines,n.transformFeedbackVaryings,"",()=>{r(i,()=>{n.onRenderingStateCompiled?.(i)})}),i}catch(a){throw X.Error("Error compiling effect"),a}}});function wl(n,e,t){try{if(n())return e(),!0}catch(r){return t?.(r),!0}return!1}var ua,Ut,_a,Br=k(()=>{ua=[],Ut=class{static SetImmediate(e){ua.length===0&&setTimeout(()=>{let t=ua;ua=[];for(let r of t)r()},1),ua.push(e)}};_a=(n,e,t,r=16,a=3e4,i=!0,s)=>{if(i&&wl(n,e,t))return null;let o=setInterval(()=>{wl(n,e,t)?clearInterval(o):(a-=r,a<0&&(clearInterval(o),t?.(new Error("Operation timed out after maximum retries. "+(s||"")),!0)))},r);return()=>clearInterval(o)}});var rt,gn=k(()=>{Zt();Ze();ir();ki();Br();rt=class n{static get ShadersRepository(){return we.ShadersRepository}static set ShadersRepository(e){we.ShadersRepository=e}get isDisposed(){return this._isDisposed}get onBindObservable(){return this._onBindObservable||(this._onBindObservable=new xe),this._onBindObservable}get _hasUsableSources(){return!!(this._vertexSourceCode&&this._fragmentSourceCode)||!!(this._vertexSourceCodeOverride&&this._fragmentSourceCodeOverride)}get shaderLanguage(){return this._shaderLanguage}constructor(e,t,r,a=null,i,s=null,o=null,l=null,c=null,h,f="",_=0,g){this.defines="",this.onCompiled=null,this.onError=null,this.onBind=null,this.uniqueId=0,this.onCompileObservable=new xe,this.onErrorObservable=new xe,this._onBindObservable=null,this._isDisposed=!1,this._refCount=1,this._bonesComputationForcedToCPU=!1,this._uniformBuffersNames={},this._multiTarget=!1,this._samplers={},this._isReady=!1,this._compilationError="",this._allFallbacksProcessed=!1,this._uniforms={},this._key="",this._fallbacks=null,this._vertexSourceCodeOverride="",this._fragmentSourceCodeOverride="",this._transformFeedbackVaryings=null,this._disableParallelShaderCompilation=!1,this._pipelineContext=null,this._vertexSourceCode="",this._fragmentSourceCode="",this._vertexSourceCodeBeforeMigration="",this._fragmentSourceCodeBeforeMigration="",this._rawVertexSourceCode="",this._rawFragmentSourceCode="",this._isShaderCodeProcessingPending=!1,this._pipelinePreparationFailed=!1,this._processCodeAfterIncludes=void 0,this._processFinalCode=null,this._onReleaseEffectsObserver=null,this.name=e,this._key=f;let d=this._key.split(`
`).join("|"),m,v=!1,T=!1;if(t.attributes){let b=t;if(this._engine=r,this._attributesNames=b.attributes,this._uniformsNames=b.uniformsNames.concat(b.samplers),this._samplerList=b.samplers.slice(),this.defines=b.defines,this.onError=b.onError,this.onCompiled=b.onCompiled,this._fallbacks=b.fallbacks,this._indexParameters=b.indexParameters,this._transformFeedbackVaryings=b.transformFeedbackVaryings||null,this._multiTarget=!!b.multiTarget,this._shaderLanguage=b.shaderLanguage??0,this._disableParallelShaderCompilation=!!b.disableParallelShaderCompilation,b.uniformBuffersNames){this._uniformBuffersNamesList=b.uniformBuffersNames.slice();for(let C=0;C<b.uniformBuffersNames.length;C++)this._uniformBuffersNames[b.uniformBuffersNames[C]]=C}this._processFinalCode=b.processFinalCode??null,this._processCodeAfterIncludes=b.processCodeAfterIncludes??void 0,g=b.extraInitializationsAsync,m=b.existingPipelineContext}else this._engine=i,this.defines=s??"",this._uniformsNames=r.concat(a),this._samplerList=a?a.slice():[],this._attributesNames=t,this._uniformBuffersNamesList=[],this._shaderLanguage=_,this.onError=c,this.onCompiled=l,this._indexParameters=h,this._fallbacks=o;if(this._useReverseDepthBuffer=this._engine.useReverseDepthBuffer,this._engine.shaderPlatformName==="WEBGL2"){let b=yl(d,this._engine._gl);b&&(T=b._effectCount!==void 0,xl(b),m=b,v=!0)}if(this._attributeLocationByName={},this.uniqueId=n._UniqueIdSeed++,!m)this._isShaderCodeProcessingPending=!0,this._processShaderCodeAsync(null,!1,null,g).catch(b=>{let C=b?.message??String(b),A=new Error(`Effect async shader preparation failed for "${String(this.name)}": ${C}`);b&&typeof b.stack=="string"&&(A.stack=`${A.message}
Caused by: ${b.stack}`),this._processCompilationErrors(A,null,!1)});else{try{this._pipelineContext=m,this._pipelineContext.setEngine(this._engine),this._onRenderingStateCompiled(this._pipelineContext)}catch(b){throw this._pipelineContext=null,v&&!this._isDisposed&&!pn(m)&&(T?this._engine._deletePipelineContext(m):m._effectCount=void 0),b}this._pipelineContext.program&&(this._pipelineContext.program.__SPECTOR_rebuildProgram=this._rebuildProgram.bind(this))}this._onReleaseEffectsObserver=this._engine.onReleaseEffectsObservable.addOnce(()=>{this._onReleaseEffectsObserver=null,!this.isDisposed&&this.dispose(!0)})}async _processShaderCodeAsync(e=null,t=!1,r=null,a,i=this.name,s){if(a&&await a(),this.isDisposed)return;let o=r||this._engine._getShaderProcessingContext(this._shaderLanguage,!1),l=this.defines,c=o?.vertexBufferKindToNumberOfComponents,h={defines:l,integerVertexInputs:c&&{...c}};this._fallbacks?.hasMoreFallbacks&&(h.includes={},h.indexParameters={vertex:{},fragment:{}});let f={defines:l.split(`
`),indexParameters:this._indexParameters,isFragment:!1,shouldUseHighPrecisionShader:this._engine._shouldUseHighPrecisionShader,processor:e??this._engine._getShaderProcessor(this._shaderLanguage),supportsUniformBuffers:this._engine.supportsUniformBuffers,shadersRepository:we.GetShadersRepository(this._shaderLanguage),includesShadersStore:we.GetIncludesShadersStore(this._shaderLanguage),includesUsed:h.includes,indexParametersUsed:h.indexParameters,version:(this._engine.version*100).toString(),platformName:this._engine.shaderPlatformName,processingContext:o,isNDCHalfZRange:this._engine.isNDCHalfZRange,useReverseDepthBuffer:this._useReverseDepthBuffer,processCodeAfterIncludes:this._processCodeAfterIncludes,...s};Tl(f,i,this._processFinalCode,(_,g)=>{this.isDisposed||(this._vertexSourceCode=_,this._fragmentSourceCode=g,this._processingContext=o,this._preparedSources=f.conditionalsEvaluated?h:void 0,this._isShaderCodeProcessingPending=!1,this._loadError=null,this._prepareEffect(t))},this._shaderLanguage,this._engine,this,(_,g)=>{this.isDisposed||(this._isShaderCodeProcessingPending=!1,this._loadError=_,this._loadWaiters?.forEach(d=>d(_)),this._loadWaiters=null,this._processCompilationErrors(g,null,!1))})}get key(){return this._key}isReady(){try{return this._isReadyInternal()}catch{return!1}}_isReadyInternal(){return this._engine.isDisposed||this._isReady?!0:this._pipelineContext?this._pipelineContext.isReady:!1}getEngine(){return this._engine}getPipelineContext(){return this._pipelineContext}getAttributesNames(){return this._attributesNames}getAttributeLocation(e){return this._attributes[e]}getAttributeLocationByName(e){return this._attributeLocationByName[e]}getAttributesCount(){return this._attributes.length}getUniformIndex(e){return this._uniformsNames.indexOf(e)}getUniform(e){return this._uniforms[e]}getSamplers(){return this._samplerList}getUniformNames(){return this._uniformsNames}getUniformBuffersNames(){return this._uniformBuffersNamesList}getIndexParameters(){return this._indexParameters}getCompilationError(){return this._compilationError}allFallbacksProcessed(){return this._allFallbacksProcessed}async whenCompiledAsync(){return await new Promise((e,t)=>{if(this.isReady()){e(this);return}if(this._loadError){t(this._loadError);return}let r=this.onCompileObservable.add(e);(this._loadWaiters??(this._loadWaiters=[])).push(a=>{this.onCompileObservable.remove(r),t(a)}),(!this._pipelineContext||this._pipelineContext.isAsync)&&this._checkIsReady(null)})}executeWhenCompiled(e){if(this.isReady()){e(this);return}this.onCompileObservable.add(t=>{e(t)}),(!this._pipelineContext||this._pipelineContext.isAsync)&&!this._loadError&&!this._pipelinePreparationFailed&&this._checkIsReady(null)}_checkIsReady(e){_a(()=>this._isReadyInternal()||this._isDisposed||!!this._loadError||this._pipelinePreparationFailed,()=>{},t=>{this._processCompilationErrors(t,e)},16,12e4,!0,` - Effect: ${typeof this.name=="string"?this.name:this.key}`)}get vertexSourceCode(){return this._vertexSourceCodeOverride&&this._fragmentSourceCodeOverride?this._vertexSourceCodeOverride:this._pipelineContext?._getVertexShaderCode()??this._vertexSourceCode}get fragmentSourceCode(){return this._vertexSourceCodeOverride&&this._fragmentSourceCodeOverride?this._fragmentSourceCodeOverride:this._pipelineContext?._getFragmentShaderCode()??this._fragmentSourceCode}get vertexSourceCodeBeforeMigration(){return this._vertexSourceCodeBeforeMigration}get fragmentSourceCodeBeforeMigration(){return this._fragmentSourceCodeBeforeMigration}get rawVertexSourceCode(){return this._rawVertexSourceCode}get rawFragmentSourceCode(){return this._rawFragmentSourceCode}getPipelineGenerationOptions(){return{platformName:this._engine.shaderPlatformName,shaderLanguage:this._shaderLanguage,shaderNameOrContent:this.name,key:this._key,defines:this.defines.split(`
`),addGlobalDefines:!1,extendedProcessingOptions:{indexParameters:this._indexParameters,isNDCHalfZRange:this._engine.isNDCHalfZRange,useReverseDepthBuffer:this._useReverseDepthBuffer,supportsUniformBuffers:this._engine.supportsUniformBuffers},extendedCreatePipelineOptions:{transformFeedbackVaryings:this._transformFeedbackVaryings,createAsRaw:!!(this._vertexSourceCodeOverride&&this._fragmentSourceCodeOverride)}}}_rebuildProgram(e,t,r,a){this._isReady=!1,this._vertexSourceCodeOverride=e,this._fragmentSourceCodeOverride=t,this.onError=(i,s)=>{a&&a(s)},this.onCompiled=()=>{let i=this.getEngine().scenes;if(i)for(let s=0;s<i.length;s++)i[s].markAllMaterialsAsDirty(127);this._pipelineContext._handlesSpectorRebuildCallback?.(r)},this._fallbacks=null,this._prepareEffect()}_onRenderingStateCompiled(e){if(this._pipelineContext=e,this._pipelineContext.setEngine(this._engine),this._attributes=[],this._pipelineContext._fillEffectInformation(this,this._uniformBuffersNames,this._uniformsNames,this._uniforms,this._samplerList,this._samplers,this._attributesNames,this._attributes),this._attributesNames)for(let t=0;t<this._attributesNames.length;t++){let r=this._attributesNames[t];this._attributeLocationByName[r]=this._attributes[t]}this._engine.bindSamplers(this),this._compilationError="",this._isReady=!0,this.onCompiled&&this.onCompiled(this),this.onCompileObservable.notifyObservers(this),this.onCompileObservable.clear(),this._loadWaiters=null,this._fallbacks&&this._fallbacks.unBindMesh(),n.AutomaticallyClearCodeCache&&this.clearCodeCache()}_prepareEffect(e=!1){let t=this._pipelineContext,r=!1;this._isReady=!1,this._pipelinePreparationFailed=!1;try{let a=!!(this._vertexSourceCodeOverride&&this._fragmentSourceCodeOverride),i=a?null:this.defines,s=a?this._vertexSourceCodeOverride:this._vertexSourceCode,o=a?this._fragmentSourceCodeOverride:this._fragmentSourceCode,l=this._engine;this._pipelineContext=bl({existingPipelineContext:e?t:null,vertex:s,fragment:o,context:l.shaderPlatformName==="WEBGL2"||l.shaderPlatformName==="WEBGL1"?l._gl:void 0,rebuildRebind:(c,h,f,_)=>this._rebuildProgram(c,h,f,_),defines:i,transformFeedbackVaryings:this._transformFeedbackVaryings,name:this._key.split(`
`).join("|"),createAsRaw:a,disableParallelCompilation:this._disableParallelShaderCompilation,shaderProcessingContext:this._processingContext,onRenderingStateCompiled:c=>{r=!0,t&&!e&&!pn(t)&&this._engine._deletePipelineContext(t),c&&!this._isDisposed&&this._onRenderingStateCompiled(c)}},c=>{let h=l.createPipelineContext(c);return h._effectCount=1,h},(c,...h)=>{let f=l._preparePipelineContextAsync(c,...h);f instanceof Promise&&f.catch(_=>{if(!(this._pipelineContext!==c||this._isDisposed)){if(this._pipelinePreparationFailed=!0,!r){this._processCompilationErrors(_,t);return}this._isReady=!1,this._processCompilationErrors(_,null,!1)}})},this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)),this._pipelineContext.isAsync&&this._checkIsReady(t)}catch(a){this._processCompilationErrors(a,t)}}_getShaderCodeAndErrorLine(e,t,r){let a=r?/FRAGMENT SHADER ERROR: 0:(\d+?):/:/VERTEX SHADER ERROR: 0:(\d+?):/,i=null;if(t&&e){let s=t.match(a);if(s&&s.length===2){let o=parseInt(s[1]),l=e.split(`
`,-1);l.length>=o&&(i=`Offending line [${o}] in ${r?"fragment":"vertex"} code: ${l[o-1]}`)}}return[e,i]}_processCompilationErrors(e,t=null,r=!0,a){this._compilationError=typeof e?.stack=="string"?e.stack:e?.message??String(e);let i=this._attributesNames,s=this._fallbacks;if(X.Error("Unable to compile effect:"),X.Error(`Uniforms: ${this._uniformsNames.join(" ")}`),X.Error(`Attributes: ${i.join(" ")}`),X.Error(`Defines:
`+this.defines),n.LogShaderCodeOnCompilationError){let l=null,c=null,h;this._pipelineContext?._getVertexShaderCode()&&([h,l]=this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(),this._compilationError,!1),h&&(X.Error("Vertex code:"),X.Error(h))),this._pipelineContext?._getFragmentShaderCode()&&([h,c]=this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(),this._compilationError,!0),h&&(X.Error("Fragment code:"),X.Error(h))),l&&X.Error(l),c&&X.Error(c)}X.Error("Error: "+this._compilationError);let o=()=>{this.onError&&this.onError(this,this._compilationError),this.onErrorObservable.notifyObservers(this),this._engine.onEffectErrorObservable.notifyObservers({effect:this,errors:this._compilationError})};if(t&&(this._pipelineContext=t,this._isReady=!0,o()),s&&r){this._pipelineContext=null;let l=!1;for(;!l&&s.hasMoreFallbacks;)this.defines=s.reduce(this.defines,this),l=this.defines!==a;l?(this._allFallbacksProcessed=!1,X.Error("Trying next fallback."),s._prepareSourcesAgain?.(this)||this._prepareEffect()):(this._allFallbacksProcessed=!0,o(),this.onErrorObservable.clear(),this._fallbacks&&this._fallbacks.unBindMesh())}else this._allFallbacksProcessed=!0,t||o(),s?.unBindMesh()}get isSupported(){return this._compilationError===""}_bindTexture(e,t){this._engine._bindTexture(this._samplers[e],t,e)}setTexture(e,t){this._engine.setTexture(this._samplers[e],this._uniforms[e],t,e)}setTextureArray(e,t){let r=e+"Ex";if(this._samplerList.indexOf(r+"0")===-1){let a=this._samplerList.indexOf(e);for(let s=1;s<t.length;s++){let o=r+(s-1).toString();this._samplerList.splice(a+s,0,o)}let i=0;for(let s of this._samplerList)this._samplers[s]=i,i+=1}this._engine.setTextureArray(this._samplers[e],this._uniforms[e],t,e)}bindUniformBuffer(e,t){let r=this._uniformBuffersNames[t];r===void 0||n._BaseCache[r]===e&&this._engine._features.useUBOBindingCache||(n._BaseCache[r]=e,this._engine.bindUniformBufferBase(e,r,t))}_forgetUniformBufferBinding(e){let t=this._uniformBuffersNames[e];t!==void 0&&(n._BaseCache[t]=void 0)}_getBoundUniformBuffer(e){let t=this._uniformBuffersNames[e];return t===void 0?void 0:n._BaseCache[t]}_isUniformBlockActive(e){return this._pipelineContext?._isUniformBlockActive?.(e)??!0}bindUniformBlock(e,t){this._engine.bindUniformBlock(this._pipelineContext,e,t)}setInt(e,t){return this._pipelineContext.setInt(e,t),this}setInt2(e,t,r){return this._pipelineContext.setInt2(e,t,r),this}setInt3(e,t,r,a){return this._pipelineContext.setInt3(e,t,r,a),this}setInt4(e,t,r,a,i){return this._pipelineContext.setInt4(e,t,r,a,i),this}setIntArray(e,t){return this._pipelineContext.setIntArray(e,t),this}setIntArray2(e,t){return this._pipelineContext.setIntArray2(e,t),this}setIntArray3(e,t){return this._pipelineContext.setIntArray3(e,t),this}setIntArray4(e,t){return this._pipelineContext.setIntArray4(e,t),this}setUInt(e,t){return this._pipelineContext.setUInt(e,t),this}setUInt2(e,t,r){return this._pipelineContext.setUInt2(e,t,r),this}setUInt3(e,t,r,a){return this._pipelineContext.setUInt3(e,t,r,a),this}setUInt4(e,t,r,a,i){return this._pipelineContext.setUInt4(e,t,r,a,i),this}setUIntArray(e,t){return this._pipelineContext.setUIntArray(e,t),this}setUIntArray2(e,t){return this._pipelineContext.setUIntArray2(e,t),this}setUIntArray3(e,t){return this._pipelineContext.setUIntArray3(e,t),this}setUIntArray4(e,t){return this._pipelineContext.setUIntArray4(e,t),this}setFloatArray(e,t){return this._pipelineContext.setArray(e,t),this}setFloatArray2(e,t){return this._pipelineContext.setArray2(e,t),this}setFloatArray3(e,t){return this._pipelineContext.setArray3(e,t),this}setFloatArray4(e,t){return this._pipelineContext.setArray4(e,t),this}setArray(e,t){return this._pipelineContext.setArray(e,t),this}setArray2(e,t){return this._pipelineContext.setArray2(e,t),this}setArray3(e,t){return this._pipelineContext.setArray3(e,t),this}setArray4(e,t){return this._pipelineContext.setArray4(e,t),this}setMatrices(e,t){return this._pipelineContext.setMatrices(e,t),this}setMatrix(e,t){return this._pipelineContext.setMatrix(e,t),this}setMatrix3x3(e,t){return this._pipelineContext.setMatrix3x3(e,t),this}setMatrix2x2(e,t){return this._pipelineContext.setMatrix2x2(e,t),this}setFloat(e,t){return this._pipelineContext.setFloat(e,t),this}setBool(e,t){return this._pipelineContext.setInt(e,t?1:0),this}setVector2(e,t){return this._pipelineContext.setVector2(e,t),this}setFloat2(e,t,r){return this._pipelineContext.setFloat2(e,t,r),this}setVector3(e,t){return this._pipelineContext.setVector3(e,t),this}setFloat3(e,t,r,a){return this._pipelineContext.setFloat3(e,t,r,a),this}setVector4(e,t){return this._pipelineContext.setVector4(e,t),this}setQuaternion(e,t){return this._pipelineContext.setQuaternion(e,t),this}setFloat4(e,t,r,a,i){return this._pipelineContext.setFloat4(e,t,r,a,i),this}setColor3(e,t){return this._pipelineContext.setColor3(e,t),this}setColor4(e,t,r){return this._pipelineContext.setColor4(e,t,r),this}setDirectColor4(e,t){return this._pipelineContext.setDirectColor4(e,t),this}clearCodeCache(){this._vertexSourceCode="",this._fragmentSourceCode="",this._fragmentSourceCodeBeforeMigration="",this._vertexSourceCodeBeforeMigration="",delete this._preparedSources?.includes}dispose(e=!1){if(e)this._refCount=0;else{if(n.PersistentMode)return;this._refCount--}this._refCount>0||this._isDisposed||(this._onReleaseEffectsObserver&&(this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver),this._onReleaseEffectsObserver=null),this._pipelineContext&&(this._pipelineContext._effectCount??0)<=1&&fa(this._pipelineContext),this._engine._releaseEffect(this),this.clearCodeCache(),this._isShaderCodeProcessingPending=!1,this._isDisposed=!0)}static RegisterShader(e,t,r,a=0){t&&(we.GetShadersStore(a)[`${e}PixelShader`]=t),r&&(we.GetShadersStore(a)[`${e}VertexShader`]=r)}static ResetCache(){n._BaseCache={}}};rt.LogShaderCodeOnCompilationError=!0;rt.PersistentMode=!1;rt.AutomaticallyClearCodeCache=!1;rt._UniqueIdSeed=0;rt._BaseCache={};rt.ShadersStore=we.ShadersStore;rt.IncludesShadersStore=we.IncludesShadersStore});function Rl(n){let e=n.split("?")[0],t=e.lastIndexOf(".");return t>-1?e.substring(t).toLowerCase():""}var El=k(()=>{});var Ni=k(()=>{Zt()});var Re,Rr=k(()=>{Ni();Re=class{static get LastCreatedEngine(){return this.Instances.length===0?null:this.Instances[this.Instances.length-1]}static get LastCreatedScene(){return this._LastCreatedScene}};Re.Instances=[];Re.OnEnginesDisposedObservable=new xe;Re._LastCreatedScene=null;Re.UseFallbackTexture=!0;Re.FallbackTexture=""});var gt,Hi=k(()=>{gt=class n{static SetMatrixPrecision(e){if(n.MatrixTrackPrecisionChange=!1,e&&!n.MatrixUse64Bits&&n.MatrixTrackedMatrices)for(let t=0;t<n.MatrixTrackedMatrices.length;++t){let r=n.MatrixTrackedMatrices[t],a=r._m;r._m=new Array(16);for(let i=0;i<16;++i)r._m[i]=a[i]}n.MatrixUse64Bits=e,n.MatrixCurrentType=n.MatrixUse64Bits?Array:Float32Array,n.MatrixTrackedMatrices=null}};gt.MatrixUse64Bits=!1;gt.MatrixTrackPrecisionChange=!0;gt.MatrixCurrentType=Float32Array;gt.MatrixTrackedMatrices=[]});var Gt,mn=k(()=>{xr();Gt=class{static get Now(){return et()&&window.performance&&window.performance.now?window.performance.now():Date.now()}}});var da,Al=k(()=>{da=class{constructor(e=!0){this._isDepthTestDirty=!1,this._isDepthMaskDirty=!1,this._isDepthFuncDirty=!1,this._isCullFaceDirty=!1,this._isCullDirty=!1,this._isZOffsetDirty=!1,this._isFrontFaceDirty=!1,e&&this.reset()}get isDirty(){return this._isDepthFuncDirty||this._isDepthTestDirty||this._isDepthMaskDirty||this._isCullFaceDirty||this._isCullDirty||this._isZOffsetDirty||this._isFrontFaceDirty}get zOffset(){return this._zOffset}set zOffset(e){this._zOffset!==e&&(this._zOffset=e,this._isZOffsetDirty=!0)}get zOffsetUnits(){return this._zOffsetUnits}set zOffsetUnits(e){this._zOffsetUnits!==e&&(this._zOffsetUnits=e,this._isZOffsetDirty=!0)}get cullFace(){return this._cullFace}set cullFace(e){this._cullFace!==e&&(this._cullFace=e,this._isCullFaceDirty=!0)}get cull(){return this._cull}set cull(e){this._cull!==e&&(this._cull=e,this._isCullDirty=!0)}get depthFunc(){return this._depthFunc}set depthFunc(e){this._depthFunc!==e&&(this._depthFunc=e,this._isDepthFuncDirty=!0)}get depthMask(){return this._depthMask}set depthMask(e){this._depthMask!==e&&(this._depthMask=e,this._isDepthMaskDirty=!0)}get depthTest(){return this._depthTest}set depthTest(e){this._depthTest!==e&&(this._depthTest=e,this._isDepthTestDirty=!0)}get frontFace(){return this._frontFace}set frontFace(e){this._frontFace!==e&&(this._frontFace=e,this._isFrontFaceDirty=!0)}reset(){this._depthMask=!0,this._depthTest=!0,this._depthFunc=null,this._cullFace=null,this._cull=null,this._zOffset=0,this._zOffsetUnits=0,this._frontFace=null,this._isDepthTestDirty=!0,this._isDepthMaskDirty=!0,this._isDepthFuncDirty=!1,this._isCullFaceDirty=!1,this._isCullDirty=!1,this._isZOffsetDirty=!0,this._isFrontFaceDirty=!1}apply(e){this.isDirty&&(this._isCullDirty&&(this.cull?e.enable(e.CULL_FACE):e.disable(e.CULL_FACE),this._isCullDirty=!1),this._isCullFaceDirty&&(e.cullFace(this.cullFace),this._isCullFaceDirty=!1),this._isDepthMaskDirty&&(e.depthMask(this.depthMask),this._isDepthMaskDirty=!1),this._isDepthTestDirty&&(this.depthTest?e.enable(e.DEPTH_TEST):e.disable(e.DEPTH_TEST),this._isDepthTestDirty=!1),this._isDepthFuncDirty&&(e.depthFunc(this.depthFunc),this._isDepthFuncDirty=!1),this._isZOffsetDirty&&(this.zOffset||this.zOffsetUnits?(e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(this.zOffset,this.zOffsetUnits)):e.disable(e.POLYGON_OFFSET_FILL),this._isZOffsetDirty=!1),this._isFrontFaceDirty&&(e.frontFace(this.frontFace),this._isFrontFaceDirty=!1))}}});var pa,Sl=k(()=>{pa=class{get isDirty(){return this._isStencilTestDirty||this._isStencilMaskDirty||this._isStencilFuncDirty||this._isStencilOpDirty}get func(){return this._func}set func(e){this._func!==e&&(this._func=e,this._isStencilFuncDirty=!0)}get backFunc(){return this._func}set backFunc(e){this._backFunc!==e&&(this._backFunc=e,this._isStencilFuncDirty=!0)}get funcRef(){return this._funcRef}set funcRef(e){this._funcRef!==e&&(this._funcRef=e,this._isStencilFuncDirty=!0)}get funcMask(){return this._funcMask}set funcMask(e){this._funcMask!==e&&(this._funcMask=e,this._isStencilFuncDirty=!0)}get opStencilFail(){return this._opStencilFail}set opStencilFail(e){this._opStencilFail!==e&&(this._opStencilFail=e,this._isStencilOpDirty=!0)}get opDepthFail(){return this._opDepthFail}set opDepthFail(e){this._opDepthFail!==e&&(this._opDepthFail=e,this._isStencilOpDirty=!0)}get opStencilDepthPass(){return this._opStencilDepthPass}set opStencilDepthPass(e){this._opStencilDepthPass!==e&&(this._opStencilDepthPass=e,this._isStencilOpDirty=!0)}get backOpStencilFail(){return this._backOpStencilFail}set backOpStencilFail(e){this._backOpStencilFail!==e&&(this._backOpStencilFail=e,this._isStencilOpDirty=!0)}get backOpDepthFail(){return this._backOpDepthFail}set backOpDepthFail(e){this._backOpDepthFail!==e&&(this._backOpDepthFail=e,this._isStencilOpDirty=!0)}get backOpStencilDepthPass(){return this._backOpStencilDepthPass}set backOpStencilDepthPass(e){this._backOpStencilDepthPass!==e&&(this._backOpStencilDepthPass=e,this._isStencilOpDirty=!0)}get mask(){return this._mask}set mask(e){this._mask!==e&&(this._mask=e,this._isStencilMaskDirty=!0)}get enabled(){return this._enabled}set enabled(e){this._enabled!==e&&(this._enabled=e,this._isStencilTestDirty=!0)}constructor(e=!0){this._isStencilTestDirty=!1,this._isStencilMaskDirty=!1,this._isStencilFuncDirty=!1,this._isStencilOpDirty=!1,this.useStencilGlobalOnly=!1,e&&this.reset()}reset(){this.stencilMaterial=void 0,this.stencilGlobal?.reset(),this._isStencilTestDirty=!0,this._isStencilMaskDirty=!0,this._isStencilFuncDirty=!0,this._isStencilOpDirty=!0}apply(e){if(!e)return;let t=!this.useStencilGlobalOnly&&!!this.stencilMaterial?.enabled;this.enabled=t?this.stencilMaterial.enabled:this.stencilGlobal.enabled,this.func=t?this.stencilMaterial.func:this.stencilGlobal.func,this.backFunc=t?this.stencilMaterial.backFunc:this.stencilGlobal.backFunc,this.funcRef=t?this.stencilMaterial.funcRef:this.stencilGlobal.funcRef,this.funcMask=t?this.stencilMaterial.funcMask:this.stencilGlobal.funcMask,this.opStencilFail=t?this.stencilMaterial.opStencilFail:this.stencilGlobal.opStencilFail,this.opDepthFail=t?this.stencilMaterial.opDepthFail:this.stencilGlobal.opDepthFail,this.opStencilDepthPass=t?this.stencilMaterial.opStencilDepthPass:this.stencilGlobal.opStencilDepthPass,this.backOpStencilFail=t?this.stencilMaterial.backOpStencilFail:this.stencilGlobal.backOpStencilFail,this.backOpDepthFail=t?this.stencilMaterial.backOpDepthFail:this.stencilGlobal.backOpDepthFail,this.backOpStencilDepthPass=t?this.stencilMaterial.backOpStencilDepthPass:this.stencilGlobal.backOpStencilDepthPass,this.mask=t?this.stencilMaterial.mask:this.stencilGlobal.mask,this.isDirty&&(this._isStencilTestDirty&&(this.enabled?e.enable(e.STENCIL_TEST):e.disable(e.STENCIL_TEST),this._isStencilTestDirty=!1),this._isStencilMaskDirty&&(e.stencilMask(this.mask),this._isStencilMaskDirty=!1),this._isStencilFuncDirty&&(e.stencilFuncSeparate(e.FRONT,this.func,this.funcRef,this.funcMask),e.stencilFuncSeparate(e.BACK,this.backFunc,this.funcRef,this.funcMask),this._isStencilFuncDirty=!1),this._isStencilOpDirty&&(e.stencilOpSeparate(e.FRONT,this.opStencilFail,this.opDepthFail,this.opStencilDepthPass),e.stencilOpSeparate(e.BACK,this.backOpStencilFail,this.backOpDepthFail,this.backOpStencilDepthPass),this._isStencilOpDirty=!1))}}});var Lr,Cl=k(()=>{Lr=class n{constructor(){this.reset()}reset(){this.enabled=!1,this.mask=255,this.funcRef=1,this.funcMask=255,this.func=n.ALWAYS,this.opStencilFail=n.KEEP,this.opDepthFail=n.KEEP,this.opStencilDepthPass=n.REPLACE,this.backFunc=n.ALWAYS,this.backOpStencilFail=n.KEEP,this.backOpDepthFail=n.KEEP,this.backOpStencilDepthPass=n.REPLACE}get stencilFunc(){return this.func}set stencilFunc(e){this.func=e}get stencilBackFunc(){return this.backFunc}set stencilBackFunc(e){this.backFunc=e}get stencilFuncRef(){return this.funcRef}set stencilFuncRef(e){this.funcRef=e}get stencilFuncMask(){return this.funcMask}set stencilFuncMask(e){this.funcMask=e}get stencilOpStencilFail(){return this.opStencilFail}set stencilOpStencilFail(e){this.opStencilFail=e}get stencilOpDepthFail(){return this.opDepthFail}set stencilOpDepthFail(e){this.opDepthFail=e}get stencilOpStencilDepthPass(){return this.opStencilDepthPass}set stencilOpStencilDepthPass(e){this.opStencilDepthPass=e}get stencilBackOpStencilFail(){return this.backOpStencilFail}set stencilBackOpStencilFail(e){this.backOpStencilFail=e}get stencilBackOpDepthFail(){return this.backOpDepthFail}set stencilBackOpDepthFail(e){this.backOpDepthFail=e}get stencilBackOpStencilDepthPass(){return this.backOpStencilDepthPass}set stencilBackOpStencilDepthPass(e){this.backOpStencilDepthPass=e}get stencilMask(){return this.mask}set stencilMask(e){this.mask=e}get stencilTest(){return this.enabled}set stencilTest(e){this.enabled=e}};Lr.ALWAYS=519;Lr.KEEP=7680;Lr.REPLACE=7681});var Xr,Wi=k(()=>{Xr=class{constructor(e){this._supportBlendParametersPerTarget=e,this._blendFunctionParameters=new Array(32),this._blendEquationParameters=new Array(16),this._blendConstants=new Array(4),this._isBlendConstantsDirty=!1,this._alphaBlend=Array(8).fill(!1),this._numTargetEnabled=0,this._isAlphaBlendDirty=!1,this._isBlendFunctionParametersDirty=!1,this._isBlendEquationParametersDirty=!1,this._blendDisabledTargetsMask=0,this._numTargets=1,this.reset()}get isDirty(){return this._isAlphaBlendDirty||this._isBlendFunctionParametersDirty||this._isBlendEquationParametersDirty}get alphaBlend(){return this._numTargetEnabled>0}set alphaBlend(e){this.setAlphaBlend(e)}setAlphaBlend(e,t=0){this._alphaBlend[t]!==e&&(e?this._numTargetEnabled++:this._numTargetEnabled--,this._alphaBlend[t]=e,this._isAlphaBlendDirty=!0)}setAlphaBlendConstants(e,t,r,a){this._blendConstants[0]===e&&this._blendConstants[1]===t&&this._blendConstants[2]===r&&this._blendConstants[3]===a||(this._blendConstants[0]=e,this._blendConstants[1]=t,this._blendConstants[2]=r,this._blendConstants[3]=a,this._isBlendConstantsDirty=!0)}setAlphaBlendFunctionParameters(e,t,r,a,i=0){let s=i*4;this._blendFunctionParameters[s+0]===e&&this._blendFunctionParameters[s+1]===t&&this._blendFunctionParameters[s+2]===r&&this._blendFunctionParameters[s+3]===a||(this._blendFunctionParameters[s+0]=e,this._blendFunctionParameters[s+1]=t,this._blendFunctionParameters[s+2]=r,this._blendFunctionParameters[s+3]=a,this._isBlendFunctionParametersDirty=!0)}setAlphaEquationParameters(e,t,r=0){let a=r*2;this._blendEquationParameters[a+0]===e&&this._blendEquationParameters[a+1]===t||(this._blendEquationParameters[a+0]=e,this._blendEquationParameters[a+1]=t,this._isBlendEquationParametersDirty=!0)}reset(){this._alphaBlend.fill(!1),this._numTargetEnabled=0,this._blendFunctionParameters.fill(null),this._blendEquationParameters.fill(null),this._blendConstants[0]=null,this._blendConstants[1]=null,this._blendConstants[2]=null,this._blendConstants[3]=null,this._isAlphaBlendDirty=!0,this._isBlendFunctionParametersDirty=!1,this._isBlendEquationParametersDirty=!1,this._isBlendConstantsDirty=!1,this._blendDisabledTargetsMask=0,this._numTargets=1}apply(e,t=1,r=0){if(this._numTargets!==t&&(this._numTargets=t,this._isAlphaBlendDirty=!0),this._blendDisabledTargetsMask!==r&&(this._blendDisabledTargetsMask=r,this._isAlphaBlendDirty=!0),!this.isDirty)return;if(this._isBlendConstantsDirty&&(e.blendColor(this._blendConstants[0],this._blendConstants[1],this._blendConstants[2],this._blendConstants[3]),this._isBlendConstantsDirty=!1),t===1||!this._supportBlendParametersPerTarget){if(this._isAlphaBlendDirty){if(t>1&&r!==0&&this.alphaBlend)throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");this._alphaBlend[0]&&(r&1)===0?e.enable(e.BLEND):e.disable(e.BLEND),this._isAlphaBlendDirty=!1}this._isBlendFunctionParametersDirty&&(e.blendFuncSeparate(this._blendFunctionParameters[0],this._blendFunctionParameters[1],this._blendFunctionParameters[2],this._blendFunctionParameters[3]),this._isBlendFunctionParametersDirty=!1),this._isBlendEquationParametersDirty&&(e.blendEquationSeparate(this._blendEquationParameters[0],this._blendEquationParameters[1]),this._isBlendEquationParametersDirty=!1);return}let a=e;if(this._isAlphaBlendDirty){for(let i=0;i<t;i++){let s=i<this._numTargetEnabled?i:0;this._alphaBlend[s]&&(r&1<<i)===0?a.enableIndexed(e.BLEND,i):a.disableIndexed(e.BLEND,i)}this._isAlphaBlendDirty=!1}if(this._isBlendFunctionParametersDirty){for(let i=0;i<t;i++){let s=i<this._numTargetEnabled?i*4:0;a.blendFuncSeparateIndexed(i,this._blendFunctionParameters[s+0],this._blendFunctionParameters[s+1],this._blendFunctionParameters[s+2],this._blendFunctionParameters[s+3])}this._isBlendFunctionParametersDirty=!1}if(this._isBlendEquationParametersDirty){for(let i=0;i<t;i++){let s=i<this._numTargetEnabled?i*2:0;a.blendEquationSeparateIndexed(i,this._blendEquationParameters[s+0],this._blendEquationParameters[s+1])}this._isBlendEquationParametersDirty=!1}}setAlphaMode(e,t){let r=32774;switch(e){case 0:break;case 7:this.setAlphaBlendFunctionParameters(1,771,1,1,t);break;case 8:this.setAlphaBlendFunctionParameters(1,771,1,771,t);break;case 2:this.setAlphaBlendFunctionParameters(770,771,1,1,t);break;case 6:this.setAlphaBlendFunctionParameters(1,1,0,1,t);break;case 1:this.setAlphaBlendFunctionParameters(770,1,0,1,t);break;case 3:this.setAlphaBlendFunctionParameters(0,769,1,1,t);break;case 4:this.setAlphaBlendFunctionParameters(774,0,1,1,t);break;case 5:this.setAlphaBlendFunctionParameters(770,769,1,1,t);break;case 9:this.setAlphaBlendFunctionParameters(32769,32770,32771,32772,t);break;case 10:this.setAlphaBlendFunctionParameters(1,769,1,771,t);break;case 11:this.setAlphaBlendFunctionParameters(1,1,1,1,t);break;case 12:this.setAlphaBlendFunctionParameters(772,1,0,0,t);break;case 13:this.setAlphaBlendFunctionParameters(775,769,773,771,t);break;case 14:this.setAlphaBlendFunctionParameters(1,771,1,771,t);break;case 15:this.setAlphaBlendFunctionParameters(1,1,1,0,t);break;case 16:this.setAlphaBlendFunctionParameters(775,769,0,1,t);break;case 17:this.setAlphaBlendFunctionParameters(770,771,1,771,t);break;case 18:this.setAlphaBlendFunctionParameters(1,1,1,1,t),r=32775;break;case 19:this.setAlphaBlendFunctionParameters(1,1,1,1,t),r=32776;break;case 20:this.setAlphaBlendFunctionParameters(1,35065,0,1,t);break;case 21:this.setAlphaBlendFunctionParameters(1,0,1,771,t);break}this.setAlphaEquationParameters(r,r,t)}}});var ga,Pl=k(()=>{ga=class{get wrapU(){return this._cachedWrapU}set wrapU(e){this._cachedWrapU=e}get wrapV(){return this._cachedWrapV}set wrapV(e){this._cachedWrapV=e}get wrapR(){return this._cachedWrapR}set wrapR(e){this._cachedWrapR=e}get anisotropicFilteringLevel(){return this._cachedAnisotropicFilteringLevel}set anisotropicFilteringLevel(e){this._cachedAnisotropicFilteringLevel=e}get comparisonFunction(){return this._comparisonFunction}set comparisonFunction(e){this._comparisonFunction=e}get useMipMaps(){return this._useMipMaps}set useMipMaps(e){this._useMipMaps=e}constructor(){this.samplingMode=-1,this._useMipMaps=!0,this._cachedWrapU=null,this._cachedWrapV=null,this._cachedWrapR=null,this._cachedAnisotropicFilteringLevel=null,this._comparisonFunction=0}setParameters(e=1,t=1,r=1,a=1,i=2,s=0){return this._cachedWrapU=e,this._cachedWrapV=t,this._cachedWrapR=r,this._cachedAnisotropicFilteringLevel=a,this.samplingMode=i,this._comparisonFunction=s,this}compareSampler(e){return this._cachedWrapU===e._cachedWrapU&&this._cachedWrapV===e._cachedWrapV&&this._cachedWrapR===e._cachedWrapR&&this._cachedAnisotropicFilteringLevel===e._cachedAnisotropicFilteringLevel&&this.samplingMode===e.samplingMode&&this._comparisonFunction===e._comparisonFunction&&this._useMipMaps===e._useMipMaps}}});var Fl,qe,zt=k(()=>{Ni();Pl();(function(n){n[n.Unknown=0]="Unknown",n[n.Url=1]="Url",n[n.Temp=2]="Temp",n[n.Raw=3]="Raw",n[n.Dynamic=4]="Dynamic",n[n.RenderTarget=5]="RenderTarget",n[n.MultiRenderTarget=6]="MultiRenderTarget",n[n.Cube=7]="Cube",n[n.CubeRaw=8]="CubeRaw",n[n.CubePrefiltered=9]="CubePrefiltered",n[n.Raw3D=10]="Raw3D",n[n.Raw2DArray=11]="Raw2DArray",n[n.DepthStencil=12]="DepthStencil",n[n.CubeRawRGBD=13]="CubeRawRGBD",n[n.Depth=14]="Depth",n[n.External=15]="External"})(Fl||(Fl={}));qe=class n extends ga{get useMipMaps(){return this._useMipMaps===null?this.generateMipMaps:this._useMipMaps}set useMipMaps(e){this._useMipMaps=e}get uniqueId(){return this._uniqueId}_setUniqueId(e){this._uniqueId=e}getEngine(){return this._engine}get source(){return this._source}constructor(e,t,r=!1){super(),this.isReady=!1,this.isCube=!1,this.is3D=!1,this.is2DArray=!1,this.isMultiview=!1,this.url="",this.generateMipMaps=!1,this._useMipMaps=null,this.mipLevelCount=1,this.samples=0,this.type=-1,this.format=-1,this.onLoadedObservable=new xe,this.onErrorObservable=new xe,this._loadError=null,this.onRebuildCallback=null,this.width=0,this.height=0,this.depth=0,this.baseWidth=0,this.baseHeight=0,this.baseDepth=0,this.invertY=!1,this._invertVScale=!1,this._associatedChannel=-1,this._source=0,this._buffer=null,this._bufferView=null,this._bufferViewArray=null,this._bufferViewArrayArray=null,this._size=0,this._extension="",this._files=null,this._workingCanvas=null,this._workingContext=null,this._cachedCoordinatesMode=null,this._isDisabled=!1,this._compression=null,this._uploadedCompressedFormat=null,this._sphericalPolynomial=null,this._sphericalPolynomialPromise=null,this._sphericalPolynomialComputed=!1,this._lodGenerationScale=0,this._lodGenerationOffset=0,this._useSRGBBuffer=!1,this._creationFlags=0,this._lodTextureHigh=null,this._lodTextureMid=null,this._lodTextureLow=null,this._isRGBD=!1,this._isPrefiltered=!1,this._linearSpecularLOD=!1,this._irradianceTexture=null,this._hardwareTexture=null,this._maxLodLevel=null,this._references=1,this._gammaSpace=null,this._premulAlpha=!1,this._dynamicTextureSource=null,this._autoMSAAManagement=!1,this._engine=e,this._source=t,this._uniqueId=n._Counter++,r||(this._hardwareTexture=e._createHardwareTexture())}incrementReferences(){this._references++}_setError(e,t){this._loadError={message:e,exception:t},this.onErrorObservable.notifyObservers(this._loadError)}updateSize(e,t,r=1){this._engine.updateTextureDimensions(this,e,t,r),this.width=e,this.height=t,this.depth=r,this.baseWidth=e,this.baseHeight=t,this.baseDepth=r,this._size=e*t*r}_rebuild(){if(this.isReady=!1,this._cachedCoordinatesMode=null,this._cachedWrapU=null,this._cachedWrapV=null,this._cachedWrapR=null,this._cachedAnisotropicFilteringLevel=null,this.onRebuildCallback){let t=this.onRebuildCallback(this),r=a=>{a._swapAndDie(this,!1),this.isReady=t.isReady};t.isAsync?t.proxy.then(r):r(t.proxy);return}let e;switch(this.source){case 2:break;case 1:e=this._engine.createTexture(this._originalUrl??this.url,!this.generateMipMaps,this.invertY,null,this.samplingMode,t=>{t._swapAndDie(this,!1),this.isReady=!0},null,this._buffer,void 0,this.format,this._extension,void 0,void 0,void 0,this._useSRGBBuffer);return;case 3:if(e=this._engine.createRawTexture(this._bufferView,this.baseWidth,this.baseHeight,this.format,this.generateMipMaps,this.invertY,this.samplingMode,this._compression,this.type,this._creationFlags,this._useSRGBBuffer,this.mipLevelCount),e._swapAndDie(this,!1),this._bufferViewArray)for(let t=0;t<this._bufferViewArray.length;t++){let r=this._bufferViewArray[t];r&&this._engine.updateRawTexture(this,r,this.format,this.invertY,this._compression,this.type,this._useSRGBBuffer,t)}this.isReady=!0;break;case 10:e=this._engine.createRawTexture3D(this._bufferView,this.baseWidth,this.baseHeight,this.baseDepth,this.format,this.generateMipMaps,this.invertY,this.samplingMode,this._compression,this.type),e._swapAndDie(this,!1),this.isReady=!0;break;case 11:if(e=this._engine.createRawTexture2DArray(this._bufferView,this.baseWidth,this.baseHeight,this.baseDepth,this.format,this.generateMipMaps,this.invertY,this.samplingMode,this._compression,this.type,this._creationFlags,this.mipLevelCount),e._swapAndDie(this,!1),this._bufferViewArray)for(let t=0;t<this._bufferViewArray.length;t++){let r=this._bufferViewArray[t];r&&this._engine.updateRawTexture2DArray(this,r,this.format,this.invertY,this._compression,this.type,t)}this.isReady=!0;break;case 4:e=this._engine.createDynamicTexture(this.baseWidth,this.baseHeight,this.generateMipMaps,this.samplingMode),e._swapAndDie(this,!1),this._dynamicTextureSource&&this._engine.updateDynamicTexture(this,this._dynamicTextureSource,this.invertY,this._premulAlpha,this.format,!0);break;case 7:e=this._engine.createCubeTexture(this.url,null,this._files,!this.generateMipMaps,()=>{e._swapAndDie(this,!1),this.isReady=!0},null,this.format,this._extension,!1,0,0,null,void 0,this._useSRGBBuffer,ArrayBuffer.isView(this._buffer)?this._buffer:null);return;case 8:e=this._engine.createRawCubeTexture(this._bufferViewArray,this.width,this._originalFormat??this.format,this.type,this.generateMipMaps,this.invertY,this.samplingMode,this._compression),e._swapAndDie(this,!1),this.isReady=!0;break;case 13:return;case 9:e=this._engine.createPrefilteredCubeTexture(this.url,null,this._lodGenerationScale,this._lodGenerationOffset,t=>{t&&t._swapAndDie(this,!1),this.isReady=!0},null,this.format,this._extension,void 0,ArrayBuffer.isView(this._buffer)?this._buffer:null),e._sphericalPolynomial=this._sphericalPolynomial;return;case 12:case 14:break;case 15:break}}_swapAndDie(e,t=!0){this._hardwareTexture?.setUsage(e._source,this.generateMipMaps,this.is2DArray,this.isCube,this.is3D,this.width,this.height,this.depth),e._hardwareTexture=this._hardwareTexture,e._uploadedCompressedFormat=this._uploadedCompressedFormat,e._setUniqueId(n._Counter++),t&&(e._isRGBD=this._isRGBD),this._lodTextureHigh&&(e._lodTextureHigh&&e._lodTextureHigh.dispose(),e._lodTextureHigh=this._lodTextureHigh),this._lodTextureMid&&(e._lodTextureMid&&e._lodTextureMid.dispose(),e._lodTextureMid=this._lodTextureMid),this._lodTextureLow&&(e._lodTextureLow&&e._lodTextureLow.dispose(),e._lodTextureLow=this._lodTextureLow),this._irradianceTexture&&(e._irradianceTexture&&e._irradianceTexture.dispose(),e._irradianceTexture=this._irradianceTexture);let r=this._engine.getLoadedTexturesCache(),a=r.indexOf(this);a!==-1&&r.splice(a,1),a=r.indexOf(e),a===-1&&r.push(e)}dispose(){this._references--,this._references===0&&(this.onLoadedObservable.clear(),this.onErrorObservable.clear(),this._engine._releaseTexture(this),this._hardwareTexture=null,this._dynamicTextureSource=null)}};qe._Counter=0});function Gl(n,e){if(e){let{requestAnimationFrame:t}=e;if(typeof t=="function")return t(n)}if(et()){let{requestAnimationFrame:t}=e||window;if(typeof t=="function")return t(n)}else if(typeof requestAnimationFrame=="function")return requestAnimationFrame(n);return setTimeout(n,16)}var j,mt=k(()=>{Zt();gn();El();Rr();Ze();Hi();mn();Al();Sl();Cl();Wi();Tr();zt();xr();br();j=class n{get frameId(){return this._frameId}get isWebGPU(){return this._isWebGPU}_getShaderProcessor(e){return this._shaderProcessor}_resetAlphaMode(){this._alphaMode.fill(-1),this._alphaEquation.fill(-1)}get shaderPlatformName(){return this._shaderPlatformName}_clearEmptyResources(){this._emptyTexture=null,this._emptyCubeTexture=null,this._emptyTexture3D=null,this._emptyTexture2DArray=null}get useReverseDepthBuffer(){return this._useReverseDepthBuffer}set useReverseDepthBuffer(e){e!==this._useReverseDepthBuffer&&(this._useReverseDepthBuffer=e,e?this._depthCullingState.depthFunc=518:this._depthCullingState.depthFunc=515)}setColorWrite(e){e!==this._colorWrite&&(this._colorWriteChanged=!0,this._colorWrite=e)}getColorWrite(){return this._colorWrite}get depthCullingState(){return this._depthCullingState}get alphaState(){return this._alphaState}get stencilState(){return this._stencilState}get stencilStateComposer(){return this._stencilStateComposer}_getGlobalDefines(e){if(e){this.isNDCHalfZRange?e.IS_NDC_HALF_ZRANGE="":delete e.IS_NDC_HALF_ZRANGE,this.useReverseDepthBuffer?e.USE_REVERSE_DEPTHBUFFER="":delete e.USE_REVERSE_DEPTHBUFFER,this.useExactSrgbConversions?e.USE_EXACT_SRGB_CONVERSIONS="":delete e.USE_EXACT_SRGB_CONVERSIONS;return}else{let t="";return this.isNDCHalfZRange&&(t+="#define IS_NDC_HALF_ZRANGE"),this.useReverseDepthBuffer&&(t&&(t+=`
`),t+="#define USE_REVERSE_DEPTHBUFFER"),this.useExactSrgbConversions&&(t&&(t+=`
`),t+="#define USE_EXACT_SRGB_CONVERSIONS"),t}}_rebuildInternalTextures(){let e=this._internalTexturesCache.slice();for(let t of e)t._rebuild()}_rebuildRenderTargetWrappers(){let e=this._renderTargetWrapperCache.slice();for(let t of e)t.textures?.some(r=>r.source===15)||t._rebuild()}_rebuildEffects(){for(let e in this._compiledEffects){let t=this._compiledEffects[e];t._isShaderCodeProcessingPending||t._loadError&&!t._hasUsableSources||(t._pipelineContext=null,t._prepareEffect())}rt.ResetCache()}_rebuildGraphicsResources(){this.wipeCaches(!0),this._rebuildEffects(),this._rebuildComputeEffects?.(),this._rebuildBuffers(),this._rebuildInternalTextures(),this._rebuildTextures(),this._rebuildRenderTargetWrappers(),this.wipeCaches(!0)}_flagContextRestored(){X.Warn(this.name+" context successfully restored."),this.onContextRestoredObservable.notifyObservers(this),this._contextWasLost=!1}_restoreEngineAfterContextLost(e){setTimeout(async()=>{this._clearEmptyResources(),this._lazyClearPending&&this._cancelLazyClear();let t=this._depthCullingState.depthTest,r=this._depthCullingState.depthFunc,a=this._depthCullingState.depthMask,i=this._stencilState.stencilTest;try{await e()}catch(s){X.Error(`${this.name}: context restoration failed: ${String(s)}`);return}this._rebuildGraphicsResources(),this._depthCullingState.depthTest=t,this._depthCullingState.depthFunc=r,this._depthCullingState.depthMask=a,this._stencilState.stencilTest=i,this._flagContextRestored()},0)}get isDisposed(){return this._isDisposed}get snapshotRendering(){return!1}set snapshotRendering(e){}_beginRenderingGroups(){}_clearBetweenRenderingGroups(e,t){this.clear(null,!1,e,t)}_endRenderingGroups(){}_issueRenderingGroupClearsAgain(){}get snapshotRenderingMode(){return 0}set snapshotRenderingMode(e){}getClassName(){return"AbstractEngine"}get emptyTexture(){return this._emptyTexture||(this._emptyTexture=this.createRawTexture(new Uint8Array(4),1,1,5,!1,!1,1)),this._emptyTexture}get emptyTexture3D(){return this._emptyTexture3D||(this._emptyTexture3D=this.createRawTexture3D(new Uint8Array(4),1,1,1,5,!1,!1,1)),this._emptyTexture3D}get emptyTexture2DArray(){return this._emptyTexture2DArray||(this._emptyTexture2DArray=this.createRawTexture2DArray(new Uint8Array(4),1,1,1,5,!1,!1,1)),this._emptyTexture2DArray}get emptyCubeTexture(){if(!this._emptyCubeTexture){let e=new Uint8Array(4),t=[e,e,e,e,e,e];this._emptyCubeTexture=this.createRawCubeTexture(t,1,5,0,!1,!1,1)}return this._emptyCubeTexture}set framebufferDimensionsObject(e){this._framebufferDimensionsObject=e}get activeRenderLoops(){return this._activeRenderLoops}stopRenderLoop(e){if(!e){this._activeRenderLoops.length=0,this._cancelFrame();return}let t=this._activeRenderLoops.indexOf(e);t>=0&&(this._activeRenderLoops.splice(t,1),this._activeRenderLoops.length==0&&this._cancelFrame())}_cancelFrame(){if(this.customAnimationFrameRequester){if(this._frameHandler!==0){this._frameHandler=0;let{cancelAnimationFrame:e}=this.customAnimationFrameRequester;e&&e(this.customAnimationFrameRequester.requestID),delete this.customAnimationFrameRequester.requestID}return}if(this._frameHandler!==0){let e=this._frameHandler;if(this._frameHandler=0,et()){let{cancelAnimationFrame:t}=this.getHostWindow()||window;if(typeof t=="function")return t(e)}else if(typeof cancelAnimationFrame=="function")return cancelAnimationFrame(e);return clearTimeout(e)}}beginFrame(){this.onBeginFrameObservable.notifyObservers(this)}endFrame(){this._frameId++,this.onEndFrameObservable.notifyObservers(this)}get maxFPS(){return this._maxFPS}set maxFPS(e){if(this._maxFPS=e,e!==void 0){if(e<=0){this._minFrameTime=Number.MAX_VALUE;return}this._minFrameTime=1e3/e}}_isOverFrameTime(e){if(!e||this._maxFPS===void 0)return!1;let t=e-this._lastFrameTime;return this._lastFrameTime=e,this._renderAccumulator+=t,this._renderAccumulator<this._minFrameTime?!0:(this._renderAccumulator-=this._minFrameTime,this._renderAccumulator>this._minFrameTime&&(this._renderAccumulator=this._minFrameTime),!1)}_processFrame(e){if(this._frameHandler=0,!this._contextWasLost&&!this._isOverFrameTime(e)){let t=!0;(this.isDisposed||!this.renderEvenInBackground&&this._windowIsBackground)&&(t=!1),t&&(this.beginFrame(),!this.skipFrameRender&&!this._renderViews()&&this._renderFrame(),this.endFrame())}}_renderLoop(e){this._processFrame(e),this._activeRenderLoops.length>0&&this._frameHandler===0&&this._queueNewFrameForRenderLoop()}_renderFrame(){for(let e=0;e<this._activeRenderLoops.length;e++){let t=this._activeRenderLoops[e];t()}}_renderViews(){return!1}_queueNewFrame(e,t){return Gl(e,t)}_queueNewFrameForRenderLoop(){this.customAnimationFrameRequester?(this.customAnimationFrameRequester.requestID=this._queueNewFrame(this.customAnimationFrameRequester.renderFunction||this._boundRenderFunction,this.customAnimationFrameRequester),this._frameHandler=this.customAnimationFrameRequester.requestID):this._frameHandler=this._queueNewFrame(this._boundRenderFunction,this.getHostWindow())}runRenderLoop(e){this._activeRenderLoops.indexOf(e)===-1&&(this._activeRenderLoops.push(e),this._activeRenderLoops.length===1&&this._frameHandler===0&&this._queueNewFrameForRenderLoop())}getDepthBuffer(){return this._depthCullingState.depthTest}setDepthBuffer(e){this._depthCullingState.depthTest=e}setZOffset(e){this._depthCullingState.zOffset=this.useReverseDepthBuffer?-e:e}getZOffset(){let e=this._depthCullingState.zOffset;return this.useReverseDepthBuffer?-e:e}setZOffsetUnits(e){this._depthCullingState.zOffsetUnits=this.useReverseDepthBuffer?-e:e}getZOffsetUnits(){let e=this._depthCullingState.zOffsetUnits;return this.useReverseDepthBuffer?-e:e}getHostWindow(){return et()?this._renderingCanvas&&this._renderingCanvas.ownerDocument&&this._renderingCanvas.ownerDocument.defaultView?this._renderingCanvas.ownerDocument.defaultView:window:null}get compatibilityMode(){return this._compatibilityMode}set compatibilityMode(e){this._compatibilityMode=!0}_rebuildTextures(){for(let e of this.scenes)e._rebuildTextures();for(let e of this._virtualScenes)e._rebuildTextures()}_releaseRenderTargetWrapper(e){let t=this._renderTargetWrapperCache.indexOf(e);t!==-1&&this._renderTargetWrapperCache.splice(t,1)}static _GetSubTarget(e,t,r){return e+t*8+r*256}_deferClear(e,t,r,a,i){return!1}_canDeferFrameClear(){return!0}_flushLazyClear(){this._lazyClearPending&&this._flushRecordedLazyClear()}get currentViewport(){return this._cachedViewport}setViewport(e,t,r){let a=t||this.getRenderWidth(),i=r||this.getRenderHeight(),s=e.x||0,o=e.y||0;this._cachedViewport=e,this._viewport(s*a,o*i,a*e.width,i*e.height)}createCanvasImage(){return document.createElement("img")}createCanvasPath2D(e){return new Path2D(e)}get description(){let e=this.name+this.version;return this._caps.parallelShaderCompile&&(e+=" - Parallel shader compilation"),e}_isUploadableDecodedPixels(e){return!1}_createTextureBase(e,t,r,a,i=3,s=null,o=null,l,c,h=null,f=null,_=null,g=null,d,m,v){e=e||"";let T=e.substring(0,5)==="data:",b=e.substring(0,5)==="blob:",C=T&&e.indexOf(";base64,")!==-1,A=f||new qe(this,1);A!==f&&(A.label=e.substring(0,60));let x=e;this._transformTextureUrl&&!C&&!f&&!h&&(e=this._transformTextureUrl(e)),x!==e&&(A._originalUrl=x);let R=e.lastIndexOf("."),E=g||(R>-1?e.substring(R).toLowerCase():"");E.indexOf("?")>-1&&(E=E.split("?")[0]);let I=n.GetCompatibleTextureLoader(E,d);if(!I&&!g){let B=Rl(e);B!==E&&(I=n.GetCompatibleTextureLoader(B,d),I&&(E=B))}a&&a.addPendingData(A),A.url=e,A.generateMipMaps=!t,A.samplingMode=i,A.invertY=r,A._useSRGBBuffer=this._getUseSRGBBuffer(!!v,t),this._doNotHandleContextLost||(A._buffer=h);let F=null;s&&!f&&(F=A.onLoadedObservable.add(s)),f||this._internalTexturesCache.push(A);let N=!1,H=this._isUploadableDecodedPixels(h)?null:h,q=(B,$)=>{if(N)throw $;a&&a.removePendingData(A),e===x?(F&&A.onLoadedObservable.remove(F),Re.UseFallbackTexture&&e!==Re.FallbackTexture&&this._createTextureBase(Re.FallbackTexture,t,A.invertY,a,i,null,o,l,c,H,A),B=(B||"Unknown error")+(Re.UseFallbackTexture?" - Fallback texture was used":""),A._setError(B,$),o&&o(B,$)):(X.Warn(`Failed to load ${e}, falling back to ${x}`),this._createTextureBase(x,t,A.invertY,a,i,s,o,l,c,h,A,_,g,d,m,v))};if(I){let B=async($,se=!1)=>{(await I).loadData($,A,(Ee,Se,ze,De,Ie,st)=>{st?q("TextureLoader failed to load data"):l(A,E,a,{width:Ee,height:Se},A.invertY,!ze,De,()=>(Ie(),!1),i)},m,se)};if(h){let $=async se=>{try{await B(se)}catch(ve){q("Failed to parse texture data",ve)}};h instanceof ArrayBuffer?$(new Uint8Array(h)):ArrayBuffer.isView(h)?$(h):o&&o("Unable to load: only ArrayBuffer or ArrayBufferView is supported",null)}else{let $=!a?.offlineProvider&&!Re.LastCreatedScene?.offlineProvider;this._loadFile(e,async se=>{try{await B(new Uint8Array(se),$)}catch(ve){q("Failed to parse texture data",ve)}},void 0,a?a.offlineProvider:void 0,!0,(se,ve)=>{q("Unable to load "+(se&&se.responseURL,ve))})}}else{let B=$=>{b&&!this._doNotHandleContextLost&&(A._buffer=$);let se=!1,ve=A.onLoadedObservable.add(Ee=>(se=!0,Ee),void 0,!0);try{l(A,E,a,$,A.invertY,t,!1,c,i)}catch(Ee){if(se)throw A.onLoadedObservable.clear(),N=!0,Ee;if(!this._isUploadableDecodedPixels($))throw Ee;H=null;try{q("Unable to upload the decoded pixels",Ee)}finally{N=!0}}finally{A.onLoadedObservable.remove(ve)}};this._isUploadableDecodedPixels(h)?B(h):!T||C?h&&(typeof h.decoding=="string"||h.close)?B(h):n._FileToolsLoadImage(e||"",B,q,a?a.offlineProvider:null,d,A.invertY&&this._features.needsInvertingBitmap?{imageOrientation:"flipY"}:void 0,this):typeof h=="string"||h instanceof ArrayBuffer||ArrayBuffer.isView(h)||h instanceof Blob?n._FileToolsLoadImage(h,B,q,a?a.offlineProvider:null,d,A.invertY&&this._features.needsInvertingBitmap?{imageOrientation:"flipY"}:void 0,this):h&&B(h)}return A}_rebuildBuffers(){for(let e of this._uniformBuffers)e._rebuildAfterContextLost()}get _shouldUseHighPrecisionShader(){return!!(this._caps.highPrecisionShaderSupported&&this._highPrecisionShadersAllowed)}getHostDocument(){return this._renderingCanvas&&this._renderingCanvas.ownerDocument?this._renderingCanvas.ownerDocument:sr()?document:null}getLoadedTexturesCache(){return this._internalTexturesCache}clearInternalTexturesCache(){this._internalTexturesCache.length=0}getCaps(){return this._caps}resetTextureCache(){for(let e in this._boundTexturesCache)Object.prototype.hasOwnProperty.call(this._boundTexturesCache,e)&&(this._boundTexturesCache[e]=null);this._currentTextureChannel=-1}get name(){return this._name}set name(e){this._name=e}static get NpmPackage(){return"babylonjs@9.40.0"}static get Version(){return"9.40.0"}getRenderingCanvas(){return this._renderingCanvas}getAudioContext(){return this._audioContext}getAudioDestination(){return this._audioDestination}setHardwareScalingLevel(e){this._hardwareScalingLevel=e,this.resize()}getHardwareScalingLevel(){return this._hardwareScalingLevel}get doNotHandleContextLost(){return this._doNotHandleContextLost}set doNotHandleContextLost(e){this._doNotHandleContextLost=e}get isStencilEnable(){return this._isStencilEnable}getCreationOptions(){return this._creationOptions}constructor(e,t,r){this._colorWrite=!0,this._colorWriteChanged=!0,this._depthCullingState=new da,this._stencilStateComposer=new pa,this._stencilState=new Lr,this._alphaState=new Xr(!1),this._alphaMode=Array(8).fill(-1),this._alphaEquation=Array(8).fill(-1),this._activeRequests=[],this._badOS=!1,this._badDesktopOS=!1,this._compatibilityMode=!0,this._internalTexturesCache=new Array,this._currentRenderTarget=null,this._boundTexturesCache={},this._activeChannel=0,this._currentTextureChannel=-1,this._viewportCached={x:0,y:0,z:0,w:0},this._isWebGPU=!1,this._enableGPUDebugMarkers=!1,this.onCanvasBlurObservable=new xe,this.onCanvasFocusObservable=new xe,this.onNewSceneAddedObservable=new xe,this.onResizeObservable=new xe,this.onCanvasPointerOutObservable=new xe,this.onEffectErrorObservable=new xe,this.disablePerformanceMonitorInBackground=!1,this.disableVertexArrayObjects=!1,this._frameId=0,this.hostInformation={isMobile:!1},this.isFullscreen=!1,this.enableOfflineSupport=!1,this.disableManifestCheck=!1,this.disableContextMenu=!0,this.currentRenderPassId=0,this._drawsMayWait=!1,this._renderingOnce=0,this._pipelineWaitOwner=null,this._lastPipelineWaitFrameId=-1/0,this.isPointerLock=!1,this.postProcesses=[],this.canvasTabIndex=1,this._contextWasLost=!1,this._useReverseDepthBuffer=!1,this.isNDCHalfZRange=!1,this.hasOriginBottomLeft=!0,this._renderTargetWrapperCache=new Array,this._compiledEffects={},this._isDisposed=!1,this.scenes=[],this._virtualScenes=new Array,this.onBeforeTextureInitObservable=new xe,this.renderEvenInBackground=!0,this.preventCacheWipeBetweenFrames=!1,this._frameHandler=0,this._activeRenderLoops=new Array,this.customAnimationFrameRequester=null,this._windowIsBackground=!1,this._boundRenderFunction=s=>this._renderLoop(s),this._lastFrameTime=0,this._renderAccumulator=0,this.skipFrameRender=!1,this.onBeforeShaderCompilationObservable=new xe,this.onAfterShaderCompilationObservable=new xe,this.onBeginFrameObservable=new xe,this.onEndFrameObservable=new xe,this.lazyClear=!0,this.lazyCanvasClear=!1,this._deferClears=!1,this._lazyClearPending=!1,this._lazyClearArmed=!1,this._lazyClearTarget=null,this._currentSubTarget=0,this._transformTextureUrl=null,this._uniformBuffers=new Array,this._storageBuffers=new Array,this._highPrecisionShadersAllowed=!0,this.onContextLostObservable=new xe,this.onContextRestoredObservable=new xe,this._name="",this.premultipliedAlpha=!0,this.adaptToDeviceRatio=!1,this._lastDevicePixelRatio=1,this._doNotHandleContextLost=!1,this.cullBackFaces=null,this._renderPassNames=["main"],this._onReleaseRenderPassObservable=null,this._fps=60,this._deltaTime=0,this._recordedDrawReferencesEpoch=0,this._inheritedState=[],this._deterministicLockstep=!1,this._lockstepMaxSteps=4,this._timeStep=1/60,this.onDisposeObservable=new xe,this.onReleaseEffectsObservable=new xe,Re.Instances.push(this),this.startTime=Gt.Now,this._stencilStateComposer.stencilGlobal=this._stencilState,gt.SetMatrixPrecision(!!t.useLargeWorldRendering||!!t.useHighPrecisionMatrix),jn()&&navigator.userAgent&&(this._badOS=/iPad/i.test(navigator.userAgent)||/iPhone/i.test(navigator.userAgent),this._badDesktopOS=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)),t.antialias=e??t.antialias,t.deterministicLockstep=t.deterministicLockstep??!1,t.lockstepMaxSteps=t.lockstepMaxSteps??4,t.timeStep=t.timeStep??1/60,t.stencil=t.stencil??!0,this._audioContext=t.audioEngineOptions?.audioContext??null,this._audioDestination=t.audioEngineOptions?.audioDestination??null,this.premultipliedAlpha=t.premultipliedAlpha??!0,this._doNotHandleContextLost=!!t.doNotHandleContextLost,this._isStencilEnable=!!t.stencil,this.useExactSrgbConversions=t.useExactSrgbConversions??!1,this.useReverseDepthBuffer=t.useReverseDepthBuffer??!1,this.canvasTabIndex=t.canvasTabIndex??this.canvasTabIndex;let a=et()&&window.devicePixelRatio||1,i=t.limitDeviceRatio||a;r=r||t.adaptToDeviceRatio||!1,this.adaptToDeviceRatio=r,this._hardwareScalingLevel=r?1/Math.min(i,a):1,this._lastDevicePixelRatio=a,this._creationOptions=t}resize(e=!1){let t,r;if(this.adaptToDeviceRatio){let a=et()&&window.devicePixelRatio||1,i=this._lastDevicePixelRatio/a;this._lastDevicePixelRatio=a,this._hardwareScalingLevel*=i}if(et()&&sr())if(this._renderingCanvas){let a=this._renderingCanvas.getBoundingClientRect?.();t=this._renderingCanvas.clientWidth||a?.width||this._renderingCanvas.width*this._hardwareScalingLevel||100,r=this._renderingCanvas.clientHeight||a?.height||this._renderingCanvas.height*this._hardwareScalingLevel||100}else t=window.innerWidth,r=window.innerHeight;else t=this._renderingCanvas?this._renderingCanvas.width:100,r=this._renderingCanvas?this._renderingCanvas.height:100;this.setSize(t/this._hardwareScalingLevel,r/this._hardwareScalingLevel,e)}setSize(e,t,r=!1){if(!this._renderingCanvas||(e=e|0,t=t|0,!r&&this._renderingCanvas.width===e&&this._renderingCanvas.height===t))return!1;if(this._renderingCanvas.width=e,this._renderingCanvas.height=t,this.scenes){for(let a=0;a<this.scenes.length;a++){let i=this.scenes[a];for(let s=0;s<i.cameras.length;s++){let o=i.cameras[s];o._currentRenderId=0}}this.onResizeObservable.hasObservers()&&this.onResizeObservable.notifyObservers(this)}return!0}createRawTexture(e,t,r,a,i,s,o,l,c,h,f,_){throw Oe("engine.rawTexture")}createRawCubeTexture(e,t,r,a,i,s,o,l){throw Oe("engine.rawTexture")}createRawTexture3D(e,t,r,a,i,s,o,l,c,h,f){throw Oe("engine.rawTexture")}createRawTexture2DArray(e,t,r,a,i,s,o,l,c,h,f,_){throw Oe("engine.rawTexture")}_sharedInit(e){this._renderingCanvas=e}_setupMobileChecks(){navigator&&navigator.userAgent&&(this._checkForMobile=()=>{let e=navigator.userAgent;this.hostInformation.isMobile=e.indexOf("Mobile")!==-1||e.indexOf("Mac")!==-1&&sr()&&"ontouchend"in document},this._checkForMobile(),et()&&window.addEventListener("resize",this._checkForMobile))}createVideoElement(e){return document.createElement("video")}_reportDrawCall(e=1){this._drawCalls?.addCount(e,!1)}get _recordsDraws(){return!1}_replayRecordedDraw(e,t=null){return!1}_canEncodeRecordedDraw(e,t=null){return!1}_canKeepRecordedDraw(e){return!1}_hasSameDrawValues(e,t){return!1}_keepInheritedState(e){let t=e._recordedEngineState??(e._recordedEngineState=[]),r=this._getInheritedState(t);t.length!==r&&(t.length=r)}_hasInheritedState(e){let t=e._recordedEngineState;if(!t)return!1;let r=this._inheritedState,a=this._getInheritedState(r);if(a!==t.length)return!1;for(let i=0;i<a;i++)if(r[i]!==t[i])return!1;return!0}_getInheritedState(e){e[0]=this.getColorWrite()?1:0,e[1]=this.getDepthBuffer()?1:0,e[2]=this.getDepthWrite()?1:0,e[3]=this.getDepthFunction()??0,e[4]=this.getStencilBuffer()?1:0,e[5]=this.getStencilFunction(),e[6]=this.getStencilFunctionReference(),e[7]=this.getStencilFunctionMask(),e[8]=this.getStencilMask(),e[9]=this.getStencilOperationPass(),e[10]=this.getStencilOperationFail(),e[11]=this.getStencilOperationDepthFail(),e[12]=this.getStencilBackFunction(),e[13]=this.getStencilBackOperationPass(),e[14]=this.getStencilBackOperationFail(),e[15]=this.getStencilBackOperationDepthFail(),e[16]=this.cullBackFaces===!0?1:this.cullBackFaces===!1?0:-1;let t=this._alphaState,r=0,a=18;if(t._numTargetEnabled>0){for(let i=0;i<8;i++)if(t._alphaBlend[i]){r|=1<<i;for(let s=i*4;s<i*4+4;s++)e[a++]=t._blendFunctionParameters[s]??-1;e[a++]=t._blendEquationParameters[i*2]??-1,e[a++]=t._blendEquationParameters[i*2+1]??-1}}return e[17]=r,a}getFps(){return this._fps}getDeltaTime(){return this._deltaTime}isDeterministicLockStep(){return this._deterministicLockstep}getLockstepMaxSteps(){return this._lockstepMaxSteps}getTimeStep(){return this._timeStep*1e3}_createImageBitmapFromSource(e,t){throw new Error("createImageBitmapFromSource is not implemented")}createImageBitmap(e,t){return createImageBitmap(e,t)}resizeImageBitmap(e,t,r){throw new Error("resizeImageBitmap is not implemented")}getFontOffset(e){throw new Error("getFontOffset is not implemented")}static _CreateCanvas(e,t){if(typeof document>"u")return new OffscreenCanvas(e,t);let r=document.createElement("canvas");return r.width=e,r.height=t,r}createCanvas(e,t){return n._CreateCanvas(e,t)}static _FileToolsLoadImage(e,t,r,a,i,s,o){if(!or.loadImage)throw Oe("FileTools");return or.loadImage(e,t,r,a,i,s,o)}_loadFile(e,t,r,a,i,s){let o=$n(e,t,r,a,i,s);return this._activeRequests.push(o),o.onCompleteObservable.add(()=>{let l=this._activeRequests.indexOf(o);l!==-1&&this._activeRequests.splice(l,1)}),o}static _FileToolsLoadFile(e,t,r,a,i,s){if(or.loadFile)return or.loadFile(e,t,r,a,i,s);throw Oe("FileTools")}dispose(){for(this.releaseEffects(),this._isDisposed=!0,this.stopRenderLoop(),this._emptyTexture&&(this._releaseTexture(this._emptyTexture),this._emptyTexture=null),this._emptyCubeTexture&&(this._releaseTexture(this._emptyCubeTexture),this._emptyCubeTexture=null),this._renderingCanvas=null,this.onBeforeTextureInitObservable&&this.onBeforeTextureInitObservable.clear();this.postProcesses.length;)this.postProcesses[0].dispose();for(;this.scenes.length;)this.scenes[0].dispose();for(;this._virtualScenes.length;)this._virtualScenes[0].dispose();this.releaseComputeEffects?.(),rt.ResetCache();for(let t of this._activeRequests)t.abort();this._boundRenderFunction=null,this.onDisposeObservable.notifyObservers(this),this.onDisposeObservable.clear(),this.onResizeObservable.clear(),this.onCanvasBlurObservable.clear(),this.onCanvasFocusObservable.clear(),this.onCanvasPointerOutObservable.clear(),this.onNewSceneAddedObservable.clear(),this.onEffectErrorObservable.clear(),et()&&window.removeEventListener("resize",this._checkForMobile);let e=Re.Instances.indexOf(this);e>=0&&Re.Instances.splice(e,1),Re.Instances.length||(Re.OnEnginesDisposedObservable.notifyObservers(this),Re.OnEnginesDisposedObservable.clear()),this.onBeginFrameObservable.clear(),this.onEndFrameObservable.clear(),this._onReleaseRenderPassObservable?.clear(),this._onReleaseRenderPassObservable=null}static DefaultLoadingScreenFactory(e){throw Oe("LoadingScreen")}static MarkAllMaterialsAsDirty(e,t){for(let r=0;r<Re.Instances.length;r++){let a=Re.Instances[r];for(let i=0;i<a.scenes.length;i++)a.scenes[i].markAllMaterialsAsDirty(e,t)}}static GetCompatibleTextureLoader(e,t){return null}};j._RenderPassIdCounter=0;j._RescalePostProcessFactory=null;j.CollisionsEpsilon=.001;j.QueueNewFrame=Gl});function Il(n){return n.getPipelineContext===void 0}var Bl=k(()=>{});var ma,Ll=k(()=>{ma=class{constructor(){this.shaderLanguage=0}postProcessor(e,t,r,a,i){if(i.drawBuffersExtensionDisabled){let s=/#extension.+GL_EXT_draw_buffers.+(enable|require)/g;e=e.replace(s,"")}return e}}});function Ol(n,e,t){let r=-1,a=0;for(let i of t){let s=n.lastIndexOf(i);s>r&&(r=s,a=i.length)}if(r===-1)return-1;for(let i of e)if(n.lastIndexOf(i,r-i.length-1)>10)return r+a;return-1}var bm,wm,Rm,Em,Am,Sm,va,Ul=k(()=>{bm=/varying/,wm=/#extension[^\r\n]*/g,Rm=["GL_OVR_multiview2","GL_OES_standard_derivatives","GL_EXT_shader_texture_lod","GL_EXT_frag_depth","GL_EXT_draw_buffers"],Em=["enable","require"],Am=["GL_EXT_draw_buffers"],Sm=["require"];va=class{constructor(){this.shaderLanguage=0}attributeProcessor(e){return e.replace("attribute","in")}varyingCheck(e,t){return bm.test(e)}varyingProcessor(e,t){return e.replace("varying",t?"in":"out")}postProcessor(e,t,r){let a=!1;if(e=e.replace(wm,i=>{a||(a=Ol(i,Am,Sm)!==-1);let s=Ol(i,Rm,Em);return s===-1?i:i.substring(s)}),e=e.replace(/texture2D\s*\(/g,"texture("),r){let i=e.search(/layout *\(location *= *0\) *out/g)!==-1,s=t.indexOf("#define DUAL_SOURCE_BLENDING")!==-1,o=s?`layout(location = 0, index = 0) out vec4 glFragColor;
layout(location = 0, index = 1) out vec4 glFragColor2;
`:`layout(location = 0) out vec4 glFragColor;
`;s&&(e=`#extension GL_EXT_blend_func_extended : require
`+e),e=e.replace(/texture2DLodEXT\s*\(/g,"textureLod("),e=e.replace(/textureCubeLodEXT\s*\(/g,"textureLod("),e=e.replace(/textureCube\s*\(/g,"texture("),e=e.replace(/gl_FragDepthEXT/g,"gl_FragDepth"),e=e.replace(/gl_FragColor/g,"glFragColor"),e=e.replace(/gl_FragData/g,"glFragData"),e=e.replace(/void\s+?main\s*\(/g,(a||i?"":o)+"void main(")}else if(t.indexOf("#define VERTEXOUTPUT_INVARIANT")>=0&&(e=`invariant gl_Position;
`+e),t.indexOf("#define MULTIVIEW")!==-1)return`#extension GL_OVR_multiview2 : require
layout (num_views = 2) in;
`+e;return e}}});var Or,Vi=k(()=>{Or=class n{get underlyingResource(){return null}constructor(){this.references=0,this.capacity=0,this.is32Bits=!1,this.uniqueId=n._Counter++}};Or._Counter=0});var $t,ya=k(()=>{Vi();$t=class extends Or{constructor(e){super(),this._buffer=e}get underlyingResource(){return this._buffer}}});function Ur(n){let e=1;do e*=2;while(e<n);return e===n}function Cm(n){let e=zl(n),t=kl(n);return e-n>n-t?t:e}function zl(n){return n--,n|=n>>1,n|=n>>2,n|=n>>4,n|=n>>8,n|=n>>16,n++,n}function kl(n){return n=n|n>>1,n=n|n>>2,n=n|n>>4,n=n|n>>8,n=n|n>>16,n-(n>>1)}function Er(n,e,t=2){let r;switch(t){case 1:r=kl(n);break;case 2:r=Cm(n);break;default:r=zl(n);break}return Math.min(r,e)}var Kr=k(()=>{});var zr,Xi=k(()=>{zr=class{get underlyingResource(){return this._webGLTexture}constructor(e=null,t,r=!0){if(this._ownsTexture=r,this._MSAARenderBuffers=null,this._context=t,!e&&(e=t.createTexture(),!e))throw new Error("Unable to create webGL texture");this.set(e)}setUsage(){}set(e){this._webGLTexture=e}reset(){this._webGLTexture=null,this._MSAARenderBuffers=null}addMSAARenderBuffer(e){this._MSAARenderBuffers||(this._MSAARenderBuffers=[]),this._MSAARenderBuffers.push(e)}releaseMSAARenderBuffers(){if(this._MSAARenderBuffers){for(let e of this._MSAARenderBuffers)this._context.deleteRenderbuffer(e);this._MSAARenderBuffers=null}}getMSAARenderBuffer(e=0){return this._MSAARenderBuffers?.[e]??null}release(){this.releaseMSAARenderBuffers(),this._ownsTexture&&this._webGLTexture&&this._context.deleteTexture(this._webGLTexture),this.reset()}}});function Ki(n){return n===13||n===14||n===15||n===16||n===17||n===18||n===19}function qr(n){return n===8||n===9||n===10||n===11}function qi(n){return n===0||n===5||n===7||n===11}function lr(n){return n===13||n===17||n===18||n===19}var Yr=k(()=>{});var Yi,le,vt=k(()=>{gn();Gi();mt();Bl();Ze();Ll();Ul();ya();Kr();Xi();zt();br();ki();Yr();Wi();Yi=class{},le=class n extends j{get name(){return this._name}set name(e){this._name=e}get version(){return this._webGLVersion}static get ShadersRepository(){return rt.ShadersRepository}static set ShadersRepository(e){rt.ShadersRepository=e}get disableUniformBuffers(){return this._disableUniformBuffers}set disableUniformBuffers(e){this._disableUniformBuffers=e,this._syncMultiviewCaps()}_syncMultiviewCaps(){let e=this._caps;e&&(this.supportsUniformBuffers?this._multiviewCapsWithoutUniformBuffers&&(e.multiview=this._multiviewCapsWithoutUniformBuffers.multiview,e.oculusMultiview=this._multiviewCapsWithoutUniformBuffers.oculusMultiview,this._multiviewCapsWithoutUniformBuffers=null):(e.multiview||e.oculusMultiview)&&(this._multiviewCapsWithoutUniformBuffers={multiview:e.multiview,oculusMultiview:e.oculusMultiview},e.multiview=null,e.oculusMultiview=null))}get supportsUniformBuffers(){return this.webGLVersion>1&&!this.disableUniformBuffers}get needPOTTextures(){return this._webGLVersion<2||this.forcePOTTextures}get _supportsHardwareTextureRescaling(){return!1}snapshotRenderingReset(e=!1){this.snapshotRendering=!1}constructor(e,t,r,a){if(r=r||{},super(t??r.antialias,r,a),this._tracksLazyClearBindings="_lazyClearBeforeDraw"in this,this._name="WebGL",this.isNDCHalfZRange=!1,this.forcePOTTextures=!1,this.validateShaderPrograms=!1,this._disableUniformBuffers=!1,this._multiviewCapsWithoutUniformBuffers=null,this._webGLVersion=1,this._integerMRTAttachmentsMask=0,this._vertexAttribArraysEnabled=[],this._uintIndicesCurrentlySet=!1,this._currentBoundBuffer=new Array,this._currentFramebuffer=null,this._dummyFramebuffer=null,this._currentBufferPointers=new Array,this._currentInstanceLocations=new Array,this._currentInstanceBuffers=new Array,this._cachedVertexBuffersSetInstanceDivisors=!1,this._vaoRecordInProgress=!1,this._mustWipeVertexAttributes=!1,this._nextFreeTextureSlots=new Array,this._maxSimultaneousTextures=0,this._maxMSAASamplesOverride=null,this._unpackFlipYCached=null,this.enableUnpackFlipYCached=!0,this._boundUniforms={},!e)return;let i;if(e.getContext){if(i=e,r.preserveDrawingBuffer===void 0&&(r.preserveDrawingBuffer=!1),r.xrCompatible===void 0&&(r.xrCompatible=!1),navigator&&navigator.userAgent){this._setupMobileChecks();let l=navigator.userAgent;for(let c of n.ExceptionList){let h=c.key,f=c.targets;if(new RegExp(h).test(l)){if(c.capture&&c.captureConstraint){let g=c.capture,d=c.captureConstraint,v=new RegExp(g).exec(l);if(v&&v.length>0&&parseInt(v[v.length-1])>=d)continue}for(let g of f)switch(g){case"uniformBuffer":this.disableUniformBuffers=!0;break;case"vao":this.disableVertexArrayObjects=!0;break;case"antialias":r.antialias=!1;break;case"maxMSAASamples":this._maxMSAASamplesOverride=1;break}}}}if(this._doNotHandleContextLost?this._onContextLost=()=>{this.isNDCHalfZRange&&(this._contextWasLost=!0),ea(this._gl)}:(this._onContextLost=l=>{l.preventDefault(),this._contextWasLost=!0,ea(this._gl),X.Warn("WebGL context lost."),this.onContextLostObservable.notifyObservers(this)},this._onContextRestored=()=>{this._restoreEngineAfterContextLost(()=>{if(!this.isDisposed&&this.isNDCHalfZRange&&!this._setClipDepthRange(!0))throw new Error("Could not restore the [0, 1] NDC depth range with EXT_clip_control.");this._initGLContext()})},i.addEventListener("webglcontextrestored",this._onContextRestored,!1),r.powerPreference=r.powerPreference||"high-performance"),i.addEventListener("webglcontextlost",this._onContextLost,!1),this._badDesktopOS&&(r.xrCompatible=!1),!r.disableWebGL2Support)try{this._gl=i.getContext("webgl2",r)||i.getContext("experimental-webgl2",r),this._gl&&(this._webGLVersion=2,this._shaderPlatformName="WEBGL2",this._gl.deleteQuery||(this._webGLVersion=1,this._shaderPlatformName="WEBGL1"))}catch{}if(!this._gl){if(!i)throw new Error("The provided canvas is null or undefined.");try{this._gl=i.getContext("webgl",r)||i.getContext("experimental-webgl",r)}catch(l){throw new Error("WebGL not supported",{cause:l})}}if(!this._gl)throw new Error("WebGL not supported")}else{this._gl=e,i=this._gl.canvas,this._gl.renderbufferStorageMultisample?(this._webGLVersion=2,this._shaderPlatformName="WEBGL2"):this._shaderPlatformName="WEBGL1";let l=this._gl.getContextAttributes();l&&(r.stencil=l.stencil)}this._sharedInit(i),this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,this._gl.NONE),r.useHighPrecisionFloats!==void 0&&(this._highPrecisionShadersAllowed=r.useHighPrecisionFloats),this.resize(),r.useNDCHalfZRange&&this._onContextLost!=null&&(this.isNDCHalfZRange=this._setClipDepthRange(!0)),this._initGLContext(),this._initFeatures();for(let l=0;l<this._caps.maxVertexAttribs;l++)this._currentBufferPointers[l]=new Yi;this._shaderProcessor=this.webGLVersion>1?new va:new ma;let s=`Babylon.js v${n.Version}`;X.Log(s+` - ${this.description}`),this._renderingCanvas&&this._renderingCanvas.setAttribute&&this._renderingCanvas.setAttribute("data-engine",s);let o=_t(this._gl);o.validateShaderPrograms=this.validateShaderPrograms,o.parallelShaderCompile=this._caps.parallelShaderCompile}_clearEmptyResources(){this._dummyFramebuffer=null,super._clearEmptyResources()}_getShaderProcessingContext(e){return null}areAllEffectsReady(){for(let e in this._compiledEffects)if(!this._compiledEffects[e].isReady())return!1;return!0}_setClipDepthRange(e){let t=this._gl.getExtension("EXT_clip_control");if(t===null)return!1;let r=e?t.ZERO_TO_ONE_EXT:t.NEGATIVE_ONE_TO_ONE_EXT;return t.clipControlEXT(t.LOWER_LEFT_EXT,r),this._gl.getParameter(t.CLIP_DEPTH_MODE_EXT)===r}_initGLContext(){this._caps={maxTexturesImageUnits:this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),maxCombinedTexturesImageUnits:this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),maxVertexTextureImageUnits:this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),maxSamples:this._webGLVersion>1?this._gl.getParameter(this._gl.MAX_SAMPLES):1,maxCubemapTextureSize:this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),maxRenderTextureSize:this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),maxVertexAttribs:this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),maxVaryingVectors:this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),maxFragmentUniformVectors:this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),maxVertexUniformVectors:this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),shaderFloatPrecision:0,parallelShaderCompile:this._gl.getExtension("KHR_parallel_shader_compile")||void 0,standardDerivatives:this._webGLVersion>1||this._gl.getExtension("OES_standard_derivatives")!==null,maxAnisotropy:1,astc:this._gl.getExtension("WEBGL_compressed_texture_astc")||this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_astc"),bptc:this._gl.getExtension("EXT_texture_compression_bptc")||this._gl.getExtension("WEBKIT_EXT_texture_compression_bptc"),s3tc:this._gl.getExtension("WEBGL_compressed_texture_s3tc")||this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc"),s3tc_srgb:this._gl.getExtension("WEBGL_compressed_texture_s3tc_srgb")||this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc_srgb"),pvrtc:this._gl.getExtension("WEBGL_compressed_texture_pvrtc")||this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),etc1:this._gl.getExtension("WEBGL_compressed_texture_etc1")||this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_etc1"),etc2:this._gl.getExtension("WEBGL_compressed_texture_etc")||this._gl.getExtension("WEBKIT_WEBGL_compressed_texture_etc")||this._gl.getExtension("WEBGL_compressed_texture_es3_0"),textureAnisotropicFilterExtension:this._gl.getExtension("EXT_texture_filter_anisotropic")||this._gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic")||this._gl.getExtension("MOZ_EXT_texture_filter_anisotropic"),uintIndices:this._webGLVersion>1||this._gl.getExtension("OES_element_index_uint")!==null,fragmentDepthSupported:this._webGLVersion>1||this._gl.getExtension("EXT_frag_depth")!==null,highPrecisionShaderSupported:!1,timerQuery:this._gl.getExtension("EXT_disjoint_timer_query_webgl2")||this._gl.getExtension("EXT_disjoint_timer_query"),supportOcclusionQuery:this._webGLVersion>1,canUseTimestampForTimerQuery:!1,drawBuffersExtension:!1,maxMSAASamples:1,colorBufferFloat:!!(this._webGLVersion>1&&this._gl.getExtension("EXT_color_buffer_float")),blendFloat:this._gl.getExtension("EXT_float_blend")!==null,supportFloatTexturesResolve:!1,rg11b10ufColorRenderable:!1,colorBufferHalfFloat:!!(this._webGLVersion>1&&this._gl.getExtension("EXT_color_buffer_half_float")),textureFloat:!!(this._webGLVersion>1||this._gl.getExtension("OES_texture_float")),textureHalfFloat:!!(this._webGLVersion>1||this._gl.getExtension("OES_texture_half_float")),textureHalfFloatRender:!1,textureFloatLinearFiltering:!1,textureFloatRender:!1,textureHalfFloatLinearFiltering:!1,vertexArrayObject:!1,instancedArrays:!1,textureLOD:!!(this._webGLVersion>1||this._gl.getExtension("EXT_shader_texture_lod")),texelFetch:this._webGLVersion!==1,blendMinMax:!1,multiview:this._gl.getExtension("OVR_multiview2"),oculusMultiview:this._gl.getExtension("OCULUS_multiview"),depthTextureExtension:!1,canUseGLInstanceID:this._webGLVersion>1,canUseGLVertexID:this._webGLVersion>1,supportComputeShaders:!1,supportSRGBBuffers:!1,supportTransformFeedbacks:this._webGLVersion>1,textureMaxLevel:this._webGLVersion>1,texture2DArrayMaxLayerCount:this._webGLVersion>1?this._gl.getParameter(this._gl.MAX_ARRAY_TEXTURE_LAYERS):128,disableMorphTargetTexture:!1,textureNorm16:!!this._gl.getExtension("EXT_texture_norm16"),blendParametersPerTarget:!1,dualSourceBlending:!1,supportReadWriteStorageTextures:!1},this._caps.supportFloatTexturesResolve=this._caps.colorBufferFloat,this._caps.rg11b10ufColorRenderable=this._caps.colorBufferFloat,this._syncMultiviewCaps(),this._glVersion=this._gl.getParameter(this._gl.VERSION);let e=this._gl.getExtension("WEBGL_debug_renderer_info");e!=null&&(this._glRenderer=this._gl.getParameter(e.UNMASKED_RENDERER_WEBGL),this._glVendor=this._gl.getParameter(e.UNMASKED_VENDOR_WEBGL)),this._glVendor||(this._glVendor=this._gl.getParameter(this._gl.VENDOR)||"Unknown vendor"),this._glRenderer||(this._glRenderer=this._gl.getParameter(this._gl.RENDERER)||"Unknown renderer"),this._gl.HALF_FLOAT_OES!==36193&&(this._gl.HALF_FLOAT_OES=36193),this._gl.RGBA16F!==34842&&(this._gl.RGBA16F=34842),this._gl.RGBA32F!==34836&&(this._gl.RGBA32F=34836),this._gl.DEPTH24_STENCIL8!==35056&&(this._gl.DEPTH24_STENCIL8=35056),this._caps.timerQuery&&(this._webGLVersion===1&&(this._gl.getQuery=this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)),this._caps.canUseTimestampForTimerQuery=(this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT,this._caps.timerQuery.QUERY_COUNTER_BITS_EXT)??0)>0),this._caps.maxAnisotropy=this._caps.textureAnisotropicFilterExtension?this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT):0,this._caps.textureFloatLinearFiltering=!!(this._caps.textureFloat&&this._gl.getExtension("OES_texture_float_linear")),this._caps.textureFloatRender=!!(this._caps.textureFloat&&this._canRenderToFloatFramebuffer()),this._caps.textureHalfFloatLinearFiltering=!!(this._webGLVersion>1||this._caps.textureHalfFloat&&this._gl.getExtension("OES_texture_half_float_linear")),this._caps.textureNorm16&&(this._gl.R16_EXT=33322,this._gl.RG16_EXT=33324,this._gl.RGB16_EXT=32852,this._gl.RGBA16_EXT=32859,this._gl.R16_SNORM_EXT=36760,this._gl.RG16_SNORM_EXT=36761,this._gl.RGB16_SNORM_EXT=36762,this._gl.RGBA16_SNORM_EXT=36763);let t=this._gl.getExtension("OES_draw_buffers_indexed");if(this._caps.blendParametersPerTarget=!!t,this._alphaState=new Xr(this._caps.blendParametersPerTarget),t&&(this._gl.blendEquationSeparateIndexed=t.blendEquationSeparateiOES.bind(t),this._gl.blendEquationIndexed=t.blendEquationiOES.bind(t),this._gl.blendFuncSeparateIndexed=t.blendFuncSeparateiOES.bind(t),this._gl.blendFuncIndexed=t.blendFunciOES.bind(t),this._gl.colorMaskIndexed=t.colorMaskiOES.bind(t),this._gl.disableIndexed=t.disableiOES.bind(t),this._gl.enableIndexed=t.enableiOES.bind(t)),this._caps.dualSourceBlending=!!this._gl.getExtension("WEBGL_blend_func_extended"),this._caps.astc&&(this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR,this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR=this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR),this._caps.bptc&&(this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT=this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT),this._caps.s3tc_srgb&&(this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT=this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT,this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT=this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT,this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT=this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT),this._caps.etc2&&(this._gl.COMPRESSED_SRGB8_ETC2=this._caps.etc2.COMPRESSED_SRGB8_ETC2,this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC=this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC),this._webGLVersion>1&&this._gl.HALF_FLOAT_OES!==5131&&(this._gl.HALF_FLOAT_OES=5131),this._caps.textureHalfFloatRender=this._caps.textureHalfFloat&&this._canRenderToHalfFloatFramebuffer(),this._webGLVersion>1)this._caps.drawBuffersExtension=!0,this._caps.maxMSAASamples=this._maxMSAASamplesOverride!==null?this._maxMSAASamplesOverride:this._gl.getParameter(this._gl.MAX_SAMPLES),this._caps.maxDrawBuffers=this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);else{let r=this._gl.getExtension("WEBGL_draw_buffers");if(r!==null){this._caps.drawBuffersExtension=!0,this._gl.drawBuffers=r.drawBuffersWEBGL.bind(r),this._caps.maxDrawBuffers=this._gl.getParameter(r.MAX_DRAW_BUFFERS_WEBGL),this._gl.DRAW_FRAMEBUFFER=this._gl.FRAMEBUFFER;for(let a=0;a<16;a++)this._gl["COLOR_ATTACHMENT"+a+"_WEBGL"]=r["COLOR_ATTACHMENT"+a+"_WEBGL"]}}if(this._webGLVersion>1)this._caps.depthTextureExtension=!0;else{let r=this._gl.getExtension("WEBGL_depth_texture");r!=null&&(this._caps.depthTextureExtension=!0,this._gl.UNSIGNED_INT_24_8=r.UNSIGNED_INT_24_8_WEBGL)}if(this.disableVertexArrayObjects)this._caps.vertexArrayObject=!1;else if(this._webGLVersion>1)this._caps.vertexArrayObject=!0;else{let r=this._gl.getExtension("OES_vertex_array_object");r!=null&&(this._caps.vertexArrayObject=!0,this._gl.createVertexArray=r.createVertexArrayOES.bind(r),this._gl.bindVertexArray=r.bindVertexArrayOES.bind(r),this._gl.deleteVertexArray=r.deleteVertexArrayOES.bind(r))}if(this._webGLVersion>1)this._caps.instancedArrays=!0;else{let r=this._gl.getExtension("ANGLE_instanced_arrays");r!=null?(this._caps.instancedArrays=!0,this._gl.drawArraysInstanced=r.drawArraysInstancedANGLE.bind(r),this._gl.drawElementsInstanced=r.drawElementsInstancedANGLE.bind(r),this._gl.vertexAttribDivisor=r.vertexAttribDivisorANGLE.bind(r)):this._caps.instancedArrays=!1}if(this._gl.getShaderPrecisionFormat){let r=this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER,this._gl.HIGH_FLOAT),a=this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER,this._gl.HIGH_FLOAT);if(r&&a&&(this._caps.highPrecisionShaderSupported=r.precision!==0&&a.precision!==0,this._caps.shaderFloatPrecision=Math.min(r.precision,a.precision)),!this._shouldUseHighPrecisionShader){let i=this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER,this._gl.MEDIUM_FLOAT),s=this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER,this._gl.MEDIUM_FLOAT);i&&s&&(this._caps.shaderFloatPrecision=Math.min(i.precision,s.precision))}this._caps.shaderFloatPrecision<10&&(this._caps.shaderFloatPrecision=10)}if(this._webGLVersion>1)this._caps.blendMinMax=!0;else{let r=this._gl.getExtension("EXT_blend_minmax");r!=null&&(this._caps.blendMinMax=!0,this._gl.MAX=r.MAX_EXT,this._gl.MIN=r.MIN_EXT)}if(!this._caps.supportSRGBBuffers){if(this._webGLVersion>1)this._caps.supportSRGBBuffers=!0,this._glSRGBExtensionValues={SRGB:WebGL2RenderingContext.SRGB,SRGB8:WebGL2RenderingContext.SRGB8,SRGB8_ALPHA8:WebGL2RenderingContext.SRGB8_ALPHA8};else{let r=this._gl.getExtension("EXT_sRGB");r!=null&&(this._caps.supportSRGBBuffers=!0,this._glSRGBExtensionValues={SRGB:r.SRGB_EXT,SRGB8:r.SRGB_ALPHA_EXT,SRGB8_ALPHA8:r.SRGB_ALPHA_EXT})}if(this._creationOptions){let r=this._creationOptions.forceSRGBBufferSupportState;r!==void 0&&(this._caps.supportSRGBBuffers=this._caps.supportSRGBBuffers&&r)}}this._depthCullingState.depthTest=!0,this._depthCullingState.depthFunc=this.useReverseDepthBuffer?this._gl.GEQUAL:this._gl.LEQUAL,this._depthCullingState.depthMask=!0,this._maxSimultaneousTextures=this._caps.maxCombinedTexturesImageUnits;for(let r=0;r<this._maxSimultaneousTextures;r++)this._nextFreeTextureSlots.push(r);this._glRenderer==="Mali-G72"&&(this._caps.disableMorphTargetTexture=!0)}_initFeatures(){this._features={forceBitmapOverHTMLImageElement:typeof HTMLImageElement>"u",supportRenderAndCopyToLodForFloatTextures:this._webGLVersion!==1,supportDepthStencilTexture:this._webGLVersion!==1,supportShadowSamplers:this._webGLVersion!==1,uniformBufferHardCheckMatrix:!1,allowTexturePrefiltering:this._webGLVersion!==1,trackUbosInFrame:!1,checkUbosContentBeforeUpload:!1,supportCSM:this._webGLVersion!==1,basisNeedsPOT:this._webGLVersion===1,support3DTextures:this._webGLVersion!==1,needTypeSuffixInShaderConstants:this._webGLVersion!==1,supportMSAA:this._webGLVersion!==1,supportSSAO2:this._webGLVersion!==1,supportIBLShadows:this._webGLVersion!==1,supportMeshBlending:this._webGLVersion!==1,supportExtendedTextureFormats:this._webGLVersion!==1,supportSwitchCaseInShader:this._webGLVersion!==1,supportSyncTextureRead:!0,needsInvertingBitmap:!0,useUBOBindingCache:!0,needShaderCodeInlining:!1,needToAlwaysBindUniformBuffers:!1,supportRenderPasses:!1,supportSpriteInstancing:!0,forceVertexBufferStrideAndOffsetMultiple4Bytes:!1,_checkNonFloatVertexBuffersDontRecreatePipelineContext:!1}}get webGLVersion(){return this._webGLVersion}getClassName(){return"ThinEngine"}_prepareWorkingCanvas(){if(this._workingCanvas)return;this._workingCanvas=this.createCanvas(1,1);let e=this._workingCanvas.getContext("2d");e&&(this._workingContext=e)}getInfo(){return this.getGlInfo()}getGlInfo(){return{vendor:this._glVendor,renderer:this._glRenderer,version:this._glVersion}}extractDriverInfo(){let e=this.getGlInfo();return e&&e.renderer?e.renderer:""}getRenderWidth(e=!1){return!e&&this._currentRenderTarget?this._currentRenderTarget.width:this._framebufferDimensionsObject?this._framebufferDimensionsObject.framebufferWidth:this._gl.drawingBufferWidth}getRenderHeight(e=!1){return!e&&this._currentRenderTarget?this._currentRenderTarget.height:this._framebufferDimensionsObject?this._framebufferDimensionsObject.framebufferHeight:this._gl.drawingBufferHeight}clear(e,t,r,a=!1,i=0){let s=this.stencilStateComposer.useStencilGlobalOnly;this.stencilStateComposer.useStencilGlobalOnly=!0,this.applyStates(),this.stencilStateComposer.useStencilGlobalOnly=s;let o=0;if(t&&e){let l=!0;if(this._currentRenderTarget){let c=this._currentRenderTarget.texture?.format;if(c!==void 0&&qr(c)){let h=this._currentRenderTarget.texture?.type;h!==void 0&&qi(h)?(n._TempClearColorUint32[0]=e.r*255,n._TempClearColorUint32[1]=e.g*255,n._TempClearColorUint32[2]=e.b*255,n._TempClearColorUint32[3]=e.a*255,this._gl.clearBufferuiv(this._gl.COLOR,0,n._TempClearColorUint32),l=!1):(n._TempClearColorInt32[0]=e.r*255,n._TempClearColorInt32[1]=e.g*255,n._TempClearColorInt32[2]=e.b*255,n._TempClearColorInt32[3]=e.a*255,this._gl.clearBufferiv(this._gl.COLOR,0,n._TempClearColorInt32),l=!1)}}l&&(this._gl.clearColor(e.r,e.g,e.b,e.a!==void 0?e.a:1),o|=this._gl.COLOR_BUFFER_BIT)}r&&(this.useReverseDepthBuffer?(this._depthCullingState.depthFunc=this._gl.GEQUAL,this._gl.clearDepth(0)):this._gl.clearDepth(1),o|=this._gl.DEPTH_BUFFER_BIT),a&&(this._gl.clearStencil(i),o|=this._gl.STENCIL_BUFFER_BIT),this._gl.clear(o)}_clearColorAttachment(e,t,r,a){if(qr(r)){let i=qi(a),s=i?n._TempClearColorUint32:n._TempClearColorInt32;s[0]=t.r,s[1]=t.g,s[2]=t.b,s[3]=t.a,i?this._gl.clearBufferuiv(this._gl.COLOR,e,s):this._gl.clearBufferiv(this._gl.COLOR,e,s);return}n._TempClearColorFloat32[0]=t.r,n._TempClearColorFloat32[1]=t.g,n._TempClearColorFloat32[2]=t.b,n._TempClearColorFloat32[3]=t.a,this._gl.clearBufferfv(this._gl.COLOR,e,n._TempClearColorFloat32)}_viewport(e,t,r,a){(e!==this._viewportCached.x||t!==this._viewportCached.y||r!==this._viewportCached.z||a!==this._viewportCached.w)&&(this._viewportCached.x=e,this._viewportCached.y=t,this._viewportCached.z=r,this._viewportCached.w=a,this._gl.viewport(e,t,r,a))}endFrame(){super.endFrame(),this._badOS&&this.flushFramebuffer()}get performanceMonitor(){throw new Error("Not Supported by ThinEngine")}bindFramebuffer(e,t=0,r,a,i,s=0,o=0){let l=e,c=j._GetSubTarget(t,s,o);this._lazyClearPending&&this._lazyClearBeforeBind(e,c),this._currentRenderTarget&&this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget),this._currentRenderTarget=e,this._currentSubTarget=c,this._integerMRTAttachmentsMask=!e.isMulti&&e.texture&&qr(e.texture.format)?1:0,this._bindUnboundFramebuffer(l._framebuffer);let h=this._gl,f=!!e.texture?.isMultiview||!!l._colorTextureArray;f||(l._attachedMultiviewTextures=null),!e.isMulti&&!f&&(e.is2DArray||e.is3D?(h.framebufferTextureLayer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,e.texture._hardwareTexture?.underlyingResource,s,o),l._currentLOD=s):e.isCube?h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+t,e.texture._hardwareTexture?.underlyingResource,s):l._currentLOD!==s&&(h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,e.texture._hardwareTexture?.underlyingResource,s),l._currentLOD=s));let _=e._depthStencilTexture;if(_&&!f){e.is3D&&(e.texture.width!==_.width||e.texture.height!==_.height||e.texture.depth!==_.depth)&&X.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment");let g=e._depthStencilTextureWithStencil?h.DEPTH_STENCIL_ATTACHMENT:h.DEPTH_ATTACHMENT;e.is2DArray||e.is3D?h.framebufferTextureLayer(h.FRAMEBUFFER,g,_._hardwareTexture?.underlyingResource,s,o):e.isCube?h.framebufferTexture2D(h.FRAMEBUFFER,g,h.TEXTURE_CUBE_MAP_POSITIVE_X+t,_._hardwareTexture?.underlyingResource,s):h.framebufferTexture2D(h.FRAMEBUFFER,g,h.TEXTURE_2D,_._hardwareTexture?.underlyingResource,s)}l._MSAAFramebuffer&&this._bindUnboundFramebuffer(l._MSAAFramebuffer),this._cachedViewport&&!i?this.setViewport(this._cachedViewport,r,a):(r||(r=e.width,s&&(r=r/Math.pow(2,s))),a||(a=e.height,s&&(a=a/Math.pow(2,s))),this._viewport(0,0,r,a)),this.wipeCaches()}setStateCullFaceType(e,t){let r=this.cullBackFaces??e??!0?this._gl.BACK:this._gl.FRONT;(this._depthCullingState.cullFace!==r||t)&&(this._depthCullingState.cullFace=r)}setState(e,t=0,r,a=!1,i,s,o=0){(this._depthCullingState.cull!==e||r)&&(this._depthCullingState.cull=e),this.setStateCullFaceType(i,r),this.setZOffset(t),this.setZOffsetUnits(o);let l=a?this._gl.CW:this._gl.CCW;(this._depthCullingState.frontFace!==l||r)&&(this._depthCullingState.frontFace=l),this._stencilStateComposer.stencilMaterial=s}_resolveAndGenerateMipMapsFramebuffer(e,t=!1){e.disableAutomaticMSAAResolve||(e.isMulti?this.resolveMultiFramebuffer(e):this.resolveFramebuffer(e)),t||(e.isMulti?this.generateMipMapsMultiFramebuffer(e):this.generateMipMapsFramebuffer(e))}_bindUnboundFramebuffer(e){this._currentFramebuffer!==e&&(this._gl.bindFramebuffer(this._gl.FRAMEBUFFER,e),this._currentFramebuffer=e)}_currentFrameBufferIsDefaultFrameBuffer(){return this._currentFramebuffer===null}generateMipmaps(e){let t=this._getTextureTarget(e);this._bindTextureDirectly(t,e,!0),this._gl.generateMipmap(t),this._bindTextureDirectly(t,null)}unBindFramebuffer(e,t,r){let a=e;this._currentRenderTarget=null,this._integerMRTAttachmentsMask=0,this._resolveAndGenerateMipMapsFramebuffer(e,t),r&&(a._MSAAFramebuffer&&this._bindUnboundFramebuffer(a._framebuffer),r()),this._bindUnboundFramebuffer(null)}generateMipMapsFramebuffer(e){!e.isMulti&&e.texture?.generateMipMaps&&!e.isCube&&this.generateMipmaps(e.texture)}resolveFramebuffer(e){let t=e,r=this._gl;if(!t._MSAAFramebuffer||t.isMulti)return;this._lazyClearArmed&&this._flushLazyClear();let a=t.resolveMSAAColors?r.COLOR_BUFFER_BIT:0;a|=t._generateDepthBuffer&&t.resolveMSAADepth?r.DEPTH_BUFFER_BIT:0,a|=t._generateStencilBuffer&&t.resolveMSAAStencil?r.STENCIL_BUFFER_BIT:0,this._lazyClearTarget&&this._flushLazyClearOfResolve(t,a),r.bindFramebuffer(r.READ_FRAMEBUFFER,t._MSAAFramebuffer),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,t._framebuffer),r.blitFramebuffer(0,0,e.width,e.height,0,0,e.width,e.height,a,r.NEAREST)}flushFramebuffer(){this._gl.flush()}restoreDefaultFramebuffer(){this._currentRenderTarget?this.unBindFramebuffer(this._currentRenderTarget):this._bindUnboundFramebuffer(null),this._cachedViewport&&this.setViewport(this._cachedViewport),this.wipeCaches()}_resetVertexBufferBinding(){this.bindArrayBuffer(null),this._cachedVertexBuffers=null}createVertexBuffer(e,t,r){return this._createVertexBuffer(e,this._gl.STATIC_DRAW)}_createVertexBuffer(e,t){let r=this._gl.createBuffer();if(!r)throw new Error("Unable to create vertex buffer");let a=new $t(r);return this.bindArrayBuffer(a),typeof e!="number"?e instanceof Array?(this._gl.bufferData(this._gl.ARRAY_BUFFER,new Float32Array(e),t),a.capacity=e.length*4):(this._gl.bufferData(this._gl.ARRAY_BUFFER,e,t),a.capacity=e.byteLength):(this._gl.bufferData(this._gl.ARRAY_BUFFER,new Uint8Array(e),t),a.capacity=e),this._resetVertexBufferBinding(),a.references=1,a}createDynamicVertexBuffer(e,t){return this._createVertexBuffer(e,this._gl.DYNAMIC_DRAW)}_resetIndexBufferBinding(){this.bindIndexBuffer(null),this._cachedIndexBuffer=null}createIndexBuffer(e,t,r){let a=this._gl.createBuffer(),i=new $t(a);if(!a)throw new Error("Unable to create index buffer");this.bindIndexBuffer(i);let s=this._normalizeIndexData(e);return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER,s,t?this._gl.DYNAMIC_DRAW:this._gl.STATIC_DRAW),this._resetIndexBufferBinding(),i.references=1,i.is32Bits=s.BYTES_PER_ELEMENT===4,i}_normalizeIndexData(e){if(e.BYTES_PER_ELEMENT===2)return e;if(this._caps.uintIndices){if(e instanceof Uint32Array)return e;for(let r=0;r<e.length;r++)if(e[r]>=65535)return new Uint32Array(e);return new Uint16Array(e)}return new Uint16Array(e)}bindArrayBuffer(e){this._vaoRecordInProgress||this._unbindVertexArrayObject(),this._bindBuffer(e,this._gl.ARRAY_BUFFER)}bindUniformBlock(e,t,r){let a=e.program,i=this._gl.getUniformBlockIndex(a,t);e._setUniformBlockIndex(t,i),this._gl.uniformBlockBinding(a,i,r)}bindIndexBuffer(e){this._vaoRecordInProgress||this._unbindVertexArrayObject(),this._bindBuffer(e,this._gl.ELEMENT_ARRAY_BUFFER)}_bindBuffer(e,t){(this._vaoRecordInProgress||this._currentBoundBuffer[t]!==e)&&(this._gl.bindBuffer(t,e?e.underlyingResource:null),this._currentBoundBuffer[t]=e)}updateArrayBuffer(e){this._gl.bufferSubData(this._gl.ARRAY_BUFFER,0,e)}_vertexAttribPointer(e,t,r,a,i,s,o){let l=this._currentBufferPointers[t];if(!l)return;let c=!1;l.active?(l.buffer!==e&&(l.buffer=e,c=!0),l.size!==r&&(l.size=r,c=!0),l.type!==a&&(l.type=a,c=!0),l.normalized!==i&&(l.normalized=i,c=!0),l.stride!==s&&(l.stride=s,c=!0),l.offset!==o&&(l.offset=o,c=!0)):(c=!0,l.active=!0,l.index=t,l.size=r,l.type=a,l.normalized=i,l.stride=s,l.offset=o,l.buffer=e),(c||this._vaoRecordInProgress)&&(this.bindArrayBuffer(e),a===this._gl.UNSIGNED_INT||a===this._gl.INT?this._gl.vertexAttribIPointer(t,r,a,s,o):this._gl.vertexAttribPointer(t,r,a,i,s,o))}_bindIndexBufferWithCache(e){e!=null&&this._cachedIndexBuffer!==e&&(this._cachedIndexBuffer=e,this.bindIndexBuffer(e),this._uintIndicesCurrentlySet=e.is32Bits)}_bindVertexBuffersAttributes(e,t,r){let a=t.getAttributesNames();this._vaoRecordInProgress||this._unbindVertexArrayObject(),this.unbindAllAttributes();for(let i=0;i<a.length;i++){let s=t.getAttributeLocation(i);if(s>=0){let o=a[i],l=null;if(r&&(l=r[o]),l||(l=e[o]),!l)continue;this._gl.enableVertexAttribArray(s),this._vaoRecordInProgress||(this._vertexAttribArraysEnabled[s]=!0);let c=l.getBuffer();c&&(this._vertexAttribPointer(c,s,l.getSize(),l.type,l.normalized,l.byteStride,l.byteOffset),l.getIsInstanced()&&(this._gl.vertexAttribDivisor(s,l.getInstanceDivisor()),this._vaoRecordInProgress||(this._currentInstanceLocations.push(s),this._currentInstanceBuffers.push(c),this._cachedVertexBuffersSetInstanceDivisors=!0)))}}}recordVertexArrayObject(e,t,r,a){let i=this._gl.createVertexArray();if(!i)throw new Error("Unable to create VAO");return this._vaoRecordInProgress=!0,this._gl.bindVertexArray(i),this._mustWipeVertexAttributes=!0,this._bindVertexBuffersAttributes(e,r,a),this.bindIndexBuffer(t),this._vaoRecordInProgress=!1,this._gl.bindVertexArray(null),i}bindVertexArrayObject(e,t){this._cachedVertexArrayObject!==e&&(this._cachedVertexArrayObject=e,this._gl.bindVertexArray(e),this._cachedVertexBuffers=null,this._cachedIndexBuffer=null,this._uintIndicesCurrentlySet=t!=null&&t.is32Bits,this._mustWipeVertexAttributes=!0)}bindBuffersDirectly(e,t,r,a,i){if(this._cachedVertexBuffers!==e||this._cachedEffectForVertexBuffers!==i){this._cachedVertexBuffers=e,this._cachedEffectForVertexBuffers=i;let s=i.getAttributesCount();this._unbindVertexArrayObject(),this.unbindAllAttributes();let o=0;for(let l=0;l<s;l++)if(l<r.length){let c=i.getAttributeLocation(l);c>=0&&(this._gl.enableVertexAttribArray(c),this._vertexAttribArraysEnabled[c]=!0,this._vertexAttribPointer(e,c,r[l],this._gl.FLOAT,!1,a,o)),o+=r[l]*4}}this._bindIndexBufferWithCache(t)}_unbindVertexArrayObject(){this._cachedVertexArrayObject&&(this._cachedVertexArrayObject=null,this._gl.bindVertexArray(null))}bindBuffers(e,t,r,a){(this._cachedVertexBuffers!==e||this._cachedEffectForVertexBuffers!==r)&&(this._cachedVertexBuffers=e,this._cachedEffectForVertexBuffers=r,this._bindVertexBuffersAttributes(e,r,a)),this._bindIndexBufferWithCache(t)}unbindInstanceAttributes(){let e;for(let t=0,r=this._currentInstanceLocations.length;t<r;t++){let a=this._currentInstanceBuffers[t];e!=a&&a.references&&(e=a,this.bindArrayBuffer(a));let i=this._currentInstanceLocations[t];this._gl.vertexAttribDivisor(i,0)}this._currentInstanceBuffers.length=0,this._currentInstanceLocations.length=0,this._cachedVertexBuffersSetInstanceDivisors&&(this._cachedVertexBuffersSetInstanceDivisors=!1,this._cachedVertexBuffers=null)}releaseVertexArrayObject(e){this._gl.deleteVertexArray(e)}_releaseBuffer(e){return e.references--,e.references===0?(this._deleteBuffer(e),!0):!1}_deleteBuffer(e){this._gl.deleteBuffer(e.underlyingResource)}updateAndBindInstancesBuffer(e,t,r){if(this.bindArrayBuffer(e),t&&this._gl.bufferSubData(this._gl.ARRAY_BUFFER,0,t),r[0].index!==void 0)this.bindInstancesBuffer(e,r,!0);else for(let a=0;a<4;a++){let i=r[a];this._vertexAttribArraysEnabled[i]||(this._gl.enableVertexAttribArray(i),this._vertexAttribArraysEnabled[i]=!0),this._vertexAttribPointer(e,i,4,this._gl.FLOAT,!1,64,a*16),this._gl.vertexAttribDivisor(i,1),this._currentInstanceLocations.push(i),this._currentInstanceBuffers.push(e)}}bindInstancesBuffer(e,t,r=!0){this.bindArrayBuffer(e);let a=0;if(r)for(let i=0;i<t.length;i++){let s=t[i];a+=s.attributeSize*4}for(let i=0;i<t.length;i++){let s=t[i];s.index===void 0&&(s.index=this._currentEffect.getAttributeLocationByName(s.attributeName)),!(s.index<0)&&(this._vertexAttribArraysEnabled[s.index]||(this._gl.enableVertexAttribArray(s.index),this._vertexAttribArraysEnabled[s.index]=!0),this._vertexAttribPointer(e,s.index,s.attributeSize,s.attributeType||this._gl.FLOAT,s.normalized||!1,a,s.offset),this._gl.vertexAttribDivisor(s.index,s.divisor===void 0?1:s.divisor),this._currentInstanceLocations.push(s.index),this._currentInstanceBuffers.push(e))}}disableInstanceAttributeByName(e){if(!this._currentEffect)return;let t=this._currentEffect.getAttributeLocationByName(e);this.disableInstanceAttribute(t)}disableInstanceAttribute(e){let t=!1,r;for(;(r=this._currentInstanceLocations.indexOf(e))!==-1;)this._currentInstanceLocations.splice(r,1),this._currentInstanceBuffers.splice(r,1),t=!0;t&&(this._gl.vertexAttribDivisor(e,0),this.disableAttributeByIndex(e))}disableAttributeByIndex(e){this._gl.disableVertexAttribArray(e),this._vertexAttribArraysEnabled[e]=!1,this._currentBufferPointers[e].active=!1}draw(e,t,r,a){this.drawElementsType(e?0:1,t,r,a)}drawPointClouds(e,t,r){this.drawArraysType(2,e,t,r)}drawUnIndexed(e,t,r,a){this.drawArraysType(e?0:1,t,r,a)}drawElementsType(e,t,r,a){this.applyStates(),this._reportDrawCall();let i=this._drawMode(e),s=this._uintIndicesCurrentlySet?this._gl.UNSIGNED_INT:this._gl.UNSIGNED_SHORT,o=this._uintIndicesCurrentlySet?4:2;a?this._gl.drawElementsInstanced(i,r,s,t*o,a):this._gl.drawElements(i,r,s,t*o)}drawArraysType(e,t,r,a){this.applyStates(),this._reportDrawCall();let i=this._drawMode(e);a?this._gl.drawArraysInstanced(i,t,r,a):this._gl.drawArrays(i,t,r)}_drawMode(e){switch(e){case 0:return this._gl.TRIANGLES;case 2:return this._gl.POINTS;case 1:return this._gl.LINES;case 3:return this._gl.POINTS;case 4:return this._gl.LINES;case 5:return this._gl.LINE_LOOP;case 6:return this._gl.LINE_STRIP;case 7:return this._gl.TRIANGLE_STRIP;case 8:return this._gl.TRIANGLE_FAN;default:return this._gl.TRIANGLES}}_releaseEffect(e){this._compiledEffects[e._key]===e&&delete this._compiledEffects[e._key];let t=e.getPipelineContext();t&&!pn(t)&&this._deletePipelineContext(t)}_deletePipelineContext(e){let t=e;t&&t.program&&(t.program.__SPECTOR_rebuildProgram=null,fa(t),this._gl&&(this._currentProgram===t.program&&this._setProgram(null),this._gl.deleteProgram(t.program)))}_getGlobalDefines(e){return Jn(e,this.isNDCHalfZRange,this.useReverseDepthBuffer,this.useExactSrgbConversions)}createEffect(e,t,r,a,i,s,o,l,c,h=0,f){let _=typeof e=="string"?e:e.vertexToken||e.vertexSource||e.vertexElement||e.vertex,g=typeof e=="string"?e:e.fragmentToken||e.fragmentSource||e.fragmentElement||e.fragment,d=this._getGlobalDefines(),m=t.attributes!==void 0,v=i??t.defines??"";d&&(v+=d);let T=_+"+"+g+"@"+v;if(this._compiledEffects[T]){let C=this._compiledEffects[T];return o&&C.isReady()&&o(C),C._refCount++,C}this._gl&&_t(this._gl);let b=new rt(e,t,m?this:r,a,this,i,s,o,l,c,T,t.shaderLanguage??h,t.extraInitializationsAsync??f);return this._compiledEffects[T]||(this._compiledEffects[T]=b),b}_getShaderSource(e){return this._gl.getShaderSource(e)}createRawShaderProgram(e,t,r,a,i=null){let s=_t(this._gl);return s._contextWasLost=this._contextWasLost,s.validateShaderPrograms=this.validateShaderPrograms,Pi(e,t,r,a||this._gl,i)}createShaderProgram(e,t,r,a,i,s=null){let o=this.onBeforeShaderCompilationObservable._eventState,l=o.target;try{this.onBeforeShaderCompilationObservable.notifyObservers(this,-1,e)}finally{o.target=l}let c=_t(this._gl);c._contextWasLost=this._contextWasLost,c.validateShaderPrograms=this.validateShaderPrograms;let h=Fi(e,t,r,a,i||this._gl,s);return this._executeWhenRenderingStateIsCompiled(e,()=>{let f=this.onAfterShaderCompilationObservable._eventState,_=f.target;try{this.onAfterShaderCompilationObservable.notifyObservers(this,-1,e)}finally{f.target=_}}),h}inlineShaderCode(e){return e}createPipelineContext(e){if(this._gl){let r=_t(this._gl);r.parallelShaderCompile=this._caps.parallelShaderCompile}let t=rl(this._gl,e);return t.engine=this,t}createMaterialContext(){}createDrawContext(){}_finalizePipelineContext(e){return ra(e,this._gl,this.validateShaderPrograms)}_preparePipelineContextAsync(e,t,r,a,i,s,o,l,c,h,f){let _=_t(this._gl);return _._contextWasLost=this._contextWasLost,_.validateShaderPrograms=this.validateShaderPrograms,_._createShaderProgramInjection=this._createShaderProgram.bind(this),_.createRawShaderProgramInjection=this.createRawShaderProgram.bind(this),_.createShaderProgramInjection=this.createShaderProgram.bind(this),_.loadFileInjection=this._loadFile.bind(this),al(e,t,r,a,i,s,o,l,c,h,f)}_createShaderProgram(e,t,r,a,i=null){return ta(e,t,r,a,i)}_isRenderingStateCompiled(e){return this._isDisposed?!1:nl(e,this._gl,this.validateShaderPrograms)}_executeWhenRenderingStateIsCompiled(e,t){sl(e,t)}getUniforms(e,t){let r=new Array,a=e;for(let i=0;i<t.length;i++)r.push(this._gl.getUniformLocation(a.program,t[i]));return r}getAttributes(e,t){let r=[],a=e;for(let i=0;i<t.length;i++)try{r.push(this._gl.getAttribLocation(a.program,t[i]))}catch{r.push(-1)}return r}enableEffect(e){e=e!==null&&Il(e)?e.effect:e,!(!e||e===this._currentEffect)&&(this._stencilStateComposer.stencilMaterial=void 0,this.bindSamplers(e),this._currentEffect=e,e.onBind&&e.onBind(e),e._onBindObservable&&e._onBindObservable.notifyObservers(e))}setInt(e,t){return e?(this._gl.uniform1i(e,t),!0):!1}setInt2(e,t,r){return e?(this._gl.uniform2i(e,t,r),!0):!1}setInt3(e,t,r,a){return e?(this._gl.uniform3i(e,t,r,a),!0):!1}setInt4(e,t,r,a,i){return e?(this._gl.uniform4i(e,t,r,a,i),!0):!1}setIntArray(e,t){return e?(this._gl.uniform1iv(e,t),!0):!1}setIntArray2(e,t){return!e||t.length%2!==0?!1:(this._gl.uniform2iv(e,t),!0)}setIntArray3(e,t){return!e||t.length%3!==0?!1:(this._gl.uniform3iv(e,t),!0)}setIntArray4(e,t){return!e||t.length%4!==0?!1:(this._gl.uniform4iv(e,t),!0)}setUInt(e,t){return e?(this._gl.uniform1ui(e,t),!0):!1}setUInt2(e,t,r){return e?(this._gl.uniform2ui(e,t,r),!0):!1}setUInt3(e,t,r,a){return e?(this._gl.uniform3ui(e,t,r,a),!0):!1}setUInt4(e,t,r,a,i){return e?(this._gl.uniform4ui(e,t,r,a,i),!0):!1}setUIntArray(e,t){return e?(this._gl.uniform1uiv(e,t),!0):!1}setUIntArray2(e,t){return!e||t.length%2!==0?!1:(this._gl.uniform2uiv(e,t),!0)}setUIntArray3(e,t){return!e||t.length%3!==0?!1:(this._gl.uniform3uiv(e,t),!0)}setUIntArray4(e,t){return!e||t.length%4!==0?!1:(this._gl.uniform4uiv(e,t),!0)}setArray(e,t){return!e||t.length<1?!1:(this._gl.uniform1fv(e,t),!0)}setArray2(e,t){return!e||t.length%2!==0?!1:(this._gl.uniform2fv(e,t),!0)}setArray3(e,t){return!e||t.length%3!==0?!1:(this._gl.uniform3fv(e,t),!0)}setArray4(e,t){return!e||t.length%4!==0?!1:(this._gl.uniform4fv(e,t),!0)}setMatrices(e,t){return e?(this._gl.uniformMatrix4fv(e,!1,t),!0):!1}setMatrix3x3(e,t){return e?(this._gl.uniformMatrix3fv(e,!1,t),!0):!1}setMatrix2x2(e,t){return e?(this._gl.uniformMatrix2fv(e,!1,t),!0):!1}setFloat(e,t){return e?(this._gl.uniform1f(e,t),!0):!1}setFloat2(e,t,r){return e?(this._gl.uniform2f(e,t,r),!0):!1}setFloat3(e,t,r,a){return e?(this._gl.uniform3f(e,t,r,a),!0):!1}setFloat4(e,t,r,a,i){return e?(this._gl.uniform4f(e,t,r,a,i),!0):!1}_applyColorWriteState(){if(this._colorWriteChanged){this._colorWriteChanged=!1;let e=this._colorWrite;this._gl.colorMask(e,e,e,e)}}applyStates(){this._depthCullingState.apply(this._gl),this._stencilStateComposer.apply(this._gl),this._alphaState.apply(this._gl,this._currentRenderTarget&&this._currentRenderTarget.textures?this._currentRenderTarget.textures.length:1,this._integerMRTAttachmentsMask),this._applyColorWriteState()}wipeCaches(e){this.preventCacheWipeBetweenFrames&&!e||(this._currentEffect=null,this._viewportCached.x=0,this._viewportCached.y=0,this._viewportCached.z=0,this._viewportCached.w=0,this._unbindVertexArrayObject(),e&&(this._currentProgram=null,this.resetTextureCache(),this._stencilStateComposer.reset(),this._depthCullingState.reset(),this._depthCullingState.depthFunc=this._gl.LEQUAL,this._alphaState.reset(),this._resetAlphaMode(),this._colorWrite=!0,this._colorWriteChanged=!0,this._unpackFlipYCached=null,this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,this._gl.NONE),this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),this._mustWipeVertexAttributes=!0,this.unbindAllAttributes()),this._resetVertexBufferBinding(),this._cachedIndexBuffer=null,this._cachedEffectForVertexBuffers=null,this.bindIndexBuffer(null))}_getSamplingParameters(e,t){let r=this._gl,a=r.NEAREST,i=r.NEAREST,s=!1;switch(e){case 11:a=r.LINEAR,t?i=r.LINEAR_MIPMAP_NEAREST:i=r.LINEAR;break;case 3:a=r.LINEAR,s=!0,t?i=r.LINEAR_MIPMAP_LINEAR:i=r.LINEAR;break;case 8:s=!0,a=r.NEAREST,t?i=r.NEAREST_MIPMAP_LINEAR:i=r.NEAREST;break;case 4:a=r.NEAREST,t?i=r.NEAREST_MIPMAP_NEAREST:i=r.NEAREST;break;case 5:a=r.NEAREST,t?i=r.LINEAR_MIPMAP_NEAREST:i=r.LINEAR;break;case 6:s=!0,a=r.NEAREST,t?i=r.LINEAR_MIPMAP_LINEAR:i=r.LINEAR;break;case 7:a=r.NEAREST,i=r.LINEAR;break;case 1:a=r.NEAREST,i=r.NEAREST;break;case 9:a=r.LINEAR,t?i=r.NEAREST_MIPMAP_NEAREST:i=r.NEAREST;break;case 10:s=!0,a=r.LINEAR,t?i=r.NEAREST_MIPMAP_LINEAR:i=r.NEAREST;break;case 2:a=r.LINEAR,i=r.LINEAR;break;case 12:a=r.LINEAR,i=r.NEAREST;break}return{min:i,mag:a,hasMipMaps:s}}_createTexture(){let e=this._gl.createTexture();if(!e)throw new Error("Unable to create texture");return e}_createHardwareTexture(){return new zr(this._createTexture(),this._gl)}_createInternalTexture(e,t,r=!0,a=0){let i,s=!1,o=0,l=3,c=5,h=!1,f=1,_,g=!1,d=0,m=!1;t!==void 0&&typeof t=="object"?(i=!!t.generateMipMaps,s=!!t.createMipMaps,o=t.type===void 0?0:t.type,l=t.samplingMode===void 0?3:t.samplingMode,c=t.format===void 0?5:t.format,h=t.useSRGBBuffer===void 0?!1:t.useSRGBBuffer,f=t.samples??1,_=t.label,g=!!t.createMSAATexture,d=t.comparisonFunction||0,m=!!t.isCube):i=!!t,h&&(h=this._caps.supportSRGBBuffers&&(this.webGLVersion>1||this.isWebGPU)),(o===1&&!this._caps.textureFloatLinearFiltering||o===2&&!this._caps.textureHalfFloatLinearFiltering)&&(l=1),o===1&&!this._caps.textureFloat&&(o=0,X.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));let v=Ki(c),T=lr(c),b=this._gl,C=new qe(this,a),A=e.width||e,x=e.height||e,R=e.depth||0,E=e.layers||0,G=this._getSamplingParameters(l,(i||s)&&!v),I=E!==0?b.TEXTURE_2D_ARRAY:R!==0?b.TEXTURE_3D:m?b.TEXTURE_CUBE_MAP:b.TEXTURE_2D,F=v?this._getInternalFormatFromDepthTextureFormat(c,!0,T):this._getRGBABufferInternalSizedFormat(o,c,h),N=v?T?b.DEPTH_STENCIL:b.DEPTH_COMPONENT:this._getInternalFormat(c),H=v?this._getWebGLTextureTypeFromDepthTextureFormat(c):this._getWebGLTextureType(o);if(this._bindTextureDirectly(I,C),E!==0)C.is2DArray=!0,b.texImage3D(I,0,F,A,x,E,0,N,H,null);else if(R!==0)C.is3D=!0,b.texImage3D(I,0,F,A,x,R,0,N,H,null);else if(m){C.isCube=!0;for(let q=0;q<6;q++)b.texImage2D(b.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,F,A,x,0,N,H,null)}else b.texImage2D(I,0,F,A,x,0,N,H,null);if(b.texParameteri(I,b.TEXTURE_MAG_FILTER,G.mag),b.texParameteri(I,b.TEXTURE_MIN_FILTER,G.min),b.texParameteri(I,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(I,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),v&&this.webGLVersion>1&&(d===0?(b.texParameteri(I,b.TEXTURE_COMPARE_FUNC,515),b.texParameteri(I,b.TEXTURE_COMPARE_MODE,b.NONE)):(b.texParameteri(I,b.TEXTURE_COMPARE_FUNC,d),b.texParameteri(I,b.TEXTURE_COMPARE_MODE,b.COMPARE_REF_TO_TEXTURE))),(i||s)&&this._gl.generateMipmap(I),this._bindTextureDirectly(I,null),C._useSRGBBuffer=h,C.baseWidth=A,C.baseHeight=x,C.width=A,C.height=x,C.depth=E||R,C.isReady=!0,C.samples=f,C.generateMipMaps=i,C.samplingMode=l,C.type=o,C.format=c,C.label=_,C.comparisonFunction=d,this._internalTexturesCache.push(C),g){let q;if(Ki(C.format)?q=this._setupFramebufferDepthAttachments(lr(C.format),C.format!==19,C.width,C.height,f,C.format,!0):q=this._createRenderBuffer(C.width,C.height,f,-1,this._getRGBABufferInternalSizedFormat(C.type,C.format,C._useSRGBBuffer),-1),!q)throw new Error("Unable to create render buffer");C._autoMSAAManagement=!0;let B=C._hardwareTexture;B||(B=C._hardwareTexture=this._createHardwareTexture()),B.addMSAARenderBuffer(q)}return C}_getUseSRGBBuffer(e,t){return e&&this._caps.supportSRGBBuffers&&(this.webGLVersion>1||t)}createTexture(e,t,r,a,i=3,s=null,o=null,l=null,c=null,h=null,f=null,_,g,d,m){return this._createTextureBase(e,t,r,a,i,s,o,(...v)=>this._prepareWebGLTexture(...v,h),(v,T,b,C,A,x)=>{let R=this._gl,E=b.width===v&&b.height===T;A._creationFlags=d??0;let G=this._getTexImageParametersForCreateTexture(A.format,A._useSRGBBuffer);if(E)return R.texImage2D(R.TEXTURE_2D,0,G.internalFormat,G.format,G.type,b),!1;let I=this._caps.maxTextureSize;if(b.width>I||b.height>I||!this._supportsHardwareTextureRescaling)return this._prepareWorkingCanvas(),!this._workingCanvas||!this._workingContext||(this._workingCanvas.width=v,this._workingCanvas.height=T,this._workingContext.drawImage(b,0,0,b.width,b.height,0,0,v,T),R.texImage2D(R.TEXTURE_2D,0,G.internalFormat,G.format,G.type,this._workingCanvas),A.width=v,A.height=T),!1;{let F=new qe(this,2);this._bindTextureDirectly(R.TEXTURE_2D,F,!0),R.texImage2D(R.TEXTURE_2D,0,G.internalFormat,G.format,G.type,b),this._rescaleTexture(F,A,a,G.format,()=>{this._releaseTexture(F),this._bindTextureDirectly(R.TEXTURE_2D,A,!0),x()})}return!0},l,c,h,f,_,g,m)}_getTexImageParametersForCreateTexture(e,t){let r,a;return this.webGLVersion===1?(r=this._getInternalFormat(e,t),a=r):(r=this._getInternalFormat(e,!1),a=this._getRGBABufferInternalSizedFormat(0,e,t)),{internalFormat:a,format:r,type:this._gl.UNSIGNED_BYTE}}_rescaleTexture(e,t,r,a,i){}_unpackFlipY(e){this._unpackFlipYCached!==e&&(this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL,e?1:0),this.enableUnpackFlipYCached&&(this._unpackFlipYCached=e))}_getUnpackAlignement(){return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)}_getTextureTarget(e){return e.isCube?this._gl.TEXTURE_CUBE_MAP:e.is3D?this._gl.TEXTURE_3D:e.is2DArray||e.isMultiview?this._gl.TEXTURE_2D_ARRAY:this._gl.TEXTURE_2D}updateTextureSamplingMode(e,t,r=!1){let a=this._getTextureTarget(t),i=this._getSamplingParameters(e,t.useMipMaps||r);this._setTextureParameterInteger(a,this._gl.TEXTURE_MAG_FILTER,i.mag,t),this._setTextureParameterInteger(a,this._gl.TEXTURE_MIN_FILTER,i.min),r&&i.hasMipMaps&&(t.generateMipMaps=!0,this._gl.generateMipmap(a)),this._bindTextureDirectly(a,null),t.samplingMode=e}updateTextureDimensions(e,t,r,a=1){}updateTextureWrappingMode(e,t,r=null,a=null){let i=this._getTextureTarget(e);t!==null&&(this._setTextureParameterInteger(i,this._gl.TEXTURE_WRAP_S,this._getTextureWrapMode(t),e),e._cachedWrapU=t),r!==null&&(this._setTextureParameterInteger(i,this._gl.TEXTURE_WRAP_T,this._getTextureWrapMode(r),e),e._cachedWrapV=r),(e.is2DArray||e.is3D)&&a!==null&&(this._setTextureParameterInteger(i,this._gl.TEXTURE_WRAP_R,this._getTextureWrapMode(a),e),e._cachedWrapR=a),this._bindTextureDirectly(i,null)}_uploadCompressedDataToTextureDirectly(e,t,r,a,i,s=0,o=0){let l=this._gl,c=l.TEXTURE_2D;if(e.isCube&&(c=l.TEXTURE_CUBE_MAP_POSITIVE_X+s),e._useSRGBBuffer)switch(t){case 37492:case 36196:this._caps.etc2?t=l.COMPRESSED_SRGB8_ETC2:e._useSRGBBuffer=!1;break;case 37496:this._caps.etc2?t=l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:e._useSRGBBuffer=!1;break;case 36492:t=l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;break;case 37808:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;break;case 37809:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;break;case 37810:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;break;case 37811:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;break;case 37812:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;break;case 37813:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;break;case 37814:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;break;case 37815:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;break;case 37816:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;break;case 37817:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;break;case 37818:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;break;case 37819:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;break;case 37820:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;break;case 37821:t=l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;break;case 33776:this._caps.s3tc_srgb?t=l.COMPRESSED_SRGB_S3TC_DXT1_EXT:e._useSRGBBuffer=!1;break;case 33777:this._caps.s3tc_srgb?t=l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT:e._useSRGBBuffer=!1;break;case 33779:this._caps.s3tc_srgb?t=l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT:e._useSRGBBuffer=!1;break;default:e._useSRGBBuffer=!1;break}if(e._uploadedCompressedFormat=t,e.generateMipMaps){let h=e._hardwareTexture;h.memoryAllocated||(l.texStorage2D(e.isCube?l.TEXTURE_CUBE_MAP:l.TEXTURE_2D,Math.floor(Math.log2(Math.max(r,a)))+1,t,e.width,e.height),h.memoryAllocated=!0),this._gl.compressedTexSubImage2D(c,o,0,0,r,a,t,i)}else this._gl.compressedTexImage2D(c,o,t,r,a,0,i)}_uploadDataToTextureDirectly(e,t,r=0,a=0,i,s=!1){let o=this._gl,l=this._getWebGLTextureType(e.type),c=this._getInternalFormat(e.format),h=i===void 0?this._getRGBABufferInternalSizedFormat(e.type,e.format,e._useSRGBBuffer):this._getInternalFormat(i,e._useSRGBBuffer);this._unpackFlipY(e.invertY);let f=o.TEXTURE_2D;e.isCube&&(f=o.TEXTURE_CUBE_MAP_POSITIVE_X+r);let _=Math.round(Math.log(e.width)*Math.LOG2E),g=Math.round(Math.log(e.height)*Math.LOG2E),d=s?e.width:Math.pow(2,Math.max(_-a,0)),m=s?e.height:Math.pow(2,Math.max(g-a,0));a===0&&(e._uploadedCompressedFormat=null),o.texImage2D(f,a,h,d,m,0,c,l,t)}updateTextureData(e,t,r,a,i,s,o=0,l=0,c=!1){let h=this._gl,f=this._getWebGLTextureType(e.type),_=this._getInternalFormat(e.format);this._unpackFlipY(e.invertY);let g=h.TEXTURE_2D,d=h.TEXTURE_2D;e.isCube&&(d=h.TEXTURE_CUBE_MAP_POSITIVE_X+o,g=h.TEXTURE_CUBE_MAP),this._bindTextureDirectly(g,e,!0),h.texSubImage2D(d,l,r,a,i,s,_,f,t),c&&this._gl.generateMipmap(d),this._bindTextureDirectly(g,null)}_uploadArrayBufferViewToTexture(e,t,r=0,a=0){let i=this._gl,s=e.isCube?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D;this._bindTextureDirectly(s,e,!0),this._uploadDataToTextureDirectly(e,t,r,a),this._bindTextureDirectly(s,null,!0)}_prepareWebGLTextureContinuation(e,t,r,a,i){let s=this._gl;if(!s)return;let o=this._getSamplingParameters(i,!r);s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,o.mag),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,o.min),!r&&!a&&s.generateMipmap(s.TEXTURE_2D),this._bindTextureDirectly(s.TEXTURE_2D,null),t&&t.removePendingData(e),e.onLoadedObservable.notifyObservers(e),e.onLoadedObservable.clear()}_prepareWebGLTexture(e,t,r,a,i,s,o,l,c,h){let f=this.getCaps().maxTextureSize,_=Math.min(f,this.needPOTTextures?Er(a.width,f):a.width),g=Math.min(f,this.needPOTTextures?Er(a.height,f):a.height),d=this._gl;if(d){if(!e._hardwareTexture){r&&r.removePendingData(e);return}this._bindTextureDirectly(d.TEXTURE_2D,e,!0),this._unpackFlipY(i===void 0?!0:!!i),e.baseWidth=a.width,e.baseHeight=a.height,e.width=_,e.height=g,e.isReady=!0,e.type=e.type!==-1?e.type:0,e.format=e.format!==-1?e.format:h??(t===".jpg"&&!e._useSRGBBuffer?4:5),!l(_,g,a,t,e,()=>{this._prepareWebGLTextureContinuation(e,r,s,o,c)})&&this._prepareWebGLTextureContinuation(e,r,s,o,c)}}_getInternalFormatFromDepthTextureFormat(e,t,r){let a=this._gl;if(!t)return a.STENCIL_INDEX8;let s=r?a.DEPTH_STENCIL:a.DEPTH_COMPONENT;return this.webGLVersion>1?e===15?s=a.DEPTH_COMPONENT16:e===16?s=a.DEPTH_COMPONENT24:e===17||e===13?s=r?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24:e===14?s=a.DEPTH_COMPONENT32F:e===18&&(s=r?a.DEPTH32F_STENCIL8:a.DEPTH_COMPONENT32F):s=a.DEPTH_COMPONENT16,s}_getWebGLTextureTypeFromDepthTextureFormat(e){let t=this._gl,r=t.UNSIGNED_INT;return e===15?r=t.UNSIGNED_SHORT:e===17||e===13?r=t.UNSIGNED_INT_24_8:e===14?r=t.FLOAT:e===18?r=t.FLOAT_32_UNSIGNED_INT_24_8_REV:e===19&&(r=t.UNSIGNED_BYTE),r}_setupFramebufferDepthAttachments(e,t,r,a,i=1,s,o=!1){let l=this._gl;s=s??(e?13:14);let c=this._getInternalFormatFromDepthTextureFormat(s,t,e);return e&&t?this._createRenderBuffer(r,a,i,l.DEPTH_STENCIL,c,o?-1:l.DEPTH_STENCIL_ATTACHMENT):t?this._createRenderBuffer(r,a,i,c,c,o?-1:l.DEPTH_ATTACHMENT):e?this._createRenderBuffer(r,a,i,c,c,o?-1:l.STENCIL_ATTACHMENT):null}_createRenderBuffer(e,t,r,a,i,s,o=!0){let c=this._gl.createRenderbuffer();return this._updateRenderBuffer(c,e,t,r,a,i,s,o)}_updateRenderBuffer(e,t,r,a,i,s,o,l=!0){let c=this._gl;return c.bindRenderbuffer(c.RENDERBUFFER,e),a>1&&c.renderbufferStorageMultisample?c.renderbufferStorageMultisample(c.RENDERBUFFER,a,s,t,r):c.renderbufferStorage(c.RENDERBUFFER,i,t,r),o!==-1&&c.framebufferRenderbuffer(c.FRAMEBUFFER,o,c.RENDERBUFFER,e),l&&c.bindRenderbuffer(c.RENDERBUFFER,null),e}_releaseTexture(e){this._deleteTexture(e._hardwareTexture),this.unbindAllTextures();let t=this._internalTexturesCache.indexOf(e);t!==-1&&this._internalTexturesCache.splice(t,1),e._lodTextureHigh&&e._lodTextureHigh.dispose(),e._lodTextureMid&&e._lodTextureMid.dispose(),e._lodTextureLow&&e._lodTextureLow.dispose(),e._irradianceTexture&&e._irradianceTexture.dispose()}_deleteTexture(e){e?.release()}_setProgram(e){this._currentProgram!==e&&(il(e,this._gl),this._currentProgram=e)}bindSamplers(e){let t=e.getPipelineContext();this._setProgram(t.program);let r=e.getSamplers();for(let a=0;a<r.length;a++){let i=e.getUniform(r[a]);i&&(this._boundUniforms[a]=i)}this._currentEffect=null}_activateCurrentTexture(){this._currentTextureChannel!==this._activeChannel&&(this._gl.activeTexture(this._gl.TEXTURE0+this._activeChannel),this._currentTextureChannel=this._activeChannel)}_bindTextureDirectly(e,t,r=!1,a=!1){let i=!1,s=t&&t._associatedChannel>-1;if(r&&s&&(this._activeChannel=t._associatedChannel),this._boundTexturesCache[this._activeChannel]!==t||a){if(this._activateCurrentTexture(),t&&t.isMultiview)throw X.Error(["_bindTextureDirectly called with a multiview texture!",e,t]),"_bindTextureDirectly called with a multiview texture!";this._gl.bindTexture(e,t?._hardwareTexture?.underlyingResource??null),this._boundTexturesCache[this._activeChannel]=t,t&&(t._associatedChannel=this._activeChannel)}else r&&(i=!0,this._activateCurrentTexture());return s&&!r&&this._bindSamplerUniformToChannel(t._associatedChannel,this._activeChannel),i}_bindTexture(e,t,r){if(e===void 0)return;t&&(t._associatedChannel=e),this._activeChannel=e;let a=t?this._getTextureTarget(t):this._gl.TEXTURE_2D;this._bindTextureDirectly(a,t)}unbindAllTextures(){for(let e=0;e<this._maxSimultaneousTextures;e++)this._activeChannel=e,this._bindTextureDirectly(this._gl.TEXTURE_2D,null),this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP,null),this.webGLVersion>1&&(this._bindTextureDirectly(this._gl.TEXTURE_3D,null),this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY,null))}setTexture(e,t,r,a){e!==void 0&&(t&&(this._boundUniforms[e]=t),this._setTexture(e,r))}_bindSamplerUniformToChannel(e,t){let r=this._boundUniforms[e];if(!r||r._currentState===t)return;this._gl.uniform1i(r,t),r._currentState=t;let a=r._samplerUnits;a&&(a[r._samplerIndex]=t)}_getTextureWrapMode(e){switch(e){case 1:return this._gl.REPEAT;case 0:return this._gl.CLAMP_TO_EDGE;case 2:return this._gl.MIRRORED_REPEAT}return this._gl.REPEAT}_setTexture(e,t,r=!1,a=!1,i=""){if(!t)return this._boundTexturesCache[e]!=null&&(this._activeChannel=e,this._bindTextureDirectly(this._gl.TEXTURE_2D,null),this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP,null),this.webGLVersion>1&&(this._bindTextureDirectly(this._gl.TEXTURE_3D,null),this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY,null))),!1;if(t.video){this._activeChannel=e;let c=t.getInternalTexture();c&&(c._associatedChannel=e),t.update()}else if(t.delayLoadState===4)return t.delayLoad(),!1;let s;a?s=t.depthStencilTexture:t.isReady()?s=t.getInternalTexture():t.isCube?s=this.emptyCubeTexture:t.is3D?s=this.emptyTexture3D:t.is2DArray?s=this.emptyTexture2DArray:s=this.emptyTexture,!r&&s&&(s._associatedChannel=e),this._lazyClearTarget&&this._flushLazyClearOfTexture(s);let o=!0;this._boundTexturesCache[e]===s&&(r||this._bindSamplerUniformToChannel(s._associatedChannel,e),o=!1),this._activeChannel=e;let l=this._getTextureTarget(s);if(o&&this._bindTextureDirectly(l,s,r),s&&!s.isMultiview){if(s.isCube&&s._cachedCoordinatesMode!==t.coordinatesMode){s._cachedCoordinatesMode=t.coordinatesMode;let c=t.coordinatesMode!==3&&t.coordinatesMode!==5?1:0;t.wrapU=c,t.wrapV=c}s._cachedWrapU!==t.wrapU&&(s._cachedWrapU=t.wrapU,this._setTextureParameterInteger(l,this._gl.TEXTURE_WRAP_S,this._getTextureWrapMode(t.wrapU),s)),s._cachedWrapV!==t.wrapV&&(s._cachedWrapV=t.wrapV,this._setTextureParameterInteger(l,this._gl.TEXTURE_WRAP_T,this._getTextureWrapMode(t.wrapV),s)),s.is3D&&s._cachedWrapR!==t.wrapR&&(s._cachedWrapR=t.wrapR,this._setTextureParameterInteger(l,this._gl.TEXTURE_WRAP_R,this._getTextureWrapMode(t.wrapR),s)),this._setAnisotropicLevel(l,s,t.anisotropicFilteringLevel)}return!0}setTextureArray(e,t,r,a){if(!(e===void 0||!t)){(!this._textureUnits||this._textureUnits.length!==r.length)&&(this._textureUnits=new Int32Array(r.length));for(let i=0;i<r.length;i++){let s=r[i].getInternalTexture();s?(this._textureUnits[i]=e+i,s._associatedChannel=e+i):this._textureUnits[i]=-1}this._gl.uniform1iv(t,this._textureUnits);for(let i=0;i<r.length;i++)this._setTexture(this._textureUnits[i],r[i],!0)}}_setAnisotropicLevel(e,t,r){let a=this._caps.textureAnisotropicFilterExtension;t.samplingMode!==11&&t.samplingMode!==3&&t.samplingMode!==2&&(r=1),a&&t._cachedAnisotropicFilteringLevel!==r&&(this._setTextureParameterFloat(e,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r,this._caps.maxAnisotropy),t),t._cachedAnisotropicFilteringLevel=r)}_setTextureParameterFloat(e,t,r,a){this._bindTextureDirectly(e,a,!0,!0),this._gl.texParameterf(e,t,r)}_setTextureParameterInteger(e,t,r,a){a&&this._bindTextureDirectly(e,a,!0,!0),this._gl.texParameteri(e,t,r)}unbindAllAttributes(){if(this._mustWipeVertexAttributes){this._mustWipeVertexAttributes=!1;for(let e=0;e<this._caps.maxVertexAttribs;e++)this.disableAttributeByIndex(e);return}for(let e=0,t=this._vertexAttribArraysEnabled.length;e<t;e++)e>=this._caps.maxVertexAttribs||!this._vertexAttribArraysEnabled[e]||this.disableAttributeByIndex(e)}releaseEffects(){this._compiledEffects={},this.onReleaseEffectsObservable.notifyObservers(this)}dispose(){this._onContextLost!=null&&this._renderingCanvas?.removeEventListener("webglcontextlost",this._onContextLost),this._onContextRestored!=null&&this._renderingCanvas?.removeEventListener("webglcontextrestored",this._onContextRestored),this.isNDCHalfZRange&&!this.isDisposed&&this._gl!=null&&!this._gl.isContextLost()&&this._setClipDepthRange(!1),super.dispose(),this._dummyFramebuffer&&this._gl.deleteFramebuffer(this._dummyFramebuffer),this.unbindAllAttributes(),this._boundUniforms={},this._workingCanvas=null,this._workingContext=null,this._currentBufferPointers.length=0,this._currentProgram=null,this._creationOptions.loseContextOnDispose&&this._gl.getExtension("WEBGL_lose_context")?.loseContext(),ea(this._gl)}attachContextLostEvent(e){this._renderingCanvas&&this._renderingCanvas.addEventListener("webglcontextlost",e,!1)}attachContextRestoredEvent(e){this._renderingCanvas&&this._renderingCanvas.addEventListener("webglcontextrestored",e,!1)}getError(){return this._gl.getError()}_canRenderToFloatFramebuffer(){return this._webGLVersion>1?this._caps.colorBufferFloat:this._canRenderToFramebuffer(1)}_canRenderToHalfFloatFramebuffer(){return this._webGLVersion>1?this._caps.colorBufferFloat:this._canRenderToFramebuffer(2)}_canRenderToFramebuffer(e){let t=this._gl;for(;t.getError()!==t.NO_ERROR;);let r=!0,a=t.createTexture();t.bindTexture(t.TEXTURE_2D,a),t.texImage2D(t.TEXTURE_2D,0,this._getRGBABufferInternalSizedFormat(e),1,1,0,t.RGBA,this._getWebGLTextureType(e),null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST);let i=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,i),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,a,0);let s=t.checkFramebufferStatus(t.FRAMEBUFFER);if(r=r&&s===t.FRAMEBUFFER_COMPLETE,r=r&&t.getError()===t.NO_ERROR,r&&(t.clear(t.COLOR_BUFFER_BIT),r=r&&t.getError()===t.NO_ERROR),r){t.bindFramebuffer(t.FRAMEBUFFER,null);let o=t.RGBA,l=t.UNSIGNED_BYTE,c=new Uint8Array(4);t.readPixels(0,0,1,1,o,l,c),r=r&&t.getError()===t.NO_ERROR}for(t.deleteTexture(a),t.deleteFramebuffer(i),t.bindFramebuffer(t.FRAMEBUFFER,null);!r&&t.getError()!==t.NO_ERROR;);return r}_getWebGLTextureType(e){if(this._webGLVersion===1){switch(e){case 1:return this._gl.FLOAT;case 2:return this._gl.HALF_FLOAT_OES;case 0:return this._gl.UNSIGNED_BYTE;case 8:return this._gl.UNSIGNED_SHORT_4_4_4_4;case 9:return this._gl.UNSIGNED_SHORT_5_5_5_1;case 10:return this._gl.UNSIGNED_SHORT_5_6_5}return this._gl.UNSIGNED_BYTE}switch(e){case 3:return this._gl.BYTE;case 0:return this._gl.UNSIGNED_BYTE;case 4:return this._gl.SHORT;case 5:return this._gl.UNSIGNED_SHORT;case 6:return this._gl.INT;case 7:return this._gl.UNSIGNED_INT;case 1:return this._gl.FLOAT;case 2:return this._gl.HALF_FLOAT;case 8:return this._gl.UNSIGNED_SHORT_4_4_4_4;case 9:return this._gl.UNSIGNED_SHORT_5_5_5_1;case 10:return this._gl.UNSIGNED_SHORT_5_6_5;case 11:return this._gl.UNSIGNED_INT_2_10_10_10_REV;case 12:return this._gl.UNSIGNED_INT_24_8;case 13:return this._gl.UNSIGNED_INT_10F_11F_11F_REV;case 14:return this._gl.UNSIGNED_INT_5_9_9_9_REV;case 15:return this._gl.FLOAT_32_UNSIGNED_INT_24_8_REV}return this._gl.UNSIGNED_BYTE}_getInternalFormat(e,t=!1){let r=t?this._glSRGBExtensionValues.SRGB8_ALPHA8:this._gl.RGBA;switch(e){case 0:r=this._gl.ALPHA;break;case 1:r=this._gl.LUMINANCE;break;case 2:r=this._gl.LUMINANCE_ALPHA;break;case 6:case 33322:case 36760:r=this._gl.RED;break;case 7:case 33324:case 36761:r=this._gl.RG;break;case 4:case 32852:case 36762:r=t?this._glSRGBExtensionValues.SRGB:this._gl.RGB;break;case 5:case 32859:case 36763:r=t?this._glSRGBExtensionValues.SRGB8_ALPHA8:this._gl.RGBA;break}if(this._webGLVersion>1)switch(e){case 8:r=this._gl.RED_INTEGER;break;case 9:r=this._gl.RG_INTEGER;break;case 10:r=this._gl.RGB_INTEGER;break;case 11:r=this._gl.RGBA_INTEGER;break}return r}_getRGBABufferInternalSizedFormat(e,t,r=!1){if(this._webGLVersion===1){if(t!==void 0)switch(t){case 0:return this._gl.ALPHA;case 1:return this._gl.LUMINANCE;case 2:return this._gl.LUMINANCE_ALPHA;case 4:return r?this._glSRGBExtensionValues.SRGB:this._gl.RGB}return this._gl.RGBA}switch(e){case 3:switch(t){case 6:return this._gl.R8_SNORM;case 7:return this._gl.RG8_SNORM;case 4:return this._gl.RGB8_SNORM;case 8:return this._gl.R8I;case 9:return this._gl.RG8I;case 10:return this._gl.RGB8I;case 11:return this._gl.RGBA8I;default:return this._gl.RGBA8_SNORM}case 0:switch(t){case 6:return this._gl.R8;case 7:return this._gl.RG8;case 4:return r?this._glSRGBExtensionValues.SRGB8:this._gl.RGB8;case 5:return r?this._glSRGBExtensionValues.SRGB8_ALPHA8:this._gl.RGBA8;case 8:return this._gl.R8UI;case 9:return this._gl.RG8UI;case 10:return this._gl.RGB8UI;case 11:return this._gl.RGBA8UI;case 0:return this._gl.ALPHA;case 1:return this._gl.LUMINANCE;case 2:return this._gl.LUMINANCE_ALPHA;default:return this._gl.RGBA8}case 4:switch(t){case 8:return this._gl.R16I;case 36760:return this._gl.R16_SNORM_EXT;case 36761:return this._gl.RG16_SNORM_EXT;case 36762:return this._gl.RGB16_SNORM_EXT;case 36763:return this._gl.RGBA16_SNORM_EXT;case 9:return this._gl.RG16I;case 10:return this._gl.RGB16I;case 11:return this._gl.RGBA16I;default:return this._gl.RGBA16I}case 5:switch(t){case 8:return this._gl.R16UI;case 33322:return this._gl.R16_EXT;case 33324:return this._gl.RG16_EXT;case 32852:return this._gl.RGB16_EXT;case 32859:return this._gl.RGBA16_EXT;case 9:return this._gl.RG16UI;case 10:return this._gl.RGB16UI;case 11:return this._gl.RGBA16UI;default:return this._gl.RGBA16UI}case 6:switch(t){case 8:return this._gl.R32I;case 9:return this._gl.RG32I;case 10:return this._gl.RGB32I;case 11:return this._gl.RGBA32I;default:return this._gl.RGBA32I}case 7:switch(t){case 8:return this._gl.R32UI;case 9:return this._gl.RG32UI;case 10:return this._gl.RGB32UI;case 11:return this._gl.RGBA32UI;default:return this._gl.RGBA32UI}case 1:switch(t){case 6:return this._gl.R32F;case 7:return this._gl.RG32F;case 4:return this._gl.RGB32F;case 5:return this._gl.RGBA32F;default:return this._gl.RGBA32F}case 2:switch(t){case 6:return this._gl.R16F;case 7:return this._gl.RG16F;case 4:return this._gl.RGB16F;case 5:return this._gl.RGBA16F;default:return this._gl.RGBA16F}case 10:return this._gl.RGB565;case 13:return this._gl.R11F_G11F_B10F;case 14:return this._gl.RGB9_E5;case 8:return this._gl.RGBA4;case 9:return this._gl.RGB5_A1;case 11:switch(t){case 5:return this._gl.RGB10_A2;case 11:return this._gl.RGB10_A2UI;default:return this._gl.RGB10_A2}}return r?this._glSRGBExtensionValues.SRGB8_ALPHA8:this._gl.RGBA8}readPixels(e,t,r,a,i=!0,s=!0,o=null){let l=i?4:3,c=i?this._gl.RGBA:this._gl.RGB,h=r*a*l;if(!o)o=new Uint8Array(h);else if(o.length<h)return X.Error(`Data buffer is too small to store the read pixels (${o.length} should be more than ${h})`),Promise.resolve(o);return s&&this.flushFramebuffer(),this._gl.readPixels(e,t,r,a,c,this._gl.UNSIGNED_BYTE,o),Promise.resolve(o)}static get IsSupportedAsync(){return Promise.resolve(this.isSupported())}static get IsSupported(){return this.isSupported()}static isSupported(){if(this._HasMajorPerformanceCaveat!==null)return!this._HasMajorPerformanceCaveat;if(this._IsSupported===null)try{let e=j._CreateCanvas(1,1),t=e.getContext("webgl")||e.getContext("experimental-webgl");this._IsSupported=t!=null&&!!globalThis.WebGLRenderingContext}catch{this._IsSupported=!1}return this._IsSupported}static get HasMajorPerformanceCaveat(){if(this._HasMajorPerformanceCaveat===null)try{let e=j._CreateCanvas(1,1),t=e.getContext("webgl",{failIfMajorPerformanceCaveat:!0})||e.getContext("experimental-webgl",{failIfMajorPerformanceCaveat:!0});this._HasMajorPerformanceCaveat=!t}catch{this._HasMajorPerformanceCaveat=!1}return this._HasMajorPerformanceCaveat}};le._TempClearColorUint32=new Uint32Array(4);le._TempClearColorInt32=new Int32Array(4);le._TempClearColorFloat32=new Float32Array(4);le.ExceptionList=[{key:"Chrome/63.0",capture:"63\\.0\\.3239\\.(\\d+)",captureConstraint:108,targets:["uniformBuffer"]},{key:"Firefox/58",capture:null,captureConstraint:null,targets:["uniformBuffer"]},{key:"Firefox/59",capture:null,captureConstraint:null,targets:["uniformBuffer"]},{key:"Chrome/72.+?Mobile",capture:null,captureConstraint:null,targets:["vao"]},{key:"Chrome/73.+?Mobile",capture:null,captureConstraint:null,targets:["vao"]},{key:"Chrome/74.+?Mobile",capture:null,captureConstraint:null,targets:["vao"]},{key:"Mac OS.+Chrome/71",capture:null,captureConstraint:null,targets:["vao"]},{key:"Mac OS.+Chrome/72",capture:null,captureConstraint:null,targets:["vao"]},{key:"Mac OS.+Chrome",capture:null,captureConstraint:null,targets:["uniformBuffer"]},{key:"Chrome/12\\d\\..+?Mobile",capture:null,captureConstraint:null,targets:["uniformBuffer"]},{key:".*AppleWebKit.*(15.4).*Safari",capture:null,captureConstraint:null,targets:["antialias","maxMSAASamples"]},{key:".*(15.4).*AppleWebKit.*Safari",capture:null,captureConstraint:null,targets:["antialias","maxMSAASamples"]}];le._ConcatenateShader=Qn;le._IsSupported=null;le._HasMajorPerformanceCaveat=null});var vn,Zl=k(()=>{mn();vn=class n{get min(){return this._min}get max(){return this._max}get average(){return this._average}get lastSecAverage(){return this._lastSecAverage}get current(){return this._current}get total(){return this._totalAccumulated}get count(){return this._totalValueCount}constructor(){this._startMonitoringTime=0,this._min=0,this._max=0,this._hasResult=!1,this._hasCurrentValue=!1,this._average=0,this._lastSecAverage=0,this._current=0,this._totalValueCount=0,this._totalAccumulated=0,this._lastSecAccumulated=0,this._lastSecTime=0,this._lastSecValueCount=0}fetchNewFrame(){this._totalValueCount++,this._current=0,this._hasCurrentValue=n.Enabled,this._lastSecValueCount++}addCount(e,t){n.Enabled&&(this._current+=e,this._hasCurrentValue=!0,t&&this._fetchResult())}beginMonitoring(){n.Enabled&&(this._startMonitoringTime=Gt.Now)}endMonitoring(e=!0){if(!n.Enabled)return;e&&this.fetchNewFrame();let t=Gt.Now;this._current=t-this._startMonitoringTime,this._hasCurrentValue=!0,e&&this._fetchResult()}endFrame(){this._fetchResult()}_fetchResult(){if(!this._hasCurrentValue)return;this._totalAccumulated+=this._current,this._lastSecAccumulated+=this._current,this._hasResult?(this._min=Math.min(this._min,this._current),this._max=Math.max(this._max,this._current)):(this._min=this._current,this._max=this._current,this._hasResult=!0),this._average=this._totalAccumulated/this._totalValueCount;let e=Gt.Now;e-this._lastSecTime>1e3&&(this._lastSecAverage=this._lastSecAccumulated/this._lastSecValueCount,this._lastSecTime=e,this._lastSecAccumulated=0,this._lastSecValueCount=0)}};vn.Enabled=!0});function wa(){oc||(oc=!0,le.prototype.updateDynamicIndexBuffer=function(n,e,t=0){this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER]=null,this.bindIndexBuffer(n);let r;n.is32Bits?r=e instanceof Uint32Array?e:new Uint32Array(e):r=e instanceof Uint16Array?e:new Uint16Array(e),this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER,r,this._gl.DYNAMIC_DRAW),this._resetIndexBufferBinding()},le.prototype.updateDynamicVertexBuffer=function(n,e,t,r){this.bindArrayBuffer(n),t===void 0&&(t=0);let a=e.byteLength||e.length;r===void 0||r>=a&&t===0?e instanceof Array?this._gl.bufferSubData(this._gl.ARRAY_BUFFER,t,new Float32Array(e)):this._gl.bufferSubData(this._gl.ARRAY_BUFFER,t,e):e instanceof Array?this._gl.bufferSubData(this._gl.ARRAY_BUFFER,t,new Float32Array(e).subarray(0,r/4)):(ArrayBuffer.isView(e)?e=new Uint8Array(e.buffer,e.byteOffset,r):e=new Uint8Array(e,0,r),this._gl.bufferSubData(this._gl.ARRAY_BUFFER,t,e)),this._resetVertexBufferBinding()})}var oc,Ra=k(()=>{vt();oc=!1});var gc,jr,QT,it,yn=k(()=>{gc=.45454545454545453,jr=2.2,QT=(1+Math.sqrt(5))/2,it=.001});function Sa(n,e){let t=[];for(let r=0;r<n;++r)t.push(e());return t}function cr(n,e){return Sa(n,e)}var Qi=k(()=>{});function Fe(n,e,t=1401298e-51){return Math.abs(n-e)<=t}function Ye(n,e){return n===e?n:Math.random()*(e-n)+n}function Zr(n,e,t){return n+(e-n)*t}function ye(n,e=0,t=1){return Math.min(t,Math.max(e,n))}function mc(n){return n-=Math.PI*2*Math.floor((n+Math.PI)/(Math.PI*2)),n}function kt(n){let e=n.toString(16);return n<=15?("0"+e).toUpperCase():e.toUpperCase()}function vc(n){if(Math.log2)return Math.floor(Math.log2(n));if(n<0)return NaN;if(n===0)return-1/0;let e=0;if(n<1){for(;n<1;)e++,n=n*2;e=-e}else if(n>1)for(;n>1;)e++,n=Math.floor(n/2);return e}var Ar=k(()=>{});function yc(n,e,t,r=0){let a=n.asArray(),i=e.asArray(),s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],f=a[5],_=a[6],g=a[7],d=a[8],m=a[9],v=a[10],T=a[11],b=a[12],C=a[13],A=a[14],x=a[15],R=i[0],E=i[1],G=i[2],I=i[3],F=i[4],N=i[5],H=i[6],q=i[7],B=i[8],$=i[9],se=i[10],ve=i[11],Ee=i[12],Se=i[13],ze=i[14],De=i[15];t[r]=s*R+o*F+l*B+c*Ee,t[r+1]=s*E+o*N+l*$+c*Se,t[r+2]=s*G+o*H+l*se+c*ze,t[r+3]=s*I+o*q+l*ve+c*De,t[r+4]=h*R+f*F+_*B+g*Ee,t[r+5]=h*E+f*N+_*$+g*Se,t[r+6]=h*G+f*H+_*se+g*ze,t[r+7]=h*I+f*q+_*ve+g*De,t[r+8]=d*R+m*F+v*B+T*Ee,t[r+9]=d*E+m*N+v*$+T*Se,t[r+10]=d*G+m*H+v*se+T*ze,t[r+11]=d*I+m*q+v*ve+T*De,t[r+12]=b*R+C*F+A*B+x*Ee,t[r+13]=b*E+C*N+A*$+x*Se,t[r+14]=b*G+C*H+A*se+x*ze,t[r+15]=b*I+C*q+A*ve+x*De}function xc(n,e,t=0){let r=n.asArray();e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15]}function Tc(n,e){let t=n.asArray(),r=t[0],a=t[1],i=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],_=t[9],g=t[10],d=t[11],m=t[12],v=t[13],T=t[14],b=t[15],C=g*b-T*d,A=_*b-v*d,x=_*T-v*g,R=f*b-m*d,E=f*T-g*m,G=f*v-m*_,I=+(l*C-c*A+h*x),F=-(o*C-c*R+h*E),N=+(o*A-l*R+h*G),H=-(o*x-l*E+c*G),q=r*I+a*F+i*N+s*H;if(q===0)return!1;let B=1/q,$=c*b-T*h,se=l*b-v*h,ve=l*T-v*c,Ee=o*b-m*h,Se=o*T-m*c,ze=o*v-m*l,De=c*d-g*h,Ie=l*d-_*h,st=l*g-_*c,Be=o*d-f*h,D=o*g-f*c,Z=o*_-f*l,ie=-(a*C-i*A+s*x),be=+(r*C-i*R+s*E),Me=-(r*A-a*R+s*G),fe=+(r*x-a*E+i*G),S=+(a*$-i*se+s*ve),U=-(r*$-i*Ee+s*Se),re=+(r*se-a*Ee+s*ze),de=-(r*ve-a*Se+i*ze),ue=-(a*De-i*Ie+s*st),Ce=+(r*De-i*Be+s*D),Qe=-(r*Ie-a*Be+s*Z),ke=+(r*st-a*D+i*Z);return e[0]=I*B,e[1]=ie*B,e[2]=S*B,e[3]=ue*B,e[4]=F*B,e[5]=be*B,e[6]=U*B,e[7]=Ce*B,e[8]=N*B,e[9]=Me*B,e[10]=re*B,e[11]=Qe*B,e[12]=H*B,e[13]=fe*B,e[14]=de*B,e[15]=ke*B,!0}var xn,bc=k(()=>{xn=class{};xn._UpdateFlagSeed=0});function Qr(n,e){wc[n]=e}function $r(n){return wc[n]}var wc,Tn=k(()=>{wc={}});var yt,Mt,O,Jt,bt,Ge,Y,ge,Sr,Nt=k(()=>{yn();Qi();Hi();Rr();Ar();bc();yt=n=>parseInt(n.toString().replace(/\W/g,"")),Mt=class n{constructor(e=0,t=0){this.x=e,this.y=t}toString(){return`{X: ${this.x} Y: ${this.y}}`}getClassName(){return"Vector2"}getHashCode(){let e=yt(this.x),t=yt(this.y),r=e;return r=r*397^t,r}toArray(e,t=0){return e[t]=this.x,e[t+1]=this.y,this}fromArray(e,t=0){return n.FromArrayToRef(e,t,this),this}asArray(){return[this.x,this.y]}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyFromFloats(e,t){return this.x=e,this.y=t,this}set(e,t){return this.copyFromFloats(e,t)}setAll(e){return this.copyFromFloats(e,e)}add(e){return new n(this.x+e.x,this.y+e.y)}addToRef(e,t){return t.x=this.x+e.x,t.y=this.y+e.y,t}addInPlace(e){return this.x+=e.x,this.y+=e.y,this}addInPlaceFromFloats(e,t){return this.x+=e,this.y+=t,this}addVector3(e){return new n(this.x+e.x,this.y+e.y)}subtract(e){return new n(this.x-e.x,this.y-e.y)}subtractToRef(e,t){return t.x=this.x-e.x,t.y=this.y-e.y,t}subtractInPlace(e){return this.x-=e.x,this.y-=e.y,this}multiplyInPlace(e){return this.x*=e.x,this.y*=e.y,this}multiply(e){return new n(this.x*e.x,this.y*e.y)}multiplyToRef(e,t){return t.x=this.x*e.x,t.y=this.y*e.y,t}multiplyByFloats(e,t){return new n(this.x*e,this.y*t)}divide(e){return new n(this.x/e.x,this.y/e.y)}divideToRef(e,t){return t.x=this.x/e.x,t.y=this.y/e.y,t}divideInPlace(e){return this.x=this.x/e.x,this.y=this.y/e.y,this}minimizeInPlace(e){return this.minimizeInPlaceFromFloats(e.x,e.y)}maximizeInPlace(e){return this.maximizeInPlaceFromFloats(e.x,e.y)}minimizeInPlaceFromFloats(e,t){return this.x=Math.min(e,this.x),this.y=Math.min(t,this.y),this}maximizeInPlaceFromFloats(e,t){return this.x=Math.max(e,this.x),this.y=Math.max(t,this.y),this}subtractFromFloats(e,t){return new n(this.x-e,this.y-t)}subtractFromFloatsToRef(e,t,r){return r.x=this.x-e,r.y=this.y-t,r}negate(){return new n(-this.x,-this.y)}negateInPlace(){return this.x*=-1,this.y*=-1,this}negateToRef(e){return e.x=-this.x,e.y=-this.y,e}scaleInPlace(e){return this.x*=e,this.y*=e,this}scale(e){return new n(this.x*e,this.y*e)}scaleToRef(e,t){return t.x=this.x*e,t.y=this.y*e,t}scaleAndAddToRef(e,t){return t.x+=this.x*e,t.y+=this.y*e,t}equals(e){return e&&this.x===e.x&&this.y===e.y}equalsWithEpsilon(e,t=it){return e&&Fe(this.x,e.x,t)&&Fe(this.y,e.y,t)}equalsToFloats(e,t){return this.x===e&&this.y===t}floor(){return new n(Math.floor(this.x),Math.floor(this.y))}floorToRef(e){return e.x=Math.floor(this.x),e.y=Math.floor(this.y),e}fract(){return new n(this.x-Math.floor(this.x),this.y-Math.floor(this.y))}fractToRef(e){return e.x=this.x-Math.floor(this.x),e.y=this.y-Math.floor(this.y),e}rotate(e){return this.rotateToRef(e,new n)}rotateToRef(e,t){let r=Math.cos(e),a=Math.sin(e);return t.x=r*this.x-a*this.y,t.y=a*this.x+r*this.y,t}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}lengthSquared(){return this.x*this.x+this.y*this.y}normalize(){return this.normalizeFromLength(this.length())}normalizeFromLength(e){return e===0||e===1?this:this.scaleInPlace(1/e)}normalizeToNew(){let e=new n;return this.normalizeToRef(e),e}normalizeToRef(e){let t=this.length();return t===0||t===1?(e.x=this.x,e.y=this.y,e):this.scaleToRef(1/t,e)}clone(){return new n(this.x,this.y)}dot(e){return this.x*e.x+this.y*e.y}static Zero(){return new n(0,0)}static One(){return new n(1,1)}static Random(e=0,t=1){return new n(Ye(e,t),Ye(e,t))}static RandomToRef(e=0,t=1,r){return r.copyFromFloats(Ye(e,t),Ye(e,t))}static get ZeroReadOnly(){return n._ZeroReadOnly}static FromArray(e,t=0){return new n(e[t],e[t+1])}static FromArrayToRef(e,t,r){return r.x=e[t],r.y=e[t+1],r}static FromFloatsToRef(e,t,r){return r.copyFromFloats(e,t),r}static CatmullRom(e,t,r,a,i){let s=i*i,o=i*s,l=.5*(2*t.x+(-e.x+r.x)*i+(2*e.x-5*t.x+4*r.x-a.x)*s+(-e.x+3*t.x-3*r.x+a.x)*o),c=.5*(2*t.y+(-e.y+r.y)*i+(2*e.y-5*t.y+4*r.y-a.y)*s+(-e.y+3*t.y-3*r.y+a.y)*o);return new n(l,c)}static ClampToRef(e,t,r,a){return a.x=ye(e.x,t.x,r.x),a.y=ye(e.y,t.y,r.y),a}static Clamp(e,t,r){let a=ye(e.x,t.x,r.x),i=ye(e.y,t.y,r.y);return new n(a,i)}static Hermite(e,t,r,a,i){let s=i*i,o=i*s,l=2*o-3*s+1,c=-2*o+3*s,h=o-2*s+i,f=o-s,_=e.x*l+r.x*c+t.x*h+a.x*f,g=e.y*l+r.y*c+t.y*h+a.y*f;return new n(_,g)}static Hermite1stDerivative(e,t,r,a,i){return this.Hermite1stDerivativeToRef(e,t,r,a,i,new n)}static Hermite1stDerivativeToRef(e,t,r,a,i,s){let o=i*i;return s.x=(o-i)*6*e.x+(3*o-4*i+1)*t.x+(-o+i)*6*r.x+(3*o-2*i)*a.x,s.y=(o-i)*6*e.y+(3*o-4*i+1)*t.y+(-o+i)*6*r.y+(3*o-2*i)*a.y,s}static Lerp(e,t,r){return n.LerpToRef(e,t,r,new n)}static LerpToRef(e,t,r,a){return a.x=e.x+(t.x-e.x)*r,a.y=e.y+(t.y-e.y)*r,a}static Dot(e,t){return e.x*t.x+e.y*t.y}static Normalize(e){return n.NormalizeToRef(e,new n)}static NormalizeToRef(e,t){return e.normalizeToRef(t),t}static Minimize(e,t){let r=e.x<t.x?e.x:t.x,a=e.y<t.y?e.y:t.y;return new n(r,a)}static Maximize(e,t){let r=e.x>t.x?e.x:t.x,a=e.y>t.y?e.y:t.y;return new n(r,a)}static Transform(e,t){return n.TransformToRef(e,t,new n)}static TransformToRef(e,t,r){let a=t.m,i=e.x*a[0]+e.y*a[4]+a[12],s=e.x*a[1]+e.y*a[5]+a[13];return r.x=i,r.y=s,r}static PointInTriangle(e,t,r,a){let i=.5*(-r.y*a.x+t.y*(-r.x+a.x)+t.x*(r.y-a.y)+r.x*a.y),s=i<0?-1:1,o=(t.y*a.x-t.x*a.y+(a.y-t.y)*e.x+(t.x-a.x)*e.y)*s,l=(t.x*r.y-t.y*r.x+(t.y-r.y)*e.x+(r.x-t.x)*e.y)*s;return o>0&&l>0&&o+l<2*i*s}static Distance(e,t){return Math.sqrt(n.DistanceSquared(e,t))}static DistanceSquared(e,t){let r=e.x-t.x,a=e.y-t.y;return r*r+a*a}static Center(e,t){return n.CenterToRef(e,t,new n)}static CenterToRef(e,t,r){return r.copyFromFloats((e.x+t.x)/2,(e.y+t.y)/2)}static DistanceOfPointFromSegment(e,t,r){let a=n.DistanceSquared(t,r);if(a===0)return n.Distance(e,t);let i=r.subtract(t),s=Math.max(0,Math.min(1,n.Dot(e.subtract(t),i)/a)),o=t.add(i.multiplyByFloats(s,s));return n.Distance(e,o)}};Mt._V8PerformanceHack=new Mt(.5,.5);Mt._ZeroReadOnly=Mt.Zero();O=class n{get x(){return this._x}set x(e){this._x=e,this._isDirty=!0}get y(){return this._y}set y(e){this._y=e,this._isDirty=!0}get z(){return this._z}set z(e){this._z=e,this._isDirty=!0}constructor(e=0,t=0,r=0){this._isDirty=!0,this._x=e,this._y=t,this._z=r}toString(){return`{X: ${this._x} Y: ${this._y} Z: ${this._z}}`}getClassName(){return"Vector3"}getHashCode(){let e=yt(this._x),t=yt(this._y),r=yt(this._z),a=e;return a=a*397^t,a=a*397^r,a}asArray(){return[this._x,this._y,this._z]}toArray(e,t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,this}fromArray(e,t=0){return n.FromArrayToRef(e,t,this),this}toQuaternion(){return bt.RotationYawPitchRoll(this._y,this._x,this._z)}addInPlace(e){return this._x+=e._x,this._y+=e._y,this._z+=e._z,this._isDirty=!0,this}addInPlaceFromFloats(e,t,r){return this._x+=e,this._y+=t,this._z+=r,this._isDirty=!0,this}add(e){return new n(this._x+e._x,this._y+e._y,this._z+e._z)}addToRef(e,t){return t._x=this._x+e._x,t._y=this._y+e._y,t._z=this._z+e._z,t._isDirty=!0,t}subtractInPlace(e){return this._x-=e._x,this._y-=e._y,this._z-=e._z,this._isDirty=!0,this}subtract(e){return new n(this._x-e._x,this._y-e._y,this._z-e._z)}subtractToRef(e,t){return this.subtractFromFloatsToRef(e._x,e._y,e._z,t)}subtractFromFloats(e,t,r){return new n(this._x-e,this._y-t,this._z-r)}subtractFromFloatsToRef(e,t,r,a){return a._x=this._x-e,a._y=this._y-t,a._z=this._z-r,a._isDirty=!0,a}negate(){return new n(-this._x,-this._y,-this._z)}negateInPlace(){return this._x*=-1,this._y*=-1,this._z*=-1,this._isDirty=!0,this}negateToRef(e){return e._x=this._x*-1,e._y=this._y*-1,e._z=this._z*-1,e._isDirty=!0,e}scaleInPlace(e){return this._x*=e,this._y*=e,this._z*=e,this._isDirty=!0,this}scale(e){return new n(this._x*e,this._y*e,this._z*e)}scaleToRef(e,t){return t._x=this._x*e,t._y=this._y*e,t._z=this._z*e,t._isDirty=!0,t}getNormalToRef(e){let t=this.length(),r=Math.acos(this._y/t),a=Math.atan2(this._z,this._x);r>Math.PI/2?r-=Math.PI/2:r+=Math.PI/2;let i=t*Math.sin(r)*Math.cos(a),s=t*Math.cos(r),o=t*Math.sin(r)*Math.sin(a);return e.set(i,s,o),e}applyRotationQuaternionToRef(e,t){let r=this._x,a=this._y,i=this._z,s=e._x,o=e._y,l=e._z,c=e._w,h=2*(o*i-l*a),f=2*(l*r-s*i),_=2*(s*a-o*r);return t._x=r+c*h+o*_-l*f,t._y=a+c*f+l*h-s*_,t._z=i+c*_+s*f-o*h,t._isDirty=!0,t}applyRotationQuaternionInPlace(e){return this.applyRotationQuaternionToRef(e,this)}applyRotationQuaternion(e){return this.applyRotationQuaternionToRef(e,new n)}scaleAndAddToRef(e,t){return t._x+=this._x*e,t._y+=this._y*e,t._z+=this._z*e,t._isDirty=!0,t}projectOnPlane(e,t){return this.projectOnPlaneToRef(e,t,new n)}projectOnPlaneToRef(e,t,r){let a=e.normal,i=e.d,s=Y.Vector3[0];this.subtractToRef(t,s),s.normalize();let o=n.Dot(s,a);if(Math.abs(o)<1e-10)r.setAll(1/0);else{let l=-(n.Dot(t,a)+i)/o,c=s.scaleInPlace(l);t.addToRef(c,r)}return r}equals(e){return e&&this._x===e._x&&this._y===e._y&&this._z===e._z}equalsWithEpsilon(e,t=it){return e&&Fe(this._x,e._x,t)&&Fe(this._y,e._y,t)&&Fe(this._z,e._z,t)}equalsToFloats(e,t,r){return this._x===e&&this._y===t&&this._z===r}multiplyInPlace(e){return this._x*=e._x,this._y*=e._y,this._z*=e._z,this._isDirty=!0,this}multiply(e){return this.multiplyByFloats(e._x,e._y,e._z)}multiplyToRef(e,t){return t._x=this._x*e._x,t._y=this._y*e._y,t._z=this._z*e._z,t._isDirty=!0,t}multiplyByFloats(e,t,r){return new n(this._x*e,this._y*t,this._z*r)}divide(e){return new n(this._x/e._x,this._y/e._y,this._z/e._z)}divideToRef(e,t){return t._x=this._x/e._x,t._y=this._y/e._y,t._z=this._z/e._z,t._isDirty=!0,t}divideInPlace(e){return this._x=this._x/e._x,this._y=this._y/e._y,this._z=this._z/e._z,this._isDirty=!0,this}minimizeInPlace(e){return this.minimizeInPlaceFromFloats(e._x,e._y,e._z)}maximizeInPlace(e){return this.maximizeInPlaceFromFloats(e._x,e._y,e._z)}minimizeInPlaceFromFloats(e,t,r){return e<this._x&&(this.x=e),t<this._y&&(this.y=t),r<this._z&&(this.z=r),this}maximizeInPlaceFromFloats(e,t,r){return e>this._x&&(this.x=e),t>this._y&&(this.y=t),r>this._z&&(this.z=r),this}isNonUniformWithinEpsilon(e){let t=Math.abs(this._x),r=Math.abs(this._y);if(!Fe(t,r,e))return!0;let a=Math.abs(this._z);return!Fe(t,a,e)||!Fe(r,a,e)}get isNonUniform(){let e=Math.abs(this._x),t=Math.abs(this._y);if(e!==t)return!0;let r=Math.abs(this._z);return e!==r}floorToRef(e){return e._x=Math.floor(this._x),e._y=Math.floor(this._y),e._z=Math.floor(this._z),e._isDirty=!0,e}floor(){return new n(Math.floor(this._x),Math.floor(this._y),Math.floor(this._z))}fractToRef(e){return e._x=this._x-Math.floor(this._x),e._y=this._y-Math.floor(this._y),e._z=this._z-Math.floor(this._z),e._isDirty=!0,e}fract(){return new n(this._x-Math.floor(this._x),this._y-Math.floor(this._y),this._z-Math.floor(this._z))}length(){return Math.sqrt(this.lengthSquared())}lengthSquared(){return this._x*this._x+this._y*this._y+this._z*this._z}get hasAZeroComponent(){return this._x*this._y*this._z===0}normalize(){return this.normalizeFromLength(this.length())}reorderInPlace(e){if(e=e.toLowerCase(),e==="xyz")return this;let t=Y.Vector3[0].copyFrom(this);return this.x=t[e[0]],this.y=t[e[1]],this.z=t[e[2]],this}rotateByQuaternionToRef(e,t){return e.toRotationMatrix(Y.Matrix[0]),n.TransformCoordinatesToRef(this,Y.Matrix[0],t),t}rotateByQuaternionAroundPointToRef(e,t,r){return this.subtractToRef(t,Y.Vector3[0]),Y.Vector3[0].rotateByQuaternionToRef(e,Y.Vector3[0]),t.addToRef(Y.Vector3[0],r),r}cross(e){return n.CrossToRef(this,e,new n)}normalizeFromLength(e){return e===0||e===1?this:this.scaleInPlace(1/e)}normalizeToNew(){return this.normalizeToRef(new n)}normalizeToRef(e){let t=this.length();return t===0||t===1?(e._x=this._x,e._y=this._y,e._z=this._z,e._isDirty=!0,e):this.scaleToRef(1/t,e)}clone(){return new n(this._x,this._y,this._z)}copyFrom(e){return this.copyFromFloats(e._x,e._y,e._z)}copyFromFloats(e,t,r){return this._x=e,this._y=t,this._z=r,this._isDirty=!0,this}set(e,t,r){return this.copyFromFloats(e,t,r)}setAll(e){return this._x=this._y=this._z=e,this._isDirty=!0,this}static GetClipFactor(e,t,r,a){let i=n.Dot(e,r),s=n.Dot(t,r);return(i-a)/(i-s)}static GetAngleBetweenVectors(e,t,r){let a=e.normalizeToRef(Y.Vector3[1]),i=t.normalizeToRef(Y.Vector3[2]),s=n.Dot(a,i);s=ye(s,-1,1);let o=Math.acos(s),l=Y.Vector3[3];return n.CrossToRef(a,i,l),n.Dot(l,r)>0?isNaN(o)?0:o:isNaN(o)?-Math.PI:-Math.acos(s)}static GetAngleBetweenVectorsOnPlane(e,t,r){Y.Vector3[0].copyFrom(e);let a=Y.Vector3[0];Y.Vector3[1].copyFrom(t);let i=Y.Vector3[1];Y.Vector3[2].copyFrom(r);let s=Y.Vector3[2],o=Y.Vector3[3],l=Y.Vector3[4];a.normalize(),i.normalize(),s.normalize(),n.CrossToRef(s,a,o),n.CrossToRef(o,s,l);let c=Math.atan2(n.Dot(i,o),n.Dot(i,l));return mc(c)}static PitchYawRollToMoveBetweenPointsToRef(e,t,r){let a=ge.Vector3[0];return t.subtractToRef(e,a),r._y=Math.atan2(a.x,a.z)||0,r._x=Math.atan2(Math.sqrt(a.x**2+a.z**2),a.y)||0,r._z=0,r._isDirty=!0,r}static PitchYawRollToMoveBetweenPoints(e,t){let r=n.Zero();return n.PitchYawRollToMoveBetweenPointsToRef(e,t,r)}static SlerpToRef(e,t,r,a){r=ye(r,0,1);let i=Y.Vector3[0],s=Y.Vector3[1];i.copyFrom(e);let o=i.length();i.normalizeFromLength(o),s.copyFrom(t);let l=s.length();s.normalizeFromLength(l);let c=n.Dot(i,s),h,f;if(c<=-1+it){if(r>=1)return a.copyFrom(t),a;let _=Y.Vector3[2];n.CrossToRef(i,s,_);let g=_.length(),d=Math.atan2(g,c);g>0?_.scaleInPlace(1/g):(n.CrossToRef(i,Math.abs(i.x)<.9?n.RightReadOnly:n.UpReadOnly,_),_.normalize()),n.CrossToRef(_,i,s),s.normalize(),h=Math.cos(r*d),f=Math.sin(r*d)}else if(c<1-it){let _=Math.acos(c),g=1/Math.sin(_);h=Math.sin((1-r)*_)*g,f=Math.sin(r*_)*g}else h=1-r,f=r;return i.scaleInPlace(h),s.scaleInPlace(f),a.copyFrom(i).addInPlace(s),a.scaleInPlace(Zr(o,l,r)),a}static SmoothToRef(e,t,r,a,i){return n.SlerpToRef(e,t,a===0?1:r/a,i),i}static FromArray(e,t=0){return new n(e[t],e[t+1],e[t+2])}static FromFloatArray(e,t){return n.FromArray(e,t)}static FromArrayToRef(e,t,r){return r._x=e[t],r._y=e[t+1],r._z=e[t+2],r._isDirty=!0,r}static FromFloatArrayToRef(e,t,r){return n.FromArrayToRef(e,t,r)}static FromFloatsToRef(e,t,r,a){return a.copyFromFloats(e,t,r),a}static Zero(){return new n(0,0,0)}static One(){return new n(1,1,1)}static Up(){return new n(0,1,0)}static get UpReadOnly(){return n._UpReadOnly}static get DownReadOnly(){return n._DownReadOnly}static get RightReadOnly(){return n._RightReadOnly}static get LeftReadOnly(){return n._LeftReadOnly}static get LeftHandedForwardReadOnly(){return n._LeftHandedForwardReadOnly}static get RightHandedForwardReadOnly(){return n._RightHandedForwardReadOnly}static get LeftHandedBackwardReadOnly(){return n._LeftHandedBackwardReadOnly}static get RightHandedBackwardReadOnly(){return n._RightHandedBackwardReadOnly}static get ZeroReadOnly(){return n._ZeroReadOnly}static get OneReadOnly(){return n._OneReadOnly}static Down(){return new n(0,-1,0)}static Forward(e=!1){return new n(0,0,e?-1:1)}static Backward(e=!1){return new n(0,0,e?1:-1)}static Right(){return new n(1,0,0)}static Left(){return new n(-1,0,0)}static Random(e=0,t=1){return new n(Ye(e,t),Ye(e,t),Ye(e,t))}static RandomToRef(e=0,t=1,r){return r.copyFromFloats(Ye(e,t),Ye(e,t),Ye(e,t))}static TransformCoordinates(e,t){let r=n.Zero();return n.TransformCoordinatesToRef(e,t,r),r}static TransformCoordinatesToRef(e,t,r){return n.TransformCoordinatesFromFloatsToRef(e._x,e._y,e._z,t,r),r}static TransformCoordinatesFromFloatsToRef(e,t,r,a,i){let s=a.m,o=e*s[0]+t*s[4]+r*s[8]+s[12],l=e*s[1]+t*s[5]+r*s[9]+s[13],c=e*s[2]+t*s[6]+r*s[10]+s[14],h=1/(e*s[3]+t*s[7]+r*s[11]+s[15]);return i._x=o*h,i._y=l*h,i._z=c*h,i._isDirty=!0,i}static TransformNormal(e,t){let r=n.Zero();return n.TransformNormalToRef(e,t,r),r}static TransformNormalToRef(e,t,r){return this.TransformNormalFromFloatsToRef(e._x,e._y,e._z,t,r),r}static TransformNormalFromFloatsToRef(e,t,r,a,i){let s=a.m;return i._x=e*s[0]+t*s[4]+r*s[8],i._y=e*s[1]+t*s[5]+r*s[9],i._z=e*s[2]+t*s[6]+r*s[10],i._isDirty=!0,i}static CatmullRom(e,t,r,a,i){let s=i*i,o=i*s,l=.5*(2*t._x+(-e._x+r._x)*i+(2*e._x-5*t._x+4*r._x-a._x)*s+(-e._x+3*t._x-3*r._x+a._x)*o),c=.5*(2*t._y+(-e._y+r._y)*i+(2*e._y-5*t._y+4*r._y-a._y)*s+(-e._y+3*t._y-3*r._y+a._y)*o),h=.5*(2*t._z+(-e._z+r._z)*i+(2*e._z-5*t._z+4*r._z-a._z)*s+(-e._z+3*t._z-3*r._z+a._z)*o);return new n(l,c,h)}static Clamp(e,t,r){let a=new n;return n.ClampToRef(e,t,r,a),a}static ClampToRef(e,t,r,a){let i=e._x;i=i>r._x?r._x:i,i=i<t._x?t._x:i;let s=e._y;s=s>r._y?r._y:s,s=s<t._y?t._y:s;let o=e._z;return o=o>r._z?r._z:o,o=o<t._z?t._z:o,a.copyFromFloats(i,s,o),a}static CheckExtends(e,t,r){t.minimizeInPlace(e),r.maximizeInPlace(e)}static Hermite(e,t,r,a,i){let s=i*i,o=i*s,l=2*o-3*s+1,c=-2*o+3*s,h=o-2*s+i,f=o-s,_=e._x*l+r._x*c+t._x*h+a._x*f,g=e._y*l+r._y*c+t._y*h+a._y*f,d=e._z*l+r._z*c+t._z*h+a._z*f;return new n(_,g,d)}static Hermite1stDerivative(e,t,r,a,i){let s=new n;return this.Hermite1stDerivativeToRef(e,t,r,a,i,s),s}static Hermite1stDerivativeToRef(e,t,r,a,i,s){let o=i*i;return s._x=(o-i)*6*e._x+(3*o-4*i+1)*t._x+(-o+i)*6*r._x+(3*o-2*i)*a._x,s._y=(o-i)*6*e._y+(3*o-4*i+1)*t._y+(-o+i)*6*r._y+(3*o-2*i)*a._y,s._z=(o-i)*6*e._z+(3*o-4*i+1)*t._z+(-o+i)*6*r._z+(3*o-2*i)*a._z,s._isDirty=!0,s}static Lerp(e,t,r){let a=new n(0,0,0);return n.LerpToRef(e,t,r,a),a}static LerpToRef(e,t,r,a){return a._x=e._x+(t._x-e._x)*r,a._y=e._y+(t._y-e._y)*r,a._z=e._z+(t._z-e._z)*r,a._isDirty=!0,a}static Dot(e,t){return e._x*t._x+e._y*t._y+e._z*t._z}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z}static Cross(e,t){let r=new n;return n.CrossToRef(e,t,r),r}static CrossToRef(e,t,r){let a=e._y*t._z-e._z*t._y,i=e._z*t._x-e._x*t._z,s=e._x*t._y-e._y*t._x;return r.copyFromFloats(a,i,s),r}static Normalize(e){let t=n.Zero();return n.NormalizeToRef(e,t),t}static NormalizeToRef(e,t){return e.normalizeToRef(t),t}static Project(e,t,r,a){let i=new n;return n.ProjectToRef(e,t,r,a,i),i}static ProjectToRef(e,t,r,a,i){let s=a.width,o=a.height,l=a.x,c=a.y,h=Y.Matrix[1],f=Re.LastCreatedEngine?.isNDCHalfZRange,_=f?1:.5,g=f?0:.5;Ge.FromValuesToRef(s/2,0,0,0,0,-o/2,0,0,0,0,_,0,l+s/2,o/2+c,g,1,h);let d=Y.Matrix[0];return t.multiplyToRef(r,d),d.multiplyToRef(h,d),n.TransformCoordinatesToRef(e,d,i),i}static Reflect(e,t){return this.ReflectToRef(e,t,new n)}static ReflectToRef(e,t,r){let a=ge.Vector3[0];return a.copyFrom(t).scaleInPlace(2*n.Dot(e,t)),r.copyFrom(e).subtractInPlace(a)}static UnprojectFromTransform(e,t,r,a,i){return this.Unproject(e,t,r,a,i,Ge.IdentityReadOnly)}static Unproject(e,t,r,a,i,s){let o=new n;return n.UnprojectToRef(e,t,r,a,i,s,o),o}static UnprojectToRef(e,t,r,a,i,s,o){return n.UnprojectFloatsToRef(e._x,e._y,e._z,t,r,a,i,s,o),o}static UnprojectFloatsToRef(e,t,r,a,i,s,o,l,c,h){let f=Y.Matrix[0];s.multiplyToRef(o,f),f.multiplyToRef(l,f),f.invert();let _=Y.Vector3[0];return _.x=e/a*2-1,_.y=-(t/i*2-1),h??Re.LastCreatedEngine?.isNDCHalfZRange?_.z=r:_.z=2*r-1,n.TransformCoordinatesToRef(_,f,c),c}static Minimize(e,t){let r=new n;return r.copyFrom(e),r.minimizeInPlace(t),r}static Maximize(e,t){let r=new n;return r.copyFrom(e),r.maximizeInPlace(t),r}static Distance(e,t){return Math.sqrt(n.DistanceSquared(e,t))}static DistanceSquared(e,t){let r=e._x-t._x,a=e._y-t._y,i=e._z-t._z;return r*r+a*a+i*i}static ProjectOnTriangleToRef(e,t,r,a,i){let s=Y.Vector3[0],o=Y.Vector3[1],l=Y.Vector3[2],c=Y.Vector3[3],h=Y.Vector3[4];r.subtractToRef(t,s),a.subtractToRef(t,o),a.subtractToRef(r,l);let f=s.length(),_=o.length(),g=l.length();if(f<it||_<it||g<it)return i.copyFrom(t),n.Distance(e,t);e.subtractToRef(t,h),n.CrossToRef(s,o,c);let d=c.length();if(d<it)return i.copyFrom(t),n.Distance(e,t);c.normalizeFromLength(d);let m=h.length();if(m<it)return i.copyFrom(t),0;h.normalizeFromLength(m);let v=n.Dot(c,h),T=Y.Vector3[5],b=Y.Vector3[6];T.copyFrom(c).scaleInPlace(-m*v),b.copyFrom(e).addInPlace(T);let C=Y.Vector3[4],A=Y.Vector3[5],x=Y.Vector3[7],R=Y.Vector3[8];C.copyFrom(s).scaleInPlace(1/f),R.copyFrom(o).scaleInPlace(1/_),C.addInPlace(R).scaleInPlace(-1),A.copyFrom(s).scaleInPlace(-1/f),R.copyFrom(l).scaleInPlace(1/g),A.addInPlace(R).scaleInPlace(-1),x.copyFrom(l).scaleInPlace(-1/g),R.copyFrom(o).scaleInPlace(-1/_),x.addInPlace(R).scaleInPlace(-1);let E=Y.Vector3[9],G;E.copyFrom(b).subtractInPlace(t),n.CrossToRef(C,E,R),G=n.Dot(R,c);let I=G;E.copyFrom(b).subtractInPlace(r),n.CrossToRef(A,E,R),G=n.Dot(R,c);let F=G;E.copyFrom(b).subtractInPlace(a),n.CrossToRef(x,E,R),G=n.Dot(R,c);let N=G,H=Y.Vector3[10],q,B;I>0&&F<0?(H.copyFrom(s),q=t,B=r):F>0&&N<0?(H.copyFrom(l),q=r,B=a):(H.copyFrom(o).scaleInPlace(-1),q=a,B=t);let $=Y.Vector3[9],se=Y.Vector3[4];if(q.subtractToRef(b,R),B.subtractToRef(b,$),n.CrossToRef(R,$,se),!(n.Dot(se,c)<0))return i.copyFrom(b),Math.abs(m*v);let Ee=Y.Vector3[5];n.CrossToRef(H,se,Ee),Ee.normalize();let Se=Y.Vector3[9];Se.copyFrom(q).subtractInPlace(b);let ze=Se.length();if(ze<it)return i.copyFrom(q),n.Distance(e,q);Se.normalizeFromLength(ze);let De=n.Dot(Ee,Se),Ie=Y.Vector3[7];Ie.copyFrom(b).addInPlace(Ee.scaleInPlace(ze*De)),R.copyFrom(Ie).subtractInPlace(q),m=H.length(),H.normalizeFromLength(m);let st=n.Dot(R,H)/Math.max(m,it);return st=ye(st,0,1),Ie.copyFrom(q).addInPlace(H.scaleInPlace(st*m)),i.copyFrom(Ie),n.Distance(e,Ie)}static Center(e,t){return n.CenterToRef(e,t,n.Zero())}static CenterToRef(e,t,r){return r.copyFromFloats((e._x+t._x)/2,(e._y+t._y)/2,(e._z+t._z)/2)}static RotationFromAxis(e,t,r){let a=new n;return n.RotationFromAxisToRef(e,t,r,a),a}static RotationFromAxisToRef(e,t,r,a){let i=Y.Quaternion[0];return bt.RotationQuaternionFromAxisToRef(e,t,r,i),i.toEulerAnglesToRef(a),a}};O._V8PerformanceHack=new O(.5,.5,.5);O._UpReadOnly=O.Up();O._DownReadOnly=O.Down();O._LeftHandedForwardReadOnly=O.Forward(!1);O._RightHandedForwardReadOnly=O.Forward(!0);O._LeftHandedBackwardReadOnly=O.Backward(!1);O._RightHandedBackwardReadOnly=O.Backward(!0);O._RightReadOnly=O.Right();O._LeftReadOnly=O.Left();O._ZeroReadOnly=O.Zero();O._OneReadOnly=O.One();Jt=class n{get x(){return this._x}set x(e){this._x=e,this._isDirty=!0}get y(){return this._y}set y(e){this._y=e,this._isDirty=!0}get z(){return this._z}set z(e){this._z=e,this._isDirty=!0}get w(){return this._w}set w(e){this._w=e,this._isDirty=!0}constructor(e=0,t=0,r=0,a=0){this._isDirty=!0,this._x=e,this._y=t,this._z=r,this._w=a}toString(){return`{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`}getClassName(){return"Vector4"}getHashCode(){let e=yt(this._x),t=yt(this._y),r=yt(this._z),a=yt(this._w),i=e;return i=i*397^t,i=i*397^r,i=i*397^a,i}asArray(){return[this._x,this._y,this._z,this._w]}toArray(e,t){return t===void 0&&(t=0),e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,this}fromArray(e,t=0){return n.FromArrayToRef(e,t,this),this}addInPlace(e){return this.x+=e._x,this.y+=e._y,this.z+=e._z,this.w+=e._w,this}addInPlaceFromFloats(e,t,r,a){return this.x+=e,this.y+=t,this.z+=r,this.w+=a,this}add(e){return new n(this._x+e.x,this._y+e.y,this._z+e.z,this._w+e.w)}addToRef(e,t){return t.x=this._x+e.x,t.y=this._y+e.y,t.z=this._z+e.z,t.w=this._w+e.w,t}subtractInPlace(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subtract(e){return new n(this._x-e.x,this._y-e.y,this._z-e.z,this._w-e.w)}subtractToRef(e,t){return t.x=this._x-e.x,t.y=this._y-e.y,t.z=this._z-e.z,t.w=this._w-e.w,t}subtractFromFloats(e,t,r,a){return new n(this._x-e,this._y-t,this._z-r,this._w-a)}subtractFromFloatsToRef(e,t,r,a,i){return i.x=this._x-e,i.y=this._y-t,i.z=this._z-r,i.w=this._w-a,i}negate(){return new n(-this._x,-this._y,-this._z,-this._w)}negateInPlace(){return this.x*=-1,this.y*=-1,this.z*=-1,this.w*=-1,this}negateToRef(e){return e.x=-this._x,e.y=-this._y,e.z=-this._z,e.w=-this._w,e}scaleInPlace(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}scale(e){return new n(this._x*e,this._y*e,this._z*e,this._w*e)}scaleToRef(e,t){return t.x=this._x*e,t.y=this._y*e,t.z=this._z*e,t.w=this._w*e,t}scaleAndAddToRef(e,t){return t.x+=this._x*e,t.y+=this._y*e,t.z+=this._z*e,t.w+=this._w*e,t}equals(e){return e&&this._x===e.x&&this._y===e.y&&this._z===e.z&&this._w===e.w}equalsWithEpsilon(e,t=it){return e&&Fe(this._x,e.x,t)&&Fe(this._y,e.y,t)&&Fe(this._z,e.z,t)&&Fe(this._w,e.w,t)}equalsToFloats(e,t,r,a){return this._x===e&&this._y===t&&this._z===r&&this._w===a}multiplyInPlace(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiply(e){return new n(this._x*e.x,this._y*e.y,this._z*e.z,this._w*e.w)}multiplyToRef(e,t){return t.x=this._x*e.x,t.y=this._y*e.y,t.z=this._z*e.z,t.w=this._w*e.w,t}multiplyByFloats(e,t,r,a){return new n(this._x*e,this._y*t,this._z*r,this._w*a)}divide(e){return new n(this._x/e.x,this._y/e.y,this._z/e.z,this._w/e.w)}divideToRef(e,t){return t.x=this._x/e.x,t.y=this._y/e.y,t.z=this._z/e.z,t.w=this._w/e.w,t}divideInPlace(e){return this.divideToRef(e,this)}minimizeInPlace(e){return e.x<this._x&&(this.x=e.x),e.y<this._y&&(this.y=e.y),e.z<this._z&&(this.z=e.z),e.w<this._w&&(this.w=e.w),this}maximizeInPlace(e){return e.x>this._x&&(this.x=e.x),e.y>this._y&&(this.y=e.y),e.z>this._z&&(this.z=e.z),e.w>this._w&&(this.w=e.w),this}minimizeInPlaceFromFloats(e,t,r,a){return this.x=Math.min(e,this._x),this.y=Math.min(t,this._y),this.z=Math.min(r,this._z),this.w=Math.min(a,this._w),this}maximizeInPlaceFromFloats(e,t,r,a){return this.x=Math.max(e,this._x),this.y=Math.max(t,this._y),this.z=Math.max(r,this._z),this.w=Math.max(a,this._w),this}floorToRef(e){return e.x=Math.floor(this._x),e.y=Math.floor(this._y),e.z=Math.floor(this._z),e.w=Math.floor(this._w),e}floor(){return new n(Math.floor(this._x),Math.floor(this._y),Math.floor(this._z),Math.floor(this._w))}fractToRef(e){return e.x=this._x-Math.floor(this._x),e.y=this._y-Math.floor(this._y),e.z=this._z-Math.floor(this._z),e.w=this._w-Math.floor(this._w),e}fract(){return new n(this._x-Math.floor(this._x),this._y-Math.floor(this._y),this._z-Math.floor(this._z),this._w-Math.floor(this._w))}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}lengthSquared(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}normalize(){return this.normalizeFromLength(this.length())}normalizeFromLength(e){return e===0||e===1?this:this.scaleInPlace(1/e)}normalizeToNew(){return this.normalizeToRef(new n)}normalizeToRef(e){let t=this.length();return t===0||t===1?(e.x=this._x,e.y=this._y,e.z=this._z,e.w=this._w,e):this.scaleToRef(1/t,e)}toVector3(){return new O(this._x,this._y,this._z)}clone(){return new n(this._x,this._y,this._z,this._w)}copyFrom(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}copyFromFloats(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}set(e,t,r,a){return this.copyFromFloats(e,t,r,a)}setAll(e){return this.x=this.y=this.z=this.w=e,this}dot(e){return this._x*e.x+this._y*e.y+this._z*e.z+this._w*e.w}static FromArray(e,t){return t||(t=0),new n(e[t],e[t+1],e[t+2],e[t+3])}static FromArrayToRef(e,t,r){return r.x=e[t],r.y=e[t+1],r.z=e[t+2],r.w=e[t+3],r}static FromFloatArrayToRef(e,t,r){return n.FromArrayToRef(e,t,r),r}static FromFloatsToRef(e,t,r,a,i){return i.x=e,i.y=t,i.z=r,i.w=a,i}static Zero(){return new n(0,0,0,0)}static One(){return new n(1,1,1,1)}static Random(e=0,t=1){return new n(Ye(e,t),Ye(e,t),Ye(e,t),Ye(e,t))}static RandomToRef(e=0,t=1,r){return r.x=Ye(e,t),r.y=Ye(e,t),r.z=Ye(e,t),r.w=Ye(e,t),r}static Clamp(e,t,r){return n.ClampToRef(e,t,r,new n)}static ClampToRef(e,t,r,a){return a.x=ye(e.x,t.x,r.x),a.y=ye(e.y,t.y,r.y),a.z=ye(e.z,t.z,r.z),a.w=ye(e.w,t.w,r.w),a}static CheckExtends(e,t,r){t.minimizeInPlace(e),r.maximizeInPlace(e)}static get ZeroReadOnly(){return n._ZeroReadOnly}static Normalize(e){return n.NormalizeToRef(e,new n)}static NormalizeToRef(e,t){return e.normalizeToRef(t),t}static Minimize(e,t){let r=new n;return r.copyFrom(e),r.minimizeInPlace(t),r}static Maximize(e,t){let r=new n;return r.copyFrom(e),r.maximizeInPlace(t),r}static Distance(e,t){return Math.sqrt(n.DistanceSquared(e,t))}static DistanceSquared(e,t){let r=e.x-t.x,a=e.y-t.y,i=e.z-t.z,s=e.w-t.w;return r*r+a*a+i*i+s*s}static Center(e,t){return n.CenterToRef(e,t,new n)}static CenterToRef(e,t,r){return r.x=(e.x+t.x)/2,r.y=(e.y+t.y)/2,r.z=(e.z+t.z)/2,r.w=(e.w+t.w)/2,r}static TransformCoordinates(e,t){return n.TransformCoordinatesToRef(e,t,new n)}static TransformCoordinatesToRef(e,t,r){return n.TransformCoordinatesFromFloatsToRef(e._x,e._y,e._z,t,r),r}static TransformCoordinatesFromFloatsToRef(e,t,r,a,i){let s=a.m,o=e*s[0]+t*s[4]+r*s[8]+s[12],l=e*s[1]+t*s[5]+r*s[9]+s[13],c=e*s[2]+t*s[6]+r*s[10]+s[14],h=e*s[3]+t*s[7]+r*s[11]+s[15];return i.x=o,i.y=l,i.z=c,i.w=h,i}static TransformNormal(e,t){return n.TransformNormalToRef(e,t,new n)}static TransformNormalToRef(e,t,r){let a=t.m,i=e.x*a[0]+e.y*a[4]+e.z*a[8],s=e.x*a[1]+e.y*a[5]+e.z*a[9],o=e.x*a[2]+e.y*a[6]+e.z*a[10];return r.x=i,r.y=s,r.z=o,r.w=e.w,r}static TransformNormalFromFloatsToRef(e,t,r,a,i,s){let o=i.m;return s.x=e*o[0]+t*o[4]+r*o[8],s.y=e*o[1]+t*o[5]+r*o[9],s.z=e*o[2]+t*o[6]+r*o[10],s.w=a,s}static FromVector3(e,t=0){return new n(e._x,e._y,e._z,t)}static Dot(e,t){return e.x*t.x+e.y*t.y+e.z*t.z+e.w*t.w}};Jt._V8PerformanceHack=new Jt(.5,.5,.5,.5);Jt._ZeroReadOnly=Jt.Zero();bt=class n{get x(){return this._x}set x(e){this._x=e,this._isDirty=!0}get y(){return this._y}set y(e){this._y=e,this._isDirty=!0}get z(){return this._z}set z(e){this._z=e,this._isDirty=!0}get w(){return this._w}set w(e){this._w=e,this._isDirty=!0}constructor(e=0,t=0,r=0,a=1){this._isDirty=!0,this._x=e,this._y=t,this._z=r,this._w=a}toString(){return`{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`}getClassName(){return"Quaternion"}getHashCode(){let e=yt(this._x),t=yt(this._y),r=yt(this._z),a=yt(this._w),i=e;return i=i*397^t,i=i*397^r,i=i*397^a,i}asArray(){return[this._x,this._y,this._z,this._w]}toArray(e,t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,this}fromArray(e,t=0){return n.FromArrayToRef(e,t,this)}equals(e){return e&&this._x===e._x&&this._y===e._y&&this._z===e._z&&this._w===e._w}equalsWithEpsilon(e,t=it){return e&&Fe(this._x,e._x,t)&&Fe(this._y,e._y,t)&&Fe(this._z,e._z,t)&&Fe(this._w,e._w,t)}isApprox(e,t=it){return e&&(Fe(this._x,e._x,t)&&Fe(this._y,e._y,t)&&Fe(this._z,e._z,t)&&Fe(this._w,e._w,t)||Fe(this._x,-e._x,t)&&Fe(this._y,-e._y,t)&&Fe(this._z,-e._z,t)&&Fe(this._w,-e._w,t))}clone(){return new n(this._x,this._y,this._z,this._w)}copyFrom(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._w=e._w,this._isDirty=!0,this}copyFromFloats(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._isDirty=!0,this}set(e,t,r,a){return this.copyFromFloats(e,t,r,a)}setAll(e){return this.copyFromFloats(e,e,e,e)}add(e){return new n(this._x+e._x,this._y+e._y,this._z+e._z,this._w+e._w)}addInPlace(e){return this._x+=e._x,this._y+=e._y,this._z+=e._z,this._w+=e._w,this._isDirty=!0,this}addToRef(e,t){return t._x=this._x+e._x,t._y=this._y+e._y,t._z=this._z+e._z,t._w=this._w+e._w,t._isDirty=!0,t}addInPlaceFromFloats(e,t,r,a){return this._x+=e,this._y+=t,this._z+=r,this._w+=a,this._isDirty=!0,this}subtractToRef(e,t){return t._x=this._x-e._x,t._y=this._y-e._y,t._z=this._z-e._z,t._w=this._w-e._w,t._isDirty=!0,t}subtractFromFloats(e,t,r,a){return this.subtractFromFloatsToRef(e,t,r,a,new n)}subtractFromFloatsToRef(e,t,r,a,i){return i._x=this._x-e,i._y=this._y-t,i._z=this._z-r,i._w=this._w-a,i._isDirty=!0,i}subtract(e){return new n(this._x-e._x,this._y-e._y,this._z-e._z,this._w-e._w)}subtractInPlace(e){return this._x-=e._x,this._y-=e._y,this._z-=e._z,this._w-=e._w,this._isDirty=!0,this}scale(e){return new n(this._x*e,this._y*e,this._z*e,this._w*e)}scaleToRef(e,t){return t._x=this._x*e,t._y=this._y*e,t._z=this._z*e,t._w=this._w*e,t._isDirty=!0,t}scaleInPlace(e){return this._x*=e,this._y*=e,this._z*=e,this._w*=e,this._isDirty=!0,this}scaleAndAddToRef(e,t){return t._x+=this._x*e,t._y+=this._y*e,t._z+=this._z*e,t._w+=this._w*e,t._isDirty=!0,t}multiply(e){let t=new n(0,0,0,1);return this.multiplyToRef(e,t),t}multiplyToRef(e,t){let r=this._x*e._w+this._y*e._z-this._z*e._y+this._w*e._x,a=-this._x*e._z+this._y*e._w+this._z*e._x+this._w*e._y,i=this._x*e._y-this._y*e._x+this._z*e._w+this._w*e._z,s=-this._x*e._x-this._y*e._y-this._z*e._z+this._w*e._w;return t.copyFromFloats(r,a,i,s),t}multiplyInPlace(e){return this.multiplyToRef(e,this)}multiplyByFloats(e,t,r,a){return this._x*=e,this._y*=t,this._z*=r,this._w*=a,this._isDirty=!0,this}divide(e){throw new ReferenceError("Can not divide a quaternion")}divideToRef(e,t){throw new ReferenceError("Can not divide a quaternion")}divideInPlace(e){throw new ReferenceError("Can not divide a quaternion")}minimizeInPlace(){throw new ReferenceError("Can not minimize a quaternion")}minimizeInPlaceFromFloats(){throw new ReferenceError("Can not minimize a quaternion")}maximizeInPlace(){throw new ReferenceError("Can not maximize a quaternion")}maximizeInPlaceFromFloats(){throw new ReferenceError("Can not maximize a quaternion")}negate(){return this.negateToRef(new n)}negateInPlace(){return this._x=-this._x,this._y=-this._y,this._z=-this._z,this._w=-this._w,this._isDirty=!0,this}negateToRef(e){return e._x=-this._x,e._y=-this._y,e._z=-this._z,e._w=-this._w,e._isDirty=!0,e}equalsToFloats(e,t,r,a){return this._x===e&&this._y===t&&this._z===r&&this._w===a}floorToRef(e){throw new ReferenceError("Can not floor a quaternion")}floor(){throw new ReferenceError("Can not floor a quaternion")}fractToRef(e){throw new ReferenceError("Can not fract a quaternion")}fract(){throw new ReferenceError("Can not fract a quaternion")}conjugateToRef(e){return e.copyFromFloats(-this._x,-this._y,-this._z,this._w),e}conjugateInPlace(){return this._x*=-1,this._y*=-1,this._z*=-1,this._isDirty=!0,this}conjugate(){return new n(-this._x,-this._y,-this._z,this._w)}invert(){let e=this.conjugate(),t=this.lengthSquared();return t==0||t==1||e.scaleInPlace(1/t),e}invertInPlace(){this.conjugateInPlace();let e=this.lengthSquared();return e==0||e==1?this:(this.scaleInPlace(1/e),this)}lengthSquared(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this.lengthSquared())}normalize(){return this.normalizeFromLength(this.length())}normalizeFromLength(e){return e===0||e===1?this:this.scaleInPlace(1/e)}normalizeToNew(){let e=new n(0,0,0,1);return this.normalizeToRef(e),e}normalizeToRef(e){let t=this.length();return t===0||t===1?e.copyFromFloats(this._x,this._y,this._z,this._w):this.scaleToRef(1/t,e)}toEulerAngles(){let e=O.Zero();return this.toEulerAnglesToRef(e),e}toEulerAnglesToRef(e){return this._toEulerAnglesToRef(e,!1)}_toEulerAnglesToRef(e,t){let r=this._z,a=this._x,i=this._y,s=this._w,o=i*r-a*s,l=s*s,c=r*r,h=a*a,f=i*i,_=2*(a*i+r*s),g=-c-h+f+l,d=Math.sqrt(_*_+g*g),m=h+f+c+l;return(t?Math.abs(o)>.4999999*m:d<1e-8*m)?(e._y=2*Math.atan2(i,s),e._x=o<0?Math.PI/2:-Math.PI/2,e._z=0,e._isDirty=!0):(e._z=Math.atan2(_,g),e._x=Math.atan2(-2*o,d),e._y=Math.atan2(2*(r*a+i*s),c-h-f+l),e._isDirty=!0),e}toAlphaBetaGammaToRef(e){let t=this._z,r=this._x,a=this._y,i=this._w,s=Math.sqrt(r*r+a*a),o=Math.sqrt(t*t+i*i),l=2*Math.atan2(s,o),c=2*Math.atan2(t,i),h=2*Math.atan2(a,r),f=(c+h)/2,_=(c-h)/2;return e.set(_,l,f),e}toRotationMatrix(e){return Ge.FromQuaternionToRef(this,e),e}fromRotationMatrix(e){return n.FromRotationMatrixToRef(e,this),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}toAxisAngle(){let e=O.Zero(),t=this.toAxisAngleToRef(e);return{axis:e,angle:t}}toAxisAngleToRef(e){let t,r=Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z),a=this._w;return r>0?(t=2*Math.atan2(r,a),e.set(this._x/r,this._y/r,this._z/r)):(t=0,e.set(1,0,0)),t}static FromRotationMatrix(e){let t=new n;return n.FromRotationMatrixToRef(e,t),t}static FromRotationMatrixToRef(e,t){let r=e.m,a=r[0],i=r[4],s=r[8],o=r[1],l=r[5],c=r[9],h=r[2],f=r[6],_=r[10],g=a+l+_,d;return g>0?(d=.5/Math.sqrt(g+1),t._w=.25/d,t._x=(f-c)*d,t._y=(s-h)*d,t._z=(o-i)*d,t._isDirty=!0):a>l&&a>_?(d=2*Math.sqrt(1+a-l-_),t._w=(f-c)/d,t._x=.25*d,t._y=(i+o)/d,t._z=(s+h)/d,t._isDirty=!0):l>_?(d=2*Math.sqrt(1+l-a-_),t._w=(s-h)/d,t._x=(i+o)/d,t._y=.25*d,t._z=(c+f)/d,t._isDirty=!0):(d=2*Math.sqrt(1+_-a-l),t._w=(o-i)/d,t._x=(s+h)/d,t._y=(c+f)/d,t._z=.25*d,t._isDirty=!0),t}static Dot(e,t){return e._x*t._x+e._y*t._y+e._z*t._z+e._w*t._w}static AreClose(e,t,r=.1){let a=n.Dot(e,t);return 1-a*a<=r}static SmoothToRef(e,t,r,a,i){let s=a===0?1:r/a;return s=ye(s,0,1),n.SlerpToRef(e,t,s,i),i}static Zero(){return new n(0,0,0,0)}static Inverse(e){return new n(-e._x,-e._y,-e._z,e._w)}static InverseToRef(e,t){return t.set(-e._x,-e._y,-e._z,e._w),t}static Identity(){return new n(0,0,0,1)}static IsIdentity(e){return e&&e._x===0&&e._y===0&&e._z===0&&e._w===1}static RotationAxis(e,t){return n.RotationAxisToRef(e,t,new n)}static RotationAxisToRef(e,t,r){r._w=Math.cos(t/2);let a=Math.sin(t/2)/e.length();return r._x=e._x*a,r._y=e._y*a,r._z=e._z*a,r._isDirty=!0,r}static FromArray(e,t){return t||(t=0),new n(e[t],e[t+1],e[t+2],e[t+3])}static FromArrayToRef(e,t,r){return r._x=e[t],r._y=e[t+1],r._z=e[t+2],r._w=e[t+3],r._isDirty=!0,r}static FromFloatsToRef(e,t,r,a,i){return i.copyFromFloats(e,t,r,a),i}static FromEulerAngles(e,t,r){let a=new n;return n.RotationYawPitchRollToRef(t,e,r,a),a}static FromEulerAnglesToRef(e,t,r,a){return n.RotationYawPitchRollToRef(t,e,r,a),a}static FromEulerVector(e){let t=new n;return n.RotationYawPitchRollToRef(e._y,e._x,e._z,t),t}static FromEulerVectorToRef(e,t){return n.RotationYawPitchRollToRef(e._y,e._x,e._z,t),t}static FromUnitVectorsToRef(e,t,r,a=it){let i=O.Dot(e,t)+1;return i<a?Math.abs(e.x)>Math.abs(e.z)?r.set(-e.y,e.x,0,0):r.set(0,-e.z,e.y,0):(O.CrossToRef(e,t,ge.Vector3[0]),r.set(ge.Vector3[0].x,ge.Vector3[0].y,ge.Vector3[0].z,i)),r.normalize()}static RotationYawPitchRoll(e,t,r){let a=new n;return n.RotationYawPitchRollToRef(e,t,r,a),a}static RotationYawPitchRollToRef(e,t,r,a){let i=r*.5,s=t*.5,o=e*.5,l=Math.sin(i),c=Math.cos(i),h=Math.sin(s),f=Math.cos(s),_=Math.sin(o),g=Math.cos(o);return a._x=g*h*c+_*f*l,a._y=_*f*c-g*h*l,a._z=g*f*l-_*h*c,a._w=g*f*c+_*h*l,a._isDirty=!0,a}static RotationAlphaBetaGamma(e,t,r){let a=new n;return n.RotationAlphaBetaGammaToRef(e,t,r,a),a}static RotationAlphaBetaGammaToRef(e,t,r,a){let i=(r+e)*.5,s=(r-e)*.5,o=t*.5;return a._x=Math.cos(s)*Math.sin(o),a._y=Math.sin(s)*Math.sin(o),a._z=Math.sin(i)*Math.cos(o),a._w=Math.cos(i)*Math.cos(o),a._isDirty=!0,a}static RotationQuaternionFromAxis(e,t,r){let a=new n(0,0,0,0);return n.RotationQuaternionFromAxisToRef(e,t,r,a),a}static RotationQuaternionFromAxisToRef(e,t,r,a){let i=Y.Matrix[0];return e=e.normalizeToRef(Y.Vector3[0]),t=t.normalizeToRef(Y.Vector3[1]),r=r.normalizeToRef(Y.Vector3[2]),Ge.FromXYZAxesToRef(e,t,r,i),n.FromRotationMatrixToRef(i,a),a}static FromLookDirectionLH(e,t){let r=new n;return n.FromLookDirectionLHToRef(e,t,r),r}static FromLookDirectionLHToRef(e,t,r){let a=Y.Matrix[0];return Ge.LookDirectionLHToRef(e,t,a),n.FromRotationMatrixToRef(a,r),r}static FromLookDirectionRH(e,t){let r=new n;return n.FromLookDirectionRHToRef(e,t,r),r}static FromLookDirectionRHToRef(e,t,r){let a=Y.Matrix[0];return Ge.LookDirectionRHToRef(e,t,a),n.FromRotationMatrixToRef(a,r)}static Slerp(e,t,r){let a=n.Identity();return n.SlerpToRef(e,t,r,a),a}static SlerpToRef(e,t,r,a){let i,s,o=e._x*t._x+e._y*t._y+e._z*t._z+e._w*t._w,l=!1;if(o<0&&(l=!0,o=-o),o>.999999)s=1-r,i=l?-r:r;else{let c=Math.acos(o),h=1/Math.sin(c);s=Math.sin((1-r)*c)*h,i=l?-Math.sin(r*c)*h:Math.sin(r*c)*h}return a._x=s*e._x+i*t._x,a._y=s*e._y+i*t._y,a._z=s*e._z+i*t._z,a._w=s*e._w+i*t._w,a._isDirty=!0,a}static Hermite(e,t,r,a,i){let s=i*i,o=i*s,l=2*o-3*s+1,c=-2*o+3*s,h=o-2*s+i,f=o-s,_=e._x*l+r._x*c+t._x*h+a._x*f,g=e._y*l+r._y*c+t._y*h+a._y*f,d=e._z*l+r._z*c+t._z*h+a._z*f,m=e._w*l+r._w*c+t._w*h+a._w*f;return new n(_,g,d,m)}static Hermite1stDerivative(e,t,r,a,i){let s=new n;return this.Hermite1stDerivativeToRef(e,t,r,a,i,s),s}static Hermite1stDerivativeToRef(e,t,r,a,i,s){let o=i*i;return s._x=(o-i)*6*e._x+(3*o-4*i+1)*t._x+(-o+i)*6*r._x+(3*o-2*i)*a._x,s._y=(o-i)*6*e._y+(3*o-4*i+1)*t._y+(-o+i)*6*r._y+(3*o-2*i)*a._y,s._z=(o-i)*6*e._z+(3*o-4*i+1)*t._z+(-o+i)*6*r._z+(3*o-2*i)*a._z,s._w=(o-i)*6*e._w+(3*o-4*i+1)*t._w+(-o+i)*6*r._w+(3*o-2*i)*a._w,s._isDirty=!0,s}static Normalize(e){let t=n.Zero();return n.NormalizeToRef(e,t),t}static NormalizeToRef(e,t){return e.normalizeToRef(t),t}static Clamp(e,t,r){let a=new n;return n.ClampToRef(e,t,r,a),a}static ClampToRef(e,t,r,a){return a.copyFromFloats(ye(e.x,t.x,r.x),ye(e.y,t.y,r.y),ye(e.z,t.z,r.z),ye(e.w,t.w,r.w))}static Random(e=0,t=1){return new n(Ye(e,t),Ye(e,t),Ye(e,t),Ye(e,t))}static RandomToRef(e=0,t=1,r){return r.copyFromFloats(Ye(e,t),Ye(e,t),Ye(e,t),Ye(e,t))}static Minimize(){throw new ReferenceError("Quaternion.Minimize does not make sense")}static Maximize(){throw new ReferenceError("Quaternion.Maximize does not make sense")}static Distance(e,t){return Math.sqrt(n.DistanceSquared(e,t))}static DistanceSquared(e,t){let r=e.x-t.x,a=e.y-t.y,i=e.z-t.z,s=e.w-t.w;return r*r+a*a+i*i+s*s}static Center(e,t){return n.CenterToRef(e,t,n.Zero())}static CenterToRef(e,t,r){return r.copyFromFloats((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2,(e.w+t.w)/2)}};bt._V8PerformanceHack=new bt(.5,.5,.5,.5);Ge=class n{static get Use64Bits(){return gt.MatrixUse64Bits}get m(){return this._m}markAsUpdated(){this.updateFlag=xn._UpdateFlagSeed++,this._isIdentity=!1,this._isIdentity3x2=!1,this._isIdentityDirty=!0,this._isIdentity3x2Dirty=!0}_updateIdentityStatus(e,t=!1,r=!1,a=!0){this._isIdentity=e,this._isIdentity3x2=e||r,this._isIdentityDirty=this._isIdentity?!1:t,this._isIdentity3x2Dirty=this._isIdentity3x2?!1:a}constructor(){this._isIdentity=!1,this._isIdentityDirty=!0,this._isIdentity3x2=!0,this._isIdentity3x2Dirty=!0,this.updateFlag=-1,gt.MatrixTrackPrecisionChange&&gt.MatrixTrackedMatrices.push(this),this._m=new gt.MatrixCurrentType(16),this.markAsUpdated()}isIdentity(){if(this._isIdentityDirty){this._isIdentityDirty=!1;let e=this._m;this._isIdentity=e[0]===1&&e[1]===0&&e[2]===0&&e[3]===0&&e[4]===0&&e[5]===1&&e[6]===0&&e[7]===0&&e[8]===0&&e[9]===0&&e[10]===1&&e[11]===0&&e[12]===0&&e[13]===0&&e[14]===0&&e[15]===1}return this._isIdentity}isIdentityAs3x2(){return this._isIdentity3x2Dirty&&(this._isIdentity3x2Dirty=!1,this._m[0]!==1||this._m[5]!==1||this._m[15]!==1?this._isIdentity3x2=!1:this._m[1]!==0||this._m[2]!==0||this._m[3]!==0||this._m[4]!==0||this._m[6]!==0||this._m[7]!==0||this._m[8]!==0||this._m[9]!==0||this._m[10]!==0||this._m[11]!==0||this._m[12]!==0||this._m[13]!==0||this._m[14]!==0?this._isIdentity3x2=!1:this._isIdentity3x2=!0),this._isIdentity3x2}determinant(){if(this._isIdentity===!0)return 1;let e=this._m,t=e[0],r=e[1],a=e[2],i=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],_=e[10],g=e[11],d=e[12],m=e[13],v=e[14],T=e[15],b=_*T-v*g,C=f*T-m*g,A=f*v-m*_,x=h*T-d*g,R=h*v-_*d,E=h*m-d*f,G=+(o*b-l*C+c*A),I=-(s*b-l*x+c*R),F=+(s*C-o*x+c*E),N=-(s*A-o*R+l*E);return t*G+r*I+a*F+i*N}toString(){return`{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}
${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}
${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}
${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`}toArray(e=null,t=0){if(!e)return this._m;let r=this._m;for(let a=0;a<16;a++)e[t+a]=r[a];return this}asArray(){return this._m}fromArray(e,t=0){return n.FromArrayToRef(e,t,this)}copyFromFloats(...e){return n.FromArrayToRef(e,0,this)}set(...e){let t=this._m;for(let r=0;r<16;r++)t[r]=e[r];return this.markAsUpdated(),this}setAll(e){let t=this._m;for(let r=0;r<16;r++)t[r]=e;return this.markAsUpdated(),this}invert(){return this.invertToRef(this),this}reset(){return n.FromValuesToRef(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,this),this._updateIdentityStatus(!1),this}add(e){let t=new n;return this.addToRef(e,t),t}addToRef(e,t){let r=this._m,a=t._m,i=e.m;for(let s=0;s<16;s++)a[s]=r[s]+i[s];return t.markAsUpdated(),t}addToSelf(e){let t=this._m,r=e.m;return t[0]+=r[0],t[1]+=r[1],t[2]+=r[2],t[3]+=r[3],t[4]+=r[4],t[5]+=r[5],t[6]+=r[6],t[7]+=r[7],t[8]+=r[8],t[9]+=r[9],t[10]+=r[10],t[11]+=r[11],t[12]+=r[12],t[13]+=r[13],t[14]+=r[14],t[15]+=r[15],this.markAsUpdated(),this}addInPlace(e){let t=this._m,r=e.m;for(let a=0;a<16;a++)t[a]+=r[a];return this.markAsUpdated(),this}addInPlaceFromFloats(...e){let t=this._m;for(let r=0;r<16;r++)t[r]+=e[r];return this.markAsUpdated(),this}subtract(e){let t=this._m,r=e.m;for(let a=0;a<16;a++)t[a]-=r[a];return this.markAsUpdated(),this}subtractToRef(e,t){let r=this._m,a=e.m,i=t._m;for(let s=0;s<16;s++)i[s]=r[s]-a[s];return t.markAsUpdated(),t}subtractInPlace(e){let t=this._m,r=e.m;for(let a=0;a<16;a++)t[a]-=r[a];return this.markAsUpdated(),this}subtractFromFloats(...e){return this.subtractFromFloatsToRef(...e,new n)}subtractFromFloatsToRef(...e){let t=e.pop(),r=this._m,a=t._m,i=e;for(let s=0;s<16;s++)a[s]=r[s]-i[s];return t.markAsUpdated(),t}invertToRef(e){return this._isIdentity===!0?(n.IdentityToRef(e),e):(Tc(this,e.asArray())?e.markAsUpdated():e.copyFrom(this),e)}addAtIndex(e,t){return this._m[e]+=t,this.markAsUpdated(),this}multiplyAtIndex(e,t){return this._m[e]*=t,this.markAsUpdated(),this}setTranslationFromFloats(e,t,r){return this._m[12]=e,this._m[13]=t,this._m[14]=r,this.markAsUpdated(),this}addTranslationFromFloats(e,t,r){return this._m[12]+=e,this._m[13]+=t,this._m[14]+=r,this.markAsUpdated(),this}setTranslation(e){return this.setTranslationFromFloats(e._x,e._y,e._z)}getTranslation(){return new O(this._m[12],this._m[13],this._m[14])}getTranslationToRef(e){return e.x=this._m[12],e.y=this._m[13],e.z=this._m[14],e}removeRotationAndScaling(){let e=this.m;return n.FromValuesToRef(1,0,0,0,0,1,0,0,0,0,1,0,e[12],e[13],e[14],e[15],this),this._updateIdentityStatus(e[12]===0&&e[13]===0&&e[14]===0&&e[15]===1),this}copyFrom(e){e.copyToArray(this._m);let t=e;return this.updateFlag=t.updateFlag,this._updateIdentityStatus(t._isIdentity,t._isIdentityDirty,t._isIdentity3x2,t._isIdentity3x2Dirty),this}copyToArray(e,t=0){return xc(this,e,t),this}multiply(e){let t=new n;return this.multiplyToRef(e,t),t}multiplyInPlace(e){let t=this._m,r=e.m;for(let a=0;a<16;a++)t[a]*=r[a];return this.markAsUpdated(),this}multiplyByFloats(...e){let t=this._m;for(let r=0;r<16;r++)t[r]*=e[r];return this.markAsUpdated(),this}multiplyByFloatsToRef(...e){let t=e.pop(),r=this._m,a=t._m,i=e;for(let s=0;s<16;s++)a[s]=r[s]*i[s];return t.markAsUpdated(),t}multiplyToRef(e,t){return this._isIdentity?(t.copyFrom(e),t):e._isIdentity?(t.copyFrom(this),t):(this.multiplyToArray(e,t._m,0),t.markAsUpdated(),t)}multiplyToArray(e,t,r){return yc(this,e,t,r),this}divide(e){return this.divideToRef(e,new n)}divideToRef(e,t){let r=this._m,a=e.m,i=t._m;for(let s=0;s<16;s++)i[s]=r[s]/a[s];return t.markAsUpdated(),t}divideInPlace(e){let t=this._m,r=e.m;for(let a=0;a<16;a++)t[a]/=r[a];return this.markAsUpdated(),this}minimizeInPlace(e){let t=this._m,r=e.m;for(let a=0;a<16;a++)t[a]=Math.min(t[a],r[a]);return this.markAsUpdated(),this}minimizeInPlaceFromFloats(...e){let t=this._m;for(let r=0;r<16;r++)t[r]=Math.min(t[r],e[r]);return this.markAsUpdated(),this}maximizeInPlace(e){let t=this._m,r=e.m;for(let a=0;a<16;a++)t[a]=Math.max(t[a],r[a]);return this.markAsUpdated(),this}maximizeInPlaceFromFloats(...e){let t=this._m;for(let r=0;r<16;r++)t[r]=Math.max(t[r],e[r]);return this.markAsUpdated(),this}negate(){return this.negateToRef(new n)}negateInPlace(){let e=this._m;for(let t=0;t<16;t++)e[t]=-e[t];return this.markAsUpdated(),this}negateToRef(e){let t=this._m,r=e._m;for(let a=0;a<16;a++)r[a]=-t[a];return e.markAsUpdated(),e}equals(e){let t=e;if(!t)return!1;if((this._isIdentity||t._isIdentity)&&!this._isIdentityDirty&&!t._isIdentityDirty)return this._isIdentity&&t._isIdentity;let r=this.m,a=t.m;return r[0]===a[0]&&r[1]===a[1]&&r[2]===a[2]&&r[3]===a[3]&&r[4]===a[4]&&r[5]===a[5]&&r[6]===a[6]&&r[7]===a[7]&&r[8]===a[8]&&r[9]===a[9]&&r[10]===a[10]&&r[11]===a[11]&&r[12]===a[12]&&r[13]===a[13]&&r[14]===a[14]&&r[15]===a[15]}equalsWithEpsilon(e,t=0){let r=this._m,a=e.m;for(let i=0;i<16;i++)if(!Fe(r[i],a[i],t))return!1;return!0}equalsToFloats(...e){let t=this._m;for(let r=0;r<16;r++)if(t[r]!=e[r])return!1;return!0}floor(){return this.floorToRef(new n)}floorToRef(e){let t=this._m,r=e._m;for(let a=0;a<16;a++)r[a]=Math.floor(t[a]);return e.markAsUpdated(),e}fract(){return this.fractToRef(new n)}fractToRef(e){let t=this._m,r=e._m;for(let a=0;a<16;a++)r[a]=t[a]-Math.floor(t[a]);return e.markAsUpdated(),e}clone(){let e=new n;return e.copyFrom(this),e}getClassName(){return"Matrix"}getHashCode(){let e=yt(this._m[0]);for(let t=1;t<16;t++)e=e*397^yt(this._m[t]);return e}decomposeToTransformNode(e){return e.rotationQuaternion=e.rotationQuaternion||new bt,this.decompose(e.scaling,e.rotationQuaternion,e.position)}decompose(e,t,r,a,i=!0){if(this._isIdentity)return r&&r.setAll(0),e&&e.setAll(1),t&&t.copyFromFloats(0,0,0,1),!0;let s=this._m;if(r&&r.copyFromFloats(s[12],s[13],s[14]),e=e||Y.Vector3[0],e.x=Math.sqrt(s[0]*s[0]+s[1]*s[1]+s[2]*s[2]),e.y=Math.sqrt(s[4]*s[4]+s[5]*s[5]+s[6]*s[6]),e.z=Math.sqrt(s[8]*s[8]+s[9]*s[9]+s[10]*s[10]),a){let o=(i?a.absoluteScaling.x:a.scaling.x)<0?-1:1,l=(i?a.absoluteScaling.y:a.scaling.y)<0?-1:1,c=(i?a.absoluteScaling.z:a.scaling.z)<0?-1:1;e.x*=o,e.y*=l,e.z*=c}else this.determinant()<=0&&(e.y*=-1);if(e._x===0||e._y===0||e._z===0)return t&&t.copyFromFloats(0,0,0,1),!1;if(t){let o=1/e._x,l=1/e._y,c=1/e._z;n.FromValuesToRef(s[0]*o,s[1]*o,s[2]*o,0,s[4]*l,s[5]*l,s[6]*l,0,s[8]*c,s[9]*c,s[10]*c,0,0,0,0,1,Y.Matrix[0]),bt.FromRotationMatrixToRef(Y.Matrix[0],t)}return!0}getRow(e){if(e<0||e>3)return null;let t=e*4;return new Jt(this._m[t+0],this._m[t+1],this._m[t+2],this._m[t+3])}getRowToRef(e,t){if(e>=0&&e<=3){let r=e*4;t.x=this._m[r+0],t.y=this._m[r+1],t.z=this._m[r+2],t.w=this._m[r+3]}return t}setRow(e,t){return this.setRowFromFloats(e,t.x,t.y,t.z,t.w)}transpose(){let e=new n;return n.TransposeToRef(this,e),e}transposeToRef(e){return n.TransposeToRef(this,e),e}setRowFromFloats(e,t,r,a,i){if(e<0||e>3)return this;let s=e*4;return this._m[s+0]=t,this._m[s+1]=r,this._m[s+2]=a,this._m[s+3]=i,this.markAsUpdated(),this}scale(e){let t=new n;return this.scaleToRef(e,t),t}scaleToRef(e,t){for(let r=0;r<16;r++)t._m[r]=this._m[r]*e;return t.markAsUpdated(),t}scaleAndAddToRef(e,t){for(let r=0;r<16;r++)t._m[r]+=this._m[r]*e;return t.markAsUpdated(),t}scaleInPlace(e){let t=this._m;for(let r=0;r<16;r++)t[r]*=e;return this.markAsUpdated(),this}toNormalMatrix(e){let t=Y.Matrix[0];this.invertToRef(t),t.transposeToRef(e);let r=e._m;return n.FromValuesToRef(r[0],r[1],r[2],0,r[4],r[5],r[6],0,r[8],r[9],r[10],0,0,0,0,1,e),e}getRotationMatrix(){let e=new n;return this.getRotationMatrixToRef(e),e}getRotationMatrixToRef(e){let t=Y.Vector3[0];if(!this.decompose(t))return n.IdentityToRef(e),e;let r=this._m,a=1/t._x,i=1/t._y,s=1/t._z;return n.FromValuesToRef(r[0]*a,r[1]*a,r[2]*a,0,r[4]*i,r[5]*i,r[6]*i,0,r[8]*s,r[9]*s,r[10]*s,0,0,0,0,1,e),e}toggleModelMatrixHandInPlace(){let e=this._m;return e[2]*=-1,e[6]*=-1,e[8]*=-1,e[9]*=-1,e[14]*=-1,this.markAsUpdated(),this}toggleProjectionMatrixHandInPlace(){let e=this._m;return e[8]*=-1,e[9]*=-1,e[10]*=-1,e[11]*=-1,this.markAsUpdated(),this}_convertProjectionToHalfZRangeInPlace(){return this.multiplyToRef(Sr,this),this}static FromArray(e,t=0){let r=new n;return n.FromArrayToRef(e,t,r),r}static FromArrayToRef(e,t,r){for(let a=0;a<16;a++)r._m[a]=e[a+t];return r.markAsUpdated(),r}static FromFloat32ArrayToRefScaled(e,t,r,a){return a._m[0]=e[0+t]*r,a._m[1]=e[1+t]*r,a._m[2]=e[2+t]*r,a._m[3]=e[3+t]*r,a._m[4]=e[4+t]*r,a._m[5]=e[5+t]*r,a._m[6]=e[6+t]*r,a._m[7]=e[7+t]*r,a._m[8]=e[8+t]*r,a._m[9]=e[9+t]*r,a._m[10]=e[10+t]*r,a._m[11]=e[11+t]*r,a._m[12]=e[12+t]*r,a._m[13]=e[13+t]*r,a._m[14]=e[14+t]*r,a._m[15]=e[15+t]*r,a.markAsUpdated(),a}static get IdentityReadOnly(){return n._IdentityReadOnly}static FromValuesToRef(e,t,r,a,i,s,o,l,c,h,f,_,g,d,m,v,T){let b=T._m;b[0]=e,b[1]=t,b[2]=r,b[3]=a,b[4]=i,b[5]=s,b[6]=o,b[7]=l,b[8]=c,b[9]=h,b[10]=f,b[11]=_,b[12]=g,b[13]=d,b[14]=m,b[15]=v,T.markAsUpdated()}static FromValues(e,t,r,a,i,s,o,l,c,h,f,_,g,d,m,v){let T=new n,b=T._m;return b[0]=e,b[1]=t,b[2]=r,b[3]=a,b[4]=i,b[5]=s,b[6]=o,b[7]=l,b[8]=c,b[9]=h,b[10]=f,b[11]=_,b[12]=g,b[13]=d,b[14]=m,b[15]=v,T.markAsUpdated(),T}static Compose(e,t,r){let a=new n;return n.ComposeToRef(e,t,r,a),a}static ComposeToRef(e,t,r,a){let i=a._m,s=t._x,o=t._y,l=t._z,c=t._w,h=s+s,f=o+o,_=l+l,g=s*h,d=s*f,m=s*_,v=o*f,T=o*_,b=l*_,C=c*h,A=c*f,x=c*_,R=e._x,E=e._y,G=e._z;return i[0]=(1-(v+b))*R,i[1]=(d+x)*R,i[2]=(m-A)*R,i[3]=0,i[4]=(d-x)*E,i[5]=(1-(g+b))*E,i[6]=(T+C)*E,i[7]=0,i[8]=(m+A)*G,i[9]=(T-C)*G,i[10]=(1-(g+v))*G,i[11]=0,i[12]=r._x,i[13]=r._y,i[14]=r._z,i[15]=1,a.markAsUpdated(),a}static Identity(){let e=n.FromValues(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1);return e._updateIdentityStatus(!0),e}static IdentityToRef(e){return n.FromValuesToRef(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,e),e._updateIdentityStatus(!0),e}static Zero(){let e=n.FromValues(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);return e._updateIdentityStatus(!1),e}static RotationX(e){let t=new n;return n.RotationXToRef(e,t),t}static Invert(e){let t=new n;return e.invertToRef(t),t}static RotationXToRef(e,t){let r=Math.sin(e),a=Math.cos(e);return n.FromValuesToRef(1,0,0,0,0,a,r,0,0,-r,a,0,0,0,0,1,t),t._updateIdentityStatus(a===1&&r===0),t}static RotationY(e){let t=new n;return n.RotationYToRef(e,t),t}static RotationYToRef(e,t){let r=Math.sin(e),a=Math.cos(e);return n.FromValuesToRef(a,0,-r,0,0,1,0,0,r,0,a,0,0,0,0,1,t),t._updateIdentityStatus(a===1&&r===0),t}static RotationZ(e){let t=new n;return n.RotationZToRef(e,t),t}static RotationZToRef(e,t){let r=Math.sin(e),a=Math.cos(e);return n.FromValuesToRef(a,r,0,0,-r,a,0,0,0,0,1,0,0,0,0,1,t),t._updateIdentityStatus(a===1&&r===0),t}static RotationAxis(e,t){let r=new n;return n.RotationAxisToRef(e,t,r),r}static RotationAxisToRef(e,t,r){let a=Math.sin(-t),i=Math.cos(-t),s=1-i;e=e.normalizeToRef(Y.Vector3[0]);let o=r._m;return o[0]=e._x*e._x*s+i,o[1]=e._x*e._y*s-e._z*a,o[2]=e._x*e._z*s+e._y*a,o[3]=0,o[4]=e._y*e._x*s+e._z*a,o[5]=e._y*e._y*s+i,o[6]=e._y*e._z*s-e._x*a,o[7]=0,o[8]=e._z*e._x*s-e._y*a,o[9]=e._z*e._y*s+e._x*a,o[10]=e._z*e._z*s+i,o[11]=0,o[12]=0,o[13]=0,o[14]=0,o[15]=1,r.markAsUpdated(),r}static RotationAlignToRef(e,t,r,a=!1){let i=O.Dot(t,e),s=r._m;if(i<-1+it)s[0]=-1,s[1]=0,s[2]=0,s[3]=0,s[4]=0,s[5]=a?1:-1,s[6]=0,s[7]=0,s[8]=0,s[9]=0,s[10]=a?-1:1,s[11]=0;else{let o=O.Cross(t,e),l=1/(1+i);s[0]=o._x*o._x*l+i,s[1]=o._y*o._x*l-o._z,s[2]=o._z*o._x*l+o._y,s[3]=0,s[4]=o._x*o._y*l+o._z,s[5]=o._y*o._y*l+i,s[6]=o._z*o._y*l-o._x,s[7]=0,s[8]=o._x*o._z*l-o._y,s[9]=o._y*o._z*l+o._x,s[10]=o._z*o._z*l+i,s[11]=0}return s[12]=0,s[13]=0,s[14]=0,s[15]=1,r.markAsUpdated(),r}static RotationYawPitchRoll(e,t,r){let a=new n;return n.RotationYawPitchRollToRef(e,t,r,a),a}static RotationYawPitchRollToRef(e,t,r,a){return bt.RotationYawPitchRollToRef(e,t,r,Y.Quaternion[0]),Y.Quaternion[0].toRotationMatrix(a),a}static Scaling(e,t,r){let a=new n;return n.ScalingToRef(e,t,r,a),a}static ScalingToRef(e,t,r,a){return n.FromValuesToRef(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1,a),a._updateIdentityStatus(e===1&&t===1&&r===1),a}static Translation(e,t,r){let a=new n;return n.TranslationToRef(e,t,r,a),a}static TranslationToRef(e,t,r,a){return n.FromValuesToRef(1,0,0,0,0,1,0,0,0,0,1,0,e,t,r,1,a),a._updateIdentityStatus(e===0&&t===0&&r===0),a}static Lerp(e,t,r){let a=new n;return n.LerpToRef(e,t,r,a),a}static LerpToRef(e,t,r,a){let i=a._m,s=e.m,o=t.m;for(let l=0;l<16;l++)i[l]=s[l]*(1-r)+o[l]*r;return a.markAsUpdated(),a}static DecomposeLerp(e,t,r){let a=new n;return n.DecomposeLerpToRef(e,t,r,a),a}static DecomposeLerpToRef(e,t,r,a){let i=Y.Vector3[0],s=Y.Quaternion[0],o=Y.Vector3[1];e.decompose(i,s,o);let l=Y.Vector3[2],c=Y.Quaternion[1],h=Y.Vector3[3];t.decompose(l,c,h);let f=Y.Vector3[4];O.LerpToRef(i,l,r,f);let _=Y.Quaternion[2];bt.SlerpToRef(s,c,r,_);let g=Y.Vector3[5];return O.LerpToRef(o,h,r,g),n.ComposeToRef(f,_,g,a),a}static LookAtLH(e,t,r){let a=new n;return n.LookAtLHToRef(e,t,r,a),a}static LookAtLHToRef(e,t,r,a){let i=Y.Vector3[0],s=Y.Vector3[1],o=Y.Vector3[2];t.subtractToRef(e,o),o.normalize(),O.CrossToRef(r,o,i);let l=i.lengthSquared();l===0?i.x=1:i.normalizeFromLength(Math.sqrt(l)),O.CrossToRef(o,i,s),s.normalize();let c=-O.Dot(i,e),h=-O.Dot(s,e),f=-O.Dot(o,e);return n.FromValuesToRef(i._x,s._x,o._x,0,i._y,s._y,o._y,0,i._z,s._z,o._z,0,c,h,f,1,a),a}static LookAtRH(e,t,r){let a=new n;return n.LookAtRHToRef(e,t,r,a),a}static LookAtRHToRef(e,t,r,a){let i=Y.Vector3[0],s=Y.Vector3[1],o=Y.Vector3[2];e.subtractToRef(t,o),o.normalize(),O.CrossToRef(r,o,i);let l=i.lengthSquared();l===0?i.x=1:i.normalizeFromLength(Math.sqrt(l)),O.CrossToRef(o,i,s),s.normalize();let c=-O.Dot(i,e),h=-O.Dot(s,e),f=-O.Dot(o,e);return n.FromValuesToRef(i._x,s._x,o._x,0,i._y,s._y,o._y,0,i._z,s._z,o._z,0,c,h,f,1,a),a}static LookDirectionLH(e,t){let r=new n;return n.LookDirectionLHToRef(e,t,r),r}static LookDirectionLHToRef(e,t,r){let a=Y.Vector3[0];a.copyFrom(e),a.scaleInPlace(-1);let i=Y.Vector3[1];return O.CrossToRef(t,a,i),n.FromValuesToRef(i._x,i._y,i._z,0,t._x,t._y,t._z,0,a._x,a._y,a._z,0,0,0,0,1,r),r}static LookDirectionRH(e,t){let r=new n;return n.LookDirectionRHToRef(e,t,r),r}static LookDirectionRHToRef(e,t,r){let a=Y.Vector3[2];return O.CrossToRef(t,e,a),n.FromValuesToRef(a._x,a._y,a._z,0,t._x,t._y,t._z,0,e._x,e._y,e._z,0,0,0,0,1,r),r}static OrthoLH(e,t,r,a,i){let s=new n;return n.OrthoLHToRef(e,t,r,a,s,i),s}static OrthoLHToRef(e,t,r,a,i,s){let o=r,l=a,c=2/e,h=2/t,f=2/(l-o),_=-(l+o)/(l-o);return n.FromValuesToRef(c,0,0,0,0,h,0,0,0,0,f,0,0,0,_,1,i),s&&i.multiplyToRef(Sr,i),i._updateIdentityStatus(c===1&&h===1&&f===1&&_===0),i}static OrthoOffCenterLH(e,t,r,a,i,s,o){let l=new n;return n.OrthoOffCenterLHToRef(e,t,r,a,i,s,l,o),l}static OrthoOffCenterLHToRef(e,t,r,a,i,s,o,l){let c=i,h=s,f=2/(t-e),_=2/(a-r),g=2/(h-c),d=-(h+c)/(h-c),m=(e+t)/(e-t),v=(a+r)/(r-a);return n.FromValuesToRef(f,0,0,0,0,_,0,0,0,0,g,0,m,v,d,1,o),l&&o.multiplyToRef(Sr,o),o.markAsUpdated(),o}static ObliqueOffCenterLHToRef(e,t,r,a,i,s,o,l,c,h,f){let _=-o*Math.cos(l),g=-o*Math.sin(l);return n.TranslationToRef(0,0,-c,Y.Matrix[1]),n.FromValuesToRef(1,0,0,0,0,1,0,0,_,g,1,0,0,0,0,1,Y.Matrix[0]),Y.Matrix[1].multiplyToRef(Y.Matrix[0],Y.Matrix[0]),n.TranslationToRef(0,0,c,Y.Matrix[1]),Y.Matrix[0].multiplyToRef(Y.Matrix[1],Y.Matrix[0]),n.OrthoOffCenterLHToRef(e,t,r,a,i,s,h,f),Y.Matrix[0].multiplyToRef(h,h),h}static OrthoOffCenterRH(e,t,r,a,i,s,o){let l=new n;return n.OrthoOffCenterRHToRef(e,t,r,a,i,s,l,o),l}static OrthoOffCenterRHToRef(e,t,r,a,i,s,o,l){return n.OrthoOffCenterLHToRef(e,t,r,a,i,s,o,l),o._m[10]*=-1,o}static ObliqueOffCenterRHToRef(e,t,r,a,i,s,o,l,c,h,f){let _=o*Math.cos(l),g=o*Math.sin(l);return n.TranslationToRef(0,0,c,Y.Matrix[1]),n.FromValuesToRef(1,0,0,0,0,1,0,0,_,g,1,0,0,0,0,1,Y.Matrix[0]),Y.Matrix[1].multiplyToRef(Y.Matrix[0],Y.Matrix[0]),n.TranslationToRef(0,0,-c,Y.Matrix[1]),Y.Matrix[0].multiplyToRef(Y.Matrix[1],Y.Matrix[0]),n.OrthoOffCenterRHToRef(e,t,r,a,i,s,h,f),Y.Matrix[0].multiplyToRef(h,h),h}static PerspectiveLH(e,t,r,a,i,s=0){let o=new n,l=r,c=a,h=2*l/e,f=2*l/t,_=(c+l)/(c-l),g=-2*c*l/(c-l),d=Math.tan(s);return n.FromValuesToRef(h,0,0,0,0,f,0,d,0,0,_,1,0,0,g,0,o),i&&o.multiplyToRef(Sr,o),o._updateIdentityStatus(!1),o}static PerspectiveFovLH(e,t,r,a,i,s=0,o=!1){let l=new n;return n.PerspectiveFovLHToRef(e,t,r,a,l,!0,i,s,o),l}static PerspectiveFovLHToRef(e,t,r,a,i,s=!0,o,l=0,c=!1){let h=r,f=a,_=1/Math.tan(e*.5),g=s?_/t:_,d=s?_:_*t,m=c&&h===0?-1:f!==0?(f+h)/(f-h):1,v=c&&h===0?2*f:f!==0?-2*f*h/(f-h):-2*h,T=Math.tan(l);return n.FromValuesToRef(g,0,0,0,0,d,0,T,0,0,m,1,0,0,v,0,i),o&&i.multiplyToRef(Sr,i),i._updateIdentityStatus(!1),i}static PerspectiveFovReverseLHToRef(e,t,r,a,i,s=!0,o,l=0){let c=1/Math.tan(e*.5),h=s?c/t:c,f=s?c:c*t,_=Math.tan(l);return n.FromValuesToRef(h,0,0,0,0,f,0,_,0,0,-r,1,0,0,1,0,i),o&&i.multiplyToRef(Sr,i),i._updateIdentityStatus(!1),i}static PerspectiveFovRH(e,t,r,a,i,s=0,o=!1){let l=new n;return n.PerspectiveFovRHToRef(e,t,r,a,l,!0,i,s,o),l}static PerspectiveFovRHToRef(e,t,r,a,i,s=!0,o,l=0,c=!1){let h=r,f=a,_=1/Math.tan(e*.5),g=s?_/t:_,d=s?_:_*t,m=c&&h===0?1:f!==0?-(f+h)/(f-h):-1,v=c&&h===0?2*f:f!==0?-2*f*h/(f-h):-2*h,T=Math.tan(l);return n.FromValuesToRef(g,0,0,0,0,d,0,T,0,0,m,-1,0,0,v,0,i),o&&i.multiplyToRef(Sr,i),i._updateIdentityStatus(!1),i}static PerspectiveFovReverseRHToRef(e,t,r,a,i,s=!0,o,l=0){let c=1/Math.tan(e*.5),h=s?c/t:c,f=s?c:c*t,_=Math.tan(l);return n.FromValuesToRef(h,0,0,0,0,f,0,_,0,0,-r,-1,0,0,-1,0,i),o&&i.multiplyToRef(Sr,i),i._updateIdentityStatus(!1),i}static GetFinalMatrix(e,t,r,a,i,s){let o=e.width,l=e.height,c=e.x,h=e.y,f=n.FromValues(o/2,0,0,0,0,-l/2,0,0,0,0,s-i,0,c+o/2,l/2+h,i,1),_=new n;return t.multiplyToRef(r,_),_.multiplyToRef(a,_),_.multiplyToRef(f,_)}static GetAsMatrix2x2(e){let t=e.m,r=[t[0],t[1],t[4],t[5]];return gt.MatrixUse64Bits?r:new Float32Array(r)}static GetAsMatrix3x3(e){let t=e.m,r=[t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10]];return gt.MatrixUse64Bits?r:new Float32Array(r)}static Transpose(e){let t=new n;return n.TransposeToRef(e,t),t}static TransposeToRef(e,t){let r=e.m,a=r[0],i=r[4],s=r[8],o=r[12],l=r[1],c=r[5],h=r[9],f=r[13],_=r[2],g=r[6],d=r[10],m=r[14],v=r[3],T=r[7],b=r[11],C=r[15],A=t._m;return A[0]=a,A[1]=i,A[2]=s,A[3]=o,A[4]=l,A[5]=c,A[6]=h,A[7]=f,A[8]=_,A[9]=g,A[10]=d,A[11]=m,A[12]=v,A[13]=T,A[14]=b,A[15]=C,t.markAsUpdated(),t._updateIdentityStatus(e._isIdentity,e._isIdentityDirty),t}static Reflection(e){let t=new n;return n.ReflectionToRef(e,t),t}static ReflectionToRef(e,t){e.normalize();let r=e.normal.x,a=e.normal.y,i=e.normal.z,s=-2*r,o=-2*a,l=-2*i;return n.FromValuesToRef(s*r+1,o*r,l*r,0,s*a,o*a+1,l*a,0,s*i,o*i,l*i+1,0,s*e.d,o*e.d,l*e.d,1,t),t}static FromXYZAxesToRef(e,t,r,a){return n.FromValuesToRef(e._x,e._y,e._z,0,t._x,t._y,t._z,0,r._x,r._y,r._z,0,0,0,0,1,a),a}static FromQuaternionToRef(e,t){let r=e._x*e._x,a=e._y*e._y,i=e._z*e._z,s=e._x*e._y,o=e._z*e._w,l=e._z*e._x,c=e._y*e._w,h=e._y*e._z,f=e._x*e._w;return t._m[0]=1-2*(a+i),t._m[1]=2*(s+o),t._m[2]=2*(l-c),t._m[3]=0,t._m[4]=2*(s-o),t._m[5]=1-2*(i+r),t._m[6]=2*(h+f),t._m[7]=0,t._m[8]=2*(l+c),t._m[9]=2*(h-f),t._m[10]=1-2*(a+r),t._m[11]=0,t._m[12]=0,t._m[13]=0,t._m[14]=0,t._m[15]=1,t.markAsUpdated(),t}};Ge._IdentityReadOnly=Ge.Identity();Y=class{};Y.Vector3=cr(11,O.Zero);Y.Matrix=cr(2,Ge.Identity);Y.Quaternion=cr(3,bt.Zero);ge=class{};ge.Vector2=cr(3,Mt.Zero);ge.Vector3=cr(13,O.Zero);ge.Vector4=cr(3,Jt.Zero);ge.Quaternion=cr(3,bt.Zero);ge.Matrix=cr(8,Ge.Identity);Sr=Ge.FromValues(1,0,0,0,0,1,0,0,0,0,.5,0,0,0,.5,1)});var Rc,bn,Ec,Ac=k(()=>{Nt();(function(n){n[n.LOCAL=0]="LOCAL",n[n.WORLD=1]="WORLD",n[n.BONE=2]="BONE"})(Rc||(Rc={}));bn=class{};bn.X=new O(1,0,0);bn.Y=new O(0,1,0);bn.Z=new O(0,0,1);(function(n){n[n.X=0]="X",n[n.Y=1]="Y",n[n.Z=2]="Z"})(Ec||(Ec={}))});function Jr(n){return Math.pow(n,jr)}function en(n){return n<=.04045?.0773993808*n:Math.pow(.947867299*(n+.055),2.4)}function tn(n){return Math.pow(n,gc)}function rn(n){return n<=.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}function Cc(){Sc||(Sc=!0,Object.defineProperties(Pt.prototype,{dimension:{value:[3]},rank:{value:1}}),Object.defineProperties(Dt.prototype,{dimension:{value:[4]},rank:{value:1}}),Qr("BABYLON.Color3",Pt),Qr("BABYLON.Color4",Dt))}var Pt,Dt,Ca,Sc,nn=k(()=>{Qi();yn();Ar();Tn();Pt=class n{constructor(e=0,t=0,r=0){this.r=e,this.g=t,this.b=r}toString(){return"{R: "+this.r+" G:"+this.g+" B:"+this.b+"}"}getClassName(){return"Color3"}getHashCode(){let e=this.r*255|0;return e=e*397^(this.g*255|0),e=e*397^(this.b*255|0),e}toArray(e,t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,this}fromArray(e,t=0){return n.FromArrayToRef(e,t,this),this}toColor4(e=1){return new Dt(this.r,this.g,this.b,e)}asArray(){return[this.r,this.g,this.b]}toLuminance(){return this.r*.3+this.g*.59+this.b*.11}multiply(e){return new n(this.r*e.r,this.g*e.g,this.b*e.b)}multiplyToRef(e,t){return t.r=this.r*e.r,t.g=this.g*e.g,t.b=this.b*e.b,t}multiplyInPlace(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyByFloats(e,t,r){return new n(this.r*e,this.g*t,this.b*r)}divide(e){throw new ReferenceError("Can not divide a color")}divideToRef(e,t){throw new ReferenceError("Can not divide a color")}divideInPlace(e){throw new ReferenceError("Can not divide a color")}minimizeInPlace(e){return this.minimizeInPlaceFromFloats(e.r,e.g,e.b)}maximizeInPlace(e){return this.maximizeInPlaceFromFloats(e.r,e.g,e.b)}minimizeInPlaceFromFloats(e,t,r){return this.r=Math.min(e,this.r),this.g=Math.min(t,this.g),this.b=Math.min(r,this.b),this}maximizeInPlaceFromFloats(e,t,r){return this.r=Math.max(e,this.r),this.g=Math.max(t,this.g),this.b=Math.max(r,this.b),this}floorToRef(e){throw new ReferenceError("Can not floor a color")}floor(){throw new ReferenceError("Can not floor a color")}fractToRef(e){throw new ReferenceError("Can not fract a color")}fract(){throw new ReferenceError("Can not fract a color")}equals(e){return e&&this.r===e.r&&this.g===e.g&&this.b===e.b}equalsFloats(e,t,r){return this.equalsToFloats(e,t,r)}equalsToFloats(e,t,r){return this.r===e&&this.g===t&&this.b===r}equalsWithEpsilon(e,t=it){return Fe(this.r,e.r,t)&&Fe(this.g,e.g,t)&&Fe(this.b,e.b,t)}negate(){throw new ReferenceError("Can not negate a color")}negateInPlace(){throw new ReferenceError("Can not negate a color")}negateToRef(e){throw new ReferenceError("Can not negate a color")}scale(e){return new n(this.r*e,this.g*e,this.b*e)}scaleInPlace(e){return this.r*=e,this.g*=e,this.b*=e,this}scaleToRef(e,t){return t.r=this.r*e,t.g=this.g*e,t.b=this.b*e,t}scaleAndAddToRef(e,t){return t.r+=this.r*e,t.g+=this.g*e,t.b+=this.b*e,t}clampToRef(e=0,t=1,r){return r.r=ye(this.r,e,t),r.g=ye(this.g,e,t),r.b=ye(this.b,e,t),r}add(e){return new n(this.r+e.r,this.g+e.g,this.b+e.b)}addInPlace(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addInPlaceFromFloats(e,t,r){return this.r+=e,this.g+=t,this.b+=r,this}addToRef(e,t){return t.r=this.r+e.r,t.g=this.g+e.g,t.b=this.b+e.b,t}subtract(e){return new n(this.r-e.r,this.g-e.g,this.b-e.b)}subtractToRef(e,t){return t.r=this.r-e.r,t.g=this.g-e.g,t.b=this.b-e.b,t}subtractInPlace(e){return this.r-=e.r,this.g-=e.g,this.b-=e.b,this}subtractFromFloats(e,t,r){return new n(this.r-e,this.g-t,this.b-r)}subtractFromFloatsToRef(e,t,r,a){return a.r=this.r-e,a.g=this.g-t,a.b=this.b-r,a}clone(){return new n(this.r,this.g,this.b)}copyFrom(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyFromFloats(e,t,r){return this.r=e,this.g=t,this.b=r,this}set(e,t,r){return this.copyFromFloats(e,t,r)}setAll(e){return this.r=this.g=this.b=e,this}toHexString(){let e=Math.round(ye(this.r)*255),t=Math.round(ye(this.g)*255),r=Math.round(ye(this.b)*255);return"#"+kt(e)+kt(t)+kt(r)}fromHexString(e){return e.substring(0,1)!=="#"||e.length!==7?this:(this.r=parseInt(e.substring(1,3),16)/255,this.g=parseInt(e.substring(3,5),16)/255,this.b=parseInt(e.substring(5,7),16)/255,this)}toHSV(){return this.toHSVToRef(new n)}toHSVToRef(e){let t=this.r,r=this.g,a=this.b,i=Math.max(t,r,a),s=Math.min(t,r,a),o=0,l=0,c=i,h=i-s;return i!==0&&(l=h/i),i!=s&&(i==t?(o=(r-a)/h,r<a&&(o+=6)):i==r?o=(a-t)/h+2:i==a&&(o=(t-r)/h+4),o*=60),e.r=o,e.g=l,e.b=c,e}toLinearSpace(e=!1){let t=new n;return this.toLinearSpaceToRef(t,e),t}toLinearSpaceToRef(e,t=!1){return t?(e.r=en(this.r),e.g=en(this.g),e.b=en(this.b)):(e.r=Jr(this.r),e.g=Jr(this.g),e.b=Jr(this.b)),this}toGammaSpace(e=!1){let t=new n;return this.toGammaSpaceToRef(t,e),t}toGammaSpaceToRef(e,t=!1){return t?(e.r=rn(this.r),e.g=rn(this.g),e.b=rn(this.b)):(e.r=tn(this.r),e.g=tn(this.g),e.b=tn(this.b)),this}static HSVtoRGBToRef(e,t,r,a){let i=r*t,s=(e%360+360)%360/60,o=i*(1-Math.abs(s%2-1)),l=0,c=0,h=0;s>=0&&s<=1?(l=i,c=o):s>=1&&s<=2?(l=o,c=i):s>=2&&s<=3?(c=i,h=o):s>=3&&s<=4?(c=o,h=i):s>=4&&s<=5?(l=o,h=i):s>=5&&s<=6&&(l=i,h=o);let f=r-i;return a.r=l+f,a.g=c+f,a.b=h+f,a}static FromHSV(e,t,r){let a=new n(0,0,0);return n.HSVtoRGBToRef(e,t,r,a),a}static FromHexString(e){return new n(0,0,0).fromHexString(e)}static FromArray(e,t=0){return new n(e[t],e[t+1],e[t+2])}static FromArrayToRef(e,t=0,r){r.r=e[t],r.g=e[t+1],r.b=e[t+2]}static FromInts(e,t,r){return new n(e/255,t/255,r/255)}static Lerp(e,t,r){let a=new n(0,0,0);return n.LerpToRef(e,t,r,a),a}static LerpToRef(e,t,r,a){a.r=e.r+(t.r-e.r)*r,a.g=e.g+(t.g-e.g)*r,a.b=e.b+(t.b-e.b)*r}static Hermite(e,t,r,a,i){let s=i*i,o=i*s,l=2*o-3*s+1,c=-2*o+3*s,h=o-2*s+i,f=o-s,_=e.r*l+r.r*c+t.r*h+a.r*f,g=e.g*l+r.g*c+t.g*h+a.g*f,d=e.b*l+r.b*c+t.b*h+a.b*f;return new n(_,g,d)}static Hermite1stDerivative(e,t,r,a,i){let s=n.Black();return this.Hermite1stDerivativeToRef(e,t,r,a,i,s),s}static Hermite1stDerivativeToRef(e,t,r,a,i,s){let o=i*i;s.r=(o-i)*6*e.r+(3*o-4*i+1)*t.r+(-o+i)*6*r.r+(3*o-2*i)*a.r,s.g=(o-i)*6*e.g+(3*o-4*i+1)*t.g+(-o+i)*6*r.g+(3*o-2*i)*a.g,s.b=(o-i)*6*e.b+(3*o-4*i+1)*t.b+(-o+i)*6*r.b+(3*o-2*i)*a.b}static Red(){return new n(1,0,0)}static Green(){return new n(0,1,0)}static Blue(){return new n(0,0,1)}static Black(){return new n(0,0,0)}static get BlackReadOnly(){return n._BlackReadOnly}static White(){return new n(1,1,1)}static Purple(){return new n(.5,0,.5)}static Magenta(){return new n(1,0,1)}static Yellow(){return new n(1,1,0)}static Gray(){return new n(.5,.5,.5)}static Teal(){return new n(0,1,1)}static Random(){return new n(Math.random(),Math.random(),Math.random())}};Pt._V8PerformanceHack=new Pt(.5,.5,.5);Pt._BlackReadOnly=Pt.Black();Dt=class n{constructor(e=0,t=0,r=0,a=1){this.r=e,this.g=t,this.b=r,this.a=a}asArray(){return[this.r,this.g,this.b,this.a]}toArray(e,t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e[t+3]=this.a,this}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this.a=e[t+3],this}equals(e){return e&&this.r===e.r&&this.g===e.g&&this.b===e.b&&this.a===e.a}add(e){return new n(this.r+e.r,this.g+e.g,this.b+e.b,this.a+e.a)}addToRef(e,t){return t.r=this.r+e.r,t.g=this.g+e.g,t.b=this.b+e.b,t.a=this.a+e.a,t}addInPlace(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this.a+=e.a,this}addInPlaceFromFloats(e,t,r,a){return this.r+=e,this.g+=t,this.b+=r,this.a+=a,this}subtract(e){return new n(this.r-e.r,this.g-e.g,this.b-e.b,this.a-e.a)}subtractToRef(e,t){return t.r=this.r-e.r,t.g=this.g-e.g,t.b=this.b-e.b,t.a=this.a-e.a,t}subtractInPlace(e){return this.r-=e.r,this.g-=e.g,this.b-=e.b,this.a-=e.a,this}subtractFromFloats(e,t,r,a){return new n(this.r-e,this.g-t,this.b-r,this.a-a)}subtractFromFloatsToRef(e,t,r,a,i){return i.r=this.r-e,i.g=this.g-t,i.b=this.b-r,i.a=this.a-a,i}scale(e){return new n(this.r*e,this.g*e,this.b*e,this.a*e)}scaleInPlace(e){return this.r*=e,this.g*=e,this.b*=e,this.a*=e,this}scaleToRef(e,t){return t.r=this.r*e,t.g=this.g*e,t.b=this.b*e,t.a=this.a*e,t}scaleAndAddToRef(e,t){return t.r+=this.r*e,t.g+=this.g*e,t.b+=this.b*e,t.a+=this.a*e,t}clampToRef(e=0,t=1,r){return r.r=ye(this.r,e,t),r.g=ye(this.g,e,t),r.b=ye(this.b,e,t),r.a=ye(this.a,e,t),r}multiply(e){return new n(this.r*e.r,this.g*e.g,this.b*e.b,this.a*e.a)}multiplyToRef(e,t){return t.r=this.r*e.r,t.g=this.g*e.g,t.b=this.b*e.b,t.a=this.a*e.a,t}multiplyInPlace(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this.a*=e.a,this}multiplyByFloats(e,t,r,a){return new n(this.r*e,this.g*t,this.b*r,this.a*a)}divide(e){throw new ReferenceError("Can not divide a color")}divideToRef(e,t){throw new ReferenceError("Can not divide a color")}divideInPlace(e){throw new ReferenceError("Can not divide a color")}minimizeInPlace(e){return this.r=Math.min(this.r,e.r),this.g=Math.min(this.g,e.g),this.b=Math.min(this.b,e.b),this.a=Math.min(this.a,e.a),this}maximizeInPlace(e){return this.r=Math.max(this.r,e.r),this.g=Math.max(this.g,e.g),this.b=Math.max(this.b,e.b),this.a=Math.max(this.a,e.a),this}minimizeInPlaceFromFloats(e,t,r,a){return this.r=Math.min(e,this.r),this.g=Math.min(t,this.g),this.b=Math.min(r,this.b),this.a=Math.min(a,this.a),this}maximizeInPlaceFromFloats(e,t,r,a){return this.r=Math.max(e,this.r),this.g=Math.max(t,this.g),this.b=Math.max(r,this.b),this.a=Math.max(a,this.a),this}floorToRef(e){throw new ReferenceError("Can not floor a color")}floor(){throw new ReferenceError("Can not floor a color")}fractToRef(e){throw new ReferenceError("Can not fract a color")}fract(){throw new ReferenceError("Can not fract a color")}negate(){throw new ReferenceError("Can not negate a color")}negateInPlace(){throw new ReferenceError("Can not negate a color")}negateToRef(e){throw new ReferenceError("Can not negate a color")}equalsWithEpsilon(e,t=it){return Fe(this.r,e.r,t)&&Fe(this.g,e.g,t)&&Fe(this.b,e.b,t)&&Fe(this.a,e.a,t)}equalsToFloats(e,t,r,a){return this.r===e&&this.g===t&&this.b===r&&this.a===a}toString(){return"{R: "+this.r+" G:"+this.g+" B:"+this.b+" A:"+this.a+"}"}getClassName(){return"Color4"}getHashCode(){let e=this.r*255|0;return e=e*397^(this.g*255|0),e=e*397^(this.b*255|0),e=e*397^(this.a*255|0),e}clone(){return new n().copyFrom(this)}copyFrom(e){return this.r=e.r,this.g=e.g,this.b=e.b,this.a=e.a,this}copyFromFloats(e,t,r,a){return this.r=e,this.g=t,this.b=r,this.a=a,this}set(e,t,r,a){return this.copyFromFloats(e,t,r,a)}setAll(e){return this.r=this.g=this.b=this.a=e,this}toHexString(e=!1){let t=Math.round(ye(this.r)*255),r=Math.round(ye(this.g)*255),a=Math.round(ye(this.b)*255);if(e)return"#"+kt(t)+kt(r)+kt(a);let i=Math.round(ye(this.a)*255);return"#"+kt(t)+kt(r)+kt(a)+kt(i)}fromHexString(e){return e.substring(0,1)!=="#"||e.length!==9&&e.length!==7?this:(this.r=parseInt(e.substring(1,3),16)/255,this.g=parseInt(e.substring(3,5),16)/255,this.b=parseInt(e.substring(5,7),16)/255,e.length===9&&(this.a=parseInt(e.substring(7,9),16)/255),this)}toLinearSpace(e=!1){let t=new n;return this.toLinearSpaceToRef(t,e),t}toLinearSpaceToRef(e,t=!1){return t?(e.r=en(this.r),e.g=en(this.g),e.b=en(this.b)):(e.r=Jr(this.r),e.g=Jr(this.g),e.b=Jr(this.b)),e.a=this.a,this}toGammaSpace(e=!1){let t=new n;return this.toGammaSpaceToRef(t,e),t}toGammaSpaceToRef(e,t=!1){return t?(e.r=rn(this.r),e.g=rn(this.g),e.b=rn(this.b)):(e.r=tn(this.r),e.g=tn(this.g),e.b=tn(this.b)),e.a=this.a,this}static FromHexString(e){return e.substring(0,1)!=="#"||e.length!==9&&e.length!==7?new n(0,0,0,0):new n(0,0,0,1).fromHexString(e)}static Lerp(e,t,r){return n.LerpToRef(e,t,r,new n)}static LerpToRef(e,t,r,a){return a.r=e.r+(t.r-e.r)*r,a.g=e.g+(t.g-e.g)*r,a.b=e.b+(t.b-e.b)*r,a.a=e.a+(t.a-e.a)*r,a}static Hermite(e,t,r,a,i){let s=i*i,o=i*s,l=2*o-3*s+1,c=-2*o+3*s,h=o-2*s+i,f=o-s,_=e.r*l+r.r*c+t.r*h+a.r*f,g=e.g*l+r.g*c+t.g*h+a.g*f,d=e.b*l+r.b*c+t.b*h+a.b*f,m=e.a*l+r.a*c+t.a*h+a.a*f;return new n(_,g,d,m)}static Hermite1stDerivative(e,t,r,a,i){let s=new n;return this.Hermite1stDerivativeToRef(e,t,r,a,i,s),s}static Hermite1stDerivativeToRef(e,t,r,a,i,s){let o=i*i;s.r=(o-i)*6*e.r+(3*o-4*i+1)*t.r+(-o+i)*6*r.r+(3*o-2*i)*a.r,s.g=(o-i)*6*e.g+(3*o-4*i+1)*t.g+(-o+i)*6*r.g+(3*o-2*i)*a.g,s.b=(o-i)*6*e.b+(3*o-4*i+1)*t.b+(-o+i)*6*r.b+(3*o-2*i)*a.b,s.a=(o-i)*6*e.a+(3*o-4*i+1)*t.a+(-o+i)*6*r.a+(3*o-2*i)*a.a}static FromColor3(e,t=1){return new n(e.r,e.g,e.b,t)}static FromArray(e,t=0){return new n(e[t],e[t+1],e[t+2],e[t+3])}static FromArrayToRef(e,t=0,r){r.r=e[t],r.g=e[t+1],r.b=e[t+2],r.a=e[t+3]}static FromInts(e,t,r,a){return new n(e/255,t/255,r/255,a/255)}static CheckColors4(e,t){if(e.length===t*3){let r=[];for(let a=0;a<e.length;a+=3){let i=a/3*4;r[i]=e[a],r[i+1]=e[a+1],r[i+2]=e[a+2],r[i+3]=1}return r}return e}};Dt._V8PerformanceHack=new Dt(.5,.5,.5,.5);Ca=class{};Ca.Color3=Sa(3,Pt.Black);Ca.Color4=Sa(3,()=>new Dt(0,0,0,0));Sc=!1});var wn,$i=k(()=>{Nt();wn=class n{constructor(e,t,r,a){this.normal=new O(e,t,r),this.d=a}asArray(){return[this.normal.x,this.normal.y,this.normal.z,this.d]}clone(){return new n(this.normal.x,this.normal.y,this.normal.z,this.d)}getClassName(){return"Plane"}getHashCode(){let e=this.normal.getHashCode();return e=e*397^(this.d|0),e}normalize(){let e=Math.sqrt(this.normal.x*this.normal.x+this.normal.y*this.normal.y+this.normal.z*this.normal.z),t=0;return e!==0&&(t=1/e),this.normal.x*=t,this.normal.y*=t,this.normal.z*=t,this.d*=t,this}transform(e){let t=n._TmpMatrix;e.invertToRef(t);let r=t.m,a=this.normal.x,i=this.normal.y,s=this.normal.z,o=this.d,l=a*r[0]+i*r[1]+s*r[2]+o*r[3],c=a*r[4]+i*r[5]+s*r[6]+o*r[7],h=a*r[8]+i*r[9]+s*r[10]+o*r[11],f=a*r[12]+i*r[13]+s*r[14]+o*r[15];return new n(l,c,h,f)}dotCoordinate(e){return this.normal.x*e.x+this.normal.y*e.y+this.normal.z*e.z+this.d}copyFromPoints(e,t,r){let a=t.x-e.x,i=t.y-e.y,s=t.z-e.z,o=r.x-e.x,l=r.y-e.y,c=r.z-e.z,h=i*c-s*l,f=s*o-a*c,_=a*l-i*o,g=Math.sqrt(h*h+f*f+_*_),d;return g!==0?d=1/g:d=0,this.normal.x=h*d,this.normal.y=f*d,this.normal.z=_*d,this.d=-(this.normal.x*e.x+this.normal.y*e.y+this.normal.z*e.z),this}isFrontFacingTo(e,t){return O.Dot(this.normal,e)<=t}signedDistanceTo(e){return O.Dot(e,this.normal)+this.d}static FromArray(e){return new n(e[0],e[1],e[2],e[3])}static FromPoints(e,t,r){let a=new n(0,0,0,0);return a.copyFromPoints(e,t,r),a}static FromPositionAndNormal(e,t){let r=new n(0,0,0,0);return this.FromPositionAndNormalToRef(e,t,r)}static FromPositionAndNormalToRef(e,t,r){return r.normal.copyFrom(t),r.normal.normalize(),r.d=-e.dot(r.normal),r}static SignedDistanceToPlaneFromPositionAndNormal(e,t,r){let a=-(t.x*e.x+t.y*e.y+t.z*e.z);return O.Dot(r,t)+a}};wn._TmpMatrix=Ge.Identity()});var Pc=k(()=>{});var Fc,Gc=k(()=>{(function(n){n[n.CW=0]="CW",n[n.CCW=1]="CCW"})(Fc||(Fc={}))});var Rn,Ji=k(()=>{Rn=class n{constructor(e,t){this.width=e,this.height=t}toString(){return`{W: ${this.width}, H: ${this.height}}`}getClassName(){return"Size"}getHashCode(){let e=this.width|0;return e=e*397^(this.height|0),e}copyFrom(e){this.width=e.width,this.height=e.height}copyFromFloats(e,t){return this.width=e,this.height=t,this}set(e,t){return this.copyFromFloats(e,t)}multiplyByFloats(e,t){return new n(this.width*e,this.height*t)}clone(){return new n(this.width,this.height)}equals(e){return e?this.width===e.width&&this.height===e.height:!1}get surface(){return this.width*this.height}static Zero(){return new n(0,0)}add(e){return new n(this.width+e.width,this.height+e.height)}subtract(e){return new n(this.width-e.width,this.height-e.height)}scale(e){return new n(this.width*e,this.height*e)}static Lerp(e,t,r){let a=e.width+(t.width-e.width)*r,i=e.height+(t.height-e.height)*r;return new n(a,i)}}});var Mc=k(()=>{});var Dc=k(()=>{});var Ic=k(()=>{Ac();nn();yn();Pc();Gc();$i();Ji();Nt();Mc();Dc()});var er,Im,hr,fr,En,Ht,Pa=k(()=>{Nt();Ic();er=[Math.sqrt(1/(4*Math.PI)),-Math.sqrt(3/(4*Math.PI)),Math.sqrt(3/(4*Math.PI)),-Math.sqrt(3/(4*Math.PI)),Math.sqrt(15/(4*Math.PI)),-Math.sqrt(15/(4*Math.PI)),Math.sqrt(5/(16*Math.PI)),-Math.sqrt(15/(4*Math.PI)),Math.sqrt(15/(16*Math.PI))],Im=[()=>1,n=>n.y,n=>n.z,n=>n.x,n=>n.x*n.y,n=>n.y*n.z,n=>3*n.z*n.z-1,n=>n.x*n.z,n=>n.x*n.x-n.y*n.y],hr=(n,e)=>er[n]*Im[n](e),fr=[Math.PI,2*Math.PI/3,2*Math.PI/3,2*Math.PI/3,Math.PI/4,Math.PI/4,Math.PI/4,Math.PI/4,Math.PI/4],En=class n{constructor(){this.preScaled=!1,this.l00=O.Zero(),this.l1_1=O.Zero(),this.l10=O.Zero(),this.l11=O.Zero(),this.l2_2=O.Zero(),this.l2_1=O.Zero(),this.l20=O.Zero(),this.l21=O.Zero(),this.l22=O.Zero()}addLight(e,t,r){ge.Vector3[0].set(t.r,t.g,t.b);let a=ge.Vector3[0],i=ge.Vector3[1];a.scaleToRef(r,i),i.scaleToRef(hr(0,e),ge.Vector3[2]),this.l00.addInPlace(ge.Vector3[2]),i.scaleToRef(hr(1,e),ge.Vector3[2]),this.l1_1.addInPlace(ge.Vector3[2]),i.scaleToRef(hr(2,e),ge.Vector3[2]),this.l10.addInPlace(ge.Vector3[2]),i.scaleToRef(hr(3,e),ge.Vector3[2]),this.l11.addInPlace(ge.Vector3[2]),i.scaleToRef(hr(4,e),ge.Vector3[2]),this.l2_2.addInPlace(ge.Vector3[2]),i.scaleToRef(hr(5,e),ge.Vector3[2]),this.l2_1.addInPlace(ge.Vector3[2]),i.scaleToRef(hr(6,e),ge.Vector3[2]),this.l20.addInPlace(ge.Vector3[2]),i.scaleToRef(hr(7,e),ge.Vector3[2]),this.l21.addInPlace(ge.Vector3[2]),i.scaleToRef(hr(8,e),ge.Vector3[2]),this.l22.addInPlace(ge.Vector3[2])}scaleInPlace(e){this.l00.scaleInPlace(e),this.l1_1.scaleInPlace(e),this.l10.scaleInPlace(e),this.l11.scaleInPlace(e),this.l2_2.scaleInPlace(e),this.l2_1.scaleInPlace(e),this.l20.scaleInPlace(e),this.l21.scaleInPlace(e),this.l22.scaleInPlace(e)}convertIncidentRadianceToIrradiance(){this.l00.scaleInPlace(fr[0]),this.l1_1.scaleInPlace(fr[1]),this.l10.scaleInPlace(fr[2]),this.l11.scaleInPlace(fr[3]),this.l2_2.scaleInPlace(fr[4]),this.l2_1.scaleInPlace(fr[5]),this.l20.scaleInPlace(fr[6]),this.l21.scaleInPlace(fr[7]),this.l22.scaleInPlace(fr[8])}convertIrradianceToLambertianRadiance(){this.scaleInPlace(1/Math.PI)}preScaleForRendering(){this.preScaled=!0,this.l00.scaleInPlace(er[0]),this.l1_1.scaleInPlace(er[1]),this.l10.scaleInPlace(er[2]),this.l11.scaleInPlace(er[3]),this.l2_2.scaleInPlace(er[4]),this.l2_1.scaleInPlace(er[5]),this.l20.scaleInPlace(er[6]),this.l21.scaleInPlace(er[7]),this.l22.scaleInPlace(er[8])}updateFromArray(e){return O.FromArrayToRef(e[0],0,this.l00),O.FromArrayToRef(e[1],0,this.l1_1),O.FromArrayToRef(e[2],0,this.l10),O.FromArrayToRef(e[3],0,this.l11),O.FromArrayToRef(e[4],0,this.l2_2),O.FromArrayToRef(e[5],0,this.l2_1),O.FromArrayToRef(e[6],0,this.l20),O.FromArrayToRef(e[7],0,this.l21),O.FromArrayToRef(e[8],0,this.l22),this}updateFromFloatsArray(e){return O.FromFloatsToRef(e[0],e[1],e[2],this.l00),O.FromFloatsToRef(e[3],e[4],e[5],this.l1_1),O.FromFloatsToRef(e[6],e[7],e[8],this.l10),O.FromFloatsToRef(e[9],e[10],e[11],this.l11),O.FromFloatsToRef(e[12],e[13],e[14],this.l2_2),O.FromFloatsToRef(e[15],e[16],e[17],this.l2_1),O.FromFloatsToRef(e[18],e[19],e[20],this.l20),O.FromFloatsToRef(e[21],e[22],e[23],this.l21),O.FromFloatsToRef(e[24],e[25],e[26],this.l22),this}static FromArray(e){return new n().updateFromArray(e)}static FromPolynomial(e){let t=new n;return t.l00=e.xx.scale(.376127).add(e.yy.scale(.376127)).add(e.zz.scale(.376126)),t.l1_1=e.y.scale(.977204),t.l10=e.z.scale(.977204),t.l11=e.x.scale(.977204),t.l2_2=e.xy.scale(1.16538),t.l2_1=e.yz.scale(1.16538),t.l20=e.zz.scale(1.34567).subtract(e.xx.scale(.672834)).subtract(e.yy.scale(.672834)),t.l21=e.zx.scale(1.16538),t.l22=e.xx.scale(1.16538).subtract(e.yy.scale(1.16538)),t.l1_1.scaleInPlace(-1),t.l11.scaleInPlace(-1),t.l2_1.scaleInPlace(-1),t.l21.scaleInPlace(-1),t.scaleInPlace(Math.PI),t}},Ht=class n{constructor(){this.x=O.Zero(),this.y=O.Zero(),this.z=O.Zero(),this.xx=O.Zero(),this.yy=O.Zero(),this.zz=O.Zero(),this.xy=O.Zero(),this.yz=O.Zero(),this.zx=O.Zero()}get preScaledHarmonics(){return this._harmonics||(this._harmonics=En.FromPolynomial(this)),this._harmonics.preScaled||this._harmonics.preScaleForRendering(),this._harmonics}addAmbient(e){ge.Vector3[0].copyFromFloats(e.r,e.g,e.b);let t=ge.Vector3[0];this.xx.addInPlace(t),this.yy.addInPlace(t),this.zz.addInPlace(t),this._harmonics=null}scaleInPlace(e){this.x.scaleInPlace(e),this.y.scaleInPlace(e),this.z.scaleInPlace(e),this.xx.scaleInPlace(e),this.yy.scaleInPlace(e),this.zz.scaleInPlace(e),this.yz.scaleInPlace(e),this.zx.scaleInPlace(e),this.xy.scaleInPlace(e),this._harmonics=null}updateFromHarmonics(e){return this.x.copyFrom(e.l11),this.x.scaleInPlace(1.02333).scaleInPlace(-1),this.y.copyFrom(e.l1_1),this.y.scaleInPlace(1.02333).scaleInPlace(-1),this.z.copyFrom(e.l10),this.z.scaleInPlace(1.02333),this.xx.copyFrom(e.l00),ge.Vector3[0].copyFrom(e.l20).scaleInPlace(.247708),ge.Vector3[1].copyFrom(e.l22).scaleInPlace(.429043),this.xx.scaleInPlace(.886277).subtractInPlace(ge.Vector3[0]).addInPlace(ge.Vector3[1]),this.yy.copyFrom(e.l00),this.yy.scaleInPlace(.886277).subtractInPlace(ge.Vector3[0]).subtractInPlace(ge.Vector3[1]),this.zz.copyFrom(e.l00),ge.Vector3[0].copyFrom(e.l20).scaleInPlace(.495417),this.zz.scaleInPlace(.886277).addInPlace(ge.Vector3[0]),this.yz.copyFrom(e.l2_1),this.yz.scaleInPlace(.858086).scaleInPlace(-1),this.zx.copyFrom(e.l21),this.zx.scaleInPlace(.858086).scaleInPlace(-1),this.xy.copyFrom(e.l2_2),this.xy.scaleInPlace(.858086),this.scaleInPlace(1/Math.PI),this._harmonics=e,this}static FromHarmonics(e){return new n().updateFromHarmonics(e)}static FromArray(e){let t=new n;return O.FromArrayToRef(e[0],0,t.x),O.FromArrayToRef(e[1],0,t.y),O.FromArrayToRef(e[2],0,t.z),O.FromArrayToRef(e[3],0,t.xx),O.FromArrayToRef(e[4],0,t.yy),O.FromArrayToRef(e[5],0,t.zz),O.FromArrayToRef(e[6],0,t.yz),O.FromArrayToRef(e[7],0,t.zx),O.FromArrayToRef(e[8],0,t.xy),t}}});function he(n,e,t,r,a,i){function s(T){if(T!==void 0&&typeof T!="function")throw new TypeError("Function expected");return T}for(var o=r.kind,l=o==="getter"?"get":o==="setter"?"set":"value",c=!e&&n?r.static?n:n.prototype:null,h=e||(c?Object.getOwnPropertyDescriptor(c,r.name):{}),f,_=!1,g=t.length-1;g>=0;g--){var d={};for(var m in r)d[m]=m==="access"?{}:r[m];for(var m in r.access)d.access[m]=r.access[m];d.addInitializer=function(T){if(_)throw new TypeError("Cannot add initializers after decoration has completed");i.push(s(T||null))};var v=(0,t[g])(o==="accessor"?{get:h.get,set:h.set}:h[l],d);if(o==="accessor"){if(v===void 0)continue;if(v===null||typeof v!="object")throw new TypeError("Object expected");(f=s(v.get))&&(h.get=f),(f=s(v.set))&&(h.set=f),(f=s(v.init))&&a.unshift(f)}else(f=s(v))&&(o==="field"?a.unshift(f):h[l]=f)}c&&Object.defineProperty(c,r.name,h),_=!0}function te(n,e,t){for(var r=arguments.length>2,a=0;a<e.length;a++)t=r?e[a].call(n,t):e[a].call(n);return r?t:void 0}var Fa=k(()=>{});function Lc(n,e){return Object.prototype.hasOwnProperty.call(n,e)}function Bm(){let n=Symbol.metadata;return n||(n=Symbol("Symbol.metadata"),Object.defineProperty(Symbol,"metadata",{configurable:!0,writable:!0,value:n})),n}function Lm(n){return typeof n=="function"?n:n?.constructor}function Uc(n){if(!n)throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Oc)}) polyfill must run before decorated classes are evaluated.`);return Lc(n,An)||(n[An]={}),n[An]}function Ga(n){let e=Lm(n),t=e?e[Oc]:void 0;if(!t)return{};let r=Bc.get(t);if(r)return r;let a={},i=[],s=t;for(;s;)i.push(s),s=Object.getPrototypeOf(s);for(let o of i)if(Lc(o,An)){let l=o[An];for(let c in l)a[c]=l[c]}return Bc.set(t,a),a}var An,Bc,Oc,es=k(()=>{An="__bjs_serializable__",Bc=new WeakMap;Oc=Bm()});function ts(n,e){return(t,r)=>{if(!r.metadata)return;let a=String(r.name),i=Uc(r.metadata);i[a]||(i[a]={type:n,sourceName:e})}}function _e(n){return ts(0,n)}function zc(n){return ts(1,n)}function kc(n){return ts(8,n)}function Nc(n,e,t){let r=String(e.name),a=null,i=function(...s){if(a===null){a=n,typeof _native<"u"&&_native[r]&&(a=t(_native[r],n));let o=this&&(e.static?this:Object.getPrototypeOf(this));o?.[r]===i&&(o[r]=a)}return a.apply(this,s)};return i}function Om(n,e){return Nc(n,e,t=>t)}var Ma=k(()=>{es();Om.filter=function(n){return(e,t)=>Nc(e,t,(r,a)=>function(...i){return n(...i)?r(...i):a.apply(this,i)})}});function Da(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,n=>{let e=Math.random()*16|0;return(n==="x"?e:e&3|8).toString(16)})}var rs=k(()=>{});var Ia,Hc=k(()=>{Ji();Ia=class n{get wrapU(){return this._wrapU}set wrapU(e){this._wrapU=e}get wrapV(){return this._wrapV}set wrapV(e){this._wrapV=e}get coordinatesMode(){return 0}get isCube(){return this._texture?this._texture.isCube:!1}set isCube(e){this._texture&&(this._texture.isCube=e)}get is3D(){return this._texture?this._texture.is3D:!1}set is3D(e){this._texture&&(this._texture.is3D=e)}get is2DArray(){return this._texture?this._texture.is2DArray:!1}set is2DArray(e){this._texture&&(this._texture.is2DArray=e)}getClassName(){return"ThinTexture"}static _IsRenderTargetWrapper(e){return e?.shareDepth!==void 0}constructor(e){this._wrapU=1,this._wrapV=1,this.wrapR=1,this.anisotropicFilteringLevel=4,this.delayLoadState=0,this._texture=null,this._engine=null,this._cachedSize=Rn.Zero(),this._cachedBaseSize=Rn.Zero(),this._initialSamplingMode=2,this._texture=n._IsRenderTargetWrapper(e)?e.texture:e,this._texture&&(this._engine=this._texture.getEngine(),this.wrapU=this._texture._cachedWrapU??this.wrapU,this.wrapV=this._texture._cachedWrapV??this.wrapV,this.wrapR=this._texture._cachedWrapR??this.wrapR)}isReady(){return this.delayLoadState===4?(this.delayLoad(),!1):this._texture?this._texture.isReady:!1}delayLoad(){}getInternalTexture(){return this._texture}getSize(){if(this._texture){if(this._texture.width)return this._cachedSize.width=this._texture.width,this._cachedSize.height=this._texture.height,this._cachedSize;if(this._texture._size)return this._cachedSize.width=this._texture._size,this._cachedSize.height=this._texture._size,this._cachedSize}return this._cachedSize}getBaseSize(){return!this.isReady()||!this._texture?(this._cachedBaseSize.width=0,this._cachedBaseSize.height=0,this._cachedBaseSize):this._texture._size?(this._cachedBaseSize.width=this._texture._size,this._cachedBaseSize.height=this._texture._size,this._cachedBaseSize):(this._cachedBaseSize.width=this._texture.baseWidth,this._cachedBaseSize.height=this._texture.baseHeight,this._cachedBaseSize)}get samplingMode(){return this._texture?this._texture.samplingMode:this._initialSamplingMode}updateSamplingMode(e,t=!1){this._texture&&this._engine&&this._engine.updateTextureSamplingMode(e,this._texture,this._texture.generateMipMaps&&t)}releaseInternalTexture(){this._texture&&(this._texture.dispose(),this._texture=null)}dispose(){this._texture&&(this.releaseInternalTexture(),this._engine=null)}}});var Ba,Wc=k(()=>{Ba=class n{static Eval(e,t){return e.match(/\([^()]*\)/g)?e=e.replace(/\([^()]*\)/g,r=>(r=r.slice(1,r.length-1),n._HandleParenthesisContent(r,t))):e=n._HandleParenthesisContent(e,t),e==="true"?!0:e==="false"?!1:n.Eval(e,t)}static _HandleParenthesisContent(e,t){t=t||(i=>i==="true");let r,a=e.split("||");for(let i in a){if(r)break;if(Object.prototype.hasOwnProperty.call(a,i)){let s=n._SimplifyNegation(a[i].trim()),o=s.split("&&");if(o.length>1)for(let l=0;l<o.length;++l){let c=n._SimplifyNegation(o[l].trim());if(c!=="true"&&c!=="false"?c[0]==="!"?r=!t(c.substring(1)):r=t(c):r=c==="true",!r){s="false";break}}if(r||s==="true"){r=!0;break}s!=="true"&&s!=="false"?s[0]==="!"?r=!t(s.substring(1)):r=t(s):r=s==="true"}}return r?"true":"false"}static _SimplifyNegation(e){return e=e.replace(/^[\s!]+/,t=>(t=t.replace(/[\s]/g,()=>""),t.length%2?"!":"")),e=e.trim(),e==="!true"?e="false":e==="!false"&&(e="true"),e}}});var Wt,Vc=k(()=>{Wc();Wt=class n{static EnableFor(e){e._tags=e._tags||{},e.hasTags=()=>n.HasTags(e),e.addTags=t=>n.AddTagsTo(e,t),e.removeTags=t=>n.RemoveTagsFrom(e,t),e.matchesTagsQuery=t=>n.MatchesQuery(e,t)}static DisableFor(e){delete e._tags,delete e.hasTags,delete e.addTags,delete e.removeTags,delete e.matchesTagsQuery}static HasTags(e){if(!e._tags)return!1;let t=e._tags;for(let r in t)if(Object.prototype.hasOwnProperty.call(t,r))return!0;return!1}static GetTags(e,t=!0){if(!e._tags)return null;if(t){let r=[];for(let a in e._tags)Object.prototype.hasOwnProperty.call(e._tags,a)&&e._tags[a]===!0&&r.push(a);return r.join(" ")}else return e._tags}static AddTagsTo(e,t){if(!t||typeof t!="string")return;let r=t.split(" ");for(let a of r)n._AddTagTo(e,a)}static _AddTagTo(e,t){t=t.trim(),!(t===""||t==="true"||t==="false")&&(t.match(/[\s]/)||t.match(/^([!]|([|]|[&]){2})/)||(n.EnableFor(e),e._tags[t]=!0))}static RemoveTagsFrom(e,t){if(!n.HasTags(e))return;let r=t.split(" ");for(let a in r)n._RemoveTagFrom(e,r[a])}static _RemoveTagFrom(e,t){delete e._tags[t]}static MatchesQuery(e,t){return t===void 0?!0:t===""?n.HasTags(e):Ba.Eval(t,r=>n.HasTags(e)&&e._tags[r])}}});var Xc,ht,La=k(()=>{Tr();Vc();nn();Nt();es();Xc=function(n,e,t,r={}){let a=n();Wt&&Wt.HasTags(e)&&Wt.AddTagsTo(a,Wt.GetTags(e,!0));let i=Ga(a),s={};for(let o in i){if(r.excludedProperties?.includes(o))continue;let l=i[o],c=e[o],h=l.type;if(c!=null&&(o!=="uniqueId"||ht.AllowLoadingUniqueId))switch(h){case 0:case 6:case 9:case 11:typeof c.slice=="function"?a[o]=c.slice():a[o]=c;break;case 1:r.cloneTexturesOnlyOnce&&s[c.uniqueId]?a[o]=s[c.uniqueId]:(a[o]=t||c.isRenderTarget?c:c.clone(),s[c.uniqueId]=a[o]);break;case 2:case 3:case 4:case 5:case 7:case 8:case 10:case 12:case 13:a[o]=t?c:c.clone();break}}return a},ht=class n{static AppendSerializedAnimations(e,t){if(e.animations){t.animations=[];for(let r=0;r<e.animations.length;r++){let a=e.animations[r];t.animations.push(a.serialize())}}}static Serialize(e,t){t||(t={}),Wt&&(t.tags=Wt.GetTags(e));let r=Ga(e);for(let a in r){let i=r[a],s=i.sourceName||a,o=i.type,l=e[a];if(l!=null&&(a!=="uniqueId"||n.AllowLoadingUniqueId))switch(o){case 0:Array.isArray(l)?t[s]=l.slice():t[s]=l;break;case 1:t[s]=l.serialize();break;case 2:t[s]=l.asArray();break;case 3:t[s]=l.serialize();break;case 4:t[s]=l.asArray();break;case 5:t[s]=l.asArray();break;case 6:t[s]=l.id;break;case 7:t[s]=l.serialize();break;case 8:t[s]=l.asArray();break;case 9:t[s]=l.serialize();break;case 10:t[s]=l.asArray();break;case 11:t[s]=l.id;break;case 12:t[s]=l.asArray();break;case 13:t[s]=l.asArray();break}}return t}static ParseProperties(e,t,r,a){a||(a="");let i=Ga(t);for(let s in i){let o=i[s],l=e[o.sourceName||s],c=o.type;if(l!=null&&(s!=="uniqueId"||n.AllowLoadingUniqueId)){let h=t;switch(c){case 0:h[s]=l;break;case 1:r&&(h[s]=n._TextureParser(l,r,a));break;case 2:h[s]=Pt.FromArray(l);break;case 3:h[s]=n._FresnelParametersParser(l);break;case 4:h[s]=Mt.FromArray(l);break;case 5:h[s]=O.FromArray(l);break;case 6:r&&(h[s]=r.getLastMeshById(l));break;case 7:h[s]=n._ColorCurvesParser(l);break;case 8:h[s]=Dt.FromArray(l);break;case 9:h[s]=n._ImageProcessingConfigurationParser(l);break;case 10:h[s]=bt.FromArray(l);break;case 11:r&&(h[s]=r.getCameraById(l));break;case 12:h[s]=Ge.FromArray(l);break;case 13:h[s]=Jt.FromArray(l);break}}}}static Parse(e,t,r,a=null){let i=e();return Wt&&Wt.AddTagsTo(i,t.tags),n.ParseProperties(t,i,r,a),i}static Clone(e,t,r={}){return Xc(e,t,!1,r)}static Instanciate(e,t){return Xc(e,t,!0)}};ht.AllowLoadingUniqueId=!1;ht._ImageProcessingConfigurationParser=n=>{throw Oe("ImageProcessingConfiguration")};ht._FresnelParametersParser=n=>{throw Oe("FresnelParameters")};ht._ColorCurvesParser=n=>{throw Oe("ColorCurves")};ht._TextureParser=(n,e,t)=>{throw Oe("Texture")}});var Kc,wt,Sn=k(()=>{Fa();Ma();Zt();Nt();Rr();rs();Hc();La();Tr();wt=(()=>{var n;let e=Ia,t=[],r,a=[],i=[],s,o=[],l=[],c,h=[],f=[],_,g=[],d=[],m,v=[],T=[],b,C=[],A=[],x,R=[],E=[],G,I=[],F=[],N,H=[],q=[],B,$=[],se=[],ve,Ee,Se,ze=[],De=[],Ie,st=[],Be=[],D,Z,ie,be,Me,fe=[],S=[],U,re=[],de=[],ue,Ce,Qe,ke,Ne,$e=[],tt=[];return n=class extends e{set hasAlpha(P){this._hasAlpha!==P&&(this._hasAlpha=P,this._scene&&this._scene.markAllMaterialsAsDirty(1,ee=>ee.hasTexture(this)))}get hasAlpha(){return this._hasAlpha}set getAlphaFromRGB(P){this._getAlphaFromRGB!==P&&(this._getAlphaFromRGB=P,this._scene&&this._scene.markAllMaterialsAsDirty(1,ee=>ee.hasTexture(this)))}get getAlphaFromRGB(){return this._getAlphaFromRGB}set coordinatesIndex(P){this._coordinatesIndex!==P&&(this._coordinatesIndex=P,this._scene&&this._scene.markAllMaterialsAsDirty(1,ee=>ee.hasTexture(this)))}get coordinatesIndex(){return this._coordinatesIndex}set coordinatesMode(P){this._coordinatesMode!==P&&(this._coordinatesMode=P,this._scene&&this._scene.markAllMaterialsAsDirty(1,ee=>ee.hasTexture(this)))}get coordinatesMode(){return this._coordinatesMode}get wrapU(){return this._wrapU}set wrapU(P){this._wrapU=P}get wrapV(){return this._wrapV}set wrapV(P){this._wrapV=P}get isCube(){return this._texture?this._texture.isCube:this._isCube}set isCube(P){this._texture?this._texture.isCube=P:this._isCube=P}get is3D(){return this._texture?this._texture.is3D:!1}set is3D(P){this._texture&&(this._texture.is3D=P)}get is2DArray(){return this._texture?this._texture.is2DArray:!1}set is2DArray(P){this._texture&&(this._texture.is2DArray=P)}get gammaSpace(){if(this._texture)this._texture._gammaSpace===null&&(this._texture._gammaSpace=this._gammaSpace);else return this._gammaSpace;return this._texture._gammaSpace&&!this._texture._useSRGBBuffer}set gammaSpace(P){if(this._texture){if(this._texture._gammaSpace===P)return;this._texture._gammaSpace=P}else{if(this._gammaSpace===P)return;this._gammaSpace=P}this.getScene()?.markAllMaterialsAsDirty(1,ee=>ee.hasTexture(this))}get isRGBD(){return this._texture!=null&&this._texture._isRGBD}set isRGBD(P){P!==this.isRGBD&&(this._texture&&(this._texture._isRGBD=P),this.getScene()?.markAllMaterialsAsDirty(1,ee=>ee.hasTexture(this)))}get noMipmap(){return!1}get lodGenerationOffset(){return this._texture?this._texture._lodGenerationOffset:0}set lodGenerationOffset(P){this._texture&&(this._texture._lodGenerationOffset=P)}get lodGenerationScale(){return this._texture?this._texture._lodGenerationScale:0}set lodGenerationScale(P){this._texture&&(this._texture._lodGenerationScale=P)}get linearSpecularLOD(){return this._texture?this._texture._linearSpecularLOD:!1}set linearSpecularLOD(P){this._texture&&(this._texture._linearSpecularLOD=P)}get irradianceTexture(){return this._texture?this._texture._irradianceTexture:null}set irradianceTexture(P){this._texture&&(this._texture._irradianceTexture=P)}get uid(){return this._uid||(this._uid=Da()),this._uid}toString(){return this.name}getClassName(){return"BaseTexture"}set onDispose(P){this._onDisposeObserver&&this.onDisposeObservable.remove(this._onDisposeObserver),this._onDisposeObserver=this.onDisposeObservable.add(P)}get isBlocking(){return!0}get loadingError(){return this._loadingError}get errorObject(){return this._errorObject}constructor(P,ee=null){super(null),this.uniqueId=(te(this,t),te(this,a,void 0)),this.name=(te(this,i),te(this,o,void 0)),this.displayName=(te(this,l),te(this,h,void 0)),this.metadata=(te(this,f),te(this,g,null)),this._internalMetadata=te(this,d),this.reservedDataStore=null,this._hasAlpha=te(this,v,!1),this._getAlphaFromRGB=(te(this,T),te(this,C,!1)),this.level=(te(this,A),te(this,R,1)),this._coordinatesIndex=(te(this,E),te(this,I,0)),this.optimizeUVAllocation=(te(this,F),te(this,H,!0)),this._coordinatesMode=(te(this,q),te(this,$,0)),this.wrapR=(te(this,se),te(this,ze,1)),this.anisotropicFilteringLevel=(te(this,De),te(this,st,n.DEFAULT_ANISOTROPIC_FILTERING_LEVEL)),this._isCube=(te(this,Be),!1),this._gammaSpace=!0,this.invertZ=te(this,fe,!1),this.lodLevelInAlpha=(te(this,S),te(this,re,!1)),this._dominantDirection=(te(this,de),null),this.isRenderTarget=te(this,$e,!1),this._prefiltered=(te(this,tt),!1),this._forceSerialize=!1,this.animations=[],this.onDisposeObservable=new xe,this._onDisposeObserver=null,this._scene=null,this._uid=null,this._parentContainer=null,this._loadingError=!1,P?n._IsScene(P)?this._scene=P:this._engine=P:this._scene=Re.LastCreatedScene,this._scene&&(this.uniqueId=this._scene.getUniqueId(),this._scene.addTexture(this),this._engine=this._scene.getEngine()),this._texture=ee,this._uid=null}getScene(){return this._scene}_getEngine(){return this._engine}getTextureMatrix(){return Ge.IdentityReadOnly}getReflectionTextureMatrix(){return Ge.IdentityReadOnly}getRefractionTextureMatrix(){return this.getReflectionTextureMatrix()}isReadyOrNotBlocking(){return!this.isBlocking||this.isReady()||this.loadingError}scale(P){}get canRescale(){return!1}_getFromCache(P,ee,He,We,Ue,Ke){let Je=this._getEngine();if(!Je)return null;let Ve=Je._getUseSRGBBuffer(!!Ue,ee),Ae=Je.getLoadedTexturesCache();for(let Et=0;Et<Ae.length;Et++){let nt=Ae[Et];if(!(nt._loadError&&!nt.isReady)&&(Ue===void 0||Ve===nt._useSRGBBuffer)&&(We===void 0||We===nt.invertY)&&nt.url===P&&nt.generateMipMaps===!ee&&(!He||He===nt.samplingMode)&&(Ke===void 0||Ke===nt.isCube))return nt.incrementReferences(),nt}return null}_rebuild(P=!1){}clone(){return null}get textureType(){return this._texture&&this._texture.type!==void 0?this._texture.type:0}get textureFormat(){return this._texture&&this._texture.format!==void 0?this._texture.format:5}_markAllSubMeshesAsTexturesDirty(){let P=this.getScene();P&&P.markAllMaterialsAsDirty(1)}readPixels(P=0,ee=0,He=null,We=!0,Ue=!1,Ke=0,Je=0,Ve=Number.MAX_VALUE,Ae=Number.MAX_VALUE){if(!this._texture)return null;let Et=this._getEngine();if(!Et)return null;let nt=this.getSize(),At=nt.width,qt=nt.height;ee!==0&&(At=At/Math.pow(2,ee),qt=qt/Math.pow(2,ee),At=Math.round(At),qt=Math.round(qt)),Ve=Math.min(At,Ve),Ae=Math.min(qt,Ae);try{return this._texture.isCube||this._texture.is2DArray?Et._readTexturePixels(this._texture,Ve,Ae,P,ee,He,We,Ue,Ke,Je):Et._readTexturePixels(this._texture,Ve,Ae,-1,ee,He,We,Ue,Ke,Je)}catch{return null}}_readPixelsSync(P=0,ee=0,He=null,We=!0,Ue=!1){if(!this._texture)return null;let Ke=this.getSize(),Je=Ke.width,Ve=Ke.height,Ae=this._getEngine();if(!Ae)return null;ee!=0&&(Je=Je/Math.pow(2,ee),Ve=Ve/Math.pow(2,ee),Je=Math.round(Je),Ve=Math.round(Ve));try{return this._texture.isCube?Ae._readTexturePixelsSync(this._texture,Je,Ve,P,ee,He,We,Ue):Ae._readTexturePixelsSync(this._texture,Je,Ve,-1,ee,He,We,Ue)}catch{return null}}get _lodTextureHigh(){return this._texture?this._texture._lodTextureHigh:null}get _lodTextureMid(){return this._texture?this._texture._lodTextureMid:null}get _lodTextureLow(){return this._texture?this._texture._lodTextureLow:null}dispose(){if(this._scene){this._scene.stopAnimation&&this._scene.stopAnimation(this),this._scene.removePendingData(this);let P=this._scene.textures.indexOf(this);if(P>=0&&this._scene.textures.splice(P,1),this._scene.onTextureRemovedObservable.notifyObservers(this),this._scene=null,this._parentContainer){let ee=this._parentContainer.textures.indexOf(this);ee>-1&&this._parentContainer.textures.splice(ee,1),this._parentContainer=null}}this.onDisposeObservable.notifyObservers(this),this.onDisposeObservable.clear(),this.metadata=null,super.dispose()}serialize(P=!1){if(!this.name&&!P)return null;let ee=ht.Serialize(this);return ht.AppendSerializedAnimations(this,ee),ee}static WhenAllReady(P,ee){let He=P.length;if(He===0){ee();return}for(let We=0;We<P.length;We++){let Ue=P[We];if(Ue.isReady())--He===0&&ee();else{let Ke=Ue.onLoadObservable;Ke?Ke.addOnce(()=>{--He===0&&ee()}):--He===0&&ee()}}}static _IsScene(P){return P.getClassName()==="Scene"}},(()=>{let Te=typeof Symbol=="function"&&Symbol.metadata?Object.create(e[Symbol.metadata]??null):void 0;r=[_e()],s=[_e()],c=[_e()],_=[_e()],m=[_e("hasAlpha")],b=[_e("getAlphaFromRGB")],x=[_e()],G=[_e("coordinatesIndex")],N=[_e()],B=[_e("coordinatesMode")],ve=[_e()],Ee=[_e()],Se=[_e()],Ie=[_e()],D=[_e()],Z=[_e()],ie=[_e()],be=[_e()],Me=[_e()],U=[_e()],ue=[_e()],Ce=[_e()],Qe=[_e()],ke=[zc()],Ne=[_e()],he(n,null,ve,{kind:"getter",name:"wrapU",static:!1,private:!1,access:{has:P=>"wrapU"in P,get:P=>P.wrapU},metadata:Te},null,t),he(n,null,Ee,{kind:"getter",name:"wrapV",static:!1,private:!1,access:{has:P=>"wrapV"in P,get:P=>P.wrapV},metadata:Te},null,t),he(n,null,D,{kind:"getter",name:"isCube",static:!1,private:!1,access:{has:P=>"isCube"in P,get:P=>P.isCube},metadata:Te},null,t),he(n,null,Z,{kind:"getter",name:"is3D",static:!1,private:!1,access:{has:P=>"is3D"in P,get:P=>P.is3D},metadata:Te},null,t),he(n,null,ie,{kind:"getter",name:"is2DArray",static:!1,private:!1,access:{has:P=>"is2DArray"in P,get:P=>P.is2DArray},metadata:Te},null,t),he(n,null,be,{kind:"getter",name:"gammaSpace",static:!1,private:!1,access:{has:P=>"gammaSpace"in P,get:P=>P.gammaSpace},metadata:Te},null,t),he(n,null,ue,{kind:"getter",name:"lodGenerationOffset",static:!1,private:!1,access:{has:P=>"lodGenerationOffset"in P,get:P=>P.lodGenerationOffset},metadata:Te},null,t),he(n,null,Ce,{kind:"getter",name:"lodGenerationScale",static:!1,private:!1,access:{has:P=>"lodGenerationScale"in P,get:P=>P.lodGenerationScale},metadata:Te},null,t),he(n,null,Qe,{kind:"getter",name:"linearSpecularLOD",static:!1,private:!1,access:{has:P=>"linearSpecularLOD"in P,get:P=>P.linearSpecularLOD},metadata:Te},null,t),he(n,null,ke,{kind:"getter",name:"irradianceTexture",static:!1,private:!1,access:{has:P=>"irradianceTexture"in P,get:P=>P.irradianceTexture},metadata:Te},null,t),he(null,null,r,{kind:"field",name:"uniqueId",static:!1,private:!1,access:{has:P=>"uniqueId"in P,get:P=>P.uniqueId,set:(P,ee)=>{P.uniqueId=ee}},metadata:Te},a,i),he(null,null,s,{kind:"field",name:"name",static:!1,private:!1,access:{has:P=>"name"in P,get:P=>P.name,set:(P,ee)=>{P.name=ee}},metadata:Te},o,l),he(null,null,c,{kind:"field",name:"displayName",static:!1,private:!1,access:{has:P=>"displayName"in P,get:P=>P.displayName,set:(P,ee)=>{P.displayName=ee}},metadata:Te},h,f),he(null,null,_,{kind:"field",name:"metadata",static:!1,private:!1,access:{has:P=>"metadata"in P,get:P=>P.metadata,set:(P,ee)=>{P.metadata=ee}},metadata:Te},g,d),he(null,null,m,{kind:"field",name:"_hasAlpha",static:!1,private:!1,access:{has:P=>"_hasAlpha"in P,get:P=>P._hasAlpha,set:(P,ee)=>{P._hasAlpha=ee}},metadata:Te},v,T),he(null,null,b,{kind:"field",name:"_getAlphaFromRGB",static:!1,private:!1,access:{has:P=>"_getAlphaFromRGB"in P,get:P=>P._getAlphaFromRGB,set:(P,ee)=>{P._getAlphaFromRGB=ee}},metadata:Te},C,A),he(null,null,x,{kind:"field",name:"level",static:!1,private:!1,access:{has:P=>"level"in P,get:P=>P.level,set:(P,ee)=>{P.level=ee}},metadata:Te},R,E),he(null,null,G,{kind:"field",name:"_coordinatesIndex",static:!1,private:!1,access:{has:P=>"_coordinatesIndex"in P,get:P=>P._coordinatesIndex,set:(P,ee)=>{P._coordinatesIndex=ee}},metadata:Te},I,F),he(null,null,N,{kind:"field",name:"optimizeUVAllocation",static:!1,private:!1,access:{has:P=>"optimizeUVAllocation"in P,get:P=>P.optimizeUVAllocation,set:(P,ee)=>{P.optimizeUVAllocation=ee}},metadata:Te},H,q),he(null,null,B,{kind:"field",name:"_coordinatesMode",static:!1,private:!1,access:{has:P=>"_coordinatesMode"in P,get:P=>P._coordinatesMode,set:(P,ee)=>{P._coordinatesMode=ee}},metadata:Te},$,se),he(null,null,Se,{kind:"field",name:"wrapR",static:!1,private:!1,access:{has:P=>"wrapR"in P,get:P=>P.wrapR,set:(P,ee)=>{P.wrapR=ee}},metadata:Te},ze,De),he(null,null,Ie,{kind:"field",name:"anisotropicFilteringLevel",static:!1,private:!1,access:{has:P=>"anisotropicFilteringLevel"in P,get:P=>P.anisotropicFilteringLevel,set:(P,ee)=>{P.anisotropicFilteringLevel=ee}},metadata:Te},st,Be),he(null,null,Me,{kind:"field",name:"invertZ",static:!1,private:!1,access:{has:P=>"invertZ"in P,get:P=>P.invertZ,set:(P,ee)=>{P.invertZ=ee}},metadata:Te},fe,S),he(null,null,U,{kind:"field",name:"lodLevelInAlpha",static:!1,private:!1,access:{has:P=>"lodLevelInAlpha"in P,get:P=>P.lodLevelInAlpha,set:(P,ee)=>{P.lodLevelInAlpha=ee}},metadata:Te},re,de),he(null,null,Ne,{kind:"field",name:"isRenderTarget",static:!1,private:!1,access:{has:P=>"isRenderTarget"in P,get:P=>P.isRenderTarget,set:(P,ee)=>{P.isRenderTarget=ee}},metadata:Te},$e,tt),Te&&Object.defineProperty(n,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:Te})})(),n.DEFAULT_ANISOTROPIC_FILTERING_LEVEL=4,n})();(Kc=wt.prototype).forceSphericalPolynomialsRecompute??(Kc.forceSphericalPolynomialsRecompute=$o("BaseTexture","forceSphericalPolynomialsRecompute"));Object.getOwnPropertyDescriptor(wt.prototype,"sphericalPolynomial")||Object.defineProperty(wt.prototype,"sphericalPolynomial",Jo("BaseTexture","sphericalPolynomial"))});var ns=k(()=>{Pa()});var Cr,ur,as=k(()=>{Nt();Ar();ns();yn();nn();Cr=class{constructor(e,t,r,a){this.name=e,this.worldAxisForNormal=t,this.worldAxisForFileX=r,this.worldAxisForFileY=a}},ur=class{static _NearestPow2Floor(e){return e<=1?1:1<<Math.floor(Math.log2(e))}static ConvertCubeMapTextureToSphericalPolynomial(e){if(!e.isCube)return null;e.getScene()?.getEngine().flushFramebuffer();let t=e.getSize().width,r=e._sphericalPolynomialTargetSize,a=r>0?this._NearestPow2Floor(r):0,i=!e.noMipmap&&e._texture?.generateMipMaps===!0,s=a>0&&a<t&&i,o=s?Math.max(0,Math.round(Math.log2(t/a))):0,l=s?Math.max(1,Math.floor(t/Math.pow(2,o))):t,c=e.readPixels(0,o,void 0,!1),h=e.readPixels(1,o,void 0,!1),f,_;e.isRenderTarget?(f=e.readPixels(3,o,void 0,!1),_=e.readPixels(2,o,void 0,!1)):(f=e.readPixels(2,o,void 0,!1),_=e.readPixels(3,o,void 0,!1));let g=e.readPixels(4,o,void 0,!1),d=e.readPixels(5,o,void 0,!1),m=e.gammaSpace,v=5,T=a>0&&a<t&&!s;return new Promise(b=>{Promise.all([h,c,f,_,g,d]).then(([C,A,x,R,E,G])=>{let I=l;T&&(C=this._DownsampleFace(C,t,a,4),A=this._DownsampleFace(A,t,a,4),x=this._DownsampleFace(x,t,a,4),R=this._DownsampleFace(R,t,a,4),E=this._DownsampleFace(E,t,a,4),G=this._DownsampleFace(G,t,a,4),I=a);let F={size:I,right:A,left:C,up:x,down:R,front:E,back:G,format:v,type:C instanceof Float32Array?1:0,gammaSpace:m};b(this.ConvertCubeMapToSphericalPolynomial(F))})})}static _AreaElement(e,t){return Math.atan2(e*t,Math.sqrt(e*e+t*t+1))}static _DownsampleFace(e,t,r,a){let i=e instanceof Float32Array?e:Float32Array.from(e),s=r*r*a,o=new Float32Array(s),l=t/r,c=1/(l*l);for(let _=0;_<r;_++){let g=Math.floor(_*l),d=Math.floor((_+1)*l);for(let m=0;m<r;m++){let v=Math.floor(m*l),T=Math.floor((m+1)*l),b=(_*r+m)*a;for(let C=0;C<a;C++){let A=0;for(let x=g;x<d;x++)for(let R=v;R<T;R++)A+=i[(x*t+R)*a+C];o[b+C]=A*c}}}if(e instanceof Float32Array)return o;let h=e.constructor,f=new h(s);for(let _=0;_<s;_++)f[_]=o[_]+.5|0;return f}static ConvertCubeMapToSphericalPolynomial(e,t=0){let r=t>0?this._NearestPow2Floor(t):0;if(r>0&&e.size>r){let d=e.format===5?4:3,m=["right","left","up","down","front","back"],v={};for(let T of m)v[T]=this._DownsampleFace(e[T],e.size,r,d);e={...e,...v,size:r}}let a=new En,i=0,s=2/e.size,o=s,l=.5*s,c=l-1;for(let d=0;d<6;d++){let m=this._FileFaces[d],v=e[m.name],T=c,b=e.format===5?4:3;for(let C=0;C<e.size;C++){let A=c;for(let x=0;x<e.size;x++){let R=m.worldAxisForFileX.scale(A).add(m.worldAxisForFileY.scale(T)).add(m.worldAxisForNormal);R.normalize();let E=this._AreaElement(A-l,T-l)-this._AreaElement(A-l,T+l)-this._AreaElement(A+l,T-l)+this._AreaElement(A+l,T+l),G=v[C*e.size*b+x*b+0],I=v[C*e.size*b+x*b+1],F=v[C*e.size*b+x*b+2];isNaN(G)&&(G=0),isNaN(I)&&(I=0),isNaN(F)&&(F=0),e.type===0&&(G/=255,I/=255,F/=255),e.gammaSpace&&(G=Math.pow(ye(G),jr),I=Math.pow(ye(I),jr),F=Math.pow(ye(F),jr));let N=this.MAX_HDRI_VALUE;if(this.PRESERVE_CLAMPED_COLORS){let q=Math.max(G,I,F);if(q>N){let B=N/q;G*=B,I*=B,F*=B}}else G=ye(G,0,N),I=ye(I,0,N),F=ye(F,0,N);let H=new Pt(G,I,F);a.addLight(R,H,E),i+=E,A+=s}T+=o}}let g=4*Math.PI*6/6/i;return a.scaleInPlace(g),a.convertIncidentRadianceToIrradiance(),a.convertIrradianceToLambertianRadiance(),Ht.FromHarmonics(a)}};ur._FileFaces=[new Cr("right",new O(1,0,0),new O(0,0,-1),new O(0,-1,0)),new Cr("left",new O(-1,0,0),new O(0,0,1),new O(0,-1,0)),new Cr("up",new O(0,1,0),new O(1,0,0),new O(0,0,1)),new Cr("down",new O(0,-1,0),new O(1,0,0),new O(0,0,-1)),new Cr("front",new O(0,0,1),new O(1,0,0),new O(0,-1,0)),new Cr("back",new O(0,0,-1),new O(-1,0,0),new O(0,-1,0))];ur.MAX_HDRI_VALUE=4096;ur.PRESERVE_CLAMPED_COLORS=!1});var _r,is=k(()=>{Ze();Tn();_r=class{static Instantiate(e){if(this.RegisteredExternalClasses&&this.RegisteredExternalClasses[e])return this.RegisteredExternalClasses[e];let t=$r(e);if(t)return t;X.Warn(e+" not found, you may have missed an import.");let r=e.split("."),a=typeof window<"u"?window:typeof globalThis<"u"?globalThis:this;for(let i=0,s=r.length;i<s;i++)a=a[r[i]];return typeof a!="function"?null:a}};_r.RegisteredExternalClasses={}});function Um(n){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",t="",r,a,i,s,o,l,c,h=0;for(;h<n.length;)r=n[h++],a=h<n.length?n[h++]:Number.NaN,i=h<n.length?n[h++]:Number.NaN,s=r>>2,o=(r&3)<<4|a>>4,l=(a&15)<<2|i>>6,c=i&63,isNaN(a)?l=c=64:isNaN(i)&&(c=64),t+=e.charAt(s)+e.charAt(o)+e.charAt(l)+e.charAt(c);return t}function zm(n){let e=km(n),t=e.length,r=new Uint8Array(new ArrayBuffer(t));for(let a=0;a<t;a++)r[a]=e.charCodeAt(a);return r.buffer}var qc,Oa,km,Yc,ss=k(()=>{qc=n=>{if(typeof TextDecoder<"u")return new TextDecoder().decode(n);let e="";for(let t=0;t<n.byteLength;t++)e+=String.fromCharCode(n[t]);return e};Oa=n=>{let e=ArrayBuffer.isView(n)?new Uint8Array(n.buffer,n.byteOffset,n.byteLength):new Uint8Array(n);return typeof e.toBase64=="function"?e.toBase64():Um(e)},km=n=>atob(n),Yc=n=>typeof Uint8Array.fromBase64=="function"?Uint8Array.fromBase64(n).buffer:zm(n)});function jc(n,e,t=!1){let r=e.width,a=e.height;if(n instanceof Float32Array){let c=n.byteLength/n.BYTES_PER_ELEMENT,h=new Uint8Array(c);for(;--c>=0;){let f=n[c];f<0?f=0:f>1&&(f=1),h[c]=f*255}n=h}let i=document.createElement("canvas");i.width=r,i.height=a;let s=i.getContext("2d");if(!s)return null;let o=s.createImageData(r,a);if(o.data.set(n),s.putImageData(o,0,0),t){let c=document.createElement("canvas");c.width=r,c.height=a;let h=c.getContext("2d");return h?(h.translate(0,a),h.scale(1,-1),h.drawImage(i,0,0),c.toDataURL("image/png")):null}return i.toDataURL("image/png")}function Zc(n,e=0,t=0){let r=n.getInternalTexture();if(!r)return null;let a=n._readPixelsSync(e,t);return a?jc(a,n.getSize(),r.invertY):null}async function Qc(n,e=0,t=0){let r=n.getInternalTexture();if(!r)return null;let a=await n.readPixels(e,t);return a?jc(a,n.getSize(),r.invertY):null}var $c=k(()=>{});var os,Jc=k(()=>{os=!1});function eh(n){return!!n&&n.isReady&&n.source===1&&!n.isCube&&!n.is3D&&!n.is2DArray}function th(n,e){return n&&!n.endsWith("/")?null:e.startsWith(n)?e.slice(n.length):e.indexOf("://")>0||e.startsWith("data:")?e:e[0]!=="/"&&n[0]!=="/"&&n.indexOf("://")<0&&!/(^|\/)\.\.?\//.test(n)?"../".repeat(n.split("/").length-1)+e:null}var ls,rh=k(()=>{Fa();Ma();Zt();Nt();Sn();Tn();Tr();Br();is();$i();ss();$c();Jc();La();ls=(()=>{var n;let e=wt,t=[],r,a=[],i=[],s,o=[],l=[],c,h=[],f=[],_,g=[],d=[],m,v=[],T=[],b,C=[],A=[],x,R=[],E=[],G,I=[],F=[],N,H=[],q=[],B,$=[],se=[],ve,Ee=[],Se=[],ze,De=[],Ie=[],st;return n=class extends e{static _CreateVideoTexture(D,Z,ie,be=!1,Me=!1,fe=n.TRILINEAR_SAMPLINGMODE,S={},U,re=5){throw Oe("VideoTexture")}get noMipmap(){return this._noMipmap}get mimeType(){return this._mimeType}set isBlocking(D){this._isBlocking=D}get isBlocking(){return this._isBlocking}get invertY(){return this._invertY}constructor(D,Z,ie,be,Me=n.TRILINEAR_SAMPLINGMODE,fe=null,S=null,U=null,re=!1,de,ue,Ce,Qe,ke){super(Z),this.url=(te(this,t),te(this,a,null)),this.uOffset=(te(this,i),te(this,o,0)),this.vOffset=(te(this,l),te(this,h,0)),this.uScale=(te(this,f),te(this,g,1)),this.vScale=(te(this,d),te(this,v,1)),this.uAng=(te(this,T),te(this,C,0)),this.vAng=(te(this,A),te(this,R,0)),this.wAng=(te(this,E),te(this,I,0)),this.uRotationCenter=(te(this,F),te(this,H,.5)),this.vRotationCenter=(te(this,q),te(this,$,.5)),this.wRotationCenter=(te(this,se),te(this,Ee,.5)),this.homogeneousRotationInUVTransform=(te(this,Se),te(this,De,!1)),this.inspectableCustomProperties=(te(this,Ie),null),this._noMipmap=!1,this._invertY=!1,this._rowGenerationMatrix=null,this._cachedTextureMatrix=null,this._projectionModeMatrix=null,this._t0=null,this._t1=null,this._t2=null,this._cachedUOffset=-1,this._cachedVOffset=-1,this._cachedUScale=0,this._cachedVScale=0,this._cachedUAng=-1,this._cachedVAng=-1,this._cachedWAng=-1,this._cachedReflectionProjectionMatrixId=-1,this._cachedURotationCenter=-1,this._cachedVRotationCenter=-1,this._cachedWRotationCenter=-1,this._cachedHomogeneousRotationInUVTransform=!1,this._cachedIdentity3x2=!0,this._cachedReflectionTextureMatrix=null,this._cachedReflectionUOffset=-1,this._cachedReflectionVOffset=-1,this._cachedReflectionUScale=0,this._cachedReflectionVScale=0,this._cachedReflectionCoordinatesMode=-1,this._buffer=null,this._deleteBuffer=!1,this._format=null,this._delayedOnLoad=null,this._delayedOnError=null,this.onLoadObservable=new xe,this._isBlocking=!0,this._onImageReplacedObservable=null,this.name=D||"",this.url=D;let Ne,$e=!1,tt=null,Te=!0;typeof ie=="object"&&ie!==null?(Ne=ie.noMipmap??!1,be=ie.invertY??!os,Me=ie.samplingMode??n.TRILINEAR_SAMPLINGMODE,fe=ie.onLoad??null,S=ie.onError??null,U=ie.buffer??null,re=ie.deleteBuffer??!1,de=ie.format,ue=ie.mimeType,Ce=ie.loaderOptions,Qe=ie.creationFlags,$e=ie.useSRGBBuffer??!1,tt=ie.internalTexture??null,Te=ie.gammaSpace??Te,ke=ie.forcedExtension??ke):Ne=!!ie,this._gammaSpace=Te,this._noMipmap=Ne,this._invertY=be===void 0?!os:be,this._initialSamplingMode=Me,this._buffer=U,this._deleteBuffer=re,this._mimeType=ue,this._loaderOptions=Ce,this._creationFlags=Qe,this._useSRGBBuffer=$e,this._forcedExtension=ke,de!==void 0&&(this._format=de);let P=this.getScene(),ee=this._getEngine();if(!ee)return;ee.onBeforeTextureInitObservable.notifyObservers(this);let He=()=>{this._texture&&(this._texture._invertVScale&&(this.vScale*=-1,this.vOffset+=1),this._texture._cachedWrapU!==null&&(this.wrapU=this._texture._cachedWrapU,this._texture._cachedWrapU=null),this._texture._cachedWrapV!==null&&(this.wrapV=this._texture._cachedWrapV,this._texture._cachedWrapV=null),this._texture._cachedWrapR!==null&&(this.wrapR=this._texture._cachedWrapR,this._texture._cachedWrapR=null)),this.onLoadObservable.hasObservers()&&this.onLoadObservable.notifyObservers(this),fe&&fe(),!this.isBlocking&&P&&P.resetCachedMaterial()},We=(Ue,Ke)=>{this._loadingError=!0,this._errorObject={message:Ue,exception:Ke},S&&S(Ue,Ke),n.OnTextureLoadErrorObservable.notifyObservers(this)};if(!this.url&&!tt){this._delayedOnLoad=He,this._delayedOnError=We;return}if(this._texture=tt??this._getFromCache(this.url,Ne,Me,this._invertY,$e,this.isCube),this._texture)if(this._texture.isReady)Ut.SetImmediate(()=>He());else{let Ue=this._texture.onLoadedObservable.add(He);this._texture.onErrorObservable.add(Ke=>{We(Ke.message,Ke.exception),this._texture?.onLoadedObservable.remove(Ue)})}else if(!P||!P.useDelayedTextureLoading){try{this._texture=ee.createTexture(this.url,Ne,this._invertY,P,Me,He,We,this._buffer,void 0,this._format,this._forcedExtension,ue,Ce,Qe,$e)}catch(Ue){throw We("error loading",Ue),Ue}re&&(this._buffer=null)}else this.delayLoadState=4,this._delayedOnLoad=He,this._delayedOnError=We}updateURL(D,Z=null,ie,be){this.url&&(this.releaseInternalTexture(),this.getScene().markAllMaterialsAsDirty(1,S=>S.hasTexture(this))),(!this.name||this.name.startsWith("data:"))&&(this.name=D),this.url=D,this._buffer=Z,this._forcedExtension=be,this.delayLoadState=4;let Me=this._delayedOnLoad,fe=()=>{Me?Me():this.onLoadObservable.hasObservers()&&this.onLoadObservable.notifyObservers(this),ie&&ie()};this._delayedOnLoad=fe,this.delayLoad()}get _onImageReplaced(){return this._onImageReplacedObservable??(this._onImageReplacedObservable=new xe)}replaceImage(D){if(D===this)return!0;let Z=this.getScene(),ie=D._texture,be=this._texture;if(!Z||Object.getPrototypeOf(this)!==n.prototype||Object.getPrototypeOf(D)!==n.prototype||!eh(ie)||!eh(be)||ie.getEngine()!==be.getEngine()||!D.url&&!D._buffer||D._invertY!==this._invertY||!!ie._invertVScale!=!!be._invertVScale)return!1;let Me=be.url||this.url||"",fe=this._nameRoot;(fe===void 0||th(fe,Me)!==this.name)&&(fe=this.name&&Me.endsWith(this.name)?Me.slice(0,Me.length-this.name.length):null);let S=ie.url||D.url,U=(be._gammaSpace??this._gammaSpace)&&!be._useSRGBBuffer,re=this.isRGBD,de=this.linearSpecularLOD,ue=this.irradianceTexture,Ce=this.getSize(),Qe=Ce.width,ke=Ce.height,Ne=this.lodGenerationOffset,$e=this.lodGenerationScale,tt=this._lodTextureHigh,Te=this._lodTextureMid,P=this._lodTextureLow;if(ie._gammaSpace===null&&(ie._gammaSpace=D._gammaSpace),ie!==be&&(ie.incrementReferences(),this.releaseInternalTexture(),this._texture=ie),fe!==null&&S){let Je=th(fe,S);Je!==null&&(this.name=Je,this._nameRoot=fe)}this.url=D.url,this._buffer=D._buffer,this._noMipmap=D._noMipmap,this._initialSamplingMode=ie.samplingMode,this._format=D._format,this._forcedExtension=D._forcedExtension,this._mimeType=D._mimeType,this._loaderOptions=D._loaderOptions,this._creationFlags=D._creationFlags,this._useSRGBBuffer=D._useSRGBBuffer,this._gammaSpace=D._gammaSpace,this.delayLoadState=1;let ee=this.gammaSpace!==U,He=ee||this.isRGBD!==re||this.linearSpecularLOD!==de||this.irradianceTexture!==ue,We=this.getSize(),Ue=We.width!==Qe||We.height!==ke||this.lodGenerationOffset!==Ne||this.lodGenerationScale!==$e||this._lodTextureHigh!==tt||this._lodTextureMid!==Te||this._lodTextureLow!==P;if(He||Ue){let Je=Z.environmentTexture===this;for(let Ve of Z.materials)!He&&!Ve.isFrozen||!Je&&!Ve.hasTexture(this)||(Ve.isFrozen?Ve.markDirty(!0):Ve.markAsDirty(ee?65:1))}let Ke=Z.getEngine();return(ie!==be||He)&&Ke.snapshotRendering&&Ke.snapshotRenderingReset(),ie!==be&&this._onImageReplacedObservable?.notifyObservers(this),!0}delayLoad(){if(this.delayLoadState!==4)return;let D=this.getScene();if(!D)return;let Z=this.url;!Z&&(this.name.indexOf("://")>0||this.name.startsWith("data:"))&&(Z=this.name),this.delayLoadState=1,this._texture=this._getFromCache(Z,this._noMipmap,this.samplingMode,this._invertY,this._useSRGBBuffer,this.isCube),this._texture?this._delayedOnLoad&&(this._texture.isReady?Ut.SetImmediate(this._delayedOnLoad):this._texture.onLoadedObservable.add(this._delayedOnLoad)):(this._texture=D.getEngine().createTexture(Z,this._noMipmap,this._invertY,D,this.samplingMode,this._delayedOnLoad,this._delayedOnError,this._buffer,null,this._format,this._forcedExtension,this._mimeType,this._loaderOptions,this._creationFlags,this._useSRGBBuffer),this._deleteBuffer&&(this._buffer=null)),this._delayedOnLoad=null,this._delayedOnError=null}_prepareRowForTextureGeneration(D,Z,ie,be){D*=this._cachedUScale,Z*=this._cachedVScale,D-=this.uRotationCenter*this._cachedUScale,Z-=this.vRotationCenter*this._cachedVScale,ie-=this.wRotationCenter,O.TransformCoordinatesFromFloatsToRef(D,Z,ie,this._rowGenerationMatrix,be),be.x+=this.uRotationCenter*this._cachedUScale+this._cachedUOffset,be.y+=this.vRotationCenter*this._cachedVScale+this._cachedVOffset,be.z+=this.wRotationCenter}getTextureMatrix(D=1){if(this.uOffset===this._cachedUOffset&&this.vOffset===this._cachedVOffset&&this.uScale*D===this._cachedUScale&&this.vScale===this._cachedVScale&&this.uAng===this._cachedUAng&&this.vAng===this._cachedVAng&&this.wAng===this._cachedWAng&&this.uRotationCenter===this._cachedURotationCenter&&this.vRotationCenter===this._cachedVRotationCenter&&this.wRotationCenter===this._cachedWRotationCenter&&this.homogeneousRotationInUVTransform===this._cachedHomogeneousRotationInUVTransform)return this._cachedTextureMatrix;this._cachedUOffset=this.uOffset,this._cachedVOffset=this.vOffset,this._cachedUScale=this.uScale*D,this._cachedVScale=this.vScale,this._cachedUAng=this.uAng,this._cachedVAng=this.vAng,this._cachedWAng=this.wAng,this._cachedURotationCenter=this.uRotationCenter,this._cachedVRotationCenter=this.vRotationCenter,this._cachedWRotationCenter=this.wRotationCenter,this._cachedHomogeneousRotationInUVTransform=this.homogeneousRotationInUVTransform,(!this._cachedTextureMatrix||!this._rowGenerationMatrix)&&(this._cachedTextureMatrix=Ge.Zero(),this._rowGenerationMatrix=new Ge,this._t0=O.Zero(),this._t1=O.Zero(),this._t2=O.Zero()),Ge.RotationYawPitchRollToRef(this.vAng,this.uAng,this.wAng,this._rowGenerationMatrix),this.homogeneousRotationInUVTransform?(Ge.TranslationToRef(-this._cachedURotationCenter,-this._cachedVRotationCenter,-this._cachedWRotationCenter,ge.Matrix[0]),Ge.TranslationToRef(this._cachedURotationCenter,this._cachedVRotationCenter,this._cachedWRotationCenter,ge.Matrix[1]),Ge.ScalingToRef(this._cachedUScale,this._cachedVScale,0,ge.Matrix[2]),Ge.TranslationToRef(this._cachedUOffset,this._cachedVOffset,0,ge.Matrix[3]),ge.Matrix[0].multiplyToRef(this._rowGenerationMatrix,this._cachedTextureMatrix),this._cachedTextureMatrix.multiplyToRef(ge.Matrix[1],this._cachedTextureMatrix),this._cachedTextureMatrix.multiplyToRef(ge.Matrix[2],this._cachedTextureMatrix),this._cachedTextureMatrix.multiplyToRef(ge.Matrix[3],this._cachedTextureMatrix),this._cachedTextureMatrix.setRowFromFloats(2,this._cachedTextureMatrix.m[12],this._cachedTextureMatrix.m[13],this._cachedTextureMatrix.m[14],1)):(this._prepareRowForTextureGeneration(0,0,0,this._t0),this._prepareRowForTextureGeneration(1,0,0,this._t1),this._prepareRowForTextureGeneration(0,1,0,this._t2),this._t1.subtractInPlace(this._t0),this._t2.subtractInPlace(this._t0),Ge.FromValuesToRef(this._t1.x,this._t1.y,this._t1.z,0,this._t2.x,this._t2.y,this._t2.z,0,this._t0.x,this._t0.y,this._t0.z,0,0,0,0,1,this._cachedTextureMatrix));let Z=this.getScene();if(!Z)return this._cachedTextureMatrix;let ie=this._cachedIdentity3x2;return this._cachedIdentity3x2=this._cachedTextureMatrix.isIdentityAs3x2(),this.optimizeUVAllocation&&ie!==this._cachedIdentity3x2&&Z.markAllMaterialsAsDirty(1,be=>be.hasTexture(this)),this._cachedTextureMatrix}getReflectionTextureMatrix(){let D=this.getScene();if(!D)return this._cachedReflectionTextureMatrix;if(this.uOffset===this._cachedReflectionUOffset&&this.vOffset===this._cachedReflectionVOffset&&this.uScale===this._cachedReflectionUScale&&this.vScale===this._cachedReflectionVScale&&this.coordinatesMode===this._cachedReflectionCoordinatesMode)if(this.coordinatesMode===n.PROJECTION_MODE){if(this._cachedReflectionProjectionMatrixId===D.getProjectionMatrix().updateFlag)return this._cachedReflectionTextureMatrix}else return this._cachedReflectionTextureMatrix;this._cachedReflectionTextureMatrix||(this._cachedReflectionTextureMatrix=Ge.Zero()),this._projectionModeMatrix||(this._projectionModeMatrix=Ge.Zero());let Z=this._cachedReflectionCoordinatesMode!==this.coordinatesMode;switch(this._cachedReflectionUOffset=this.uOffset,this._cachedReflectionVOffset=this.vOffset,this._cachedReflectionUScale=this.uScale,this._cachedReflectionVScale=this.vScale,this._cachedReflectionCoordinatesMode=this.coordinatesMode,this.coordinatesMode){case n.PLANAR_MODE:{Ge.IdentityToRef(this._cachedReflectionTextureMatrix),this._cachedReflectionTextureMatrix[0]=this.uScale,this._cachedReflectionTextureMatrix[5]=this.vScale,this._cachedReflectionTextureMatrix[12]=this.uOffset,this._cachedReflectionTextureMatrix[13]=this.vOffset;break}case n.PROJECTION_MODE:{Ge.FromValuesToRef(.5,0,0,0,0,-.5,0,0,0,0,0,0,.5,.5,1,1,this._projectionModeMatrix);let ie=D.getProjectionMatrix();this._cachedReflectionProjectionMatrixId=ie.updateFlag,ie.multiplyToRef(this._projectionModeMatrix,this._cachedReflectionTextureMatrix);break}default:Ge.IdentityToRef(this._cachedReflectionTextureMatrix);break}return Z&&D.markAllMaterialsAsDirty(1,ie=>ie.hasTexture(this)),this._cachedReflectionTextureMatrix}clone(){let D={noMipmap:this._noMipmap,invertY:this._invertY,samplingMode:this.samplingMode,onLoad:void 0,onError:void 0,buffer:this._texture?this._texture._buffer:void 0,deleteBuffer:this._deleteBuffer,format:this.textureFormat,mimeType:this.mimeType,loaderOptions:this._loaderOptions,creationFlags:this._creationFlags,useSRGBBuffer:this._useSRGBBuffer};return ht.Clone(()=>{let Z=new n(this._texture?this._texture.url:null,this.getScene(),D);return Z._nameRoot=this._nameRoot,Z},this)}serialize(){let D=this.name;n.SerializeBuffers||this.name.startsWith("data:")&&(this.name=""),this.name.startsWith("data:")&&this.url===this.name&&(this.url="");let Z=super.serialize(n._SerializeInternalTextureUniqueId);if(!Z)return null;if(n.SerializeBuffers||n.ForceSerializeBuffers)if(typeof this._buffer=="string"&&this._buffer.startsWith("data:"))Z.base64String=this._buffer,Z.name=Z.name.replace("data:","");else if(this.url&&this.url.startsWith("data:")&&this._buffer instanceof Uint8Array){let ie=this.mimeType||"image/png";Z.base64String=`data:${ie};base64,${Oa(this._buffer)}`}else(n.ForceSerializeBuffers||this.url&&this.url.startsWith("blob:")||this._forceSerialize)&&(Z.base64String=!this._engine||this._engine._features.supportSyncTextureRead?Zc(this):Qc(this));return Z.invertY=this._invertY,Z.samplingMode=this.samplingMode,Z._creationFlags=this._creationFlags,Z._useSRGBBuffer=this._useSRGBBuffer,n._SerializeInternalTextureUniqueId&&(Z.internalTextureUniqueId=this._texture?.uniqueId),Z.internalTextureLabel=this._texture?.label,Z.noMipmap=this._noMipmap,this.name=D,Z}getClassName(){return"Texture"}dispose(){super.dispose(),this.onLoadObservable.clear(),this._onImageReplacedObservable?.clear(),this._delayedOnLoad=null,this._delayedOnError=null,this._buffer=null}static Parse(D,Z,ie){if(D.customType){let re=_r.Instantiate(D.customType).Parse(D,Z,ie);return D.samplingMode&&re.updateSamplingMode&&re._samplingMode&&re._samplingMode!==D.samplingMode&&re.updateSamplingMode(D.samplingMode),re}if(D.isCube&&!D.isRenderTarget)return n._CubeTextureParser(D,Z,ie);let be=D.internalTextureUniqueId!==void 0;if(!D.name&&!D.isRenderTarget&&!be)return null;let Me;if(be){let U=Z.getEngine().getLoadedTexturesCache();for(let re of U)if(re.uniqueId===D.internalTextureUniqueId){Me=re;break}}let fe=U=>{if(U&&U._texture&&(U._texture._cachedWrapU=null,U._texture._cachedWrapV=null,U._texture._cachedWrapR=null),D.samplingMode){let re=D.samplingMode;U&&U.samplingMode!==re&&U.updateSamplingMode(re)}if(U&&D.animations)for(let re=0;re<D.animations.length;re++){let de=D.animations[re],ue=$r("BABYLON.Animation");ue&&U.animations.push(ue.Parse(de))}U&&U._texture&&(be&&!Me&&U._texture._setUniqueId(D.internalTextureUniqueId),U._texture.label=D.internalTextureLabel)};return ht.Parse(()=>{let U=!0;if(D.noMipmap&&(U=!1),D.mirrorPlane){let re=n._CreateMirror(D.name,D.renderTargetSize,Z,U);return re._waitingRenderList=D.renderList,re.mirrorPlane=wn.FromArray(D.mirrorPlane),fe(re),re}else if(D.isRenderTarget&&!D.base64String){let re=null;if(D.isCube){if(Z.reflectionProbes)for(let de=0;de<Z.reflectionProbes.length;de++){let ue=Z.reflectionProbes[de];if(ue.name===D.name)return ue.cubeTexture}}else re=n._CreateRenderTargetTexture(D.name,D.renderTargetSize,Z,U,D._creationFlags??0),re._waitingRenderList=D.renderList;return fe(re),re}else if(D.isVideo){let re=n._CreateVideoTexture(ie+(D.url||D.name),ie+(D.src||D.url),Z,U,D.invertY,D.samplingMode,D.settings||{});return fe(re),re}else{let re;if(typeof D.base64String=="string"&&D.base64String&&!Me){let de={buffer:D.base64String,noMipmap:!U,invertY:D.invertY,samplingMode:D.samplingMode,useSRGBBuffer:D._useSRGBBuffer??!1,creationFlags:D._creationFlags??0,onLoad:()=>{fe(re)}},ue=D.base64String,Ce=ue.startsWith("data:")?ue.substring(5):ue;re=n.CreateFromBase64String("",Ce,Z,de),re.name=D.name}else{let de;D.name&&(D.name.indexOf("://")>0||D.name.startsWith("data:"))?de=D.name:de=ie+D.name,D.url&&(D.url.startsWith("data:")||n.UseSerializedUrlIfAny)&&(de=D.url);let ue={noMipmap:!U,invertY:D.invertY,samplingMode:D.samplingMode,useSRGBBuffer:D._useSRGBBuffer??!1,creationFlags:D._creationFlags??0,onLoad:()=>{fe(re)},internalTexture:Me};re=new n(de,Z,ue)}return re}},D,Z)}static CreateFromBase64String(D,Z,ie,be,Me,fe=n.TRILINEAR_SAMPLINGMODE,S=null,U=null,re=5,de,ue){return new n("data:"+Z,ie,be,Me,fe,S,U,D,!1,re,void 0,void 0,de,ue)}static LoadFromDataString(D,Z,ie,be=!1,Me,fe=!0,S=n.TRILINEAR_SAMPLINGMODE,U=null,re=null,de=5,ue,Ce){return D.substring(0,5)!=="data:"&&(D="data:"+D),new n(D,ie,Me,fe,S,U,re,Z,be,de,void 0,void 0,ue,Ce)}},(()=>{let Be=typeof Symbol=="function"&&Symbol.metadata?Object.create(e[Symbol.metadata]??null):void 0;r=[_e()],s=[_e()],c=[_e()],_=[_e()],m=[_e()],b=[_e()],x=[_e()],G=[_e()],N=[_e()],B=[_e()],ve=[_e()],ze=[_e()],st=[_e()],he(n,null,st,{kind:"getter",name:"isBlocking",static:!1,private:!1,access:{has:D=>"isBlocking"in D,get:D=>D.isBlocking},metadata:Be},null,t),he(null,null,r,{kind:"field",name:"url",static:!1,private:!1,access:{has:D=>"url"in D,get:D=>D.url,set:(D,Z)=>{D.url=Z}},metadata:Be},a,i),he(null,null,s,{kind:"field",name:"uOffset",static:!1,private:!1,access:{has:D=>"uOffset"in D,get:D=>D.uOffset,set:(D,Z)=>{D.uOffset=Z}},metadata:Be},o,l),he(null,null,c,{kind:"field",name:"vOffset",static:!1,private:!1,access:{has:D=>"vOffset"in D,get:D=>D.vOffset,set:(D,Z)=>{D.vOffset=Z}},metadata:Be},h,f),he(null,null,_,{kind:"field",name:"uScale",static:!1,private:!1,access:{has:D=>"uScale"in D,get:D=>D.uScale,set:(D,Z)=>{D.uScale=Z}},metadata:Be},g,d),he(null,null,m,{kind:"field",name:"vScale",static:!1,private:!1,access:{has:D=>"vScale"in D,get:D=>D.vScale,set:(D,Z)=>{D.vScale=Z}},metadata:Be},v,T),he(null,null,b,{kind:"field",name:"uAng",static:!1,private:!1,access:{has:D=>"uAng"in D,get:D=>D.uAng,set:(D,Z)=>{D.uAng=Z}},metadata:Be},C,A),he(null,null,x,{kind:"field",name:"vAng",static:!1,private:!1,access:{has:D=>"vAng"in D,get:D=>D.vAng,set:(D,Z)=>{D.vAng=Z}},metadata:Be},R,E),he(null,null,G,{kind:"field",name:"wAng",static:!1,private:!1,access:{has:D=>"wAng"in D,get:D=>D.wAng,set:(D,Z)=>{D.wAng=Z}},metadata:Be},I,F),he(null,null,N,{kind:"field",name:"uRotationCenter",static:!1,private:!1,access:{has:D=>"uRotationCenter"in D,get:D=>D.uRotationCenter,set:(D,Z)=>{D.uRotationCenter=Z}},metadata:Be},H,q),he(null,null,B,{kind:"field",name:"vRotationCenter",static:!1,private:!1,access:{has:D=>"vRotationCenter"in D,get:D=>D.vRotationCenter,set:(D,Z)=>{D.vRotationCenter=Z}},metadata:Be},$,se),he(null,null,ve,{kind:"field",name:"wRotationCenter",static:!1,private:!1,access:{has:D=>"wRotationCenter"in D,get:D=>D.wRotationCenter,set:(D,Z)=>{D.wRotationCenter=Z}},metadata:Be},Ee,Se),he(null,null,ze,{kind:"field",name:"homogeneousRotationInUVTransform",static:!1,private:!1,access:{has:D=>"homogeneousRotationInUVTransform"in D,get:D=>D.homogeneousRotationInUVTransform,set:(D,Z)=>{D.homogeneousRotationInUVTransform=Z}},metadata:Be},De,Ie),Be&&Object.defineProperty(n,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:Be})})(),n.SerializeBuffers=!0,n.ForceSerializeBuffers=!1,n.OnTextureLoadErrorObservable=new xe,n._SerializeInternalTextureUniqueId=!1,n._CubeTextureParser=(Be,D,Z)=>{throw Oe("CubeTexture")},n._CreateMirror=(Be,D,Z,ie)=>{throw Oe("MirrorTexture")},n._CreateRenderTargetTexture=(Be,D,Z,ie,be)=>{throw Oe("RenderTargetTexture")},n.NEAREST_SAMPLINGMODE=1,n.NEAREST_NEAREST_MIPLINEAR=8,n.BILINEAR_SAMPLINGMODE=2,n.LINEAR_LINEAR_MIPNEAREST=11,n.TRILINEAR_SAMPLINGMODE=3,n.LINEAR_LINEAR_MIPLINEAR=3,n.NEAREST_NEAREST_MIPNEAREST=4,n.NEAREST_LINEAR_MIPNEAREST=5,n.NEAREST_LINEAR_MIPLINEAR=6,n.NEAREST_LINEAR=7,n.NEAREST_NEAREST=1,n.LINEAR_NEAREST_MIPNEAREST=9,n.LINEAR_NEAREST_MIPLINEAR=10,n.LINEAR_LINEAR=2,n.LINEAR_NEAREST=12,n.EXPLICIT_MODE=0,n.SPHERICAL_MODE=1,n.PLANAR_MODE=2,n.CUBIC_MODE=3,n.PROJECTION_MODE=4,n.SKYBOX_MODE=5,n.INVCUBIC_MODE=6,n.EQUIRECTANGULAR_MODE=7,n.FIXED_EQUIRECTANGULAR_MODE=8,n.FIXED_EQUIRECTANGULAR_MIRRORED_MODE=9,n.CLAMP_ADDRESSMODE=0,n.WRAP_ADDRESSMODE=1,n.MIRROR_ADDRESSMODE=2,n.UseSerializedUrlIfAny=!1,n})()});function nh(){if(Ua)return Ua;let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-24?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(r[l]=1024>>-c-14,r[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(r[l]=c+15<<10,r[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let i=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,i[l]=c|h}for(let l=1024;l<2048;++l)i[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return Ua={floatView:e,uint32View:t,baseTable:r,shiftTable:a,mantissaTable:i,exponentTable:s,offsetTable:o},Ua}function It(n){let e=nh();e.floatView[0]=n;let t=e.uint32View[0],r=t>>23&511;return e.baseTable[r]+((t&8388607)>>e.shiftTable[r])}function Rt(n){let e=nh();return e.uint32View[0]=e.mantissaTable[e.offsetTable[n>>10]+(n&1023)]+e.exponentTable[n>>10],e.floatView[0]}var Ua,cs,za=k(()=>{Ua=null;cs=65504});function Nm(n,e,t,r){switch(e){case 5120:{let a=n.getInt8(t);return r&&(a=Math.max(a/127,-1)),a}case 5121:{let a=n.getUint8(t);return r&&(a=a/255),a}case 5122:{let a=n.getInt16(t,!0);return r&&(a=Math.max(a/32767,-1)),a}case 5123:{let a=n.getUint16(t,!0);return r&&(a=a/65535),a}case 5131:return Rt(n.getUint16(t,!0));case 5124:return n.getInt32(t,!0);case 5125:return n.getUint32(t,!0);case 5126:return n.getFloat32(t,!0);default:throw new Error(`Invalid component type ${e}`)}}function Hm(n,e,t,r,a){switch(e){case 5120:{r&&(a=Math.round(a*127)),n.setInt8(t,a);break}case 5121:{r&&(a=Math.round(a*255)),n.setUint8(t,a);break}case 5122:{r&&(a=Math.round(a*32767)),n.setInt16(t,a,!0);break}case 5123:{r&&(a=Math.round(a*65535)),n.setUint16(t,a,!0);break}case 5131:{n.setUint16(t,It(a),!0);break}case 5124:{n.setInt32(t,a,!0);break}case 5125:{n.setUint32(t,a,!0);break}case 5126:{n.setFloat32(t,a,!0);break}default:throw new Error(`Invalid component type ${e}`)}}function Pr(n){switch(n){case 5120:case 5121:return 1;case 5122:case 5123:case 5131:return 2;case 5124:case 5125:case 5126:return 4;default:throw new Error(`Invalid type '${n}'`)}}function ka(n,e,t,r,a,i,s,o){let l=new Array(r),c=new Array(r);if(n instanceof Array){let h=e/4,f=t/4;for(let _=0;_<i;_+=r){for(let g=0;g<r;g++)l[g]=c[g]=n[h+g];o(c,_);for(let g=0;g<r;g++)l[g]!==c[g]&&(n[h+g]=c[g]);h+=f}}else{let h=ArrayBuffer.isView(n)?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(n),f=Pr(a);for(let _=0;_<i;_+=r){for(let g=0,d=e;g<r;g++,d+=f)l[g]=c[g]=Nm(h,a,d,s);o(c,_);for(let g=0,d=e;g<r;g++,d+=f)l[g]!==c[g]&&Hm(h,a,d,s,c[g]);e+=t}}}function hs(n,e,t,r,a,i,s,o){let l=e*Pr(t),c=s*e;if(t!==5126||a!==l){let h=new Float32Array(c);return ka(n,r,a,e,t,c,i,(f,_)=>{for(let g=0;g<e;g++)h[_+g]=f[g]}),h}if(!(n instanceof Array||n instanceof Float32Array)||r!==0||n.length!==c)if(n instanceof Array){let h=r/4;return n.slice(h,h+c)}else if(ArrayBuffer.isView(n)){let h=n.byteOffset+r;return(h&3)!==0&&(X.Warn("Float array must be aligned to 4-bytes border"),o=!0),o?new Float32Array(n.buffer.slice(h,h+c*Float32Array.BYTES_PER_ELEMENT)):new Float32Array(n.buffer,h,c)}else return new Float32Array(n,r,c);return o?n.slice():n}function Cn(n){let e=n.buffer;if(e instanceof ArrayBuffer)return n;let t=new ArrayBuffer(n.byteLength);return new Uint8Array(t).set(new Uint8Array(e,n.byteOffset,n.byteLength)),t}var Na=k(()=>{Ze();za()});function fs(n){switch(n){case ce.UVKind:case ce.UV2Kind:case ce.UV3Kind:case ce.UV4Kind:case ce.UV5Kind:case ce.UV6Kind:return 2;case ce.NormalKind:case ce.PositionKind:return 3;case ce.ColorKind:case ce.ColorInstanceKind:case ce.MatricesIndicesKind:case ce.MatricesIndicesExtraKind:case ce.MatricesWeightsKind:case ce.MatricesWeightsExtraKind:case ce.TangentKind:return 4;default:throw new Error("Invalid kind '"+n+"'")}}function ih(n){return n instanceof Int8Array?ce.BYTE:n instanceof Uint8Array?ce.UNSIGNED_BYTE:n instanceof Int16Array?ce.SHORT:n instanceof Uint16Array?ce.UNSIGNED_SHORT:n instanceof Int32Array?ce.INT:n instanceof Uint32Array?ce.UNSIGNED_INT:ce.FLOAT}function Wm(n){return Pr(n)}function Vm(n,e,t,r,a,i,s,o){ka(n,e,t,r,a,i,s,(l,c)=>{for(let h=0;h<r;h++)o(l[h],c+h)})}function Xm(n,e,t,r,a,i,s,o){return hs(n,e,t,r,a,i,s,o)}function sh(){ah||(ah=!0,ce.DeduceStride=fs,ce.GetDataType=ih,ce.GetTypeByteLength=Wm,ce.ForEach=Vm,ce.GetFloatData=Xm)}var Ha,ce,ah,us=k(()=>{Vi();Ze();Na();Ra();Ha=class{get isDisposed(){return this._isDisposed}constructor(e,t,r,a=0,i=!1,s=!1,o=!1,l,c){this._isAlreadyOwned=!1,this._isDisposed=!1,wa(),e&&e.getScene?this._engine=e.getScene().getEngine():this._engine=e,this._updatable=r,this._instanced=s,this._divisor=l||1,this._label=c,t instanceof Or?(this._data=null,this._buffer=t):(this._data=t,this._buffer=null),this.byteStride=o?a:a*Float32Array.BYTES_PER_ELEMENT,i||this.create()}createVertexBuffer(e,t,r,a,i,s=!1,o){let l=s?t:t*Float32Array.BYTES_PER_ELEMENT,c=a?s?a:a*Float32Array.BYTES_PER_ELEMENT:this.byteStride;return new ce(this._engine,this,e,this._updatable,!0,c,i===void 0?this._instanced:i,l,r,void 0,void 0,!0,this._divisor||o)}isUpdatable(){return this._updatable}getData(){return this._data}getBuffer(){return this._buffer}getStrideSize(){return this.byteStride/Float32Array.BYTES_PER_ELEMENT}create(e=null){!e&&this._buffer||(e=e||this._data,e&&(this._buffer?this._updatable&&(this._engine.updateDynamicVertexBuffer(this._buffer,e),this._data=e):this._updatable?(this._buffer=this._engine.createDynamicVertexBuffer(e,this._label),this._data=e):this._buffer=this._engine.createVertexBuffer(e,void 0,this._label)))}_rebuild(){if(this._data)this._buffer=null,this.create(this._data);else{if(!this._buffer)return;if(this._buffer.capacity>0){this._updatable?this._buffer=this._engine.createDynamicVertexBuffer(this._buffer.capacity,this._label):this._buffer=this._engine.createVertexBuffer(this._buffer.capacity,void 0,this._label);return}X.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`),this._buffer=null}}update(e){this.create(e)}updateDirectly(e,t,r,a=!1){if(this._buffer&&this._updatable){if(r===0)return;this._engine.updateDynamicVertexBuffer(this._buffer,e,a?t:t*Float32Array.BYTES_PER_ELEMENT,r?r*this.byteStride:void 0),t===0&&r===void 0?this._data=e:this._data=null}}_increaseReferences(){if(this._buffer){if(!this._isAlreadyOwned){this._isAlreadyOwned=!0;return}this._buffer.references++}}dispose(){this._buffer&&this._engine._releaseBuffer(this._buffer)&&(this._isDisposed=!0,this._data=null,this._buffer=null)}},ce=class n{get isDisposed(){return this._isDisposed}get instanceDivisor(){return this._instanceDivisor}set instanceDivisor(e){let t=e!=0;this._instanceDivisor=e,t!==this._instanced&&(this._instanced=t,this._computeHashCode())}get _maxVerticesCount(){let e=this.getData();return e?Array.isArray(e)?e.length/(this.byteStride/4)-this.byteOffset/4:(e.byteLength-this.byteOffset)/this.byteStride:0}constructor(e,t,r,a,i,s,o,l,c,h,f=!1,_=!1,g=1,d=!1){this._isDisposed=!1;let m;if(this.engine=e,typeof a=="object"&&a!==null?(m=a.updatable??!1,i=a.postponeInternalCreation,s=a.stride,o=a.instanced,l=a.offset,c=a.size,h=a.type,f=a.normalized??!1,_=a.useBytes??!1,g=a.divisor??1,d=a.takeBufferOwnership??!1,this._label=a.label):m=!!a,t instanceof Ha?(this._buffer=t,this._ownsBuffer=d):(this._buffer=new Ha(e,t,m,s,i,o,_,g,this._label),this._ownsBuffer=!0),this.uniqueId=n._Counter++,this._kind=r,h===void 0){let T=this.getData();this.type=T?ih(T):n.FLOAT}else this.type=h;let v=Pr(this.type);_?(this._size=c||(s?s/v:fs(r)),this.byteStride=s||this._buffer.byteStride||this._size*v,this.byteOffset=l||0):(this._size=c||s||fs(r),this.byteStride=s?s*v:this._buffer.byteStride||this._size*v,this.byteOffset=(l||0)*v),this.normalized=f,this._instanced=o!==void 0?o:!1,this._instanceDivisor=o?g:0,this._alignBuffer(),this._computeHashCode()}static _GetTypeHashIndex(e){switch(e){case n.BYTE:return 0;case n.UNSIGNED_BYTE:return 1;case n.SHORT:return 2;case n.UNSIGNED_SHORT:return 3;case n.INT:return 4;case n.UNSIGNED_INT:return 5;case n.FLOAT:return 6;case n.HALF_FLOAT:return 7;default:throw new Error(`Invalid vertex buffer type '${e}'`)}}_computeHashCode(){this.hashCode=(n._GetTypeHashIndex(this.type)<<0)+((this.normalized?1:0)<<3)+(this._size-1<<4)+((this._instanced?1:0)<<6)+(this.byteStride<<12)}_rebuild(){this._buffer?._rebuild()}getKind(){return this._kind}isUpdatable(){return this._buffer.isUpdatable()}getData(){return this._buffer.getData()}getFloatData(e,t){let r=this.getData();return r?hs(r,this._size,this.type,this.byteOffset,this.byteStride,this.normalized,e,t):null}getBuffer(){return this._buffer.getBuffer()}getWrapperBuffer(){return this._buffer}getStrideSize(){return this.byteStride/Pr(this.type)}getOffset(){return this.byteOffset/Pr(this.type)}getSize(e=!1){return e?this._size*Pr(this.type):this._size}getIsInstanced(){return this._instanced}getInstanceDivisor(){return this._instanceDivisor}create(e){this._buffer.create(e),this._alignBuffer()}update(e){this._buffer.update(e),this._alignBuffer()}updateDirectly(e,t,r=!1){this._buffer.updateDirectly(e,t,void 0,r),this._alignBuffer()}dispose(){this._ownsBuffer&&this._buffer.dispose(),this._isDisposed=!0}forEach(e,t){ka(this._buffer.getData(),this.byteOffset,this.byteStride,this._size,this.type,e,this.normalized,(r,a)=>{for(let i=0;i<this._size;i++)t(r[i],a+i)})}_alignBuffer(){}};ce._Counter=0;ce.BYTE=5120;ce.UNSIGNED_BYTE=5121;ce.SHORT=5122;ce.UNSIGNED_SHORT=5123;ce.INT=5124;ce.UNSIGNED_INT=5125;ce.FLOAT=5126;ce.HALF_FLOAT=5131;ce.PositionKind="position";ce.NormalKind="normal";ce.TangentKind="tangent";ce.UVKind="uv";ce.UV2Kind="uv2";ce.UV3Kind="uv3";ce.UV4Kind="uv4";ce.UV5Kind="uv5";ce.UV6Kind="uv6";ce.ColorKind="color";ce.ColorInstanceKind="instanceColor";ce.MatricesIndicesKind="matricesIndices";ce.MatricesWeightsKind="matricesWeights";ce.MatricesIndicesExtraKind="matricesIndicesExtra";ce.MatricesWeightsExtraKind="matricesWeightsExtra";ah=!1});function lh(){oh||(oh=!0,j.prototype.createDepthStencilTexture=function(n,e,t){if(e.isCube){let r=n.width||n;return this._createDepthStencilCubeTexture(r,e)}else return this._createDepthStencilTexture(n,e,t)})}var oh,_s=k(()=>{mt();oh=!1});function Km(n){let e=[];do{let t=Object.getOwnPropertyNames(n);for(let r of t)e.indexOf(r)===-1&&e.push(r)}while(n=Object.getPrototypeOf(n));return e}var ch,Wa,hh=k(()=>{Ze();ch=(n,e,t)=>!n||n.getClassName&&n.getClassName()==="Mesh"?null:n.getClassName&&(n.getClassName()==="SubMesh"||n.getClassName()==="PhysicsBody")?n.clone(e):n.clone?n.clone():Array.isArray(n)?n.slice():t&&typeof n=="object"?{...n}:null;Wa=class n{static DeepCopy(e,t,r,a,i=!1){n._DeepCopy(e,t,r,a,i)}static _DeepCopy(e,t,r,a,i=!1,s){let o=Km(e);for(let l of o){if(l[0]==="_"&&(!a||a.indexOf(l)===-1)||l.endsWith("Observable")||r&&r.indexOf(l)!==-1||s&&s(l))continue;let c=e[l],h=typeof c;if(h!=="function")try{if(h==="object")if(c instanceof Uint8Array)t[l]=Uint8Array.from(c);else if(c instanceof Array){if(t[l]=[],c.length>0)if(typeof c[0]=="object")for(let f=0;f<c.length;f++){let _=ch(c[f],t,i);t[l].indexOf(_)===-1&&t[l].push(_)}else t[l]=c.slice(0)}else t[l]=ch(c,t,i);else t[l]=c}catch(f){X.Warn(f.message)}}}}});function qm(){return typeof _native<"u"&&_native.XMLHttpRequest?new _native.XMLHttpRequest:new XMLHttpRequest}var Bt,ds=k(()=>{Bt=class n{constructor(){this._xhr=qm(),this._requestURL=""}static get IsCustomRequestAvailable(){return Object.keys(n.CustomRequestHeaders).length>0||n.CustomRequestModifiers.length>0}static _CleanUrl(e){return e=e.replace("file:http:","http:"),e=e.replace("file:https:","https:"),e}static _ShouldSkipRequestModifications(e){if(!n.SkipRequestModificationForBabylonCDN)return!1;let t=n._GetHostname(n._CleanUrl(e));return t==="preview.babylonjs.com"||t==="cdn.babylonjs.com"}static _GetHostname(e){if(typeof URL=="function")try{return new URL(e,typeof location<"u"?location.href:void 0).hostname}catch{}e=e.replace(/[\t\n\r]/g,"");let t=0,r=e.length;for(;t<r&&e.charCodeAt(t)<=32;)t++;for(;r>t&&e.charCodeAt(r-1)<=32;)r--;e=e.substring(t,r);let a=-1;if(e.startsWith("//"))a=2;else{let l=e.indexOf("://");l>0&&/^[a-z][a-z0-9+.-]*$/i.test(e.substring(0,l))&&(a=l+3)}if(a===-1)return"";let i=a;for(;i<e.length&&"/?#\\".indexOf(e[i])===-1;)i++;let s=e.substring(a,i);s=s.substring(s.lastIndexOf("@")+1);let o=s.lastIndexOf(":");return o!==-1&&s.indexOf("]")<o&&(s=s.substring(0,o)),s.toLowerCase()}static _CollectCustomizations(e,t={}){let r={...t};if(n._ShouldSkipRequestModifications(e))return{url:e,headers:r};for(let i in n.CustomRequestHeaders){let s=n.CustomRequestHeaders[i];s&&(r[i]=s)}let a={setRequestHeader:(i,s)=>{r[i]=s}};for(let i of n.CustomRequestModifiers){if(n._ShouldSkipRequestModifications(e))break;let s=i(a,e);typeof s=="string"&&(e=s)}return{url:e,headers:r}}static async FetchAsync(e,t={}){let r=t.method??"GET";if(typeof fetch<"u"){let{url:a,headers:i}=n._CollectCustomizations(n._CleanUrl(e),t.headers??{});return await fetch(a,{method:r,headers:i,body:t.body??void 0})}return await new Promise((a,i)=>{let s=new n;s.responseType="arraybuffer",s.addEventListener("readystatechange",()=>{if(s.readyState===4)if(s.status>=200&&s.status<300){let o=typeof Headers<"u"?new Headers:void 0,l=s.getResponseHeader("Content-Type");l&&o&&o.set("Content-Type",l),a(typeof Response<"u"?new Response(s.response,{status:s.status,statusText:s.statusText,headers:o}):{ok:!0,status:s.status,statusText:s.statusText,headers:{get:c=>s.getResponseHeader(c)},arrayBuffer:async()=>await Promise.resolve(s.response)})}else i(new Error(`HTTP ${s.status} loading '${s.requestURL}': ${s.statusText}`))}),s.open(r,e,t.headers),s.send(t.body??null)})}get requestURL(){return this._requestURL}get onprogress(){return this._xhr.onprogress}set onprogress(e){this._xhr.onprogress=e}get readyState(){return this._xhr.readyState}get status(){return this._xhr.status}get statusText(){return this._xhr.statusText}get response(){return this._xhr.response}get responseURL(){return this._xhr.responseURL}get responseText(){return this._xhr.responseText}get responseType(){return this._xhr.responseType}set responseType(e){this._xhr.responseType=e}get timeout(){return this._xhr.timeout}set timeout(e){this._xhr.timeout=e}addEventListener(e,t,r){this._xhr.addEventListener(e,t,r)}removeEventListener(e,t,r){this._xhr.removeEventListener(e,t,r)}abort(){this._xhr.abort()}send(e){this._xhr.send(e)}open(e,t,r){let{url:a,headers:i}=n._CollectCustomizations(t,r);this._requestURL=n._CleanUrl(a),this._xhr.open(e,this._requestURL,!0);for(let s in i)this._xhr.setRequestHeader(s,i[s])}setRequestHeader(e,t){this._xhr.setRequestHeader(e,t)}getResponseHeader(e){return this._xhr.getResponseHeader(e)}};Bt.CustomRequestHeaders={};Bt.CustomRequestModifiers=new Array;Bt.SkipRequestModificationForBabylonCDN=!0});var Fr,fh=k(()=>{Fr=class{};Fr.FilesToLoad={}});var Va,uh=k(()=>{Va=class{static ExponentialBackoff(e=3,t=500){return(r,a,i)=>a.status!==0||i>=e||r.indexOf("file:")!==-1?-1:Math.pow(2,i)*t}}});var dr,Xa,an,_h=k(()=>{dr=class extends Error{};dr._setPrototypeOf=Object.setPrototypeOf||((n,e)=>(n.__proto__=e,n));Xa={MeshInvalidPositionsError:0,UnsupportedTextureError:1e3,GLTFLoaderUnexpectedMagicError:2e3,SceneLoaderError:3e3,LoadFileError:4e3,RequestFileError:4001,ReadFileError:4002},an=class n extends dr{constructor(e,t,r){super(e),this.errorCode=t,this.innerError=r,this.name="RuntimeError",dr._setPrototypeOf(this,n.prototype)}}});function gh(n){if(n.length<13||n.substring(0,5).toLowerCase()!=="data:")return-1;let e=n.indexOf(",",5);if(e===-1||n.substring(e-ps.length,e).toLowerCase()!==ps)return-1;let t=e-ps.length,r=n.indexOf("/",6);return t!==5&&(r<=5||r>=t-1)?-1:e+1}function Gn(n){return Yc(n.split(",")[1])}function xh(){ph||(ph=!0,Zm(Gn,yh,Xe,ms,vh,Gr,Ya,Fn,mh,ja),or.loadFile=Gr,or.loadImage=Ya,Ui.loadFile=Gr)}var ps,Ka,qa,gs,Ym,Xe,ja,dh,Ya,Fn,Gr,mh,vh,ms,jm,yh,Pn,Zm,ph,vs=k(()=>{ds();xr();Zt();fh();uh();_h();ss();Rr();br();zi();Ze();Br();Na();ps=";base64";Ka=class n extends an{constructor(e,t){super(e,Xa.LoadFileError),this.name="LoadFileError",dr._setPrototypeOf(this,n.prototype),t instanceof Bt?this.request=t:this.file=t}},qa=class n extends an{constructor(e,t){super(e,Xa.RequestFileError),this.request=t,this.name="RequestFileError",dr._setPrototypeOf(this,n.prototype)}},gs=class n extends an{constructor(e,t){super(e,Xa.ReadFileError),this.file=t,this.name="ReadFileError",dr._setPrototypeOf(this,n.prototype)}},Ym=n=>(n=n.replace(/#/gm,"%23"),n),Xe={DefaultRetryStrategy:Va.ExponentialBackoff(),BaseUrl:"",CorsBehavior:"anonymous",PreprocessUrl:n=>n,ScriptBaseUrl:"",ScriptPreprocessUrl:n=>n,CleanUrl:Ym},ja=(n,e)=>{if(!(n&&n.indexOf("data:")===0)&&Xe.CorsBehavior)if(typeof Xe.CorsBehavior=="string"||Xe.CorsBehavior instanceof String)e.crossOrigin=Xe.CorsBehavior;else{let t=Xe.CorsBehavior(n);t&&(e.crossOrigin=t)}},dh={getRequiredSize:null},Ya=(n,e,t,r,a="",i,s=Re.LastCreatedEngine)=>{if(typeof HTMLImageElement>"u"&&!s?._features.forceBitmapOverHTMLImageElement)return t("LoadImage is only supported in web or BabylonNative environments."),null;if(s?._features.forceBitmapOverHTMLImageElement&&typeof n!="string"&&typeof Blob<"u"){let x;if(n instanceof Blob)x=n;else{let R=n instanceof ArrayBuffer?n:Cn(n);x=new Blob([R],{type:a})}return s.createImageBitmap(x,{premultiplyAlpha:"none",colorSpaceConversion:"none",...i}).then(e).catch(R=>{t&&t("Error while trying to load image: "+n,R)}),null}let o,l=!1;if(n instanceof ArrayBuffer||ArrayBuffer.isView(n))if(typeof Blob<"u"&&typeof URL<"u"){let x;n instanceof ArrayBuffer?x=n:x=Cn(n),o=URL.createObjectURL(new Blob([x],{type:a})),l=!0}else o=`data:${a};base64,`+Oa(n);else n instanceof Blob?(o=URL.createObjectURL(n),l=!0):(o=Xe.CleanUrl(n),o=Xe.PreprocessUrl(o));let c=x=>{if(t){let R=o||n.toString();t(`Error while trying to load image: ${R.indexOf("http")===0||R.length<=128?R:R.slice(0,128)+"..."}`,x)}};if(s?._features.forceBitmapOverHTMLImageElement)return Gr(o,x=>{s.createImageBitmap(new Blob([x],{type:a}),{premultiplyAlpha:"none",colorSpaceConversion:"none",...i}).then(R=>{e(R),l&&URL.revokeObjectURL(o)}).catch(R=>{t&&t("Error while trying to load image: "+n,R)})},void 0,r||void 0,!0,(x,R)=>{c(R)}),null;let h=new Image;if(dh.getRequiredSize){let x=dh.getRequiredSize(n);x.width&&(h.width=x.width),x.height&&(h.height=x.height)}ja(o,h);let f=[],_=()=>{for(let x of f)x.target.addEventListener(x.name,x.handler)},g=()=>{for(let x of f)x.target.removeEventListener(x.name,x.handler);f.length=0},d=()=>{g(),e(h),l&&h.src&&URL.revokeObjectURL(h.src)},m=x=>{g(),c(x),l&&h.src&&URL.revokeObjectURL(h.src)},v=x=>{if(x.blockedURI!==h.src||x.disposition==="report")return;g();let R=new Error(`CSP violation of policy ${x.effectiveDirective} ${x.blockedURI}. Current policy is ${x.originalPolicy}`);Re.UseFallbackTexture=!1,c(R),l&&h.src&&URL.revokeObjectURL(h.src),h.src=""};f.push({target:h,name:"load",handler:d}),f.push({target:h,name:"error",handler:m}),f.push({target:document,name:"securitypolicyviolation",handler:v}),_();let T=o.substring(0,5)==="blob:",b=o.substring(0,5)==="data:",C=()=>{T||b||!Bt.IsCustomRequestAvailable?h.src=o:Gr(o,(x,R,E)=>{let G=!a&&E?E:a,I=new Blob([x],{type:G}),F=URL.createObjectURL(I);l=!0,h.src=F},void 0,r||void 0,!0,(x,R)=>{c(R)})},A=()=>{r&&r.loadImage(o,h)};if(!T&&!b&&r&&r.enableTexturesOffline)r.open(A,C);else{if(o.indexOf("file:")!==-1){let x=decodeURIComponent(o.substring(5).toLowerCase());if(Fr.FilesToLoad[x]&&typeof URL<"u"){try{let R;try{R=URL.createObjectURL(Fr.FilesToLoad[x])}catch{R=URL.createObjectURL(Fr.FilesToLoad[x])}h.src=R,l=!0}catch{h.src=""}return h}}C()}return h},Fn=(n,e,t,r,a)=>{let i=new FileReader,s={onCompleteObservable:new xe,abort:()=>i.abort()};return i.onloadend=()=>s.onCompleteObservable.notifyObservers(s),a&&(i.onerror=()=>{a(new gs(`Unable to read ${n.name}`,n))}),i.onload=o=>{e(o.target.result)},t&&(i.onprogress=t),r?i.readAsArrayBuffer(n):i.readAsText(n),s},Gr=(n,e,t,r,a,i,s)=>{if(n.name)return Fn(n,e,t,a,i?h=>{i(void 0,h)}:void 0);let o=n;if(o.indexOf("file:")!==-1){let h=decodeURIComponent(o.substring(5).toLowerCase());h.indexOf("./")===0&&(h=h.substring(2));let f=Fr.FilesToLoad[h];if(f)return Fn(f,e,t,a,i?_=>i(void 0,new Ka(_.message,_.file)):void 0)}let{match:l,type:c}=jm(o);if(l){let h={onCompleteObservable:new xe,abort:()=>()=>{}};try{let f=a?Gn(o):yh(o);e(f,void 0,c)}catch(f){i?i(void 0,f):X.Error(f.message||"Failed to parse the Data URL")}return Ut.SetImmediate(()=>{h.onCompleteObservable.notifyObservers(h)}),h}return mh(o,(h,f)=>{e(h,f?.responseURL,f?.getResponseHeader("content-type"))},t,r,a,i?h=>{i(h.request,new Ka(h.message,h.request))}:void 0,s)},mh=(n,e,t,r,a,i,s)=>{r!==null&&(r??(r=Re.LastCreatedScene?.offlineProvider)),n=Xe.CleanUrl(n),n=Xe.PreprocessUrl(n);let o=Xe.BaseUrl+n,l=!1,c={onCompleteObservable:new xe,abort:()=>l=!0},h=()=>{let f=new Bt,_=null,g,d=()=>{f&&(t&&f.removeEventListener("progress",t),g&&f.removeEventListener("readystatechange",g),f.removeEventListener("loadend",m))},m=()=>{d(),c.onCompleteObservable.notifyObservers(c),c.onCompleteObservable.clear(),t=void 0,g=null,m=null,i=void 0,s=void 0,e=void 0};c.abort=()=>{l=!0,m&&m(),f&&f.readyState!==(XMLHttpRequest.DONE||4)&&f.abort(),_!==null&&(clearTimeout(_),_=null),f=null};let v=b=>{let C=b.message||"Unknown error";i&&f?i(new qa(C,f)):X.Error(C)},T=b=>{if(f){if(f.open("GET",o),s)try{s(f)}catch(C){v(C);return}a&&(f.responseType="arraybuffer"),t&&f.addEventListener("progress",t),m&&f.addEventListener("loadend",m),g=()=>{if(!(l||!f)&&f.readyState===(XMLHttpRequest.DONE||4)){if(g&&f.removeEventListener("readystatechange",g),f.status>=200&&f.status<300||f.status===0&&(!et()||vh())){let x=a?f.response:f.responseText;if(x!==null){try{e&&e(x,f)}catch(R){v(R)}return}}let C=Xe.DefaultRetryStrategy;if(C){let x=C(o,f,b);if(x!==-1){d(),f=new Bt,_=setTimeout(()=>T(b+1),x);return}}let A=new qa("Error status: "+f.status+" "+f.statusText+" - Unable to load "+o,f);i&&i(A)}},f.addEventListener("readystatechange",g),f.send()}};T(0)};if(r&&r.enableSceneOffline&&!n.startsWith("blob:")){let f=g=>{g&&g.status>400?i&&i(g):h()},_=()=>{r&&r.loadFile(Xe.BaseUrl+n,g=>{!l&&e&&e(g),c.onCompleteObservable.notifyObservers(c)},t?g=>{!l&&t&&t(g)}:void 0,f,a)};r.open(_,f)}else h();return c},vh=()=>typeof location<"u"&&location.protocol==="file:",ms=n=>gh(n)!==-1,jm=n=>{let e=gh(n);return e===-1?{match:!1,type:""}:{match:!0,type:n.substring(0,e).replace("data:","").replace(";base64,","")}};yh=n=>qc(new Uint8Array(Gn(n))),Zm=(n,e,t,r,a,i,s,o,l,c)=>{Pn={DecodeBase64UrlToBinary:n,DecodeBase64UrlToString:e,DefaultRetryStrategy:t.DefaultRetryStrategy,BaseUrl:t.BaseUrl,CorsBehavior:t.CorsBehavior,PreprocessUrl:t.PreprocessUrl,IsBase64DataUrl:r,IsFileURL:a,LoadFile:i,LoadImage:s,ReadFile:o,RequestFile:l,SetCorsBehavior:c},Object.defineProperty(Pn,"DefaultRetryStrategy",{get:function(){return t.DefaultRetryStrategy},set:function(h){t.DefaultRetryStrategy=h}}),Object.defineProperty(Pn,"BaseUrl",{get:function(){return t.BaseUrl},set:function(h){t.BaseUrl=h}}),Object.defineProperty(Pn,"PreprocessUrl",{get:function(){return t.PreprocessUrl},set:function(h){t.PreprocessUrl=h}}),Object.defineProperty(Pn,"CorsBehavior",{get:function(){return t.CorsBehavior},set:function(h){t.CorsBehavior=h}})},ph=!1});var ae,me,sn=k(()=>{Zt();xr();Ze();hh();mn();Tr();ds();Rr();vs();Br();is();rs();me=class{static get BaseUrl(){return Xe.BaseUrl}static set BaseUrl(e){Xe.BaseUrl=e}static get CleanUrl(){return Xe.CleanUrl}static set CleanUrl(e){Xe.CleanUrl=e}static IsAbsoluteUrl(e){return e.indexOf("//")===0?!0:e.indexOf("://")===-1||e.indexOf(".")===-1||e.indexOf("/")===-1||e.indexOf(":")>e.indexOf("/")?!1:e.indexOf("://")<e.indexOf(".")||e.indexOf("data:")===0||e.indexOf("blob:")===0}static set ScriptBaseUrl(e){Xe.ScriptBaseUrl=e}static get ScriptBaseUrl(){return Xe.ScriptBaseUrl}static set CDNBaseUrl(e){ae.ScriptBaseUrl=e,ae.AssetBaseUrl=e}static set ScriptPreprocessUrl(e){Xe.ScriptPreprocessUrl=e}static get ScriptPreprocessUrl(){return Xe.ScriptPreprocessUrl}static get DefaultRetryStrategy(){return Xe.DefaultRetryStrategy}static set DefaultRetryStrategy(e){Xe.DefaultRetryStrategy=e}static get CorsBehavior(){return Xe.CorsBehavior}static set CorsBehavior(e){Xe.CorsBehavior=e}static get UseFallbackTexture(){return Re.UseFallbackTexture}static set UseFallbackTexture(e){Re.UseFallbackTexture=e}static get RegisteredExternalClasses(){return _r.RegisteredExternalClasses}static set RegisteredExternalClasses(e){_r.RegisteredExternalClasses=e}static get fallbackTexture(){return Re.FallbackTexture}static set fallbackTexture(e){Re.FallbackTexture=e}static FetchToRef(e,t,r,a,i,s){let o=Math.abs(e)*r%r|0,l=Math.abs(t)*a%a|0,c=(o+l*r)*4;s.r=i[c]/255,s.g=i[c+1]/255,s.b=i[c+2]/255,s.a=i[c+3]/255}static Mix(e,t,r){return 0}static Instantiate(e){return _r.Instantiate(e)}static SetImmediate(e){Ut.SetImmediate(e)}static IsExponentOfTwo(e){return!0}static FloatRound(e){return Math.fround(e)}static GetFilename(e){let t=e.lastIndexOf("/");return t<0?e:e.substring(t+1)}static GetFolderPath(e,t=!1){let r=e.lastIndexOf("/");return r<0?t?e:"":e.substring(0,r+1)}static ToDegrees(e){return e*180/Math.PI}static ToRadians(e){return e*Math.PI/180}static SmoothAngleChange(e,t,r=.9){let a=this.ToRadians(e),i=this.ToRadians(t);return this.ToDegrees(Math.atan2((1-r)*Math.sin(i)+r*Math.sin(a),(1-r)*Math.cos(i)+r*Math.cos(a)))}static MakeArray(e,t){return t!==!0&&(e===void 0||e==null)?null:Array.isArray(e)?e:[e]}static GetPointerPrefix(e){return et()&&!window.PointerEvent?"mouse":"pointer"}static SetCorsBehavior(e,t){ja(e,t)}static SetReferrerPolicyBehavior(e,t){t.referrerPolicy=e}static get PreprocessUrl(){return Xe.PreprocessUrl}static set PreprocessUrl(e){Xe.PreprocessUrl=e}static LoadImage(e,t,r,a,i,s){return Ya(e,t,r,a,i,s)}static LoadFile(e,t,r,a,i,s){return Gr(e,t,r,a,i,s)}static async LoadFileAsync(e,t=!0){return await new Promise((r,a)=>{Gr(e,i=>{r(i)},void 0,void 0,t,(i,s)=>{a(s)})})}static GetAssetUrl(e){if(!e)return"";if(ae.AssetBaseUrl&&e.startsWith(ae._DefaultAssetsUrl)){let t=ae.AssetBaseUrl.endsWith("/")?ae.AssetBaseUrl.slice(0,-1):ae.AssetBaseUrl;return e.replace(ae._DefaultAssetsUrl,t)}return e}static GetBabylonScriptURL(e,t){if(!e)return"";if(e.startsWith(ae._DefaultCdnUrl)){if(ae.ScriptBaseUrl){let r=ae.ScriptBaseUrl.endsWith("/")?ae.ScriptBaseUrl.slice(0,-1):ae.ScriptBaseUrl;e=e.replace(ae._DefaultCdnUrl,r)}else if(ae._CdnVersion){let r=`${ae._DefaultCdnUrl}/v${ae._CdnVersion}`;e.startsWith(r)||(e=e.replace(ae._DefaultCdnUrl,r))}}return e=ae.ScriptPreprocessUrl(e),t&&!ae.IsAbsoluteUrl(e)&&(e=ae.GetAbsoluteUrl(e)),e}static LoadBabylonScript(e,t,r,a){e=ae.GetBabylonScriptURL(e),ae.LoadScript(e,t,r)}static async LoadBabylonScriptAsync(e){return e=ae.GetBabylonScriptURL(e),await ae.LoadScriptAsync(e)}static _LoadScriptNative(e,t,r,a,i=!1){if(_native){if(i){let s="Loading a script as an ES module is not supported in Babylon Native";r?.(s,new Error(s));return}ae.LoadFile(e,s=>{try{Function(s).apply(null),t&&t()}catch(o){r&&r("LoadScript Error",o)}},void 0,void 0,!1,(s,o)=>{r&&r("LoadScript Error",o)})}}static _LoadScriptWeb(e,t,r,a,i=!1){if(typeof importScripts=="function"){try{importScripts(e),t&&t()}catch(l){r?.(`Unable to load script '${e}' in worker`,l)}return}else if(!et()){r?.(`Cannot load script '${e}' outside of a window or a worker`);return}let s=document.getElementsByTagName("head")[0],o=document.createElement("script");i?(o.setAttribute("type","module"),o.innerText=e):(o.setAttribute("type","text/javascript"),o.setAttribute("src",e)),a&&(o.id=a),o.onload=()=>{t&&t()},o.onerror=l=>{r&&r(`Unable to load script '${e}'`,l)},s.appendChild(o)}static async LoadScriptAsync(e,t){return await new Promise((r,a)=>{this.LoadScript(e,()=>{r()},(i,s)=>{a(s||new Error(i))},t)})}static ReadFileAsDataURL(e,t,r){let a=new FileReader,i={onCompleteObservable:new xe,abort:()=>a.abort()};return a.onloadend=()=>{i.onCompleteObservable.notifyObservers(i)},a.onload=s=>{t(s.target.result)},a.onprogress=r,a.readAsDataURL(e),i}static ReadFile(e,t,r,a,i){return Fn(e,t,r,a,i)}static FileAsURL(e){let t=new Blob([e]);return window.URL.createObjectURL(t)}static Format(e,t=2){return e.toFixed(t)}static DeepCopy(e,t,r,a){Wa.DeepCopy(e,t,r,a)}static IsEmpty(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}static RegisterTopRootEvents(e,t){for(let r=0;r<t.length;r++){let a=t[r];e.addEventListener(a.name,a.handler,!1);try{window.parent&&window.parent.addEventListener(a.name,a.handler,!1)}catch{}}}static UnregisterTopRootEvents(e,t){for(let r=0;r<t.length;r++){let a=t[r];e.removeEventListener(a.name,a.handler);try{e.parent&&e.parent.removeEventListener(a.name,a.handler)}catch{}}}static async DumpFramebuffer(e,t,r,a,i="image/png",s,o){throw Oe("DumpTools")}static DumpData(e,t,r,a,i="image/png",s,o=!1,l=!1,c){throw Oe("DumpTools")}static async DumpDataAsync(e,t,r,a="image/png",i,s=!1,o=!1,l){throw Oe("DumpTools")}static _IsOffScreenCanvas(e){return e.convertToBlob!==void 0}static ToBlob(e,t,r="image/png",a){!ae._IsOffScreenCanvas(e)&&!e.toBlob&&(e.toBlob=function(i,s,o){setTimeout(()=>{let l=atob(this.toDataURL(s,o).split(",")[1]),c=l.length,h=new Uint8Array(c);for(let f=0;f<c;f++)h[f]=l.charCodeAt(f);i(new Blob([h]))})}),ae._IsOffScreenCanvas(e)?e.convertToBlob({type:r,quality:a}).then(i=>t(i)):e.toBlob(function(i){t(i)},r,a)}static DownloadBlob(e,t){if("download"in document.createElement("a")){if(!t){let r=new Date;t="screenshot_"+((r.getFullYear()+"-"+(r.getMonth()+1)).slice(2)+"-"+r.getDate()+"_"+r.getHours()+"-"+("0"+r.getMinutes()).slice(-2))+".png"}ae.Download(e,t)}else if(e&&typeof URL<"u"){let r=URL.createObjectURL(e),a=window.open("");if(!a)return;let i=a.document.createElement("img");i.onload=function(){URL.revokeObjectURL(r)},i.src=r,a.document.body.appendChild(i)}}static EncodeScreenshotCanvasData(e,t,r="image/png",a,i){if(typeof a=="string"||!t)this.ToBlob(e,function(s){s&&ae.DownloadBlob(s,a),t&&t("")},r,i);else if(t){if(ae._IsOffScreenCanvas(e)){e.convertToBlob({type:r,quality:i}).then(o=>{let l=new FileReader;l.readAsDataURL(o),l.onloadend=()=>{let c=l.result;t(c)}});return}let s=e.toDataURL(r,i);t(s)}}static Download(e,t){if(typeof URL>"u")return;let r=window.URL.createObjectURL(e),a=document.createElement("a");document.body.appendChild(a),a.style.display="none",a.href=r,a.download=t,a.addEventListener("click",()=>{a.parentElement&&a.parentElement.removeChild(a)}),a.click(),window.URL.revokeObjectURL(r)}static BackCompatCameraNoPreventDefault(e){return typeof e[0]=="boolean"?e[0]:typeof e[1]=="boolean"?e[1]:!1}static CreateScreenshot(e,t,r,a,i="image/png",s=!1,o){throw Oe("ScreenshotTools")}static async CreateScreenshotAsync(e,t,r,a="image/png",i){throw Oe("ScreenshotTools")}static CreateScreenshotUsingRenderTarget(e,t,r,a,i="image/png",s=1,o=!1,l,c=!1,h=!1,f=!0,_,g){throw Oe("ScreenshotTools")}static async CreateScreenshotUsingRenderTargetAsync(e,t,r,a="image/png",i=1,s=!1,o,l=!1,c=!1,h=!0,f,_){throw Oe("ScreenshotTools")}static RandomId(){return Da()}static IsBase64(e){return ms(e)}static DecodeBase64(e){return Gn(e)}static get errorsCount(){return X.errorsCount}static Log(e){X.Log(e)}static Warn(e){X.Warn(e)}static Error(e){X.Error(e)}static get LogCache(){return X.LogCache}static ClearLogCache(){X.ClearLogCache()}static set LogLevels(e){X.LogLevels=e}static set PerformanceLogLevel(e){if((e&ae.PerformanceUserMarkLogLevel)===ae.PerformanceUserMarkLogLevel){_native?.enablePerformanceLogging?(_native.enablePerformanceLogging(1),ae.StartPerformanceCounter=ae._StartMarkNative,ae.EndPerformanceCounter=ae._EndMarkNative):(ae.StartPerformanceCounter=ae._StartUserMark,ae.EndPerformanceCounter=ae._EndUserMark);return}if((e&ae.PerformanceConsoleLogLevel)===ae.PerformanceConsoleLogLevel){_native?.enablePerformanceLogging?(_native.enablePerformanceLogging(2),ae.StartPerformanceCounter=ae._StartMarkNative,ae.EndPerformanceCounter=ae._EndMarkNative):(ae.StartPerformanceCounter=ae._StartPerformanceConsole,ae.EndPerformanceCounter=ae._EndPerformanceConsole);return}ae.StartPerformanceCounter=ae._StartPerformanceCounterDisabled,ae.EndPerformanceCounter=ae._EndPerformanceCounterDisabled,_native?.disablePerformanceLogging?.()}static _StartPerformanceCounterDisabled(e,t){}static _EndPerformanceCounterDisabled(e,t){}static _StartUserMark(e,t=!0){if(!ae._Performance){if(!et())return;ae._Performance=window.performance}!t||!ae._Performance.mark||ae._Performance.mark(e+"-Begin")}static _EndUserMark(e,t=!0){!t||!ae._Performance.mark||(ae._Performance.mark(e+"-End"),ae._Performance.measure(e,e+"-Begin",e+"-End"))}static _StartPerformanceConsole(e,t=!0){t&&(ae._StartUserMark(e,t),console.time&&console.time(e))}static _EndPerformanceConsole(e,t=!0){t&&(ae._EndUserMark(e,t),console.timeEnd(e))}static _StartMarkNative(e,t=!0){if(t&&_native?.startPerformanceCounter)if(ae._NativePerformanceCounterHandles.has(e))ae.Warn(`Performance counter with name ${e} is already started.`);else{let r=_native.startPerformanceCounter(e);ae._NativePerformanceCounterHandles.set(e,r)}}static _EndMarkNative(e,t=!0){if(t&&_native?.endPerformanceCounter){let r=ae._NativePerformanceCounterHandles.get(e);r?(_native.endPerformanceCounter(r),ae._NativePerformanceCounterHandles.delete(e)):ae.Warn(`Performance counter with name ${e} was not started.`)}}static get Now(){return Gt.Now}static GetClassName(e,t=!1){let r=null;return!t&&e.getClassName?r=e.getClassName():(e instanceof Object&&(r=(t?e:Object.getPrototypeOf(e)).constructor.__bjsclassName__),r||(r=typeof e)),r}static First(e,t){for(let r of e)if(t(r))return r;return null}static getFullClassName(e,t=!1){let r=null,a=null;if(!t&&e.getClassName)r=e.getClassName();else{if(e instanceof Object){let i=t?e:Object.getPrototypeOf(e);r=i.constructor.__bjsclassName__,a=i.constructor.__bjsmoduleName__}r||(r=typeof e)}return r?(a!=null?a+".":"")+r:null}static async DelayAsync(e){await new Promise(t=>{setTimeout(()=>{t()},e)})}static IsSafari(){return jn()?/^((?!chrome|android).)*safari/i.test(navigator.userAgent):!1}};ae=me;me.AssetBaseUrl="";me.UseCustomRequestHeaders=!1;me.CustomRequestHeaders=Bt.CustomRequestHeaders;me.GetDOMTextContent=Zn;me._DefaultCdnUrl="https://cdn.babylonjs.com";me._CdnVersion="9.40.0";me._DefaultAssetsUrl="https://assets.babylonjs.com/core";me.LoadScript=typeof _native>"u"?ae._LoadScriptWeb:ae._LoadScriptNative;me.GetAbsoluteUrl=typeof document=="object"?n=>{let e=document.createElement("a");return e.href=n,e.href}:typeof URL=="function"&&typeof location=="object"?n=>new URL(n,location.origin).href:()=>{throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")};me.NoneLogLevel=X.NoneLogLevel;me.MessageLogLevel=X.MessageLogLevel;me.WarningLogLevel=X.WarningLogLevel;me.ErrorLogLevel=X.ErrorLogLevel;me.AllLogLevel=X.AllLogLevel;me.IsWindowObjectExist=et;me.PerformanceNoneLogLevel=0;me.PerformanceUserMarkLogLevel=1;me.PerformanceConsoleLogLevel=2;me._NativePerformanceCounterHandles=new Map;me.StartPerformanceCounter=ae._StartPerformanceCounterDisabled;me.EndPerformanceCounter=ae._EndPerformanceCounterDisabled});var on,Th=k(()=>{on=class n{constructor(e){this.length=0,this.data=new Array(e),this._id=n._GlobalId++}push(e){this.data[this.length++]=e,this.length>this.data.length&&(this.data.length*=2)}forEach(e){for(let t=0;t<this.length;t++)e(this.data[t])}sort(e){this.data.sort(e)}reset(){this.length=0}dispose(){this.reset(),this.data&&(this.data.length=0)}concat(e){if(e.length!==0){this.length+e.length>this.data.length&&(this.data.length=(this.length+e.length)*2);for(let t=0;t<e.length;t++)this.data[this.length++]=(e.data||e)[t]}}indexOf(e){let t=this.data.indexOf(e);return t>=this.length?-1:t}contains(e){return this.indexOf(e)!==-1}};on._GlobalId=0});var Za,bh=k(()=>{Br();Za=class{static GetEffect(e){return e.getPipelineContext===void 0?e.effect:e}constructor(e,t=!0){this._wasPreviouslyReady=!1,this._forceRebindOnNextCall=!0,this._wasPreviouslyUsingInstances=null,this._recordedMaterial=null,this._recordedMaterialVersion=-1,this._recordedTexturesVersion=-1,this._recordedWorldFlag=-1,this._recordedVisibility=-1,this._recordedStart=-1,this._recordedCount=-1,this._recordedVerticesStart=-1,this._recordedVerticesCount=-1,this._recordedMaterialState=-1,this._recordedZOffset=0,this._recordedZOffsetUnits=0,this._recordedEngineState=null,this._recordedDomainState=0,this._recordedFillMode=-1,this._recordedOrientation=-1,this._recordedReverse=!1,this._recordedIndexBuffer=null,this._recordedSceneUbo=null,this._recordedVertexBuffers=null,this._recordedInstances=-1,this._recordedLights=null,this.effect=null,this.defines=null,this.drawContext=e.createDrawContext(),t&&(this.materialContext=e.createMaterialContext())}setEffect(e,t,r=!0){!r&&this.effect!==e&&this.drawContext?._releaseUniformBufferSlots?.(),this.effect=e,t!==void 0&&(this.defines=t),r&&this.drawContext?.reset()}_recreateDrawContext(e){let t=this.drawContext;if(!t)return;let r=t.useInstancing;t.dispose(),this.drawContext=e.createDrawContext(),this.drawContext&&r&&(this.drawContext.useInstancing=!0)}dispose(e=!1){if(this.effect){let t=this.effect;e?t.dispose():Ut.SetImmediate(()=>{t.getEngine().onEndFrameObservable.addOnce(()=>{t.dispose()})}),this.effect=null}this.drawContext?.dispose()}}});var xs={};Ct(xs,{postprocessVertexShaderWGSL:()=>Qm});var ys,wh,Qm,Ts=k(()=>{ir();ys="postprocessVertexShader",wh=`attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);
#define CUSTOM_VERTEX_MAIN_END
}
`;we.ShadersStoreWGSL[ys]||(we.ShadersStoreWGSL[ys]=wh);Qm={name:ys,shader:wh}});var ws={};Ct(ws,{postprocessVertexShader:()=>$m});var bs,Rh,$m,Rs=k(()=>{ir();bs="postprocessVertexShader",Rh=`attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
vUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);
#define CUSTOM_VERTEX_MAIN_END
}`;we.ShadersStore[bs]||(we.ShadersStore[bs]=Rh);$m={name:bs,shader:Rh}});var tr,Eh=k(()=>{Zt();gn();bh();tr=class n{static RegisterShaderCodeProcessing(e,t){if(!t){delete n._CustomShaderCodeProcessing[e??""];return}n._CustomShaderCodeProcessing[e??""]=t}static _GetShaderCodeProcessing(e){return n._CustomShaderCodeProcessing[e]??n._CustomShaderCodeProcessing[""]}get name(){return this.options.name}set name(e){this.options.name=e}isReady(){return this._drawWrapper.effect?.isReady()??!1}get drawWrapper(){return this._drawWrapper}get effect(){return this._drawWrapper.effect}set effect(e){this._drawWrapper.effect=e}constructor(e){this.alphaMode=0,this.onEffectCreatedObservable=new xe(void 0,!0),this.onApplyObservable=new xe,this._shadersLoaded=!1,this._webGPUReady=!1,this._importPromises=[],this._updateEffectId=0,this.options={...e,name:e.name||"effectWrapper",engine:e.engine,uniforms:e.uniforms||e.uniformNames||[],uniformNames:void 0,samplers:e.samplers||e.samplerNames||[],samplerNames:void 0,attributeNames:e.attributeNames||["position"],uniformBuffers:e.uniformBuffers||[],defines:e.defines||"",useShaderStore:e.useShaderStore||!1,vertexUrl:e.vertexUrl||e.vertexShader||"postprocess",vertexShader:void 0,fragmentShader:e.fragmentShader||"pass",indexParameters:e.indexParameters,blockCompilation:e.blockCompilation||!1,shaderLanguage:e.shaderLanguage||0,onCompiled:e.onCompiled||void 0,onError:e.onError||void 0,extraInitializations:e.extraInitializations||void 0,extraInitializationsAsync:e.extraInitializationsAsync||void 0,useAsPostProcess:e.useAsPostProcess??!1,allowEmptySourceTexture:e.allowEmptySourceTexture??!1},this.options.uniformNames=this.options.uniforms,this.options.samplerNames=this.options.samplers,this.options.vertexShader=this.options.vertexUrl,this.options.useAsPostProcess&&(!this.options.allowEmptySourceTexture&&this.options.samplers.indexOf("textureSampler")===-1&&this.options.samplers.push("textureSampler"),this.options.uniforms.indexOf("scale")===-1&&this.options.uniforms.push("scale")),e.vertexUrl||e.vertexShader?this._shaderPath={vertexSource:this.options.vertexShader}:(this.options.useAsPostProcess||(this.options.uniforms.push("scale"),this.onApplyObservable.add(()=>{this.effect.setFloat2("scale",1,1)})),this._shaderPath={vertex:this.options.vertexShader}),this._shaderPath.fragmentSource=this.options.fragmentShader,this._shaderPath.spectorName=this.options.name,this.options.useShaderStore&&(this._shaderPath.fragment=this._shaderPath.fragmentSource,this._shaderPath.vertex||(this._shaderPath.vertex=this._shaderPath.vertexSource),delete this._shaderPath.fragmentSource,delete this._shaderPath.vertexSource),this.onApplyObservable.add(()=>{this.bind()}),this.options.useShaderStore||(this._onContextRestoredObserver=this.options.engine.onContextRestoredObservable.add(()=>{this.effect._pipelineContext=null,this.effect._prepareEffect()})),this._drawWrapper=new Za(this.options.engine),this._webGPUReady=this.options.shaderLanguage===1;let t=Array.isArray(this.options.defines)?this.options.defines.join(`
`):this.options.defines;this._postConstructor(this.options.blockCompilation,t,this.options.extraInitializations)}_gatherImports(e=!1,t){}_postConstructor(e,t=null,r,a){this._importPromises.length=0,a&&this._importPromises.push(...a);let i=this.options.engine.isWebGPU&&!n.ForceGLSL;this._gatherImports(i,this._importPromises),this.options.useShaderStore&&this._shaderPath.vertex==="postprocess"&&this._importPromises.push(i&&this._webGPUReady?Promise.resolve().then(()=>(Ts(),xs)):Promise.resolve().then(()=>(Rs(),ws))),r!==void 0&&r(i,this._importPromises),i&&this._webGPUReady&&(this.options.shaderLanguage=1),e||this.updateEffect(t)}updateEffect(e=null,t=null,r=null,a,i,s,o,l){let c=n._GetShaderCodeProcessing(this.name);if(c?.defineCustomBindings){let x=t?.slice()??[];x.push(...this.options.uniforms);let R=r?.slice()??[];R.push(...this.options.samplers),e=c.defineCustomBindings(this.name,e,x,R),t=x,r=R}this.options.defines=e||"";let h=this._shadersLoaded||this._importPromises.length===0?void 0:async()=>{await Promise.all(this._importPromises),this._shadersLoaded=!0},f;this.options.extraInitializationsAsync?f=async()=>{await h?.(),await this.options.extraInitializationsAsync()}:f=h;let _=this._drawWrapper.effect,g=++this._updateEffectId,d=this.options.useShaderStore?i??this.options.onCompiled:i||this.options.onCompiled,m=s??this.options.onError,v=!0,T=null,b=d?function(x){v?(T??(T=[])).push(()=>d.call(this,x)):d.call(this,x)}:null,C=m?function(x,R){v?(T??(T=[])).push(()=>m.call(this,x,R)):m.call(this,x,R)}:null,A;if(this.options.useShaderStore?A=this.options.engine.createEffect({vertex:o??this._shaderPath.vertex,fragment:l??this._shaderPath.fragment},{attributes:this.options.attributeNames,uniformsNames:t||this.options.uniforms,uniformBuffersNames:this.options.uniformBuffers,samplers:r||this.options.samplers,defines:e!==null?e:"",fallbacks:null,onCompiled:b,onError:C,indexParameters:a||this.options.indexParameters,processCodeAfterIncludes:c?.processCodeAfterIncludes?(x,R)=>c.processCodeAfterIncludes(this.name,x,R):null,processFinalCode:c?.processFinalCode?(x,R)=>c.processFinalCode(this.name,x,R):null,shaderLanguage:this.options.shaderLanguage,extraInitializationsAsync:f},this.options.engine):A=new rt(this._shaderPath,this.options.attributeNames,t||this.options.uniforms,r||this.options.samplerNames,this.options.engine,e,void 0,b,C,void 0,void 0,this.options.shaderLanguage,f),v=!1,g!==this._updateEffectId){try{n._RunCallbacks(T)}finally{T=null,n._ReleaseReplacedEffect(A,this._drawWrapper.effect)}return}this._drawWrapper.effect=A,_&&n._ReleaseReplacedEffect(_,A),n._RunCallbacks(T),T=null,this._drawWrapper.effect===A&&this.onEffectCreatedObservable.notifyObservers(A)}static _RunCallbacks(e){if(e)for(let t of e)t()}static _ReleaseReplacedEffect(e,t){if(e===t||e.isDisposed||e.isReady()||e.getCompilationError()){e.dispose();return}let r=n._PendingReleases.get(e);if(r!==void 0){n._PendingReleases.set(e,r+1);return}n._PendingReleases.set(e,1);let a=()=>{e.onCompileObservable.remove(i),e.onErrorObservable.remove(s);let o=n._PendingReleases.get(e);if(o!==void 0){n._PendingReleases.delete(e);for(let l=0;l<o;l++)e.dispose()}},i=e.onCompileObservable.addOnce(a),s=e.onErrorObservable.addOnce(a)}bind(e=!1){this.options.useAsPostProcess&&!e&&(this.options.engine.setAlphaMode(this.alphaMode),this.drawWrapper.effect.setFloat2("scale",1,1)),n._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name,this._drawWrapper.effect)}dispose(e=!1){this._onContextRestoredObserver&&(this.effect.getEngine().onContextRestoredObservable.remove(this._onContextRestoredObserver),this._onContextRestoredObserver=null),this.onEffectCreatedObservable.clear(),this._drawWrapper.dispose(!0)}};tr.ForceGLSL=!1;tr._CustomShaderCodeProcessing={};tr._PendingReleases=new WeakMap});function Jm(){Ah||(Ah=!0,j.prototype.setTextureFromPostProcess=function(n,e,t){let r=null;e&&(e._forcedOutputTexture?r=e._forcedOutputTexture:e._textures.data[e._currentRenderTextureInd]&&(r=e._textures.data[e._currentRenderTextureInd])),this._bindTexture(n,r?.texture??null,t)},j.prototype.setTextureFromPostProcessOutput=function(n,e,t){this._bindTexture(n,e?._outputTexture?.texture??null,t)},rt.prototype.setTextureFromPostProcess=function(n,e){this._engine.setTextureFromPostProcess(this._samplers[n],e,n)},rt.prototype.setTextureFromPostProcessOutput=function(n,e){this._engine.setTextureFromPostProcessOutput(this._samplers[n],e,n)},Qr("BABYLON.PostProcess",Es))}var Es,Ah,Sh=k(()=>{Fa();Th();Zt();Nt();gn();Ma();La();Tn();mt();Kr();Eh();Es=(()=>{var n;let e=[],t,r=[],a=[],i,s,o=[],l=[],c,h=[],f=[],_,g=[],d=[],m,v=[],T=[],b,C=[],A=[],x,R=[],E=[],G,I,F=[],N=[],H,q=[],B=[],$,se=[],ve=[],Ee,Se=[],ze=[],De,Ie=[],st=[],Be,D=[],Z=[],ie,be=[],Me=[];return n=class{static get ForceGLSL(){return tr.ForceGLSL}static set ForceGLSL(S){tr.ForceGLSL=S}static RegisterShaderCodeProcessing(S,U){tr.RegisterShaderCodeProcessing(S,U)}get name(){return this._effectWrapper.name}set name(S){this._effectWrapper.name=S}get alphaMode(){return this._effectWrapper.alphaMode}set alphaMode(S){this._effectWrapper.alphaMode=S}get samples(){return this._samples}set samples(S){this._samples=Math.min(S,this._engine.getCaps().maxMSAASamples),this._textures.forEach(U=>{U.setSamples(this._samples)})}get shaderLanguage(){return this._shaderLanguage}getEffectName(){return this._fragmentUrl}set onActivate(S){this._onActivateObserver&&this.onActivateObservable.remove(this._onActivateObserver),S&&(this._onActivateObserver=this.onActivateObservable.add(S))}set onSizeChanged(S){this._onSizeChangedObserver&&this.onSizeChangedObservable.remove(this._onSizeChangedObserver),this._onSizeChangedObserver=this.onSizeChangedObservable.add(S)}set onApply(S){this._onApplyObserver&&this.onApplyObservable.remove(this._onApplyObserver),this._onApplyObserver=this.onApplyObservable.add(S)}set onBeforeRender(S){this._onBeforeRenderObserver&&this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver),this._onBeforeRenderObserver=this.onBeforeRenderObservable.add(S)}set onAfterRender(S){this._onAfterRenderObserver&&this.onAfterRenderObservable.remove(this._onAfterRenderObserver),this._onAfterRenderObserver=this.onAfterRenderObservable.add(S)}get inputTexture(){return this._textures.data[this._currentRenderTextureInd]}set inputTexture(S){this._forcedOutputTexture=S}restoreDefaultInputTexture(){this._forcedOutputTexture&&(this._forcedOutputTexture=null,this.markTextureDirty())}getCamera(){return this._camera}get texelSize(){return this._shareOutputWithPostProcess?this._shareOutputWithPostProcess.texelSize:(this._forcedOutputTexture&&this._texelSize.copyFromFloats(1/this._forcedOutputTexture.width,1/this._forcedOutputTexture.height),this._texelSize)}constructor(S,U,re,de,ue,Ce,Qe=1,ke,Ne,$e=null,tt=0,Te="postprocess",P,ee=!1,He=5,We,Ue){this._parentContainer=(te(this,e),null),this.uniqueId=te(this,r,void 0),this.width=(te(this,a),te(this,o,-1)),this.height=(te(this,l),te(this,h,-1)),this.nodeMaterialSource=(te(this,f),null),this._outputTexture=null,this.renderTargetSamplingMode=te(this,g,void 0),this.clearColor=(te(this,d),te(this,v,void 0)),this.autoClear=(te(this,T),te(this,C,!0)),this.forceAutoClearInAlphaMode=(te(this,A),te(this,R,!1)),this.alphaConstants=(te(this,E),te(this,F,void 0)),this.animations=(te(this,N),[]),this.enablePixelPerfectMode=te(this,q,!1),this.forceFullscreenViewport=(te(this,B),te(this,se,!0)),this.inspectableCustomProperties=te(this,ve),this.scaleMode=te(this,Se,1),this.alwaysForcePOT=(te(this,ze),te(this,Ie,!1)),this._samples=(te(this,st),te(this,D,1)),this.adaptScaleToCurrentViewport=(te(this,Z),te(this,be,!1)),this.doNotSerialize=(te(this,Me),!1),this._webGPUReady=!1,this._reusable=!1,this._renderId=0,this.externalTextureSamplerBinding=!1,this._textures=new on(2),this._textureCache=[],this._currentRenderTextureInd=0,this._scaleRatio=new Mt(1,1),this._texelSize=Mt.Zero(),this.onActivateObservable=new xe,this.onSizeChangedObservable=new xe,this.onApplyObservable=new xe,this.onBeforeRenderObservable=new xe,this.onAfterRenderObservable=new xe,this.onDisposeObservable=new xe,Jm();let Ke=1,Je=null,Ve;if(re&&!Array.isArray(re)){let Ae=re;re=Ae.uniforms??null,de=Ae.samplers??null,Ke=Ae.size??1,Ce=Ae.camera??null,Qe=Ae.samplingMode??1,ke=Ae.engine,Ne=Ae.reusable,$e=Array.isArray(Ae.defines)?Ae.defines.join(`
`):Ae.defines??null,tt=Ae.textureType??0,Te=Ae.vertexUrl??"postprocess",P=Ae.indexParameters,ee=Ae.blockCompilation??!1,He=Ae.textureFormat??5,We=Ae.shaderLanguage??0,Je=Ae.uniformBuffers??null,Ue=Ae.extraInitializations,Ve=Ae.effectWrapper}else ue&&(typeof ue=="number"?Ke=ue:Ke={width:ue.width,height:ue.height});if(this._useExistingThinPostProcess=!!Ve,this._effectWrapper=Ve??new tr({name:S,useShaderStore:!0,useAsPostProcess:!0,fragmentShader:U,engine:ke||Ce?.getScene().getEngine(),uniforms:re,samplers:de,uniformBuffers:Je,defines:$e,vertexUrl:Te,indexParameters:P,blockCompilation:!0,shaderLanguage:We,extraInitializations:void 0}),this.name=S,this.onEffectCreatedObservable=this._effectWrapper.onEffectCreatedObservable,Ce!=null?(this._camera=Ce,this._scene=Ce.getScene(),Ce.attachPostProcess(this),this._engine=this._scene.getEngine(),this._scene.addPostProcess(this),this.uniqueId=this._scene.getUniqueId()):ke&&(this._engine=ke,this._engine.postProcesses.push(this)),this._options=Ke,this.renderTargetSamplingMode=Qe||1,this._reusable=Ne||!1,this._textureType=tt,this._textureFormat=He,this._shaderLanguage=We||0,this._samplers=de||[],this._samplers.indexOf("textureSampler")===-1&&this._samplers.push("textureSampler"),this._fragmentUrl=U,this._vertexUrl=Te,this._parameters=re||[],this._parameters.indexOf("scale")===-1&&this._parameters.push("scale"),this._uniformBuffers=Je||[],this._indexParameters=P,!this._useExistingThinPostProcess){this._webGPUReady=this._shaderLanguage===1;let Ae=[];this._gatherImports(this._engine.isWebGPU&&!n.ForceGLSL,Ae),this._effectWrapper._webGPUReady=this._webGPUReady,this._effectWrapper._postConstructor(ee,$e,Ue,Ae)}}_gatherImports(S=!1,U){S&&this._webGPUReady?U.push(Promise.all([Promise.resolve().then(()=>(Ts(),xs))])):U.push(Promise.all([Promise.resolve().then(()=>(Rs(),ws))]))}getClassName(){return"PostProcess"}getEngine(){return this._engine}getEffect(){return this._effectWrapper.drawWrapper.effect}shareOutputWith(S){return this._disposeTextures(),this._shareOutputWithPostProcess=S,this}useOwnOutput(){this._textures.length==0&&(this._textures=new on(2)),this._shareOutputWithPostProcess=null}updateEffect(S=null,U=null,re=null,de,ue,Ce,Qe,ke){this._effectWrapper.updateEffect(S,U,re,de,ue,Ce,Qe,ke),this._postProcessDefines=Array.isArray(this._effectWrapper.options.defines)?this._effectWrapper.options.defines.join(`
`):this._effectWrapper.options.defines}isReusable(){return this._reusable}markTextureDirty(){this.width=-1}_createRenderTargetTexture(S,U,re=0){for(let ue=0;ue<this._textureCache.length;ue++)if(this._textureCache[ue].texture.width===S.width&&this._textureCache[ue].texture.height===S.height&&this._textureCache[ue].postProcessChannel===re&&this._textureCache[ue].texture._generateDepthBuffer===U.generateDepthBuffer&&this._textureCache[ue].texture.samples===U.samples)return this._textureCache[ue].texture;let de=this._engine.createRenderTargetTexture(S,U);return this._textureCache.push({texture:de,postProcessChannel:re,lastUsedRenderId:-1}),de}_flushTextureCache(){let S=this._renderId;for(let U=this._textureCache.length-1;U>=0;U--)if(S-this._textureCache[U].lastUsedRenderId>100){let re=!1;for(let de=0;de<this._textures.length;de++)if(this._textures.data[de]===this._textureCache[U].texture){re=!0;break}re||(this._textureCache[U].texture.dispose(),this._textureCache.splice(U,1))}}resize(S,U,re=null,de=!1,ue=!1){this._textures.length>0&&this._textures.reset(),this.width=S,this.height=U;let Ce=null;if(re){for(let Ne=0;Ne<re._postProcesses.length;Ne++)if(re._postProcesses[Ne]!==null){Ce=re._postProcesses[Ne];break}}let Qe={width:this.width,height:this.height},ke={generateMipMaps:de,generateDepthBuffer:ue||Ce===this,generateStencilBuffer:(ue||Ce===this)&&this._engine.isStencilEnable,samplingMode:this.renderTargetSamplingMode,type:this._textureType,format:this._textureFormat,samples:this._samples,label:"PostProcessRTT-"+this.name};this._textures.push(this._createRenderTargetTexture(Qe,ke,0)),this._reusable&&this._textures.push(this._createRenderTargetTexture(Qe,ke,1)),this._texelSize.copyFromFloats(1/this.width,1/this.height),this.onSizeChangedObservable.notifyObservers(this)}_getTarget(){let S;if(this._shareOutputWithPostProcess)S=this._shareOutputWithPostProcess.inputTexture;else if(this._forcedOutputTexture)S=this._forcedOutputTexture,this.width=this._forcedOutputTexture.width,this.height=this._forcedOutputTexture.height;else{S=this.inputTexture;let U;for(let re=0;re<this._textureCache.length;re++)if(this._textureCache[re].texture===S){U=this._textureCache[re];break}U&&(U.lastUsedRenderId=this._renderId)}return S}activate(S,U=null,re){let de=S===null||S.cameraRigMode!==void 0?S||this._camera:null,ue=de?.getScene()??S,Ce=ue.getEngine(),Qe=Ce.getCaps().maxTextureSize,ke=(U?U.width:this._engine.getRenderWidth(!0))*this._options|0,Ne=(U?U.height:this._engine.getRenderHeight(!0))*this._options|0;typeof this._options=="number"&&(ke=Math.max(1,ke),Ne=Math.max(1,Ne));let $e=this._options.width||ke,tt=this._options.height||Ne,Te=this.renderTargetSamplingMode!==7&&this.renderTargetSamplingMode!==1&&this.renderTargetSamplingMode!==2,P=null;if(!this._shareOutputWithPostProcess&&!this._forcedOutputTexture){if(this.adaptScaleToCurrentViewport){let ee=Ce.currentViewport;ee&&($e=Math.max(1,$e*ee.width),tt=Math.max(1,tt*ee.height))}(Te||this.alwaysForcePOT)&&(this._options.width||($e=Ce.needPOTTextures?Er($e,Qe,this.scaleMode):$e),this._options.height||(tt=Ce.needPOTTextures?Er(tt,Qe,this.scaleMode):tt)),(this.width!==$e||this.height!==tt||!(P=this._getTarget()))&&this.resize($e,tt,de,Te,re),this._textures.forEach(ee=>{ee.samples!==this.samples&&this._engine.updateRenderTargetTextureSampleCount(ee,this.samples)}),this._flushTextureCache(),this._renderId++}return P||(P=this._getTarget()),this.enablePixelPerfectMode?(this._scaleRatio.copyFromFloats(ke/$e,Ne/tt),this._engine.bindFramebuffer(P,0,ke,Ne,this.forceFullscreenViewport)):(this._scaleRatio.copyFromFloats(1,1),this._engine.bindFramebuffer(P,0,void 0,void 0,this.forceFullscreenViewport)),this._engine._debugInsertMarker?.(`post process ${this.name} input`),this.onActivateObservable.notifyObservers(de),this.autoClear&&(this.alphaMode===0||this.forceAutoClearInAlphaMode)&&this._engine.clear(this.clearColor?this.clearColor:ue.clearColor,ue._allowPostProcessClearColor,!0,!0),this._reusable&&(this._currentRenderTextureInd=(this._currentRenderTextureInd+1)%2),P}get isSupported(){return this._effectWrapper.drawWrapper.effect.isSupported}get aspectRatio(){return this._shareOutputWithPostProcess?this._shareOutputWithPostProcess.aspectRatio:this._forcedOutputTexture?this._forcedOutputTexture.width/this._forcedOutputTexture.height:this.width/this.height}isReady(){return this._effectWrapper.isReady()}apply(){if(!this._effectWrapper.isReady())return null;this._engine.enableEffect(this._effectWrapper.drawWrapper),this._engine.setState(!1),this._engine.setDepthBuffer(!1),this._engine.setDepthWrite(!1),this.alphaConstants&&this.getEngine().setAlphaConstants(this.alphaConstants.r,this.alphaConstants.g,this.alphaConstants.b,this.alphaConstants.a),this._engine.setAlphaMode(this.alphaMode);let S;return this._shareOutputWithPostProcess?S=this._shareOutputWithPostProcess.inputTexture:this._forcedOutputTexture?S=this._forcedOutputTexture:S=this.inputTexture,this.externalTextureSamplerBinding||this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler",S?.texture),this._effectWrapper.drawWrapper.effect.setVector2("scale",this._scaleRatio),this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect),this._effectWrapper.bind(!0),this._effectWrapper.drawWrapper.effect}_disposeTextures(){if(this._shareOutputWithPostProcess||this._forcedOutputTexture){this._disposeTextureCache();return}this._disposeTextureCache(),this._textures.dispose()}_disposeTextureCache(){for(let S=this._textureCache.length-1;S>=0;S--)this._textureCache[S].texture.dispose();this._textureCache.length=0}setPrePassRenderer(S){return this._prePassEffectConfiguration?(this._prePassEffectConfiguration=S.addEffectConfiguration(this._prePassEffectConfiguration),this._prePassEffectConfiguration.enabled=!0,!0):!1}dispose(S){S=S||this._camera,this._useExistingThinPostProcess||this._effectWrapper.dispose(),this._disposeTextures(),this._scene&&this._scene.removePostProcess(this);let U;if(this._parentContainer&&(U=this._parentContainer.postProcesses.indexOf(this),U>-1&&this._parentContainer.postProcesses.splice(U,1),this._parentContainer=null),U=this._engine.postProcesses.indexOf(this),U!==-1&&this._engine.postProcesses.splice(U,1),this.onDisposeObservable.notifyObservers(),!!S){if(S.detachPostProcess(this),U=S._postProcesses.indexOf(this),U===0&&S._postProcesses.length>0){let re=this._camera._getFirstPostProcess();re&&re.markTextureDirty()}this.onActivateObservable.clear(),this.onAfterRenderObservable.clear(),this.onApplyObservable.clear(),this.onBeforeRenderObservable.clear(),this.onSizeChangedObservable.clear(),this.onEffectCreatedObservable.clear()}}serialize(){let S=ht.Serialize(this),U=this.getCamera()||this._scene&&this._scene.activeCamera;return S.customType="BABYLON."+this.getClassName(),S.cameraId=U?U.id:null,S.reusable=this._reusable,S.textureType=this._textureType,S.fragmentUrl=this._fragmentUrl,S.parameters=this._parameters,S.samplers=this._samplers,S.uniformBuffers=this._uniformBuffers,S.options=this._options,S.defines=this._postProcessDefines,S.textureFormat=this._textureFormat,S.vertexUrl=this._vertexUrl,S.indexParameters=this._indexParameters,S}clone(){let S=this.serialize();S._engine=this._engine,S.cameraId=null;let U=n.Parse(S,this._scene,"");return U?(U.onActivateObservable=this.onActivateObservable.clone(),U.onSizeChangedObservable=this.onSizeChangedObservable.clone(),U.onApplyObservable=this.onApplyObservable.clone(),U.onBeforeRenderObservable=this.onBeforeRenderObservable.clone(),U.onAfterRenderObservable=this.onAfterRenderObservable.clone(),U._prePassEffectConfiguration=this._prePassEffectConfiguration,U):null}static Parse(S,U,re){let de=$r(S.customType);if(!de||!de._Parse)return null;let ue=U?U.getCameraById(S.cameraId):null;return de._Parse(S,ue,U,re)}static _Parse(S,U,re,de){return ht.Parse(()=>new n(S.name,S.fragmentUrl,S.parameters,S.samplers,S.options,U,S.renderTargetSamplingMode,S._engine,S.reusable,S.defines,S.textureType,S.vertexUrl,S.indexParameters,!1,S.textureFormat),S,re,de)}},(()=>{let fe=typeof Symbol=="function"&&Symbol.metadata?Object.create(null):void 0;t=[_e()],i=[_e()],s=[_e()],c=[_e()],_=[_e()],m=[kc()],b=[_e()],x=[_e()],G=[_e()],I=[_e()],H=[_e()],$=[_e()],Ee=[_e()],De=[_e()],Be=[_e("samples")],ie=[_e()],he(n,null,i,{kind:"getter",name:"name",static:!1,private:!1,access:{has:S=>"name"in S,get:S=>S.name},metadata:fe},null,e),he(n,null,G,{kind:"getter",name:"alphaMode",static:!1,private:!1,access:{has:S=>"alphaMode"in S,get:S=>S.alphaMode},metadata:fe},null,e),he(null,null,t,{kind:"field",name:"uniqueId",static:!1,private:!1,access:{has:S=>"uniqueId"in S,get:S=>S.uniqueId,set:(S,U)=>{S.uniqueId=U}},metadata:fe},r,a),he(null,null,s,{kind:"field",name:"width",static:!1,private:!1,access:{has:S=>"width"in S,get:S=>S.width,set:(S,U)=>{S.width=U}},metadata:fe},o,l),he(null,null,c,{kind:"field",name:"height",static:!1,private:!1,access:{has:S=>"height"in S,get:S=>S.height,set:(S,U)=>{S.height=U}},metadata:fe},h,f),he(null,null,_,{kind:"field",name:"renderTargetSamplingMode",static:!1,private:!1,access:{has:S=>"renderTargetSamplingMode"in S,get:S=>S.renderTargetSamplingMode,set:(S,U)=>{S.renderTargetSamplingMode=U}},metadata:fe},g,d),he(null,null,m,{kind:"field",name:"clearColor",static:!1,private:!1,access:{has:S=>"clearColor"in S,get:S=>S.clearColor,set:(S,U)=>{S.clearColor=U}},metadata:fe},v,T),he(null,null,b,{kind:"field",name:"autoClear",static:!1,private:!1,access:{has:S=>"autoClear"in S,get:S=>S.autoClear,set:(S,U)=>{S.autoClear=U}},metadata:fe},C,A),he(null,null,x,{kind:"field",name:"forceAutoClearInAlphaMode",static:!1,private:!1,access:{has:S=>"forceAutoClearInAlphaMode"in S,get:S=>S.forceAutoClearInAlphaMode,set:(S,U)=>{S.forceAutoClearInAlphaMode=U}},metadata:fe},R,E),he(null,null,I,{kind:"field",name:"alphaConstants",static:!1,private:!1,access:{has:S=>"alphaConstants"in S,get:S=>S.alphaConstants,set:(S,U)=>{S.alphaConstants=U}},metadata:fe},F,N),he(null,null,H,{kind:"field",name:"enablePixelPerfectMode",static:!1,private:!1,access:{has:S=>"enablePixelPerfectMode"in S,get:S=>S.enablePixelPerfectMode,set:(S,U)=>{S.enablePixelPerfectMode=U}},metadata:fe},q,B),he(null,null,$,{kind:"field",name:"forceFullscreenViewport",static:!1,private:!1,access:{has:S=>"forceFullscreenViewport"in S,get:S=>S.forceFullscreenViewport,set:(S,U)=>{S.forceFullscreenViewport=U}},metadata:fe},se,ve),he(null,null,Ee,{kind:"field",name:"scaleMode",static:!1,private:!1,access:{has:S=>"scaleMode"in S,get:S=>S.scaleMode,set:(S,U)=>{S.scaleMode=U}},metadata:fe},Se,ze),he(null,null,De,{kind:"field",name:"alwaysForcePOT",static:!1,private:!1,access:{has:S=>"alwaysForcePOT"in S,get:S=>S.alwaysForcePOT,set:(S,U)=>{S.alwaysForcePOT=U}},metadata:fe},Ie,st),he(null,null,Be,{kind:"field",name:"_samples",static:!1,private:!1,access:{has:S=>"_samples"in S,get:S=>S._samples,set:(S,U)=>{S._samples=U}},metadata:fe},D,Z),he(null,null,ie,{kind:"field",name:"adaptScaleToCurrentViewport",static:!1,private:!1,access:{has:S=>"adaptScaleToCurrentViewport"in S,get:S=>S.adaptScaleToCurrentViewport,set:(S,U)=>{S.adaptScaleToCurrentViewport=U}},metadata:fe},be,Me),fe&&Object.defineProperty(n,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:fe})})(),n})(),Ah=!1});function As(n){switch(n){case 35916:return 33776;case 35918:return 33778;case 35919:return 33779;case 37493:return 37492;case 37497:return 37496;case 37495:return 37494;case 37840:return 37808;case 37841:return 37809;case 37842:return 37810;case 37843:return 37811;case 37844:return 37812;case 37845:return 37813;case 37846:return 37814;case 37847:return 37815;case 37848:return 37816;case 37849:return 37817;case 37850:return 37818;case 37851:return 37819;case 37852:return 37820;case 37853:return 37821;case 36493:return 36492;default:return null}}var Ch=k(()=>{});var Ph=k(()=>{za()});var Kh={};Ct(Kh,{DDSTools:()=>Vt});function Qa(n){return n.charCodeAt(0)+(n.charCodeAt(1)<<8)+(n.charCodeAt(2)<<16)+(n.charCodeAt(3)<<24)}function t0(n){return String.fromCharCode(n&255,n>>8&255,n>>16&255,n>>24&255)}var e0,Fh,Gh,Mh,Dh,Ih,Bh,Lh,Oh,Ss,Uh,zh,kh,Nh,r0,Cs,n0,a0,Hh,Wh,Ps,Vh,Fs,Xh,i0,s0,o0,l0,c0,h0,f0,Vt,Gs=k(()=>{Ar();Ze();as();Ph();e0=542327876,Fh=131072,Gh=512,Mh=4,Dh=64,Ih=131072;Bh=Qa("DXT1"),Lh=Qa("DXT3"),Oh=Qa("DXT5"),Ss=Qa("DX10"),Uh=113,zh=116,kh=2,Nh=10,r0=88,Cs=31,n0=0,a0=1,Hh=2,Wh=3,Ps=4,Vh=7,Fs=20,Xh=21,i0=22,s0=23,o0=24,l0=25,c0=26,h0=28,f0=32,Vt=class n{static GetDDSInfo(e){let t=new Int32Array(e.buffer,e.byteOffset,Cs),r=new Int32Array(e.buffer,e.byteOffset,Cs+4),a=1;t[Hh]&Fh&&(a=Math.max(1,t[Vh]));let i=t[Xh],s=i===Ss?r[f0]:0,o=0;switch(i){case Uh:o=2;break;case zh:o=1;break;case Ss:if(s===Nh){o=2;break}if(s===kh){o=1;break}}return{width:t[Ps],height:t[Wh],mipmapCount:a,isFourCC:(t[Fs]&Mh)===Mh,isRGB:(t[Fs]&Dh)===Dh,isLuminance:(t[Fs]&Ih)===Ih,isCube:(t[h0]&Gh)===Gh,isCompressed:i===Bh||i===Lh||i===Oh,dxgiFormat:s,textureType:o}}static _GetHalfFloatAsFloatRGBAArrayBuffer(e,t,r,a,i,s){let o=new Float32Array(a),l=new Uint16Array(i,r),c=0;for(let h=0;h<t;h++)for(let f=0;f<e;f++){let _=(f+h*e)*4;o[c]=Rt(l[_]),o[c+1]=Rt(l[_+1]),o[c+2]=Rt(l[_+2]),n.StoreLODInAlphaChannel?o[c+3]=s:o[c+3]=Rt(l[_+3]),c+=4}return o}static _GetHalfFloatRGBAArrayBuffer(e,t,r,a,i,s){if(n.StoreLODInAlphaChannel){let o=new Uint16Array(a),l=new Uint16Array(i,r),c=0;for(let h=0;h<t;h++)for(let f=0;f<e;f++){let _=(f+h*e)*4;o[c]=l[_],o[c+1]=l[_+1],o[c+2]=l[_+2],o[c+3]=It(s),c+=4}return o}return new Uint16Array(i,r,a)}static _GetFloatRGBAArrayBuffer(e,t,r,a,i,s){if(n.StoreLODInAlphaChannel){let o=new Float32Array(a),l=new Float32Array(i,r),c=0;for(let h=0;h<t;h++)for(let f=0;f<e;f++){let _=(f+h*e)*4;o[c]=l[_],o[c+1]=l[_+1],o[c+2]=l[_+2],o[c+3]=s,c+=4}return o}return new Float32Array(i,r,a)}static _GetFloatAsHalfFloatRGBAArrayBuffer(e,t,r,a,i,s){let o=new Uint16Array(a),l=new Float32Array(i,r),c=0;for(let h=0;h<t;h++)for(let f=0;f<e;f++)o[c]=It(l[c]),o[c+1]=It(l[c+1]),o[c+2]=It(l[c+2]),n.StoreLODInAlphaChannel?o[c+3]=It(s):o[c+3]=It(l[c+3]),c+=4;return o}static _GetFloatAsUIntRGBAArrayBuffer(e,t,r,a,i,s){let o=new Uint8Array(a),l=new Float32Array(i,r),c=0;for(let h=0;h<t;h++)for(let f=0;f<e;f++){let _=(f+h*e)*4;o[c]=ye(l[_])*255,o[c+1]=ye(l[_+1])*255,o[c+2]=ye(l[_+2])*255,n.StoreLODInAlphaChannel?o[c+3]=s:o[c+3]=ye(l[_+3])*255,c+=4}return o}static _GetHalfFloatAsUIntRGBAArrayBuffer(e,t,r,a,i,s){let o=new Uint8Array(a),l=new Uint16Array(i,r),c=0;for(let h=0;h<t;h++)for(let f=0;f<e;f++){let _=(f+h*e)*4;o[c]=ye(Rt(l[_]))*255,o[c+1]=ye(Rt(l[_+1]))*255,o[c+2]=ye(Rt(l[_+2]))*255,n.StoreLODInAlphaChannel?o[c+3]=s:o[c+3]=ye(Rt(l[_+3]))*255,c+=4}return o}static _GetRGBAArrayBuffer(e,t,r,a,i,s,o,l,c){let h=new Uint8Array(a),f=new Uint8Array(i,r),_=0;for(let g=0;g<t;g++)for(let d=0;d<e;d++){let m=(d+g*e)*4;h[_]=f[m+s],h[_+1]=f[m+o],h[_+2]=f[m+l],h[_+3]=f[m+c],_+=4}return h}static _ExtractLongWordOrder(e){return e===0||e===255||e===-16777216?0:1+n._ExtractLongWordOrder(e>>8)}static _GetRGBArrayBuffer(e,t,r,a,i,s,o,l){let c=new Uint8Array(a),h=new Uint8Array(i,r),f=0;for(let _=0;_<t;_++)for(let g=0;g<e;g++){let d=(g+_*e)*3;c[f]=h[d+s],c[f+1]=h[d+o],c[f+2]=h[d+l],f+=3}return c}static _GetLuminanceArrayBuffer(e,t,r,a,i){let s=new Uint8Array(a),o=new Uint8Array(i,r),l=0;for(let c=0;c<t;c++)for(let h=0;h<e;h++){let f=h+c*e;s[l]=o[f],l++}return s}static UploadDDSLevels(e,t,r,a,i,s,o=-1,l,c=!0){let h=null;a.sphericalPolynomial&&(h=[]);let f=!!e.getCaps().s3tc;t.generateMipMaps=i;let _=new Int32Array(r.buffer,r.byteOffset,Cs),g,d,m,v=0,T,b,C,A,x=0,R=1;if(_[n0]!==e0){X.Error("Invalid magic number in DDS header");return}if(!a.isFourCC&&!a.isRGB&&!a.isLuminance){X.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");return}if(a.isCompressed&&!f){X.Error("Compressed textures are not supported on this platform.");return}let E=_[i0];T=_[a0]+4;let G=!1;if(a.isFourCC)switch(g=_[Xh],g){case Bh:R=8,x=33777;break;case Lh:R=16,x=33778;break;case Oh:R=16,x=33779;break;case Uh:G=!0,E=64;break;case zh:G=!0,E=128;break;case Ss:{T+=20;let $=!1;switch(a.dxgiFormat){case Nh:G=!0,E=64,$=!0;break;case kh:G=!0,E=128,$=!0;break;case r0:a.isRGB=!0,a.isFourCC=!1,E=32,$=!0;break}if($)break}default:X.Error(["Unsupported FourCC code:",t0(g)]);return}let I=n._ExtractLongWordOrder(_[s0]),F=n._ExtractLongWordOrder(_[o0]),N=n._ExtractLongWordOrder(_[l0]),H=n._ExtractLongWordOrder(_[c0]);G&&(x=e._getRGBABufferInternalSizedFormat(a.textureType)),C=1,_[Hh]&Fh&&i!==!1&&(C=Math.max(1,_[Vh]));let q=l||0,B=e.getCaps();for(let $=q;$<s;$++){for(d=_[Ps],m=_[Wh],A=0;A<C;++A){if(o===-1||o===A){let se=o===-1?A:0;if(!a.isCompressed&&a.isFourCC){t.format=5,v=d*m*4;let ve=null;if(e._badOS||e._badDesktopOS||!B.textureHalfFloat&&!B.textureFloat)E===128?(ve=n._GetFloatAsUIntRGBAArrayBuffer(d,m,r.byteOffset+T,v,r.buffer,se),h&&se==0&&h.push(n._GetFloatRGBAArrayBuffer(d,m,r.byteOffset+T,v,r.buffer,se))):E===64&&(ve=n._GetHalfFloatAsUIntRGBAArrayBuffer(d,m,r.byteOffset+T,v,r.buffer,se),h&&se==0&&h.push(n._GetHalfFloatAsFloatRGBAArrayBuffer(d,m,r.byteOffset+T,v,r.buffer,se))),t.type=0;else{let Ee=B.textureFloat&&(c&&B.textureFloatLinearFiltering||!c),Se=B.textureHalfFloat&&(c&&B.textureHalfFloatLinearFiltering||!c),ze=(E===128||E===64&&!Se)&&Ee?1:(E===64||E===128&&!Ee)&&Se?2:0,De,Ie=null;switch(E){case 128:{switch(ze){case 1:De=n._GetFloatRGBAArrayBuffer,Ie=null;break;case 2:De=n._GetFloatAsHalfFloatRGBAArrayBuffer,Ie=n._GetFloatRGBAArrayBuffer;break;case 0:De=n._GetFloatAsUIntRGBAArrayBuffer,Ie=n._GetFloatRGBAArrayBuffer;break}break}default:{switch(ze){case 1:De=n._GetHalfFloatAsFloatRGBAArrayBuffer,Ie=null;break;case 2:De=n._GetHalfFloatRGBAArrayBuffer,Ie=n._GetHalfFloatAsFloatRGBAArrayBuffer;break;case 0:De=n._GetHalfFloatAsUIntRGBAArrayBuffer,Ie=n._GetHalfFloatAsFloatRGBAArrayBuffer;break}break}}t.type=ze,ve=De(d,m,r.byteOffset+T,v,r.buffer,se),h&&se==0&&h.push(Ie?Ie(d,m,r.byteOffset+T,v,r.buffer,se):ve)}ve&&e._uploadDataToTextureDirectly(t,ve,$,se)}else if(a.isRGB)t.type=0,E===24?(t.format=4,v=d*m*3,b=n._GetRGBArrayBuffer(d,m,r.byteOffset+T,v,r.buffer,I,F,N),e._uploadDataToTextureDirectly(t,b,$,se)):(t.format=5,v=d*m*4,b=n._GetRGBAArrayBuffer(d,m,r.byteOffset+T,v,r.buffer,I,F,N,H),e._uploadDataToTextureDirectly(t,b,$,se));else if(a.isLuminance){let ve=e._getUnpackAlignement(),Ee=d;v=Math.floor((d+ve-1)/ve)*ve*(m-1)+Ee,b=n._GetLuminanceArrayBuffer(d,m,r.byteOffset+T,v,r.buffer),t.format=1,t.type=0,e._uploadDataToTextureDirectly(t,b,$,se)}else v=Math.max(4,d)/4*Math.max(4,m)/4*R,b=new Uint8Array(r.buffer,r.byteOffset+T,v),t.type=0,e._uploadCompressedDataToTextureDirectly(t,x,d,m,b,$,se)}T+=E?d*m*(E/8):v,d*=.5,m*=.5,d=Math.max(1,d),m=Math.max(1,m)}if(l!==void 0)break}h&&h.length>0?a.sphericalPolynomial=ur.ConvertCubeMapToSphericalPolynomial({size:_[Ps],right:h[0],left:h[1],up:h[2],down:h[3],front:h[4],back:h[5],format:5,type:1,gammaSpace:!1}):a.sphericalPolynomial=void 0}};Vt.StoreLODInAlphaChannel=!1});function sf(n){return n.split(" ").filter(e=>e!=="").map(e=>parseFloat(e))}function Ms(n,e,t){for(;t.length!==e;){let r=sf(n.lines[n.index++]);t.push(...r)}}function u0(n,e,t){let r=0,a=0,i=0,s=0,o=0,l=0;for(let T=0;T<n.numberOfHorizontalAngles-1;T++)if(t<n.horizontalAngles[T+1]||T===n.numberOfHorizontalAngles-2){a=T,i=n.horizontalAngles[T],s=n.horizontalAngles[T+1];break}for(let T=0;T<n.numberOfVerticalAngles-1;T++)if(e<n.verticalAngles[T+1]||T===n.numberOfVerticalAngles-2){r=T,o=n.verticalAngles[T],l=n.verticalAngles[T+1];break}let c=s-i,h=l-o;if(h===0)return 0;let f=c===0?0:(t-i)/c,_=(e-o)/h,g=c===0?a:a+1,d=Zr(n.candelaValues[a][r],n.candelaValues[g][r],f),m=Zr(n.candelaValues[a][r+1],n.candelaValues[g][r+1],f);return Zr(d,m,_)}function of(n){let r={lines:new TextDecoder("utf-8").decode(n).split(`
`),index:0},a={version:r.lines[0],candelaValues:[],horizontalAngles:[],verticalAngles:[],numberOfHorizontalAngles:0,numberOfVerticalAngles:0};for(r.index=1;r.lines.length>0&&!r.lines[r.index].includes("TILT=");)r.index++;r.lines[r.index].includes("INCLUDE"),r.index++;let i=sf(r.lines[r.index++]);a.numberOfLights=i[0],a.lumensPerLamp=i[1],a.numberOfVerticalAngles=i[3],a.numberOfHorizontalAngles=i[4],a.photometricType=i[5],a.unitsType=i[6],a.width=i[7],a.length=i[8],a.height=i[9],r.index++;for(let g=0;g<a.numberOfHorizontalAngles;g++)a.candelaValues[g]=[];Ms(r,a.numberOfVerticalAngles,a.verticalAngles),Ms(r,a.numberOfHorizontalAngles,a.horizontalAngles);for(let g=0;g<a.numberOfHorizontalAngles;g++)Ms(r,a.numberOfVerticalAngles,a.candelaValues[g]);let s=-1;for(let g=0;g<a.numberOfHorizontalAngles;g++)for(let d=0;d<a.numberOfVerticalAngles;d++)s=Math.max(s,a.candelaValues[g][d]);if(s>0)for(let g=0;g<a.numberOfHorizontalAngles;g++)for(let d=0;d<a.numberOfVerticalAngles;d++)a.candelaValues[g][d]/=s;let o=180,l=o*2,c=l*o,h=new Float32Array(l*o),f=a.horizontalAngles[0],_=a.horizontalAngles[a.numberOfHorizontalAngles-1];for(let g=0;g<c;g++){let d=g%l,m=Math.floor(g/l);_-f!==0&&(d<f||d>=_)&&(d%=_*2,d>_&&(d=_*2-d)),h[m+d*o]=u0(a,m,d)}return{width:l/2,height:1,data:h}}var lf=k(()=>{Ar()});var cf={};Ct(cf,{_IESTextureLoader:()=>Ds});var Ds,hf=k(()=>{lf();Ds=class{constructor(){this.supportCascades=!1}loadCubeData(){throw".ies not supported in Cube."}loadData(e,t,r){let a=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),i=of(a);r(i.width,i.height,!!t.useMipMaps,!1,()=>{let s=t.getEngine();t.type=1,t.format=6,t._gammaSpace=!1,s._uploadDataToTextureDirectly(t,i.data)})}}});function $a(){ff||(ff=!0,wt.prototype._sphericalPolynomialTargetSize=0,wt.prototype.forceSphericalPolynomialsRecompute=function(){this._texture&&(this._texture._sphericalPolynomial=null,this._texture._sphericalPolynomialPromise=null,this._texture._sphericalPolynomialComputed=!1)},Object.defineProperty(wt.prototype,"sphericalPolynomial",{get:function(){if(this._texture){if(this._texture._sphericalPolynomial||this._texture._sphericalPolynomialComputed)return this._texture._sphericalPolynomial;if(this._texture.isReady)return this._texture._sphericalPolynomialPromise||(this._texture._sphericalPolynomialPromise=ur.ConvertCubeMapTextureToSphericalPolynomial(this),this._texture._sphericalPolynomialPromise===null?this._texture._sphericalPolynomialComputed=!0:this._texture._sphericalPolynomialPromise.then(n=>{this._texture._sphericalPolynomial=n,this._texture._sphericalPolynomialComputed=!0})),null}return null},set:function(n){this._texture&&(this._texture._sphericalPolynomial=n)},enumerable:!0,configurable:!0}))}var ff,Is=k(()=>{as();Sn();ff=!1});var uf={};Ct(uf,{_DDSTextureLoader:()=>Bs});var Bs,_f=k(()=>{ns();Gs();Is();Bs=class{constructor(){this.supportCascades=!0}loadCubeData(e,t,r,a){$a();let i=t.getEngine(),s,o=!1,l=1e3;if(Array.isArray(e))for(let c=0;c<e.length;c++){let h=e[c];s=Vt.GetDDSInfo(h),t.width=s.width,t.height=s.height,o=(s.isRGB||s.isLuminance||s.mipmapCount>1)&&t.generateMipMaps,i._unpackFlipY(s.isCompressed),Vt.UploadDDSLevels(i,t,h,s,o,6,-1,c),!s.isFourCC&&s.mipmapCount===1?i.generateMipMapsForCubemap(t):l=s.mipmapCount-1}else{let c=e;s=Vt.GetDDSInfo(c),t.width=s.width,t.height=s.height,r&&(s.sphericalPolynomial=new Ht),o=(s.isRGB||s.isLuminance||s.mipmapCount>1)&&t.generateMipMaps,i._unpackFlipY(s.isCompressed),Vt.UploadDDSLevels(i,t,c,s,o,6),!s.isFourCC&&s.mipmapCount===1?i.generateMipMapsForCubemap(t,!1):l=s.mipmapCount-1}s?.sphericalPolynomial?t._sphericalPolynomial=s.sphericalPolynomial:!r&&t._isPrefiltered&&(t._sphericalPolynomial=t._sphericalPolynomial??new Ht),i._setCubeMapTextureParams(t,o,l),t.isReady=!0,t.onLoadedObservable.notifyObservers(t),t.onLoadedObservable.clear(),a&&a({isDDS:!0,width:t.width,info:s,data:e,texture:t})}loadData(e,t,r){let a=Vt.GetDDSInfo(e),i=(a.isRGB||a.isLuminance||a.mipmapCount>1)&&t.generateMipMaps&&Math.max(a.width,a.height)>>a.mipmapCount-1===1;r(a.width,a.height,i,a.isFourCC,()=>{Vt.UploadDDSLevels(t.getEngine(),t,e,a,i,1)})}}});function df(){let n={cTFETC1:0,cTFETC2:1,cTFBC1:2,cTFBC3:3,cTFBC4:4,cTFBC5:5,cTFBC7:6,cTFPVRTC1_4_RGB:8,cTFPVRTC1_4_RGBA:9,cTFASTC_4x4:10,cTFATC_RGB:11,cTFATC_RGBA_INTERPOLATED_ALPHA:12,cTFRGBA32:13,cTFRGB565:14,cTFBGR565:15,cTFRGBA4444:16,cTFFXT1_RGB:17,cTFPVRTC2_4_RGB:18,cTFPVRTC2_4_RGBA:19,cTFETC2_EAC_R11:20,cTFETC2_EAC_RG11:21},e=null;onmessage=s=>{if(s.data.action==="init"){if(s.data.url)try{importScripts(s.data.url)}catch(o){postMessage({action:"error",error:o})}e||(e=BASIS({wasmBinary:s.data.wasmBinary})),e!==null&&e.then(o=>{BASIS=o,o.initializeBasis(),postMessage({action:"init"})})}else if(s.data.action==="transcode"){let o=s.data.config,l=s.data.imageData,c=new BASIS.BasisFile(l),h=r(c),f=s.data.ignoreSupportedFormats?null:t(s.data.config,h),_=!1;f===null&&(_=!0,f=h.hasAlpha?n.cTFBC3:n.cTFBC1);let g=!0;c.startTranscoding()||(g=!1);let d=[];for(let m=0;m<h.images.length&&g;m++){let v=h.images[m];if(o.loadSingleImage===void 0||o.loadSingleImage===m){let T=v.levels.length;o.loadMipmapLevels===!1&&(T=1);for(let b=0;b<T;b++){let C=v.levels[b],A=a(c,m,b,f,_);if(!A){g=!1;break}C.transcodedPixels=A,d.push(C.transcodedPixels.buffer)}}}c.close(),c.delete(),_&&(f=-1),g?postMessage({action:"transcode",success:g,id:s.data.id,fileInfo:h,format:f},d):postMessage({action:"transcode",success:g,id:s.data.id})}};function t(s,o){let l=null;return s.supportedCompressionFormats&&(s.supportedCompressionFormats.astc?l=n.cTFASTC_4x4:s.supportedCompressionFormats.bc7?l=n.cTFBC7:s.supportedCompressionFormats.s3tc?l=o.hasAlpha?n.cTFBC3:n.cTFBC1:s.supportedCompressionFormats.pvrtc?l=o.hasAlpha?n.cTFPVRTC1_4_RGBA:n.cTFPVRTC1_4_RGB:s.supportedCompressionFormats.etc2?l=n.cTFETC2:s.supportedCompressionFormats.etc1?l=n.cTFETC1:l=n.cTFRGB565),l}function r(s){let o=s.getHasAlpha(),l=s.getNumImages(),c=[];for(let f=0;f<l;f++){let _={levels:[]},g=s.getNumLevels(f);for(let d=0;d<g;d++){let m={width:s.getImageWidth(f,d),height:s.getImageHeight(f,d)};_.levels.push(m)}c.push(_)}return{hasAlpha:o,images:c}}function a(s,o,l,c,h){let f=s.getImageTranscodedSizeInBytes(o,l,c),_=new Uint8Array(f);if(!s.transcodeImage(_,o,l,c,1,0))return null;if(h){let g=s.getImageWidth(o,l)+3&-4,d=s.getImageHeight(o,l)+3&-4;_=i(_,0,g,d)}return _}function i(s,o,l,c){let h=new Uint16Array(4),f=new Uint16Array(l*c),_=l/4,g=c/4;for(let d=0;d<g;d++)for(let m=0;m<_;m++){let v=o+8*(d*_+m);h[0]=s[v]|s[v+1]<<8,h[1]=s[v+2]|s[v+3]<<8,h[2]=(2*(h[0]&31)+1*(h[1]&31))/3|(2*(h[0]&2016)+1*(h[1]&2016))/3&2016|(2*(h[0]&63488)+1*(h[1]&63488))/3&63488,h[3]=(2*(h[1]&31)+1*(h[0]&31))/3|(2*(h[1]&2016)+1*(h[0]&2016))/3&2016|(2*(h[1]&63488)+1*(h[0]&63488))/3&63488;for(let T=0;T<4;T++){let b=s[v+4+T],C=(d*4+T)*l+m*4;f[C++]=h[b&3],f[C++]=h[b>>2&3],f[C++]=h[b>>4&3],f[C]=h[b>>6&3]}}return f}}async function pf(n,e,t){return await new Promise((r,a)=>{let i=s=>{s.data.action==="init"?(n.removeEventListener("message",i),r(n)):s.data.action==="error"&&a(s.data.error||"error initializing worker")};n.addEventListener("message",i),n.postMessage({action:"init",url:t?me.GetBabylonScriptURL(t):void 0,wasmBinary:e},[e])})}var gf=k(()=>{sn()});var pr,ei,_0,Ls,kr,d0,p0,g0,ti,Ja,ri,m0,mf=k(()=>{sn();Ze();rh();zt();gf();(function(n){n[n.cTFETC1=0]="cTFETC1",n[n.cTFETC2=1]="cTFETC2",n[n.cTFBC1=2]="cTFBC1",n[n.cTFBC3=3]="cTFBC3",n[n.cTFBC4=4]="cTFBC4",n[n.cTFBC5=5]="cTFBC5",n[n.cTFBC7=6]="cTFBC7",n[n.cTFPVRTC1_4_RGB=8]="cTFPVRTC1_4_RGB",n[n.cTFPVRTC1_4_RGBA=9]="cTFPVRTC1_4_RGBA",n[n.cTFASTC_4x4=10]="cTFASTC_4x4",n[n.cTFATC_RGB=11]="cTFATC_RGB",n[n.cTFATC_RGBA_INTERPOLATED_ALPHA=12]="cTFATC_RGBA_INTERPOLATED_ALPHA",n[n.cTFRGBA32=13]="cTFRGBA32",n[n.cTFRGB565=14]="cTFRGB565",n[n.cTFBGR565=15]="cTFBGR565",n[n.cTFRGBA4444=16]="cTFRGBA4444",n[n.cTFFXT1_RGB=17]="cTFFXT1_RGB",n[n.cTFPVRTC2_4_RGB=18]="cTFPVRTC2_4_RGB",n[n.cTFPVRTC2_4_RGBA=19]="cTFPVRTC2_4_RGBA",n[n.cTFETC2_EAC_R11=20]="cTFETC2_EAC_R11",n[n.cTFETC2_EAC_RG11=21]="cTFETC2_EAC_RG11"})(pr||(pr={}));ei={JSModuleURL:`${me._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,WasmModuleURL:`${me._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`},_0=(n,e)=>{let t;switch(n){case pr.cTFETC1:t=36196;break;case pr.cTFBC1:t=33776;break;case pr.cTFBC4:t=33779;break;case pr.cTFASTC_4x4:t=37808;break;case pr.cTFETC2:t=37496;break;case pr.cTFBC7:t=36492;break}if(t===void 0)throw"The chosen Basis transcoder format is not currently supported";return t},Ls=null,kr=null,d0=0,p0=!1,g0=async()=>(Ls||(Ls=new Promise((n,e)=>{kr?n(kr):me.LoadFileAsync(me.GetBabylonScriptURL(ei.WasmModuleURL)).then(t=>{if(typeof URL!="function")return e("Basis transcoder requires an environment with a URL constructor");let r=URL.createObjectURL(new Blob([`(${df})()`],{type:"application/javascript"}));kr=new Worker(r),pf(kr,t,ei.JSModuleURL).then(n,e)}).catch(e)})),await Ls),ti=async(n,e)=>{let t=n instanceof ArrayBuffer?new Uint8Array(n):n;return await new Promise((r,a)=>{g0().then(()=>{let i=d0++,s=l=>{l.data.action==="transcode"&&l.data.id===i&&(kr.removeEventListener("message",s),l.data.success?r(l.data):a("Transcode is not supported on this device"))};kr.addEventListener("message",s);let o=new Uint8Array(t.byteLength);o.set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),kr.postMessage({action:"transcode",id:i,imageData:o,config:e,ignoreSupportedFormats:p0},[o.buffer])},i=>{a(i)})})},Ja=(n,e)=>{let t=e._gl?.TEXTURE_2D;n.isCube&&(t=e._gl?.TEXTURE_CUBE_MAP),e._bindTextureDirectly(t,n,!0)},ri=(n,e)=>{let t=n.getEngine();for(let r=0;r<e.fileInfo.images.length;r++){let a=e.fileInfo.images[r].levels[0];if(n._invertVScale=n.invertY,e.format===-1||e.format===pr.cTFRGB565)if(n.type=10,n.format=4,t._features.basisNeedsPOT&&(Math.log2(a.width)%1!==0||Math.log2(a.height)%1!==0)){let i=new qe(t,2);n._invertVScale=n.invertY,i.type=10,i.format=4,i.width=a.width+3&-4,i.height=a.height+3&-4,Ja(i,t),t._uploadDataToTextureDirectly(i,new Uint16Array(a.transcodedPixels.buffer),r,0,4,!0),t._rescaleTexture(i,n,t.scenes[0],t._getInternalFormat(4),()=>{t._releaseTexture(i),Ja(n,t)})}else n._invertVScale=!n.invertY,n.width=a.width+3&-4,n.height=a.height+3&-4,n.samplingMode=2,Ja(n,t),t._uploadDataToTextureDirectly(n,new Uint16Array(a.transcodedPixels.buffer),r,0,4,!0);else{n.width=a.width,n.height=a.height,n.generateMipMaps=e.fileInfo.images[r].levels.length>1;let i=m0.GetInternalFormatFromBasisFormat(e.format,t);n.format=i,Ja(n,t);let s=e.fileInfo.images[r].levels;for(let o=0;o<s.length;o++){let l=s[o];t._uploadCompressedDataToTextureDirectly(n,i,l.width,l.height,l.transcodedPixels,r,o)}t._features.basisNeedsPOT&&(Math.log2(n.width)%1!==0||Math.log2(n.height)%1!==0)&&(X.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with non power of two dimensions in webGL 1."),n._cachedWrapU=ls.CLAMP_ADDRESSMODE,n._cachedWrapV=ls.CLAMP_ADDRESSMODE)}}},m0={JSModuleURL:ei.JSModuleURL,WasmModuleURL:ei.WasmModuleURL,GetInternalFormatFromBasisFormat:_0,TranscodeAsync:ti,LoadTextureFromTranscodeResult:ri}});var vf={};Ct(vf,{_BasisTextureLoader:()=>Os});var Os,yf=k(()=>{mf();sn();Os=class{constructor(){this.supportCascades=!1}loadCubeData(e,t,r,a,i){if(Array.isArray(e))return;let s=t.getEngine().getCaps(),o={supportedCompressionFormats:{etc1:!!s.etc1,s3tc:!!s.s3tc,pvrtc:!!s.pvrtc,etc2:!!s.etc2,astc:!!s.astc,bc7:!!s.bptc}};ti(e,o).then(l=>{let c=l.fileInfo.images[0].levels.length>1&&t.generateMipMaps;ri(t,l),t.getEngine()._setCubeMapTextureParams(t,c),t.isReady=!0,t.onLoadedObservable.notifyObservers(t),t.onLoadedObservable.clear(),a&&a()}).catch(l=>{me.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"),t.isReady=!0,i&&i(l)})}loadData(e,t,r){let a=t.getEngine().getCaps(),i={supportedCompressionFormats:{etc1:!!a.etc1,s3tc:!!a.s3tc,pvrtc:!!a.pvrtc,etc2:!!a.etc2,astc:!!a.astc,bc7:!!a.bptc}};ti(e,i).then(s=>{let o=s.fileInfo.images[0].levels[0],l=s.fileInfo.images[0].levels.length>1&&t.generateMipMaps;r(o.width,o.height,l,s.format!==-1,()=>{ri(t,s)})}).catch(s=>{me.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"),me.Warn(`Failed to transcode Basis file: ${s}`),r(0,0,!1,!1,()=>{},!0)})}}});var Us,xf,Tf,bf=k(()=>{ir();Us="helperFunctions",xf=`const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF_MIN: f32=5.96046448e-08; 
const LinearEncodePowerApprox: f32=2.2;const GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;const LuminanceEncodeApprox: vec3f=vec3f(0.2126,0.7152,0.0722);const Epsilon:f32=0.0000001;fn square(x: f32)->f32 {return x*x;}
fn saturate(x: f32)->f32 {return clamp(x,0.0,1.0);}
fn saturateVec3(x: vec3f)->vec3f {return clamp(x,vec3f(),vec3f(1.0));}
fn saturateEps(x: f32)->f32 {return clamp(x,Epsilon,1.0);}
fn maxEps(x: f32)->f32 {return max(x,Epsilon);}
fn maxEpsVec3(x: vec3f)->vec3f {return max(x,vec3f(Epsilon));}
fn absEps(x: f32)->f32 {return abs(x)+Epsilon;}
fn transposeMat3(inMatrix: mat3x3f)->mat3x3f {let i0: vec3f=inMatrix[0];let i1: vec3f=inMatrix[1];let i2: vec3f=inMatrix[2];let outMatrix:mat3x3f=mat3x3f(
vec3(i0.x,i1.x,i2.x),
vec3(i0.y,i1.y,i2.y),
vec3(i0.z,i1.z,i2.z)
);return outMatrix;}
fn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,
b11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,
b21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}
#if USE_EXACT_SRGB_CONVERSIONS
fn toLinearSpaceExact(color: vec3f)->vec3f
{let nearZeroSection: vec3f=0.0773993808*color;let remainingSection: vec3f=pow(0.947867299*(color+vec3f(0.055)),vec3f(2.4));return select(remainingSection,nearZeroSection,color<=vec3f(0.04045));}
fn toGammaSpaceExact(color: vec3f)->vec3f
{let nearZeroSection: vec3f=12.92*color;let remainingSection: vec3f=1.055*pow(color,vec3f(0.41666))-vec3f(0.055);return select(remainingSection,nearZeroSection,color<=vec3f(0.0031308));}
#endif
fn toLinearSpace(color: f32)->f32
{
#if USE_EXACT_SRGB_CONVERSIONS
var nearZeroSection=0.0773993808*color;var remainingSection=pow(0.947867299*(color+0.055),2.4);return select(remainingSection,nearZeroSection,color<=0.04045);
#else
return pow(color,LinearEncodePowerApprox);
#endif
}
fn toLinearSpaceVec3(color: vec3f)->vec3f
{
#if USE_EXACT_SRGB_CONVERSIONS
return toLinearSpaceExact(color);
#else
return pow(color,vec3f(LinearEncodePowerApprox));
#endif
}
fn toLinearSpaceVec4(color: vec4<f32>)->vec4<f32>
{
#if USE_EXACT_SRGB_CONVERSIONS
return vec4f(toLinearSpaceExact(color.rgb),color.a);
#else
return vec4f(pow(color.rgb,vec3f(LinearEncodePowerApprox)),color.a);
#endif
}
fn toGammaSpace(color: vec4<f32>)->vec4<f32>
{
#if USE_EXACT_SRGB_CONVERSIONS
return vec4<f32>(toGammaSpaceExact(color.rgb),color.a);
#else
return vec4<f32>(pow(color.rgb,vec3f(GammaEncodePowerApprox)),color.a);
#endif
}
fn toGammaSpaceVec3(color: vec3f)->vec3f
{
#if USE_EXACT_SRGB_CONVERSIONS
return toGammaSpaceExact(color);
#else
return pow(color,vec3f(GammaEncodePowerApprox));
#endif
}
fn squareVec3(value: vec3f)->vec3f
{return value*value;}
fn pow5(value: f32)->f32 {let sq: f32=value*value;return sq*sq*value;}
fn double_refract(I: vec3f,N: vec3f,eta: f32)->vec3f {let Tfront: vec3f=refract(I,N,1.0/eta);let Nback: vec3f=normalize(reflect(N,Tfront));return refract(Tfront,-Nback,eta);}
fn getLuminanceUnclamped(color: vec3f)->f32
{return dot(color,LuminanceEncodeApprox);}
fn getLuminance(color: vec3f)->f32
{return saturate(getLuminanceUnclamped(color));}
fn getRand(seed: vec2<f32>)->f32 {return fract(sin(dot(seed.xy ,vec2<f32>(12.9898,78.233)))*43758.5453);}
fn dither(seed: vec2<f32>,varianceAmount: f32)->f32 {let rand: f32=getRand(seed);let normVariance: f32=varianceAmount/255.0;let dither: f32=mix(-normVariance,normVariance,rand);return dither;}
const rgbdMaxRange: f32=255.0;fn toRGBD(color: vec3f)->vec4<f32> {let maxRGB: f32=max(max(color.r,max(color.g,color.b)),Epsilon);var D: f32 =max(rgbdMaxRange/maxRGB,1.);D =clamp(floor(D)/255.0,0.,1.);var rgb: vec3f =color.rgb*D;rgb=toGammaSpaceVec3(rgb);return vec4<f32>(saturateVec3(rgb),D);}
fn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}
fn parallaxCorrectNormal(vertexPos: vec3f,origVec: vec3f,cubeSize: vec3f,cubePos: vec3f)->vec3f {let invOrigVec: vec3f=vec3f(1.)/origVec;let halfSize: vec3f=cubeSize*0.5;let intersecAtMaxPlane: vec3f=(cubePos+halfSize-vertexPos)*invOrigVec;let intersecAtMinPlane: vec3f=(cubePos-halfSize-vertexPos)*invOrigVec;let largestIntersec: vec3f=max(intersecAtMaxPlane,intersecAtMinPlane);let distance: f32=min(min(largestIntersec.x,largestIntersec.y),largestIntersec.z);let intersectPositionWS: vec3f=vertexPos+origVec*distance;return intersectPositionWS-cubePos;}
fn equirectangularToCubemapDirection(uv : vec2f)->vec3f {var longitude : f32=uv.x*TWO_PI-PI;var latitude : f32=HALF_PI-uv.y*PI;var direction : vec3f;direction.x=cos(latitude)*sin(longitude);direction.y=sin(latitude);direction.z=cos(latitude)*cos(longitude);return direction;}
fn sqrtClamped(value: f32)->f32 {return sqrt(max(value,0.));}
fn avg(value: vec3f)->f32 {return dot(value,vec3f(0.333333333));}
fn singleScatterToMultiScatterAlbedo(rho_ss: vec3f)->vec3f {let s: vec3f=sqrt(max(vec3f(1.0)-rho_ss,vec3f(0.0)));return (vec3f(1.0)-s)*(vec3f(1.0)-vec3f(0.139)*s)/(vec3f(1.0)+vec3f(1.17)*s);}
fn multiScatterToSingleScatterAlbedo(rho_ms: vec3f)->vec3f {var s: vec3f=4.09712f+4.20863f*rho_ms-sqrt(9.59217f+41.6808f*rho_ms+17.7126f*rho_ms*rho_ms);s=select(s,vec3f(1.0f),rho_ms<=vec3f(0.0f));return 1.0f-s*s;}
fn multiScatterToSingleScatterAlbedoWithAniso(rho_ms: vec3f,aniso: f32)->vec3f {var s: vec3f=4.09712+4.20863f*rho_ms-sqrt(9.59217f+41.6808f*rho_ms+17.7126f*rho_ms*rho_ms);s=select(s,vec3f(1.0f),rho_ms<=vec3f(0.0f));return (vec3f(1.0f)-s*s)/maxEpsVec3(vec3f(1.0f)-vec3f(aniso)*s*s);}
fn min3(v: vec3f)->f32 {return min(v.x,min(v.y,v.z));}
fn max3(v: vec3f)->f32 {return max(v.x,max(v.y,v.z));}
fn uint2float(i: u32)->f32 {return bitcast<f32>(0x3F800000u | (i>>9u))-1.0;}
fn plasticSequence(rstate: u32)->vec2f {return vec2f(uint2float(rstate*3242174889u),
uint2float(rstate*2447445414u));}
`;we.IncludesShadersStoreWGSL[Us]||(we.IncludesShadersStoreWGSL[Us]=xf);Tf={name:Us,shader:xf}});var Rf={};Ct(Rf,{rgbdDecodePixelShaderWGSL:()=>y0});var zs,wf,v0,y0,Ef=k(()=>{ir();bf();zs="rgbdDecodePixelShader",wf=`varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;
#include<helperFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(textureSampler,textureSamplerSampler,input.vUV)),1.0);}`;we.ShadersStoreWGSL[zs]||(we.ShadersStoreWGSL[zs]=wf);v0=[Tf];for(let n of v0)we.IncludesShadersStoreWGSL[n.name]||(we.IncludesShadersStoreWGSL[n.name]=n.shader);y0={name:zs,shader:wf}});var ks,Af,Sf,Cf=k(()=>{ir();ks="helperFunctions",Af=`const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;const float HALF_MIN=5.96046448e-08; 
const float LinearEncodePowerApprox=2.2;const float GammaEncodePowerApprox=1.0/LinearEncodePowerApprox;const vec3 LuminanceEncodeApprox=vec3(0.2126,0.7152,0.0722);const float Epsilon=0.0000001;
#define saturate(x) clamp(x,0.0,1.0)
#define absEps(x) abs(x)+Epsilon
#define maxEps(x) max(x,Epsilon)
#define saturateEps(x) clamp(x,Epsilon,1.0)
mat3 transposeMat3(mat3 inMatrix) {vec3 i0=inMatrix[0];vec3 i1=inMatrix[1];vec3 i2=inMatrix[2];mat3 outMatrix=mat3(
vec3(i0.x,i1.x,i2.x),
vec3(i0.y,i1.y,i2.y),
vec3(i0.z,i1.z,i2.z)
);return outMatrix;}
mat3 inverseMat3(mat3 inMatrix) {float a00=inMatrix[0][0],a01=inMatrix[0][1],a02=inMatrix[0][2];float a10=inMatrix[1][0],a11=inMatrix[1][1],a12=inMatrix[1][2];float a20=inMatrix[2][0],a21=inMatrix[2][1],a22=inMatrix[2][2];float b01=a22*a11-a12*a21;float b11=-a22*a10+a12*a20;float b21=a21*a10-a11*a20;float det=a00*b01+a01*b11+a02*b21;return mat3(b01,(-a22*a01+a02*a21),(a12*a01-a02*a11),
b11,(a22*a00-a02*a20),(-a12*a00+a02*a10),
b21,(-a21*a00+a01*a20),(a11*a00-a01*a10))/det;}
#if USE_EXACT_SRGB_CONVERSIONS
vec3 toLinearSpaceExact(vec3 color)
{vec3 nearZeroSection=0.0773993808*color;vec3 remainingSection=pow(0.947867299*(color+vec3(0.055)),vec3(2.4));
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
return mix(remainingSection,nearZeroSection,lessThanEqual(color,vec3(0.04045)));
#else
return
vec3(
color.r<=0.04045 ? nearZeroSection.r : remainingSection.r,
color.g<=0.04045 ? nearZeroSection.g : remainingSection.g,
color.b<=0.04045 ? nearZeroSection.b : remainingSection.b);
#endif
}
vec3 toGammaSpaceExact(vec3 color)
{vec3 nearZeroSection=12.92*color;vec3 remainingSection=1.055*pow(color,vec3(0.41666))-vec3(0.055);
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
return mix(remainingSection,nearZeroSection,lessThanEqual(color,vec3(0.0031308)));
#else
return
vec3(
color.r<=0.0031308 ? nearZeroSection.r : remainingSection.r,
color.g<=0.0031308 ? nearZeroSection.g : remainingSection.g,
color.b<=0.0031308 ? nearZeroSection.b : remainingSection.b);
#endif
}
#endif
float toLinearSpace(float color)
{
#if USE_EXACT_SRGB_CONVERSIONS
float nearZeroSection=0.0773993808*color;float remainingSection=pow(0.947867299*(color+0.055),2.4);return color<=0.04045 ? nearZeroSection : remainingSection;
#else
return pow(color,LinearEncodePowerApprox);
#endif
}
vec3 toLinearSpace(vec3 color)
{
#if USE_EXACT_SRGB_CONVERSIONS
return toLinearSpaceExact(color);
#else
return pow(color,vec3(LinearEncodePowerApprox));
#endif
}
vec4 toLinearSpace(vec4 color)
{
#if USE_EXACT_SRGB_CONVERSIONS
return vec4(toLinearSpaceExact(color.rgb),color.a);
#else
return vec4(pow(color.rgb,vec3(LinearEncodePowerApprox)),color.a);
#endif
}
float toGammaSpace(float color)
{
#if USE_EXACT_SRGB_CONVERSIONS
float nearZeroSection=12.92*color;float remainingSection=1.055*pow(color,0.41666)-0.055;return color<=0.0031308 ? nearZeroSection : remainingSection;
#else
return pow(color,GammaEncodePowerApprox);
#endif
}
vec3 toGammaSpace(vec3 color)
{
#if USE_EXACT_SRGB_CONVERSIONS
return toGammaSpaceExact(color);
#else
return pow(color,vec3(GammaEncodePowerApprox));
#endif
}
vec4 toGammaSpace(vec4 color)
{
#if USE_EXACT_SRGB_CONVERSIONS
return vec4(toGammaSpaceExact(color.rgb),color.a);
#else
return vec4(pow(color.rgb,vec3(GammaEncodePowerApprox)),color.a);
#endif
}
float square(float value)
{return value*value;}
vec3 square(vec3 value)
{return value*value;}
float pow5(float value) {float sq=value*value;return sq*sq*value;}
vec3 double_refract(vec3 I,vec3 N,float eta) {vec3 Tfront=refract(I,N,1.0/eta);vec3 Nback=normalize(reflect(N,Tfront));return refract(Tfront,-Nback,eta);}
float getLuminanceUnclamped(vec3 color)
{return dot(color,LuminanceEncodeApprox);}
float getLuminance(vec3 color)
{return saturate(getLuminanceUnclamped(color));}
float getRand(vec2 seed) {return fract(sin(dot(seed.xy ,vec2(12.9898,78.233)))*43758.5453);}
float dither(vec2 seed,float varianceAmount) {float rand=getRand(seed);float normVariance=varianceAmount/255.0;float dither=mix(-normVariance,normVariance,rand);return dither;}
const float rgbdMaxRange=255.;vec4 toRGBD(vec3 color) {float maxRGB=maxEps(max(color.r,max(color.g,color.b)));float D =max(rgbdMaxRange/maxRGB,1.);D =saturate(floor(D)/255.);vec3 rgb=color.rgb*D;rgb=toGammaSpace(rgb);return vec4(saturate(rgb),D);}
vec3 fromRGBD(vec4 rgbd) {rgbd.rgb=toLinearSpace(rgbd.rgb);return rgbd.rgb/rgbd.a;}
vec3 parallaxCorrectNormal( vec3 vertexPos,vec3 origVec,vec3 cubeSize,vec3 cubePos ) {vec3 invOrigVec=vec3(1.)/origVec;vec3 halfSize=cubeSize*0.5;vec3 intersecAtMaxPlane=(cubePos+halfSize-vertexPos)*invOrigVec;vec3 intersecAtMinPlane=(cubePos-halfSize-vertexPos)*invOrigVec;vec3 largestIntersec=max(intersecAtMaxPlane,intersecAtMinPlane);float distance=min(min(largestIntersec.x,largestIntersec.y),largestIntersec.z);vec3 intersectPositionWS=vertexPos+origVec*distance;return intersectPositionWS-cubePos;}
vec3 equirectangularToCubemapDirection(vec2 uv) {float longitude=uv.x*TWO_PI-PI;float latitude=HALF_PI-uv.y*PI;vec3 direction;direction.x=cos(latitude)*sin(longitude);direction.y=sin(latitude);direction.z=cos(latitude)*cos(longitude);return direction;}
float sqrtClamped(float value) {return sqrt(max(value,0.));}
float avg(vec3 value) {return dot(value,vec3(0.333333333));}
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
precision highp int;uint extractBits(uint value,int offset,int width) {return (value>>offset) & ((1u<<width)-1u);}
int onlyBitPosition(uint value) {return (floatBitsToInt(float(value))>>23)-0x7f;}
vec3 singleScatterToMultiScatterAlbedo(vec3 rho_ss) {vec3 s=sqrt(max(vec3(1.0)-rho_ss,vec3(0.0)));return (vec3(1.0)-s)*(vec3(1.0)-vec3(0.139)*s)/(vec3(1.0)+vec3(1.17)*s);}
vec3 multiScatterToSingleScatterAlbedo(vec3 rho_ms) {vec3 s=4.09712+4.20863*rho_ms-sqrt(9.59217+41.6808*rho_ms+17.7126*rho_ms*rho_ms);s=mix(s,vec3(1.0),vec3(lessThanEqual(rho_ms,vec3(0.0))));return 1.0-s*s;}
vec3 multiScatterToSingleScatterAlbedo(vec3 rho_ms,float aniso) {vec3 s=4.09712+4.20863*rho_ms-sqrt(9.59217+41.6808*rho_ms+17.7126*rho_ms*rho_ms);s=mix(s,vec3(1.0),vec3(lessThanEqual(rho_ms,vec3(0.0))));return (1.0-s*s)/maxEps(1.0-aniso*s*s);}
float min3(vec3 v) {return min(v.x,min(v.y,v.z));}
float max3(vec3 v) {return max(v.x,max(v.y,v.z));}
float uint2float(uint i) {return uintBitsToFloat(0x3F800000u | (i>>9u))-1.0;}
vec2 plasticSequence(const uint rstate) {return vec2(uint2float(rstate*3242174889u),
uint2float(rstate*2447445414u));}
#endif
`;we.IncludesShadersStore[ks]||(we.IncludesShadersStore[ks]=Af);Sf={name:ks,shader:Af}});var Ff={};Ct(Ff,{rgbdDecodePixelShader:()=>T0});var Ns,Pf,x0,T0,Gf=k(()=>{ir();Cf();Ns="rgbdDecodePixelShader",Pf=`varying vec2 vUV;uniform sampler2D textureSampler;
#include<helperFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) 
{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}`;we.ShadersStore[Ns]||(we.ShadersStore[Ns]=Pf);x0=[Sf];for(let n of x0)we.IncludesShadersStore[n.name]||(we.IncludesShadersStore[n.name]=n.shader);T0={name:Ns,shader:Pf}});function Bf(n){let e=new DataView(n.buffer,n.byteOffset,n.byteLength),t=0;for(let s=0;s<Df.length;s++)if(e.getUint8(t++)!==Df[s])return X.Error("Not a babylon environment map"),null;let r="",a;for(;a=e.getUint8(t++);)r+=String.fromCharCode(a);let i=JSON.parse(r);return i=Mn(i),i.binaryDataPosition=t,i.specular&&(i.specular.lodGenerationScale=i.specular.lodGenerationScale||.8),i}function Mn(n){if(n.version>Mf)throw new Error(`Unsupported babylon environment map version "${n.version}". Latest supported version is "${Mf}".`);return n.version===2||(n={...n,version:2,imageType:ni}),n}function b0(n,e){e=Mn(e);let t=e.specular,r=Math.log2(e.width);if(r=Math.round(r)+1,t.mipmaps.length!==6*r)throw new Error(`Unsupported specular mipmaps number "${t.mipmaps.length}"`);let a=new Array(r);for(let i=0;i<r;i++){a[i]=new Array(6);for(let s=0;s<6;s++){let o=t.mipmaps[i*6+s];a[i][s]=new Uint8Array(n.buffer,n.byteOffset+e.binaryDataPosition+o.position,o.length)}}return a}function w0(n,e){e=Mn(e);let t=new Array(6),r=e.irradiance?.irradianceTexture;if(r){if(r.faces.length!==6)throw new Error(`Incorrect irradiance texture faces number "${r.faces.length}"`);for(let a=0;a<6;a++){let i=r.faces[a];t[a]=new Uint8Array(n.buffer,n.byteOffset+e.binaryDataPosition+i.position,i.length)}}return t}function Lf(n,e,t){t=Mn(t);let r=t.specular;if(!r)return Promise.resolve([]);n._lodGenerationScale=r.lodGenerationScale;let a=[],i=b0(e,t);a.push(R0(n,i,t.imageType));let s=t.irradiance?.irradianceTexture;if(s){let o=w0(e,t),l=null;t.irradiance?.irradianceTexture?.dominantDirection&&(l=O.FromArray(t.irradiance.irradianceTexture.dominantDirection)),a.push(E0(n,o,s.size,t.imageType,l))}return Promise.all(a)}async function If(n,e,t,r,a,i,s,o,l,c,h){return await new Promise((f,_)=>{if(t){let g=e.createTexture(null,!0,!0,null,1,null,d=>{_(d)},n);r?.onEffectCreatedObservable.addOnce(d=>{d.executeWhenCompiled(()=>{r.externalTextureSamplerBinding=!0,r.onApply=m=>{m._bindTexture("textureSampler",g),m.setFloat2("scale",1,e._features.needsInvertingBitmap&&n instanceof ImageBitmap?-1:1)},e.scenes.length&&(e.scenes[0].postProcessManager.directRender([r],c,!0,i,s),e.restoreDefaultFramebuffer(),g.dispose(),URL.revokeObjectURL(a),f())})})}else{if(e._uploadImageToTexture(h,n,i,s),o){let g=l[s];g&&e._uploadImageToTexture(g._texture,n,i,0)}f()}})}async function R0(n,e,t=ni){let r=n.getEngine();n.format=5,n.type=0,n.generateMipMaps=!0,n._cachedAnisotropicFilteringLevel=null,r.updateTextureSamplingMode(3,n),await Of(n,e,!0,t),n.isReady=!0}async function E0(n,e,t,r=ni,a=null){let i=n.getEngine(),s=new qe(i,5),o=new wt(i,s);n._irradianceTexture=o,o._dominantDirection=a,s.isCube=!0,s.format=5,s.type=0,s.generateMipMaps=!0,s._cachedAnisotropicFilteringLevel=null,s.generateMipMaps=!0,s.width=t,s.height=t,i.updateTextureSamplingMode(3,s),await Of(s,[e],!1,r),i.generateMipMapsForCubemap(s),s.isReady=!0}async function Of(n,e,t,r=ni){if(!Ur(n.width))throw new Error("Texture size must be a power of two");let a=vc(n.width)+1,i=n.getEngine(),s=!1,o=!1,l=null,c=null,h=null,f=i.getCaps();f.textureLOD?i._features.supportRenderAndCopyToLodForFloatTextures?f.textureHalfFloatRender&&f.textureHalfFloatLinearFiltering?(s=!0,n.type=2):f.textureFloatRender&&f.textureFloatLinearFiltering&&(s=!0,n.type=1):s=!1:(s=!1,o=t);let _=0;if(s)i.isWebGPU?(_=1,await Promise.resolve().then(()=>(Ef(),Rf))):await Promise.resolve().then(()=>(Gf(),Ff)),l=new Es("rgbdDecode","rgbdDecode",null,null,1,null,3,i,!1,void 0,n.type,void 0,null,!1,void 0,_),n._isRGBD=!1,n.invertY=!1,c=i.createRenderTargetCubeTexture(n.width,{generateDepthBuffer:!1,generateMipMaps:!0,generateStencilBuffer:!1,samplingMode:3,type:n.type,format:5});else if(n._isRGBD=!0,n.invertY=!0,o){h={};let m=n._lodGenerationScale,v=n._lodGenerationOffset;for(let T=0;T<3;T++){let C=1-T/2,A=v,x=(a-1)*m+v,R=A+(x-A)*C,E=Math.round(Math.min(Math.max(R,0),x)),G=new qe(i,2);G.isCube=!0,G.invertY=!0,G.generateMipMaps=!1,i.updateTextureSamplingMode(2,G);let I=new wt(null);switch(I._isCube=!0,I._texture=G,h[E]=I,T){case 0:n._lodTextureLow=I;break;case 1:n._lodTextureMid=I;break;case 2:n._lodTextureHigh=I;break}}}let g=[];for(let d=0;d<e.length;d++)for(let m=0;m<6;m++){let v=e[d][m],T=Cn(v),b=new Blob([T],{type:r}),C=URL.createObjectURL(b),A;if(i._features.forceBitmapOverHTMLImageElement)A=i.createImageBitmap(b,{premultiplyAlpha:"none",colorSpaceConversion:"none"}).then(async x=>await If(x,i,s,l,C,m,d,o,h,c,n));else{let x=new Image;x.src=C,A=new Promise((R,E)=>{x.onload=()=>{If(x,i,s,l,C,m,d,o,h,c,n).then(()=>R()).catch(G=>{E(G)})},x.onerror=G=>{E(G)}})}g.push(A)}if(await Promise.all(g),e.length<a){let d,m=Math.pow(2,a-1-e.length),v=m*m*4;switch(n.type){case 0:{d=new Uint8Array(v);break}case 2:{d=new Uint16Array(v);break}case 1:{d=new Float32Array(v);break}}for(let T=e.length;T<a;T++)for(let b=0;b<6;b++)i._uploadArrayBufferViewToTexture(c?.texture||n,d,b,T)}if(c){let d=n._irradianceTexture;n._irradianceTexture=null,i._releaseTexture(n),c._swapAndDie(n),n._irradianceTexture=d}l&&l.dispose(),o&&(n._lodTextureHigh&&n._lodTextureHigh._texture&&(n._lodTextureHigh._texture.isReady=!0),n._lodTextureMid&&n._lodTextureMid._texture&&(n._lodTextureMid._texture.isReady=!0),n._lodTextureLow&&n._lodTextureLow._texture&&(n._lodTextureLow._texture.isReady=!0))}function Uf(n,e){e=Mn(e);let t=e.irradiance;if(!t)return;let r=new Ht;O.FromArrayToRef(t.x,0,r.x),O.FromArrayToRef(t.y,0,r.y),O.FromArrayToRef(t.z,0,r.z),O.FromArrayToRef(t.xx,0,r.xx),O.FromArrayToRef(t.yy,0,r.yy),O.FromArrayToRef(t.zz,0,r.zz),O.FromArrayToRef(t.yz,0,r.yz),O.FromArrayToRef(t.zx,0,r.zx),O.FromArrayToRef(t.xy,0,r.xy),n._sphericalPolynomial=r}var ni,Mf,Df,zf=k(()=>{Kr();Nt();Ar();Pa();zt();Sn();Sh();Ze();Na();ni="image/png",Mf=2,Df=[134,22,135,150,246,214,150,54]});var kf={};Ct(kf,{_ENVTextureLoader:()=>Hs});var Hs,Nf=k(()=>{zf();Is();Hs=class{constructor(){this.supportCascades=!1}loadCubeData(e,t,r,a,i){if(Array.isArray(e))return;let s=Bf(e);if(s){t.width=s.width,t.height=s.width;try{$a(),Uf(t,s),Lf(t,e,s).then(()=>{t.isReady=!0,t.onLoadedObservable.notifyObservers(t),t.onLoadedObservable.clear(),a&&a()},o=>{i?.("Can not upload environment levels",o)})}catch(o){i?.("Can not upload environment file",o)}}else i&&i("Can not parse the environment file",null)}loadData(){throw".env not supported in 2d."}}});function A0(n,e){return e>1023?n*Math.pow(2,1023)*Math.pow(2,e-1023):e<-1074?n*Math.pow(2,-1074)*Math.pow(2,e+1074):n*Math.pow(2,e)}function Hf(n,e,t,r,a,i){a>0?(a=A0(1,a-136),n[i+0]=e*a,n[i+1]=t*a,n[i+2]=r*a):(n[i+0]=0,n[i+1]=0,n[i+2]=0)}function Ws(n,e){let t="",r;for(let a=e;a<n.length-e&&(r=String.fromCharCode(n[a]),r!=`
`);a++)t+=r;return t}function Wf(n){let e=Ws(n,0);if(e[0]!="#"||e[1]!="?")throw"Bad HDR Format.";let t=!1,r=!1,a=0;do a+=e.length+1,e=Ws(n,a),e=="FORMAT=32-bit_rle_rgbe"?r=!0:e.length==0&&(t=!0);while(!t);if(!r)throw"HDR Bad header format, unsupported FORMAT";a+=e.length+1,e=Ws(n,a);let i=e.lastIndexOf(" +X ");if(!e.startsWith("-Y ")||i<3||/[\n\r\u2028\u2029]/.test(e))throw"HDR Bad header format, no size";let s=parseInt(e.substring(i+4)),o=parseInt(e.substring(3,i));if(s<8||s>32767)throw"HDR Bad header format, unsupported size";return a+=e.length+1,{height:o,width:s,dataPosition:a}}function Vf(n,e){return S0(n,e)}function S0(n,e){let t=e.height,r=e.width,a,i,s,o,l,c=e.dataPosition,h,f,_,g=new ArrayBuffer(r*4),d=new Uint8Array(g),m=new ArrayBuffer(e.width*e.height*4*3),v=new Float32Array(m);for(;t>0;){if(a=n[c++],i=n[c++],s=n[c++],o=n[c++],a!=2||i!=2||s&128||e.width<8||e.width>32767)return C0(n,e);if((s<<8|o)!=r)throw"HDR Bad header format, wrong scan line width";for(h=0,_=0;_<4;_++)for(f=(_+1)*r;h<f;)if(a=n[c++],i=n[c++],a>128){if(l=a-128,l==0||l>f-h)throw"HDR Bad Format, bad scanline data (run)";for(;l-- >0;)d[h++]=i}else{if(l=a,l==0||l>f-h)throw"HDR Bad Format, bad scanline data (non-run)";if(d[h++]=i,--l>0)for(let T=0;T<l;T++)d[h++]=n[c++]}for(_=0;_<r;_++)a=d[_],i=d[_+r],s=d[_+2*r],o=d[_+3*r],Hf(v,a,i,s,o,(e.height-t)*r*3+_*3);t--}return v}function C0(n,e){let t=e.height,r=e.width,a,i,s,o,l,c=e.dataPosition,h=new ArrayBuffer(e.width*e.height*4*3),f=new Float32Array(h);for(;t>0;){for(l=0;l<e.width;l++)a=n[c++],i=n[c++],s=n[c++],o=n[c++],Hf(f,a,i,s,o,(e.height-t)*r*3+l*3);t--}return f}var Xf=k(()=>{});var Kf={};Ct(Kf,{_HDRTextureLoader:()=>Vs});var Vs,qf=k(()=>{Xf();Vs=class{constructor(){this.supportCascades=!1}loadCubeData(){throw".hdr not supported in Cube."}loadData(e,t,r){let a=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),i=Wf(a),s=Vf(a,i),o=i.width*i.height,l=new Float32Array(o*4);for(let c=0;c<o;c+=1)l[c*4]=s[c*3],l[c*4+1]=s[c*3+1],l[c*4+2]=s[c*3+2],l[c*4+3]=1;r(i.width,i.height,t.generateMipMaps,!1,()=>{let c=t.getEngine();t.type=1,t.format=5,t._gammaSpace=!1,c._uploadDataToTextureDirectly(t,l)})}}});var Xt,Yf=k(()=>{Ze();Xt=class n{constructor(e,t){if(this.data=e,this.isInvalid=!1,!n.IsValid(e)){this.isInvalid=!0,X.Error("texture missing KTX identifier");return}let r=Uint32Array.BYTES_PER_ELEMENT,a=new DataView(this.data.buffer,this.data.byteOffset+12,13*r),s=a.getUint32(0,!0)===67305985;if(this.glType=a.getUint32(1*r,s),this.glTypeSize=a.getUint32(2*r,s),this.glFormat=a.getUint32(3*r,s),this.glInternalFormat=a.getUint32(4*r,s),this.glBaseInternalFormat=a.getUint32(5*r,s),this.pixelWidth=a.getUint32(6*r,s),this.pixelHeight=a.getUint32(7*r,s),this.pixelDepth=a.getUint32(8*r,s),this.numberOfArrayElements=a.getUint32(9*r,s),this.numberOfFaces=a.getUint32(10*r,s),this.numberOfMipmapLevels=a.getUint32(11*r,s),this.bytesOfKeyValueData=a.getUint32(12*r,s),this.glType!==0){X.Error("only compressed formats currently supported"),this.isInvalid=!0;return}else this.numberOfMipmapLevels=Math.max(1,this.numberOfMipmapLevels);if(this.pixelHeight===0||this.pixelDepth!==0){X.Error("only 2D textures currently supported"),this.isInvalid=!0;return}if(this.numberOfArrayElements!==0){X.Error("texture arrays not currently supported"),this.isInvalid=!0;return}if(this.numberOfFaces!==t){X.Error("number of faces expected"+t+", but found "+this.numberOfFaces),this.isInvalid=!0;return}this.loadType=n.COMPRESSED_2D}uploadLevels(e,t){switch(this.loadType){case n.COMPRESSED_2D:this._upload2DCompressedLevels(e,t);break;case n.TEX_2D:case n.COMPRESSED_3D:case n.TEX_3D:}}_upload2DCompressedLevels(e,t){let r=n.HEADER_LEN+this.bytesOfKeyValueData,a=this.pixelWidth,i=this.pixelHeight,s=t?this.numberOfMipmapLevels:1;for(let o=0;o<s;o++){let l=new Int32Array(this.data.buffer,this.data.byteOffset+r,1)[0];r+=4;for(let c=0;c<this.numberOfFaces;c++){let h=new Uint8Array(this.data.buffer,this.data.byteOffset+r,l);e.getEngine()._uploadCompressedDataToTextureDirectly(e,e.format,a,i,h,c,o),r+=l,r+=3-(l+3)%4}a=Math.max(1,a*.5),i=Math.max(1,i*.5)}}static IsValid(e){if(e.byteLength>=12){let t=new Uint8Array(e.buffer,e.byteOffset,12);if(t[0]===171&&t[1]===75&&t[2]===84&&t[3]===88&&t[4]===32&&t[5]===49&&t[6]===49&&t[7]===187&&t[8]===13&&t[9]===10&&t[10]===26&&t[11]===10)return!0}return!1}};Xt.HEADER_LEN=64;Xt.COMPRESSED_2D=0;Xt.COMPRESSED_3D=1;Xt.TEX_2D=2;Xt.TEX_3D=3});var Xs,P0,Dn,jf=k(()=>{Xs=class{constructor(e){this._pendingActions=new Array,this._workerInfos=e.map(t=>({workerPromise:Promise.resolve(t),idle:!0}))}dispose(){for(let e of this._workerInfos)e.workerPromise.then(t=>{t.terminate()});this._workerInfos.length=0,this._pendingActions.length=0}push(e){this._executeOnIdleWorker(e)||this._pendingActions.push(e)}_executeOnIdleWorker(e){for(let t of this._workerInfos)if(t.idle)return this._execute(t,e),!0;return!1}_execute(e,t){e.idle=!1,e.workerPromise.then(r=>{t(r,()=>{let a=this._pendingActions.shift();a?this._execute(e,a):e.idle=!0})})}},P0=2147483647,Dn=class n extends Xs{constructor(e,t,r=n.DefaultOptions){super([]),this._maxWorkers=e,this._createWorkerAsync=t,this._options=r}push(e){if(!this._executeOnIdleWorker(e))if(this._workerInfos.length<this._maxWorkers){let t={workerPromise:this._createWorkerAsync(),idle:!1};this._workerInfos.push(t),this._execute(t,e)}else this._pendingActions.push(e)}_execute(e,t){e.timeoutId&&(clearTimeout(e.timeoutId),delete e.timeoutId),super._execute(e,(r,a)=>{t(r,()=>{a(),e.idle&&this._options.idleTimeElapsedBeforeRelease<=P0&&(e.timeoutId=setTimeout(()=>{e.workerPromise.then(s=>{s.terminate()});let i=this._workerInfos.indexOf(e);i!==-1&&this._workerInfos.splice(i,1)},this._options.idleTimeElapsedBeforeRelease))})})}};Dn.DefaultOptions={idleTimeElapsedBeforeRelease:1e3}});var Zf,ln,Qf,$f=k(()=>{(function(n){n[n.ETC1S=0]="ETC1S",n[n.UASTC4x4=1]="UASTC4x4",n[n.RGBA32=2]="RGBA32"})(Zf||(Zf={}));(function(n){n[n.ASTC_4X4_RGBA=0]="ASTC_4X4_RGBA",n[n.ASTC_4x4_RGBA=0]="ASTC_4x4_RGBA",n[n.BC7_RGBA=1]="BC7_RGBA",n[n.BC3_RGBA=2]="BC3_RGBA",n[n.BC1_RGB=3]="BC1_RGB",n[n.PVRTC1_4_RGBA=4]="PVRTC1_4_RGBA",n[n.PVRTC1_4_RGB=5]="PVRTC1_4_RGB",n[n.ETC2_RGBA=6]="ETC2_RGBA",n[n.ETC1_RGB=7]="ETC1_RGB",n[n.RGBA32=8]="RGBA32",n[n.R8=9]="R8",n[n.RG8=10]="RG8"})(ln||(ln={}));(function(n){n[n.COMPRESSED_RGBA_BPTC_UNORM_EXT=36492]="COMPRESSED_RGBA_BPTC_UNORM_EXT",n[n.COMPRESSED_RGBA_ASTC_4X4_KHR=37808]="COMPRESSED_RGBA_ASTC_4X4_KHR",n[n.COMPRESSED_RGB_S3TC_DXT1_EXT=33776]="COMPRESSED_RGB_S3TC_DXT1_EXT",n[n.COMPRESSED_RGBA_S3TC_DXT5_EXT=33779]="COMPRESSED_RGBA_S3TC_DXT5_EXT",n[n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG=35842]="COMPRESSED_RGBA_PVRTC_4BPPV1_IMG",n[n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG=35840]="COMPRESSED_RGB_PVRTC_4BPPV1_IMG",n[n.COMPRESSED_RGBA8_ETC2_EAC=37496]="COMPRESSED_RGBA8_ETC2_EAC",n[n.COMPRESSED_RGB8_ETC2=37492]="COMPRESSED_RGB8_ETC2",n[n.COMPRESSED_RGB_ETC1_WEBGL=36196]="COMPRESSED_RGB_ETC1_WEBGL",n[n.RGBA8Format=32856]="RGBA8Format",n[n.R8Format=33321]="R8Format",n[n.RG8Format=33323]="RG8Format"})(Qf||(Qf={}))});function In(n,e){let t=e?.jsDecoderModule||KTX2DECODER;n&&(n.wasmBaseUrl&&(t.Transcoder.WasmBaseUrl=n.wasmBaseUrl),n.wasmUASTCToASTC&&(t.LiteTranscoder_UASTC_ASTC.WasmModuleURL=n.wasmUASTCToASTC),n.wasmUASTCToBC7&&(t.LiteTranscoder_UASTC_BC7.WasmModuleURL=n.wasmUASTCToBC7),n.wasmUASTCToRGBA_UNORM&&(t.LiteTranscoder_UASTC_RGBA_UNORM.WasmModuleURL=n.wasmUASTCToRGBA_UNORM),n.wasmUASTCToRGBA_SRGB&&(t.LiteTranscoder_UASTC_RGBA_SRGB.WasmModuleURL=n.wasmUASTCToRGBA_SRGB),n.wasmUASTCToR8_UNORM&&(t.LiteTranscoder_UASTC_R8_UNORM.WasmModuleURL=n.wasmUASTCToR8_UNORM),n.wasmUASTCToRG8_UNORM&&(t.LiteTranscoder_UASTC_RG8_UNORM.WasmModuleURL=n.wasmUASTCToRG8_UNORM),n.jsMSCTranscoder&&(t.MSCTranscoder.JSModuleURL=n.jsMSCTranscoder),n.wasmMSCTranscoder&&(t.MSCTranscoder.WasmModuleURL=n.wasmMSCTranscoder),n.wasmZSTDDecoder&&(t.ZSTDDecoder.WasmModuleURL=n.wasmZSTDDecoder)),e&&(e.wasmUASTCToASTC&&(t.LiteTranscoder_UASTC_ASTC.WasmBinary=e.wasmUASTCToASTC),e.wasmUASTCToBC7&&(t.LiteTranscoder_UASTC_BC7.WasmBinary=e.wasmUASTCToBC7),e.wasmUASTCToRGBA_UNORM&&(t.LiteTranscoder_UASTC_RGBA_UNORM.WasmBinary=e.wasmUASTCToRGBA_UNORM),e.wasmUASTCToRGBA_SRGB&&(t.LiteTranscoder_UASTC_RGBA_SRGB.WasmBinary=e.wasmUASTCToRGBA_SRGB),e.wasmUASTCToR8_UNORM&&(t.LiteTranscoder_UASTC_R8_UNORM.WasmBinary=e.wasmUASTCToR8_UNORM),e.wasmUASTCToRG8_UNORM&&(t.LiteTranscoder_UASTC_RG8_UNORM.WasmBinary=e.wasmUASTCToRG8_UNORM),e.jsMSCTranscoder&&(t.MSCTranscoder.JSModule=e.jsMSCTranscoder),e.wasmMSCTranscoder&&(t.MSCTranscoder.WasmBinary=e.wasmMSCTranscoder),e.wasmZSTDDecoder&&(t.ZSTDDecoder.WasmBinary=e.wasmZSTDDecoder))}function Jf(n){typeof n>"u"&&typeof KTX2DECODER<"u"&&(n=KTX2DECODER);let e;onmessage=t=>{if(t.data)switch(t.data.action){case"init":{let r=t.data.urls;r&&(r.jsDecoderModule&&typeof n>"u"&&(importScripts(r.jsDecoderModule),n=KTX2DECODER),In(r)),t.data.wasmBinaries&&In(void 0,{...t.data.wasmBinaries,jsDecoderModule:n}),e=new n.KTX2Decoder,postMessage({action:"init"});break}case"setDefaultDecoderOptions":{n.KTX2Decoder.DefaultDecoderOptions=t.data.options;break}case"decode":e.decode(t.data.data,t.data.caps,t.data.options).then(r=>{let a=[];for(let i=0;i<r.mipmaps.length;++i){let s=r.mipmaps[i];s&&s.data&&a.push(s.data.buffer)}postMessage({action:"decoded",success:!0,decodedData:r},a)}).catch(r=>{postMessage({action:"decoded",success:!1,msg:r})});break}}}async function eu(n,e,t){return await new Promise((r,a)=>{let i=o=>{n.removeEventListener("error",i),n.removeEventListener("message",s),a(o)},s=o=>{o.data.action==="init"&&(n.removeEventListener("error",i),n.removeEventListener("message",s),r(n))};n.addEventListener("error",i),n.addEventListener("message",s),n.postMessage({action:"init",urls:t,wasmBinaries:e})})}var tu=k(()=>{});var Ks,gr,ru=k(()=>{jf();sn();$f();tu();Ks=class{constructor(){this._isDirty=!0,this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC=!0,this._ktx2DecoderOptions={}}get isDirty(){return this._isDirty}get useRGBAIfASTCBC7NotAvailableWhenUASTC(){return this._useRGBAIfASTCBC7NotAvailableWhenUASTC}set useRGBAIfASTCBC7NotAvailableWhenUASTC(e){this._useRGBAIfASTCBC7NotAvailableWhenUASTC!==e&&(this._useRGBAIfASTCBC7NotAvailableWhenUASTC=e,this._isDirty=!0)}get useRGBAIfOnlyBC1BC3AvailableWhenUASTC(){return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC}set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(e){this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC!==e&&(this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC=e,this._isDirty=!0)}get forceRGBA(){return this._forceRGBA}set forceRGBA(e){this._forceRGBA!==e&&(this._forceRGBA=e,this._isDirty=!0)}get forceR8(){return this._forceR8}set forceR8(e){this._forceR8!==e&&(this._forceR8=e,this._isDirty=!0)}get forceRG8(){return this._forceRG8}set forceRG8(e){this._forceRG8!==e&&(this._forceRG8=e,this._isDirty=!0)}get bypassTranscoders(){return this._bypassTranscoders}set bypassTranscoders(e){this._bypassTranscoders!==e&&(this._bypassTranscoders=e,this._isDirty=!0)}_getKTX2DecoderOptions(){if(!this._isDirty)return this._ktx2DecoderOptions;this._isDirty=!1;let e={};return this._useRGBAIfASTCBC7NotAvailableWhenUASTC!==void 0&&(e.useRGBAIfASTCBC7NotAvailableWhenUASTC=this._useRGBAIfASTCBC7NotAvailableWhenUASTC),this._forceRGBA!==void 0&&(e.forceRGBA=this._forceRGBA),this._forceR8!==void 0&&(e.forceR8=this._forceR8),this._forceRG8!==void 0&&(e.forceRG8=this._forceRG8),this._bypassTranscoders!==void 0&&(e.bypassTranscoders=this._bypassTranscoders),this.useRGBAIfOnlyBC1BC3AvailableWhenUASTC&&(e.transcodeFormatDecisionTree={UASTC:{transcodeFormat:[ln.BC1_RGB,ln.BC3_RGBA],yes:{transcodeFormat:ln.RGBA32,engineFormat:32856,roundToMultiple4:!1}}}),this._ktx2DecoderOptions=e,e}},gr=class n{static GetDefaultNumWorkers(){return typeof navigator!="object"||!navigator.hardwareConcurrency?1:Math.min(Math.floor(navigator.hardwareConcurrency*.5),4)}static _Initialize(e){if(n._WorkerPoolPromise||n._DecoderModulePromise)return;let t={wasmBaseUrl:me.ScriptBaseUrl,jsDecoderModule:me.GetBabylonScriptURL(this.URLConfig.jsDecoderModule,!0),wasmUASTCToASTC:me.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC,!0),wasmUASTCToBC7:me.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7,!0),wasmUASTCToRGBA_UNORM:me.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM,!0),wasmUASTCToRGBA_SRGB:me.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB,!0),wasmUASTCToR8_UNORM:me.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM,!0),wasmUASTCToRG8_UNORM:me.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM,!0),jsMSCTranscoder:me.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder,!0),wasmMSCTranscoder:me.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder,!0),wasmZSTDDecoder:me.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder,!0)};e&&typeof Worker=="function"&&typeof URL<"u"?n._WorkerPoolPromise=new Promise(r=>{let a=`${In}(${Jf})()`,i=URL.createObjectURL(new Blob([a],{type:"application/javascript"}));r(new Dn(e,async()=>await eu(new Worker(i),void 0,t)))}):typeof n._KTX2DecoderModule>"u"?n._DecoderModulePromise=me.LoadBabylonScriptAsync(t.jsDecoderModule).then(()=>(n._KTX2DecoderModule=KTX2DECODER,n._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread=!1,n._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread=!0,In(t,n._KTX2DecoderModule),new n._KTX2DecoderModule.KTX2Decoder)):(n._KTX2DecoderModule.MSCTranscoder.UseFromWorkerThread=!1,n._KTX2DecoderModule.WASMMemoryManager.LoadBinariesFromCurrentThread=!0,n._DecoderModulePromise=Promise.resolve(new n._KTX2DecoderModule.KTX2Decoder))}constructor(e,t=n.DefaultNumWorkers){this._engine=e;let r=typeof t=="object"&&t.workerPool||n.WorkerPool;if(r)n._WorkerPoolPromise=Promise.resolve(r);else{typeof t=="object"?n._KTX2DecoderModule=t?.binariesAndModulesContainer?.jsDecoderModule:typeof KTX2DECODER<"u"&&(n._KTX2DecoderModule=KTX2DECODER);let a=typeof t=="number"?t:t.numWorkers??n.DefaultNumWorkers;n._Initialize(a)}}async _uploadAsync(e,t,r,a=!1){let i=!!n._WorkerPoolPromise,s=await this._decodeAsync(e,r,a);if(this._createTexture(s,t,r),i)for(let o of s.mipmaps){let l=o.data?.buffer;l?.transfer&&!l.detached&&l.transfer(0)}}async _decodeAsync(e,t,r=!1){let a=this._engine.getCaps(),i={astc:!!a.astc,bptc:!!a.bptc,s3tc:!!a.s3tc,pvrtc:!!a.pvrtc,etc2:!!a.etc2,etc1:!!a.etc1};if(n._WorkerPoolPromise){let s=await n._WorkerPoolPromise;return await new Promise((o,l)=>{s.push((c,h)=>{let f=d=>{c.removeEventListener("error",f),c.removeEventListener("message",_),l(d),h()},_=d=>{d.data.action==="decoded"&&(c.removeEventListener("error",f),c.removeEventListener("message",_),d.data.success?o(d.data.decodedData):l({message:d.data.msg}),h())};c.addEventListener("error",f),c.addEventListener("message",_),c.postMessage({action:"setDefaultDecoderOptions",options:n.DefaultDecoderOptions._getKTX2DecoderOptions()});let g;r&&e.buffer instanceof ArrayBuffer&&e.byteOffset===0&&e.byteLength===e.buffer.byteLength?g=new Uint8Array(e.buffer):(g=new Uint8Array(e.byteLength),g.set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength))),c.postMessage({action:"decode",data:g,caps:i,options:t},[g.buffer])})})}else if(n._DecoderModulePromise){let s=await n._DecoderModulePromise;return n.DefaultDecoderOptions.isDirty&&(n._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions=n.DefaultDecoderOptions._getKTX2DecoderOptions()),await new Promise((o,l)=>{s.decode(e,a,t).then(c=>{o(c)}).catch(c=>{l({message:c})})})}throw new Error("KTX2 decoder module is not available")}_createTexture(e,t,r){if((e.layerCount??1)>1)throw new Error("KTX2 container - array textures are not supported by this texture loader.");let a=3553;this._engine._bindTextureDirectly(a,t),r&&(r.transcodedFormat=e.transcodedFormat,r.isInGammaSpace=e.isInGammaSpace,r.hasAlpha=e.hasAlpha,r.transcoderName=e.transcoderName);let i=!0;switch(e.transcodedFormat){case 32856:t.type=0,t.format=5;break;case 33321:t.type=0,t.format=6;break;case 33323:t.type=0,t.format=7;break;default:t.format=e.transcodedFormat,i=!1;break}if(t._gammaSpace=e.isInGammaSpace,t.generateMipMaps=e.mipmaps.length>1,t.width=e.mipmaps[0].width,t.height=e.mipmaps[0].height,e.errors)throw new Error("KTX2 container - could not transcode the data. "+e.errors);for(let s=0;s<e.mipmaps.length;++s){let o=e.mipmaps[s];if(!o||!o.data)throw new Error("KTX2 container - could not transcode one of the image");i?(t.width=o.width,t.height=o.height,this._engine._uploadDataToTextureDirectly(t,o.data,0,s,void 0,!0)):this._engine._uploadCompressedDataToTextureDirectly(t,e.transcodedFormat,o.width,o.height,o.data,0,s)}t.width=e.mipmaps[0].width,t.height=e.mipmaps[0].height,t._extension=".ktx2",t.isReady=!0,this._engine._bindTextureDirectly(a,null)}static IsValid(e){if(e.byteLength>=12){let t=new Uint8Array(e.buffer,e.byteOffset,12);if(t[0]===171&&t[1]===75&&t[2]===84&&t[3]===88&&t[4]===32&&t[5]===50&&t[6]===48&&t[7]===187&&t[8]===13&&t[9]===10&&t[10]===26&&t[11]===10)return!0}return!1}};gr.URLConfig={jsDecoderModule:"https://cdn.babylonjs.com/babylon.ktx2Decoder.js",wasmUASTCToASTC:null,wasmUASTCToBC7:null,wasmUASTCToRGBA_UNORM:null,wasmUASTCToRGBA_SRGB:null,wasmUASTCToR8_UNORM:null,wasmUASTCToRG8_UNORM:null,jsMSCTranscoder:null,wasmMSCTranscoder:null,wasmZSTDDecoder:null};gr.DefaultNumWorkers=gr.GetDefaultNumWorkers();gr.DefaultDecoderOptions=new Ks});var Ys={};Ct(Ys,{_KTXTextureLoader:()=>qs});var qs,js=k(()=>{Yf();ru();Ze();Ch();qs=class{constructor(){this.supportCascades=!1}loadCubeData(e,t,r,a){if(Array.isArray(e))return;t._invertVScale=!t.invertY;let i=t.getEngine(),s=new Xt(e,6),o=As(s.glInternalFormat);o!==null?(t.format=o,t._useSRGBBuffer=i._getUseSRGBBuffer(!0,!t.generateMipMaps),t._gammaSpace=!0):t.format=s.glInternalFormat;let l=s.numberOfMipmapLevels>1&&t.generateMipMaps;i._unpackFlipY(!0),s.uploadLevels(t,t.generateMipMaps),t.width=s.pixelWidth,t.height=s.pixelHeight,i._setCubeMapTextureParams(t,l,s.numberOfMipmapLevels-1),t.isReady=!0,t.onLoadedObservable.notifyObservers(t),t.onLoadedObservable.clear(),a&&a()}loadData(e,t,r,a,i){if(Xt.IsValid(e)){t._invertVScale=!t.invertY;let s=new Xt(e,1),o=As(s.glInternalFormat);o!==null?(t.format=o,t._useSRGBBuffer=t.getEngine()._getUseSRGBBuffer(!0,!t.generateMipMaps),t._gammaSpace=!0):t.format=s.glInternalFormat,r(s.pixelWidth,s.pixelHeight,t.generateMipMaps,!0,()=>{s.uploadLevels(t,t.generateMipMaps)},s.isInvalid)}else gr.IsValid(e)?new gr(t.getEngine())._uploadAsync(e,t,a,i).then(()=>{r(t.width,t.height,t.generateMipMaps,!0,()=>{},!1)},o=>{X.Warn(`Failed to load KTX2 texture data: ${o.message}`),r(0,0,!1,!1,()=>{},!0)}):(X.Error("texture missing KTX identifier"),r(0,0,!1,!1,()=>{},!0))}}});function ai(n){let e=0;return{id_length:n[e++],colormap_type:n[e++],image_type:n[e++],colormap_index:n[e++]|n[e++]<<8,colormap_length:n[e++]|n[e++]<<8,colormap_size:n[e++],origin:[n[e++]|n[e++]<<8,n[e++]|n[e++]<<8],width:n[e++]|n[e++]<<8,height:n[e++]|n[e++]<<8,pixel_size:n[e++],flags:n[e]}}function Zs(n,e){if(e.length<19){X.Error("Unable to load TGA file - Not enough data to contain header");return}let t=18,r=ai(e);if(r.id_length+t>e.length){X.Error("Unable to load TGA file - Not enough data");return}t+=r.id_length;let a=!1,i=!1,s=!1;switch(r.image_type){case D0:a=!0;case F0:i=!0;break;case I0:a=!0;case G0:break;case B0:a=!0;case M0:s=!0;break}let o,l=r.pixel_size>>3,c=r.width*r.height*l,h;if(i&&(h=e.subarray(t,t+=r.colormap_length*(r.colormap_size>>3))),a){o=new Uint8Array(c);let A,x,R,E=0,G=new Uint8Array(l);for(;t<c&&E<c;)if(A=e[t++],x=(A&127)+1,A&128){for(R=0;R<l;++R)G[R]=e[t++];for(R=0;R<x;++R)o.set(G,E+R*l);E+=l*x}else{for(x*=l,R=0;R<x;++R)o[E+R]=e[t++];E+=x}}else o=e.subarray(t,t+(i?r.width*r.height:c));let f,_,g,d,m,v;switch((r.flags&L0)>>O0){default:case k0:f=0,g=1,v=r.width,_=0,d=1,m=r.height;break;case U0:f=0,g=1,v=r.width,_=r.height-1,d=-1,m=-1;break;case N0:f=r.width-1,g=-1,v=-1,_=0,d=1,m=r.height;break;case z0:f=r.width-1,g=-1,v=-1,_=r.height-1,d=-1,m=-1;break}let T="_getImageData"+(s?"Grey":"")+r.pixel_size+"bits",b=Y0[T](r,h,o,_,d,m,f,g,v);n.getEngine()._uploadDataToTextureDirectly(n,b)}function H0(n,e,t,r,a,i,s,o,l){let c=t,h=e,f=n.width,_=n.height,g,d=0,m,v,T=new Uint8Array(f*_*4);for(v=r;v!==i;v+=a)for(m=s;m!==l;m+=o,d++)g=c[d],T[(m+f*v)*4+3]=255,T[(m+f*v)*4+2]=h[g*3+0],T[(m+f*v)*4+1]=h[g*3+1],T[(m+f*v)*4+0]=h[g*3+2];return T}function W0(n,e,t,r,a,i,s,o,l){let c=t,h=n.width,f=n.height,_,g=0,d,m,v=new Uint8Array(h*f*4);for(m=r;m!==i;m+=a)for(d=s;d!==l;d+=o,g+=2){_=c[g+0]+(c[g+1]<<8);let T=((_&31744)>>10)*255/31|0,b=((_&992)>>5)*255/31|0,C=(_&31)*255/31|0;v[(d+h*m)*4+0]=T,v[(d+h*m)*4+1]=b,v[(d+h*m)*4+2]=C,v[(d+h*m)*4+3]=_&32768?0:255}return v}function V0(n,e,t,r,a,i,s,o,l){let c=t,h=n.width,f=n.height,_=0,g,d,m=new Uint8Array(h*f*4);for(d=r;d!==i;d+=a)for(g=s;g!==l;g+=o,_+=3)m[(g+h*d)*4+3]=255,m[(g+h*d)*4+2]=c[_+0],m[(g+h*d)*4+1]=c[_+1],m[(g+h*d)*4+0]=c[_+2];return m}function X0(n,e,t,r,a,i,s,o,l){let c=t,h=n.width,f=n.height,_=0,g,d,m=new Uint8Array(h*f*4);for(d=r;d!==i;d+=a)for(g=s;g!==l;g+=o,_+=4)m[(g+h*d)*4+2]=c[_+0],m[(g+h*d)*4+1]=c[_+1],m[(g+h*d)*4+0]=c[_+2],m[(g+h*d)*4+3]=c[_+3];return m}function K0(n,e,t,r,a,i,s,o,l){let c=t,h=n.width,f=n.height,_,g=0,d,m,v=new Uint8Array(h*f*4);for(m=r;m!==i;m+=a)for(d=s;d!==l;d+=o,g++)_=c[g],v[(d+h*m)*4+0]=_,v[(d+h*m)*4+1]=_,v[(d+h*m)*4+2]=_,v[(d+h*m)*4+3]=255;return v}function q0(n,e,t,r,a,i,s,o,l){let c=t,h=n.width,f=n.height,_=0,g,d,m=new Uint8Array(h*f*4);for(d=r;d!==i;d+=a)for(g=s;g!==l;g+=o,_+=2)m[(g+h*d)*4+0]=c[_+0],m[(g+h*d)*4+1]=c[_+0],m[(g+h*d)*4+2]=c[_+0],m[(g+h*d)*4+3]=c[_+1];return m}var F0,G0,M0,D0,I0,B0,L0,O0,U0,z0,k0,N0,Y0,nu=k(()=>{Ze();F0=1,G0=2,M0=3,D0=9,I0=10,B0=11,L0=48,O0=4,U0=0,z0=1,k0=2,N0=3;Y0={GetTGAHeader:ai,UploadContent:Zs,_getImageData8bits:H0,_getImageData16bits:W0,_getImageData24bits:V0,_getImageData32bits:X0,_getImageDataGrey8bits:K0,_getImageDataGrey16bits:q0}});var au={};Ct(au,{_TGATextureLoader:()=>Qs});var Qs,iu=k(()=>{nu();Qs=class{constructor(){this.supportCascades=!1}loadCubeData(){throw".env not supported in Cube."}loadData(e,t,r){let a=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),i=ai(a);r(i.width,i.height,t.generateMipMaps,!1,()=>{Zs(t,a)})}}});function ii(n,e){let t=new Uint8Array(n),r=0;for(;t[e.value+r]!=0;)r+=1;let a=new TextDecoder().decode(t.slice(e.value,e.value+r));return e.value=e.value+r+1,a}function Kt(n,e){let t=n.getInt32(e.value,!0);return e.value+=4,t}function Ft(n,e){let t=n.getUint32(e.value,!0);return e.value+=4,t}function Ln(n,e){let t=n.getUint8(e.value);return e.value+=1,t}function cn(n,e){let t=n.getUint16(e.value,!0);return e.value+=2,t}function Js(n,e){let t=n[e.value];return e.value+=1,t}function ou(n,e){let t;return"getBigInt64"in DataView.prototype?t=Number(n.getBigInt64(e.value,!0)):t=n.getUint32(e.value+4,!0)+Number(n.getUint32(e.value,!0)<<32),e.value+=8,t}function ft(n,e){let t=n.getFloat32(e.value,!0);return e.value+=4,t}function lu(n,e){return Rt(cn(n,e))}function cu(n,e){return It(ye(ft(n,e),-cs,cs))}function Q0(n,e,t){let r=new TextDecoder().decode(new Uint8Array(n).slice(e.value,e.value+t));return e.value=e.value+t,r}function $0(n,e){let t=Kt(n,e),r=Ft(n,e);return[t,r]}function J0(n,e){let t=Ft(n,e),r=Ft(n,e);return[t,r]}function ev(n,e){let t=ft(n,e),r=ft(n,e);return[t,r]}function tv(n,e){let t=ft(n,e),r=ft(n,e),a=ft(n,e);return[t,r,a]}function rv(n,e,t){let r=e.value,a=[];for(;e.value<r+t-1;){let i=ii(n.buffer,e),s=Kt(n,e),o=Ln(n,e);e.value+=3;let l=Kt(n,e),c=Kt(n,e);a.push({name:i,pixelType:s,pLinear:o,xSampling:l,ySampling:c})}return e.value+=1,a}function nv(n,e){let t=ft(n,e),r=ft(n,e),a=ft(n,e),i=ft(n,e),s=ft(n,e),o=ft(n,e),l=ft(n,e),c=ft(n,e);return{redX:t,redY:r,greenX:a,greenY:i,blueX:s,blueY:o,whiteX:l,whiteY:c}}function av(n,e){return Ln(n,e)}function iv(n,e){let t=Kt(n,e),r=Kt(n,e),a=Kt(n,e),i=Kt(n,e);return{xMin:t,yMin:r,xMax:a,yMax:i}}function sv(n,e){let t=Ln(n,e);return $s[t]}function hu(n,e,t,r){switch(t){case"string":case"stringvector":case"iccProfile":return Q0(n.buffer,e,r);case"chlist":return rv(n,e,r);case"chromaticities":return nv(n,e);case"compression":return av(n,e);case"box2i":return iv(n,e);case"lineOrder":return sv(n,e);case"float":return ft(n,e);case"v2f":return ev(n,e);case"v3f":return tv(n,e);case"int":return Kt(n,e);case"rational":return $0(n,e);case"timecode":return J0(n,e);case"preview":return e.value+=r,"skipped";default:e.value+=r;return}}function eo(n){for(let e=1;e<n.length;e++){let t=n[e-1]+n[e]-128;n[e]=t}}function to(n,e){let t=0,r=Math.floor((n.length+1)/2),a=0,i=n.length-1;for(;!(a>i||(e[a++]=n[t++],a>i));)e[a++]=n[r++]}var rr,$s,On=k(()=>{Ar();za();(function(n){n[n.NO_COMPRESSION=0]="NO_COMPRESSION",n[n.RLE_COMPRESSION=1]="RLE_COMPRESSION",n[n.ZIPS_COMPRESSION=2]="ZIPS_COMPRESSION",n[n.ZIP_COMPRESSION=3]="ZIP_COMPRESSION",n[n.PIZ_COMPRESSION=4]="PIZ_COMPRESSION",n[n.PXR24_COMPRESSION=5]="PXR24_COMPRESSION"})(rr||(rr={}));(function(n){n[n.INCREASING_Y=0]="INCREASING_Y",n[n.DECREASING_Y=1]="DECREASING_Y"})($s||($s={}))});function ro(n,e){if(n.getUint32(0,!0)!=ov)throw new Error("Incorrect OpenEXR format");let t=n.getUint8(4),r=n.getUint8(5),a={singleTile:!!(r&2),longName:!!(r&4),deepFormat:!!(r&8),multiPart:!!(r&16)};e.value=8;let i={},s=!0;for(;s;){let o=ii(n.buffer,e);if(!o)s=!1;else{let l=ii(n.buffer,e),c=Ft(n,e),h=hu(n,e,l,c);h===void 0?X.Warn(`Unknown header attribute type ${l}'.`):i[o]=h}}if((r&-5)!=0)throw new Error("Unsupported file format");return{version:t,spec:a,...i}}var ov,fu=k(()=>{Ze();On();ov=20000630});function mu(n,e){let t=0;for(let a=0;a<65536;++a)(a==0||n[a>>3]&1<<(a&7))&&(e[t++]=a);let r=t-1;for(;t<65536;)e[t++]=0;return r}function uv(n){for(let e=0;e<16384;e++)n[e]={},n[e].len=0,n[e].lit=0,n[e].p=null}function du(n,e,t,r,a){for(;t<n;)e=e<<8|Js(r,a),t+=8;return t-=n,{l:e>>t&(1<<n)-1,c:e,lc:t}}function ao(n,e,t,r){return n=n<<8|Js(t,r),e+=8,{c:n,lc:e}}function no(n,e,t,r,a,i,s,o,l){if(n==e){if(r<8){let f=ao(t,r,a,i);t=f.c,r=f.lc}r-=8;let c=t>>r;if(c=new Uint8Array([c])[0],o.value+c>l)return null;let h=s[o.value-1];for(;c-- >0;)s[o.value++]=h}else if(o.value<l)s[o.value++]=n;else return null;return{c:t,lc:r}}function _v(n){for(let t=0;t<=58;++t)Un[t]=0;for(let t=0;t<65537;++t)Un[n[t]]+=1;let e=0;for(let t=58;t>0;--t){let r=e+Un[t]>>1;Un[t]=e,e=r}for(let t=0;t<65537;++t){let r=n[t];r>0&&(n[t]=r|Un[r]++<<6)}}function dv(n,e,t,r,a,i){let s=e,o=0,l=0;for(;r<=a;r++){if(s.value-e.value>t)return;let c=du(6,o,l,n,s),h=c.l;if(o=c.c,l=c.lc,i[r]=h,h==63){if(s.value-e.value>t)throw new Error("Error in HufUnpackEncTable");c=du(8,o,l,n,s);let f=c.l+6;if(o=c.c,l=c.lc,r+f>a+1)throw new Error("Error in HufUnpackEncTable");for(;f--;)i[r++]=0;r--}else if(h>=59){let f=h-59+2;if(r+f>a+1)throw new Error("Error in HufUnpackEncTable");for(;f--;)i[r++]=0;r--}}_v(i)}function vu(n){return n&63}function yu(n){return n>>6}function pv(n,e,t,r){for(;e<=t;e++){let a=yu(n[e]),i=vu(n[e]);if(a>>i)throw new Error("Invalid table entry");if(i>14){let s=r[a>>i-14];if(s.len)throw new Error("Invalid table entry");if(s.lit++,s.p){let o=s.p;s.p=new Array(s.lit);for(let l=0;l<s.lit-1;++l)s.p[l]=o[l]}else s.p=new Array(1);s.p[s.lit-1]=e}else if(i){let s=0;for(let o=1<<14-i;o>0;o--){let l=r[(a<<14-i)+s];if(l.len||l.p)throw new Error("Invalid table entry");l.len=i,l.lit=e,s++}}}return!0}function gv(n,e,t,r,a,i,s,o,l){let c=0,h=0,f=s,_=Math.trunc(r.value+(a+7)/8);for(;r.value<_;){let d=ao(c,h,t,r);for(c=d.c,h=d.lc;h>=14;){let m=c>>h-14&16383,v=e[m];if(v.len){h-=v.len;let T=no(v.lit,i,c,h,t,r,o,l,f);T&&(c=T.c,h=T.lc)}else{if(!v.p)throw new Error("hufDecode issues");let T;for(T=0;T<v.lit;T++){let b=vu(n[v.p[T]]);for(;h<b&&r.value<_;)d=ao(c,h,t,r),c=d.c,h=d.lc;if(h>=b&&yu(n[v.p[T]])==(c>>h-b&(1<<b)-1)){h-=b;let C=no(v.p[T],i,c,h,t,r,o,l,f);C&&(c=C.c,h=C.lc);break}}if(T==v.lit)throw new Error("HufDecode issues")}}}let g=8-a&7;for(c>>=g,h-=g;h>0;){let d=e[c<<14-h&16383];if(d.len){h-=d.len;let m=no(d.lit,i,c,h,t,r,o,l,f);m&&(c=m.c,h=m.lc)}else throw new Error("HufDecode issues")}return!0}function xu(n,e,t,r,a,i){let s={value:0},o=t.value,l=Ft(e,t),c=Ft(e,t);t.value+=4;let h=Ft(e,t);if(t.value+=4,l<0||l>=65537||c<0||c>=65537)throw new Error("Wrong HUF_ENCSIZE");let f=new Array(65537),_=new Array(16384);uv(_);let g=r-(t.value-o);if(dv(n,t,g,l,c,f),h>8*(r-(t.value-o)))throw new Error("Wrong hufUncompress");pv(f,l,c,_),gv(f,_,n,t,h,c,i,a,s)}function io(n){return n&65535}function pu(n){let e=io(n);return e>32767?e-65536:e}function hn(n,e){let t=pu(n),a=pu(e),i=t+(a&1)+(a>>1),s=i,o=i-a;return{a:s,b:o}}function fn(n,e){let t=io(n),r=io(e),a=t-(r>>1)&_u;return{a:r+a-fv&_u,b:a}}function Tu(n,e,t,r,a,i,s){let o=s<16384,l=t>a?a:t,c=1,h,f;for(;c<=l;)c<<=1;for(c>>=1,h=c,c>>=1;c>=1;){f=0;let _=f+i*(a-h),g=i*c,d=i*h,m=r*c,v=r*h,T,b,C,A;for(;f<=_;f+=d){let x=f,R=f+r*(t-h);for(;x<=R;x+=v){let E=x+m,G=x+g,I=G+m;if(o){let F=hn(n[x+e],n[G+e]);T=F.a,C=F.b,F=hn(n[E+e],n[I+e]),b=F.a,A=F.b,F=hn(T,b),n[x+e]=F.a,n[E+e]=F.b,F=hn(C,A),n[G+e]=F.a,n[I+e]=F.b}else{let F=fn(n[x+e],n[G+e]);T=F.a,C=F.b,F=fn(n[E+e],n[I+e]),b=F.a,A=F.b,F=fn(T,b),n[x+e]=F.a,n[E+e]=F.b,F=fn(C,A),n[G+e]=F.a,n[I+e]=F.b}}if(t&c){let E=x+g,G;o?G=hn(n[x+e],n[E+e]):G=fn(n[x+e],n[E+e]),T=G.a,n[E+e]=G.b,n[x+e]=T}}if(a&c){let x=f,R=f+r*(t-h);for(;x<=R;x+=v){let E=x+m,G;o?G=hn(n[x+e],n[E+e]):G=fn(n[x+e],n[E+e]),T=G.a,n[E+e]=G.b,n[x+e]=T}}h=c,c>>=1}return f}function bu(n,e,t){for(let r=0;r<t;++r)e[r]=n[e[r]]}var gu,fv,_u,Un,wu=k(()=>{On();gu=16,fv=1<<gu-1,_u=(1<<gu)-1;Un=new Array(59)});function Ru(n){let e=n.byteLength,t=[],r=0,a=new DataView(n);for(;e>0;){let i=a.getInt8(r++);if(i<0){let s=-i;e-=s+1;for(let o=0;o<s;o++)t.push(a.getUint8(r++))}else{let s=i;e-=2;let o=a.getUint8(r++);for(let l=0;l<s+1;l++)t.push(o)}}return t}var Eu=k(()=>{});function so(n){return new DataView(n.array.buffer,n.offset.value,n.size)}function Au(n){let e=n.viewer.buffer.slice(n.offset.value,n.offset.value+n.size),t=new Uint8Array(Ru(e)),r=new Uint8Array(t.length);return eo(t),to(t,r),new DataView(r.buffer)}function oo(n){let e=n.array.slice(n.offset.value,n.offset.value+n.size),t=fflate.unzlibSync(e),r=new Uint8Array(t.length);return eo(t),to(t,r),new DataView(r.buffer)}function Su(n){let e=n.array.slice(n.offset.value,n.offset.value+n.size),t=fflate.unzlibSync(e),r=n.lines*n.channels*n.width,a=n.type==1?new Uint16Array(r):new Uint32Array(r),i=0,s=0,o=new Array(4);for(let l=0;l<n.lines;l++)for(let c=0;c<n.channels;c++){let h=0;switch(n.type){case 1:o[0]=i,o[1]=o[0]+n.width,i=o[1]+n.width;for(let f=0;f<n.width;++f){let _=t[o[0]++]<<8|t[o[1]++];h+=_,a[s]=h,s++}break;case 2:o[0]=i,o[1]=o[0]+n.width,o[2]=o[1]+n.width,i=o[2]+n.width;for(let f=0;f<n.width;++f){let _=t[o[0]++]<<24|t[o[1]++]<<16|t[o[2]++]<<8;h+=_,a[s]=h,s++}break}}return new DataView(a.buffer)}function Cu(n){let e=n.viewer,t={value:n.offset.value},r=new Uint16Array(n.width*n.scanlineBlockSize*(n.channels*n.type)),a=new Uint8Array(8192),i=0,s=new Array(n.channels);for(let d=0;d<n.channels;d++)s[d]={},s[d].start=i,s[d].end=s[d].start,s[d].nx=n.width,s[d].ny=n.lines,s[d].size=n.type,i+=s[d].nx*s[d].ny*s[d].size;let o=cn(e,t),l=cn(e,t);if(l>=8192)throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");if(o<=l)for(let d=0;d<l-o+1;d++)a[d+o]=Ln(e,t);let c=new Uint16Array(65536),h=mu(a,c),f=Ft(e,t);xu(n.array,e,t,f,r,i);for(let d=0;d<n.channels;++d){let m=s[d];for(let v=0;v<s[d].size;++v)Tu(r,m.start+v,m.nx,m.size,m.ny,m.nx*m.size,h)}bu(c,r,i);let _=0,g=new Uint8Array(r.buffer.byteLength);for(let d=0;d<n.lines;d++)for(let m=0;m<n.channels;m++){let v=s[m],T=v.nx*v.size,b=new Uint8Array(r.buffer,v.end*2,T*2);g.set(b,_),_+=T*2,v.end+=T}return new DataView(g.buffer)}var Pu=k(()=>{wu();Eu();On()});var Lt,nr,lo=k(()=>{(function(n){n[n.Float=0]="Float",n[n.HalfFloat=1]="HalfFloat"})(Lt||(Lt={}));nr=class{};nr.DefaultOutputType=Lt.HalfFloat;nr.FFLATEUrl="https://unpkg.com/fflate@0.8.2"});async function co(n,e,t,r){let a={size:0,viewer:e,array:new Uint8Array(e.buffer),offset:t,width:n.dataWindow.xMax-n.dataWindow.xMin+1,height:n.dataWindow.yMax-n.dataWindow.yMin+1,channels:n.channels.length,channelLineOffsets:{},scanOrder:()=>0,bytesPerLine:0,outLineWidth:0,lines:0,scanlineBlockSize:0,inputSize:null,type:0,uncompress:null,getter:()=>0,format:5,outputChannels:0,decodeChannels:{},blockCount:null,byteArray:null,linearSpace:!1,textureType:0};switch(n.compression){case rr.NO_COMPRESSION:a.lines=1,a.uncompress=so;break;case rr.RLE_COMPRESSION:a.lines=1,a.uncompress=Au;break;case rr.ZIPS_COMPRESSION:a.lines=1,a.uncompress=oo,await me.LoadScriptAsync(nr.FFLATEUrl);break;case rr.ZIP_COMPRESSION:a.lines=16,a.uncompress=oo,await me.LoadScriptAsync(nr.FFLATEUrl);break;case rr.PIZ_COMPRESSION:a.lines=32,a.uncompress=Cu;break;case rr.PXR24_COMPRESSION:a.lines=16,a.uncompress=Su,await me.LoadScriptAsync(nr.FFLATEUrl);break;default:throw new Error(rr[n.compression]+" is unsupported")}a.scanlineBlockSize=a.lines;let i={};for(let c of n.channels)switch(c.name){case"R":case"G":case"B":case"A":i[c.name]=!0,a.type=c.pixelType;break;case"Y":i[c.name]=!0,a.type=c.pixelType;break;default:break}let s=!1;if(i.R&&i.G&&i.B&&i.A)a.outputChannels=4,a.decodeChannels={R:0,G:1,B:2,A:3};else if(i.R&&i.G&&i.B)s=!0,a.outputChannels=4,a.decodeChannels={R:0,G:1,B:2,A:3};else if(i.R&&i.G)a.outputChannels=2,a.decodeChannels={R:0,G:1};else if(i.R)a.outputChannels=1,a.decodeChannels={R:0};else if(i.Y)a.outputChannels=1,a.decodeChannels={Y:0};else throw new Error("EXRLoader.parse: file contains unsupported data channels.");if(a.type===1)switch(r){case Lt.Float:a.getter=lu,a.inputSize=2;break;case Lt.HalfFloat:a.getter=cn,a.inputSize=2;break}else if(a.type===2)switch(r){case Lt.Float:a.getter=ft,a.inputSize=4;break;case Lt.HalfFloat:a.getter=cu,a.inputSize=4}else throw new Error("Unsupported pixelType "+a.type+" for "+n.compression);a.blockCount=a.height/a.scanlineBlockSize;for(let c=0;c<a.blockCount;c++)ou(e,t);let o=a.width*a.height*a.outputChannels;switch(r){case Lt.Float:a.byteArray=new Float32Array(o),a.textureType=1,s&&a.byteArray.fill(1,0,o);break;case Lt.HalfFloat:a.byteArray=new Uint16Array(o),a.textureType=2,s&&a.byteArray.fill(15360,0,o);break;default:throw new Error("Unsupported type: "+r)}let l=0;for(let c of n.channels)a.decodeChannels[c.name]!==void 0&&(a.channelLineOffsets[c.name]=l*a.width),l+=c.pixelType*2;return a.bytesPerLine=a.width*l,a.outLineWidth=a.width*a.outputChannels,n.lineOrder==="INCREASING_Y"?a.scanOrder=c=>c:a.scanOrder=c=>a.height-1-c,a.outputChannels==4?(a.format=5,a.linearSpace=!0):(a.format=6,a.linearSpace=!1),a}function ho(n,e,t,r){let a={value:0};for(let i=0;i<n.height/n.scanlineBlockSize;i++){let s=Kt(t,r)-e.dataWindow.yMin;n.size=Ft(t,r),n.lines=s+n.scanlineBlockSize>n.height?n.height-s:n.scanlineBlockSize;let l=n.size<n.lines*n.bytesPerLine&&n.uncompress?n.uncompress(n):so(n);r.value+=n.size;for(let c=0;c<n.scanlineBlockSize;c++){let h=i*n.scanlineBlockSize,f=c+n.scanOrder(h);if(f>=n.height)continue;let _=c*n.bytesPerLine,g=(n.height-1-f)*n.outLineWidth;for(let d=0;d<n.channels;d++){let m=e.channels[d].name,v=n.channelLineOffsets[m],T=n.decodeChannels[m];if(T!==void 0){a.value=_+v;for(let b=0;b<n.width;b++){let C=g+b*n.outputChannels+T;n.byteArray&&(n.byteArray[C]=n.getter(l,a))}}}}}}var Fu=k(()=>{On();Pu();sn();lo()});var Gu={};Ct(Gu,{ReadExrDataAsync:()=>vv,_ExrTextureLoader:()=>fo});async function vv(n){let e=new DataView(n),t={value:0},r=ro(e,t);try{let a=await co(r,e,t,Lt.Float);return ho(a,r,e,t),a.byteArray?{width:r.dataWindow.xMax-r.dataWindow.xMin+1,height:r.dataWindow.yMax-r.dataWindow.yMin+1,data:new Float32Array(a.byteArray)}:(X.Error("Failed to decode EXR data: No byte array available."),{width:0,height:0,data:null})}catch(a){X.Error("Failed to load EXR data: ",a)}return{width:0,height:0,data:null}}var fo,Mu=k(()=>{fu();Fu();lo();Ze();fo=class{constructor(){this.supportCascades=!1}loadCubeData(e,t,r,a,i){throw".exr not supported in Cube."}loadData(e,t,r){let a=new DataView(e.buffer),i={value:0},s=ro(a,i);co(s,a,i,nr.DefaultOutputType).then(o=>{ho(o,s,a,i);let l=s.dataWindow.xMax-s.dataWindow.xMin+1,c=s.dataWindow.yMax-s.dataWindow.yMin+1;r(l,c,t.generateMipMaps,!1,()=>{let h=t.getEngine();t.format=s.format,t.type=o.textureType,t.invertY=!1,t._gammaSpace=!s.linearSpace,o.byteArray&&h._uploadDataToTextureDirectly(t,o.byteArray,0,0,void 0,!0)})}).catch(o=>{X.Error("Failed to load EXR texture: ",o)})}}});var Uo=new TextDecoder,Xn=class{constructor(e){this.bind(e)}bind(e){return this.v=new DataView(e.buffer,e.byteOffset,e.byteLength),this.b=e,this.f=0,this}i(){let e=this.v.getInt32(this.f,!0);return this.f+=4,e}n(){let e=this.v.getFloat32(this.f,!0);return this.f+=4,e}bytes(e){let t=this.f;return this.f+=e,this.b.subarray(t,t+e)}word(){let e=0,t=0,r;do r=this.b[this.f++],e|=(r&127)<<t,t+=7;while(r&128);return e?Uo.decode(this.bytes(e)):""}arr(e,t=Float32Array,r=null){let a=this.i()*e;return a===0?null:this.take(a,t,r)}take(e,t=Float32Array,r=null){let a=r?.length===e&&r.constructor===t?r:new t(e),i=e*t.BYTES_PER_ELEMENT;return new Uint8Array(a.buffer,a.byteOffset,i).set(this.bytes(i)),a}};function pi(n){let e=new Xn(n),t=new Map;for(let r=e.i();r>0;r--){let a=e.i(),i=e.i(),s=Uo.decode(e.bytes(a));t.set(s,e.bytes(i))}return t}var Kn=n=>"rgba("+Math.round(n[0]*255)+","+Math.round(n[1]*255)+","+Math.round(n[2]*255)+","+Math.min(1,Math.max(0,n[3]))+")",Vn=n=>Math.min(1,Math.max(0,n<=.0031308?n*12.92:1.055*Math.pow(n,1/2.4)-.055)),qg=n=>Kn([Vn(n[0]),Vn(n[1]),Vn(n[2]),n[3]>.03&&n[3]<.57&&n[0]+n[1]+n[2]>2.25?Vn(n[3]):n[3]]);function Yg(n){if(n.el)return n.el;if(n.src?.image)return n.el=n.src.image,n.el;if(!n.pixels)return null;let e=document.createElement("canvas");e.width=n.w,e.height=n.h;let t=e.getContext("2d"),r=t.createImageData(n.w,n.h);for(let a=0;a<n.h;a++)r.data.set(n.pixels.subarray(a*n.w*4,(a+1)*n.w*4),(n.h-1-a)*n.w*4);return t.putImageData(r,0,0),n.el=e}function jg(n,e){let t=Yg(n);if(!t||n.slot>=0||e[0]+e[1]+e[2]>2.993)return t;let r=Kn([e[0],e[1],e[2],1]),a=n.cache??=new Map;if(a.has(r))return a.get(r);let i=document.createElement("canvas");i.width=n.w,i.height=n.h;let s=i.getContext("2d");return s.drawImage(t,0,0),s.globalCompositeOperation="source-in",s.fillStyle=r,s.fillRect(0,0,i.width,i.height),a.size<12&&a.set(r,i),i}function Zg(n,e,t){let r=n.canvas.width,a=n.canvas.height;n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.clearRect(0,0,r,a);let i=new Float32Array(6),s=new Float32Array(4),o=new Float32Array(4),l=new Float32Array(4);for(let c=e.i();c>0;c--){let h=e.i();e.take(6,Float32Array,i),e.take(4,Float32Array,s),e.take(4,Float32Array,o);let[f,_,g,d]=s;if(n.setTransform(i[0],i[1],i[2],i[3],i[4],i[5]),h===0){let m=e.n(),v=e.n();if(n.fillStyle=qg(o),m<=0&&!v){n.fillRect(f,_,g,d);continue}n.beginPath();let T=Math.min(Math.min(g,d)*.4,v*.5);n.roundRect(f+T,_+T,Math.max(.01,g-2*T),Math.max(.01,d-2*T),Math.max(0,m-T)),v>0?(n.strokeStyle=n.fillStyle,n.lineWidth=v,n.stroke()):n.fill()}else if(h===1){let m=t.get(e.i()),v=e.i();e.take(4,Float32Array,l);let T=m&&jg(m,o);if(!T)continue;n.globalAlpha=Math.min(1,o[3]);let b=T.width,C=T.height;if(v===1){let A=Math.max(g/b,d/C),x=g/A,R=d/A;n.drawImage(T,(b-x)/2,(C-R)/2,x,R,f,_,g,d)}else n.drawImage(T,b*l[0],C*(1-l[1]-l[3]),b*l[2],C*l[3],f,_,g,d);n.globalAlpha=1}else if(h===2){let m=e.i(),v=e.i(),T=e.word(),b=m&7;n.font=v+"px GarageUI, Arial, sans-serif",n.fillStyle=o[0]>.01&&o[0]<.05&&o[3]>.8?Kn([.36,.28,.16,.92]):Kn(o),n.textAlign=b===0?"center":b===2?"right":"left",n.textBaseline="middle",n.letterSpacing=m&8?Math.max(.5,v*.048)+"px":"0px";let C=f+(b===0?g/2:b===2?g:0),A=T.includes(`
`)?T.split(`
`):[T];if(b===3||d>v*2.35&&n.measureText(T).width>g*1.04){let E=[];for(let G of A){let I="";for(let F of G.split(" ")){let N=I?I+" "+F:F;I&&n.measureText(N).width>g?(E.push(I),I=F):I=N}E.push(I)}A=E}let x=v*1.24,R=b===3?_+x*.5:_+d*.5-(A.length-1)*x*.5;for(let E of A)E&&(n.fillText(E,C,R+1.1,Math.max(g,1)),m&8&&n.fillText(E,C+.65,R+1.1,Math.max(g,1))),R+=x}else h===3?(n.save(),n.beginPath(),n.rect(f,_,g,d),n.clip()):h===4&&n.restore()}}function zo(n,e,t,r){let a=r.getContext("2d",{alpha:!0});a.imageSmoothingQuality="high";let i=[""],s=new Map,o=new Map,l=new Map,c=new Map,h=0,f={},_=[],g=[];function d(R,E){let G=R.i(),I=o.get(G)||{id:G,rev:0};E===3&&(I.shader=R.word(),I.queue=R.i(),I.name=R.word());let F={};for(let N=R.i();N>0;N--)F[i[R.i()]]=R.n();for(let N=R.i();N>0;N--){let H=i[R.i()];F[H]=R.take(4,Float32Array,I.p?.[H])}for(let N=R.i();N>0;N--){let H=i[R.i()],q=R.i();F[H]=q?s.get(q):null}for(let N=R.i();N>0;N--){let H=i[R.i()];F[H]=R.arr(4,Float32Array,I.p?.[H])}I.p=F,I.rev++,o.set(G,I),G||(f.uniforms=F)}function m(R){let E=R.i(),G=l.get(E)||{id:E,rev:0,shapes:[],faces:[]};G.name=R.word(),G.dynamic=R.i(),G.anchor=null,G.p=R.arr(3,Float32Array,G.p),G.n=R.arr(3,Float32Array,G.n),G.uv=R.arr(2,Float32Array,G.uv),G.uv1=R.arr(2,Float32Array,G.uv1),G.u=R.arr(4,Float32Array,G.u),G.v=R.arr(4,Float32Array,G.v),G.tint=R.arr(4,Uint8Array,G.tint);let I=R.i();if(I){G.joints?.length!==4*I&&(G.joints=new Float32Array(4*I),G.weights=new Float32Array(4*I));for(let F=0;F<I;F++){let N=F*4;for(let H=0;H<4;H++)G.joints[N+H]=R.i();for(let H=0;H<4;H++)G.weights[N+H]=R.n()}}G.shapes.length=R.i();for(let F=0;F<G.shapes.length;F++)G.shapes[F]=R.arr(3,Float32Array,G.shapes[F]);G.faces.length=R.i();for(let F=0;F<G.faces.length;F++)G.faces[F]=R.arr(1,Uint32Array,G.faces[F]);G.rev++,l.set(E,G)}let v=[],T=[],b=[],C=0,A=0;function x(R,E){let G=T[A]??={entries:[]};return G.entries.length=0,G.target=R,G.load=E,G.clear=null,A++,b.push(G),G}return R=>{let E=new Xn(R);h++,_.length=0,C=A=0,b.length=0;let G=null,I={},F=0,N=0;for(;;){let q=E.i();if(!q)break;switch(q){case 1:i[E.i()]=E.word();break;case 2:{let B=E.i(),$=E.i(),se=E.i(),ve=E.i(),Ee=E.i(),Se=s.get(B)||{id:B,slot:$,w:se,h:ve,flags:Ee,src:e.get($),rev:0};Se.pixels=E.arr(4,Uint8Array,Se.pixels),Se.rev++,s.set(B,Se);break}case 3:case 4:d(E,q);break;case 5:m(E);break;case 6:{let B=v[C]??={};C++,B.id=E.i(),B.geo=l.get(E.i()),B.mat=o.get(E.i()),B.sub=E.i(),B.props=o.get(E.i()),B.props?.id===0&&(B.props=null),B.effect=E.i(),B.pass=E.i(),B.mat4=E.take(16,Float32Array,B.mat4);let $=E.i();if($>0){let se=c.get(B.id)||{};se.b=E.take(16*$,Float32Array,se.b),se.m=E.arr(1,Float32Array,se.m),c.set(B.id,se)}B.bones=$?c.get(B.id):null,B.uniforms=B.effect?I:null,G.entries.push(B),F++,N+=B.geo.faces[B.sub].length/3;break}case 7:{let B=E.i();G=x(B?s.get(B):null,E.i()),I={};break}case 8:G.clear=E.take(4);break;case 9:{let B=i[E.i()];I={...I,[B]:E.take(4)};break}case 10:Zg(a,E,s);break;case 11:{let B=[];for(let $=E.i();$;$=E.i())B.push([$,E.i(),E.word(),E.i(),E.n(),E.n(),E.n()]);t.sync(B);break}case 12:{let B=f;for(B.vp=E.take(16,Float32Array,B.vp),B.eye=E.take(3,Float32Array,B.eye),B.forward=E.take(3,Float32Array,B.forward),B.bg=E.take(4,Float32Array,B.bg),B.time=E.n(),B.flags=E.i();E.i();){let $=g[_.length]??={};$.kind=E.i(),$.pos=E.take(3,Float32Array,$.pos),$.dir=E.take(3,Float32Array,$.dir),$.color=E.take(4,Float32Array,$.color),$.range=E.n(),$.intensity=E.n(),_.push($)}B.lights=_;break}case 13:for(let B=E.i();B>0;B--){let $=E.i();s.delete($),l.delete($),c.delete($),o.delete($),n.release($)}break;default:throw new Error("Bad scene packet "+q+" / "+E.f)}}if(E.f!==R.length)throw Error("Incomplete scene packet");let H=window.g911;H.commands=F,H.triangles=N,H.payload=R.length,H.resources=[l.size,o.size,s.size],H.passes=A,f.frame=h,n.render(f,b)}}var Dr=n=>document.querySelector(n),Wo=new URL("../9.11-shared/",document.baseURI).href,at=Dr("#unity-canvas"),Nr=Dr("#overlay"),gi=Dr("progress"),mi=Dr("#boot"),vi=Dr("#status"),Qg=navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches,$g=Dr("script[data-build]").dataset.build,Jg=new URLSearchParams(location.search),ko=Math.min(devicePixelRatio||1,{low:1,base:1.35,high:1.65}[Jg.get("pixels")]||(navigator.maxTouchPoints>0||Math.min(innerWidth,innerHeight)<510?1.45:1.75)),No=0;function Mr(n,e){No+=n,gi.value=Math.min(.99,No),e&&(vi.textContent=e)}async function yi(n){let e=await fetch(Wo+n);if(!e.ok||!e.body)throw new Error("\u041F\u0430\u043A\u0435\u0442 "+n+" / "+e.status);let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return new Uint8Array(t)}async function em(){let n=pi(await yi("surfaces.g37"));Mr(.11,"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432");let e=new Map,t=Array.from(n);async function r(){for(;t.length;){let[a,i]=t.shift(),s=Number(a.match(/\d+/)[0]);if(a.endsWith(".png")||a.endsWith(".jpg")){let o=new Image,l=URL.createObjectURL(new Blob([i],{type:a.endsWith(".png")?"image/png":"image/jpeg"}));o.src=l;try{await o.decode()}finally{URL.revokeObjectURL(l)}e.set(s,{image:o})}else e.set(s,{bytes:i.slice()});Mr(.15/n.size)}}return await Promise.all([r(),r(),r(),r()]),e}function tm(){let n=window.AudioContext||window.webkitAudioContext,e,t,r,a=new Map,i=new Map,s=[],o=yi("sound.g37").then(g=>(r=pi(g),Mr(.12),!0));function l(){if(n){try{e||(e=new n,t=e.createGain(),t.gain.value=.86,t.connect(e.destination)),e.state!=="running"&&e.resume()?.catch(()=>{})}catch{e=null}window.g911.audio=e?.state||"unavailable"}}function c(g){let d=i.get(g);if(!d){let m=r.get(g+".wav");if(!m)return;d=e.decodeAudioData(m.slice().buffer).catch(v=>(console.warn("\u0417\u0432\u0443\u043A",g,v.message),null)),i.set(g,d)}return d}function h(g,d){try{d.src?.stop(),d.src?.disconnect(),d.g?.disconnect(),d.pan?.disconnect()}catch{}a.delete(g)}let f=0;function _(g){if(s=g,!(!e||e.state!=="running")){f++,window.g911.audio=e.state,window.g911.voices=g.length;for(let[d,m,v,T,b,C,A]of g){let x=a.get(d);if(x&&x.n!==m&&(h(d,x),x=null),!x){let R=c(v);if(!R)continue;x={n:m},a.set(d,x),R.then(E=>{if(!E||a.get(d)!==x)return;let G=x.src=e.createBufferSource(),I=x.g=e.createGain();if(G.buffer=E,G.loop=!!T,G.playbackRate.value=x.pitch,I.gain.value=x.vol,G.connect(I),e.createStereoPanner){let F=x.pan=e.createStereoPanner();F.pan.value=x.stereo,I.connect(F),F.connect(t)}else I.connect(t);G.start()})}x.clock=f,x.vol=Math.max(0,b),x.pitch=Math.max(.08,C),x.stereo=Math.min(1,Math.max(-1,A)),x.src&&(x.lastPitch!==x.pitch&&(x.src.playbackRate.value=x.pitch,x.lastPitch=x.pitch),x.lastVol!==x.vol&&(x.g.gain.setTargetAtTime(x.vol,e.currentTime,.008),x.lastVol=x.vol),x.pan&&x.lastPan!==x.stereo&&(x.pan.pan.value=x.stereo,x.lastPan=x.stereo))}for(let[d,m]of a)m.clock!==f&&h(d,m)}}document.addEventListener("visibilitychange",()=>{document.hidden?e?.suspend().catch(()=>{}):e?.resume().catch(()=>{})});for(let g of["pointerdown","touchend","keydown"])window.addEventListener(g,l,{capture:!0,passive:!0});return window.g911sound=l,{loads:o,sync:_}}function rm(n){let e=["","KeyA","KeyD","KeyS","KeyW","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight","Escape","F6","Space","Enter","KeyC","KeyR","KeyE","KeyG","KeyF","KeyH","Digit1","Digit2","Digit3","Digit4"];for(let[t,r]of[["keydown",6],["keyup",7]])window.addEventListener(t,a=>{if(a.metaKey||a.ctrlKey||a.altKey)return;let i=e.indexOf(a.code);i>0&&(a.preventDefault(),n.Event(r,i,0,0))});for(let[t,r]of[["pointerdown",0],["pointermove",1],["pointerup",3],["pointercancel",4]])at.addEventListener(t,a=>{if(a.pointerType==="mouse"&&a.button>0)return;a.preventDefault();let i=at.getBoundingClientRect();r===0&&(at.setPointerCapture(a.pointerId),at.focus({preventScroll:!0})),n.Event(r,a.pointerType==="mouse"?-1:a.pointerId,(a.clientX-i.left)*at.width/i.width,(a.clientY-i.top)*at.height/i.height)});at.addEventListener("contextmenu",t=>t.preventDefault()),at.addEventListener("wheel",t=>{t.preventDefault(),n.Event(8,0,0,t.deltaY)},{passive:!1}),document.addEventListener("visibilitychange",()=>{document.hidden&&n.Suspend()}),window.addEventListener("blur",()=>n.Suspend()),at.addEventListener("webglcontextlost",t=>{t.preventDefault(),n.Suspend(),mi.hidden=!1,vi.textContent="\u0413\u0440\u0430\u0444\u0438\u043A\u0430 \u043F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430. \u0412\u043E\u0437\u0432\u0440\u0430\u0442 \u0432 \u043C\u0435\u043D\u044E \u043F\u043E\u0441\u043B\u0435 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F\u2026"}),at.addEventListener("webglcontextrestored",()=>location.reload())}function Ho(n){mi.hidden=!1,gi.hidden=!0,vi.textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u044D\u0442\u0443 \u0432\u0435\u0440\u0441\u0438\u044E. "+String(n?.message||n).slice(0,180),document.documentElement.dataset.unity="error",console.error("G37 ERROR",n?.stack||n)}async function Vo(n,e){try{let I=function(F){try{f&&_();let N=E?Math.min(.15,Math.max(0,(F-E)/1e3)):1/60;E=F,x.Frame(at.width,at.height,N),++G===3&&(document.documentElement.dataset.unity="ready",mi.hidden=!0,r=!0,gi.value=1,at.focus({preventScroll:!0}),console.log("G37 READY",c.name,m.name,at.width,at.height)),requestAnimationFrame(I)}catch(N){throw Ho(N),N}},t=tm(),r=!1,i=import(Wo+"_framework/dotnet.js").then(({dotnet:F})=>F.create()).then(F=>(Mr(.12),F)),s=yi("garage.g37").then(F=>(Mr(.22,"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439"),F)),o=e().then(F=>(Mr(.055),F)),l=em(),c=await n(at),h=[0,0,0,0],f=!0,_=()=>{let F=window.visualViewport,N=F?.width||innerWidth,H=F?.height||innerHeight,q=Math.max(2,Math.round(Math.round(N)*ko)),B=Math.max(2,Math.round(Math.round(H)*ko));if(q*B<100)return;for(let se of[at,Nr])se.style.width=N+"px",se.style.height=H+"px";(q!==Nr.width||B!==Nr.height||!r)&&(Nr.width=q,Nr.height=B,c.resize(q,B));let $=getComputedStyle(Dr("#garage-insets"));h=[$.paddingLeft,$.paddingBottom,$.paddingRight,$.paddingTop].map((se,ve)=>(parseFloat(se)||0)*(ve%2?B/H:q/N)),f=!1};_();for(let F of["resize","orientationchange","pageshow"])window.addEventListener(F,()=>f=!0);window.visualViewport?.addEventListener("resize",()=>f=!0);let[g,d,m,v]=await Promise.all([i,s,o,l,t.loads,document.fonts.load("14px GarageUI")]);Mr(.14,"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0441\u0432\u0435\u0442\u0430 \u0438 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0439"),window.g911.audio=Audio?"locked":"unavailable";let T=zo(c,v,t,Nr),b=()=>g.localHeapViewU8?.()||g.Module.HEAPU8,C="g37."+$g+".";g.setModuleImports("g",{measure(F,N,H,q){at.garageMeasure(F,N,H,q)},step(F,N,H,q,B,$){return window.g911.step(F,N,H,q,B,$)},inset:F=>h[F],get(F){try{return localStorage.getItem(C+F)||""}catch{return""}},put(F,N){try{N?localStorage.setItem(C+F,N):localStorage.removeItem(C+F)}catch{}},physics(F,N){F?m.simulate(new Float32Array(b().buffer,F,N)):m.clear()},packet(F,N){T(b().subarray(F,F+N))}});let x=(await g.getAssemblyExports("GarageWeb")).Program,R=x.Reserve(d.length);b().set(d,R),await new Promise(F=>requestAnimationFrame(F)),x.Prepare(at.width,at.height,Qg),c.ready&&await c.ready(),rm(x),window.g911.backend=c.name,window.g911.physics=m.name;let E=0,G=0;document.addEventListener("visibilitychange",()=>{E=0}),requestAnimationFrame(I)}catch(t){throw Ho(t),t}}var nm=(()=>{var n=import.meta.url;return(function(e={}){var t,r=e,a,i,s=new Promise((u,p)=>{a=u,i=p}),o=!0,l=!1,c=Object.assign({},r),h=[],f="./this.program",_=(u,p)=>{throw p},g="";function d(u){return r.locateFile?r.locateFile(u,g):g+u}var m,v;(o||l)&&(l?g=self.location.href:typeof document<"u"&&document.currentScript&&(g=document.currentScript.src),n&&(g=n),g.startsWith("blob:")?g="":g=g.substr(0,g.replace(/[?#].*/,"").lastIndexOf("/")+1),m=u=>fetch(u,{credentials:"same-origin"}).then(p=>p.ok?p.arrayBuffer():Promise.reject(new Error(p.status+" : "+p.url))));var T=r.print||console.log.bind(console),b=r.printErr||console.error.bind(console);Object.assign(r,c),c=null,r.arguments&&(h=r.arguments),r.thisProgram&&(f=r.thisProgram);var C=r.wasmBinary,A,x=!1,R,E,G,I,F,N,H,q,B,$,se;function ve(){var u=A.buffer;r.HEAP8=E=new Int8Array(u),r.HEAP16=I=new Int16Array(u),r.HEAPU8=G=new Uint8Array(u),r.HEAPU16=F=new Uint16Array(u),r.HEAP32=N=new Int32Array(u),r.HEAPU32=H=new Uint32Array(u),r.HEAPF32=q=new Float32Array(u),r.HEAPF64=se=new Float64Array(u),r.HEAP64=B=new BigInt64Array(u),r.HEAPU64=$=new BigUint64Array(u)}var Ee=[],Se=[],ze=[],De=[],Ie=!1;function st(){var u=r.preRun;u&&(typeof u=="function"&&(u=[u]),u.forEach(ie)),Ue(Ee)}function Be(){Ie=!0,Ue(Se)}function D(){Ue(ze)}function Z(){var u=r.postRun;u&&(typeof u=="function"&&(u=[u]),u.forEach(Me)),Ue(De)}function ie(u){Ee.unshift(u)}function be(u){Se.unshift(u)}function Me(u){De.unshift(u)}var fe=0,S=null,U=null;function re(u){fe++,r.monitorRunDependencies?.(fe)}function de(u){if(fe--,r.monitorRunDependencies?.(fe),fe==0&&(S!==null&&(clearInterval(S),S=null),U)){var p=U;U=null,p()}}function ue(u){r.onAbort?.(u),u="Aborted("+u+")",b(u),x=!0,u+=". Build with -sASSERTIONS for more info.";var p=new WebAssembly.RuntimeError(u);throw i(p),p}var Ce="data:application/octet-stream;base64,",Qe=u=>u.startsWith(Ce);function ke(){if(r.locateFile){var u="HavokPhysics.wasm";return Qe(u)?u:d(u)}return new URL("HavokPhysics.wasm",import.meta.url).href}var Ne;function $e(u){if(u==Ne&&C)return new Uint8Array(C);if(v)return v(u);throw"both async and sync fetching of the wasm failed"}function tt(u){return C?Promise.resolve().then(()=>$e(u)):m(u).then(p=>new Uint8Array(p),()=>$e(u))}function Te(u,p,w){return tt(u).then(M=>WebAssembly.instantiate(M,p)).then(w,M=>{b(`failed to asynchronously prepare wasm: ${M}`),ue(M)})}function P(u,p,w,M){return!u&&typeof WebAssembly.instantiateStreaming=="function"&&!Qe(p)&&typeof fetch=="function"?fetch(p,{credentials:"same-origin"}).then(z=>{var V=WebAssembly.instantiateStreaming(z,w);return V.then(M,function(Q){return b(`wasm streaming compile failed: ${Q}`),b("falling back to ArrayBuffer instantiation"),Te(p,w,M)})}):Te(p,w,M)}function ee(){return{env:Go,wasi_snapshot_preview1:Go}}function He(){var u=ee();function p(M,z){return L=M.exports,A=L.memory,ve(),Eo=L.__indirect_function_table,be(L.__wasm_call_ctors),de("wasm-instantiate"),L}re("wasm-instantiate");function w(M){p(M.instance)}if(r.instantiateWasm)try{return r.instantiateWasm(u,p)}catch(M){b(`Module.instantiateWasm callback failed with error: ${M}`),i(M)}return Ne??=ke(),P(C,Ne,u,w).catch(i),{}}function We(u){this.name="ExitStatus",this.message=`Program terminated with exit(${u})`,this.status=u}var Ue=u=>{u.forEach(p=>p(r))},Ke=r.noExitRuntime||!0,Je=()=>{ue("")},Ve={},Ae=u=>{for(;u.length;){var p=u.pop(),w=u.pop();w(p)}};function Et(u){return this.fromWireType(H[u>>2])}var nt={},At={},qt={},hi,mo=u=>{throw new hi(u)},vo=(u,p,w)=>{u.forEach(W=>qt[W]=p);function M(W){var J=w(W);J.length!==u.length&&mo("Mismatched type converter count");for(var ne=0;ne<u.length;++ne)Ot(u[ne],J[ne])}var z=new Array(p.length),V=[],Q=0;p.forEach((W,J)=>{At.hasOwnProperty(W)?z[J]=At[W]:(V.push(W),nt.hasOwnProperty(W)||(nt[W]=[]),nt[W].push(()=>{z[J]=At[W],++Q,Q===V.length&&M(z)}))}),V.length===0&&M(z)},Ju=u=>{var p=Ve[u];delete Ve[u];var w=p.elements,M=w.length,z=w.map(W=>W.getterReturnType).concat(w.map(W=>W.setterArgumentType)),V=p.rawConstructor,Q=p.rawDestructor;vo([u],z,W=>(w.forEach((J,ne)=>{var oe=W[ne],pe=J.getter,Pe=J.getterContext,Le=W[ne+M],je=J.setter,lt=J.setterContext;J.read=ot=>oe.fromWireType(pe(Pe,ot)),J.write=(ot,Tt)=>{var ut=[];je(lt,ot,Le.toWireType(ut,Tt)),Ae(ut)}}),[{name:p.name,fromWireType:J=>{for(var ne=new Array(M),oe=0;oe<M;++oe)ne[oe]=w[oe].read(J);return Q(J),ne},toWireType:(J,ne)=>{if(M!==ne.length)throw new TypeError(`Incorrect number of tuple elements for ${p.name}: expected=${M}, actual=${ne.length}`);for(var oe=V(),pe=0;pe<M;++pe)w[pe].write(oe,ne[pe]);return J!==null&&J.push(Q,oe),oe},argPackAdvance:Yt,readValueFromPointer:Et,destructorFunction:Q}]))},e_=u=>{if(u===null)return"null";var p=typeof u;return p==="object"||p==="array"||p==="function"?u.toString():""+u},t_=()=>{for(var u=new Array(256),p=0;p<256;++p)u[p]=String.fromCharCode(p);yo=u},yo,dt=u=>{for(var p="",w=u;G[w];)p+=yo[G[w++]];return p},xo,St=u=>{throw new xo(u)};function r_(u,p,w={}){var M=p.name;if(u||St(`type "${M}" must have a positive integer typeid pointer`),At.hasOwnProperty(u)){if(w.ignoreDuplicateRegistrations)return;St(`Cannot register type '${M}' twice`)}if(At[u]=p,delete qt[u],nt.hasOwnProperty(u)){var z=nt[u];delete nt[u],z.forEach(V=>V())}}function Ot(u,p,w={}){return r_(u,p,w)}var To=(u,p,w)=>{switch(p){case 1:return w?M=>E[M]:M=>G[M];case 2:return w?M=>I[M>>1]:M=>F[M>>1];case 4:return w?M=>N[M>>2]:M=>H[M>>2];case 8:return w?M=>B[M>>3]:M=>$[M>>3];default:throw new TypeError(`invalid integer width (${p}): ${u}`)}},n_=(u,p,w,M,z)=>{p=dt(p);var V=p.indexOf("u")!=-1;V&&(z=(1n<<64n)-1n),Ot(u,{name:p,fromWireType:Q=>Q,toWireType:function(Q,W){if(typeof W!="bigint"&&typeof W!="number")throw new TypeError(`Cannot convert "${e_(W)}" to ${this.name}`);return typeof W=="number"&&(W=BigInt(W)),W},argPackAdvance:Yt,readValueFromPointer:To(p,w,!V),destructorFunction:null})},Yt=8,a_=(u,p,w,M)=>{p=dt(p),Ot(u,{name:p,fromWireType:function(z){return!!z},toWireType:function(z,V){return V?w:M},argPackAdvance:Yt,readValueFromPointer:function(z){return this.fromWireType(G[z])},destructorFunction:null})},fi=[],vr=[],ui=u=>{u>9&&--vr[u+1]===0&&(vr[u]=void 0,fi.push(u))},i_=()=>vr.length/2-5-fi.length,s_=()=>{vr.push(0,1,void 0,1,null,1,!0,1,!1,1),r.count_emval_handles=i_},_n={toValue:u=>(u||St("Cannot use deleted val. handle = "+u),vr[u]),toHandle:u=>{switch(u){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let p=fi.pop()||vr.length;return vr[p]=u,vr[p+1]=1,p}}}},o_={name:"emscripten::val",fromWireType:u=>{var p=_n.toValue(u);return ui(u),p},toWireType:(u,p)=>_n.toHandle(p),argPackAdvance:Yt,readValueFromPointer:Et,destructorFunction:null},l_=u=>Ot(u,o_),c_=(u,p,w)=>{if(u[p].overloadTable===void 0){var M=u[p];u[p]=function(...z){return u[p].overloadTable.hasOwnProperty(z.length)||St(`Function '${w}' called with an invalid number of arguments (${z.length}) - expects one of (${u[p].overloadTable})!`),u[p].overloadTable[z.length].apply(this,z)},u[p].overloadTable=[],u[p].overloadTable[M.argCount]=M}},bo=(u,p,w)=>{r.hasOwnProperty(u)?((w===void 0||r[u].overloadTable!==void 0&&r[u].overloadTable[w]!==void 0)&&St(`Cannot register public name '${u}' twice`),c_(r,u,u),r[u].overloadTable.hasOwnProperty(w)&&St(`Cannot register multiple overloads of a function with the same number of arguments (${w})!`),r[u].overloadTable[w]=p):(r[u]=p,r[u].argCount=w)},h_=(u,p,w)=>{switch(p){case 1:return w?function(M){return this.fromWireType(E[M])}:function(M){return this.fromWireType(G[M])};case 2:return w?function(M){return this.fromWireType(I[M>>1])}:function(M){return this.fromWireType(F[M>>1])};case 4:return w?function(M){return this.fromWireType(N[M>>2])}:function(M){return this.fromWireType(H[M>>2])};default:throw new TypeError(`invalid integer width (${p}): ${u}`)}},f_=(u,p,w,M)=>{p=dt(p);function z(){}z.values={},Ot(u,{name:p,constructor:z,fromWireType:function(V){return this.constructor.values[V]},toWireType:(V,Q)=>Q.value,argPackAdvance:Yt,readValueFromPointer:h_(p,w,M),destructorFunction:null}),bo(p,z)},kn=(u,p)=>Object.defineProperty(p,"name",{value:u}),wo=u=>{var p=Do(u),w=dt(p);return ar(p),w},Ro=(u,p)=>{var w=At[u];return w===void 0&&St(`${p} has unknown type ${wo(u)}`),w},u_=(u,p,w)=>{var M=Ro(u,"enum");p=dt(p);var z=M.constructor,V=Object.create(M.constructor.prototype,{value:{value:w},constructor:{value:kn(`${M.name}_${p}`,function(){})}});z.values[w]=V,z[p]=V},__=(u,p)=>{switch(p){case 4:return function(w){return this.fromWireType(q[w>>2])};case 8:return function(w){return this.fromWireType(se[w>>3])};default:throw new TypeError(`invalid float width (${p}): ${u}`)}},d_=(u,p,w)=>{p=dt(p),Ot(u,{name:p,fromWireType:M=>M,toWireType:(M,z)=>z,argPackAdvance:Yt,readValueFromPointer:__(p,w),destructorFunction:null})};function p_(u){for(var p=1;p<u.length;++p)if(u[p]!==null&&u[p].destructorFunction===void 0)return!0;return!1}var g_={ftf:function(u,p,w,M,z,V,Q){return function(){var W=w(M),J=V.fromWireType(W);return J}},ftfn:function(u,p,w,M,z,V,Q,W){return function(J){var ne=W.toWireType(null,J),oe=w(M,ne),pe=V.fromWireType(oe);return pe}},fffn:function(u,p,w,M,z,V,Q,W){return function(J){var ne=W.toWireType(null,J);w(M,ne)}},ftfnnnn:function(u,p,w,M,z,V,Q,W,J,ne,oe){return function(pe,Pe,Le,je){var lt=W.toWireType(null,pe),ot=J.toWireType(null,Pe),Tt=ne.toWireType(null,Le),ut=oe.toWireType(null,je),jt=w(M,lt,ot,Tt,ut),yr=V.fromWireType(jt);return yr}},ftfnn:function(u,p,w,M,z,V,Q,W,J){return function(ne,oe){var pe=W.toWireType(null,ne),Pe=J.toWireType(null,oe),Le=w(M,pe,Pe),je=V.fromWireType(Le);return je}},ftftt:function(u,p,w,M,z,V,Q,W,J,ne,oe){return function(pe,Pe){var Le=W.toWireType(null,pe),je=J.toWireType(null,Pe),lt=w(M,Le,je);ne(Le),oe(je);var ot=V.fromWireType(lt);return ot}},ftft:function(u,p,w,M,z,V,Q,W,J){return function(ne){var oe=W.toWireType(null,ne),pe=w(M,oe);J(oe);var Pe=V.fromWireType(pe);return Pe}},ftftn:function(u,p,w,M,z,V,Q,W,J,ne){return function(oe,pe){var Pe=W.toWireType(null,oe),Le=J.toWireType(null,pe),je=w(M,Pe,Le);ne(Pe);var lt=V.fromWireType(je);return lt}},ftftnn:function(u,p,w,M,z,V,Q,W,J,ne,oe){return function(pe,Pe,Le){var je=W.toWireType(null,pe),lt=J.toWireType(null,Pe),ot=ne.toWireType(null,Le),Tt=w(M,je,lt,ot);oe(je);var ut=V.fromWireType(Tt);return ut}},ftfttn:function(u,p,w,M,z,V,Q,W,J,ne,oe,pe){return function(Pe,Le,je){var lt=W.toWireType(null,Pe),ot=J.toWireType(null,Le),Tt=ne.toWireType(null,je),ut=w(M,lt,ot,Tt);oe(lt),pe(ot);var jt=V.fromWireType(ut);return jt}},ftfttt:function(u,p,w,M,z,V,Q,W,J,ne,oe,pe,Pe){return function(Le,je,lt){var ot=W.toWireType(null,Le),Tt=J.toWireType(null,je),ut=ne.toWireType(null,lt),jt=w(M,ot,Tt,ut);oe(ot),pe(Tt),Pe(ut);var yr=V.fromWireType(jt);return yr}},ftfnntn:function(u,p,w,M,z,V,Q,W,J,ne,oe,pe){return function(Pe,Le,je,lt){var ot=W.toWireType(null,Pe),Tt=J.toWireType(null,Le),ut=ne.toWireType(null,je),jt=oe.toWireType(null,lt),yr=w(M,ot,Tt,ut,jt);pe(ut);var Wn=V.fromWireType(yr);return Wn}},ftftttt:function(u,p,w,M,z,V,Q,W,J,ne,oe,pe,Pe,Le,je){return function(lt,ot,Tt,ut){var jt=W.toWireType(null,lt),yr=J.toWireType(null,ot),Wn=ne.toWireType(null,Tt),Oo=oe.toWireType(null,ut),Vg=w(M,jt,yr,Wn,Oo);pe(jt),Pe(yr),Le(Wn),je(Oo);var Xg=V.fromWireType(Vg);return Xg}}};function m_(u,p,w,M){let z=[p?"t":"f",w?"t":"f",M?"t":"f"];for(let V=p?1:2;V<u.length;++V){let Q=u[V],W="";Q.destructorFunction===void 0?W="u":Q.destructorFunction===null?W="n":W="t",z.push(W)}return z.join("")}function v_(u,p,w,M,z,V){var Q=p.length;Q<2&&St("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var W=p[1]!==null&&w!==null,J=p_(p),ne=p[0].name!=="void",oe=[u,St,M,z,Ae,p[0],p[1]],pe=0;pe<Q-2;++pe)oe.push(p[pe+2]);if(!J)for(var pe=W?1:2;pe<p.length;++pe)p[pe].destructorFunction!==null&&oe.push(p[pe].destructorFunction);var Pe=m_(p,W,ne,V),Le=g_[Pe](...oe);return kn(u,Le)}var y_=(u,p)=>{for(var w=[],M=0;M<u;M++)w.push(H[p+M*4>>2]);return w},x_=(u,p,w)=>{r.hasOwnProperty(u)||mo("Replacing nonexistent public symbol"),r[u].overloadTable!==void 0&&w!==void 0?r[u].overloadTable[w]=p:(r[u]=p,r[u].argCount=w)},Nn=[],Eo,T_=u=>{var p=Nn[u];return p||(u>=Nn.length&&(Nn.length=u+1),Nn[u]=p=Eo.get(u)),p},dn=(u,p)=>{u=dt(u);function w(){return T_(p)}var M=w();return typeof M!="function"&&St(`unknown function pointer with signature ${u}: ${p}`),M},b_=(u,p)=>{var w=kn(p,function(M){this.name=p,this.message=M;var z=new Error(M).stack;z!==void 0&&(this.stack=this.toString()+`
`+z.replace(/^Error(:[^\n]*)?\n/,""))});return w.prototype=Object.create(u.prototype),w.prototype.constructor=w,w.prototype.toString=function(){return this.message===void 0?this.name:`${this.name}: ${this.message}`},w},Ao,w_=(u,p)=>{var w=[],M={};function z(V){if(!M[V]&&!At[V]){if(qt[V]){qt[V].forEach(z);return}w.push(V),M[V]=!0}}throw p.forEach(z),new Ao(`${u}: `+w.map(wo).join([", "]))},R_=u=>{u=u.trim();let p=u.indexOf("(");return p!==-1?u.substr(0,p):u},E_=(u,p,w,M,z,V,Q,W)=>{var J=y_(p,w);u=dt(u),u=R_(u),z=dn(M,z),bo(u,function(){w_(`Cannot call ${u} due to unbound types`,J)},p-1),vo([],J,ne=>{var oe=[ne[0],null].concat(ne.slice(1));return x_(u,v_(u,oe,null,z,V,Q),p-1),[]})},A_=(u,p,w,M,z)=>{p=dt(p),z===-1&&(z=4294967295);var V=oe=>oe;if(M===0){var Q=32-8*w;V=oe=>oe<<Q>>>Q}var W=p.includes("unsigned"),J=(oe,pe)=>{},ne;W?ne=function(oe,pe){return J(pe,this.name),pe>>>0}:ne=function(oe,pe){return J(pe,this.name),pe},Ot(u,{name:p,fromWireType:V,toWireType:ne,argPackAdvance:Yt,readValueFromPointer:To(p,w,M!==0),destructorFunction:null})},S_=(u,p,w)=>{var M=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],z=M[p];function V(Q){var W=H[Q>>2],J=H[Q+4>>2];return new z(E.buffer,J,W)}w=dt(w),Ot(u,{name:w,fromWireType:V,argPackAdvance:Yt,readValueFromPointer:V},{ignoreDuplicateRegistrations:!0})},C_=(u,p,w,M)=>{if(!(M>0))return 0;for(var z=w,V=w+M-1,Q=0;Q<u.length;++Q){var W=u.charCodeAt(Q);if(W>=55296&&W<=57343){var J=u.charCodeAt(++Q);W=65536+((W&1023)<<10)|J&1023}if(W<=127){if(w>=V)break;p[w++]=W}else if(W<=2047){if(w+1>=V)break;p[w++]=192|W>>6,p[w++]=128|W&63}else if(W<=65535){if(w+2>=V)break;p[w++]=224|W>>12,p[w++]=128|W>>6&63,p[w++]=128|W&63}else{if(w+3>=V)break;p[w++]=240|W>>18,p[w++]=128|W>>12&63,p[w++]=128|W>>6&63,p[w++]=128|W&63}}return p[w]=0,w-z},P_=(u,p,w)=>C_(u,G,p,w),F_=u=>{for(var p=0,w=0;w<u.length;++w){var M=u.charCodeAt(w);M<=127?p++:M<=2047?p+=2:M>=55296&&M<=57343?(p+=4,++w):p+=3}return p},So=typeof TextDecoder<"u"?new TextDecoder:void 0,Co=(u,p=0,w=NaN)=>{for(var M=p+w,z=p;u[z]&&!(z>=M);)++z;if(z-p>16&&u.buffer&&So)return So.decode(u.subarray(p,z));for(var V="";p<z;){var Q=u[p++];if(!(Q&128)){V+=String.fromCharCode(Q);continue}var W=u[p++]&63;if((Q&224)==192){V+=String.fromCharCode((Q&31)<<6|W);continue}var J=u[p++]&63;if((Q&240)==224?Q=(Q&15)<<12|W<<6|J:Q=(Q&7)<<18|W<<12|J<<6|u[p++]&63,Q<65536)V+=String.fromCharCode(Q);else{var ne=Q-65536;V+=String.fromCharCode(55296|ne>>10,56320|ne&1023)}}return V},G_=(u,p)=>u?Co(G,u,p):"",M_=(u,p)=>{p=dt(p);var w=p==="std::string";Ot(u,{name:p,fromWireType(M){var z=H[M>>2],V=M+4,Q;if(w)for(var W=V,J=0;J<=z;++J){var ne=V+J;if(J==z||G[ne]==0){var oe=ne-W,pe=G_(W,oe);Q===void 0?Q=pe:(Q+="\0",Q+=pe),W=ne+1}}else{for(var Pe=new Array(z),J=0;J<z;++J)Pe[J]=String.fromCharCode(G[V+J]);Q=Pe.join("")}return ar(M),Q},toWireType(M,z){z instanceof ArrayBuffer&&(z=new Uint8Array(z));var V,Q=typeof z=="string";Q||z instanceof Uint8Array||z instanceof Uint8ClampedArray||z instanceof Int8Array||St("Cannot pass non-string to std::string"),w&&Q?V=F_(z):V=z.length;var W=di(4+V+1),J=W+4;if(H[W>>2]=V,w&&Q)P_(z,J,V+1);else if(Q)for(var ne=0;ne<V;++ne){var oe=z.charCodeAt(ne);oe>255&&(ar(J),St("String has UTF-16 code units that do not fit in 8 bits")),G[J+ne]=oe}else for(var ne=0;ne<V;++ne)G[J+ne]=z[ne];return M!==null&&M.push(ar,W),W},argPackAdvance:Yt,readValueFromPointer:Et,destructorFunction(M){ar(M)}})},Po=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,D_=(u,p)=>{for(var w=u,M=w>>1,z=M+p/2;!(M>=z)&&F[M];)++M;if(w=M<<1,w-u>32&&Po)return Po.decode(G.subarray(u,w));for(var V="",Q=0;!(Q>=p/2);++Q){var W=I[u+Q*2>>1];if(W==0)break;V+=String.fromCharCode(W)}return V},I_=(u,p,w)=>{if(w??=2147483647,w<2)return 0;w-=2;for(var M=p,z=w<u.length*2?w/2:u.length,V=0;V<z;++V){var Q=u.charCodeAt(V);I[p>>1]=Q,p+=2}return I[p>>1]=0,p-M},B_=u=>u.length*2,L_=(u,p)=>{for(var w=0,M="";!(w>=p/4);){var z=N[u+w*4>>2];if(z==0)break;if(++w,z>=65536){var V=z-65536;M+=String.fromCharCode(55296|V>>10,56320|V&1023)}else M+=String.fromCharCode(z)}return M},O_=(u,p,w)=>{if(w??=2147483647,w<4)return 0;for(var M=p,z=M+w-4,V=0;V<u.length;++V){var Q=u.charCodeAt(V);if(Q>=55296&&Q<=57343){var W=u.charCodeAt(++V);Q=65536+((Q&1023)<<10)|W&1023}if(N[p>>2]=Q,p+=4,p+4>z)break}return N[p>>2]=0,p-M},U_=u=>{for(var p=0,w=0;w<u.length;++w){var M=u.charCodeAt(w);M>=55296&&M<=57343&&++w,p+=4}return p},z_=(u,p,w)=>{w=dt(w);var M,z,V,Q;p===2?(M=D_,z=I_,Q=B_,V=W=>F[W>>1]):p===4&&(M=L_,z=O_,Q=U_,V=W=>H[W>>2]),Ot(u,{name:w,fromWireType:W=>{for(var J=H[W>>2],ne,oe=W+4,pe=0;pe<=J;++pe){var Pe=W+4+pe*p;if(pe==J||V(Pe)==0){var Le=Pe-oe,je=M(oe,Le);ne===void 0?ne=je:(ne+="\0",ne+=je),oe=Pe+p}}return ar(W),ne},toWireType:(W,J)=>{typeof J!="string"&&St(`Cannot pass non-string to C++ string type ${w}`);var ne=Q(J),oe=di(4+ne+p);return H[oe>>2]=ne/p,z(J,oe+4,ne+p),W!==null&&W.push(ar,oe),oe},argPackAdvance:Yt,readValueFromPointer:Et,destructorFunction(W){ar(W)}})},k_=(u,p,w,M,z,V)=>{Ve[u]={name:dt(p),rawConstructor:dn(w,M),rawDestructor:dn(z,V),elements:[]}},N_=(u,p,w,M,z,V,Q,W,J)=>{Ve[u].elements.push({getterReturnType:p,getter:dn(w,M),getterContext:z,setterArgumentType:V,setter:dn(Q,W),setterContext:J})},H_=(u,p)=>{p=dt(p),Ot(u,{isVoid:!0,name:p,argPackAdvance:0,fromWireType:()=>{},toWireType:(w,M)=>{}})},W_=1,V_=()=>W_,X_={},K_=u=>{var p=X_[u];return p===void 0?dt(u):p},_i=[],q_=(u,p,w,M,z)=>(u=_i[u],p=_n.toValue(p),w=K_(w),u(p,p[w],M,z)),Y_=u=>{var p=_i.length;return _i.push(u),p},j_=(u,p)=>{for(var w=new Array(u),M=0;M<u;++M)w[M]=Ro(H[p+M*4>>2],"parameter "+M);return w},Z_=Reflect.construct,Q_=(u,p,w)=>{var M=[],z=u.toWireType(M,w);return M.length&&(H[p>>2]=_n.toHandle(M)),z},$_=(u,p,w)=>{var M=j_(u,p),z=M.shift();u--;var V=new Array(u),Q=(J,ne,oe,pe)=>{for(var Pe=0,Le=0;Le<u;++Le)V[Le]=M[Le].readValueFromPointer(pe+Pe),Pe+=M[Le].argPackAdvance;var je=w===1?Z_(ne,V):ne.apply(J,V);return Q_(z,oe,je)},W=`methodCaller<(${M.map(J=>J.name).join(", ")}) => ${z.name}>`;return Y_(kn(W,Q))},J_=u=>{var p=_n.toValue(u);Ae(p),ui(u)},ed=()=>Date.now(),Fo=()=>2147483648,td=()=>Fo(),rd=()=>performance.now(),nd=(u,p)=>Math.ceil(u/p)*p,ad=u=>{var p=A.buffer,w=(u-p.byteLength+65535)/65536|0;try{return A.grow(w),ve(),1}catch{}},id=u=>{var p=G.length;u>>>=0;var w=Fo();if(u>w)return!1;for(var M=1;M<=4;M*=2){var z=p*(1+.2/M);z=Math.min(z,u+100663296);var V=Math.min(w,nd(Math.max(u,z),65536)),Q=ad(V);if(Q)return!0}return!1},sd=[null,[],[]],od=(u,p)=>{var w=sd[u];p===0||p===10?((u===1?T:b)(Co(w)),w.length=0):w.push(p)},ld=(u,p,w,M)=>{for(var z=0,V=0;V<w;V++){var Q=H[p>>2],W=H[p+4>>2];p+=8;for(var J=0;J<W;J++)od(u,G[Q+J]);z+=W}return H[M>>2]=z,0},cd=0,hd=()=>Ke||cd>0,fd=u=>{R=u,hd()||(r.onExit?.(u),x=!0),_(u,new We(u))},ud=(u,p)=>{R=u,fd(u)},_d=u=>{if(u instanceof We||u=="unwind")return R;_(1,u)};hi=r.InternalError=class extends Error{constructor(p){super(p),this.name="InternalError"}},t_(),xo=r.BindingError=class extends Error{constructor(p){super(p),this.name="BindingError"}},s_(),Ao=r.UnboundTypeError=b_(Error,"UnboundTypeError");var Go={_abort_js:Je,_embind_finalize_value_array:Ju,_embind_register_bigint:n_,_embind_register_bool:a_,_embind_register_emval:l_,_embind_register_enum:f_,_embind_register_enum_value:u_,_embind_register_float:d_,_embind_register_function:E_,_embind_register_integer:A_,_embind_register_memory_view:S_,_embind_register_std_string:M_,_embind_register_std_wstring:z_,_embind_register_value_array:k_,_embind_register_value_array_element:N_,_embind_register_void:H_,_emscripten_get_now_is_monotonic:V_,_emval_call_method:q_,_emval_decref:ui,_emval_get_method_caller:$_,_emval_run_destructors:J_,emscripten_date_now:ed,emscripten_get_heap_max:td,emscripten_get_now:rd,emscripten_resize_heap:id,fd_write:ld},L=He(),dd=()=>(dd=L.__wasm_call_ctors)(),pd=r._HP_GetStatistics=u=>(pd=r._HP_GetStatistics=L.HP_GetStatistics)(u),gd=r._HP_Shape_CreateSphere=(u,p,w)=>(gd=r._HP_Shape_CreateSphere=L.HP_Shape_CreateSphere)(u,p,w),md=r._HP_Shape_CreateCapsule=(u,p,w,M)=>(md=r._HP_Shape_CreateCapsule=L.HP_Shape_CreateCapsule)(u,p,w,M),vd=r._HP_Shape_CreateCylinder=(u,p,w,M)=>(vd=r._HP_Shape_CreateCylinder=L.HP_Shape_CreateCylinder)(u,p,w,M),yd=r._HP_Shape_CreateBox=(u,p,w,M)=>(yd=r._HP_Shape_CreateBox=L.HP_Shape_CreateBox)(u,p,w,M),xd=r._HP_Shape_CreateConvexHull=(u,p,w)=>(xd=r._HP_Shape_CreateConvexHull=L.HP_Shape_CreateConvexHull)(u,p,w),Td=r._HP_Shape_CreateMesh=(u,p,w,M,z)=>(Td=r._HP_Shape_CreateMesh=L.HP_Shape_CreateMesh)(u,p,w,M,z),bd=r._HP_Shape_CreateHeightField=(u,p,w,M,z)=>(bd=r._HP_Shape_CreateHeightField=L.HP_Shape_CreateHeightField)(u,p,w,M,z),wd=r._HP_Shape_CreateContainer=u=>(wd=r._HP_Shape_CreateContainer=L.HP_Shape_CreateContainer)(u),Rd=r._HP_Shape_Release=u=>(Rd=r._HP_Shape_Release=L.HP_Shape_Release)(u),Ed=r._HP_Shape_GetType=(u,p)=>(Ed=r._HP_Shape_GetType=L.HP_Shape_GetType)(u,p),Ad=r._HP_Shape_AddChild=(u,p,w)=>(Ad=r._HP_Shape_AddChild=L.HP_Shape_AddChild)(u,p,w),Sd=r._HP_Shape_RemoveChild=(u,p)=>(Sd=r._HP_Shape_RemoveChild=L.HP_Shape_RemoveChild)(u,p),Cd=r._HP_Shape_GetNumChildren=(u,p)=>(Cd=r._HP_Shape_GetNumChildren=L.HP_Shape_GetNumChildren)(u,p),Pd=r._HP_Shape_GetChildShape=(u,p,w)=>(Pd=r._HP_Shape_GetChildShape=L.HP_Shape_GetChildShape)(u,p,w),Fd=r._HP_Shape_SetChildQSTransform=(u,p,w)=>(Fd=r._HP_Shape_SetChildQSTransform=L.HP_Shape_SetChildQSTransform)(u,p,w),Gd=r._HP_Shape_GetChildQSTransform=(u,p,w)=>(Gd=r._HP_Shape_GetChildQSTransform=L.HP_Shape_GetChildQSTransform)(u,p,w),Md=r._HP_Shape_SetFilterInfo=(u,p)=>(Md=r._HP_Shape_SetFilterInfo=L.HP_Shape_SetFilterInfo)(u,p),Dd=r._HP_Shape_GetFilterInfo=(u,p)=>(Dd=r._HP_Shape_GetFilterInfo=L.HP_Shape_GetFilterInfo)(u,p),Id=r._HP_Shape_SetMaterial=(u,p)=>(Id=r._HP_Shape_SetMaterial=L.HP_Shape_SetMaterial)(u,p),Bd=r._HP_Shape_GetMaterial=(u,p)=>(Bd=r._HP_Shape_GetMaterial=L.HP_Shape_GetMaterial)(u,p),Ld=r._HP_Shape_SetDensity=(u,p)=>(Ld=r._HP_Shape_SetDensity=L.HP_Shape_SetDensity)(u,p),Od=r._HP_Shape_GetDensity=(u,p)=>(Od=r._HP_Shape_GetDensity=L.HP_Shape_GetDensity)(u,p),Ud=r._HP_Shape_GetBoundingBox=(u,p,w)=>(Ud=r._HP_Shape_GetBoundingBox=L.HP_Shape_GetBoundingBox)(u,p,w),zd=r._HP_Shape_CastRay=(u,p,w,M,z)=>(zd=r._HP_Shape_CastRay=L.HP_Shape_CastRay)(u,p,w,M,z),kd=r._HP_Shape_BuildMassProperties=(u,p)=>(kd=r._HP_Shape_BuildMassProperties=L.HP_Shape_BuildMassProperties)(u,p),Nd=r._HP_ShapePathIterator_GetNext=(u,p,w)=>(Nd=r._HP_ShapePathIterator_GetNext=L.HP_ShapePathIterator_GetNext)(u,p,w),Hd=r._HP_Shape_SetTrigger=(u,p)=>(Hd=r._HP_Shape_SetTrigger=L.HP_Shape_SetTrigger)(u,p),Wd=r._HP_Shape_CreateDebugDisplayGeometry=(u,p)=>(Wd=r._HP_Shape_CreateDebugDisplayGeometry=L.HP_Shape_CreateDebugDisplayGeometry)(u,p),Vd=r._HP_DebugGeometry_GetInfo=(u,p)=>(Vd=r._HP_DebugGeometry_GetInfo=L.HP_DebugGeometry_GetInfo)(u,p),Xd=r._HP_DebugGeometry_Release=u=>(Xd=r._HP_DebugGeometry_Release=L.HP_DebugGeometry_Release)(u),Kd=r._HP_Body_Create=u=>(Kd=r._HP_Body_Create=L.HP_Body_Create)(u),qd=r._HP_Body_Release=u=>(qd=r._HP_Body_Release=L.HP_Body_Release)(u),Yd=r._HP_Body_SetShape=(u,p)=>(Yd=r._HP_Body_SetShape=L.HP_Body_SetShape)(u,p),jd=r._HP_Body_GetShape=(u,p)=>(jd=r._HP_Body_GetShape=L.HP_Body_GetShape)(u,p),Zd=r._HP_Body_SetMotionType=(u,p)=>(Zd=r._HP_Body_SetMotionType=L.HP_Body_SetMotionType)(u,p),Qd=r._HP_Body_GetMotionType=(u,p)=>(Qd=r._HP_Body_GetMotionType=L.HP_Body_GetMotionType)(u,p),$d=r._HP_Body_SetEventMask=(u,p)=>($d=r._HP_Body_SetEventMask=L.HP_Body_SetEventMask)(u,p),Jd=r._HP_Body_GetEventMask=(u,p)=>(Jd=r._HP_Body_GetEventMask=L.HP_Body_GetEventMask)(u,p),ep=r._HP_Body_SetMassProperties=(u,p)=>(ep=r._HP_Body_SetMassProperties=L.HP_Body_SetMassProperties)(u,p),tp=r._HP_Body_GetMassProperties=(u,p)=>(tp=r._HP_Body_GetMassProperties=L.HP_Body_GetMassProperties)(u,p),rp=r._HP_Body_SetLinearDamping=(u,p)=>(rp=r._HP_Body_SetLinearDamping=L.HP_Body_SetLinearDamping)(u,p),np=r._HP_Body_GetLinearDamping=(u,p)=>(np=r._HP_Body_GetLinearDamping=L.HP_Body_GetLinearDamping)(u,p),ap=r._HP_Body_SetAngularDamping=(u,p)=>(ap=r._HP_Body_SetAngularDamping=L.HP_Body_SetAngularDamping)(u,p),ip=r._HP_Body_GetAngularDamping=(u,p)=>(ip=r._HP_Body_GetAngularDamping=L.HP_Body_GetAngularDamping)(u,p),sp=r._HP_Body_SetGravityFactor=(u,p)=>(sp=r._HP_Body_SetGravityFactor=L.HP_Body_SetGravityFactor)(u,p),op=r._HP_Body_GetGravityFactor=(u,p)=>(op=r._HP_Body_GetGravityFactor=L.HP_Body_GetGravityFactor)(u,p),lp=r._HP_Body_GetWorld=(u,p)=>(lp=r._HP_Body_GetWorld=L.HP_Body_GetWorld)(u,p),cp=r._HP_Body_SetPosition=(u,p)=>(cp=r._HP_Body_SetPosition=L.HP_Body_SetPosition)(u,p),hp=r._HP_Body_GetPosition=(u,p)=>(hp=r._HP_Body_GetPosition=L.HP_Body_GetPosition)(u,p),fp=r._HP_Body_SetOrientation=(u,p)=>(fp=r._HP_Body_SetOrientation=L.HP_Body_SetOrientation)(u,p),up=r._HP_Body_GetOrientation=(u,p)=>(up=r._HP_Body_GetOrientation=L.HP_Body_GetOrientation)(u,p),_p=r._HP_Body_SetQTransform=(u,p)=>(_p=r._HP_Body_SetQTransform=L.HP_Body_SetQTransform)(u,p),dp=r._HP_Body_GetWorldTransformOffset=(u,p)=>(dp=r._HP_Body_GetWorldTransformOffset=L.HP_Body_GetWorldTransformOffset)(u,p),pp=r._HP_Body_GetQTransform=(u,p)=>(pp=r._HP_Body_GetQTransform=L.HP_Body_GetQTransform)(u,p),gp=r._HP_Body_SetLinearVelocity=(u,p)=>(gp=r._HP_Body_SetLinearVelocity=L.HP_Body_SetLinearVelocity)(u,p),mp=r._HP_Body_GetLinearVelocity=(u,p)=>(mp=r._HP_Body_GetLinearVelocity=L.HP_Body_GetLinearVelocity)(u,p),vp=r._HP_Body_SetAngularVelocity=(u,p)=>(vp=r._HP_Body_SetAngularVelocity=L.HP_Body_SetAngularVelocity)(u,p),yp=r._HP_Body_GetAngularVelocity=(u,p)=>(yp=r._HP_Body_GetAngularVelocity=L.HP_Body_GetAngularVelocity)(u,p),xp=r._HP_Body_ApplyImpulse=(u,p,w)=>(xp=r._HP_Body_ApplyImpulse=L.HP_Body_ApplyImpulse)(u,p,w),Tp=r._HP_Body_ApplyAngularImpulse=(u,p)=>(Tp=r._HP_Body_ApplyAngularImpulse=L.HP_Body_ApplyAngularImpulse)(u,p),bp=r._HP_Body_SetTargetQTransform=(u,p)=>(bp=r._HP_Body_SetTargetQTransform=L.HP_Body_SetTargetQTransform)(u,p),wp=r._HP_Body_SetActivationState=(u,p)=>(wp=r._HP_Body_SetActivationState=L.HP_Body_SetActivationState)(u,p),Rp=r._HP_Body_GetActivationState=(u,p)=>(Rp=r._HP_Body_GetActivationState=L.HP_Body_GetActivationState)(u,p),Ep=r._HP_Body_SetActivationControl=(u,p)=>(Ep=r._HP_Body_SetActivationControl=L.HP_Body_SetActivationControl)(u,p),Ap=r._HP_Body_SetActivationPriority=(u,p)=>(Ap=r._HP_Body_SetActivationPriority=L.HP_Body_SetActivationPriority)(u,p),Sp=r._HP_Constraint_Create=u=>(Sp=r._HP_Constraint_Create=L.HP_Constraint_Create)(u),Cp=r._HP_Constraint_Release=u=>(Cp=r._HP_Constraint_Release=L.HP_Constraint_Release)(u),Pp=r._HP_Constraint_SetParentBody=(u,p)=>(Pp=r._HP_Constraint_SetParentBody=L.HP_Constraint_SetParentBody)(u,p),Fp=r._HP_Constraint_GetParentBody=(u,p)=>(Fp=r._HP_Constraint_GetParentBody=L.HP_Constraint_GetParentBody)(u,p),Gp=r._HP_Constraint_SetChildBody=(u,p)=>(Gp=r._HP_Constraint_SetChildBody=L.HP_Constraint_SetChildBody)(u,p),Mp=r._HP_Constraint_GetChildBody=(u,p)=>(Mp=r._HP_Constraint_GetChildBody=L.HP_Constraint_GetChildBody)(u,p),Dp=r._HP_Constraint_SetAnchorInParent=(u,p,w,M)=>(Dp=r._HP_Constraint_SetAnchorInParent=L.HP_Constraint_SetAnchorInParent)(u,p,w,M),Ip=r._HP_Constraint_SetAnchorInChild=(u,p,w,M)=>(Ip=r._HP_Constraint_SetAnchorInChild=L.HP_Constraint_SetAnchorInChild)(u,p,w,M),Bp=r._HP_Constraint_SetCollisionsEnabled=(u,p)=>(Bp=r._HP_Constraint_SetCollisionsEnabled=L.HP_Constraint_SetCollisionsEnabled)(u,p),Lp=r._HP_Constraint_GetCollisionsEnabled=(u,p)=>(Lp=r._HP_Constraint_GetCollisionsEnabled=L.HP_Constraint_GetCollisionsEnabled)(u,p),Op=r._HP_Constraint_GetAppliedImpulses=(u,p,w)=>(Op=r._HP_Constraint_GetAppliedImpulses=L.HP_Constraint_GetAppliedImpulses)(u,p,w),Up=r._HP_Constraint_SetEnabled=(u,p)=>(Up=r._HP_Constraint_SetEnabled=L.HP_Constraint_SetEnabled)(u,p),zp=r._HP_Constraint_GetEnabled=(u,p)=>(zp=r._HP_Constraint_GetEnabled=L.HP_Constraint_GetEnabled)(u,p),kp=r._HP_Constraint_SetAxisMinLimit=(u,p,w)=>(kp=r._HP_Constraint_SetAxisMinLimit=L.HP_Constraint_SetAxisMinLimit)(u,p,w),Np=r._HP_Constraint_GetAxisMinLimit=(u,p,w)=>(Np=r._HP_Constraint_GetAxisMinLimit=L.HP_Constraint_GetAxisMinLimit)(u,p,w),Hp=r._HP_Constraint_SetAxisMaxLimit=(u,p,w)=>(Hp=r._HP_Constraint_SetAxisMaxLimit=L.HP_Constraint_SetAxisMaxLimit)(u,p,w),Wp=r._HP_Constraint_GetAxisMaxLimit=(u,p,w)=>(Wp=r._HP_Constraint_GetAxisMaxLimit=L.HP_Constraint_GetAxisMaxLimit)(u,p,w),Vp=r._HP_Constraint_GetAxisMode=(u,p,w)=>(Vp=r._HP_Constraint_GetAxisMode=L.HP_Constraint_GetAxisMode)(u,p,w),Xp=r._HP_Constraint_SetAxisMode=(u,p,w)=>(Xp=r._HP_Constraint_SetAxisMode=L.HP_Constraint_SetAxisMode)(u,p,w),Kp=r._HP_Constraint_SetAxisFriction=(u,p,w)=>(Kp=r._HP_Constraint_SetAxisFriction=L.HP_Constraint_SetAxisFriction)(u,p,w),qp=r._HP_Constraint_GetAxisFriction=(u,p,w)=>(qp=r._HP_Constraint_GetAxisFriction=L.HP_Constraint_GetAxisFriction)(u,p,w),Yp=r._HP_Constraint_SetAxisMotorType=(u,p,w)=>(Yp=r._HP_Constraint_SetAxisMotorType=L.HP_Constraint_SetAxisMotorType)(u,p,w),jp=r._HP_Constraint_GetAxisMotorType=(u,p,w)=>(jp=r._HP_Constraint_GetAxisMotorType=L.HP_Constraint_GetAxisMotorType)(u,p,w),Zp=r._HP_Constraint_SetAxisMotorPositionTarget=(u,p,w)=>(Zp=r._HP_Constraint_SetAxisMotorPositionTarget=L.HP_Constraint_SetAxisMotorPositionTarget)(u,p,w),Qp=r._HP_Constraint_GetAxisMotorPositionTarget=(u,p,w)=>(Qp=r._HP_Constraint_GetAxisMotorPositionTarget=L.HP_Constraint_GetAxisMotorPositionTarget)(u,p,w),$p=r._HP_Constraint_SetAxisMotorVelocityTarget=(u,p,w)=>($p=r._HP_Constraint_SetAxisMotorVelocityTarget=L.HP_Constraint_SetAxisMotorVelocityTarget)(u,p,w),Jp=r._HP_Constraint_GetAxisMotorVelocityTarget=(u,p,w)=>(Jp=r._HP_Constraint_GetAxisMotorVelocityTarget=L.HP_Constraint_GetAxisMotorVelocityTarget)(u,p,w),eg=r._HP_Constraint_SetAxisMotorMaxForce=(u,p,w)=>(eg=r._HP_Constraint_SetAxisMotorMaxForce=L.HP_Constraint_SetAxisMotorMaxForce)(u,p,w),tg=r._HP_Constraint_GetAxisMotorMaxForce=(u,p,w)=>(tg=r._HP_Constraint_GetAxisMotorMaxForce=L.HP_Constraint_GetAxisMotorMaxForce)(u,p,w),rg=r._HP_Constraint_SetAxisMotorStiffness=(u,p,w)=>(rg=r._HP_Constraint_SetAxisMotorStiffness=L.HP_Constraint_SetAxisMotorStiffness)(u,p,w),ng=r._HP_Constraint_GetAxisMotorStiffness=(u,p,w)=>(ng=r._HP_Constraint_GetAxisMotorStiffness=L.HP_Constraint_GetAxisMotorStiffness)(u,p,w),ag=r._HP_Constraint_SetAxisMotorDamping=(u,p,w)=>(ag=r._HP_Constraint_SetAxisMotorDamping=L.HP_Constraint_SetAxisMotorDamping)(u,p,w),ig=r._HP_Constraint_GetAxisMotorDamping=(u,p,w)=>(ig=r._HP_Constraint_GetAxisMotorDamping=L.HP_Constraint_GetAxisMotorDamping)(u,p,w),sg=r._HP_Constraint_SetAxisStiffness=(u,p,w)=>(sg=r._HP_Constraint_SetAxisStiffness=L.HP_Constraint_SetAxisStiffness)(u,p,w),og=r._HP_Constraint_SetAxisDamping=(u,p,w)=>(og=r._HP_Constraint_SetAxisDamping=L.HP_Constraint_SetAxisDamping)(u,p,w),lg=r._HP_Constraint_SetAxisMotorTarget=(u,p,w)=>(lg=r._HP_Constraint_SetAxisMotorTarget=L.HP_Constraint_SetAxisMotorTarget)(u,p,w),cg=r._HP_Constraint_GetAxisMotorTarget=(u,p,w)=>(cg=r._HP_Constraint_GetAxisMotorTarget=L.HP_Constraint_GetAxisMotorTarget)(u,p,w),hg=r._HP_World_Create=u=>(hg=r._HP_World_Create=L.HP_World_Create)(u),fg=r._HP_World_Release=u=>(fg=r._HP_World_Release=L.HP_World_Release)(u),ug=r._HP_World_GetBodyBuffer=(u,p)=>(ug=r._HP_World_GetBodyBuffer=L.HP_World_GetBodyBuffer)(u,p),_g=r._HP_World_SetGravity=(u,p)=>(_g=r._HP_World_SetGravity=L.HP_World_SetGravity)(u,p),dg=r._HP_World_GetGravity=(u,p)=>(dg=r._HP_World_GetGravity=L.HP_World_GetGravity)(u,p),pg=r._HP_World_AddBody=(u,p,w)=>(pg=r._HP_World_AddBody=L.HP_World_AddBody)(u,p,w),gg=r._HP_World_RemoveBody=(u,p)=>(gg=r._HP_World_RemoveBody=L.HP_World_RemoveBody)(u,p),mg=r._HP_World_GetNumBodies=(u,p)=>(mg=r._HP_World_GetNumBodies=L.HP_World_GetNumBodies)(u,p),vg=r._HP_World_CastRayWithCollector=(u,p,w)=>(vg=r._HP_World_CastRayWithCollector=L.HP_World_CastRayWithCollector)(u,p,w),yg=r._HP_World_PointProximityWithCollector=(u,p,w)=>(yg=r._HP_World_PointProximityWithCollector=L.HP_World_PointProximityWithCollector)(u,p,w),xg=r._HP_World_ShapeProximityWithCollector=(u,p,w)=>(xg=r._HP_World_ShapeProximityWithCollector=L.HP_World_ShapeProximityWithCollector)(u,p,w),Tg=r._HP_World_ShapeCastWithCollector=(u,p,w)=>(Tg=r._HP_World_ShapeCastWithCollector=L.HP_World_ShapeCastWithCollector)(u,p,w),bg=r._HP_World_Step=(u,p)=>(bg=r._HP_World_Step=L.HP_World_Step)(u,p),wg=r._HP_World_SetIdealStepTime=(u,p)=>(wg=r._HP_World_SetIdealStepTime=L.HP_World_SetIdealStepTime)(u,p),Rg=r._HP_World_SetSpeedLimit=(u,p,w)=>(Rg=r._HP_World_SetSpeedLimit=L.HP_World_SetSpeedLimit)(u,p,w),Eg=r._HP_World_GetSpeedLimit=(u,p,w)=>(Eg=r._HP_World_GetSpeedLimit=L.HP_World_GetSpeedLimit)(u,p,w),Ag=r._HP_World_GetNextCollisionEvent=(u,p)=>(Ag=r._HP_World_GetNextCollisionEvent=L.HP_World_GetNextCollisionEvent)(u,p),Sg=r._HP_World_GetNextTriggerEvent=(u,p)=>(Sg=r._HP_World_GetNextTriggerEvent=L.HP_World_GetNextTriggerEvent)(u,p),Cg=r._HP_QueryCollector_Create=(u,p)=>(Cg=r._HP_QueryCollector_Create=L.HP_QueryCollector_Create)(u,p),Pg=r._HP_QueryCollector_Release=u=>(Pg=r._HP_QueryCollector_Release=L.HP_QueryCollector_Release)(u),Fg=r._HP_QueryCollector_GetNumHits=(u,p)=>(Fg=r._HP_QueryCollector_GetNumHits=L.HP_QueryCollector_GetNumHits)(u,p),Gg=r._HP_QueryCollector_GetCastRayResult=(u,p,w)=>(Gg=r._HP_QueryCollector_GetCastRayResult=L.HP_QueryCollector_GetCastRayResult)(u,p,w),Mg=r._HP_QueryCollector_GetPointProximityResult=(u,p,w)=>(Mg=r._HP_QueryCollector_GetPointProximityResult=L.HP_QueryCollector_GetPointProximityResult)(u,p,w),Dg=r._HP_QueryCollector_GetShapeProximityResult=(u,p,w)=>(Dg=r._HP_QueryCollector_GetShapeProximityResult=L.HP_QueryCollector_GetShapeProximityResult)(u,p,w),Ig=r._HP_QueryCollector_GetShapeCastResult=(u,p,w)=>(Ig=r._HP_QueryCollector_GetShapeCastResult=L.HP_QueryCollector_GetShapeCastResult)(u,p,w),Mo=r._main=(u,p)=>(Mo=r._main=L.main)(u,p),di=u=>(di=L.malloc)(u),ar=u=>(ar=L.free)(u),Bg=r._HP_Debug_StartRecordingStats=u=>(Bg=r._HP_Debug_StartRecordingStats=L.HP_Debug_StartRecordingStats)(u),Lg=r._HP_Debug_StopRecordingStats=(u,p)=>(Lg=r._HP_Debug_StopRecordingStats=L.HP_Debug_StopRecordingStats)(u,p),Do=u=>(Do=L.__getTypeName)(u),Og=u=>(Og=L.htons)(u),Ug=u=>(Ug=L.ntohs)(u),zg=u=>(zg=L.htonl)(u),kg=u=>(kg=L._emscripten_stack_restore)(u),Ng=u=>(Ng=L._emscripten_stack_alloc)(u),Hg=()=>(Hg=L.emscripten_stack_get_current)(),Hn,Io;U=function u(){Hn||Bo(),Hn||(U=u)};function Wg(){var u=Mo,p=0,w=0;try{var M=u(p,w);return ud(M,!0),M}catch(z){return _d(z)}}function Bo(){if(fe>0||!Io&&(Io=1,st(),fe>0))return;function u(){Hn||(Hn=1,r.calledRun=1,!x&&(Be(),D(),a(r),r.onRuntimeInitialized?.(),Lo&&Wg(),Z()))}r.setStatus?(r.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>r.setStatus(""),1),u()},1)):u()}if(r.preInit)for(typeof r.preInit=="function"&&(r.preInit=[r.preInit]);r.preInit.length>0;)r.preInit.pop()();var Lo=!0;return r.noInitialRun&&(Lo=!1),Bo(),t=s,t})})(),Xo=nm;var pt=(n,e)=>[n[e],n[e+1],n[e+2]],Hr=(n,e)=>[...pt(n,e),n[e+3]];function Ko([n,e,t,r]){return[-n,-e,-t,r]}function Ti(n,e){let[t,r,a,i]=n,[s,o,l,c]=e;return[i*s+t*c+r*l-a*o,i*o+r*c+a*s-t*l,i*l+a*c+t*o-r*s,i*c-t*s-r*o-a*l]}function qn(n,e){return Ti(Ti(n,[e[0],e[1],e[2],0]),Ko(n)).slice(0,3)}var Yn=n=>{let e=Math.hypot(...n)||1;return n.map(t=>t/e)},xi=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]];function am(n,e){let t=Yn(n),r=Yn(xi(n,e));Math.hypot(...r)<.1&&(r=Yn(xi(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0])));let a=Yn(xi(r,t));return[t,a,r]}function qo(n){let e=new Map,t=new Map,r=new Map,a=[],i=0,s=(l,c,h)=>{h.joint&&n.unlink(h.joint),n.remove(h),l.delete(c)};function o(l){for(let[c,h]of l)h.stamp!==i&&s(l,c,h)}return{name:n.name,clear(){for(let l of t.values())l.joint&&(n.unlink(l.joint),l.joint=null);for(let l of[t,e])for(let[c,h]of l)s(l,c,h);r.clear()},simulate(l){let c=l[0],h=l[1],f=l[2];i++;let _=3;for(let m=0;m<h;m++,_+=11){let v=l[_],T=e.get(v);if(!T)T=n.box(pt(l,_+1),Hr(l,_+4),pt(l,_+8)),T.pose=l.slice(_+1,_+8),e.set(v,T);else for(let b=0;b<7;b++)if(Math.abs(l[_+1+b]-T.pose[b])>1e-5){T.pose.set(l.subarray(_+1,_+8)),n.move(T,pt(l,_+1),Hr(l,_+4));break}T.stamp=i}o(e);let g=new Set;for(let m=_;m<l.length;m+=49)g.add(l[m+2]);for(let m of r.keys())g.has(m)||r.delete(m);for(let m of g)if(!r.has(m)){let v=0;for(;[...r.values()].includes(v);)v++;if(v>5)throw new Error("Doll budget");r.set(m,v)}for(let m=_;m<l.length;m+=49){let v=t.get(l[m]);v&&v.epoch===l[m+1]&&(v.stamp=i)}for(let m of t.values())m.stamp!==i&&m.joint&&(n.unlink(m.joint),m.joint=null);o(t),a.length=0;for(let m=0;m<f;m++,_+=49){let v=l[_],T=l[_+1],b=r.get(l[_+2]),C=l[_+3],A=t.get(v);if(!A){let x=1<<b*2,R=x<<1,E=C===0?x:R,G=65535&~(x|R)|(C===0?R:l[_+48]?x:0),I=[];for(let F of[23,27])l[_+F+3]>0&&I.push([pt(l,_+F),l[_+F+3]]);A=n.body(pt(l,_+4),Hr(l,_+7),l[_+17],l[_+21],l[_+22],I,E,G),A.epoch=T,A.start=Hr(l,_+7),A.stamp=i,t.set(v,A),l[_+31]&&a.push([A,_])}A.i=_,n.speed(A,pt(l,_+11),pt(l,_+14),l[_+18],l[_+19],l[_+20])}for(let[m,v]of a){let T=t.get(l[v+31]);if(!T)throw new Error("Unattached link");let b=Ti(Ko(T.start),m.start),[C,A]=am(pt(l,v+38),pt(l,v+41));m.joint=n.join(T,m,pt(l,v+35),pt(l,v+32),qn(b,C),qn(b,A),C,A,[l[v+44],l[v+45],-l[v+46],l[v+46],-l[v+47],l[v+47]].map(x=>x*Math.PI/180))}n.step(c);for(let m of t.values())n.pull(m,l,m.i+4);let d=window.g911;if(d.profiling){let m=0,v=0,T=999,b=-999;for(let C of t.values()){let A=C.i;if(l[A+3]===0&&(T=Math.min(T,l[A+5]),b=Math.max(b,l[A+5])),v=Math.max(v,Math.hypot(...pt(l,A+11))),l[A+31]){let x=t.get(l[A+31]).i,R=qn(Hr(l,A+7),pt(l,A+32)),E=qn(Hr(l,x+7),pt(l,A+35));m=Math.max(m,Math.hypot(...R.map((G,I)=>G+l[A+4+I]-E[I]-l[x+4+I])))}}d.profiling.push([f,T,b,v,m])}d.simulated=i,d.links=t.size,d.maxLinks=Math.max(d.maxLinks||0,f),d.colliders=e.size}}}var bi=[0,0,0],wi=[0,0,0,1],Yo=[1,1,1];async function jo(){let n=await Xo({locateFile:o=>new URL("HavokPhysics.wasm",document.baseURI).href}),e=n.HP_World_Create()[1],t=n.ConstraintAxis,r=n.ConstraintAxisLimitMode,a=n.MaterialCombine.ARITHMETIC_MEAN;n.HP_World_SetGravity(e,[0,-9.81,0]),n.HP_World_SetIdealStepTime(e,1/60);function i(o,l,c){return n.HP_Shape_SetFilterInfo(o,[l,c]),n.HP_Shape_SetMaterial(o,[.65,.65,.015,a,a]),o}function s(o,l,c,h,f=[]){let _=n.HP_Body_Create()[1];if(n.HP_Body_SetShape(_,o),n.HP_Body_SetMotionType(_,l?n.MotionType.DYNAMIC:n.MotionType.STATIC),l){let g=n.HP_Shape_BuildMassProperties(o)[1],d=l/Math.max(1e-6,g[1]);g[1]=l,g[2]=g[2].map(m=>Math.max(2e-4,m*d)),n.HP_Body_SetMassProperties(_,g)}return n.HP_Body_SetQTransform(_,[c,h]),n.HP_World_AddBody(e,_,!1),{rb:_,shape:o,children:f}}return qo({name:"Havok 1.3.14",box(o,l,c){let h=i(n.HP_Shape_CreateBox(bi,wi,c)[1],32768,65535);return s(h,0,o,l)},move({rb:o},l,c){n.HP_Body_SetQTransform(o,[l,c])},body(o,l,c,h,f,_,g,d){let m=Math.max(5e-4,(h-2*f)/2),v=i(n.HP_Shape_CreateCapsule([0,-m,0],[0,m,0],f)[1],g,d);if(!_.length)return s(v,c,o,l);let T=[v],b=n.HP_Shape_CreateContainer()[1];n.HP_Shape_AddChild(b,v,[bi,wi,Yo]);for(let[C,A]of _){let x=i(n.HP_Shape_CreateSphere(bi,A)[1],g,d);T.push(x),n.HP_Shape_AddChild(b,x,[C,wi,Yo])}return n.HP_Shape_SetFilterInfo(b,[g,d]),s(b,c,o,l,T)},speed({rb:o},l,c,h,f,_){n.HP_Body_SetLinearDamping(o,h),n.HP_Body_SetAngularDamping(o,f),n.HP_Body_SetLinearVelocity(o,l),n.HP_Body_SetAngularVelocity(o,c)},join(o,l,c,h,f,_,g,d,m){let v=n.HP_Constraint_Create()[1];n.HP_Constraint_SetParentBody(v,o.rb),n.HP_Constraint_SetChildBody(v,l.rb),n.HP_Constraint_SetAnchorInParent(v,c,f,_),n.HP_Constraint_SetAnchorInChild(v,h,g,d);for(let T of[t.LINEAR_X,t.LINEAR_Y,t.LINEAR_Z])n.HP_Constraint_SetAxisMode(v,T,r.LOCKED);return[t.ANGULAR_X,t.ANGULAR_Y,t.ANGULAR_Z].forEach((T,b)=>{let C=m[2*b],A=m[2*b+1];A-C<1e-6?n.HP_Constraint_SetAxisMode(v,T,r.LOCKED):(n.HP_Constraint_SetAxisMode(v,T,r.LIMITED),n.HP_Constraint_SetAxisMinLimit(v,T,C),n.HP_Constraint_SetAxisMaxLimit(v,T,A))}),n.HP_Constraint_SetCollisionsEnabled(v,!1),n.HP_Constraint_SetEnabled(v,!0),v},step(o){n.HP_World_Step(e,o)},pull({rb:o},l,c){let h=n.HP_Body_GetQTransform(o)[1];l.set(h[0],c),l.set(h[1],c+3),l.set(n.HP_Body_GetLinearVelocity(o)[1],c+7),l.set(n.HP_Body_GetAngularVelocity(o)[1],c+10)},unlink(o){n.HP_Constraint_SetEnabled(o,!1),n.HP_Constraint_Release(o)},remove({rb:o,shape:l,children:c}){n.HP_World_RemoveBody(e,o),n.HP_Body_Release(o),n.HP_Shape_Release(l);for(let h of c)n.HP_Shape_Release(h)}})}mt();var Ml=!1;function Dl(){Ml||(Ml=!0,j.prototype.setAlphaEquation=function(n,e=0){if(this._alphaEquation[e]!==n){switch(n){case 0:this._alphaState.setAlphaEquationParameters(32774,32774,e);break;case 1:this._alphaState.setAlphaEquationParameters(32778,32778,e);break;case 2:this._alphaState.setAlphaEquationParameters(32779,32779,e);break;case 3:this._alphaState.setAlphaEquationParameters(32776,32776,e);break;case 4:this._alphaState.setAlphaEquationParameters(32775,32775,e);break;case 5:this._alphaState.setAlphaEquationParameters(32775,32774,e);break}this._alphaEquation[e]=n}})}Dl();zt();Rr();vt();mn();var xa=class{constructor(e=30){this._enabled=!0,this._rollingFrameTime=new ji(e)}sampleFrame(e=Gt.Now){if(this._enabled){if(this._lastFrameTimeMs!=null){let t=e-this._lastFrameTimeMs;this._rollingFrameTime.add(t)}this._lastFrameTimeMs=e}}get averageFrameTime(){return this._rollingFrameTime.average}get averageFrameTimeVariance(){return this._rollingFrameTime.variance}get instantaneousFrameTime(){return this._rollingFrameTime.history(0)}get averageFPS(){return 1e3/this._rollingFrameTime.average}get instantaneousFPS(){let e=this._rollingFrameTime.history(0);return e===0?0:1e3/e}get isSaturated(){return this._rollingFrameTime.isSaturated()}enable(){this._enabled=!0}disable(){this._enabled=!1,this._lastFrameTimeMs=null}get isEnabled(){return this._enabled}reset(){this._lastFrameTimeMs=null,this._rollingFrameTime.reset()}},ji=class{constructor(e){this._samples=new Array(e),this.reset()}add(e){let t;if(this.isSaturated()){let r=this._samples[this._pos];t=r-this.average,this.average-=t/(this._sampleCount-1),this._m2-=t*(r-this.average)}else this._sampleCount++;t=e-this.average,this.average+=t/this._sampleCount,this._m2+=t*(e-this.average),this.variance=this._m2/(this._sampleCount-1),this._samples[this._pos]=e,this._pos++,this._pos%=this._samples.length}history(e){if(e>=this._sampleCount||e>=this._samples.length)return 0;let t=this._wrapPosition(this._pos-1);return this._samples[this._wrapPosition(t-e)]}isSaturated(){return this._sampleCount>=this._samples.length}reset(){this.average=0,this.variance=0,this._sampleCount=0,this._pos=0,this._m2=0}_wrapPosition(e){let t=this._samples.length;return(e%t+t)%t}};ya();Ze();Xi();mt();xr();Rr();function Pm(n){!n||!n.setAttribute||(n.setAttribute("touch-action","none"),n.style.touchAction="none",n.style.webkitTapHighlightColor="transparent")}function Nl(n,e,t){n._onCanvasFocus=()=>{n.onCanvasFocusObservable.notifyObservers(n)},n._onCanvasBlur=()=>{n.onCanvasBlurObservable.notifyObservers(n)},n._onCanvasContextMenu=a=>{n.disableContextMenu&&a.preventDefault()},e.addEventListener("focus",n._onCanvasFocus),e.addEventListener("blur",n._onCanvasBlur),e.addEventListener("contextmenu",n._onCanvasContextMenu),n._onBlur=()=>{n.disablePerformanceMonitorInBackground&&n.performanceMonitor.disable(),n._windowIsBackground=!0},n._onFocus=()=>{n.disablePerformanceMonitorInBackground&&n.performanceMonitor.enable(),n._windowIsBackground=!1},n._onCanvasPointerOut=a=>{document.elementFromPoint(a.clientX,a.clientY)!==e&&n.onCanvasPointerOutObservable.notifyObservers(a)};let r=n.getHostWindow();r&&typeof r.addEventListener=="function"&&(r.addEventListener("blur",n._onBlur),r.addEventListener("focus",n._onFocus)),e.addEventListener("pointerout",n._onCanvasPointerOut),t.doNotHandleTouchAction||Pm(e),!j.audioEngine&&t.audioEngine&&j.AudioEngineFactory&&(j.audioEngine=j.AudioEngineFactory(n.getRenderingCanvas(),n.getAudioContext(),n.getAudioDestination())),sr()&&(n._onFullscreenChange=()=>{n.isFullscreen=!!document.fullscreenElement,n.isFullscreen&&n._pointerLockRequested&&e&&Zi(e)},document.addEventListener("fullscreenchange",n._onFullscreenChange,!1),document.addEventListener("webkitfullscreenchange",n._onFullscreenChange,!1),n._onPointerLockChange=()=>{n.isPointerLock=document.pointerLockElement===e},document.addEventListener("pointerlockchange",n._onPointerLockChange,!1),document.addEventListener("webkitpointerlockchange",n._onPointerLockChange,!1)),n.enableOfflineSupport=j.OfflineProviderFactory!==void 0,n._deterministicLockstep=!!t.deterministicLockstep,n._lockstepMaxSteps=t.lockstepMaxSteps||0,n._timeStep=t.timeStep||1/60}function Hl(n,e){Re.Instances.length===1&&j.audioEngine&&(j.audioEngine.dispose(),j.audioEngine=null);let t=n.getHostWindow();t&&typeof t.removeEventListener=="function"&&(t.removeEventListener("blur",n._onBlur),t.removeEventListener("focus",n._onFocus)),e&&(e.removeEventListener("focus",n._onCanvasFocus),e.removeEventListener("blur",n._onCanvasBlur),e.removeEventListener("pointerout",n._onCanvasPointerOut),e.removeEventListener("contextmenu",n._onCanvasContextMenu)),sr()&&(document.removeEventListener("fullscreenchange",n._onFullscreenChange),document.removeEventListener("mozfullscreenchange",n._onFullscreenChange),document.removeEventListener("webkitfullscreenchange",n._onFullscreenChange),document.removeEventListener("msfullscreenchange",n._onFullscreenChange),document.removeEventListener("pointerlockchange",n._onPointerLockChange),document.removeEventListener("mspointerlockchange",n._onPointerLockChange),document.removeEventListener("mozpointerlockchange",n._onPointerLockChange),document.removeEventListener("webkitpointerlockchange",n._onPointerLockChange))}function Wl(n){let e=Fm(n);if(e)return e;let t=Gm(n);return t||Mm(n)}function Fm(n){if(!sr()||!document.body)return null;let e=document.createElement("span");e.textContent="Hg",e.style.font=n;let t=document.createElement("div");t.style.display="inline-block",t.style.width="1px",t.style.height="0px",t.style.verticalAlign="bottom";let r=document.createElement("div");r.style.whiteSpace="nowrap",r.appendChild(e),r.appendChild(t),document.body.appendChild(r);let a,i;try{i=t.getBoundingClientRect().top-e.getBoundingClientRect().top,t.style.verticalAlign="baseline",a=t.getBoundingClientRect().top-e.getBoundingClientRect().top}finally{document.body.removeChild(r)}let s={ascent:a,height:i,descent:i-a};return Vl(s)?s:null}function Gm(n){let e=null;try{typeof OffscreenCanvas<"u"?e=new OffscreenCanvas(64,64):sr()&&typeof document.createElement=="function"&&(e=document.createElement("canvas"),e.width=64,e.height=64);let t=e?.getContext("2d");if(!t)return null;t.font=n;let r=t.measureText("Hg"),a=Number(r.actualBoundingBoxAscent??r.fontBoundingBoxAscent),i=Number(r.actualBoundingBoxDescent??r.fontBoundingBoxDescent),s={ascent:a,height:a+i,descent:i};return Vl(s)?s:null}catch{return null}finally{let t=e;typeof t?.dispose=="function"&&t.dispose()}}function Mm(n){let e=Math.max(1,Dm(n)),t=e*.8,r=e*.2;return{ascent:t,height:t+r,descent:r}}function Dm(n){let e=/(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(n||""));return e?Number(e[1]):16}function Vl(n){return Number.isFinite(n.ascent)&&Number.isFinite(n.height)&&Number.isFinite(n.descent)&&n.height>0}async function Xl(n,e,t){return await new Promise((r,a)=>{let i=new Image;i.onload=()=>{i.decode().then(()=>{n.createImageBitmap(i,t).then(s=>{r(s)})})},i.onerror=()=>{a(`Error loading image ${i.src}`)},i.src=e})}function Kl(n,e,t,r){let i=n.createCanvas(t,r).getContext("2d");if(!i)throw new Error("Unable to get 2d context for resizeImageBitmap");return i.drawImage(e,0,0),i.getImageData(0,0,t,r).data}function ql(n){let e=n.requestFullscreen||n.webkitRequestFullscreen;e&&e.call(n)}function Yl(){let n=document;document.exitFullscreen?document.exitFullscreen():n.webkitCancelFullScreen&&n.webkitCancelFullScreen()}function Zi(n){if(n.requestPointerLock){let e=n.requestPointerLock();e instanceof Promise?e.then(()=>{n.focus()}).catch(()=>{}):n.focus()}}function jl(){document.exitPointerLock&&document.exitPointerLock()}Zl();Br();mt();var Ql=!1;function Ta(){Ql||(Ql=!0,j.prototype.getInputElement=function(){return this._renderingCanvas},j.prototype.getRenderingCanvasClientRect=function(){return this._renderingCanvas?this._renderingCanvas.getBoundingClientRect():null},j.prototype.getInputElementClientRect=function(){return this._renderingCanvas?this.getInputElement().getBoundingClientRect():null},j.prototype.getAspectRatio=function(n,e=!1){let t=n.viewport;return this.getRenderWidth(e)*t.width/(this.getRenderHeight(e)*t.height)},j.prototype.getScreenAspectRatio=function(){return this.getRenderWidth(!0)/this.getRenderHeight(!0)},j.prototype._verifyPointerLock=function(){this._onPointerLockChange?.()})}mt();var $l=!1;function ba(){$l||($l=!0,j.prototype.getRenderPassNames=function(){return this._renderPassNames},j.prototype.getCurrentRenderPassName=function(){return this._renderPassNames[this.currentRenderPassId]},j.prototype.createRenderPassId=function(n){let e=++j._RenderPassIdCounter;return this._renderPassNames[e]=n??"NONAME",e},j.prototype.releaseRenderPassId=function(n){this._renderPassNames[n]=void 0;for(let e=0;e<this.scenes.length;++e){let t=this.scenes[e];for(let r=0;r<t.meshes.length;++r){let a=t.meshes[r];if(a._releaseRenderPassId(n),a.subMeshes)for(let i=0;i<a.subMeshes.length;++i){let s=a.subMeshes[i];s._removeDrawWrapper(n),s._indirectDrawBuffers?.delete(n)}}}this._onReleaseRenderPassObservable?.notifyObservers(n)})}var K=class n extends le{static get NpmPackage(){return j.NpmPackage}static get Version(){return j.Version}static get Instances(){return Re.Instances}static get LastCreatedEngine(){return Re.LastCreatedEngine}static get LastCreatedScene(){return Re.LastCreatedScene}static DefaultLoadingScreenFactory(e){return j.DefaultLoadingScreenFactory(e)}get _supportsHardwareTextureRescaling(){return!!n._RescalePostProcessFactory}_measureFps(){this._performanceMonitor.sampleFrame(),this._fps=this._performanceMonitor.averageFPS,this._deltaTime=this._performanceMonitor.instantaneousFrameTime||0}get performanceMonitor(){return this._performanceMonitor}constructor(e,t,r,a=!1){Ta(),ba(),super(e,t,r,a),this._performanceMonitor=new xa,this._drawCalls=new vn,e&&(this._features.supportRenderPasses=!0)}_initGLContext(){super._initGLContext(),this._rescalePostProcess=null}_sharedInit(e){super._sharedInit(e),Nl(this,e,this._creationOptions)}resizeImageBitmap(e,t,r){return Kl(this,e,t,r)}async _createImageBitmapFromSource(e,t){return await Xl(this,e,t)}switchFullscreen(e){this.isFullscreen?this.exitFullscreen():this.enterFullscreen(e)}enterFullscreen(e){this.isFullscreen||(this._pointerLockRequested=e,this._renderingCanvas&&ql(this._renderingCanvas))}exitFullscreen(){this.isFullscreen&&Yl()}setDitheringState(e){this._lazyClearPending&&this._flushLazyClear(),e?this._gl.enable(this._gl.DITHER):this._gl.disable(this._gl.DITHER)}setRasterizerState(e){this._rasterizerDiscard=!e,e?this._gl.disable(this._gl.RASTERIZER_DISCARD):this._gl.enable(this._gl.RASTERIZER_DISCARD)}setDirectViewport(e,t,r,a){let i=this._cachedViewport;return this._cachedViewport=null,this._viewport(e,t,r,a),i}scissorClear(e,t,r,a,i){this.enableScissor(e,t,r,a),this.clear(i,!0,!0,!0),this.disableScissor()}getVertexShaderSource(e){let t=this._gl.getAttachedShaders(e);return t?this._gl.getShaderSource(t[0]):null}getFragmentShaderSource(e){let t=this._gl.getAttachedShaders(e);return t?this._gl.getShaderSource(t[1]):null}set framebufferDimensionsObject(e){this._framebufferDimensionsObject=e,this._framebufferDimensionsObject&&this.onResizeObservable.notifyObservers(this)}_rebuildBuffers(){for(let e of this.scenes)e.resetCachedMaterial(),e._rebuildGeometries();for(let e of this._virtualScenes)e.resetCachedMaterial(),e._rebuildGeometries();super._rebuildBuffers()}getFontOffset(e){return Wl(e)}enterPointerlock(){this._renderingCanvas&&Zi(this._renderingCanvas)}exitPointerlock(){jl()}beginFrame(){this._measureFps(),super.beginFrame()}_deletePipelineContext(e){let t=e;t&&t.program&&t.transformFeedback&&(this.deleteTransformFeedback(t.transformFeedback),t.transformFeedback=null),super._deletePipelineContext(e)}_createShaderProgram(e,t,r,a,i=null){let s=a.createProgram();if(e.program=s,!s)throw new Error("Unable to create program");if(a.attachShader(s,t),a.attachShader(s,r),this.webGLVersion>1&&i){let o=this.createTransformFeedback();this.bindTransformFeedback(o),this.setTranformFeedbackVaryings(s,i),e.transformFeedback=o}return a.linkProgram(s),this.webGLVersion>1&&i&&this.bindTransformFeedback(null),e.context=a,e.vertexShader=t,e.fragmentShader=r,e.isParallelCompiled||this._finalizePipelineContext(e),s}_releaseTexture(e){super._releaseTexture(e)}_releaseRenderTargetWrapper(e){super._releaseRenderTargetWrapper(e);for(let t of this.scenes){for(let r of t.postProcesses)r._outputTexture===e&&(r._outputTexture=null);for(let r of t.cameras)for(let a of r._postProcesses)a&&a._outputTexture===e&&(a._outputTexture=null)}}_rescaleTexture(e,t,r,a,i){this._gl.texParameteri(this._gl.TEXTURE_2D,this._gl.TEXTURE_MAG_FILTER,this._gl.LINEAR),this._gl.texParameteri(this._gl.TEXTURE_2D,this._gl.TEXTURE_MIN_FILTER,this._gl.LINEAR),this._gl.texParameteri(this._gl.TEXTURE_2D,this._gl.TEXTURE_WRAP_S,this._gl.CLAMP_TO_EDGE),this._gl.texParameteri(this._gl.TEXTURE_2D,this._gl.TEXTURE_WRAP_T,this._gl.CLAMP_TO_EDGE);let s=this.createRenderTargetTexture({width:t.width,height:t.height},{generateMipMaps:!1,type:0,samplingMode:2,generateDepthBuffer:!1,generateStencilBuffer:!1});if(!this._rescalePostProcess&&n._RescalePostProcessFactory&&(this._rescalePostProcess=n._RescalePostProcessFactory(this)),this._rescalePostProcess){this._rescalePostProcess.externalTextureSamplerBinding=!0;let o=()=>{this._rescalePostProcess.onApply=function(h){h._bindTexture("textureSampler",e)};let c=r;c||(c=this.scenes[this.scenes.length-1]),c.postProcessManager.directRender([this._rescalePostProcess],s,!0),this._bindTextureDirectly(this._gl.TEXTURE_2D,t,!0),this._gl.copyTexImage2D(this._gl.TEXTURE_2D,0,a,0,0,t.width,t.height,0),this.unBindFramebuffer(s),s.dispose(),i&&i()},l=this._rescalePostProcess.getEffect();l?l.executeWhenCompiled(o):this._rescalePostProcess.onEffectCreatedObservable.addOnce(c=>{c.executeWhenCompiled(o)})}}wrapWebGLTexture(e,t=!1,r=3,a=0,i=0){let s=new zr(e,this._gl),o=new qe(this,15,!0);return o._hardwareTexture=s,o.baseWidth=a,o.baseHeight=i,o.width=a,o.height=i,o.isReady=!0,o.useMipMaps=t,this.updateTextureSamplingMode(r,o),o}updateWrappedWebGLTexture(e,t){if(e.source!==15)throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");this._lazyClearTarget&&(this._flushLazyClearOfTexture(e),this._flushLazyClearOfResource(t));for(let a of this._renderTargetWrapperCache)if(a.textures?.includes(e)){if(a.isMulti)throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");if(a._depthStencilTexture)throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")}e._hardwareTexture=new zr(t,this._gl),e._uploadedCompressedFormat=null,e.isReady=!0,e._cachedCoordinatesMode=null,e._cachedWrapU=null,e._cachedWrapV=null,e._cachedWrapR=null,e._cachedAnisotropicFilteringLevel=null;for(let a in this._boundTexturesCache)this._boundTexturesCache[a]===e&&(this._boundTexturesCache[a]=null);this.updateTextureSamplingMode(e.samplingMode,e);let r=this._gl;for(let a of this._renderTargetWrapperCache){if(a.texture!==e)continue;let i=a,s=a.samples,o=s>1;i._framebuffer&&r.deleteFramebuffer(i._framebuffer),!o&&i._depthStencilBuffer&&(r.deleteRenderbuffer(i._depthStencilBuffer),i._depthStencilBuffer=null);let l=this._currentFramebuffer,c=r.createFramebuffer();this._bindUnboundFramebuffer(c),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0),o||(i._depthStencilBuffer=this._setupFramebufferDepthAttachments(a._generateStencilBuffer,a._generateDepthBuffer,a.width,a.height)),this._bindUnboundFramebuffer(l),i._framebuffer=c,o&&(a._samples=1,this.updateRenderTargetTextureSampleCount(i,s))}}_uploadImageToTexture(e,t,r=0,a=0){let i=this._gl,s=this._getWebGLTextureType(e.type),o=this._getInternalFormat(e.format),l=this._getRGBABufferInternalSizedFormat(e.type,o),c=e.isCube?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D;this._bindTextureDirectly(c,e,!0),this._unpackFlipY(e.invertY);let h=i.TEXTURE_2D;e.isCube&&(h=i.TEXTURE_CUBE_MAP_POSITIVE_X+r),a===0&&(e._uploadedCompressedFormat=null),i.texImage2D(h,a,l,o,s,t),this._bindTextureDirectly(c,null,!0)}updateTextureComparisonFunction(e,t){if(this.webGLVersion===1){X.Error("WebGL 1 does not support texture comparison.");return}let r=this._gl;e.isCube?(this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP,e,!0),t===0?(r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_COMPARE_FUNC,515),r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_COMPARE_MODE,r.NONE)):(r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_COMPARE_FUNC,t),r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE)),this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP,null)):(this._bindTextureDirectly(this._gl.TEXTURE_2D,e,!0),t===0?(r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_FUNC,515),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_MODE,r.NONE)):(r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_FUNC,t),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE)),this._bindTextureDirectly(this._gl.TEXTURE_2D,null)),e._comparisonFunction=t}createInstancesBuffer(e){let t=this._gl.createBuffer();if(!t)throw new Error("Unable to create instance buffer");let r=new $t(t);return r.capacity=e,this.bindArrayBuffer(r),this._gl.bufferData(this._gl.ARRAY_BUFFER,e,this._gl.DYNAMIC_DRAW),r.references=1,r}deleteInstancesBuffer(e){this._gl.deleteBuffer(e)}async _clientWaitAsync(e,t=0,r=10){let a=this._gl;return await new Promise((i,s)=>{_a(()=>{let o=a.clientWaitSync(e,t,0);if(o==a.WAIT_FAILED)throw new Error("clientWaitSync failed");return o!=a.TIMEOUT_EXPIRED},i,s,r)})}_readPixelsAsync(e,t,r,a,i,s,o){if(this._webGLVersion<2)throw new Error("_readPixelsAsync only work on WebGL2+");let l=this._gl,c=l.createBuffer();l.bindBuffer(l.PIXEL_PACK_BUFFER,c),l.bufferData(l.PIXEL_PACK_BUFFER,o.byteLength,l.STREAM_READ),this._lazyClearArmed&&this._flushLazyClear(),l.readPixels(e,t,r,a,i,s,0),l.bindBuffer(l.PIXEL_PACK_BUFFER,null);let h=l.fenceSync(l.SYNC_GPU_COMMANDS_COMPLETE,0);return h?(l.flush(),this._clientWaitAsync(h,0,10).then(()=>(l.deleteSync(h),l.bindBuffer(l.PIXEL_PACK_BUFFER,c),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,o),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),l.deleteBuffer(c),o))):null}dispose(){this.hideLoadingUI?.(),this._rescalePostProcess&&this._rescalePostProcess.dispose(),Hl(this,this._renderingCanvas),super.dispose()}};K.ALPHA_DISABLE=0;K.ALPHA_ADD=1;K.ALPHA_COMBINE=2;K.ALPHA_SUBTRACT=3;K.ALPHA_MULTIPLY=4;K.ALPHA_MAXIMIZED=5;K.ALPHA_ONEONE=6;K.ALPHA_PREMULTIPLIED=7;K.ALPHA_PREMULTIPLIED_PORTERDUFF=8;K.ALPHA_INTERPOLATE=9;K.ALPHA_SCREENMODE=10;K.DELAYLOADSTATE_NONE=0;K.DELAYLOADSTATE_LOADED=1;K.DELAYLOADSTATE_LOADING=2;K.DELAYLOADSTATE_NOTLOADED=4;K.NEVER=512;K.ALWAYS=519;K.LESS=513;K.EQUAL=514;K.LEQUAL=515;K.GREATER=516;K.GEQUAL=518;K.NOTEQUAL=517;K.KEEP=7680;K.REPLACE=7681;K.INCR=7682;K.DECR=7683;K.INVERT=5386;K.INCR_WRAP=34055;K.DECR_WRAP=34056;K.TEXTURE_CLAMP_ADDRESSMODE=0;K.TEXTURE_WRAP_ADDRESSMODE=1;K.TEXTURE_MIRROR_ADDRESSMODE=2;K.TEXTUREFORMAT_ALPHA=0;K.TEXTUREFORMAT_LUMINANCE=1;K.TEXTUREFORMAT_LUMINANCE_ALPHA=2;K.TEXTUREFORMAT_RGB=4;K.TEXTUREFORMAT_RGBA=5;K.TEXTUREFORMAT_RED=6;K.TEXTUREFORMAT_R=6;K.TEXTUREFORMAT_R16_UNORM=33322;K.TEXTUREFORMAT_RG16_UNORM=33324;K.TEXTUREFORMAT_RGB16_UNORM=32852;K.TEXTUREFORMAT_RGBA16_UNORM=32859;K.TEXTUREFORMAT_R16_SNORM=36760;K.TEXTUREFORMAT_RG16_SNORM=36761;K.TEXTUREFORMAT_RGB16_SNORM=36762;K.TEXTUREFORMAT_RGBA16_SNORM=36763;K.TEXTUREFORMAT_RG=7;K.TEXTUREFORMAT_RED_INTEGER=8;K.TEXTUREFORMAT_R_INTEGER=8;K.TEXTUREFORMAT_RG_INTEGER=9;K.TEXTUREFORMAT_RGB_INTEGER=10;K.TEXTUREFORMAT_RGBA_INTEGER=11;K.TEXTURETYPE_UNSIGNED_BYTE=0;K.TEXTURETYPE_UNSIGNED_INT=0;K.TEXTURETYPE_FLOAT=1;K.TEXTURETYPE_HALF_FLOAT=2;K.TEXTURETYPE_BYTE=3;K.TEXTURETYPE_SHORT=4;K.TEXTURETYPE_UNSIGNED_SHORT=5;K.TEXTURETYPE_INT=6;K.TEXTURETYPE_UNSIGNED_INTEGER=7;K.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4=8;K.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1=9;K.TEXTURETYPE_UNSIGNED_SHORT_5_6_5=10;K.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV=11;K.TEXTURETYPE_UNSIGNED_INT_24_8=12;K.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV=13;K.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV=14;K.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV=15;K.TEXTURE_NEAREST_SAMPLINGMODE=1;K.TEXTURE_BILINEAR_SAMPLINGMODE=2;K.TEXTURE_TRILINEAR_SAMPLINGMODE=3;K.TEXTURE_NEAREST_NEAREST_MIPLINEAR=8;K.TEXTURE_LINEAR_LINEAR_MIPNEAREST=11;K.TEXTURE_LINEAR_LINEAR_MIPLINEAR=3;K.TEXTURE_NEAREST_NEAREST_MIPNEAREST=4;K.TEXTURE_NEAREST_LINEAR_MIPNEAREST=5;K.TEXTURE_NEAREST_LINEAR_MIPLINEAR=6;K.TEXTURE_NEAREST_LINEAR=7;K.TEXTURE_NEAREST_NEAREST=1;K.TEXTURE_LINEAR_NEAREST_MIPNEAREST=9;K.TEXTURE_LINEAR_NEAREST_MIPLINEAR=10;K.TEXTURE_LINEAR_LINEAR=2;K.TEXTURE_LINEAR_NEAREST=12;K.TEXTURE_EXPLICIT_MODE=0;K.TEXTURE_SPHERICAL_MODE=1;K.TEXTURE_PLANAR_MODE=2;K.TEXTURE_CUBIC_MODE=3;K.TEXTURE_PROJECTION_MODE=4;K.TEXTURE_SKYBOX_MODE=5;K.TEXTURE_INVCUBIC_MODE=6;K.TEXTURE_EQUIRECTANGULAR_MODE=7;K.TEXTURE_FIXED_EQUIRECTANGULAR_MODE=8;K.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE=9;K.SCALEMODE_FLOOR=1;K.SCALEMODE_NEAREST=2;K.SCALEMODE_CEILING=3;vt();var Jl=!1;function ec(){Jl||(Jl=!0,le.prototype.setAlphaMode=function(n,e=!1,t=0){if(this._alphaMode[t]===n){if(!e){let a=n===0;this.depthCullingState.depthMask!==a&&(this.depthCullingState.depthMask=a)}return}let r=n===0;this._alphaState.setAlphaBlend(!r,t),this._alphaState.setAlphaMode(n,t),e||(this.depthCullingState.depthMask=r),this._alphaMode[t]=n})}ec();vt();var tc=!1;function rc(){if(tc)return;tc=!0;let n=new WeakMap,e=new WeakMap,t=new WeakMap,r=new WeakMap;le.prototype.getAlphaToCoverage=function(){return n.get(this)??!1},le.prototype.setAlphaToCoverage=function(a){n.get(this)===a&&(!this._gl||e.get(this)===this._gl)||(n.set(this,a),this._gl&&(a?this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE):this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE),e.set(this,this._gl)))},Object.defineProperty(le.prototype,"currentSampleCount",{get:function(){return this._currentRenderTarget?this._currentRenderTarget.samples:this._gl?(r.get(this)!==this._gl&&(t.set(this,this._gl.getContextAttributes()?.antialias?Math.max(1,this._gl.getParameter(this._gl.SAMPLES)):1),r.set(this,this._gl)),t.get(this)):1},enumerable:!1,configurable:!0})}rc();zt();Ze();vt();Kr();var nc=!1;function ac(){if(nc)return;nc=!0;function n(r,a,i,s){let o,l=1;s===1?o=new Float32Array(a*i*4):s===2?(o=new Uint16Array(a*i*4),l=15360):s===7?o=new Uint32Array(a*i*4):o=new Uint8Array(a*i*4);for(let c=0;c<a;c++)for(let h=0;h<i;h++){let f=(h*a+c)*3,_=(h*a+c)*4;o[_+0]=r[f+0],o[_+1]=r[f+1],o[_+2]=r[f+2],o[_+3]=l}return o}function e(r){return function(a,i,s,o,l,c,h,f,_=null,g=0){let d=r?this._gl.TEXTURE_3D:this._gl.TEXTURE_2D_ARRAY,m=r?10:11,v=new qe(this,m);v.baseWidth=i,v.baseHeight=s,v.baseDepth=o,v.width=i,v.height=s,v.depth=o,v.format=l,v.type=g,v.generateMipMaps=c,v.samplingMode=f,r?v.is3D=!0:v.is2DArray=!0,this._doNotHandleContextLost||(v._bufferView=a),r?this.updateRawTexture3D(v,a,l,h,_,g):this.updateRawTexture2DArray(v,a,l,h,_,g),this._bindTextureDirectly(d,v,!0);let T=this._getSamplingParameters(f,c);return this._gl.texParameteri(d,this._gl.TEXTURE_MAG_FILTER,T.mag),this._gl.texParameteri(d,this._gl.TEXTURE_MIN_FILTER,T.min),c&&this._gl.generateMipmap(d),this._bindTextureDirectly(d,null),this._internalTexturesCache.push(v),v}}function t(r){return function(a,i,s,o,l=null,c=0){let h=r?this._gl.TEXTURE_3D:this._gl.TEXTURE_2D_ARRAY,f=this._getWebGLTextureType(c),_=this._getInternalFormat(s),g=this._getRGBABufferInternalSizedFormat(c,s);this._bindTextureDirectly(h,a,!0),this._unpackFlipY(o===void 0?!0:!!o),this._doNotHandleContextLost||(a._bufferView=i,a.format=s,a.invertY=o,a._compression=l),a.width%4!==0&&this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT,1),a._uploadedCompressedFormat=l&&i?this.getCaps().s3tc[l]:null,l&&i?this._gl.compressedTexImage3D(h,0,this.getCaps().s3tc[l],a.width,a.height,a.depth,0,i):this._gl.texImage3D(h,0,g,a.width,a.height,a.depth,0,_,f,i),a.generateMipMaps&&this._gl.generateMipmap(h),this._bindTextureDirectly(h,null),a.isReady=!0}}le.prototype.updateRawTexture=function(r,a,i,s,o=null,l=0,c=!1){if(!r)return;let h=this._getRGBABufferInternalSizedFormat(l,i,c),f=this._getInternalFormat(i),_=this._getWebGLTextureType(l);this._bindTextureDirectly(this._gl.TEXTURE_2D,r,!0),this._unpackFlipY(s===void 0?!0:!!s),this._doNotHandleContextLost||(r._bufferView=a,r.format=i,r.type=l,r.invertY=s,r._compression=o),r.width%4!==0&&this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT,1),r._uploadedCompressedFormat=o&&a?this.getCaps().s3tc[o]:null,o&&a?this._gl.compressedTexImage2D(this._gl.TEXTURE_2D,0,this.getCaps().s3tc[o],r.width,r.height,0,a):this._gl.texImage2D(this._gl.TEXTURE_2D,0,h,r.width,r.height,0,f,_,a),r.generateMipMaps&&this._gl.generateMipmap(this._gl.TEXTURE_2D),this._bindTextureDirectly(this._gl.TEXTURE_2D,null),r.isReady=!0},le.prototype.createRawTexture=function(r,a,i,s,o,l,c,h=null,f=0,_=0,g=!1){let d=new qe(this,3);d.baseWidth=a,d.baseHeight=i,d.width=a,d.height=i,d.format=s,d.generateMipMaps=o,d.samplingMode=c,d.invertY=l,d._compression=h,d.type=f,d._useSRGBBuffer=this._getUseSRGBBuffer(g,!o),this._doNotHandleContextLost||(d._bufferView=r),this.updateRawTexture(d,r,s,l,h,f,d._useSRGBBuffer),this._bindTextureDirectly(this._gl.TEXTURE_2D,d,!0);let m=this._getSamplingParameters(c,o);return this._gl.texParameteri(this._gl.TEXTURE_2D,this._gl.TEXTURE_MAG_FILTER,m.mag),this._gl.texParameteri(this._gl.TEXTURE_2D,this._gl.TEXTURE_MIN_FILTER,m.min),o&&this._gl.generateMipmap(this._gl.TEXTURE_2D),this._bindTextureDirectly(this._gl.TEXTURE_2D,null),this._internalTexturesCache.push(d),d},le.prototype.createRawCubeTexture=function(r,a,i,s,o,l,c,h=null){let f=this._gl,_=new qe(this,8);_.isCube=!0,_.format=i,_.type=s,this._doNotHandleContextLost||(_._bufferViewArray=r);let g=this._getWebGLTextureType(s),d=this._getInternalFormat(i);d===f.RGB&&(d=f.RGBA),g===f.FLOAT&&!this._caps.textureFloatLinearFiltering?(o=!1,c=1,X.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")):g===this._gl.HALF_FLOAT_OES&&!this._caps.textureHalfFloatLinearFiltering?(o=!1,c=1,X.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")):g===f.FLOAT&&!this._caps.textureFloatRender?(o=!1,X.Warn("Render to float textures is not supported. Mipmap generation forced to false.")):g===f.HALF_FLOAT&&!this._caps.colorBufferFloat&&(o=!1,X.Warn("Render to half float textures is not supported. Mipmap generation forced to false."));let m=a,v=m;if(_.width=m,_.height=v,_.invertY=l,_._compression=h,!this.needPOTTextures||Ur(_.width)&&Ur(_.height)||(o=!1),r)this.updateRawCubeTexture(_,r,i,s,l,h);else{let C=this._getRGBABufferInternalSizedFormat(s),A=0;this._bindTextureDirectly(f.TEXTURE_CUBE_MAP,_,!0),_._uploadedCompressedFormat=h?this.getCaps().s3tc[h]:null;for(let x=0;x<6;x++)h?f.compressedTexImage2D(f.TEXTURE_CUBE_MAP_POSITIVE_X+x,A,this.getCaps().s3tc[h],_.width,_.height,0,void 0):f.texImage2D(f.TEXTURE_CUBE_MAP_POSITIVE_X+x,A,C,_.width,_.height,0,d,g,null);this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP,null)}this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP,_,!0),r&&o&&this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);let b=this._getSamplingParameters(c,o);return f.texParameteri(f.TEXTURE_CUBE_MAP,f.TEXTURE_MAG_FILTER,b.mag),f.texParameteri(f.TEXTURE_CUBE_MAP,f.TEXTURE_MIN_FILTER,b.min),f.texParameteri(f.TEXTURE_CUBE_MAP,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_CUBE_MAP,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),this._bindTextureDirectly(f.TEXTURE_CUBE_MAP,null),_.generateMipMaps=o,_.samplingMode=c,_.isReady=!0,_},le.prototype.updateRawCubeTexture=function(r,a,i,s,o,l=null,c=0){r._bufferViewArray=a,r.format=i,r.type=s,r.invertY=o,r._compression=l;let h=this._gl,f=this._getWebGLTextureType(s),_=this._getInternalFormat(i),g=this._getRGBABufferInternalSizedFormat(s),d=!1;_===h.RGB&&(_=h.RGBA,d=!0),this._bindTextureDirectly(h.TEXTURE_CUBE_MAP,r,!0),this._unpackFlipY(o===void 0?!0:!!o),r.width%4!==0&&h.pixelStorei(h.UNPACK_ALIGNMENT,1),r._uploadedCompressedFormat=l?this.getCaps().s3tc[l]:null;for(let v=0;v<6;v++){let T=a[v];l?h.compressedTexImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+v,c,this.getCaps().s3tc[l],r.width,r.height,0,T):(d&&(T=n(T,r.width,r.height,s)),h.texImage2D(h.TEXTURE_CUBE_MAP_POSITIVE_X+v,c,g,r.width,r.height,0,_,f,T))}(!this.needPOTTextures||Ur(r.width)&&Ur(r.height))&&r.generateMipMaps&&c===0&&this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP),this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP,null),r.isReady=!0},le.prototype.createRawCubeTextureFromUrl=function(r,a,i,s,o,l,c,h,f=null,_=null,g=3,d=!1){let m=this._gl,v=this.createRawCubeTexture(null,i,s,o,!l,d,g,null);a?.addPendingData(v),v.url=r,v.isReady=!1,this._internalTexturesCache.push(v);let T=(C,A)=>{a?.removePendingData(v),_&&_(C?C.status+" "+C.statusText:"Failed to parse texture data",A)},b=async C=>{if(!v._hardwareTexture)return;let A=c(C);if(!A)return;let x=A instanceof Promise?await A:A,R=v.width;if(h){let E=this._getWebGLTextureType(o),G=this._getInternalFormat(s),I=this._getRGBABufferInternalSizedFormat(o),F=!1;G===m.RGB&&(G=m.RGBA,F=!0),this._bindTextureDirectly(m.TEXTURE_CUBE_MAP,v,!0),this._unpackFlipY(!1);let N=h(x);for(let H=0;H<N.length;H++){let q=R>>H;for(let B=0;B<6;B++){let $=N[H][B];F&&($=n($,q,q,o)),m.texImage2D(B,H,I,q,q,0,G,E,$)}}this._bindTextureDirectly(m.TEXTURE_CUBE_MAP,null)}else this.updateRawCubeTexture(v,x,s,o,d);v.isReady=!0,a?.removePendingData(v),v.onLoadedObservable.notifyObservers(v),v.onLoadedObservable.clear(),f&&f()};return this._loadFile(r,C=>{b(C).catch(A=>{T(void 0,A)})},void 0,a?.offlineProvider,!0,T),v},le.prototype.createRawTexture2DArray=e(!1),le.prototype.createRawTexture3D=e(!0),le.prototype.updateRawTexture2DArray=t(!1),le.prototype.updateRawTexture3D=t(!0)}ac();br();vt();var ic=!1;function sc(){ic||(ic=!0,le.prototype._readTexturePixelsSync=function(n,e,t,r=-1,a=0,i=null,s=!0,o=!1,l=0,c=0){let h=this._gl;if(!h)throw new Error("Engine does not have gl rendering context.");if(this._lazyClearTarget&&this._flushLazyClearOfTexture(n),!this._dummyFramebuffer){let _=h.createFramebuffer();if(!_)throw new Error("Unable to create dummy framebuffer");this._dummyFramebuffer=_}h.bindFramebuffer(h.FRAMEBUFFER,this._dummyFramebuffer),r>-1&&(n.is2DArray||n.is3D)?h.framebufferTextureLayer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,n._hardwareTexture?.underlyingResource,a,r):r>-1?h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+r,n._hardwareTexture?.underlyingResource,a):h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,n._hardwareTexture?.underlyingResource,a);let f=n.type!==void 0?this._getWebGLTextureType(n.type):h.UNSIGNED_BYTE;return o?i||(i=el(n.type,4*e*t)):f===h.UNSIGNED_BYTE?(i||(i=new Uint8Array(4*e*t)),f=h.UNSIGNED_BYTE):(i||(i=new Float32Array(4*e*t)),f=h.FLOAT),s&&this.flushFramebuffer(),h.readPixels(l,c,e,t,h.RGBA,f,i),h.bindFramebuffer(h.FRAMEBUFFER,this._currentFramebuffer),i},le.prototype._readTexturePixels=function(n,e,t,r=-1,a=0,i=null,s=!0,o=!1,l=0,c=0){return Promise.resolve(this._readTexturePixelsSync(n,e,t,r,a,i,s,o,l,c))})}sc();Ra();Ra();wa();vt();zt();Ze();Kr();var lc=!1;function cc(){lc||(lc=!0,le.prototype._createDepthStencilCubeTexture=function(n,e){let t=new qe(this,12);if(t.isCube=!0,this.webGLVersion===1)return X.Error("Depth cube texture is not supported by WebGL 1."),t;let r={bilinearFiltering:!1,comparisonFunction:0,generateStencil:!1,...e},a=this._gl;this._bindTextureDirectly(a.TEXTURE_CUBE_MAP,t,!0),this._setupDepthStencilTexture(t,n,r.bilinearFiltering,r.comparisonFunction);for(let i=0;i<6;i++)r.generateStencil?a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,a.DEPTH24_STENCIL8,n,n,0,a.DEPTH_STENCIL,a.UNSIGNED_INT_24_8,null):a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,a.DEPTH_COMPONENT24,n,n,0,a.DEPTH_COMPONENT,a.UNSIGNED_INT,null);return this._bindTextureDirectly(a.TEXTURE_CUBE_MAP,null),this._internalTexturesCache.push(t),t},le.prototype._setCubeMapTextureParams=function(n,e,t){let r=this._gl;r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MIN_FILTER,e?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),n.samplingMode=e?3:2,e&&this.getCaps().textureMaxLevel&&t!==void 0&&t>0&&(r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,t),n._maxLodLevel=t),this._bindTextureDirectly(r.TEXTURE_CUBE_MAP,null)},le.prototype.createCubeTexture=function(n,e,t,r,a=null,i=null,s,o=null,l=!1,c=0,h=0,f=null,_,g=!1,d=null){let m=this._gl;return this.createCubeTextureBase(n,e,t,!!r,a,i,s,o,l,c,h,f,v=>this._bindTextureDirectly(m.TEXTURE_CUBE_MAP,v,!0),(v,T)=>{let b=this.needPOTTextures?Er(T[0].width,this._caps.maxCubemapTextureSize):T[0].width,C=b,A=[m.TEXTURE_CUBE_MAP_POSITIVE_X,m.TEXTURE_CUBE_MAP_POSITIVE_Y,m.TEXTURE_CUBE_MAP_POSITIVE_Z,m.TEXTURE_CUBE_MAP_NEGATIVE_X,m.TEXTURE_CUBE_MAP_NEGATIVE_Y,m.TEXTURE_CUBE_MAP_NEGATIVE_Z];this._bindTextureDirectly(m.TEXTURE_CUBE_MAP,v,!0),this._unpackFlipY(!1);let x=s?this._getInternalFormat(s,v._useSRGBBuffer):v._useSRGBBuffer?this._glSRGBExtensionValues.SRGB8_ALPHA8:m.RGBA,R=s?this._getInternalFormat(s):m.RGBA;v._useSRGBBuffer&&this.webGLVersion===1&&(R=x);for(let E=0;E<A.length;E++)if(T[E].width!==b||T[E].height!==C){if(this._prepareWorkingCanvas(),!this._workingCanvas||!this._workingContext){X.Warn("Cannot create canvas to resize texture.");return}this._workingCanvas.width=b,this._workingCanvas.height=C,this._workingContext.drawImage(T[E],0,0,T[E].width,T[E].height,0,0,b,C),m.texImage2D(A[E],0,x,R,m.UNSIGNED_BYTE,this._workingCanvas)}else m.texImage2D(A[E],0,x,R,m.UNSIGNED_BYTE,T[E]);r||m.generateMipmap(m.TEXTURE_CUBE_MAP),this._setCubeMapTextureParams(v,!r),v.width=b,v.height=C,v.isReady=!0,s&&(v.format=s),v.onLoadedObservable.notifyObservers(v),v.onLoadedObservable.clear(),a&&a()},!!g,d)},le.prototype.generateMipMapsForCubemap=function(n,e=!0){if(n.generateMipMaps){let t=this._gl;this._bindTextureDirectly(t.TEXTURE_CUBE_MAP,n,!0),t.generateMipmap(t.TEXTURE_CUBE_MAP),e&&this._bindTextureDirectly(t.TEXTURE_CUBE_MAP,null)}})}cc();zt();Ze();vt();Yr();var Ea=class{get depthStencilTexture(){return this._depthStencilTexture}setDepthStencilTexture(e,t=!0){this._flushLazyClear(e),t&&this._depthStencilTexture&&this._depthStencilTexture.dispose(),this._depthStencilTexture=e,this._generateDepthBuffer=this._generateStencilBuffer=this._depthStencilTextureWithStencil=!1,e&&(this._generateDepthBuffer=!0,this._generateStencilBuffer=this._depthStencilTextureWithStencil=lr(e.format))}get depthStencilTextureWithStencil(){return this._depthStencilTextureWithStencil}get isCube(){return this._isCube}get isMulti(){return this._isMulti}get is2DArray(){return this.layers>0}get is3D(){return this.depth>0}get size(){return this.width}get width(){return this._size.width??this._size}get height(){return this._size.height??this._size}get layers(){return this._size.layers||0}get depth(){return this._size.depth||0}get texture(){return this._textures?.[0]??null}get textures(){return this._textures}get faceIndices(){return this._faceIndices}get layerIndices(){return this._layerIndices}getBaseArrayLayer(e){if(!this._textures)return-1;let t=this._textures[e],r=this._layerIndices?.[e]??0,a=this._faceIndices?.[e]??0;return t.isCube?r*6+a:t.is3D?0:r}get samples(){return this._samples}setSamples(e,t=!0,r=!1){if(this.samples===e&&!r)return e;this._flushLazyClear();let a=this._isMulti?this._engine.updateMultipleRenderTargetTextureSampleCount(this,e,t):this._engine.updateRenderTargetTextureSampleCount(this,e);return this._samples=e,a}resolveMSAATextures(){this.isMulti?this._engine.resolveMultiFramebuffer(this):this._engine.resolveFramebuffer(this)}generateMipMaps(){this._flushLazyClear(),this._engine._currentRenderTarget===this&&(this.isMulti?this._engine.unBindMultiColorAttachmentFramebuffer(this,!0):this._engine.unBindFramebuffer(this,!0)),this.isMulti?this._engine.generateMipMapsMultiFramebuffer(this):this._engine.generateMipMapsFramebuffer(this)}constructor(e,t,r,a,i){this._textures=null,this._faceIndices=null,this._layerIndices=null,this._samples=1,this._attachments=null,this._generateStencilBuffer=!1,this._generateDepthBuffer=!1,this._depthStencilTextureWithStencil=!1,this.disableAutomaticMSAAResolve=!1,this.resolveMSAAColors=!0,this.resolveMSAADepth=!1,this.resolveMSAAStencil=!1,this.depthReadOnly=!1,this.stencilReadOnly=!1,this._isMulti=e,this._isCube=t,this._size=r,this._engine=a,this._depthStencilTexture=null,this.label=i}_flushLazyClear(e=null){let t=this._engine;t._lazyClearPending&&(t._flushLazyClearOfRenderTarget(this),e&&t._lazyClearTarget&&t._flushLazyClearOfTexture(e))}setTextures(e){if(Array.isArray(e))for(let t=0;t<e.length;t++)this._flushLazyClear(e[t]);this._flushLazyClear(Array.isArray(e)?null:e),Array.isArray(e)?this._textures=e:e?this._textures=[e]:this._textures=null}setTexture(e,t=0,r=!0){this._flushLazyClear(e),this._textures||(this._textures=[]),this._textures[t]!==e&&(this._textures[t]&&r&&this._textures[t].dispose(),this._textures[t]=e)}setLayerAndFaceIndices(e,t){this._flushLazyClear(),this._layerIndices=e,this._faceIndices=t}setLayerAndFaceIndex(e=0,t,r){this._flushLazyClear(),this._layerIndices||(this._layerIndices=[]),this._faceIndices||(this._faceIndices=[]),t!==void 0&&t>=0&&(this._layerIndices[e]=t),r!==void 0&&r>=0&&(this._faceIndices[e]=r)}createDepthStencilTexture(e=0,t=!0,r=!1,a=1,i=14,s){return this._flushLazyClear(),this._depthStencilTexture?.dispose(),this._depthStencilTextureWithStencil=r,this._depthStencilTextureLabel=s,this._depthStencilTexture=this._engine.createDepthStencilTexture(this._size,{bilinearFiltering:t,comparisonFunction:e,generateStencil:r,isCube:this._isCube,samples:a,depthTextureFormat:i,label:s},this),this._depthStencilTexture}_shareDepth(e){this.shareDepth(e)}shareDepth(e){this._flushLazyClear(),e._flushLazyClear(),this._depthStencilTexture&&(e._depthStencilTexture&&e._depthStencilTexture.dispose(),e._depthStencilTexture=this._depthStencilTexture,e._depthStencilTextureWithStencil=this._depthStencilTextureWithStencil,this._depthStencilTexture.incrementReferences())}_swapAndDie(e){this._flushLazyClear(),this.texture&&this.texture._swapAndDie(e),this._textures=null,this.dispose(!0)}_cloneRenderTargetWrapper(){let e=null;if(this._isMulti){let t=this.textures;if(t&&t.length>0){let r=!1,a=t.length,i=-1,s=t[t.length-1]._source;(s===14||s===12)&&(r=!0,i=t[t.length-1].format,a--);let o=[],l=[],c=[],h=[],f=[],_=[],g=[],d={};for(let T=0;T<a;++T){let b=t[T];o.push(b.samplingMode),l.push(b.type),c.push(b.format),d[b.uniqueId]!==void 0?(h.push(-1),g.push(0)):(d[b.uniqueId]=T,b.is2DArray?(h.push(35866),g.push(b.depth)):b.isCube?(h.push(34067),g.push(0)):b.is3D?(h.push(32879),g.push(b.depth)):(h.push(3553),g.push(0))),this._faceIndices&&f.push(this._faceIndices[T]??0),this._layerIndices&&_.push(this._layerIndices[T]??0)}let m={samplingModes:o,generateMipMaps:t[0].generateMipMaps,generateDepthBuffer:this._generateDepthBuffer,generateStencilBuffer:this._generateStencilBuffer,generateDepthTexture:r,depthTextureFormat:i,types:l,formats:c,textureCount:a,targetTypes:h,faceIndex:f,layerIndex:_,layerCounts:g,label:this.label},v={width:this.width,height:this.height,depth:this.depth};e=this._engine.createMultipleRenderTarget(v,m);for(let T=0;T<a;++T){if(h[T]!==-1)continue;let b=d[t[T].uniqueId];e.setTexture(e.textures[b],T)}}}else{let t={};if(t.generateDepthBuffer=this._generateDepthBuffer,t.generateMipMaps=this.texture?.generateMipMaps??!1,t.generateStencilBuffer=this._generateStencilBuffer,t.samplingMode=this.texture?.samplingMode,t.type=this.texture?.type,t.format=this.texture?.format,t.noColorAttachment=!this._textures,t.label=this.label,this.isCube)e=this._engine.createRenderTargetCubeTexture(this.width,t);else{let r={width:this.width,height:this.height,layers:this.is2DArray||this.is3D?this.texture?.depth:void 0};e=this._engine.createRenderTargetTexture(r,t)}e.texture&&(e.texture.isReady=!0)}return e}_swapRenderTargetWrapper(e){if(this._textures&&e._textures)for(let t=0;t<this._textures.length;++t)this._textures[t]._swapAndDie(e._textures[t],!1),e._textures[t].isReady=!0;this._depthStencilTexture&&e._depthStencilTexture&&(this._depthStencilTexture._swapAndDie(e._depthStencilTexture),e._depthStencilTexture.isReady=!0),this._textures=null,this._depthStencilTexture=null}_rebuild(){this._flushLazyClear();let e=this._cloneRenderTargetWrapper();if(e){if(this._depthStencilTexture){let t=this._depthStencilTexture.samplingMode,r=this._depthStencilTexture.format,a=t===2||t===3||t===11;e.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction,a,this._depthStencilTextureWithStencil,this._depthStencilTexture.samples,r,this._depthStencilTextureLabel)}this.samples>1&&e.setSamples(this.samples),e._swapRenderTargetWrapper(this),e.dispose()}}releaseTextures(){if(this._flushLazyClear(),this._textures)for(let e=0;e<this._textures.length;++e)this._textures[e].dispose();this._textures=null}dispose(e=!1){this._flushLazyClear(),e||(this._depthStencilTexture?.dispose(),this._depthStencilTexture=null,this.releaseTextures()),this._engine._releaseRenderTargetWrapper(this)}};Yr();var Aa=class extends Ea{setDepthStencilTexture(e,t=!0){if(super.setDepthStencilTexture(e,t),!e)return;let r=this._engine,a=this._context,i=e._hardwareTexture;if(i&&e._autoMSAAManagement&&this._MSAAFramebuffer){let s=r._currentFramebuffer;r._bindUnboundFramebuffer(this._MSAAFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,lr(e.format)?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,a.RENDERBUFFER,i.getMSAARenderBuffer()),r._bindUnboundFramebuffer(s)}}constructor(e,t,r,a,i){super(e,t,r,a),this._framebuffer=null,this._depthStencilBuffer=null,this._MSAAFramebuffer=null,this._colorTextureArray=null,this._depthStencilTextureArray=null,this._attachedMultiviewTextures=null,this._disposeOnlyFramebuffers=!1,this._currentLOD=0,this._context=i}_cloneRenderTargetWrapper(){let e;return this._colorTextureArray&&this._depthStencilTextureArray?(e=this._engine.createMultiviewRenderTargetTexture(this.width,this.height),e.texture.isReady=!0):e=super._cloneRenderTargetWrapper(),e}_swapRenderTargetWrapper(e){super._swapRenderTargetWrapper(e),e._framebuffer=this._framebuffer,e._externalAttachments=this._externalAttachments,this._externalAttachments=void 0,e._depthStencilBuffer=this._depthStencilBuffer,e._MSAAFramebuffer=this._MSAAFramebuffer,e._colorTextureArray=this._colorTextureArray,e._depthStencilTextureArray=this._depthStencilTextureArray,e._attachedMultiviewTextures=this._attachedMultiviewTextures,this._framebuffer=this._depthStencilBuffer=this._MSAAFramebuffer=this._colorTextureArray=this._depthStencilTextureArray=null,this._attachedMultiviewTextures=null}createDepthStencilTexture(e=0,t=!0,r=!1,a=1,i=14,s){if(this._flushLazyClear(),this._depthStencilBuffer){let o=this._engine,l=o._currentFramebuffer,c=this._context;o._bindUnboundFramebuffer(this._framebuffer),this._attachedMultiviewTextures=null,c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_STENCIL_ATTACHMENT,c.RENDERBUFFER,null),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.STENCIL_ATTACHMENT,c.RENDERBUFFER,null),o._bindUnboundFramebuffer(l),c.deleteRenderbuffer(this._depthStencilBuffer),this._depthStencilBuffer=null}return super.createDepthStencilTexture(e,t,r,a,i,s)}shareDepth(e){super.shareDepth(e);let t=this._context,r=this._depthStencilBuffer,a=e._MSAAFramebuffer||e._framebuffer,i=this._engine;e._depthStencilBuffer&&e._depthStencilBuffer!==r&&t.deleteRenderbuffer(e._depthStencilBuffer),e._depthStencilBuffer=r;let s=e._generateStencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;i._bindUnboundFramebuffer(a),e._attachedMultiviewTextures=null,t.framebufferRenderbuffer(t.FRAMEBUFFER,s,t.RENDERBUFFER,r),i._bindUnboundFramebuffer(null)}_bindTextureRenderTarget(e,t=0,r,a=0){let i=e._hardwareTexture;if(!i)return;let s=this._framebuffer,o=this._engine,l=o._currentFramebuffer;o._bindUnboundFramebuffer(s),this._attachedMultiviewTextures=null;let c;if(o.webGLVersion>1){let h=this._context;c=h["COLOR_ATTACHMENT"+t],e.is2DArray||e.is3D?(r=r??this.layerIndices?.[t]??0,h.framebufferTextureLayer(h.FRAMEBUFFER,c,i.underlyingResource,a,r)):e.isCube?(r=r??this.faceIndices?.[t]??0,h.framebufferTexture2D(h.FRAMEBUFFER,c,h.TEXTURE_CUBE_MAP_POSITIVE_X+r,i.underlyingResource,a)):h.framebufferTexture2D(h.FRAMEBUFFER,c,h.TEXTURE_2D,i.underlyingResource,a)}else{let h=this._context;c=h["COLOR_ATTACHMENT"+t+"_WEBGL"];let f=r!==void 0?h.TEXTURE_CUBE_MAP_POSITIVE_X+r:h.TEXTURE_2D;h.framebufferTexture2D(h.FRAMEBUFFER,c,f,i.underlyingResource,a)}if(e._autoMSAAManagement&&this._MSAAFramebuffer){let h=this._context;o._bindUnboundFramebuffer(this._MSAAFramebuffer),h.framebufferRenderbuffer(h.FRAMEBUFFER,c,h.RENDERBUFFER,i.getMSAARenderBuffer())}o._bindUnboundFramebuffer(l)}setTexture(e,t=0,r=!0){super.setTexture(e,t,r),this._bindTextureRenderTarget(e,t)}setLayerAndFaceIndices(e,t){if(super.setLayerAndFaceIndices(e,t),!this.textures||!this.layerIndices||!this.faceIndices)return;let r=this._attachments?.length??this.textures.length;for(let a=0;a<r;a++){let i=this.textures[a];i&&(i.is2DArray||i.is3D?this._bindTextureRenderTarget(i,a,this.layerIndices[a]):i.isCube?this._bindTextureRenderTarget(i,a,this.faceIndices[a]):this._bindTextureRenderTarget(i,a))}}setLayerAndFaceIndex(e=0,t,r){if(super.setLayerAndFaceIndex(e,t,r),!this.textures||!this.layerIndices||!this.faceIndices)return;let a=this.textures[e];a.is2DArray||a.is3D?this._bindTextureRenderTarget(this.textures[e],e,this.layerIndices[e]):a.isCube&&this._bindTextureRenderTarget(this.textures[e],e,this.faceIndices[e])}resolveMSAATextures(){if(!this._MSAAFramebuffer)return;let e=this._engine,t=e._currentFramebuffer;e._bindUnboundFramebuffer(this._MSAAFramebuffer),super.resolveMSAATextures();let r=this._context;r.bindFramebuffer(r.FRAMEBUFFER,t),e._currentFramebuffer=t,e._lazyClearPending&&e._updateLazyClearArmed()}dispose(e=this._disposeOnlyFramebuffers){this._flushLazyClear();let t=this._context;e||(this._colorTextureArray&&(this._colorTextureArray!==this._externalAttachments?.color&&t.deleteTexture(this._colorTextureArray),this._colorTextureArray=null),this._depthStencilTextureArray&&(this._depthStencilTextureArray!==this._externalAttachments?.depth&&t.deleteTexture(this._depthStencilTextureArray),this._depthStencilTextureArray=null)),this._framebuffer&&(this._framebuffer!==this._externalAttachments?.framebuffer&&t.deleteFramebuffer(this._framebuffer),this._framebuffer=null),this._attachedMultiviewTextures=null,this._depthStencilBuffer&&(t.deleteRenderbuffer(this._depthStencilBuffer),this._depthStencilBuffer=null),this._MSAAFramebuffer&&(t.deleteFramebuffer(this._MSAAFramebuffer),this._MSAAFramebuffer=null),e||(this._externalAttachments=void 0),super.dispose(e)}};Yr();var hc=!1;function fc(){hc||(hc=!0,le.prototype._createHardwareRenderTargetWrapper=function(n,e,t){let r=new Aa(n,e,t,this,this._gl);return this._renderTargetWrapperCache.push(r),r},le.prototype.createRenderTargetTexture=function(n,e){let t=this._createHardwareRenderTargetWrapper(!1,!1,n),r=!0,a=!1,i=!1,s,o=1,l;e!==void 0&&typeof e=="object"&&(r=e.generateDepthBuffer??!0,a=!!e.generateStencilBuffer,i=!!e.noColorAttachment,s=e.colorAttachment,o=e.samples??1,l=e.label);let c=s||(i?null:this._createInternalTexture(n,e,!0,5)),h=n.width||n,f=n.height||n,_=this._currentFramebuffer,g=this._gl,d=g.createFramebuffer();if(this._bindUnboundFramebuffer(d),t._depthStencilBuffer=this._setupFramebufferDepthAttachments(a,r,h,f),c&&!c.is2DArray&&!c.is3D&&g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,c._hardwareTexture.underlyingResource,0),this._bindUnboundFramebuffer(_),t.label=l??"RenderTargetWrapper",t._framebuffer=d,t._generateDepthBuffer=r,t._generateStencilBuffer=a,t.setTextures(c),!s)this.updateRenderTargetTextureSampleCount(t,o);else if(t._samples=s.samples,s.samples>1){let m=s._hardwareTexture.getMSAARenderBuffer(0);t._MSAAFramebuffer=g.createFramebuffer(),this._bindUnboundFramebuffer(t._MSAAFramebuffer),g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,m),this._bindUnboundFramebuffer(null)}return t},le.prototype._createDepthStencilTexture=function(n,e,t){let r=this._gl;this._lazyClearPending&&this._flushLazyClearOfRenderTarget(t);let a=n.layers||0,i=n.depth||0,s=r.TEXTURE_2D;a!==0?s=r.TEXTURE_2D_ARRAY:i!==0&&(s=r.TEXTURE_3D);let o=new qe(this,12);if(o.label=e.label,!this._caps.depthTextureExtension)return X.Error("Depth texture is not supported by your browser or hardware."),o;let l={bilinearFiltering:!1,comparisonFunction:0,generateStencil:!1,...e};if(this._bindTextureDirectly(s,o,!0),this._setupDepthStencilTexture(o,n,l.comparisonFunction===0?!1:l.bilinearFiltering,l.comparisonFunction,l.samples),l.depthTextureFormat!==void 0){if(l.depthTextureFormat!==15&&l.depthTextureFormat!==16&&l.depthTextureFormat!==17&&l.depthTextureFormat!==13&&l.depthTextureFormat!==14&&l.depthTextureFormat!==18)return X.Error(`Depth texture ${l.depthTextureFormat} format is not supported.`),o;o.format=l.depthTextureFormat}else o.format=l.generateStencil?13:16;let c=lr(o.format),h=this._getWebGLTextureTypeFromDepthTextureFormat(o.format),f=c?r.DEPTH_STENCIL:r.DEPTH_COMPONENT,_=this._getInternalFormatFromDepthTextureFormat(o.format,!0,c);return o.is2DArray?r.texImage3D(s,0,_,o.width,o.height,a,0,f,h,null):o.is3D?r.texImage3D(s,0,_,o.width,o.height,i,0,f,h,null):r.texImage2D(s,0,_,o.width,o.height,0,f,h,null),this._bindTextureDirectly(s,null),this._internalTexturesCache.push(o),t._depthStencilBuffer&&(r.deleteRenderbuffer(t._depthStencilBuffer),t._depthStencilBuffer=null),this._bindUnboundFramebuffer(t._MSAAFramebuffer??t._framebuffer),t._attachedMultiviewTextures=null,t._generateStencilBuffer=c,t._depthStencilTextureWithStencil=c,t._depthStencilBuffer=this._setupFramebufferDepthAttachments(t._generateStencilBuffer,t._generateDepthBuffer,t.width,t.height,t.samples,o.format),this._bindUnboundFramebuffer(null),o},le.prototype.updateRenderTargetTextureSampleCount=function(n,e){if(this.webGLVersion<2||!n)return 1;if(this._lazyClearPending&&this._flushLazyClearOfRenderTarget(n),n.samples===e)return e;let t=this._gl;e=Math.min(e,this.getCaps().maxMSAASamples),n._depthStencilBuffer&&(t.deleteRenderbuffer(n._depthStencilBuffer),n._depthStencilBuffer=null),n._MSAAFramebuffer&&(t.deleteFramebuffer(n._MSAAFramebuffer),n._MSAAFramebuffer=null);let r=n.texture?._hardwareTexture;if(r?.releaseMSAARenderBuffers(),n.texture&&e>1&&typeof t.renderbufferStorageMultisample=="function"){let i=t.createFramebuffer();if(!i)throw new Error("Unable to create multi sampled framebuffer");n._MSAAFramebuffer=i,this._bindUnboundFramebuffer(n._MSAAFramebuffer);let s=this._createRenderBuffer(n.texture.width,n.texture.height,e,-1,this._getRGBABufferInternalSizedFormat(n.texture.type,n.texture.format,n.texture._useSRGBBuffer),t.COLOR_ATTACHMENT0,!1);if(!s)throw new Error("Unable to create multi sampled framebuffer");r?.addMSAARenderBuffer(s)}this._bindUnboundFramebuffer(n._MSAAFramebuffer??n._framebuffer),n._attachedMultiviewTextures=null,n.texture&&(n.texture.samples=e),n._samples=e;let a=n._depthStencilTexture?n._depthStencilTexture.format:void 0;return n._depthStencilBuffer=this._setupFramebufferDepthAttachments(n._generateStencilBuffer,n._generateDepthBuffer,n.width,n.height,e,a),this._bindUnboundFramebuffer(null),e},le.prototype._setupDepthStencilTexture=function(n,e,t,r,a=1){let i=e.width??e,s=e.height??e,o=e.layers||0,l=e.depth||0;n.baseWidth=i,n.baseHeight=s,n.width=i,n.height=s,n.is2DArray=o>0,n.depth=o||l,n.isReady=!0,n.samples=a,n.generateMipMaps=!1,n.samplingMode=t?2:1,n.type=0,n._comparisonFunction=r;let c=this._gl,h=this._getTextureTarget(n),f=this._getSamplingParameters(n.samplingMode,!1);c.texParameteri(h,c.TEXTURE_MAG_FILTER,f.mag),c.texParameteri(h,c.TEXTURE_MIN_FILTER,f.min),c.texParameteri(h,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(h,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),this.webGLVersion>1&&(r===0?(c.texParameteri(h,c.TEXTURE_COMPARE_FUNC,515),c.texParameteri(h,c.TEXTURE_COMPARE_MODE,c.NONE)):(c.texParameteri(h,c.TEXTURE_COMPARE_FUNC,r),c.texParameteri(h,c.TEXTURE_COMPARE_MODE,c.COMPARE_REF_TO_TEXTURE)))})}fc();vt();var uc=!1;function _c(){uc||(uc=!0,le.prototype.setDepthStencilTexture=function(n,e,t,r){n!==void 0&&(e&&(this._boundUniforms[n]=e),!t||!t.depthStencilTexture?this._setTexture(n,null,void 0,void 0,r):this._setTexture(n,t,!1,!0,r))})}_c();zt();Ze();vt();var dc=!1;function pc(){dc||(dc=!0,le.prototype.createRenderTargetCubeTexture=function(n,e){let t=this._createHardwareRenderTargetWrapper(!1,!0,n),r={generateMipMaps:!0,generateDepthBuffer:!0,generateStencilBuffer:!1,type:0,samplingMode:3,format:5,...e};r.generateStencilBuffer=r.generateDepthBuffer&&r.generateStencilBuffer,(r.type===1&&!this._caps.textureFloatLinearFiltering||r.type===2&&!this._caps.textureHalfFloatLinearFiltering)&&(r.samplingMode=1);let a=this._gl,i=new qe(this,5);this._bindTextureDirectly(a.TEXTURE_CUBE_MAP,i,!0);let s=this._getSamplingParameters(r.samplingMode,r.generateMipMaps);r.type===1&&!this._caps.textureFloat&&(r.type=0,X.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")),a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAG_FILTER,s.mag),a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MIN_FILTER,s.min),a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);for(let l=0;l<6;l++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+l,0,this._getRGBABufferInternalSizedFormat(r.type,r.format),n,n,0,this._getInternalFormat(r.format),this._getWebGLTextureType(r.type),null);let o=a.createFramebuffer();return this._bindUnboundFramebuffer(o),t._depthStencilBuffer=this._setupFramebufferDepthAttachments(r.generateStencilBuffer,r.generateDepthBuffer,n,n),r.generateMipMaps&&a.generateMipmap(a.TEXTURE_CUBE_MAP),this._bindTextureDirectly(a.TEXTURE_CUBE_MAP,null),this._bindUnboundFramebuffer(null),t._framebuffer=o,t._generateDepthBuffer=r.generateDepthBuffer,t._generateStencilBuffer=r.generateStencilBuffer,i.width=n,i.height=n,i.isReady=!0,i.isCube=!0,i.samples=1,i.generateMipMaps=r.generateMipMaps,i.samplingMode=r.samplingMode,i.type=r.type,i.format=r.format,this._internalTexturesCache.push(i),t.setTextures(i),t})}pc();vt();zt();Ze();Pa();Sn();var qh=!1;function Yh(){qh||(qh=!0,le.prototype.createPrefilteredCubeTexture=function(n,e,t,r,a=null,i=null,s,o=null,l=!0,c=null){let h=async _=>{if(!_){a&&a(null);return}let g=_.texture;if(l?_.info.sphericalPolynomial&&(g._sphericalPolynomial=_.info.sphericalPolynomial):g._sphericalPolynomial=g._sphericalPolynomial??new Ht,g._source=9,this.getCaps().textureLOD){a&&a(g);return}let d=3,m=this._gl,v=_.width;if(!v)return;let{DDSTools:T}=await Promise.resolve().then(()=>(Gs(),Kh)),b=[];for(let C=0;C<d;C++){let x=1-C/(d-1),R=r,E=Math.log2(v)*t+r,G=R+(E-R)*x,I=Math.round(Math.min(Math.max(G,0),E)),F=new qe(this,2);if(F.type=g.type,F.format=g.format,F.width=Math.pow(2,Math.max(Math.log2(v)-I,0)),F.height=F.width,F.isCube=!0,F._cachedWrapU=0,F._cachedWrapV=0,this._bindTextureDirectly(m.TEXTURE_CUBE_MAP,F,!0),F.samplingMode=2,m.texParameteri(m.TEXTURE_CUBE_MAP,m.TEXTURE_MAG_FILTER,m.LINEAR),m.texParameteri(m.TEXTURE_CUBE_MAP,m.TEXTURE_MIN_FILTER,m.LINEAR),m.texParameteri(m.TEXTURE_CUBE_MAP,m.TEXTURE_WRAP_S,m.CLAMP_TO_EDGE),m.texParameteri(m.TEXTURE_CUBE_MAP,m.TEXTURE_WRAP_T,m.CLAMP_TO_EDGE),_.isDDS){let H=_.info,q=_.data;this._unpackFlipY(H.isCompressed),T.UploadDDSLevels(this,F,q,H,!0,6,I)}else X.Warn("DDS is the only prefiltered cube map supported so far.");this._bindTextureDirectly(m.TEXTURE_CUBE_MAP,null);let N=new wt(e);N._isCube=!0,N._texture=F,F.isReady=!0,b.push(N)}g._lodTextureHigh=b[2],g._lodTextureMid=b[1],g._lodTextureLow=b[0],a&&a(g)},f=this.createCubeTexture(n,e,null,!1,h,i,s,o,l,t,r,null,void 0,!1,c);return f._isPrefiltered=!0,f})}Yh();ya();vt();var jh=!1;function Zh(){jh||(jh=!0,le.prototype.createUniformBuffer=function(n,e){let t=this._gl.createBuffer();if(!t)throw new Error("Unable to create uniform buffer");let r=new $t(t);return this.bindUniformBuffer(r),n instanceof Float32Array?this._gl.bufferData(this._gl.UNIFORM_BUFFER,n,this._gl.STATIC_DRAW):this._gl.bufferData(this._gl.UNIFORM_BUFFER,new Float32Array(n),this._gl.STATIC_DRAW),this.bindUniformBuffer(null),r.references=1,r},le.prototype.createDynamicUniformBuffer=function(n,e){let t=this._gl.createBuffer();if(!t)throw new Error("Unable to create dynamic uniform buffer");let r=new $t(t);return this.bindUniformBuffer(r),n instanceof Float32Array?this._gl.bufferData(this._gl.UNIFORM_BUFFER,n,this._gl.DYNAMIC_DRAW):this._gl.bufferData(this._gl.UNIFORM_BUFFER,new Float32Array(n),this._gl.DYNAMIC_DRAW),this.bindUniformBuffer(null),r.references=1,r},le.prototype.updateUniformBuffer=function(n,e,t,r){this.bindUniformBuffer(n),t===void 0&&(t=0),r===void 0?e instanceof Float32Array?this._gl.bufferSubData(this._gl.UNIFORM_BUFFER,t,e):this._gl.bufferSubData(this._gl.UNIFORM_BUFFER,t,new Float32Array(e)):e instanceof Float32Array?this._gl.bufferSubData(this._gl.UNIFORM_BUFFER,0,e.subarray(t,t+r)):this._gl.bufferSubData(this._gl.UNIFORM_BUFFER,0,new Float32Array(e).subarray(t,t+r)),this.bindUniformBuffer(null)},le.prototype.bindUniformBuffer=function(n){this._gl.bindBuffer(this._gl.UNIFORM_BUFFER,n?n.underlyingResource:null)},le.prototype.bindUniformBufferBase=function(n,e,t){this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER,e,n?n.underlyingResource:null)},le.prototype.bindUniformBlock=function(n,e,t){let r=n.program,a=this._gl.getUniformBlockIndex(r,e);n._setUniformBlockIndex(e,a),a!==4294967295&&this._gl.uniformBlockBinding(r,a,t)})}Zh();xr();mt();var Qh=!1;function $h(){Qh||(Qh=!0,j.prototype.displayLoadingUI=function(){if(!et())return;let n=this.loadingScreen;n&&n.displayLoadingUI()},j.prototype.hideLoadingUI=function(){if(!et())return;let n=this._loadingScreen;n&&n.hideLoadingUI()},Object.defineProperty(j.prototype,"loadingScreen",{get:function(){return!this._loadingScreen&&this._renderingCanvas&&(this._loadingScreen=j.DefaultLoadingScreenFactory(this._renderingCanvas)),this._loadingScreen},set:function(n){this._loadingScreen=n},enumerable:!0,configurable:!0}),Object.defineProperty(j.prototype,"loadingUIText",{set:function(n){this.loadingScreen.loadingUIText=n},enumerable:!0,configurable:!0}),Object.defineProperty(j.prototype,"loadingUIBackgroundColor",{set:function(n){this.loadingScreen.loadingUIBackgroundColor=n},enumerable:!0,configurable:!0}))}$h();Ta();mt();var Jh=!1;function ef(){Jh||(Jh=!0,j.prototype.getInputElement=function(){return this._renderingCanvas},j.prototype.getDepthFunction=function(){return this._depthCullingState.depthFunc},j.prototype.setDepthFunction=function(n){this._depthCullingState.depthFunc=n},j.prototype.setDepthFunctionToGreater=function(){this.setDepthFunction(516)},j.prototype.setDepthFunctionToGreaterOrEqual=function(){this.setDepthFunction(518)},j.prototype.setDepthFunctionToLess=function(){this.setDepthFunction(513)},j.prototype.setDepthFunctionToLessOrEqual=function(){this.setDepthFunction(515)},j.prototype.getDepthWrite=function(){return this._depthCullingState.depthMask},j.prototype.setDepthWrite=function(n){this._depthCullingState.depthMask=n},j.prototype.setAlphaConstants=function(n,e,t,r){this._alphaState.setAlphaBlendConstants(n,e,t,r)},j.prototype.getAlphaMode=function(n=0){return this._alphaMode[n]},j.prototype.getAlphaEquation=function(n=0){return this._alphaEquation[n]})}ef();mt();var tf=!1;function rf(){tf||(tf=!0,j.prototype.getStencilBuffer=function(){return this._stencilState.stencilTest},j.prototype.setStencilBuffer=function(n){this._stencilState.stencilTest=n},j.prototype.getStencilMask=function(){return this._stencilState.stencilMask},j.prototype.setStencilMask=function(n){this._stencilState.stencilMask=n},j.prototype.getStencilFunction=function(){return this._stencilState.stencilFunc},j.prototype.getStencilBackFunction=function(){return this._stencilState.stencilBackFunc},j.prototype.getStencilFunctionReference=function(){return this._stencilState.stencilFuncRef},j.prototype.getStencilFunctionMask=function(){return this._stencilState.stencilFuncMask},j.prototype.setStencilFunction=function(n){this._stencilState.stencilFunc=n},j.prototype.setStencilBackFunction=function(n){this._stencilState.stencilBackFunc=n},j.prototype.setStencilFunctionReference=function(n){this._stencilState.stencilFuncRef=n},j.prototype.setStencilFunctionMask=function(n){this._stencilState.stencilFuncMask=n},j.prototype.getStencilOperationFail=function(){return this._stencilState.stencilOpStencilFail},j.prototype.getStencilBackOperationFail=function(){return this._stencilState.stencilBackOpStencilFail},j.prototype.getStencilOperationDepthFail=function(){return this._stencilState.stencilOpDepthFail},j.prototype.getStencilBackOperationDepthFail=function(){return this._stencilState.stencilBackOpDepthFail},j.prototype.getStencilOperationPass=function(){return this._stencilState.stencilOpStencilDepthPass},j.prototype.getStencilBackOperationPass=function(){return this._stencilState.stencilBackOpStencilDepthPass},j.prototype.setStencilOperationFail=function(n){this._stencilState.stencilOpStencilFail=n},j.prototype.setStencilBackOperationFail=function(n){this._stencilState.stencilBackOpStencilFail=n},j.prototype.setStencilOperationDepthFail=function(n){this._stencilState.stencilOpDepthFail=n},j.prototype.setStencilBackOperationDepthFail=function(n){this._stencilState.stencilBackOpDepthFail=n},j.prototype.setStencilOperationPass=function(n){this._stencilState.stencilOpStencilDepthPass=n},j.prototype.setStencilBackOperationPass=function(n){this._stencilState.stencilBackOpStencilDepthPass=n},j.prototype.cacheStencilState=function(){this._cachedStencilBuffer=this.getStencilBuffer(),this._cachedStencilFunction=this.getStencilFunction(),this._cachedStencilMask=this.getStencilMask(),this._cachedStencilOperationPass=this.getStencilOperationPass(),this._cachedStencilOperationFail=this.getStencilOperationFail(),this._cachedStencilOperationDepthFail=this.getStencilOperationDepthFail(),this._cachedStencilReference=this.getStencilFunctionReference()},j.prototype.restoreStencilState=function(){this.setStencilFunction(this._cachedStencilFunction),this.setStencilMask(this._cachedStencilMask),this.setStencilBuffer(this._cachedStencilBuffer),this.setStencilOperationPass(this._cachedStencilOperationPass),this.setStencilOperationFail(this._cachedStencilOperationFail),this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail),this.setStencilFunctionReference(this._cachedStencilReference)})}rf();ba();_s();_s();lh();mt();vs();var nf=!1;function af(){nf||(nf=!0,xh(),j.prototype._loadFileAsync=async function(n,e,t){return await new Promise((r,a)=>{this._loadFile(n,i=>{r(i)},void 0,e,t,(i,s)=>{a(s)})})})}af();Ze();var oi=new Map;function mr(n,e){yv(n)&&X.Warn(`Extension with the name '${n}' already exists`),oi.set(n,e)}function yv(n){return oi.delete(n)}function Du(n,e){(e==="image/ktx"||e==="image/ktx2")&&(n=".ktx"),oi.has(n)||(n.endsWith(".ies")&&mr(".ies",async()=>await Promise.resolve().then(()=>(hf(),cf)).then(r=>new r._IESTextureLoader)),n.endsWith(".dds")&&mr(".dds",async()=>await Promise.resolve().then(()=>(_f(),uf)).then(r=>new r._DDSTextureLoader)),n.endsWith(".basis")&&mr(".basis",async()=>await Promise.resolve().then(()=>(yf(),vf)).then(r=>new r._BasisTextureLoader)),n.endsWith(".env")&&mr(".env",async()=>await Promise.resolve().then(()=>(Nf(),kf)).then(r=>new r._ENVTextureLoader)),n.endsWith(".hdr")&&mr(".hdr",async()=>await Promise.resolve().then(()=>(qf(),Kf)).then(r=>new r._HDRTextureLoader)),(n.endsWith(".ktx")||n.endsWith(".ktx2"))&&(mr(".ktx",async()=>await Promise.resolve().then(()=>(js(),Ys)).then(r=>new r._KTXTextureLoader)),mr(".ktx2",async()=>await Promise.resolve().then(()=>(js(),Ys)).then(r=>new r._KTXTextureLoader))),n.endsWith(".tga")&&mr(".tga",async()=>await Promise.resolve().then(()=>(iu(),au)).then(r=>new r._TGATextureLoader)),n.endsWith(".exr")&&mr(".exr",async()=>await Promise.resolve().then(()=>(Mu(),Gu)).then(r=>new r._ExrTextureLoader)));let t=oi.get(n);return t?Promise.resolve(t(e)):null}mt();var Iu=!1;function Bu(){Iu||(Iu=!0,j.GetCompatibleTextureLoader=Du)}Bu();vt();var Lu=!1;function Ou(){Lu||(Lu=!0,le.prototype.enableScissor=function(n,e,t,r){let a=this._gl;this._lazyClearPending&&this._flushLazyClear(),a.enable(a.SCISSOR_TEST),a.scissor(n,e,t,r)},le.prototype.disableScissor=function(){let n=this._gl;this._lazyClearPending&&this._flushLazyClear(),n.disable(n.SCISSOR_TEST)})}Ou();Yr();Ai();vt();mt();mt();var Uu=!1;function zu(){if(Uu)return;Uu=!0;let n=j.prototype,e=n.endFrame,t=n._releaseRenderTargetWrapper,r=n.setSize,a=n.dispose;n.endFrame=function(){this._lazyClearPending&&this._flushLazyClear(),e.call(this)},n._releaseRenderTargetWrapper=function(i){this._lazyClearTarget===i&&this._cancelLazyClear(),t.call(this,i)},n.setSize=function(i,s,o=!1){return this._lazyClearPending&&this._renderingCanvas&&(o||this._renderingCanvas.width!==(i|0)||this._renderingCanvas.height!==(s|0))&&this._flushLazyClear(),r.call(this,i,s,o)},n.dispose=function(){this._lazyClearPending&&this._cancelLazyClear(),a.call(this)},n._deferClear=function(i,s,o,l,c){if(!this.lazyClear||!this._currentRenderTarget&&!this.lazyCanvasClear||!this._canDeferClear())return!1;let h=s&&!!i;if(this._lazyClearPending){if(this._lazyClearArmed&&this._canMergeLazyClear())return h&&this._copyLazyClearColor(i),o&&(this._lazyClearDepth=!0,this._lazyClearReverseDepth=this.useReverseDepthBuffer),l&&(this._lazyClearStencil=!0,this._lazyClearStencilValue=c),this._lazyClearRecorded(o,l),!0;this._flushLazyClear()}this._lazyClearHasColor=!1,h&&this._copyLazyClearColor(i),this._lazyClearDepth=o,this._lazyClearReverseDepth=this.useReverseDepthBuffer,this._lazyClearStencil=l,this._lazyClearStencilValue=c;let f=this._currentRenderTarget;return this._lazyClearTarget=f,this._lazyClearSubTarget=f?this._currentSubTarget:0,this._lazyClearColorResource=f?.texture?._hardwareTexture?.underlyingResource??null,this._lazyClearDepthResource=f?._depthStencilTexture?._hardwareTexture?.underlyingResource??null,this._lazyClearPending=!0,this._lazyClearArmed=!0,this._lazyClearCaptureState(),this._lazyClearRecorded(o,l),!0},n._copyLazyClearColor=function(i){let s=this._lazyClearColor||(this._lazyClearColor={r:0,g:0,b:0,a:1});s.r=i.r,s.g=i.g,s.b=i.b,s.a=i.a,this._lazyClearHasColor=!0},n._canDeferClear=function(){return!1},n._canMergeLazyClear=function(){return!0},n._lazyClearCaptureState=function(){},n._lazyClearRecorded=function(i,s){},n._flushRecordedLazyClear=function(){let i=this._lazyClearTarget,s=this._lazyClearArmed;this._lazyClearPending=!1,this._lazyClearArmed=!1,this._lazyClearTarget=null,this._lazyClearColorResource=null,this._lazyClearDepthResource=null;let o=this._lazyClearHasColor?this._lazyClearColor:null,l=this.useReverseDepthBuffer;if(this._lazyClearDepth&&this._lazyClearReverseDepth!==l){let c=this._depthCullingState.depthFunc;this.useReverseDepthBuffer=this._lazyClearReverseDepth,this._issueLazyClear(i,s,o,!0,this._lazyClearStencil,this._lazyClearStencilValue),this.useReverseDepthBuffer=l,this._depthCullingState.depthFunc=c}else this._issueLazyClear(i,s,o,this._lazyClearDepth,this._lazyClearStencil,this._lazyClearStencilValue)},n._issueLazyClear=function(i,s,o,l,c,h){},n._cancelLazyClear=function(){this._lazyClearPending=!1,this._lazyClearArmed=!1,this._lazyClearTarget=null,this._lazyClearColorResource=null,this._lazyClearDepthResource=null},n._flushLazyClearOfRenderTarget=function(i){this._lazyClearTarget===i&&this._flushLazyClear()},n._flushLazyClearOfTexture=function(i){i&&this._lazyClearUsesTexture(i)&&this._flushLazyClear()},n._flushLazyClearOfResource=function(i){i&&(i===this._lazyClearColorResource||i===this._lazyClearDepthResource)&&this._flushLazyClear()},n._lazyClearUsesTexture=function(i){let s=this._lazyClearTarget;if(!s)return!1;if(s.texture===i||s._depthStencilTexture===i)return!0;let o=i._hardwareTexture?.underlyingResource;return!!o&&(o===this._lazyClearColorResource||o===this._lazyClearDepthResource)},n._lazyClearBeforeBind=function(i,s){let o=this._lazyClearTarget;o===i?s!==this._lazyClearSubTarget&&this._flushLazyClear():o&&this._lazyClearSharesAttachmentWith(o,i)&&this._flushLazyClear()},n._flushLazyClearOfAttachments=function(i){let s=this._lazyClearTarget;(s===i||s&&this._lazyClearSharesAttachmentWith(s,i))&&this._flushLazyClear()},n._lazyClearSharesAttachmentWith=function(i,s){let o=s._depthStencilTexture;if(o&&this._lazyClearUsesTexture(o))return!0;let l=s.textures;if(l)for(let c=0;c<l.length;c++){let h=l[c];if(h&&this._lazyClearUsesTexture(h))return!0}return this._lazyClearSharesBuffersWith(i,s)},n._lazyClearSharesBuffersWith=function(i,s){return!1}}var uo=4;function xv(n,e){return e===n.TEXTURE_CUBE_MAP?1:e===n.TEXTURE_2D_ARRAY?2:e===n.TEXTURE_3D?3:0}function _o(n,e){let t=n._samplerUnits;t&&(t[n._samplerIndex]=e)}function Tv(n,e){return e===n.SAMPLER_2D||e===n.SAMPLER_2D_SHADOW||e===n.INT_SAMPLER_2D||e===n.UNSIGNED_INT_SAMPLER_2D?0:e===n.SAMPLER_CUBE||e===n.SAMPLER_CUBE_SHADOW||e===n.INT_SAMPLER_CUBE||e===n.UNSIGNED_INT_SAMPLER_CUBE?1:e===n.SAMPLER_2D_ARRAY||e===n.SAMPLER_2D_ARRAY_SHADOW||e===n.INT_SAMPLER_2D_ARRAY||e===n.UNSIGNED_INT_SAMPLER_2D_ARRAY?2:e===n.SAMPLER_3D||e===n.INT_SAMPLER_3D||e===n.UNSIGNED_INT_SAMPLER_3D?3:-1}var ku;function Nu(n,e,t){let r=n.engine._gl,a=n.program;if(!r||!a||r.isContextLost()){n._samplerTargets=void 0,n._samplerUnits=void 0;return}let i=ku??(ku=new WeakMap),s=i.get(a);if(!s){let o=new Map,l=[],c=[],h=r.getProgramParameter(a,r.ACTIVE_UNIFORMS);for(let f=0;f<h;f++){let _=r.getActiveUniform(a,f),g=_?Tv(r,_.type):-1;if(_&&g>=0){let d=_.name,m=d.endsWith("[0]");o.set(d,l.length),m&&o.set(d.substring(0,d.length-3),l.length),l.push(g+(_.size>1||m?4:0)),c.push(0)}}s={indices:o,targets:l,units:c},i.set(a,s)}n._samplerTargets=s.targets,n._samplerUnits=s.units;for(let o=0;o<e.length;o++){let l=t[o],c=l&&s.indices.get(e[o]);l&&c!==void 0&&c!==null&&(l._samplerUnits=s.units,l._samplerIndex=c)}}var Hu=!1;function Wu(){if(Hu)return;Hu=!0,zu(),Ir._CaptureSamplers=Nu;let n=le.prototype,e=j.prototype._lazyClearBeforeBind,t=n.clear,r=n._clearColorAttachment,a=n._bindUnboundFramebuffer,i=n.drawElementsType,s=n.drawArraysType,o=n.getUniforms,l=n.readPixels,c=n._bindTextureDirectly,h=n._releaseTexture,f=n.setInt,_=n.setIntArray,g=n.setTextureArray;n._clearNow=t,n.clear=function(d,m,v,T=!1,b=0){this._deferClears&&this._deferClear(d,m,v,T,b)||(this._lazyClearArmed&&this._flushLazyClear(),this._clearNow(d,m,v,T,b))},n._clearColorAttachment=function(d,m,v,T){this._lazyClearArmed&&this._flushLazyClear(),r.call(this,d,m,v,T)},n._bindUnboundFramebuffer=function(d){let m=this._currentFramebuffer!==d;a.call(this,d),m&&this._lazyClearPending&&(this._lazyClearArmed=d===this._lazyClearFramebuffer)},n.drawElementsType=function(d,m,v,T){this._lazyClearPending&&this._lazyClearBeforeDraw(),i.call(this,d,m,v,T)},n.drawArraysType=function(d,m,v,T){this._lazyClearPending&&this._lazyClearBeforeDraw(),s.call(this,d,m,v,T)},n.getUniforms=function(d,m){let v=o.call(this,d,m);return this._tracksLazyClearBindings&&Nu(d,m,v),v},n.readPixels=function(d,m,v,T,b=!0,C=!0,A=null){return this._lazyClearArmed&&(!A||A.length>=v*T*(b?4:3))&&this._flushLazyClear(),l.call(this,d,m,v,T,b,C,A)},n._bindTextureDirectly=function(d,m,v=!1,T=!1){this._lazyClearTarget&&this._flushLazyClearOfTexture(m);let b=!!m||T||this._boundTexturesCache[this._activeChannel]!==null,C=c.call(this,d,m,v,T);if(this._tracksLazyClearBindings&&b){let A=this._boundTexturesByTarget||(this._boundTexturesByTarget=new Array(this._caps.maxCombinedTexturesImageUnits*uo).fill(null)),x=this._activeChannel*uo+xv(this._gl,d);x<A.length&&(A[x]=m)}return C},n._releaseTexture=function(d){this._lazyClearTarget&&this._flushLazyClearOfTexture(d),h.call(this,d);let m=this._boundTexturesByTarget;for(let v=0;m&&v<m.length;v++)m[v]===d&&(m[v]=null)},n.setInt=function(d,m){let v=f.call(this,d,m);return v&&_o(d,m),v},n.setIntArray=function(d,m){let v=_.call(this,d,m);return v&&_o(d,m.length===1?m[0]:-1),v},n.setTextureArray=function(d,m,v,T){g.call(this,d,m,v,T),d!==void 0&&m&&_o(m,v.length===1?this._textureUnits[0]:-1)},n._canDeferClear=function(){if(!this._tracksLazyClearBindings||this._rasterizerDiscard)return!1;let d=this._currentRenderTarget;if(!d)return this._currentFramebuffer===null;let m=d.texture;return!d.isMulti&&!d._MSAAFramebuffer&&this._currentFramebuffer===d._framebuffer&&!(m&&(m.generateMipMaps||qr(m.format)))},n._canDeferFrameClear=function(){return this._currentFramebuffer!==null||!!this._creationOptions.preserveDrawingBuffer},n._canMergeLazyClear=function(){return this._lazyClearDepthMask===this._depthCullingState.depthMask&&this._lazyClearColorWrite===this.getColorWrite()&&this._lazyClearStencilMask===this._stencilState.mask&&!this._rasterizerDiscard},n._lazyClearCaptureState=function(){this._lazyClearFramebuffer=this._currentFramebuffer,this._lazyClearDepthMask=this._depthCullingState.depthMask,this._lazyClearColorWrite=this.getColorWrite(),this._lazyClearStencilMask=this._stencilState.mask;let d=this._currentRenderTarget;d&&(d._colorTextureArray||d._depthStencilTextureArray)&&(this._lazyClearColorResource=d._colorTextureArray,this._lazyClearDepthResource=d._depthStencilTextureArray)},n._lazyClearBeforeBind=function(d,m){if(this._lazyClearTarget===d){let v=d._colorTextureArray,T=d._depthStencilTextureArray;if((v||T)&&(v!==this._lazyClearColorResource||T!==this._lazyClearDepthResource)){this._flushLazyClear();return}}e.call(this,d,m)},n._lazyClearRecorded=function(d,m){d&&this.useReverseDepthBuffer&&(this._depthCullingState.depthFunc=this._gl.GEQUAL)},n._lazyClearSharesBuffersWith=function(d,m){let v=d._depthStencilBuffer;if(v&&v===m._depthStencilBuffer)return!0;let T=m._colorTextureArray,b=m._depthStencilTextureArray;return!!T&&(T===this._lazyClearColorResource||T===this._lazyClearDepthResource)||!!b&&(b===this._lazyClearColorResource||b===this._lazyClearDepthResource)},n._lazyClearBeforeDraw=function(){if(this._lazyClearArmed&&!this._rasterizerDiscard){this._flushLazyClear();return}let d=this._currentEffect;if(!this._lazyClearTarget||!d)return;let m=this._boundTexturesByTarget||[],v=uo,T=m.length/v,b=d._pipelineContext,C=b&&b._samplerTargets,A=b&&b._samplerUnits;for(let x=0;x<(C?C.length:v);x++){let R=C?C[x]&3:x,E=C&&C[x]<4?A[x]:-1;for(let G=E<0?0:E;G<(E<0?T:Math.min(E+1,T));G++){let I=m[G*v+R];if(I&&(this._flushLazyClearOfTexture(I),!this._lazyClearPending))return}}},n._updateLazyClearArmed=function(){this._lazyClearArmed=this._currentFramebuffer===this._lazyClearFramebuffer},n._issueLazyClear=function(d,m,v,T,b,C){let A=this._gl,x=this._currentFramebuffer,R=this._currentRenderTarget;m||this._bindUnboundFramebuffer(this._lazyClearFramebuffer),this._currentRenderTarget=d;let E=this._depthCullingState,G=this._stencilState,I=E.depthMask,F=E.depthFunc,N=this.getColorWrite(),H=G.mask;E.depthMask=this._lazyClearDepthMask,this.setColorWrite(this._lazyClearColorWrite),G.mask=this._lazyClearStencilMask,this._rasterizerDiscard&&A.disable(A.RASTERIZER_DISCARD),this._clearNow(v,!0,T,b,C),this._rasterizerDiscard&&A.enable(A.RASTERIZER_DISCARD),E.depthMask=I,E.depthFunc=F,this.setColorWrite(N),G.mask=H,this._currentRenderTarget=R,m||this._bindUnboundFramebuffer(x)},n._flushLazyClearOfResolve=function(d,m){let v=this._gl;if(m&v.COLOR_BUFFER_BIT&&this._lazyClearHasColor){let T=d.textures;for(let b=0;T&&b<T.length&&this._lazyClearPending;b++)this._flushLazyClearOfTexture(T[b])}if(this._lazyClearPending&&(m&v.DEPTH_BUFFER_BIT&&this._lazyClearDepth||m&v.STENCIL_BUFFER_BIT&&this._lazyClearStencil)){let T=d._depthStencilBuffer;T&&T===this._lazyClearTarget?._depthStencilBuffer?this._flushLazyClear():this._flushLazyClearOfTexture(d._depthStencilTexture)}}}Wu();var y=class{};y.AUTOSAMPLERSUFFIX="Sampler";y.DISABLEUA="#define DISABLE_UNIFORMITY_ANALYSIS";y.ALPHA_DISABLE=0;y.ALPHA_ADD=1;y.ALPHA_COMBINE=2;y.ALPHA_SUBTRACT=3;y.ALPHA_MULTIPLY=4;y.ALPHA_MAXIMIZED=5;y.ALPHA_ONEONE=6;y.ALPHA_PREMULTIPLIED=7;y.ALPHA_PREMULTIPLIED_PORTERDUFF=8;y.ALPHA_INTERPOLATE=9;y.ALPHA_SCREENMODE=10;y.ALPHA_ONEONE_ONEONE=11;y.ALPHA_ALPHATOCOLOR=12;y.ALPHA_REVERSEONEMINUS=13;y.ALPHA_SRC_DSTONEMINUSSRCALPHA=14;y.ALPHA_ONEONE_ONEZERO=15;y.ALPHA_EXCLUSION=16;y.ALPHA_LAYER_ACCUMULATE=17;y.ALPHA_MIN=18;y.ALPHA_MAX=19;y.ALPHA_DUAL_SRC0_ADD_SRC1xDST=20;y.ALPHA_REPLACE_COLOR=21;y.ALPHA_EQUATION_ADD=0;y.ALPHA_EQUATION_SUBSTRACT=1;y.ALPHA_EQUATION_REVERSE_SUBTRACT=2;y.ALPHA_EQUATION_MAX=3;y.ALPHA_EQUATION_MIN=4;y.ALPHA_EQUATION_DARKEN=5;y.DELAYLOADSTATE_NONE=0;y.DELAYLOADSTATE_LOADED=1;y.DELAYLOADSTATE_LOADING=2;y.DELAYLOADSTATE_NOTLOADED=4;y.NEVER=512;y.ALWAYS=519;y.LESS=513;y.EQUAL=514;y.LEQUAL=515;y.GREATER=516;y.GEQUAL=518;y.NOTEQUAL=517;y.KEEP=7680;y.ZERO=0;y.REPLACE=7681;y.INCR=7682;y.DECR=7683;y.INVERT=5386;y.INCR_WRAP=34055;y.DECR_WRAP=34056;y.TEXTURE_CLAMP_ADDRESSMODE=0;y.TEXTURE_WRAP_ADDRESSMODE=1;y.TEXTURE_MIRROR_ADDRESSMODE=2;y.TEXTURE_REPETITION_NONE=0;y.TEXTURE_REPETITION_NOISE_BLEND=1;y.TEXTURE_REPETITION_HEX_TILING=2;y.TEXTURE_REPETITION_TILE_RANDOMIZATION=3;y.TEXTURE_REPETITION_VORONOI_BOMBING=4;y.TEXTURE_CREATIONFLAG_STORAGE=1;y.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY=2;y.TEXTUREFORMAT_ALPHA=0;y.TEXTUREFORMAT_LUMINANCE=1;y.TEXTUREFORMAT_LUMINANCE_ALPHA=2;y.TEXTUREFORMAT_RGB=4;y.TEXTUREFORMAT_RGBA=5;y.TEXTUREFORMAT_RED=6;y.TEXTUREFORMAT_R=6;y.TEXTUREFORMAT_R16_UNORM=33322;y.TEXTUREFORMAT_RG16_UNORM=33324;y.TEXTUREFORMAT_RGB16_UNORM=32852;y.TEXTUREFORMAT_RGBA16_UNORM=32859;y.TEXTUREFORMAT_R16_SNORM=36760;y.TEXTUREFORMAT_RG16_SNORM=36761;y.TEXTUREFORMAT_RGB16_SNORM=36762;y.TEXTUREFORMAT_RGBA16_SNORM=36763;y.TEXTUREFORMAT_RG=7;y.TEXTUREFORMAT_RED_INTEGER=8;y.TEXTUREFORMAT_R_INTEGER=8;y.TEXTUREFORMAT_RG_INTEGER=9;y.TEXTUREFORMAT_RGB_INTEGER=10;y.TEXTUREFORMAT_RGBA_INTEGER=11;y.TEXTUREFORMAT_BGRA=12;y.TEXTUREFORMAT_DEPTH24_STENCIL8=13;y.TEXTUREFORMAT_DEPTH32_FLOAT=14;y.TEXTUREFORMAT_DEPTH16=15;y.TEXTUREFORMAT_DEPTH24=16;y.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8=17;y.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8=18;y.TEXTUREFORMAT_STENCIL8=19;y.TEXTUREFORMAT_UNDEFINED=4294967295;y.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM=36492;y.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM=36493;y.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT=36495;y.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT=36494;y.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5=33779;y.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT=35919;y.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3=33778;y.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT=35918;y.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1=33777;y.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1=33776;y.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT=35917;y.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT=35916;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4=37808;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4=37809;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5=37810;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5=37811;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6=37812;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5=37813;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6=37814;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8=37815;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5=37816;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6=37817;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8=37818;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10=37819;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10=37820;y.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12=37821;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR=37840;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR=37841;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR=37842;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR=37843;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR=37844;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR=37845;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR=37846;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR=37847;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR=37848;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR=37849;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR=37850;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR=37851;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR=37852;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR=37853;y.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL=36196;y.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2=37492;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2=37493;y.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2=37494;y.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2=37495;y.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC=37496;y.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC=37497;y.TEXTURETYPE_UNSIGNED_BYTE=0;y.TEXTURETYPE_UNSIGNED_INT=0;y.TEXTURETYPE_FLOAT=1;y.TEXTURETYPE_HALF_FLOAT=2;y.TEXTURETYPE_BYTE=3;y.TEXTURETYPE_SHORT=4;y.TEXTURETYPE_UNSIGNED_SHORT=5;y.TEXTURETYPE_INT=6;y.TEXTURETYPE_UNSIGNED_INTEGER=7;y.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4=8;y.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1=9;y.TEXTURETYPE_UNSIGNED_SHORT_5_6_5=10;y.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV=11;y.TEXTURETYPE_UNSIGNED_INT_24_8=12;y.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV=13;y.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV=14;y.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV=15;y.TEXTURETYPE_UNDEFINED=16;y.TEXTURE_2D=3553;y.TEXTURE_2D_ARRAY=35866;y.TEXTURE_CUBE_MAP=34067;y.TEXTURE_CUBE_MAP_ARRAY=3735928559;y.TEXTURE_3D=32879;y.TEXTURE_NEAREST_SAMPLINGMODE=1;y.TEXTURE_NEAREST_NEAREST=1;y.TEXTURE_BILINEAR_SAMPLINGMODE=2;y.TEXTURE_LINEAR_LINEAR=2;y.TEXTURE_TRILINEAR_SAMPLINGMODE=3;y.TEXTURE_LINEAR_LINEAR_MIPLINEAR=3;y.TEXTURE_NEAREST_NEAREST_MIPNEAREST=4;y.TEXTURE_NEAREST_LINEAR_MIPNEAREST=5;y.TEXTURE_NEAREST_LINEAR_MIPLINEAR=6;y.TEXTURE_NEAREST_LINEAR=7;y.TEXTURE_NEAREST_NEAREST_MIPLINEAR=8;y.TEXTURE_LINEAR_NEAREST_MIPNEAREST=9;y.TEXTURE_LINEAR_NEAREST_MIPLINEAR=10;y.TEXTURE_LINEAR_LINEAR_MIPNEAREST=11;y.TEXTURE_LINEAR_NEAREST=12;y.TEXTURE_EXPLICIT_MODE=0;y.TEXTURE_SPHERICAL_MODE=1;y.TEXTURE_PLANAR_MODE=2;y.TEXTURE_CUBIC_MODE=3;y.TEXTURE_PROJECTION_MODE=4;y.TEXTURE_SKYBOX_MODE=5;y.TEXTURE_INVCUBIC_MODE=6;y.TEXTURE_EQUIRECTANGULAR_MODE=7;y.TEXTURE_FIXED_EQUIRECTANGULAR_MODE=8;y.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE=9;y.TEXTURE_FILTERING_QUALITY_OFFLINE=4096;y.TEXTURE_FILTERING_QUALITY_HIGH=64;y.TEXTURE_FILTERING_QUALITY_MEDIUM=16;y.TEXTURE_FILTERING_QUALITY_LOW=8;y.SCALEMODE_FLOOR=1;y.SCALEMODE_NEAREST=2;y.SCALEMODE_CEILING=3;y.MATERIAL_TextureDirtyFlag=1;y.MATERIAL_LightDirtyFlag=2;y.MATERIAL_FresnelDirtyFlag=4;y.MATERIAL_AttributesDirtyFlag=8;y.MATERIAL_MiscDirtyFlag=16;y.MATERIAL_PrePassDirtyFlag=32;y.MATERIAL_ImageProcessingDirtyFlag=64;y.MATERIAL_AllDirtyFlag=127;y.MATERIAL_TriangleFillMode=0;y.MATERIAL_WireFrameFillMode=1;y.MATERIAL_PointFillMode=2;y.MATERIAL_PointListDrawMode=3;y.MATERIAL_LineListDrawMode=4;y.MATERIAL_LineLoopDrawMode=5;y.MATERIAL_LineStripDrawMode=6;y.MATERIAL_TriangleStripDrawMode=7;y.MATERIAL_TriangleFanDrawMode=8;y.MATERIAL_ClockWiseSideOrientation=0;y.MATERIAL_CounterClockWiseSideOrientation=1;y.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR=0;y.MATERIAL_DIFFUSE_MODEL_BURLEY=1;y.MATERIAL_DIFFUSE_MODEL_LAMBERT=2;y.MATERIAL_DIFFUSE_MODEL_LEGACY=3;y.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF=0;y.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR=1;y.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF=0;y.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR=1;y.ACTION_NothingTrigger=0;y.ACTION_OnPickTrigger=1;y.ACTION_OnLeftPickTrigger=2;y.ACTION_OnRightPickTrigger=3;y.ACTION_OnCenterPickTrigger=4;y.ACTION_OnPickDownTrigger=5;y.ACTION_OnDoublePickTrigger=6;y.ACTION_OnPickUpTrigger=7;y.ACTION_OnPickOutTrigger=16;y.ACTION_OnLongPressTrigger=8;y.ACTION_OnPointerOverTrigger=9;y.ACTION_OnPointerOutTrigger=10;y.ACTION_OnEveryFrameTrigger=11;y.ACTION_OnIntersectionEnterTrigger=12;y.ACTION_OnIntersectionExitTrigger=13;y.ACTION_OnKeyDownTrigger=14;y.ACTION_OnKeyUpTrigger=15;y.PARTICLES_BILLBOARDMODE_Y=2;y.PARTICLES_BILLBOARDMODE_ALL=7;y.PARTICLES_BILLBOARDMODE_STRETCHED=8;y.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL=9;y.MESHES_CULLINGSTRATEGY_STANDARD=0;y.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY=1;y.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION=2;y.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY=3;y.SCENELOADER_NO_LOGGING=0;y.SCENELOADER_MINIMAL_LOGGING=1;y.SCENELOADER_SUMMARY_LOGGING=2;y.SCENELOADER_DETAILED_LOGGING=3;y.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE=0;y.PREPASS_POSITION_TEXTURE_TYPE=1;y.PREPASS_VELOCITY_TEXTURE_TYPE=2;y.PREPASS_REFLECTIVITY_TEXTURE_TYPE=3;y.PREPASS_COLOR_TEXTURE_TYPE=4;y.PREPASS_DEPTH_TEXTURE_TYPE=5;y.PREPASS_NORMAL_TEXTURE_TYPE=6;y.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE=7;y.PREPASS_WORLD_NORMAL_TEXTURE_TYPE=8;y.PREPASS_LOCAL_POSITION_TEXTURE_TYPE=9;y.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE=10;y.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE=11;y.PREPASS_ALBEDO_TEXTURE_TYPE=12;y.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE=13;y.PREPASS_IRRADIANCE_TEXTURE_TYPE=14;y.PREPASS_OBJECT_ID_TEXTURE_TYPE=15;y.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE=16;y.BUFFER_CREATIONFLAG_READ=1;y.BUFFER_CREATIONFLAG_WRITE=2;y.BUFFER_CREATIONFLAG_READWRITE=3;y.BUFFER_CREATIONFLAG_UNIFORM=4;y.BUFFER_CREATIONFLAG_VERTEX=8;y.BUFFER_CREATIONFLAG_INDEX=16;y.BUFFER_CREATIONFLAG_STORAGE=32;y.BUFFER_CREATIONFLAG_INDIRECT=64;y.RENDERPASS_MAIN=0;y.INPUT_ALT_KEY=18;y.INPUT_CTRL_KEY=17;y.INPUT_META_KEY1=91;y.INPUT_META_KEY2=92;y.INPUT_META_KEY3=93;y.INPUT_SHIFT_KEY=16;y.SNAPSHOTRENDERING_STANDARD=0;y.SNAPSHOTRENDERING_FAST=1;y.PERSPECTIVE_CAMERA=0;y.ORTHOGRAPHIC_CAMERA=1;y.FOVMODE_VERTICAL_FIXED=0;y.FOVMODE_HORIZONTAL_FIXED=1;y.RIG_MODE_NONE=0;y.RIG_MODE_STEREOSCOPIC_ANAGLYPH=10;y.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL=11;y.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED=12;y.RIG_MODE_STEREOSCOPIC_OVERUNDER=13;y.RIG_MODE_STEREOSCOPIC_INTERLACED=14;y.RIG_MODE_VR=20;y.RIG_MODE_CUSTOM=22;y.MAX_SUPPORTED_UV_SETS=6;y.GL_ALPHA_EQUATION_ADD=32774;y.GL_ALPHA_EQUATION_MIN=32775;y.GL_ALPHA_EQUATION_MAX=32776;y.GL_ALPHA_EQUATION_SUBTRACT=32778;y.GL_ALPHA_EQUATION_REVERSE_SUBTRACT=32779;y.GL_ALPHA_FUNCTION_SRC=768;y.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR=769;y.GL_ALPHA_FUNCTION_SRC_ALPHA=770;y.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA=771;y.GL_ALPHA_FUNCTION_DST_ALPHA=772;y.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA=773;y.GL_ALPHA_FUNCTION_DST_COLOR=774;y.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR=775;y.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED=776;y.GL_ALPHA_FUNCTION_CONSTANT_COLOR=32769;y.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR=32770;y.GL_ALPHA_FUNCTION_CONSTANT_ALPHA=32771;y.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA=32772;y.GL_ALPHA_FUNCTION_SRC1_COLOR=35065;y.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR=35066;y.GL_ALPHA_FUNCTION_SRC1_ALPHA=34185;y.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA=35067;y.SnippetUrl="https://snippet.babylonjs.com";y.FOGMODE_NONE=0;y.FOGMODE_EXP=1;y.FOGMODE_EXP2=2;y.FOGMODE_LINEAR=3;y.BYTE=5120;y.UNSIGNED_BYTE=5121;y.SHORT=5122;y.UNSIGNED_SHORT=5123;y.INT=5124;y.UNSIGNED_INT=5125;y.FLOAT=5126;y.HALF_FLOAT=5131;y.PositionKind="position";y.NormalKind="normal";y.TangentKind="tangent";y.UVKind="uv";y.UV2Kind="uv2";y.UV3Kind="uv3";y.UV4Kind="uv4";y.UV5Kind="uv5";y.UV6Kind="uv6";y.ColorKind="color";y.ColorInstanceKind="instanceColor";y.MatricesIndicesKind="matricesIndices";y.MatricesWeightsKind="matricesWeights";y.MatricesIndicesExtraKind="matricesIndicesExtra";y.MatricesWeightsExtraKind="matricesWeightsExtra";y.ANIMATIONTYPE_FLOAT=0;y.ANIMATIONTYPE_VECTOR3=1;y.ANIMATIONTYPE_QUATERNION=2;y.ANIMATIONTYPE_MATRIX=3;y.ANIMATIONTYPE_COLOR3=4;y.ANIMATIONTYPE_COLOR4=7;y.ANIMATIONTYPE_VECTOR2=5;y.ANIMATIONTYPE_SIZE=6;y.ShadowMinZ=0;y.ShadowMaxZ=1e4;y.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL=0;y.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL=1;us();us();sh();nn();nn();Cc();var po={"Garage/Headgear03":{uniform:[["_GarageLamp","vec4",0],["_GarageTorchDir","vec4",0],["_GaragePower","vec4",0],["_GarageHeroPoint","vec4",0],["_GarageMuzzle","vec4",0],["_GarageHeadlamps","vec4",0],["_GarageFlash","float",0],["_GarageInBay","float",0],["_GarageFocus","vec4",0],["_GarageFrame","vec4",0],["_GarageLook","vec4",0],["_GarageBayLight","sampler2D",0],["_GarageDistanceMap","sampler2D",0],["_GarageLightDepth","sampler2D",0],["_GarageDepthStep","float",0],["_GarageWindowOff","float",0],["_Cover","float",0]],surface:"Gear",frag:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
struct Input { vec4 color ; vec3 worldNormal; vec3 worldPos; vec3 chart; };

void surf(Input i, inout SurfaceOutput o) {
vec3 c=i.color.rgb;
vec3 n=normalize(i.worldNormal);
vec2 weave=vec2(i.chart.x+i.chart.z*.79,i.chart.y+i.chart.z*.38)*520.0;
float fade=1.-saturate(2.*max(fwidth(weave.x),fwidth(weave.y)));
float grain=sin(6.283*weave.x)*cos(6.283*weave.y);
c*=1.+fade*grain*mix(.025,.116,_Cover);
o.Albedo=c; o.Gloss=i.color.a; o.Specular=.18; o.Alpha=1.0;
o.Emission=LampOnSurface(i.worldPos,n,c);
if(_GarageInBay>.5) {
float edge=1.0-saturate(abs(dot(n,uCamFacing)));
o.Emission+=c*(GarageRoom(i.worldPos,n,true)+vec3(.051,.063,.078)*edge*edge);
}
}`},"Garage/HeroPilot":{uniform:[["_GarageLamp","vec4",0],["_GarageTorchDir","vec4",0],["_GaragePower","vec4",0],["_GarageHeroPoint","vec4",0],["_GarageMuzzle","vec4",0],["_GarageHeadlamps","vec4",0],["_GarageFlash","float",0],["_GarageInBay","float",0],["_GarageFocus","vec4",0],["_GarageFrame","vec4",0],["_GarageLook","vec4",0],["_GarageBayLight","sampler2D",0],["_GarageDistanceMap","sampler2D",0],["_GarageLightDepth","sampler2D",0],["_GarageDepthStep","float",0],["_GarageWindowOff","float",0],["_MainTex","sampler2D",0],["_SurfaceMap","sampler2D",0],["_BumpScale","float",0],["_Atlas","float",0],["_Gloss","float",0],["_Coverage","float",0],["_Cut0","vec4",0],["_Cut1","vec4",0],["_Cut2","vec4",0],["_Cut3","vec4",0]],surface:"Survivor",frag:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
float cut(vec3 p,vec4 w) {
vec3 d=(p-w.xyz)/max(.001,w.w);
float r=dot(d,d);
if(w.w<.001 || r>1.45) return 0.0;
float grain=sin(d.x*14.0+d.y*8.0)*sin(d.z*18.0-d.y*16.0);
return 1.0-smoothstep(.04,1.08,r+grain*.19);
}
struct Input { vec3 worldPos; vec2 uv_MainTex; vec4 color ; vec4 screenPos;
vec3 worldNormal;
};
void surf(Input IN, inout SurfaceOutput o) {
if (_Coverage<0.999) {
vec2 xy=floor(IN.screenPos.xy/max(IN.screenPos.w,0.00001)*_ScreenParams.xy);
float g_noise=fract(52.982*fract(dot(xy,vec2(0.06711056,0.00583715))));
clip(_Coverage-g_noise-0.0001);
}
vec2 uv=IN.uv_MainTex;
vec2 du=dFdx(uv),dv=dFdy(uv);
if (_Atlas>0.5) {
float k=floor(IN.color.a*255.0+0.5);
vec2 cell=vec2(mod(k,3.0),floor(k/3.0));
uv=(cell+(fract(uv)*496.0+8.0)/512.0)/3.0;
du*=496.0/1536.0;
dv*=496.0/1536.0;
}
uv.y=1.0-uv.y;
du.y=-du.y; dv.y=-dv.y;
float clarity=1.-_GarageLook.x*mix(.237,.154,saturate(_Atlas));
du*=clarity;dv*=clarity;
vec3 rgb=IN.color.rgb;
o.Albedo=textureGrad(_MainTex,uv,du,dv).rgb*rgb;
if(_Atlas>.5 && IN.color.a>.999)o.Albedo=rgb;
vec4 surfaceMap=textureGrad(_SurfaceMap,uv,du,dv);
vec2 slope=(surfaceMap.rg*255.0-128.0)*(_BumpScale/127.0);
o.Normal=normalize(vec3(slope,sqrt(max(1e-5,1.0-dot(slope,slope)))));
o.Albedo*=surfaceMap.a;
o.Gloss=saturate(surfaceMap.b*_Gloss)*.36;
o.Specular=.17;
if(_Cut0.w>0.0 || _Cut1.w>0.0 || _Cut2.w>0.0 || _Cut3.w>0.0){
float wet=max(max(cut(IN.worldPos,_Cut0),cut(IN.worldPos,_Cut1)),
max(cut(IN.worldPos,_Cut2),cut(IN.worldPos,_Cut3)));
vec3 bruise=mix(vec3(.33,.009,.006),vec3(.029,.002,.003),smoothstep(.75,.99,wet));
o.Albedo=mix(o.Albedo,bruise,saturate(wet*1.6));
o.Gloss+=wet*.22;
}
vec3 mappedNormal=normalize(WorldNormalVector(IN, o.Normal));
o.Emission=LampOnSurface(IN.worldPos,mappedNormal,o.Albedo);
if(_GarageInBay>.5) {
float edge=1.0-saturate(abs(dot(mappedNormal,uCamFacing)));
o.Emission+=o.Albedo*(GarageRoom(IN.worldPos,mappedNormal,true)+(vec3(.051,.063,.078)+_GarageLook.y*vec3(.075,.113,.154))*edge*edge);
}
o.Alpha=1.0;
}`},"Garage/NightRain":{uniform:[["_FocusClock","vec4",0],["_Look","vec4",0],["_Contacts","vec4",14],["_GarageFlash","float",0]],vert:`struct Input { vec4 seed; vec2 uv; vec2 mode; };
struct Output { vec4 pos; vec2 uv; vec4 data; vec2 world; };
bool dry(vec2 p) {
return p.x>=-10.77 && p.y<=5.7 &&
((p.x<=7.6 && p.y>=-10.17)||(p.x<=11.55 && p.y>=-.66));
}
float surfaceY(vec2 p){
if(_Look.w<.5 && p.y>5.7)return -.30;
float edge=max(0.,max(-.23-p.x,p.x-3.46));
float ramp=max(-.31,.006+(p.y+10.17)*.235-edge*.75);
return (p.y< -10.17 || (p.y< -2.0 && (p.x< -10.77||p.x>7.6)))?ramp:.006;
}


Output vert(Input i) {
Output o;
vec4 f=_FocusClock;
float kind=i.mode.x, seed=i.mode.y, t=f.z;
vec2 uv=i.uv, p;
vec3 q;
float alpha=f.w;
float life=0.0;
if(kind<1.5){
vec2 period=vec2(34.0,34.0);
p=(fract(i.seed.xy-f.xy/period)-.5)*period+f.xy;
float w=fract(t*(1.38+seed*.46)+i.seed.z);
alpha*=saturate((f.w+.2-seed)*8.0);
if(kind<.5){
float h=(1.-w)*9.;
vec2 wind=vec2(-.125+.026*sin(t*1.7),.033);
p+=h*wind;
vec2 offset=uv.y*wind*(.10+.10*seed);
vec2 cameraRight=normalize(vec2(_Look.y,-_Look.x)+vec2(.001,.001));
float width=mix(.0045,.013,_Look.w);
vec2 pos=p+offset+uv.x*cameraRight*width;
float floorHeight=surfaceY(p);
q=vec3(pos.x,floorHeight+max(0.,h+uv.y*(.10+.10*seed)),pos.y);
vec3 ray=mix(normalize(vec3(p.x,floorHeight+h,p.y)-_WorldSpaceCameraPos),_Look.xzy,_Look.w);
vec2 ground=p+ray.xz*h/max(.12,-ray.y);
if(dry(p)||dry(p+wind*.21)||dry(p-wind*.21)||dry(ground))alpha=0.0;
alpha*=smoothstep(0.,.2,h)*(1.-smoothstep(6.,9.,h));
alpha*=smoothstep(.48,2.1,distance(_WorldSpaceCameraPos,q));
} else {
life=w;
if(dry(p))alpha=0.0;
p+=uv*mix(.035,.185,w);
q=vec3(p.x,surfaceY(p)+.021,p.y);
}
} else if(kind<2.5){
p=i.seed.xz+uv*vec2(i.seed.y,i.seed.y*.55);
q=vec3(p.x,surfaceY(p)+.016,p.y);
} else {
vec4 hit=_Contacts[int(i.seed.x)];
life=(t-hit.w)/.41;
if(life<0.||life>=1.||(_Look.w<.5 && hit.z>5.7))alpha=0.0;
life=saturate(life);
p=hit.xz+uv*(.10+.36*life);
q=vec3(p.x,surfaceY(p)+.028,p.y);
}
o.world=q.xz;
o.pos=mul(UNITY_MATRIX_VP,vec4(q,1.0));
o.uv=uv;
o.data=vec4(kind,seed,life,alpha);
if(alpha<=0.0)o.pos=vec4(-2.0,-2.0,0.0,1.0);
return o;
}
out vec2 g_v_uv;
out vec4 g_v_data;
out vec2 g_v_world;
void main(){ initVertex();
Input localInput;
localInput.seed=localVertex;
localInput.uv=aUV0.xy;
localInput.mode=aUV1.xy;
Output vOut=vert(localInput);
g_v_uv=vOut.uv;
g_v_data=vOut.data;
g_v_world=vOut.world;
gl_Position=vOut.pos;
}`,frag:`struct Input { vec4 seed; vec2 uv; vec2 mode; };
struct Output { vec4 pos; vec2 uv; vec4 data; vec2 world; };
bool dry(vec2 p) {
return p.x>=-10.77 && p.y<=5.7 &&
((p.x<=7.6 && p.y>=-10.17)||(p.x<=11.55 && p.y>=-.66));
}
float surfaceY(vec2 p){
if(_Look.w<.5 && p.y>5.7)return -.30;
float edge=max(0.,max(-.23-p.x,p.x-3.46));
float ramp=max(-.31,.006+(p.y+10.17)*.235-edge*.75);
return (p.y< -10.17 || (p.y< -2.0 && (p.x< -10.77||p.x>7.6)))?ramp:.006;
}


vec4 frag(Output i) {
if(dry(i.world)) discard;
vec2 uv=i.uv;
float k=i.data.x,s=i.data.y,w=i.data.z,a=i.data.w;
vec3 col=vec3(.55,.69,.78);
if(k<.5){
a*=(1.-abs(uv.x))*(1.-uv.y*uv.y)*(.23+.24*s);
} else if(k>1.5&&k<2.5){
float t=_FocusClock.z;
vec2 r=uv+vec2(sin(uv.y*7.+s*26.),cos(uv.x*9.+s*19.))*.064;
float d=length(r);
float edge=1.-smoothstep(.68,.92,d);
float ripple=sin(34.*uv.y+sin(12.*uv.x+t*2.)*2.+t*3.);
float glint=pow(saturate(.45+.54*ripple),5.)*smoothstep(-.65,.8,uv.y);
col=mix(vec3(.075,.155,.22),vec3(.41,.65,.82),.24+.64*glint);
a*=edge*(.43+.28*glint);
} else {
float d=length(uv);
float ring=1.-smoothstep(.022,.13,abs(d-.72));
float spray=k>2.5?pow(saturate(sin(uv.x*27.+s)*cos(uv.y*31.)),4.)*(1.-smoothstep(.41,.95,d)):0.;
a*=saturate(ring*.48+spray*.95)*(1.-w)*(k>2.5?1.:.47);
}
return vec4(col+vec3(.25,.27,.3)*_GarageFlash,saturate(a));
}
in vec2 g_v_uv;
in vec4 g_v_data;
in vec2 g_v_world;
void main(){ Output i;
i.pos=gl_FragCoord;
i.uv=g_v_uv;
i.data=g_v_data;
i.world=g_v_world;
outputColor=frag(i);
}`},"Garage/Powder":{uniform:[["_Age","float",0],["_GarageFrame","vec4",0],["_GaragePower","vec4",0]],vert:`struct Vary {vec4 pos;vec2 uv;};


Vary vert(vec4 vertex){
Vary o;
vec3 c=UnityObjectToViewPos(vec3(0.0,0.0,0.0));
c.xy+=vertex.xy*length(unity_ObjectToWorld[0].xyz);
o.pos=mul(UNITY_MATRIX_P,vec4(c,1.0));
o.uv=vertex.xy*2.0;
return o;
}
out vec2 g_v_uv;
void main(){ initVertex();

Vary vOut=vert(localVertex);
g_v_uv=vOut.uv;
gl_Position=vOut.pos;
}`,frag:`struct Vary {vec4 pos;vec2 uv;};


void frag(Vary i,out vec4 result){
vec2 q=i.uv;
float r=dot(q,q);
float glow=saturate(1.0-_Age*9.0);
if(_GarageFrame.x>.5){
vec2 p=q;
p.x+=.105*sin(6.*p.y+3.1*_Age)*_Age;
vec2 first=p+vec2(-.16,.08);
vec2 second=p+vec2(.18,-.21);
float a=saturate(1.-dot(first,first)*1.6);
float b=saturate(1.-dot(second,second)*2.7);
float density=(.7*a*a+.48*b*b)*(.8+.2*sin(p.x*11.+p.y*6.-5.*_Age));
float rim=1.-smoothstep(.68,1.,r);
float flare=pow(saturate(1.-r*1.8),3.)*(.54+.46*abs(cos(atan(q.y,q.x+1.e-7)*3.)));
vec3 haze=mix(vec3(.22,.27,.34),vec3(.53,.51,.47),_GaragePower.y);
{result=vec4(mix(haze,vec3(1.,.53,.1),glow),
saturate(1.95*glow*flare+.42*density*(1.-_Age))*rim);return;}
}
float spark=pow(saturate(1.-r),3.)*(.46+.54*abs(cos(atan(q.y,q.x+1.e-7)*3.)));
float haze=saturate(1.-r)*saturate(1.-r)*(.78+.18*sin(9.0*q.x+4.0*q.y+6.0*_Age));
{result=vec4(mix(vec3(.54,.55,.57),vec3(1.,.53,.1),glow),
saturate(1.95*glow*spark+.29*haze*(1.-_Age)));return;}
}
in vec2 g_v_uv;
void main(){ Vary i;
i.pos=gl_FragCoord;
i.uv=g_v_uv;
frag(i,outputColor);
}`},"Garage/WorkshopAir":{uniform:[["_GarageLamp","vec4",0],["_GarageTorchDir","vec4",0],["_GaragePower","vec4",0],["_GarageHeroPoint","vec4",0],["_GarageMuzzle","vec4",0],["_GarageHeadlamps","vec4",0],["_GarageFlash","float",0],["_GarageInBay","float",0],["_GarageFocus","vec4",0],["_GarageFrame","vec4",0],["_GarageLook","vec4",0],["_GarageBayLight","sampler2D",0],["_GarageDistanceMap","sampler2D",0],["_GarageLightDepth","sampler2D",0],["_GarageDepthStep","float",0],["_GarageWindowOff","float",0],["_Air","vec4",0]],vert:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
struct Input { vec3 seed; vec2 corner; vec2 mode; };
struct Output { vec4 pos; vec2 edge; vec3 scatter; };


void vert(Input i,out Output o)
{

o.pos=vec4(-2.0,-2.0,0.0,1.0);
o.edge=i.corner;
o.scatter=vec3(0.0);
float live=_GaragePower.y;
vec3 sky=vec3(.43,.71,1.)*(1.+_GarageFlash*.7);
vec3 amber=vec3(1.,.61,.28)*live;
if(i.mode.x>1.5){
if(_Air.w<.5)return;
float t=i.corner.y*.5+.5;
vec3 p=vec3(5.36+.44*t+i.corner.x*(.97+.39*t),2.21-1.83*t,5.51-3.74*t);
o.pos=UnityWorldToClipPos(p);
o.scatter=sky*.024+amber*.011;
return;
}
bool window=i.mode.x<.5;
if(window?_Air.y<.5:(_Air.z<.5||_GarageTorchDir.w<.5))return;
float phase=6.283185*i.mode.y;
float a=phase+_Air.x*(.37+.24*i.seed.y);
vec3 drift=vec3(.114*sin(a),.084*cos(.73*a+phase),.139*sin(.61*a+phase));
vec3 world=vec3(0.);
vec3 light=vec3(0.);
if(window){
float t=i.seed.z;
world=vec3(5.36+.44*t+(i.seed.x-.5)*(1.72+t),1.84-1.05*t+(i.seed.y-.5)*1.24,5.31-3.54*t)+drift;
vec2 toLift=world.xz-vec2(4.87,4.83);
float warm=saturate(1.-dot(toLift,toLift)*.116)*live;
light=mix(sky,vec3(1.,.68,.37),warm)*(.72+.13*live);
}else{
vec2 center=_GarageLamp.xz+3.25*_GarageTorchDir.xy;
vec2 xz=9.6*(i.seed.xz+floor(center/9.6-i.seed.xz+.5));
world=vec3(xz.x,.15+1.73*i.seed.y,xz.y)+drift;
vec2 d=world.xz-_GarageLamp.xz;
float d2=dot(d,d);
if(d2>=40.96||world.x< -10.65||world.z>5.56||world.z< -10.04||
world.x>11.4||(world.x>7.44&&world.z<-.51))return;
float lit=GarageBeam(world,.33)*(1.-smoothstep(24.,40.96,d2));
if(lit<.018)return;
light=vec3(1.,.86,.64)*sqrt(lit)*(.81+.09*_GarageTorchDir.z);
}
o.pos=UnityWorldToClipPos(world);
float size=fract(17.31*i.mode.y);
float radius=clamp((.008+.015*size)*_ScreenParams.y*abs(UNITY_MATRIX_P[1][1])*.5/max(.01,o.pos.w),1.13,3.35);
o.pos.xy+=i.corner*(2.*radius*o.pos.w/_ScreenParams.xy);
o.scatter=light*(.21+.34*size)*(.84+.16*sin(.86*a+phase));
return;
}
out vec2 g_v_edge;
out vec3 g_v_scatter;
void main(){ initVertex();
Input localInput;
localInput.seed=localVertex.xyz;
localInput.corner=aUV0.xy;
localInput.mode=aUV1.xy;
Output vOut;vert(localInput,vOut);
g_v_edge=vOut.edge;
g_v_scatter=vOut.scatter;
gl_Position=vOut.pos;
}`,frag:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
struct Input { vec3 seed; vec2 corner; vec2 mode; };
struct Output { vec4 pos; vec2 edge; vec3 scatter; };


vec4 frag(Output i)
{
float f=saturate(1.-dot(i.edge,i.edge));
return vec4(i.scatter*f*f,0.0);
}
in vec2 g_v_edge;
in vec3 g_v_scatter;
void main(){ Output i;
i.pos=gl_FragCoord;
i.edge=g_v_edge;
i.scatter=g_v_scatter;
outputColor=frag(i);
}`},"Garage/Coupe":{uniform:[["_GarageLamp","vec4",0],["_GarageTorchDir","vec4",0],["_GaragePower","vec4",0],["_GarageHeroPoint","vec4",0],["_GarageMuzzle","vec4",0],["_GarageHeadlamps","vec4",0],["_GarageFlash","float",0],["_GarageInBay","float",0],["_GarageFocus","vec4",0],["_GarageFrame","vec4",0],["_GarageLook","vec4",0],["_GarageBayLight","sampler2D",0],["_GarageDistanceMap","sampler2D",0],["_GarageLightDepth","sampler2D",0],["_GarageDepthStep","float",0],["_GarageWindowOff","float",0],["_GarageBayProbe","samplerCube",0],["_GarageYardProbe","samplerCube",0],["_GarageSill","sampler2D",0],["_GarageSurfaces","float",0],["_GarageCarContact","vec4",0],["_Opacity","float",0],["_Glow","float",0]],vert:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
vec3 SurfaceEye(vec3 world){
return normalize(mix(_WorldSpaceCameraPos.xyz-world,uCamFacing,unity_OrthoParams.w));
}
vec3 ShopReflection(vec3 world,vec3 ray,float mip){
float inside=smoothstep(-11.56,-8.84,world.z);
vec3 yard=texCUBElod(_GarageYardProbe,vec4(ray,mip)).rgb;
vec3 p=clamp(world,vec3(-10.6,-.28,-10.65),vec3(11.45,3.8,5.55));
vec3 wall=mix(vec3(-10.75,-.32,-10.7),vec3(11.6,4.,5.7),step(0.,ray));
vec3 lengths=abs(wall-p)/max(abs(ray),.001);
vec3 box=p+ray*min(lengths.x,min(lengths.y,lengths.z))-vec3(1.62,1.42,-6.45);
vec3 room=texCUBElod(_GarageBayProbe,vec4(box,mip)).rgb;
return mix(yard,room,inside);
}
float Strip(vec3 world,vec3 ray,vec2 centre,float width){
vec2 q=(world.xz-centre)*max(.01,ray.y)+ray.xz*max(.1,3.15-world.y);
q.x=max(abs(q.x)-1.34*ray.y,0.);
float x=dot(q,q)/(width*width);
return saturate(ray.y*3.)/(1.+x*(1.+x));
}
vec3 StripLight(vec3 world,vec3 ray,float width){
float lamps=Strip(world,ray,vec2(1.30,-5.25),width)
+Strip(world,ray,vec2(.28,-4.05),width*.77)
+Strip(world,ray,vec2(1.62,-8.94),width*.86);
return vec3(1.,.79,.52)*(_GaragePower.y*lamps*smoothstep(-12.2,-10.3,world.z));
}
float CarContact(vec3 world){
vec2 delta=world.xz-_GarageCarContact.xy;
vec2 f=_GarageCarContact.zw;
vec2 q=abs(vec2(dot(delta,vec2(f.y,-f.x)),dot(delta,f)));
vec2 d=max(q-vec2(.56,1.52),0.)*vec2(1.5,1.31);
float shade=saturate(1.-dot(d,d));
return 1.-.56*shade*shade*dot(f,f);
}
vec3 WetEntry(vec3 world,vec3 rgb,float beam){
vec2 uv=(world.xz-vec2(1.62,-8.))/vec2(6.,12.)+.5;
if(any(greaterThan(abs(uv-.5),vec2(.5)))||world.y>.085)return rgb;
vec4 water=tex2Dlod(_GarageSill,vec4(uv,0.0,_GarageSurfaces<1.5?1.:0.));
float wet=water.r;
if(wet<.005)return rgb;
vec3 n=normalize(vec3((water.g-.5)*.177,1.,(water.b-.5)*.21));
vec3 eye=SurfaceEye(world);
vec3 ray=reflect(-eye,n);
float edge=1.-saturate(dot(n,eye));
vec3 reflected=ShopReflection(world,ray,mix(3.9,1.55,wet));
vec3 light=StripLight(world,ray,.43-.18*wet);
vec3 glint=vec3(.81,.9,1.)*(_GarageFlash*.19+GarageCarBeams(world)*.12)
+vec3(1.,.85,.61)*beam*(.025+.15*water.g);
vec3 pool=reflected*(.27+.55*edge*edge)+light*.39+glint;
float fresnel=edge*(.55+.45*edge);
float glaze=_GarageLook.y*(.24+.38*fresnel)*(.62+.5*water.g);
return rgb*(1.-.33*wet-.23*water.a)+wet*(pool+glaze*(pool+light*.37));
}
vec3 LiftFinish(vec3 world,vec3 n,vec3 rgb,float beam,float wear,float metal){
vec3 eye=SurfaceEye(world);
vec3 ray=reflect(-eye,n);
float edge=1.-saturate(abs(dot(eye,n)));
float rim=edge*edge;
float polish=mix(.17,.55,metal)*mix(.62,1.,wear);
vec3 ambient=ShopReflection(world,ray,mix(4.5,2.4,metal));
float glint=Strip(world,ray,vec2(4.87,4.83),.54)*_GaragePower.y;
vec3 light=vec3(1.,.78,.53)*(glint+.22*beam);
return rgb+polish*(ambient*(.26+.54*rim)+light*.35);
}
struct InputV {vec4 p;vec3 n;vec4 color;};
struct OutputV {vec4 p;vec3 n;vec3 world;vec3 pigment;float finish;};


OutputV vert(InputV v)
{
OutputV o;
o.p=UnityObjectToClipPos(v.p);
o.n=UnityObjectToWorldNormal(v.n);
o.world=mul(unity_ObjectToWorld,v.p).xyz;
o.pigment=v.color.rgb;
o.finish=v.color.a;
return o;
}
out vec3 g_v_n;
out vec3 g_v_world;
out vec3 g_v_pigment;
out float g_v_finish;
void main(){ initVertex();
InputV localInput;
localInput.p=localVertex;
localInput.n=localNormal.xyz;
localInput.color=aTint;
OutputV vOut=vert(localInput);
g_v_n=vOut.n;
g_v_world=vOut.world;
g_v_pigment=vOut.pigment;
g_v_finish=vOut.finish;
gl_Position=vOut.p;
}`,frag:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
vec3 SurfaceEye(vec3 world){
return normalize(mix(_WorldSpaceCameraPos.xyz-world,uCamFacing,unity_OrthoParams.w));
}
vec3 ShopReflection(vec3 world,vec3 ray,float mip){
float inside=smoothstep(-11.56,-8.84,world.z);
vec3 yard=texCUBElod(_GarageYardProbe,vec4(ray,mip)).rgb;
vec3 p=clamp(world,vec3(-10.6,-.28,-10.65),vec3(11.45,3.8,5.55));
vec3 wall=mix(vec3(-10.75,-.32,-10.7),vec3(11.6,4.,5.7),step(0.,ray));
vec3 lengths=abs(wall-p)/max(abs(ray),.001);
vec3 box=p+ray*min(lengths.x,min(lengths.y,lengths.z))-vec3(1.62,1.42,-6.45);
vec3 room=texCUBElod(_GarageBayProbe,vec4(box,mip)).rgb;
return mix(yard,room,inside);
}
float Strip(vec3 world,vec3 ray,vec2 centre,float width){
vec2 q=(world.xz-centre)*max(.01,ray.y)+ray.xz*max(.1,3.15-world.y);
q.x=max(abs(q.x)-1.34*ray.y,0.);
float x=dot(q,q)/(width*width);
return saturate(ray.y*3.)/(1.+x*(1.+x));
}
vec3 StripLight(vec3 world,vec3 ray,float width){
float lamps=Strip(world,ray,vec2(1.30,-5.25),width)
+Strip(world,ray,vec2(.28,-4.05),width*.77)
+Strip(world,ray,vec2(1.62,-8.94),width*.86);
return vec3(1.,.79,.52)*(_GaragePower.y*lamps*smoothstep(-12.2,-10.3,world.z));
}
float CarContact(vec3 world){
vec2 delta=world.xz-_GarageCarContact.xy;
vec2 f=_GarageCarContact.zw;
vec2 q=abs(vec2(dot(delta,vec2(f.y,-f.x)),dot(delta,f)));
vec2 d=max(q-vec2(.56,1.52),0.)*vec2(1.5,1.31);
float shade=saturate(1.-dot(d,d));
return 1.-.56*shade*shade*dot(f,f);
}
vec3 WetEntry(vec3 world,vec3 rgb,float beam){
vec2 uv=(world.xz-vec2(1.62,-8.))/vec2(6.,12.)+.5;
if(any(greaterThan(abs(uv-.5),vec2(.5)))||world.y>.085)return rgb;
vec4 water=tex2Dlod(_GarageSill,vec4(uv,0.0,_GarageSurfaces<1.5?1.:0.));
float wet=water.r;
if(wet<.005)return rgb;
vec3 n=normalize(vec3((water.g-.5)*.177,1.,(water.b-.5)*.21));
vec3 eye=SurfaceEye(world);
vec3 ray=reflect(-eye,n);
float edge=1.-saturate(dot(n,eye));
vec3 reflected=ShopReflection(world,ray,mix(3.9,1.55,wet));
vec3 light=StripLight(world,ray,.43-.18*wet);
vec3 glint=vec3(.81,.9,1.)*(_GarageFlash*.19+GarageCarBeams(world)*.12)
+vec3(1.,.85,.61)*beam*(.025+.15*water.g);
vec3 pool=reflected*(.27+.55*edge*edge)+light*.39+glint;
float fresnel=edge*(.55+.45*edge);
float glaze=_GarageLook.y*(.24+.38*fresnel)*(.62+.5*water.g);
return rgb*(1.-.33*wet-.23*water.a)+wet*(pool+glaze*(pool+light*.37));
}
vec3 LiftFinish(vec3 world,vec3 n,vec3 rgb,float beam,float wear,float metal){
vec3 eye=SurfaceEye(world);
vec3 ray=reflect(-eye,n);
float edge=1.-saturate(abs(dot(eye,n)));
float rim=edge*edge;
float polish=mix(.17,.55,metal)*mix(.62,1.,wear);
vec3 ambient=ShopReflection(world,ray,mix(4.5,2.4,metal));
float glint=Strip(world,ray,vec2(4.87,4.83),.54)*_GaragePower.y;
vec3 light=vec3(1.,.78,.53)*(glint+.22*beam);
return rgb+polish*(ambient*(.26+.54*rim)+light*.35);
}
struct InputV {vec4 p;vec3 n;vec4 color;};
struct OutputV {vec4 p;vec3 n;vec3 world;vec3 pigment;float finish;};


vec4 frag(OutputV i, float face)
{
vec3 normal=normalize(i.n)*(face>0.0?1.0:-1.0);
vec3 eye=normalize(UnityWorldSpaceViewDir(i.world));
float beam=GarageBeam(i.world)*(.24+.87*GarageFacing(normal,_GarageLamp.xyz-i.world));
float sun=saturate(dot(normal,vec3(.48,.79,-.38)));
float rim=pow(1.0-saturate(dot(normal,eye)),3.0);
float indoors=smoothstep(-10.5,-9.9,i.world.z);
float power=indoors*(_GaragePower.y+.17*_GaragePower.z);
vec3 light=vec3(.37,.44,.55)*(.72+.6*sun+.55*_GarageFlash)
+vec3(1.0,.84,.6)*(.46*power+.87*beam)*(.69+.31*normal.y);
light+=GarageRoom(i.world,normal,true)*.46;
vec3 shine=reflect(-eye,normal);
float gloss=pow(saturate(dot(shine,vec3(.48,.79,-.38))),20.0);
vec3 rgb=i.pigment*(light+_Glow)+vec3(.49,.65,.82)*(.22*rim+.31*gloss)*(.4+i.pigment.g);
if(_GarageSurfaces>.5){
float coat=smoothstep(.04,.31,i.finish);
float pane=smoothstep(.79,.98,i.finish);
float chrome=coat*(1.-smoothstep(.38,.57,i.finish));
rgb=mix(i.pigment*(light+_Glow),rgb,.18+.62*coat);
if(coat>.01){
vec3 v=SurfaceEye(i.world);
vec3 r=reflect(-v,normal);
float edge=1.-saturate(abs(dot(normal,v)));
float fresnel=edge*edge;
vec3 env=ShopReflection(i.world,r,2.4-1.6*pane-.92*chrome);
vec3 strips=StripLight(i.world,r,.255-.12*pane);
vec3 wet=env*(.32+.34*fresnel+.24*chrome)+strips*.39;
vec3 reflected=mix(wet,env*(.94+.9*fresnel)+strips*.78,pane);
reflected=LinearToGammaSpace(reflected);
rgb=mix(rgb,rgb*.88+reflected*(.32+.55*pane+.28*chrome),coat);
}
}
rgb=GammaToLinearSpace(rgb);
return vec4(rgb,_Opacity);
}
in vec3 g_v_n;
in vec3 g_v_world;
in vec3 g_v_pigment;
in float g_v_finish;
void main(){ OutputV i;
i.p=gl_FragCoord;
i.n=g_v_n;
i.world=g_v_world;
i.pigment=g_v_pigment;
i.finish=g_v_finish;
outputColor=frag(i,gl_FrontFacing?-1.:1.);
}`},"Garage/ChaseWater":{uniform:[["_MainTex","sampler2D",0],["_Canopy","sampler2D",0],["_Chase","vec4",0],["_GarageHeroPoint","vec4",0],["_GarageTorchDir","vec4",0],["_GarageFlash","float",0],["_BootAt","vec4",7],["_BootAxis","vec4",7]],vert:`struct App {vec4 vertex; vec4 info;};
struct Pixel {vec4 clipPos;vec3 world;vec4 info;float fade;};


Pixel vert(App v){
Pixel o;
vec3 pos=v.vertex.xyz;
float type=v.info.z;
float opacity=1.0;
vec2 uv=v.info.xy;
float life=0.0;
if(type>.5){
int slot=int(v.info.w);
vec4 boot=_BootAt[slot];
vec2 forward=_BootAxis[slot].xy;
vec2 side=vec2(forward.y,-forward.x);
float age=max(0.,_Chase.x-boot.z);
vec2 root=boot.xy;
if(type<1.5){
life=age/1.94;
pos.xz=root+side*(uv.x*.081*boot.w)+forward*(uv.y*.166);
pos.y=-.295;
opacity=1.-smoothstep(.18,1.,life);
}else{
vec3 seed=v.vertex.xyz;
float theta=seed.x*6.2831853;
vec2 direction=side*sin(theta)+forward*cos(theta);
vec2 velocity=direction*(.49+seed.z*1.22)-forward*.49;
float speed=.68+seed.y*1.68;
float s=age-.045*seed.z;
life=s*(4.905/speed);
vec2 xz=root+direction*.076+s*velocity;
pos=vec3(xz.x,-.292+s*(speed-4.905*s),xz.y);
vec3 travel=vec3(velocity.x,speed-9.81*s,velocity.y);
vec3 ray=normalize(pos-_WorldSpaceCameraPos.xyz);
vec3 right=cross(travel,ray);
right*=inversesqrt(.0001+dot(right,right));
float width=.004+.008*seed.z;
pos+=right*width*uv.x+cross(ray,right)*uv.y*(width+.01*length(travel));
opacity=step(0.,s)*(1.-smoothstep(.72,1.,life))*(.45+.5*seed.y);
}
}
o.world=pos;
o.clipPos=UnityWorldToClipPos(pos);
if(opacity<=0.0)o.clipPos=vec4(-2.0,-2.0,0.0,1.0);
o.info=vec4(uv,type,life);
vec3 delta=pos-_WorldSpaceCameraPos;
o.fade=opacity*smoothstep(0.,.78,_Chase.x)*_Chase.w*exp(-_Chase.z*dot(delta,delta));
return o;
}
out vec3 g_v_world;
out vec4 g_v_info;
out float g_v_fade;
void main(){ initVertex();
App localInput;
localInput.vertex=localVertex;
localInput.info=aUV0;
Pixel vOut=vert(localInput);
g_v_world=vOut.world;
g_v_info=vOut.info;
g_v_fade=vOut.fade;
gl_Position=vOut.clipPos;
}`,frag:`struct App {vec4 vertex; vec4 info;};
struct Pixel {vec4 clipPos;vec3 world;vec4 info;float fade;};


vec4 frag(Pixel i) {
vec2 uv=i.info.xy;
vec3 rgb;
float a=i.fade;
float flash=_GarageFlash;
if(i.info.z>1.5){
float r=dot(uv,uv);
rgb=vec3(.24,.51,.77)*(.9+flash)+.43*saturate(.6-uv.x-uv.y);
a*=1.-smoothstep(.22,1.,r);
}else if(i.info.z>.5){
vec2 q=uv*vec2(1.11,1.);
q.x+=.12*sin(q.y*3.);
float toe=length((q-vec2(.02,.32))*vec2(1.16,1.56));
float heel=length((q-vec2(0.,-.57))*vec2(1.38,2.54));
float sole=min(toe,heel);
float tread=smoothstep(.18,.41,abs(fract(uv.y*6.+.7*abs(uv.x))-.5));
a*=(1.-smoothstep(.78,1.,sole))*(.68-.31*tread);
rgb=mix(vec3(.003,.008,.011),vec3(.09,.18,.23),smoothstep(.67,.95,sole))*(1.+flash);
}else{
vec2 p=i.world.xz;
float t=_Chase.x;
vec3 grit=texture(_MainTex,p*.63).rgb;
vec2 undulation=texture(_MainTex,p*vec2(.16,.33)+vec2(-.015,.04)*t).rg-.5;
float bank=uv.x+.27*(grit.r-.5)+.19*undulation.y;
a*=.85*(1.-smoothstep(.59,.98,bank));
vec2 grid=p*2.35;
vec3 rand=tex2Dlod(_MainTex,vec4((floor(grid)+.5)/256.,0.0,0.0)).rgb;
vec2 offset=fract(grid)-.37-.26*rand.xy;
float age=fract(t*1.58+rand.z*4.8);
float radius=length(offset);
float wave=radius-.31*age;
float ripple=sin(wave*100.)*(1.-smoothstep(.02,.09,abs(wave)))*age*(1.-age)*4.;
vec2 slope=undulation*.079+.066*ripple*offset/max(.02,radius);
vec3 normal=normalize(vec3(slope.x,1.0,slope.y));
vec3 eye=normalize(_WorldSpaceCameraPos-i.world);
vec3 ray=reflect(-eye,normal);
float fresnel=1.-saturate(dot(normal,eye));
vec2 canopy=(p+ray.xz*min(14.,4.1/max(.08,ray.y))+vec2(10.,0.))/vec2(32.,64.);
float sky=texture(_Canopy,canopy).r;
vec3 reflected=vec3(.067,.174,.263)*(.26+sky*1.07)*(1.+2.35*flash);
float distanceToSign=(p.y-6.15)/max(.003,-ray.z);
vec2 signAt=p.xx*vec2(1.,0.)+vec2(0.,i.world.y)+ray.xy*distanceToSign;
vec2 extent=abs(signAt-vec2(7.08,3.55));
float glow=(1.-smoothstep(3.15,3.96,extent.x))*(1.-smoothstep(.23,1.3,extent.y));
reflected+=vec3(1.,.31,.054)*glow*_Chase.y*step(.003,-ray.z);
vec2 beam=p-_GarageHeroPoint.xz;
float cone=dot(_GarageTorchDir.xy,beam)/max(.05,length(beam));
float torch=smoothstep(.87,.99,cone)*(1.-smoothstep(2.,7.,length(beam)));
rgb=mix(vec3(.009,.021,.028)*(.72+grit.b),reflected,.22+.74*fresnel*fresnel)
+vec3(.15,.166,.162)*torch*(.52+grit.g*.51)
+vec3(.041,.08,.12)*saturate(ripple)*(1.+flash);
}
return vec4(rgb,saturate(a));
}
in vec3 g_v_world;
in vec4 g_v_info;
in float g_v_fade;
void main(){ Pixel i;
i.clipPos=gl_FragCoord;
i.world=g_v_world;
i.info=g_v_info;
i.fade=g_v_fade;
outputColor=frag(i);
}`},"Garage/ChaseWoods":{uniform:[["_MainTex","sampler2D",0],["_GarageHeroPoint","vec4",0],["_GarageTorchDir","vec4",0],["_Chase","vec4",0],["_GarageFocus","vec4",0],["_GarageFlash","float",0]],vert:`struct App {
vec4 vertex;
vec3 normal;
vec2 uv;
vec4 color;
};
struct Pixel {
vec4 pos;
vec3 world;
vec2 uv;
vec3 normal;
vec3 color;
};


Pixel vert(App v)
{
Pixel o;
o.world=mul(unity_ObjectToWorld,v.vertex).xyz;
o.pos=UnityWorldToClipPos(o.world);
o.uv=v.uv;
o.normal=UnityObjectToWorldNormal(v.normal);
o.color=v.color.rgb*v.color.rgb*4.0;
return o;
}
out vec3 g_v_world;
out vec2 g_v_uv;
out vec3 g_v_normal;
out vec3 g_v_color;
void main(){ initVertex();
App localInput;
localInput.vertex=localVertex;
localInput.normal=localNormal.xyz;
localInput.uv=aUV0.xy;
localInput.color=aTint;
Pixel vOut=vert(localInput);
g_v_world=vOut.world;
g_v_uv=vOut.uv;
g_v_normal=vOut.normal;
g_v_color=vOut.color;
gl_Position=vOut.pos;
}`,frag:`struct App {
vec4 vertex;
vec3 normal;
vec2 uv;
vec4 color;
};
struct Pixel {
vec4 pos;
vec3 world;
vec2 uv;
vec3 normal;
vec3 color;
};


vec4 frag(Pixel i)
{
vec3 delta=i.world-_WorldSpaceCameraPos;
float d2=dot(delta,delta);
float blur=1.38*smoothstep(1.8,9.,sqrt(d2)-_GarageFocus.x);
vec3 bark=tex2Dbias(_MainTex,vec4(i.uv,0.0,blur)).rgb;
vec2 grain=abs(fract(i.uv*vec2(1.5,1.97)+vec2(.09,.23))*2.0-1.0);
vec3 fissure=tex2Dbias(_MainTex,vec4(grain,0.0,blur)).rgb;
float nearFade=1.0-smoothstep(2.8,9.,sqrt(d2));
vec3 n=normalize(i.normal);
vec3 dx=dFdx(delta), dy=dFdy(delta);
vec3 a=cross(dy,n), b=cross(n,dx);
float det=dot(dx,a);
float h=.0045*saturate(7.*bark.g)+.0024*saturate(9.*fissure.g);
vec3 grad=(dFdx(h)*a+dFdy(h)*b)*sign(det)/max(abs(det),.0000003);
n=normalize(n-grad*(nearFade*inversesqrt(1.+dot(grad,grad))));
vec3 ray=delta*inversesqrt(max(d2,.00001));
vec3 l=i.world-_GarageHeroPoint.xyz;
float beam=smoothstep(.84,.98,dot(l.xz,_GarageTorchDir.xy)/max(.001,length(l.xz)))*(1.0-smoothstep(2.,7.,length(l)));
vec3 key=vec3(.45,.43,-.78);
float sky=abs(dot(n,vec3(-.56,.73,.39)));
vec3 light=vec3(.19,.34,.51)*(.58+sky*.98+saturate(dot(n,key))*.56+_GarageFlash*2.8)+vec3(.94,.93,.86)*beam;
float grains=mix(1.,.80+.42*saturate(fissure.g*11.),nearFade);
vec3 rgb=bark*i.color*light*grains;
vec3 H=key-ray;
float glint=saturate(dot(n,H)*inversesqrt(max(.00001,dot(H,H))));
float rain=mix(.26,1.,saturate(_Chase.w));
float gloss=pow(glint,21.)*(.61+.92*saturate(12.*bark.g));
rgb+=gloss*vec3(.057,.099,.141)*rain*(1.+1.65*_GarageFlash);
vec3 mist=mix(vec3(.006,.029,.053),vec3(.2,.42,.6),_GarageFlash);
rgb=mix(mist,rgb,exp(-_Chase.z*d2))*smoothstep(0.,.78,_Chase.x);
return vec4(rgb,1.0);
}
in vec3 g_v_world;
in vec2 g_v_uv;
in vec3 g_v_normal;
in vec3 g_v_color;
void main(){ Pixel i;
i.pos=gl_FragCoord;
i.world=g_v_world;
i.uv=g_v_uv;
i.normal=g_v_normal;
i.color=g_v_color;
outputColor=frag(i);
}`},"Garage/Forecourt":{uniform:[["_Chase","vec4",0],["_GarageFlash","float",0]],vert:`struct App {vec4 vertex;vec4 color;};
struct Pixel {vec4 pos;vec3 light;vec4 surface;};


Pixel vert(App v){
Pixel o;
vec3 world=mul(unity_ObjectToWorld,v.vertex).xyz;
o.pos=UnityWorldToClipPos(world);
o.surface=vec4(world,v.color.a);
vec3 d=world-_WorldSpaceCameraPos;
vec3 rgb=v.color.rgb*v.color.rgb;
if(v.color.a>.95){
float live=v.color.a>.995?_Chase.y:.6+.4*_Chase.y;
rgb*=.055+1.85*live;
}else if(v.color.a>.4)rgb*=1.24;
else rgb*=world.z<4.0?.76:(.51+.65*_GarageFlash);
vec3 mist=mix(vec3(.006,.029,.053),vec3(.2,.42,.6),_GarageFlash);
o.light=mix(mist,rgb,exp(-_Chase.z*dot(d,d)));
return o;
}
out vec3 g_v_light;
out vec4 g_v_surface;
void main(){ initVertex();
App localInput;
localInput.vertex=localVertex;
localInput.color=aTint;
Pixel vOut=vert(localInput);
g_v_light=vOut.light;
g_v_surface=vOut.surface;
gl_Position=vOut.pos;
}`,frag:`struct App {vec4 vertex;vec4 color;};
struct Pixel {vec4 pos;vec3 light;vec4 surface;};


vec4 frag(Pixel i){
vec2 xy=i.surface.xy;
if(i.surface.w>.19&&i.surface.w<.24){
float band=saturate(1.-abs(xy.y-3.54)*2.65);
float warm=smoothstep(6.14,6.73,xy.x);
i.light+=band*mix(vec3(.016,.038,.053),vec3(.103,.037,.006)*_Chase.y,warm);
}
if(i.surface.w<.4){
float wear=.912+.056*sin(xy.y*126.)+.032*cos(dot(xy,vec2(165.1,267.3)));
if(i.surface.z<4.)wear*=.56+.59*saturate(1.-abs(xy.x-5.45));
i.light*=wear;
}
return vec4(i.light,1.0);
}
in vec3 g_v_light;
in vec4 g_v_surface;
void main(){ Pixel i;
i.pos=gl_FragCoord;
i.light=g_v_light;
i.surface=g_v_surface;
outputColor=frag(i);
}`},"Garage/Forest":{uniform:[["_MainTex","sampler2D",0],["_Canopy","sampler2D",0],["_GarageHeroPoint","vec4",0],["_GarageTorchDir","vec4",0],["_Chase","vec4",0],["_GarageFocus","vec4",0],["_GarageFlash","float",0],["_Ground","float",0],["_Cutout","float",0],["_Letters","float",0]],vert:`struct App {vec4 vertex;vec3 normal;vec2 uv;vec4 color;};
struct Pixel {vec4 pos;vec3 world;vec2 uv;vec3 normal;vec3 color;};


Pixel vert(App v){
Pixel o;
o.world=mul(unity_ObjectToWorld,v.vertex).xyz;
o.world.x+=_Cutout*.041*sin(_Chase.x*2.03+o.world.z*.74)*saturate(v.uv.y);
o.pos=UnityWorldToClipPos(o.world);
o.uv=v.uv;
o.normal=UnityObjectToWorldNormal(v.normal);
o.color=v.color.rgb*v.color.rgb*4.0;
return o;
}
out vec3 g_v_world;
out vec2 g_v_uv;
out vec3 g_v_normal;
out vec3 g_v_color;
void main(){ initVertex();
App localInput;
localInput.vertex=localVertex;
localInput.normal=localNormal.xyz;
localInput.uv=aUV0.xy;
localInput.color=aTint;
Pixel vOut=vert(localInput);
g_v_world=vOut.world;
g_v_uv=vOut.uv;
g_v_normal=vOut.normal;
g_v_color=vOut.color;
gl_Position=vOut.pos;
}`,frag:`struct App {vec4 vertex;vec3 normal;vec2 uv;vec4 color;};
struct Pixel {vec4 pos;vec3 world;vec2 uv;vec3 normal;vec3 color;};

vec3 trail(vec3 world){
vec4 runner=vec4(_GarageHeroPoint.xz,_GarageTorchDir.xy);
float age=_Chase.x,signPower=_Chase.y,wet=_Chase.w,flash=_GarageFlash;
vec2 p=vec2(5.36,5.7)-world.xz;vec3 ray=(_WorldSpaceCameraPos-world).xzy;ray.xy*=-1.;
float d=length(ray);ray/=d;
vec4 grainA=texture(_MainTex,p*.27),g=texture(_MainTex,p*.032);
float n=g.b*.18+grainA.g*.13+texture(_MainTex,p*.006).r*.36;
float axis=p.x+smoothstep(15.,23.,world.z)*(1.62*sin(.358*world.z-.2)+.52*sin(.673*world.z));
float tread=abs(abs(axis+sin(.28*p.y)*.16)-.53);
float grass=smoothstep(0.59,1.65,abs(axis)+n-.3)*smoothstep(13.,21.,world.z);
float puddle=wet*smoothstep(.28,.54,.23*(1.-smoothstep(.03,.54,tread))+.19*smoothstep(-26.,-16.,p.y)+n-.21*grass);
float fresnel=.12+.88*pow(1.-clamp(max(.001,ray.z),.0,1.),2.);
float wave=texture(_MainTex,p*vec2(.04,.32)+vec2(age*.004,age*-.049)).r-.5;
vec3 dirt=mix(vec3(.018,.024,.026),vec3(.008,.016,.013),grass)*(.24+n+grainA.b*.76);
vec3 gloss=(1.+flash)*vec3(.16,.31,.47)*(.33+wave*.23);
vec2 plane=p-ray.xy*(3.47/(.022+max(.001,ray.z)));
float mirror=1.-smoothstep(1.1,3.7,abs(plane.x+1.65+3.*wave));
float strip=1.-smoothstep(0.,1.6,abs(p.x+.4+wave*1.76));
float amber=(mirror*(1.-smoothstep(1.,8.,abs(plane.y)))+.4*strip*(1.-smoothstep(1.,17.,abs(p.y))))*signPower;
gloss+=vec3(1.,.33,.07)*amber*(.43+grainA.r*.47+wave);
vec2 cell=floor(p*1.45);
vec3 seeds=texture(_MainTex,(cell+.5)/256.).xyz;
float cycle=fract(age*.94+seeds.b);
float radius=length(fract(p*1.45)-.28-.44*seeds.rg);
float ripple=sin((radius-.26*cycle)*91.)*(1.-smoothstep(.025,.1,abs(radius-cycle*.26)))*smoothstep(0.,.15,cycle)*(1.-cycle);
ripple+=texture(_MainTex,p*vec2(.44,1.33)+.036*age).r-.5;
float woods=smoothstep(13.,23.,world.z);
vec2 treeUv=(world.xz+vec2(10.,0.))/vec2(32.,64.);
float base=texture(_Canopy,treeUv).r;
float canopyRay=texture(_Canopy,treeUv+vec2(ray.x/32.,ray.y/64.)*(1.5/(.26+max(.001,ray.z)))+wave*.006).r;
float stray=texture(_MainTex,p*.0025).r;
float shadow=(1.-grass*.72)*(1.-woods*.33)*(.58+.42*base);
float glint=smoothstep(.29,.52,ripple+.17*wave);
gloss*=mix(1.,(.19+1.77*canopyRay)*(.46+.92*stray)+glint*1.4,woods);
dirt*=.58+.84*g.a;
dirt+=vec3(.033,.021,.008)*smoothstep(.66,.75,g.r)*woods;
dirt+=vec3(.038,.069,.092)*glint*wet;
vec3 c=shadow*(dirt*(.48+.87*flash)+gloss*fresnel*(.14+puddle*.91)*(.76+.32*ripple*puddle));
vec2 beam=world.xz-runner.xy;
float poolLight=(1.-smoothstep(.1,.51,abs(dot(beam,vec2(-runner.w,runner.z)))/max(.01,dot(beam,runner.zw))))*smoothstep(.1,1.8,dot(beam,runner.zw))*(1.-smoothstep(2.,7.,length(beam)));
c+=poolLight*vec3(.14,.15,.131)*(.5+n+.37*ripple)*(.22+.78*woods)*(.54+.56*base);
c*=.57+.43*smoothstep(.09,.56,length(beam));
return c;
}

vec4 frag(Pixel i){
vec3 world=i.world;
vec3 delta=world-_WorldSpaceCameraPos;
float d2=dot(delta,delta);
vec3 rgb;
float blur=1.38*smoothstep(1.8,9.,sqrt(d2)-_GarageFocus.x)*(1.-_Letters);
vec4 tex=tex2Dbias(_MainTex,vec4(i.uv,0.0,blur));
clip(tex.a-.32*_Cutout);
if(_Ground>.5)rgb=trail(world);
else{
vec3 n=normalize(i.normal);
vec3 l=world-_GarageHeroPoint.xyz;
float beam=smoothstep(.84,.98,dot(l.xz,_GarageTorchDir.xy)/max(.001,length(l.xz)))*(1.0-smoothstep(2.,7.,length(l)));
float key=saturate(dot(n,vec3(.45,.43,-.78)));
float rim=abs(dot(n,vec3(-.56,.73,.39)));
vec3 lit=vec3(.19,.34,.51)*(.58+rim*.98+key*.56+_GarageFlash*2.8)+vec3(.94,.93,.86)*beam;
rgb=tex.rgb*i.color*lit;
rgb+=pow(saturate(dot(n,normalize(vec3(.45,.43,-.78)-normalize(delta)))),17.0)*vec3(.061,.106,.153);
if(_Letters>.5)rgb=tex.rgb*(2.2*_Chase.y);
}
vec3 mist=mix(vec3(.006,.029,.053),vec3(.2,.42,.6),_GarageFlash);
rgb=mix(mist,rgb,exp(-_Chase.z*d2))*smoothstep(0.,.78,_Chase.x);
return vec4(rgb,1.0);
}
in vec3 g_v_world;
in vec2 g_v_uv;
in vec3 g_v_normal;
in vec3 g_v_color;
void main(){ Pixel i;
i.pos=gl_FragCoord;
i.world=g_v_world;
i.uv=g_v_uv;
i.normal=g_v_normal;
i.color=g_v_color;
outputColor=frag(i);
}`},"Garage/Workshop":{uniform:[["_MainTex","sampler2D",0],["_Wear","sampler2D",0],["_GarageLamp","vec4",0],["_GarageTorchDir","vec4",0],["_GaragePower","vec4",0],["_GarageHeroPoint","vec4",0],["_GarageMuzzle","vec4",0],["_GarageHeadlamps","vec4",0],["_GarageFlash","float",0],["_GarageInBay","float",0],["_GarageFocus","vec4",0],["_GarageFrame","vec4",0],["_GarageLook","vec4",0],["_GarageBayLight","sampler2D",0],["_GarageDistanceMap","sampler2D",0],["_GarageLightDepth","sampler2D",0],["_GarageDepthStep","float",0],["_GarageWindowOff","float",0],["_GarageBayProbe","samplerCube",0],["_GarageYardProbe","samplerCube",0],["_GarageSill","sampler2D",0],["_GarageSurfaces","float",0],["_GarageCarContact","vec4",0],["_Finish","float",0],["_GarageGuides","vec4",7],["_Paint","vec4",0],["_Baked","float",0],["_Opacity","float",0],["_Sign","float",0],["_Circuit","float",0],["_Top","float",0]],vert:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
vec3 SurfaceEye(vec3 world){
return normalize(mix(_WorldSpaceCameraPos.xyz-world,uCamFacing,unity_OrthoParams.w));
}
vec3 ShopReflection(vec3 world,vec3 ray,float mip){
float inside=smoothstep(-11.56,-8.84,world.z);
vec3 yard=texCUBElod(_GarageYardProbe,vec4(ray,mip)).rgb;
vec3 p=clamp(world,vec3(-10.6,-.28,-10.65),vec3(11.45,3.8,5.55));
vec3 wall=mix(vec3(-10.75,-.32,-10.7),vec3(11.6,4.,5.7),step(0.,ray));
vec3 lengths=abs(wall-p)/max(abs(ray),.001);
vec3 box=p+ray*min(lengths.x,min(lengths.y,lengths.z))-vec3(1.62,1.42,-6.45);
vec3 room=texCUBElod(_GarageBayProbe,vec4(box,mip)).rgb;
return mix(yard,room,inside);
}
float Strip(vec3 world,vec3 ray,vec2 centre,float width){
vec2 q=(world.xz-centre)*max(.01,ray.y)+ray.xz*max(.1,3.15-world.y);
q.x=max(abs(q.x)-1.34*ray.y,0.);
float x=dot(q,q)/(width*width);
return saturate(ray.y*3.)/(1.+x*(1.+x));
}
vec3 StripLight(vec3 world,vec3 ray,float width){
float lamps=Strip(world,ray,vec2(1.30,-5.25),width)
+Strip(world,ray,vec2(.28,-4.05),width*.77)
+Strip(world,ray,vec2(1.62,-8.94),width*.86);
return vec3(1.,.79,.52)*(_GaragePower.y*lamps*smoothstep(-12.2,-10.3,world.z));
}
float CarContact(vec3 world){
vec2 delta=world.xz-_GarageCarContact.xy;
vec2 f=_GarageCarContact.zw;
vec2 q=abs(vec2(dot(delta,vec2(f.y,-f.x)),dot(delta,f)));
vec2 d=max(q-vec2(.56,1.52),0.)*vec2(1.5,1.31);
float shade=saturate(1.-dot(d,d));
return 1.-.56*shade*shade*dot(f,f);
}
vec3 WetEntry(vec3 world,vec3 rgb,float beam){
vec2 uv=(world.xz-vec2(1.62,-8.))/vec2(6.,12.)+.5;
if(any(greaterThan(abs(uv-.5),vec2(.5)))||world.y>.085)return rgb;
vec4 water=tex2Dlod(_GarageSill,vec4(uv,0.0,_GarageSurfaces<1.5?1.:0.));
float wet=water.r;
if(wet<.005)return rgb;
vec3 n=normalize(vec3((water.g-.5)*.177,1.,(water.b-.5)*.21));
vec3 eye=SurfaceEye(world);
vec3 ray=reflect(-eye,n);
float edge=1.-saturate(dot(n,eye));
vec3 reflected=ShopReflection(world,ray,mix(3.9,1.55,wet));
vec3 light=StripLight(world,ray,.43-.18*wet);
vec3 glint=vec3(.81,.9,1.)*(_GarageFlash*.19+GarageCarBeams(world)*.12)
+vec3(1.,.85,.61)*beam*(.025+.15*water.g);
vec3 pool=reflected*(.27+.55*edge*edge)+light*.39+glint;
float fresnel=edge*(.55+.45*edge);
float glaze=_GarageLook.y*(.24+.38*fresnel)*(.62+.5*water.g);
return rgb*(1.-.33*wet-.23*water.a)+wet*(pool+glaze*(pool+light*.37));
}
vec3 LiftFinish(vec3 world,vec3 n,vec3 rgb,float beam,float wear,float metal){
vec3 eye=SurfaceEye(world);
vec3 ray=reflect(-eye,n);
float edge=1.-saturate(abs(dot(eye,n)));
float rim=edge*edge;
float polish=mix(.17,.55,metal)*mix(.62,1.,wear);
vec3 ambient=ShopReflection(world,ray,mix(4.5,2.4,metal));
float glint=Strip(world,ray,vec2(4.87,4.83),.54)*_GaragePower.y;
vec3 light=vec3(1.,.78,.53)*(glint+.22*beam);
return rgb+polish*(ambient*(.26+.54*rim)+light*.35);
}
struct App
{
vec4 vertex;
vec3 normal;
vec2 uv;
vec2 wear;
vec4 color;
};
struct Pixel
{
vec4 pos;
vec4 uv;
vec3 world;
vec3 tint;
vec3 aperture;
vec3 normal;
};


Pixel vert(App v)
{
Pixel o;
o.pos = UnityObjectToClipPos(v.vertex);
o.world = mul(unity_ObjectToWorld,v.vertex).xyz;
o.uv = vec4(v.uv,v.wear);
vec3 view = mul(UNITY_MATRIX_V,vec4(o.world-_GarageHeroPoint.xyz,0.0)).xyz;
o.aperture = vec3(view.x*1.36,view.y,view.z);
vec3 n = UnityObjectToWorldNormal(v.normal);
o.normal = n;
float sun = saturate(dot(n,vec3(.39,.83,-.4)));
float rim = saturate(dot(n,vec3(-.42,.43,.79)));
o.tint = 4.0*v.color.rgb*v.color.rgb*mix(.53+sun*.61+rim*.26,1.,max(_Baked,_Sign));
float amber=0.0, mint=0.0;
for(int j=0;j<7;j++)
{
vec3 q=o.world-_GarageGuides[j].xyz;
q.y*=.69;
float amount=saturate(1.-dot(q,q)*.42);
float power=amount*amount*_GarageGuides[j].w;
if(j==5)mint+=power;else amber+=power;
}
o.tint*=1.+vec3(1.17,.57,.087)*amber+vec3(.23,1.12,.52)*mint;
return o;
}
out vec4 g_v_uv;
out vec3 g_v_world;
out vec3 g_v_tint;
out vec3 g_v_aperture;
out vec3 g_v_normal;
void main(){ initVertex();
App localInput;
localInput.vertex=localVertex;
localInput.normal=localNormal.xyz;
localInput.uv=aUV0.xy;
localInput.wear=aUV1.xy;
localInput.color=aTint;
Pixel vOut=vert(localInput);
g_v_uv=vOut.uv;
g_v_world=vOut.world;
g_v_tint=vOut.tint;
g_v_aperture=vOut.aperture;
g_v_normal=vOut.normal;
gl_Position=vOut.pos;
}`,frag:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
vec3 SurfaceEye(vec3 world){
return normalize(mix(_WorldSpaceCameraPos.xyz-world,uCamFacing,unity_OrthoParams.w));
}
vec3 ShopReflection(vec3 world,vec3 ray,float mip){
float inside=smoothstep(-11.56,-8.84,world.z);
vec3 yard=texCUBElod(_GarageYardProbe,vec4(ray,mip)).rgb;
vec3 p=clamp(world,vec3(-10.6,-.28,-10.65),vec3(11.45,3.8,5.55));
vec3 wall=mix(vec3(-10.75,-.32,-10.7),vec3(11.6,4.,5.7),step(0.,ray));
vec3 lengths=abs(wall-p)/max(abs(ray),.001);
vec3 box=p+ray*min(lengths.x,min(lengths.y,lengths.z))-vec3(1.62,1.42,-6.45);
vec3 room=texCUBElod(_GarageBayProbe,vec4(box,mip)).rgb;
return mix(yard,room,inside);
}
float Strip(vec3 world,vec3 ray,vec2 centre,float width){
vec2 q=(world.xz-centre)*max(.01,ray.y)+ray.xz*max(.1,3.15-world.y);
q.x=max(abs(q.x)-1.34*ray.y,0.);
float x=dot(q,q)/(width*width);
return saturate(ray.y*3.)/(1.+x*(1.+x));
}
vec3 StripLight(vec3 world,vec3 ray,float width){
float lamps=Strip(world,ray,vec2(1.30,-5.25),width)
+Strip(world,ray,vec2(.28,-4.05),width*.77)
+Strip(world,ray,vec2(1.62,-8.94),width*.86);
return vec3(1.,.79,.52)*(_GaragePower.y*lamps*smoothstep(-12.2,-10.3,world.z));
}
float CarContact(vec3 world){
vec2 delta=world.xz-_GarageCarContact.xy;
vec2 f=_GarageCarContact.zw;
vec2 q=abs(vec2(dot(delta,vec2(f.y,-f.x)),dot(delta,f)));
vec2 d=max(q-vec2(.56,1.52),0.)*vec2(1.5,1.31);
float shade=saturate(1.-dot(d,d));
return 1.-.56*shade*shade*dot(f,f);
}
vec3 WetEntry(vec3 world,vec3 rgb,float beam){
vec2 uv=(world.xz-vec2(1.62,-8.))/vec2(6.,12.)+.5;
if(any(greaterThan(abs(uv-.5),vec2(.5)))||world.y>.085)return rgb;
vec4 water=tex2Dlod(_GarageSill,vec4(uv,0.0,_GarageSurfaces<1.5?1.:0.));
float wet=water.r;
if(wet<.005)return rgb;
vec3 n=normalize(vec3((water.g-.5)*.177,1.,(water.b-.5)*.21));
vec3 eye=SurfaceEye(world);
vec3 ray=reflect(-eye,n);
float edge=1.-saturate(dot(n,eye));
vec3 reflected=ShopReflection(world,ray,mix(3.9,1.55,wet));
vec3 light=StripLight(world,ray,.43-.18*wet);
vec3 glint=vec3(.81,.9,1.)*(_GarageFlash*.19+GarageCarBeams(world)*.12)
+vec3(1.,.85,.61)*beam*(.025+.15*water.g);
vec3 pool=reflected*(.27+.55*edge*edge)+light*.39+glint;
float fresnel=edge*(.55+.45*edge);
float glaze=_GarageLook.y*(.24+.38*fresnel)*(.62+.5*water.g);
return rgb*(1.-.33*wet-.23*water.a)+wet*(pool+glaze*(pool+light*.37));
}
vec3 LiftFinish(vec3 world,vec3 n,vec3 rgb,float beam,float wear,float metal){
vec3 eye=SurfaceEye(world);
vec3 ray=reflect(-eye,n);
float edge=1.-saturate(abs(dot(eye,n)));
float rim=edge*edge;
float polish=mix(.17,.55,metal)*mix(.62,1.,wear);
vec3 ambient=ShopReflection(world,ray,mix(4.5,2.4,metal));
float glint=Strip(world,ray,vec2(4.87,4.83),.54)*_GaragePower.y;
vec3 light=vec3(1.,.78,.53)*(glint+.22*beam);
return rgb+polish*(ambient*(.26+.54*rim)+light*.35);
}
struct App
{
vec4 vertex;
vec3 normal;
vec2 uv;
vec2 wear;
vec4 color;
};
struct Pixel
{
vec4 pos;
vec4 uv;
vec3 world;
vec3 tint;
vec3 aperture;
vec3 normal;
};


vec4 frag(Pixel i)
{
clip(_Top-i.world.y);
if (_GarageHeroPoint.w > .5 && i.aperture.z > .32 && i.world.y > _GarageHeroPoint.y-1.03)
{
float d = dot(i.aperture.xy,i.aperture.xy);
if (d < 1.18 && (d < .78 || fract(dot(floor(i.pos.xy),vec2(.4,.2)))>.32)) discard;
}
float scale=1.-_GarageLook.x*mix(.253,.13,_Sign)*step(.99,_Opacity);
vec4 tex = textureGrad(_MainTex,i.uv.xy,dFdx(i.uv.xy)*scale,dFdy(i.uv.xy)*scale);
float grain = texture(_Wear,i.uv.zw).r;
vec3 albedo = tex.rgb*i.tint*mix(1.,grain,.76);
float live = _GaragePower.y;
float beam = GarageBeam(i.world);
vec3 light = GarageRoom(i.world,i.normal,false);
float response=1.77;
if(_GarageLook.z>.5){
vec3 source=_GarageLamp.xyz-i.world;
float incidence=GarageFacing(i.normal,source);
response=(.78+1.73*incidence)*(1.-.34*live);
}
light += vec3(1.05,1.0,.8)*(_GarageHeroPoint.w*.17*localPool(i.world.xz-_GarageHeroPoint.xz,.33)
+ beam*response);
vec3 rgb = albedo*mix(light,max(light,vec3(.85,.85,.85)),_Sign) + vec3(.003,.004,.006)*(1.0-live);
if(_GarageSurfaces>.5 && _Finish>.5){
if(_Finish<1.5){
if(abs(i.normal.y)>.82 && i.world.y<.085)
rgb=WetEntry(i.world,rgb,beam)*CarContact(i.world);
}else if(_GarageSurfaces>1.5){
vec3 normal=i.normal*inversesqrt(max(.001,dot(i.normal,i.normal)));
rgb=LiftFinish(i.world,normal,rgb,beam,grain,saturate(_Finish-2.));
}
}
if (_Circuit > .5)
{
float on = _Circuit < 1.5 ? live : _GaragePower.x;
rgb = mix(vec3(.04,.06,.08),vec3(1.25,.84,.44),on);
if (_Circuit > 2.5) rgb = mix(mix(rgb,vec3(.17,.93,.58),on),vec3(1.0,.06,.013),_GaragePower.z);
else if(i.world.y>2.65)
{
float phase=fract((_Time.y+(_Circuit>1.5 ? 7.3 : 5.9))/(_Circuit>1.5 ? 18.7 : 15.3));
float dip=sin(3.14159*saturate(phase*27.0));
rgb *= 1.0-dip*dip*mix(.17,.082,on);
}
}
rgb = GarageMist(i.world,rgb);
return vec4(rgb*_Paint.rgb,tex.a*_Opacity*_Paint.a);
}
in vec4 g_v_uv;
in vec3 g_v_world;
in vec3 g_v_tint;
in vec3 g_v_aperture;
in vec3 g_v_normal;
void main(){ Pixel i;
i.pos=gl_FragCoord;
i.uv=g_v_uv;
i.world=g_v_world;
i.tint=g_v_tint;
i.aperture=g_v_aperture;
i.normal=g_v_normal;
outputColor=frag(i);
}`},"Garage/GroundShade":{uniform:[["_GarageLamp","vec4",0],["_GarageTorchDir","vec4",0],["_GaragePower","vec4",0],["_GarageHeroPoint","vec4",0],["_GarageMuzzle","vec4",0],["_GarageHeadlamps","vec4",0],["_GarageFlash","float",0],["_GarageInBay","float",0],["_GarageFocus","vec4",0],["_GarageFrame","vec4",0],["_GarageLook","vec4",0],["_GarageBayLight","sampler2D",0],["_GarageDistanceMap","sampler2D",0],["_GarageLightDepth","sampler2D",0],["_GarageDepthStep","float",0],["_GarageWindowOff","float",0],["_Silhouette","sampler2D",0],["_Silhouette_TexelSize","vec4",0]],vert:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
struct Pixel {vec4 pos; vec4 uv;vec3 world;};

vec2 readMask(vec2 uv) {return texture(_Silhouette,uv).rg;}

Pixel vert(vec4 vertex,vec4 uv) {
Pixel o;
o.pos=UnityObjectToClipPos(vertex);
o.world=mul(unity_ObjectToWorld,vertex).xyz;
o.uv=uv;
return o;
}
out vec4 g_v_uv;
out vec3 g_v_world;
void main(){ initVertex();

Pixel vOut=vert(localVertex,aUV0);
g_v_uv=vOut.uv;
g_v_world=vOut.world;
gl_Position=vOut.pos;
}`,frag:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
struct Pixel {vec4 pos; vec4 uv;vec3 world;};

vec2 readMask(vec2 uv) {return texture(_Silhouette,uv).rg;}

vec4 frag(Pixel i) {
vec2 uv=i.uv.xy;
vec2 d=_Silhouette_TexelSize.xy*i.uv.w;
vec2 center=readMask(uv);
vec2 corners=readMask(uv+d)+readMask(uv-d)+readMask(uv+vec2(d.x,-d.y))
+readMask(uv+vec2(-d.x,d.y));
vec2 crossMask=readMask(uv+vec2(d.x,0.0))+readMask(uv-vec2(d.x,0.0))
+readMask(uv+vec2(0.0,d.y))+readMask(uv-vec2(0.0,d.y));
vec2 soft=(corners+2.0*crossMask+4.0*center)*.0625;
float shade=saturate(soft.r-soft.g*.75+center.g*.75);
float fill=0.0;
if(_GarageInBay>.5){
float beam=_GarageTorchDir.z>0.0?GarageBeam(i.world):0.0;
float direct=beam*1.77+GarageShot(i.world)+GarageCarBeams(i.world);
float baseLight=mix(.21,.92,_GaragePower.y);
fill=direct/(direct+baseLight);
}
float key=shade*.586*(1.0-fill);
if(_GarageWindowOff>.5 && _GaragePower.y<.5)key=0.0;
float darkness=(key+center.g*.21)*i.uv.z;
return vec4(1.0-vec3(1.0,.95,.85)*darkness,1.0);
}
in vec4 g_v_uv;
in vec3 g_v_world;
void main(){ Pixel i;
i.pos=gl_FragCoord;
i.uv=g_v_uv;
i.world=g_v_world;
outputColor=frag(i);
}`},"Garage/ImpactBurst":{uniform:[],vert:`struct Output { vec4 pos; vec3 uv; vec4 color; };


Output vert(vec4 p,vec3 uv,vec4 c){
Output o;o.pos=UnityObjectToClipPos(p);o.color=c;o.uv=uv;return o;
}
out vec3 g_v_uv;
out vec4 g_v_color;
void main(){ initVertex();

Output vOut=vert(localVertex,aUV0.xyz,aTint);
g_v_uv=vOut.uv;
g_v_color=vOut.color;
gl_Position=vOut.pos;
}`,frag:`struct Output { vec4 pos; vec3 uv; vec4 color; };


vec4 frag(Output i){
vec2 p=i.uv.xy;
float r=saturate(1.0-dot(p,p));
vec4 c=i.color;
if(i.uv.z<.5){
c.rgb=mix(c.rgb,vec3(1.0,.98,.85),r*r*.74);
c.a*=r;
}else if(i.uv.z<1.5){
float edge=abs(p.x+.21*p.y)+abs(p.y)*.71;
c.a*=saturate((.84-edge)*7.0);
}else if(i.uv.z<2.5){
c.a*=r*r*(.84+.16*sin(p.x*7.+p.y*4.));
}else{
c.a*=r*r;
}
return c;
}
in vec3 g_v_uv;
in vec4 g_v_color;
void main(){ Output i;
i.pos=gl_FragCoord;
i.uv=g_v_uv;
i.color=g_v_color;
outputColor=frag(i);
}`},"Garage/ImpactFilm":{uniform:[["_GarageLamp","vec4",0],["_GarageTorchDir","vec4",0],["_GaragePower","vec4",0],["_GarageHeroPoint","vec4",0],["_GarageMuzzle","vec4",0],["_GarageHeadlamps","vec4",0],["_GarageFlash","float",0],["_GarageInBay","float",0],["_GarageFocus","vec4",0],["_GarageFrame","vec4",0],["_GarageLook","vec4",0],["_GarageBayLight","sampler2D",0],["_GarageDistanceMap","sampler2D",0],["_GarageLightDepth","sampler2D",0],["_GarageDepthStep","float",0],["_GarageWindowOff","float",0]],vert:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
struct v2 {vec4 pos; vec3 world; vec4 uv; vec4 color;vec2 surface;};


v2 vert(vec4 vertex,vec4 uv,vec4 color) {
v2 o;o.uv=uv;o.color=color;o.world=mul(unity_ObjectToWorld,vertex).xyz;
float wet=1.0,wall=0.0;
if(_GarageFrame.x>.5&&uv.w!=0.0){
wall=uv.w<0.0?1.0:0.0;
float age=abs(uv.w)+_GarageFrame.y;
wet=1.-smoothstep(.7,mix(11.,6.,wall),age);
if(wall>.5&&uv.y>0.0&&o.world.y>.012)
o.world.y-=min(o.world.y-.012,(.019+.061*fract(uv.z*3.13))*smoothstep(.05,1.8,age));
}
o.surface=vec2(wet,wall);
o.pos=UnityWorldToClipPos(o.world);
o.color.rgb=GammaToLinearSpace(o.color.rgb);
return o;
}
out vec3 g_v_world;
out vec4 g_v_uv;
out vec4 g_v_color;
out vec2 g_v_surface;
void main(){ initVertex();

v2 vOut=vert(localVertex,aUV0,aTint);
g_v_world=vOut.world;
g_v_uv=vOut.uv;
g_v_color=vOut.color;
g_v_surface=vOut.surface;
gl_Position=vOut.pos;
}`,frag:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
struct v2 {vec4 pos; vec3 world; vec4 uv; vec4 color;vec2 surface;};


vec4 frag(v2 i) {
vec2 q=i.uv.xy;
float seed=abs(i.uv.z);
if(i.surface.y>.5)q.x*=1.+1.47*smoothstep(-.25,.84,q.y);
if(i.uv.z<0.0)q.x*=1.24+.66*q.y;
float d=dot(q,q);
if(i.uv.z>10.0){
q.x+=.18*sin(seed+q.y*4.4);
q.y*=1.24+.32*sin(q.x*5.+seed);
d=dot(q,q);
}else if(i.uv.z>0.0){
vec2 a=q*vec2(6.7,8.4)+seed;
float fine=_GarageFrame.x>.5?saturate(1.-max(fwidth(q.x),fwidth(q.y))*5.):1.;
d+=d*(.27*sin(a.x+a.y)*cos(a.x-1.6*a.y)+fine*(.14*sin(a.x*4.8+a.y)*sin(a.y*3.5)+.08*fine*cos(a.x*10.0-a.y*7.0)));
}
float aa=clamp(fwidth(d)*.48,.08,.28);
float coverage=1.0-smoothstep(.66-aa,.66+aa,d);
float sheen=smoothstep(.32,.43,d)*(1.0-smoothstep(.43,.58,d))*saturate(-q.y+.3);
float flash=GarageShot(i.world);
float direct=GarageBeam(i.world);
float ambient=dot(GarageRoom(i.world,vec3(0.0,1.0,0.0),true),vec3(.20,.45,.17))+mix(.14,.46,_GaragePower.y);
vec3 pigment=i.color.rgb*(.74+.21*d);
if(i.uv.z>10.0)pigment*=.76+.31*q.y+.22*sin(8.0*q.x+seed);
vec3 light=vec3(.98,1.,1.16)*ambient+vec3(1.,.81,.69)*(.91*direct+1.25*flash);
vec3 reflection=vec3(.061,.035,.03)*sheen*(.075+.27*ambient+direct+.8*flash);
if(_GarageFrame.x>.5 && i.uv.w!=0.0){
float wet=i.surface.x;
pigment=mix(vec3(.060,.0032,.004)*(.91+.12*d),pigment*1.12,wet);
reflection*=wet*(1.12+direct*.6);
reflection+=vec3(.061,.037,.026)*wet*direct*coverage*saturate(.38-q.x*.52);
}
return vec4(pigment*light+reflection,i.color.a*coverage);
}
in vec3 g_v_world;
in vec4 g_v_uv;
in vec4 g_v_color;
in vec2 g_v_surface;
void main(){ v2 i;
i.pos=gl_FragCoord;
i.world=g_v_world;
i.uv=g_v_uv;
i.color=g_v_color;
i.surface=g_v_surface;
outputColor=frag(i);
}`},"Garage/ShadowSilhouette":{uniform:[["_GarageTile","vec4",0],["_GarageProject","vec4",0],["_GarageRay","vec4",0]],vert:`struct Pixel {vec4 pos; vec3 local;};


Pixel vert(vec4 vertex) {
Pixel o;
vec3 p=mul(unity_ObjectToWorld,vertex).xyz;
float h=max(0.0,p.y-_GarageProject.z);
vec2 q=p.xz-_GarageProject.xy+_GarageRay.xy*max(0.0,h-.024);
vec2 clipPos=(_GarageTile.xy+q*_GarageTile.zw)*2.0-1.0;
o.pos=vec4(clipPos,.5,1.0);
o.local=vec3(q*_GarageProject.w,h);
return o;
}
out vec3 g_v_local;
void main(){ initVertex();

Pixel vOut=vert(localVertex);
g_v_local=vOut.local;
gl_Position=vOut.pos;
}`,frag:`struct Pixel {vec4 pos; vec3 local;};


vec4 frag(Pixel i) {
clip(.5-_GarageRay.z-max(abs(i.local.x),abs(i.local.y)));
float contact=1.0-smoothstep(.04,.52,float(i.local.z));
return vec4(1.0,contact,0.0,1.0);
}
in vec3 g_v_local;
void main(){ Pixel i;
i.pos=gl_FragCoord;
i.local=g_v_local;
outputColor=frag(i);
}`},"Garage/TorchDepth":{uniform:[["_GarageLamp","vec4",0],["_GarageTorchDir","vec4",0]],vert:`struct Pixel {vec4 pos;float depth;};


Pixel vert(vec4 vertex){
vec3 d=mul(unity_ObjectToWorld,vertex).xyz-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float h=(d.y-_GarageLamp.w*f)/1.35;
Pixel o;o.pos=vec4(side/.505,h,f*.5,f);o.depth=f;return o;
}
out float g_v_depth;
void main(){ initVertex();

Pixel vOut=vert(localVertex);
g_v_depth=vOut.depth;
gl_Position=vOut.pos;
}`,frag:`struct Pixel {vec4 pos;float depth;};


vec4 frag(Pixel i){
clip(i.depth-.11);
return vec4(saturate(i.depth/9.5),1.0,1.0,1.0);
}
in float g_v_depth;
void main(){ Pixel i;
i.pos=gl_FragCoord;
i.depth=g_v_depth;
outputColor=frag(i);
}`},"Garage/Cast":{uniform:[["_GarageLamp","vec4",0],["_GarageTorchDir","vec4",0],["_GaragePower","vec4",0],["_GarageHeroPoint","vec4",0],["_GarageMuzzle","vec4",0],["_GarageHeadlamps","vec4",0],["_GarageFlash","float",0],["_GarageInBay","float",0],["_GarageFocus","vec4",0],["_GarageFrame","vec4",0],["_GarageLook","vec4",0],["_GarageBayLight","sampler2D",0],["_GarageDistanceMap","sampler2D",0],["_GarageLightDepth","sampler2D",0],["_GarageDepthStep","float",0],["_GarageWindowOff","float",0],["_MainTex","sampler2D",0],["_Atlas","float",0],["_Gloss","float",0],["_Coverage","float",0],["_Cut0","vec4",0],["_Cut1","vec4",0],["_Cut2","vec4",0],["_Cut3","vec4",0],["_CutSeconds","vec4",0]],surface:"Cast",frag:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
float strongest(vec4 v){return max(max(v.x,v.y),max(v.z,v.w));}
float cut(vec3 p,vec4 w) {
vec3 d=(p-w.xyz)/max(.001,w.w);
float r=dot(d,d);
if(w.w<.001 || r>1.45) return 0.0;
float grain=sin(d.x*14.0+d.y*8.0)*sin(d.z*18.0-d.y*16.0);
return 1.0-smoothstep(.04,1.08,r+grain*.19);
}
struct Input { vec3 worldPos; vec3 worldNormal; vec2 uv_MainTex; vec4 color ; vec4 screenPos; };
void airColor(Input IN, SurfaceOutput s, inout vec4 c) {
if(_GarageFocus.y>.5){
float d=distance(IN.worldPos,_WorldSpaceCameraPos);
float depth=max(0.,d-_GarageFocus.x-.75);
c.rgb=mix(c.rgb,vec3(.009,.034,.057)+_GarageFlash*vec3(.13,.25,.37),
.86*(1.-exp(-.009*depth*depth)));
}else if(_GarageInBay>.5)c.rgb=GarageMist(IN.worldPos,c.rgb);
}
void surf(Input IN, inout SurfaceOutput o) {
if (_Coverage<0.999) {
vec2 xy=floor(IN.screenPos.xy/max(IN.screenPos.w,0.00001)*_ScreenParams.xy);
float g_noise=fract(52.982*fract(dot(xy,vec2(0.06711056,0.00583715))));
clip(_Coverage-g_noise-0.0001);
}
vec2 uv=IN.uv_MainTex;
vec2 du=dFdx(uv),dv=dFdy(uv);
if (_Atlas>0.5) {
float k=floor(IN.color.a*255.0+0.5);
vec2 cell=vec2(mod(k,3.0),floor(k/3.0));
uv=(cell+(fract(uv)*496.0+8.0)/512.0)/3.0;
du*=496.0/1536.0;
dv*=496.0/1536.0;
}
uv.y=1.0-uv.y;
du.y=-du.y; dv.y=-dv.y;
float clarity=1.-_GarageLook.x*mix(.237,.154,saturate(_Atlas));
du*=clarity;dv*=clarity;
vec3 rgb=IN.color.rgb;
float softness=1.;
if(_GarageFocus.y>.5)softness+=2.25*smoothstep(1.45,7.,distance(IN.worldPos,_WorldSpaceCameraPos)-_GarageFocus.x);
o.Albedo=textureGrad(_MainTex,uv,du*softness,dv*softness).rgb*rgb;
if(_Atlas>.5 && IN.color.a>.999)o.Albedo=rgb;
o.Gloss=_Gloss*.36;
o.Specular=.17;
float skin=0.0, moisture=0.0, fresh=0.0, wound=0.0;
vec3 n=IN.worldNormal*inversesqrt(max(.001,dot(IN.worldNormal,IN.worldNormal)));
float edge=1.0-saturate(abs(dot(n,uCamFacing)));
bool finish=_GarageFrame.x>.5 && IN.color.a<.999;
if(finish){
vec3 skinRGB=o.Albedo;
skin=_Atlas>.5?step(IN.color.a*255.,1.5):
smoothstep(.042,.23,skinRGB.r-skinRGB.g)*smoothstep(.055,.218,skinRGB.g)*smoothstep(.027,.12,skinRGB.b);
float rain=max(_GarageFocus.y,_GarageInBay*(1.-smoothstep(-11.6,-9.6,IN.worldPos.z)));
moisture=rain*smoothstep(.22,.91,n.y);
o.Albedo*=1.-.115*moisture;
o.Gloss=mix(.027,.117,skin)+.077*moisture;
o.Specular=mix(.105,.205,skin)+.07*moisture;
}
if(_Cut0.w>0.0 || _Cut1.w>0.0 || _Cut2.w>0.0 || _Cut3.w>0.0){
vec4 marks=vec4(cut(IN.worldPos,_Cut0),cut(IN.worldPos,_Cut1),
cut(IN.worldPos,_Cut2),cut(IN.worldPos,_Cut3));
float wet=strongest(marks);
wound=saturate(wet*1.6);
vec3 bruise=mix(vec3(.33,.009,.006),vec3(.029,.002,.003),smoothstep(.75,.99,wet));
if(finish){
vec4 water=1.-smoothstep(1.,mix(6.5,12.,skin),_CutSeconds+_GarageFrame.y);
fresh=saturate(strongest(marks*water)*1.6);
vec3 pigment=mix(vec3(.073,.008,.006),vec3(.37,.012,.007),fresh);
float fibres=mix(.41,1.,skin);
bruise=mix(pigment*(.62+fibres*.38),vec3(.024,.002,.002),smoothstep(.61,.96,wet));
o.Gloss=mix(o.Gloss,.021+.24*fresh*max(.52,skin),wound);
}else o.Gloss+=wet*.22;
o.Albedo=mix(o.Albedo,bruise,wound);
}
float beam=_GarageTorchDir.z>0.0?GarageBeam(IN.worldPos):0.0;
o.Emission=LampOnSurface(IN.worldPos,n,o.Albedo,beam);
if(_GarageInBay>.5) {
vec3 light=GarageRoom(IN.worldPos,n,true);
o.Emission+=o.Albedo*(light+(vec3(.051,.063,.078)+_GarageLook.y*vec3(.075,.113,.154))*edge*edge);
}
if(_GarageLook.y>.5 && _Atlas<.5 && IN.color.a>.999){
float steel=1.-smoothstep(.028,.115,abs(rgb.r-rgb.b)+abs(rgb.g-rgb.b));
vec3 view=uCamFacing;
vec3 refl=reflect(-view,n);
float strip=saturate(1.-abs(refl.y-.72)*4.7);
float band=strip*strip*(.34+.66*_GaragePower.y);
float glint=GarageFacing(refl,_GarageMuzzle.xyz-IN.worldPos);
float flash=glint*glint*GarageShot(IN.worldPos);
o.Gloss+=.17*steel;
o.Specular+=.09*steel;
o.Emission+=steel*(vec3(.089,.12,.17)*(band+edge*edge*.49)
+vec3(.40,.21,.066)*flash);
}
if(finish){
float room=_GaragePower.y*_GarageInBay;
float sky=saturate(n.y*.52+.48);
vec3 bounce=mix(vec3(.037,.061,.092),vec3(.15,.077,.038),room);
o.Emission+=o.Albedo*(1.-wound)*(bounce*(.22+sky)*skin+
vec3(.15,.19,.24)*edge*edge*(1.-.68*skin));
float light=.16*room+beam+.95*GarageShot(IN.worldPos)+.48*_GarageFlash;
float highlight=fresh*(.26+.53*skin)+.14*moisture+.045*skin;
o.Emission+=vec3(.13,.088,.071)*highlight*light*(.21+.79*sky);
}
o.Alpha=1.0;
}`},"Garage/Painted":{uniform:[["_GarageLamp","vec4",0],["_GarageTorchDir","vec4",0],["_GaragePower","vec4",0],["_GarageHeroPoint","vec4",0],["_GarageMuzzle","vec4",0],["_GarageHeadlamps","vec4",0],["_GarageFlash","float",0],["_GarageInBay","float",0],["_GarageFocus","vec4",0],["_GarageFrame","vec4",0],["_GarageLook","vec4",0],["_GarageBayLight","sampler2D",0],["_GarageDistanceMap","sampler2D",0],["_GarageLightDepth","sampler2D",0],["_GarageDepthStep","float",0],["_GarageWindowOff","float",0],["_Color","vec4",0]],surface:"Painted",frag:`float GarageDepth(vec2 uv){
return tex2Dlod(_GarageLightDepth,vec4(uv,0.0,0.0)).r*9.5;
}
float BeamShadow(vec2 uv,float f){
float shadow=0.0;
if(_GarageLook.z>.5){
vec2 at=uv/_GarageDepthStep-.5;
vec2 t=fract(at);
vec2 a=uv-t*_GarageDepthStep;
float k=_GarageDepthStep;
vec4 z=vec4(GarageDepth(a),GarageDepth(a+vec2(k,0.0)),
GarageDepth(a+vec2(0.0,k)),GarageDepth(a+k));
float b=.046+.016*f;
vec4 o=smoothstep(b,b+.10,f-z);
vec2 row=mix(o.xz,o.yw,t.x);
shadow=mix(row.x,row.y,t.y);
}else{
float delta=f-GarageDepth(uv);
float bias=.048+.016*f;
float penumbra=saturate((delta-bias)*.46);
float k=_GarageDepthStep*(.68+1.85*penumbra);
vec4 depth=vec4(GarageDepth(uv+vec2(-k,-.4*k)),GarageDepth(uv+vec2(k,.4*k)),
GarageDepth(uv+vec2(.4*k,-k)),GarageDepth(uv+vec2(-.4*k,k)));
vec4 occlusion=smoothstep(bias,bias+.085,f-depth);
shadow=dot(occlusion,vec4(.25,.25,.25,.25));
}
return shadow;
}
float GarageBeam(vec3 world,float wallInset){
vec3 d=world-_GarageLamp.xyz;
float f=dot(d.xz,_GarageTorchDir.xy);
float side=dot(d.xz,vec2(-_GarageTorchDir.y,_GarageTorchDir.x));
float u=side/max(.001,.505*f);
if(_GarageTorchDir.w<.5||f<.12||f>9.5||abs(u)>1.0)return 0.0;
vec4 ray=tex2Dlod(_GarageDistanceMap,vec4((32.5+32.0*u)/65.,.5,0.0,0.0));
float reach=ray.r*9.5-wallInset;
vec2 body=ray.gb/max(ray.a,.001)*vec2(9.5,4.0);
float hitY=_GarageLamp.y+d.y*(body.x/f);
float blocked=ray.a*smoothstep(.16,.63,f-body.x)*
(1.0-smoothstep(.36,.79,abs(hitY+.5-body.y)));
float y=d.y-_GarageLamp.w*f;
float h=abs(y);
float v=y/(1.35*f);
if(_GarageDepthStep>0.0&&abs(v)<1.0){
float occlusion=BeamShadow(.5+.5*vec2(u,v),f);
blocked=mix(blocked,occlusion,1.0-smoothstep(.91,1.,abs(v)));
}
if(_GarageLook.z>.5){
vec2 r=vec2(u,y/(1.01+.28*f));
float d2=dot(r,r);
float core=saturate(1.-1.6*d2);
float halo=saturate(1.-d2);
return (1.-.91*blocked)*smoothstep(.12,.56,f)*(.41*core*core+.68*halo*halo)
*(1.-smoothstep(3.,9.5,f))*(1.-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
return (1.0-.94*blocked)*smoothstep(.12,.62,f)*(1.0-smoothstep(.06,.95,abs(u)))*
(1.0-smoothstep(.22+.09*f,1.36+.13*f,h))*(1.0-smoothstep(3.,9.5,f))*
(1.0-smoothstep(reach+.04,reach+.3,length(d.xz)));
}
float GarageBeam(vec3 world){return GarageBeam(world,0.);}
vec3 GarageMist(vec3 world,vec3 rgb){
vec2 beyond=max(abs(world.xz-vec2(.36,-2.16))-vec2(11.,7.86),0.);
float weight=smoothstep(.15,5.75,max(beyond.x,beyond.y))*
(1.-.56*smoothstep(.3,2.4,world.y))*_GarageHeroPoint.w*_GarageInBay;
return mix(rgb,vec3(.033,.077,.118)+_GarageFlash*vec3(.08,.15,.23),weight*.72);
}
float GarageFacing(vec3 normal,vec3 d) {
return saturate(dot(normal,d)*inversesqrt(.012+dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo,float cone) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
vec3 d=_GarageLamp.xyz-world;
float facing=GarageFacing(normal,d);
return albedo*vec3(1.0,.84,.65)*(cone*_GarageTorchDir.z*(.18+.91*facing)/(1.0+.105*dot(d,d)));
}
vec3 LampOnSurface(vec3 world,vec3 normal,vec3 albedo) {
if(_GarageTorchDir.z<=0.0)return vec3(0.0);
return LampOnSurface(world,normal,albedo,GarageBeam(world));
}
float localPool(vec2 offset,float scale) {
float v=saturate(1.0-dot(offset,offset)*scale);
return v*v;
}
float GarageCarBeams(vec3 world) {
vec2 delta=world.xz-_GarageHeadlamps.xy;
float ahead=dot(delta,_GarageHeadlamps.zw);
float across=abs(dot(delta,vec2(-_GarageHeadlamps.w,_GarageHeadlamps.z)));
return (1.0-smoothstep(.22,.57+.24*max(0.,ahead),abs(across-.69)))*
smoothstep(0.,.41,ahead)*(1.0-smoothstep(4.,13.,ahead))*
(1.0-smoothstep(.89,1.82,world.y));
}
float GarageShot(vec3 world) {
vec3 d=world-_GarageMuzzle.xyz;
return _GarageMuzzle.w*saturate(1.0-dot(d,d)*.145);
}
vec3 GarageRoom(vec3 world,vec3 n,bool moving) {
vec2 p=world.xz;
float outside=max(1.0-smoothstep(-13.,-9.9,p.y),smoothstep(5.7,7.,p.y));
vec3 result=vec3(0.0);
if(_GarageLook.y>.5){
vec4 field=tex2Dlod(_GarageBayLight,vec4((p+vec2(12.,11.75))/vec2(24.,18.),0.0,0.0));
float live=_GaragePower.y;
float window=field.r*(1.-_GarageWindowOff);
float g_main=field.g*live+field.b*_GaragePower.x;
float east=smoothstep(7.5,9.5,p.x);
vec3 moon=vec3(.24,.48,.86)*window*(1.-live*.72);
vec3 lamps=vec3(.86,.61,.32)*g_main;
float alarm=localPool(p-vec2(10.04,5.28),.18)+localPool(p-vec2(1.62,-10.),.12);
lamps+=_GaragePower.z*vec3(1.,.092,.028)*alarm;
vec3 skyFlash=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,window));
vec3 head=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shotLight=vec3(1.,.54,.18)*GarageShot(world);
float shade=field.a*saturate(1.-world.y*1.6);
if(moving){
vec3 incoming=mix(vec3(-.44,.58,.68),vec3(.85,.51,0.),east);
float side=saturate(.17+.83*dot(n,incoming));
float up=saturate(n.y*.5+.5);
vec3 bounce=mix(vec3(.093,.14,.21),vec3(.30,.29,.27),live*(1.-outside));
bounce+=outside*vec3(.12,.15,.19);
vec3 light=bounce*(.31+.69*up)+(moon+skyFlash)*(.24+1.29*side)+lamps*(.12+.63*up);
light*=1.-.40*shade;
light+=head*(.14+.88*saturate(-dot(n.xz,_GarageHeadlamps.zw)));
result=light+shotLight*(.14+.94*GarageFacing(n,_GarageMuzzle.xyz-world));
}else{
vec3 ambient=mix(vec3(.125,.184,.259)*(1.-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
ambient=mix(ambient,vec3(.72,.76,.82),live*(1.-outside*.85));
float face=saturate(.68+.32*n.y);
vec3 lit=ambient+(moon+lamps)*face+skyFlash;
result=lit*(1.-.57*shade)+head+shotLight*.85;
}
}else{
float west=localPool(p-vec2(-3.7,4.84),.027);
float north=localPool(p-vec2(5.36,5.7),.052);
float east=localPool(p-vec2(11.55,3.72),.067);
float bay=localPool(p-vec2(1.62,-10.),.12);
float board=localPool(p-vec2(10.04,5.28),.18);
float bench=localPool(p-vec2(5.63,-8.55),.16);
float live=_GaragePower.y;
float windows=max(max(west*.5,north),east)*(1.0-_GarageWindowOff);
vec3 warm=vec3(1.0,.59,.23)*(west*_GaragePower.x*.72+live*(north*.28+board*.29+bay*.4+bench*.6));
warm+=_GaragePower.z*vec3(.94,.085,.03)*max(bay,board);
vec3 cool=vec3(.19,.37,.69)*windows*(1.0-live*.7);
vec3 lightning=_GarageFlash*vec3(.42,.65,1.)*(.24+max(outside,max(max(west,north),east)));
vec3 headlights=vec3(1.42,1.22,.83)*GarageCarBeams(world);
vec3 shot=vec3(1.0,.55,.18)*GarageShot(world);
vec3 light=vec3(0.0);
if(moving){
float sky=saturate(n.y*.5+.5);
float window=saturate(dot(n,vec3(-.59,.66,.49)));
float side=saturate(dot(n,vec3(.87,.49,0.0)));
float incoming=mix(window,side,east);
float car=saturate(-dot(n.xz,_GarageHeadlamps.zw));
float flare=GarageFacing(n,_GarageMuzzle.xyz-world);
light=mix(vec3(.081,.109,.16),vec3(.33,.31,.29),live*(1.0-outside))*(.36+.64*sky);
light+=cool*(.29+1.18*incoming)+warm*(.20+.60*sky);
light+=lightning*(.25+.8*incoming)+headlights*(.15+.81*car)+shot*(.16+.91*flare);
light+=vec3(.11,.13,.16)*outside*sky;
}else{
light=mix(vec3(.142,.214,.325)*(1.0-.66*_GarageWindowOff),vec3(.42,.53,.68),outside);
light=mix(light,vec3(.94,.94,.96),live*(1.-outside*.85));
light+=warm+cool+lightning+headlights+shot*.85;
}
result=light;
}
return result;
}
struct Input { vec3 worldPos; vec3 worldNormal; };
void surf(Input IN, inout SurfaceOutput o) {
o.Albedo = _Color.rgb;
o.Gloss = .06;
o.Specular = .17;
o.Emission=LampOnSurface(IN.worldPos,IN.worldNormal,o.Albedo);
if(_GarageInBay>.5)o.Emission+=o.Albedo*GarageRoom(IN.worldPos,IN.worldNormal,true);
o.Alpha = 1.0;
}`},Erase:{uniform:[],vert:"void main(){gl_Position=vec4(position.xy,.5,1.);}",frag:"void main(){outputColor=vec4(0.);}"},"Unlit/Color":{uniform:[["_Color","vec4",0]],vert:"void main(){initVertex();gl_Position=UnityObjectToClipPos(localVertex);}",frag:"void main(){outputColor=_Color;}"},Blit:{uniform:[["uColorBuffer","sampler2D",0]],vert:`out vec2 vUV;
void main(){vUV=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,frag:`in vec2 vUV;
void main(){outputColor=vec4(LinearToGammaSpace(texture(uColorBuffer,vUV).rgb),1.);}`}};var go=new Map,bv=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
#define saturate(a) clamp(a,0.,1.)
#define mul(a,b) ((a)*(b))
#define tex2Dlod(a,b) textureLod(a,(b).xy,(b).w)
#define texCUBElod(a,b) textureLod(a,(b).xyz,(b).w)
#define tex2Dbias(a,b) texture(a,(b).xy,(b).w)
#define UnityObjectToClipPos(a) (UNITY_MATRIX_VP*unity_ObjectToWorld*(a))
#define UnityWorldToClipPos(a) (UNITY_MATRIX_VP*vec4(a,1.))
#define UnityObjectToViewPos(a) ((UNITY_MATRIX_V*unity_ObjectToWorld*vec4(a,1.)).xyz)
#define UnityWorldSpaceViewDir(a) (_WorldSpaceCameraPos-(a))
#define UnityObjectToWorldNormal(a) normalize(uNormal*(a))
vec3 GammaToLinearSpace(vec3 c){return c*(c*(c*.305306011+.682171111)+.012522878);}
vec3 LinearToGammaSpace(vec3 c){return max(1.055*pow(max(c,vec3(0.)),vec3(.416666667))-.055,vec3(0.));}
`,wv=`
in vec3 position;
in vec3 normal;
in vec4 aTint;
in vec4 aUV0;
in vec4 aUV1;
vec4 localVertex;
vec3 localNormal;
`,Rv=`
out vec3 gWorld;
out vec3 gNormal;
out vec4 gTint;
out vec3 gCoord;
out vec3 gFill;
// Projected ambient sky, horizon and ground of the exported workshop.
vec3 fillLight(vec3 world,vec3 n){
 float y=n.y;
 vec3 result=vec3(.04478,.05456,.08053)+vec3(.02627,.03757,.0664)*y+vec3(.00343,.00603,.01282)*(2.*y*y-1.);
 for(int k=1;k<5;k++){
  if(k>=int(uCount))break;
  vec4 light=uLights[k];
  vec3 ray=light.xyz-light.w*world;
  float r=max(1.e-6,dot(ray,ray));
  float d=dot(n,ray)*inversesqrt(r);
  float energy=light.w<.5?.25+.5*d+.15625*(3.*d*d-1.):max(0.,d)/(1.+r*uRadiance[k].w);
  result+=uRadiance[k].rgb*energy;
 }
 return max(vec3(0.),result);
}
void main(){
 initVertex();
 vec4 p=unity_ObjectToWorld*localVertex;
 gWorld=p.xyz;
 gNormal=UnityObjectToWorldNormal(localNormal);
 gFill=fillLight(p.xyz,gNormal);
 gTint=aTint;
 gCoord=aUV0.xyz;
 gl_Position=UNITY_MATRIX_VP*p;
}
`,Ev=`
in vec3 gWorld;
in vec3 gNormal;
in vec4 gTint;
in vec3 gCoord;
in vec3 gFill;
struct SurfaceOutput { vec3 Albedo; vec3 Normal; vec3 Emission; float Gloss; float Specular; float Alpha; };
vec3 fromMap(vec3 N,vec3 t,vec3 p,vec2 st) {
 vec3 x=dFdx(p),y=dFdy(p);
 vec2 a=dFdx(st),b=dFdy(st);
 vec3 h=cross(y,N),v=cross(N,x);
 vec3 right=h*a.x+v*b.x,up=h*a.y+v*b.y;
 float s=inversesqrt(max(1.e-16,max(dot(right,right),dot(up,up))));
 return normalize(mat3(right*s,up*s,N)*t);
}
#define WorldNormalVector(IN,T) fromMap(IN.worldNormal,T,IN.worldPos,IN.uv_MainTex)
`;function Av(n){return`
void main(){
 Input IN;
 IN.worldNormal=normalize(gNormal);
 IN.worldPos=gWorld;
 ${n!=="Painted"?"IN.color=gTint;":""}
 ${n==="Gear"?"IN.chart=gCoord;":""}
 ${n==="Survivor"||n==="Cast"?"IN.uv_MainTex=gCoord.xy;IN.screenPos=vec4(gl_FragCoord.xy/_ScreenParams.xy,0.,1.);":""}
 SurfaceOutput o=SurfaceOutput(vec3(0.),vec3(0.,0.,1.),vec3(0.),0.,0.,1.);
 surf(IN,o);
 vec3 n=${n==="Survivor"?"WorldNormalVector(IN,o.Normal)":"IN.worldNormal"};
 // The source surface materials have black _SpecColor. Wet and torch highlights
 // are already present in Emission, so there is no second specular pass.
 float lambert=max(0.,dot(n,uLights[0].xyz));
 vec3 lit=o.Albedo*(gFill+lambert*uRadiance[0].rgb)+o.Emission;
 vec4 c=vec4(lit,o.Alpha);
 ${n==="Cast"?"airColor(IN,o,c);":""}
 outputColor=c;
}`}var ci=[["position",3],["normal",3],["aTint",4],["aUV0",4],["aUV1",4],["aBones",4],["aWeights",4],["aDelta0",3],["aDelta1",3],["aDelta2",3],["aDelta3",3]],Sv=[["unity_ObjectToWorld","mat4"],["uNormal","mat3"],["UNITY_MATRIX_VP","mat4"],["UNITY_MATRIX_V","mat4"],["UNITY_MATRIX_P","mat4"],["_WorldSpaceCameraPos","vec3"],["uCamFacing","vec3"],["_Time","vec4"],["_ScreenParams","vec4"],["unity_OrthoParams","vec4"]];function li(n,e=0,t=0){let r=n+"|"+e+"|"+t;if(go.has(r))return go.get(r);let a=po[n];if(!a)throw Error("Missing shader "+n);let i=Sv.concat(a.uniform);a.surface&&i.push(["uLights","vec4",5],["uRadiance","vec4",5],["uCount","float"]),e&&i.push(["uBones","mat4",e]),t&&i.push(["uMorph","vec4"]);let s="",o="";if(e){o+=`in vec4 aBones;
in vec4 aWeights;
`;for(let g=0;g<t;g++)o+="in vec3 aDelta"+g+`;
`,s+="localVertex.xyz+=aDelta"+g+"*uMorph["+g+`];
`;s+=`ivec4 ids=ivec4(aBones);
 mat4 skin=uBones[ids.x]*aWeights.x+uBones[ids.y]*aWeights.y+uBones[ids.z]*aWeights.z+uBones[ids.w]*aWeights.w;
 localVertex=skin*localVertex;
 localNormal=mat3(skin)*normal;
`}let l=i.map(([g,d,m])=>"uniform "+d+" "+g+(m?"["+m+"]":"")+";").join(`
`)+`
`,c=bv+l,h=c+wv+o+`void initVertex(){localVertex=vec4(position,1.0);localNormal=normal;
`+s+`}
`+(a.surface?Rv:a.vert),f=c+`#define clip(a) if((a)<0.0)discard
out vec4 outputColor;
`+(a.surface?Ev+a.frag+`
`+Av(a.surface):a.frag),_={id:r,key:n,vs:h,fs:f,uniform:i,attributes:ci.slice(0,e?7+t:5).map(g=>g[0])};return go.set(r,_),_}function Vu(){let n=Object.keys(po).map(e=>li(e));for(let[e,t,r]of[[19,0,"Garage/Cast"],[49,2,"Garage/HeroPilot"]])for(let a of[r,"Garage/ShadowSilhouette","Garage/TorchDepth"])n.push(li(a,e,t));return n}var Ku={"Garage/ChaseWater":2985,"Garage/GroundShade":2990,"Garage/ImpactFilm":2995,"Garage/WorkshopAir":3003,"Garage/NightRain":3005,"Garage/Powder":3006,"Garage/ImpactBurst":3007},Cv=new Set(Object.keys(Ku)),Pv={_Opacity:1,_Top:1e3,_Coverage:1,_Gloss:.19,_Paint:new Float32Array([1,1,1,1]),_Color:new Float32Array([1,1,1,1]),_BumpScale:1},qu=new Float32Array([0,0,0,0]),Xu=new Map;function Fv(n){let e=Xu.get(n);return e||Xu.set(n,e=new Float32Array(n)),e}var Yu=(n,e)=>({id:e?-100:-101,w:1,h:1,rev:1,flags:e?1:0,slot:-2,src:{bytes:new Uint8Array((e?6:1)*4).fill(n)}}),Gv=Yu(255,!1),Mv=Yu(0,!0);function zn(n){return n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)}var xt=(n=4)=>new Float32Array(n);function Dv(){return{uLights:xt(20),uRadiance:xt(20),uCount:0,_ScreenParams:xt(),_Time:xt(),uCamFacing:xt(3),UNITY_MATRIX_V:xt(16),UNITY_MATRIX_P:xt(16),unity_OrthoParams:xt(),_Silhouette_TexelSize:xt(),uNormal:xt(9),_GarageLook:xt(),_Paint:xt(),_Color:xt()}}function Iv(n,e,t,r){let a=e.vp,i=e.flags&2;n.UNITY_MATRIX_VP=a,n._WorldSpaceCameraPos=e.eye;let s=n._ScreenParams;s[0]=t,s[1]=r,s[2]=1+1/t,s[3]=1+1/r,s=n._Time,s[0]=e.time/20,s[1]=e.time,s[2]=e.time*2,s[3]=e.time*3,n.unity_OrthoParams[3]=i?1:0;let o=n.UNITY_MATRIX_V,l=n.UNITY_MATRIX_P,c=e.eye,h=e.forward,f=Math.hypot(a[0],a[4],a[8]),_=Math.hypot(a[1],a[5],a[9]);for(let g=0;g<3;g++){let d=g*4;o[d]=a[d]/f,o[d+1]=a[d+1]/_,o[d+2]=n.uCamFacing[g]=-h[g]}for(let g=0;g<3;g++)o[g+12]=-(o[g]*c[0]+o[g+4]*c[1]+o[g+8]*c[2]);o[15]=1,l[0]=f,l[5]=_,l[10]=-a[2]*h[0]-a[6]*h[1]-a[10]*h[2],l[11]=i?0:-1,l[14]=a[14]+a[2]*c[0]+a[6]*c[1]+a[10]*c[2],l[15]=i?1:0,n.sun=null,n.active=e.lights;for(let g of e.lights){let d=g.kind===1;d&&!n.sun&&(n.sun=g);let m=g.radiance??=xt(4);for(let v=0;v<3;v++){let T=g.color[v]*g.intensity;m[v]=T>1?Math.pow(T,2.2):zn(Math.max(0,T))}m[3]=d?0:25/Math.max(1e-4,g.range*g.range),g.weight=Math.max(m[0],m[1],m[2])}if(n.sun){let g=n.sun;n.uLights[0]=-g.dir[0],n.uLights[1]=-g.dir[1],n.uLights[2]=-g.dir[2],n.uLights[3]=0,n.uRadiance.set(g.radiance)}else n.uLights[0]=0,n.uLights[1]=1,n.uLights[2]=0,n.uLights[3]=0,n.uRadiance.fill(0,0,4);n._GarageLook.set(e.flags&1?[1,1,1,0]:e.uniforms?._GarageLook||qu)}function Bv(n){if(n.anchor)return n.anchor;let e=n.p,t=1e9,r=1e9,a=1e9,i=-1e9,s=-1e9,o=-1e9;for(let l=0;l<e.length;l+=3){let c=e[l],h=e[l+1],f=e[l+2];t=Math.min(c,t),i=Math.max(c,i),r=Math.min(h,r),s=Math.max(h,s),a=Math.min(f,a),o=Math.max(f,o)}return n.anchor=new Float32Array([(i+t)*.5,(s+r)*.5,(o+a)*.5,(i-t)*.5,(s-r)*.5,(o-a)*.5])}function Lv(n,e){let t=Bv(e.geo),r=e.mat4,a=n.nearest??=[],i=n.scores??=xt(4),s=t[0]*r[0]+t[1]*r[4]+t[2]*r[8]+r[12],o=t[0]*r[1]+t[1]*r[5]+t[2]*r[9]+r[13],l=t[0]*r[2]+t[1]*r[6]+t[2]*r[10]+r[14],c=Math.sqrt(t[3]*t[3]*(r[0]*r[0]+r[1]*r[1]+r[2]*r[2])+t[4]*t[4]*(r[4]*r[4]+r[5]*r[5]+r[6]*r[6])+t[5]*t[5]*(r[8]*r[8]+r[9]*r[9]+r[10]*r[10])),h=0;for(let f of n.active){if(f===n.sun)continue;let _=s-f.pos[0],g=o-f.pos[1],d=l-f.pos[2],m=_*_+g*g+d*d;if(f.kind!==1&&m>(f.range+c)*(f.range+c))continue;let v=f.kind===1?f.weight*10:f.weight/(1+m*f.radiance[3]);if(h===4&&v<i[3])continue;let T=Math.min(3,h);for(;T>0&&v>i[T-1];)i[T]=i[T-1],a[T]=a[T-1],T--;i[T]=v,a[T]=f,h=Math.min(4,h+1)}for(let f=0;f<h;f++){let _=a[f],g=4+f*4,d=_.kind===1;n.uLights[g]=d?-_.dir[0]:_.pos[0],n.uLights[g+1]=d?-_.dir[1]:_.pos[1],n.uLights[g+2]=d?-_.dir[2]:_.pos[2],n.uLights[g+3]=d?0:1,n.uRadiance.set(_.radiance,g)}n.uCount=h+1}function Ov(n,e){for(let t=0;t<3;t++){let r=t*4,a=t*3,i=1/Math.max(1e-12,n[r]*n[r]+n[r+1]*n[r+1]+n[r+2]*n[r+2]);e[a]=n[r]*i,e[a+1]=n[r+1]*i,e[a+2]=n[r+2]*i}}function ju(n,e){let t=n.p.length/3,r=[n.p,n.n,n.tint,n.u||n.uv,n.v||n.uv1,n.joints,n.weights,...n.shapes];for(let a=0;a<r.length&&a<ci.length;a++){let i=r[a];if(!i?.length)continue;let s=i.length/t;if(s!==Math.floor(s)||s>4||s<1)throw Error("Vertex mismatch "+n.name+" "+a+" "+i.length+" "+t);e(ci[a][0],i,s,i instanceof Uint8Array)}}function Zu(n){if(n.flags&1){let e=n.w*n.h*4;return Array.from({length:6},(t,r)=>n.src.bytes.subarray(r*e,(r+1)*e))}if(n.src?.image){let e=n.src.image;if(e.naturalWidth===n.w&&e.naturalHeight===n.h)return e;let t=document.createElement("canvas");t.width=n.w,t.height=n.h;let r=t.getContext("2d");return r.imageSmoothingQuality="high",r.drawImage(e,0,0,n.w,n.h),t}return n.pixels||n.src?.bytes||new Uint8Array(n.w*n.h*4).fill(255)}function Uv(n,e){return n.q-e.q||n.z-e.z}function zv(n,e){let t=e.forward;for(let r of n)r.q=Ku[r.mat.shader]||r.mat.queue||2e3,r.z=r.q>2500?-(r.mat4[12]*t[0]+r.mat4[13]*t[1]+r.mat4[14]*t[2]):0;n.sort(Uv)}var kv={id:-1,name:"Output",rev:1,shapes:[],faces:[new Uint32Array([0,1,2])],p:new Float32Array([-1,-1,0,3,-1,0,-1,3,0])},Nv={id:-1,geo:kv,mat:{id:-1,p:{},shader:"Blit",queue:3100},sub:0,mat4:new Float32Array(16)};function Qu(n,e){let t=Dv(),r,a,i={id:-2,w:0,h:0,rev:0,flags:2,linear:!0},s=!1,o=new Float32Array(4);function l(h,f,_,g){if((f==="uLights"||f==="uRadiance"||f==="uCount")&&a!==h&&(Lv(t,h),a=h),f==="uColorBuffer")return n.texture(i);if(f==="unity_ObjectToWorld")return h.mat4;if(f==="uNormal")return Ov(h.mat4,t.uNormal),t.uNormal;if(f==="uBones")return h.bones.b;if(f==="uMorph")return h.bones.m;if(f==="_Silhouette_TexelSize"){let m=h.mat.p._Silhouette,v=t._Silhouette_TexelSize;return m&&(v[0]=1/m.w,v[1]=1/m.h,v[2]=m.w,v[3]=m.h),v}if(f==="_GarageLook")return t[f];let d=h.uniforms?.[f]??h.props?.p[f]??h.mat.p[f]??r.uniforms?.[f]??Pv[f]??t[f];if(_==="sampler2D"||_==="samplerCube")return n.texture(d||(_==="samplerCube"?Mv:Gv));if(d!=null){if(f==="_Paint"||f==="_Color"){let m=t[f];return m[0]=zn(d[0]),m[1]=zn(d[1]),m[2]=zn(d[2]),m[3]=d[3],m}return d}return g?Fv(g*4):_==="float"?0:qu}function c(h){let f=h.effect&&h.pass?"Erase":h.mat.shader,_=h.bones?.b?.length/16||0,g=li(f,_,_?Math.min(4,h.geo.shapes.length):0),d=0,m=!0,v=!1,T=!1;switch(f){case"Erase":case"Blit":m=!1;break;case"Garage/ShadowSilhouette":d=4,m=!1;break;case"Garage/TorchDepth":d=5,m=!1;break;case"Garage/Workshop":m=h.mat.p._ZWrite!==0,d=h.mat.p._Dst?1:0;break;case"Garage/Coupe":m=h.mat.p._Depth!==0,d=1;break;case"Garage/ChaseWoods":case"Garage/Painted":v=!0;break;default:Cv.has(f)&&(d=f==="Garage/GroundShade"?3:f==="Garage/WorkshopAir"?2:1,m=!1,T=f==="Garage/ImpactFilm")}n.draw(h,g,l,d,m,v,T)}return{name:n.name,resize(h,f){(i.w!==h||i.h!==f)&&(i.w=h,i.h=f,i.rev++,n.release(i.id)),n.resize(h,f)},release:h=>n.release(h),render(h,f){if(!f.length){s&&(o.set([.003,.006,.009,1]),n.begin(h),n.pass(null,o),n.endPass(),n.finish(),s=!1);return}s=!0,r=h,a=null;let _=window.g911.quality===1?0:2;i.samples!==_&&(i.samples=_,i.rev++,n.release(i.id));let g=e.width,d=e.height;Iv(t,h,g,d);for(let m=0;m<3;m++)o[m]=zn(h.bg[m]);o[3]=1,n.begin(h);for(let m=0;m<f.length;m++){let v=f[m];v.target||zv(v.entries,h),n.pass(v.target||i,v.target?v.clear:o);for(let T=0;T<v.entries.length;T++)c(v.entries[T]);n.endPass()}n.pass(null,null),c(Nv),n.endPass(),n.finish()}}}var Hv=[y.ALPHA_DISABLE,y.ALPHA_COMBINE,y.ALPHA_ONEONE,y.ALPHA_MULTIPLY,y.ALPHA_ONEONE,y.ALPHA_ONEONE];async function $u(n){let e=new K(n,!1,{preserveDrawingBuffer:!1,alpha:!1,stencil:!1,doNotHandleContextLost:!0,antialias:!1,powerPreference:"default",audioEngine:!1},!1);if(e.webGLVersion<2)throw Error("\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0441\u0446\u0435\u043D\u044B \u043D\u0443\u0436\u0435\u043D WebGL 2");let t=e._gl,r=new Map,a=new Map,i=new Map,s=0,o=0,l=null,c=y.TEXTUREFORMAT_RGBA,h=y.TEXTURETYPE_UNSIGNED_BYTE,f=y.TEXTURE_BILINEAR_SAMPLINGMODE,_=y.TEXTURE_TRILINEAR_SAMPLINGMODE;function g(x){let R=r.get(x.id);if(R&&R.rev===x.rev)return R;R?.target&&(R.target.dispose(),R=null);let E=R?.handle,G;if(x.flags&2)G=e.createRenderTargetTexture({width:x.w,height:x.h},{generateDepthBuffer:!!x.linear,generateMipMaps:!1,generateStencilBuffer:!1,type:h,format:c,samplingMode:f,useSRGBBuffer:!!x.linear,samples:x.samples||1}),x.samples>1&&G.samples!==x.samples&&G.setSamples(x.samples),E=G.texture;else if(R)x.pixels&&e.updateRawTexture(E,x.pixels,c,!1,null,h,!!(x.flags&8));else{let F=Zu(x),N=x.slot>=0||x.w>=128&&x.h>=128;if(x.flags&1){let H=(x.flags&8)!==0;if(E=e.createRawCubeTexture(H?null:F,x.w,c,h,N,!1,N?_:f,null),H){e._bindTextureDirectly(t.TEXTURE_CUBE_MAP,E,!0,!0),e._unpackFlipY(!1);for(let q=0;q<6;q++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,t.SRGB8_ALPHA8,x.w,x.h,0,t.RGBA,t.UNSIGNED_BYTE,F[q]);N&&t.generateMipmap(t.TEXTURE_CUBE_MAP),e._bindTextureDirectly(t.TEXTURE_CUBE_MAP,null),E._useSRGBBuffer=!0,E.isReady=!0}}else{let H=!1;if(!(F instanceof Uint8Array)){let q=document.createElement("canvas");q.width=x.w,q.height=x.h;let B=q.getContext("2d",{willReadFrequently:!0});B.drawImage(F,0,0,x.w,x.h),F=new Uint8Array(B.getImageData(0,0,x.w,x.h).data.buffer),q.width=1,q.height=1,H=!0}E=e.createRawTexture(F,x.w,x.h,c,N,H,N?_:f,null,h,0,!!(x.flags&8))}}if(!R){let F=x.flags&7?y.TEXTURE_CLAMP_ADDRESSMODE:y.TEXTURE_WRAP_ADDRESSMODE;e.updateTextureWrappingMode(E,F,F,F)}let I={handle:E,target:G,rev:x.rev};return r.set(x.id,I),I}function d(x){for(let R of Object.values(x.buffers))R.dispose();for(let R of x.index)e._releaseBuffer(R)}function m(x){let R=r.get(x);R&&((R.target||R.handle).dispose(),r.delete(x));let E=a.get(x);E&&(d(E),a.delete(x))}function v(x){let R=a.get(x.id);if(R?.rev===x.rev)return R;R&&(R.n!==x.p.length||R.index.length!==x.faces.length||R.lens.some((F,N)=>x.faces[N].length!==F))&&(d(R),R=null);let E=R?.buffers||{},G=R?.index||[];ju(x,(F,N,H,q)=>{E[F]?E[F].update(N):E[F]=new ce(e,N,F,{updatable:!0,size:H,stride:H,normalized:q,type:q?ce.UNSIGNED_BYTE:ce.FLOAT})});let I=x.p.length/3;if(!R)for(let[F,N]of[["normal",3],["aTint",4],["aUV0",2],["aUV1",2]]){if(E[F])continue;let H=new Uint8Array(I*N);if(F==="aTint"&&H.fill(255),F==="normal")for(let q=1;q<H.length;q+=3)H[q]=255;E[F]=new ce(e,H,F,{size:N,stride:N,type:ce.UNSIGNED_BYTE,normalized:!0})}for(let F=0;F<x.faces.length;F++)G[F]?e.updateDynamicIndexBuffer(G[F],x.faces[F]):G[F]=e.createIndexBuffer(x.faces[F],!0);return R={buffers:E,index:G,rev:x.rev,n:x.p.length,lens:x.faces.map(F=>F.length)},a.set(x.id,R),R}function T(x){let R=i.get(x.id);if(R)return R;let E,G=[],I=[];for(let[N,H]of x.uniform)(H.startsWith("sampler")?G:I).push(N);return R={effect:e.createEffect({vertexSource:x.vs,fragmentSource:x.fs.replace("out vec4 outputColor;","layout(location = 0) out vec4 outputColor;")},x.attributes,I,G,"",null,null,(N,H)=>{E=H,console.error("G37 SHADER",x.id,H)}),fields:null,check(){if(E)throw Error(x.id+" "+E)}},i.set(x.id,R),R}function b(x,R,E,G){for(let I=0;I<E.samplers.length;I++){let F=E.samplers[I];E.uploaded[I]=G(R,F[0],F[1],0)}for(let I=0;I<E.samplers.length;I++)x._bindTexture(E.samplers[I][0],E.uploaded[I]);for(let I=0;I<E.length;I++){let F=E[I],N=F[0],H=F[1],q=F[2],B=G(R,N,H,q);switch(H){case"mat4":x.setMatrices(N,B);break;case"mat3":x.setMatrix3x3(N,B);break;case"vec4":q?x.setFloatArray4(N,B):x.setFloat4(N,B[0],B[1],B[2],B[3]);break;case"vec3":x.setFloat3(N,B[0],B[1],B[2]);break;case"float":x.setFloat(N,B);break;case"sampler2D":case"samplerCube":x._bindTexture(N,B);break}}}await Promise.all(Vu().map(x=>T(x).effect.whenCompiledAsync()));let C=new Dt(0,0,0,1),A={name:"Babylon.js "+K.Version+" / WebGL2",resize(x,R){e.setSize(x,R,!0)},release:m,texture:x=>g(x).handle,begin(){e.beginFrame(),s=o=0},pass(x,R){l=x?g(x).target:null,l?e.bindFramebuffer(l,0,void 0,void 0,!0):(e.restoreDefaultFramebuffer(),e.setViewport({x:0,y:0,width:1,height:1},n.width,n.height)),R&&(e.setDepthWrite(!0),e.clear(C.set(R[0],R[1],R[2],R[3]),!0,!0,!1))},draw(x,R,E,G,I,F,N){let H=T(R),q=H.effect;if(H.check(),!q.isReady())return;if(!H.fields){let se=R.uniform.filter(([ve])=>q.getUniform(ve)!=null);H.fields=se.filter(ve=>!ve[1].startsWith("sampler")),H.fields.samplers=se.filter(ve=>ve[1].startsWith("sampler")),H.fields.uploaded=[]}e.enableEffect(q),e.setState(F,N?-1:0,!1,F,!0,void 0,N?-1:0),e.setAlphaMode(Hv[G],!0),e.setAlphaEquation(G===4?y.ALPHA_EQUATION_MAX:G===5?y.ALPHA_EQUATION_MIN:y.ALPHA_EQUATION_ADD),e.setDepthBuffer(R.key!=="Erase"&&R.key!=="Blit"&&G<4),e.setDepthFunctionToLessOrEqual(),e.setDepthWrite(I);let B=v(x.geo),$=x.geo.faces[x.sub];b(q,x,H.fields,E),e.bindBuffers(B.buffers,B.index[x.sub],q),e.drawElementsType(y.MATERIAL_TriangleFillMode,0,$.length),s++,o+=$.length/3},endPass(){l&&(e.unBindFramebuffer(l,!0),l=null)},finish(){e.endFrame();let x=window.g911;x.calls=s,x.visibleTri=o,x.buffers=a.size,x.textures=r.size}};return Qu(A,n)}Vo($u,jo);
