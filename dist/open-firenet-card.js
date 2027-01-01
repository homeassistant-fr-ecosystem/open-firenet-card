function e(e,t,i,n){var s,a=arguments.length,o=a<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,t,i,n);else for(var r=e.length-1;r>=0;r--)(s=e[r])&&(o=(a<3?s(o):a>3?s(t,i,o):s(t,i))||o);return a>3&&o&&Object.defineProperty(t,i,o),o}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),s=new WeakMap;let a=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=s.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&s.set(t,e))}return e}toString(){return this.cssText}};const o=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,n)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[n+1],e[0]);return new a(i,e,n)},r=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new a("string"==typeof e?e:e+"",void 0,n))(t)})(e):e,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:p,getOwnPropertySymbols:u,getPrototypeOf:h}=Object,m=globalThis,_=m.trustedTypes,g=_?_.emptyScript:"",f=m.reactiveElementPolyfillSupport,b=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},y=(e,t)=>!c(e,t),$={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(e,i,t);void 0!==n&&l(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){const{get:n,set:s}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:n,set(t){const a=n?.call(this);s?.call(this,t),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=h(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...p(e),...u(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(r(e))}else void 0!==e&&t.push(r(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,n)=>{if(i)e.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of n){const n=document.createElement("style"),s=t.litNonce;void 0!==s&&n.setAttribute("nonce",s),n.textContent=i.cssText,e.appendChild(n)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(void 0!==n&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(t,i.type);this._$Em=e,null==s?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(e,t){const i=this.constructor,n=i._$Eh.get(e);if(void 0!==n&&this._$Em!==n){const e=i.getPropertyOptions(n),s="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=n;const a=s.fromAttribute(t,e.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(e,t,i,n=!1,s){if(void 0!==e){const a=this.constructor;if(!1===n&&(s=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??y)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:s},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==s||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===n&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,n=this[t];!0!==e||this._$AL.has(t)||void 0===n||this.C(t,void 0,i,n)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[b("elementProperties")]=new Map,w[b("finalized")]=new Map,f?.({ReactiveElement:w}),(m.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,k=e=>e,A=x.trustedTypes,S=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,C="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+E,z=`<${P}>`,M=document,O=()=>M.createComment(""),N=e=>null===e||"object"!=typeof e&&"function"!=typeof e,T=Array.isArray,F="[ \t\n\f\r]",q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,H=/>/g,I=RegExp(`>|${F}(?:([^\\s"'>=/]+)(${F}*=${F}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,U=/"/g,D=/^(?:script|style|textarea|title)$/i,L=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),B=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),W=new WeakMap,V=M.createTreeWalker(M,129);function G(e,t){if(!T(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(t):t}const J=(e,t)=>{const i=e.length-1,n=[];let s,a=2===t?"<svg>":3===t?"<math>":"",o=q;for(let t=0;t<i;t++){const i=e[t];let r,c,l=-1,d=0;for(;d<i.length&&(o.lastIndex=d,c=o.exec(i),null!==c);)d=o.lastIndex,o===q?"!--"===c[1]?o=R:void 0!==c[1]?o=H:void 0!==c[2]?(D.test(c[2])&&(s=RegExp("</"+c[2],"g")),o=I):void 0!==c[3]&&(o=I):o===I?">"===c[0]?(o=s??q,l=-1):void 0===c[1]?l=-2:(l=o.lastIndex-c[2].length,r=c[1],o=void 0===c[3]?I:'"'===c[3]?U:j):o===U||o===j?o=I:o===R||o===H?o=q:(o=I,s=void 0);const p=o===I&&e[t+1].startsWith("/>")?" ":"";a+=o===q?i+z:l>=0?(n.push(r),i.slice(0,l)+C+i.slice(l)+E+p):i+E+(-2===l?t:p)}return[G(e,a+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),n]};class Z{constructor({strings:e,_$litType$:t},i){let n;this.parts=[];let s=0,a=0;const o=e.length-1,r=this.parts,[c,l]=J(e,t);if(this.el=Z.createElement(c,i),V.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(n=V.nextNode())&&r.length<o;){if(1===n.nodeType){if(n.hasAttributes())for(const e of n.getAttributeNames())if(e.endsWith(C)){const t=l[a++],i=n.getAttribute(e).split(E),o=/([.?@])?(.*)/.exec(t);r.push({type:1,index:s,name:o[2],strings:i,ctor:"."===o[1]?te:"?"===o[1]?ie:"@"===o[1]?ne:ee}),n.removeAttribute(e)}else e.startsWith(E)&&(r.push({type:6,index:s}),n.removeAttribute(e));if(D.test(n.tagName)){const e=n.textContent.split(E),t=e.length-1;if(t>0){n.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)n.append(e[i],O()),V.nextNode(),r.push({type:2,index:++s});n.append(e[t],O())}}}else if(8===n.nodeType)if(n.data===P)r.push({type:2,index:s});else{let e=-1;for(;-1!==(e=n.data.indexOf(E,e+1));)r.push({type:7,index:s}),e+=E.length-1}s++}}static createElement(e,t){const i=M.createElement("template");return i.innerHTML=e,i}}function Q(e,t,i=e,n){if(t===B)return t;let s=void 0!==n?i._$Co?.[n]:i._$Cl;const a=N(t)?void 0:t._$litDirective$;return s?.constructor!==a&&(s?._$AO?.(!1),void 0===a?s=void 0:(s=new a(e),s._$AT(e,i,n)),void 0!==n?(i._$Co??=[])[n]=s:i._$Cl=s),void 0!==s&&(t=Q(e,s._$AS(e,t.values),s,n)),t}class X{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??M).importNode(t,!0);V.currentNode=n;let s=V.nextNode(),a=0,o=0,r=i[0];for(;void 0!==r;){if(a===r.index){let t;2===r.type?t=new Y(s,s.nextSibling,this,e):1===r.type?t=new r.ctor(s,r.name,r.strings,this,e):6===r.type&&(t=new se(s,this,e)),this._$AV.push(t),r=i[++o]}a!==r?.index&&(s=V.nextNode(),a++)}return V.currentNode=M,n}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class Y{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,n){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),N(e)?e===K||null==e||""===e?(this._$AH!==K&&this._$AR(),this._$AH=K):e!==this._$AH&&e!==B&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>T(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==K&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(M.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,n="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Z.createElement(G(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{const e=new X(n,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=W.get(e.strings);return void 0===t&&W.set(e.strings,t=new Z(e)),t}k(e){T(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,n=0;for(const s of e)n===t.length?t.push(i=new Y(this.O(O()),this.O(O()),this,this.options)):i=t[n],i._$AI(s),n++;n<t.length&&(this._$AR(i&&i._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,s){this.type=1,this._$AH=K,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(e,t=this,i,n){const s=this.strings;let a=!1;if(void 0===s)e=Q(this,e,t,0),a=!N(e)||e!==this._$AH&&e!==B,a&&(this._$AH=e);else{const n=e;let o,r;for(e=s[0],o=0;o<s.length-1;o++)r=Q(this,n[i+o],t,o),r===B&&(r=this._$AH[o]),a||=!N(r)||r!==this._$AH[o],r===K?e=K:e!==K&&(e+=(r??"")+s[o+1]),this._$AH[o]=r}a&&!n&&this.j(e)}j(e){e===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===K?void 0:e}}class ie extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==K)}}class ne extends ee{constructor(e,t,i,n,s){super(e,t,i,n,s),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??K)===B)return;const i=this._$AH,n=e===K&&i!==K||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==K&&(i===K||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class se{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}}const ae=x.litHtmlPolyfillSupport;ae?.(Z,Y),(x.litHtmlVersions??=[]).push("3.3.3");const oe=globalThis;class re extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const n=i?.renderBefore??t;let s=n._$litPart$;if(void 0===s){const e=i?.renderBefore??null;n._$litPart$=s=new Y(t.insertBefore(O(),e),e,void 0,i??{})}return s._$AI(e),s})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}}re._$litElement$=!0,re.finalized=!0,oe.litElementHydrateSupport?.({LitElement:re});const ce=oe.litElementPolyfillSupport;ce?.({LitElement:re}),(oe.litElementVersions??=[]).push("4.2.2");const le=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},de={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:y},pe=(e=de,t,i)=>{const{kind:n,metadata:s}=i;let a=globalThis.litPropertyMetadata.get(s);if(void 0===a&&globalThis.litPropertyMetadata.set(s,a=new Map),"setter"===n&&((e=Object.create(e)).wrapped=!0),a.set(i.name,e),"accessor"===n){const{name:n}=i;return{set(i){const s=t.get.call(this);t.set.call(this,i),this.requestUpdate(n,s,e,!0,i)},init(t){return void 0!==t&&this.C(n,void 0,e,t),t}}}if("setter"===n){const{name:n}=i;return function(i){const s=this[n];t.call(this,i),this.requestUpdate(n,s,e,!0,i)}}throw Error("Unsupported decorator location: "+n)};function ue(e){return(t,i)=>"object"==typeof i?pe(e,t,i):((e,t,i)=>{const n=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),n?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function he(e){return ue({...e,state:!0,attribute:!1})}const me=["status","climate","temperatures","fans","consumption","mechanics","bridge","schedule"],_e=me.filter(e=>"status"!==e),ge="open_firenet",fe=me,be=["climate","temperatures","consumption"],ve={off:{labelKey:"state.off",icon:"mdi:power",tone:"off",burning:!1},standby:{labelKey:"state.standby",icon:"mdi:sleep",tone:"idle",burning:!1},ignition:{labelKey:"state.ignition",icon:"mdi:fire",tone:"active",burning:!0},flame_start:{labelKey:"state.flame_start",icon:"mdi:fire",tone:"active",burning:!0},heating:{labelKey:"state.heating",icon:"mdi:fire",tone:"active",burning:!0},cleaning:{labelKey:"state.cleaning",icon:"mdi:auto-fix",tone:"busy",burning:!1},burn_off:{labelKey:"state.burn_off",icon:"mdi:fire-off",tone:"idle",burning:!1},splitlog:{labelKey:"state.splitlog",icon:"mdi:fire",tone:"active",burning:!0},splitlog_check:{labelKey:"state.splitlog_check",icon:"mdi:fire",tone:"active",burning:!0},splitlog_refuel:{labelKey:"state.splitlog_refuel",icon:"mdi:fire-alert",tone:"busy",burning:!0},splitlog_no_refuel:{labelKey:"state.splitlog_no_refuel",icon:"mdi:fire-off",tone:"idle",burning:!1},unknown:{labelKey:"state.unknown",icon:"mdi:help-circle-outline",tone:"idle",burning:!1}},ye={labelKey:"state.unknown",icon:"mdi:help-circle-outline",tone:"idle",burning:!1},$e={manual:"preset.manual",auto:"preset.auto",comfort:"preset.comfort"},we=["auto","1","2","3","4","5"],xe={climate:{domain:"climate",key:"open_firenet"},stove_state:{domain:"sensor",key:"stove_state"},connected:{domain:"binary_sensor",key:"connected"},burning:{domain:"binary_sensor",key:"burning"},problem:{domain:"binary_sensor",key:"problem"},hopper_lid:{domain:"binary_sensor",key:"hopper_lid"},room_temperature:{domain:"sensor",key:"room_temperature"},combustion_temperature:{domain:"sensor",key:"combustion_temperature"},board_temperature:{domain:"sensor",key:"board_temperature"},pellets_total_kg:{domain:"sensor",key:"pellets_total_kg"},pellet_hours:{domain:"sensor",key:"pellet_hours"},log_runtime:{domain:"sensor",key:"log_runtime"},service_countdown_kg:{domain:"sensor",key:"service_countdown_kg"},fan_speed_rpm:{domain:"sensor",key:"fan_speed_rpm"},auger_speed_rpm:{domain:"sensor",key:"auger_speed_rpm"},power_actual_percent:{domain:"sensor",key:"power_actual_percent"},air_flaps_percent:{domain:"sensor",key:"air_flaps_percent"},air_flaps_target_percent:{domain:"sensor",key:"air_flaps_target_percent"},wifi_rssi:{domain:"sensor",key:"wifi_rssi"},uptime_seconds:{domain:"sensor",key:"uptime_seconds"},heating_power:{domain:"number",key:"heating_power"},setback_temperature:{domain:"number",key:"setback_temperature"},frost_protection_temperature:{domain:"number",key:"frost_protection_temperature"},room_temperature_offset:{domain:"number",key:"room_temperature_offset"},bake_target_temperature:{domain:"number",key:"bake_target_temperature"},target_temperature:{domain:"sensor",key:"target_temperature"},multiair_1:{domain:"fan",key:"multiair_1"},multiair_2:{domain:"fan",key:"multiair_2"},multiair_1_area:{domain:"number",key:"multiair_1_area"},multiair_2_area:{domain:"number",key:"multiair_2_area"},heating_schedule:{domain:"switch",key:"heating_schedule"},power:{domain:"switch",key:"power"},frost_protection:{domain:"switch",key:"frost_protection"},pellet_hopper_level:{domain:"sensor",key:"pellet_hopper_level"}};function ke(e,t){if(t.entity)return t.entity;const i=e.entities??{};for(const[e,t]of Object.entries(i))if(t.platform===ge&&e.startsWith("climate."))return e;return e.states["climate.open_firenet"]?"climate.open_firenet":void 0}function Ae(e,t){const i={},n=ke(e,t),s=function(e,t){const i=e.entities??{},n=t?i[t]?.device_id??void 0:void 0;if(n){const e=Object.keys(i).filter(e=>i[e].device_id===n);if(e.length)return e}const s=Object.keys(i).filter(e=>i[e].platform===ge);return s.length?s:Object.keys(e.states).filter(e=>{const t=e.split(".")[1]??"",s=t===ge||t.startsWith(`${ge}_`);return n?s&&i[e]?.device_id===n:s})}(e,n),a=new Set(s),o=e.entities??{},r=new Map;for(const e of s){const t=o[e],i=t?.translation_key;i&&r.set(`${e.split(".")[0]}.${i}`,e)}for(const[e,n]of Object.entries(xe)){const o=t[e];if("string"==typeof o&&o){i[e]=o;continue}const c=r.get(`${n.domain}.${n.key}`);if(c){i[e]=c;continue}const l=`.${ge}_${n.key}`,d=s.find(e=>a.has(e)&&e.endsWith(l));if(d)i[e]=d;else if(n.key===ge){const t=`${n.domain}.${ge}`;a.has(t)&&(i[e]=t)}}if(!i.climate){const e=n&&n.startsWith("climate.")&&a.has(n)?n:s.find(e=>a.has(e)&&e.startsWith("climate."));e&&(i.climate=e)}return i}var Se={"card.default_title":"Pellet stove","error.config_missing":"open-firenet-card: configuration is missing","error.no_entities":'No Open Firenet entity found. Make sure the integration is installed, or set the "entity" option.',"error.entity_not_found":'Entity "{entity}" was not found. Check the "entity" option of the card.',"badge.connected":"Connected","badge.offline":"Offline","badge.flame":"Flame","badge.hopper_open":"Hopper open","badge.error":"Error","section.status":"Stove status","section.climate":"Heating","section.temperatures":"Temperatures","section.fans":"Fans","section.consumption":"Consumption & maintenance","section.mechanics":"Mechanics","section.bridge":"Bridge","section.schedule":"Schedule & protection","caption.ambient":"Ambient","caption.target":"Target","caption.mode":"Mode","caption.power":"Power","caption.power_set":"(set {value} %)","caption.combustion":"Combustion chamber","caption.board":"Mainboard","caption.pellets":"Pellets consumed","caption.operating_hours":"Operating hours","caption.log_runtime":"Split log operating time","caption.service":"Maintenance","caption.service_remaining":"remaining {value} kg","caption.draft":"Flue draft","caption.auger":"Auger","caption.flaps":"Air flaps","caption.flaps_target":"Air flaps (target {value} %)","caption.wifi":"Wi-Fi · {quality}","caption.uptime":"Uptime","caption.link":"Stove link","caption.trim":"Convection trim","caption.enabled":"Enabled","caption.disabled":"Disabled","caption.running":"Running","caption.stopped":"Stopped","caption.fan_on":"On","caption.fan_off":"Off","button.start":"Start","button.stop":"Stop","aria.enable":"Enable","aria.disable":"Disable","aria.decrease_target":"Decrease the target temperature","aria.increase_target":"Increase the target temperature","switch.heating_schedule":"Heating schedule","switch.frost_protection":"Frost protection","switch.power":"Power","sensor.target_temperature":"Target Temperature","preset.manual":"Manual","preset.auto":"Auto","preset.comfort":"Comfort","quality.excellent":"Excellent","quality.good":"Good","quality.fair":"Fair","quality.weak":"Weak","quality.very_weak":"Very weak","quality.none":"—","duration.days":"d","duration.hours":"h","duration.minutes":"min","state.off":"Off","state.standby":"Standby","state.ignition":"Ignition","state.flame_start":"Flame start","state.heating":"Heating","state.cleaning":"Cleaning","state.burn_off":"Burn off","state.splitlog":"Split log","state.splitlog_check":"Split log check","state.splitlog_refuel":"Refuel the log","state.splitlog_no_refuel":"Split log — no refuel","state.unknown":"Unknown","editor.anchor":"Anchor entity","editor.anchor_hint":"By default the card finds every entity of the same device.","editor.title":"Title (optional)","editor.title_placeholder":"Pellet stove","editor.show_controls":"Show controls","editor.sections":"Displayed sections","editor.section.status":"Stove status","editor.section.climate":"Heating (on/off, target, mode, power)","editor.section.temperatures":"Temperatures","editor.section.fans":"MultiAir fans","editor.section.consumption":"Consumption & maintenance","editor.section.mechanics":"Mechanics (draft, auger, flaps)","editor.section.bridge":"Bridge (Wi-Fi, uptime, link)","editor.section.schedule":"Schedule & frost protection","editor.expanded_sections":"Expanded by default","editor.expanded_sections_hint":"The other sections start collapsed; click a section header to expand it.","editor.sections_hint":"The `status` section is always visible.","editor.language":"Language","editor.language_hint":"Force the card language (en, fr, es, it). Follows Home Assistant by default.","editor.service_interval":"Maintenance interval (kg)","editor.service_interval_hint":"Kilograms of pellets between services. Used for the maintenance bar.","editor.role_overrides":"Entity overrides by role","editor.role_overrides_hint":"Force a specific entity for a role. Leave empty to use auto-discovery.","editor.role_overrides_auto":"Auto-detected: {entity}",warning_message:"Warning message",error_message:"Error message",bridge_password:"Bridge password",bridge_password_hint:"Bridge password (required for firmware 6.0, modifiable in Home Assistant interface)",power_level:"Power level",target_temperature:"Target temperature",firmware_update_queue:"Firmware update pending stove cool-down"},Ce={"card.default_title":"Poêle à granulés","error.config_missing":"open-firenet-card : configuration manquante","error.no_entities":"Aucune entité Open Firenet trouvée. Vérifiez que l'intégration est installée ou renseignez l'option « entity ».","error.entity_not_found":"L'entité « {entity} » est introuvable. Vérifiez l'option « entity » de la carte.","badge.connected":"Connecté","badge.offline":"Hors ligne","badge.flame":"Flamme","badge.hopper_open":"Couvercle ouvert","badge.error":"Erreur","section.status":"Statut du poêle","section.climate":"Chauffage","section.temperatures":"Températures","section.fans":"Ventilateurs","section.consumption":"Consommation & entretien","section.mechanics":"Mécanique","section.bridge":"Passerelle","section.schedule":"Planning & protection","caption.ambient":"Ambiante","caption.target":"Consigne","caption.mode":"Mode","caption.power":"Puissance","caption.power_set":"(réglée {value} %)","caption.combustion":"Chambre de combustion","caption.board":"Carte mère","caption.pellets":"Granulés consommés","caption.operating_hours":"Heures de fonctionnement","caption.log_runtime":"Fonctionnement bois","caption.service":"Entretien","caption.service_remaining":"reste {value} kg","caption.draft":"Tirage","caption.auger":"Vis sans fin","caption.flaps":"Volets d'air","caption.flaps_target":"Volets (cible {value} %)","caption.wifi":"Wi-Fi · {quality}","caption.uptime":"Durée de fonctionnement","caption.link":"Liaison poêle","caption.trim":"Trim convection","caption.enabled":"Activé","caption.disabled":"Désactivé","caption.running":"En marche","caption.stopped":"À l'arrêt","caption.fan_on":"Marche","caption.fan_off":"Arrêt","button.start":"Démarrer","button.stop":"Arrêter","aria.enable":"Activer","aria.disable":"Désactiver","aria.decrease_target":"Diminuer la consigne","aria.increase_target":"Augmenter la consigne","switch.heating_schedule":"Chauffage programmé","switch.frost_protection":"Hors-gel","switch.power":"Marche-arrêt","sensor.target_temperature":"Consigne cible","preset.manual":"Manuel","preset.auto":"Auto","preset.comfort":"Confort","quality.excellent":"Excellent","quality.good":"Bon","quality.fair":"Moyen","quality.weak":"Faible","quality.very_weak":"Très faible","quality.none":"—","duration.days":"j","duration.hours":"h","duration.minutes":"min","state.off":"Éteint","state.standby":"Veille","state.ignition":"Allumage","state.flame_start":"Démarrage flamme","state.heating":"En chauffe","state.cleaning":"Nettoyage","state.burn_off":"Extinction","state.splitlog":"Bûche","state.splitlog_check":"Contrôle bûche","state.splitlog_refuel":"Recharger la bûche","state.splitlog_no_refuel":"Bûche — pas de rechargement","state.unknown":"Inconnu","editor.anchor":"Entité ancre","editor.anchor_hint":"Par défaut, la carte retrouve toutes les entités du même appareil.","editor.title":"Titre (optionnel)","editor.title_placeholder":"Poêle à granulés","editor.show_controls":"Afficher les contrôles","editor.sections":"Sections affichées","editor.section.status":"Statut du poêle","editor.section.climate":"Chauffage (marche/arrêt, consigne, mode, puissance)","editor.section.temperatures":"Températures","editor.section.fans":"Ventilateurs MultiAir","editor.section.consumption":"Consommation & entretien","editor.section.mechanics":"Mécanique (tirage, vis, volets)","editor.section.bridge":"Passerelle (Wi-Fi, uptime, liaison)","editor.section.schedule":"Planning & protection hors-gel","editor.expanded_sections":"Ouvertes par défaut","editor.expanded_sections_hint":"Les autres sections sont repliées ; cliquez sur l'en-tête d'une section pour la déplier.","editor.sections_hint":"La section `status` est toujours visible.","editor.language":"Langue","editor.language_hint":"Force la langue de la carte (en, fr, es, it). Suit Home Assistant par défaut.","editor.service_interval":"Intervalle d'entretien (kg)","editor.service_interval_hint":"Kilogrammes de granulés entre deux entretiens. Utilisé pour la barre de maintenance.","editor.role_overrides":"Remplacements d'entité par rôle","editor.role_overrides_hint":"Forcer une entité spécifique pour un rôle. Laissez vide pour utiliser la découverte automatique.","editor.role_overrides_auto":"Détecté automatiquement : {entity}",warning_message:"Message d'avertissement",error_message:"Message d'erreur",bridge_password:"Mot de passe de la passerelle",bridge_password_hint:"Mot de passe requis pour la passerelle firmware 6.0 (modifiable dans l'interface Home Assistant)",power_level:"Niveau de puissance",target_temperature:"Consigne de température",firmware_update_queue:"Mise à jour en attente du refroidissement du poêle"},Ee={"card.default_title":"Estufa de Pellets","error.config_missing":"open-firenet-card: configuración faltante","error.no_entities":"No se ha encontrado ninguna entidad Open Firenet. Compruebe que la integración esté instalada o configure la opción « entity ».","error.entity_not_found":"La entidad « {entity} » no se encuentra. Compruebe la opción « entity » de la tarjeta.","badge.connected":"Conectado","badge.offline":"Desconectado","badge.flame":"Llama","badge.hopper_open":"Tapa abierta","badge.error":"Error","section.status":"Estado de la estufa","section.climate":"Calefacción","section.temperatures":"Temperaturas","section.fans":"Ventiladores","section.consumption":"Consumo y mantenimiento","section.mechanics":"Mecánica","section.bridge":"Pasarela","section.schedule":"Programación y protección","caption.ambient":"Ambiente","caption.target":"Consigna","caption.mode":"Modo","caption.power":"Potencia","caption.power_set":"(configurado {value} %)","caption.combustion":"Cámara de combustión","caption.board":"Placa base","caption.pellets":"Pellets consumidos","caption.operating_hours":"Horas de funcionamiento","caption.log_runtime":"Funcionamiento leña","caption.service":"Mantenimiento","caption.service_remaining":"quedan {value} kg","caption.draft":"Tiro","caption.auger":"Tornillo sin fin","caption.flaps":"Compuertas de aire","caption.flaps_target":"Compuertas (objetivo {value} %)","caption.wifi":"Wi-Fi · {quality}","caption.uptime":"Tiempo de actividad","caption.link":"Enlace de la estufa","caption.trim":"Ajuste de convección","caption.enabled":"Activado","caption.disabled":"Desactivado","caption.running":"En marcha","caption.stopped":"Detenido","caption.fan_on":"Marcha","caption.fan_off":"Parada","button.start":"Iniciar","button.stop":"Detener","aria.enable":"Activar","aria.disable":"Desactivar","aria.decrease_target":"Disminuir la consigna","aria.increase_target":"Aumentar la consigna","switch.heating_schedule":"Calefacción programada","switch.frost_protection":"Antihielo","switch.power":"Encendido","sensor.target_temperature":"Temperatura objetivo","preset.manual":"Manual","preset.auto":"Auto","preset.comfort":"Confort","quality.excellent":"Excelente","quality.good":"Bueno","quality.fair":"Regular","quality.weak":"Débil","quality.very_weak":"Muy débil","quality.none":"—","duration.days":"d","duration.hours":"h","duration.minutes":"min","state.off":"Apagado","state.standby":"En espera","state.ignition":"Encendido","state.flame_start":"Inicio de llama","state.heating":"Calentando","state.cleaning":"Limpieza","state.burn_off":"Extinción","state.splitlog":"Leña","state.splitlog_check":"Control de leña","state.splitlog_refuel":"Recargar leña","state.splitlog_no_refuel":"Leña — sin recarga","state.unknown":"Desconocido","editor.anchor":"Entidad ancla","editor.anchor_hint":"Por defecto, la tarjeta encuentra todas las entidades del mismo dispositivo.","editor.title":"Título (opcional)","editor.title_placeholder":"Estufa de pellets","editor.show_controls":"Mostrar controles","editor.sections":"Secciones mostradas","editor.section.status":"Estado de la estufa","editor.section.climate":"Calefacción (encendido/apagado, consigna, modo, potencia)","editor.section.temperatures":"Temperaturas","editor.section.fans":"Ventiladores MultiAir","editor.section.consumption":"Consumo y mantenimiento","editor.section.mechanics":"Mecánica (tiro, tornillo, compuertas)","editor.section.bridge":"Pasarela (Wi-Fi, tiempo de actividad, enlace)","editor.section.schedule":"Programación y protección antihielo","editor.expanded_sections":"Abiertas por defecto","editor.expanded_sections_hint":"Las demás secciones están contraídas; haz clic en el encabezado de una sección para desplegarla.","editor.sections_hint":"La sección `status` es siempre visible.","editor.language":"Idioma","editor.language_hint":"Forzar el idioma de la tarjeta (en, fr, es, it). Por defecto sigue Home Assistant.","editor.service_interval":"Intervalo de mantenimiento (kg)","editor.service_interval_hint":"Kilogramos de pellets entre servicios. Se usa para la barra de mantenimiento.","editor.role_overrides":"Reemplazos de entidad por rol","editor.role_overrides_hint":"Forzar una entidad específica para un rol. Déjelo vacío para usar el descubrimiento automático.","editor.role_overrides_auto":"Detectado automáticamente: {entity}",warning_message:"Mensaje de aviso",error_message:"Mensaje de error",bridge_password:"Contraseña de la pasarela",bridge_password_hint:"Contraseña requerida para el firmware 6.0 (modificable en la interfaz Home Assistant)",power_level:"Nivel de potencia",target_temperature:"Temperatura objetivo",firmware_update_queue:"Actualización pendiente de enfriamiento del estufa"},Pe={"card.default_title":"Stufa a pellet","error.config_missing":"open-firenet-card: configurazione mancante","error.no_entities":"Nessuna entità Open Firenet trovata. Verifica che l'integrazione sia installata oppure imposta l'opzione \"entity\".","error.entity_not_found":'L\'entità "{entity}" non è stata trovata. Controlla l\'opzione "entity" della scheda.',"badge.connected":"Connessa","badge.offline":"Offline","badge.flame":"Fiamma","badge.hopper_open":"Serbatoio pellet aperto","badge.error":"Errore","section.status":"Stato della stufa","section.climate":"Riscaldamento","section.temperatures":"Temperature","section.fans":"Ventilatori","section.consumption":"Consumi e manutenzione","section.mechanics":"Componenti meccanici","section.bridge":"Bridge","section.schedule":"Programmazione e protezione","caption.ambient":"Ambiente","caption.target":"Impostata","caption.mode":"Modalità","caption.power":"Potenza","caption.power_set":"(impostata {value} %)","caption.combustion":"Camera di combustione","caption.board":"Scheda elettronica","caption.pellets":"Pellet consumato","caption.operating_hours":"Ore di funzionamento","caption.log_runtime":"Tempo di funzionamento a legna","caption.service":"Manutenzione","caption.service_remaining":"restano {value} kg","caption.draft":"Tiraggio fumi","caption.auger":"Coclea","caption.flaps":"Serrande dell'aria","caption.flaps_target":"Serrande dell'aria (obiettivo {value} %)","caption.wifi":"Wi-Fi · {quality}","caption.uptime":"Tempo di attività","caption.link":"Collegamento alla stufa","caption.trim":"Regolazione convezione","caption.enabled":"Attivato","caption.disabled":"Disattivato","caption.running":"In funzione","caption.stopped":"Fermo","caption.fan_on":"Acceso","caption.fan_off":"Spento","button.start":"Avvia","button.stop":"Arresta","aria.enable":"Attiva","aria.disable":"Disattiva","aria.decrease_target":"Diminuisci la temperatura impostata","aria.increase_target":"Aumenta la temperatura impostata","switch.heating_schedule":"Programmazione oraria","switch.frost_protection":"Protezione antigelo","preset.manual":"Manuale","preset.auto":"Automatico","preset.comfort":"Comfort","quality.excellent":"Eccellente","quality.good":"Buona","quality.fair":"Discreta","quality.weak":"Debole","quality.very_weak":"Molto debole","quality.none":"—","duration.days":"g","duration.hours":"h","duration.minutes":"min","state.off":"Spenta","state.standby":"Standby","state.ignition":"Accensione","state.flame_start":"Avvio fiamma","state.heating":"Riscaldamento","state.cleaning":"Pulizia","state.burn_off":"Spegnimento","state.splitlog":"Funzionamento a legna","state.splitlog_check":"Controllo legna","state.splitlog_refuel":"Aggiungere legna","state.splitlog_no_refuel":"Legna — non aggiungere","state.unknown":"Sconosciuto","editor.anchor":"Entità di riferimento","editor.anchor_hint":"Per impostazione predefinita, la scheda individua tutte le entità dello stesso dispositivo.","editor.title":"Titolo (facoltativo)","editor.title_placeholder":"Stufa a pellet","editor.show_controls":"Mostra comandi","editor.sections":"Sezioni visualizzate","editor.section.status":"Stato della stufa","editor.section.climate":"Riscaldamento (accensione/spegnimento, temperatura impostata, modalità, potenza)","editor.section.temperatures":"Temperature","editor.section.fans":"Ventilatori MultiAir","editor.section.consumption":"Consumi e manutenzione","editor.section.mechanics":"Componenti meccanici (tiraggio, coclea, serrande)","editor.section.bridge":"Bridge (Wi-Fi, tempo di attività, collegamento)","editor.section.schedule":"Programmazione e protezione antigelo","editor.expanded_sections":"Espansione predefinita","editor.expanded_sections_hint":"Le altre sezioni sono inizialmente compresse; fai clic sul titolo di una sezione per espanderla.","switch.power":"Potenza","sensor.target_temperature":"Temperatura target","editor.sections_hint":"La sezione `status` è sempre visibile.","editor.language":"Lingua","editor.language_hint":"Forza la lingua della scheda (en, fr, es, it). Segue Home Assistant per impostazione predefinita.","editor.service_interval":"Intervallo di manutenzione (kg)","editor.service_interval_hint":"Chilogrammi di pellet tra una manutenzione e l'altra. Utilizzato per la barra di manutenzione.","editor.role_overrides":"Sostituzioni entità per ruolo","editor.role_overrides_hint":"Forza un'entità specifica per un ruolo. Lascia vuoto per utilizzare il rilevamento automatico.","editor.role_overrides_auto":"Rilevato automaticamente: {entity}",warning_message:"Messaggio di avviso",error_message:"Messaggio di errore",bridge_password:"Password del bridge",bridge_password_hint:"Password del bridge (necessaria per il firmware 6.0, modificabile nell'interfaccia di Home Assistant)",power_level:"Livello di potenza",target_temperature:"Temperatura impostata",firmware_update_queue:"Aggiornamento firmware in attesa del raffreddamento della stufa"};const ze=["en","fr","es","it"],Me={en:Se,fr:Ce,es:Ee,it:Pe},Oe={en:{days:Se["duration.days"],hours:Se["duration.hours"],minutes:Se["duration.minutes"]},fr:{days:Ce["duration.days"],hours:Ce["duration.hours"],minutes:Ce["duration.minutes"]},es:{days:Ee["duration.days"],hours:Ee["duration.hours"],minutes:Ee["duration.minutes"]},it:{days:Pe["duration.days"],hours:Pe["duration.hours"],minutes:Pe["duration.minutes"]}};function Ne(e,t){const i=String(t||e?.locale?.language||e?.language||"en").toLowerCase().split("-")[0];return ze.includes(i)?i:"en"}function Te(e,t,i){let n=(Me[e]??Se)[t]??Se[t]??t;if(i)for(const[e,t]of Object.entries(i))n=n.split(`{${e}}`).join(String(t));return n}var Fe;const qe={status:"editor.section.status",climate:"editor.section.climate",temperatures:"editor.section.temperatures",fans:"editor.section.fans",consumption:"editor.section.consumption",mechanics:"editor.section.mechanics",bridge:"editor.section.bridge",schedule:"editor.section.schedule"};let Re=Fe=class extends re{constructor(){super(...arguments),this._overridesOpen=!1,this._datalistId="ofn-entities-"+Fe._datalistCounter++}setConfig(e){const t=this._roleOverrideCount>0;this._config=e,!t&&this._roleOverrideCount>0&&(this._overridesOpen=!0)}get _lang(){return Ne(this.hass,this._config?.language)}_t(e,t){return Te(this._lang,e,t)}get _roleOverrideCount(){const e=this._config;return e?Object.keys(xe).filter(t=>"string"==typeof e[t]&&e[t]).length:0}_nameFor(e){const t=this.hass?.states[e];if(t&&this.hass&&"function"==typeof this.hass.formatEntityName){const e=this.hass.formatEntityName(t);if(e)return e}return t?.attributes.friendly_name??e}get _anchorOptions(){const e=this.hass;return e?.entities?Object.keys(e.entities).filter(t=>e.entities[t].platform===ge&&e.states[t]).map(e=>({id:e,name:this._nameFor(e)})).sort((e,t)=>e.name.localeCompare(t.name)):[]}_update(e){if(!this._config)return;const t={...this._config,...e};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}get _selectedSections(){const e=this._config?.sections;return e&&e.length?e:[...me]}_toggleSection(e,t){const i=this._selectedSections,n=t?[...new Set([...i,e])]:i.filter(t=>t!==e);this._update({sections:n})}get _expandedSections(){const e=this._config?.expanded_sections;return e||[...be]}_toggleExpanded(e,t){const i=this._expandedSections,n=t?[...new Set([...i,e])]:i.filter(t=>t!==e);this._update({expanded_sections:n})}_setRoleOverride(e,t){if(!this._config)return;const i={...this._config};t?i[e]=t:delete i[e],this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}render(){if(!this._config)return K;const e=this._anchorOptions,t=this.hass?Ae(this.hass,this._config):{};return L`
      <div class="form">
        <div class="field">
          <label class="title">${this._t("editor.anchor")}</label>
          <input
            type="text"
            list=${this._datalistId}
            .value=${this._config.entity??""}
            placeholder="climate.open_firenet"
            @change=${e=>this._update({entity:e.target.value||void 0})}
          />
          <datalist id=${this._datalistId}>
            ${e.map(e=>L`<option value=${e.id}>${e.name}</option>`)}
          </datalist>
          <span class="hint">${this._t("editor.anchor_hint")}</span>
        </div>

        <div class="field">
          <label class="title">${this._t("editor.title")}</label>
          <input
            type="text"
            .value=${this._config.title??""}
            placeholder=${this._t("editor.title_placeholder")}
            @input=${e=>this._update({title:e.target.value})}
          />
        </div>

        <div class="switch-row">
          <input
            id="show-controls"
            type="checkbox"
            .checked=${!1!==this._config.show_controls}
            @change=${e=>this._update({show_controls:e.target.checked})}
          />
          <label for="show-controls">${this._t("editor.show_controls")}</label>
        </div>

        <div class="field">
          <label class="title">${this._t("editor.language")}</label>
          <input
            type="text"
            .value=${this._config.language??""}
            placeholder="en"
            @input=${e=>this._update({language:e.target.value||void 0})}
          />
          <span class="hint">${this._t("editor.language_hint")}</span>
        </div>

        <div class="field">
          <label class="title">${this._t("editor.service_interval")}</label>
          <input
            type="number"
            min="0"
            .value=${String(this._config.service_interval??"")}
            @input=${e=>{const t=e.target.value;this._update({service_interval:""===t?void 0:Number(t)})}}
          />
          <span class="hint">${this._t("editor.service_interval_hint")}</span>
        </div>

        <div class="field">
          <label class="title">${this._t("bridge_password")}</label>
          <input
            type="password"
            .value=${this._config.bridge_password??""}
            @input=${e=>this._update({bridge_password:e.target.value})}
          />
          <span class="hint">${this._t("bridge_password_hint")}</span>
        </div>

        <div class="field">
          <label class="title">${this._t("editor.sections")}</label>
          ${_e.map(e=>L`<div class="checkbox-row">
              <input
                id=${`section-${e}`}
                type="checkbox"
                .checked=${this._selectedSections.includes(e)}
                @change=${t=>this._toggleSection(e,t.target.checked)}
              />
              <label for=${`section-${e}`}>${this._t(qe[e])}</label>
            </div>`)}
          <span class="hint">${this._t("editor.sections_hint")}</span>
        </div>

        <div class="field">
          <label class="title">${this._t("editor.expanded_sections")}</label>
          ${_e.map(e=>L`<div class="checkbox-row">
              <input
                id=${`expanded-${e}`}
                type="checkbox"
                .checked=${this._expandedSections.includes(e)}
                @change=${t=>this._toggleExpanded(e,t.target.checked)}
              />
              <label for=${`expanded-${e}`}>${this._t(qe[e])}</label>
            </div>`)}
          <span class="hint">${this._t("editor.expanded_sections_hint")}</span>
        </div>

        <details
          class="field role-overrides-panel"
          ?open=${this._overridesOpen}
          @toggle=${e=>{this._overridesOpen=e.target.open}}
        >
          <summary>
            <span class="title">
              ${this._t("editor.role_overrides")}${this._roleOverrideCount?` (${this._roleOverrideCount})`:""}
            </span>
          </summary>
          <span class="hint">${this._t("editor.role_overrides_hint")}</span>
          <div class="role-overrides">
            ${Object.keys(xe).map(e=>{const i=this._config?.[e],n="string"==typeof i?i:"",s=t[e],a=!n&&s?this._t("editor.role_overrides_auto",{entity:s}):void 0;return L`<div class="role-override">
                <ha-entity-picker
                  .hass=${this.hass}
                  .value=${n}
                  .label=${e}
                  .includeDomains=${[xe[e].domain]}
                  .helper=${a}
                  allow-custom-entity
                  @value-changed=${t=>{t.stopPropagation(),this._setRoleOverride(e,t.detail?.value??"")}}
                ></ha-entity-picker>
              </div>`})}
          </div>
        </details>
      </div>
    `}};function He(e){if(!e)return null;const t=e.state;if(""===t||"unknown"===t||"unavailable"===t)return null;const i=Number(t);return Number.isFinite(i)?i:null}function Ie(e){return!!e&&"unknown"!==e.state&&"unavailable"!==e.state}function je(e){return"on"===e?.state}function Ue(e,t=1,i){return null!==e&&Number.isFinite(e)?e.toLocaleString(i,{minimumFractionDigits:0,maximumFractionDigits:t}):"—"}Re.styles=o`
    .form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 8px 0;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    label.title {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    input[type='text'] {
      font: inherit;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color);
      color: var(--primary-text-color);
    }
    .switch-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .checkbox-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 0;
    }
    .checkbox-row input {
      accent-color: var(--primary-color);
      width: 18px;
      height: 18px;
    }
    .role-overrides-panel {
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      border-radius: 8px;
      padding: 8px 12px;
    }
    .role-overrides-panel > summary {
      cursor: pointer;
      padding: 4px 0;
    }
    .role-overrides-panel > summary .title {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--secondary-text-color);
    }
    .role-overrides-panel > .hint {
      display: block;
      margin-top: 2px;
    }
    .role-overrides {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 12px;
      margin-top: 8px;
    }
    .role-override {
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .role-override ha-entity-picker {
      display: block;
      width: 100%;
    }
    .hint {
      font-size: 0.78rem;
      color: var(--secondary-text-color);
    }
  `,Re._datalistCounter=0,e([ue({attribute:!1})],Re.prototype,"hass",void 0),e([he()],Re.prototype,"_config",void 0),e([he()],Re.prototype,"_overridesOpen",void 0),Re=Fe=e([le("open-firenet-card-editor")],Re);const De=o`
  :host {
    display: block;
  }

  ha-card {
    overflow: hidden;
  }

  .card {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .section + .section {
    border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    padding-top: 14px;
  }

  .section-title {
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }

  /* ---------- collapsible sections ---------- */
  .section-header {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .section-toggle {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: 1;
    min-width: 0;
    padding: 0;
    margin: 0;
    background: none;
    border: none;
    border-radius: 0;
    color: inherit;
    cursor: pointer;
    text-align: left;
    justify-content: flex-start;
  }

  .section-summary {
    flex: none;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--primary-text-color);
    white-space: nowrap;
  }

  .section-summary.clickable:hover {
    color: var(--primary-color);
    text-decoration: underline;
  }

  .section-toggle:hover {
    background: none;
  }

  .section-toggle .chevron {
    --mdc-icon-size: 18px;
    color: var(--secondary-text-color);
    flex: none;
    transition: transform 0.15s ease;
  }

  .section-body {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  /* ---------- header ---------- */
  .header {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .header-title {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .header-title .name {
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .header-title .model {
    font-size: 0.85rem;
    color: var(--secondary-text-color);
  }

  .badges {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 8px;
    border-radius: 12px;
    font-size: 0.75rem;
    font-weight: 500;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.06));
    color: var(--secondary-text-color);
  }

  .badge ha-icon {
    --mdc-icon-size: 15px;
  }

  .badge.ok {
    color: var(--success-color, #43a047);
  }

  .badge.alarm {
    background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
    color: var(--error-color, #db4437);
  }

  .badge.warn {
    background: color-mix(in srgb, var(--warning-color, #ffa600) 20%, transparent);
    color: var(--warning-color, #ffa600);
  }

  /* ---------- status ---------- */
  .status {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .state-chip {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 8px 14px;
    border-radius: 14px;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
  }

  .state-chip ha-icon {
    --mdc-icon-size: 26px;
  }

  .state-chip .label {
    font-size: 1.05rem;
    font-weight: 600;
  }

  .tone-active {
    color: var(--state-climate-heat-color, #ff6d00);
    background: color-mix(in srgb, var(--state-climate-heat-color, #ff6d00) 14%, transparent);
  }

  .tone-busy {
    color: var(--info-color, #039be5);
    background: color-mix(in srgb, var(--info-color, #039be5) 14%, transparent);
  }

  .tone-error {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
  }

  .tone-idle,
  .tone-off {
    color: var(--secondary-text-color);
  }

  .flame ha-icon {
    animation: flicker 1.6s ease-in-out infinite;
  }

  @keyframes flicker {
    0%,
    100% {
      transform: scale(1);
      opacity: 1;
    }
    50% {
      transform: scale(1.12);
      opacity: 0.82;
    }
  }

  .temps {
    display: flex;
    gap: 18px;
    margin-left: auto;
    flex-wrap: wrap;
  }

  .temp {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }

  .temp .value {
    font-size: 1.5rem;
    font-weight: 600;
    line-height: 1;
    color: var(--primary-text-color);
  }

  .temp .caption {
    font-size: 0.75rem;
    color: var(--secondary-text-color);
    margin-top: 2px;
  }

  /* ---------- generic tiles ---------- */
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px;
  }

  .tile {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
  }

  .tile ha-icon {
    --mdc-icon-size: 22px;
    color: var(--secondary-text-color);
    flex: none;
  }

  .tile .body {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .tile .value {
    font-size: 1.02rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }

  .tile .caption {
    font-size: 0.74rem;
    color: var(--secondary-text-color);
  }

  /* ---------- icon accents (per domain) ---------- */
  .tile ha-icon.tone-heat {
    color: var(--state-climate-heat-color, #ff6d00);
  }

  .tile ha-icon.tone-warm {
    color: var(--warning-color, #ffa000);
  }

  .tile ha-icon.tone-teal {
    color: var(--teal-color, #00897b);
  }

  .tile ha-icon.tone-cool {
    color: var(--info-color, #039be5);
  }

  .tile ha-icon.tone-link {
    color: var(--success-color, #43a047);
  }

  .tile ha-icon.tone-alarm {
    color: var(--error-color, #db4437);
  }

  .tile ha-icon.tone-schedule {
    color: var(--purple-color, #8e24aa);
  }

  .tile ha-icon.tone-frost {
    color: var(--light-blue-color, #29b6f6);
  }

  /* ---------- clickable values (open the more-info dialog) ---------- */
  .clickable {
    cursor: pointer;
  }

  .tile.clickable:hover {
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.08));
  }

  .state-chip.clickable:hover {
    filter: brightness(0.96);
  }

  .temp.clickable:hover .value {
    text-decoration: underline;
  }

  .slider-row.clickable:hover .caption {
    color: var(--primary-text-color);
  }

  .clickable:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  /* ---------- controls ---------- */
  .row {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .row.wrap {
    flex-wrap: wrap;
  }

  .spacer {
    flex: 1;
  }

  button {
    font: inherit;
    color: var(--primary-text-color);
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: 10px;
    padding: 8px 12px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition: background 0.15s ease;
  }

  button:hover {
    background: var(--divider-color, rgba(0, 0, 0, 0.1));
  }

  button:disabled {
    opacity: 0.5;
    cursor: default;
  }

  button ha-icon {
    --mdc-icon-size: 20px;
  }

  button.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    border-color: transparent;
  }

  button.primary:hover {
    background: var(--primary-color);
    filter: brightness(1.08);
  }

  button.icon {
    min-width: 40px;
    padding: 8px;
  }

  button.segment {
    border-radius: 10px;
    font-size: 0.85rem;
    padding: 6px 12px;
  }

  button.segment.selected {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    border-color: transparent;
  }

  .temp-adjust {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .temp-adjust .consigne {
    font-size: 1.5rem;
    font-weight: 600;
    min-width: 4.5ch;
    text-align: center;
  }

  input[type='range'] {
    width: 100%;
    accent-color: var(--primary-color);
  }

  .slider-row {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .slider-row .caption {
    display: flex;
    justify-content: space-between;
    font-size: 0.78rem;
    color: var(--secondary-text-color);
  }

  /* ---------- fan ---------- */
  .fan {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
  }

  .fan-head {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .fan-head .name {
    font-weight: 600;
  }

  .spin ha-icon {
    animation: spin 2.2s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* ---------- progress ---------- */
  .progress {
    height: 6px;
    border-radius: 3px;
    background: var(--divider-color, rgba(0, 0, 0, 0.12));
    overflow: hidden;
  }

  .progress > span {
    display: block;
    height: 100%;
    border-radius: 3px;
    background: var(--primary-color);
    transition: width 0.3s ease;
  }

  .progress > span.warn {
    background: var(--warning-color, #ffa600);
  }

  .progress > span.danger {
    background: var(--error-color, #db4437);
  }

  /* ---------- signals ---------- */
  .bars {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    height: 14px;
  }

  .bars i {
    width: 4px;
    border-radius: 1px;
    background: var(--divider-color, rgba(0, 0, 0, 0.2));
  }

  .bars i.on {
    background: var(--primary-color);
  }

  .bars.tone-ok i.on {
    background: var(--success-color, #43a047);
  }

  .bars.tone-fair i.on {
    background: var(--warning-color, #ffa600);
  }

  .bars.tone-weak i.on {
    background: var(--error-color, #db4437);
  }

  .bars i:nth-child(1) {
    height: 4px;
  }
  .bars i:nth-child(2) {
    height: 7px;
  }
  .bars i:nth-child(3) {
    height: 10px;
  }
  .bars i:nth-child(4) {
    height: 14px;
  }

  .muted {
    color: var(--secondary-text-color);
  }

  .error-text {
    color: var(--error-color, #db4437);
    font-size: 0.9rem;
  }

  /* Honour the OS "reduce motion" preference: keep the layout, drop the loops. */
  @media (prefers-reduced-motion: reduce) {
    .flame ha-icon,
    .spin ha-icon {
      animation: none;
    }

    .section-toggle .chevron,
    .progress > span {
      transition: none;
    }
  }
`,Le=["multiair_1","multiair_2"],Be={status:"section.status",climate:"section.climate",temperatures:"section.temperatures",fans:"section.fans",consumption:"section.consumption",mechanics:"section.mechanics",bridge:"section.bridge",schedule:"section.schedule"};let Ke=class extends re{constructor(){super(...arguments),this._sectionOverrides=new Map}static async getConfigElement(){return document.createElement("open-firenet-card-editor")}static getStubConfig(e,t=[],i=[]){const n=[...t,...i],s=t=>e?.entities?.[t]?.platform===ge;return{entity:n.find(e=>e.startsWith("climate.")&&s(e))??n.find(e=>s(e))??(s("climate.open_firenet")?"climate.open_firenet":void 0)??"climate.open_firenet",show_controls:!0}}setConfig(e){if(!e)throw new Error(Te(Ne(this.hass),"error.config_missing"));this._config={show_controls:!0,...e},this._cache=void 0}getCardSize(){if(!this._config)return 6;let e=2;for(const t of this._sections)e+="status"===t||this._isExpanded(t)?3:1;return e}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}connectedCallback(){super.connectedCallback(),this._requestStatesContext()}disconnectedCallback(){this._unsubscribe?.(),this._unsubscribe=void 0,super.disconnectedCallback()}_requestStatesContext(){const e=new CustomEvent("context-request",{bubbles:!0,composed:!0});e.context="states",e.subscribe=!0,e.callback=(e,t)=>{this._unsubscribe=t,this._states=e},this.dispatchEvent(e)}shouldUpdate(e){if(e.has("_config")||e.has("_sectionOverrides"))return!0;if(!this.hass)return!1;if(!this._states)return e.has("hass")||e.has("_states");const t=!this._static||this._static.entities!==this.hass.entities||this._static.devices!==this.hass.devices||this._static.language!==this.hass.language||this._static.locale!==this.hass.locale;return t&&(this._static={entities:this.hass.entities,devices:this.hass.devices,language:this.hass.language,locale:this.hass.locale}),t||e.has("_states")}get _stateMap(){return this._states??this.hass?.states??{}}get _lang(){return Ne(this.hass,this._config?.language)}_t(e,t){return Te(this._lang,e,t)}get entities(){const e=this._config,t=this.hass?.entities,i=this.hass?.devices,n=this._cache;if(n&&n.config===e&&n.entities===t&&n.devices===i)return n.result;const s=Ae(this.hass,e);return this._cache={config:e,entities:t,devices:i,result:s},s}get _controls(){return!1!==this._config.show_controls}_serviceInterval(){const e=Number(this._config.service_interval);return Number.isFinite(e)&&e>0?e:1500}get _sections(){const e=this._config.sections;return e&&e.length?e.filter(e=>me.includes(e)):[...fe]}get _expandedDefaults(){const e=this._config.expanded_sections??be;return new Set(e.filter(e=>me.includes(e)))}_isExpanded(e){return this._sectionOverrides.get(e)??this._expandedDefaults.has(e)}_toggleSection(e){const t=new Map(this._sectionOverrides);t.set(e,!this._isExpanded(e)),this._sectionOverrides=t}_entity(e){const t=this.entities[e];return t?this._stateMap[t]:void 0}_device(){const e=ke(this.hass,this._config),t=e?this.hass.entities?.[e]?.device_id:void 0;return t?this.hass.devices?.[t]:void 0}_presetLabel(e){const t=$e[e];return t?this._t(t):e}_stateLabel(e,t){if(e&&"function"==typeof this.hass.formatEntityState){const t=this.hass.formatEntityState(e);if(t)return t}return this._t(t)}_entityName(e,t){if(e&&"function"==typeof this.hass.formatEntityName){const t=this.hass.formatEntityName(e);if(t)return t}return e?.attributes.friendly_name??t}async _call(e,t,i){try{await this.hass.callService(e,t,i),this._error=void 0}catch(e){this._error=e instanceof Error?e.message:String(e),window.setTimeout(()=>{this._error=void 0},5e3)}}_callServiceForRole(e,t,i,n={}){const s="climate"===e?this.entities.climate:this.entities[e];s&&this._call(t,i,{entity_id:s,...n})}_moreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_onClickableKey(e,t){t&&("Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._moreInfo(t)))}_setHvac(e){this._callServiceForRole("climate","climate","set_hvac_mode",{hvac_mode:e?"heat":"off"})}_adjustTemp(e){const t=this._entity("climate"),i=this.entities.climate;if(!t||!i)return;const n=Number(t.attributes.target_temp_step??1),s=Number(t.attributes.min_temp??14),a=Number(t.attributes.max_temp??28),o=Number(t.attributes.temperature??s),r=Number.isFinite(n)&&n>0?n:1,c=Math.min(a,Math.max(s,o+e*r));this._callServiceForRole("climate","climate","set_temperature",{temperature:c})}_setPreset(e){this._callServiceForRole("climate","climate","set_preset_mode",{preset_mode:e})}_setNumber(e,t){this._callServiceForRole(e,"number","set_value",{value:t})}_toggleSwitch(e,t){this._callServiceForRole(e,"switch",t?"turn_on":"turn_off")}_toggleFan(e,t){this._callServiceForRole(e,"fan",t?"turn_on":"turn_off")}_setFanPreset(e,t){this._callServiceForRole(e,"fan","set_preset_mode",{preset_mode:t})}render(){if(!this.hass||!this._config)return K;const e=this._renderError(),t=this._error?L`<div class="error-text">${this._error}</div>`:null;return L`
      <ha-card>
        <div class="card">
          ${this._renderHeader()}
          ${t??e??this._sections.map(e=>this._renderSection(e))}
        </div>
      </ha-card>
    `}_renderError(){const e=this._config.entity;if(e&&!this.hass.states[e]&&!this.hass.entities?.[e])return L`<div class="error-text">
        ${this._t("error.entity_not_found",{entity:e})}
      </div>`;const t=ke(this.hass,this._config);return!(!t||!this.hass.states[t]&&!this.hass.entities?.[t])||0!==Object.keys(this.entities).length?null:L`<div class="error-text">${this._t("error.no_entities")}</div>`}_renderSection(e){const t=this._renderSectionBody(e);if(t===K)return K;if("status"===e)return L`<div class="section">${t}</div>`;const i=this._isExpanded(e),n=i?null:this._sectionSummary(e);return L`
      <div class="section collapsible ${i?"expanded":"collapsed"}">
        <div class="section-header">
          <button
            class="section-toggle"
            aria-expanded=${String(i)}
            @click=${()=>this._toggleSection(e)}
          >
            <ha-icon
              class="chevron"
              icon=${i?"mdi:chevron-down":"mdi:chevron-right"}
            ></ha-icon>
            <span class="section-title">${this._t(Be[e])}</span>
          </button>
          ${n?L`<span
                class="section-summary ${n.entityId?"clickable":""}"
                role=${n.entityId?"button":K}
                tabindex=${n.entityId?"0":K}
                @click=${n.entityId?()=>this._moreInfo(n.entityId):K}
                @keydown=${n.entityId?e=>this._onClickableKey(e,n.entityId):K}
                >${n.text}</span
              >`:K}
        </div>
        ${i?t:K}
      </div>
    `}_sectionSummary(e){switch(e){case"climate":{const e=this._entity("climate")?.attributes.temperature;return"number"!=typeof e?null:{text:`${Ue(e,1,this._lang)}°C`,entityId:this.entities.climate}}case"temperatures":{const e=He(this._entity("room_temperature"))??this._entity("climate")?.attributes.current_temperature??null;return null==e?null:{text:`${Ue(e,1,this._lang)}°C`,entityId:this.entities.room_temperature??this.entities.climate}}case"fans":{const e=Le.map(e=>this._entity(e)).filter(e=>!!e);if(!e.length)return null;const t=e.filter(e=>"on"===e.state).length;return{text:`${t}/${e.length}`,entityId:this.entities.multiair_1??this.entities.multiair_2}}case"consumption":{const e=this._entity("pellets_total_kg");return Ie(e)?{text:`${Ue(He(e),0,this._lang)} kg`,entityId:this.entities.pellets_total_kg}:null}case"mechanics":{const e=this._entity("fan_speed_rpm");return Ie(e)?{text:`${Ue(He(e),0,this._lang)} rpm`,entityId:this.entities.fan_speed_rpm}:null}case"bridge":{const e=this._entity("wifi_rssi");if(Ie(e))return{text:`${Ue(He(e),0,this._lang)} dBm`,entityId:this.entities.wifi_rssi};const t=this._entity("connected");return t?{text:this._t(je(t)?"badge.connected":"badge.offline"),entityId:this.entities.connected}:null}case"schedule":{const e=this._entity("heating_schedule");return e?{text:this._t("on"===e.state?"caption.enabled":"caption.disabled"),entityId:this.entities.heating_schedule}:null}default:return null}}_renderSectionBody(e){switch(e){case"status":return this._renderStatus();case"climate":return this._renderClimate();case"temperatures":return this._renderTemperatures();case"fans":return this._renderFans();case"consumption":return this._renderConsumption();case"mechanics":return this._renderMechanics();case"bridge":return this._renderBridge();case"schedule":return this._renderSchedule();default:return K}}_renderHeader(){const e=this._device(),t=this._config.title||e?.name_by_user||e?.name||this._t("card.default_title"),i=e?.model,n=this._entity("connected"),s=this._entity("burning"),a=this._entity("problem"),o=this._entity("hopper_lid");return L`
      <div class="header">
        <ha-icon
          icon="mdi:fire"
          style="color: var(--state-climate-heat-color, #ff6d00); --mdc-icon-size: 28px"
        ></ha-icon>
        <div class="header-title">
          <span class="name">${t}</span>
          ${i?L`<span class="model">${i}</span>`:K}
        </div>
        <div class="badges">
          ${n?L`<span class="badge ${je(n)?"ok":"alarm"}">
                <ha-icon icon=${je(n)?"mdi:lan-connect":"mdi:lan-disconnect"}></ha-icon>
                ${this._t(je(n)?"badge.connected":"badge.offline")}
              </span>`:K}
          ${je(s)?L`<span class="badge ok">
                <ha-icon icon="mdi:fire"></ha-icon>${this._t("badge.flame")}
              </span>`:K}
          ${je(o)?L`<span class="badge warn">
                <ha-icon icon="mdi:tray-arrow-up"></ha-icon>${this._t("badge.hopper_open")}
              </span>`:K}
          ${je(a)?L`<span class="badge alarm">
                <ha-icon icon="mdi:alert"></ha-icon>${this._t("badge.error")}
              </span>`:K}
        </div>
      </div>
    `}_renderStatus(){const e=this._entity("stove_state"),t=this._entity("climate");if(!e&&!t)return K;const i=(n=e?.state,n&&n in ve?ve[n]:ye);var n;const s=He(this._entity("room_temperature"))??t?.attributes.current_temperature??null,a=t?.attributes.temperature??null,o=this.entities.room_temperature??this.entities.climate,r=this.entities.climate,c=this.entities.stove_state;return L`
      <div class="status">
        ${e?L`<span
              class="state-chip tone-${i.tone} ${i.burning?"flame":""} clickable"
              role="button"
              tabindex="0"
              @click=${()=>this._moreInfo(c)}
              @keydown=${e=>this._onClickableKey(e,c)}
            >
              <ha-icon icon=${i.icon}></ha-icon>
              <span class="label">${this._stateLabel(e,i.labelKey)}</span>
            </span>`:K}
        ${e?.attributes?.warning_message?L`<span class="warning-message">${this._t("warning_message")}: ${e.attributes.warning_message}</span>`:K}
        ${e?.attributes?.error_message?L`<span class="error-message">${this._t("error_message")}: ${e.attributes.error_message}</span>`:K}
        ${e?.attributes?.firmware_update_queue?L`<span class="firmware-queue">${this._t("firmware_update_queue")}</span>`:K}
        <div class="temps">
          <div
            class="temp clickable"
            role="button"
            tabindex="0"
            @click=${()=>this._moreInfo(o)}
            @keydown=${e=>this._onClickableKey(e,o)}
          >
            <span class="value">${Ue(s,1,this._lang)}°C</span>
            <span class="caption">${this._t("caption.ambient")}</span>
          </div>
          ${null!==a?L`<div
                class="temp clickable"
                role="button"
                tabindex="0"
                @click=${()=>this._moreInfo(r)}
                @keydown=${e=>this._onClickableKey(e,r)}
              >
                <span class="value">${Ue(a,1,this._lang)}°C</span>
                <span class="caption">${this._t("caption.target")}</span>
              </div>`:K}
        </div>
      </div>
    `}_renderClimate(){const e=this._entity("climate");if(!e)return K;const t="heat"===e.state,i=e.attributes.temperature??null,n=e.attributes.preset_mode??null,s=e.attributes.preset_modes??["manual","auto","comfort"];return L`
      <div class="section-body">
        <div class="row wrap">
          ${this._controls?L`<button class=${t?"":"primary"} @click=${()=>this._setHvac(!t)}>
                <ha-icon icon="mdi:power"></ha-icon>
                ${this._t(t?"button.stop":"button.start")}
              </button>`:L`<span class="muted"
                >${this._t(t?"caption.running":"caption.stopped")}</span
              >`}
          <div class="temp-adjust">
            ${this._controls?L`<button
                  class="icon"
                  aria-label=${this._t("aria.decrease_target")}
                  @click=${()=>this._adjustTemp(-1)}
                >
                  <ha-icon icon="mdi:minus" aria-hidden="true"></ha-icon>
                </button>`:K}
            <span class="consigne">${Ue(i,1,this._lang)}°C</span>
            ${this._controls?L`<button
                  class="icon"
                  aria-label=${this._t("aria.increase_target")}
                  @click=${()=>this._adjustTemp(1)}
                >
                  <ha-icon icon="mdi:plus" aria-hidden="true"></ha-icon>
                </button>`:K}
          </div>
        </div>
        <div class="row wrap">
          <span class="muted">${this._t("caption.mode")}</span>
          ${this._controls?s.map(e=>L`<button
                  class="segment ${n===e?"selected":""}"
                  @click=${()=>this._setPreset(e)}
                >
                  ${this._presetLabel(e)}
                </button>`):L`<span>${n?this._presetLabel(n):"—"}</span>`}
        </div>
        ${this._renderPower()}
      </div>
    `}_renderPower(){const e=this._entity("heating_power"),t=this._entity("power_actual_percent");if(!e&&!t)return K;const i=He(e),n=He(t),s=n??i,a=Number(e?.attributes.min??30),o=Number(e?.attributes.max??100),r=Number(e?.attributes.step??5),c=i??a,l=null!==s&&Number.isFinite(a)&&Number.isFinite(o)&&o>a?Math.max(0,Math.min(100,(s-a)/(o-a)*100)):Number.isFinite(s)?s:0;return L`
      <div class="slider-row">
        ${this._controls&&e?L`<input
              type="range"
              min=${a}
              max=${o}
              step=${r}
              .value=${String(c)}
              @change=${e=>this._setNumber("heating_power",Number(e.target.value))}
            />`:L`<div class="progress">
              <span style="width: ${l}%"></span>
            </div>`}
        <div class="caption">
          <span>${this._t("caption.power")}</span>
          <span>
            ${Ue(s,0,this._lang)} %${null!==n&&null!==i&&n!==i?L` <span class="muted"
                  >${this._t("caption.power_set",{value:Ue(i,0,this._lang)})}</span
                >`:K}
          </span>
        </div>
      </div>
    `}_renderTemperatures(){const e=[],t=this._entity("room_temperature"),i=this._entity("combustion_temperature"),n=this._entity("board_temperature");Ie(t)&&e.push(this._tile("mdi:home-thermometer",`${Ue(He(t),1,this._lang)} °C`,this._t("caption.ambient"),this.entities.room_temperature,"warm")),Ie(i)&&e.push(this._tile("mdi:fire",`${Ue(He(i),0,this._lang)} °C`,this._t("caption.combustion"),this.entities.combustion_temperature,"heat")),Ie(n)&&e.push(this._tile("mdi:chip",`${Ue(He(n),0,this._lang)} °C`,this._t("caption.board"),this.entities.board_temperature,"warm"));const s=this._entity("target_temperature");return Ie(s)&&e.push(this._tile("mdi:thermometer",`${Ue(He(s),1,this._lang)} °C`,this._t("caption.target"),this.entities.target_temperature,"warm")),e.length?L`<div class="tiles">${e}</div>`:K}_renderFans(){const e=Le.map(e=>({role:e,entity:this._entity(e)})).filter(e=>e.entity);return e.length?L`<div class="section-body">
      ${e.map(e=>this._renderFan(e.role,e.entity))}
    </div>`:K}_renderFan(e,t){const i="on"===t.state,n=t.attributes.preset_mode??"auto",s="multiair_1"===e?"multiair_1_area":"multiair_2_area",a=this._entity(s),o=He(a);return L`
      <div class="fan">
        <div class="fan-head">
          <ha-icon class=${i?"spin":""} icon="mdi:fan"></ha-icon>
          <span class="name">${this._entityName(t,e)}</span>
          <span class="spacer"></span>
          ${this._controls?L`<button
                class="icon"
                aria-label=${`${this._entityName(t,e)} — ${this._t(i?"aria.disable":"aria.enable")}`}
                @click=${()=>this._toggleFan(e,!i)}
              >
                <ha-icon
                  icon=${i?"mdi:toggle-switch":"mdi:toggle-switch-off-outline"}
                  aria-hidden="true"
                ></ha-icon>
              </button>`:L`<span class="muted"
                >${this._t(i?"caption.fan_on":"caption.fan_off")}</span
              >`}
        </div>
        ${i?L`<div class="row wrap">
              ${we.map(t=>L`<button
                  class="segment ${n===t?"selected":""}"
                  @click=${()=>this._setFanPreset(e,t)}
                >
                  ${"auto"===t?this._t("preset.auto"):t}
                </button>`)}
            </div>`:K}
        ${a&&this._controls?L`<div class="slider-row">
              <input
                type="range"
                min=${Number(a.attributes.min??-30)}
                max=${Number(a.attributes.max??30)}
                step=${Number(a.attributes.step??5)}
                .value=${String(o??0)}
                @change=${e=>this._setNumber(s,Number(e.target.value))}
              />
              <div class="caption">
                <span>${this._t("caption.trim")}</span>
                <span
                  >${null!==o&&o>0?"+":""}${Ue(o,0,this._lang)}
                  %</span
                >
              </div>
            </div>`:K}
      </div>
    `}_renderConsumption(){const e=this._entity("pellets_total_kg"),t=this._entity("pellet_hours"),i=this._entity("log_runtime"),n=this._entity("service_countdown_kg"),s=[];if(Ie(e)&&s.push(this._tile("mdi:fire-circle",`${Ue(He(e),0,this._lang)} kg`,this._t("caption.pellets"),this.entities.pellets_total_kg,"heat")),Ie(t)&&s.push(this._tile("mdi:clock-outline",`${Ue(He(t),0,this._lang)} h`,this._t("caption.operating_hours"),this.entities.pellet_hours,"teal")),Ie(i)){const e=He(i);null!==e&&s.push(this._tile("mdi:fire",`${Ue(e,1,this._lang)} h`,this._t("caption.log_runtime"),this.entities.log_runtime,"heat"))}let a=K;if(Ie(n)){const e=He(n),t=this._serviceInterval(),i=(r=t,null===(o=e)||!Number.isFinite(o)||r<=0?null:Math.max(0,Math.min(100,o/r*100))),s=function(e){return null===e?"ok":e<10?"danger":e<25?"warn":"ok"}(i);a=L`
        <div
          class="slider-row clickable"
          role="button"
          tabindex="0"
          @click=${()=>this._moreInfo(this.entities.service_countdown_kg)}
          @keydown=${e=>this._onClickableKey(e,this.entities.service_countdown_kg)}
        >
          <div class="progress">
            <span class="${"ok"===s?"":s}" style="width: ${i??0}%"></span>
          </div>
          <div class="caption">
            <span>${this._t("caption.service")}</span>
            <span
              >${this._t("caption.service_remaining",{value:Ue(e,0,this._lang)})}</span
            >
          </div>
        </div>
      `}var o,r;return s.length||a!==K?L`<div class="section-body">
      ${s.length?L`<div class="tiles">${s}</div>`:K} ${a}
    </div>`:K}_renderMechanics(){const e=[],t=this._entity("fan_speed_rpm"),i=this._entity("auger_speed_rpm"),n=this._entity("air_flaps_percent"),s=this._entity("air_flaps_target_percent");if(Ie(t)&&e.push(this._tile("mdi:fan",`${Ue(He(t),0,this._lang)} rpm`,this._t("caption.draft"),this.entities.fan_speed_rpm,"cool")),Ie(i)&&e.push(this._tile("mdi:screw-machine-flat-top",`${Ue(He(i),0,this._lang)} rpm`,this._t("caption.auger"),this.entities.auger_speed_rpm,"cool")),Ie(n)){const t=He(s),i=null!==t?this._t("caption.flaps_target",{value:Ue(t,0,this._lang)}):this._t("caption.flaps");e.push(this._tile("mdi:air-filter",`${Ue(He(n),0,this._lang)} %`,i,this.entities.air_flaps_percent,"cool"))}return e.length?L`<div class="tiles">${e}</div>`:K}_renderBridge(){const e=[],t=this._entity("wifi_rssi"),i=this._entity("uptime_seconds"),n=this._entity("connected");if(Ie(t)){const i=He(t),n=function(e){return null===e?{key:"quality.none",level:0}:e>=-50?{key:"quality.excellent",level:4}:e>=-60?{key:"quality.good",level:3}:e>=-70?{key:"quality.fair",level:2}:e>=-80?{key:"quality.weak",level:1}:{key:"quality.very_weak",level:0}}(i),s=this._t(n.key),a=n.level>=3?"ok":2===n.level?"fair":"weak",o=this.entities.wifi_rssi;e.push(L`<div
        class="tile clickable"
        role="button"
        tabindex="0"
        @click=${()=>this._moreInfo(o)}
        @keydown=${e=>this._onClickableKey(e,o)}
      >
        <span class="bars tone-${a}" title="${s}" aria-hidden="true">
          ${[1,2,3,4].map(e=>L`<i class="${e<=n.level?"on":""}"></i>`)}
        </span>
        <div class="body">
          <span class="value">${Ue(i,0,this._lang)} dBm</span>
          <span class="caption">${this._t("caption.wifi",{quality:s})}</span>
        </div>
      </div>`)}return Ie(i)&&e.push(this._tile("mdi:timer-outline",function(e,t=Oe.en){if(null===e||!Number.isFinite(e)||e<0)return"—";const i=Math.floor(e/86400),n=Math.floor(e%86400/3600),s=Math.floor(e%3600/60);return i>0?`${i} ${t.days} ${n} ${t.hours}`:n>0?`${n} ${t.hours} ${s} ${t.minutes}`:`${s} ${t.minutes}`}(He(i),Oe[this._lang]),this._t("caption.uptime"),this.entities.uptime_seconds,"cool")),n&&e.push(this._tile(je(n)?"mdi:lan-connect":"mdi:lan-disconnect",this._t(je(n)?"badge.connected":"badge.offline"),this._t("caption.link"),this.entities.connected,je(n)?"link":"alarm")),e.length?L`<div class="tiles">${e}</div>`:K}_renderSchedule(){const e=this._entity("heating_schedule"),t=this._entity("frost_protection"),i=this._entity("power");return e||t||i?L`<div class="tiles">
      ${this._renderSwitchRow("heating_schedule","switch.heating_schedule","mdi:calendar-clock","schedule")}
      ${this._renderSwitchRow("frost_protection","switch.frost_protection","mdi:snowflake","frost")}
      ${this._renderSwitchRow("power","switch.power","mdi:power","ok")}
    </div>`:K}_renderSwitchRow(e,t,i,n){const s=this._entity(e);if(!s)return K;const a="on"===s.state;return L`<div class="tile">
      <ha-icon class="tone-${n}" icon=${i}></ha-icon>
      <div class="body">
        <span class="value">${this._t(t)}</span>
        <span class="caption"
          >${this._t(a?"caption.enabled":"caption.disabled")}</span
        >
      </div>
      <span class="spacer"></span>
      <button
        class="icon"
        aria-label=${`${this._t(t)} — ${this._t(a?"aria.disable":"aria.enable")}`}
        ?disabled=${!this._controls}
        @click=${()=>this._toggleSwitch(e,!a)}
      >
        <ha-icon
          icon=${a?"mdi:toggle-switch":"mdi:toggle-switch-off-outline"}
          aria-hidden="true"
        ></ha-icon>
      </button>
    </div>`}_tile(e,t,i,n,s){return L`<div
      class="tile ${n?"clickable":""}"
      role=${n?"button":K}
      tabindex=${n?"0":K}
      @click=${n?()=>this._moreInfo(n):K}
      @keydown=${n?e=>this._onClickableKey(e,n):K}
    >
      <ha-icon class=${s?`tone-${s}`:K} icon=${e}></ha-icon>
      <div class="body">
        <span class="value">${t}</span>
        <span class="caption">${i}</span>
      </div>
    </div>`}};Ke.styles=De,e([ue({attribute:!1})],Ke.prototype,"hass",void 0),e([he()],Ke.prototype,"_config",void 0),e([he()],Ke.prototype,"_states",void 0),e([he()],Ke.prototype,"_sectionOverrides",void 0),e([he()],Ke.prototype,"_error",void 0),Ke=e([le("open-firenet-card")],Ke),window.customCards=window.customCards||[],window.customCards.push({type:"open-firenet-card",name:"Open Firenet",description:"RIKA pellet stove via the Open Firenet bridge",preview:!0,documentationURL:"https://github.com/openfirenet/open-firenet-card",getEntitySuggestion:(e,t)=>e?.entities?.[t]?.platform!==ge?null:t.startsWith("climate.")?{config:{type:"custom:open-firenet-card",entity:t}}:null}),customElements.get("open-firenet-card")||customElements.define("open-firenet-card",Ke),console.info("%c OPEN-FIRENET-CARD %c v0.1.0 ","color:#fff;background:#ff6d00;font-weight:700;border-radius:4px 0 0 4px;","color:#ff6d00;background:transparent;font-weight:700;border-radius:0 4px 4px 0;");export{Ke as OpenFirenetCard};
