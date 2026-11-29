function t(t,e,i,s){var o,a=arguments.length,r=a<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var n=t.length-1;n>=0;n--)(o=t[n])&&(r=(a<3?o(r):a>3?o(e,i,r):o(e,i))||r);return a>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),o=new WeakMap;let a=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new a(i,t,s)},n=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new a("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:_,getPrototypeOf:p}=Object,u=globalThis,m=u.trustedTypes,y=m?m.emptyScript:"",g=u.reactiveElementPolyfillSupport,f=(t,e)=>t,b={toAttribute(t,e){switch(e){case Boolean:t=t?y:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!c(t,e),w={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const a=s?.call(this);o?.call(this,e),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const t=this.properties,e=[...h(t),..._(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),o=e.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=s;const a=o.fromAttribute(e,t.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const a=this.constructor;if(!1===s&&(o=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??v)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==o||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[f("elementProperties")]=new Map,$[f("finalized")]=new Map,g?.({ReactiveElement:$}),(u.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,C=t=>t,k=x.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+E,D=`<${P}>`,z=document,L=()=>z.createComment(""),T=t=>null===t||"object"!=typeof t&&"function"!=typeof t,M=Array.isArray,I="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,O=/>/g,U=RegExp(`>|${I}(?:([^\\s"'>=/]+)(${I}*=${I}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,H=/"/g,F=/^(?:script|style|textarea|title)$/i,W=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),B=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),K=new WeakMap,q=z.createTreeWalker(z,129);function Z(t,e){if(!M(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const V=(t,e)=>{const i=t.length-1,s=[];let o,a=2===e?"<svg>":3===e?"<math>":"",r=R;for(let e=0;e<i;e++){const i=t[e];let n,c,l=-1,d=0;for(;d<i.length&&(r.lastIndex=d,c=r.exec(i),null!==c);)d=r.lastIndex,r===R?"!--"===c[1]?r=N:void 0!==c[1]?r=O:void 0!==c[2]?(F.test(c[2])&&(o=RegExp("</"+c[2],"g")),r=U):void 0!==c[3]&&(r=U):r===U?">"===c[0]?(r=o??R,l=-1):void 0===c[1]?l=-2:(l=r.lastIndex-c[2].length,n=c[1],r=void 0===c[3]?U:'"'===c[3]?H:j):r===H||r===j?r=U:r===N||r===O?r=R:(r=U,o=void 0);const h=r===U&&t[e+1].startsWith("/>")?" ":"";a+=r===R?i+D:l>=0?(s.push(n),i.slice(0,l)+A+i.slice(l)+E+h):i+E+(-2===l?e:h)}return[Z(t,a+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class X{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,a=0;const r=t.length-1,n=this.parts,[c,l]=V(t,e);if(this.el=X.createElement(c,i),q.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=q.nextNode())&&n.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(A)){const e=l[a++],i=s.getAttribute(t).split(E),r=/([.?@])?(.*)/.exec(e);n.push({type:1,index:o,name:r[2],strings:i,ctor:"."===r[1]?et:"?"===r[1]?it:"@"===r[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(E)&&(n.push({type:6,index:o}),s.removeAttribute(t));if(F.test(s.tagName)){const t=s.textContent.split(E),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],L()),q.nextNode(),n.push({type:2,index:++o});s.append(t[e],L())}}}else if(8===s.nodeType)if(s.data===P)n.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(E,t+1));)n.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const i=z.createElement("template");return i.innerHTML=t,i}}function J(t,e,i=t,s){if(e===B)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const a=T(e)?void 0:e._$litDirective$;return o?.constructor!==a&&(o?._$AO?.(!1),void 0===a?o=void 0:(o=new a(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=J(t,o._$AS(t,e.values),o,s)),e}class Y{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??z).importNode(e,!0);q.currentNode=s;let o=q.nextNode(),a=0,r=0,n=i[0];for(;void 0!==n;){if(a===n.index){let e;2===n.type?e=new Q(o,o.nextSibling,this,t):1===n.type?e=new n.ctor(o,n.name,n.strings,this,t):6===n.type&&(e=new ot(o,this,t)),this._$AV.push(e),n=i[++r]}a!==n?.index&&(o=q.nextNode(),a++)}return q.currentNode=z,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),T(t)?t===G||null==t||""===t?(this._$AH!==G&&this._$AR(),this._$AH=G):t!==this._$AH&&t!==B&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>M(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==G&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(z.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Y(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=K.get(t.strings);return void 0===e&&K.set(t.strings,e=new X(t)),e}k(t){M(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new Q(this.O(L()),this.O(L()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=C(t).nextSibling;C(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=G,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(t,e=this,i,s){const o=this.strings;let a=!1;if(void 0===o)t=J(this,t,e,0),a=!T(t)||t!==this._$AH&&t!==B,a&&(this._$AH=t);else{const s=t;let r,n;for(t=o[0],r=0;r<o.length-1;r++)n=J(this,s[i+r],e,r),n===B&&(n=this._$AH[r]),a||=!T(n)||n!==this._$AH[r],n===G?t=G:t!==G&&(t+=(n??"")+o[r+1]),this._$AH[r]=n}a&&!s&&this.j(t)}j(t){t===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===G?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==G)}}class st extends tt{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??G)===B)return;const i=this._$AH,s=t===G&&i!==G||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==G&&(i===G||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const at=x.litHtmlPolyfillSupport;at?.(X,Q),(x.litHtmlVersions??=[]).push("3.3.3");const rt=globalThis;let nt=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new Q(e.insertBefore(L(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};nt._$litElement$=!0,nt.finalized=!0,rt.litElementHydrateSupport?.({LitElement:nt});const ct=rt.litElementPolyfillSupport;ct?.({LitElement:nt}),(rt.litElementVersions??=[]).push("4.2.2");const lt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},dt={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:v},ht=(t=dt,e,i)=>{const{kind:s,metadata:o}=i;let a=globalThis.litPropertyMetadata.get(o);if(void 0===a&&globalThis.litPropertyMetadata.set(o,a=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),a.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,o,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const o=this[s];e.call(this,i),this.requestUpdate(s,o,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function _t(t){return(e,i)=>"object"==typeof i?ht(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function pt(t){return _t({...t,state:!0,attribute:!1})}const ut=1,mt=t=>(...e)=>({_$litDirective$:t,values:e});let yt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const gt=mt(class extends yt{constructor(t){if(super(t),t.type!==ut||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const i=t.element.classList;for(const t of this.st)t in e||(i.remove(t),this.st.delete(t));for(const t in e){const s=!!e[t];s===this.st.has(t)||this.nt?.has(t)||(s?(i.add(t),this.st.add(t)):(i.remove(t),this.st.delete(t)))}return B}}),ft="important",bt=" !"+ft,vt=mt(class extends yt{constructor(t){if(super(t),t.type!==ut||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const s=t[i];return null==s?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?i.removeProperty(t):i[t]=null);for(const t in e){const s=e[t];if(null!=s){this.ft.add(t);const e="string"==typeof s&&s.endsWith(bt);t.includes("-")||e?i.setProperty(t,e?s.slice(0,-11):s,e?ft:""):i[t]=s}}return B}}),wt="bedtime_stories";function $t(t,e){return e?{...t,entry_id:e}:t}const xt=(t,e)=>t.callWS({type:"media_source/resolve_media",media_content_id:e}),Ct=(t,e,i)=>t.connection.subscribeMessage(e,$t({type:`${wt}/subscribe`},i)),kt=(t,e,i)=>t.callWS($t({type:`${wt}/action/save`,action:e},i)),St=(t,e,i)=>t.callWS($t({type:`${wt}/category/save`,category:e},i)),At=(t,e,i)=>t.callWS($t({type:`${wt}/story/save`,story:e},i)),Et={en:{empty:"No stories yet — add some in the card editor.",no_player:"No player available",this_device:"This device",play_failed:"Playback failed",sort_manual:"My order",sort_alphabetical:"A–Z",sort_play_count:"Favorites",sort_last_played:"Recent",played_never:"never played",played_once:"played once",played_times:"played {count}×",playing:"Playing…",pause:"Pause",resume:"Resume",now_playing:"Now playing",random_story:"Random story",tab_content:"Content",section_actions:"Night light & actions",actions_hint:"Switch devices along with a story. For a night light, add two actions: turn it on when a story starts, and turn it off 5 minutes after the story ends. Applies to every story in this library and saves to the integration right away.",add_action:"Add action",new_action:"New action",edit_action:"Edit action",action_entity:"Entity (light, socket, script, scene …)",action_what:"What happens",action_when:"When",action_delay:"Delay afterwards",action_name:"Label (optional), e.g. “Night light off”",action_turn_on:"Turn on / run",action_turn_off:"Turn off / stop",when_start:"When a story starts",when_end:"When the story ends",when_start_delayed:"{delay} after the story starts",when_end_delayed:"{delay} after the story ends",confirm_delete_action:"Delete this action?",action_players:"Only when playing on",action_players_help:"Leave empty to react to every playback, “This device” included. With players picked, only stories on those count.",only_on:"only {players}",section_appearance:"Appearance",section_sorting:"Sorting & statistics",section_playback:"Playback",content_hint:"Categories group your stories and show up as sub-headers in the card. Edits to existing categories and stories save automatically and are shared by all Bedtime Stories cards — the card's own Save button below only applies to the display options.",new_category:"New category",edit_category:"Edit category",new_story:"New story",edit_story:"Edit story",advanced:"Advanced",media_selected:"Selected media",media_none:"No media file selected yet",media_help:"Browse your Home Assistant media, or upload a new audio file straight to “My media” with the button below.",cover_selected:"Selected image",cover_none:"No cover image selected yet",cover_uploaded:"Uploaded image",cover_help:"Browse your Home Assistant media, or upload a picture with the button below — uploads are automatically resized and cached for fast loading.",or:"or",upload_file:"Upload",uploading:"Uploading…",upload_failed:"Upload failed",upload_no_media_source:"No writable media folder found. Upload via Settings → Media, or use a share.",image_url:"Cover image URL / content id",image_url_help:"Direct image URL, /api/image/serve/… path or media-source id — overrides the picker.",duration_help:"Shown as a badge on the tile, e.g. “~20m”.",media_content_id_help:"Direct media-source URI or stream URL — overrides the picked media.",columns_help:"0 = automatic, based on the available width.",no_categories:"No categories yet. Start by creating one — for example “General” or “Fairy tales”.",title:"Title",layout:"Layout",layout_grid:"Grid",layout_list:"List",columns:"Columns (0 = automatic)",density:"Density",density_cozy:"Cozy",density_compact:"Compact",show_titles:"Show story titles",show_duration:"Show duration badge",show_stats:"Show play statistics",sort:"Sort stories by",sort_direction:"Sort direction",asc:"Ascending",desc:"Descending",show_sort_selector:"Show sort chips in the card",show_random:"Show “Random story” button",show_random_help:"Adds a full-width button above the stories that plays a random one — handy for kids who cannot decide.",random_label:"Random button label",random_label_help:"Custom text for the “Random story” button. Leave empty to use the default label.",show_player:"Show player chip in the header",show_device_toggle:"Show “This device” toggle",show_device_toggle_help:"Adds a header chip to play the story right here in the browser or companion app, instead of casting to a media player.",show_now_playing:"Show playback controls",show_now_playing_help:"Shows a play/pause button and a progress bar above the stories for whatever is currently playing — on the selected media player or on this device.",keep_awake:"Keep screen awake on this device",keep_awake_help:"While a story plays on “This device”, requests a screen wake lock so the display doesn’t sleep and cut off playback. Only affects this-device playback.",player_mode:"Playback target",player_mode_select:"Player select entity (switchable)",player_mode_fixed:"Fixed media player",media_player:"Media player",entry:"Library",categories:"Categories",add_category:"Add category",add_story:"Add story",edit:"Edit",delete:"Delete",save:"Save",cancel:"Cancel",done:"Done",name:"Name",icon:"Icon",category:"Category",duration:"Duration (minutes)",cover:"Cover image",media:"Media file",media_content_id:"Media URL / content id",media_content_type:"Content type",story_id_hint:"Story ID (for automations)",stories_count:"{count} stories",confirm_delete_category:"Delete this category and all of its stories?",confirm_delete_story:"Delete this story?",not_configured:"Bedtime Stories integration is not set up yet. Add it under Settings → Devices & services.",reset_stats:"Reset statistics",confirm_reset_stats:"Reset play statistics for this story?",drag_reorder:"Drag to reorder"},de:{empty:"Noch keine Geschichten – füge welche im Karten-Editor hinzu.",no_player:"Kein Player verfügbar",this_device:"Dieses Gerät",play_failed:"Wiedergabe fehlgeschlagen",sort_manual:"Meine Reihenfolge",sort_alphabetical:"A–Z",sort_play_count:"Lieblinge",sort_last_played:"Zuletzt",played_never:"noch nie gehört",played_once:"1× gehört",played_times:"{count}× gehört",playing:"Läuft…",pause:"Pause",resume:"Fortsetzen",now_playing:"Wird abgespielt",random_story:"Zufällige Geschichte",tab_content:"Inhalte",section_actions:"Nachtlicht & Aktionen",actions_hint:"Schalte Geräte passend zur Geschichte. Für ein Nachtlicht legst du zwei Aktionen an: beim Start einer Geschichte einschalten und 5 Minuten nach ihrem Ende wieder ausschalten. Die Aktionen gelten für alle Geschichten dieser Bibliothek und werden sofort in der Integration gespeichert.",add_action:"Aktion hinzufügen",new_action:"Neue Aktion",edit_action:"Aktion bearbeiten",action_entity:"Entität (Licht, Steckdose, Skript, Szene …)",action_what:"Was passiert",action_when:"Wann",action_delay:"Verzögerung danach",action_name:"Bezeichnung (optional), z. B. „Nachtlicht aus“",action_turn_on:"Einschalten / Starten",action_turn_off:"Ausschalten / Stoppen",when_start:"Beim Start einer Geschichte",when_end:"Am Ende der Geschichte",when_start_delayed:"{delay} nach dem Start",when_end_delayed:"{delay} nach dem Ende",confirm_delete_action:"Diese Aktion löschen?",action_players:"Nur bei Wiedergabe auf",action_players_help:"Leer lassen, damit jede Wiedergabe zählt, auch „Dieses Gerät“. Mit Auswahl zählen nur Geschichten auf diesen Playern.",only_on:"nur {players}",section_appearance:"Darstellung",section_sorting:"Sortierung & Statistik",section_playback:"Wiedergabe",content_hint:"Kategorien gruppieren deine Geschichten und erscheinen als Zwischenüberschriften in der Karte. Änderungen an bestehenden Kategorien und Geschichten werden automatisch gespeichert und gelten für alle Bedtime-Stories-Karten — die Save-Schaltfläche der Karte selbst betrifft nur die Darstellungsoptionen.",new_category:"Neue Kategorie",edit_category:"Kategorie bearbeiten",new_story:"Neue Geschichte",edit_story:"Geschichte bearbeiten",advanced:"Erweitert",media_selected:"Ausgewählte Medien",media_none:"Noch keine Mediendatei ausgewählt",media_help:"Durchsuche deine Home-Assistant-Medien oder lade mit dem Button unten eine neue Audiodatei direkt in „Meine Medien“ hoch.",cover_selected:"Ausgewähltes Bild",cover_none:"Noch kein Cover-Bild ausgewählt",cover_uploaded:"Hochgeladenes Bild",cover_help:"Durchsuche deine Home-Assistant-Medien oder lade mit dem Button unten ein Bild hoch — Uploads werden automatisch verkleinert und für schnelles Laden zwischengespeichert.",or:"oder",upload_file:"Hochladen",uploading:"Wird hochgeladen…",upload_failed:"Upload fehlgeschlagen",upload_no_media_source:"Kein beschreibbarer Medienordner gefunden. Lade über Einstellungen → Medien hoch oder nutze eine Freigabe.",image_url:"Cover-Bild-URL / Content-ID",image_url_help:"Direkte Bild-URL, /api/image/serve/…-Pfad oder media-source-ID — übersteuert die Auswahl.",duration_help:"Wird als Badge auf der Kachel angezeigt, z. B. „~20m“.",media_content_id_help:"Direkte media-source-URI oder Stream-URL — übersteuert die ausgewählte Datei.",columns_help:"0 = automatisch, passend zur verfügbaren Breite.",no_categories:"Noch keine Kategorien. Leg zuerst eine an — zum Beispiel „Allgemein“ oder „Märchen“.",title:"Titel",layout:"Darstellung",layout_grid:"Raster",layout_list:"Liste",columns:"Spalten (0 = automatisch)",density:"Dichte",density_cozy:"Gemütlich",density_compact:"Kompakt",show_titles:"Titel der Geschichten anzeigen",show_duration:"Dauer-Badge anzeigen",show_stats:"Hörstatistik anzeigen",sort:"Geschichten sortieren nach",sort_direction:"Sortierrichtung",asc:"Aufsteigend",desc:"Absteigend",show_sort_selector:"Sortier-Chips in der Karte anzeigen",show_random:"„Zufällige Geschichte“-Button anzeigen",show_random_help:"Fügt über den Geschichten einen Button über die volle Breite hinzu, der eine zufällige Geschichte abspielt — praktisch, wenn sich die Kinder nicht entscheiden können.",random_label:"Beschriftung des Zufalls-Buttons",random_label_help:"Eigener Text für den „Zufällige Geschichte“-Button. Leer lassen für die Standard-Beschriftung.",show_player:"Player-Chip im Kopf anzeigen",show_device_toggle:"„Dieses Gerät“-Schalter anzeigen",show_device_toggle_help:"Fügt oben einen Chip hinzu, um die Geschichte direkt hier im Browser oder in der Companion-App abzuspielen statt auf einen Mediaplayer zu casten.",show_now_playing:"Wiedergabesteuerung anzeigen",show_now_playing_help:"Zeigt über den Geschichten einen Play/Pause-Knopf und einen Fortschrittsbalken für das, was gerade läuft — auf dem gewählten Mediaplayer oder auf diesem Gerät.",keep_awake:"Bildschirm auf diesem Gerät wachhalten",keep_awake_help:"Während eine Geschichte auf „Dieses Gerät“ läuft, wird ein Wake-Lock angefordert, damit der Bildschirm nicht in den Ruhezustand geht und die Wiedergabe abbricht. Betrifft nur die Wiedergabe auf diesem Gerät.",player_mode:"Wiedergabeziel",player_mode_select:"Player-Auswahl-Entität (umschaltbar)",player_mode_fixed:"Fester Medienplayer",media_player:"Medienplayer",entry:"Bibliothek",categories:"Kategorien",add_category:"Kategorie hinzufügen",add_story:"Geschichte hinzufügen",edit:"Bearbeiten",delete:"Löschen",save:"Speichern",cancel:"Abbrechen",done:"Fertig",name:"Name",icon:"Icon",category:"Kategorie",duration:"Dauer (Minuten)",cover:"Cover-Bild",media:"Mediendatei",media_content_id:"Medien-URL / Content-ID",media_content_type:"Content-Type",story_id_hint:"Geschichten-ID (für Automationen)",stories_count:"{count} Geschichten",confirm_delete_category:"Diese Kategorie samt aller Geschichten löschen?",confirm_delete_story:"Diese Geschichte löschen?",not_configured:"Die Bedtime-Stories-Integration ist noch nicht eingerichtet. Füge sie unter Einstellungen → Geräte & Dienste hinzu.",reset_stats:"Statistik zurücksetzen",confirm_reset_stats:"Hörstatistik dieser Geschichte zurücksetzen?",drag_reorder:"Zum Sortieren ziehen"}};function Pt(t,e,i){const s=(t?.locale?.language??t?.language??"en").split("-")[0];let o=(Et[s]??Et.en)[e]??Et.en[e]??e;if(i)for(const[t,e]of Object.entries(i))o=o.replace(`{${t}}`,String(e));return o}function Dt(t){return"string"==typeof t&&t.startsWith("media-source://")}const zt=new Map;async function Lt(t,e){if(!e)return null;if(!Dt(e))return e;const i=Date.now(),s=zt.get(e);if(s&&i-s.at<24e4)return s.url;try{const{url:s}=await xt(t,e);return zt.set(e,{url:s,at:i}),s}catch{return null}}const Tt={layout:"grid",columns:0,density:"cozy",show_titles:!0,show_duration:!0,show_stats:!1,sort:"manual",sort_direction:"asc",show_sort_selector:!1,show_random:!0,show_player:!0,show_device_toggle:!0,show_now_playing:!0,keep_awake:!0,player_mode:"select"};var Mt;const It=["button","fan","group","humidifier","input_boolean","input_button","light","scene","script","siren","switch"],Rt=["button","input_button","scene"],Nt=t=>!Rt.includes(t.split(".")[0]);function Ot(t){return{hours:Math.floor(t/3600),minutes:Math.floor(t%3600/60),seconds:t%60}}function Ut(t){return{...t,delay:(e=t.delay,3600*(Number(e?.hours)||0)+60*(Number(e?.minutes)||0)+(Number(e?.seconds)||0))};var e}let jt=class extends nt{constructor(){super(...arguments),this._entries=[],this._covers={},this._formReady=!1,this._categoryDraft=null,this._storyDraft=null,this._storyAdvanced=!1,this._actionDraft=null,this._savingContent=!1,this._computeLabel=t=>"entry_id"===t.name?this._l("entry"):this._l(t.name),this._computeHelper=t=>"columns"===t.name?this._l("columns_help"):"show_random"===t.name?this._l("show_random_help"):"random_label"===t.name?this._l("random_label_help"):"show_device_toggle"===t.name?this._l("show_device_toggle_help"):"show_now_playing"===t.name?this._l("show_now_playing_help"):"keep_awake"===t.name?this._l("keep_awake_help"):void 0,this._noLabel=()=>"",this._dragEnd=()=>{this._dragKind=void 0,this._dragId=void 0,this._dragCategoryId=void 0,this._dragOverId=void 0}}static{Mt=this}setConfig(t){this._config={...t},this._connectLibrary()}connectedCallback(){super.connectedCallback(),async function(){if(!customElements.get("ha-form"))try{const t=await(window.loadCardHelpers?.());if(!t)return;const e=await t.createCardElement({type:"entities",entities:[]});await(e.constructor.getConfigElement?.())}catch{}}().then(()=>{this._formReady=!0}),this._connectLibrary()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe?.then(t=>t()).catch(()=>{}),this._unsubscribe=void 0,this._subscribedEntry=void 0,this._contentTimer&&(clearTimeout(this._contentTimer),this._contentTimer=void 0,this._autoSaveContent())}updated(){this.hass&&!this._unsubscribe&&this._connectLibrary()}_connectLibrary(){if(!this.hass||!this.isConnected)return;const t=this._config?.entry_id??"";var e;this._unsubscribe&&this._subscribedEntry===t||(this._unsubscribe?.then(t=>t()).catch(()=>{}),this._subscribedEntry=t,(e=this.hass,e.callWS({type:`${wt}/entries/list`})).then(t=>{this._entries=t}),this._unsubscribe=Ct(this.hass,t=>{this._library=t,this._error=void 0,this._resolveCovers(t)},this._config?.entry_id||void 0),this._unsubscribe.catch(()=>{this._unsubscribe=void 0,this._library=void 0}))}_l(t,e){return Pt(this.hass,t,e)}async _resolveCovers(t){if(!this.hass)return;const e={};await Promise.all(t.stories.map(async t=>{if(!Dt(t.image))return;const i=await Lt(this.hass,t.image);i&&i!==this._covers[t.id]&&(e[t.id]=i)})),Object.keys(e).length&&(this._covers={...this._covers,...e})}_storyThumb(t){return t.image?Dt(t.image)?this._covers[t.id]??null:t.image:null}_basicsSchema(){const t=[];return this._entries.length>1&&t.push({name:"entry_id",selector:{select:{mode:"dropdown",options:this._entries.map(t=>({value:t.entry_id,label:t.name}))}}}),t.push({name:"title",selector:{text:{}}}),t}_appearanceSchema(){const t={...Tt,...this._config},e=[{name:"layout",selector:{select:{mode:"dropdown",options:[{value:"grid",label:this._l("layout_grid")},{value:"list",label:this._l("layout_list")}]}}}];"list"===t.layout?e.push({name:"density",selector:{select:{mode:"dropdown",options:[{value:"cozy",label:this._l("density_cozy")},{value:"compact",label:this._l("density_compact")}]}}}):e.push({name:"columns",selector:{number:{min:0,max:8,mode:"box"}}});const i=[{name:"",type:"grid",schema:e},{name:"",type:"grid",schema:[{name:"show_titles",selector:{boolean:{}}},{name:"show_duration",selector:{boolean:{}}}]},{name:"show_random",selector:{boolean:{}}}];return!1!==t.show_random&&i.push({name:"random_label",selector:{text:{}}}),i}_sortingSchema(){return[{name:"",type:"grid",schema:[{name:"sort",selector:{select:{mode:"dropdown",options:[{value:"manual",label:this._l("sort_manual")},{value:"alphabetical",label:this._l("sort_alphabetical")},{value:"play_count",label:this._l("sort_play_count")},{value:"last_played",label:this._l("sort_last_played")}]}}},{name:"sort_direction",selector:{select:{mode:"dropdown",options:[{value:"asc",label:this._l("asc")},{value:"desc",label:this._l("desc")}]}}}]},{name:"",type:"grid",schema:[{name:"show_sort_selector",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}}]}]}_playbackSchema(){const t={...Tt,...this._config},e=[{name:"player_mode",selector:{select:{mode:"dropdown",options:[{value:"select",label:this._l("player_mode_select")},{value:"fixed",label:this._l("player_mode_fixed")}]}}}];return"fixed"===t.player_mode?e.push({name:"media_player",selector:{entity:{domain:"media_player"}}}):e.push({name:"show_player",selector:{boolean:{}}}),e.push({name:"show_device_toggle",selector:{boolean:{}}}),e.push({name:"show_now_playing",selector:{boolean:{}}}),e.push({name:"keep_awake",selector:{boolean:{}}}),e}_settingsChanged(t){t.stopPropagation();const e=t.detail.value;this._config={...this._config,...e,type:"custom:bedtime-stories-card"},function(t,e,i){const s=new CustomEvent(e,{bubbles:!0,composed:!0,detail:i??{}});t.dispatchEvent(s)}(this,"config-changed",{config:this._config}),this._connectLibrary()}_renderSettingsForm(t){return W`
      <ha-form
        .hass=${this.hass}
        .data=${{...Tt,...this._config}}
        .schema=${t}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._settingsChanged}
      ></ha-form>
    `}get _entryId(){return this._config?.entry_id||void 0}_startCategory(t){this._clearContentTimer(),this._storyDraft=null,this._actionDraft=null,this._categoryDraft=t?{id:t.id,name:t.name,icon:t.icon}:{name:"",icon:"mdi:teddy-bear"}}_startStory(t,e){this._clearContentTimer(),this._categoryDraft=null,this._actionDraft=null,this._storyAdvanced=!1,this._storyDraft=e?{id:e.id,category_id:e.category_id,title:e.title,duration_min:e.duration_min,image:e.image,media_content_id:e.media_content_id,media_content_type:e.media_content_type,media:{media_content_id:e.media_content_id,media_content_type:e.media_content_type},cover_media:Dt(e.image)?{media_content_id:e.image,media_content_type:"image/*"}:void 0}:{category_id:t,title:"",duration_min:null,image:null,media_content_id:"",media_content_type:"audio/mpeg"}}async _saveCategory(){if(this.hass&&this._categoryDraft){this._clearContentTimer();try{await St(this.hass,{...this._categoryDraft},this._entryId),this._categoryDraft=null}catch(t){this._error=t?.message}}}async _deleteCategory(t){if(this.hass&&window.confirm(this._l("confirm_delete_category"))){this._clearContentTimer();try{await(e=this.hass,i=t.id,s=this._entryId,e.callWS($t({type:`${wt}/category/delete`,category_id:i},s)))}catch(t){this._error=t?.message}var e,i,s}}async _saveStory(){if(!this.hass||!this._storyDraft)return;this._clearContentTimer();const{media:t,cover_media:e,...i}=this._storyDraft;try{await At(this.hass,{...i},this._entryId),this._storyDraft=null}catch(t){this._error=t?.message}}async _deleteStory(t){if(this.hass&&window.confirm(this._l("confirm_delete_story"))){this._clearContentTimer();try{await(e=this.hass,i=t.id,s=this._entryId,e.callWS($t({type:`${wt}/story/delete`,story_id:i},s)))}catch(t){this._error=t?.message}var e,i,s}}async _resetStoryStats(){var t,e,i;if(this.hass&&this._storyDraft?.id&&window.confirm(this._l("confirm_reset_stats")))try{await(t=this.hass,e=this._storyDraft.id,i=this._entryId,t.callWS($t({type:`${wt}/stats/reset`,...e?{story_id:e}:{}},i)))}catch(t){this._error=t?.message}}_playCountText(t){const e=this._library?.stats[t]?.play_count??0;return 0===e?this._l("played_never"):1===e?this._l("played_once"):this._l("played_times",{count:e})}_clearContentTimer(){this._contentTimer&&(clearTimeout(this._contentTimer),this._contentTimer=void 0)}_scheduleContentSave(){this._clearContentTimer(),this._contentTimer=setTimeout(()=>{this._autoSaveContent()},700)}async _autoSaveContent(){if(this._contentTimer=void 0,!this.hass)return;if(this._savingContent)return void this._scheduleContentSave();const t=this._storyDraft,e=this._categoryDraft,i=this._actionDraft;this._savingContent=!0;try{if(t?.id&&t.title.trim()&&t.media_content_id.trim()){const{media:e,cover_media:i,...s}=t;await At(this.hass,{...s},this._entryId)}else e?.id&&e.name.trim()?await St(this.hass,{...e},this._entryId):i?.id&&i.entity_id&&await kt(this.hass,Ut(i),this._entryId);this._error=void 0}catch(t){this._error=t?.message}finally{this._savingContent=!1}}async _doneStory(){this._clearContentTimer(),await this._autoSaveContent(),this._storyDraft=null}async _doneCategory(){this._clearContentTimer(),await this._autoSaveContent(),this._categoryDraft=null}_startAction(t){this._clearContentTimer(),this._categoryDraft=null,this._storyDraft=null,this._actionDraft=t?{id:t.id,name:t.name??"",entity_id:t.entity_id,action:t.action,trigger:t.trigger,delay:Ot(t.delay),players:t.players??[]}:{name:"",entity_id:"",action:"turn_on",trigger:"start",delay:Ot(0),players:[]}}_actionFormChanged(t){t.stopPropagation();const e={...this._actionDraft,...t.detail.value};e.entity_id=e.entity_id??"",e.name=e.name??"",e.players=e.players??[],Nt(e.entity_id)||(e.action="turn_on"),this._actionDraft=e,e.id&&this._scheduleContentSave()}async _saveNewAction(){if(this.hass&&this._actionDraft)try{await kt(this.hass,Ut(this._actionDraft),this._entryId),this._actionDraft=null,this._error=void 0}catch(t){this._error=t?.message}}async _doneAction(){this._clearContentTimer(),await this._autoSaveContent(),this._actionDraft=null}async _deleteAction(t){if(this.hass&&window.confirm(this._l("confirm_delete_action"))){this._clearContentTimer(),this._actionDraft?.id===t.id&&(this._actionDraft=null);try{await(e=this.hass,i=t.id,s=this._entryId,e.callWS($t({type:`${wt}/action/delete`,action_id:i},s)))}catch(t){this._error=t?.message}var e,i,s}}_formatDelay(t){const{hours:e,minutes:i,seconds:s}=Ot(t);return[e?`${e} h`:"",i?`${i} min`:"",s?`${s} s`:""].filter(Boolean).join(" ")}_entityName(t){const e=this.hass?.states[t]?.attributes.friendly_name;return e??t}_actionSummary(t){const e=t.delay?this._l(`when_${t.trigger}_delayed`,{delay:this._formatDelay(t.delay)}):this._l(`when_${t.trigger}`),i=[this._l(`action_${t.action}`),e];if(t.players?.length){const e=t.players.map(t=>this._entityName(t));i.push(this._l("only_on",{players:e.join(", ")}))}return i.join(" · ")}_renderActions(){const t=this._library;if(!t)return W``;const e=t.actions??[];return W`
      <div class="section actions">
        <div class="section-header">
          <ha-icon icon="mdi:weather-night"></ha-icon>
          <span>${this._l("section_actions")}</span>
        </div>
        <p class="section-hint">${this._l("actions_hint")}</p>
        ${e.map(t=>this._renderActionRow(t))}
        ${this._actionDraft&&!this._actionDraft.id?this._renderActionForm():W`
              <button class="add-story" @click=${()=>this._startAction()}>
                <ha-icon icon="mdi:plus"></ha-icon>
                ${this._l("add_action")}
              </button>
            `}
      </div>
    `}_renderActionRow(t){const e=this._actionDraft?.id===t.id,i=this._entityName(t.entity_id),s=[this._actionSummary(t)];return t.name&&s.unshift(i),W`
      <div class="story-row ${e?"editing":""}">
        <span class="icon-chip">
          <ha-icon
            icon=${"turn_on"===t.action?"mdi:lightbulb-on-outline":"mdi:lightbulb-off-outline"}
          ></ha-icon>
        </span>
        <div class="story-text">
          <span class="story-title">${t.name||i}</span>
          <span class="story-meta">${s.join(" · ")}</span>
        </div>
        <ha-icon-button
          .label=${this._l("edit")}
          @click=${()=>this._startAction(t)}
        >
          <ha-icon icon="mdi:pencil-outline"></ha-icon>
        </ha-icon-button>
        <ha-icon-button
          class="danger"
          .label=${this._l("delete")}
          @click=${()=>this._deleteAction(t)}
        >
          <ha-icon icon="mdi:trash-can-outline"></ha-icon>
        </ha-icon-button>
      </div>
      ${e?this._renderActionForm():G}
    `}_renderActionForm(){const t=this._actionDraft,e=(t,e)=>t.map(t=>({value:t,label:this._l(`${e}_${t}`)})),i=[{name:"entity_id",required:!0,selector:{entity:{filter:{domain:It}}}},{name:"action",required:!0,selector:{select:{mode:"dropdown",options:e(Nt(t.entity_id)?["turn_on","turn_off"]:["turn_on"],"action")}}},{name:"trigger",required:!0,selector:{select:{mode:"dropdown",options:e(["start","end"],"when")}}},{name:"delay",selector:{duration:{}}},{name:"players",selector:{entity:{multiple:!0,filter:{domain:"media_player"}}}},{name:"name",selector:{text:{}}}],s={entity_id:this._l("action_entity"),action:this._l("action_what"),trigger:this._l("action_when"),delay:this._l("action_delay"),name:this._l("action_name"),players:this._l("action_players")};return W`
      <div class="form-panel">
        <div class="form-title">
          ${this._l(t.id?"edit_action":"new_action")}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${t}
          .schema=${i}
          .computeLabel=${t=>s[t.name]??t.name}
          .computeHelper=${t=>"players"===t.name?this._l("action_players_help"):void 0}
          @value-changed=${this._actionFormChanged}
        ></ha-form>
        <div class="form-actions">
          ${t.id?W`<mwc-button raised @click=${this._doneAction}>
                ${this._l("done")}
              </mwc-button>`:W`
                <mwc-button @click=${()=>this._actionDraft=null}>
                  ${this._l("cancel")}
                </mwc-button>
                <mwc-button
                  raised
                  .disabled=${!t.entity_id}
                  @click=${this._saveNewAction}
                >
                  ${this._l("save")}
                </mwc-button>
              `}
        </div>
      </div>
    `}_renderDragHandle(t,e,i){return W`
      <span
        class="drag-handle"
        draggable="true"
        title=${this._l("drag_reorder")}
        @dragstart=${s=>this._dragStart(t,e,i,s)}
        @dragend=${this._dragEnd}
      >
        <ha-icon icon="mdi:drag-vertical"></ha-icon>
      </span>
    `}_dragStart(t,e,i,s){if(this._dragKind=t,this._dragId=e,this._dragCategoryId=i,s.dataTransfer){s.dataTransfer.effectAllowed="move",s.dataTransfer.setData("text/plain",e);const i=s.currentTarget.closest("category"===t?".category-card":".story-row");i&&s.dataTransfer.setDragImage(i,24,16)}}_dragOver(t,e,i,s){this._dragKind===t&&("story"===t&&this._dragCategoryId!==i||(s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="move"),this._dragOverId!==e&&(this._dragOverId=e)))}_drop(t,e,i,s){if(this._dragKind!==t)return;s.preventDefault(),s.stopPropagation();const o=this._dragId;if(!o||o===e||!this.hass)return void this._dragEnd();const a=s.currentTarget.getBoundingClientRect(),r=s.clientY>a.top+a.height/2;if("category"===t){const t=this._moveInList((this._library?.categories??[]).map(t=>t.id),o,e,r);(n=this.hass,c=t,l=this._entryId,n.callWS($t({type:`${wt}/category/reorder`,category_ids:c},l))).catch(t=>this._error=t?.message)}else if(i&&this._dragCategoryId===i){const t=this._moveInList((this._library?.stories??[]).filter(t=>t.category_id===i).map(t=>t.id),o,e,r);((t,e,i)=>t.callWS($t({type:`${wt}/story/reorder`,story_ids:e},i)))(this.hass,t,this._entryId).catch(t=>this._error=t?.message)}var n,c,l;this._dragEnd()}_moveInList(t,e,i,s){const o=t.filter(t=>t!==e),a=o.indexOf(i);return a<0?t:(o.splice(s?a+1:a,0,e),o)}_categoryFormChanged(t){t.stopPropagation(),this._categoryDraft={...this._categoryDraft,...t.detail.value},this._categoryDraft.id&&this._scheduleContentSave()}_storyFormChanged(t){t.stopPropagation();const e=t.detail.value,i={...this._storyDraft,...e},s=e.media;s?.media_content_id&&s.media_content_id!==this._storyDraft?.media?.media_content_id&&(i.media_content_id=s.media_content_id,i.media_content_type=s.media_content_type??i.media_content_type,!i.title&&s.metadata?.title&&(i.title=s.metadata.title));const o=e.cover_media;o&&o.media_content_id!==this._storyDraft?.cover_media?.media_content_id&&(i.image=o.media_content_id||null),this._storyDraft=i,i.id&&this._scheduleContentSave()}_mediaDisplayName(t){if(t.media?.metadata?.title)return t.media.metadata.title;if(!t.media_content_id)return;const e=t.media_content_id.split("?")[0];return decodeURIComponent(e.split("/").pop()??"")||t.media_content_id}_coverDisplayName(t){if(t.cover_media?.metadata?.title)return t.cover_media.metadata.title;if(!t.image)return;if(t.image.startsWith("/api/image/serve/"))return this._l("cover_uploaded");const e=t.image.split("?")[0];return decodeURIComponent(e.split("/").pop()??"")||t.image}static{this._LOCAL_PREFIX="media-source://media_source/local"}async _localMediaFolder(){if(this._uploadFolder)return this._uploadFolder;const t=Mt._LOCAL_PREFIX,e=this._foldersFromExistingMedia();for(const t of await this._browseLocalFolders())e.includes(t)||e.push(t);const i=e.find(e=>e===`${t}/media`)??e.find(t=>t.endsWith("/media"))??e[0]??null;return i&&(this._uploadFolder=i),i}_foldersFromExistingMedia(){const t=Mt._LOCAL_PREFIX,e=[];for(const i of this._library?.stories??[])for(const s of[i.media_content_id,i.image]){if(!s||!s.startsWith(t))continue;const i=s.split("?")[0],o=i.lastIndexOf("/");if(o<=t.length)continue;const a=i.slice(0,o);e.includes(a)||e.push(a)}return e}async _browseLocalFolders(){if(!this.hass)return[];const t=Mt._LOCAL_PREFIX,e=e=>!!e&&e.startsWith(t),i=t=>(t?.children??[]).filter(t=>t.can_expand&&e(t.media_content_id)).map(t=>t.media_content_id),s=async t=>{try{return await this.hass.callWS({type:"media_source/browse_media",media_content_id:t})}catch{return}};for(const o of[`${t}/.`,t,"","media-source://"]){const t=await s(o);if(!t)continue;const a=i(t);if(a.length)return a;const r=(t.children??[]).find(t=>e(t.media_content_id));if(r?.media_content_id){const t=i(await s(r.media_content_id));if(t.length)return t}}return[]}async _uploadToLocal(t){const e=await this._localMediaFolder();if(!e||!this.hass)return this._error=this._l("upload_no_media_source"),null;const i=new FormData;i.append("media_content_id",e),i.append("file",t);const s=await this.hass.fetchWithAuth("/api/media_source/local_source/upload",{method:"POST",body:i});if(!s.ok)throw new Error(`${this._l("upload_failed")} (HTTP ${s.status})`);const o=await s.json();return o.media_content_id??o.id??`${e}/${t.name}`}async _uploadMediaFile(t){const e=t.target,i=e.files?.[0];if(e.value="",i&&this._storyDraft){this._uploading="media",this._error=void 0;try{const t=await this._uploadToLocal(i);if(!t)return;const e=i.type||"audio/mpeg",s={...this._storyDraft,media_content_id:t,media_content_type:e,media:{media_content_id:t,media_content_type:e,metadata:{title:i.name}}};s.title.trim()||(s.title=i.name.replace(/\.[^./\\]+$/,"")),this._storyDraft=s,s.id&&this._scheduleContentSave()}catch(t){this._error=t?.message??this._l("upload_failed")}finally{this._uploading=void 0}}}static{this._COVER_SERVE_SIZE="512x512"}async _downscaleImage(t,e=1024,i=.85){if(!t.type.startsWith("image/")||"image/gif"===t.type)return t;try{const s=await createImageBitmap(t),o=Math.min(1,e/Math.max(s.width,s.height));if(o>=1)return s.close(),t;const a=Math.round(s.width*o),r=Math.round(s.height*o),n=document.createElement("canvas");n.width=a,n.height=r;const c=n.getContext("2d");if(!c)return s.close(),t;c.drawImage(s,0,0,a,r),s.close();const l=await new Promise(t=>n.toBlob(t,"image/jpeg",i));if(!l)return t;const d=`${t.name.replace(/\.[^./\\]+$/,"")}.jpg`;return new File([l],d,{type:"image/jpeg"})}catch{return t}}async _uploadCover(t){if(!this.hass)return null;const e=await this._downscaleImage(t);try{const t=new FormData;t.append("file",e);const i=await this.hass.fetchWithAuth("/api/image/upload",{method:"POST",body:t});if(i.ok){const t=await i.json();if(t.id)return`/api/image/serve/${t.id}/${Mt._COVER_SERVE_SIZE}`}}catch{}return this._uploadToLocal(e)}async _uploadCoverFile(t){const e=t.target,i=e.files?.[0];if(e.value="",i&&this._storyDraft){this._uploading="cover",this._error=void 0;try{const t=await this._uploadCover(i);if(!t)return;this._storyDraft={...this._storyDraft,image:t,cover_media:Dt(t)?{media_content_id:t,media_content_type:"image/*"}:void 0},this._storyDraft.id&&this._scheduleContentSave()}catch(t){this._error=t?.message??this._l("upload_failed")}finally{this._uploading=void 0}}}_renderUploadRow(t,e,i){return W`
      <div class="upload-row">
        <span class="upload-or">${this._l("or")}</span>
        <mwc-button
          outlined
          dense
          .disabled=${void 0!==this._uploading}
          @click=${t=>t.currentTarget.nextElementSibling.click()}
        >
          <ha-icon slot="icon" icon="mdi:tray-arrow-up"></ha-icon>
          ${this._uploading===t?this._l("uploading"):this._l("upload_file")}
        </mwc-button>
        <input
          class="file-input"
          type="file"
          accept=${e}
          @change=${i}
        />
      </div>
    `}render(){return this.hass&&this._config?this._formReady?W`
      ${this._renderSettingsForm(this._basicsSchema())}
      <div class="section">
        <div class="section-header">
          <ha-icon icon="mdi:palette-outline"></ha-icon>
          <span>${this._l("section_appearance")}</span>
        </div>
        ${this._renderSettingsForm(this._appearanceSchema())}
      </div>
      <div class="section">
        <div class="section-header">
          <ha-icon icon="mdi:sort"></ha-icon>
          <span>${this._l("section_sorting")}</span>
        </div>
        ${this._renderSettingsForm(this._sortingSchema())}
      </div>
      <div class="section">
        <div class="section-header">
          <ha-icon icon="mdi:cast-audio"></ha-icon>
          <span>${this._l("section_playback")}</span>
        </div>
        ${this._renderSettingsForm(this._playbackSchema())}
      </div>
      ${this.hass.user?.is_admin?W`${this._renderContent()}${this._renderActions()}`:G}
    `:W`<ha-circular-progress indeterminate></ha-circular-progress>`:W``}_renderContent(){const t=this._library;return W`
      <div class="section content">
        <div class="section-header">
          <ha-icon icon="mdi:bookshelf"></ha-icon>
          <span>${this._l("tab_content")}</span>
        </div>
        <p class="section-hint">${this._l("content_hint")}</p>
        ${this._error?W`<ha-alert alert-type="error">${this._error}</ha-alert>`:G}
        ${t?W`
              ${0!==t.categories.length||this._categoryDraft?G:W`<p class="section-hint empty">
                    ${this._l("no_categories")}
                  </p>`}
              ${t.categories.map(e=>this._renderCategoryBlock(e,t))}
              ${this._categoryDraft&&!this._categoryDraft.id?this._renderCategoryForm():W`
                    <mwc-button
                      outlined
                      class="add-category"
                      @click=${()=>this._startCategory()}
                    >
                      <ha-icon slot="icon" icon="mdi:plus"></ha-icon>
                      ${this._l("add_category")}
                    </mwc-button>
                  `}
            `:W`<p class="section-hint">${this._l("not_configured")}</p>`}
      </div>
    `}_renderCategoryBlock(t,e){const i=e.stories.filter(e=>e.category_id===t.id),s=this._categoryDraft?.id===t.id;return W`
      <div
        class="category-card ${this._dragOverId===t.id?"drag-over":""}"
        @dragover=${e=>this._dragOver("category",t.id,void 0,e)}
        @drop=${e=>this._drop("category",t.id,void 0,e)}
      >
        <div class="category-head">
          ${this._renderDragHandle("category",t.id)}
          <div class="icon-chip">
            <ha-icon icon=${t.icon||"mdi:teddy-bear"}></ha-icon>
          </div>
          <div class="category-text">
            <span class="category-name">${t.name}</span>
            <span class="category-meta"
              >${this._l("stories_count",{count:i.length})}</span
            >
          </div>
          <ha-icon-button
            .label=${this._l("edit")}
            @click=${()=>this._startCategory(t)}
          >
            <ha-icon icon="mdi:pencil-outline"></ha-icon>
          </ha-icon-button>
          <ha-icon-button
            class="danger"
            .label=${this._l("delete")}
            @click=${()=>this._deleteCategory(t)}
          >
            <ha-icon icon="mdi:trash-can-outline"></ha-icon>
          </ha-icon-button>
        </div>
        ${s?this._renderCategoryForm():G}
        <div class="story-list">
          ${i.map(t=>this._renderStoryRow(t,e))}
        </div>
        ${this._storyDraft&&!this._storyDraft.id&&this._storyDraft.category_id===t.id?this._renderStoryForm():W`
              <button
                class="add-story"
                @click=${()=>this._startStory(t.id)}
              >
                <ha-icon icon="mdi:plus"></ha-icon>
                <span>${this._l("add_story")}</span>
              </button>
            `}
      </div>
    `}_renderStoryRow(t,e){const i=this._storyDraft?.id===t.id,s=this._storyThumb(t),o=e.stats[t.id],a=[];return t.duration_min&&a.push(`~${t.duration_min}m`),o?.play_count&&a.push(1===o.play_count?this._l("played_once"):this._l("played_times",{count:o.play_count})),W`
      <div
        class="story-row ${i?"editing":""} ${this._dragOverId===t.id?"drag-over":""}"
        @dragover=${e=>this._dragOver("story",t.id,t.category_id,e)}
        @drop=${e=>this._drop("story",t.id,t.category_id,e)}
      >
        ${this._renderDragHandle("story",t.id,t.category_id)}
        <span
          class="story-thumb"
          style=${s?`background-image:url("${s}")`:""}
        >
          ${s?G:W`<ha-icon icon="mdi:book-open-variant"></ha-icon>`}
        </span>
        <div class="story-text">
          <span class="story-title">${t.title}</span>
          ${a.length?W`<span class="story-meta">${a.join(" · ")}</span>`:G}
        </div>
        <ha-icon-button
          .label=${this._l("edit")}
          @click=${()=>this._startStory(t.category_id,t)}
        >
          <ha-icon icon="mdi:pencil-outline"></ha-icon>
        </ha-icon-button>
        <ha-icon-button
          class="danger"
          .label=${this._l("delete")}
          @click=${()=>this._deleteStory(t)}
        >
          <ha-icon icon="mdi:trash-can-outline"></ha-icon>
        </ha-icon-button>
      </div>
      ${i?this._renderStoryForm():G}
    `}_renderCategoryForm(){const t=this._categoryDraft;return W`
      <div class="form-panel">
        <div class="form-title">
          ${this._l(t.id?"edit_category":"new_category")}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${t}
          .schema=${[{name:"",type:"grid",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]}]}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._categoryFormChanged}
        ></ha-form>
        <div class="form-actions">
          ${t.id?W`<mwc-button raised @click=${this._doneCategory}>
                ${this._l("done")}
              </mwc-button>`:W`
                <mwc-button @click=${()=>this._categoryDraft=null}>
                  ${this._l("cancel")}
                </mwc-button>
                <mwc-button
                  raised
                  .disabled=${!t.name.trim()}
                  @click=${this._saveCategory}
                >
                  ${this._l("save")}
                </mwc-button>
              `}
        </div>
      </div>
    `}_renderStoryForm(){const t=this._storyDraft,e=[{name:"title",selector:{text:{}}},{name:"",type:"grid",schema:[{name:"category_id",selector:{select:{mode:"dropdown",options:(this._library?.categories??[]).map(t=>({value:t.id,label:t.name}))}}},{name:"duration_min",selector:{number:{min:1,max:600,mode:"box"}}}]}],i={title:this._l("title"),category_id:this._l("category"),duration_min:this._l("duration"),media:this._l("media"),media_content_id:this._l("media_content_id"),media_content_type:this._l("media_content_type"),image:this._l("image_url")},s={duration_min:this._l("duration_help"),media_content_id:this._l("media_content_id_help"),image:this._l("image_url_help")},o=t=>i[t.name]??t.name,a=t=>s[t.name],r=this._mediaDisplayName(t),n=this._coverDisplayName(t);return W`
      <div class="form-panel">
        <div class="form-title">
          ${this._l(t.id?"edit_story":"new_story")}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${t}
          .schema=${e}
          .computeLabel=${o}
          .computeHelper=${a}
          @value-changed=${this._storyFormChanged}
        ></ha-form>

        <div class="field-group">
          <div class="field-label">
            <ha-icon icon="mdi:music-note"></ha-icon>
            <span>${this._l("media")}</span>
          </div>
          <div class="field-help">${this._l("media_help")}</div>
          <ha-form
            .hass=${this.hass}
            .data=${t}
            .schema=${[{name:"media",selector:{media:{accept:["audio/*"]}}}]}
            .computeLabel=${o}
            @value-changed=${this._storyFormChanged}
          ></ha-form>
          ${this._renderUploadRow("media","audio/*",this._uploadMediaFile)}
          <div class="media-status ${t.media_content_id?"ok":""}">
            <ha-icon
              icon=${t.media_content_id?"mdi:check-circle":"mdi:alert-circle-outline"}
            ></ha-icon>
            <span
              >${t.media_content_id?`${this._l("media_selected")}: ${r}`:this._l("media_none")}</span
            >
          </div>
        </div>

        <div class="field-group">
          <div class="field-label">
            <ha-icon icon="mdi:image-outline"></ha-icon>
            <span>${this._l("cover")}</span>
          </div>
          <div class="field-help">${this._l("cover_help")}</div>
          <ha-form
            .hass=${this.hass}
            .data=${t}
            .schema=${[{name:"cover_media",selector:{media:{accept:["image/*"]}}}]}
            .computeLabel=${this._noLabel}
            @value-changed=${this._storyFormChanged}
          ></ha-form>
          ${this._renderUploadRow("cover","image/*",this._uploadCoverFile)}
          <div class="media-status ${t.image?"ok":""}">
            <ha-icon
              icon=${t.image?"mdi:check-circle":"mdi:image-off-outline"}
            ></ha-icon>
            <span
              >${t.image?`${this._l("cover_selected")}: ${n}`:this._l("cover_none")}</span
            >
          </div>
        </div>

        <button
          class="advanced-toggle"
          @click=${()=>this._storyAdvanced=!this._storyAdvanced}
        >
          <ha-icon
            icon=${this._storyAdvanced?"mdi:chevron-down":"mdi:chevron-right"}
          ></ha-icon>
          ${this._l("advanced")}
        </button>
        ${this._storyAdvanced?W`
              <div class="advanced-body">
                <ha-form
                  .hass=${this.hass}
                  .data=${t}
                  .schema=${[{name:"media_content_id",selector:{text:{}}},{name:"media_content_type",selector:{text:{}}},{name:"image",selector:{text:{}}}]}
                  .computeLabel=${o}
                  .computeHelper=${a}
                  @value-changed=${this._storyFormChanged}
                ></ha-form>
                ${t.id?W`
                      <div class="story-id-row">
                        <span
                          >${this._l("story_id_hint")}:
                          <code>${t.id}</code></span
                        >
                      </div>
                      <div class="reset-stats-row">
                        <span class="reset-count">
                          <ha-icon icon="mdi:chart-line-variant"></ha-icon>
                          ${this._playCountText(t.id)}
                        </span>
                        <mwc-button
                          outlined
                          class="reset-button"
                          @click=${this._resetStoryStats}
                        >
                          <ha-icon slot="icon" icon="mdi:restart"></ha-icon>
                          ${this._l("reset_stats")}
                        </mwc-button>
                      </div>
                    `:G}
              </div>
            `:G}

        <div class="form-actions">
          ${t.id?W`<mwc-button raised @click=${this._doneStory}>
                ${this._l("done")}
              </mwc-button>`:W`
                <mwc-button @click=${()=>this._storyDraft=null}>
                  ${this._l("cancel")}
                </mwc-button>
                <mwc-button
                  raised
                  .disabled=${!t.title.trim()||!t.media_content_id.trim()}
                  @click=${this._saveStory}
                >
                  ${this._l("save")}
                </mwc-button>
              `}
        </div>
      </div>
    `}static{this.styles=r`
    :host {
      display: block;
    }
    .section {
      margin-top: 24px;
    }
    .section-header {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 1rem;
      font-weight: 500;
      color: var(--primary-text-color);
      border-bottom: 1px solid var(--divider-color);
      padding-bottom: 8px;
      margin-bottom: 12px;
    }
    .section-header ha-icon {
      color: var(--primary-color);
      --mdc-icon-size: 20px;
    }
    .section-hint {
      color: var(--secondary-text-color);
      font-size: 0.85rem;
      line-height: 1.4;
      margin: 0 0 12px;
    }
    .section-hint.empty {
      padding: 12px;
      background: var(--secondary-background-color);
      border-radius: 8px;
    }
    ha-form {
      display: block;
    }
    ha-alert {
      display: block;
      margin-bottom: 12px;
    }
    /* --- category cards --- */
    .category-card {
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      padding: 12px;
      margin-bottom: 12px;
      background: var(--card-background-color);
    }
    .category-head {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .icon-chip {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(var(--rgb-primary-color, 33, 150, 243), 0.12);
      color: var(--primary-color);
      flex-shrink: 0;
    }
    .icon-chip ha-icon {
      --mdc-icon-size: 22px;
    }
    .category-text {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }
    .category-name {
      font-weight: 500;
      font-size: 0.95rem;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .category-meta {
      font-size: 0.78rem;
      color: var(--secondary-text-color);
    }
    /* --- story rows --- */
    .story-list {
      margin-top: 4px;
    }
    .story-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 6px 4px;
      border-radius: 8px;
      transition: background 0.15s ease;
    }
    .story-row:hover {
      background: var(--secondary-background-color);
    }
    .story-row.editing {
      background: var(--secondary-background-color);
    }
    /* --- drag & drop --- */
    .drag-handle {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      cursor: grab;
      color: var(--secondary-text-color);
      border-radius: 6px;
      touch-action: none;
    }
    .drag-handle:hover {
      color: var(--primary-text-color);
      background: var(--divider-color);
    }
    .drag-handle:active {
      cursor: grabbing;
    }
    .drag-handle ha-icon {
      --mdc-icon-size: 20px;
    }
    .category-card.drag-over,
    .story-row.drag-over {
      outline: 2px dashed var(--primary-color);
      outline-offset: -2px;
    }
    .story-thumb {
      width: 56px;
      height: 40px;
      border-radius: 8px;
      background-color: var(--secondary-background-color);
      background-size: cover;
      background-position: center;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      border: 1px solid var(--divider-color);
    }
    .story-thumb ha-icon {
      --mdc-icon-size: 20px;
    }
    .story-text {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }
    .story-title {
      font-size: 0.9rem;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .story-meta {
      font-size: 0.75rem;
      color: var(--secondary-text-color);
    }
    /* --- buttons --- */
    ha-icon-button {
      --mdc-icon-button-size: 36px;
      --mdc-icon-size: 18px;
      color: var(--secondary-text-color);
      flex-shrink: 0;
    }
    ha-icon-button.danger:hover {
      color: var(--error-color);
    }
    .add-story {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      width: 100%;
      margin-top: 8px;
      padding: 8px;
      border: 1px dashed var(--divider-color);
      border-radius: 8px;
      background: none;
      color: var(--primary-color);
      font: inherit;
      font-size: 0.85rem;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.15s ease;
    }
    .add-story:hover {
      background: rgba(var(--rgb-primary-color, 33, 150, 243), 0.08);
    }
    .add-story ha-icon {
      --mdc-icon-size: 18px;
    }
    .add-category {
      width: 100%;
      --mdc-shape-small: 8px;
    }
    /* --- form panels --- */
    .form-panel {
      background: var(--secondary-background-color);
      border-radius: 12px;
      padding: 16px;
      margin: 12px 0;
    }
    .form-title {
      font-weight: 500;
      font-size: 0.95rem;
      color: var(--primary-text-color);
      margin-bottom: 12px;
    }
    .field-group {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color);
    }
    .field-label {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--primary-text-color);
      margin-bottom: 2px;
    }
    .field-label ha-icon {
      --mdc-icon-size: 16px;
      color: var(--secondary-text-color);
    }
    .field-help {
      font-size: 0.78rem;
      color: var(--secondary-text-color);
      line-height: 1.35;
      margin-bottom: 8px;
    }
    .media-status {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 8px;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
    }
    .media-status.ok {
      color: var(--success-color, #4caf50);
    }
    .media-status ha-icon {
      --mdc-icon-size: 16px;
    }
    .upload-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
    }
    .upload-or {
      font-size: 0.78rem;
      color: var(--secondary-text-color);
    }
    .file-input {
      display: none;
    }
    .advanced-toggle {
      display: flex;
      align-items: center;
      gap: 2px;
      width: 100%;
      margin-top: 16px;
      border: none;
      border-top: 1px solid var(--divider-color);
      background: none;
      padding: 12px 0 4px;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 0.82rem;
      cursor: pointer;
    }
    .advanced-toggle ha-icon {
      --mdc-icon-size: 18px;
    }
    .advanced-body {
      margin-top: 8px;
    }
    .story-id-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 8px;
      font-size: 0.78rem;
      color: var(--secondary-text-color);
    }
    .reset-stats-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid var(--divider-color);
    }
    .reset-count {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
    }
    .reset-count ha-icon {
      --mdc-icon-size: 18px;
    }
    .reset-button {
      flex-shrink: 0;
      --mdc-theme-primary: var(--error-color);
    }
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 16px;
    }
    code {
      font-size: 0.78rem;
      background: var(--card-background-color);
      padding: 1px 5px;
      border-radius: 4px;
    }
  `}};t([_t({attribute:!1})],jt.prototype,"hass",void 0),t([pt()],jt.prototype,"_config",void 0),t([pt()],jt.prototype,"_entries",void 0),t([pt()],jt.prototype,"_library",void 0),t([pt()],jt.prototype,"_covers",void 0),t([pt()],jt.prototype,"_formReady",void 0),t([pt()],jt.prototype,"_categoryDraft",void 0),t([pt()],jt.prototype,"_storyDraft",void 0),t([pt()],jt.prototype,"_storyAdvanced",void 0),t([pt()],jt.prototype,"_actionDraft",void 0),t([pt()],jt.prototype,"_error",void 0),t([pt()],jt.prototype,"_uploading",void 0),t([pt()],jt.prototype,"_dragOverId",void 0),jt=Mt=t([lt("bedtime-stories-card-editor")],jt);const Ht=["manual","alphabetical","play_count","last_played"],Ft=["play_count","last_played"];function Wt(){const t="bedtime-stories-session",e=Math.random().toString(36).slice(2,12);try{const i=window.localStorage.getItem(t);if(i)return i;window.localStorage.setItem(t,e)}catch{}return e}let Bt=class extends nt{constructor(){super(...arguments),this._covers={},this._justPlayed=null,this._playHere=!1,this._localPlayingId=null,this._localPaused=!1,this._localPos=0,this._localDur=0,this._scrubbing=!1,this._scrubValue=0,this._reportedSession=!1,this._onAudioMeta=()=>{const t=this._audioEl?.duration??0;this._localDur=Number.isFinite(t)?t:0},this._onAudioTime=()=>{this._scrubbing||(this._localPos=this._audioEl?.currentTime??0)},this._onAudioPlay=()=>{this._localPaused=!1,this._acquireWakeLock()},this._onAudioPause=()=>{this._localPaused=!0,this._releaseWakeLock()},this._onAudioEnded=()=>{this._localPlayingId=null,this._localPaused=!1,this._localPos=0,this._releaseWakeLock(),this._reportLocalEnd()},this._onAudioError=()=>{this._localPlayingId=null,this._releaseWakeLock(),this._reportLocalEnd(),this._playHere&&this._flashError(Pt(this.hass,"play_failed"))},this._onVisibility=()=>{"visible"===document.visibilityState&&this._localPlayingId&&!this._localPaused&&this._acquireWakeLock()}}static getConfigElement(){return document.createElement("bedtime-stories-card-editor")}static getStubConfig(){return{title:"Bedtime Stories"}}setConfig(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");if(t.layout&&"grid"!==t.layout&&"list"!==t.layout)throw new Error('layout must be "grid" or "list"');if("fixed"===t.player_mode&&!t.media_player)throw new Error('player_mode "fixed" requires a media_player');this._config={...Tt,...t},this._localSort=this._loadLocalSort(),this._playHere=this._loadPlayHere(),this._resubscribe()}getCardSize(){const t=this._library?.stories.length??6;return 2+2*Math.ceil(t/3)}getGridOptions(){return{columns:"full",rows:"auto"}}getLayoutOptions(){return{grid_columns:"full",grid_rows:"auto"}}connectedCallback(){super.connectedCallback(),this._resubscribe(),document.addEventListener("visibilitychange",this._onVisibility)}disconnectedCallback(){super.disconnectedCallback(),this._teardown(),this._stopLocal(),document.removeEventListener("visibilitychange",this._onVisibility),this._stopPositionTimer()}updated(){this.hass&&!this._unsubscribe&&this._resubscribe(),this._syncPositionTimer()}_teardown(){this._unsubscribe?.then(t=>t()).catch(()=>{}),this._unsubscribe=void 0,this._subscribedEntry=void 0}_resubscribe(){if(!this.hass||!this._config||!this.isConnected)return;const t=this._config.entry_id??"";this._unsubscribe&&this._subscribedEntry===t||(this._teardown(),this._subscribedEntry=t,this._unsubscribe=Ct(this.hass,t=>{this._library=t,this._error=void 0,this._resolveCovers(t)},this._config.entry_id),this._unsubscribe.catch(t=>{this._unsubscribe=void 0,this._error=t?.message??"unknown error"}))}_sortStorageKey(){return`bedtime-stories-sort:${this._config?.entry_id??"default"}`}_loadLocalSort(){if(this._config?.show_sort_selector)try{const t=window.localStorage.getItem(this._sortStorageKey());return t?JSON.parse(t):void 0}catch{return}}_deviceStorageKey(){return`bedtime-stories-here:${this._config?.entry_id??"default"}`}_loadPlayHere(){try{return"1"===window.localStorage.getItem(this._deviceStorageKey())}catch{return!1}}_togglePlayHere(){this._playHere=!this._playHere;try{window.localStorage.setItem(this._deviceStorageKey(),this._playHere?"1":"0")}catch{}this._playHere||this._stopLocal()}_stopLocal(){this._audioEl?.pause(),this._localPlayingId=null,this._localPaused=!1,this._localPos=0,this._localDur=0,this._releaseWakeLock(),this._reportLocalEnd()}_reportLocalEnd(){var t,e,i;this._reportedSession&&this.hass&&(this._reportedSession=!1,(t=this.hass,e=Wt(),i=this._config?.entry_id,t.callWS($t({type:`${wt}/playback/end`,session_id:e},i))).catch(()=>{}))}async _acquireWakeLock(){if(!1===this._config?.keep_awake)return;const t=navigator;if(t.wakeLock&&!this._wakeLock)try{const e=await t.wakeLock.request("screen");this._wakeLock=e,e.addEventListener("release",()=>{this._wakeLock===e&&(this._wakeLock=void 0)})}catch{}}_releaseWakeLock(){this._wakeLock?.release().catch(()=>{}),this._wakeLock=void 0}_syncPositionTimer(){const t=this._activePlayback(),e=!!t&&!t.local&&t.playing&&!1!==this._config?.show_now_playing&&!this._scrubbing;e&&void 0===this._positionTimer?this._positionTimer=window.setInterval(()=>this.requestUpdate(),1e3):e||this._stopPositionTimer()}_stopPositionTimer(){void 0!==this._positionTimer&&(window.clearInterval(this._positionTimer),this._positionTimer=void 0)}_activeSort(){return this._config?.show_sort_selector&&this._localSort?this._localSort:{sort:this._config?.sort??"manual",direction:this._config?.sort_direction??"asc"}}_pickSort(t){const e=this._activeSort(),i=e.sort===t?{sort:t,direction:"asc"===e.direction?"desc":"asc"}:{sort:t,direction:Ft.includes(t)?"desc":"asc"};this._localSort=i;try{window.localStorage.setItem(this._sortStorageKey(),JSON.stringify(i))}catch{}}_sortedStories(t){const e=this._library;if(!e)return[];const{sort:i,direction:s}=this._activeSort(),o=e.stories.filter(e=>e.category_id===t.id),a=t=>e.stats[t];return o.sort((t,e)=>{let o=0;switch(i){case"alphabetical":o=t.title.localeCompare(e.title,void 0,{sensitivity:"base"});break;case"play_count":o=(a(t.id)?.play_count??0)-(a(e.id)?.play_count??0);break;case"last_played":o=(Date.parse(a(t.id)?.last_played??"")||0)-(Date.parse(a(e.id)?.last_played??"")||0);break;default:o=t.order-e.order}return 0===o&&(o=t.title.localeCompare(e.title,void 0,{sensitivity:"base"})),"desc"===s?-o:o}),o}_targetPlayer(){if("fixed"===this._config?.player_mode&&this._config.media_player)return this._config.media_player;const t=this._library;if(t?.select_entity&&this.hass?.states[t.select_entity]){const e=this.hass.states[t.select_entity].state;if(e&&"unknown"!==e&&"unavailable"!==e)return e}return t?.current_player??void 0}_playerName(t){if(!t)return;const e=this._library?.players.find(e=>e.entity_id===t);if(e)return e.name;const i=this.hass?.states[t];return i?.attributes.friendly_name??t}_cyclePlayer(){const t=this._library;if(!this.hass||!t?.select_entity||t.players.length<2)return;const e=this._targetPlayer(),i=t.players.findIndex(t=>t.entity_id===e),s=t.players[(i+1)%t.players.length];this.hass.callService("select","select_option",{entity_id:t.select_entity,option:s.entity_id})}_activePlayback(){const t=this._library;if(!t||!this.hass)return null;if(this._playHere){if(!this._localPlayingId)return null;const e=t.stories.find(t=>t.id===this._localPlayingId);if(!e)return null;const i=Number.isFinite(this._localDur)?this._localDur:0;return{story:e,local:!0,playing:!this._localPaused,position:this._localPos,duration:i>0?i:0,canSeek:i>0,canPause:!0}}const e=this._targetPlayer(),i=e?this.hass.states[e]:void 0;if(!i||"playing"!==i.state&&"paused"!==i.state)return null;const s=i.attributes.media_title;if(!s)return null;const o=t.stories.find(t=>t.title===s);if(!o)return null;const a=Number(i.attributes.media_duration)||0;let r=Number(i.attributes.media_position)||0;const n=i.attributes.media_position_updated_at;"playing"===i.state&&n&&(r+=(Date.now()-Date.parse(n))/1e3),a>0&&(r=Math.min(r,a));const c=Number(i.attributes.supported_features)||0;return{story:o,local:!1,playing:"playing"===i.state,position:Math.max(0,r),duration:a,canSeek:!!(2&c)&&a>0,canPause:!!(1&c)||!!(16384&c)}}_togglePlayPause(t){if(t.local){const t=this._audioEl;if(!t)return;return void(t.paused?t.play().catch(()=>{}):t.pause())}const e=this._targetPlayer();e&&this.hass&&this.hass.callService("media_player",t.playing?"media_pause":"media_play",{entity_id:e})}_onScrub(t){this._scrubbing=!0,this._scrubValue=Number(t.target.value)}_onSeek(t,e){const i=Number(t.target.value);if(this._scrubbing=!1,e.local)return this._audioEl&&(this._audioEl.currentTime=i),void(this._localPos=i);const s=this._targetPlayer();s&&this.hass&&this.hass.callService("media_player","media_seek",{entity_id:s,seek_position:i})}_fmtTime(t){const e=Number.isFinite(t)&&t>0?Math.floor(t):0;return`${Math.floor(e/60)}:${(e%60).toString().padStart(2,"0")}`}_flashError(t){this._error=t,window.setTimeout(()=>{this._error=void 0},4e3)}async _play(t){if(this.hass)if(this._playHere)await this._playLocal(t);else{this._justPlayed=t.id,window.setTimeout(()=>{this._justPlayed===t.id&&(this._justPlayed=null)},1600);try{await(e=this.hass,i=t.id,s="fixed"===this._config?.player_mode?this._config.media_player:void 0,o=this._config?.entry_id,e.callWS($t({type:`${wt}/play`,story_id:i,...s?{media_player:s}:{}},o)))}catch(t){this._justPlayed=null,this._flashError(t?.message??"play failed")}var e,i,s,o}}_shownStories(){const t=this._library;if(!t)return[];const e=new Set(this._visibleCategories().map(t=>t.id));return t.stories.filter(t=>e.has(t.category_id))}_playRandom(){const t=this._shownStories();if(0===t.length)return;const e=this._activePlayback()?.story.id??this._justPlayed,i=t.length>1?t.filter(t=>t.id!==e):t;this._play(i[Math.floor(Math.random()*i.length)])}async _resolveMediaUrl(t){if(!this.hass)return null;if(!Dt(t))return t;try{const{url:e}=await xt(this.hass,t);return e}catch{return null}}async _playLocal(t){const e=this._audioEl;if(!e||!this.hass)return;if(this._localPlayingId===t.id&&!e.paused)return void this._stopLocal();this._justPlayed=t.id,window.setTimeout(()=>{this._justPlayed===t.id&&(this._justPlayed=null)},1600);const i=await this._resolveMediaUrl(t.media_content_id);if(!i)return this._justPlayed=null,void this._flashError(Pt(this.hass,"play_failed"));try{this._localPos=0,this._localDur=0,this._localPaused=!1,e.src=i,await e.play(),this._localPlayingId=t.id,this._reportedSession=!0,(s=this.hass,o=t.id,a=Pt(this.hass,"this_device"),r=Wt(),n=Number.isFinite(e.duration)?e.duration:void 0,c=this._config?.entry_id,s.callWS($t({type:`${wt}/play`,story_id:o,record_only:!0,source:a,session_id:r,...n?{duration:n}:{}},c))).catch(()=>{})}catch{this._justPlayed=null,this._localPlayingId=null,this._reportLocalEnd()}var s,o,a,r,n,c}_visibleCategories(){const t=this._library;if(!t)return[];const e=this._config?.categories??[];return t.categories.filter(t=>0===e.length||e.includes(t.id))}async _resolveCovers(t){if(!this.hass)return;const e={};await Promise.all(t.stories.map(async t=>{if(!Dt(t.image))return;const i=await Lt(this.hass,t.image);i&&i!==this._covers[t.id]&&(e[t.id]=i)})),Object.keys(e).length&&(this._covers={...this._covers,...e})}_coverUrl(t){return t.image?Dt(t.image)?this._covers[t.id]??null:t.image:null}_statsLine(t){const e=this._library?.stats[t.id];if(!e||0===e.play_count)return Pt(this.hass,"played_never");const i=1===e.play_count?Pt(this.hass,"played_once"):Pt(this.hass,"played_times",{count:e.play_count});return e.last_played?`${i} · ${function(t,e){const i=t?.locale?.language??t?.language??"en",s=new Date(e).getTime();if(Number.isNaN(s))return e;const o=Math.round((s-Date.now())/1e3),a=new Intl.RelativeTimeFormat(i,{numeric:"auto"}),r=[["year",31536e3],["month",2592e3],["week",604800],["day",86400],["hour",3600],["minute",60]];for(const[t,e]of r)if(Math.abs(o)>=e)return a.format(Math.round(o/e),t);return a.format(0,"minute")}(this.hass,e.last_played)}`:i}render(){const t=this._config;if(!t)return W``;if(this._error&&!this._library)return W`<ha-card
        ><div class="empty">${Pt(this.hass,"not_configured")}</div>
      </ha-card>`;const e=this._visibleCategories(),i="list"===t.layout&&"compact"===t.density,s=this._activePlayback(),o=s?.story.id??null,a=s?.playing?s.story.id:null,r=this._targetPlayer(),n=!1!==t.show_player&&"fixed"!==t.player_mode&&(this._library?.players.length??0)>0;return W`
      <ha-card class=${gt({compact:i})}>
        <div class="header">
          ${t.title?W`<h1>${t.title}</h1>`:G}
          <div class="header-chips">
            ${!1!==t.show_device_toggle?W`<button
                  class=${gt({"player-chip":!0,"device-chip":!0,active:this._playHere})}
                  title=${Pt(this.hass,"this_device")}
                  @click=${this._togglePlayHere}
                >
                  <ha-icon icon="mdi:cellphone-play"></ha-icon>
                  <span>${Pt(this.hass,"this_device")}</span>
                </button>`:G}
            ${n&&!this._playHere?W`<button
                  class="player-chip"
                  title=${this._library?.select_entity??""}
                  @click=${this._cyclePlayer}
                >
                  <ha-icon icon="mdi:cast-audio"></ha-icon>
                  <span
                    >${this._playerName(r)??Pt(this.hass,"no_player")}</span
                  >
                </button>`:G}
          </div>
        </div>
        ${t.show_sort_selector?this._renderSortChips():G}
        ${!1!==t.show_now_playing&&s?this._renderNowPlaying(s):G}
        ${this._error?W`<div class="error">${this._error}</div>`:G}
        ${!1!==t.show_random&&this._shownStories().length>0?this._renderRandom():G}
        ${0===e.length?W`<div class="empty">
              <ha-icon icon="mdi:sleep"></ha-icon>
              ${Pt(this.hass,"empty")}
            </div>`:e.map(t=>this._renderCategory(t,o,a))}
        <audio
          @loadedmetadata=${this._onAudioMeta}
          @timeupdate=${this._onAudioTime}
          @play=${this._onAudioPlay}
          @pause=${this._onAudioPause}
          @ended=${this._onAudioEnded}
          @error=${this._onAudioError}
        ></audio>
      </ha-card>
    `}_renderSortChips(){const t=this._activeSort();return W`
      <div class="sort-chips">
        ${Ht.map(e=>W`
            <button
              class=${gt({chip:!0,active:t.sort===e})}
              @click=${()=>this._pickSort(e)}
            >
              ${Pt(this.hass,`sort_${e}`)}
              ${t.sort===e?W`<ha-icon
                    icon=${"asc"===t.direction?"mdi:arrow-up-thin":"mdi:arrow-down-thin"}
                  ></ha-icon>`:G}
            </button>
          `)}
      </div>
    `}_renderRandom(){const t=this._config?.random_label?.trim()||Pt(this.hass,"random_story");return W`
      <button class="random" title=${t} @click=${this._playRandom}>
        <svg
          class="fairy"
          viewBox="0 0 100 100"
          aria-hidden="true"
          focusable="false"
        >
          <path fill="currentColor" fill-rule="evenodd" d=${"M9.14 40.98C9.14 40.98 10.44 42.41 11.7 42.89C12.96 43.37 14.77 42.9 16.69 43.86C18.6 44.81 21.35 47.48 23.21 48.61C25.07 49.74 26.39 50.52 27.84 50.63C29.29 50.74 30.25 50.1 31.92 49.26C33.58 48.42 37.83 45.6 37.83 45.6C37.83 45.6 37.78 46.99 37.88 47.51C37.98 48.02 37.3 47.61 38.44 48.68C39.59 49.76 43.62 52.05 44.73 53.94C45.84 55.83 44.76 57.95 45.12 60.02C45.49 62.09 46.64 64.98 46.9 66.36C47.16 67.75 46.69 68.35 46.69 68.35C46.69 68.35 47.67 67.77 48.06 67.27C48.45 66.77 49.05 65.36 49.05 65.36C49.05 65.36 51.18 68.01 52.41 69.25C53.63 70.49 55.26 71.92 56.4 72.82C57.53 73.72 58.27 74.18 59.21 74.65C60.14 75.11 60.67 74.47 62.02 75.6C63.36 76.73 64.97 79.2 67.27 81.43C69.58 83.65 73.71 86.58 75.82 88.94C77.94 91.29 78.6 93.71 79.96 95.56C81.31 97.4 83.96 100 83.96 100L84.35 99.82C84.35 99.82 84.06 97.4 83.7 96.37C83.35 95.35 82.56 94.67 82.21 93.65C81.86 92.64 81.89 91 81.62 90.3C81.35 89.6 81.27 89.8 80.6 89.45C79.93 89.1 79.01 89.93 77.61 88.21C76.21 86.49 73.58 81.17 72.21 79.15C70.83 77.12 69.36 76.07 69.36 76.07C69.36 76.07 75.18 77.28 78.24 78.38C81.31 79.48 85.71 81.67 87.76 82.66C89.82 83.65 90.57 84.32 90.57 84.32L90.86 84.04C90.86 84.04 90.76 82.91 90.07 82.14C89.37 81.37 87.65 80.42 86.68 79.45C85.7 78.48 85.37 76.74 84.22 76.34C83.08 75.93 81.98 77.74 79.79 77.01C77.6 76.28 72.94 72.89 71.08 71.96C69.22 71.02 69.77 71.48 68.63 71.4C67.5 71.32 65.16 71.54 64.28 71.48C63.41 71.42 63.73 71.4 63.38 71.03C63.02 70.66 62.8 70.63 62.17 69.27C61.54 67.9 59.62 62.83 59.62 62.83C59.62 62.83 61.74 63.47 62.56 63.54C63.38 63.6 64.53 63.19 64.53 63.19C64.53 63.19 63.48 62.69 63.01 62.31C62.55 61.94 61.73 60.92 61.73 60.92C61.73 60.92 62.75 61.27 63.29 61.3C63.82 61.34 64.45 61.29 64.92 61.14C65.39 60.99 65.8 60.7 66.1 60.39C66.39 60.09 66.71 59.29 66.71 59.29C66.71 59.29 65.7 59.49 65.19 59.42C64.68 59.35 65.17 59.94 63.65 58.88C62.12 57.83 57.69 54.25 56.03 53.1C54.37 51.96 54.69 52.36 53.68 52.02C52.66 51.68 50.76 51.42 49.96 51.06C49.15 50.7 49.12 50.38 48.84 49.86C48.56 49.35 48.39 48.65 48.29 47.96C48.19 47.27 48.24 45.7 48.24 45.7C48.24 45.7 52.83 49.46 55.58 50.87C58.33 52.29 62.71 53.35 64.74 54.2C66.76 55.04 66.72 55.53 67.73 55.96C68.74 56.39 70.81 56.77 70.81 56.77L69.45 55.39C69.45 55.39 70.25 55 70.9 55.01C71.55 55.02 73.35 55.45 73.35 55.45L71.33 54.22L73.26 53.45C73.26 53.45 69.31 54.55 66.28 53.52C63.24 52.48 57.44 48.76 55.04 47.26C52.63 45.75 52.82 45.46 51.86 44.49C50.91 43.52 49.29 41.43 49.29 41.43C49.29 41.43 52.45 39.05 55.94 36.97C59.44 34.88 67.18 30.88 70.27 28.94C73.35 26.99 73.58 26.23 74.46 25.29C75.35 24.36 75.28 24.04 75.57 23.3C75.86 22.56 76.11 22.26 76.18 20.85C76.26 19.45 75.97 16.35 76 14.87C76.02 13.39 75.71 13.96 76.33 11.97C76.95 9.97 79.15 4.73 79.7 2.9C80.25 1.07 79.76 1.48 79.62 1C79.48 0.51 79.39 0.12 78.86 0C78.33 -0.12 77.55 -0.22 76.43 0.25C75.32 0.73 73.75 1.65 72.17 2.86C70.59 4.08 68.82 5.6 66.96 7.52C65.1 9.45 62.61 12.38 61 14.42C59.39 16.46 58.48 17.86 57.28 19.76C56.09 21.67 54.98 23.57 53.84 25.84C52.69 28.11 51.33 31.03 50.39 33.36C49.46 35.7 48.24 39.84 48.24 39.84C48.24 39.84 47.44 38.88 46.48 38.44C45.53 38 43.47 37.82 42.52 37.18C41.58 36.55 40.8 34.63 40.8 34.63C40.8 34.63 42.49 33.94 43.16 34.23C43.82 34.52 44.38 35.97 44.79 36.36C45.2 36.75 45.33 36.6 45.61 36.57C45.88 36.54 46.27 36.28 46.42 36.18C46.57 36.07 46.51 35.91 46.51 35.91C46.51 35.91 45.43 36.12 45.06 35.84C44.69 35.55 44.29 34.18 44.29 34.18C44.29 34.18 45.83 33.83 46.39 33.36C46.94 32.9 47.4 32.12 47.62 31.37C47.84 30.61 47.86 29.75 47.71 28.83C47.55 27.91 46.69 25.84 46.69 25.84C46.69 25.84 48.62 26.62 49.05 27.03C49.48 27.44 49.26 28.29 49.26 28.29L48.12 28.74L49.23 28.93C49.23 28.93 49.92 28.18 49.92 27.74C49.92 27.3 49.23 26.29 49.23 26.29C49.23 26.29 50.55 25.9 51.01 25.48C51.47 25.05 51.85 24.45 51.98 23.75C52.11 23.06 52.1 22.03 51.78 21.31C51.46 20.58 50.44 20.11 50.06 19.4C49.69 18.69 49.9 17.64 49.54 17.04C49.17 16.45 48.53 16.1 47.87 15.84C47.22 15.58 46.35 15.44 45.61 15.48C44.87 15.53 44.01 15.81 43.43 16.12C42.85 16.42 42.47 16.83 42.15 17.32C41.84 17.8 41.58 18.4 41.55 19.04C41.52 19.68 41.98 21.18 41.98 21.18C41.98 21.18 40.6 20.45 39.8 20.3C39 20.14 38.04 20.05 37.17 20.24C36.31 20.43 35.51 21.2 34.64 21.43C33.76 21.66 32.69 21.3 31.92 21.62C31.14 21.95 30.32 22.81 29.97 23.39C29.62 23.97 29.62 24.57 29.81 25.11C30.01 25.66 30.87 26.16 31.15 26.65C31.43 27.15 31.45 27.77 31.5 28.11C31.55 28.44 31.46 28.66 31.46 28.66L30.18 28.2L31.4 29.28L29.8 31.01C29.8 31.01 30.35 31.72 30.42 32C30.48 32.29 30.06 32.17 30.18 32.73C30.3 33.29 30.83 34.84 31.15 35.36C31.47 35.88 31.34 35.8 32.1 35.86C32.86 35.92 34.83 35.43 35.72 35.71C36.62 35.99 36.98 36.88 37.48 37.53C37.97 38.19 38.7 39.62 38.7 39.62C38.7 39.62 34.33 43.54 32.55 44.8C30.77 46.06 29.71 47.09 28.02 47.18C26.33 47.27 23.88 45.94 22.4 45.34C20.92 44.73 20.1 44.21 19.13 43.54C18.17 42.87 17.67 41.9 16.59 41.31C15.52 40.71 12.7 39.96 12.7 39.96C12.7 39.96 12.55 40.33 12.79 40.61C13.03 40.9 14.15 41.66 14.15 41.66L9.14 40.98ZM50.06 41.8C50.06 41.8 52.44 42.76 53.86 43.08C55.27 43.4 56.97 43.62 58.57 43.71C60.17 43.8 62.05 43.76 63.47 43.63C64.89 43.49 65.9 43.3 67.09 42.91C68.29 42.52 69.52 41.99 70.63 41.29C71.74 40.59 72.88 39.67 73.75 38.71C74.62 37.75 75.39 36.51 75.84 35.54C76.29 34.57 76.45 33.59 76.47 32.91C76.49 32.23 76.29 31.8 75.95 31.46C75.61 31.12 75.19 30.95 74.44 30.88C73.69 30.82 72.5 30.89 71.44 31.07C70.39 31.25 69.96 31.23 68.09 31.98C66.22 32.74 63.21 33.97 60.2 35.61C57.2 37.24 50.06 41.8 50.06 41.8ZM52.23 43.79C52.23 43.79 56.89 47.12 59.02 48.34C61.15 49.57 63.36 50.64 65.01 51.15C66.66 51.67 68.03 51.49 68.91 51.43C69.78 51.37 69.97 51.06 70.27 50.8C70.56 50.54 70.68 50.25 70.67 49.86C70.66 49.48 70.46 48.95 70.19 48.5C69.93 48.06 69.82 47.73 69.09 47.21C68.36 46.69 68.63 45.94 65.82 45.37C63.01 44.8 52.23 43.79 52.23 43.79ZM48.02 25.39C48.02 25.39 49.4 25.17 49.96 24.76C50.52 24.35 51.38 22.94 51.38 22.94C51.38 22.94 51.33 23.75 51.16 24.12C51 24.48 50.71 24.87 50.4 25.11C50.09 25.36 49.72 25.54 49.32 25.58C48.93 25.63 48.02 25.39 48.02 25.39ZM44.24 33.36C44.24 33.36 45.42 32.78 45.88 32.33C46.34 31.87 47 30.64 47 30.64C47 30.64 46.61 32.19 46.15 32.64C45.69 33.1 44.24 33.36 44.24 33.36ZM30.4 24.57C30.47 24.23 30.66 23.49 31.01 23.13C31.36 22.77 32.49 22.39 32.49 22.39C32.49 22.39 31.4 23.11 31.08 23.57C30.76 24.04 30.56 25.19 30.56 25.19C30.56 25.19 30.32 24.91 30.4 24.57ZM47.65 16.68C47.65 16.68 48.6 16.92 48.89 17.23C49.18 17.53 49.38 18.5 49.38 18.5L47.65 16.68Z"}></path>
        </svg>
        <span class="random-label">${t}</span>
      </button>
    `}_renderNowPlaying(t){const e=this._coverUrl(t.story),i=t.duration,s=this._scrubbing?this._scrubValue:t.position;return W`
      <div class="now-playing">
        <span
          class="np-cover"
          style=${vt(e?{backgroundImage:`url("${e}")`}:{})}
        >
          ${e?G:W`<ha-icon icon="mdi:book-open-variant"></ha-icon>`}
        </span>
        <div class="np-main">
          <span class="np-title">${t.story.title}</span>
          <div class="np-seek">
            <span class="np-time">${this._fmtTime(s)}</span>
            ${i>0?W`<input
                  class="np-range"
                  type="range"
                  min="0"
                  max=${String(Math.ceil(i))}
                  step="1"
                  .value=${String(Math.floor(s))}
                  ?disabled=${!t.canSeek}
                  aria-label=${Pt(this.hass,"now_playing")}
                  @input=${t=>this._onScrub(t)}
                  @change=${e=>this._onSeek(e,t)}
                />`:W`<span class="np-track"></span>`}
            <span class="np-time"
              >${i>0?this._fmtTime(i):"–:–"}</span
            >
          </div>
        </div>
        <button
          class="np-btn"
          ?disabled=${!t.canPause}
          title=${Pt(this.hass,t.playing?"pause":"resume")}
          @click=${()=>this._togglePlayPause(t)}
        >
          <ha-icon
            icon=${t.playing?"mdi:pause":"mdi:play"}
          ></ha-icon>
        </button>
      </div>
    `}_renderCategory(t,e,i){const s=this._sortedStories(t);if(0===s.length)return W``;const o=this._config,a="list"!==o.layout,r=o.columns??0,n=a&&r>0?{gridTemplateColumns:`repeat(${r}, 1fr)`}:{};return W`
      <div class="category">
        <div class="category-header">
          <ha-icon icon=${t.icon||"mdi:teddy-bear"}></ha-icon>
          <span>${t.name}</span>
        </div>
        <div
          class=${gt({tiles:a,rows:!a})}
          style=${vt(n)}
        >
          ${s.map(t=>a?this._renderTile(t,e,i):this._renderRow(t,e,i))}
        </div>
      </div>
    `}_renderTile(t,e,i){const s=this._config,o=e===t.id,a=i===t.id,r=this._justPlayed===t.id,n=this._coverUrl(t);return W`
      <button
        class=${gt({tile:!0,playing:o})}
        style=${vt(n?{backgroundImage:`url("${n}")`}:{})}
        aria-label=${t.title}
        @click=${()=>this._play(t)}
      >
        ${n?G:W`<ha-icon class="fallback" icon="mdi:book-open-variant"></ha-icon>`}
        ${s.show_duration&&t.duration_min?W`<span class="badge">~${t.duration_min}m</span>`:G}
        ${a?W`<span class="equalizer" aria-hidden="true"
              ><i></i><i></i><i></i
            ></span>`:G}
        ${r?W`<span class="pop" aria-hidden="true">
              <ha-icon icon="mdi:play-circle"></ha-icon>
            </span>`:G}
        <span class="tile-footer">
          ${!1!==s.show_titles?W`<span class="tile-title">${t.title}</span>`:G}
          ${s.show_stats?W`<span class="tile-stats">${this._statsLine(t)}</span>`:G}
        </span>
      </button>
    `}_renderRow(t,e,i){const s=this._config,o=e===t.id,a=i===t.id,r=this._justPlayed===t.id,n=this._coverUrl(t);return W`
      <button
        class=${gt({row:!0,playing:o})}
        aria-label=${t.title}
        @click=${()=>this._play(t)}
      >
        <span
          class="thumb"
          style=${vt(n?{backgroundImage:`url("${n}")`}:{})}
        >
          ${n?G:W`<ha-icon icon="mdi:book-open-variant"></ha-icon>`}
          ${a?W`<span class="equalizer" aria-hidden="true"
                ><i></i><i></i><i></i
              ></span>`:G}
        </span>
        <span class="row-main">
          <span class="row-title">${t.title}</span>
          ${s.show_stats?W`<span class="row-stats">${this._statsLine(t)}</span>`:G}
        </span>
        ${s.show_duration&&t.duration_min?W`<span class="row-duration">~${t.duration_min}m</span>`:G}
        <ha-icon
          class="row-play"
          icon=${r||a?"mdi:volume-high":"mdi:play-circle"}
        ></ha-icon>
      </button>
    `}static{this.styles=r`
    :host {
      /* Kid-friendly rainbow, readable against both light and dark cards. */
      --bs-rainbow: linear-gradient(
        90deg,
        #ff6b6b,
        #ffa63d,
        #ffd93d,
        #6bd968,
        #4fc3f7,
        #9d7bff,
        #ff6bd6,
        #ff6b6b
      );
    }
    ha-card {
      padding: 16px;
      overflow: hidden;
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    h1 {
      margin: 0 0 4px;
      font-size: 1.4rem;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .player-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: 1px solid var(--divider-color);
      border-radius: 999px;
      background: var(--secondary-background-color);
      color: var(--secondary-text-color);
      padding: 4px 12px;
      font: inherit;
      font-size: 0.85rem;
      cursor: pointer;
      transition: background 0.2s ease;
      flex-shrink: 0;
    }
    .player-chip:hover {
      background: var(--divider-color);
    }
    .player-chip ha-icon {
      --mdc-icon-size: 16px;
    }
    .header-chips {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .device-chip.active {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .device-chip.active:hover {
      background: var(--primary-color);
    }
    audio {
      display: none;
    }
    /* --- now playing bar --- */
    .now-playing {
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 12px 0 4px;
      padding: 8px 10px;
      border-radius: 14px;
      background: var(--secondary-background-color);
    }
    .np-cover {
      width: 44px;
      height: 44px;
      flex-shrink: 0;
      border-radius: 10px;
      background-color: var(--card-background-color);
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      overflow: hidden;
    }
    .np-cover ha-icon {
      --mdc-icon-size: 22px;
    }
    .np-main {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
      gap: 4px;
    }
    .np-title {
      color: var(--primary-text-color);
      font-size: 0.95rem;
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .np-seek {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .np-time {
      color: var(--secondary-text-color);
      font-size: 0.72rem;
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
      min-width: 30px;
    }
    .np-time:last-child {
      text-align: right;
    }
    .np-range {
      flex: 1;
      min-width: 0;
      height: 4px;
      margin: 0;
      cursor: pointer;
      accent-color: var(--primary-color);
    }
    .np-range:disabled {
      cursor: default;
      opacity: 0.7;
    }
    .np-track {
      flex: 1;
      min-width: 0;
      height: 4px;
      border-radius: 2px;
      background: var(--divider-color);
    }
    .np-btn {
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border: none;
      border-radius: 50%;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      transition: transform 0.15s ease;
    }
    .np-btn:active {
      transform: scale(0.92);
    }
    .np-btn:disabled {
      background: var(--divider-color);
      color: var(--secondary-text-color);
      cursor: default;
    }
    .np-btn ha-icon {
      --mdc-icon-size: 26px;
    }
    /* --- random story button --- */
    .random {
      position: relative;
      box-sizing: border-box;
      width: 100%;
      display: flex;
      align-items: center;
      gap: 14px;
      margin: 12px 0 4px;
      padding: 10px 18px;
      border: 3px solid transparent;
      border-radius: 18px;
      /* Inner fill in the card colour, rainbow only on the border. */
      background:
        linear-gradient(
            var(--card-background-color),
            var(--card-background-color)
          )
          padding-box,
        var(--bs-rainbow) border-box;
      background-size:
        auto,
        300% 100%;
      animation: rainbow 8s linear infinite;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
      overflow: hidden;
      -webkit-tap-highlight-color: transparent;
      transition:
        transform 0.15s ease,
        box-shadow 0.15s ease;
    }
    /* Barely-there rainbow wash so the inside doesn't look empty. */
    .random::before {
      content: "";
      position: absolute;
      inset: 0;
      background: var(--bs-rainbow);
      background-size: 300% 100%;
      opacity: 0.07;
      /* Own keyframes: a single background layer takes a single position. */
      animation: rainbow-wash 8s linear infinite;
      pointer-events: none;
    }
    .random:active {
      transform: scale(0.98);
    }
    @media (hover: hover) {
      .random:hover {
        box-shadow: 0 4px 18px rgba(0, 0, 0, 0.18);
      }
    }
    @keyframes rainbow {
      to {
        background-position:
          0 0,
          -300% 0;
      }
    }
    @keyframes rainbow-wash {
      to {
        background-position: -300% 0;
      }
    }
    /* The artwork faces left — mirror her so she looks at the label. */
    .fairy {
      position: relative;
      width: 50px;
      height: 50px;
      flex-shrink: 0;
      transform: scaleX(-1);
    }
    .random-label {
      position: relative;
      font-size: 1.15rem;
      font-weight: 600;
    }
    @media (prefers-reduced-motion: reduce) {
      .random,
      .random::before {
        animation: none;
      }
    }
    .sort-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 8px 0 4px;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      border: 1px solid var(--divider-color);
      border-radius: 999px;
      background: transparent;
      color: var(--secondary-text-color);
      padding: 4px 12px;
      font: inherit;
      font-size: 0.8rem;
      cursor: pointer;
    }
    .chip.active {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .chip ha-icon {
      --mdc-icon-size: 14px;
    }
    .error {
      color: var(--error-color);
      font-size: 0.85rem;
      margin: 8px 0;
    }
    .empty {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--secondary-text-color);
      padding: 24px 8px;
      justify-content: center;
      text-align: center;
    }
    .category {
      margin-top: 16px;
    }
    .category-header {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--secondary-text-color);
      font-size: 1.05rem;
      margin-bottom: 10px;
    }
    .category-header ha-icon {
      --mdc-icon-size: 20px;
    }
    /* --- grid tiles --- */
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: 12px;
    }
    .tile {
      position: relative;
      aspect-ratio: 16 / 10;
      border: none;
      border-radius: 16px;
      background-color: var(--secondary-background-color);
      background-size: cover;
      background-position: center;
      cursor: pointer;
      overflow: hidden;
      padding: 0;
      display: flex;
      align-items: flex-end;
      transition:
        transform 0.15s ease,
        box-shadow 0.15s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .tile:active {
      transform: scale(0.95);
    }
    @media (hover: hover) {
      .tile:hover {
        transform: scale(1.02);
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
      }
    }
    .tile.playing {
      outline: 3px solid var(--primary-color);
      outline-offset: -3px;
    }
    .tile .fallback {
      position: absolute;
      inset: 0;
      margin: auto;
      color: var(--secondary-text-color);
      --mdc-icon-size: 42px;
    }
    .badge {
      position: absolute;
      top: 8px;
      right: 8px;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      border-radius: 999px;
      padding: 2px 8px;
      font-size: 0.75rem;
    }
    .tile-footer {
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      padding: 20px 10px 8px;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
      text-align: left;
    }
    .tile-title {
      color: #fff;
      font-size: 1rem;
      font-weight: 500;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
    .tile-stats,
    .row-stats {
      color: rgba(255, 255, 255, 0.85);
      font-size: 0.72rem;
      margin-top: 2px;
    }
    .row-stats {
      color: var(--secondary-text-color);
    }
    /* --- list rows --- */
    .rows {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .compact .rows {
      gap: 4px;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 12px;
      border: none;
      border-radius: 14px;
      background: var(--secondary-background-color);
      cursor: pointer;
      padding: 8px;
      font: inherit;
      text-align: left;
      transition: transform 0.15s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .compact .row {
      padding: 4px 8px;
      border-radius: 10px;
    }
    .row:active {
      transform: scale(0.98);
    }
    .row.playing {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .thumb {
      position: relative;
      width: 64px;
      height: 48px;
      flex-shrink: 0;
      border-radius: 10px;
      background-color: var(--card-background-color);
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      overflow: hidden;
    }
    .compact .thumb {
      width: 48px;
      height: 36px;
      border-radius: 8px;
    }
    .row-main {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }
    .row-title {
      color: var(--primary-text-color);
      font-size: 1rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .compact .row-title {
      font-size: 0.9rem;
    }
    .row-duration {
      color: var(--secondary-text-color);
      font-size: 0.8rem;
      flex-shrink: 0;
    }
    .row-play {
      color: var(--primary-color);
      --mdc-icon-size: 28px;
      flex-shrink: 0;
    }
    /* --- playing equalizer --- */
    .equalizer {
      position: absolute;
      top: 8px;
      left: 8px;
      display: flex;
      align-items: flex-end;
      gap: 2px;
      height: 14px;
      background: rgba(0, 0, 0, 0.55);
      border-radius: 6px;
      padding: 3px 5px;
      box-sizing: content-box;
    }
    .equalizer i {
      width: 3px;
      background: #fff;
      border-radius: 1px;
      animation: eq 0.9s ease-in-out infinite;
    }
    .equalizer i:nth-child(2) {
      animation-delay: 0.25s;
    }
    .equalizer i:nth-child(3) {
      animation-delay: 0.5s;
    }
    @keyframes eq {
      0%,
      100% {
        height: 4px;
      }
      50% {
        height: 14px;
      }
    }
    /* --- tap feedback --- */
    .pop {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.3);
      color: #fff;
      animation: pop 1.6s ease forwards;
      pointer-events: none;
    }
    .pop ha-icon {
      --mdc-icon-size: 56px;
    }
    @keyframes pop {
      0% {
        opacity: 0;
        transform: scale(0.6);
      }
      15% {
        opacity: 1;
        transform: scale(1.15);
      }
      30% {
        transform: scale(1);
      }
      80% {
        opacity: 1;
      }
      100% {
        opacity: 0;
      }
    }
  `}};t([_t({attribute:!1})],Bt.prototype,"hass",void 0),t([pt()],Bt.prototype,"_config",void 0),t([pt()],Bt.prototype,"_library",void 0),t([pt()],Bt.prototype,"_covers",void 0),t([pt()],Bt.prototype,"_error",void 0),t([pt()],Bt.prototype,"_justPlayed",void 0),t([pt()],Bt.prototype,"_localSort",void 0),t([pt()],Bt.prototype,"_playHere",void 0),t([pt()],Bt.prototype,"_localPlayingId",void 0),t([pt()],Bt.prototype,"_localPaused",void 0),t([pt()],Bt.prototype,"_localPos",void 0),t([pt()],Bt.prototype,"_localDur",void 0),t([pt()],Bt.prototype,"_scrubbing",void 0),t([pt()],Bt.prototype,"_scrubValue",void 0),t([function(t){return(e,i,s)=>((t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,i),i))(e,i,{get(){return(e=>e.renderRoot?.querySelector(t)??null)(this)}})}("audio")],Bt.prototype,"_audioEl",void 0),Bt=t([lt("bedtime-stories-card")],Bt),window.customCards=window.customCards??[],window.customCards.push({type:"bedtime-stories-card",name:"Bedtime Stories Card",description:"Kid-friendly story tiles with categories, play statistics and a switchable playback target.",preview:!0,documentationURL:"https://github.com/florianbaethge/bedtime_stories"}),console.info("%c BEDTIME-STORIES-CARD %c 0.8.0 ","color: #fff; background: #5c6bc0; font-weight: 700;","color: #5c6bc0; background: #fff; font-weight: 700;");export{Bt as BedtimeStoriesCard};
//# sourceMappingURL=bedtime-stories-card.js.map
