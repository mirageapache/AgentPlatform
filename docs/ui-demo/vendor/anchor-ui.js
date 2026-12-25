(()=>{var ca=Object.defineProperty;var u=(t,e,i)=>()=>{if(i)throw i[0];try{return t&&(e=t(t=0)),e}catch(o){throw i=[o],o}};var da=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(i){throw e=0,i}},pa=(t,e)=>{for(var i in e)ca(t,i,{get:e[i],enumerable:!0})};var Ye,Xe,qi,Jo,ye,Je,w,Qe,Wi,Ki=u(()=>{Ye=globalThis,Xe=Ye.ShadowRoot&&(Ye.ShadyCSS===void 0||Ye.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,qi=Symbol(),Jo=new WeakMap,ye=class{constructor(e,i,o){if(this._$cssResult$=!0,o!==qi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=i}get styleSheet(){let e=this.o,i=this.t;if(Xe&&e===void 0){let o=i!==void 0&&i.length===1;o&&(e=Jo.get(i)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&Jo.set(i,e))}return e}toString(){return this.cssText}},Je=t=>new ye(typeof t=="string"?t:t+"",void 0,qi),w=(t,...e)=>{let i=t.length===1?t[0]:e.reduce((o,r,s)=>o+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[s+1],t[0]);return new ye(i,t,qi)},Qe=(t,e)=>{if(Xe)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(let i of e){let o=document.createElement("style"),r=Ye.litNonce;r!==void 0&&o.setAttribute("nonce",r),o.textContent=i.cssText,t.appendChild(o)}},Wi=Xe?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(let o of e.cssRules)i+=o.cssText;return Je(i)})(t):t});var ha,ua,ma,fa,ga,ba,Ze,Qo,va,ya,xe,we,ti,Zo,At,_e=u(()=>{Ki();Ki();({is:ha,defineProperty:ua,getOwnPropertyDescriptor:ma,getOwnPropertyNames:fa,getOwnPropertySymbols:ga,getPrototypeOf:ba}=Object),Ze=globalThis,Qo=Ze.trustedTypes,va=Qo?Qo.emptyScript:"",ya=Ze.reactiveElementPolyfillSupport,xe=(t,e)=>t,we={toAttribute(t,e){switch(e){case Boolean:t=t?va:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},ti=(t,e)=>!ha(t,e),Zo={attribute:!0,type:String,converter:we,reflect:!1,useDefault:!1,hasChanged:ti};Symbol.metadata??=Symbol("metadata"),Ze.litPropertyMetadata??=new WeakMap;At=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,i=Zo){if(i.state&&(i.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((i=Object.create(i)).wrapped=!0),this.elementProperties.set(e,i),!i.noAccessor){let o=Symbol(),r=this.getPropertyDescriptor(e,o,i);r!==void 0&&ua(this.prototype,e,r)}}static getPropertyDescriptor(e,i,o){let{get:r,set:s}=ma(this.prototype,e)??{get(){return this[i]},set(n){this[i]=n}};return{get:r,set(n){let c=r?.call(this);s?.call(this,n),this.requestUpdate(e,c,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Zo}static _$Ei(){if(this.hasOwnProperty(xe("elementProperties")))return;let e=ba(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(xe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(xe("properties"))){let i=this.properties,o=[...fa(i),...ga(i)];for(let r of o)this.createProperty(r,i[r])}let e=this[Symbol.metadata];if(e!==null){let i=litPropertyMetadata.get(e);if(i!==void 0)for(let[o,r]of i)this.elementProperties.set(o,r)}this._$Eh=new Map;for(let[i,o]of this.elementProperties){let r=this._$Eu(i,o);r!==void 0&&this._$Eh.set(r,i)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let i=[];if(Array.isArray(e)){let o=new Set(e.flat(1/0).reverse());for(let r of o)i.unshift(Wi(r))}else e!==void 0&&i.push(Wi(e));return i}static _$Eu(e,i){let o=i.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,i=this.constructor.elementProperties;for(let o of i.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Qe(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,i,o){this._$AK(e,o)}_$ET(e,i){let o=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,o);if(r!==void 0&&o.reflect===!0){let s=(o.converter?.toAttribute!==void 0?o.converter:we).toAttribute(i,o.type);this._$Em=e,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,i){let o=this.constructor,r=o._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let s=o.getPropertyOptions(r),n=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:we;this._$Em=r;let c=n.fromAttribute(i,s.type);this[r]=c??this._$Ej?.get(r)??c,this._$Em=null}}requestUpdate(e,i,o,r=!1,s){if(e!==void 0){let n=this.constructor;if(r===!1&&(s=this[e]),o??=n.getPropertyOptions(e),!((o.hasChanged??ti)(s,i)||o.useDefault&&o.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,o))))return;this.C(e,i,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,i,{useDefault:o,reflect:r,wrapped:s},n){o&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??i??this[e]),s!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(i=void 0),this._$AL.set(e,i)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(i){Promise.reject(i)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[r,s]of o){let{wrapped:n}=s,c=this[r];n!==!0||this._$AL.has(r)||c===void 0||this.C(r,void 0,s,c)}}let e=!1,i=this._$AL;try{e=this.shouldUpdate(i),e?(this.willUpdate(i),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(i)):this._$EM()}catch(o){throw e=!1,this._$EM(),o}e&&this._$AE(i)}willUpdate(e){}_$AE(e){this._$EO?.forEach(i=>i.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(i=>this._$ET(i,this[i])),this._$EM()}updated(e){}firstUpdated(e){}};At.elementStyles=[],At.shadowRootOptions={mode:"open"},At[xe("elementProperties")]=new Map,At[xe("finalized")]=new Map,ya?.({ReactiveElement:At}),(Ze.reactiveElementVersions??=[]).push("2.1.2")});function cr(t,e){if(!Qi(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return er!==void 0?er.createHTML(e):e}function jt(t,e,i=t,o){if(e===q)return e;let r=o!==void 0?i._$Co?.[o]:i._$Cl,s=ke(e)?void 0:e._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(t),r._$AT(t,i,o)),o!==void 0?(i._$Co??=[])[o]=r:i._$Cl=r),r!==void 0&&(e=jt(t,r._$AS(t,e.values),r,o)),e}var Yi,tr,ei,er,Xi,Et,Ji,xa,Ut,Se,ke,Qi,ar,Gi,$e,ir,or,Nt,rr,sr,lr,Zi,p,G,ac,q,v,nr,Ht,dr,Ae,ii,te,qt,oi,ri,si,ni,pr,wa,hr,ht=u(()=>{Yi=globalThis,tr=t=>t,ei=Yi.trustedTypes,er=ei?ei.createPolicy("lit-html",{createHTML:t=>t}):void 0,Xi="$lit$",Et=`lit$${Math.random().toFixed(9).slice(2)}$`,Ji="?"+Et,xa=`<${Ji}>`,Ut=document,Se=()=>Ut.createComment(""),ke=t=>t===null||typeof t!="object"&&typeof t!="function",Qi=Array.isArray,ar=t=>Qi(t)||typeof t?.[Symbol.iterator]=="function",Gi=`[ 	
\f\r]`,$e=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ir=/-->/g,or=/>/g,Nt=RegExp(`>|${Gi}(?:([^\\s"'>=/]+)(${Gi}*=${Gi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),rr=/'/g,sr=/"/g,lr=/^(?:script|style|textarea|title)$/i,Zi=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),p=Zi(1),G=Zi(2),ac=Zi(3),q=Symbol.for("lit-noChange"),v=Symbol.for("lit-nothing"),nr=new WeakMap,Ht=Ut.createTreeWalker(Ut,129);dr=(t,e)=>{let i=t.length-1,o=[],r,s=e===2?"<svg>":e===3?"<math>":"",n=$e;for(let c=0;c<i;c++){let d=t[c],m,g,h=-1,b=0;for(;b<d.length&&(n.lastIndex=b,g=n.exec(d),g!==null);)b=n.lastIndex,n===$e?g[1]==="!--"?n=ir:g[1]!==void 0?n=or:g[2]!==void 0?(lr.test(g[2])&&(r=RegExp("</"+g[2],"g")),n=Nt):g[3]!==void 0&&(n=Nt):n===Nt?g[0]===">"?(n=r??$e,h=-1):g[1]===void 0?h=-2:(h=n.lastIndex-g[2].length,m=g[1],n=g[3]===void 0?Nt:g[3]==='"'?sr:rr):n===sr||n===rr?n=Nt:n===ir||n===or?n=$e:(n=Nt,r=void 0);let f=n===Nt&&t[c+1].startsWith("/>")?" ":"";s+=n===$e?d+xa:h>=0?(o.push(m),d.slice(0,h)+Xi+d.slice(h)+Et+f):d+Et+(h===-2?c:f)}return[cr(t,s+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]},Ae=class t{constructor({strings:e,_$litType$:i},o){let r;this.parts=[];let s=0,n=0,c=e.length-1,d=this.parts,[m,g]=dr(e,i);if(this.el=t.createElement(m,o),Ht.currentNode=this.el.content,i===2||i===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(r=Ht.nextNode())!==null&&d.length<c;){if(r.nodeType===1){if(r.hasAttributes())for(let h of r.getAttributeNames())if(h.endsWith(Xi)){let b=g[n++],f=r.getAttribute(h).split(Et),y=/([.?@])?(.*)/.exec(b);d.push({type:1,index:s,name:y[2],strings:f,ctor:y[1]==="."?oi:y[1]==="?"?ri:y[1]==="@"?si:qt}),r.removeAttribute(h)}else h.startsWith(Et)&&(d.push({type:6,index:s}),r.removeAttribute(h));if(lr.test(r.tagName)){let h=r.textContent.split(Et),b=h.length-1;if(b>0){r.textContent=ei?ei.emptyScript:"";for(let f=0;f<b;f++)r.append(h[f],Se()),Ht.nextNode(),d.push({type:2,index:++s});r.append(h[b],Se())}}}else if(r.nodeType===8)if(r.data===Ji)d.push({type:2,index:s});else{let h=-1;for(;(h=r.data.indexOf(Et,h+1))!==-1;)d.push({type:7,index:s}),h+=Et.length-1}s++}}static createElement(e,i){let o=Ut.createElement("template");return o.innerHTML=e,o}};ii=class{constructor(e,i){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:i},parts:o}=this._$AD,r=(e?.creationScope??Ut).importNode(i,!0);Ht.currentNode=r;let s=Ht.nextNode(),n=0,c=0,d=o[0];for(;d!==void 0;){if(n===d.index){let m;d.type===2?m=new te(s,s.nextSibling,this,e):d.type===1?m=new d.ctor(s,d.name,d.strings,this,e):d.type===6&&(m=new ni(s,this,e)),this._$AV.push(m),d=o[++c]}n!==d?.index&&(s=Ht.nextNode(),n++)}return Ht.currentNode=Ut,r}p(e){let i=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,i),i+=o.strings.length-2):o._$AI(e[i])),i++}},te=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,i,o,r){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=o,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,i=this._$AM;return i!==void 0&&e?.nodeType===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=jt(this,e,i),ke(e)?e===v||e==null||e===""?(this._$AH!==v&&this._$AR(),this._$AH=v):e!==this._$AH&&e!==q&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):ar(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==v&&ke(this._$AH)?this._$AA.nextSibling.data=e:this.T(Ut.createTextNode(e)),this._$AH=e}$(e){let{values:i,_$litType$:o}=e,r=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=Ae.createElement(cr(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===r)this._$AH.p(i);else{let s=new ii(r,this),n=s.u(this.options);s.p(i),this.T(n),this._$AH=s}}_$AC(e){let i=nr.get(e.strings);return i===void 0&&nr.set(e.strings,i=new Ae(e)),i}k(e){Qi(this._$AH)||(this._$AH=[],this._$AR());let i=this._$AH,o,r=0;for(let s of e)r===i.length?i.push(o=new t(this.O(Se()),this.O(Se()),this,this.options)):o=i[r],o._$AI(s),r++;r<i.length&&(this._$AR(o&&o._$AB.nextSibling,r),i.length=r)}_$AR(e=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);e!==this._$AB;){let o=tr(e).nextSibling;tr(e).remove(),e=o}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},qt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,i,o,r,s){this.type=1,this._$AH=v,this._$AN=void 0,this.element=e,this.name=i,this._$AM=r,this.options=s,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=v}_$AI(e,i=this,o,r){let s=this.strings,n=!1;if(s===void 0)e=jt(this,e,i,0),n=!ke(e)||e!==this._$AH&&e!==q,n&&(this._$AH=e);else{let c=e,d,m;for(e=s[0],d=0;d<s.length-1;d++)m=jt(this,c[o+d],i,d),m===q&&(m=this._$AH[d]),n||=!ke(m)||m!==this._$AH[d],m===v?e=v:e!==v&&(e+=(m??"")+s[d+1]),this._$AH[d]=m}n&&!r&&this.j(e)}j(e){e===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},oi=class extends qt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===v?void 0:e}},ri=class extends qt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==v)}},si=class extends qt{constructor(e,i,o,r,s){super(e,i,o,r,s),this.type=5}_$AI(e,i=this){if((e=jt(this,e,i,0)??v)===q)return;let o=this._$AH,r=e===v&&o!==v||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,s=e!==v&&(o===v||r);r&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ni=class{constructor(e,i,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=i,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){jt(this,e)}},pr={M:Xi,P:Et,A:Ji,C:1,L:dr,R:ii,D:ar,V:jt,I:te,H:qt,N:ri,U:si,B:oi,F:ni},wa=Yi.litHtmlPolyfillSupport;wa?.(Ae,te),(Yi.litHtmlVersions??=[]).push("3.3.3");hr=(t,e,i)=>{let o=i?.renderBefore??e,r=o._$litPart$;if(r===void 0){let s=i?.renderBefore??null;o._$litPart$=r=new te(e.insertBefore(Se(),s),s,void 0,i??{})}return r._$AI(t),r}});var to,x,_a,ur=u(()=>{_e();_e();ht();ht();to=globalThis,x=class extends At{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=hr(i,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};x._$litElement$=!0,x.finalized=!0,to.litElementHydrateSupport?.({LitElement:x});_a=to.litElementPolyfillSupport;_a?.({LitElement:x});(to.litElementVersions??=[]).push("4.2.2")});var mr=u(()=>{});var _=u(()=>{_e();ht();ur();mr()});var fr=u(()=>{});function l(t){return(e,i)=>typeof i=="object"?Sa(t,e,i):((o,r,s)=>{let n=r.hasOwnProperty(s);return r.constructor.createProperty(s,o),n?Object.getOwnPropertyDescriptor(r,s):void 0})(t,e,i)}var $a,Sa,eo=u(()=>{_e();$a={attribute:!0,type:String,converter:we,reflect:!1,hasChanged:ti},Sa=(t=$a,e,i)=>{let{kind:o,metadata:r}=i,s=globalThis.litPropertyMetadata.get(r);if(s===void 0&&globalThis.litPropertyMetadata.set(r,s=new Map),o==="setter"&&((t=Object.create(t)).wrapped=!0),s.set(i.name,t),o==="accessor"){let{name:n}=i;return{set(c){let d=e.get.call(this);e.set.call(this,c),this.requestUpdate(n,d,t,!0,c)},init(c){return c!==void 0&&this.C(n,void 0,t,c),c}}}if(o==="setter"){let{name:n}=i;return function(c){let d=this[n];e.call(this,c),this.requestUpdate(n,d,t,!0,c)}}throw Error("Unsupported decorator location: "+o)}});function A(t){return l({...t,state:!0,attribute:!1})}var gr=u(()=>{eo();});var br=u(()=>{});var Mt,ee=u(()=>{Mt=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,i),i)});function P(t,e){return(i,o,r)=>{let s=n=>n.renderRoot?.querySelector(t)??null;if(e){let{get:n,set:c}=typeof o=="object"?i:r??(()=>{let d=Symbol();return{get(){return this[d]},set(m){this[d]=m}}})();return Mt(i,o,{get(){let d=n.call(this);return d===void 0&&(d=s(this),(d!==null||this.hasUpdated)&&c.call(this,d)),d}})}return Mt(i,o,{get(){return s(this)}})}}var vr=u(()=>{ee();});function yr(t){return(e,i)=>Mt(e,i,{get(){return(this.renderRoot??(ka??=document.createDocumentFragment())).querySelectorAll(t)}})}var ka,xr=u(()=>{ee();});var wr=u(()=>{ee();});var _r=u(()=>{ee();});var $r=u(()=>{ee();});var M=u(()=>{fr();eo();gr();br();vr();xr();wr();_r();$r()});var Q,vt,nt,ie=u(()=>{Q={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},vt=t=>(...e)=>({_$litDirective$:t,values:e}),nt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,i,o){this._$Ct=e,this._$AM=i,this._$Ci=o}_$AS(e,i){return this.update(e,i)}update(e,i){return this.render(...i)}}});var S,Sr=u(()=>{ht();ie();S=vt(class extends nt{constructor(t){if(super(t),t.type!==Q.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in e)e[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(e)}let i=t.element.classList;for(let o of this.st)o in e||(i.remove(o),this.st.delete(o));for(let o in e){let r=!!e[o];r===this.st.has(o)||this.nt?.has(o)||(r?(i.add(o),this.st.add(o)):(i.remove(o),this.st.delete(o)))}return q}})});var N=u(()=>{Sr()});var $,kr=u(()=>{ht();$=t=>t??v});var Z=u(()=>{kr()});var Ar,Er=u(()=>{_();Ar=w`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  :host([full-width]) {
    display: block;
    width: 100%;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 內部按鈕容器 ─── */
  .btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 0 var(--space-lg, 24px);
    font-family: var(--font-ui, system-ui, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-semibold, 600);
    line-height: var(--leading-normal, 1.5);
    text-align: center;
    text-decoration: none;
    white-space: nowrap;
    border: 1px solid transparent;
    border-radius: var(--radius-md, 8px);
    cursor: pointer;
    user-select: none;
    outline: none;
    gap: var(--space-sm, 8px);
    transition:
      filter var(--transition-fast, 100ms ease),
      background-color var(--transition-base, 150ms ease),
      border-color var(--transition-base, 150ms ease),
      box-shadow var(--transition-base, 150ms ease),
      color var(--transition-base, 150ms ease),
      transform var(--transition-fast, 100ms ease);
  }

  /* ─── 尺寸變體 ─── */
  .btn--sm {
    min-height: 32px;
    padding: 0 var(--space-ms, 12px);
    font-size: var(--text-xs, 0.75rem);
    border-radius: var(--radius-sm, 6px);
    gap: var(--space-xs, 4px);
  }

  .btn--md {
    min-height: 40px; /* 符合 40px 最低觸控規範 */
    padding: 0 var(--space-lg, 24px);
    font-size: var(--text-sm, 0.875rem);
    border-radius: var(--radius-md, 8px);
    gap: var(--space-sm, 8px);
  }

  .btn--lg {
    min-height: 48px;
    padding: 0 var(--space-xl, 40px);
    font-size: var(--text-base, 1rem);
    border-radius: var(--radius-lg, 12px);
    gap: var(--space-sm, 8px);
  }

  /* ─── Active 動態點擊縮放 ─── */
  .btn:active:not(:disabled):not(.btn--loading) {
    transform: scale(0.98);
  }

  /* ─── Focus 雙層無障礙焦點環 ─── */
  .btn:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-brand-500, #1b6ca8) 25%, transparent);
  }

  .btn:focus:not(:focus-visible) {
    outline: none;
    box-shadow: none;
  }

  /* ─── 停用狀態 ─── */
  .btn:disabled,
  .btn--disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
    box-shadow: none;
    transform: none;
  }

  /* ─── 載入中狀態 ─── */
  .btn--loading {
    cursor: wait;
    pointer-events: none;
  }

  /* ─── 1. Primary: 品牌海軍藍實心 (主要 CTA) ─── */
  .btn--primary {
    background-color: var(--color-brand-600, #0f4c81);
    color: var(--color-on-solid, #ffffff);
    box-shadow: 0 1px 2px color-mix(in srgb, var(--color-brand-600, #0f4c81) 20%, transparent);
  }

  .btn--primary:hover:not(:disabled):not(.btn--loading) {
    background-color: var(--color-brand-700, #0a3356);
    filter: brightness(1.05);
  }

  /* ─── 2. Accent: 琥珀金高反差 (核心轉檔、加值功能) ─── */
  .btn--accent {
    background-color: var(--color-accent, #f59e0b);
    color: var(--color-on-accent, #0f172a);
    font-weight: var(--weight-bold, 700);
    box-shadow: 0 1px 2px color-mix(in srgb, var(--color-accent, #f59e0b) 25%, transparent);
  }

  .btn--accent:hover:not(:disabled):not(.btn--loading) {
    background-color: var(--color-accent-hover, #d97706);
  }

  /* ─── 3. Ghost: 次要線框操作 (載入範例、清除、副操作) ─── */
  .btn--ghost {
    background-color: transparent;
    color: var(--color-text-secondary, #475569);
    border-color: var(--color-ghost-border, #cbd5e1);
    font-weight: var(--weight-medium, 500);
  }

  .btn--ghost:hover:not(:disabled):not(.btn--loading) {
    border-color: var(--color-brand-500, #1b6ca8);
    color: var(--color-text-primary, #0f172a);
    background-color: var(
      --color-brand-dim,
      color-mix(in srgb, var(--color-brand-600, #0f4c81) 12%, transparent)
    );
  }

  /* ─── 4. Danger: 刪除或破壞性按鈕 ─── */
  .btn--danger {
    background-color: var(--color-danger-solid, #dc2626);
    color: var(--color-on-solid, #ffffff);
    box-shadow: 0 1px 2px color-mix(in srgb, var(--color-danger-solid, #dc2626) 20%, transparent);
  }

  .btn--danger:hover:not(:disabled):not(.btn--loading) {
    background-color: var(--color-danger-solid-hover, #b91c1c);
  }

  /* ─── 5. Success: 成功、確認或完成操作 ─── */
  .btn--success {
    background-color: var(--color-success-solid, #047857);
    color: var(--color-on-solid, #ffffff);
    box-shadow: 0 1px 2px color-mix(in srgb, var(--color-success-solid, #047857) 20%, transparent);
  }

  .btn--success:hover:not(:disabled):not(.btn--loading) {
    background-color: var(--color-success-solid-hover, #065f46);
  }

  /* ─── 內容與插槽元素 ─── */
  .btn__prefix,
  .btn__suffix {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .btn__label {
    display: inline-flex;
    align-items: center;
  }

  /* ─── 載入指示器 Spinner ─── */
  .btn__spinner {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .btn__spinner svg {
    display: block;
    width: 1.15em;
    height: 1.15em;
  }

  /* Spinner 動畫由共用的 spinnerStyles（src/internal/spinner.ts）提供 */

  /* ─── 無障礙動態降級 ─── */
  @media (prefers-reduced-motion: reduce) {
    .btn {
      transition: none !important;
      transform: none !important;
    }
  }
`});function ai(t){if(typeof t.attachInternals!="function")return null;let e=t.attachInternals();return typeof e.setFormValue=="function"&&typeof e.setValidity=="function"&&"form"in e?e:null}function Ee(t){let e=t.getAttribute("form");if(e){let i=t.getRootNode().getElementById?.(e);return i instanceof HTMLFormElement?i:null}return t.closest("form")}var io=u(()=>{});function Ea(t){return t instanceof HTMLInputElement?t.type==="submit"||t.type==="image":t.type==="submit"}function Ca(t){return t instanceof HTMLInputElement?Aa.has(t.type):t.localName==="aui-input"&&!t.multiline}function Cr(t){let e=[...t.elements],i=e.find(Ea);if(i){if(i.matches(":disabled")||i.loading)return!1;let o=i instanceof HTMLButtonElement||i instanceof HTMLInputElement?i:void 0;return HTMLFormElement.prototype.requestSubmit.call(t,o),!0}return e.filter(Ca).length>1?!1:(HTMLFormElement.prototype.requestSubmit.call(t),!0)}function li(t,e){setTimeout(()=>{t.defaultPrevented||e()})}var Aa,oo=u(()=>{Aa=new Set(["text","search","url","tel","email","password","date","month","week","time","datetime-local","number"])});function ci(t,e){return e?(t.preventDefault(),t.stopImmediatePropagation(),!0):!1}var ro=u(()=>{});function pi(t,e){oe.has(t)&&oe.set(t,e),Tr(t)?t[Wt](e):(t.localName.includes("-")&&!t.matches(":defined")&&!oe.has(t)&&(oe.set(t,e),customElements.whenDefined(t.localName).then(()=>{let i=oe.get(t)??null;oe.delete(t),Tr(t)&&(Rr(t,null),i&&t[Wt](i))})),Rr(t,e))}function Rr(t,e){let i=t;if(e){di.has(t)||di.set(t,Lr.map(c=>t.getAttribute(c)));let{hasPopup:r,expanded:s,controls:n}=Ce(e);t.setAttribute("aria-haspopup",r),t.setAttribute("aria-expanded",s),i.ariaControlsElements=n;return}let o=di.get(t);di.delete(t),Lr.forEach((r,s)=>{let n=o?.[s]??null;n===null?t.removeAttribute(r):t.setAttribute(r,n)}),i.ariaControlsElements=null}function Ce(t){return{hasPopup:t?.hasPopup,expanded:t?String(t.expanded):void 0,controls:t?.controls?[t.controls]:null}}var Wt,Tr,Lr,di,oe,hi=u(()=>{Wt=Symbol.for("anchor-ui.popup-trigger"),Tr=t=>typeof t[Wt]=="function",Lr=["aria-haspopup","aria-expanded"],di=new WeakMap,oe=new WeakMap});var re,se,ui=u(()=>{_();re=p`
  <svg
    class="aui-spinner"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.5"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
    <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
  </svg>
`,se=w`
  .aui-spinner {
    animation: aui-spin 0.8s linear infinite;
  }

  @keyframes aui-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  /* 減少動畫：Spinner 保留但放慢，讓忙碌狀態仍可被感知 */
  @media (prefers-reduced-motion: reduce) {
    .aui-spinner {
      animation-duration: 2s;
    }
  }
`});function a(t,e,i,o){var r=arguments.length,s=r<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,i):o,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(t,e,i,o);else for(var c=t.length-1;c>=0;c--)(n=t[c])&&(s=(r<3?n(s):r>3?n(e,i,s):n(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}var O=u(()=>{});var tt,so=u(()=>{_();M();N();Z();Er();io();oo();ro();hi();ui();O();tt=class extends x{static{this.styles=[se,Ar]}static{this.shadowRootOptions={...x.shadowRootOptions,delegatesFocus:!0}}static{this.formAssociated=!0}[Wt](t){this.popupTrigger=t}constructor(){super(),this.variant="primary",this.size="md",this.type="button",this.disabled=!1,this.loading=!1,this.fullWidth=!1,this.hostDescribedBy=null,this.formDisabled=!1,this.popupTrigger=null,this.handleHostClick=t=>{ci(t,this.isDisabled||this.loading)||(this.type==="submit"||this.type==="reset")&&li(t,()=>{let e=this.form;e&&this.isConnected&&!this.isDisabled&&!this.loading&&(this.type==="submit"?HTMLFormElement.prototype.requestSubmit.call(e):this.type==="reset"&&HTMLFormElement.prototype.reset.call(e))})},this.internals=ai(this),this.addEventListener("click",this.handleHostClick,{capture:!0})}get form(){return this.internals?this.internals.form:Ee(this)}formDisabledCallback(t){this.formDisabled=t}get isDisabled(){return this.disabled||this.formDisabled}get describedByElements(){let t=(this.hostDescribedBy??"").split(/\s+/).filter(Boolean),e=this.getRootNode();if(!t.length||!(e instanceof Document||e instanceof ShadowRoot))return null;let i=t.map(o=>e.getElementById(o)).filter(o=>o!==null);return i.length?i:null}render(){let t=this.isDisabled,e=t||this.loading,i=Ce(this.popupTrigger);return p`
      <button
        part="button"
        class=${S({btn:!0,[`btn--${this.variant}`]:!0,[`btn--${this.size}`]:!0,"btn--disabled":t,"btn--loading":this.loading})}
        type=${this.type}
        ?disabled=${t}
        aria-busy=${this.loading?"true":"false"}
        aria-disabled=${e?"true":"false"}
        aria-haspopup=${$(i.hasPopup)}
        aria-expanded=${$(i.expanded)}
        .ariaDescribedByElements=${this.describedByElements}
        .ariaControlsElements=${i.controls}
      >
        ${this.loading?p`
                <span class="btn__spinner" part="spinner" aria-hidden="true">${re}</span>
              `:p`
                <span class="btn__prefix" part="prefix">
                  <slot name="prefix"></slot>
                </span>
              `}

        <span class="btn__label" part="label">
          <slot></slot>
        </span>

        ${this.loading?v:p`
                <span class="btn__suffix" part="suffix">
                  <slot name="suffix"></slot>
                </span>
              `}
      </button>
    `}};a([l({type:String,reflect:!0})],tt.prototype,"variant",void 0),a([l({type:String,reflect:!0})],tt.prototype,"size",void 0),a([l({type:String,reflect:!0})],tt.prototype,"type",void 0),a([l({type:Boolean,reflect:!0})],tt.prototype,"disabled",void 0),a([l({type:Boolean,reflect:!0})],tt.prototype,"loading",void 0),a([l({type:Boolean,reflect:!0,attribute:"full-width"})],tt.prototype,"fullWidth",void 0),a([l({attribute:"aria-describedby"})],tt.prototype,"hostDescribedBy",void 0),a([A()],tt.prototype,"formDisabled",void 0),a([A()],tt.prototype,"popupTrigger",void 0),customElements.get("aui-button")||customElements.define("aui-button",tt)});var Dr,Mr=u(()=>{_();Dr=w`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 標籤本體容器 ─── */
  .tag {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, 'SF Mono', 'Menlo', monospace);
    font-weight: var(--weight-medium, 500);
    line-height: var(--leading-none, 1);
    letter-spacing: 0.02em;
    /* 文字照原樣顯示，不轉換大小寫：專有名詞、代碼（US、HTTP 200）與狀態文字都很常見 */
    white-space: nowrap;
    user-select: none;
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-sm, 6px);
    background-color: var(--color-surface, #f1f5f9);
    color: var(--color-text-secondary, #475569);
    transition:
      background-color var(--transition-fast, 100ms ease),
      border-color var(--transition-fast, 100ms ease),
      color var(--transition-fast, 100ms ease),
      box-shadow var(--transition-fast, 100ms ease),
      transform var(--transition-fast, 100ms ease);
  }

  /* ─── 尺寸規格 (Sizes) ─── */
  .tag--sm {
    min-height: 20px;
    padding: 2px 8px;
    font-size: var(--text-2xs, 0.6875rem);
    gap: var(--space-xs, 4px);
  }

  .tag--md {
    min-height: 24px;
    padding: 3px 10px;
    font-size: var(--text-xs, 0.75rem);
    gap: 6px;
  }

  .tag--lg {
    min-height: 28px;
    padding: 4px 12px;
    font-size: var(--text-sm, 0.875rem);
    gap: 6px;
  }

  /* ─── 膠囊圓角形狀 (Pill Shape) ─── */
  :host([pill]) .tag,
  .tag--pill {
    border-radius: var(--radius-pill, 9999px);
  }

  /* ─── 7 種語意色彩變體與相容別名 ─── */
  /* 1. Brand (Navy / Deep Blue 品牌深海軍藍) */
  .tag--brand,
  .tag--deep-blue {
    color: var(--color-brand-text, #0f4c81);
    background-color: var(--color-brand-dim, rgba(15, 76, 129, 0.12));
    border-color: var(--color-brand-border, rgba(15, 76, 129, 0.25));
  }

  /* 2. Success (Emerald / Green) */
  .tag--success,
  .tag--green {
    color: var(--color-success-text, #047857);
    background-color: var(--color-success-dim, rgba(16, 185, 129, 0.1));
    border-color: var(--color-success-border, rgba(16, 185, 129, 0.28));
  }

  /* 3. Warning (Amber / Accent) */
  .tag--warning,
  .tag--amber,
  .tag--accent {
    color: var(--color-warning-text, #92400e);
    background-color: var(--color-warning-dim, rgba(245, 158, 11, 0.14));
    border-color: var(--color-warning-border, rgba(245, 158, 11, 0.3));
  }

  /* 4. Purple (Violet) */
  .tag--purple {
    color: var(--color-purple-text, #6d28d9);
    background-color: var(--color-purple-dim, rgba(139, 92, 246, 0.12));
    border-color: var(--color-purple-border, rgba(139, 92, 246, 0.25));
  }

  /* 5. Danger (Red) */
  .tag--danger,
  .tag--red {
    color: var(--color-danger-text, #b91c1c);
    background-color: var(--color-danger-dim, rgba(239, 68, 68, 0.1));
    border-color: var(--color-danger-border, rgba(239, 68, 68, 0.25));
  }

  /* 6. Info (Blue / Sky Blue 天空藍、資訊藍) */
  .tag--info,
  .tag--blue {
    color: var(--color-info-text, #0369a1);
    background-color: var(--color-info-dim, rgba(2, 132, 199, 0.12));
    border-color: var(--color-info-border, rgba(2, 132, 199, 0.25));
  }

  /* 7. Neutral (Slate) */
  .tag--neutral {
    color: var(--color-neutral-text, #334155);
    background-color: var(--color-neutral-dim, rgba(100, 116, 139, 0.1));
    border-color: var(--color-neutral-border, rgba(100, 116, 139, 0.22));
  }

  /* ─── 互動式標籤 (Interactive / Clickable Filter Tag) ─── */
  :host([interactive]) {
    cursor: pointer;
    outline: none;
  }

  .tag--interactive {
    cursor: pointer;
  }

  /*
   * 懸停時以文字色（currentColor）在底色上疊一層淡色：
   * 淺色主題文字深 → 變深、深色主題文字亮 → 變亮，不需 :host-context()（Firefox / Safari 不支援）
   */
  .tag--interactive:hover {
    background-image: linear-gradient(
      color-mix(in srgb, currentColor 8%, transparent),
      color-mix(in srgb, currentColor 8%, transparent)
    );
    box-shadow: var(--shadow-sm, 0 1px 3px rgb(0 0 0 / 8%));
  }

  .tag--interactive:active {
    transform: scale(0.97);
  }

  /* 焦點位於 shadow 內的 action 元素，焦點環畫在整顆標籤外框上 */
  .tag:has(.tag__action:focus-visible) {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /* ─── 內容與插槽佈局 ─── */
  .tag__action {
    display: inline-flex;
    align-items: center;
    gap: inherit;
    outline: none;
  }

  .tag__prefix,
  .tag__suffix {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    line-height: 1;
  }

  .tag__content {
    display: inline-flex;
    align-items: center;
    line-height: inherit;
  }

  /* ─── 可移除按鈕 (Remove Button) ─── */
  .tag__remove {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 14px;
    height: 14px;
    padding: 0;
    margin: 0 -2px 0 2px;
    border: none;
    border-radius: var(--radius-sm, 6px);
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
    line-height: 1;
    opacity: 0.65;
    outline: none;
    transition:
      opacity var(--transition-fast, 100ms ease),
      background-color var(--transition-fast, 100ms ease),
      transform var(--transition-fast, 100ms ease);
  }

  /*
   * 點擊範圍擴大到 24px 以上（WCAG 2.5.8）：按鈕本身只有 14–18px，
   * interactive 的標籤上它緊鄰另一個可點擊的目標，不適用間距的例外
   */
  .tag__remove::after {
    content: '';
    position: absolute;
    inset: -5px;
  }

  .tag--md .tag__remove {
    width: 16px;
    height: 16px;
    margin: 0 -3px 0 2px;
  }

  .tag--lg .tag__remove {
    width: 18px;
    height: 18px;
    margin: 0 -4px 0 4px;
  }

  .tag__remove:hover {
    opacity: 1;
    background-color: color-mix(in srgb, currentColor 20%, transparent);
  }

  .tag__remove:active {
    transform: scale(0.9);
  }

  .tag__remove:focus-visible {
    opacity: 1;
    outline: 1px solid currentColor;
    outline-offset: 1px;
  }

  .tag__remove svg {
    display: block;
    width: 0.75em;
    height: 0.75em;
  }

  /* ─── 無障礙動態降級 ─── */
  @media (prefers-reduced-motion: reduce) {
    .tag,
    .tag__remove {
      transition: none !important;
      transform: none !important;
    }
  }
`});var ut,no=u(()=>{_();M();N();Mr();O();ut=class extends x{constructor(...t){super(...t),this.variant="neutral",this.size="sm",this.pill=!1,this.preserveCase=!1,this.removable=!1,this.interactive=!1,this.removeLabel="\u79FB\u9664\u6A19\u7C64",this.handleActionKeyDown=e=>{this.interactive&&!e.repeat&&(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.click())},this.handleRemoveClick=e=>{e.stopPropagation();let i=new CustomEvent("aui-remove",{bubbles:!0,composed:!0,cancelable:!0,detail:{tag:this}});this.dispatchEvent(i)}}static{this.styles=Dr}static{this.shadowRootOptions={...x.shadowRootOptions,delegatesFocus:!0}}render(){return p`
      <span
        part="base"
        class=${S({tag:!0,[`tag--${this.variant}`]:!!this.variant,[`tag--${this.size}`]:!!this.size,"tag--pill":this.pill,"tag--interactive":this.interactive,"tag--removable":this.removable})}
      >
        <span
          class="tag__action"
          part="action"
          role=${this.interactive?"button":v}
          tabindex=${this.interactive?"0":v}
          @keydown=${this.handleActionKeyDown}
        >
          <span class="tag__prefix" part="prefix">
            <slot name="prefix"></slot>
          </span>

          <span class="tag__content" part="content">
            <slot></slot>
          </span>

          <span class="tag__suffix" part="suffix">
            <slot name="suffix"></slot>
          </span>
        </span>

        ${this.removable?p`
                <button
                  type="button"
                  class="tag__remove"
                  part="remove-button"
                  aria-label=${this.removeLabel}
                  @click=${this.handleRemoveClick}
                >
                  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path
                      d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.75.75 0 1 1 1.06 1.06L9.06 8l3.22 3.22a.75.75 0 1 1-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 0 1-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z"
                    />
                  </svg>
                </button>
              `:v}
      </span>
    `}};a([l({type:String,reflect:!0})],ut.prototype,"variant",void 0),a([l({type:String,reflect:!0})],ut.prototype,"size",void 0),a([l({type:Boolean,reflect:!0})],ut.prototype,"pill",void 0),a([l({type:Boolean,reflect:!0,attribute:"preserve-case"})],ut.prototype,"preserveCase",void 0),a([l({type:Boolean,reflect:!0})],ut.prototype,"removable",void 0),a([l({type:Boolean,reflect:!0})],ut.prototype,"interactive",void 0),a([l({type:String,attribute:"remove-label"})],ut.prototype,"removeLabel",void 0),customElements.get("aui-tag")||customElements.define("aui-tag",ut)});var mi,ao=u(()=>{_();mi=w`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  :host([block]) {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 觸發目標包裝容器 ─── */
  .tooltip__trigger {
    display: inline-flex;
    vertical-align: middle;
    outline: none;
  }

  /* block：觸發容器的寬高跟隨 host（例如圖表長條在 host 上設定高度）；host 未設高度時 100% 等同 auto */
  :host([block]) .tooltip__trigger {
    display: block;
    width: 100%;
    height: 100%;
  }

  /* ─── Shadcn 風格冷黑浮層氣泡 (Popup) ─── */
  .tooltip__popup {
    position: fixed;
    top: 0;
    left: 0;
    margin: 0;
    padding: 5px 10px;
    z-index: 10000;
    width: max-content;
    max-width: 260px;
    box-sizing: border-box;
    font-family: var(
      --font-ui,
      -apple-system,
      BlinkMacSystemFont,
      'Segoe UI',
      Roboto,
      'Helvetica Neue',
      Arial,
      sans-serif
    );
    font-size: var(--text-xs, 0.75rem);
    font-weight: var(--weight-medium, 500);
    line-height: 1.35;
    letter-spacing: 0.01em;
    color: var(--color-tooltip-text, #f8fafc);
    background-color: var(--color-tooltip-bg, #0f172a);
    border: 1px solid var(--color-tooltip-border, rgba(255, 255, 255, 0.14));
    border-radius: var(--radius-sm, 6px);
    box-shadow: var(--shadow-popover, 0 4px 12px rgb(0 0 0 / 28%));
    pointer-events: none;
    opacity: 0;
    transform: scale(0.95);
    transform-origin: var(--tooltip-transform-origin, center);
    /* 時長來自 motion token；tooltip.ts 會讀取計算後的 transition 時長來決定何時關閉 popover */
    transition:
      opacity var(--transition-base, 150ms ease),
      transform var(--transition-base, 150ms ease);
    word-break: break-word;
    white-space: normal;
    user-select: none;
  }

  /*
   * 深色模式：不在此使用 :host-context()（Firefox / Safari 不支援），
   * 改由 [data-theme='dark'] 覆寫 --color-tooltip-* token，經 CSS 繼承穿透 Shadow DOM。
   */

  /* 顯示狀態：淡入並縮放至 1.0，允許滑鼠懸停於氣泡上 (WCAG 1.4.13) */
  .tooltip__popup--visible {
    opacity: 1;
    transform: scale(1);
    pointer-events: auto;
  }

  /* ─── 原生 Popover API 重設（Top Layer 支援） ─── */
  .tooltip__popup[popover] {
    inset: unset;
    overflow: visible;
    border: 1px solid var(--color-tooltip-border, rgba(255, 255, 255, 0.14));
    background-color: var(--color-tooltip-bg, #0f172a);
    color: var(--color-tooltip-text, #f8fafc);
  }

  /* ─── 箭頭指標 (Arrow Indicator) ─── */
  .tooltip__arrow {
    position: absolute;
    width: 8px;
    height: 8px;
    background-color: inherit;
    border: inherit;
    transform: rotate(45deg);
    pointer-events: none;
    z-index: -1;
  }

  /* 根據目前放置方位調整箭頭朝向與邊界 */
  .tooltip__popup[data-placement^='top'] > .tooltip__arrow {
    bottom: -4px;
    border-top: none;
    border-left: none;
  }

  .tooltip__popup[data-placement^='bottom'] > .tooltip__arrow {
    top: -4px;
    border-bottom: none;
    border-right: none;
  }

  .tooltip__popup[data-placement^='left'] > .tooltip__arrow {
    right: -4px;
    border-bottom: none;
    border-left: none;
  }

  .tooltip__popup[data-placement^='right'] > .tooltip__arrow {
    left: -4px;
    border-top: none;
    border-right: none;
  }

  /* ─── 無障礙降級：減少動畫 ─── */
  @media (prefers-reduced-motion: reduce) {
    .tooltip__popup {
      transition: none !important;
      transform: none !important;
    }
  }
`});function De(t,e,i){return Ot(t,Kt(e,i))}function ne(t,e){return typeof t=="function"?t(e):t}function ae(t){return t.split("-")[0]}function le(t){return t.split("-")[1]}function lo(t){return t==="x"?"y":"x"}function Me(t){return t==="y"?"height":"width"}function yt(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function gi(t){return lo(yt(t))}function Or(t,e,i){i===void 0&&(i=!1);let o=le(t),r=gi(t),s=Me(r),n=r==="x"?o===(i?"end":"start")?"right":"left":o==="start"?"bottom":"top";return e.reference[s]>e.floating[s]&&(n=Te(n)),[n,Te(n)]}function Pr(t){let e=Te(t);return[fi(t),e,fi(e)]}function fi(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}function La(t,e,i){return yt(t)==="y"?e!==!!i?["left","right"]:["right","left"]:e?["top","bottom"]:["bottom","top"]}function Ir(t,e,i,o){let r=le(t),s=La(t,i==="start",o);return r&&(s=s.map(n=>n+"-"+r),e&&(s=s.concat(s.map(fi)))),s}function Te(t){let e=ae(t);return Ta[e]+t.slice(e.length)}function Ra(t){var e,i,o,r;return{top:(e=t.top)!=null?e:0,right:(i=t.right)!=null?i:0,bottom:(o=t.bottom)!=null?o:0,left:(r=t.left)!=null?r:0}}function co(t){return typeof t!="number"?Ra(t):{top:t,right:t,bottom:t,left:t}}function Gt(t){let{x:e,y:i,width:o,height:r}=t;return{width:o,height:r,top:i,left:e,right:e+o,bottom:i+r,x:e,y:i}}var Kt,Ot,Le,Re,Ct,Ta,bi=u(()=>{Kt=Math.min,Ot=Math.max,Le=Math.round,Re=Math.floor,Ct=t=>({x:t,y:t}),Ta={left:"right",right:"left",bottom:"top",top:"bottom"}});function Br(t,e,i){let{reference:o,floating:r}=t,s=yt(e),n=gi(e),c=Me(s),d=Me(n),m=ae(e),g=le(e),h=o[d]/2-r[d]/2;return{[s]:m==="top"||m==="left"?o[s]-r[c]:o[s]+o[c],[n]:o[n]+o[d]/2-r[d]/2+(g?h*(g==="end"?1:-1)*(i&&s==="y"?-1:1):0)}}async function zr(t,e){var i;e===void 0&&(e={});let{x:o,y:r,platform:s,rects:n,elements:c,strategy:d}=t,{boundary:m="clippingAncestors",rootBoundary:g="viewport",elementContext:h="floating",altBoundary:b=!1,padding:f=0}=ne(e,t),y=co(f),E=c[b?h==="floating"?"reference":"floating":h],T=Gt(await s.getClippingRect({element:(i=await(s.isElement==null?void 0:s.isElement(E)))==null||i?E:E.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(c.floating)),boundary:m,rootBoundary:g,strategy:d})),C=h==="floating"?{x:o,y:r,width:n.floating.width,height:n.floating.height}:n.reference,B=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c.floating)),D=Gt(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:c,rect:C,offsetParent:B,strategy:d}):C),z=C.width?D.width/C.width:0,L=C.height?D.height/C.height:0,j=await(s.isElement==null?void 0:s.isElement(B))&&await(s.getScale==null?void 0:s.getScale(B))||{x:z||L||1,y:L||z||1};return{top:(T.top-D.top+y.top)/j.y,bottom:(D.bottom-T.bottom+y.bottom)/j.y,left:(T.left-D.left+y.left)/j.x,right:(D.right-T.right+y.right)/j.x}}async function Oa(t,e){let{placement:i,platform:o,elements:r}=t,s=await(o.isRTL==null?void 0:o.isRTL(r.floating)),n=ae(i),c=le(i),d=yt(i)==="y",m=Ma.has(n)?-1:1,g=s&&d?-1:1,h=ne(e,t),b,f=0,y;return typeof h=="number"?b=h:(b=h.mainAxis||0,f=h.crossAxis||0,y=h.alignmentAxis),c&&typeof y=="number"&&(f=c==="end"?y*-1:y),d?{x:f*g,y:b*m}:{x:b*m,y:f*g}}var Da,Fr,Vr,Nr,Ma,Hr,Ur,jr=u(()=>{bi();bi();Da=50,Fr=async(t,e,i)=>{let{placement:o="bottom",strategy:r="absolute",middleware:s=[],platform:n}=i,c=n.detectOverflow?n:{...n,detectOverflow:zr},d=await(n.isRTL==null?void 0:n.isRTL(e)),m=await n.getElementRects({reference:t,floating:e,strategy:r}),{x:g,y:h}=Br(m,o,d),b=o,f=0,y={};for(let k=0;k<s.length;k++){let E=s[k];if(!E)continue;let{name:T,fn:C}=E,{x:B,y:D,data:z,reset:L}=await C({x:g,y:h,initialPlacement:o,placement:b,strategy:r,middlewareData:y,rects:m,platform:c,elements:{reference:t,floating:e}});g=B??g,h=D??h,y[T]={...y[T],...z},L&&f<Da&&(f++,typeof L=="object"&&(L.placement&&(b=L.placement),L.rects&&(m=L.rects===!0?await n.getElementRects({reference:t,floating:e,strategy:r}):L.rects),{x:g,y:h}=Br(m,b,d)),k=-1)}return{x:g,y:h,placement:b,strategy:r,middlewareData:y}},Vr=t=>({name:"arrow",options:t,async fn(e){let{placement:i,rects:o,platform:r,elements:s,middlewareData:n}=e,{element:c,padding:d=0}=ne(t,e)||{};if(c==null)return{};let m=co(d),g=gi(i),h=Me(g),b=await r.getDimensions(c),f=g==="y",y=f?"top":"left",k=f?"bottom":"right",E=f?"clientHeight":"clientWidth",T=o.reference[h]+o.reference[g]-e[g]-o.floating[h],C=e[g]-o.reference[g],B=await(r.getOffsetParent==null?void 0:r.getOffsetParent(c)),D=B?B[E]:0;(!D||!await(r.isElement==null?void 0:r.isElement(B)))&&(D=s.floating[E]||o.floating[h]);let z=T/2-C/2,L=D/2-b[h]/2-1,j=Kt(m[y],L),X=Kt(m[k],L),st=D-b[h]-X,V=D/2-b[h]/2+z,St=De(j,V,st),kt=!n.arrow&&le(i)!=null&&V!==St&&o.reference[h]/2-(V<j?j:X)-b[h]/2<0,Zt=kt?V<j?V-j:V-st:0;return{[g]:e[g]+Zt,data:{[g]:St,centerOffset:V-St-Zt,...kt&&{alignmentOffset:Zt}},reset:kt}}}),Nr=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var i,o;let{placement:r,middlewareData:s,rects:n,initialPlacement:c,platform:d,elements:m}=e,{mainAxis:g=!0,crossAxis:h=!0,fallbackPlacements:b,fallbackStrategy:f="bestFit",fallbackAxisSideDirection:y="none",flipAlignment:k=!0,...E}=ne(t,e);if((i=s.arrow)!=null&&i.alignmentOffset)return{};let T=ae(r),C=yt(c),B=ae(c)===c,D=await(d.isRTL==null?void 0:d.isRTL(m.floating)),z=b||(B||!k?[Te(c)]:Pr(c)),L=y!=="none";!b&&L&&z.push(...Ir(c,k,y,D));let j=[c,...z],X=await d.detectOverflow(e,E),st=[],V=((o=s.flip)==null?void 0:o.overflows)||[];if(g&&st.push(X[T]),h){let Vt=Or(r,n,D);st.push(X[Vt[0]],X[Vt[1]])}if(V=[...V,{placement:r,overflows:st}],!st.every(Vt=>Vt<=0)){var St,kt;let Vt=(((St=s.flip)==null?void 0:St.index)||0)+1,ji=j[Vt];if(ji&&(!(h==="alignment"?C!==yt(ji):!1)||V.every(pt=>yt(pt.placement)===C?pt.overflows[0]>0:!0)))return{data:{index:Vt,overflows:V},reset:{placement:ji}};let ve=(kt=V.filter(dt=>dt.overflows[0]<=0).sort((dt,pt)=>dt.overflows[1]-pt.overflows[1])[0])==null?void 0:kt.placement;if(!ve)if(f==="bestFit"){var Zt;ve=(Zt=V.filter(dt=>{let pt=yt(dt.placement);return!L||pt===C||pt==="y"}).map(dt=>[dt.placement,dt.overflows.reduce((pt,Xo)=>pt+(Xo>0?Xo:0),0)]).sort((dt,pt)=>dt[1]-pt[1])[0])==null?void 0:Zt[0]}else f==="initialPlacement"&&(ve=c);if(r!==ve)return{reset:{placement:ve}}}return{}}}},Ma=new Set(["left","top"]);Hr=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var i,o;let{x:r,y:s,placement:n,middlewareData:c}=e,d=await Oa(e,t);return n===((i=c.offset)==null?void 0:i.placement)&&(o=c.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:s+d.y,data:{...d,placement:n}}}}},Ur=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:i,y:o,placement:r,platform:s}=e,{mainAxis:n=!0,crossAxis:c=!1,limiter:d={fn:T=>{let{x:C,y:B}=T;return{x:C,y:B}}},...m}=ne(t,e),g=await s.detectOverflow(e,m),h=yt(r),b=lo(h),f=e[b],y=e[h],k=(T,C)=>De(C+g[T==="y"?"top":"left"],C,C-g[T==="y"?"bottom":"right"]);n&&(f=k(b,f)),c&&(y=k(h,y));let E=d.fn({...e,[b]:f,[h]:y});return{...E,data:{x:E.x-i,y:E.y-o,enabled:{[b]:n,[h]:c}}}}}}});function vi(){return typeof window<"u"}function ce(t){return Wr(t)?(t.nodeName||"").toLowerCase():"#document"}function Y(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function mt(t){var e;return(e=(Wr(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function Wr(t){return vi()?t instanceof Node||t instanceof Y(t).Node:!1}function et(t){return vi()?t instanceof Element||t instanceof Y(t).Element:!1}function Tt(t){return vi()?t instanceof HTMLElement||t instanceof Y(t).HTMLElement:!1}function qr(t){return!vi()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof Y(t).ShadowRoot}function Oe(t){let{overflow:e,overflowX:i,overflowY:o,display:r}=at(t);return/auto|scroll|overlay|hidden|clip/.test(e+o+i)&&r!=="inline"&&r!=="contents"}function Kr(t){return/^(table|td|th)$/.test(ce(t))}function Pe(t){if(typeof t.matches!="function")return!1;for(let e=0;e<po.length;)try{if(t.matches(po[e]))return!0;e++}catch{po.splice(e,1)}return!1}function yi(t){let e=et(t)?at(t):t;return Yt(e.transform)||Yt(e.translate)||Yt(e.scale)||Yt(e.rotate)||Yt(e.perspective)||!xi()&&(Yt(e.backdropFilter)||Yt(e.filter))||Pa.test(e.willChange||"")||Ia.test(e.contain||"")}function Gr(t){let e=Pt(t);for(;Tt(e)&&!Jt(e);){if(yi(e))return e;if(Pe(e))return null;e=Pt(e)}return null}function xi(){return ho==null&&(ho=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ho}function Jt(t){return/^(html|body|#document)$/.test(ce(t))}function at(t){return Y(t).getComputedStyle(t)}function wi(t){return et(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function Pt(t){if(ce(t)==="html")return t;let e=t.assignedSlot||t.parentNode||qr(t)&&t.host||mt(t);return qr(e)?e.host:e}function Yr(t){let e=Pt(t);return Jt(e)?(t.ownerDocument||t).body||mt(t):Tt(e)&&Oe(e)?e:Yr(e)}function Xt(t,e,i){var o;e===void 0&&(e=[]),i===void 0&&(i=!0);let r=Yr(t),s=r===((o=t.ownerDocument)==null?void 0:o.body)||r===mt(t),n=Y(r);if(s){let c=_i(n);return e.concat(n,n.visualViewport||[],r&&Oe(r)?r:[],c&&i?Xt(c):[])}else return e.concat(r,Xt(r,[],i))}function _i(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}var po,Pa,Ia,Yt,ho,Xr=u(()=>{po=[":popover-open",":modal"];Pa=/transform|translate|scale|rotate|perspective|filter/,Ia=/paint|layout|strict|content/,Yt=t=>!!t&&t!=="none"});function Zr(t){let e=at(t),i=parseFloat(e.width)||0,o=parseFloat(e.height)||0,r=Tt(t),s=r?t.offsetWidth:i,n=r?t.offsetHeight:o,c=Le(i)!==s||Le(o)!==n;return c&&(i=s,o=n),{width:i,height:o,$:c}}function mo(t){return et(t)?t:t.contextElement}function Ie(t){let e=mo(t);if(!Tt(e))return Ct(1);let i=e.getBoundingClientRect(),{width:o,height:r,$:s}=Zr(e),n=(s?Le(i.width):i.width)/o,c=(s?Le(i.height):i.height)/r;return{x:n&&Number.isFinite(n)?n:1,y:c&&Number.isFinite(c)?c:1}}function ts(t){let e=Y(t);return!xi()||!e.visualViewport?Ba:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function za(t,e,i){return e===void 0&&(e=!1),!!i&&e&&i===Y(t)}function Be(t,e,i,o){e===void 0&&(e=!1),i===void 0&&(i=!1);let r=t.getBoundingClientRect(),s=mo(t),n=e&&(!o||et(o))?Ie(o||t):Ct(1),c=za(s,i,o)?ts(s):Ct(0),d=(r.left+c.x)/n.x,m=(r.top+c.y)/n.y,g=r.width/n.x,h=r.height/n.y;if(s&&o){let b=Y(s),f=et(o)?Y(o):o,y=b,k=_i(y);for(;k&&f!==y;){let E=Ie(k),T=k.getBoundingClientRect(),C=at(k),B=T.left+(k.clientLeft+parseFloat(C.paddingLeft))*E.x,D=T.top+(k.clientTop+parseFloat(C.paddingTop))*E.y;d*=E.x,m*=E.y,g*=E.x,h*=E.y,d+=B,m+=D,y=Y(k),k=_i(y)}}return Gt({width:g,height:h,x:d,y:m})}function $i(t){return t.currentCSSZoom||1}function Si(t,e){return e===void 0&&(e=t.getBoundingClientRect()),e.left+t.scrollLeft}function es(t,e){let i=t.getBoundingClientRect(),o=i.left+e.scrollLeft-Si(t,i),r=i.top+e.scrollTop;return{x:o,y:r}}function Fa(t){let{elements:e,rect:i,offsetParent:o,strategy:r}=t,s=r==="fixed",n=mt(o);if(o===n)return i;let c={scrollLeft:0,scrollTop:0},d=Ct(1),m=0,g=0,h=Tt(o);if((h||!s)&&((ce(o)!=="body"||Oe(n))&&(c=wi(o)),h)){let f=Be(o);d=Ie(o),m=f.x+o.clientLeft*d.x,g=f.y+o.clientTop*d.y}let b=!h&&!s?es(n,c):Ct(0);return!et(o)&&e&&(d=Ct($i(e.floating))),{width:i.width*d.x,height:i.height*d.y,x:i.x*d.x-c.scrollLeft*(h?d.x:1)+m+b.x,y:i.y*d.y-c.scrollTop*(h?d.y:1)+g+b.y}}function Va(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function Na(t){let e=wi(t),i=t.ownerDocument.body||t,o=Ot(t.scrollWidth,t.clientWidth,i.scrollWidth,i.clientWidth),r=Ot(t.scrollHeight,t.clientHeight,i.scrollHeight,i.clientHeight),s=-e.scrollLeft+Si(t),n=-e.scrollTop;return at(i).direction==="rtl"&&(s+=Ot(t.clientWidth,i.clientWidth)-o),{width:o,height:r,x:s,y:n}}function Ua(t,e,i){i===void 0&&(i="viewport");let o=i==="layoutViewport",r=Y(t),s=mt(t),n=r.visualViewport,c=s.clientWidth,d=s.clientHeight,m=0,g=0;if(n){let y=!xi()||e==="fixed";o?y||(m=-n.offsetLeft,g=-n.offsetTop):(c=n.width,d=n.height,y&&(m=n.offsetLeft,g=n.offsetTop))}let h=s.getBoundingClientRect(),b=Si(s,h),f=r.document.compatMode==="BackCompat"?c-s.clientWidth:s.clientWidth-s.offsetWidth*$i(s);if(b<=0&&f>0&&f/$i(s.ownerDocument.body||s)<=Ha){let y=at(s).scrollbarGutter;y&&y!=="auto"&&(c-=f)}return{width:c,height:d,x:m,y:g}}function ja(t,e){let i=Be(t,!0,e==="fixed"),o=i.top+t.clientTop,r=i.left+t.clientLeft,s=Ie(t),n=t.clientWidth*s.x,c=t.clientHeight*s.y,d=r*s.x,m=o*s.y;return{width:n,height:c,x:d,y:m}}function Jr(t,e,i){let o;if(e==="viewport"||e==="layoutViewport")o=Ua(t,i,e);else if(e==="document")o=Na(mt(t));else if(et(e))o=ja(e,i);else{let r=ts(t);o={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return Gt(o)}function qa(t,e){let i=e.get(t);if(i)return i;let o=Xt(t,[],!1).filter(c=>et(c)&&!Jt(c)),r=null,s=at(t).position==="fixed",n=s?Pt(t):t;for(;et(n)&&!Jt(n);){let c=at(n),d=yi(n),m=r?r.position:s?"fixed":"";if(!d&&(m==="fixed"||m==="absolute"&&c.position==="static")?o=o.filter(h=>h!==n):r=c,Pe(n)){let h=Xt(n,[],!1);o=o.filter(b=>!h.includes(b));break}n=Pt(n)}return e.set(t,o),o}function Wa(t){let{element:e,boundary:i,rootBoundary:o,strategy:r}=t,n=[...i==="clippingAncestors"?Pe(e)?[]:qa(e,this._c):[].concat(i),o],c=Jr(e,n[0],r),d=c.top,m=c.right,g=c.bottom,h=c.left;for(let b=1;b<n.length;b++){let f=Jr(e,n[b],r);d=Ot(f.top,d),m=Kt(f.right,m),g=Kt(f.bottom,g),h=Ot(f.left,h)}return{width:m-h,height:g-d,x:h,y:d}}function Ka(t){let{width:e,height:i}=Zr(t);return{width:e,height:i}}function Ga(t,e,i,o){let r=Tt(e),s=mt(e),n=i==="fixed",c=Be(t,!0,n,e),d={scrollLeft:0,scrollTop:0},m=0,g=0;if((r||!n)&&((ce(e)!=="body"||Oe(s))&&(d=wi(e)),r)){let f=Be(e,!0,n,e);m=f.x+e.clientLeft,g=f.y+e.clientTop}r||(m=Si(s));let h=!r&&!n?es(s,d):Ct(0),b=et(e)?1:$i(o);return{x:(c.left+d.scrollLeft-m-h.x)/b,y:(c.top+d.scrollTop-g-h.y)/b,width:c.width/b,height:c.height/b}}function uo(t){return at(t).position==="static"}function Qr(t,e){if(!Tt(t)||at(t).position==="fixed")return null;if(e)return e(t);let i=t.offsetParent;return mt(t)===i&&(i=i.ownerDocument.body),i}function is(t,e){let i=Y(t);if(Pe(t))return i;if(!Tt(t)){let r=Pt(t);for(;r&&!Jt(r);){if(et(r)&&!uo(r))return r;r=Pt(r)}return i}let o=Qr(t,e);for(;o&&Kr(o)&&uo(o);)o=Qr(o,e);return o&&Jt(o)&&uo(o)&&!yi(o)?i:o||Gr(t)||i}function Xa(t){return at(t).direction==="rtl"}function os(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function Qa(t,e,i){let o=null,r,s=mt(t);function n(){var g;clearTimeout(r),(g=o)==null||g.disconnect(),o=null}function c(g,h){g===void 0&&(g=!1),h===void 0&&(h=1),n();let b=t.getBoundingClientRect(),{left:f,top:y,width:k,height:E}=b;if(g||e(),!k||!E)return;let T=Re(y),C=Re(s.clientWidth-(f+k)),B=Re(s.clientHeight-(y+E)),D=Re(f),L={rootMargin:-T+"px "+-C+"px "+-B+"px "+-D+"px",threshold:De(0,h,1)||1},j=!0;function X(st){let V=st[0].intersectionRatio;if(!os(b,t.getBoundingClientRect()))return c();if(V!==h){if(!j)return c();V?c(!1,V):r=setTimeout(()=>{c(!1,1e-7)},1e3)}j=!1}try{o=new IntersectionObserver(X,{...L,root:s.ownerDocument})}catch{o=new IntersectionObserver(X,L)}o.observe(t)}let d=Y(t),m=()=>c(i);return d.addEventListener("resize",m),c(!0),()=>{d.removeEventListener("resize",m),n()}}function ki(t,e,i,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:s=!0,elementResize:n=typeof ResizeObserver=="function",layoutShift:c=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,m=mo(t),g=r||s?[...m?Xt(m):[],...e?Xt(e):[]]:[];g.forEach(z=>{r&&z.addEventListener("scroll",i),s&&z.addEventListener("resize",i)});let h=m&&c?Qa(m,i,s):null,b=-1,f=null,y=-1,k=-1,E=!1;n&&(f=new ResizeObserver(z=>{let L=!1,j=!1;z.forEach(X=>{let{target:st,contentRect:V}=X;if(st!==e){L=!0,j=!0;return}E&&(E=!1,L=!0);let{width:St,height:kt}=V;(St!==y||kt!==k)&&(L=!0),y=St,k=kt}),L&&(f&&e&&(f.unobserve(e),cancelAnimationFrame(b),b=requestAnimationFrame(()=>{var X;(X=f)==null||X.observe(e)}),E=j),i())}),m&&!d&&f.observe(m),e&&f.observe(e));let T,C=null,B=!1;d&&D();function D(){let z=Be(t);C&&!os(C,z)&&i(),C=z,B||(T=requestAnimationFrame(D))}return i(),()=>{var z;g.forEach(L=>{r&&L.removeEventListener("scroll",i),s&&L.removeEventListener("resize",i)}),h?.(),(z=f)==null||z.disconnect(),f=null,d&&(B=!0,cancelAnimationFrame(T))}}var Ba,Ha,Ya,Ja,Ai,Ei,Ci,rs,Ti,fo=u(()=>{jr();bi();Xr();Ba=Ct(0);Ha=25;Ya=async function(t){let e=this.getOffsetParent||is,i=this.getDimensions,o=await i(t.floating);return{reference:Ga(t.reference,await e(t.floating),t.strategy,t.floating),floating:{x:0,y:0,width:o.width,height:o.height}}};Ja={convertOffsetParentRelativeRectToViewportRelativeRect:Fa,getDocumentElement:mt,getClippingRect:Wa,getOffsetParent:is,getElementRects:Ya,getClientRects:Va,getDimensions:Ka,getScale:Ie,isElement:et,isRTL:Xa};Ai=Hr,Ei=Ur,Ci=Nr,rs=Vr,Ti=(t,e,i)=>{let o=new Map,r=i??{},s={...Ja,...r.platform,_c:o};return Fr(t,e,{...r,platform:s})}});var Li,go=u(()=>{Li={top:"bottom center","top-start":"bottom left","top-end":"bottom right",bottom:"top center","bottom-start":"top left","bottom-end":"top right",left:"right center","left-start":"right top","left-end":"right bottom",right:"left center","right-start":"left top","right-end":"left bottom"}});function Lt(t){let e=getComputedStyle(t),i=s=>{let n=parseFloat(s);return Number.isNaN(n)?0:s.trim().endsWith("ms")?n:n*1e3},o=e.transitionDuration.split(",").map(i),r=e.transitionDelay.split(",").map(i);return Math.max(0,...o.map((s,n)=>s+r[n%r.length]))}var ze=u(()=>{});var Za,ss,H,bo=u(()=>{_();M();N();fo();ao();go();ze();O();Za=0,ss="aui-tooltip-description",H=class extends x{constructor(...t){super(...t),this.tooltipId=`aui-tooltip-${++Za}`,this.cleanupAutoUpdate=null,this.showTimeoutId=null,this.hideTimeoutId=null,this.targetElement=null,this.isShowing=!1,this.hovering=!1,this.focused=!1,this.openedByInteraction=!1,this.isHiding=!1,this.transitionId=0,this.describedTarget=null,this.describedById="",this.describing=!1,this.descriptionElement=null,this.content="",this.placement="top",this.disabled=!1,this.open=!1,this.arrow=!1,this.distance=8,this.skidding=0,this.delay=150,this.hideDelay=100,this.trigger="hover focus",this.for="",this.block=!1,this.isVisible=!1,this.targetObserver=null,this.handleTargetMouseEnter=()=>{!this.disabled&&this.hasTrigger("hover")&&(this.hovering=!0,this.clearTimeouts(),this.delay>0?this.showTimeoutId=window.setTimeout(()=>this.showByInteraction(),this.delay):this.showByInteraction())},this.handleTargetMouseLeave=()=>{this.hovering=!1,this.disabled||!this.hasTrigger("hover")||this.focused||this.scheduleHide()},this.handlePopupMouseEnter=()=>{this.hasTrigger("hover")&&(this.hovering=!0,this.clearTimeouts())},this.handlePopupMouseLeave=()=>{this.hovering=!1,this.hasTrigger("hover")&&!this.focused&&this.scheduleHide()},this.handleTargetFocusIn=e=>{if(this.disabled||!this.hasTrigger("focus"))return;let i=e.composedPath()[0];i instanceof Element&&i.matches(":focus-visible")&&(this.focused=!0,this.clearTimeouts(),this.showByInteraction())},this.handleTargetFocusOut=()=>{let e=this.focused;this.focused=!1,!this.disabled&&this.hasTrigger("focus")&&e&&!this.hovering&&(this.clearTimeouts(),this.hide())},this.handleTargetClick=()=>{!this.disabled&&this.hasTrigger("click")&&(this.clearTimeouts(),this.open?this.hide():this.show())},this.handleDocumentKeyDown=e=>{e.key==="Escape"&&!e.defaultPrevented&&this.open&&(this.hasTrigger("manual")||(e.preventDefault(),this.hide()))},this.handleContentSlotChange=()=>{this.describing&&this.syncAriaDescribedBy()},this.handleSlotChange=()=>{this.for||this.setupTarget()}}static{this.styles=mi}connectedCallback(){super.connectedCallback(),this.hasUpdated&&(this.setupTarget(),this.open&&!this.disabled&&this.internalShow())}disconnectedCallback(){super.disconnectedCallback();let t=this.isShowing;this.hovering=!1,this.focused=!1,document.removeEventListener("keydown",this.handleDocumentKeyDown),this.clearTimeouts(),this.stopAutoUpdate(),this.detachTargetListeners(),this.targetObserver?.disconnect(),this.targetObserver=null,this.clearAriaDescribedBy(),this.transitionId++,this.isShowing=!1,this.isVisible=!1,this.isHiding&&(this.isHiding=!1,this.dispatchEvent(new CustomEvent("aui-after-hide",{bubbles:!0,composed:!0}))),this.open&&this.openedByInteraction&&(this.openedByInteraction=!1,this.open=!1,t&&(this.dispatchEvent(new CustomEvent("aui-hide",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("aui-after-hide",{bubbles:!0,composed:!0}))))}firstUpdated(){this.setupTarget()}willUpdate(t){super.willUpdate(t),this.open&&this.disabled&&(t.has("open")||t.has("disabled"))&&(this.open=!1),this.open&&t.has("open")&&!this.hasContent&&(this.open=!1),t.has("open")&&!this.open&&this.isShowing&&this.internalHide()}updated(t){let e=t.has("trigger")&&t.get("trigger")!==void 0;(t.has("for")||e)&&this.setupTarget(),t.has("content")&&this.describing&&this.syncAriaDescribedBy(),t.has("open")?this.open&&!this.isShowing&&this.internalShow():this.open&&(t.has("placement")||t.has("distance")||t.has("skidding")||t.has("arrow"))&&this.reposition()}setupTarget(){if(this.removeAriaDescribedBy(),this.detachTargetListeners(),this.targetObserver?.disconnect(),this.targetObserver=null,this.for){let t=this.getRootNode();this.targetElement=t.getElementById(this.for),!this.targetElement&&this.isConnected&&(this.targetObserver=new MutationObserver(()=>{t.getElementById(this.for)&&this.setupTarget()}),this.targetObserver.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["id"]}))}else{let t=this.shadowRoot?.querySelector("slot:not([name])")?.assignedElements({flatten:!0})||[];this.targetElement=t[0]||this.triggerWrapper}this.attachTargetListeners(),this.describing&&this.syncAriaDescribedBy(),this.isShowing&&this.startAutoUpdate()}attachTargetListeners(){if(!this.targetElement)return;let t=this.trigger.split(/\s+/);t.includes("hover")&&(this.targetElement.addEventListener("mouseenter",this.handleTargetMouseEnter),this.targetElement.addEventListener("mouseleave",this.handleTargetMouseLeave)),t.includes("focus")&&(this.targetElement.addEventListener("focusin",this.handleTargetFocusIn),this.targetElement.addEventListener("focusout",this.handleTargetFocusOut)),t.includes("click")&&this.targetElement.addEventListener("click",this.handleTargetClick)}detachTargetListeners(){this.targetElement&&(this.targetElement.removeEventListener("mouseenter",this.handleTargetMouseEnter),this.targetElement.removeEventListener("mouseleave",this.handleTargetMouseLeave),this.targetElement.removeEventListener("focusin",this.handleTargetFocusIn),this.targetElement.removeEventListener("focusout",this.handleTargetFocusOut),this.targetElement.removeEventListener("click",this.handleTargetClick))}scheduleHide(){this.clearTimeouts(),this.hideDelay>0?this.hideTimeoutId=window.setTimeout(()=>this.hide(),this.hideDelay):this.hide()}hasTrigger(t){return this.trigger.split(/\s+/).includes(t)}clearTimeouts(){this.showTimeoutId!==null&&(window.clearTimeout(this.showTimeoutId),this.showTimeoutId=null),this.hideTimeoutId!==null&&(window.clearTimeout(this.hideTimeoutId),this.hideTimeoutId=null)}async show(){this.open||this.disabled||(this.openedByInteraction=!1,this.open=!0)}showByInteraction(){this.open||this.disabled||(this.openedByInteraction=!0,this.open=!0)}async hide(){this.open&&=!1}async toggle(){this.open?await this.hide():await this.show()}async internalShow(){if(!this.popupElement)return;if(this.disabled){this.open=!1;return}this.isHiding&&(this.transitionId++,this.finishHide());let t=new CustomEvent("aui-show",{bubbles:!0,composed:!0,cancelable:!0});if(this.dispatchEvent(t),t.defaultPrevented){this.openedByInteraction=!1,this.open=!1;return}let e=++this.transitionId;if(this.isShowing=!0,this.isHiding=!1,document.addEventListener("keydown",this.handleDocumentKeyDown),typeof this.popupElement.showPopover=="function")try{this.popupElement.showPopover()}catch{}this.startAutoUpdate(),this.addAriaDescribedBy(),requestAnimationFrame(()=>{e===this.transitionId&&(this.isVisible=!0,this.dispatchEvent(new CustomEvent("aui-after-show",{bubbles:!0,composed:!0})))})}async internalHide(){if(!this.popupElement)return;let t=new CustomEvent("aui-hide",{bubbles:!0,composed:!0,cancelable:!0});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}let e=++this.transitionId;this.isShowing=!1,this.isHiding=!0,this.isVisible=!1,this.openedByInteraction=!1,document.removeEventListener("keydown",this.handleDocumentKeyDown),this.clearAriaDescribedBy(),window.setTimeout(()=>{e===this.transitionId&&this.finishHide()},Lt(this.popupElement))}finishHide(){if(typeof this.popupElement.hidePopover=="function")try{this.popupElement.hidePopover()}catch{}this.stopAutoUpdate(),this.isHiding=!1,this.dispatchEvent(new CustomEvent("aui-after-hide",{bubbles:!0,composed:!0}))}async reposition(){if(!this.popupElement)return;let t=this.targetElement||this.triggerWrapper;if(!t)return;let e=[Ai({mainAxis:this.distance,crossAxis:this.skidding}),Ci({fallbackAxisSideDirection:"start",padding:8}),Ei({padding:8})];this.arrow&&this.arrowElement&&e.push(rs({element:this.arrowElement,padding:4}));let{x:i,y:o,placement:r,middlewareData:s}=await Ti(t,this.popupElement,{placement:this.placement,middleware:e,strategy:"fixed"});if(this.popupElement.style.left=`${Math.round(i)}px`,this.popupElement.style.top=`${Math.round(o)}px`,this.popupElement.setAttribute("data-placement",r),this.popupElement.style.setProperty("--tooltip-transform-origin",Li[r]),this.arrow&&this.arrowElement&&s.arrow){let{x:n,y:c}=s.arrow;this.arrowElement.style.left=n==null?"":`${n}px`,this.arrowElement.style.top=c==null?"":`${c}px`}}startAutoUpdate(){this.stopAutoUpdate();let t=this.targetElement||this.triggerWrapper;t&&this.popupElement&&(this.cleanupAutoUpdate=ki(t,this.popupElement,()=>{this.reposition()}))}stopAutoUpdate(){this.cleanupAutoUpdate&&=(this.cleanupAutoUpdate(),null)}get hasContent(){return(this.content??"").trim()!==""||[...this.children].some(t=>t.slot==="content")}get descriptionText(){return(this.shadowRoot?.querySelector('slot[name="content"]')?.assignedNodes({flatten:!0})??[]).map(t=>t.textContent??"").join(" ").replace(/\s+/g," ").trim()||this.content}addAriaDescribedBy(){this.describing=!0,this.syncAriaDescribedBy()}clearAriaDescribedBy(){this.describing=!1,this.removeAriaDescribedBy()}duplicatesTargetName(t){let e=r=>r.replace(/\s+/g," ").trim(),i=e(this.descriptionText);if(!i)return!1;let o=t.getAttribute("aria-label");return o===null?!t.hasAttribute("aria-labelledby")&&e(t.textContent??"")===i:e(o)===i}syncAriaDescribedBy(){this.removeAriaDescribedBy();let t=this.targetElement;if(!this.describing||!t||this.duplicatesTargetName(t))return;let e=t.getRootNode()===this.shadowRoot?this.tooltipId:this.mountDescription(),i=(t.getAttribute("aria-describedby")??"").split(/\s+/).filter(Boolean);i.includes(e)||i.push(e),t.setAttribute("aria-describedby",i.join(" ")),this.describedTarget=t,this.describedById=e}removeAriaDescribedBy(){let t=this.describedTarget;if(t){let e=(t.getAttribute("aria-describedby")??"").split(/\s+/).filter(i=>i&&i!==this.describedById);e.length>0?t.setAttribute("aria-describedby",e.join(" ")):t.removeAttribute("aria-describedby")}this.describedTarget=null,this.describedById="",this.descriptionElement?.remove()}mountDescription(){if(!this.descriptionElement){let t=document.createElement("span");t.id=`${this.tooltipId}-description`,t.slot=ss,t.hidden=!0,this.descriptionElement=t}return this.descriptionElement.textContent=this.descriptionText,this.descriptionElement.parentNode!==this&&this.appendChild(this.descriptionElement),this.descriptionElement.id}render(){return p`
      <div part="trigger" class="tooltip__trigger" @slotchange=${this.handleSlotChange}>
        <slot></slot>
      </div>

      <div
        id=${this.tooltipId}
        part="popup"
        class=${S({tooltip__popup:!0,"tooltip__popup--visible":this.isVisible})}
        role="tooltip"
        popover="manual"
        aria-hidden=${this.isVisible?"false":"true"}
        @mouseenter=${this.handlePopupMouseEnter}
        @mouseleave=${this.handlePopupMouseLeave}
      >
        <div part="content" class="tooltip__content">
          <slot name="content" @slotchange=${this.handleContentSlotChange}>${this.content}</slot>
        </div>

        ${this.arrow?p`<div part="arrow" class="tooltip__arrow"></div>`:v}
      </div>

      <div hidden><slot name=${ss}></slot></div>
    `}};a([P(".tooltip__popup")],H.prototype,"popupElement",void 0),a([P(".tooltip__arrow")],H.prototype,"arrowElement",void 0),a([P(".tooltip__trigger")],H.prototype,"triggerWrapper",void 0),a([l({type:String})],H.prototype,"content",void 0),a([l({type:String,reflect:!0})],H.prototype,"placement",void 0),a([l({type:Boolean,reflect:!0})],H.prototype,"disabled",void 0),a([l({type:Boolean,reflect:!0})],H.prototype,"open",void 0),a([l({type:Boolean,reflect:!0})],H.prototype,"arrow",void 0),a([l({type:Number})],H.prototype,"distance",void 0),a([l({type:Number})],H.prototype,"skidding",void 0),a([l({type:Number})],H.prototype,"delay",void 0),a([l({type:Number,attribute:"hide-delay"})],H.prototype,"hideDelay",void 0),a([l({type:String})],H.prototype,"trigger",void 0),a([l({type:String,attribute:"for"})],H.prototype,"for",void 0),a([l({type:Boolean,reflect:!0})],H.prototype,"block",void 0),a([A()],H.prototype,"isVisible",void 0),customElements.get("aui-tooltip")||customElements.define("aui-tooltip",H)});var ns,as=u(()=>{_();ns=w`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
    box-sizing: border-box;
    width: 32px;
    height: 32px;
    min-width: 32px;
    min-height: 32px;
    max-width: 32px;
    max-height: 32px;
    aspect-ratio: 1 / 1;
    padding: 0;
    margin: 0;
    flex-shrink: 0;

    /* ─── 預設懸停色彩變數 (可透過 color 屬性或 CSS 變數覆寫) ─── */
    --aui-icon-btn-color-dim: var(
      --color-brand-dim,
      color-mix(in srgb, var(--color-brand-600, #0f4c81) 12%, transparent)
    );
    --aui-icon-btn-color-border: var(
      --color-brand-border,
      color-mix(in srgb, var(--color-brand-600, #0f4c81) 22%, transparent)
    );
    --aui-icon-btn-color-text: var(--color-brand-text, #0f4c81);
  }

  :host([size='sm']) {
    width: 28px;
    height: 28px;
    min-width: 28px;
    min-height: 28px;
    max-width: 28px;
    max-height: 28px;
  }

  :host([size='md']) {
    width: 32px;
    height: 32px;
    min-width: 32px;
    min-height: 32px;
    max-width: 32px;
    max-height: 32px;
  }

  :host([size='lg']) {
    width: 40px;
    height: 40px;
    min-width: 40px;
    min-height: 40px;
    max-width: 40px;
    max-height: 40px;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* 內建 aui-tooltip 包裝器自動填滿宿主容器且維持等比例 */
  aui-tooltip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    aspect-ratio: 1 / 1;
    padding: 0;
    margin: 0;
    flex-shrink: 0;
  }

  aui-tooltip::part(trigger) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    aspect-ratio: 1 / 1;
    padding: 0;
    margin: 0;
    flex-shrink: 0;
  }

  /* ─── 核心圖示按鈕 (.icon-btn) ─── */
  .icon-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    aspect-ratio: 1 / 1;
    margin: 0;
    padding: 0 !important;
    line-height: 1;
    font-size: 0;
    font-family: inherit;
    border: 1px solid transparent;
    border-radius: var(--radius-sm, 6px);
    background: transparent;
    color: var(--color-text-secondary, #475569);
    cursor: pointer;
    user-select: none;
    outline: none;
    flex-shrink: 0;
    overflow: hidden;
    transition:
      background-color var(--transition-base, 150ms ease),
      border-color var(--transition-base, 150ms ease),
      box-shadow var(--transition-base, 150ms ease),
      color var(--transition-base, 150ms ease),
      transform var(--transition-fast, 100ms ease);
  }

  /* 尺寸精準等比控制 (Strict 1:1 Size Overrides) */
  .icon-btn--sm {
    width: 28px;
    height: 28px;
    min-width: 28px;
    min-height: 28px;
    max-width: 28px;
    max-height: 28px;
  }

  .icon-btn--md {
    width: 32px;
    height: 32px;
    min-width: 32px;
    min-height: 32px;
    max-width: 32px;
    max-height: 32px;
  }

  .icon-btn--lg {
    width: 40px;
    height: 40px;
    min-width: 40px;
    min-height: 40px;
    max-width: 40px;
    max-height: 40px;
  }

  /* ─── 形狀變體 (Shape Variations) ─── */
  .icon-btn--rounded {
    border-radius: var(--radius-sm, 6px);
  }

  .icon-btn--circle {
    border-radius: 50% !important;
  }

  .icon-btn--square {
    border-radius: 0 !important;
  }

  /* ─── 點擊反饋 (Active State - 保持穩定等比例無縮放變形) ─── */
  .icon-btn:active:not(:disabled):not(.is-disabled):not(.is-loading) {
    transform: none;
  }

  /* ─── 樣式變體 (Variants) 與清晰 Hover 回饋 ─── */

  /* 1. Ghost (預設：透明底、懸停高可視度半透明背景與線框) */
  .icon-btn--ghost {
    background: transparent;
    border-color: transparent;
    color: var(--color-text-secondary, #475569);
  }

  .icon-btn--ghost:hover:not(:disabled):not(.is-disabled):not(.is-active) {
    background: var(
      --aui-icon-btn-hover-bg,
      var(
        --aui-icon-btn-color-dim,
        color-mix(in srgb, var(--color-brand-600, #0f4c81) 12%, transparent)
      )
    );
    border-color: var(
      --aui-icon-btn-hover-border,
      var(
        --aui-icon-btn-color-border,
        color-mix(in srgb, var(--color-brand-600, #0f4c81) 22%, transparent)
      )
    );
    color: var(
      --aui-icon-btn-hover-color,
      var(--aui-icon-btn-color-text, var(--color-brand-text, #0f4c81))
    );
  }

  /* 2. Subtle (淺次級底色、懸停深色襯底) */
  .icon-btn--subtle {
    background: var(--color-surface, #f1f5f9);
    border-color: var(--color-border, #e2e8f0);
    color: var(--color-text-secondary, #475569);
  }

  .icon-btn--subtle:hover:not(:disabled):not(.is-disabled):not(.is-active) {
    background: var(
      --aui-icon-btn-hover-bg,
      var(
        --aui-icon-btn-color-dim,
        color-mix(in srgb, var(--color-brand-600, #0f4c81) 14%, transparent)
      )
    );
    border-color: var(
      --aui-icon-btn-hover-border,
      var(
        --aui-icon-btn-color-border,
        color-mix(in srgb, var(--color-brand-600, #0f4c81) 28%, transparent)
      )
    );
    color: var(
      --aui-icon-btn-hover-color,
      var(--aui-icon-btn-color-text, var(--color-brand-text, #0f4c81))
    );
    box-shadow: var(--shadow-sm, 0 1px 3px rgb(0 0 0 / 8%));
  }

  /* 3. Outline (清晰線框與微白底) */
  .icon-btn--outline {
    background: var(--color-base, #ffffff);
    border-color: var(--color-ghost-border, #cbd5e1);
    color: var(--color-text-secondary, #475569);
  }

  .icon-btn--outline:hover:not(:disabled):not(.is-disabled):not(.is-active) {
    border-color: var(
      --aui-icon-btn-hover-border,
      var(--aui-icon-btn-color-border, var(--color-brand-500, #1b6ca8))
    );
    background: var(
      --aui-icon-btn-hover-bg,
      var(
        --aui-icon-btn-color-dim,
        color-mix(in srgb, var(--color-brand-600, #0f4c81) 10%, transparent)
      )
    );
    color: var(
      --aui-icon-btn-hover-color,
      var(--aui-icon-btn-color-text, var(--color-brand-text, #0f4c81))
    );
    box-shadow: var(--shadow-sm, 0 1px 3px rgb(0 0 0 / 8%));
  }

  /* 4. Primary (海軍藍實心底、懸停加亮與發光) */
  .icon-btn--primary {
    background: var(--color-brand-600, #0f4c81);
    color: var(--color-on-solid, #ffffff);
    box-shadow: 0 1px 2px color-mix(in srgb, var(--color-brand-600, #0f4c81) 20%, transparent);
  }

  .icon-btn--primary:hover:not(:disabled):not(.is-disabled):not(.is-active) {
    background: var(--color-brand-700, #0a3356);
    filter: brightness(1.1);
    box-shadow: 0 2px 6px color-mix(in srgb, var(--color-brand-600, #0f4c81) 35%, transparent);
  }

  /* 5. Danger (破壞性操作) */
  .icon-btn--danger {
    background: transparent;
    border-color: transparent;
    color: var(--color-danger, #ef4444);
  }

  .icon-btn--danger:hover:not(:disabled):not(.is-disabled):not(.is-active) {
    background: var(
      --aui-icon-btn-hover-bg,
      var(--color-danger-dim, color-mix(in srgb, #ef4444 10%, transparent))
    );
    border-color: var(
      --aui-icon-btn-hover-border,
      var(--color-danger-border, color-mix(in srgb, #ef4444 25%, transparent))
    );
    color: var(--aui-icon-btn-hover-color, var(--color-danger-hover, #dc2626));
  }

  /* ─── 色彩語意控制 (Color Attribute & Semantic Theme Hooks) ─── */
  /* 支援 color="brand" | "accent" | "success" | "warning" | "danger" | "info" | "purple" | "neutral" */
  :host([color='brand']),
  .icon-btn--color-brand {
    --aui-icon-btn-color-dim: var(
      --color-brand-dim,
      color-mix(in srgb, var(--color-brand-600, #0f4c81) 12%, transparent)
    );
    --aui-icon-btn-color-border: var(
      --color-brand-border,
      color-mix(in srgb, var(--color-brand-600, #0f4c81) 22%, transparent)
    );
    --aui-icon-btn-color-text: var(--color-brand-text, #0f4c81);
  }

  :host([color='accent']),
  .icon-btn--color-accent {
    --aui-icon-btn-color-dim: var(--color-accent-dim, color-mix(in srgb, #f59e0b 14%, transparent));
    --aui-icon-btn-color-border: var(
      --color-accent-border,
      color-mix(in srgb, #f59e0b 30%, transparent)
    );
    --aui-icon-btn-color-text: var(--color-accent-text, #92400e);
  }

  :host([color='warning']),
  .icon-btn--color-warning {
    --aui-icon-btn-color-dim: var(
      --color-warning-dim,
      color-mix(in srgb, #f59e0b 14%, transparent)
    );
    --aui-icon-btn-color-border: var(
      --color-warning-border,
      color-mix(in srgb, #f59e0b 30%, transparent)
    );
    --aui-icon-btn-color-text: var(--color-warning-text, #92400e);
  }

  :host([color='success']),
  .icon-btn--color-success {
    --aui-icon-btn-color-dim: var(
      --color-success-dim,
      color-mix(in srgb, #10b981 10%, transparent)
    );
    --aui-icon-btn-color-border: var(
      --color-success-border,
      color-mix(in srgb, #10b981 28%, transparent)
    );
    --aui-icon-btn-color-text: var(--color-success-text, #047857);
  }

  :host([color='danger']),
  .icon-btn--color-danger {
    --aui-icon-btn-color-dim: var(--color-danger-dim, color-mix(in srgb, #ef4444 10%, transparent));
    --aui-icon-btn-color-border: var(
      --color-danger-border,
      color-mix(in srgb, #ef4444 25%, transparent)
    );
    --aui-icon-btn-color-text: var(--color-danger-text, #b91c1c);
  }

  :host([color='info']),
  .icon-btn--color-info {
    --aui-icon-btn-color-dim: var(--color-info-dim, color-mix(in srgb, #0284c7 12%, transparent));
    --aui-icon-btn-color-border: var(
      --color-info-border,
      color-mix(in srgb, #0284c7 25%, transparent)
    );
    --aui-icon-btn-color-text: var(--color-info-text, #0369a1);
  }

  :host([color='purple']),
  .icon-btn--color-purple {
    --aui-icon-btn-color-dim: var(--color-purple-dim, color-mix(in srgb, #8b5cf6 12%, transparent));
    --aui-icon-btn-color-border: var(
      --color-purple-border,
      color-mix(in srgb, #8b5cf6 25%, transparent)
    );
    --aui-icon-btn-color-text: var(--color-purple-text, #6d28d9);
  }

  :host([color='neutral']),
  .icon-btn--color-neutral {
    --aui-icon-btn-color-dim: var(
      --color-neutral-dim,
      color-mix(in srgb, var(--color-text-secondary, #475569) 14%, transparent)
    );
    --aui-icon-btn-color-border: var(
      --color-neutral-border,
      color-mix(in srgb, var(--color-text-secondary, #475569) 24%, transparent)
    );
    --aui-icon-btn-color-text: var(--color-neutral-text, #334155);
  }

  /* ─── 成功回饋狀態 (Active & Success Feedback - 翡翠綠 Success 主題) ─── */
  .icon-btn.is-active,
  .icon-btn.is-success {
    background: var(--color-success-dim, color-mix(in srgb, #10b981 10%, transparent)) !important;
    color: var(--color-success-text, #047857) !important;
    border-color: var(
      --color-success-border,
      color-mix(in srgb, #10b981 28%, transparent)
    ) !important;
    box-shadow: 0 0 0 3px
      color-mix(
        in srgb,
        var(--color-success-border, color-mix(in srgb, #10b981 28%, transparent)) 40%,
        transparent
      ) !important;
    animation: pulse-ring 600ms cubic-bezier(0.25, 1, 0.5, 1);
  }

  /* 錯誤反饋狀態 */
  .icon-btn.is-error {
    background: var(--color-danger-dim, color-mix(in srgb, #ef4444 10%, transparent)) !important;
    color: var(--color-danger, #ef4444) !important;
    border-color: var(
      --color-danger-border,
      color-mix(in srgb, #ef4444 25%, transparent)
    ) !important;
  }

  /* ─── Focus 雙層無障礙焦點環 ─── */
  .icon-btn:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-brand-500, #1b6ca8) 25%, transparent);
  }

  .icon-btn:focus:not(:focus-visible) {
    outline: none;
    box-shadow: none;
  }

  /* ─── 停用狀態 ─── */
  .icon-btn:disabled,
  .icon-btn.is-disabled {
    opacity: 0.45;
    cursor: not-allowed;
    pointer-events: none;
    box-shadow: none;
    transform: none;
  }

  /* ─── 圖示容器與尺寸 (Icon Sizing) ─── */
  .icon-wrapper {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 18px;
    height: 18px;
    min-width: 18px;
    min-height: 18px;
    max-width: 18px;
    max-height: 18px;
    aspect-ratio: 1 / 1;
    margin: 0;
    padding: 0;
    pointer-events: none;
    flex-shrink: 0;
  }

  .icon-btn--sm .icon-wrapper {
    width: 14px;
    height: 14px;
    min-width: 14px;
    min-height: 14px;
    max-width: 14px;
    max-height: 14px;
  }

  .icon-btn--md .icon-wrapper {
    width: 18px;
    height: 18px;
    min-width: 18px;
    min-height: 18px;
    max-width: 18px;
    max-height: 18px;
  }

  .icon-btn--lg .icon-wrapper {
    width: 22px;
    height: 22px;
    min-width: 22px;
    min-height: 22px;
    max-width: 22px;
    max-height: 22px;
  }

  .icon-wrapper svg {
    width: 100%;
    height: 100%;
    aspect-ratio: 1 / 1;
    display: block;
    flex-shrink: 0;
  }

  .icon-wrapper ::slotted(*) {
    width: 100%;
    height: 100%;
    aspect-ratio: 1 / 1;
    display: block;
    box-sizing: border-box;
  }

  /* ─── 狀態分層動畫 (State Layers & Smooth Cross-fade) ─── */
  .icon-layer {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    aspect-ratio: 1 / 1;
    transition: opacity var(--transition-base, 150ms ease);
  }

  /* 靜態閒置圖示 (Idle) */
  .icon-layer--idle {
    opacity: 1;
  }

  .icon-layer--idle.is-hidden {
    opacity: 0;
    pointer-events: none;
  }

  /* 成功微動態圖示 (Success Checkmark) */
  .icon-layer--success {
    opacity: 0;
    pointer-events: none;
  }

  .icon-layer--success.is-visible {
    opacity: 1;
    pointer-events: auto;
  }

  /* 載入中 Spinner 圖示 */
  .icon-layer--loading {
    opacity: 0;
    pointer-events: none;
  }

  .icon-layer--loading.is-visible {
    opacity: 1;
    pointer-events: auto;
  }

  /* Spinner 動畫由共用的 spinnerStyles（src/internal/spinner.ts）提供 */

  @keyframes pulse-ring {
    0% {
      box-shadow: 0 0 0 0 var(--color-success-border, color-mix(in srgb, #10b981 28%, transparent));
    }
    60% {
      box-shadow: 0 0 0 6px transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }

  /* ─── 螢幕閱讀器專用即時播報 (Screen Reader Only) ─── */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  /* ─── 無障礙動態降級：減少動畫 ─── */
  @media (prefers-reduced-motion: reduce) {
    .icon-btn,
    .icon-layer {
      transition: none !important;
    }

    .icon-btn.is-active,
    .icon-btn.is-success {
      animation: none !important;
    }
  }
`});var vo=u(()=>{bo()});function il(t){try{let e=new URL(t,document.baseURI);return el.has(e.protocol)?e:null}catch{return null}}var Ri,tl,el,R,yo=u(()=>{_();M();N();Z();as();ro();hi();ui();vo();O();Ri={copy:{label:"\u8907\u88FD",icon:p`
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
      </svg>
    `},download:{label:"\u4E0B\u8F09",icon:p`
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
    `},check:{label:"\u78BA\u8A8D",icon:p`
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    `},close:{label:"\u95DC\u9589",icon:p`
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    `},refresh:{label:"\u91CD\u65B0\u6574\u7406",icon:p`
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
      </svg>
    `},external:{label:"\u53E6\u958B\u65B0\u8996\u7A97",icon:p`
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
        <polyline points="15 3 21 3 21 9"></polyline>
        <line x1="10" y1="14" x2="21" y2="3"></line>
      </svg>
    `},more:{label:"\u66F4\u591A\u9078\u9805",icon:p`
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="1.5"></circle>
        <circle cx="19" cy="12" r="1.5"></circle>
        <circle cx="5" cy="12" r="1.5"></circle>
      </svg>
    `}},tl={copy:"\u5DF2\u8907\u88FD\uFF01",download:"\u5DF2\u4E0B\u8F09\uFF01"},el=new Set(["http:","https:","blob:","data:"]);R=class extends x{static{this.styles=[se,ns]}static{this.shadowRootOptions={...x.shadowRootOptions,delegatesFocus:!0}}[Wt](t){this.popupTrigger=t}constructor(){super(),this.feedbackTimer=null,this.variant="ghost",this.color="brand",this.size="md",this.shape="rounded",this.action="none",this.copyValue="",this.downloadUrl="",this.downloadFilename="",this.tooltip="",this.successTooltip="",this.tooltipPlacement="top",this.noTooltip=!1,this.label="",this.disabled=!1,this.loading=!1,this.active=!1,this.status="idle",this.feedbackDuration=2e3,this.announcement="",this.popupTrigger=null,this.copying=!1,this.handleHostClick=async t=>{if(ci(t,this.disabled||this.isBusy))return;let e=this.computeEffectiveAction();e==="copy"?(t.preventDefault(),await this.copy()):e==="download"&&(t.preventDefault(),await this.download())},this.addEventListener("click",this.handleHostClick,{capture:!0})}disconnectedCallback(){super.disconnectedCallback(),this.feedbackTimer&&this.resetFeedback()}computeEffectiveAction(){return this.action&&this.action!=="none"?this.action:this.preset==="copy"||this.preset==="download"?this.preset:this.copyValue?"copy":this.downloadUrl?"download":"none"}computeSuccessTooltip(){return this.successTooltip||tl[this.computeEffectiveAction()]||"\u64CD\u4F5C\u6210\u529F\uFF01"}computeIdleTooltip(){return this.tooltip||(this.preset?Ri[this.preset]?.label:"")||""}computeAriaLabel(){return this.label||this.computeIdleTooltip()||"\u6309\u9215"}get isBusy(){return this.loading||this.status==="loading"}get hasTooltip(){return!this.noTooltip&&!!(this.tooltip||this.preset)}async copy(){if(this.disabled||this.isBusy||this.copying)return!1;let t=this.copyValue;this.copying=!0;try{if(!t)throw Error("\u6C92\u6709\u53EF\u8907\u88FD\u7684\u5167\u5BB9\uFF1Acopy-value \u70BA\u7A7A");if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(t);else{let e=document.createElement("textarea");e.value=t,e.style.position="fixed",e.style.left="-9999px",e.style.top="-9999px",e.setAttribute("readonly",""),this.renderRoot.appendChild(e);let i=!1;try{e.select(),i=document.execCommand("copy")}finally{e.remove()}if(!i)throw Error("execCommand copy failed")}return this.isConnected&&(this.triggerFeedback("success"),this.dispatchEvent(new CustomEvent("aui-copy",{detail:{value:t},bubbles:!0,composed:!0}))),!0}catch(e){return this.isConnected&&(this.triggerFeedback("error"),this.dispatchEvent(new CustomEvent("aui-copy-error",{detail:{error:e},bubbles:!0,composed:!0}))),!1}finally{this.copying=!1}}async download(){if(this.disabled||this.isBusy)return!1;let t=this.downloadUrl,e=t?il(t):null;if(t&&!e)return this.triggerFeedback("error"),this.dispatchEvent(new CustomEvent("aui-download-error",{detail:{url:t,error:Error(`\u4E0D\u5141\u8A31\u7684\u4E0B\u8F09\u7DB2\u5740\u5354\u5B9A\uFF1A${t}`)},bubbles:!0,composed:!0})),!1;let i=new CustomEvent("aui-download",{detail:{url:t,filename:this.downloadFilename},bubbles:!0,composed:!0,cancelable:!0});if(this.dispatchEvent(i),i.defaultPrevented||!e)return!1;let o=document.createElement("a");return o.href=e.href,(e.protocol==="http:"||e.protocol==="https:")&&e.origin!==window.location.origin?(o.target="_blank",o.rel="noopener noreferrer"):o.download=this.downloadFilename,document.body.appendChild(o),o.click(),document.body.removeChild(o),this.triggerFeedback("success"),!0}triggerFeedback(t="success"){this.clearFeedbackTimer(),this.setStatus(t),this.hasTooltip&&this.showTooltipTemporarily(),this.feedbackTimer=window.setTimeout(()=>this.resetFeedback(),this.feedbackDuration)}resetFeedback(){this.clearFeedbackTimer(),this.setStatus("idle"),this.hideTooltipIfShown()}clearFeedbackTimer(){this.feedbackTimer&&=(window.clearTimeout(this.feedbackTimer),null)}setStatus(t){let e=this.status;this.status=t,this.announcement=t==="success"?this.computeSuccessTooltip():t==="error"?"\u64CD\u4F5C\u5931\u6557":"",e!==t&&this.dispatchEvent(new CustomEvent("aui-status-change",{detail:{status:t,previousStatus:e},bubbles:!0,composed:!0}))}showTooltipTemporarily(){this.tooltipElement&&!this.tooltipElement.disabled&&this.tooltipElement.show()}hideTooltipIfShown(){this.tooltipElement?.hide()}renderIdleIcon(){return this.preset&&Ri[this.preset]?Ri[this.preset].icon:p`
      <slot name="icon">
        <slot></slot>
      </slot>
    `}renderSuccessIcon(){return p` <slot name="success-icon"> ${Ri.check.icon} </slot> `}renderLoadingIcon(){return p` <slot name="loading-icon"> ${re} </slot> `}render(){let t=this.isBusy,e=this.disabled||t,i=this.status==="success",o=this.status==="error",r=i?this.computeSuccessTooltip():this.computeIdleTooltip(),s=this.computeAriaLabel(),n=Ce(this.popupTrigger),c=p`
      <button
        part="button"
        class=${S({"icon-btn":!0,[`icon-btn--${this.variant}`]:!0,[`icon-btn--${this.size}`]:!0,[`icon-btn--${this.shape}`]:!0,[`icon-btn--color-${this.color}`]:!!this.color,"is-active":this.active||i,"is-success":i,"is-error":o,"is-loading":t,"is-disabled":this.disabled})}
        type="button"
        ?disabled=${this.disabled}
        aria-label=${s}
        aria-busy=${t?"true":"false"}
        aria-disabled=${e?"true":"false"}
        aria-haspopup=${$(n.hasPopup)}
        aria-expanded=${$(n.expanded)}
        .ariaControlsElements=${n.controls}
      >
        <span class="icon-wrapper" part="icon-wrapper">
          <!-- 1. 閒置圖示層 -->
          <span
            part="idle-icon"
            class=${S({"icon-layer":!0,"icon-layer--idle":!0,"is-hidden":i||t})}
            aria-hidden="true"
          >
            ${this.renderIdleIcon()}
          </span>

          <!-- 2. 成功打勾圖示層 -->
          <span
            part="success-icon"
            class=${S({"icon-layer":!0,"icon-layer--success":!0,"is-visible":i})}
            aria-hidden="true"
          >
            ${this.renderSuccessIcon()}
          </span>

          <!-- 3. 載入中 Spinner 圖示層 -->
          <span
            part="loading-icon"
            class=${S({"icon-layer":!0,"icon-layer--loading":!0,"is-visible":t})}
            aria-hidden="true"
          >
            ${this.renderLoadingIcon()}
          </span>
        </span>
      </button>
    `,d=p`
      <span class="sr-only" role="status" aria-live="polite">${this.announcement}</span>
    `;return this.hasTooltip&&r?p`
        <aui-tooltip
          part="tooltip"
          .content=${r}
          .placement=${this.tooltipPlacement}
          ?disabled=${this.disabled}
        >
          ${c}
        </aui-tooltip>
        ${d}
      `:p`${c}${d}`}};a([P("aui-tooltip")],R.prototype,"tooltipElement",void 0),a([l({type:String,reflect:!0})],R.prototype,"variant",void 0),a([l({type:String,reflect:!0})],R.prototype,"color",void 0),a([l({type:String,reflect:!0})],R.prototype,"size",void 0),a([l({type:String,reflect:!0})],R.prototype,"shape",void 0),a([l({type:String,reflect:!0})],R.prototype,"preset",void 0),a([l({type:String,reflect:!0})],R.prototype,"action",void 0),a([l({type:String,attribute:"copy-value"})],R.prototype,"copyValue",void 0),a([l({type:String,attribute:"download-url"})],R.prototype,"downloadUrl",void 0),a([l({type:String,attribute:"download-filename"})],R.prototype,"downloadFilename",void 0),a([l({type:String})],R.prototype,"tooltip",void 0),a([l({type:String,attribute:"success-tooltip"})],R.prototype,"successTooltip",void 0),a([l({type:String,attribute:"tooltip-placement"})],R.prototype,"tooltipPlacement",void 0),a([l({type:Boolean,attribute:"no-tooltip"})],R.prototype,"noTooltip",void 0),a([l({type:String,reflect:!0})],R.prototype,"label",void 0),a([l({type:Boolean,reflect:!0})],R.prototype,"disabled",void 0),a([l({type:Boolean,reflect:!0})],R.prototype,"loading",void 0),a([l({type:Boolean,reflect:!0})],R.prototype,"active",void 0),a([l({type:String,reflect:!0})],R.prototype,"status",void 0),a([l({type:Number,attribute:"feedback-duration"})],R.prototype,"feedbackDuration",void 0),a([A()],R.prototype,"announcement",void 0),a([A()],R.prototype,"popupTrigger",void 0),customElements.get("aui-icon-button")||customElements.define("aui-icon-button",R)});var ol,ls,ds,cs,de,It,rl,pe,ps,Di,Mi=u(()=>{ht();({I:ol}=pr),ls=t=>t,ds=t=>t.strings===void 0,cs=()=>document.createComment(""),de=(t,e,i)=>{let o=t._$AA.parentNode,r=e===void 0?t._$AB:e._$AA;if(i===void 0){let s=o.insertBefore(cs(),r),n=o.insertBefore(cs(),r);i=new ol(s,n,t,t.options)}else{let s=i._$AB.nextSibling,n=i._$AM,c=n!==t;if(c){let d;i._$AQ?.(t),i._$AM=t,i._$AP!==void 0&&(d=t._$AU)!==n._$AU&&i._$AP(d)}if(s!==r||c){let d=i._$AA;for(;d!==s;){let m=ls(d).nextSibling;ls(o).insertBefore(d,r),d=m}}}return i},It=(t,e,i=t)=>(t._$AI(e,i),t),rl={},pe=(t,e=rl)=>t._$AH=e,ps=t=>t._$AH,Di=t=>{t._$AR(),t._$AA.remove()}});var Fe,hs=u(()=>{ht();ie();Mi();Fe=vt(class extends nt{constructor(t){if(super(t),t.type!==Q.PROPERTY&&t.type!==Q.ATTRIBUTE&&t.type!==Q.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ds(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===q||e===v)return e;let i=t.element,o=t.name;if(t.type===Q.PROPERTY){if(e===i[o])return q}else if(t.type===Q.BOOLEAN_ATTRIBUTE){if(!!e===i.hasAttribute(o))return q}else if(t.type===Q.ATTRIBUTE&&i.getAttribute(o)===e+"")return q;return pe(t),e}})});var xo=u(()=>{hs()});var us,ms=u(()=>{_();us=w`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 輸入框本體（單行 input 與多行 textarea 共用） ─── */
  .control {
    display: block;
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 12px 14px;
    font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, 'SF Mono', 'Menlo', monospace);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-primary, #0f172a);
    background: var(--color-base, #ffffff);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-md, 8px);
    outline: none;
    overflow-wrap: break-word;
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-base, 150ms ease),
      box-shadow var(--transition-base, 150ms ease),
      color var(--transition-theme, 200ms ease);
  }

  textarea.control {
    min-height: calc(1.5em + 26px); /* 至少一行文字 + 上下內距與邊框 */
    resize: vertical;
  }

  .control::placeholder {
    color: var(--color-text-muted, #64748b);
    opacity: 1;
  }

  /* ─── Focus 雙層光環：品牌色邊框 + 3px 淡色光暈 ─── */
  .control:focus {
    border-color: var(--color-brand-600, #0f4c81);
    box-shadow: 0 0 0 3px var(--color-brand-dim, color-mix(in srgb, #0f4c81 12%, transparent));
  }

  /* ─── 錯誤狀態：明確設定 invalid，或使用者操作後未通過驗證 ─── */
  .control--invalid,
  .control:user-invalid {
    border-color: var(--color-danger, #ef4444);
  }

  .control--invalid:focus,
  .control:user-invalid:focus {
    border-color: var(--color-danger, #ef4444);
    box-shadow: 0 0 0 3px var(--color-danger-dim, color-mix(in srgb, #ef4444 10%, transparent));
  }

  /* ─── 唯讀與停用 ─── */
  .control:read-only:not(:disabled) {
    background: var(--color-surface, #f1f5f9);
  }

  .control:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    resize: none;
  }

  /* ─── 螢幕閱讀器專用文字（標題與描述的無障礙關聯） ─── */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  /* ─── 無障礙動態降級：減少動畫 ─── */
  @media (prefers-reduced-motion: reduce) {
    .control {
      transition: none;
    }
  }

  /*
   * 強制色彩（Windows 高對比）：box-shadow 會被移除、邊框顏色被統一成系統色，
   * 焦點光環因此消失，改以 outline 呈現（WCAG 2.4.7）
   */
  @media (forced-colors: active) {
    .control:focus {
      outline: 2px solid Highlight;
      outline-offset: 1px;
    }
  }
`});var fs,Oi,wo=u(()=>{io();fs="data-aui-form-value",Oi=class{constructor(t,e){this.host=t,this.onFallbackReset=e,this.submitValue=null,this.fallbackInput=null,this.fallbackForm=null,this.handleFallbackReset=i=>{queueMicrotask(()=>{i.defaultPrevented||this.onFallbackReset()})},this.internals=ai(t),t.addController(this)}get form(){return this.internals?this.internals.form:Ee(this.host)}setValue(t,e=!0){this.submitValue=t,this.internals?.setFormValue(t,e?t:null),this.fallbackInput&&t!==null&&(this.fallbackInput.value=t)}hostConnected(){this.bindFallbackForm()}bindFallbackForm(){if(this.internals)return;let t=this.host.isConnected?Ee(this.host):null;t!==this.fallbackForm&&(this.fallbackForm?.removeEventListener("reset",this.handleFallbackReset),this.fallbackForm=t,t?.addEventListener("reset",this.handleFallbackReset))}hostDisconnected(){this.fallbackForm?.removeEventListener("reset",this.handleFallbackReset),this.fallbackForm=null}hostUpdated(){this.bindFallbackForm(),this.syncFallbackInput()}syncFallbackInput(){if(this.internals)return;let{host:t}=this;if(!t.name||this.submitValue===null){this.fallbackInput?.remove(),this.fallbackInput=null;return}let e=this.fallbackInput??=t.querySelector(`:scope > input[${fs}]`)??document.createElement("input");e.type="hidden",e.setAttribute(fs,""),e.name=t.name,e.value=this.submitValue,e.disabled=t.disabled;let i=t.getAttribute("form");i?e.setAttribute("form",i):e.removeAttribute("form"),e.parentNode!==t&&t.append(e)}}});var sl,I,_o=u(()=>{_();M();N();Z();xo();ms();wo();oo();O();sl=new Set(["text","email","url","search","tel","password"]),I=class extends x{static{this.styles=us}static{this.shadowRootOptions={...x.shadowRootOptions,delegatesFocus:!0}}static{this.formAssociated=!0}constructor(){super(),this.formControl=new Oi(this,()=>this.formResetCallback()),this.currentValue="",this.dirty=!1,this.customValidityMessage="",this.formDisabled=!1,this.userInvalid=!1,this.defaultValue="",this.name="",this.type="text",this.multiline=!1,this.rows=3,this.placeholder="",this.label="",this.description="",this.disabled=!1,this.readOnly=!1,this.required=!1,this.invalid=!1,this.handleInvalid=()=>{this.userInvalid=!0},this.handleInput=t=>{this.value=t.target.value,this.syncValidity()},this.handleChange=t=>{this.value=t.target.value,this.dispatchEvent(new Event("change",{bubbles:!0}))},this.handleKeydown=t=>{t.key!=="Enter"||t.isComposing||t.keyCode===229||t.shiftKey||t.ctrlKey||t.altKey||t.metaKey||li(t,()=>{let e=this.form;e&&this.isConnected&&!this.isDisabled&&Cr(e)})},this.addEventListener("invalid",this.handleInvalid)}get internals(){return this.formControl.internals}get value(){return this.currentValue}set value(t){this.dirty=!0,this.applyValue(t)}get form(){return this.formControl.form}get validity(){return this.internals?.validity??this.control?.validity}get validationMessage(){return this.internals?.validationMessage??this.control?.validationMessage??""}get willValidate(){return this.internals?.willValidate??this.control?.willValidate??!1}checkValidity(){return this.internals?.checkValidity()??this.control?.checkValidity()??!0}reportValidity(){return this.internals?.reportValidity()??this.control?.reportValidity()??!0}setCustomValidity(t){this.customValidityMessage=t,this.syncValidity()}clear(){this.isDisabled||this.readOnly||!this.value||(this.value="",this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0})))}formResetCallback(){this.dirty=!1,this.userInvalid=!1,this.applyValue(this.defaultValue)}formDisabledCallback(t){this.formDisabled=t}formStateRestoreCallback(t){typeof t=="string"&&(this.value=t)}get isDisabled(){return this.disabled||this.formDisabled}applyValue(t){let e=this.currentValue;this.currentValue=String(t??""),this.syncFormValue();let i=this.control;i&&i.value!==this.currentValue&&(i.value=this.currentValue),this.syncValidity(),this.requestUpdate("value",e)}syncFormValue(){let t=this.type!=="password"&&this.autocomplete!=="off";this.formControl.setValue(this.currentValue,t)}syncValidity(){let t=this.control;t&&(t.setCustomValidity(this.customValidityMessage),(t.validity.valid||!t.willValidate)&&(this.userInvalid=!1),this.internals&&(t.validity.valid||!t.willValidate?this.internals.setValidity({}):this.internals.setValidity(t.validity,t.validationMessage,t)))}willUpdate(t){t.has("defaultValue")&&!this.dirty?this.applyValue(this.defaultValue):(t.has("type")||t.has("autocomplete"))&&this.syncFormValue()}updated(){this.syncValidity()}render(){let t=this.isDisabled,e=S({control:!0,"control--invalid":this.invalid||this.userInvalid}),i=this.description?"description":void 0,o=this.invalid||this.userInvalid?"true":void 0,r=this.placeholder||void 0,s=this.multiline?p`
          <textarea
            id="control"
            part="control"
            class=${e}
            .value=${Fe(this.value)}
            rows=${this.rows}
            placeholder=${$(r)}
            minlength=${$(this.minLength)}
            maxlength=${$(this.maxLength)}
            autocomplete=${$(this.autocomplete)}
            aria-describedby=${$(i)}
            aria-invalid=${$(o)}
            ?disabled=${t}
            ?readonly=${this.readOnly}
            ?required=${this.required}
            @input=${this.handleInput}
            @change=${this.handleChange}
            @invalid=${this.handleInvalid}
          ></textarea>
        `:p`
          <input
            id="control"
            part="control"
            class=${e}
            type=${sl.has(this.type)?this.type:"text"}
            .value=${Fe(this.value)}
            placeholder=${$(r)}
            minlength=${$(this.minLength)}
            maxlength=${$(this.maxLength)}
            pattern=${$(this.pattern)}
            autocomplete=${$(this.autocomplete)}
            aria-describedby=${$(i)}
            aria-invalid=${$(o)}
            ?disabled=${t}
            ?readonly=${this.readOnly}
            ?required=${this.required}
            @input=${this.handleInput}
            @change=${this.handleChange}
            @invalid=${this.handleInvalid}
            @keydown=${this.handleKeydown}
          />
        `;return p`
      ${this.label?p`<label class="sr-only" for="control">${this.label}</label>`:v}
      ${s}
      ${this.description?p`<span id="description" class="sr-only">${this.description}</span>`:v}
    `}};a([P(".control")],I.prototype,"control",void 0),a([A()],I.prototype,"formDisabled",void 0),a([A()],I.prototype,"userInvalid",void 0),a([l({attribute:!1})],I.prototype,"value",null),a([l({attribute:"value"})],I.prototype,"defaultValue",void 0),a([l({type:String,reflect:!0})],I.prototype,"name",void 0),a([l({type:String,reflect:!0})],I.prototype,"type",void 0),a([l({type:Boolean,reflect:!0})],I.prototype,"multiline",void 0),a([l({type:Number})],I.prototype,"rows",void 0),a([l({type:String})],I.prototype,"placeholder",void 0),a([l({type:String})],I.prototype,"label",void 0),a([l({type:String})],I.prototype,"description",void 0),a([l({type:Boolean,reflect:!0})],I.prototype,"disabled",void 0),a([l({type:Boolean,reflect:!0,attribute:"readonly"})],I.prototype,"readOnly",void 0),a([l({type:Boolean,reflect:!0})],I.prototype,"required",void 0),a([l({type:Boolean,reflect:!0})],I.prototype,"invalid",void 0),a([l({type:Number,attribute:"minlength"})],I.prototype,"minLength",void 0),a([l({type:Number,attribute:"maxlength"})],I.prototype,"maxLength",void 0),a([l({type:String})],I.prototype,"pattern",void 0),a([l({type:String})],I.prototype,"autocomplete",void 0),customElements.get("aui-input")||customElements.define("aui-input",I)});var gs,bs=u(()=>{_();gs=w`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 標題列：左側標題、右側快捷操作鈕 ─── */
  .field__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm, 8px);
    min-height: 32px; /* 保持包含操作鈕時高度一致，避免晃動 */
    margin-bottom: var(--space-xs, 4px);
  }

  .field__head--empty {
    display: none;
  }

  .field__label {
    display: block;
    min-width: 0;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-medium, 500);
    line-height: var(--leading-normal, 1.5);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-text-secondary, #475569);
    overflow-wrap: break-word;
    transition: color var(--transition-theme, 200ms ease);
  }

  .field__actions {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: var(--space-xs, 4px);
    margin-left: auto;
  }

  /* ─── 次要描述 ─── */
  .field__description {
    margin-top: var(--space-xs, 4px);
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-xs, 0.75rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    overflow-wrap: break-word;
    transition: color var(--transition-theme, 200ms ease);
  }

  @media (prefers-reduced-motion: reduce) {
    .field__label,
    .field__description {
      transition: none;
    }
  }
`});var vs=u(()=>{yo()});function al(t){for(let e=t.closest("fieldset");e;e=e.parentElement?.closest("fieldset")??null)if(e.disabled&&!e.querySelector(":scope > legend")?.contains(t))return!0;return!1}var nl,ys,xs,it,ws=u(()=>{_();M();N();Z();bs();vs();O();nl=new Set(["aui-input","aui-output","aui-segmented"]),ys=t=>customElements.get(t.localName)!==void 0;xs=t=>t?.localName==="aui-input",it=class extends x{constructor(...t){super(...t),this.label="",this.description="",this.copyable=!1,this.clearable=!1,this.copyLabel="\u8907\u88FD",this.copiedLabel="\u5DF2\u8907\u88FD\uFF01",this.clearLabel="\u6E05\u9664",this.control=null,this.clearDisabled=!0,this.hasSlottedActions=!1,this.controlObserver=new MutationObserver(()=>this.syncClearDisabled()),this.handleDefaultSlotChange=e=>{this.linkControl(e.target.assignedElements({flatten:!0}))},this.handleActionsSlotChange=e=>{this.hasSlottedActions=e.target.assignedNodes().length>0},this.handleLabelClick=()=>{this.control?.focus()},this.handleCopy=e=>{let i=e.currentTarget;i.copyValue=this.control?.value??"",i.copy()},this.handleClear=()=>{let e=this.control;xs(e)&&(e.clear(),e.focus())}}static{this.styles=gs}connectedCallback(){super.connectedCallback(),this.control&&(this.observeControl(this.control),this.syncClearDisabled())}disconnectedCallback(){super.disconnectedCallback(),this.controlObserver.disconnect()}observeControl(t){let e={attributes:!0,attributeFilter:["disabled","readonly"]};this.controlObserver.observe(t,e);for(let i=t.closest("fieldset");i;i=i.parentElement?.closest("fieldset")??null)this.controlObserver.observe(i,e);ys(t)||customElements.whenDefined(t.localName).then(()=>{this.control===t&&this.syncClearDisabled()})}syncClearDisabled(){let t=this.control;this.clearDisabled=!xs(t)||!ys(t)||t.disabled||al(t)||t.readOnly}linkControl(t){let e=t.find(o=>nl.has(o.localName))??null;if(e===this.control)return;let i=this.control;i&&(this.label&&i.label===this.label&&(i.label=""),this.description&&i.description===this.description&&(i.description="")),this.controlObserver.disconnect(),this.control=e,e&&this.observeControl(e),this.syncClearDisabled()}willUpdate(){if(!this.hasUpdated){let t=[...this.children];this.hasSlottedActions=t.some(e=>e.slot==="actions"),this.linkControl(t.filter(e=>!e.slot))}}updated(t){let e=this.control;e&&(this.pushText(e,"label",t),this.pushText(e,"description",t))}pushText(t,e,i){if(!i.has("control")&&!i.has(e))return;let o=this[e],r=i.get(e);o?t[e]=o:r&&t[e]===r&&(t[e]="")}render(){let t=this.control?"true":void 0,e=!!this.label||this.copyable||this.clearable||this.hasSlottedActions,i=this.label?` ${this.label}`:"";return p`
      <div part="head" class=${S({field__head:!0,"field__head--empty":!e})}>
        ${this.label?p`
                <span
                  part="label"
                  class="field__label"
                  aria-hidden=${$(t)}
                  @click=${this.handleLabelClick}
                  >${this.label}</span
                >
              `:v}
        <div part="actions" class="field__actions">
          <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          ${this.copyable?p`
                  <aui-icon-button
                    part="copy-button"
                    preset="copy"
                    action="custom"
                    label=${`${this.copyLabel||"\u8907\u88FD"}${i}`}
                    success-tooltip=${this.copiedLabel||"\u5DF2\u8907\u88FD\uFF01"}
                    @click=${this.handleCopy}
                  ></aui-icon-button>
                `:v}
          ${this.clearable?p`
                  <aui-icon-button
                    part="clear-button"
                    preset="close"
                    tooltip=${this.clearLabel||"\u6E05\u9664"}
                    label=${`${this.clearLabel||"\u6E05\u9664"}${i}`}
                    ?disabled=${this.clearDisabled}
                    @click=${this.handleClear}
                  ></aui-icon-button>
                `:v}
        </div>
      </div>
      <slot @slotchange=${this.handleDefaultSlotChange}></slot>
      ${this.description?p`
              <div
                part="description"
                class="field__description"
                aria-hidden=${$(t)}
              >
                ${this.description}
              </div>
            `:v}
    `}};a([l({type:String})],it.prototype,"label",void 0),a([l({type:String})],it.prototype,"description",void 0),a([l({type:Boolean,reflect:!0})],it.prototype,"copyable",void 0),a([l({type:Boolean,reflect:!0})],it.prototype,"clearable",void 0),a([l({type:String,attribute:"copy-label"})],it.prototype,"copyLabel",void 0),a([l({type:String,attribute:"copied-label"})],it.prototype,"copiedLabel",void 0),a([l({type:String,attribute:"clear-label"})],it.prototype,"clearLabel",void 0),a([A()],it.prototype,"control",void 0),a([A()],it.prototype,"clearDisabled",void 0),a([A()],it.prototype,"hasSlottedActions",void 0),customElements.get("aui-field")||customElements.define("aui-field",it)});var _s,$s=u(()=>{_();_s=w`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 結果框：預設（成功）為翠綠底與 4px 左側語意邊條 ─── */
  .output {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-height: 3.5rem;
    padding: 12px 16px;
    background: var(--color-output-bg, #f0fdf4);
    border: 1px solid var(--color-success-border, color-mix(in srgb, #10b981 28%, transparent));
    border-left: 4px solid var(--color-success, #10b981);
    border-radius: var(--radius-md, 8px);
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-theme, 200ms ease);
  }

  .output--warning {
    background: var(--color-warning-bg, #fffbeb);
    border-color: var(--color-warning-border, color-mix(in srgb, #f59e0b 30%, transparent));
    border-left-color: var(--color-warning, #f59e0b);
  }

  .output--error {
    background: var(--color-error-bg, #fef2f2);
    border-color: var(--color-danger-border, color-mix(in srgb, #ef4444 25%, transparent));
    border-left-color: var(--color-danger, #ef4444);
  }

  /* 圖示與文字：圖示對齊第一行文字，多行時不會垂直置中到整段中間 */
  .output__body {
    display: flex;
    flex: 1;
    align-items: flex-start;
    gap: var(--space-sm, 8px);
    min-width: 0;
    font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, 'SF Mono', 'Menlo', monospace);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-success-text, #047857);
    transition: color var(--transition-theme, 200ms ease);
  }

  .output--warning .output__body {
    color: var(--color-warning-text, #92400e);
  }

  .output--error .output__body {
    color: var(--color-danger-text, #b91c1c);
  }

  .output--empty .output__body {
    color: var(--color-output-placeholder, #64748b);
  }

  /* 狀態圖示：讓成功／錯誤不只依賴顏色傳達（WCAG 1.4.1） */
  .output__icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    height: calc(var(--leading-normal, 1.5) * 1em);
  }

  .output__icon svg {
    width: 16px;
    height: 16px;
  }

  /*
   * 長文字防護：保留換行與空白；優先於空白處換行，放不下的長字串（Hash、Base64、URL）
   * 才於任意位置斷開，不產生橫向溢位。不使用 word-break: break-all，以免一般文字被從字中拆開。
   */
  .output__text {
    flex: 1;
    min-width: 0;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  /* ─── 螢幕閱讀器專用文字 ─── */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .output,
    .output__body {
      transition: none;
    }
  }
`});var Pi,Ii,Bi,$o=u(()=>{_();Pi=t=>p`
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    ${t}
  </svg>
`,Ii={success:Pi(G`
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="16 9 10.5 15 8 12.5"></polyline>
  `),warning:Pi(G`
    <path
      d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
    ></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  `),error:Pi(G`
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="15" y1="9" x2="9" y2="15"></line>
    <line x1="9" y1="9" x2="15" y2="15"></line>
  `),info:Pi(G`
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  `)},Bi={success:"\u6210\u529F",warning:"\u8B66\u544A",error:"\u932F\u8AA4",info:"\u8CC7\u8A0A"}});var ll,Rt,Ss=u(()=>{_();M();N();Z();$s();$o();O();ll=new Set(["success","warning","error"]),Rt=class extends x{constructor(...t){super(...t),this.value="",this.status="success",this.statusLabel="",this.placeholder="",this.label="",this.description=""}static{this.styles=_s}render(){let t=this.value!=="",e=ll.has(this.status)?this.status:"success";return p`
      <div
        part="base"
        class=${S({output:!0,[`output--${e}`]:t&&e!=="success","output--empty":!t})}
        role="status"
        aria-label=${$(this.label||void 0)}
        aria-describedby=${$(this.description?"description":void 0)}
      >
        <div class="output__body">
          ${t?p`
                  <span part="icon" class="output__icon" aria-hidden="true">
                    ${Ii[e]}
                  </span>
                  <span class="sr-only"
                    >${this.statusLabel?`${this.statusLabel} `:`${Bi[e]}\uFF1A`}</span
                  >
                `:v}
          <span part="text" class="output__text">${t?this.value:this.placeholder}</span>
        </div>
      </div>
      ${this.description?p`<span id="description" class="sr-only">${this.description}</span>`:v}
    `}};a([l({type:String})],Rt.prototype,"value",void 0),a([l({type:String,reflect:!0})],Rt.prototype,"status",void 0),a([l({type:String,attribute:"status-label"})],Rt.prototype,"statusLabel",void 0),a([l({type:String})],Rt.prototype,"placeholder",void 0),a([l({type:String})],Rt.prototype,"label",void 0),a([l({type:String})],Rt.prototype,"description",void 0),customElements.get("aui-output")||customElements.define("aui-output",Rt)});var ks,As=u(()=>{_();ks=w`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 膠囊軌道 ─── */
  .segmented {
    display: inline-flex;
    gap: 2px;
    box-sizing: border-box;
    max-width: 100%;
    margin: 0;
    padding: 3px;
    background: var(--color-surface, #f1f5f9);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-lg, 12px);
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-theme, 200ms ease);
  }

  .segmented--disabled {
    opacity: 0.5;
  }

  /* ─── 選項 ─── */
  .option {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-height: 32px;
    margin: 0;
    padding: 0 var(--space-ms, 12px);
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-medium, 500);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    white-space: nowrap;
    background: transparent;
    border: 0;
    border-radius: var(--radius-md, 8px);
    outline: none;
    cursor: pointer;
    transition:
      background-color var(--transition-base, 150ms ease),
      color var(--transition-base, 150ms ease),
      box-shadow var(--transition-base, 150ms ease);
  }

  .option:hover:not(:disabled):not([aria-checked='true']) {
    color: var(--color-text-primary, #0f172a);
  }

  /* 選中態：品牌色實心高亮 */
  .option[aria-checked='true'] {
    font-weight: var(--weight-semibold, 600);
    color: var(--color-on-solid, #ffffff);
    background: var(--color-brand-600, #0f4c81);
    box-shadow: 0 1px 3px rgb(0 0 0 / 12%);
  }

  .option:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  .option:disabled {
    cursor: not-allowed;
  }

  /* 個別停用的選項（整組停用時由軌道統一降低透明度，避免重複疊加） */
  .segmented:not(.segmented--disabled) .option:disabled:not([aria-checked='true']) {
    opacity: 0.5;
  }

  /*
   * 選中時字重變粗會撐寬選項，切換時軌道會跳動；
   * 以隱藏的粗體文字預留寬度（visibility: hidden 不列入無障礙名稱）
   */
  .option__label {
    display: inline-grid;
  }

  .option__label::after {
    content: attr(data-text);
    height: 0;
    overflow: hidden;
    font-weight: var(--weight-semibold, 600);
    visibility: hidden;
  }

  /* ─── 螢幕閱讀器專用文字 ─── */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .segmented,
    .option {
      transition: none;
    }
  }

  /*
   * 強制色彩（Windows 高對比）：背景與文字顏色被統一成系統色，選中項只剩字重的差異。
   * 改用系統的選取色，並讓焦點外框與選中項的底色有所區別
   */
  @media (forced-colors: active) {
    .option[aria-checked='true'] {
      forced-color-adjust: none;
      color: HighlightText;
      background: Highlight;
    }

    .option:focus-visible {
      outline-color: CanvasText;
    }
  }
`});function cl(){if(So===void 0){let t=document.createElement("input");t.type="radio",t.required=!0,So=t.validationMessage||"\u8ACB\u9078\u64C7\u5176\u4E2D\u4E00\u500B\u9078\u9805\u3002"}return So}var So,Es,dl,pl,ot,Cs=u(()=>{_();M();N();Z();As();wo();O();Es=t=>typeof t=="object"&&!!t,dl=t=>Es(t)&&typeof t.value=="string",pl=t=>typeof t.value=="string"?t:{...t,value:String(t.value??"")},ot=class extends x{constructor(...t){super(...t),this.formControl=new Oi(this,()=>this.formResetCallback()),this.currentValue="",this.dirty=!1,this.customValidityMessage="",this.formDisabled=!1,this.optionItems=[],this.defaultValue="",this.name="",this.label="",this.description="",this.disabled=!1,this.required=!1,this.handleClick=e=>{let i=e.target.closest(".option");i&&this.selectByUser(Number(i.dataset.index))},this.handleKeyDown=e=>{let i=e.target.closest(".option");if(!i||this.isDisabled||e.altKey||e.ctrlKey||e.metaKey)return;let o=Number(i.dataset.index),r=getComputedStyle(this).direction==="rtl",s=d=>d==="ArrowDown"||d===(r?"ArrowLeft":"ArrowRight"),n=d=>d==="ArrowUp"||d===(r?"ArrowRight":"ArrowLeft"),c;if(s(e.key))c=this.step(o,1);else if(n(e.key))c=this.step(o,-1);else if(e.key==="Home")c=this.step(this.options.length-1,1);else if(e.key==="End")c=this.step(0,-1);else return;e.preventDefault(),this.selectByUser(c)}}static{this.styles=ks}static{this.formAssociated=!0}get options(){return this.optionItems}set options(t){let e=this.optionItems,i=Array.isArray(t)?t:[];this.optionItems=i.every(dl)?i:i.filter(Es).map(pl),this.syncFormValue(),this.requestUpdate("options",e)}get value(){return this.currentValue}set value(t){this.dirty=!0,this.applyValue(t)}get form(){return this.formControl.form}get validity(){return this.formControl.internals?.validity}get validationMessage(){return this.formControl.internals?.validationMessage??this.validityProblem?.message??""}get willValidate(){return this.formControl.internals?.willValidate??!this.isDisabled}checkValidity(){return this.formControl.internals?.checkValidity()??!this.validityProblem}reportValidity(){return this.formControl.internals?.reportValidity()??!this.validityProblem}setCustomValidity(t){this.customValidityMessage=t,this.syncValidity()}focus(t){this.optionButtons[this.tabStopIndex]?.focus(t)}formResetCallback(){this.dirty=!1,this.applyValue(this.defaultValue)}formDisabledCallback(t){this.formDisabled=t}formStateRestoreCallback(t){typeof t=="string"&&(this.value=t)}get isDisabled(){return this.disabled||this.formDisabled}get selectedIndex(){return this.options.findIndex(t=>t.value===this.currentValue)}get tabStopIndex(){let t=this.selectedIndex;return t>=0&&!this.options[t].disabled?t:this.options.findIndex(e=>!e.disabled)}get validityProblem(){return this.isDisabled?null:this.customValidityMessage?{flags:{customError:!0},message:this.customValidityMessage}:this.required&&this.selectedIndex<0?{flags:{valueMissing:!0},message:cl()}:null}applyValue(t){let e=this.currentValue;this.currentValue=String(t??""),this.syncFormValue(),this.syncValidity(),this.requestUpdate("value",e)}syncFormValue(){this.formControl.setValue(this.selectedIndex>=0?this.currentValue:null)}syncValidity(){let t=this.formControl.internals;if(!t)return;let e=this.validityProblem;e?t.setValidity(e.flags,e.message,this.optionButtons[this.tabStopIndex]):t.setValidity({})}step(t,e){let i=this.options.length;for(let o=1;o<=i;o++){let r=(t+e*o+i)%i;if(!this.options[r].disabled)return r}return t}selectByUser(t){let e=this.options[t];!e||e.disabled||this.isDisabled||(this.optionButtons[t]?.focus(),e.value!==this.currentValue&&(this.value=e.value,this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0}))))}willUpdate(t){t.has("defaultValue")&&!this.dirty?this.applyValue(this.defaultValue):t.has("options")&&this.syncFormValue()}updated(){this.syncValidity()}render(){let t=this.isDisabled,e=this.selectedIndex,i=this.tabStopIndex;return p`
      <div
        part="base"
        class=${S({segmented:!0,"segmented--disabled":t})}
        role="radiogroup"
        aria-label=${$(this.label||void 0)}
        aria-describedby=${$(this.description?"description":void 0)}
        aria-required=${$(this.required?"true":void 0)}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        ${this.options.map((o,r)=>{let s=r===e,n=["option",s&&"option-checked",o.disabled&&"option-disabled"];return p`
            <button
              type="button"
              part=${n.filter(Boolean).join(" ")}
              class="option"
              role="radio"
              aria-checked=${s?"true":"false"}
              tabindex=${r===i?0:-1}
              data-index=${r}
              ?disabled=${t||!!o.disabled}
            >
              <span class="option__label" data-text=${o.label}>${o.label}</span>
            </button>
          `})}
      </div>
      ${this.description?p`<span id="description" class="sr-only">${this.description}</span>`:v}
    `}};a([yr(".option")],ot.prototype,"optionButtons",void 0),a([A()],ot.prototype,"formDisabled",void 0),a([l({type:Array})],ot.prototype,"options",null),a([l({attribute:!1})],ot.prototype,"value",null),a([l({attribute:"value"})],ot.prototype,"defaultValue",void 0),a([l({type:String,reflect:!0})],ot.prototype,"name",void 0),a([l({type:String})],ot.prototype,"label",void 0),a([l({type:String})],ot.prototype,"description",void 0),a([l({type:Boolean,reflect:!0})],ot.prototype,"disabled",void 0),a([l({type:Boolean,reflect:!0})],ot.prototype,"required",void 0),customElements.get("aui-segmented")||customElements.define("aui-segmented",ot)});var Ts,Ls=u(()=>{_();Ts=w`
  /* ─── dialog：面板置中 ─── */
  .modal {
    padding: var(--space-md, 16px);
  }

  .modal[open] {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* ─── 遮罩：模糊背景 ─── */
  .modal::backdrop {
    backdrop-filter: blur(4px);
    transition: opacity 180ms ease-out;
  }

  /* ─── 面板：縮放彈出 ─── */
  .modal__panel {
    width: 100%;
    max-height: 100%;
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-xl, 16px);
    box-shadow: var(--shadow-modal, 0 25px 50px -12px rgb(0 0 0 / 35%));
    opacity: 1;
    transition:
      opacity 180ms ease-out,
      transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .modal--leaving .modal__panel {
    opacity: 0;
    transform: scale(0.95) translateY(8px);
  }

  @starting-style {
    .modal[open] .modal__panel {
      opacity: 0;
      transform: scale(0.95) translateY(8px);
    }
  }

  .modal__panel--sm {
    max-width: 420px;
  }

  .modal__panel--md {
    max-width: 600px;
  }

  .modal__panel--lg {
    max-width: 840px;
  }

  /* ─── 頁首、內容、頁尾 ─── */
  .modal__header {
    padding: var(--space-md, 16px) var(--space-lg, 24px);
  }

  .modal__title {
    font-size: var(--text-lg, 1.125rem);
  }

  .modal__body {
    padding: var(--space-lg, 24px);
  }

  .modal__footer {
    justify-content: flex-end;
  }

  @media (prefers-reduced-motion: reduce) {
    .modal::backdrop,
    .modal__panel {
      transition: none;
    }

    .modal__panel {
      transform: none;
    }
  }
`});var Ve,ko=u(()=>{Ve={fromAttribute:t=>t!=="false",toAttribute:t=>t?null:"false"}});function Ne(){let t=document.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}function Rs(){let t=Ne();return()=>{t&&t!==document.body&&t.isConnected&&t.focus?.()}}var Ao=u(()=>{});function Bt(t,e){let i=Symbol.for(`anchor-ui.${t}`),o=globalThis;return o[i]??=e()}var He=u(()=>{});function Ds(){let t=document.documentElement;if(xt.count===0){let i=window.innerWidth-t.clientWidth,o=getComputedStyle(t).scrollbarGutter.includes("stable");if(xt.saved={overflow:t.style.overflow,paddingRight:t.style.paddingRight},i>0&&!o){let r=parseFloat(getComputedStyle(t).paddingRight)||0;t.style.paddingRight=`${r+i}px`}t.style.overflow="hidden"}xt.count++;let e=!1;return()=>{e||(e=!0,xt.count=Math.max(0,xt.count-1),xt.count===0&&xt.saved&&(t.style.overflow=xt.saved.overflow,t.style.paddingRight=xt.saved.paddingRight,xt.saved=null))}}var xt,Ms=u(()=>{He();xt=Bt("scroll-lock@1",()=>({count:0,saved:null}))});function Os(){for(let t of[...wt.listeners])try{t()}catch(e){globalThis.reportError?.(e)}}function Dt(t){try{return t.matches(":popover-open")}catch{return!1}}function hl(t){let e=[],i=o=>{for(let r of o.children)r instanceof HTMLElement&&Dt(r)&&e.push(r),r.shadowRoot&&i(r.shadowRoot),i(r)};return t.shadowRoot&&i(t.shadowRoot),i(t),e}function Ps(t){Dt(t)&&t.hidePopover(),t.showPopover()}function Is(t){if(!Dt(t))return;let e=hl(t);Ps(t);for(let i of e)i.isConnected&&Ps(i)}function Bs(t){wt.layers.push(t),Os();let e=!1;return()=>{if(e)return;e=!0;let i=wt.layers.lastIndexOf(t);i!==-1&&wt.layers.splice(i,1),Os()}}function je(){return wt.layers.at(-1)??null}function zs(){return[...wt.layers]}function Fs(t){return wt.listeners.add(t),()=>wt.listeners.delete(t)}function Vs(t,e={}){let i=null,o=t.isConnected&&Dt(t),r=c=>{o=c.newState==="open"};t.addEventListener("beforetoggle",r);let s=c=>{let d=t.isConnected?Dt(t):o;if(c){if(t.parentNode===c)return;i??={parent:t.parentNode,nextSibling:t.nextSibling,slot:t.getAttribute("slot")},e.slot&&(t.slot=e.slot),c.appendChild(t)}else{if(!i)return;let{parent:m,nextSibling:g,slot:h}=i;i=null,h===null?t.removeAttribute("slot"):t.slot=h,m?.isConnected?m.insertBefore(t,g?.parentNode===m?g:null):document.body.appendChild(t)}d&&t.isConnected&&!Dt(t)&&t.showPopover()},n=()=>s(je());return wt.listeners.add(n),n(),()=>{wt.listeners.delete(n),s(null),t.removeEventListener("beforetoggle",r)}}var wt,Ue,zi=u(()=>{He();wt=Bt("top-layer@1",()=>({layers:[],listeners:new Set}));Ue="overlay"});function ml(t,e){let i=t;for(;i;){if(i===e)return!0;i=i.parentNode??(i instanceof ShadowRoot?i.host:null)}return!1}var ul,Eo,K,Co=u(()=>{_();M();N();Z();ko();Ao();Ms();zi();ze();O();ul="aui-modal, aui-drawer, aui-alert",Eo=Symbol.for("aui.modal-dialog.force-close");K=class extends x{constructor(...t){super(...t),this.open=!1,this.heading="",this.label="",this.description="",this.closeOnEscape=!0,this.closeOnBackdrop=!0,this.noCloseButton=!1,this.closeLabel="\u95DC\u9589",this.isLeaving=!1,this.hasHeaderSlot=!1,this.hasFooterSlot=!1,this.isShown=!1,this.transitionId=0,this.transitionSettled=Promise.resolve(),this.settleTransition=()=>{},this.pendingReason="api",this.hidingReason="api",this.pointerDownOnBackdrop=!1,this.releaseScroll=null,this.restoreFocus=null,this.popLayer=null,this.handleCancel=e=>{e.preventDefault(),this.closeOnEscape&&this.requestClose("escape")},this.handleNativeClose=()=>{if(this.dialog.open||!this.isShown&&!this.open)return;this.beginTransition();let e=this.isShown;this.isShown=!1,this.isLeaving=!1,this.open=!1,e&&this.dispatchHide("escape",{cancelable:!1}),this.closeNestedDialogs(),this.releaseResources({restoreFocus:!0}),this.dispatchAfterHide("escape"),this.settleTransition()},this.handlePointerDown=e=>{this.pointerDownOnBackdrop=e.target===this.dialog},this.handleClick=e=>{let i=this.pointerDownOnBackdrop&&e.target===this.dialog;this.pointerDownOnBackdrop=!1,i&&this.closeOnBackdrop&&this.requestClose("backdrop")},this.handleCloseButton=()=>{this.requestClose("close-button")},this.handleSlotChange=e=>{let i=e.target,o=i.assignedNodes({flatten:!0}).length>0;i.name==="header"?this.hasHeaderSlot=o:i.name==="footer"&&(this.hasFooterSlot=o)}}async show(){this.open=!0,await this.transitionEnd()}async hide(){this.requestClose("api"),await this.transitionEnd()}async transitionEnd(){if(!this.isConnected)return;let t=!1;for(;!t;)t=await this.updateComplete;await this.transitionSettled}beginTransition(){return this.settleTransition(),this.transitionSettled=new Promise(t=>this.settleTransition=t),++this.transitionId}disconnectedCallback(){super.disconnectedCallback(),this[Eo]()}[Eo](){if(!this.isShown&&!this.dialog?.open)return;let t=this.isShown,e=t?this.pendingReason:this.hidingReason;this.pendingReason="api",this.beginTransition(),this.isShown=!1,this.isLeaving=!1,this.open=!1,this.dialog.close(),this.releaseResources({restoreFocus:!1}),t&&this.dispatchHide(e,{cancelable:!1}),this.dispatchAfterHide(e),this.settleTransition()}closeNestedDialogs(){for(let t of zs().reverse())t!==this&&ml(t,this)&&t[Eo]?.()}requestClose(t){this.open&&=(this.pendingReason=t,!1)}willUpdate(t){if(super.willUpdate(t),!this.hasUpdated){let i=[...this.children].map(o=>o.slot);this.hasHeaderSlot=i.includes("header"),this.hasFooterSlot=i.includes("footer")}if(!t.has("open"))return;let e=this.pendingReason;this.pendingReason="api",!this.open&&this.isShown?this.startHide(e):this.open&&!this.isShown&&this.dialog?.open&&this.startShow()}updated(t){super.updated(t),t.has("open")&&this.open&&!this.isShown&&this.startShow()}startShow(){if(!this.isConnected){this.open=!1;return}let t=new CustomEvent("aui-show",{bubbles:!0,composed:!0,cancelable:!0});if(this.dispatchEvent(t),t.defaultPrevented||!this.isConnected){this.open=!1;return}let e=this.dialog.open;if(e)this.dispatchAfterHide(this.hidingReason);else{let o=Rs(),r=Ds();try{this.dialog.showModal()}catch(s){throw r(),this.open=!1,s}this.restoreFocus=o,this.releaseScroll=r,this.popLayer=Bs(this)}let i=this.beginTransition();this.isShown=!0,e||this.applyInitialFocus(i),this.isLeaving=!1,this.updateComplete.then(()=>{window.setTimeout(()=>{i===this.transitionId&&(this.dispatchEvent(new CustomEvent("aui-after-show",{bubbles:!0,composed:!0})),this.settleTransition())},Lt(this.panel))})}startHide(t){if(!this.dispatchHide(t,{cancelable:!0})){this.open=!0;return}let e=this.beginTransition();this.isShown=!1,this.isLeaving=!0,this.hidingReason=t,this.closeNestedDialogs(),this.updateComplete.then(()=>{window.setTimeout(()=>{e===this.transitionId&&(this.dialog.close(),this.isLeaving=!1,this.releaseResources({restoreFocus:!0}),this.dispatchAfterHide(t),this.settleTransition())},Lt(this.panel))})}applyInitialFocus(t){let e=[...this.querySelectorAll("[autofocus]")].find(o=>o.closest(ul)===this);if(!e){this.panel.focus();return}if(e.focus(),e.matches(":focus-within"))return;this.panel.focus();let i=e.updateComplete;i&&i.then(()=>{t===this.transitionId&&this.isShown&&e.focus()})}releaseResources({restoreFocus:t}){this.popLayer?.(),this.releaseScroll?.(),t&&this.restoreFocus?.(),this.popLayer=this.releaseScroll=this.restoreFocus=null}dispatchHide(t,{cancelable:e}){return this.dispatchEvent(new CustomEvent("aui-hide",{detail:{reason:t},bubbles:!0,composed:!0,cancelable:e}))}dispatchAfterHide(t){this.dispatchEvent(new CustomEvent("aui-after-hide",{detail:{reason:t},bubbles:!0,composed:!0}))}renderDialog({prefix:t,panelClass:e,role:i}){let o=!!this.heading||this.hasHeaderSlot,r=!this.heading&&this.label?this.label:void 0;return p`
      <dialog
        part="dialog"
        class=${S({[t]:!0,[`${t}--leaving`]:this.isLeaving})}
        aria-labelledby=${$(this.heading?"title":void 0)}
        aria-label=${$(r)}
        aria-describedby=${$(this.description?"description":void 0)}
        role=${$(i)}
        @cancel=${this.handleCancel}
        @close=${this.handleNativeClose}
        @pointerdown=${this.handlePointerDown}
        @click=${this.handleClick}
      >
        <div part="panel" class="${t}__panel ${e}" tabindex="-1">
          <div
            part="header"
            class=${S({[`${t}__header`]:!0,[`${t}__header--empty`]:!o})}
          >
            ${this.heading?p`<h2 part="title" id="title" class="${t}__title">${this.heading}</h2>`:v}
            <slot name="header" @slotchange=${this.handleSlotChange}></slot>
            ${this.renderCloseButton(`${t}__close`)}
          </div>
          <div part="body" class="${t}__body">
            <slot></slot>
          </div>
          <div
            part="footer"
            class=${S({[`${t}__footer`]:!0,[`${t}__footer--empty`]:!this.hasFooterSlot})}
          >
            <slot name="footer" @slotchange=${this.handleSlotChange}></slot>
          </div>
        </div>
        <slot name=${Ue}></slot>
        ${this.renderDescription()}
      </dialog>
    `}renderCloseButton(t){return this.noCloseButton?v:p`
      <button
        part="close-button"
        class=${t}
        type="button"
        aria-label=${this.closeLabel||"\u95DC\u9589"}
        @click=${this.handleCloseButton}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `}renderDescription(){return this.description?p`<span id="description" hidden>${this.description}</span>`:v}};a([P("dialog")],K.prototype,"dialog",void 0),a([P('[part="panel"]')],K.prototype,"panel",void 0),a([l({type:Boolean,reflect:!0})],K.prototype,"open",void 0),a([l({type:String})],K.prototype,"heading",void 0),a([l({type:String})],K.prototype,"label",void 0),a([l({type:String})],K.prototype,"description",void 0),a([l({attribute:"close-on-escape",converter:Ve})],K.prototype,"closeOnEscape",void 0),a([l({attribute:"close-on-backdrop",converter:Ve})],K.prototype,"closeOnBackdrop",void 0),a([l({type:Boolean,attribute:"no-close-button"})],K.prototype,"noCloseButton",void 0),a([l({type:String,attribute:"close-label"})],K.prototype,"closeLabel",void 0),a([A()],K.prototype,"isLeaving",void 0),a([A()],K.prototype,"hasHeaderSlot",void 0),a([A()],K.prototype,"hasFooterSlot",void 0)});function Fi(t){let e=Je(t);return w`
    :host {
      display: contents;
    }

    /*
     * ─── dialog：撐滿整個視窗的透明層 ───
     * 點擊面板以外的區域即為點擊遮罩（事件目標皆為 dialog 本身）
     */
    .${e} {
      box-sizing: border-box;
      position: fixed;
      inset: 0;
      width: 100%;
      max-width: none;
      height: 100%;
      max-height: none;
      margin: 0;
      color: inherit;
      background: transparent;
      border: 0;
      overflow: hidden;
    }

    /*
     * 進場以 @starting-style 定義起始狀態：showModal() 讓 dialog 從 display: none 開始渲染時，
     * 瀏覽器自動從起始樣式轉場到一般樣式，不需要 JS 延後一幀切換 class。
     * 退場則由元件加上 --leaving，轉場結束後才 close()。
     */

    /* ─── 遮罩：淡入淡出 ─── */
    .${e}::backdrop {
      background: var(--color-backdrop, rgb(15 23 42 / 65%));
      opacity: 1;
    }

    .${e}--leaving::backdrop {
      opacity: 0;
    }

    @starting-style {
      .${e}[open]::backdrop {
        opacity: 0;
      }
    }

    /* ─── 面板 ─── */
    .${e}__panel {
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      font-family: var(
        --font-ui,
        'Inter',
        system-ui,
        -apple-system,
        'Segoe UI',
        Roboto,
        sans-serif
      );
      color: var(--color-text-primary, #0f172a);
      background: var(--color-base, #ffffff);
      overflow: hidden;
      outline: none;
      transform: none;
    }

    /* ─── 頁首 ─── */
    .${e}__header {
      display: flex;
      flex: none;
      align-items: center;
      gap: var(--space-sm, 8px);
      border-bottom: 1px solid var(--color-border, #e2e8f0);
    }

    .${e}__title {
      flex: 1;
      min-width: 0;
      margin: 0;
      font-weight: var(--weight-semibold, 600);
      line-height: var(--leading-snug, 1.375);
      color: var(--color-text-primary, #0f172a);
      overflow-wrap: break-word;
    }

    .${e}__close {
      display: inline-flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      margin: 0 calc(var(--space-xs, 4px) * -1) 0 auto;
      padding: 0;
      color: var(--color-text-secondary, #475569);
      background: transparent;
      border: 0;
      border-radius: var(--radius-sm, 6px);
      cursor: pointer;
      transition:
        background-color var(--transition-base, 150ms ease),
        color var(--transition-base, 150ms ease);
    }

    .${e}__close:hover {
      color: var(--color-text-primary, #0f172a);
      background: var(--color-surface, #f1f5f9);
    }

    .${e}__close:focus-visible {
      outline: 2px solid var(--color-brand-500, #1b6ca8);
      outline-offset: 2px;
    }

    .${e}__close svg {
      width: 18px;
      height: 18px;
    }

    /* ─── 內容 ─── */
    .${e}__body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      font-size: var(--text-sm, 0.875rem);
      line-height: var(--leading-normal, 1.5);
      color: var(--color-text-secondary, #475569);
      overflow-wrap: break-word;
    }

    /* ─── 頁尾 ─── */
    .${e}__footer {
      display: flex;
      flex: none;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-sm, 8px);
      padding: var(--space-md, 16px) var(--space-lg, 24px);
      background: var(--color-surface, #f1f5f9);
      border-top: 1px solid var(--color-border, #e2e8f0);
    }

    /* 沒有內容的頁首與頁尾不顯示（須寫在頁首 / 頁尾的規則之後才能覆蓋 display） */
    .${e}__header--empty, .${e}__footer--empty {
      display: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .${e}__close {
        transition: none;
      }
    }
  `}var To=u(()=>{_()});var he,Lo=u(()=>{M();Ls();Co();To();O();he=class extends K{constructor(...t){super(...t),this.size="md",this.dialogRole="dialog"}static{this.styles=[Fi("modal"),Ts]}render(){return this.renderDialog({prefix:"modal",panelClass:`modal__panel--${this.size}`,role:this.dialogRole==="alertdialog"?"alertdialog":void 0})}};a([l({type:String,reflect:!0})],he.prototype,"size",void 0),a([l({type:String,attribute:"dialog-role"})],he.prototype,"dialogRole",void 0),customElements.get("aui-modal")||customElements.define("aui-modal",he)});var Ns=u(()=>{so()});var Hs=u(()=>{no()});var Us=u(()=>{_o()});var js=u(()=>{Lo()});var qs,Ws=u(()=>{_();qs=w`
  :host {
    /* inline-flex：host 的大小等於鍵帽本身，不受所在行的字級與行高影響 */
    display: inline-flex;
    vertical-align: middle;
    /*
     * 鍵帽不參與行高計算：設計系統的標準內文為 14px × 1.5 = 21px，
     * 沒有負的區塊外距時，含鍵帽的那幾行會被撐高，多行段落的行距就不一致。
     */
    margin-block: -2px;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 鍵帽本體 ─── */
  .kbd {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: 20px;
    height: 20px;
    padding: 0 5px;
    margin: 0;
    font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, 'SF Mono', 'Menlo', monospace);
    font-size: var(--text-xs, 0.75rem);
    font-weight: var(--weight-medium, 500);
    line-height: var(--leading-none, 1);
    white-space: nowrap;
    color: var(--color-text-secondary, #475569);
    background-color: var(--color-surface, #f1f5f9);
    border: 1px solid var(--color-ghost-border, #cbd5e1);
    /* 微立體：下緣加厚的邊框模擬鍵帽厚度 */
    border-bottom-width: 2px;
    border-radius: var(--radius-sm, 6px);
  }

  .kbd--sm {
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    font-size: var(--text-2xs, 0.6875rem);
  }
`});var fl,ue,Ro=u(()=>{_();M();N();Ws();O();fl=new Set(["sm","md"]),ue=class extends x{static{this.styles=qs}constructor(){super(),this.size="md",this.label="",this.internals=typeof this.attachInternals=="function"?this.attachInternals():null}willUpdate(t){t.has("label")&&this.applyLabel()}applyLabel(){let t=(this.label??"").trim();this.internals?(this.internals.role=t?"img":null,this.internals.ariaLabel=t||null):t?(this.setAttribute("role","img"),this.setAttribute("aria-label",t)):(this.removeAttribute("role"),this.removeAttribute("aria-label"))}render(){let t=fl.has(this.size)?this.size:"md";return p`<kbd class=${S({kbd:!0,[`kbd--${t}`]:!0})} part="base"
      ><slot></slot
    ></kbd>`}};a([l({type:String,reflect:!0})],ue.prototype,"size",void 0),a([l({type:String})],ue.prototype,"label",void 0),customElements.get("aui-kbd")||customElements.define("aui-kbd",ue)});function qe(t,e={}){if(typeof document>"u")return;let i=document.documentElement,o=e.transition??!0;o&&i.classList.add("theme-transitioning"),t==="dark"?i.setAttribute("data-theme","dark"):i.removeAttribute("data-theme"),o&&(clearTimeout(Ks.timer),Ks.timer=setTimeout(()=>i.classList.remove("theme-transitioning"),250))}function We(){return typeof document<"u"&&document.documentElement.getAttribute("data-theme")==="dark"?"dark":"light"}function Gs(){let t=We()==="dark"?"light":"dark";return qe(t),t}var Ks,Do=u(()=>{He();Ks=Bt("theme@1",()=>({}))});function zt(t){if(t!=null)try{return gl.has(new URL(t,bl).protocol)?t:void 0}catch{return}}var gl,bl,Ke=u(()=>{gl=new Set(["http:","https:","mailto:","tel:"]),bl="http://anchor-ui.invalid/"});function F(t,e=""){for(let i of t.childNodes)if(i.nodeType===Node.ELEMENT_NODE){if((i.getAttribute("slot")??"")===e)return!0}else if(i.nodeType===Node.TEXT_NODE&&e===""&&i.textContent?.trim())return!0;return!1}var _t,me=u(()=>{_t=class{constructor(t){this.host=t,t.addController(this)}hostConnected(){this.host.requestUpdate(),typeof MutationObserver<"u"&&(this.observer??=new MutationObserver(()=>this.host.requestUpdate()),this.observer.observe(this.host,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["slot"]}))}hostDisconnected(){this.observer?.disconnect()}}});var Ys=u(()=>{Ro()});var Xs,Js=u(()=>{_();Xs=w`
  /*
   * host 即吸附的元素（sticky 以 host 在頁面中的位置計算），並作為 container query 的容器：
   * 響應式斷點依 Navbar 自身寬度判斷，嵌入側欄或窄欄位時也能正確切換。
   * inline-size containment 讓 host 的內容寬度視為 0：放在 flex / inline-block 等依內容決定寬度的容器中
   * 會縮成一團，因此明確撐滿容器寬度
   */
  :host {
    display: block;
    box-sizing: border-box;
    width: 100%;
    position: sticky;
    top: 0;
    z-index: 100;
    container: aui-navbar / inline-size;
  }

  :host([position='fixed']) {
    position: fixed;
    right: 0;
    left: 0;
  }

  :host([position='static']) {
    position: static;
  }

  [hidden] {
    display: none !important;
  }

  .navbar {
    box-sizing: border-box;
    height: var(--nav-height, 64px);
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    color: var(--color-text-primary, #0f172a);
    background: var(--color-base, #ffffff);
    border-bottom: 1px solid var(--color-border, #e2e8f0);
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-theme, 200ms ease),
      box-shadow var(--transition-base, 150ms ease);
  }

  /* 頁面捲動後（吸附中）顯示陰影，與內容區分層 */
  :host(:not([position='static'])) .navbar--scrolled {
    box-shadow: var(--shadow-sm, 0 1px 3px rgb(0 0 0 / 8%));
  }

  .navbar__inner {
    display: flex;
    align-items: center;
    gap: var(--space-md, 16px);
    box-sizing: border-box;
    height: 100%;
    max-width: var(--layout-max-width, 1600px);
    margin-inline: auto;
    padding-inline: var(--layout-gutter, 24px);
  }

  /* ─── 圖示按鈕（漢堡選單、主題開關） ─── */
  .navbar__icon-button {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;
    color: var(--color-text-secondary, #475569);
    background: transparent;
    border: 0;
    border-radius: var(--radius-md, 8px);
    cursor: pointer;
    transition:
      background-color var(--transition-base, 150ms ease),
      color var(--transition-base, 150ms ease);
  }

  /*
   * 滑過 / 目前頁面的底色以文字色混出，而不是 --color-surface：深色主題中 --color-surface 與
   * 導覽列的底色（--color-base）相同，底色完全看不出來
   */
  .navbar__icon-button:hover {
    color: var(--color-text-primary, #0f172a);
    background: color-mix(in srgb, currentColor 8%, transparent);
  }

  .navbar__icon-button svg,
  .navbar__search svg {
    flex: none;
    width: 18px;
    height: 18px;
  }

  /* 寬版不顯示漢堡選單鈕（窄版見下方 container query）；抽屜是唯一的選單時例外 */
  .navbar__menu:not(.navbar__menu--always) {
    display: none;
  }

  /* ─── 品牌 ─── */
  .navbar__brand {
    display: inline-flex;
    flex: 0 1 auto;
    min-width: 0;
    align-items: center;
    gap: 10px;
    color: inherit;
    text-decoration: none;
    border-radius: var(--radius-md, 8px);
  }

  .navbar__logo {
    position: relative;
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    font-size: var(--text-base, 1rem);
    font-weight: var(--weight-bold, 700);
    color: var(--color-on-solid, #ffffff);
    background: var(--color-brand-600, #0f4c81);
    border-radius: var(--radius-md, 8px);
  }

  .navbar__logo ::slotted(img),
  .navbar__logo ::slotted(svg) {
    max-width: 24px;
    max-height: 24px;
  }

  /* Accent 亮點圓點 */
  .navbar__dot {
    position: absolute;
    right: -2px;
    bottom: -2px;
    box-sizing: border-box;
    width: 10px;
    height: 10px;
    background: var(--color-accent, #f59e0b);
    border: 2px solid var(--color-brand-600, #0f4c81);
    border-radius: 50%;
  }

  .navbar__title {
    font-size: var(--text-base, 1rem);
    font-weight: var(--weight-bold, 700);
    line-height: var(--leading-snug, 1.375);
    color: var(--color-text-primary, #0f172a);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* ─── 導覽選單 ─── */
  .navbar__nav {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: var(--space-xs, 4px);
    min-width: 0;
  }

  .navbar__nav ::slotted(a) {
    padding: 6px 10px;
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-medium, 500);
    color: var(--color-text-secondary, #475569);
    text-decoration: none;
    white-space: nowrap;
    border-radius: var(--radius-sm, 6px);
    transition:
      background-color var(--transition-base, 150ms ease),
      color var(--transition-base, 150ms ease);
  }

  .navbar__nav ::slotted(a:hover),
  .navbar__nav ::slotted(a[aria-current='page']) {
    color: var(--color-text-primary, #0f172a);
    background: color-mix(in srgb, currentColor 8%, transparent);
  }

  /* ─── 右側操作 ─── */
  .navbar__actions {
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--space-sm, 8px);
    margin-left: auto;
  }

  .navbar__search {
    display: inline-flex;
    align-items: center;
    gap: var(--space-sm, 8px);
    box-sizing: border-box;
    min-width: 200px;
    min-height: 36px;
    padding: 0 6px 0 12px;
    font: inherit;
    font-size: var(--text-xs, 0.75rem);
    color: var(--color-text-secondary, #475569);
    background: var(--color-surface, #f1f5f9);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-md, 8px);
    cursor: pointer;
    transition:
      border-color var(--transition-base, 150ms ease),
      background-color var(--transition-base, 150ms ease),
      color var(--transition-base, 150ms ease);
  }

  .navbar__search:hover {
    color: var(--color-text-primary, #0f172a);
    border-color: var(--color-brand-500, #1b6ca8);
  }

  .navbar__search-text {
    flex: 1;
    text-align: left;
  }

  .navbar__icon-button:focus-visible,
  .navbar__search:focus-visible,
  .navbar__brand:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /* ─── 窄版：隱藏導覽選單、顯示漢堡鈕，搜尋鈕只留圖示 ─── */
  @container aui-navbar (width < 768px) {
    .navbar__inner {
      gap: var(--space-sm, 8px);
      padding-inline: var(--space-md, 16px);
    }

    .navbar__nav {
      display: none;
    }

    /* 窄版多為觸控裝置：圖示按鈕放大為 44×44px 觸控目標（漢堡鈕的規範下限） */
    .navbar__icon-button,
    .navbar__search {
      width: 44px;
      height: 44px;
    }

    /* 與寬版的隱藏規則相同的選擇器（特異性），才能覆蓋 */
    .navbar__menu:not(.navbar__menu--always) {
      display: inline-flex;
    }

    .navbar__menu {
      margin-left: -10px;
    }

    .navbar__search {
      justify-content: center;
      min-width: 0;
      padding: 0;
    }

    .navbar__search-text,
    .navbar__kbd {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .navbar,
    .navbar__icon-button,
    .navbar__search,
    .navbar__nav ::slotted(a) {
      transition: none;
    }
  }
`});function vl(){if(typeof navigator>"u")return!1;let t=navigator;return/mac|iphone|ipad|ipod/i.test(t.userAgentData?.platform||t.platform||"")}function yl(t,e){for(let i=e;i;){if(i===t)return!0;i=i.parentNode??(i instanceof ShadowRoot?i.host:null)}return!1}var Mo,xl,wl,_l,$l,W,Qs=u(()=>{_();M();N();Z();Do();Ke();me();zi();Ys();Js();O();Mo=t=>p`
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    ${t}
  </svg>
`,xl=G`<path d="M4 6h16M4 12h16M4 18h16"></path>`,wl=G`<circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.35-4.35"></path>`,_l=G`<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>`,$l=G`<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`,W=class extends x{static{this.styles=Xs}constructor(){super(),this.brand="",this.brandHref="",this.position="sticky",this.menuDrawer="",this.noMenuButton=!1,this.noSearch=!1,this.noSearchShortcut=!1,this.noThemeToggle=!1,this.searchLabel="\u641C\u5C0B",this.navLabel="\u4E3B\u8981\u5C0E\u89BD",this.menuLabel="\u958B\u555F\u9078\u55AE",this.themeLabel="\u6DF1\u8272\u6A21\u5F0F",this.theme="light",this.scrolled=!1,this.menuExpanded=!1,this.apple=vl(),this.openDrawer=null,this.syncTheme=()=>{this.theme=We()},this.handleScroll=()=>{this.scrolled=window.scrollY>0},this.handleDrawerShown=t=>{let e=this.resolveMenuDrawer();e&&t.composedPath()[0]===e&&this.trackOpenDrawer(e)},this.handleDrawerHidden=t=>{t.composedPath()[0]===this.openDrawer&&this.trackOpenDrawer(null)},this.handleMenuClick=()=>{let t=this.dispatchEvent(new CustomEvent("aui-menu-click",{bubbles:!0,composed:!0,cancelable:!0})),e=this.resolveMenuDrawer();t&&typeof e?.show=="function"&&e.show()},this.handleSearchClick=()=>{this.dispatchSearch("click")},this.handleShortcut=t=>{if(this.noSearch||this.noSearchShortcut||t.defaultPrevented||t.isComposing||!(this.apple?t.metaKey&&!t.ctrlKey:t.ctrlKey&&!t.metaKey)||t.altKey||t.shiftKey)return;let e=t.key?.toLowerCase()??"";if(e!=="k"&&(/^[a-z]$/.test(e)||t.code!=="KeyK"))return;let i=je();(!i||yl(i,this))&&(t.preventDefault(),this.dispatchSearch("shortcut"))},this.handleThemeToggle=()=>{let t=this.theme==="dark"?"light":"dark";this.dispatchEvent(new CustomEvent("aui-theme-change",{detail:{theme:t},bubbles:!0,composed:!0,cancelable:!0}))&&qe(t)},new _t(this)}connectedCallback(){if(super.connectedCallback(),this.syncTheme(),typeof MutationObserver<"u"&&(this.themeObserver??=new MutationObserver(this.syncTheme),this.themeObserver.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]})),this.handleScroll(),window.addEventListener("scroll",this.handleScroll,{passive:!0}),document.addEventListener("keydown",this.handleShortcut),document.addEventListener("aui-after-show",this.handleDrawerShown),this.hasUpdated){let t=this.resolveMenuDrawer();this.trackOpenDrawer(t?.open?t:null)}}disconnectedCallback(){super.disconnectedCallback(),this.themeObserver?.disconnect(),window.removeEventListener("scroll",this.handleScroll),document.removeEventListener("keydown",this.handleShortcut),document.removeEventListener("aui-after-show",this.handleDrawerShown),this.trackOpenDrawer(null)}willUpdate(t){if(t.has("menuDrawer")){let e=this.resolveMenuDrawer();this.trackOpenDrawer(e?.open?e:null)}}resolveMenuDrawer(){return!this.menuDrawer||!this.isConnected?null:this.getRootNode().getElementById?.(this.menuDrawer)??null}trackOpenDrawer(t){this.openDrawer?.removeEventListener("aui-after-hide",this.handleDrawerHidden),this.openDrawer=t,t?.addEventListener("aui-after-hide",this.handleDrawerHidden),this.menuExpanded=!!t}dispatchSearch(t){this.dispatchEvent(new CustomEvent("aui-search",{detail:{source:t},bubbles:!0,composed:!0}))}renderBrand(){let t=F(this,"logo");if(!this.brand&&!t)return v;let e=[...(this.brand??"").trim()][0]?.toUpperCase()??"",i=p`
      <span class="navbar__logo" part="logo">
        <slot name="logo"><span aria-hidden="true">${e}</span></slot>
        <span class="navbar__dot"></span>
      </span>
      ${this.brand?p`<span class="navbar__title" part="brand-title">${this.brand}</span>`:v}
    `,o=this.brandHref?zt(this.brandHref):void 0;return o?p`<a class="navbar__brand" part="brand" href=${o}>${i}</a>`:p`<span class="navbar__brand" part="brand">${i}</span>`}renderSearch(){if(this.noSearch)return v;let t=!this.noSearchShortcut;return p`
      <button
        class="navbar__search"
        part="search-button"
        type="button"
        aria-label=${this.searchLabel}
        aria-keyshortcuts=${$(t?this.apple?"Meta+K":"Control+K":void 0)}
        @click=${this.handleSearchClick}
      >
        ${Mo(wl)}
        <span class="navbar__search-text">${this.searchLabel}</span>
        ${t?p`<aui-kbd class="navbar__kbd" size="sm">${this.apple?"\u2318K":"Ctrl K"}</aui-kbd>`:v}
      </button>
    `}render(){let t=F(this),e=!this.noMenuButton&&(t||!!this.menuDrawer),i=!t&&!!this.menuDrawer,o=this.theme==="dark";return p`
      <header class=${S({navbar:!0,"navbar--scrolled":this.scrolled})} part="base">
        <div class="navbar__inner" part="inner">
          ${e?p`<button
                  class=${S({"navbar__icon-button":!0,navbar__menu:!0,"navbar__menu--always":i})}
                  part="menu-button"
                  type="button"
                  aria-label=${this.menuLabel}
                  aria-expanded=${$(this.menuDrawer?String(this.menuExpanded):void 0)}
                  @click=${this.handleMenuClick}
                >
                  ${Mo(xl)}
                </button>`:v}
          ${this.renderBrand()}
          <nav class="navbar__nav" part="nav" aria-label=${this.navLabel} ?hidden=${!t}>
            <slot></slot>
          </nav>
          <div class="navbar__actions" part="actions">
            ${this.renderSearch()}
            <slot name="actions"></slot>
            ${this.noThemeToggle?v:p`<button
                    class="navbar__icon-button"
                    part="theme-toggle"
                    type="button"
                    role="switch"
                    aria-checked=${String(o)}
                    aria-label=${this.themeLabel}
                    @click=${this.handleThemeToggle}
                  >
                    ${Mo(o?$l:_l)}
                  </button>`}
          </div>
        </div>
      </header>
    `}};a([l({type:String})],W.prototype,"brand",void 0),a([l({type:String,attribute:"brand-href"})],W.prototype,"brandHref",void 0),a([l({type:String,reflect:!0})],W.prototype,"position",void 0),a([l({type:String,attribute:"menu-drawer"})],W.prototype,"menuDrawer",void 0),a([l({type:Boolean,attribute:"no-menu-button"})],W.prototype,"noMenuButton",void 0),a([l({type:Boolean,attribute:"no-search"})],W.prototype,"noSearch",void 0),a([l({type:Boolean,attribute:"no-search-shortcut"})],W.prototype,"noSearchShortcut",void 0),a([l({type:Boolean,attribute:"no-theme-toggle"})],W.prototype,"noThemeToggle",void 0),a([l({type:String,attribute:"search-label"})],W.prototype,"searchLabel",void 0),a([l({type:String,attribute:"nav-label"})],W.prototype,"navLabel",void 0),a([l({type:String,attribute:"menu-label"})],W.prototype,"menuLabel",void 0),a([l({type:String,attribute:"theme-label"})],W.prototype,"themeLabel",void 0),a([A()],W.prototype,"theme",void 0),a([A()],W.prototype,"scrolled",void 0),a([A()],W.prototype,"menuExpanded",void 0),customElements.get("aui-navbar")||customElements.define("aui-navbar",W)});var Zs,tn=u(()=>{_();Zs=w`
  :host {
    display: contents;
  }

  /* ─── 以 Modal 為外框：較窄、置中、無頁首頁尾 ─── */
  aui-modal::part(panel) {
    max-width: 440px;
  }

  aui-modal::part(body) {
    padding: var(--space-xl, 40px) var(--space-lg, 24px);
    text-align: center;
  }

  /* ─── 狀態圖示（SweetAlert2 風格：圓環與符號依序描繪） ─── */
  .alert__icon {
    display: block;
    width: 64px;
    height: 64px;
    margin: 0 auto var(--space-md, 16px);
    animation: alert-icon-bounce 300ms cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .alert__icon--success {
    color: var(--color-success, #10b981);
  }

  .alert__icon--error {
    color: var(--color-danger, #ef4444);
  }

  .alert__icon--warning {
    color: var(--color-warning, #f59e0b);
  }

  .alert__icon--info {
    color: var(--color-info, #0284c7);
  }

  .alert__icon svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  /* pathLength="1" 讓描繪動畫不必依賴實際路徑長度 */
  .alert__ring,
  .alert__glyph {
    stroke-dasharray: 1;
    stroke-dashoffset: 0;
  }

  .alert__ring {
    animation: alert-draw 400ms ease-out both;
  }

  .alert__glyph {
    animation: alert-draw 300ms ease-out 250ms both;
  }

  /* ─── 文字 ─── */
  .alert__title {
    margin: 0 0 var(--space-xs, 4px);
    font-size: var(--text-xl, 1.25rem);
    font-weight: var(--weight-bold, 700);
    line-height: var(--leading-snug, 1.375);
    color: var(--color-text-primary, #0f172a);
    overflow-wrap: break-word;
  }

  .alert__message {
    margin: 0 0 var(--space-lg, 24px);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    white-space: pre-line;
    overflow-wrap: break-word;
  }

  .alert__message--empty {
    display: none;
  }

  .alert__input {
    margin-bottom: var(--space-lg, 24px);
    text-align: start;
  }

  .alert__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm, 8px);
  }

  @keyframes alert-icon-bounce {
    0% {
      opacity: 0;
      transform: scale(0.3);
    }
    70% {
      transform: scale(1.1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes alert-draw {
    from {
      stroke-dashoffset: 1;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  /* ─── 無障礙動態降級：直接顯示完成狀態 ─── */
  @media (prefers-reduced-motion: reduce) {
    .alert__icon,
    .alert__ring,
    .alert__glyph {
      animation: none;
    }
  }
`});var Sl,Vi,Oo=u(()=>{Sl=2147483647,Vi=class{constructor(t){this.onExpire=t,this.timeoutId=null,this.deadline=0,this.remainingMs=0}get running(){return this.timeoutId!==null}get remaining(){return this.running?Math.max(0,this.deadline-performance.now()):this.remainingMs}start(t){this.stop(),t>0&&t!==1/0&&(this.remainingMs=Math.min(t,Sl),this.resume())}pause(){this.timeoutId!==null&&(window.clearTimeout(this.timeoutId),this.timeoutId=null,this.remainingMs=Math.max(0,this.deadline-performance.now()))}resume(){this.timeoutId!==null||this.remainingMs<=0||(this.deadline=performance.now()+this.remainingMs,this.timeoutId=window.setTimeout(()=>{this.timeoutId=null,this.remainingMs=0,this.onExpire()},this.remainingMs))}stop(){this.timeoutId!==null&&window.clearTimeout(this.timeoutId),this.timeoutId=null,this.remainingMs=0}}});var en,kl,on,U,Po=u(()=>{_();M();N();tn();ko();Oo();Ns();Us();js();O();en={success:G`<path class="alert__glyph" pathLength="1" d="M15 27 L23 35 L38 19"></path>`,error:G`<path class="alert__glyph" pathLength="1" d="M18 18 L34 34 M34 18 L18 34"></path>`,warning:G`<path class="alert__glyph" pathLength="1" d="M26 14 V30 M26 37 V38"></path>`,info:G`<path class="alert__glyph" pathLength="1" d="M26 14 V15 M26 22 V38"></path>`},kl={success:"\u6210\u529F",error:"\u932F\u8AA4",warning:"\u8B66\u544A",info:"\u8CC7\u8A0A"},on={alert:"\u63D0\u793A",confirm:"\u78BA\u8A8D",prompt:"\u8F38\u5165"},U=class extends x{static{this.styles=Zs}constructor(){super(),this.open=!1,this.mode="alert",this.heading="",this.message="",this.confirmText="\u78BA\u5B9A",this.cancelText="\u53D6\u6D88",this.destructive=!1,this.inputValue="",this.inputPlaceholder="",this.inputLabel="",this.closeOnBackdrop=!0,this.timer=0,this.decision=null,this.closingReason=null,this.autoClose=new Vi(()=>this.closeByTimer()),this.syncing=Promise.resolve(),this.handleModalHide=t=>{t.composedPath()[0]===this.modal&&(this.closingReason=t.detail.reason)},this.handleModalAfterHide=t=>{t.composedPath()[0]===this.modal&&(this.modal.open||(this.open=!1),this.reportResult(t.detail.reason))},this.handlePointerOver=t=>{this.isInPanel(t)?this.autoClose.pause():this.autoClose.resume()},this.handlePointerDown=t=>{this.isInPanel(t)&&this.autoClose.stop()},this.handleKeyDown=t=>{if(this.autoClose.stop(),t.key!=="Enter"||t.defaultPrevented)return;let e=t.composedPath();this.contentSlot&&e.includes(this.contentSlot)||(t.repeat?t.preventDefault():t.isComposing||t.keyCode===229||e[0]instanceof HTMLButtonElement||(!this.destructive||this.input&&e.includes(this.input))&&(t.preventDefault(),this.confirm()))},this.handleConfirmClick=()=>{this.confirm()},this.handleCancelClick=()=>{this.cancel()},this.addEventListener("aui-hide",this.handleModalHide),this.addEventListener("aui-after-hide",this.handleModalAfterHide)}disconnectedCallback(){super.disconnectedCallback(),this.autoClose.stop()}async show(){this.open=!0,await this.transitionEnd()}async hide(){this.open=!1,await this.transitionEnd()}async transitionEnd(){if(!this.isConnected)return;let t=!1;for(;!t;)t=await this.updateComplete;let e=this.modal;e&&await(e.open?e.show():e.hide())}async getUpdateComplete(){let t=await super.getUpdateComplete();return await this.syncing,t&&!this.isUpdatePending}confirm(){this.open&&=(this.modal?.open&&(this.decision={confirmed:!0,value:this.mode==="prompt"?this.input?.value??"":""}),!1)}cancel(){this.open&&=(this.modal?.open&&(this.decision={confirmed:!1,reason:"cancel-button"}),!1)}updated(t){this.syncing=this.syncModal(t)}async syncModal(t){if(this.modal&&(t.has("timer")&&!t.has("open")&&this.open&&this.modal.open&&this.autoClose.start(this.timer),t.has("open")))if(this.open&&this.modal.open)this.decision=null;else if(this.open&&!this.modal.open){if(!this.isConnected){this.open=!1;return}this.closingReason===null&&(this.decision=null),this.input&&(this.input.value=this.inputValue),this.modal.open=!0,await this.modal.updateComplete,this.modal.open?this.autoClose.start(this.timer):this.open=!1}else!this.open&&this.modal.open&&(this.autoClose.stop(),this.decision??={confirmed:!1,reason:"api"},this.modal.open=!1,await this.modal.updateComplete,this.modal.open&&(this.decision=null,this.open=!0))}reportResult(t){let e=this.decision??{confirmed:!1,reason:t==="escape"||t==="backdrop"?t:"api"};this.decision=null,this.closingReason=null,e.confirmed?this.dispatchEvent(new CustomEvent("aui-confirm",{detail:{value:e.value},bubbles:!0,composed:!0})):this.dispatchEvent(new CustomEvent("aui-cancel",{detail:{reason:e.reason},bubbles:!0,composed:!0}))}closeByTimer(){this.open&&this.modal.open&&(this.decision={confirmed:!1,reason:"timer"},this.open=!1)}isInPanel(t){return t.composedPath().some(e=>e instanceof HTMLElement&&e.getAttribute("part")==="panel")}get accessibleName(){let t=this.icon?kl[this.icon]:"";return this.heading?t?`${t}\uFF1A${this.heading}`:this.heading:t||on[this.mode]}renderIcon(){return!this.icon||!en[this.icon]?v:p`
      <span part="icon" class="alert__icon alert__icon--${this.icon}" aria-hidden="true">
        <svg
          viewBox="0 0 52 52"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle class="alert__ring" pathLength="1" cx="26" cy="26" r="24"></circle>
          ${en[this.icon]}
        </svg>
      </span>
    `}render(){let t=this.mode!=="alert",e=this.mode!=="prompt"&&!this.destructive,i=this.mode!=="prompt"&&this.destructive;return p`
      <aui-modal
        size="sm"
        dialog-role="alertdialog"
        no-close-button
        .label=${this.accessibleName}
        .description=${this.message}
        .closeOnBackdrop=${this.closeOnBackdrop}
        @keydown=${this.handleKeyDown}
        @pointerover=${this.handlePointerOver}
        @pointerdown=${this.handlePointerDown}
      >
        ${this.renderIcon()}
        ${this.heading?p`<h2 part="title" class="alert__title">${this.heading}</h2>`:v}
        <p
          part="message"
          class=${S({alert__message:!0,"alert__message--empty":!this.message})}
        >
          ${this.message}
        </p>
        <slot></slot>
        ${this.mode==="prompt"?p`
                <aui-input
                  part="input"
                  class="alert__input"
                  .value=${this.inputValue}
                  .placeholder=${this.inputPlaceholder}
                  .label=${this.inputLabel||this.heading||on.prompt}
                  autofocus
                ></aui-input>
              `:v}
        <div part="actions" class="alert__actions">
          ${t?p`
                  <aui-button
                    part="cancel-button"
                    variant="ghost"
                    ?autofocus=${i}
                    @click=${this.handleCancelClick}
                    >${this.cancelText}</aui-button
                  >
                `:v}
          <aui-button
            part="confirm-button"
            variant=${this.destructive?"danger":"primary"}
            ?autofocus=${e}
            @click=${this.handleConfirmClick}
            >${this.confirmText}</aui-button
          >
        </div>
      </aui-modal>
    `}};a([P("aui-modal")],U.prototype,"modal",void 0),a([P("aui-input")],U.prototype,"input",void 0),a([P("slot:not([name])")],U.prototype,"contentSlot",void 0),a([l({type:Boolean,reflect:!0})],U.prototype,"open",void 0),a([l({type:String,reflect:!0})],U.prototype,"mode",void 0),a([l({type:String,reflect:!0})],U.prototype,"icon",void 0),a([l({type:String})],U.prototype,"heading",void 0),a([l({type:String})],U.prototype,"message",void 0),a([l({type:String,attribute:"confirm-text"})],U.prototype,"confirmText",void 0),a([l({type:String,attribute:"cancel-text"})],U.prototype,"cancelText",void 0),a([l({type:Boolean,reflect:!0})],U.prototype,"destructive",void 0),a([l({type:String,attribute:"input-value"})],U.prototype,"inputValue",void 0),a([l({type:String,attribute:"input-placeholder"})],U.prototype,"inputPlaceholder",void 0),a([l({type:String,attribute:"input-label"})],U.prototype,"inputLabel",void 0),a([l({attribute:"close-on-backdrop",converter:Ve})],U.prototype,"closeOnBackdrop",void 0),a([l({type:Number})],U.prototype,"timer",void 0),customElements.get("aui-alert")||customElements.define("aui-alert",U)});function Bo(t,e){if(typeof document>"u")return Promise.reject(Error("AlertService \u53EA\u80FD\u5728\u700F\u89BD\u5668\u7AEF\u4F7F\u7528\uFF1A\u8ACB\u5728\u4E8B\u4EF6\u8655\u7406\u6216 afterNextRender \u4E2D\u547C\u53EB"));let i=document.createElement("aui-alert");return i.mode=t,i.heading=e.title??"",i.message=e.message??"",e.icon&&(i.icon=e.icon),e.confirmText&&(i.confirmText=e.confirmText),e.cancelText&&(i.cancelText=e.cancelText),i.destructive=e.destructive??!1,i.closeOnBackdrop=e.closeOnBackdrop??!0,i.inputValue=e.defaultValue??"",i.inputPlaceholder=e.placeholder??"",i.inputLabel=e.inputLabel??"",i.timer=e.timer??0,new Promise(o=>{let r=!1,s=n=>{r||(r=!0,i.remove(),o(n))};i.addEventListener("aui-confirm",n=>{s({confirmed:!0,value:n.detail.value})}),i.addEventListener("aui-cancel",()=>s({confirmed:!1,value:""})),document.body.appendChild(i),i.open=!0,(async()=>{let n=!1;for(;!n;)n=await i.updateComplete;i.open||s({confirmed:!1,value:""})})()})}var Io,rn,sn=u(()=>{Po();Io=t=>typeof t=="string"?{message:t}:t;rn={async alert(t){await Bo("alert",Io(t))},async confirm(t){return(await Bo("confirm",Io(t))).confirmed},async prompt(t){let e=await Bo("prompt",Io(t));return e.confirmed?e.value:null}}});var nn,an=u(()=>{ht();ie();Mi();nn=vt(class extends nt{constructor(){super(...arguments),this.key=v}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&(pe(t),this.key=e),i}})});var ln=u(()=>{an()});var cn,dn,zo=u(()=>{_();cn=w`
  :host {
    display: block;
    pointer-events: auto;
  }

  :host([hidden]) {
    display: none !important;
  }

  .toast {
    display: flex;
    align-items: flex-start;
    gap: var(--space-ms, 12px);
    box-sizing: border-box;
    width: 100%;
    padding: 12px 14px;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-primary, #0f172a);
    text-align: start;
    background: var(--color-base, #ffffff);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-lg, 12px);
    box-shadow: var(--shadow-toast, 0 10px 25px -5px rgb(0 0 0 / 15%));
    animation: toast-slide-in 220ms cubic-bezier(0.16, 1, 0.3, 1);
    transition:
      opacity 150ms ease-in,
      transform 150ms ease-in;
  }

  /* 已完成進場：之後被移動（例如隨 Modal 移入其子樹）時不再重播進場動畫 */
  .toast--entered {
    animation: none;
  }

  /* 退場：淡出並往螢幕邊緣滑出（方向由 Viewport 提供；單獨使用時往右） */
  :host([leaving]) .toast {
    opacity: 0;
    transform: translate(var(--_aui-toast-exit-x, 16px), var(--_aui-toast-exit-y, 0)) scale(0.97);
  }

  /* ─── 狀態圖示 ─── */
  .toast__icon {
    display: inline-flex;
    flex: none;
    align-items: center;
    height: calc(var(--leading-normal, 1.5) * 1em);
  }

  .toast__icon svg {
    width: 18px;
    height: 18px;
  }

  .toast--success .toast__icon {
    color: var(--color-success-text, #047857);
  }

  .toast--error .toast__icon {
    color: var(--color-danger, #ef4444);
  }

  .toast--warning .toast__icon {
    color: var(--color-warning, #f59e0b);
  }

  .toast--info .toast__icon {
    color: var(--color-info, #0284c7);
  }

  .toast--loading .toast__icon {
    color: var(--color-brand-600, #0f4c81);
  }

  /* ─── 內容（live region） ─── */
  .toast__content {
    flex: 1;
    min-width: 0;
    overflow-wrap: break-word;
  }

  .toast__title {
    font-weight: var(--weight-semibold, 600);
    color: var(--color-text-primary, #0f172a);
  }

  .toast__title + .toast__message {
    color: var(--color-text-secondary, #475569);
  }

  /* ─── 關閉鈕 ─── */
  .toast__close {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    margin: -1px -4px 0 0;
    padding: 0;
    color: var(--color-text-secondary, #475569);
    background: transparent;
    border: 0;
    border-radius: var(--radius-sm, 6px);
    cursor: pointer;
    transition:
      background-color var(--transition-base, 150ms ease),
      color var(--transition-base, 150ms ease);
  }

  .toast__close:hover {
    color: var(--color-text-primary, #0f172a);
    background: var(--color-surface, #f1f5f9);
  }

  .toast__close:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  .toast__close svg {
    width: 16px;
    height: 16px;
  }

  /* ─── 螢幕閱讀器專用文字 ─── */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @keyframes toast-slide-in {
    from {
      opacity: 0;
      transform: translateY(var(--_aui-toast-enter-y, 12px)) scale(0.95);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .toast {
      animation: none;
      transition: none;
    }
  }
`,dn=w`
  :host {
    --_aui-toast-edge: var(--space-lg, 24px);
    --_aui-toast-width: min(380px, calc(100vw - 32px));

    position: fixed;
    display: flex;
    gap: var(--space-sm, 8px);
    box-sizing: border-box;
    width: var(--_aui-toast-width);
    max-height: calc(100dvh - 2 * var(--_aui-toast-edge));
    margin: 0;
    padding: 0;
    color: inherit;
    background: transparent;
    border: 0;
    overflow: visible;
    pointer-events: none;
  }

  :host(:not(:popover-open)) {
    display: none;
  }

  :host,
  :host([data-placement^='bottom']) {
    top: auto;
    bottom: var(--_aui-toast-edge);
    flex-direction: column;
    justify-content: flex-end;

    --_aui-toast-enter-y: 12px;
  }

  :host([data-placement^='top']) {
    top: var(--_aui-toast-edge);
    bottom: auto;
    flex-direction: column-reverse;
    justify-content: flex-end;

    --_aui-toast-enter-y: -12px;
  }

  :host,
  :host([data-placement$='right']) {
    right: var(--_aui-toast-edge);
    left: auto;

    --_aui-toast-exit-x: 16px;
    --_aui-toast-exit-y: 0px;
  }

  :host([data-placement$='left']) {
    right: auto;
    left: var(--_aui-toast-edge);

    --_aui-toast-exit-x: -16px;
    --_aui-toast-exit-y: 0px;
  }

  :host([data-placement$='center']) {
    right: auto;
    left: calc((100% - var(--_aui-toast-width)) / 2);

    --_aui-toast-exit-x: 0px;
  }

  :host([data-placement='top-center']) {
    --_aui-toast-exit-y: -12px;
  }

  :host([data-placement='bottom-center']) {
    --_aui-toast-exit-y: 12px;
  }

  @media (max-width: 480px), (max-height: 480px) and (orientation: landscape) {
    :host,
    :host([data-placement]) {
      --_aui-toast-edge: var(--space-md, 16px);

      top: max(var(--_aui-toast-edge), env(safe-area-inset-top, 0px));
      right: auto;
      bottom: auto;
      left: calc((100% - var(--_aui-toast-width)) / 2);
      flex-direction: column-reverse;
      justify-content: flex-end;

      --_aui-toast-enter-y: -12px;
      --_aui-toast-exit-x: 0px;
      --_aui-toast-exit-y: -12px;
    }
  }

  @media (max-width: 480px) {
    :host,
    :host([data-placement]) {
      right: var(--_aui-toast-edge);
      left: var(--_aui-toast-edge);
      width: auto;
    }
  }
`});var Al,$t,Fo=u(()=>{_();M();N();ln();zo();ui();$o();O();Al=new Set(["success","error","warning","info","loading"]),$t=class extends x{constructor(...t){super(...t),this.variant="info",this.heading="",this.message="",this.noCloseButton=!1,this.leaving=!1,this.announced=!1,this.entered=!1,this.announceScheduled=!1,this.handleAnimationEnd=e=>{e.target===e.currentTarget&&(this.entered=!0)},this.handleClose=()=>{this.dispatchEvent(new CustomEvent("aui-close",{bubbles:!0,composed:!0}))}}static{this.styles=[se,cn]}connectedCallback(){super.connectedCallback(),this.announced||this.announceScheduled||(this.announceScheduled=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>{this.announced=!0})))}get resolvedVariant(){return Al.has(this.variant)?this.variant:"info"}renderContent(t){if(!this.announced)return v;let e=t==="loading"?"\u8F09\u5165\u4E2D":Bi[t];return p`
      <span class="sr-only">${e}：</span>
      ${this.heading?p`<div part="title" class="toast__title">${this.heading}</div>`:v}
      <div part="message" class="toast__message">${this.message}<slot></slot></div>
    `}render(){let t=this.resolvedVariant,e=t==="error"?"alert":"status";return p`
      <div
        part="base"
        class=${S({toast:!0,[`toast--${t}`]:!0,"toast--entered":this.entered})}
        @animationend=${this.handleAnimationEnd}
      >
        <span part="icon" class="toast__icon" aria-hidden="true">
          ${t==="loading"?re:Ii[t]}
        </span>
        ${nn(e,p`
              <div part="content" class="toast__content" role=${e} aria-atomic="true">
                ${this.renderContent(t)}
              </div>
            `)}
        ${this.noCloseButton?v:p`
                <button
                  part="close-button"
                  class="toast__close"
                  type="button"
                  aria-label="關閉通知"
                  @click=${this.handleClose}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              `}
      </div>
    `}};a([l({type:String,reflect:!0})],$t.prototype,"variant",void 0),a([l({type:String})],$t.prototype,"heading",void 0),a([l({type:String})],$t.prototype,"message",void 0),a([l({type:Boolean,attribute:"no-close-button"})],$t.prototype,"noCloseButton",void 0),a([l({type:Boolean,reflect:!0})],$t.prototype,"leaving",void 0),a([A()],$t.prototype,"announced",void 0),a([A()],$t.prototype,"entered",void 0),customElements.get("aui-toast")||customElements.define("aui-toast",$t)});var Vo,pn,hn,un,El,Cl,mn,fn,Tl,ft,gn,bn=u(()=>{_();zo();Oo();He();zi();ze();Fo();Vo={success:3e3,info:4e3,warning:5e3,error:6e3,loading:0},pn=3,hn=50,un="bottom-right",El=new Set(["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right"]),Cl=t=>typeof t=="string"&&El.has(t),mn=t=>typeof t=="string"&&Object.hasOwn(Vo,t),fn=t=>typeof t=="number"&&t>=0,Tl=class{constructor(){this.viewport=null,this.entries=new Map,this.order=[],this.maxVisible=pn,this.maxQueued=hn,this.durations={...Vo},this.placement=un,this.hovering=!1,this.lastPointer=null,this.focused=!1,this.nextId=0}configure(t){let{maxVisible:e,maxQueued:i,durations:o,placement:r}=t;Cl(r)&&this.setPlacement(r),typeof e=="number"&&Number.isFinite(e)&&(this.maxVisible=Math.max(1,Math.floor(e))),typeof i=="number"&&i>=0&&(this.maxQueued=Math.floor(i));for(let[s,n]of Object.entries(o??{}))mn(s)&&fn(n)&&(this.durations[s]=n);this.flush(),this.trimQueue()}resetConfig(){this.maxVisible=pn,this.maxQueued=hn,this.durations={...Vo},this.setPlacement(un)}setPlacement(t){this.placement=t;let e=this.viewport;e&&e.getAttribute("data-placement")!==t&&(e.setAttribute("data-placement",t),this.hovering=this.isPointerOverToast(),this.syncPause())}show(t){if(typeof document>"u")return{id:t.id??`aui-toast-${++this.nextId}`,update:()=>{},close:()=>{},closed:Promise.resolve()};let e=t.id?this.entries.get(t.id):void 0;if(e&&e.state!=="leaving")return this.update(e,t),e.handle;let i=t.id??`aui-toast-${++this.nextId}`,o=document.createElement("aui-toast"),r,s=new Promise(c=>r=c),n={id:i,element:o,timer:new Vi(()=>this.close(n)),handle:{id:i,update:c=>this.update(n,c),close:()=>this.close(n),closed:s},duration:0,state:"queued",resolveClosed:r};return this.apply(n,{...t,variant:t.variant??"info"}),this.entries.set(i,n),this.order.push(n),this.flush(),this.trimQueue(),n.handle}updateById(t,e){let i=this.entries.get(t);i&&i.state!=="leaving"&&this.update(i,e)}closeById(t){let e=this.entries.get(t);e&&this.close(e)}async closeAll(){let t=[...this.order];for(let e of t)this.close(e);await Promise.all(t.map(e=>e.handle.closed))}update(t,e){this.apply(t,e),t.state==="visible"&&this.startTimer(t)}apply(t,e){let{element:i}=t,o=e.variant===void 0?void 0:mn(e.variant)?e.variant:"info";o!==void 0&&(i.variant=o),e.title!==void 0&&(i.heading=e.title),e.message!==void 0&&(i.message=e.message),e.noCloseButton!==void 0&&(i.noCloseButton=e.noCloseButton),fn(e.duration)?t.duration=e.duration:o!==void 0&&(t.duration=this.durations[o])}close(t){t.state!=="leaving"&&(t.timer.stop(),t.state==="queued"?this.finalize(t):(t.state="leaving",t.element.leaving=!0,t.element.updateComplete.then(()=>{let e=t.element.shadowRoot?.querySelector('[part="base"]');window.setTimeout(()=>{t.element.remove(),this.finalize(t)},e?Lt(e):0)}),this.flush()))}finalize(t){let e=this.order.indexOf(t);e!==-1&&this.order.splice(e,1),this.entries.get(t.id)===t&&this.entries.delete(t.id),t.resolveClosed();let i=this.viewport;i&&!i.querySelector("aui-toast")&&Dt(i)&&i.hidePopover(),this.refreshPause(),this.flush()}refreshPause(){let t=this.viewport;t&&(this.hovering=this.isPointerOverToast(),this.focused=t.matches(":focus-within"),this.syncPause())}trimQueue(){let t=this.order.filter(i=>i.state==="queued"),e=t.length-this.maxQueued;for(let i of t.slice(0,Math.max(0,e)))this.close(i)}flush(){let t=this.order.filter(e=>e.state==="visible").length;for(let e of this.order){if(t>=this.maxVisible)break;e.state==="queued"&&(this.mount(e),t++)}}mount(t){let e=this.ensureViewport();t.state="visible",e.appendChild(t.element),typeof e.showPopover=="function"&&(Dt(e)||e.showPopover(),Is(e)),this.startTimer(t)}startTimer(t){t.timer.start(t.duration),this.paused&&t.timer.pause()}isPointerOverToast(){let t=this.viewport;if(!this.hovering||!t||!this.lastPointer)return!1;let e=t.getRootNode().elementFromPoint(this.lastPointer.x,this.lastPointer.y);return!!(e&&e!==t&&t.contains(e))}get paused(){return this.hovering||this.focused||document.visibilityState==="hidden"}syncPause(){let t=this.paused;for(let e of this.order)e.state==="visible"&&(t?e.timer.pause():e.timer.resume())}ensureViewport(){if(this.viewport){if(!this.viewport.isConnected){let i=je();i&&(this.viewport.slot=Ue),(i??document.body).appendChild(this.viewport),this.refreshPause()}return this.viewport}let t=document.createElement("div");t.setAttribute("popover","manual"),t.setAttribute("role","region"),t.setAttribute("aria-label","\u901A\u77E5"),t.setAttribute("data-aui-toast-viewport",""),t.setAttribute("data-placement",this.placement);let e=t.attachShadow({mode:"open"});return Qe(e,[dn]),e.appendChild(document.createElement("slot")),t.addEventListener("aui-close",i=>{let o=this.order.find(r=>r.element===i.target);o&&this.close(o)}),t.addEventListener("pointerover",i=>{this.hovering=!0,this.lastPointer={x:i.clientX,y:i.clientY},this.syncPause()}),t.addEventListener("pointerout",i=>{let o=i.relatedTarget;o&&t.contains(o)||(this.hovering=!1,this.syncPause())}),t.addEventListener("focusin",()=>{this.focused=!0,this.syncPause()}),t.addEventListener("focusout",i=>{let o=i.relatedTarget;o&&t.contains(o)||(this.focused=!1,this.syncPause())}),document.addEventListener("visibilitychange",()=>this.syncPause()),this.viewport=t,document.body.appendChild(t),Vs(t,{slot:Ue}),Fs(()=>this.refreshPause()),t}},ft=Bt("toast@1",()=>new Tl),gn={show(t){return ft.show(t)},success(t,e={}){return ft.show({...e,message:t,variant:"success"})},error(t,e={}){return ft.show({...e,message:t,variant:"error"})},warning(t,e={}){return ft.show({...e,message:t,variant:"warning"})},info(t,e={}){return ft.show({...e,message:t,variant:"info"})},loading(t,e={}){return ft.show({...e,message:t,variant:"loading"})},update(t,e){ft.updateById(t,e)},close(t){ft.closeById(t)},closeAll(){return ft.closeAll()},configure(t){ft.configure(t)},resetConfig(){ft.resetConfig()}}});var vn,Ll,Ge,yn=u(()=>{ht();ie();vn="important",Ll=" !"+vn,Ge=vt(class extends nt{constructor(t){if(super(t),t.type!==Q.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{let o=t[i];return o==null?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(t,[e]){let{style:i}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let o of this.ft)e[o]==null&&(this.ft.delete(o),o.includes("-")?i.removeProperty(o):i[o]=null);for(let o in e){let r=e[o];if(r!=null){this.ft.add(o);let s=typeof r=="string"&&r.endsWith(Ll);o.includes("-")||s?i.setProperty(o,s?r.slice(0,-11):r,s?vn:""):i[o]=r}}return q}})});var No=u(()=>{yn()});function fe(t,e){let i=Number(t);return Number.isInteger(i)&&i>=1&&i<=6?i:e}function ge(t,e,i){let{className:o,part:r,id:s}=e;switch(t){case 1:return p`<h1 class=${o} part=${r} id=${s}>${i}</h1>`;case 2:return p`<h2 class=${o} part=${r} id=${s}>${i}</h2>`;case 3:return p`<h3 class=${o} part=${r} id=${s}>${i}</h3>`;case 4:return p`<h4 class=${o} part=${r} id=${s}>${i}</h4>`;case 5:return p`<h5 class=${o} part=${r} id=${s}>${i}</h5>`;default:return p`<h6 class=${o} part=${r} id=${s}>${i}</h6>`}}var Ni=u(()=>{_()});var xn,wn=u(()=>{_();xn=w`
  :host {
    display: block;
    /* 作為 grid / flex 項目時允許縮小，避免超長字串撐破欄寬 */
    min-width: 0;
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  /* ─── 卡片本體 ─── */
  .card {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    height: 100%;
    min-width: 0;
    padding: var(--space-ms, 12px) 18px;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    color: inherit;
    text-decoration: none;
    background-color: var(--color-base, #ffffff);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-lg, 12px);
    transition:
      border-color var(--transition-base, 150ms ease),
      box-shadow var(--transition-base, 150ms ease),
      transform var(--transition-base, 150ms ease);
  }

  /* ─── HOT 推薦外框 ─── */
  .card--hot {
    border-color: color-mix(
      in srgb,
      var(--color-accent, #f59e0b) 45%,
      var(--color-border, #e2e8f0)
    );
  }

  /* ─── 連結卡片的互動回饋 ─── */
  .card--link {
    cursor: pointer;
  }

  .card--link:hover {
    border-color: var(--color-brand-600, #0f4c81);
    box-shadow: 0 6px 20px -4px color-mix(in srgb, var(--color-brand-600, #0f4c81) 12%, transparent);
    transform: translateY(-2px);
  }

  /* HOT 卡片懸停時保留琥珀色外框（加深為實色），不被品牌色蓋過 */
  .card--hot.card--link:hover {
    border-color: var(--color-accent, #f59e0b);
  }

  .card--link:active {
    transform: translateY(0);
  }

  .card--link:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /* ─── 圖示：左側圖示、右側內容 ─── */
  .card--icon {
    flex-direction: row;
    gap: var(--space-ms, 12px);
  }

  .card__icon {
    display: flex;
    flex: 0 0 auto;
    align-self: flex-start;
    color: var(--color-brand-text, #0f4c81);
  }

  .card__body {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-width: 0;
  }

  /* ─── 標題列 ─── */
  .card__header {
    display: flex;
    align-items: center;
    gap: var(--space-sm, 8px);
    min-width: 0;
  }

  .card__name {
    flex: 1 1 auto;
    min-width: 0;
    margin: 0;
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-bold, 700);
    line-height: var(--leading-snug, 1.375);
    color: var(--color-text-primary, #0f172a);
    overflow-wrap: anywhere;
    transition: color var(--transition-fast, 100ms ease);
  }

  /* 使用 brand-text（深色主題為亮色）確保懸停時仍符合對比 */
  .card--link:hover .card__name {
    color: var(--color-brand-text, #0f4c81);
  }

  .card__hot {
    flex: 0 0 auto;
    padding: 1px 6px;
    font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, 'SF Mono', 'Menlo', monospace);
    font-size: var(--text-2xs, 0.6875rem);
    font-weight: var(--weight-medium, 500);
    line-height: var(--leading-normal, 1.5);
    letter-spacing: 0.04em;
    color: var(--color-warning-text, #92400e);
    background-color: var(--color-warning-dim, rgba(245, 158, 11, 0.14));
    border: 1px solid var(--color-warning-border, rgba(245, 158, 11, 0.3));
    border-radius: var(--radius-sm, 6px);
  }

  /* ─── 簡介描述 ─── */
  .card__desc {
    margin: var(--space-xs, 4px) 0 var(--space-ms, 12px);
    font-size: var(--text-xs, 0.75rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    overflow-wrap: anywhere;
  }

  .card__desc--clamp {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: var(--_aui-card-lines, 2);
    line-clamp: var(--_aui-card-lines, 2);
    overflow: hidden;
  }

  /* ─── 標籤群：貼齊卡片底部，同一列卡片的標籤位置一致 ─── */
  .card__tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs, 4px);
    margin-top: auto;
  }

  /* 沒有簡介時，標籤群與名稱之間仍保留間距 */
  .card__desc[hidden] + .card__tags {
    padding-top: var(--space-ms, 12px);
  }

  /* ─── 無障礙動態降級 ─── */
  @media (prefers-reduced-motion: reduce) {
    .card,
    .card__name {
      transition: none !important;
    }

    .card--link:hover {
      transform: none !important;
    }
  }
`});var lt,_n=u(()=>{_();M();N();Z();No();Ni();me();wn();Ke();O();lt=class extends x{static{this.styles=xn}static{this.shadowRootOptions={...x.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.heading="",this.description="",this.hot=!1,this.hotLabel="HOT",this.headingLevel=3,this.lines=2,new _t(this)}render(){let t=zt(this.href),e=t!==void 0,i=Number.isFinite(this.lines)&&this.lines>0?Math.floor(this.lines):0,o=!!this.heading||F(this,"heading"),r=F(this),s=r||!!this.description,n=F(this,"tags"),c=F(this,"icon"),d=p`
      <div class="card__header" part="header">
        ${ge(fe(this.headingLevel,3),{className:"card__name",part:"heading",id:"heading"},p`<slot name="heading">${this.heading}</slot>`)}
        ${this.hot?p`<span class="card__hot" part="hot-badge" id="hot">${this.hotLabel}</span>`:v}
      </div>
      <div
        class=${S({card__desc:!0,"card__desc--clamp":i>0})}
        part="description"
        id="description"
        style=${Ge({"--_aui-card-lines":i>0?String(i):void 0})}
        ?hidden=${!s}
      >
        <slot></slot>${r?v:this.description}
      </div>
      <div class="card__tags" part="tags" id="tags" ?hidden=${!n}>
        <slot name="tags"></slot>
      </div>
    `,m=S({card:!0,"card--hot":this.hot,"card--link":e,"card--icon":c}),g=c?p`
          <div class="card__icon" part="icon"><slot name="icon"></slot></div>
          <div class="card__body" part="body">${d}</div>
        `:d;if(!e)return p`<div class=${m} part="base">${g}</div>`;let h=this.rel??(this.target==="_blank"?"noopener noreferrer":void 0),b=o?this.hot?"heading hot":"heading":void 0,f=[s?"description":"",n?"tags":""].filter(Boolean).join(" ")||void 0;return p`
      <a
        class=${m}
        part="base"
        href=${t}
        target=${$(this.target)}
        rel=${$(h)}
        aria-labelledby=${$(b)}
        aria-describedby=${$(f)}
      >
        ${g}
      </a>
    `}};a([l({type:String})],lt.prototype,"heading",void 0),a([l({type:String})],lt.prototype,"description",void 0),a([l({type:String})],lt.prototype,"href",void 0),a([l({type:String})],lt.prototype,"target",void 0),a([l({type:String})],lt.prototype,"rel",void 0),a([l({type:Boolean,reflect:!0})],lt.prototype,"hot",void 0),a([l({type:String,attribute:"hot-label"})],lt.prototype,"hotLabel",void 0),a([l({type:Number,attribute:"heading-level"})],lt.prototype,"headingLevel",void 0),a([l({type:Number})],lt.prototype,"lines",void 0),customElements.get("aui-card")||customElements.define("aui-card",lt)});var $n,Sn,kn=u(()=>{ht();ie();Mi();$n=(t,e,i)=>{let o=new Map;for(let r=e;r<=i;r++)o.set(t[r],r);return o},Sn=vt(class extends nt{constructor(t){if(super(t),t.type!==Q.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let o;i===void 0?i=e:e!==void 0&&(o=e);let r=[],s=[],n=0;for(let c of t)r[n]=o?o(c,n):n,s[n]=i(c,n),n++;return{values:s,keys:r}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,o]){let r=ps(t),{values:s,keys:n}=this.dt(e,i,o);if(!Array.isArray(r))return this.ut=n,s;let c=this.ut??=[],d=[],m,g,h=0,b=r.length-1,f=0,y=s.length-1;for(;h<=b&&f<=y;)if(r[h]===null)h++;else if(r[b]===null)b--;else if(c[h]===n[f])d[f]=It(r[h],s[f]),h++,f++;else if(c[b]===n[y])d[y]=It(r[b],s[y]),b--,y--;else if(c[h]===n[y])d[y]=It(r[h],s[y]),de(t,d[y+1],r[h]),h++,y--;else if(c[b]===n[f])d[f]=It(r[b],s[f]),de(t,r[h],r[b]),b--,f++;else if(m===void 0&&(m=$n(n,f,y),g=$n(c,h,b)),m.has(c[h]))if(m.has(c[b])){let k=g.get(n[f]),E=k!==void 0?r[k]:null;if(E===null){let T=de(t,r[h]);It(T,s[f]),d[f]=T}else d[f]=It(E,s[f]),de(t,r[h],E),r[k]=null;f++}else Di(r[b]),b--;else Di(r[h]),h++;for(;f<=y;){let k=de(t,d[y+1]);It(k,s[f]),d[f++]=k}for(;h<=b;){let k=r[h++];k!==null&&Di(k)}return this.ut=n,pe(t,d),q}})});var An=u(()=>{kn()});var En,Cn=u(()=>{_();En=w`
  /*
   * min-width: 0：作為 flex / grid 項目時，最小寬度預設為內容寬度，最長的一行會把元件撐出容器、
   * 水平捲動失效；歸零後由內部的捲動容器處理過寬的內容
   */
  :host {
    display: block;
    min-width: 0;
  }

  /* ─── 捲動容器 ─── */
  .code-view {
    box-sizing: border-box;
    margin: 0;
    padding: var(--space-sm, 8px) 0;
    font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, 'SF Mono', 'Menlo', monospace);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-primary, #0f172a);
    tab-size: ${4}; /* 與摺疊、寬度估算使用同一個值 */
    background: var(--color-surface, #f1f5f9);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-md, 8px);
    overflow: auto;
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-theme, 200ms ease);
  }

  .code-view:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /*
   * 內容寬度：行號列 + 最長一行（以 ch 估算，略為高估）。各分段的繪製範圍（paint containment）
   * 以此寬度為界，不設定時畫面外的分段寬度為 0，超出的長行會被裁切、水平捲動範圍也會跳動。
   * 64px = 行號列的左右內距 16px + 間距 4px + 摺疊鈕 14px，加上摺疊後「⋯」與誤差的餘裕；
   * 14px 為程式碼文字的右內距
   */
  .code-view__content {
    min-width: calc(
      var(--aui-code-view-digits) * 1ch + 0.5ch + 64px + var(--aui-code-view-columns) * 1ch + 14px
    );
  }

  /* ─── 分段：瀏覽器略過畫面外分段的排版與繪製，估計高度為行數 × 行高 ─── */
  .code-view__chunk {
    content-visibility: auto;
    contain-intrinsic-block-size: auto calc(var(--aui-code-view-lines) * 1lh);
  }

  /* ─── 每一行 ─── */
  .code-view__line {
    display: flex;
    align-items: flex-start;
  }

  /* 行號列：水平捲動時黏在左側 */
  .code-view__gutter {
    position: sticky;
    left: 0;
    z-index: 1;
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: var(--space-xs, 4px);
    padding: 0 10px 0 6px;
    background: var(--color-surface, #f1f5f9);
    user-select: none;
    transition: background-color var(--transition-theme, 200ms ease);
  }

  /* 行號使用 text-secondary：設計稿的 text-muted 在 surface 底上未達 WCAG AA（淺色 4.3:1、深色 3.1:1） */
  .code-view__number {
    display: inline-block;
    min-width: max(2.5ch, calc(var(--aui-code-view-digits) * 1ch));
    color: var(--color-text-secondary, #475569);
    text-align: right;
  }

  .code-view__fold,
  .code-view__fold-spacer {
    flex: none;
    width: 14px;
    height: 14px;
  }

  .code-view__fold {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    color: var(--color-text-secondary, #475569);
    background: none;
    border: none;
    border-radius: 3px;
    cursor: pointer;
  }

  .code-view__fold:hover {
    color: var(--color-text-primary, #0f172a);
  }

  .code-view__fold:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 0;
  }

  .code-view__fold svg {
    width: 12px;
    height: 12px;
    transform: rotate(90deg); /* 展開時朝下 */
    transition: transform var(--transition-base, 150ms ease);
  }

  .code-view__fold[aria-expanded='false'] svg {
    transform: none; /* 摺疊時朝右 */
  }

  .code-view__code {
    padding-right: 14px;
    white-space: pre;
  }

  /* 摺疊後的「⋯」：提示仍有隱藏內容 */
  .code-view__placeholder {
    flex: none;
    margin-left: -10px;
    padding: 0 6px;
    color: var(--color-text-secondary, #475569);
    background: var(--color-base, #ffffff);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-sm, 6px);
    line-height: 1.2;
    user-select: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .code-view,
    .code-view__gutter,
    .code-view__fold svg {
      transition: none;
    }
  }
`});function Tn(t){if(!t)return[];let e=t.split(/\r\n|\r|\n/);return e.length>1&&e[e.length-1]===""&&e.pop(),e}function Rl(t){let e=0;for(let i of t)if(i===" ")e++;else if(i==="	")e+=4-e%4;else return e;return-1}function Ln(t){let e=new Map,i=[],o=-1,r=s=>{for(;i.length&&i[i.length-1].indent>=s;){let{line:n}=i.pop();o>n&&e.set(n,o)}};return t.forEach((s,n)=>{let c=Rl(s);c<0||(r(c),i.push({indent:c,line:n}),o=n)}),r(-1),new Map([...e].sort(([s],[n])=>s-n))}function Ml(t){return t>65535||Dl.some(([e,i])=>t>=e&&t<=i)?2:1}function Rn(t){let e=0;for(let i of t){let o=i.length;if(/[^\x20-\x7e]/.test(i)){o=0;for(let r of i)o+=r==="	"?4-o%4:Ml(r.codePointAt(0))}o>e&&(e=o)}return e}var Dl,Dn=u(()=>{Dl=[[4352,4447],[8960,9215],[9728,10175],[11008,11263],[11904,42191],[44032,55203],[63744,64255],[65072,65103],[65280,65376],[65504,65510]]});var Ol,Pl,Qt,Mn=u(()=>{_();M();An();No();Cn();Dn();O();Ol=200,Pl=p`
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M6 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round"></path>
  </svg>
`,Qt=class extends x{constructor(...t){super(...t),this.code="",this.label="\u7A0B\u5F0F\u78BC",this.foldLabel="\u7B2C {start}\u2013{end} \u884C",this.collapsed=new Set,this.activeFold=-1,this.lines=[],this.foldRanges=new Map,this.columns=0,this.refocusFold=!1,this.handleClick=e=>{let i=e.target.closest?.(".code-view__fold");i&&this.toggleFold(Number(i.dataset.line))},this.handleKeydown=e=>{let i=e.target.closest?.(".code-view__fold");if(!i)return;let o=this.visibleLines().filter(c=>this.foldRanges.has(c)),r=o.indexOf(Number(i.dataset.line)),s=o[{ArrowDown:r+1,ArrowUp:r-1,Home:0,End:o.length-1}[e.key]??-1];if(s===void 0)return;e.preventDefault();let n=this.renderRoot.querySelector(`.code-view__fold[data-line="${s}"]`);n&&(this.renderRoot.querySelector('.code-view__fold[tabindex="0"]')?.setAttribute("tabindex","-1"),n.setAttribute("tabindex","0"),this.activeFold=s,n.focus())},this.handleCopy=e=>{let i=this.selectedRange();if(!i||!e.clipboardData)return;let o=[...this.renderRoot.querySelectorAll(".code-view__code")].filter(f=>i.intersectsNode(f));if(o.length===0)return;let r=f=>Number(f.parentElement.querySelector(".code-view__number").textContent)-1,s=o[0],n=o.at(-1),c=r(s),d=r(n),m=s.contains(i.startContainer)?this.columnOf(s,i.startContainer,i.startOffset):0,g=n.contains(i.endContainer),h=g?this.columnOf(n,i.endContainer,i.endOffset):this.lines[d].length,b=this.lines.slice(c,d+1);if(b[b.length-1]=b[b.length-1].slice(0,h),b[0]=b[0].slice(m),this.collapsed.has(d)&&!g){let f=this.foldRanges.get(d);b.push(...this.lines.slice(d+1,f+1)),d=f}e.clipboardData.setData("text/plain",b.join(`
`)),e.preventDefault()}}static{this.styles=En}foldAll(){this.setCollapsed(new Set(this.foldRanges.keys()))}unfoldAll(){this.setCollapsed(new Set)}setCollapsed(t){this.refocusFold=!!this.shadowRoot?.activeElement?.matches(".code-view__fold"),this.collapsed=t}updated(){this.refocusFold&&(this.refocusFold=!1,this.renderRoot.querySelector('.code-view__fold[tabindex="0"]')?.focus())}willUpdate(t){t.has("code")&&(this.lines=Tn(String(this.code??"")),this.foldRanges=Ln(this.lines),this.columns=Rn(this.lines),this.collapsed=new Set,this.activeFold=this.foldRanges.keys().next().value??-1)}visibleLines(){let t=[];for(let e=0;e<this.lines.length;e++)t.push(e),this.collapsed.has(e)&&(e=this.foldRanges.get(e));return t}toggleFold(t){let e=new Set(this.collapsed);e.delete(t)||e.add(t),this.collapsed=e,this.activeFold=t}columnOf(t,e,i){let o=document.createRange();return o.selectNodeContents(t),o.setEnd(e,i),o.toString().length}selectedRange(){let t=this.shadowRoot;if(!t)return null;try{let e=document.getSelection()?.getComposedRanges?.({shadowRoots:[t]})[0];if(!e){let o=t.getSelection?.();e=o?.rangeCount?o.getRangeAt(0):void 0}if(!e||e.collapsed||!t.contains(e.startContainer)||!t.contains(e.endContainer))return null;let i=document.createRange();return i.setStart(e.startContainer,e.startOffset),i.setEnd(e.endContainer,e.endOffset),i}catch{return null}}renderLine(t,e){let i=this.foldRanges.get(t),o=this.collapsed.has(t),r=i===void 0?p`<span class="code-view__fold-spacer"></span>`:p`<button
            class="code-view__fold"
            part="fold-button"
            type="button"
            data-line=${t}
            tabindex=${t===e?0:-1}
            aria-expanded=${String(!o)}
            aria-label=${(this.foldLabel||"\u7B2C {start}\u2013{end} \u884C").replace("{start}",String(t+1)).replace("{end}",String(i+1))}
          >
            ${Pl}
          </button>`;return p`<div class="code-view__line" part="line">
      <span class="code-view__gutter" part="gutter"
        ><span class="code-view__number" part="line-number" aria-hidden="true">${t+1}</span
        >${r}</span
      ><span class="code-view__code" part="code">${this.lines[t]}</span>${o?p`<span class="code-view__placeholder" part="fold-placeholder" aria-hidden="true"
              >⋯</span
            >`:v}
    </div>`}render(){let t=this.visibleLines(),e=t.includes(this.activeFold)&&this.foldRanges.has(this.activeFold)?this.activeFold:t.find(s=>this.foldRanges.has(s))??-1,i=[];for(let s of t){let n=Math.floor(s/Ol);i.at(-1)?.index!==n&&i.push({index:n,lines:[]}),i.at(-1).lines.push(s)}let o=Math.max(2,String(this.lines.length).length),r=Ge({"--aui-code-view-digits":String(o),"--aui-code-view-columns":String(this.columns)});return p`
      <div
        class="code-view"
        part="base"
        role="region"
        aria-label=${this.label}
        tabindex="0"
        @keydown=${this.handleKeydown}
        @click=${this.handleClick}
        @copy=${this.handleCopy}
      >
        <div class="code-view__content" style=${r}>
          ${Sn(i,s=>s.index,s=>p`
                <div
                  class="code-view__chunk"
                  style=${Ge({"--aui-code-view-lines":String(s.lines.length)})}
                >
                  ${s.lines.map(n=>this.renderLine(n,e))}
                </div>
              `)}
        </div>
      </div>
    `}};a([l({type:String})],Qt.prototype,"code",void 0),a([l({type:String})],Qt.prototype,"label",void 0),a([l({type:String,attribute:"fold-label"})],Qt.prototype,"foldLabel",void 0),a([A()],Qt.prototype,"collapsed",void 0),customElements.get("aui-code-view")||customElements.define("aui-code-view",Qt)});var On,Pn=u(()=>{_();On=w`
  :host {
    display: block;
    min-width: 0;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* ─── 外層容器（原生 details） ─── */
  .accordion {
    box-sizing: border-box;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    color: var(--color-text-primary, #0f172a);
    background-color: var(--color-base, #ffffff);
    border: 1px solid var(--color-border, #e2e8f0);
    transition: border-color var(--transition-base, 150ms ease);
  }

  /* 展開時外框高亮 */
  .accordion[open] {
    border-color: var(--color-brand-border, rgba(15, 76, 129, 0.25));
  }

  /* ─── 預設排版 ─── */
  .accordion--doc {
    padding: var(--space-md, 16px) var(--space-lg, 24px);
    border-radius: var(--radius-lg, 12px);
  }

  .accordion--faq {
    padding: var(--space-ms, 12px) var(--space-md, 16px);
    border-radius: var(--radius-md, 8px);
  }

  /* plain：無外框（側欄選單） */
  .accordion--plain {
    padding: 0;
    background-color: transparent;
    border: none;
    border-radius: 0;
  }

  .accordion--plain .accordion__summary {
    padding: var(--space-xs, 4px);
  }

  .accordion--plain .accordion__summary:focus-visible {
    outline-offset: -2px;
  }

  /* ─── 標題列（原生 summary） ─── */
  .accordion__summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm, 8px);
    font-weight: var(--weight-bold, 700);
    line-height: var(--leading-snug, 1.375);
    color: var(--color-text-primary, #0f172a);
    list-style: none; /* 移除原生的展開標記，改用自訂箭頭 */
    cursor: pointer;
    user-select: none;
    border-radius: var(--radius-sm, 6px);
    transition: color var(--transition-fast, 100ms ease);
  }

  .accordion__summary::-webkit-details-marker {
    display: none;
  }

  .accordion--faq .accordion__summary,
  .accordion--plain .accordion__summary {
    font-weight: var(--weight-semibold, 600);
  }

  /* 使用 brand-text（深色主題為亮色）確保懸停時仍符合對比 */
  .accordion__summary:hover {
    color: var(--color-brand-text, #0f4c81);
  }

  .accordion__summary:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  .accordion__heading {
    flex: 1 1 auto;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  /* ─── 展開指示箭頭：收合時朝右，展開時旋轉朝下 ─── */
  .accordion__icon {
    flex: 0 0 auto;
    width: 16px;
    height: 16px;
    color: var(--color-text-secondary, #475569);
    transition: transform var(--transition-base, 150ms ease);
  }

  .accordion__summary:hover .accordion__icon {
    color: inherit;
  }

  .accordion[open] .accordion__icon {
    transform: rotate(90deg);
  }

  /* ─── 內容 ─── */
  .accordion__body {
    margin-top: var(--space-md, 16px);
    padding-top: var(--space-sm, 8px);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    border-top: 1px dashed var(--color-border, #e2e8f0);
    overflow-wrap: anywhere;
  }

  .accordion--faq .accordion__body {
    margin-top: var(--space-ms, 12px);
  }

  .accordion--plain .accordion__body {
    margin-top: 0;
    padding: 0 var(--space-xs, 4px) var(--space-xs, 4px);
    border-top: none;
  }

  /* 內容（預設 slot）中的段落與清單：預設間距與縮排層次；不套用到 heading slot */
  slot:not([name])::slotted(p),
  slot:not([name])::slotted(ul),
  slot:not([name])::slotted(ol) {
    margin: 0 0 var(--space-sm, 8px);
  }

  slot:not([name])::slotted(ul),
  slot:not([name])::slotted(ol) {
    padding-inline-start: var(--space-lg, 24px);
  }

  slot:not([name])::slotted(:last-child) {
    margin-bottom: 0;
  }

  /* ─── 無障礙動態降級 ─── */
  @media (prefers-reduced-motion: reduce) {
    .accordion,
    .accordion__summary,
    .accordion__icon {
      transition: none !important;
    }
  }
`});var Il,Ft,In=u(()=>{_();M();N();Pn();O();Il=new Set(["doc","faq","plain"]),Ft=class extends x{constructor(...t){super(...t),this.heading="",this.open=!1,this.name="",this.variant="doc",this.handleNativeToggle=()=>{this.details&&this.details.open!==this.open&&(this.open=this.details.open)}}static{this.styles=On}show(){this.setOpen(!0)}hide(){this.setOpen(!1)}toggle(){this.setOpen(!(this.details?.open??this.open))}focus(t){let e=this.shadowRoot?.querySelector("summary");e?e.focus(t):super.focus(t)}setOpen(t){this.open=t,this.details&&(this.details.open=t)}connectedCallback(){if(super.connectedCallback(),!this.open||!this.name)return;let t=this.groupMembers().filter(e=>e.open);if(t.some(e=>!!(this.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_PRECEDING)))this.open=!1;else for(let e of t)e.open=!1}updated(t){if((t.has("open")||t.has("name"))&&this.open&&this.name)for(let e of this.groupMembers())e.open&&=!1;this.notifiedOpen===void 0?this.notifiedOpen=this.open:this.notifiedOpen!==this.open&&(this.notifiedOpen=this.open,this.dispatchEvent(new CustomEvent("aui-toggle",{detail:{open:this.open},bubbles:!0,composed:!0})))}groupMembers(){return[...this.getRootNode().querySelectorAll("aui-accordion")].filter(t=>t!==this&&t.name===this.name&&!t.contains(this)&&!this.contains(t))}render(){let t=Il.has(this.variant)?this.variant:"doc";return p`
      <details
        class=${S({accordion:!0,[`accordion--${t}`]:!0})}
        part="base"
        .open=${this.open}
        @toggle=${this.handleNativeToggle}
      >
        <summary class="accordion__summary" part="summary">
          <span class="accordion__heading" part="heading">
            <slot name="heading">${this.heading}</slot>
          </span>
          <svg
            class="accordion__icon"
            part="icon"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m6 3.5 4.5 4.5L6 12.5" />
          </svg>
        </summary>
        <div class="accordion__body" part="body">
          <slot></slot>
        </div>
      </details>
    `}};a([l({type:String})],Ft.prototype,"heading",void 0),a([l({type:Boolean,reflect:!0})],Ft.prototype,"open",void 0),a([l({type:String,reflect:!0})],Ft.prototype,"name",void 0),a([l({type:String,reflect:!0})],Ft.prototype,"variant",void 0),a([P("details")],Ft.prototype,"details",void 0),customElements.get("aui-accordion")||customElements.define("aui-accordion",Ft)});var Bn,zn=u(()=>{_();Bn=w`
  /* ─── dialog：面板貼齊左側或右側 ─── */
  .drawer {
    padding: 0;
  }

  /* ─── 遮罩 ─── */
  .drawer::backdrop {
    backdrop-filter: blur(2px);
    transition: opacity 200ms ease-out;
  }

  /* ─── 面板：全高，從所在側滑入 ─── */
  .drawer__panel {
    position: absolute;
    top: 0;
    bottom: 0;
    width: var(--aui-drawer-width, 280px);
    max-width: 85%;
    /* 瀏海與圓角螢幕的安全區域（左右側只需處理所在的一側） */
    padding-top: env(safe-area-inset-top, 0px);
    padding-bottom: env(safe-area-inset-bottom, 0px);
    box-shadow: var(--shadow-drawer, 0 8px 30px rgb(0 0 0 / 25%));
    transition: transform 250ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  .drawer__panel--left {
    left: 0;
    padding-left: env(safe-area-inset-left, 0px);
    border-right: 1px solid var(--color-border, #e2e8f0);
    --aui-drawer-offscreen: -100%;
  }

  .drawer__panel--right {
    right: 0;
    padding-right: env(safe-area-inset-right, 0px);
    border-left: 1px solid var(--color-border, #e2e8f0);
    --aui-drawer-offscreen: 100%;
  }

  .drawer--leaving .drawer__panel {
    transform: translateX(var(--aui-drawer-offscreen));
    transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
  }

  @starting-style {
    .drawer[open] .drawer__panel {
      transform: translateX(var(--aui-drawer-offscreen));
    }
  }

  /* ─── 頁首：與導覽列同高 ─── */
  .drawer__header {
    box-sizing: border-box;
    min-height: var(--nav-height, 64px);
    padding: var(--space-sm, 8px) var(--space-lg, 24px);
  }

  .drawer__title {
    font-size: var(--text-base, 1rem);
  }

  /* ─── 內容 ─── */
  .drawer__body {
    padding: var(--space-md, 16px) var(--space-lg, 24px);
    overscroll-behavior: contain;
  }

  @media (prefers-reduced-motion: reduce) {
    .drawer::backdrop,
    .drawer__panel {
      transition: none;
    }
  }
`});var Hi,Fn=u(()=>{M();zn();Co();To();O();Hi=class extends K{constructor(...t){super(...t),this.placement="left"}static{this.styles=[Fi("drawer"),Bn]}render(){return this.renderDialog({prefix:"drawer",panelClass:`drawer__panel--${this.placement==="right"?"right":"left"}`})}};a([l({type:String,reflect:!0})],Hi.prototype,"placement",void 0),customElements.get("aui-drawer")||customElements.define("aui-drawer",Hi)});var Vn,Nn=u(()=>{_();Vn=w`
  :host {
    display: block;
    min-width: 0;
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  /* ─── 虛線框（按鈕，同時是拖放目標） ─── */
  .dropzone {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-xs, 4px);
    box-sizing: border-box;
    width: 100%;
    padding: var(--space-xl, 40px) var(--space-md, 16px);
    margin: 0;
    font: inherit;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    text-align: center;
    color: var(--color-text-secondary, #475569);
    background-color: var(--color-base, #ffffff);
    /* 規格為 --color-border，但淺色主題下在白底上幾乎看不見虛線；改用較清晰的 ghost-border */
    border: 1px dashed var(--color-ghost-border, #cbd5e1);
    border-radius: var(--radius-md, 8px);
    cursor: pointer;
    transition:
      border-color var(--transition-base, 150ms ease),
      background-color var(--transition-base, 150ms ease);
  }

  /* 拖曳中不套用懸停的品牌色邊框，讓琥珀色的回饋優先 */
  .dropzone:hover:not(:disabled, .is-dragging) {
    border-color: var(--color-brand-500, #1b6ca8);
  }

  .dropzone:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /* ─── 拖曳檔案懸浮：整塊染上 Accent 琥珀色，邊框加亮 ─── */
  .dropzone.is-dragging {
    border-color: var(--color-accent, #f59e0b);
    background-color: var(--color-accent-dim, rgba(245, 158, 11, 0.14));
  }

  /* 拖曳時子元素不接收指標事件，避免游標經過圖示與文字時反覆觸發 dragenter / dragleave */
  .dropzone.is-dragging > * {
    pointer-events: none;
  }

  /*
   * 拖曳時的底色是半透明的琥珀色，實際對比取決於元件背後的顏色；
   * 提示文字改用主要文字色，確保放在較亮的深色容器（如卡片、彈窗）內仍符合對比。
   */
  .dropzone.is-dragging .dropzone__hint,
  .dropzone.is-dragging .dropzone__icon {
    color: var(--color-text-primary, #0f172a);
  }

  /*
   * 停用：按鈕不接收指標事件，讓拖放事件落在外層容器上
   * （停用的表單控制項在部分瀏覽器不會收到事件），游標樣式也改由容器提供。
   */
  .dropzone:disabled {
    pointer-events: none;
    opacity: 0.6;
  }

  .dropzone-area.is-disabled {
    cursor: not-allowed;
  }

  /* ─── 內容 ─── */
  .dropzone__icon {
    display: inline-flex;
    color: var(--color-text-secondary, #475569);
  }

  .dropzone__icon svg {
    display: block;
    width: 28px;
    height: 28px;
  }

  .dropzone__heading {
    max-width: 100%;
    font-weight: var(--weight-medium, 500);
    color: var(--color-text-primary, #0f172a);
    overflow-wrap: anywhere;
  }

  .dropzone__hint {
    max-width: 100%;
    font-size: var(--text-xs, 0.75rem);
    color: var(--color-text-secondary, #475569);
    overflow-wrap: anywhere;
  }

  /* ─── 錯誤訊息 ─── */
  .dropzone__error {
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-xs, 0.75rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-danger-text, #b91c1c);
    overflow-wrap: anywhere;
  }

  /* 沒有訊息時容器高度為 0，只有出現訊息才加上與虛線框的間距 */
  .dropzone__error.has-message {
    margin-top: var(--space-xs, 4px);
  }

  /* 原生檔案輸入框：僅作為開啟選取器的媒介，不顯示也不可聚焦 */
  .dropzone__input {
    display: none;
  }

  /* ─── 無障礙動態降級 ─── */
  @media (prefers-reduced-motion: reduce) {
    .dropzone {
      transition: none !important;
    }
  }
`});function Fl(t){return t.startsWith(".")?t.length>1:Bl.has(t)?!0:/^[^/*\s]+\/[^/*\s]+$/.test(t)}function Hn(t){return t.split(",").map(e=>e.trim().toLowerCase()).filter(Fl)}function Vl(t,e){if(e.length===0)return!0;let i=t.name.toLowerCase(),o=t.type.toLowerCase();return e.some(r=>r.startsWith(".")?i.endsWith(r):r.endsWith("/*")?o.startsWith(r.slice(0,-1)):o===r)}function Nl(t){let e=new Set;for(let i of Array.from(t?.items??[]))if(i.kind==="file"&&i.webkitGetAsEntry?.()?.isDirectory){let o=i.getAsFile();o&&e.add(o)}return e}var Bl,zl,Ho,J,Un=u(()=>{_();M();N();Z();me();Nn();O();Bl=new Set(["audio/*","video/*","image/*"]),zl=5;Ho=t=>Array.from(t.dataTransfer?.types??[]).includes("Files");J=class extends x{static{this.styles=Vn}static{this.shadowRootOptions={...x.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.accept="",this.multiple=!1,this.disabled=!1,this.heading="\u62D6\u653E\u6A94\u6848\u5230\u6B64\u8655\uFF0C\u6216\u9EDE\u64CA\u9078\u64C7\u6A94\u6848",this.hint="",this.acceptLabel="\u652F\u63F4\u683C\u5F0F\uFF1A",this.invalidTypeMessage="\u4E0D\u652F\u63F4\u7684\u6A94\u6848\u683C\u5F0F\uFF1A",this.tooManyMessage="\u4E00\u6B21\u53EA\u80FD\u9078\u64C7\u4E00\u500B\u6A94\u6848\uFF0C\u5DF2\u4F7F\u7528\u7B2C\u4E00\u500B\u6A94\u6848",this.dragging=!1,this.errorMessage="",this.dragDepth=0,this.handleWindowDragEnd=()=>{this.resetDrag()},this.handleClick=()=>this.open(),this.handleInputClick=t=>t.stopPropagation(),this.handleDragEnter=t=>{Ho(t)&&(t.preventDefault(),this.dragDepth++,this.disabled||(this.startDrag(),this.errorMessage=""))},this.handleDragOver=t=>{Ho(t)&&(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect=this.disabled?"none":"copy"),this.disabled||this.startDrag())},this.handleDragLeave=()=>{this.dragDepth!==0&&(this.dragDepth--,this.dragDepth===0&&this.resetDrag())},this.handleDrop=t=>{Ho(t)&&(t.preventDefault(),this.resetDrag(),this.disabled||this.receive(Array.from(t.dataTransfer?.files??[]),"drop",Nl(t.dataTransfer)))},this.handleInputChange=()=>{let t=this.input;if(!t)return;let e=Array.from(t.files??[]);t.value="",this.disabled||this.receive(e,"picker")},new _t(this)}open(){this.disabled||(this.errorMessage="",this.input?.click())}disconnectedCallback(){super.disconnectedCallback(),this.resetDrag()}willUpdate(t){t.has("disabled")&&this.disabled&&(this.dragging=!1)}startDrag(){if(!this.dragging){this.dragging=!0;for(let t of["drop","dragend"])window.addEventListener(t,this.handleWindowDragEnd,!0)}}resetDrag(){this.dragDepth=0,this.dragging=!1;for(let t of["drop","dragend"])window.removeEventListener(t,this.handleWindowDragEnd,!0)}receive(t,e,i=new Set){if(t.length===0)return;let o=Hn(this.accept),r=[],s=[];for(let n of t)i.has(n)?s.push({file:n,reason:"directory"}):Vl(n,o)?!this.multiple&&r.length>0?s.push({file:n,reason:"count"}):r.push(n):s.push({file:n,reason:"type"});this.errorMessage=this.describeRejections(s),r.length>0&&this.dispatchEvent(new CustomEvent("aui-file-drop",{detail:{files:r,source:e},bubbles:!0,composed:!0})),s.length>0&&this.dispatchEvent(new CustomEvent("aui-file-reject",{detail:{files:s.map(({file:n})=>n),rejections:s,source:e},bubbles:!0,composed:!0}))}describeRejections(t){let e=[],i=t.filter(({reason:o})=>o!=="count");if(i.length>0){let o=i.slice(0,zl).map(({file:s})=>s.name),r=i.length-o.length;e.push(this.invalidTypeMessage+o.join("\u3001")+(r>0?` \u2026\uFF08+${r}\uFF09`:""))}return t.some(({reason:o})=>o==="count")&&e.push(this.tooManyMessage),e.join(" ")}render(){let t=Hn(this.accept),e=this.hint||(t.length>0?this.acceptLabel+t.join("\u3001"):""),i=!!e||F(this,"hint");return p`
      <div
        class=${S({"dropzone-area":!0,"is-disabled":this.disabled})}
        @dragenter=${this.handleDragEnter}
        @dragover=${this.handleDragOver}
        @dragleave=${this.handleDragLeave}
        @drop=${this.handleDrop}
      >
        <button
          type="button"
          class=${S({dropzone:!0,"is-dragging":this.dragging})}
          part="base"
          ?disabled=${this.disabled}
          aria-labelledby="heading hint"
          aria-describedby="error"
          @click=${this.handleClick}
        >
          <span class="dropzone__icon" part="icon" aria-hidden="true">
            <slot name="icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 16V4" />
                <path d="m7 9 5-5 5 5" />
                <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </slot>
          </span>
          <span class="dropzone__heading" part="heading" id="heading">
            <!-- 不使用 slot 的 fallback：host 內的換行空白也會被指派到預設 slot，使 fallback 不顯示 -->
            <slot></slot>${F(this)?v:this.heading}
          </span>
          <span class="dropzone__hint" part="hint" id="hint" ?hidden=${!i}>
            <slot name="hint">${e}</slot>
          </span>
        </button>
        <!-- live region 需常駐於 DOM 並維持顯示，訊息出現時才會被播報；沒有訊息時不佔版面 -->
        <div
          class=${S({dropzone__error:!0,"has-message":!!this.errorMessage})}
          part="error"
          id="error"
          role="alert"
        >
          ${this.errorMessage}
        </div>
      </div>
      <input
        class="dropzone__input"
        type="file"
        tabindex="-1"
        aria-hidden="true"
        accept=${$(this.accept||void 0)}
        ?multiple=${this.multiple}
        ?disabled=${this.disabled}
        @click=${this.handleInputClick}
        @change=${this.handleInputChange}
      />
    `}};a([l({type:String})],J.prototype,"accept",void 0),a([l({type:Boolean,reflect:!0})],J.prototype,"multiple",void 0),a([l({type:Boolean,reflect:!0})],J.prototype,"disabled",void 0),a([l({type:String})],J.prototype,"heading",void 0),a([l({type:String})],J.prototype,"hint",void 0),a([l({type:String,attribute:"accept-label"})],J.prototype,"acceptLabel",void 0),a([l({type:String,attribute:"invalid-type-message"})],J.prototype,"invalidTypeMessage",void 0),a([l({type:String,attribute:"too-many-message"})],J.prototype,"tooManyMessage",void 0),a([A()],J.prototype,"dragging",void 0),a([A()],J.prototype,"errorMessage",void 0),a([P("input")],J.prototype,"input",void 0),customElements.get("aui-dropzone")||customElements.define("aui-dropzone",J)});var jn,qn=u(()=>{_();jn=w`
  :host {
    /* inline-flex：host 的大小等於按鈕本身，不受所在行的字級與行高影響（例如放在大標題旁） */
    display: inline-flex;
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* 內建的 Tooltip 只包住按鈕，維持 host 等於按鈕大小 */
  aui-tooltip,
  aui-tooltip::part(trigger) {
    display: inline-flex;
  }

  /* ─── 按鈕本體 ─── */
  .fav-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    padding: var(--space-xs, 4px);
    margin: 0;
    font: inherit;
    /* 規格為 text-muted；改用 text-secondary，讓未收藏的線條在深色主題的容器（--color-base）上仍達 3:1 */
    color: var(--color-text-secondary, #475569);
    background: transparent;
    border: none;
    border-radius: var(--radius-md, 8px);
    cursor: pointer;
    transition:
      color var(--transition-fast, 100ms ease),
      transform var(--transition-fast, 100ms ease);
  }

  /*
   * 已收藏：線條為加深的琥珀色（accent-hover，同規格的 #d97706），填色為 accent。
   * 懸停：規格的線條色 #f59e0b 在白底上對比只有 2.15:1（WCAG 1.4.11 需 3:1），同樣改用 accent-hover。
   */
  .fav-btn.is-favorite {
    color: var(--color-accent-hover, #d97706);
  }

  /* 只在支援懸停的裝置套用：觸控裝置點擊後 :hover 會殘留，取消收藏後仍顯示放大的琥珀色外框 */
  @media (hover: hover) {
    .fav-btn:hover:not(:disabled) {
      color: var(--color-accent-hover, #d97706);
      transform: scale(1.1);
    }
  }

  .fav-btn:active:not(:disabled) {
    transform: scale(0.95);
  }

  .fav-btn:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  .fav-btn:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* ─── 星號圖示 ─── */
  .fav-btn__icon {
    display: block;
    width: 20px;
    height: 20px;
    transition: fill var(--transition-fast, 100ms ease);
  }

  .fav-btn--sm .fav-btn__icon {
    width: 16px;
    height: 16px;
  }

  .fav-btn--lg .fav-btn__icon {
    width: 24px;
    height: 24px;
  }

  /* 已收藏：實心琥珀色 */
  .fav-btn.is-favorite .fav-btn__icon {
    fill: var(--color-accent, #f59e0b);
  }

  /* 切換時的微縮放彈跳以 Web Animations API 播放（見 favorite-btn.ts） */

  /* ─── 無障礙動態降級 ─── */
  @media (prefers-reduced-motion: reduce) {
    .fav-btn,
    .fav-btn__icon {
      transition: none !important;
      transform: none !important;
    }
  }
`});var Hl,Ul,Wn,jl,rt,Uo=u(()=>{_();M();N();qn();vo();O();Hl=[{transform:"scale(1)"},{transform:"scale(1.3)",offset:.4},{transform:"scale(0.92)",offset:.7},{transform:"scale(1)"}],Ul=320,Wn="\u6211\u7684\u6700\u611B",jl=new Set(["sm","md","lg"]),rt=class extends x{static{this.styles=jn}static{this.shadowRootOptions={...x.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.favorite=!1,this.disabled=!1,this.size="md",this.label=Wn,this.tooltip="",this.tooltipPlacement="top",this.noTooltip=!1,this.handleClick=t=>{if(this.disabled||t.composedPath()[0]!==this&&!(this.button&&t.composedPath().includes(this.button)))return;let e=!this.favorite;this.favorite=e,this.dispatchEvent(new CustomEvent("aui-change",{detail:{favorite:e},bubbles:!0,composed:!0})),this.favorite===e&&this.bounce()},this.addEventListener("click",this.handleClick)}bounce(){this.icon?.animate&&(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(this.bounceAnimation?.cancel(),this.bounceAnimation=this.icon.animate(Hl,{duration:Ul,easing:"ease"})))}render(){let t=jl.has(this.size)?this.size:"md",e=this.label||Wn,i=this.tooltip||e,o=p`
      <button
        type="button"
        class=${S({"fav-btn":!0,[`fav-btn--${t}`]:!0,"is-favorite":this.favorite})}
        part="base"
        aria-pressed=${this.favorite?"true":"false"}
        aria-label=${e}
        ?disabled=${this.disabled}
      >
        <svg
          class="fav-btn__icon"
          part="icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path
            d="M12 3.5l2.63 5.33 5.87.86-4.25 4.14 1 5.85L12 16.92l-5.25 2.76 1-5.85L3.5 9.69l5.87-.86L12 3.5z"
          />
        </svg>
      </button>
    `;return this.noTooltip?o:p`
      <aui-tooltip
        part="tooltip"
        .content=${i}
        .placement=${this.tooltipPlacement}
        ?disabled=${this.disabled}
      >
        ${o}
      </aui-tooltip>
    `}};a([l({type:Boolean,reflect:!0})],rt.prototype,"favorite",void 0),a([l({type:Boolean,reflect:!0})],rt.prototype,"disabled",void 0),a([l({type:String,reflect:!0})],rt.prototype,"size",void 0),a([l({type:String})],rt.prototype,"label",void 0),a([l({type:String})],rt.prototype,"tooltip",void 0),a([l({type:String,attribute:"tooltip-placement"})],rt.prototype,"tooltipPlacement",void 0),a([l({type:Boolean,attribute:"no-tooltip"})],rt.prototype,"noTooltip",void 0),a([P(".fav-btn")],rt.prototype,"button",void 0),a([P(".fav-btn__icon")],rt.prototype,"icon",void 0),customElements.get("aui-favorite-btn")||customElements.define("aui-favorite-btn",rt)});var Kn=u(()=>{Uo()});var Gn,Yn=u(()=>{_();Gn=w`
  /*
   * host 作為 container query 的容器：響應式斷點依 Footer 自身寬度判斷。
   * inline-size containment 讓 host 的內容寬度視為 0，因此明確撐滿容器寬度；
   * margin-top: auto 讓它在 flex 直向排列的頁面容器中被推到底部
   */
  :host {
    display: block;
    box-sizing: border-box;
    width: 100%;
    margin-top: auto;
    container: aui-footer / inline-size;
  }

  [hidden] {
    display: none !important;
  }

  /*
   * 文字使用 text-secondary：設計稿的 text-muted 在 surface 底上對比約 4.4:1，未達 WCAG AA
   */
  .footer {
    box-sizing: border-box;
    padding-block: var(--space-md, 16px);
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-xs, 0.75rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    background: var(--color-surface, #f1f5f9);
    border-top: 1px solid var(--color-border, #e2e8f0);
    transition:
      background-color var(--transition-theme, 200ms ease),
      border-color var(--transition-theme, 200ms ease);
  }

  .footer--columns {
    padding-block: var(--space-xl, 40px) var(--space-md, 16px);
  }

  .footer__inner {
    max-width: var(--layout-max-width, 1600px);
    margin-inline: auto;
    padding-inline: var(--layout-gutter, 24px);
  }

  /* ─── 多欄導覽 ─── */
  .footer__columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: var(--space-lg, 24px);
    margin-bottom: var(--space-lg, 24px);
  }

  .footer__column-heading {
    margin: 0 0 var(--space-sm, 8px);
    font-size: var(--text-sm, 0.875rem);
    font-weight: var(--weight-semibold, 600);
    line-height: var(--leading-snug, 1.375);
    color: var(--color-text-primary, #0f172a);
  }

  .footer__list {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs, 4px);
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--text-sm, 0.875rem);
  }

  /* ─── 版權列 ─── */
  .footer__bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm, 8px) var(--space-md, 16px);
  }

  .footer--columns .footer__bottom {
    padding-top: var(--space-md, 16px);
    border-top: 1px solid var(--color-border, #e2e8f0);
  }

  .footer__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm, 8px);
    margin-right: auto;
  }

  .footer__copyright {
    margin: 0;
  }

  .footer__version {
    padding: 1px 6px;
    font-family: var(--font-mono, 'JetBrains Mono', ui-monospace, 'SF Mono', 'Menlo', monospace);
    font-size: var(--text-xs, 0.75rem);
    color: var(--color-text-secondary, #475569);
    background: var(--color-base, #ffffff);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-sm, 6px);
  }

  .footer__links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-md, 16px);
  }

  .footer__social {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm, 8px);
  }

  /* ─── 連結：多欄內為元件渲染的 <a>，次要選單與社群連結為 slot 的直接子元素 ─── */
  .footer__list a,
  ::slotted(a) {
    color: var(--color-text-secondary, #475569);
    text-decoration: none;
    border-radius: var(--radius-sm, 6px);
    transition: color var(--transition-base, 150ms ease);
  }

  .footer__list a:hover,
  ::slotted(a:hover) {
    color: var(--color-brand-text, #0f4c81);
    text-decoration: underline;
  }

  .footer__list a:focus-visible,
  ::slotted(a:focus-visible) {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  .footer__social ::slotted(a) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    min-height: 32px;
  }

  /* ─── 螢幕閱讀器專用文字（外部連結提示） ─── */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  /* ─── 窄版：版權列直向堆疊 ─── */
  @container aui-footer (width < 640px) {
    .footer__inner {
      padding-inline: var(--space-md, 16px);
    }

    .footer__bottom {
      flex-direction: column;
      align-items: flex-start;
    }

    .footer__meta {
      margin-right: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .footer,
    .footer__list a,
    ::slotted(a) {
      transition: none;
    }
  }
`});var Xn,gt,Jn=u(()=>{_();M();N();Z();Ni();Ke();me();Yn();O();Xn=t=>typeof t=="object"&&!!t,gt=class extends x{static{this.styles=Gn}constructor(){super(),this.columns=[],this.copyrightHolder="",this.version="",this.headingLevel=2,this.columnsLabel="\u7DB2\u7AD9\u5C0E\u89BD",this.linksLabel="\u9801\u5C3E\u9023\u7D50",this.externalLabel="\uFF08\u53E6\u958B\u65B0\u8996\u7A97\uFF09",new _t(this)}copyrightText(){if(!this.copyrightHolder)return"";let t=new Date().getFullYear(),e=this.copyrightSince;return`\xA9 ${e!==void 0&&Number.isInteger(e)&&e>0&&e<t?`${e}\u2013${t}`:t} ${this.copyrightHolder}`}renderLink(t){let e=$(zt(t.href));return t.external?p`<a href=${e} target="_blank" rel="noopener noreferrer"
          >${t.label}<span class="sr-only">${this.externalLabel}</span></a
        >`:p`<a href=${e}>${t.label}</a>`}get columnList(){return Array.isArray(this.columns)?this.columns.filter(Xn).map(t=>({...t,links:Array.isArray(t.links)?t.links.filter(Xn):[]})):[]}renderColumns(t){if(!t.length)return v;let e=fe(this.headingLevel,2);return p`
      <nav class="footer__columns" part="columns" aria-label=${this.columnsLabel}>
        ${t.map((i,o)=>p`
            <div class="footer__column" part="column">
              ${i.heading?ge(e,{className:"footer__column-heading",part:"column-heading",id:`column-${o}`},i.heading):v}
              <ul
                class="footer__list"
                aria-labelledby=${$(i.heading?`column-${o}`:void 0)}
              >
                ${i.links.map(r=>p`<li>${this.renderLink(r)}</li>`)}
              </ul>
            </div>
          `)}
      </nav>
    `}render(){let t=this.columnList,e=t.length>0,i=F(this,"copyright"),o=this.copyrightText(),r=F(this,"links"),s=F(this,"social"),n=(this.version??"").trim();return p`
      <footer class=${S({footer:!0,"footer--columns":e})} part="base">
        <div class="footer__inner">
          ${this.renderColumns(t)}
          <div class="footer__bottom" part="bottom">
            <div class="footer__meta">
              <!-- 使用 <div>：copyright slot 可放入段落，用 <p> 會形成巢狀段落 -->
              <div
                class="footer__copyright"
                part="copyright"
                ?hidden=${!i&&!o}
              >
                <slot name="copyright">${o}</slot>
              </div>
              ${n?p`<span class="footer__version" part="version"
                      >${/^v\d/i.test(n)?n:`v${n}`}</span
                    >`:v}
            </div>
            <nav
              class="footer__links"
              part="links"
              aria-label=${this.linksLabel}
              ?hidden=${!r}
            >
              <slot name="links"></slot>
            </nav>
            <div class="footer__social" part="social" ?hidden=${!s}>
              <slot name="social"></slot>
            </div>
          </div>
        </div>
      </footer>
    `}};a([l({attribute:!1})],gt.prototype,"columns",void 0),a([l({type:String,attribute:"copyright-holder"})],gt.prototype,"copyrightHolder",void 0),a([l({type:Number,attribute:"copyright-since"})],gt.prototype,"copyrightSince",void 0),a([l({type:String})],gt.prototype,"version",void 0),a([l({type:Number,attribute:"heading-level"})],gt.prototype,"headingLevel",void 0),a([l({type:String,attribute:"columns-label"})],gt.prototype,"columnsLabel",void 0),a([l({type:String,attribute:"links-label"})],gt.prototype,"linksLabel",void 0),a([l({type:String,attribute:"external-label"})],gt.prototype,"externalLabel",void 0),customElements.get("aui-footer")||customElements.define("aui-footer",gt)});var Qn,Zn=u(()=>{_();Qn=w`
  :host {
    display: block;
    min-width: 0;
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  .header {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm, 8px);
    min-width: 0;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    color: var(--color-text-primary, #0f172a);
  }

  /* ─── 分類標籤與 HOT 徽標 ─── */
  .header__tags {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-xs, 4px);
  }

  /* ─── 標題列：主標題、收藏鈕與右側操作；空間不足時操作換到下一行，不擠壓標題 ─── */
  .header__title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: var(--space-sm, 8px);
    min-width: 0;
  }

  /* 標題與收藏鈕為一組，永遠在同一行；標題至少保留 12rem 才與操作並排 */
  .header__title-group {
    display: flex;
    flex: 1 1 12rem;
    align-items: flex-start;
    gap: var(--space-sm, 8px);
    min-width: 0;
  }

  .header__title {
    min-width: 0;
    margin: 0;
    font-size: var(--text-3xl, 1.875rem);
    font-weight: var(--weight-black, 900);
    line-height: var(--leading-tight, 1.25);
    letter-spacing: -0.02em;
    color: var(--color-text-primary, #0f172a);
    overflow-wrap: anywhere;
  }

  /* 收藏鈕對齊標題的第一行（標題換行時不會落在整段的中間）：(第一行行高 − 按鈕高度 32px) / 2 */
  .header__fav {
    flex: 0 0 auto;
    margin-top: calc((var(--text-3xl, 1.875rem) * var(--leading-tight, 1.25) - 32px) / 2);
  }

  /* 右側操作靠右對齊，高度與標題第一行一致以垂直置中 */
  .header__actions {
    display: flex;
    flex: 0 0 auto;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm, 8px);
    min-height: calc(var(--text-3xl, 1.875rem) * var(--leading-tight, 1.25));
    margin-inline-start: auto;
  }

  /* ─── 簡述文字 ─── */
  .header__desc {
    margin: 0;
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    overflow-wrap: anywhere;
  }
`});var bt,ta=u(()=>{_();M();xo();Ni();me();Kn();Hs();Zn();O();bt=class extends x{static{this.styles=Qn}constructor(){super(),this.heading="",this.description="",this.headingLevel=1,this.hot=!1,this.hotLabel="HOT",this.favoritable=!1,this.favorite=!1,this.favoriteLabel="\u6211\u7684\u6700\u611B",this.handleFavoriteChange=t=>{t.stopPropagation();let e=t.detail.favorite;this.favorite=e,this.dispatchEvent(new CustomEvent("aui-favorite-change",{detail:{favorite:e},bubbles:!0,composed:!0})),this.favorite!==e&&(t.currentTarget.favorite=this.favorite)},new _t(this)}render(){let t=F(this,"breadcrumb"),e=F(this,"tags"),i=!!this.heading||F(this,"heading"),o=F(this,"actions"),r=F(this),s=r||!!this.description,n=i?ge(fe(this.headingLevel,1),{className:"header__title",part:"heading",id:"heading"},p`<slot name="heading">${this.heading}</slot>`):v;return p`
      <div class="header" part="base">
        <div class="header__breadcrumb" part="breadcrumb" ?hidden=${!t}>
          <slot name="breadcrumb"></slot>
        </div>
        <div class="header__tags" part="tags" ?hidden=${!e&&!this.hot}>
          <slot name="tags"></slot>
          ${this.hot?p`<aui-tag class="header__hot" part="hot-badge" variant="warning"
                  >${this.hotLabel}</aui-tag
                >`:v}
        </div>
        <div class="header__title-row" part="title-row">
          <div class="header__title-group">
            ${n}
            ${this.favoritable?p`<aui-favorite-btn
                    class="header__fav"
                    part="favorite-button"
                    size="lg"
                    label=${this.favoriteLabel}
                    .favorite=${Fe(this.favorite)}
                    @aui-change=${this.handleFavoriteChange}
                  ></aui-favorite-btn>`:v}
          </div>
          <div class="header__actions" part="actions" ?hidden=${!o}>
            <slot name="actions"></slot>
          </div>
        </div>
        <div class="header__desc" part="description" ?hidden=${!s}>
          <slot></slot>${r?v:this.description}
        </div>
      </div>
    `}};a([l({type:String})],bt.prototype,"heading",void 0),a([l({type:String})],bt.prototype,"description",void 0),a([l({type:Number,attribute:"heading-level"})],bt.prototype,"headingLevel",void 0),a([l({type:Boolean,reflect:!0})],bt.prototype,"hot",void 0),a([l({type:String,attribute:"hot-label"})],bt.prototype,"hotLabel",void 0),a([l({type:Boolean,reflect:!0})],bt.prototype,"favoritable",void 0),a([l({type:Boolean,reflect:!0})],bt.prototype,"favorite",void 0),a([l({type:String,attribute:"favorite-label"})],bt.prototype,"favoriteLabel",void 0),customElements.get("aui-header")||customElements.define("aui-header",bt)});var Ui,jo=u(()=>{_();Ui=w`
  :host {
    display: inline-block;
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none !important;
  }

  .popover__trigger {
    display: inline-flex;
    vertical-align: middle;
  }

  /* ─── 面板：原生 Popover API 進入 Top Layer，位置由 @floating-ui/dom 計算 ─── */
  .popover__panel {
    position: fixed;
    inset: unset;
    top: 0;
    left: 0;
    box-sizing: border-box;
    width: max-content;
    min-width: 10rem;
    max-width: min(22.5rem, calc(100vw - 16px));
    max-height: calc(100vh - 16px);
    margin: 0;
    padding: var(--space-sm, 8px);
    overflow: auto;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-primary, #0f172a);
    background-color: var(--color-base, #ffffff);
    border: 1px solid var(--color-border, #e2e8f0);
    border-radius: var(--radius-md, 8px);
    box-shadow: var(--shadow-popover, 0 4px 12px rgb(0 0 0 / 28%));
    opacity: 0;
    transform: scale(0.95);
    transform-origin: var(--_aui-popover-origin, top left);
    /* 時長來自 motion token；popover.ts 讀取計算後的時長決定何時關閉 popover */
    transition:
      opacity var(--transition-base, 150ms ease),
      transform var(--transition-base, 150ms ease);
  }

  .popover__panel--visible {
    opacity: 1;
    transform: scale(1);
  }

  /* 內容沒有可聚焦元素時焦點落在面板本身：面板不在 Tab 順序中也不可操作，不畫焦點框（同 Modal 面板） */
  .popover__panel:focus {
    outline: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .popover__panel {
      transition: none !important;
      transform: none !important;
    }
  }
`});var ql,Wl,ct,qo=u(()=>{_();M();N();Z();fo();go();Ao();hi();ze();jo();O();ql=new Set(["aui-popover","aui-modal","aui-drawer","aui-alert"]),Wl='a[href], area[href], button, input, select, textarea, iframe, summary, [tabindex], [contenteditable="true"]',ct=class extends x{static{this.styles=Ui}constructor(){super(),this.open=!1,this.placement="bottom-start",this.distance=8,this.skidding=0,this.label="",this.isVisible=!1,this.popupRole="dialog",this.triggerElement=null,this.isShowing=!1,this.isHiding=!1,this.transitionId=0,this.pendingReason="api",this.hideReason="api",this.focusWasInside=!1,this.cleanupAutoUpdate=null,this.handleTriggerSlotChange=()=>{this.syncTrigger()},this.handleTriggerClick=()=>{this.open?this.close("trigger"):this.show()},this.handleKeyDown=t=>{t.key==="Escape"&&this.open&&!t.defaultPrevented&&(t.preventDefault(),this.close("escape"))},this.handleFocusOut=t=>{if(!this.isShowing)return;let e=t.relatedTarget;e&&!this.containsDeep(e)&&this.close("focus-out")},this.handleDocumentPointerDown=t=>{this.isShowing&&!t.composedPath().includes(this)&&(this.focusWasInside=this.containsDeep(Ne()),this.close("outside"))},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("focusout",this.handleFocusOut)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&(this.syncTrigger(),this.open&&!this.isShowing&&this.requestUpdate("open",void 0))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.handleDocumentPointerDown,!0),this.stopAutoUpdate(),this.triggerElement&&pi(this.triggerElement,null),this.transitionId++;let t=this.isShowing,e=this.isHiding;this.isShowing=!1,this.isHiding=!1,this.isVisible=!1,t&&(this.open=!1,this.hideReason="api",this.dispatchEvent(new CustomEvent("aui-hide",this.hideEventInit(!1)))),(t||e)&&this.dispatchEvent(new CustomEvent("aui-after-hide",this.hideEventInit(!1)))}firstUpdated(){this.syncTrigger()}willUpdate(t){if(super.willUpdate(t),t.has("open")){if(!this.open&&this.isShowing)this.startHide();else if(this.open&&!this.isShowing&&this.isConnected){this.isHiding&&this.finishHide();let e=new CustomEvent("aui-show",{bubbles:!0,composed:!0,cancelable:!0});this.dispatchEvent(e)||(this.open=!1)}}}updated(t){super.updated(t),t.has("open")&&this.open&&!this.isShowing&&this.isConnected?this.startShow(t.get("open")!==void 0):this.isShowing&&(t.has("placement")||t.has("distance")||t.has("skidding"))&&this.reposition(),t.has("label")&&this.syncPanelName()}show(){this.open=!0}hide(){this.close("api")}toggle(){this.open?this.hide():this.show()}close(t){this.open&&=(this.pendingReason=t,!1)}async focusPanel(){let t=this.transitionId,e=this.panelElements().filter(s=>!this.inNestedOverlay(s)),i=e.find(s=>s.hasAttribute("autofocus")),o=i?.updateComplete;if(o&&(await o,t!==this.transitionId))return;let r=i?[i,...e]:e;for(let s of r)if((s.matches(Wl)||s.localName.includes("-"))&&!s.matches('[disabled], [tabindex="-1"]')&&(s.focus({preventScroll:!0}),s.matches(":focus-within")))return;this.panel?.focus({preventScroll:!0})}inNestedOverlay(t){for(let e=t.parentElement;e&&e!==this;e=e.parentElement){if(!ql.has(e.localName))continue;let i=t.closest('[slot="trigger"]');return e.localName!=="aui-popover"||i?.parentElement!==e}return!1}panelElements(){return(this.shadowRoot?.querySelector("slot:not([name])")?.assignedElements({flatten:!0})??[]).flatMap(t=>[t,...t.querySelectorAll("*")])}containsDeep(t){let e=t;for(;e;){if(this.contains(e)||this.shadowRoot?.contains(e))return!0;let i=e.getRootNode();e=i instanceof ShadowRoot?i.host:null}return!1}syncTrigger(){let t=this.shadowRoot?.querySelector('slot[name="trigger"]')?.assignedElements({flatten:!0})[0]??null;t!==this.triggerElement&&this.triggerElement&&pi(this.triggerElement,null),this.triggerElement=t,this.syncTriggerState(),this.syncPanelName(),this.isShowing&&this.startAutoUpdate()}syncTriggerState(){this.triggerElement&&pi(this.triggerElement,{expanded:this.isShowing,hasPopup:this.popupRole,controls:this})}syncPanelName(){this.panel&&(this.panel.ariaLabelledByElements=!this.label&&this.triggerElement?[this.triggerElement]:null)}startShow(t){let e=++this.transitionId;this.isShowing=!0,this.isHiding=!1;try{this.panel.showPopover?.()}catch{}this.syncTriggerState(),this.startAutoUpdate(),document.addEventListener("pointerdown",this.handleDocumentPointerDown,!0),t&&this.focusPanel(),requestAnimationFrame(()=>{e===this.transitionId&&(this.isVisible=!0,this.dispatchEvent(new CustomEvent("aui-after-show",{bubbles:!0,composed:!0})))})}startHide(){let t=this.pendingReason;if(this.pendingReason="api",this.hideReason=t,!this.dispatchEvent(new CustomEvent("aui-hide",this.hideEventInit(!0)))){this.open=!0;return}let e=++this.transitionId;this.isShowing=!1,this.isHiding=!0,this.isVisible=!1,document.removeEventListener("pointerdown",this.handleDocumentPointerDown,!0),this.syncTriggerState(),this.restoreFocus(t),window.setTimeout(()=>{e===this.transitionId&&this.finishHide()},Lt(this.panel))}finishHide(){this.transitionId++;try{this.panel.hidePopover?.()}catch{}this.stopAutoUpdate(),this.isHiding=!1,this.dispatchEvent(new CustomEvent("aui-after-hide",this.hideEventInit(!1)))}hideEventInit(t){return{detail:{reason:this.hideReason},bubbles:!0,composed:!0,cancelable:t}}restoreFocus(t){let e=this.triggerElement;if(e&&t!=="focus-out")if(t==="outside"){if(!this.focusWasInside)return;window.setTimeout(()=>{let i=Ne();(!i||i===document.body||this.containsDeep(i))&&e.focus({preventScroll:!0})})}else this.containsDeep(Ne())&&e.focus({preventScroll:!0})}async reposition(){let t=this.triggerElement??this.shadowRoot?.querySelector(".popover__trigger");if(!t||!this.panel)return;let{x:e,y:i,placement:o}=await Ti(t,this.panel,{placement:this.placement,strategy:"fixed",middleware:[Ai({mainAxis:this.distance,crossAxis:this.skidding}),Ci({fallbackAxisSideDirection:"start",padding:8}),Ei({padding:8})]});this.panel.style.left=`${Math.round(e)}px`,this.panel.style.top=`${Math.round(i)}px`,this.panel.setAttribute("data-placement",o),this.panel.style.setProperty("--_aui-popover-origin",Li[o])}startAutoUpdate(){this.stopAutoUpdate();let t=this.triggerElement??this.shadowRoot?.querySelector(".popover__trigger");t&&this.panel&&(this.cleanupAutoUpdate=ki(t,this.panel,()=>{this.reposition()}))}stopAutoUpdate(){this.cleanupAutoUpdate?.(),this.cleanupAutoUpdate=null}render(){return p`
      <div class="popover__trigger" part="trigger" @click=${this.handleTriggerClick}>
        <slot name="trigger" @slotchange=${this.handleTriggerSlotChange}></slot>
      </div>
      <div
        class=${S({popover__panel:!0,"popover__panel--visible":this.isVisible})}
        part="panel"
        popover="manual"
        role=${this.popupRole}
        tabindex="-1"
        aria-label=${$(this.label||void 0)}
      >
        <slot></slot>
      </div>
    `}};a([l({type:Boolean,reflect:!0})],ct.prototype,"open",void 0),a([l({type:String,reflect:!0})],ct.prototype,"placement",void 0),a([l({type:Number})],ct.prototype,"distance",void 0),a([l({type:Number})],ct.prototype,"skidding",void 0),a([l({type:String})],ct.prototype,"label",void 0),a([A()],ct.prototype,"isVisible",void 0),a([P(".popover__panel")],ct.prototype,"panel",void 0),customElements.get("aui-popover")||customElements.define("aui-popover",ct)});var ea,ia=u(()=>{_();ea=w`
  .popover__panel {
    padding: var(--space-xs, 4px);
  }

  /* ─── 選單項目：面板的直接子元素（button、a 等），統一外觀 ─── */
  ::slotted(:not(hr)) {
    display: flex;
    align-items: center;
    gap: var(--space-sm, 8px);
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: var(--space-xs, 4px) var(--space-sm, 8px);
    font: inherit;
    line-height: var(--leading-normal, 1.5);
    color: inherit;
    text-align: start;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    background: transparent;
    border: none;
    border-radius: var(--radius-sm, 6px);
  }

  ::slotted(:not(hr):hover),
  ::slotted(:not(hr):focus) {
    background-color: var(--color-surface, #f1f5f9);
  }

  ::slotted(:not(hr):focus-visible) {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: -2px;
  }

  ::slotted([aria-disabled='true']) {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /*
   * 強制色彩（Windows 高對比）：背景色被統一成系統色，滑鼠移入而取得焦點的項目
   * （不符合 :focus-visible）沒有任何標示，改以外框呈現
   */
  @media (forced-colors: active) {
    ::slotted(:not(hr):hover),
    ::slotted(:not(hr):focus) {
      outline: 2px solid Highlight;
      outline-offset: -2px;
    }
  }

  /* 分隔線 */
  ::slotted(hr) {
    margin: var(--space-xs, 4px) 0;
    border: none;
    border-top: 1px solid var(--color-border, #e2e8f0);
  }
`});var Kl,Gl,Yl,Ko,Wo,oa,Xl,Jl,Ql,Go,ra=u(()=>{qo();jo();ia();Kl=new Set(["ArrowDown","ArrowUp","Home","End"]),Gl=new Set(["menuitem","menuitemcheckbox","menuitemradio"]),Yl='a[href], button, input, select, textarea, [contenteditable=""], [contenteditable="true"]',Ko=["role","tabindex","type","aria-disabled"],Wo=t=>Ko.map(e=>t.getAttribute(e)),oa=t=>t.localName==="hr"||t.getAttribute("role")==="separator",Xl=t=>t.hasAttribute("disabled")||t.getAttribute("aria-disabled")==="true",Jl=t=>t.localName==="button"||t.localName==="a"&&t.hasAttribute("href"),Ql=t=>t instanceof Element&&t.matches('input, select, textarea, [contenteditable=""], [contenteditable="true"]'),Go=class extends ct{static{this.styles=[Ui,ea]}constructor(){super(),this.popupRole="menu",this.focusLastOnOpen=!1,this.swallowSpaceKeyUp=!1,this.managedItems=new Map,this.syncItems=()=>{let t=this.panelChildren();for(let[e,i]of this.managedItems)t.includes(e)||this.restoreItem(e,i);for(let e of t){let i=this.managedItems.get(e);i?this.adoptUserChanges(e,i):(i={original:Wo(e),written:Wo(e)},this.managedItems.set(e,i));let[o,,r,s]=i.original;if(oa(e))e.setAttribute("role","separator");else{e.setAttribute("role",o&&Gl.has(o)?o:"menuitem"),e.tabIndex=-1,e.localName==="button"&&r===null&&e.setAttribute("type","button");let n=e.hasAttribute("disabled")?"true":s;n===null?e.removeAttribute("aria-disabled"):e.setAttribute("aria-disabled",n)}i.written=Wo(e)}},this.handleMenuKeyDown=t=>{if(t.defaultPrevented||t.altKey||t.ctrlKey||t.metaKey)return;let e=t.composedPath();if(this.triggerElement&&e.includes(this.triggerElement)){if(t.key!=="ArrowDown"&&t.key!=="ArrowUp"||this.triggerElement.matches('[disabled], [aria-disabled="true"], [loading]'))return;if(t.preventDefault(),this.open){let s=this.navigableItems;this.focusItem(t.key==="ArrowUp"?s.at(-1):s[0])}else this.focusLastOnOpen=t.key==="ArrowUp",this.show(),this.updateComplete.then(()=>this.focusLastOnOpen=!1);return}if(!this.open||Ql(e[0]))return;if(t.key==="Tab"){this.close("focus-out");return}let i=this.navigableItems,o=this.activeItem,r=o?i.indexOf(o):-1;if(Kl.has(t.key)){t.preventDefault();let s=i.length-1,n={ArrowDown:r<s?r+1:0,ArrowUp:r>0?r-1:s,Home:0,End:s}[t.key];this.focusItem(i[n])}else if(o){if(t.key==="Enter"&&!Jl(e[0]))t.preventDefault(),o.click();else if(t.key===" ")t.preventDefault(),this.swallowSpaceKeyUp=!0,o.click();else if(t.key.length===1&&t.key.trim()){let s=t.key.toLocaleLowerCase(),n=[...i.slice(r+1),...i.slice(0,r+1)].find(c=>this.itemLabel(c).startsWith(s));n&&(t.preventDefault(),this.focusItem(n))}}},this.handleMenuKeyUp=t=>{t.key===" "&&this.swallowSpaceKeyUp&&(this.swallowSpaceKeyUp=!1,t.preventDefault())},this.handlePointerMove=t=>{if(!this.open)return;let e=t.composedPath(),i=this.navigableItems.find(o=>e.includes(o));i&&!i.matches(":focus-within")&&this.focusItem(i)},this.handleItemClick=t=>{if(!this.open)return;let e=t.composedPath(),i=this.items.find(s=>e.includes(s));if(!i)return;let o=e[0];if(o instanceof Element&&o!==i&&i.contains(o)){let s=o.closest(Yl);if(s&&s!==i)return}if(Xl(i)){t.preventDefault();return}let r=i.getAttribute("value")??(i.textContent??"").trim();this.dispatchEvent(new CustomEvent("aui-select",{detail:{item:i,value:r},bubbles:!0,composed:!0,cancelable:!0}))&&this.close("select")},this.addEventListener("keydown",this.handleMenuKeyDown),this.addEventListener("keyup",this.handleMenuKeyUp),this.addEventListener("click",this.handleItemClick),this.addEventListener("pointermove",this.handlePointerMove)}connectedCallback(){super.connectedCallback(),typeof MutationObserver<"u"&&(this.disabledObserver??=new MutationObserver(this.syncItems),this.disabledObserver.observe(this,{subtree:!0,attributes:!0,attributeFilter:["disabled"]}))}disconnectedCallback(){super.disconnectedCallback(),this.disabledObserver?.disconnect()}firstUpdated(){super.firstUpdated(),this.shadowRoot.addEventListener("slotchange",this.syncItems),this.syncItems()}get items(){return this.panelChildren().filter(t=>!oa(t))}get navigableItems(){return this.items.filter(t=>!t.hasAttribute("disabled"))}panelChildren(){return this.shadowRoot?.querySelector("slot:not([name])")?.assignedElements({flatten:!0})??[]}adoptUserChanges(t,e){Ko.forEach((i,o)=>{let r=t.getAttribute(i);r!==e.written[o]&&(e.original[o]=r)})}restoreItem(t,e){this.managedItems.delete(t),this.adoptUserChanges(t,e),Ko.forEach((i,o)=>{let r=e.original[o];r===null?t.removeAttribute(i):t.setAttribute(i,r)})}async focusPanel(){this.syncItems();let t=this.navigableItems,e=this.focusLastOnOpen?t.at(-1):t[0];if(this.focusLastOnOpen=!1,!e){this.panel?.focus({preventScroll:!0});return}let i=e.updateComplete;i&&(await i,!this.open)||e.focus({preventScroll:!0})}get activeItem(){return this.items.find(t=>t.matches(":focus-within"))??null}focusItem(t){t?.focus({preventScroll:!0})}itemLabel(t){return(t.getAttribute("aria-label")??t.textContent??"").trim().toLocaleLowerCase()}};customElements.get("aui-menu")||customElements.define("aui-menu",Go)});var sa,na=u(()=>{_();sa=w`
  :host {
    display: block;
    min-width: 0;
  }

  :host([hidden]) {
    display: none !important;
  }

  /* 以行內文字排列：空間不足時像句子一樣換行，過長的名稱在字內斷行 */
  .breadcrumb__list {
    display: block;
    margin: 0;
    padding: 0;
    font-family: var(--font-ui, 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    font-size: var(--text-sm, 0.875rem);
    line-height: var(--leading-normal, 1.5);
    color: var(--color-text-secondary, #475569);
    list-style: none;
  }

  /* 中文名稱不在字與字之間斷行（優先在分隔符號前後換行）；過長的英文字串仍可斷行 */
  .breadcrumb__item {
    display: inline;
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  /* 可被選取：複製整條路徑時保留層級之間的「 / 」 */
  .breadcrumb__separator {
    color: var(--color-text-muted, #64748b);
  }

  .breadcrumb__link {
    color: inherit;
    text-decoration: none;
    border-radius: var(--radius-sm, 6px);
    transition: color var(--transition-fast, 100ms ease);
  }

  .breadcrumb__link:hover {
    color: var(--color-brand-text, #0f4c81);
    text-decoration: underline;
  }

  .breadcrumb__link:focus-visible {
    outline: 2px solid var(--color-brand-500, #1b6ca8);
    outline-offset: 2px;
  }

  /* 目前頁面（是連結時懸停也維持原本的顏色） */
  [aria-current='page'],
  .breadcrumb__link[aria-current='page']:hover {
    font-weight: var(--weight-medium, 500);
    color: var(--color-text-primary, #0f172a);
  }

  @media (prefers-reduced-motion: reduce) {
    .breadcrumb__link {
      transition: none;
    }
  }
`});var Zl,be,aa=u(()=>{_();M();Ke();na();O();Zl=t=>typeof t=="object"&&!!t&&typeof t.label=="string"&&t.label.trim()!=="",be=class extends x{constructor(...t){super(...t),this.items=[],this.label="\u9EB5\u5305\u5C51",this.separator="/"}static{this.styles=sa}renderLevel(t,e){let i=typeof t.href=="string"?zt(t.href):void 0,o=e?"page":v;return i===void 0?p`<span part=${e?"text current":"text"} aria-current=${o}>${t.label}</span>`:p`<a class="breadcrumb__link" part=${e?"link current":"link"} href=${i} aria-current=${o}
      >${t.label}</a
    >`}render(){let t=Array.isArray(this.items)?this.items.filter(Zl):[];if(!t.length)return v;let e=t.length-1,i=p`<span class="breadcrumb__separator" part="separator" aria-hidden="true"> ${this.separator} </span>`,o=t.map((r,s)=>{let n=s>0?i:v,c=this.renderLevel(r,s===e);return p`<li class="breadcrumb__item" part="item">${n}${c}</li>`});return p`<nav part="base" aria-label=${this.label}><ol class="breadcrumb__list" part="list">${o}</ol></nav>`}};a([l({attribute:!1})],be.prototype,"items",void 0),a([l({type:String})],be.prototype,"label",void 0),a([l({type:String})],be.prototype,"separator",void 0),customElements.get("aui-breadcrumb")||customElements.define("aui-breadcrumb",be)});var Yo={};pa(Yo,{AlertService:()=>rn,AuiAccordion:()=>Ft,AuiAlert:()=>U,AuiBreadcrumb:()=>be,AuiButton:()=>tt,AuiCard:()=>lt,AuiCodeView:()=>Qt,AuiDrawer:()=>Hi,AuiDropzone:()=>J,AuiFavoriteBtn:()=>rt,AuiField:()=>it,AuiFooter:()=>gt,AuiHeader:()=>bt,AuiIconButton:()=>R,AuiInput:()=>I,AuiKbd:()=>ue,AuiMenu:()=>Go,AuiModal:()=>he,AuiNavbar:()=>W,AuiOutput:()=>Rt,AuiPopover:()=>ct,AuiSegmented:()=>ot,AuiTag:()=>ut,AuiToast:()=>$t,AuiTooltip:()=>H,ToastService:()=>gn,VERSION:()=>tc,getTheme:()=>We,setTheme:()=>qe,toggleTheme:()=>Gs,tooltipStyles:()=>mi});var tc,la=u(()=>{so();no();ao();bo();yo();_o();ws();Ss();Cs();Lo();Ro();Qs();Po();sn();Fo();bn();_n();Mn();In();Fn();Un();Uo();Jn();ta();qo();ra();aa();Do();tc="1.1.0"});var ec=da(()=>{la();window.AnchorUI=Yo});ec();})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/if-defined.js:
lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
